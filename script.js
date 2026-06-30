document.addEventListener('DOMContentLoaded', () => {
  const filmRows = document.querySelectorAll('.film-row');
  const posterImages = document.querySelectorAll('.poster-img');
  
  // ==========================================================================
  // FILM ROW HOVER & INTERACTION
  // ==========================================================================
  filmRows.forEach((row) => {
    row.addEventListener('mouseenter', () => {
      // Remove active states from all rows
      filmRows.forEach(r => r.classList.remove('active'));
      // Add active state to current row
      row.classList.add('active');
      
      // Update the active poster image in the central frame
      const index = row.getAttribute('data-index');
      posterImages.forEach((img) => {
        if (img.getAttribute('data-index') === index) {
          img.classList.add('active');
        } else {
          img.classList.remove('active');
        }
      });
    });
  });

  // ==========================================================================
  // PREMIUM CUSTOM CURSOR WITH LERP (LINEAR INTERPOLATION)
  // ==========================================================================
  const cursorRing = document.getElementById('custom-cursor');
  const cursorDot = document.getElementById('custom-cursor-dot');
  
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  
  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot moves instantly with the cursor
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });
  
  // Linear interpolation for organic lag effect on the cursor ring
  function animateCursor() {
    const lerpFactor = 0.15; // Smoothness factor
    ringX += (mouseX - ringX) * lerpFactor;
    ringY += (mouseY - ringY) * lerpFactor;
    
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Add event listeners for hover state scaling
  const interactiveElements = document.querySelectorAll('a, button, .menu-btn');
  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('hovering-link');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovering-link');
    });
  });

  // Hover states for the main film rows
  filmRows.forEach((row) => {
    row.addEventListener('mouseenter', () => {
      document.body.classList.add('hovering-row');
    });
    row.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovering-row');
    });
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    cursorRing.style.opacity = '0';
    cursorDot.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursorRing.style.opacity = '1';
    cursorDot.style.opacity = '1';
  });

  // ==========================================================================
  // ELEGANT NAVIGATION MENU OVERLAY
  // ==========================================================================
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');
  const menuOverlay = document.getElementById('menu-overlay');

  function openMenu() {
    menuOverlay.classList.add('open');
    menuOverlay.setAttribute('aria-hidden', 'false');
    // Scale up cursor ring slightly inside dark menu
    document.body.style.setProperty('--text-primary', '#f5f3ef');
  }

  function closeMenu() {
    menuOverlay.classList.remove('open');
    menuOverlay.setAttribute('aria-hidden', 'true');
    // Reset cursor color variables
    document.body.style.setProperty('--text-primary', '#121212');
  }

  menuToggleBtn.addEventListener('click', openMenu);
  menuCloseBtn.addEventListener('click', closeMenu);

  // Close menu on pressing Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOverlay.classList.contains('open')) {
      closeMenu();
    }
  });

  // ==========================================================================
  // MOBILE BOTTOM SHEET DRAWER LOGIC
  // ==========================================================================
  const bottomSheet = document.getElementById('bottom-sheet');
  const bottomSheetCloseBtn = document.getElementById('bottom-sheet-close-btn');
  const bottomSheetBackdrop = document.getElementById('bottom-sheet-backdrop');

  function openBottomSheet(row) {
    const titleText = row.querySelector('.film-title').innerText;
    const quoteText = row.querySelector('.film-quote').innerText;
    const posterSrc = row.getAttribute('data-poster');
    
    const bsTitle = document.getElementById('bottom-sheet-title');
    const bsQuote = document.getElementById('bottom-sheet-quote');
    const bsPoster = document.getElementById('bottom-sheet-poster');
    
    bsTitle.innerText = titleText;
    bsQuote.innerText = quoteText;
    bsPoster.src = posterSrc;
    bsPoster.alt = `${titleText} Poster`;
    
    bottomSheet.classList.add('open');
    bottomSheet.setAttribute('aria-hidden', 'false');
  }

  function closeBottomSheet() {
    bottomSheet.classList.remove('open');
    bottomSheet.setAttribute('aria-hidden', 'true');
  }

  // Row tap handler specifically for mobile size
  filmRows.forEach((row) => {
    row.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        openBottomSheet(row);
      }
    });
  });

  if (bottomSheetCloseBtn) {
    bottomSheetCloseBtn.addEventListener('click', closeBottomSheet);
  }
  if (bottomSheetBackdrop) {
    bottomSheetBackdrop.addEventListener('click', closeBottomSheet);
  }

  // Also close bottom sheet on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bottomSheet && bottomSheet.classList.contains('open')) {
      closeBottomSheet();
    }
  });
});
