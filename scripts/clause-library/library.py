"""The clause library, stored split by row (2026-12-08).

`lease-clause-library/lease-clauses.csv` grew past 80 MB, near GitHub's 100 MB
file limit, so the library lives in `lease-clause-library/clauses/`:

  shared.csv   every row tagged in two or more places (or none), kept once
  <ST>.csv     every row tagged in exactly one place
  order.txt    every row's id, in library order

Each row is in exactly one file, so a shared clause is never copied. Every
file has the library's header and CRLF records, and each record is the exact
bytes it had in the single file: joining them in `order.txt`'s order gives back
that file byte for byte. Scripts read and write the joined library through
this module and never see the parts:

  read_bytes(rev=None)  the joined CSV's bytes (at a git revision if given;
                        a revision from before the split reads the old file)
  open_text(rev=None)   the joined CSV as a text stream for csv readers
  write_bytes(data)     split a joined CSV into the parts (a row whose tags
                        changed moves to the file they call for)

Command line (from the repo root):
  python3 scripts/clause-library/library.py join [OUT.csv]   write the joined CSV
  python3 scripts/clause-library/library.py split IN.csv     replace the parts from a joined CSV
  python3 scripts/clause-library/library.py check            the guard: run at every sync
"""
import csv
import io
import os
import subprocess
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
REL_DIR = "lease-clause-library/clauses"
DIR = os.path.join(ROOT, REL_DIR)
ORDER = "order.txt"
OLD_PATHS = ["lease-clause-library/lease-clauses.csv", "lease-clauses.csv"]
csv.field_size_limit(10**9)


def records(data):
    """Split CSV bytes into (header, [record bytes]), each record with its CRLF.

    A record ends at a CRLF outside quotes; line breaks inside a quoted field
    stay in the record.
    """
    if not data.endswith(b"\r\n"):
        raise ValueError("the CSV doesn't end with CRLF after its last record")
    out = []
    cur = []
    odd = False
    for piece in data[:-2].split(b"\r\n"):
        cur.append(piece)
        if piece.count(b'"') % 2:
            odd = not odd
        if not odd:
            out.append(b"\r\n".join(cur) + b"\r\n")
            cur = []
    if cur:
        raise ValueError("the CSV ends inside a quoted field")
    if not out:
        raise ValueError("the CSV is empty")
    return out[0], out[1:]


def _fields(rec):
    return next(csv.reader(io.StringIO(rec.decode("utf-8"), newline="")))


def file_for(states):
    tags = [s for s in states.split(";") if s]
    return f"{tags[0]}.csv" if len(tags) == 1 else "shared.csv"


def _parts_from(header, recs):
    cols = _fields(header)
    i_id, i_states = cols.index("id"), cols.index("states")
    parts, order, seen = {}, [], set()
    for rec in recs:
        f = _fields(rec)
        rid = f[i_id]
        if rid in seen:
            raise ValueError(f"duplicate id {rid}")
        seen.add(rid)
        order.append(rid)
        parts.setdefault(file_for(f[i_states]), []).append(rec)
    return parts, order


def _join(header, files, order_text):
    """Join part files ({name: bytes}) in order.txt's order."""
    by_id = {}
    for name, data in files.items():
        h, recs = records(data)
        if h != header:
            raise ValueError(f"{name}: header differs from shared.csv's")
        cols = _fields(h)
        i_id = cols.index("id")
        for rec in recs:
            rid = _fields(rec)[i_id]
            if rid in by_id:
                raise ValueError(f"{rid} is in two files ({by_id[rid][0]}, {name})")
            by_id[rid] = (name, rec)
    ids = [x for x in order_text.split("\n") if x]
    missing = [x for x in ids if x not in by_id]
    if missing:
        raise ValueError(f"order.txt lists ids no file has: {', '.join(missing[:10])}")
    if len(set(ids)) != len(ids):
        raise ValueError("order.txt lists an id twice")
    extra = set(by_id) - set(ids)
    if extra:
        raise ValueError(f"ids missing from order.txt: {', '.join(sorted(extra)[:10])}")
    return header + b"".join(by_id[x][1] for x in ids)


def _git(rev, path):
    r = subprocess.run(["git", "-C", ROOT, "show", f"{rev}:{path}"], capture_output=True)
    return r.stdout if r.returncode == 0 else None


def read_bytes(rev=None):
    if rev is None:
        names = sorted(n for n in os.listdir(DIR) if n.endswith(".csv"))
        files = {n: open(os.path.join(DIR, n), "rb").read() for n in names}
        order_text = open(os.path.join(DIR, ORDER), encoding="utf-8").read()
    else:
        order_text = _git(rev, f"{REL_DIR}/{ORDER}")
        if order_text is None:
            for p in OLD_PATHS:
                old = _git(rev, p)
                if old is not None:
                    return old
            raise FileNotFoundError(f"no clause library at {rev}")
        order_text = order_text.decode("utf-8")
        ls = subprocess.run(["git", "-C", ROOT, "ls-tree", "--name-only", f"{rev}:{REL_DIR}"],
                            capture_output=True, check=True, text=True).stdout.split()
        files = {n: _git(rev, f"{REL_DIR}/{n}") for n in ls if n.endswith(".csv")}
    header = records(files["shared.csv"])[0]
    return _join(header, files, order_text)


def open_text(rev=None):
    return io.StringIO(read_bytes(rev).decode("utf-8"), newline="")


def write_bytes(data):
    header, recs = records(data)
    parts, order = _parts_from(header, recs)
    parts.setdefault("shared.csv", [])
    os.makedirs(DIR, exist_ok=True)
    for n in os.listdir(DIR):
        if n.endswith(".csv") and n not in parts:
            os.remove(os.path.join(DIR, n))
    for name, rs in parts.items():
        new = header + b"".join(rs)
        p = os.path.join(DIR, name)
        if not os.path.exists(p) or open(p, "rb").read() != new:
            open(p, "wb").write(new)
    open(os.path.join(DIR, ORDER), "w", encoding="utf-8", newline="\n").write("\n".join(order) + "\n")
    if read_bytes() != data:
        raise RuntimeError("the parts don't join back to what was written")


def check():
    """The guard: every row in one file, the file its tags call for, joined byte for byte."""
    problems = []
    try:
        data = read_bytes()
    except (ValueError, KeyError, FileNotFoundError) as e:
        return [str(e)]
    header, recs = records(data)
    parts, _ = _parts_from(header, recs)
    for name, rs in parts.items():
        p = os.path.join(DIR, name)
        if not os.path.exists(p) or open(p, "rb").read() != header + b"".join(rs):
            problems.append(f"{name}: rows aren't where their tags call for (run `library.py split` on the joined CSV)")
    for n in os.listdir(DIR):
        if n.endswith(".csv") and n not in parts and n != "shared.csv":
            problems.append(f"{n}: no row belongs here")
    return problems


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "join":
        data = read_bytes()
        if len(sys.argv) > 2:
            open(sys.argv[2], "wb").write(data)
        else:
            sys.stdout.buffer.write(data)
    elif cmd == "split" and len(sys.argv) == 3:
        write_bytes(open(sys.argv[2], "rb").read())
        print(f"ok - split {sys.argv[2]} into {REL_DIR}/")
    elif cmd == "check":
        p = check()
        if p:
            print("FAIL -", "\n       ".join(p))
            sys.exit(1)
        n = len([x for x in os.listdir(DIR) if x.endswith(".csv")])
        print(f"ok - the clause library joins byte for byte from {n} files, every row in the file its tags call for")
    else:
        sys.exit(__doc__)
