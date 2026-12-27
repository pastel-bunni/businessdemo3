const records=[
 {t:"Fluffing a Duck",f:"track1.mp3",a:"Kevin MacLeod",p:"£18",c:"#d9452f"},
 {t:"Sneaky Snitch",f:"track2.mp3",a:"Kevin MacLeod",p:"£22",c:"#3b4a9c"},
 {t:"Monkeys Spinning Monkeys",f:"track3.mp3",a:"Kevin MacLeod",p:"£15",c:"#b06a0b"},
 {t:"Scheming Weasel",f:"track4.mp3",a:"Kevin MacLeod",p:"£20",c:"#3f7044"}
];
const shelf=document.getElementById("shelf"),deck=document.getElementById("deck"),
      disc=document.getElementById("disc"),now=document.getElementById("now");
const audio=new Audio();
let current;

function stop(){
  audio.pause();
  deck.classList.remove("playing");
  if(current){current.textContent="Play sample";current=null}
  now.textContent="Pick a record below to hear it.";
}
function play(r,btn){
  const same=current===btn;
  stop();
  if(same)return;
  current=btn;btn.textContent="Stop";
  disc.style.setProperty("--label",r.c);
  audio.src=r.f;
  audio.play().then(()=>{
    if(current!==btn)return;
    deck.classList.add("playing");
    now.textContent="Now playing: "+r.t+" by "+r.a;
  }).catch(e=>{
    if(e.name==="AbortError")return;
    stop();
    now.textContent="Couldn\u2019t play "+r.f;
  });
}
audio.onended=stop;
records.forEach(r=>{
  const d=document.createElement("article");
  d.className="record";
  d.innerHTML=`<div class="sleeve" style="--c:${r.c}">${r.t}</div><p><b>${r.a}</b>, ${r.p}</p><button>Play sample</button>`;
  const b=d.querySelector("button");
  b.onclick=()=>play(r,b);
  shelf.append(d);
});
