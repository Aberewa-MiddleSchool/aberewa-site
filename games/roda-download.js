'use strict';

const downloadButton = document.querySelector('#download-roda');
const downloadStatus = document.querySelector('#roda-download-status');
const downloadRoot = new URL('./downloads/', document.currentScript.src);
const pieces = [75497472, 75497472, 75497472, 75497472, 75497472, 75497472, 14361161];

downloadButton.addEventListener('click', async () => {
  downloadButton.disabled = true;
  const parts = [];
  try {
    for (const [index, bytes] of pieces.entries()) {
      const suffix = String(index).padStart(2, '0');
      downloadStatus.textContent = 'Downloading ' + (parts.length + 1) + ' of ' + pieces.length + '…';
      const response = await fetch(new URL('roda-mature-v29.part-' + suffix + '?v=mature-25', downloadRoot));
      if (!response.ok) throw new Error('Download returned ' + response.status);
      const part = await response.blob();
      if (part.size !== bytes) throw new Error('Incomplete download');
      parts.push(part);
    }
    const url = URL.createObjectURL(new Blob(parts, {type: 'application/zip'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'RODA-Mature25-Offline.zip';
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
