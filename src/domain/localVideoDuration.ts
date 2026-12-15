/** Read browser-supported video metadata entirely locally; never upload the file. */
export function readLocalVideoDuration(file: File): Promise<number> {
  const video = document.createElement("video");
  const url = URL.createObjectURL(file);
  return new Promise((resolve, reject) => {
    const fail = () => {
      cleanup();
      reject(new Error("Durée vidéo indisponible."));
    };
    const timeout = setTimeout(fail, 8000);
    function cleanup() {
      clearTimeout(timeout);
      video.onloadedmetadata = null;
      video.onerror = null;
      video.removeAttribute("src");
      URL.revokeObjectURL(url);
    }
    video.preload = "metadata";
    video.onerror = fail;
    video.onloadedmetadata = () => {
      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0 || !video.videoWidth) return fail();
      cleanup();
      resolve(duration);
    };
    video.src = url;
  });
}
