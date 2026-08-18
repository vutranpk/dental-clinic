document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("hero-scroll-canvas");
  if (!canvas) return;
  
  const context = canvas.getContext("2d");
  const wrapper = document.getElementById("hero-scroll-wrapper");
  
  // Set logical size for canvas to ensure high resolution rendering (1920x1080)
  // CSS object-fit: cover handles the display sizing
  const canvasWidth = 1920;
  const canvasHeight = 1080;
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  
  const frameCount = 121;
  const currentFrame = index => (
    `assets/sequence/hero${index.toString().padStart(3, '0')}.webp`
  );
  
  const images = [];
  let imagesLoaded = 0;
  
  // Helper to draw image imitating object-fit: cover
  const drawImageCover = (img) => {
    // Clear canvas
    context.clearRect(0, 0, canvasWidth, canvasHeight);
    
    const imgRatio = img.width / img.height;
    const canvasRatio = canvasWidth / canvasHeight;
    let renderWidth, renderHeight, x, y;

    if (canvasRatio > imgRatio) {
      renderWidth = canvasWidth;
      renderHeight = canvasWidth / imgRatio;
      x = 0;
      y = (canvasHeight - renderHeight) / 2;
    } else {
      renderWidth = canvasHeight * imgRatio;
      renderHeight = canvasHeight;
      x = (canvasWidth - renderWidth) / 2;
      y = 0;
    }
    
    context.drawImage(img, x, y, renderWidth, renderHeight);
  };
  
  const loadImages = () => {
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        imagesLoaded++;
        // Draw the first frame as soon as it loads
        if (i === 0) {
          drawImageCover(img);
        }
      };
      images.push(img);
    }
  };
  
  // Start preloading
  loadImages();
  
  // Inertia and smooth scrolling state (Pure Lerp to prevent bounce)
  let targetFrameIndex = 0;
  let currentFrameIndex = 0;
  let lastDrawnFrameIndex = -1;
  const ease = 0.03; // Extremely low ease for long, non-bouncing inertia

  // Continuous render loop for interpolation
  const renderLoop = () => {
    // Pure Lerp (Exponential Ease-Out) - NEVER overshoots or bounces back
    currentFrameIndex += (targetFrameIndex - currentFrameIndex) * ease;
    
    // Determine the actual frame to draw (clamped)
    let frameToDraw = Math.round(currentFrameIndex);
    frameToDraw = Math.max(0, Math.min(frameCount - 1, frameToDraw));
    
    // Only draw if the frame changed and image is loaded
    if (frameToDraw !== lastDrawnFrameIndex && images[frameToDraw] && images[frameToDraw].complete) {
      drawImageCover(images[frameToDraw]);
      lastDrawnFrameIndex = frameToDraw;
    }
    
    // Smooth text transitions
    const smoothProgress = currentFrameIndex / Math.max(1, frameCount - 1);
    
    // Block 1 (Hero text): Visible 0 to 0.4, fades out to 0.55
    const text1 = document.getElementById("hero-text-1");
    if (text1) {
      if (smoothProgress <= 0.4) {
        text1.style.opacity = 1;
        text1.style.transform = `translateY(0px)`;
        text1.style.pointerEvents = "auto";
      } else if (smoothProgress > 0.4 && smoothProgress <= 0.55) {
        let p = (smoothProgress - 0.4) / 0.15;
        text1.style.opacity = 1 - p;
        text1.style.transform = `translateY(-${p * 40}px)`;
        text1.style.pointerEvents = "none";
      } else {
        text1.style.opacity = 0;
        text1.style.transform = `translateY(-40px)`;
        text1.style.pointerEvents = "none";
      }
    }
    
    // Keep looping
    requestAnimationFrame(renderLoop);
  };

  // Start the render loop
  renderLoop();
  
  // Update target frame on scroll
  window.addEventListener('scroll', () => {
    const wrapperRect = wrapper.getBoundingClientRect();
    const wrapperTop = wrapperRect.top + window.scrollY; // should be 0 for Hero
    const scrollableDistance = wrapper.offsetHeight - window.innerHeight;
    
    // Calculate progress (0 to 1)
    let scrollProgress = (window.scrollY - wrapperTop) / scrollableDistance;
    scrollProgress = Math.max(0, Math.min(1, scrollProgress)); // clamp between 0 and 1
    
    // Determine the target frame index (0 to 120)
    targetFrameIndex = Math.min(
      frameCount - 1,
      Math.floor(scrollProgress * frameCount)
    );
  });
});
