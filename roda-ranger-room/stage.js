const rangerRoom = (() => {
  const root = new URL('.', document.currentScript.src);
  const arena = {
    name: 'RANGER FAN ROOM · SALVADOR',
    owners: [4, 5],
    file: new URL('../games/roda/roda-ink/arenas/ranger-pride-flag.webp', root).href,
    theme: { title: 'Triumph in the Beat', src: new URL('triumph-in-the-beat.mp3', root).href }
  };
  return { arena };
})();
