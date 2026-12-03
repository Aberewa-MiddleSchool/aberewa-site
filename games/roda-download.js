'use strict';

// Patch just the offline HTML in a conventional single-disk ZIP. Preserve
// the other local file records and compressed assets without re-encoding them.
async function patchRodaRosterZip(zip, fixPage) {
  const bytes = async (start, end) => new Uint8Array(await zip.slice(start,end).arrayBuffer());
  const view = a => new DataView(a.buffer,a.byteOffset,a.byteLength);
  const utf8 = new TextDecoder('utf-8',{fatal:true});
  const tailStart = Math.max(0,zip.size-65557);
  const tail = await bytes(tailStart,zip.size), tv = view(tail);
  let e = tail.length-22;
  for (; e>=0; e--) if(tv.getUint32(e,true)===0x06054b50 && e+22+tv.getUint16(e+20,true)===tail.length) break;
  if(e<0) throw Error('ZIP directory not found');
  const count = tv.getUint16(e+10,true), size = tv.getUint32(e+12,true), start = tv.getUint32(e+16,true);
  if(tv.getUint16(e+4,true)||tv.getUint16(e+6,true)||tv.getUint16(e+8,true)!==count||count===65535||start+size!==tailStart+e) throw Error('Unsupported ZIP directory');
  const dir=await bytes(start,start+size), d=view(dir), entries=[];
  let p=0;
  for(let i=0;i<count;i++){
    if(p+46>dir.length||d.getUint32(p,true)!==0x02014b50) throw Error('Invalid ZIP directory entry');
    const n=d.getUint16(p+28,true), extra=d.getUint16(p+30,true), comment=d.getUint16(p+32,true), end=p+46+n+extra+comment;
    const offset=d.getUint32(p+42,true), compressed=d.getUint32(p+20,true), plain=d.getUint32(p+24,true);
    if(end>dir.length||offset>=start||compressed===0xffffffff||plain===0xffffffff||d.getUint16(p+34,true)) throw Error('Unsupported ZIP member');
    const nameBytes=dir.slice(p+46,p+46+n);
    const name=new TextDecoder().decode(nameBytes);
    entries.push({p,end,offset,compressed,plain,name,nameBytes});p=end;
  }
  if(p!==dir.length) throw Error('Unexpected ZIP directory content');
  const targets=entries.filter(x=>/(^|\/)Play RODA\.html$/i.test(x.name));
  if(targets.length!==1) throw Error('Offline RODA launcher not uniquely found');
  const t=targets[0], h=await bytes(t.offset,t.offset+30), hv=view(h);
  const flags=d.getUint16(t.p+8,true), method=d.getUint16(t.p+10,true);
  if(h.length!==30||hv.getUint32(0,true)!==0x04034b50||(flags&1)||![0,8].includes(method)||t.plain>4*1024*1024) throw Error('Unsupported offline launcher');
  const dataStart=t.offset+30+hv.getUint16(26,true)+hv.getUint16(28,true);
  const next=Math.min(start,...entries.filter(x=>x.offset>t.offset).map(x=>x.offset));
  if(dataStart+t.compressed>next) throw Error('Invalid launcher bounds');
  const raw=zip.slice(dataStart,dataStart+t.compressed);
  const plain=method===0?new Uint8Array(await raw.arrayBuffer()):new Uint8Array(await new Response(raw.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
  const crc32 = a => {let crc=-1;for(const b of a){crc^=b;for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return (crc^-1)>>>0;};
  if(plain.length!==t.plain||crc32(plain)!==d.getUint32(t.p+16,true)) throw Error('Offline launcher checksum failed');
  const original=utf8.decode(plain), revised=fixPage(original);
  if(typeof revised!=='string'||!revised.includes('roda-roster-extended-layout')||!revised.includes('previousUpdatePick')||!revised.includes('roda-campaign-two-only')) throw Error('Campaign Two and roster patch validation failed');
  if(revised===original) return zip;
  const data=new TextEncoder().encode(revised), crc=crc32(data), newFlags=flags&~8;
  const local=new Uint8Array(30+t.nameBytes.length), lv=view(local);
  lv.setUint32(0,0x04034b50,true);lv.setUint16(4,20,true);lv.setUint16(6,newFlags,true);lv.setUint16(8,0,true);
  lv.setUint16(10,d.getUint16(t.p+12,true),true);lv.setUint16(12,d.getUint16(t.p+14,true),true);
  lv.setUint32(14,crc,true);lv.setUint32(18,data.length,true);lv.setUint32(22,data.length,true);lv.setUint16(26,t.nameBytes.length,true);local.set(t.nameBytes,30);
  const delta=local.length+data.length-(next-t.offset);
  d.setUint16(t.p+8,newFlags,true);d.setUint16(t.p+10,0,true);d.setUint32(t.p+16,crc,true);d.setUint32(t.p+20,data.length,true);d.setUint32(t.p+24,data.length,true);
  for(const entry of entries) if(entry.offset>t.offset)d.setUint32(entry.p+42,entry.offset+delta,true);
  const eocd=tail.slice(e), ev=view(eocd);ev.setUint32(16,start+delta,true);
  return new Blob([zip.slice(0,t.offset),local,data,zip.slice(next,start),dir,eocd],{type:'application/zip'});
}

const campaignTwoScript = "<script id=\"roda-campaign-two-only\">\n(() => {\n  'use strict';\n  const removed = typeof CELINA_ID === 'number' ? CELINA_ID : 2;\n  const allowed = id => id !== removed;\n  // Keep stable numeric IDs and existing artwork dependencies.\n  if (!Object.isFrozen(playableIds)) {\n    const index = playableIds.indexOf(removed);\n    if (index >= 0) playableIds.splice(index, 1);\n    delete roster[removed];\n  }\n  const priorSelection = selectionRoster;\n  selectionRoster = function(...args) {\n    return priorSelection.apply(this, args).filter(allowed);\n  };\n  const priorRoute = cinza.route;\n  cinza.route = function(...args) {\n    return priorRoute.apply(this, args).filter(allowed);\n  };\n  const priorPick = updatePick;\n  updatePick = function(...args) {\n    if (pick === removed) pick = selectionRoster()[0];\n    const result = priorPick.apply(this, args);\n    document.querySelectorAll('.fightercard[data-fighter-id=\"'+removed+'\"]').forEach(card => {\n      card.hidden = true; card.style.display = 'none';\n    });\n    return result;\n  };\n  function enterCampaignMenu() {\n    if (scene !== 'title' && scene !== 'openingfilm' &&\n        !(scene === 'story' && storyPrologue)) return;\n    if (typeof openingFilm !== 'undefined') openingFilm.pause();\n    if (typeof openingScreen !== 'undefined') openingScreen.hidden = true;\n    storyPrologue = false; storyEnding = false; storyReturn = 'fight';\n    prologueSeen = true;\n    initAudio(); returnToMenu();\n    const label = document.querySelector('#sessionlabel');\n    if (label) label.textContent = 'A ÚLTIMA VOLTA · DONA CINZA';\n  }\n  startOpeningFilm = enterCampaignMenu;\n  finishOpeningFilm = enterCampaignMenu;\n  document.querySelector('#entermenu').onclick = enterCampaignMenu;\n  const replay = document.querySelector('#replayintro');\n  if (replay) {\n    replay.hidden = true; replay.disabled = true;\n    replay.style.display = 'none'; replay.onclick = null;\n  }\n  openOpeningComic = function(destination = 'menu') {\n    if (destination === 'fight') {\n      storyPrologue = false; storyEnding = false; storyReturn = 'fight';\n      advanceStory(); return;\n    }\n    scene = 'title'; enterCampaignMenu();\n  };\n  const priorFinish = window.finishArcadeComic;\n  if (typeof priorFinish === 'function') {\n    window.finishArcadeComic = () => priorFinish(true);\n  }\n  const priorStory = openStory;\n  openStory = function(ending = false) {\n    if (campaignTwo) return priorStory(ending);\n    if (ending) return returnToMenu();\n  };\n  const priorEnding = openComicEnding;\n  openComicEnding = function() {\n    if (campaignTwo) return priorEnding();\n    return returnToMenu();\n  };\n})();\n</script>";
function fixCampaignPage(html, campaignScript) {
  html=html.replace(/(<p\b[^>]*class=["']story-premise["'][^>]*>)[\s\S]*?(<\/p>)/i,'$1Coxa enters the roda at the old social club, where Dona Cinza challenges her place in the circle. Play A Última Volta, the story of their rivalry.$2')
  .replace(/THE FAMILY RODA/g,'A ÚLTIMA VOLTA')
  .replace(/One family\. A new reason to enter the roda\./g,'One story. One final roda.')
  .replace(/(<span\b[^>]*id=["']sessionlabel["'][^>]*>)[\s\S]*?(<\/span>)/i,'$1A ÚLTIMA VOLTA · DONA CINZA$2')
  .replace(/aria-label=["']Meilin and Mestre epilogue["']/i,'aria-label="Campaign ending"')
  .replace(/A FAMILY, ALWAYS/g,'A ÚLTIMA VOLTA')
  .replace(/THE RODA FAMILY/g,'RODA FIGHTERS')
  .replace(/ORIGINAL ARCADE PROJECT/g,'CAMPAIGN TWO EDITION')
  .replace(/<button\b(?=[^>]*\bid=["']replayintro["'])[^>]*>[\s\S]*?<\/button>/i,'<button id="replayintro" hidden disabled style="display:none!important" aria-hidden="true"></button>')
  .replace(/<article\b[^>]*class=["']roda-gallery-card["'][^>]*>(?:(?!<\/article>)[\s\S])*?<h3>Celina<\/h3>[\s\S]*?<\/article>/i,'');
  if(!html.includes('id="roda-campaign-two-only"')) {
    if(!/<\/body>/i.test(html))throw Error("Offline launcher has no body");
    html=html.replace(/<\/body>/i,()=>campaignScript+'</body>');
  }
  return html;
}

function fixOfflineRosterPage(html) {
  const layout = "<style id=\"roda-roster-extended-layout\">#select #roster{grid-template-columns:repeat(6,minmax(0,1fr));grid-template-rows:none;grid-auto-rows:minmax(64px,1fr);gap:4px;min-height:0;flex:1 1 0;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;align-content:stretch}#select #roster .fightercard{min-width:0;min-height:64px}#select #roster .fightercard span{font-size:clamp(9px,1.2vw,14px)}#select #roster .fightercard[hidden]{display:none!important}</style>";
  const scrollScript = "<script>(()=>{const previousUpdatePick=updatePick;updatePick=function(...args){const result=previousUpdatePick.apply(this,args);const list=document.querySelector('#select #roster');const active=list?.querySelector('.fightercard.active:not([hidden])');if(active&&list.clientHeight>0){const outer=list.getBoundingClientRect(),inner=active.getBoundingClientRect();if(inner.top<outer.top)list.scrollTop+=inner.top-outer.top;else if(inner.bottom>outer.bottom)list.scrollTop+=inner.bottom-outer.bottom;}return result;};})();</script>";
  if (!html.includes('roda-roster-extended-layout')) {
    const oldLayout = /<style\b[^>]*\bid=["']roda-roster-16-layout["'][^>]*>[\s\S]*?<\/style>/i;
    if(oldLayout.test(html)) html=html.replace(oldLayout,layout);
    else if(/<\/head>/i.test(html)) html=html.replace(/<\/head>/i,layout+'</head>');
    else throw Error('Offline launcher has no head');
  }
  if(!html.includes('previousUpdatePick')) {
    if(!/<\/body>/i.test(html)) throw Error('Offline launcher has no body');
    html=html.replace(/<\/body>/i,scrollScript+'</body>');
  }
  return fixCampaignPage(html, campaignTwoScript);
}


const downloadButton = document.querySelector('#download-roda');
const downloadStatus = document.querySelector('#roda-download-status');
const pieces = [
  ['00', 78643200],
  ['01', 78643200],
  ['02', 76530869],
];

downloadButton.addEventListener('click', async () => {
  downloadButton.disabled = true;
  const parts = [];
  try {
    for (const [suffix, bytes] of pieces) {
      downloadStatus.textContent = 'Downloading ' + (parts.length + 1) + ' of ' + pieces.length + '…';
      const response = await fetch('./downloads/roda-adult-browser-v' + (suffix === '02' ? 3 : 1) + '.part-' + suffix);
      if (!response.ok) throw new Error('Download returned ' + response.status);
      const part = await response.blob();
      if (part.size !== bytes) throw new Error('Incomplete download');
      parts.push(part);
    }
    downloadStatus.textContent = 'Updating the offline Campaign Two launcher…';
    const patched = await patchRodaRosterZip(new Blob(parts, {type: 'application/zip'}), fixOfflineRosterPage);
    const url = URL.createObjectURL(patched);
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
    downloadStatus.textContent = 'The ZIP could not be prepared: ' + error.message + '. Select Download standalone ZIP to try again.';
  } finally {
    downloadButton.disabled = false;
  }
});
