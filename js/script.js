const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
const form = document.querySelector(".contact-form");
const note = document.querySelector(".form-note");
const languageButtons = document.querySelectorAll(".lang-btn");

const translations = {
  de: {
    "about": "über uns",
    "menu": "karte",
    "gallery": "galerie",
    "reviews": "bewertungen",
    "contact": "kontakt",
    "specialty coffee in the neighborhood": "spezialitätenkaffee in der nachbarschaft",
    "slow mornings, precise coffee, quiet little rituals": "langsame morgen, präziser kaffee, kleine ruhige rituale",
    "klein7 serves bright espresso, seasonal filter coffee, and small bakery plates in a calm corner made for conversation.": "klein7 serviert klaren espresso, saisonalen filterkaffee und kleine backwaren in einer ruhigen ecke für gespräche.",
    "view menu": "karte ansehen",
    "plan a visit": "besuch planen",
    "a small coffee shop with a careful point of view": "ein kleines café mit einer klaren haltung",
    "we roast with clarity, brew with patience, and keep the room easy to settle into. the menu changes with the season, but the aim stays simple: balanced cups, honest ingredients, and service that feels warm without getting loud.": "wir rösten klar, brühen mit geduld und schaffen einen raum, in dem man gern bleibt. die karte wechselt mit der saison, aber das ziel bleibt einfach: ausgewogene tassen, ehrliche zutaten und service, der warm wirkt ohne laut zu werden.",
    "signature drinks": "signature drinks",
    "daily bakes": "tägliche backwaren",
    "quiet courtyard": "ruhiger innenhof",
    "coffee items": "kaffeeauswahl",
    "espresso": "espresso",
    "dense, sweet, and balanced with notes of dark cherry.": "dicht, süß und ausgewogen mit noten von dunkler kirsche.",
    "flat white": "flat white",
    "velvet milk, double espresso, soft cocoa finish.": "samtige milch, doppelter espresso, sanfter kakao im finish.",
    "filter coffee": "filterkaffee",
    "single origin brew with citrus, honey, and tea-like body.": "single origin brew mit zitrus, honig und teeartigem körper.",
    "iced oat latte": "iced oat latte",
    "cold espresso, oat milk, and a clean caramel edge.": "kalter espresso, hafermilch und eine klare karamellnote.",
    "cardamom bun": "kardamom bun",
    "buttery dough, crushed cardamom, pearl sugar.": "buttriger teig, zerstoßener kardamom, perlzucker.",
    "toast with ricotta": "toast mit ricotta",
    "sourdough, whipped ricotta, fig jam, toasted seeds.": "sauerteig, aufgeschlagener ricotta, feigenmarmelade, geröstete saaten.",
    "inside klein7": "bei klein7",
    "google reviews": "google bewertungen",
    "guest reviews soon": "bald gäste bewertungen",
    "klein7 has not opened yet. after opening, google reviews will appear here.": "klein7 ist noch nicht geöffnet. nach der eröffnung erscheinen hier die google bewertungen.",
    "google business profile": "google unternehmensprofil",
    "once the profile is live, the rating, review count, and selected guest notes can be added here.": "sobald das profil online ist, können bewertung, anzahl der rezensionen und ausgewählte gästenotizen hier ergänzt werden.",
    "future experiences": "zukünftige erfahrungen",
    "real guest feedback on coffee, service, atmosphere, and the neighborhood feeling will live here.": "echtes gäste feedback zu kaffee, service, atmosphäre und nachbarschaftsgefühl wird hier stehen.",
    "visit or write to us": "besuchen oder schreiben",
    "name": "name",
    "email": "e-mail",
    "message": "nachricht",
    "send message": "nachricht senden",
    "address": "adresse",
    "klein7, marktgasse 7, 10115 berlin": "klein7, marktgasse 7, 10115 berlin",
    "hours": "öffnungszeiten",
    "monday to friday, 8:00 to 18:00": "montag bis freitag, 8:00 bis 18:00",
    "saturday to sunday, 9:00 to 17:00": "samstag bis sonntag, 9:00 bis 17:00",
    "specialty coffee, fresh bakes, good tables.": "spezialitätenkaffee, frische backwaren, gute tische.",
    "thanks, we will reply soon.": "danke, wir melden uns bald.",
    "your name": "dein name",
    "you@example.com": "du@example.com",
    "tell us what you need": "schreib uns, was du brauchst"
  }
};

const originalText = new WeakMap();
const originalPlaceholder = new WeakMap();

function translateTextNode(node, language) {
  if (!originalText.has(node)) originalText.set(node, node.nodeValue);
  const source = originalText.get(node);
  const trimmed = source.trim();
  if (!trimmed) return;
  const translated = language === "de" ? translations.de[trimmed] : trimmed;
  if (!translated) return;
  node.nodeValue = source.replace(trimmed, translated);
}

function applyLanguage(language) {
  document.documentElement.lang = language;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  while (walker.nextNode()) translateTextNode(walker.currentNode, language);

  document.querySelectorAll("[placeholder]").forEach((field) => {
    if (!originalPlaceholder.has(field)) originalPlaceholder.set(field, field.getAttribute("placeholder"));
    const source = originalPlaceholder.get(field);
    field.setAttribute("placeholder", language === "de" ? translations.de[source] || source : source);
  });

  languageButtons.forEach((button) => button.classList.toggle("active", button.dataset.lang === language));
  localStorage.setItem("klein7-language", language);
}

if (toggle && links) {
  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (form && note) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const language = localStorage.getItem("klein7-language") || "en";
    note.textContent = language === "de" ? translations.de["thanks, we will reply soon."] : "thanks, we will reply soon.";
    form.reset();
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

applyLanguage(localStorage.getItem("klein7-language") || "en");
