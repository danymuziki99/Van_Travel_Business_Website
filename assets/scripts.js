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

  // Initialize AOS (Animate On Scroll) when DOM is ready
  if(window.AOS){
    AOS.init({ duration: 900, once: true });
    // ensure AOS recalculates positions after any dynamic changes
    window.addEventListener('load', function(){ if(window.AOS) AOS.refresh(); });
    window.addEventListener('resize', function(){ if(window.AOS) AOS.refresh(); });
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
