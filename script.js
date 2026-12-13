
document.addEventListener("DOMContentLoaded", () => {

  const links = document.querySelectorAll(".link");

  links.forEach((link, index) => {

    link.style.opacity = "0";
    link.style.transform = "translateY(12px)";

    setTimeout(() => {

      link.style.opacity = "1";
      link.style.transform = "translateY(0)";

    }, 250 + index * 100);

  });

});
