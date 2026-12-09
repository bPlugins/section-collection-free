export const generateVideoThumbnail = async (videoUrl, seekTime = 3) => {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");

    // IMPORTANT: append to DOM
    video.style.position = "fixed";
    video.style.left = "-9999px";
    document.body.appendChild(video);

    video.crossOrigin = "anonymous";
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    const cleanup = () => {
      video.remove();
      canvas.remove();
    };

    video.addEventListener("loadedmetadata", () => {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const targetTime = Math.min(seekTime, video.duration || seekTime);
      video.currentTime = targetTime;
    });

    video.addEventListener(
      "seeked",
      () => {
        try {
          context.drawImage(video, 0, 0);

          const thumbnail = canvas.toDataURL("image/jpeg", 0.8);

          cleanup();
          resolve(thumbnail);
        } catch (error) {
          cleanup();
          reject(error);
        }
      },
      { once: true },
    );

    video.addEventListener("error", () => {
      cleanup();
      reject(new Error("Video load failed (likely CORS blocked)"));
    });

    video.src = videoUrl;
    video.load();
  });
};

// Seconds → "m:ss" (or "h:mm:ss"). Empty string for unknown/invalid.
export const formatDuration = (sec) => {
  if (!sec || !isFinite(sec)) return "";
  const total = Math.round(sec);
  const s = total % 60;
  const m = Math.floor(total / 60) % 60;
  const h = Math.floor(total / 3600);
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
};

// Capture a poster frame AND read the duration from a self-hosted video URL.
// Resolves { thumbnail, duration, durationLabel }. Used to auto-fill the poster
// and the duration label when a video is uploaded.
export const getVideoMeta = async (videoUrl, seekTime = 3) => {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.style.position = "fixed";
    video.style.left = "-9999px";
    document.body.appendChild(video);

    video.crossOrigin = "anonymous";
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    let duration = 0;

    const cleanup = () => {
      video.remove();
      canvas.remove();
    };

    video.addEventListener("loadedmetadata", () => {
      duration = video.duration || 0;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      video.currentTime = Math.min(seekTime, video.duration || seekTime);
    });

    video.addEventListener(
      "seeked",
      () => {
        let thumbnail = "";
        try {
          context.drawImage(video, 0, 0);
          thumbnail = canvas.toDataURL("image/jpeg", 0.8);
        } catch (e) {
          // Canvas tainted (CORS) — duration is still usable.
        }
        cleanup();
        resolve({ thumbnail, duration, durationLabel: formatDuration(duration) });
      },
      { once: true },
    );

    video.addEventListener("error", () => {
      cleanup();
      reject(new Error("Video load failed (likely CORS blocked)"));
    });

    video.src = videoUrl;
    video.load();
  });
};

export const isExternalVideoUrl = (url) => {
  if (!url) return false;
  const lowerUrl = url.toLowerCase();
  return (
    lowerUrl.includes("youtube.com") ||
    lowerUrl.includes("youtu.be") ||
    lowerUrl.includes("vimeo.com") ||
    lowerUrl.includes("dailymotion.com") ||
    lowerUrl.includes("wistia.com")
  );
};
