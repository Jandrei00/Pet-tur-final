/* ============================================
   PETS FELIZES — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------
     NAVBAR: scroll + hamburger
  ---------------------------------------- */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
    });
  });

  /* ----------------------------------------
     HERO CAROUSEL
  ---------------------------------------- */
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  let currentSlide = 0;
  let autoSlideInterval;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }

  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 4000);
  }
  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  }

  if (prevBtn) prevBtn.addEventListener('click', function () { prevSlide(); resetAutoSlide(); });
  if (nextBtn) nextBtn.addEventListener('click', function () { nextSlide(); resetAutoSlide(); });
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { goToSlide(i); resetAutoSlide(); });
  });

  // Touch swipe support
  var touchStartX = 0;
  var carouselTrack = document.getElementById('carousel-track');
  if (carouselTrack) {
    carouselTrack.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    carouselTrack.addEventListener('touchend', function (e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) { nextSlide(); } else { prevSlide(); }
        resetAutoSlide();
      }
    }, { passive: true });
  }

  startAutoSlide();

  /* ----------------------------------------
     SCROLL ANIMATIONS (Intersection Observer)
  ---------------------------------------- */
  var animatedEls = document.querySelectorAll('[data-animate]');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  animatedEls.forEach(function (el) {
    observer.observe(el);
  });

  /* ----------------------------------------
     SCROLL TO TOP BUTTON
  ---------------------------------------- */
  var scrollTopBtn = document.getElementById('scroll-top');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----------------------------------------
     SMOOTH SCROLL FOR ANCHOR LINKS
  ---------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = 80; // navbar height
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ----------------------------------------
     CONTACT FORM VALIDATION & SUBMISSION
  ---------------------------------------- */
  var form = document.getElementById('contact-form');
  var submitBtn = document.getElementById('submit-btn');
  var formSuccess = document.getElementById('form-success');

  function showError(inputId, errorId, msg) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    if (input) input.classList.add('error');
    if (error) error.textContent = msg;
  }
  function clearError(inputId, errorId) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    if (input) input.classList.remove('error');
    if (error) error.textContent = '';
  }

  if (form) {
    // Real-time clearing
    document.getElementById('name').addEventListener('input', function () { clearError('name', 'name-error'); });
    document.getElementById('email').addEventListener('input', function () { clearError('email', 'email-error'); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name) {
        showError('name', 'name-error', 'Por favor, informe seu nome.');
        valid = false;
      } else {
        clearError('name', 'name-error');
      }

      if (!email || !emailRegex.test(email)) {
        showError('email', 'email-error', 'Por favor, informe um e-mail válido.');
        valid = false;
      } else {
        clearError('email', 'email-error');
      }

      if (!valid) return;

      // Simulate sending
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      setTimeout(function () {
        submitBtn.textContent = 'Mensagem enviada ✓';
        formSuccess.classList.add('show');
        form.reset();
        setTimeout(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Enviar mensagem';
          formSuccess.classList.remove('show');
        }, 5000);
      }, 1200);
    });
  }

  /* ----------------------------------------
     ACTIVE NAV LINK ON SCROLL
  ---------------------------------------- */
  var sections = document.querySelectorAll('section[id]');
  var navLinksAll = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', function () {
    var scrollY = window.pageYOffset;
    sections.forEach(function (section) {
      var sectionTop = section.offsetTop - 120;
      var sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinksAll.forEach(function (link) {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + section.id) {
            link.style.color = '#E07B39';
          }
        });
      }
    });
  });

});
