/* ============================================
   LOADER.JS — Sticker Trail Loading Sequence
   ============================================ */

class Loader {
  constructor(onComplete) {
    this.onComplete = onComplete;
    this.loader = document.querySelector('.loader');
    this.counter = document.querySelector('.loader-counter');
    this.trail = document.querySelector('.loader-sticker-trail');
    this.count = 0;
    this.tl = null;

    const baseStickers = [
      'Whisk_1fbea9f2193863c8e3b47bf2217f41fadr-removebg-preview.png',
      'Whisk_3947fc7d3c6d578a75b449ac859e012adr-removebg-preview.png',
      'Whisk_6b5e8a778020cc6996748cce7540bf12dr-removebg-preview (1).png',
      'Whisk_752a62d47a586e286b542148d8e1f6dfdr-removebg-preview.png',
      'Whisk_8324318d6754bee802148db161ff83b2dr-removebg-preview.png',
      'Whisk_90fffd46a975accbbdc4c2a5e7f2deb0dr-removebg-preview.png',
      'Whisk_9315b76c6e406369e3448253ffcb48dcdr-removebg-preview.png',
      'Whisk_a608f2e8d770082805e4fdc4d274591fdr-removebg-preview.png',
      'Whisk_e05954644c56a0098d34a9c24399cc49dr-removebg-preview.png',
      'Whisk_e5bbdce58f7b9fca0924c0a2faa3ea21dr-removebg-preview.png',
      'Whisk_e8d4289beae7a8fa26341b899ba22f29dr-removebg-preview.png', // Removed the (1) duplicate version
      'Whisk_ea5b5ececfd7a08a5e84794b95bc8957dr-removebg-preview.png',
      'Whisk_f288a749b14841d95e943aeea573c25adr-removebg-preview.png',
      'Whisk_f9385148d082432ab3e4f868f36b1985dr-removebg-preview.png'
    ];
    // Use exactly 18 stickers: the 14 original base stickers + 4 random duplicates
    const fourDuplicates = [...baseStickers].sort(() => Math.random() - 0.5).slice(0, 4);
    this.stickerFiles = [...baseStickers, ...fourDuplicates];
  }

  start() {
    if (prefersReducedMotion()) {
      this.loader.classList.add('hidden');
      if (this.onComplete) this.onComplete();
      return;
    }

    this._preloadStickers().then(() => this._animate());
  }

  _preloadStickers() {
    return Promise.all(this.stickerFiles.map(file => {
      return new Promise(resolve => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = `images/${file}`;
      });
    }));
  }

  _animate() {
    const shuffled = [...this.stickerFiles].sort(() => Math.random() - 0.5);
    const total = shuffled.length;

    // Create sticker elements positioned along a trail
    const stickerData = shuffled.map((file, i) => {
      const img = document.createElement('img');
      img.src = `images/${file}`;
      img.alt = '';
      img.className = 'loader-sticker';
      img.draggable = false;

      const progress = i / (total - 1);
      const xPct = 3 + progress * 80; // 3% to 83% — full wide trail
      const yBase = 44;
      const yOffset = (Math.random() - 0.5) * 14;
      const rot = (Math.random() - 0.5) * 24;

      img.style.left = `${xPct}%`;
      img.style.top = `${yBase + yOffset}%`;
      img.style.zIndex = i;

      // Initial state via GSAP
      gsap.set(img, {
        xPercent: -50,
        yPercent: -50,
        rotation: rot,
        scale: 0,
        opacity: 0,
      });

      this.trail.appendChild(img);
      return { el: img, rot };
    });

    // Build timeline
    this.tl = gsap.timeline({
      onComplete: () => this._exit(stickerData)
    });

    // Counter: 0 → 100
    this.tl.to(this, {
      count: 100,
      duration: 2.8,
      ease: 'power2.inOut',
      onUpdate: () => {
        this.counter.textContent = Math.round(this.count);
      }
    }, 0);

    // Stickers stamp in one by one
    stickerData.forEach((s, i) => {
      const delay = (i / total) * 2.2;

      this.tl.to(s.el, {
        scale: 1,
        opacity: 1,
        duration: 0.35,
        ease: 'back.out(1.7)',
      }, delay);
    });

    // Hold
    this.tl.to({}, { duration: 0.5 });
  }

  _exit(stickerData) {
    const exitTl = gsap.timeline({
      onComplete: () => {
        this.loader.classList.add('hidden');
        if (this.onComplete) this.onComplete();
      }
    });

    // Scatter stickers outward
    stickerData.forEach((s, i) => {
      exitTl.to(s.el, {
        y: -80 - Math.random() * 120,
        x: (Math.random() - 0.5) * 200,
        opacity: 0,
        scale: 0.5,
        rotation: `+=${(Math.random() - 0.5) * 40}`,
        duration: 0.45,
        ease: 'power2.in',
      }, i * 0.02);
    });

    // Counter fades
    exitTl.to(this.counter, {
      opacity: 0,
      y: 20,
      duration: 0.35,
      ease: 'power2.in',
    }, 0);

    // Loader slides up
    exitTl.to(this.loader, {
      yPercent: -100,
      duration: 0.7,
      ease: 'power3.inOut',
    }, 0.25);
  }
}
