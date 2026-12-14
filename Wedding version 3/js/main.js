document.addEventListener("DOMContentLoaded", () => {
  // Ilagay dito ang iyong deployed Google Apps Script Web App URL (mula sa Code.gs)
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwutNLs-Ti6e26MteNZ7_nyFOE5Fe7zC_b63yl-WQ2VOZITJ0oHFuHHCLLDBk87xharSQ/exec";

  // 0. Smart fallback resolver for images & MP4 videos
  function resolveSmartImages() {
    const imgs = document.querySelectorAll("img[data-candidates]");
    imgs.forEach((img) => {
      const list = (img.getAttribute("data-candidates") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (!list.length) return;

      let idx = 0;
      const tryNext = () => {
        idx += 1;
        if (idx < list.length) {
          img.src = list[idx];
        } else {
          img.removeEventListener("error", tryNext);
        }
      };

      img.addEventListener("error", tryNext);
      img.src = list[0];
    });
  }
  resolveSmartImages();

  function resolveSmartVideos() {
    const videos = document.querySelectorAll("video[data-candidates]");
    videos.forEach((video) => {
      const list = (video.getAttribute("data-candidates") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (!list.length) return;

      let idx = 0;
      const tryNextSource = () => {
        idx += 1;
        if (idx < list.length) {
          video.src = list[idx];
          video.loop = true;
          video.muted = true;
          video.load();
          video.play().catch(() => {});
        } else {
          video.removeEventListener("error", tryNextSource, true);
        }
      };

      video.addEventListener("error", tryNextSource, true);
      video.loop = true;
      video.muted = true;
      video.play().catch(() => {});
    });
  }
  resolveSmartVideos();

  // 1. Animated Corner Botanical Clusters (Dusty Blue Flowers + Sage Green Leaves) & Floating Petals
  const floralClusterSVG = `
    <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Sage Green Stems -->
      <path d="M8 12 C55 45, 95 95, 118 165" stroke="#526E5B" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M12 8 C70 25, 130 55, 185 95" stroke="#526E5B" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M18 18 C32 82, 42 145, 35 215" stroke="#6B8774" stroke-width="1.8" stroke-linecap="round"/>

      <!-- Sage Green Leaves -->
      <ellipse cx="95" cy="78" rx="18" ry="8" transform="rotate(35 95 78)" fill="#7C9885" fill-opacity="0.80"/>
      <ellipse cx="145" cy="64" rx="19" ry="8" transform="rotate(18 145 64)" fill="#64836E" fill-opacity="0.78"/>
      <ellipse cx="52" cy="145" rx="18" ry="8" transform="rotate(68 52 145)" fill="#7C9885" fill-opacity="0.80"/>
      <ellipse cx="105" cy="135" rx="16" ry="7" transform="rotate(42 105 135)" fill="#96B19E" fill-opacity="0.76"/>
      <ellipse cx="176" cy="96" rx="15" ry="6.5" transform="rotate(24 176 96)" fill="#96B19E" fill-opacity="0.74"/>

      <!-- Dusty Blue Main Bloom -->
      <g class="bloom-pulse" transform="translate(56, 56)">
        <circle cx="0" cy="0" r="34" fill="#6A8AA4"/>
        <circle cx="-8" cy="-6" r="22" fill="#81A1BC"/>
        <circle cx="9" cy="6" r="20" fill="#51718B"/>
        <path d="M-16 -4 C-12 -18, 12 -18, 16 -4 C18 10, -18 10, -16 -4 Z" fill="#9BB8CF"/>
        <path d="M-9 -2 C-6 -11, 6 -11, 9 -2 C10 6, -10 6, -9 -2 Z" fill="#416079"/>
        <circle cx="0" cy="0" r="5" fill="#DCE7EF"/>
      </g>

      <!-- Soft Sky/Dusty Blue Rose -->
      <g class="bloom-pulse" transform="translate(124, 34)">
        <circle cx="0" cy="0" r="24" fill="#8CB4DA"/>
        <circle cx="-5" cy="-4" r="15" fill="#ACCBE8"/>
        <circle cx="5" cy="4" r="14" fill="#6D97C2"/>
        <circle cx="0" cy="0" r="6" fill="#416079"/>
      </g>

      <!-- Slate Blue Bloom -->
      <g class="bloom-pulse" transform="translate(36, 118)">
        <circle cx="0" cy="0" r="23" fill="#5A7A98"/>
        <circle cx="-5" cy="-4" r="14" fill="#7B99B6"/>
        <circle cx="5" cy="4" r="13" fill="#416079"/>
        <circle cx="0" cy="0" r="5" fill="#E0EAE3"/>
      </g>

      <!-- White & Sage Petals -->
      <g class="bloom-pulse" transform="translate(106, 108)">
        <circle cx="0" cy="-7" r="6" fill="#FFFDFB"/>
        <circle cx="7" cy="0" r="6" fill="#FFFDFB"/>
        <circle cx="0" cy="7" r="6" fill="#FFFDFB"/>
        <circle cx="-7" cy="0" r="6" fill="#FFFDFB"/>
        <circle cx="0" cy="0" r="4.5" fill="#526E5B"/>
      </g>

      <g class="bloom-pulse" transform="translate(162, 62)">
        <circle cx="0" cy="-6" r="5.5" fill="#DCE7EF"/>
        <circle cx="6" cy="0" r="5.5" fill="#DCE7EF"/>
        <circle cx="0" cy="6" r="5.5" fill="#DCE7EF"/>
        <circle cx="-6" cy="0" r="5.5" fill="#DCE7EF"/>
        <circle cx="0" cy="0" r="4" fill="#416079"/>
      </g>
    </svg>
  `;

  ["floral-top-left", "floral-top-right", "floral-bottom-left", "floral-bottom-right"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = floralClusterSVG;
  });

  const petalContainer = document.getElementById("petal-container");
  if (petalContainer) {
    const petalCount = window.innerWidth < 600 ? 16 : 26;
    const dustyBluePetalSVG = `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4C34 12 40 24 24 44C8 24 14 12 24 4Z" fill="#6A8AA4" fill-opacity="0.60"/>
      </svg>`;
    const skyPetalSVG = `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4C34 12 40 24 24 44C8 24 14 12 24 4Z" fill="#8CB4DA" fill-opacity="0.68"/>
      </svg>`;
    const sageLeafSVG = `
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 5C32 14 36 27 24 43C12 27 16 14 24 5Z" fill="#7C9885" fill-opacity="0.58"/>
      </svg>`;

    const svgs = [dustyBluePetalSVG, skyPetalSVG, sageLeafSVG];

    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement("span");
      petal.className = "floating-petal";
      const size = (Math.random() * 14 + 14).toFixed(0);
      petal.style.width = `${size}px`;
      petal.style.height = `${size}px`;
      petal.style.left = `${(Math.random() * 98).toFixed(2)}%`;
      petal.style.top = `${(Math.random() * 98).toFixed(2)}%`;
      petal.style.setProperty("--dur", `${(Math.random() * 6 + 7).toFixed(1)}s`);
      petal.style.setProperty("--delay", `${(Math.random() * 5).toFixed(1)}s`);
      petal.style.setProperty("--max-op", `${(Math.random() * 0.3 + 0.35).toFixed(2)}`);
      petal.innerHTML = svgs[i % svgs.length];
      petalContainer.appendChild(petal);
    }
  }

  // 2. Wax Seal Envelope Open + Looping Envelope MP4 Video + Auto Background Audio
  const gate = document.getElementById("envelope-gate");
  const openBtn = document.getElementById("open-invitation-btn");
  const audioBar = document.getElementById("audio-bar");
  const audio = document.getElementById("bg-audio");
  const musicBtn = document.getElementById("music-toggle-btn");
  const musicStatus = document.getElementById("music-status-text");
  const highlightsVideo = document.getElementById("highlights-video");
  const envelopeBgVideo = document.getElementById("envelope-bg-video");

  let userPausedMusic = false;
  let isOpeningEnvelope = false;

  const ensureLoopingVideo = (vid) => {
    if (!vid) return;
    vid.loop = true;
    vid.muted = true;
    vid.play().catch(() => {});
  };

  ensureLoopingVideo(envelopeBgVideo);
  ensureLoopingVideo(highlightsVideo);

  const startMusic = () => {
    if (!audio || userPausedMusic) return;
    audio.play().then(() => {
      if (musicStatus) musicStatus.textContent = "Pause Music";
    }).catch(() => {
      if (musicStatus) musicStatus.textContent = "Play Music";
    });
  };

  const revealHeroTexts = () => {
    const heroTexts = document.querySelectorAll("#couple .text-reveal");
    heroTexts.forEach((el) => el.classList.add("in-view"));
  };

  if (openBtn && gate) {
    openBtn.addEventListener("click", () => {
      if (isOpeningEnvelope) return;
      isOpeningEnvelope = true;

      gate.classList.add("is-untied");

      setTimeout(() => {
        gate.classList.add("is-open");
        document.body.classList.remove("locked");
        if (audioBar) audioBar.classList.remove("hidden");
        userPausedMusic = false;
        startMusic();
        revealHeroTexts();
        ensureLoopingVideo(highlightsVideo);
        if (envelopeBgVideo) envelopeBgVideo.pause();
      }, 780);
    });
  }

  const unlockOnce = () => {
    ensureLoopingVideo(envelopeBgVideo);
    if (gate && audio && !gate.classList.contains("is-open") && audio.paused && !userPausedMusic) {
      startMusic();
    }
  };
  document.addEventListener("pointerdown", unlockOnce, { once: true });

  if (musicBtn && audio) {
    musicBtn.addEventListener("click", () => {
      if (audio.paused) {
        userPausedMusic = false;
        audio.play().then(() => {
          if (musicStatus) musicStatus.textContent = "Pause Music";
        }).catch(() => {
          if (musicStatus) musicStatus.textContent = "Add MP3 to assets/audio";
        });
      } else {
        userPausedMusic = true;
        audio.pause();
        if (musicStatus) musicStatus.textContent = "Play Music";
      }
    });
  }

  // 3. Venue Slideshow
  function createSlideshow({
    containerId,
    dotsId,
    prevId,
    nextId,
    counterId,
    intervalMs = 4000,
    autoStart = true,
  }) {
    const container = document.getElementById(containerId);
    if (!container) return { start: () => {} };

    const slides = Array.from(container.querySelectorAll(".slide"));
    const dotsEl = dotsId ? document.getElementById(dotsId) : null;
    const prevBtn = prevId ? document.getElementById(prevId) : null;
    const nextBtn = nextId ? document.getElementById(nextId) : null;
    const counterEl = counterId ? document.getElementById(counterId) : null;

    let current = 0;
    let timer = null;
    let isRunning = false;

    const dots = slides.map((_, idx) => {
      if (!dotsEl) return null;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slide-dot" + (idx === 0 ? " active" : "");
      btn.setAttribute("aria-label", `Go to slide ${idx + 1}`);
      btn.addEventListener("click", () => {
        goTo(idx);
        restart();
      });
      dotsEl.appendChild(btn);
      return btn;
    });

    function goTo(index) {
      if (!slides.length) return;
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
      dots.forEach((dot, i) => dot && dot.classList.toggle("active", i === current));
      if (counterEl) {
        counterEl.textContent = `${current + 1} / ${slides.length}`;
      }
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function start() {
      if (isRunning || slides.length <= 1) return;
      isRunning = true;
      timer = setInterval(next, intervalMs);
    }

    function restart() {
      clearInterval(timer);
      if (isRunning) {
        timer = setInterval(next, intervalMs);
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", () => { prev(); restart(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { next(); restart(); });

    goTo(0);
    if (autoStart) start();

    return { start };
  }

  createSlideshow({
    containerId: "venue-slideshow",
    dotsId: "venue-dots",
    prevId: "venue-prev",
    nextId: "venue-next",
    counterId: "venue-counter",
    intervalMs: 4200,
    autoStart: true,
  });

  // 4. Lightbox Zoom Modal for 10-Photo Gallery & MP4 Highlights Video
  const collageFigures = Array.from(document.querySelectorAll("#collage-grid .collage-item"));
  const singleVideoBox = document.getElementById("single-video-box");
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxVideo = document.getElementById("lightbox-video");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let activeLightboxIdx = 0;
  let lightboxMode = "photo"; // "photo" | "video"

  function openPhotoLightbox(index) {
    if (!collageFigures.length || !lightbox || !lightboxImg) return;
    lightboxMode = "photo";
    activeLightboxIdx = (index + collageFigures.length) % collageFigures.length;
    const fig = collageFigures[activeLightboxIdx];
    const img = fig.querySelector("img");
    if (!img) return;

    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.classList.add("hidden");
    }
    lightboxImg.classList.remove("hidden");
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || "Zoomed wedding gallery photo";

    if (lightboxPrev) lightboxPrev.classList.remove("hidden");
    if (lightboxNext) lightboxNext.classList.remove("hidden");

    if (lightboxCaption) {
      lightboxCaption.textContent = fig.getAttribute("data-caption") || img.alt || "";
    }
    lightbox.classList.remove("hidden");
  }

  function openVideoLightbox() {
    if (!lightbox || !lightboxVideo || !highlightsVideo) return;
    lightboxMode = "video";

    if (lightboxImg) lightboxImg.classList.add("hidden");
    lightboxVideo.classList.remove("hidden");
    lightboxVideo.src = highlightsVideo.currentSrc || highlightsVideo.src || "assets/videos/highlights.mp4";
    lightboxVideo.muted = false;
    lightboxVideo.play().catch(() => {});

    if (lightboxPrev) lightboxPrev.classList.add("hidden");
    if (lightboxNext) lightboxNext.classList.add("hidden");

    if (lightboxCaption) {
      lightboxCaption.textContent = "Morris & Angel — Highlights Reel";
    }
    lightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.add("hidden");
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.currentTime = 0;
    }
  }

  collageFigures.forEach((fig, idx) => {
    fig.addEventListener("click", () => openPhotoLightbox(idx));
  });

  if (singleVideoBox) {
    singleVideoBox.addEventListener("click", openVideoLightbox);
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
      if (lightboxMode === "photo") openPhotoLightbox(activeLightboxIdx - 1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
      if (lightboxMode === "photo") openPhotoLightbox(activeLightboxIdx + 1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (lightboxMode === "photo" && e.key === "ArrowLeft") openPhotoLightbox(activeLightboxIdx - 1);
    if (lightboxMode === "photo" && e.key === "ArrowRight") openPhotoLightbox(activeLightboxIdx + 1);
  });

  // 5. Interactive Scratch Card for Section 09 (Scratch to Reveal Photo & Hashtag)
  const scratchWrapper = document.getElementById("scratch-wrapper");
  const scratchCanvas = document.getElementById("scratch-canvas");
  const scratchPrompt = document.getElementById("scratch-prompt-overlay");

  if (scratchWrapper && scratchCanvas) {
    const ctx = scratchCanvas.getContext("2d");
    let isScratching = false;
    let isRevealed = false;

    function initScratchFoil() {
      if (!ctx || isRevealed) return;
      const rect = scratchWrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(rect.width, 260);
      const height = Math.max(rect.height, 360);

      scratchCanvas.width = width * dpr;
      scratchCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#7c9885");
      grad.addColorStop(0.5, "#6a8aa4");
      grad.addColorStop(1, "#526e5b");

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
      for (let y = 18; y < height; y += 26) {
        for (let x = 18; x < width; x += 26) {
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function getCanvasPoint(clientX, clientY) {
      const rect = scratchCanvas.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    }

    function checkScratchProgress() {
      if (!ctx || isRevealed) return;
      const imgData = ctx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
      let transparentPixels = 0;
      const step = 16;
      let sampled = 0;

      for (let i = 3; i < imgData.length; i += 4 * step) {
        sampled += 1;
        if (imgData[i] < 128) transparentPixels += 1;
      }

      if (sampled > 0 && transparentPixels / sampled > 0.36) {
        isRevealed = true;
        scratchCanvas.classList.add("is-cleared");
        if (scratchPrompt) scratchPrompt.classList.add("is-hidden");
      }
    }

    function scratchAt(clientX, clientY) {
      if (!ctx || isRevealed) return;
      if (scratchPrompt) scratchPrompt.classList.add("is-hidden");

      const pt = getCanvasPoint(clientX, clientY);
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 26, 0, Math.PI * 2);
      ctx.fill();
      checkScratchProgress();
    }

    scratchCanvas.addEventListener("pointerdown", (e) => {
      if (isRevealed) return;
      isScratching = true;
      scratchCanvas.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });

    scratchCanvas.addEventListener("pointermove", (e) => {
      if (!isScratching || isRevealed) return;
      scratchAt(e.clientX, e.clientY);
    });

    const stopScratch = () => {
      isScratching = false;
    };

    scratchCanvas.addEventListener("pointerup", stopScratch);
    scratchCanvas.addEventListener("pointercancel", stopScratch);

    initScratchFoil();
    window.addEventListener("resize", initScratchFoil);
  }

  // 6. Countdown to Sunday, December 27, 2026 at 03:00 PM Philippine Time (UTC+8)
  const eventDate = new Date("2026-12-27T15:00:00+08:00").getTime();
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-minutes");
  const secsEl = document.getElementById("cd-seconds");

  function updateCountdown() {
    if (!daysEl) return;
    const now = Date.now();
    const diff = Math.max(0, eventDate - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, "0");
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 7. Staggered Scroll Reveal
  document.querySelectorAll(".section").forEach((section) => {
    const items = section.querySelectorAll(".text-reveal");
    items.forEach((item, index) => {
      if (!item.style.getPropertyValue("--stagger")) {
        item.style.setProperty("--stagger", `${Math.min(index * 0.07, 0.45)}s`);
      }
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.querySelectorAll(".text-reveal").forEach((el) => {
            el.classList.add("in-view");
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const textObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          textObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".text-reveal").forEach((el) => {
    if (!el.closest("#couple")) {
      textObserver.observe(el);
    }
  });

  // 8. Simplified Name & Companion RSVP Submission to Google Sheets
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpStatusEl = document.getElementById("rsvp-status");
  const rsvpSubmitBtn = document.getElementById("rsvp-submit-btn");

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const guestNameInput = document.getElementById("guestName");
      const companionNameInput = document.getElementById("companionName");
      const attendanceRadio = document.querySelector('input[name="attendance"]:checked');

      const guestName = guestNameInput ? guestNameInput.value.trim() : "";
      const companionName = companionNameInput ? companionNameInput.value.trim() : "";
      const attendance = attendanceRadio ? attendanceRadio.value : "Joyfully Accepts";

      if (!guestName) {
        if (rsvpStatusEl) rsvpStatusEl.textContent = "Please enter your full name.";
        return;
      }

      const payload = {
        event: "M & A · Morris & Angel Wedding",
        guestName: guestName,
        companionName: companionName || "None",
        attendance: attendance,
      };

      const originalBtnText = rsvpSubmitBtn ? rsvpSubmitBtn.textContent : "SUBMIT RSVP";
      if (rsvpSubmitBtn) {
        rsvpSubmitBtn.disabled = true;
        rsvpSubmitBtn.textContent = "Sending RSVP...";
      }
      if (rsvpStatusEl) {
        rsvpStatusEl.textContent = "Recording your response...";
      }

      try {
        if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE") {
          throw new Error("Please paste your Google Apps Script Web App URL in js/main.js.");
        }

        const res = await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });

        const data = await res.json().catch(() => null);

        if (!res.ok || (data && data.status === "error")) {
          throw new Error((data && data.message) || "Server error while saving RSVP.");
        }

        if (rsvpStatusEl) {
          rsvpStatusEl.textContent = `Thank you, ${guestName}! Your RSVP (${attendance}) has been recorded.`;
        }
        rsvpForm.reset();
      } catch (err) {
        console.error("RSVP error:", err);
        if (rsvpStatusEl) {
          rsvpStatusEl.textContent =
            err.message || "Unable to send RSVP right now. Please try again shortly.";
        }
      } finally {
        if (rsvpSubmitBtn) {
          rsvpSubmitBtn.disabled = false;
          rsvpSubmitBtn.textContent = originalBtnText;
        }
      }
    });
  }
});