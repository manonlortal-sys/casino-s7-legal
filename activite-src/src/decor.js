// Décor de la salle S7, repris de la maquette.
export function drawRoom(svg){

const NS='http://www.w3.org/2000/svg';
const fmt=n=>(Math.round(n*100)/100).toLocaleString('fr-FR',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2}).replace(/ | /g,' ');
const R=Math.PI/180;
const PF='font-family="Playfair Display,serif" font-style="italic"';

// ---------- éléments réutilisables ----------
const chip=(x,y,c='#c8102e',r=9)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}"/><circle r="${r-1}" fill="none" stroke="#fff" stroke-width="${r*.32}" stroke-dasharray="${r*.42} ${r*.42}" opacity=".9"/><circle r="${r*.55}" fill="${c}" stroke="#000" stroke-opacity=".25"/></g>`;
const stack=(x,y,c,n=5,r=9)=>`<g filter="url(#sh)">${[...Array(n)].map((_,i)=>`<g transform="translate(${x} ${y-i*2.6})"><ellipse rx="${r}" ry="${r*.62}" fill="${c}" stroke="#000" stroke-opacity=".35"/><ellipse rx="${r}" ry="${r*.62}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 4" opacity=".85"/></g>`).join('')}</g>`;
const card=(x,y,t,rot=0,red=false,back=false)=>`<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#sh)"><rect x="-11" y="-15" width="22" height="30" rx="2.5" fill="${back?'url(#cback)':'#fbfbf7'}" stroke="#0003"/>${back?'':`<text y="5" text-anchor="middle" font-size="13" font-weight="700" fill="${red?'#c8102e':'#111'}" style="font-family:Georgia,serif">${t}</text>`}</g>`;
const stool=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="3" cy="5" rx="27" ry="24" fill="#000" opacity=".45" filter="url(#blur4)"/><circle r="25" fill="url(#brass)"/><circle r="21" fill="url(#leather)"/><circle r="21" fill="none" stroke="#000" stroke-opacity=".5" stroke-dasharray="2 3"/></g>`;
const dealer=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="4" cy="6" rx="34" ry="22" fill="#000" opacity=".5" filter="url(#blur4)"/><ellipse rx="32" ry="19" fill="url(#vest)"/><path d="M-6 -18 L0 4 L6 -18" fill="#f2f2f2"/><path d="M-4 -6 l4 4 4-4 -4 -2z" fill="#c8102e"/><circle cy="-2" r="14" fill="url(#skin)"/><path d="M-14 -4 a14 14 0 0 1 28 0 a14 10 0 0 0-28 0z" fill="#2a1a12"/></g>`;
const spot=(x,y,rx,ry,o=.55)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#spot)" opacity="${o}"/>`;
const sign=(x,y,t,w=180)=>`<g transform="translate(${x} ${y})" filter="url(#sh)"><rect x="${-w/2}" y="-19" width="${w}" height="38" rx="19" fill="url(#plate)" stroke="url(#gold)" stroke-width="2"/><text y="7" text-anchor="middle" ${PF} font-weight="700" font-size="19" fill="#f6d68a" style="font-family:'Playfair Display',serif">${t}</text></g>`;
const plant=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="30" fill="#000" opacity=".5" filter="url(#blur4)"/><circle r="24" fill="url(#brass)"/>${[...Array(9)].map((_,i)=>`<ellipse rx="26" ry="8" transform="rotate(${i*40}) translate(14 0)" fill="${i%2?'#1f5a2a':'#2c7a3a'}"/>`).join('')}<circle r="7" fill="#174a20"/></g>`;

// ---------- jeux et places ----------
const arc=(cx,cy,rx,ry,angs)=>angs.map(a=>[Math.round(cx+rx*Math.cos(a*R)),Math.round(cy+ry*Math.sin(a*R))]);
const GAMES={
 roulette:{nom:'Roulette',seats:[[300,470],[390,482],[480,482],[565,465],[390,190]]},
 blackjack:{nom:'Blackjack',seats:arc(800,150,262,200,[158,124,90,56,22])},
 holdem:{nom:"Texas Hold'em",seats:arc(1270,340,262,178,[195,150,110,70,30,345])},
 slots:{nom:'Machines à sous',seats:[[160,782],[275,782],[390,782],[505,782],[620,782]]},
 multi:{nom:'Multiplicateur',seats:[[755,880],[985,880]]},
 tickets:{nom:'Tickets à gratter',seats:[[1170,782],[1300,770],[1430,782]]},
 bar:{nom:'Bar',seats:[[690,585],[760,612],[840,612],[910,585]]}
};

// ---------- décor ----------
const ROUL=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const REDS=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
const wheel=ROUL.map((n,i)=>{const a=(i*360/37-90)*R,b=((i+1)*360/37-90)*R,r=70;return `<path d="M0 0L${r*Math.cos(a)} ${r*Math.sin(a)}A${r} ${r} 0 0 1 ${r*Math.cos(b)} ${r*Math.sin(b)}Z" fill="${n===0?'#1d7a3a':REDS.includes(n)?'#b30f25':'#111'}" stroke="#d9b45a" stroke-width=".6"/>`}).join('');
const grid=[...Array(36)].map((_,i)=>{const c=Math.floor(i/3),r=2-i%3,n=i+1;return `<rect x="${352+c*17}" y="${276+r*30}" width="17" height="30" fill="none" stroke="#f6d68a" stroke-opacity=".7" stroke-width=".8"/><circle cx="${360.5+c*17}" cy="${291+r*30}" r="6.5" fill="${REDS.includes(n)?'#d4142b':'#111'}"/><text x="${360.5+c*17}" y="${294+r*30}" text-anchor="middle" font-size="7" fill="#fff" font-weight="700">${n}</text>`}).join('');
const stools=k=>GAMES[k].seats.map(([x,y])=>stool(x,y+6)).join('');

const D={};
D.roulette=`${spot(400,330,300,200)}
<g filter="url(#shL)"><rect x="160" y="230" width="430" height="200" rx="100" fill="url(#wood)"/></g>
<rect x="172" y="242" width="406" height="176" rx="88" fill="url(#felt)"/><rect x="172" y="242" width="406" height="176" rx="88" fill="url(#noise)" opacity=".35"/>
<rect x="172" y="242" width="406" height="176" rx="88" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="6"/>
<path d="M330 276h22v90h-22z" fill="#1d7a3a" stroke="#f6d68a" stroke-opacity=".7"/><text x="341" y="325" text-anchor="middle" font-size="8" fill="#fff" font-weight="700">0</text>
${grid}
${['1-18','PAIR','◆','◆','IMPAIR','19-36'].map((t,i)=>`<rect x="${352+i*34}" y="366" width="34" height="22" fill="none" stroke="#f6d68a" stroke-opacity=".7" stroke-width=".8"/>${t==='◆'?`<path d="M${369+i*34} 370l7 7-7 7-7-7z" fill="${i==2?'#d4142b':'#111'}"/>`:`<text x="${369+i*34}" y="381" text-anchor="middle" font-size="7.5" fill="#f6d68a" font-weight="700">${t}</text>`}`).join('')}
<g transform="translate(250 330)"><circle r="92" fill="url(#wood)" filter="url(#sh)"/><circle r="84" fill="#1a0d06"/><circle r="80" fill="url(#gold)" opacity=".85"/><g class="spin">${wheel}<circle r="44" fill="url(#cone)"/>${[0,90,180,270].map(a=>`<rect x="-3" y="-38" width="6" height="30" rx="3" fill="url(#gold)" transform="rotate(${a+45})"/>`).join('')}<circle r="10" fill="url(#gold)"/></g><g class="ball"><circle cx="0" cy="-62" r="5" fill="#fff" filter="url(#sh)"/></g></g>
${stack(470,300,'#c8102e',4)}${stack(505,360,'#111',3)}${stack(420,330,'#1f5fb0',5)}${stack(555,290,'#e8b64a',3)}
${stools('roulette')}${dealer(250,212)}`;

D.blackjack=`${spot(800,190,330,220)}
<g filter="url(#shL)"><path d="M520 120h560a280 210 0 0 1-560 0z" fill="url(#rail)"/></g>
<path d="M548 120h504a252 186 0 0 1-504 0z" fill="url(#felt)"/><path d="M548 120h504a252 186 0 0 1-504 0z" fill="url(#noise)" opacity=".35"/>
<path id="bjtxt" d="M620 140a180 125 0 0 0 360 0" fill="none"/>
<text font-size="17" fill="#f6d68a" opacity=".9" style="font-family:'Playfair Display',serif;font-style:italic"><textPath href="#bjtxt" startOffset="50%" text-anchor="middle">Blackjack paie 3 pour 2</textPath></text>
<path id="bjtxt2" d="M660 150a140 95 0 0 0 280 0" fill="none"/>
<text font-size="10" letter-spacing="1" fill="#f6d68a" opacity=".65" font-weight="700"><textPath href="#bjtxt2" startOffset="50%" text-anchor="middle">LA BANQUE TIRE À 16 ET RESTE À 17</textPath></text>
${GAMES.blackjack.seats.map(([x,y])=>{const cx=800+(x-800)*.72,cy=120+(y-150)*.72+18;return `<ellipse cx="${cx}" cy="${cy}" rx="22" ry="15" fill="none" stroke="#f6d68a" stroke-opacity=".7" stroke-width="1.5"/>`}).join('')}
<rect x="742" y="122" width="116" height="26" rx="4" fill="#0c0c0c" stroke="url(#gold)"/>${['#c8102e','#111','#1f5fb0','#2e8b57','#e8b64a','#7b2cbf'].map((c,i)=>chip(752+i*19,135,c,7)).join('')}
${card(870,165,'',8,false,true)}${card(890,168,'K',14)}${card(735,170,'A',-6,true)}${card(752,172,'7',4)}
${card(640,215,'10',-20,true)}${card(655,220,'Q',-12)}${card(792,292,'9',0)}${card(812,294,'8',6,true)}${card(950,220,'J',18,true)}
${stack(680,240,'#1f5fb0',4)}${stack(840,300,'#c8102e',5)}${stack(915,245,'#111',3)}
${stools('blackjack')}${dealer(800,96)}`;

D.holdem=`${spot(1270,330,330,230)}
<g filter="url(#shL)"><ellipse cx="1270" cy="340" rx="232" ry="148" fill="url(#rail)"/></g>
<ellipse cx="1270" cy="340" rx="205" ry="124" fill="url(#felt)"/><ellipse cx="1270" cy="340" rx="205" ry="124" fill="url(#noise)" opacity=".35"/>
<ellipse cx="1270" cy="340" rx="150" ry="82" fill="none" stroke="#f6d68a" stroke-opacity=".45" stroke-width="1.5"/>
<text x="1270" y="400" text-anchor="middle" font-weight="900" font-size="26" fill="#000" opacity=".28" style="font-style:italic">SEVEN7</text>
${['A','K','7','',''].map((t,i)=>card(1220+i*25,325,t,0,i==1,t==='')).join('')}
${stack(1240,368,'#c8102e',6)}${stack(1262,374,'#111',4)}${stack(1290,366,'#e8b64a',5)}
${GAMES.holdem.seats.map(([x,y],i)=>{const cx=1270+(x-1270)*.66,cy=340+(y-340)*.66;return card(cx-6,cy,'',(i*37)%30-15,false,true)+card(cx+8,cy+2,'',(i*37)%30-5,false,true)}).join('')}
${stools('holdem')}${dealer(1270,196)}`;

D.slots=`${spot(390,880,330,130,.6)}
${[0,1,2,3,4].map(i=>{const x=105+i*115,gold=i==1;return `<g filter="url(#shL)"><rect x="${x}" y="845" width="110" height="120" rx="12" fill="${gold?'url(#goldcab)':'url(#cab)'}"/></g>
<rect x="${x+6}" y="851" width="98" height="108" rx="9" fill="#0b0b0b" stroke="${gold?'#f6d68a':'#e0202a'}" stroke-width="2"/>
<rect x="${x+12}" y="858" width="86" height="22" rx="5" fill="${gold?'#2a1d05':'#2a0306'}" class="glowp"/><text x="${x+55}" y="874" text-anchor="middle" font-size="13" font-weight="900" font-style="italic" fill="#fff">SEVEN<tspan fill="${gold?'#f6d68a':'#e0202a'}">7</tspan></text>
<g transform="translate(${x+14} 886)"><rect width="82" height="38" rx="4" fill="url(#screen)"/>${[0,1,2].map(k=>`<rect x="${3+k*27}" y="3" width="23" height="32" rx="2" fill="#fbfbf7"/><text x="${14.5+k*27}" y="25" text-anchor="middle" font-size="15">${[['🍒','⭐','🔥'],['7️⃣','7️⃣','7️⃣'],['💎','🍒','⭐'],['🔥','🔥','⭐'],['⭐','💎','7️⃣']][i][k]}</text>`).join('')}<rect width="82" height="38" rx="4" fill="url(#gloss)"/></g>
<rect x="${x+14}" y="930" width="82" height="20" rx="4" fill="#161616"/>${[0,1,2].map(k=>`<circle cx="${x+30+k*25}" cy="940" r="6" fill="${k==2?'#e0202a':'#f6d68a'}" filter="url(#glow)"/>`).join('')}
<rect x="${x+12}" y="845" width="86" height="4" fill="${gold?'#f6d68a':'#e0202a'}" filter="url(#glow)" class="glowp"/>`}).join('')}
${stools('slots')}`;

const MULT=[['x100','#7a0b15'],['x50','#1f6b3a'],['x13','#8a5a0c'],['x2,4','#1a4f7a'],['x1,2','#1a4f7a'],['x0,5','#333'],['👑','#5c3a8a'],['7️⃣','#7a0b15']];
D.multi=`${spot(870,860,200,140,.6)}
<g transform="translate(870 880)"><circle r="96" fill="#000" opacity=".55" filter="url(#blur8)" transform="translate(6 8)"/><circle r="92" fill="url(#brass)"/><circle r="84" fill="#0b0b0b"/>
<g class="spin" style="animation-duration:14s">${MULT.map(([t,c],i)=>{const a=(i*45-90-22.5)*R,b=(i*45-90+22.5)*R,m=(i*45-90)*R;return `<path d="M0 0L${80*Math.cos(a)} ${80*Math.sin(a)}A80 80 0 0 1 ${80*Math.cos(b)} ${80*Math.sin(b)}Z" fill="${c}" stroke="#f6d68a" stroke-width="1.2"/><text x="${58*Math.cos(m)}" y="${58*Math.sin(m)+5}" text-anchor="middle" font-size="${t.length>2?13:16}" font-weight="700" fill="#fff" transform="rotate(${i*45} ${58*Math.cos(m)} ${58*Math.sin(m)})">${t}</text>`}).join('')}</g>
<circle r="30" fill="url(#cone)"/><text y="6" text-anchor="middle" font-size="16" font-weight="900" font-style="italic" fill="#fff">S<tspan fill="#e0202a">7</tspan></text>
<path d="M-9 -98 h18 l-9 18z" fill="url(#gold)" filter="url(#sh)"/></g>
${stools('multi')}`;

D.tickets=`${spot(1300,870,280,140,.6)}
<g filter="url(#shL)"><path d="M1110 965 V880 q0-40 40-40 h300 q40 0 40 40 V965z" fill="url(#wood)"/></g>
<path d="M1122 965 V884 q0-32 32-32 h292 q32 0 32 32 V965z" fill="#141010"/>
<path d="M1122 884 q0-32 32-32 h292 q32 0 32 32" fill="none" stroke="#e0202a" stroke-width="3" filter="url(#glow)" class="glowp"/>
${[0,1,2,3,4,5].map(i=>{const x=1190+i*44,y=905+(i%2)*14,r=-14+i*6;return `<g transform="translate(${x} ${y}) rotate(${r})" filter="url(#sh)"><rect x="-17" y="-24" width="34" height="48" rx="3" fill="${i%3==1?'#1a1405':'#120606'}" stroke="${i%3==1?'#f6d68a':'#e0202a'}" stroke-width="1.5"/><text y="-12" text-anchor="middle" font-size="7" font-weight="900" font-style="italic" fill="#fff">SEVEN<tspan fill="#e0202a">7</tspan></text>${[0,1,2,3,4,5].map(k=>`<rect x="${-13+(k%3)*9}" y="${-5+Math.floor(k/3)*12}" width="8" height="10" rx="1.5" fill="${(k+i)%4==0?'#222':'url(#silver)'}"/>`).join('')}</g>`}).join('')}
${stools('tickets')}`;

D.bar=`${spot(800,510,250,140,.5)}
<g transform="translate(800 470)" filter="url(#sh)"><rect x="-120" y="-22" width="240" height="30" rx="6" fill="#120b08" stroke="url(#gold)"/>${[...Array(11)].map((_,i)=>`<g transform="translate(${-105+i*21} -6)"><circle r="7" fill="${['#2e6b2e','#7a1d1d','#c79a2a','#3a3a8a','#8a2a5a'][i%5]}" opacity=".9"/><circle r="3" fill="#fff" opacity=".6" cx="-2" cy="-2"/></g>`).join('')}</g>
<g filter="url(#shL)"><path d="M630 520 a170 70 0 0 0 340 0 l-36 -6 a134 50 0 0 1 -268 0z" fill="url(#wood)"/></g>
<path d="M642 520 a158 62 0 0 0 316 0 l-20 -4 a138 50 0 0 1 -276 0z" fill="#1a0f0a" stroke="url(#gold)" stroke-width="1.5"/>
<path d="M666 515 a134 50 0 0 0 268 0" fill="none" stroke="#e0202a" stroke-width="2" filter="url(#glow)" class="glowp"/>
${[0,1].map(i=>`<g transform="translate(${740+i*120} 540)"><circle r="7" fill="#fff" opacity=".25"/><path d="M-6 -4 l6 8 6-8z" fill="#e0202a" opacity=".8"/></g>`).join('')}
${stools('bar')}`;

// mur du haut : enseigne à ampoules + jackpots
const bulbs=(x,y,w,h,n)=>{let o='';for(let i=0;i<n;i++){const d=i/n*2*(w+h);let px,py;if(d<w){px=x+d;py=y}else if(d<w+h){px=x+w;py=y+d-w}else if(d<2*w+h){px=x+w-(d-w-h);py=y+h}else{px=x;py=y+h-(d-2*w-h)}o+=`<circle class="bulb" cx="${px}" cy="${py}" r="3.2" fill="#ffe9a8"/>`}return `<g filter="url(#glow)">${o}</g>`};
const jpPanel=(x,lab,id,col)=>`<g transform="translate(${x} 46)"><rect x="-150" y="-30" width="300" height="60" rx="10" fill="#0a0606" stroke="${col}" stroke-width="2"/><text y="-8" text-anchor="middle" font-size="13" font-weight="700" fill="${col}">${lab}</text><text id="${id}" y="20" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" filter="url(#glow)"></text></g>`;

svg.innerHTML=`<defs>
<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="2" dy="3" stdDeviation="2.5" flood-opacity=".55"/></filter>
<filter id="shL" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="6" dy="12" stdDeviation="10" flood-opacity=".7"/></filter>
<filter id="blur4"><feGaussianBlur stdDeviation="4"/></filter><filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="nz" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .6 0"/></filter>
<pattern id="noise" width="200" height="200" patternUnits="userSpaceOnUse"><rect width="200" height="200" filter="url(#nz)"/></pattern>
<pattern id="carpet" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#3a0a10"/><path d="M40 4 L76 40 L40 76 L4 40Z" fill="none" stroke="#5a141c" stroke-width="2"/><path d="M40 22 L58 40 L40 58 L22 40Z" fill="#4a0e16"/><circle cx="40" cy="40" r="5" fill="#8a6a2a" opacity=".55"/>${[[0,0],[80,0],[0,80],[80,80]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6" fill="#8a6a2a" opacity=".45"/>`).join('')}<path d="M40 30 q4 6 0 10 q-4 -4 0 -10z M30 40 q6 -4 10 0 q-4 4 -10 0z M50 40 q-6 4 -10 0 q4 -4 10 0z M40 50 q-4 -6 0 -10 q4 4 0 10z" fill="#a8823a" opacity=".5"/></pattern>
<radialGradient id="vig" cx="50%" cy="52%" r="70%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
<radialGradient id="spot"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".55"/><stop offset=".5" stop-color="#ff9a6a" stop-opacity=".18"/><stop offset="1" stop-color="#ff6a4a" stop-opacity="0"/></radialGradient>
<radialGradient id="felt" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#a3121f"/><stop offset=".7" stop-color="#6e0a14"/><stop offset="1" stop-color="#3c050b"/></radialGradient>
<linearGradient id="rail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a2a"/><stop offset=".5" stop-color="#0c0c0c"/><stop offset="1" stop-color="#1c1c1c"/></linearGradient>
<linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a2e16"/><stop offset=".45" stop-color="#8a4a22"/><stop offset=".55" stop-color="#6a3518"/><stop offset="1" stop-color="#3a1c0c"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a5a1a"/><stop offset=".35" stop-color="#f6d68a"/><stop offset=".6" stop-color="#b8892e"/><stop offset="1" stop-color="#f0c96a"/></linearGradient>
<radialGradient id="brass" cx="35%" cy="30%"><stop offset="0" stop-color="#f6d68a"/><stop offset=".6" stop-color="#a87a2a"/><stop offset="1" stop-color="#5a3e10"/></radialGradient>
<radialGradient id="leather" cx="35%" cy="30%"><stop offset="0" stop-color="#5a1a22"/><stop offset=".7" stop-color="#2a080c"/><stop offset="1" stop-color="#140305"/></radialGradient>
<radialGradient id="cone" cx="40%" cy="35%"><stop offset="0" stop-color="#5a3a20"/><stop offset="1" stop-color="#1a0d06"/></radialGradient>
<radialGradient id="skin" cx="40%" cy="35%"><stop offset="0" stop-color="#e8b894"/><stop offset="1" stop-color="#a8704c"/></radialGradient>
<linearGradient id="vest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a2a"/><stop offset="1" stop-color="#080808"/></linearGradient>
<linearGradient id="cab" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a1a1a"/><stop offset=".5" stop-color="#3a3a3a"/><stop offset="1" stop-color="#121212"/></linearGradient>
<linearGradient id="goldcab" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a3410"/><stop offset=".5" stop-color="#c79a3a"/><stop offset="1" stop-color="#3a280a"/></linearGradient>
<linearGradient id="screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffefe0"/><stop offset="1" stop-color="#d8c8b8"/></linearGradient>
<linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="silver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a8a8a"/><stop offset=".5" stop-color="#eee"/><stop offset="1" stop-color="#8a8a8a"/></linearGradient>
<linearGradient id="plate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1410"/><stop offset="1" stop-color="#0a0604"/></linearGradient>
<pattern id="cback" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#a3121f"/><path d="M0 6L6 0" stroke="#fff" stroke-opacity=".5"/></pattern>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0405"/><stop offset="1" stop-color="#1e0609"/></linearGradient>
</defs>
<rect width="1600" height="1000" fill="url(#carpet)"/>
<rect width="1600" height="1000" fill="url(#noise)" opacity=".25"/>
<rect width="1600" height="92" fill="url(#wall)"/><rect y="88" width="1600" height="6" fill="url(#gold)"/>
<rect y="94" width="1600" height="3" fill="#e0202a" filter="url(#glow)" class="glowp"/>
<g transform="translate(800 46)"><rect x="-170" y="-36" width="340" height="72" rx="12" fill="#0a0606" stroke="url(#gold)" stroke-width="3"/>${bulbs(-160,-26,320,52,44)}<text y="16" text-anchor="middle" font-size="44" font-weight="900" font-style="italic" fill="#fff" filter="url(#glow)">SEVEN<tspan fill="#ff2a35">7</tspan></text></g>
${plant(50,150)}${plant(1550,150)}${plant(50,690)}${plant(1550,690)}
${Object.values(D).join('')}
${sign(390,548,'Roulette',150)}${sign(800,418,'Blackjack',150)}${sign(1270,572,"Texas Hold'em",190)}${sign(390,712,'Machines à sous',200)}${sign(870,740,'Multiplicateur',180)}${sign(1300,706,'Tickets à gratter',200)}
<g id="seats"></g><g id="fx"></g>
<rect width="1600" height="1000" fill="url(#vig)" pointer-events="none"/>
<g id="tip" opacity="0"><rect id="tipbg" width="200" height="56" rx="10" fill="#0a0606" fill-opacity=".92" stroke="url(#gold)"/><text id="tip1" x="14" y="23" font-size="15" font-weight="700" fill="#fff"></text><text id="tip2" x="14" y="43" font-size="13" fill="#d8c8b8"></text></g>
<g id="banner" opacity="0" pointer-events="none"><rect x="430" y="410" width="740" height="120" rx="18" fill="#0a0606" fill-opacity=".94" stroke="url(#gold)" stroke-width="4" filter="url(#glow)"/>${bulbs(442,422,716,96,60)}<text id="bt" x="800" y="468" text-anchor="middle" font-weight="900" font-size="34" fill="#f6d68a" style="font-family:'Playfair Display',serif;font-style:italic"></text><text id="bs" x="800" y="502" text-anchor="middle" font-size="19" font-weight="700" fill="#fff"></text></g>`;

const seatsG=svg.querySelector('#seats'), fx=svg.querySelector('#fx');

return {GAMES,NS};
}
