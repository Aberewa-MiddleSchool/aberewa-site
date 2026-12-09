'use strict';

const downloadButton = document.querySelector('#download-roda');
const downloadStatus = document.querySelector('#roda-download-status');
const downloadRoot = new URL('./downloads/', document.currentScript.src);
const pieces = [
  ['roda-mature-v31.part-00', 75497472],
  ['roda-mature-v31.part-01', 75497472],
  ['roda-mature-v31.part-02', 75497472],
  ['roda-mature-v31.part-03', 75497472],
  ['roda-mature-v31.part-04', 75497472],
  ['roda-mature-v31.part-05', 75497472],
  ['roda-mature-v37.part-06', 33739864]
];

downloadButton.addEventListener('click', async () => {
  downloadButton.disabled = true;
  const parts = [];
  try {
    for (const [file, bytes] of pieces) {
      downloadStatus.textContent = 'Downloading ' + (parts.length + 1) + ' of ' + pieces.length + '…';
      const response = await fetch(new URL(file + '?v=mature-25-amelia-music-1', downloadRoot));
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
