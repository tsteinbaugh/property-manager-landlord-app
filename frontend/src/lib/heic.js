// iPhone photos are HEIC. The server's image library can't read HEIC (it needs
// a licensed HEVC decoder), so a HEIC photo would go into an inspection report
// by name only. Browsers that can show HEIC themselves (Safari on a Mac,
// iPhone or iPad) turn it into a JPEG here, before upload; anywhere else the
// file goes up unchanged and the report lists it by name, as before.
// No HEVC decoder is bundled with the app on purpose (licensing).

const HEIC_TYPES = ["image/heic", "image/heif", "image/heic-sequence", "image/heif-sequence"];

export function isHeic(file) {
  return HEIC_TYPES.includes((file.type || "").toLowerCase()) || /\.(heic|heif)$/i.test(file.name || "");
}

const jpegName = (name) => (/\.(heic|heif)$/i.test(name) ? name.replace(/\.(heic|heif)$/i, ".jpg") : `${name}.jpg`);

// Decode with the browser's own image support. createImageBitmap applies the
// photo's orientation tag; an <img> is the fallback for browsers whose
// createImageBitmap won't take HEIC.
async function decode(file) {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch {
      // fall through to <img>
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

// Returns a JPEG File for a HEIC photo this browser can read, else the file itself.
export async function toJpegIfHeic(file) {
  if (!isHeic(file)) return file;
  try {
    const image = await decode(file);
    const width = image.naturalWidth || image.width;
    const height = image.naturalHeight || image.height;
    if (!width || !height) return file;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").drawImage(image, 0, 0);
    if (typeof image.close === "function") image.close();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.9));
    if (!blob) return file;
    return new File([blob], jpegName(file.name), { type: "image/jpeg", lastModified: file.lastModified });
  } catch {
    return file;
  }
}
