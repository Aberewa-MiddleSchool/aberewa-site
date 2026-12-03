'use strict';

const downloadButton = document.querySelector('#download-roda');
const downloadStatus = document.querySelector('#roda-download-status');
const pieces = [
  ['00', 78643200],
  ['01', 78643200],
  ['02', 102077685],
];

downloadButton.addEventListener('click', async () => {
  downloadButton.disabled = true;
  const parts = [];
  try {
    for (const [suffix, bytes] of pieces) {
      downloadStatus.textContent = 'Downloading ' + (parts.length + 1) + ' of ' + pieces.length + '…';
      const response = await fetch('./downloads/roda-adult-browser-v' + (suffix === '02' ? 14 : 1) + '.part-' + suffix);
      if (!response.ok) throw new Error('Download returned ' + response.status);
      const part = await response.blob();
      if (part.size !== bytes) throw new Error('Incomplete download');
      parts.push(part);
    }
    const url = URL.createObjectURL(new Blob(parts, {type: 'application/zip'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'RODA-Adult-Offline-Campaign-Two.zip';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    downloadStatus.textContent = 'The ZIP is ready in your browser’s Downloads.';
  } catch (error) {
    console.error('RODA download failed', error);
    downloadStatus.textContent = 'The download was interrupted. Select Download standalone ZIP to try again.';
  } finally {
    downloadButton.disabled = false;
  }
});
