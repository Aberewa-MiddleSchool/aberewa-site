'use strict';

const rangerSurvival = (() => {
  const mode = 'ranger-survival';
  const enemy = CURTIS_ID; // Non-story sparring partner; use Curtis's registered fighter kit.
  const fighterIds = [4, 5];
  const reward = 1000;
  const walletKey = 'aberewa_roda_ranger_survival_wallet_v1';
  const format = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  let artworkReady = false, artworkFailed = false;
  mestreCurtis.ready.then(ok => { artworkReady = ok; artworkFailed = !ok; });
  const outfits = new Set(fighterIds);
  let run;

  function balance(id) {
    try {
      const cents = Number(localStorage.getItem(walletKey + ':' + id));
      return Number.isSafeInteger(cents) && cents > 0 ? cents : 0;
    } catch {
      return 0;
    }
  }

  function begin(id) {
    run = { id, wave: 1, cleared: 0, earnings: 0, power: 100, meter: 100, resolved: false, saved: true };
  }

  function setup(player, sparringPartner) {
    run.resolved = false;
    player.hp = run.power;
    player.meter = run.meter;
    sparringPartner.hp = sparringPartner.maxHp = 40 + Math.min(run.wave - 1, 12) * 5;
  }

  function resolve(player, sparringPartner) {
    if (run.resolved) return;
    run.resolved = true;
    run.power = player.hp;
    run.meter = player.meter;
    if (sparringPartner.hp > 0) return;
    run.cleared++;
    run.earnings += reward;
    try {
      localStorage.setItem(walletKey + ':' + run.id, String(balance(run.id) + reward));
    } catch {
      run.saved = false;
    }
  }

  function finish() {
    if (run.power > 0) {
      run.wave++;
      startRound();
      return;
    }
    scene = 'ranger-summary';
    $('#ranger-summary-name').textContent = profiles[run.id].name.toUpperCase() + ' · RANGER SURVIVAL';
    $('#ranger-summary-stats').textContent = run.cleared + (run.cleared === 1 ? ' sparring bout won' : ' sparring bouts won') + ' · ' + money(run.earnings) + ' earned';
    $('#ranger-summary-wallet').textContent = money(balance(run.id)) + ' banked for ' + profiles[run.id].name + (run.saved ? ' on this browser.' : '. Some rewards could not be saved.');
    show('ranger-summary');
  }

  function money(cents) {
    return format.format(cents / 100);
  }

  return {
    mode, enemy, fighterIds, outfits, begin, setup, resolve, finish, balance, money,
    loaded: () => artworkReady,
    failed: () => artworkFailed,
    get wave() { return run.wave; },
    get earnings() { return run.earnings; },
    get rewardText() { return money(reward); }
  };
})();
