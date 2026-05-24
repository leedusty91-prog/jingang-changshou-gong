/**
 * 金刚长寿功跟练助手 - 极简老年人版逻辑
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const vajraVideo = document.getElementById('vajraVideo');
  const longevityVideo = document.getElementById('longevityVideo');
  
  const btnPlayVajra = document.getElementById('btnPlayVajra');
  const btnPlayLongevity = document.getElementById('btnPlayLongevity');

  // Screen Wake Lock State
  let wakeLock = null;

  // --- Wake Lock functions ---
  async function requestWakeLock() {
    if (!('wakeLock' in navigator)) return;
    try {
      if (!wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        console.log('屏幕常亮已开启');
      }
    } catch (err) {
      console.warn('开启屏幕常亮失败:', err);
    }
  }

  function releaseWakeLock() {
    if (wakeLock) {
      wakeLock.release();
      wakeLock = null;
      console.log('屏幕常亮已解除');
    }
  }

  // Auto-acquire wake lock if app becomes active again and a video is playing
  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState === 'visible') {
      if (!vajraVideo.paused || !longevityVideo.paused) {
        await requestWakeLock();
      }
    }
  });

  // --- Save / Restore Progress ---
  const VAJRA_PROGRESS_KEY = 'progress_vajra';
  const LONGEVITY_PROGRESS_KEY = 'progress_longevity';

  // Restore saved progress on load
  const savedVajraTime = localStorage.getItem(VAJRA_PROGRESS_KEY);
  if (savedVajraTime) {
    vajraVideo.currentTime = parseFloat(savedVajraTime);
  }

  const savedLongevityTime = localStorage.getItem(LONGEVITY_PROGRESS_KEY);
  if (savedLongevityTime) {
    longevityVideo.currentTime = parseFloat(savedLongevityTime);
  }

  // Periodic saving of progress (every 3 seconds)
  setInterval(() => {
    if (!vajraVideo.paused && vajraVideo.currentTime > 0) {
      localStorage.setItem(VAJRA_PROGRESS_KEY, vajraVideo.currentTime);
    }
    if (!longevityVideo.paused && longevityVideo.currentTime > 0) {
      localStorage.setItem(LONGEVITY_PROGRESS_KEY, longevityVideo.currentTime);
    }
  }, 3000);

  // Clear progress on video ended
  vajraVideo.addEventListener('ended', () => {
    localStorage.removeItem(VAJRA_PROGRESS_KEY);
    releaseWakeLock();
  });
  longevityVideo.addEventListener('ended', () => {
    localStorage.removeItem(LONGEVITY_PROGRESS_KEY);
    releaseWakeLock();
  });

  // Release wake lock when both videos are paused/ended
  function checkAndReleaseWakeLock() {
    if (vajraVideo.paused && longevityVideo.paused) {
      releaseWakeLock();
    }
  }
  vajraVideo.addEventListener('pause', checkAndReleaseWakeLock);
  longevityVideo.addEventListener('pause', checkAndReleaseWakeLock);

  // --- Button & Video Controls ---

  // Play Jin Gang Gong (Vajra)
  btnPlayVajra.addEventListener('click', () => {
    // 1. Pause the other video
    if (!longevityVideo.paused) {
      longevityVideo.pause();
    }
    // 2. Play current video
    if (vajraVideo.paused) {
      vajraVideo.play().then(requestWakeLock).catch(console.error);
    } else {
      vajraVideo.pause();
    }
  });

  // Play Chang Shou Gong (Longevity)
  btnPlayLongevity.addEventListener('click', () => {
    // 1. Pause the other video
    if (!vajraVideo.paused) {
      vajraVideo.pause();
    }
    // 2. Play current video
    if (longevityVideo.paused) {
      longevityVideo.play().then(requestWakeLock).catch(console.error);
    } else {
      longevityVideo.pause();
    }
  });

  // Select icons inside buttons
  const playIconVajra = btnPlayVajra.querySelector('.play-icon');
  const pauseIconVajra = btnPlayVajra.querySelector('.pause-icon');
  const playIconLongevity = btnPlayLongevity.querySelector('.play-icon');
  const pauseIconLongevity = btnPlayLongevity.querySelector('.pause-icon');

  // Sync button state (toggle SVG icons)
  function updateButtonStates() {
    if (!vajraVideo.paused) {
      playIconVajra.classList.add('hidden');
      pauseIconVajra.classList.remove('hidden');
      btnPlayVajra.setAttribute('aria-label', '暂停金刚功');
    } else {
      playIconVajra.classList.remove('hidden');
      pauseIconVajra.classList.add('hidden');
      btnPlayVajra.setAttribute('aria-label', '播放金刚功');
    }

    if (!longevityVideo.paused) {
      playIconLongevity.classList.add('hidden');
      pauseIconLongevity.classList.remove('hidden');
      btnPlayLongevity.setAttribute('aria-label', '暂停长寿功');
    } else {
      playIconLongevity.classList.remove('hidden');
      pauseIconLongevity.classList.add('hidden');
      btnPlayLongevity.setAttribute('aria-label', '播放长寿功');
    }
  }

  // --- Auto-fullscreen in Landscape ---
  function handleLandscapeFullscreen(video) {
    if (video.paused) return;
    const isLandscape = window.innerWidth > window.innerHeight;
    if (isLandscape) {
      if (video.requestFullscreen) {
        video.requestFullscreen().catch(err => console.log('横屏全屏播放激活失败:', err));
      } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
      }
    }
  }

  // Add event listeners to update UI buttons and enforce single video play
  vajraVideo.addEventListener('play', () => {
    if (!longevityVideo.paused) {
      longevityVideo.pause();
    }
    updateButtonStates();
    handleLandscapeFullscreen(vajraVideo);
  });

  vajraVideo.addEventListener('pause', updateButtonStates);

  longevityVideo.addEventListener('play', () => {
    if (!vajraVideo.paused) {
      vajraVideo.pause();
    }
    updateButtonStates();
    handleLandscapeFullscreen(longevityVideo);
  });

  longevityVideo.addEventListener('pause', updateButtonStates);

  // Auto-fullscreen when rotating device while playing
  window.addEventListener('resize', () => {
    handleLandscapeFullscreen(vajraVideo);
    handleLandscapeFullscreen(longevityVideo);
  });
  window.addEventListener('orientationchange', () => {
    setTimeout(() => {
      handleLandscapeFullscreen(vajraVideo);
      handleLandscapeFullscreen(longevityVideo);
    }, 200); // Small delay to let viewport sizes stabilize
  });
});
