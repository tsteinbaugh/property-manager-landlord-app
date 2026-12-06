// When a photo was taken (2026-12-05): a phone camera writes it into the
// JPEG's EXIF data (DateTimeOriginal, else DateTime) as local time with no
// zone. Returns "YYYY-MM-DDTHH:MM:SS", or null for anything else (videos,
// HEIC, a picture with no EXIF); the app then shows when it was uploaded.
export async function photoTakenAt(file) {
  if (!file || !/^image\/jpe?g$/i.test(file.type)) return null;
  try {
    const view = new DataView(await file.slice(0, 256 * 1024).arrayBuffer());
    if (view.getUint16(0) !== 0xffd8) return null;
    let at = 2;
    while (at + 4 < view.byteLength) {
      const marker = view.getUint16(at);
      const size = view.getUint16(at + 2);
      if (marker === 0xffe1 && view.getUint32(at + 4) === 0x45786966) return readTiff(view, at + 10);
      if ((marker & 0xff00) !== 0xff00 || marker === 0xffda) return null;
      at += 2 + size;
    }
  } catch {
    // Unreadable: no taken time.
  }
  return null;
}

function readTiff(view, start) {
  const little = view.getUint16(start) === 0x4949;
  const u16 = (o) => view.getUint16(start + o, little);
  const u32 = (o) => view.getUint32(start + o, little);
  const ascii = (o, n) => {
    let s = "";
    for (let i = 0; i < n - 1; i++) s += String.fromCharCode(view.getUint8(start + o + i));
    return s;
  };
  // Tag → value offset, for one IFD.
  const tags = (ifd) => {
    const out = {};
    const count = u16(ifd);
    for (let i = 0; i < count; i++) {
      const e = ifd + 2 + i * 12;
      out[u16(e)] = { count: u32(e + 4), value: u32(e + 8) };
    }
    return out;
  };
  const ifd0 = tags(u32(4));
  const exif = ifd0[0x8769] ? tags(ifd0[0x8769].value) : {};
  const t = exif[0x9003] || ifd0[0x0132];
  if (!t || t.count < 19) return null;
  const m = ascii(t.value, 20).match(/^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})/);
  if (!m || m[1] === "0000") return null;
  return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}`;
}

// "Taken Dec 3, 2026, 2:22 PM" or "Uploaded Dec 4, 2026".
export function photoDateLabel(m) {
  if (m?.takenAt) {
    const [d, t] = m.takenAt.split("T");
    const [y, mo, da] = d.split("-").map(Number);
    const [h, mi] = t.split(":").map(Number);
    return `Taken ${new Date(y, mo - 1, da, h, mi).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}`;
  }
  return m?.uploadedAt ? `Uploaded ${new Date(m.uploadedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}` : "";
}
