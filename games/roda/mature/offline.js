// The downloaded build runs on file://. Map the engine's own requests to
// local object URLs, including the files discovered through animation packs.
(() => {
  const original = Phaser.Loader.File.prototype.load;
  const urls = new Map();
  Phaser.Loader.File.prototype.load = function () {
    const key = this.url;
    if (typeof key === 'string' && Object.hasOwn(window.rodaFiles, key)) {
      if (!urls.has(key)) {
        const [type, data] = window.rodaFiles[key];
        const raw = atob(data);
        const bytes = new Uint8Array(raw.length);
        for (let i=0;i<bytes.length;i++) bytes[i]=raw.charCodeAt(i);
        urls.set(key, URL.createObjectURL(new Blob([bytes],{type})));
        window.rodaFiles[key]=null;
      }
      this.url=urls.get(key);
    }
    return original.call(this);
  };
})();
