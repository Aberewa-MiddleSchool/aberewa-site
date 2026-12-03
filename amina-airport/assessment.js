'use strict';
// No network or third-party dependencies. Generate genuine Office Open XML ZIP files.
const TerminalAssessment=(()=>{
  const fmt=n=>Number(n).toFixed(2);
  function question(review,random=Math.random){
    const first=review.samples[0],last=review.samples.at(-1);
    const dt=last.t-first.t,dh=last.hits-first.hits,health=last.hp-first.hp;
    const cases=[];
    function add(data,yes,no,explanation){cases.push({data,yes,no,explanation});}
    add('Initial hits: '+first.hits+'. Final hits: '+last.hits+'.','The rise in landed hits is '+dh+'.','The rise in landed hits is '+(dh+1)+'.','Rise = '+last.hits+' - '+first.hits+' = '+dh+' hits.');
    add('Initial time: '+fmt(first.t)+' s. Final time: '+fmt(last.t)+' s.','The run is '+fmt(dt)+' seconds.','The run is '+fmt(dt+1)+' seconds.','Run = final time - initial time = '+fmt(dt)+' s.');
    if(dt>0){
      const rate=dh/dt, direction=rate>0?'positive':rate<0?'negative':'zero', other=direction==='positive'?'zero':'positive';
      add('Rise: '+dh+' hits. Run: '+fmt(dt)+' seconds.','The slope is '+direction+'.','The slope is '+other+'.','Slope = '+dh+' / '+fmt(dt)+' = '+fmt(rate)+' hits per second, so it is '+direction+'.');
      add('Rise: '+dh+' hits. Run: '+fmt(dt)+' seconds.','The average hit rate is '+fmt(rate)+' hits per second (rounded to 2 decimals).','The average hit rate is '+fmt(rate+1)+' hits per second (rounded to 2 decimals).','Divide rise by run: '+dh+' / '+fmt(dt)+' = '+fmt(rate)+' hits/s.');
      const hd=health>0?'positive':health<0?'negative':'zero',wrong=hd==='negative'?'positive':'negative';
      add('Initial health: '+fmt(first.hp)+'%. Final health: '+fmt(last.hp)+'%. Time: '+fmt(dt)+' s.','The net health rate of change is '+hd+'.','The net health rate of change is '+wrong+'.','Health change = '+fmt(health)+' percentage points; divide by '+fmt(dt)+' s to get '+fmt(health/dt)+' percentage points per second.');
    }else{
      add('Rise: '+dh+' hits. Run: 0 seconds.','The slope is undefined.','The slope equals zero.','Division by zero is undefined.');
    }
    if(review.speedTracked){
      const boost=review.speedAt!=null, speed=boost?259.5:173;
      add('Starting speed: 173 px/s. Recorded speed reward: '+(boost?'earned':'not earned')+'.','The resulting speed is '+speed+' px/s.','The resulting speed is '+(boost?173:259.5)+' px/s.','A speed reward increases 173 px/s by 50% to 259.5 px/s; without one, speed remains 173 px/s.');
    }
    add('Final landed hits: '+last.hits+'. Hits received: '+last.received+'.','The difference (landed minus received) is '+(last.hits-last.received)+'.','The difference (landed minus received) is '+(last.hits-last.received+1)+'.','Subtract received hits from landed hits: '+last.hits+' - '+last.received+' = '+(last.hits-last.received)+'.');
    const p=cases[Math.floor(random()*cases.length)],correct=random()<.5;
    return {statement:correct?p.yes:p.no,data:p.data,correct,explanation:p.explanation};
  }
  const enc=new TextEncoder();
  const mime='application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  function crc(bytes){let v=0xffffffff;for(const b of bytes){v^=b;for(let i=0;i<8;i++)v=(v>>>1)^((v&1)?0xedb88320:0);}return (v^0xffffffff)>>>0;}
  function zip(files){
    const pieces=[],central=[];let offset=0,centralSize=0;
    const header=n=>{const b=new Uint8Array(n),v=new DataView(b.buffer);return {b,u16:(i,x)=>v.setUint16(i,x,true),u32:(i,x)=>v.setUint32(i,x,true)};};
    for(const [path,body] of Object.entries(files)){
      const name=enc.encode(path),data=enc.encode(body),sum=crc(data),h=header(30),c=header(46);
      h.u32(0,0x04034b50);h.u16(4,20);h.u16(12,33);h.u32(14,sum);h.u32(18,data.length);h.u32(22,data.length);h.u16(26,name.length);
      c.u32(0,0x02014b50);c.u16(4,20);c.u16(6,20);c.u16(14,33);c.u32(16,sum);c.u32(20,data.length);c.u32(24,data.length);c.u16(28,name.length);c.u32(42,offset);
      pieces.push(h.b,name,data);central.push(c.b,name);offset+=h.b.length+name.length+data.length;centralSize+=c.b.length+name.length;
    }
    const end=header(22),count=Object.keys(files).length;end.u32(0,0x06054b50);end.u16(8,count);end.u16(10,count);end.u32(12,centralSize);end.u32(16,offset);
    return new Blob([...pieces,...central,end.b],{type:mime});
  }
  const esc=s=>String(s??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const p=(s,bold=false)=>'<w:p><w:r>'+ (bold?'<w:rPr><w:b/></w:rPr>':'') +'<w:t xml:space="preserve">'+esc(s)+'</w:t></w:r></w:p>';
  const table=(rows)=>'<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders><w:top w:val="single" w:sz="4"/><w:left w:val="single" w:sz="4"/><w:bottom w:val="single" w:sz="4"/><w:right w:val="single" w:sz="4"/><w:insideH w:val="single" w:sz="4"/><w:insideV w:val="single" w:sz="4"/></w:tblBorders></w:tblPr>'+rows.map((row,i)=>'<w:tr>'+row.map(s=>'<w:tc><w:tcPr><w:tcW w:w="0" w:type="auto"/></w:tcPr>'+p(s,i===0)+'</w:tc>').join('')+'</w:tr>').join('')+'</w:tbl>';
  function report(name,totals,history){
    const answered=history.filter(r=>typeof r.question?.response==='boolean'),right=answered.filter(r=>r.question.response===r.question.correct).length;
    let body=p('Amina Djinn | Terminal 3 - Algebra Assessment',true)+p('Student: '+(name||'Not entered'))+p('Report date: '+new Date().toLocaleString())+p('Completed wave records in this export: '+history.filter(r=>r.outcome!=='in progress').length+' of '+totals.wave+' career waves. Older records from before this update may be unavailable.')+p('Questions answered: '+answered.length+'; correct: '+right+'; accuracy: '+(answered.length?fmt(100*right/answered.length)+'%':'Not yet assessed'))+table([['Career waves','Wins','Losses','Hits','Received','Kicks','Blocks','KOs','EGP'],[totals.wave,totals.wins,totals.losses,totals.hits,totals.received,totals.kicks,totals.blocks,totals.cleared,totals.egp]]);
    for(const r of history){
      if(!r.samples?.length)continue;
      const first=r.samples[0],last=r.samples.at(-1),dt=last.t-first.t,rise=last.hits-first.hits;
      body+=p('Wave '+r.wave+' - '+r.outcome+' - '+(r.difficulty||'not recorded'),true)+p('Rise = '+rise+' hits; run = '+fmt(dt)+' s; slope = '+(dt>0?fmt(rise/dt)+' hits/s':'undefined (zero run)')+'. Health rate: '+(dt>0?fmt((last.hp-first.hp)/dt)+' percentage points/s':'undefined')+'.')+p('Speed reward: '+(r.speedAt==null?'not recorded or not earned':'earned at '+fmt(r.speedAt)+' s')+'.');
      body+=table([['Time (s)','Hits','Received','Kicks','Blocks','KOs','EGP','Health %','Rise','Run (s)','Hits/s','Speed px/s'],...r.samples.map((s,i)=>{const prev=r.samples[i-1],run=prev?s.t-prev.t:0;return [fmt(s.t),s.hits,s.received,s.kicks,s.blocks,s.cleared,s.egp,fmt(s.hp),prev?s.hits-prev.hits:'-',prev?fmt(run):'-',run>0?fmt((s.hits-prev.hits)/run):'-',s.speed??'-'];})]);
      if(r.wave%5===0&&r.outcome!=='in progress'&&typeof TerminalEarnings!=='undefined'){const d=TerminalEarnings.reportData(history,totals.egp,r.wave);body+=p('Five-wave earnings slope - Waves '+(r.wave-4)+'–'+r.wave,true)+p(d.ordered.length+' recorded waves available. Missing data is not estimated.');for(const step of TerminalEarnings.explanation(d))body+=p(step);body+=table([['Active combat time (s)','Cumulative EGP'],...d.points.map(point=>[fmt(point.x),point.y])]);}
      if(r.quadratic){const q=r.quadratic;body+=p('Quadratic functions checkpoint',true)+p(q.formula+'; recorded hits: '+q.hits)+p('Maximum value options: '+q.options.join(', '))+p('Student response: '+(q.response===undefined?'Not answered':'ABC'[q.response])+'. Correct answer: '+'ABC'[q.correct]+'. '+q.explanation);}
      if(r.question){const q=r.question;body+=p('Mathematics checkpoint',true)+p(q.data)+p(q.statement)+p('Student response: '+(typeof q.response==='boolean'?(q.response?'True':'False'):'Not answered')+'. Correct answer: '+(q.correct?'True':'False')+'.')+p('Result: '+(typeof q.response==='boolean'?(q.response===q.correct?'Correct':'Incorrect'):'Pending')+'. '+q.explanation);}
    }
    return zip({'[Content_Types].xml':'<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>','_rels/.rels':'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>','word/document.xml':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+body+'<w:sectPr><w:pgSz w:w="15840" w:h="12240" w:orient="landscape"/><w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720"/></w:sectPr></w:body></w:document>'});
  }
  function download(name,totals,history){const blob=report(name,totals,history),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Terminal-3-Algebra-'+new Date().toISOString().slice(0,10)+'.docx';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
  return Object.freeze({question,report,download});
})();
