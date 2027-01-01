'use strict';
(() => {
  const button = document.getElementById('download-roda');
  const status = document.getElementById('roda-download-status');
  const root = new URL('roda/mature/', document.currentScript.src);
  const types = {webp:'image/webp', mp3:'audio/mpeg', wav:'audio/wav', json:'application/json', ttf:'font/ttf'};

  async function read(path, signal, size) {
    const url = new URL(path, root);
    if (!url.href.startsWith(root.href)) throw Error('Invalid package path');
    for (const cache of ['default','reload']) {
      const response = await fetch(url, {cache, signal});
      if (!response.ok) continue;
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes.length === size) return bytes;
    }
    throw Error('Could not verify ' + path);
  }

  function base64(bytes) {
    if (bytes.toBase64) return bytes.toBase64();
    let result = '';
    // Use a multiple of three to avoid padding between chunks.
    for (let i=0; i<bytes.length; i+=24576) {
      result += btoa(String.fromCharCode(...bytes.subarray(i,i+24576)));
    }
    return result;
  }

  async function makePackage(signal) {
    const response = await fetch(new URL('files.json', root), {cache:'no-cache', signal});
    if (!response.ok) throw Error('Missing game inventory');
    const files = await response.json();
    const zip = Object.create(null);
    const media = Object.create(null);
    const fonts = new Map();
    let next = 0, complete = 0, page;
    async function worker() {
      while (next < files.length) {
        const [path, size] = files[next++];
        if (!/^[a-z0-9_./-]+$/i.test(path) || path.split('/').includes('..')) {
          throw Error('Invalid filename');
        }
        const bytes = await read(path,signal,size);
        const ext = path.split('.').pop();
        if (path === 'index.html') page = new TextDecoder().decode(bytes);
        else if (ext === 'ttf') fonts.set(path, 'data:font/ttf;base64,' + base64(bytes));
        else if (path.startsWith('assets/') && Object.hasOwn(types,ext)) {
          media[path] = [types[ext],base64(bytes)];
        } else zip['RODA Mature/' + path] = bytes;
        status.textContent = 'Preparing game files · ' + ++complete + ' of ' + files.length;
      }
    }
    await Promise.all(Array.from({length:6},worker));
    if (!page || !zip['RODA Mature/offline.js'] || !zip['RODA Mature/dist/bundle.js']) {
      throw Error('Incomplete game inventory');
    }

    status.textContent = 'Packing the standalone ZIP…';
    // Keep fonts and game data available to browsers that block file:// requests.
    for (const [file, data] of fonts) page = page.replaceAll(file, data);
    const bundle = /<script\s+src=["']dist\/bundle\.js(?:\?[^"']*)?["']><\/script>/;
    if (!bundle.test(page)) throw Error('Missing game script');
    page = page.replace(bundle,
      '<script src="game-data.js"></script>\n  <script src="offline.js"></script>\n  <script src="dist/bundle.js"></script>');
    zip['RODA Mature/Play RODA.html'] = fflate.strToU8(page);
    zip['RODA Mature/game-data.js'] = fflate.strToU8('window.rodaFiles=' + JSON.stringify(media) + ';\n');
    // Most assets are already compressed. Run the final ZIP step off the UI thread.
    return new Promise((resolve,reject) => {
      fflate.zip(zip, {level:1}, (error,bytes) => {
        if (error) reject(error);
        else resolve(new Blob([bytes], {type:'application/zip'}));
      });
    });
  }

  button.addEventListener('click', async () => {
    if (button.disabled) return;
    const controller = new AbortController();
    button.disabled = true;
    status.textContent = 'Preparing Dark Roda…';
    try {
      const file = await makePackage(controller.signal);
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'RODA-Mature-Dark-Roda-2027.zip';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      status.textContent = 'Extract the ZIP and open Play RODA.html inside the RODA Mature folder.';
    } catch (error) {
      controller.abort();
      console.error('Dark Roda download', error);
      status.textContent = 'Download interrupted. Check your connection and try again.';
    } finally {
      button.disabled = false;
    }
  });
})();
