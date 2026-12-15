import { strToU8, zipSync } from "fflate";
import type { buildMontage } from "./montageExport";

export function archiveMontage(
  bundle: ReturnType<typeof buildMontage>,
  bytesByMediaId: ReadonlyMap<string, Uint8Array>,
): Uint8Array {
  const files: Record<string, Uint8Array> = {
    "sequence.otio": strToU8(JSON.stringify(bundle.otio, null, 2)),
    "manifest.json": strToU8(JSON.stringify(bundle.manifest, null, 2)),
  };
  for (const item of bundle.manifest.media) {
    const bytes = bytesByMediaId.get(item.id);
    if (!bytes?.length) throw new Error("Un média sélectionné est introuvable.");
    files[item.path] = bytes;
  }

  // ZIP stores a local DOS date; use fixed calendar fields for reproducible exports.
  return zipSync(files, { level: 0, mtime: new Date(1980, 0, 1) });
}
