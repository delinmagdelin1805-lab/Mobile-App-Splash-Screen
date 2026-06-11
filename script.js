/* Splash Animation */

window.addEventListener("load", () => {

  const content =
    document.querySelector(".content");

  /* Fade Effect */

  content.style.opacity = "0";

  setTimeout(() => {

    content.style.transition =
      "1.2s ease";

    content.style.opacity = "1";

  }, 300);

});