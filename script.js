(() => {
  const data = window.PORTFOLIO;
  if (!data) return;
  const $ = (id) => document.getElementById(id);
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  $("heroIntro").textContent = data.intro;
  $("playerName").textContent = data.name.toUpperCase();
  $("avatarInitials").textContent = data.initials;
  $("playerRole").textContent = data.role;
  $("playerLocation").textContent = data.location;
  $("aboutText").textContent = data.about;
  $("bioLocation").textContent = data.location;
  $("contactText").textContent = data.contactText;
  $("copyright").textContent = `© ${new Date().getFullYear()} ${data.name.toUpperCase()}`;

  if (data.resumeUrl) $("resumeLink").href = data.resumeUrl;
  else $("resumeLink").hidden = true;

  $("projectCount").textContent = `${String(data.projects.length).padStart(2, "0")} MISSIONS`;
  $("projectsGrid").innerHTML = data.projects.map(project => `
    <a class="level-card reveal" href="${escapeHTML(project.url)}" target="_blank" rel="noreferrer">
      <div><div class="card-top"><span>LEVEL ${escapeHTML(project.number)}</span><span>${escapeHTML(project.rating)}</span></div>
      <h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description)}</p></div>
      <div><div class="tags">${project.tags.map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join("")}</div>
      <div class="card-bottom"><span>${escapeHTML(project.status)}</span><span>↗</span></div></div>
    </a>`).join("");

  $("skillsGrid").innerHTML = data.skills.map(skill => `
    <div class="skill-card reveal"><span class="skill-symbol">${escapeHTML(skill[0])}</span>
    <strong>${escapeHTML(skill[1])}</strong><small>${escapeHTML(skill[2])}</small></div>`).join("");

  $("bioFacts").innerHTML = data.facts.map(fact => `
    <div class="fact"><span>${escapeHTML(fact[0])}</span><strong>${escapeHTML(fact[1])}</strong></div>`).join("");

  $("timeline").innerHTML = data.achievements.map(item => `
    <article class="timeline-item"><span class="timeline-dot"></span>
    <h3>${escapeHTML(item[0])}</h3><p>${escapeHTML(item[1])}</p></article>`).join("");

  const socials = [
    ["✉ SEND MESSAGE", `mailto:${data.email}`, false],
    ["LINKEDIN ↗", data.linkedin, true],
    ["GITHUB ↗", data.github, true]
  ];
  $("socialLinks").innerHTML = socials.map(([label, url, external], i) => `
    <a class="button ${i === 0 ? "button-light" : "button-dark"}" href="${escapeHTML(url)}"
    ${external ? 'target="_blank" rel="noreferrer"' : ""}>${escapeHTML(label)}</a>`).join("");

  const menuToggle = $("menuToggle");
  const nav = $("nav");
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }
})();
