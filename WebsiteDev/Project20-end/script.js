const box = document.getElementById("box");
      const box1 = document.getElementById("box1");
      const box2 = document.getElementById("box2");
      const home = document.getElementById("home");
      const nav = document.getElementById("nav");
      nav.style.transition = "all 0.5s ease";
      box.style.transition = "all 0.35s ease";
      box1.style.transition = "all 0.35s ease";
      box2.style.transition = "all 0.35s ease";
      home.style.transition = "all 0.35s ease";

      box.addEventListener("mouseenter", () => {
        box.classList.add(
          "opacity-100",
          "rounded-8",
          "bg-danger",
          "bg-opacity-80",
        );
      });

      box.addEventListener("mouseleave", () => {
        box.classList.remove(
          "opacity-100",
          "rounded-8",
          "bg-danger",
          "bg-opacity-80",
        );
      });

      box1.addEventListener("mouseenter", () => {
        box1.classList.add(
          "opacity-100",
          "rounded-8",
          "bg-danger",
          "bg-opacity-80",
        );
      });

      box1.addEventListener("mouseleave", () => {
        box1.classList.remove(
          "opacity-100",
          "rounded-8",
          "bg-danger",
          "bg-opacity-80",
        );
      });

      box2.addEventListener("mouseenter", () => {
        box2.classList.add(
          "opacity-100",
          "rounded-8",
          "bg-danger",
          "bg-opacity-80",
        );
      });

      box2.addEventListener("mouseleave", () => {
        box2.classList.remove(
          "opacity-100",
          "rounded-8",
          "bg-danger",
          "bg-opacity-80",
        );
      });

      home.addEventListener("mouseenter", () => {
        home.classList.add(
          "opacity-100",
          "rounded-circle",
          "bg-danger",
          "bg-opacity-80",
        );
      });

      home.addEventListener("mouseleave", () => {
        home.classList.remove(
          "opacity-100",
          "rounded-circle",
          "bg-danger",
          "bg-opacity-80",
        );
      });

      nav.addEventListener("mouseenter", () => {
        clearTimeout(timeout);
        nav.classList.add(
          "shadow-xl",
          "bg-opacity-100",
          "opacity-100",
          "disable-translate",
        );
      });

      nav.addEventListener("mouseleave", () => {
        nav.classList.remove("shadow-xl", "bg-opacity-100", "opacity-100");
        timeout = setTimeout(() => {
          nav.classList.remove("disable-translate");
        }, 2500);
      });

      document.getElementById("year").textContent = new Date().getFullYear();
AOS.init();