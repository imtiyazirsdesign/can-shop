 window.addEventListener("scroll", () => {
    document.querySelector(".can-navbar")
      .classList.toggle("scrolled", window.scrollY > 20);
  });



