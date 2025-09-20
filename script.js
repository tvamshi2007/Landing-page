// Button ripple effect
document.querySelector('.btn-primary').addEventListener('click', function(e){
    const ripple = document.createElement("span");
    ripple.classList.add('ripple');
    this.appendChild(ripple);
    const rect = this.getBoundingClientRect();
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    ripple.addEventListener('animationend', () => ripple.remove());
    // Scroll to features section smoothly
    document.getElementById('features').scrollIntoView({behavior: 'smooth'});
  });
  
  // Navbar background on scroll
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 30) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });