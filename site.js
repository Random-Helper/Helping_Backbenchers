(()=> {
  const nav = [
    ["index.html","⌂","Home"],
    ["term1.html","📘","Term 1"],
    ["term2.html","📗","Term 2"],
    ["tests-home.html","✎","Practice tests"],
    ["flashcards.html","▤","Flashcards"],
    ["random-picker.html","🎲","Random Picker"],
    ["game.html","🎮","Backbench Runner"],
    ["reviews.html","☆","Reviews"],
    ["credits.html","ⓘ","Credits"]
  ];

  const current = location.pathname.split("/").pop() || "index.html";

  // Build the shared sidebar. Styling lives in styles.css.
  const sidebar = document.createElement("aside");
  sidebar.className = "site-sidebar";
  sidebar.innerHTML =
    '<a class="sidebar-brand" href="index.html">Helping Backbenchers</a>' +
    '<div class="sidebar-label">Your study space</div>' +
    '<nav class="sidebar-nav" aria-label="Main navigation">' +
    nav.map(([url, icon, label]) =>
      '<a href="' + url + '"' +
      (current === url ? ' class="active" aria-current="page"' : '') +
      '><span class="nav-icon" aria-hidden="true">' + icon +
      '</span><span>' + label + '</span></a>'
    ).join("") +
    '</nav>' +
    '<div class="sidebar-bottom">Made by students, for students.<br>Keep learning. Keep it simple. ✦</div>';

  document.body.prepend(sidebar);

  const toggle = document.createElement("button");
  toggle.className = "sidebar-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Toggle navigation");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰";
  document.body.append(toggle);

  const shade = document.createElement("div");
  shade.className = "sidebar-shade";
  shade.setAttribute("aria-hidden", "true");
  document.body.append(shade);

  const closeMenu = () => {
    document.body.classList.remove("sidebar-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("sidebar-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  shade.addEventListener("click", closeMenu);
  sidebar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });
})();