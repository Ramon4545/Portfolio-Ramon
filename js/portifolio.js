function enviarWhats(event) {

    event.preventDefault()

    const nome = document.getElementById('nome').value;
    const mensagem = document.getElementById('mensagem').value;
    const telefone = '5551993583140'

    const texto = `Olá me chamo ${nome}, ${mensagem}`
    const msngFormatada = encodeURIComponent(texto)

    const url = `https://wa.me/${telefone}/?text=${msngFormatada}`
    window.open(url, '_blank')
}

window.addEventListener("scroll", function () {
  const nav = document.querySelector(".header");
  if (window.scrollY > 100) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

const textosSlide = document.querySelectorAll(".slide-left");

const observerSlide = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);
textosSlide.forEach((el) => observerSlide.observe(el));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');
    }
  });
});

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

const burguer = document.getElementById('burguer');
const navbar = document.querySelector('.navbar');

burguer.addEventListener('click', () => {
    navbar.classList.toggle('active');
    
    if (navbar.classList.contains('active')) {
        burguer.textContent = 'close';
    } else {
        burguer.textContent = 'menu';
    }
});

const navLinks = document.querySelectorAll('.navbar a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        burguer.textContent = 'menu';
    });
});