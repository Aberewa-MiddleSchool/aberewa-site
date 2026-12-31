'use strict';

const rodaInkArenas = (() => {
  const directory = new URL('../anime/arenas/',document.currentScript.src);
  // Keys follow the original art sheets, independent of stage unlock and load order.
  const paintings = {
    "AMAZONIAN RESEARCH STATION INTERIOR": 0,
    "PELOURINHO ART STUDIO": 1,
    "PAULISTA AVENUE APARTMENT": 2,
    "GOLDEN VAULT": 3,
    "WEATHERED CAPOEIRA STUDIO": 4,
    "CACHOEIRA HERITAGE SQUARE": 5,
    "SOLAR STUDIO": 6,
    "BELÉM WATERFRONT": 7,
    "FORTALEZA BEACHFRONT": 8,
    "MOSAIC STUDIO": 9,
    "WINGED SUN DOJO": 10,
    "GALLERY DOJO": 11,
    "OAKLAND–BAHIA EXCHANGE": 13,
    "LÍDIA’S SOCIAL CLUB · SALVADOR": 15,
    "BENDITA’S SAWMILL · SALVADOR": 16,
    "SHARED LIVING ROOM": 17,
    "PRISMA’S PRIDE TERRACE · RIO DE JANEIRO": 18,
    "RANGER FAN ROOM · SALVADOR": 19,
    "EMPTY BOXING GYM · SALVADOR": 21,
    "DONA AMÉLIA’S PARLOR · SALVADOR": 23,
    "AKKADIAN ROYAL COURT": 24,
    "CAFÉ TRÊS IRMÃS · SALVADOR": 25,
    "PRISM SQUARE · RIO DE JANEIRO": 26,
    "ORANGE & PURPLE RANGER GARAGE · SALVADOR": 27
  };
  function apply(arenas) {
    arenas.forEach((arena,index) => {
      const cel = paintings[arena.name];
      if (cel === undefined) return;
      const {tile,...scene} = arena;
      arenas[index] = {...scene, file:new URL(cel+'.webp',directory).href};
    });
  }
  return {apply};
})();
