  const menu = document.getElementById("mobileMenu");

  function toggleMenu() {
    menu.classList.toggle("translate-x-full");
    document.body.classList.toggle("overflow-hidden");
  }

  function closeMenu() {
    menu.classList.add("translate-x-full");
    document.body.classList.remove("overflow-hidden");
  }
//function toggleMenu() {
  //  document.getElementById("mobileMenu").classList.toggle("hidden");
  //}

  function toggleDark() {
    document.documentElement.classList.toggle("dark");
    document.getElementById("themeIcon").classList.toggle("fa-moon");
    document.getElementById("themeIcon").classList.toggle("fa-sun");
  }

  // ✅ PROJECT OPEN
  function openProject(projectFolder) {
    window.open(
      "https://Maviya786-ux.github.io/Portfolio-1/Projects/"+projectFolder+"/","_blank"
    );
  }

  // ✅ SOCIAL MEDIA OPEN (GLOBAL FUNCTION)
  function openSocial(platform) {
    const links = {
      linkedin: "",
      github: "https://github.com/Maviya786-ux/Maviya786",
      twitter: "https://x.com/SayeedaMaviya",
      instagram: "https://www.instagram.com/officialmaviya2026",
    };

    if (links[platform]) {
      window.open(links[platform], "_blank");
    }
  }

