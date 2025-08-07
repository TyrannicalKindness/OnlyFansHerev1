const endDate = new Date();
endDate.setDate(endDate.getDate() + 25);

function updateCountdown() {
    const now = new Date();
    const timeLeft = endDate - now;

    if (timeLeft <= 0) {
        const countdownElement = document.getElementById('countdown');
        if (countdownElement) {
            countdownElement.innerHTML = 'Sale Ended!';
        }
        return;
    }

    const daysElem = document.getElementById('days');
    const hoursElem = document.getElementById('hours');
    const minutesElem = document.getElementById('minutes');
    const secondsElem = document.getElementById('seconds');

    if (daysElem && hoursElem && minutesElem && secondsElem) {
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        daysElem.textContent = String(days).padStart(2, '0');
        hoursElem.textContent = String(hours).padStart(2, '0');
        minutesElem.textContent = String(minutes).padStart(2, '0');
        secondsElem.textContent = String(seconds).padStart(2, '0');
    }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Hamburger menu toggle
document.addEventListener('DOMContentLoaded', function () {
  const hamburgerMenu = document.getElementById('hamburger-menu');
  const hamburgerDropdown = document.getElementById('hamburger-dropdown');

  if (hamburgerMenu && hamburgerDropdown) {
    hamburgerMenu.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true' || false;
      this.setAttribute('aria-expanded', !expanded);
      if (hamburgerDropdown.style.display === 'flex') {
        hamburgerDropdown.style.display = 'none';
        hamburgerDropdown.setAttribute('aria-hidden', 'true');
      } else {
        hamburgerDropdown.style.display = 'flex';
        hamburgerDropdown.setAttribute('aria-hidden', 'false');
      }
    });

    // Keyboard accessibility for hamburger menu button
    hamburgerMenu.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });

    // Toggle nested catalogue dropdown inside hamburger menu
    const dropdownLinks = hamburgerDropdown.querySelectorAll('li.dropdown > a.dropbtn, li.dropdown > a');

    dropdownLinks.forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const parentLi = this.parentElement;
        const isOpen = parentLi.classList.contains('open');
        if (isOpen) {
          parentLi.classList.remove('open');
          this.setAttribute('aria-expanded', 'false');
        } else {
          parentLi.classList.add('open');
          this.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // Initialize Swiper slider for featured products
  const swiper = new Swiper('.swiper', {
    loop: true,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    a11y: {
      enabled: true,
      prevSlideMessage: 'Previous slide',
      nextSlideMessage: 'Next slide',
      paginationBulletMessage: 'Go to slide {{index}}',
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
  });
});
