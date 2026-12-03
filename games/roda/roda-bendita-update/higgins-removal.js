/* RODA adult offline edition: the Higgins school campaign is removed.
   This file also strips the retired school uniform from the Coxa runtime so no
   request for a removed asset is ever issued. Independent fighters (Jurema and
   every other roster member) are untouched. */
(() => {
'use strict';
/* 1. Retire the Coxa "Higgins" uniform branch (constant is -1 and was never
      selectable; the atlas request it triggered is what we remove). */
try {
  if (typeof coxaHiggins !== 'undefined' && coxaHiggins) coxaHiggins.src = '';
} catch (e) { /* the branch is already inert */ }
/* 2. Remove any Higgins-specific menu entry or link that survived. */
function stripHiggins() {
  document.querySelectorAll('[data-campaign="higgins"],[data-mode="higgins"],[href*="higgins" i],[src*="higgins" i]').forEach(node => {
    if (node.tagName === 'IMG' || node.tagName === 'SCRIPT') { node.remove(); return; }
    const card = node.closest('button,li,article,a');
    (card || node).remove();
  });
  /* 3. Classroom/assessment furniture is not part of the adult fighting game. */
  document.querySelectorAll('[data-roda-education],[data-roda-assessment],[class*="worksheet"]').forEach(n => n.remove());
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', stripHiggins, { once: true });
else stripHiggins();
window.RODAHigginsRemoved = true;
})();
