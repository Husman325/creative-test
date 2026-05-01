const elements = document.querySelectorAll('.card, .about-text, .contact-box');

window.addEventListener('scroll', () => {
  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    if(position < window.innerHeight - 50){
      el.classList.add('show');
    }
  });

  document.querySelector('.header')
    .classList.toggle('scrolled', window.scrollY > 50);
});