'use strict';

const rodaInkArenas = (() => {
  const directory = new URL('arenas/', document.currentScript.src);
  const drawings = new Map(Object.entries({
    "AMAZONIAN RESEARCH STATION INTERIOR": "arena-01.webp?v=anime-1",
    "PELOURINHO ART STUDIO": "arena-02.webp?v=anime-1",
    "PAULISTA AVENUE APARTMENT": "arena-03.webp?v=anime-1",
    "SKULL STUDIO": "arena-04.webp",
    "WEATHERED CAPOEIRA STUDIO": "arena-05.webp",
    "CACHOEIRA HERITAGE SQUARE": "arena-06.webp",
    "SOLAR STUDIO": "arena-07.webp",
    "BELÉM WATERFRONT": "arena-08.webp",
    "FORTALEZA BEACHFRONT": "arena-09.webp",
    "MOSAIC STUDIO": "arena-10.webp",
    "WINGED SUN DOJO": "arena-11.webp",
    "SKULL EMBLEM STUDIO": "arena-12.webp",
    "OAKLAND–BAHIA EXCHANGE": "arena-13.webp",
    "CELINA’S HOME · SALVADOR, BAHIA": "arena-14.webp",
    "SHARED LIVING ROOM": "arena-15.webp",
    "PRISMA’S PRIDE TERRACE · RIO DE JANEIRO": "arena-16.webp",
    "RANGER FAN ROOM · SALVADOR": "ranger-pride-flag.webp",
    "TOLEDO ROCKETS ARENA · OHIO": "arena-18.webp",
    "ADEWALE’S STUDIO · SALVADOR": "arena-19.webp",
    "AKKADIAN ROYAL COURT": "arena-20.webp",
    "CAFÉ TRÊS IRMÃS · SALVADOR": "arena-21.webp",
    "PRISM SQUARE · RIO DE JANEIRO": "arena-22.webp"
}));
  return {
    apply(arenas) {
      for (const arena of arenas) {
        const drawing = drawings.get(arena.name);
        if (!drawing) continue;
        arena.file = new URL(drawing, directory).href;
        delete arena.tile;
      }
    }
  };
})();
