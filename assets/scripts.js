document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if(navToggle && navLinks){
    navToggle.addEventListener('click', function(e){
      navLinks.classList.toggle('open');
      navToggle.classList.toggle('active'); // add/remove active for animation
      e.stopPropagation();
    });
    document.addEventListener('click', function(e){
      if(navLinks.classList.contains('open')){
        // Only close if click is outside navLinks and navToggle
        if(!navLinks.contains(e.target) && !navToggle.contains(e.target)){
          navLinks.classList.remove('open');
          navToggle.classList.remove('active'); // remove animation
        }
      }
    });
  }

  // Dropdown Get a Quote: improved behavior
  (function(){
    var dropdown = document.querySelector('.dropdown');
    if(!dropdown) return;
    var btn = dropdown.querySelector('.dropdown-btn');
    var menu = dropdown.querySelector('.dropdown-menu');

    function openMenu(){
      dropdown.classList.add('open');
      btn.setAttribute('aria-expanded','true');
    }
    function closeMenu(){
      dropdown.classList.remove('open');
      btn.setAttribute('aria-expanded','false');
    }

    btn.addEventListener('click', function(e){
      e.stopPropagation();
      if(dropdown.classList.contains('open')) closeMenu(); else openMenu();
    });

    // Close when clicking outside
    document.addEventListener('click', function(e){
      if(!dropdown.contains(e.target)) closeMenu();
    });

    // Keyboard support
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape') closeMenu();
    });
  })();

  // Hero Get a Quote dropdown behavior (enhanced)
  (function(){
    var heroBtn = document.getElementById('heroGetQuoteBtn');
    var heroMenu = document.getElementById('heroQuoteMenu');
    var heroWrap = heroBtn ? heroBtn.parentElement : null;
    if(!heroBtn || !heroMenu) return;

    function isSmall(){ return window.innerWidth < 900; }
    function openHero(){
      if(isSmall()){
        // make centered modal
        heroMenu.classList.add('centered');
        // create overlay
        var overlay = document.createElement('div'); overlay.className = 'hero-dropdown-overlay';
        overlay.addEventListener('click', closeHero);
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
      } else {
        heroMenu.classList.remove('centered');
      }
      heroWrap.classList.add('open');
      heroBtn.setAttribute('aria-expanded','true');
    }
    function closeHero(){
      heroWrap.classList.remove('open');
      heroBtn.setAttribute('aria-expanded','false');
      // remove overlay if present
      var overlay = document.querySelector('.hero-dropdown-overlay');
      if(overlay) { overlay.remove(); document.body.style.overflow = ''; }
      // ensure centered class removed on close (so absolute works next time)
      heroMenu.classList.remove('centered');
    }

    heroBtn.addEventListener('click', function(e){
      e.stopPropagation();
      if(heroWrap.classList.contains('open')) closeHero(); else openHero();
    });

    // close when clicking outside
    document.addEventListener('click', function(e){ if(heroWrap && !heroWrap.contains(e.target)) closeHero(); });
    // keyboard
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeHero(); });
    // close when clicking a menu link (also remove overlay)
    heroMenu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ closeHero(); }); });

    // handle window resize: if open and changed size, re-evaluate centered state
    window.addEventListener('resize', function(){ if(heroWrap && heroWrap.classList.contains('open')){
      if(isSmall()) heroMenu.classList.add('centered'); else heroMenu.classList.remove('centered');
    }});
  })();

  // Auto-assign data-aos with stagger for groups (if not already set)
  function applyAosStagger(selector, effect='fade-up', base=80, step=80){
    var els = document.querySelectorAll(selector);
    if(!els || els.length===0) return;
    els.forEach(function(el, i){
      if(!el.hasAttribute('data-aos')){
        el.setAttribute('data-aos', effect);
        el.setAttribute('data-aos-delay', String(base + (i * step)));
      }
    });
  }

  // Apply to common groups
  applyAosStagger('.service-card', 'fade-up', 80, 60);
  applyAosStagger('.feature-card', 'fade-up', 80, 60);
  applyAosStagger('.post-card', 'fade-up', 80, 80);
  applyAosStagger('.footer-inner > div', 'fade-up', 80, 80);
  applyAosStagger('.about-row > div', 'fade-up', 60, 80);

  // Initialize AOS (professional settings)
  (function initAOS(){
    // respect prefers-reduced-motion
    var reduce = (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var disableOnSmall = function(){ return window.innerWidth < 480; };

    if(window.AOS && !reduce){
      AOS.init({
        duration: 760,
        easing: 'ease-out-cubic',
        once: true,
        mirror: false,
        offset: 90,
        delay: 0,
        anchorPlacement: 'top-bottom',
        disable: disableOnSmall
      });
      // Refresh after images load to ensure correct offsets
      window.addEventListener('load', function(){ if(window.AOS) AOS.refresh(); });
      // refresh on resize (debounced)
      var rto; window.addEventListener('resize', function(){ clearTimeout(rto); rto = setTimeout(function(){ if(window.AOS) AOS.refresh(); }, 250); });
    }
  })();

  // FAQ accordion: only one open at a time
  var faqDetails = document.querySelectorAll('#faq .faq-list details');
  if(faqDetails && faqDetails.length){
    faqDetails.forEach(function(det){
      det.addEventListener('toggle', function(e){
        if(det.open){
          // close others
          faqDetails.forEach(function(other){ if(other !== det && other.open) other.removeAttribute('open'); });
        }
      });
    });
    // keyboard: Enter/Space on summary toggles
    document.querySelectorAll('#faq .faq-list summary').forEach(function(s){
      s.setAttribute('tabindex','0');
      s.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); s.parentElement.toggleAttribute('open'); } });
    });
  }
});

// Auto-play/pause Allaccesstrip background video when visible
(function(){
  var vid = document.getElementById('allaccesstripVideo');
  var section = document.getElementById('who');
  if(vid && section && 'IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          // try play
          var p = vid.play();
          if(p && p.then) p.catch(function(){});
        } else {
          vid.pause();
        }
      });
    },{threshold:0.45});
    io.observe(section);
  }
})();

// Topbar marquee setup: duplicate content into a scrolling track
(function(){
  var topbar = document.querySelector('.topbar');
  var container = topbar ? topbar.querySelector('.topbar-marquee') : null;
  if(!container) return;
  // wrap existing .marquee-content into track and duplicate
  var content = container.querySelector('.marquee-content');
  if(!content) return;
  var track = document.createElement('div');
  track.className = 'marquee-track';
  // create two copies for seamless scroll
  var copy1 = content.cloneNode(true);
  var copy2 = content.cloneNode(true);
  track.appendChild(copy1);
  track.appendChild(copy2);
  // clear container and append track
  container.innerHTML = '';
  container.appendChild(track);
})();
