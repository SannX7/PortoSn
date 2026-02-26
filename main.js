// 1. Smooth Scroll untuk semua link menu
document.querySelectorAll('.nav-links a').forEach(link => {
    link.onclick = function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetSection.offsetTop - 70, // Offset agar tidak tertutup navbar
            behavior: 'smooth'
        });
    };
});

// 2. Highlighting menu saat di-scroll (Auto Active)
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.onscroll = () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    });

    // Efek navbar mengecil/solid saat scroll
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = "10px 5%";
        navbar.style.background = "rgba(0,0,0,0.9)";
    } else {
        navbar.style.padding = "15px 5%";
        navbar.style.background = "rgba(0,0,0,0.5)";
    }
};
