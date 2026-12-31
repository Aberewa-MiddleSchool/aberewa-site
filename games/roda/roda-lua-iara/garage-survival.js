'use strict';

const garageSurvival = (() => {
  const mode = 'garage-survival';
  const id = 40;
  const name = 'Garage Challenger';
  const eligible = new Set([4,5,30,31,32,33]);
  const ready = Promise.resolve(true);
  const waveSize = 5;
  const moves = [
    {name:'Bênção',button:'A',level:'mid',start:16,active:6,end:16,range:161,damage:8,push:4,rank:1,windup:4,impact:5,recovery:6},
    {name:'Armada',button:'B',level:'high',start:20,active:6,end:19,range:173,damage:9,push:5,rank:2,windup:8,impact:9,recovery:11},
    {name:'Rasteira',button:'X',level:'low',start:18,active:6,end:20,range:147,damage:8,push:4,rank:2,windup:2,impact:10,recovery:11,knockdown:true}
  ].map(move=>({...move,cost:0,travel:0,phases:[{frames:move.active}]}));

  let stageIndex = -1;
  let defeated = 0;
  let falling = [];

  const completed = () => Math.floor(defeated/waveSize);
  const challenger = () => defeated%waveSize+1;
  const speed = () => 1 + completed()*.05;

  function install({roster,profiles,fighterTraits,characterMoves},stage) {
    stageIndex=stage;
    roster[id]=[name,'Orange & Purple Ranger Garage'];
    profiles[id]={name,home:'Salvador, Bahia',pitch:190};
    fighterTraits[id]={height:174,build:1,speed:3.7,tempo:1,reach:1,power:1,accent:'#d28e5c'};
    characterMoves[id]=moves;
  }

  function begin() {
    defeated=0;
    falling=[];
  }

  function setupOpponent(opponent) {
    opponent.hp=opponent.maxHp=62+6*(challenger()-1);
    opponent.aiWait=40;
    opponent.challengerId=sisters.ids[defeated%sisters.ids.length];
  }

  function setup(player,opponent) {
    player.garagePace=speed();
    setupOpponent(opponent);
  }

  function defeat(player,opponent) {
    falling.push({player:{...opponent},life:28});
    const previousWave=completed();
    defeated++;
    player.garagePace=speed();
    player.hp=Math.min(player.maxHp,player.hp+(completed()>previousWave?15:6));
  }

  function drawFalling(context,dt,tick) {
    for(const challenger of falling){
      context.save();
      context.globalAlpha=Math.min(1,challenger.life/15);
      draw(context,challenger.player,tick);
      context.restore();
      challenger.life-=dt;
    }
    falling=falling.filter(challenger=>challenger.life>0);
  }

  function cpu(player,opponent,dt,normal,requestAttack) {
    const gap=Math.abs(player.x-opponent.x);
    player.aiWait-=dt;
    if(gap<155&&player.aiWait<=0&&player.attack===null&&player.stun<=0&&player.down<=0){
      requestAttack(player,(defeated+Math.floor(Math.random()*moves.length))%moves.length,false);
      player.aiWait=(normal?46:70)+Math.random()*22;
    }
    if(player.attack!==null||player.down>0||player.stun>0)return {x:0,y:0};
    if(gap<113&&player.aiWait>18)return {x:-player.dir*.32,y:0};
    return {x:gap>140?player.dir*(normal?.92:.74):0,y:0};
  }

  function draw(context,player,tick) {
    drawSurvivalFighter(context,player,tick,moves[player.attack]);
  }

  return {mode,id,eligible,ready,waveSize,install,begin,setup,setupOpponent,defeat,cpu,draw,drawFalling,
    get stageIndex(){return stageIndex;},
    get wave(){return completed()+1;},
    get completed(){return completed();},
    get speed(){return speed();},
    get challenger(){return challenger();},
    get defeated(){return defeated;}
  };
})();
