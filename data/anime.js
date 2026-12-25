/* =====================================
   NO BRAINCELLS
   ANIME CATALOGUE
   ===================================== */

window.ANIME_CATALOG = [
  { id: "naruto", name: "Naruto / Naruto Shippuden", genre: "Action" },
  { id: "one-piece", name: "One Piece", genre: "Adventure" },
  { id: "attack-on-titan", name: "Attack on Titan", genre: "Action" },
  { id: "demon-slayer", name: "Demon Slayer", genre: "Action" },
  { id: "jujutsu-kaisen", name: "Jujutsu Kaisen", genre: "Action" },
  { id: "dragon-ball-z", name: "Dragon Ball Z", genre: "Action" },
  { id: "bleach", name: "Bleach", genre: "Action" },
  { id: "death-note", name: "Death Note", genre: "Psychological" },
  { id: "hunter-x-hunter", name: "Hunter x Hunter", genre: "Adventure" },
  { id: "my-hero-academia", name: "My Hero Academia", genre: "Action" },
  { id: "chainsaw-man", name: "Chainsaw Man", genre: "Action" },
  { id: "black-clover", name: "Black Clover", genre: "Fantasy" },
  { id: "tokyo-ghoul", name: "Tokyo Ghoul", genre: "Dark Fantasy" },
  { id: "solo-leveling", name: "Solo Leveling", genre: "Action" },
  { id: "one-punch-man", name: "One Punch Man", genre: "Action" },
  { id: "mob-psycho-100", name: "Mob Psycho 100", genre: "Action" },
  { id: "fate-zero", name: "Fate/Zero", genre: "Fantasy" },
  { id: "fire-force", name: "Fire Force", genre: "Action" },
  { id: "hells-paradise", name: "Hell's Paradise", genre: "Action" },
  { id: "code-geass", name: "Code Geass", genre: "Mecha" },
  { id: "vinland-saga", name: "Vinland Saga", genre: "Historical" },
  { id: "frieren", name: "Frieren: Beyond Journey's End", genre: "Fantasy" },
  { id: "dr-stone", name: "Dr. Stone", genre: "Adventure" },
  { id: "gachiakuta", name: "Gachiakuta", genre: "Action" },
  { id: "heavenly-delusion", name: "Heavenly Delusion", genre: "Mystery" },
  { id: "kengan-ashura", name: "Kengan Ashura", genre: "Martial Arts" },
  { id: "blue-lock", name: "Blue Lock", genre: "Sports" },
  { id: "spy-x-family", name: "Spy x Family", genre: "Comedy" },
  { id: "cowboy-bebop", name: "Cowboy Bebop", genre: "Sci-Fi" }
];

/* Catalogue utilities */

window.getAnimeById = function(id) {
  return window.ANIME_CATALOG.find(anime => anime.id === id) || null;
};

window.searchAnime = function(query) {
  const term = query.trim().toLowerCase();

  if (!term) return window.ANIME_CATALOG;

  return window.ANIME_CATALOG.filter(anime =>
    anime.name.toLowerCase().includes(term)
  );
};

window.getAnimeCount = function() {
  return window.ANIME_CATALOG.length;
};

console.log(
  "NO BRAINCELLS catalogue loaded:",
  window.getAnimeCount(),
  "anime"
);