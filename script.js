// Paste the live game link between the quotes, e.g. "https://..."
const STORY_URL = "";

if (/^https:\/\//.test(STORY_URL)) {
  document.querySelectorAll(".cta").forEach(a => {
    a.href = STORY_URL;
    a.removeAttribute("aria-disabled");
  });
  document.querySelector(".hero .note").hidden = true;
}

// id, name, filter group, role, short bio, expanded detail
const CAST = [
["briar","Briar","Woodland Residents","Wildborn wolfkin, prime suspect","Blunt, curious and at home outdoors.","Silver hair, gold eyes, a huge tail and a worn olive field jacket. She perceives more than people expect."],
["maeve","Maeve Calder","Rangers","Head ranger","Practical, dry-witted and protective.","She has to balance the investigation against the safety of the reserve and her staff."],
["iona","Iona Reed","Rangers","Veteran field ranger","Athletic, confident and competitive.","Iona treats Briar as a capable person, not a problem to be managed."],
["robin","Robin Hale","Rangers","Rookie deerkin ranger","Earnest, shy and devoted to ecology.","Robin notices small details that others walk straight past."],
["adrian","Adrian Holt","Investigation","Visiting detective","Reserved, methodical and skeptical.","He takes evidence seriously, whatever story it is being used to tell."],
["dylan","Dylan Pike","Investigation","Internet cryptid enthusiast","Loud, obnoxious and absurdly confident.","This overequipped survivalist is ignoring the closure to capture proof of a skinwalker."],
["agnes","Agnes Thistle","Woodland Residents","Elderly woodland witch","Ominous looks and cryptic remarks.","She is also a keen gardener and vegan cook."],
["lenore","Lenore Carrion","Woodland Residents","Vulturekin naturalist","Severe, elegant and knowledgeable.","Her subjects include wildlife, bones and the workings of the forest ecosystem."],
["fergus","Fergus Moss","Woodland Residents","Hermit and amateur mycologist","Gruff and obsessed with mushrooms.","He guards his favourite foraging spots closely."],
["tessa","Tessa Vale","","Student filmmaker","Shooting “The Briar Witch Project”.","Her found-footage horror film would be going better if the real woods stopped ruining takes."],
["hazel","Hazel","Woodland Residents","Wolpertinger-kin","Small, bold and out to prove something.","Rabbit ears, antlers, feathered wings and a personality much bigger than she is."]
];

document.getElementById("cards").innerHTML = CAST.map(([id, name, group, role, bio, more], index) => `
<article class="card" data-group="${group}">
<span class="card-file" aria-hidden="true">Dossier ${String(index + 1).padStart(2, "0")}</span>
<img loading="lazy" width="960" height="540" src="assets/cast/${id}-idle.webp" alt="${name} in an idle scene">
<h3>${name}</h3><p class="role">${role}</p><p>${bio}</p>
<details><summary>Open ${name}’s dossier</summary><p>${more}</p>
<img loading="lazy" width="800" height="1200" src="assets/cast/${id}-full.webp" alt="Full-body reference of ${name}"></details>
</article>`).join("");

const buttons = document.querySelectorAll(".filters button");
buttons.forEach(button => button.addEventListener("click", () => {
  buttons.forEach(b => b.setAttribute("aria-pressed", b === button));
  const filter = button.textContent;
  document.querySelectorAll(".card").forEach(card => {
    card.hidden = filter !== "All" && card.dataset.group !== filter;
  });
}));

// Responsive masthead: the links remain available if JavaScript is unavailable.
document.documentElement.classList.add("js");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("nav-links");
const mobileNav = window.matchMedia("(max-width: 53rem)");
function setMenu(open, restoreFocus = false) {
  menuToggle.setAttribute("aria-expanded", String(open));
  navLinks.classList.toggle("is-open", open);
  if (restoreFocus && mobileNav.matches) menuToggle.focus();
}
menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.querySelector(".nav-brand").addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenu(false, true);
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".site-header") && menuToggle.getAttribute("aria-expanded") === "true") setMenu(false);
});
mobileNav.addEventListener("change", () => setMenu(false));

// Follow location in the directory and animate content in as it comes into view.
// No content is hidden before animation; the page remains readable without scripts.
const sectionLinks = Array.from(navLinks.querySelectorAll("a"));
const sections = sectionLinks.map(link => document.querySelector(link.getAttribute("href")));
let pendingScroll = false;
function updateLocation() {
  const threshold = document.querySelector(".site-header").getBoundingClientRect().height + 36;
  let active = -1;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= threshold) active = i;
  });
  sectionLinks.forEach((link, i) => {
    if (i === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  pendingScroll = false;
}
window.addEventListener("scroll", () => {
  if (!pendingScroll) {
    pendingScroll = true;
    requestAnimationFrame(updateLocation);
  }
}, {passive: true});
window.addEventListener("resize", updateLocation);
updateLocation();
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-in");
        reveal.unobserve(entry.target);
      }
    });
  }, {threshold: .05});
  document.querySelectorAll("section > .wrap, .card").forEach(element => reveal.observe(element));
}
