/* ============================================================
   NO BRAINCELLS — Phase 3.1: Character Screenshot Bank
   ------------------------------------------------------------
   Stores authentic character image references separately from the
   character database and gameplay engine.

   Image policy:
   - Portrait 4:5 images; target 800x1000.
   - Images are supplied/approved by the project owner.
   - No generated anime artwork and no guessed image URLs.
   - A character may have multiple distinct screenshots.
   - Selection avoids repeating an image until its pool is exhausted.

   Add approved image records to CHARACTER_SCREENSHOT_BANK below.
   ============================================================ */
(function (global) {
  'use strict';

  const TARGET_RATIO = 4 / 5;
  const TARGET_WIDTH = 800;
  const TARGET_HEIGHT = 1000;

  /*
   * Record format:
   * {
   *   characterId: "naruto-uzumaki", // stable ID from character database
   *   animeId: "naruto",             // stable category ID
   *   images: [
   *     {
   *       id: "naruto-uzumaki-01",   // unique image ID
   *       src: "images/naruto/...",  // local path or approved hosted URL
   *       width: 800,
   *       height: 1000,
   *       source: "source/site name",
   *       verified: true
   *     }
   *   ]
   * }
   *
   * Keep this manifest empty until the real screenshots are supplied.
   * This prevents placeholder or unrelated artwork appearing in rounds.
   */
  const CHARACTER_SCREENSHOT_BANK = [];

  const recentByCharacter = new Map();

  function isValidImageRecord(image) {
    if (!image || typeof image !== 'object') return false;
    if (!image.id || !image.src) return false;
    if (image.verified !== true) return false;

    const width = Number(image.width);
    const height = Number(image.height);
    if (!(width > 0 && height > 0)) return false;

    // Permit a small rounding tolerance, but preserve the 4:5 portrait crop.
    const ratio = width / height;
    return Math.abs(ratio - TARGET_RATIO) <= 0.0125;
  }

  function getCharacterImages(characterId, animeId) {
    const entry = CHARACTER_SCREENSHOT_BANK.find(item =>
      item.characterId === characterId &&
      (!animeId || item.animeId === animeId)
    );
    if (!entry || !Array.isArray(entry.images)) return [];
    return entry.images.filter(isValidImageRecord);
  }

  function pickCharacterImage(characterId, animeId) {
    const images = getCharacterImages(characterId, animeId);
    if (!images.length) return null;

    const recent = recentByCharacter.get(characterId) || [];
    let available = images.filter(image => !recent.includes(image.id));

    // Once all distinct screenshots have been used, start a fresh cycle.
    if (!available.length) {
      recentByCharacter.delete(characterId);
      available = images.slice();
    }

    const chosen = available[Math.floor(Math.random() * available.length)];
    const updated = (recentByCharacter.get(characterId) || [])
      .concat(chosen.id)
      .slice(-(images.length - 1));

    if (images.length > 1) recentByCharacter.set(characterId, updated);
    return chosen;
  }

  function getBankStats() {
    const characters = CHARACTER_SCREENSHOT_BANK.length;
    const images = CHARACTER_SCREENSHOT_BANK.reduce(
      (sum, entry) => sum + (Array.isArray(entry.images) ? entry.images.length : 0), 0
    );
    const verifiedImages = CHARACTER_SCREENSHOT_BANK.reduce(
      (sum, entry) => sum + (Array.isArray(entry.images)
        ? entry.images.filter(isValidImageRecord).length : 0), 0
    );
    return { characters, images, verifiedImages, targetWidth: TARGET_WIDTH,
      targetHeight: TARGET_HEIGHT, aspectRatio: '4:5' };
  }

  function preloadImage(imageRecord) {
    return new Promise((resolve, reject) => {
      if (!isValidImageRecord(imageRecord)) {
        reject(new Error('Image record is missing verification or valid 4:5 dimensions.'));
        return;
      }
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Could not load screenshot: ' + imageRecord.src));
      image.src = imageRecord.src;
    });
  }

  global.NO_BRAINCELLS_SCREENSHOTS = Object.freeze({
    target: Object.freeze({ width: TARGET_WIDTH, height: TARGET_HEIGHT, ratio: '4:5' }),
    list: CHARACTER_SCREENSHOT_BANK,
    isValidImageRecord,
    getCharacterImages,
    pickCharacterImage,
    getBankStats,
    preloadImage
  });
})(window);
