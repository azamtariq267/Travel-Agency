  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  menuToggle.addEventListener("click", () => {
    mobileMenu.style.right =
      mobileMenu.style.right === "0px" ? "-100%" : "0px";
  });

