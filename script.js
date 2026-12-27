const records=[
 {t:"Tin Can Summer",a:"The Damp Socks",p:"£18",c:"#d9452f",n:[262,330,392,330,440,392]},
 {t:"Slow Orbit",a:"Marigold Static",p:"£22",c:"#3b4a9c",n:[220,277,330,415,330,277]},
 {t:"Bus Stop Disco",a:"DJ Cardigan",p:"£15",c:"#b06a0b",n:[330,330,494,440,330,587]},
 {t:"Quiet Allotment",a:"Fern & Bramble",p:"£20",c:"#3f7044",n:[294,370,440,370,494,440]}
];
const shelf=document.getElementById("shelf"),deck=document.getElementById("deck"),
      disc=document.getElementById("disc"),now=document.getElementById("now");
let ctx,timer,current;

function stop(){
  clearInterval(timer);
  if(ctx){ctx.close();ctx=null}
  deck.classList.remove("playing");
  if(current){current.textContent="Play sample";current=null}
  now.textContent="Pick a record below to hear it.";
}
function play(r,btn){
  const same=current===btn;
  stop();
  if(same)return;
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  let i=0;
  const note=()=>{
    const o=ctx.createOscillator(),g=ctx.createGain(),s=ctx.currentTime;
    o.type="triangle";o.frequency.value=r.n[i++%r.n.length];
    g.gain.setValueAtTime(.15,s);g.gain.exponentialRampToValueAtTime(.001,s+.35);
    o.connect(g).connect(ctx.destination);o.start(s);o.stop(s+.36);
  };
  note();timer=setInterval(note,320);
  current=btn;btn.textContent="Stop";
  disc.style.setProperty("--label",r.c);
  deck.classList.add("playing");
  now.textContent="Now playing: "+r.t+" by "+r.a;
}
records.forEach(r=>{
  const d=document.createElement("article");
  d.className="record";
  d.innerHTML=`<div class="sleeve" style="--c:${r.c}">${r.t}</div><p><b>${r.a}</b>, ${r.p}</p><button>Play sample</button>`;
  const b=d.querySelector("button");
  b.onclick=()=>play(r,b);
  shelf.append(d);
});
