'use strict';

const cairoStages = [
  { name:'The Last Lantern', district:'Khan el-Khalili', color:'#dda85d', waves:['JJ','JR','JRR'], note:'In the locked stalls, Lamia’s cassette gives Amina a clue: “Listen for the seventh bell.” A lamp maker presses a Metro ticket into her hand.' },
  { name:'The Silent Platform', district:'Cairo Metro', color:'#73bbd3', waves:['RJR','RR','JRH'], note:'The date on the back of the ticket matches a missing register entry. Someone has been using the overnight trains to move the district’s sale receipts.' },
  { name:'The Witness Ledger', district:'Old Cairo', color:'#acd3aa', waves:['JHH','RRJ','HRH'], note:'In a workshop courtyard, an apprentice shows Amina two registers. The official one lists the stalls as vacant. The hand-copied one lists every family.' },
  { name:'No Signal', district:'Rooftops of Cairo', color:'#dcaced', waves:['RRR','HRJ','JRK'], boss:'The Relay Keeper', note:'The city speakers go silent in sections. From a rooftop relay, Amina watches each dead block turn out its lights at the same minute.' },
  { name:'Window Receipts', district:'Talaat Harb', color:'#77cbe3', waves:['HHJ','RRRH','RHJ'], note:'A shop window displays three receipts for the same stall. Each carries the signature of the same broker, and proof that she was paid three times.' },
  { name:'Against the Current', district:'Nile Corniche', color:'#edb76b', waves:['RRHJ','JHRR','HHR'], note:'An old ferryman explains the seventh bell. It was the vendors’ signal to pool their fares so the last worker could always get home.' },
  { name:'Under the Lions', district:'Qasr el-Nil Bridge', color:'#8dafff', waves:['HHJ','HRRH','HHK'], boss:'The Bridge Steward', note:'Lamia hid the original register beneath the bridge. Beside it, Amina finds an invitation to a private auction scheduled for sunrise.' },
  { name:'Dress Rehearsal', district:'Opera rehearsal hall', color:'#99cfab', waves:['RRRH','JHRH','RHK'], note:'The auction crew is rehearsing a recording of the city’s morning chime. An audio engineer shows Amina how the real seventh bell can interrupt it.' },
  { name:'The Signal at the Citadel', district:'Cairo Citadel', color:'#bb9bdf', waves:['RHHH','KHRR','JHHK'], boss:'The Night Auditor', note:'Amina gets the recorder to the old signal terrace. Every witness is waiting on the other end. Only the tower’s relay can put their voices on air.' },
  { name:'The Seventh Bell', district:'Nile observation tower', color:'#e6ad80', waves:['KRRH','KHH','HK'], boss:'The Dawn Broker', note:'The auction opens as the river starts to glow. On the top floor, the broker offers Amina a private settlement. Amina reaches for the city microphone.' }
];
