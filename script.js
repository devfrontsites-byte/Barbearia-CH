 // MENU MOBILE

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // FECHAR MENU AO CLICAR

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });

    // SCROLL REVEAL

    const reveals = document.querySelectorAll('.reveal');

    function revealOnScroll() {

      reveals.forEach(item => {

        const windowHeight = window.innerHeight;
        const revealTop = item.getBoundingClientRect().top;
        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){
          item.classList.add('active');
        }

      });

    }

    window.addEventListener('scroll', revealOnScroll);

    revealOnScroll();