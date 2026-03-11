document.addEventListener("DOMContentLoaded", () => {
  const burgerOpen = document.getElementById("burger-open");
  const burgerClose = document.getElementById("burger-close");
  const mobileMenu = document.getElementById("mobile-menu");
  const body = document.body;

  // Открыть меню
  burgerOpen.addEventListener("click", () => {
    mobileMenu.classList.add("is-open");
    body.classList.add("stop-scroll");
  });

  // Закрыть меню
  burgerClose.addEventListener("click", () => {
    mobileMenu.classList.remove("is-open");
    body.classList.remove("stop-scroll");
  });

  // Закрытие при клике на ссылку
  const menuLinks = document.querySelectorAll(".mobile-menu__link");
  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("is-open");
      body.classList.remove("stop-scroll");
    });
  });
});
