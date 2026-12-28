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

document.getElementById("cards").innerHTML = CAST.map(([id, name, group, role, bio, more]) => `
<article class="card" data-group="${group}">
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
