const rodaAmelia = (() => {
 const root=new URL('.',document.currentScript.src);
 const name='Dona Amélia do Vale';
 const panels=[
  ['An estate ledger lies open before Amélia. Her other hand holds the keys to the gates.',
   'Bahia, 1878. Dona Amélia keeps a plantation ledger. She writes down people’s names as if they were property.'],
  ['Bendita turns at the sound of a key in the courtyard.',
   'From the doorway, Amélia watches Bendita play in a clandestine roda and memorizes her movements.',
   '../roda-bendita-update/chapter-1.webp'],
  ['In her riding clothes, Amélia sinks into an esquiva in a lamplit courtyard.',
   'Alone, she practices the esquiva until she can slip beneath a kick. She intends to use what she learned to keep people from leaving.'],
  ['Bendita braces herself as Amélia appears at the sawmill.',
   'Salvador, 2026. Amélia follows Bendita through the break in time. Bendita knows the sound of that key.',
   '../roda-bendita-update/chapter-4.webp']
 ].map(([alt,caption,source],index)=>[new URL(source||'panel-'+(index+1)+'.webp',root).href,caption,alt]);
 const title='The woman with the keys';
 const place='Bahia · 1878 / 2026';
 function chapter(bout,opponent,destination='fight'){
  openFourPanelChapter(title,place,panels,name.toUpperCase(),opponent,bout,destination);
  $('#story .family-comic').classList.add('roda-portrait-panels');
 }
 function open(){
  chapter('','STORY VILLAIN','amelia-select');
  storyTime=Infinity;
  $('#storyhint').textContent='A OR B · BACK TO FIGHTER SELECT';
  $('#storyadvance').textContent='A · BACK TO FIGHTER SELECT';
 }
 function mount(){
  const button=$('#amelia-comic-preview');
  button.onclick=open;
  const reader=$('#amelia-comic .roda-heritage-panels');
  appendStoryPanels(reader,panels,'lazy');
 }
 return {open,mount,chapter};
})();
