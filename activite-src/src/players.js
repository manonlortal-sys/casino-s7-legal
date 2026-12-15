// Joueurs dans la salle : un rond avec la photo de profil (ou l'initiale) et le pseudo,
// placé sur une place libre devant le jeu. Les gains ne sont jamais affichés.
const COLORS=[['#5865f2','#3b44c4'],['#eb459e','#a8246a'],['#57f287','#23a55a'],['#fee75c','#c9a800'],['#ed4245','#a12828'],['#9b59b6','#5e2f75'],['#1abc9c','#0e7c66'],['#e67e22','#a3520e'],['#3498db','#1f5f8f'],['#f47fff','#a040ae']];

export function createPlayers(svg, GAMES, NS){
  const seatsG=svg.querySelector('#seats');
  const T=svg.querySelector('#tip'); let tipT;
  const byId=new Map(); let n=0;

  const colorOf=id=>COLORS[[...String(id)].reduce((a,c)=>a+c.charCodeAt(0),0)%COLORS.length];
  function freeSeat(g,me){
    const used=[...byId.values()].filter(p=>p!==me&&p.g===g).map(p=>p.s);
    const f=GAMES[g].seats.map((_,i)=>i).filter(i=>!used.includes(i));
    return f.length?f[Math.floor(Math.random()*f.length)]:-1;
  }
  function place(p){const [x,y]=GAMES[p.g].seats[p.s];p.el.style.transform=`translate(${x}px,${y}px)`}
  function tip(p){
    const [x,y]=GAMES[p.g].seats[p.s], t1=svg.querySelector('#tip1'), t2=svg.querySelector('#tip2');
    t1.textContent=p.name;
    t2.textContent=p.g==='bar'?'Regarde la salle':GAMES[p.g].nom;
    const w=Math.max(t1.getComputedTextLength(),t2.getComputedTextLength())+28;
    svg.querySelector('#tipbg').setAttribute('width',w);
    const tx=Math.min(1590-w,Math.max(10,x-w/2)), ty=y-100<100?y+56:y-100;
    T.setAttribute('transform',`translate(${tx} ${ty})`);T.setAttribute('opacity','1');
    clearTimeout(tipT);tipT=setTimeout(()=>T.setAttribute('opacity','0'),3200);
  }
  svg.addEventListener('click',()=>T.setAttribute('opacity','0'));

  function add(d){
    const i=n++, c=colorOf(d.id), me=!!d.me;
    const short=d.name.length>10?d.name.slice(0,9)+'…':d.name, w=Math.max(54,short.length*7.4+16);
    const g=document.createElementNS(NS,'g');g.setAttribute('class','seat');
    const face=d.avatar
      ?`<image href="${d.avatar}" x="-21" y="-21" width="42" height="42" preserveAspectRatio="xMidYMid slice"/>`
      :`<circle r="21" fill="url(#av${i})"/><text y="7" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">${short[0]?.toUpperCase()??'?'}</text>`;
    g.innerHTML=`<defs><radialGradient id="av${i}" cx="35%" cy="30%"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></radialGradient><clipPath id="cl${i}"><circle r="21"/></clipPath></defs>
    <ellipse cx="4" cy="8" rx="30" ry="26" fill="#000" opacity=".55" filter="url(#blur4)"/>
    <circle r="25" fill="${me?'url(#gold)':'#1b1b1b'}"/>
    <g clip-path="url(#cl${i})">${face}</g>
    <rect x="${-w/2}" y="28" width="${w}" height="19" rx="9.5" fill="#0a0606" fill-opacity=".85" stroke="${me?'#f6d68a':'#fff'}" stroke-opacity="${me?.8:.2}"/>
    <text class="nm" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#fff"></text>`;
    g.querySelector(".nm").textContent=short; // pseudo inséré en texte brut
    const p={id:d.id,name:d.name,g:null,s:-1,el:g};
    g.addEventListener('click',e=>{e.stopPropagation();tip(p)});
    seatsG.append(g);byId.set(d.id,p);return p;
  }

  // list = [{id, name, game, avatar?, me?}] ; game = une clé de GAMES (roulette, blackjack, holdem, slots, multi, tickets, bar)
  function setPlayers(list){
    const seen=new Set();
    for(const d of list){
      if(!GAMES[d.game])continue;
      seen.add(d.id);
      const p=byId.get(d.id)??add(d);
      if(p.g!==d.game){const s=freeSeat(d.game,p);if(s<0)continue;p.g=d.game;p.s=s;place(p)}
    }
    for(const [id,p] of byId)if(!seen.has(id)){p.el.remove();byId.delete(id)}
  }
  return {setPlayers};
}
