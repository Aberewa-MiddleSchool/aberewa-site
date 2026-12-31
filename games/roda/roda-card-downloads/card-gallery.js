/* RODA: standalone full-card downloads; no game engine dependencies. */
(()=>{'use strict';
 const gallery=document.getElementById('roda-character-gallery');if(!gallery)return;
 const jpeg=blob=>blob.type==='image/jpeg';
 function download(blob,name){const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
 async function convert(blob){if(jpeg(blob))return blob;const url=URL.createObjectURL(blob);try{const image=new Image();image.src=url;await image.decode();const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;const ctx=canvas.getContext('2d');ctx.fillStyle='#182019';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0);const result=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('JPEG conversion failed')),'image/jpeg',.96));if(!jpeg(result))throw Error('Not JPEG');return result;}finally{URL.revokeObjectURL(url);}}
 async function load(url){const response=await fetch(url,{mode:'cors',credentials:'omit'});if(!response.ok)throw Error('Image unavailable');const blob=await response.blob();if(!blob.type.startsWith('image/'))throw Error('Not an image');return blob;}
 for (const link of gallery.querySelectorAll('a[data-card-source]')) {
   link.addEventListener('click', async event => {
     event.preventDefault();
     if(link.getAttribute('aria-busy')==='true')return;
     const status = link.parentElement.querySelector('.roda-card-status');
     link.setAttribute('aria-busy','true');
     if(status)status.textContent='Preparing JPG…';
     try {
       const source = new URL(link.dataset.cardSource, document.baseURI).href;
       const image = await load(link.href).catch(error => {
         if(source===link.href)throw error;
         return load(source);
       });
       download(await convert(image), link.download);
       if(status)status.textContent='JPG ready.';
     } catch {
       if(status)status.textContent='JPG unavailable. Try again or open the original image.';
     } finally {
       link.removeAttribute('aria-busy');
     }
   });
 }
})();
