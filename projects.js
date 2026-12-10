const projectVideoDialog = document.querySelector("#project-video-dialog");

if (!projectVideoDialog) {
  throw new Error("The project video dialog is missing.");
}

const projectVideoFrame = projectVideoDialog.querySelector("iframe");
const projectVideoTitle = projectVideoDialog.querySelector("#project-video-title");
const projectVideoClose = projectVideoDialog.querySelector(".project-video-close");
const projectVideoFallback = projectVideoDialog.querySelector("[data-video-fallback]");

if (!projectVideoFrame || !projectVideoTitle || !projectVideoClose || !projectVideoFallback) {
  throw new Error("The project video dialog is missing a required element.");
}

projectVideoFrame.referrerPolicy = "strict-origin-when-cross-origin";

document.querySelectorAll(".project-video-thumbnail img").forEach((image) => {
  const fallbackUrl = image.dataset.thumbnailFallback;
  const thumbnailButton = image.closest(".project-video-thumbnail");
  const thumbnailError = thumbnailButton?.querySelector(".project-thumbnail-error");

  if (!fallbackUrl || !thumbnailButton || !thumbnailError) {
    throw new Error("A project video thumbnail is missing its fallback details.");
  }

  const markThumbnailUnavailable = () => {
    image.hidden = true;
    thumbnailButton.classList.add("is-unavailable");
    thumbnailError.hidden = false;
  };

  const loadFallbackThumbnail = () => {
    if (!image.dataset.thumbnailFallbackAttempted) {
      image.dataset.thumbnailFallbackAttempted = "true";
      image.src = fallbackUrl;
      return;
    }

    markThumbnailUnavailable();
  };

  const checkThumbnailResolution = () => {
    if (image.naturalWidth <= 120 || image.naturalHeight <= 90) {
      loadFallbackThumbnail();
    }
  };

  image.addEventListener("error", loadFallbackThumbnail);
  image.addEventListener("load", checkThumbnailResolution);

  if (image.complete) {
    if (image.naturalWidth === 0) {
      loadFallbackThumbnail();
    } else {
      checkThumbnailResolution();
    }
  }
});

document.querySelectorAll("[data-project-video]").forEach((button) => {
  const videoId = button.dataset.videoId;
  const videoTitle = button.dataset.videoTitle;

  if (!videoId || !videoTitle) {
    throw new Error("A project video button is missing its video details.");
  }

  button.addEventListener("click", () => {
    projectVideoTitle.textContent = videoTitle;
    projectVideoFrame.title = `${videoTitle} video player`;
    projectVideoFrame.referrerPolicy = "strict-origin-when-cross-origin";
    projectVideoFrame.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}`;
    projectVideoFallback.href = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
    projectVideoDialog.showModal();
    projectVideoClose.focus();
  });
});

const closeProjectVideo = () => {
  projectVideoFrame.removeAttribute("src");
  if (projectVideoDialog.open) {
    projectVideoDialog.close();
  }
};

projectVideoClose.addEventListener("click", closeProjectVideo);

projectVideoDialog.addEventListener("close", () => {
  projectVideoFrame.removeAttribute("src");
});

projectVideoDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeProjectVideo();
  }
});

projectVideoDialog.addEventListener("click", (event) => {
  if (event.target === projectVideoDialog) {
    closeProjectVideo();
  }
});
