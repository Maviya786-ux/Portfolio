const btn = document.getElementById("btn");
    const content = document.getElementById("content");

    btn.addEventListener("click", () => {
      const p = document.createElement("p");
      p.innerText = "This paragraph is added using JavaScript!";
      p.classList.add("text-black", "mt-2", "font-medium");

      content.appendChild(p);

      // Scroll to bottom so newly added paragraph is visible
      content.scrollTop = content.scrollHeight;
    });