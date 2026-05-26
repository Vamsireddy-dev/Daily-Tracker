const PASSWORD="vamsi474";

const quotes=[
"Discipline builds freedom.",
"Small steps daily = big results.",
"You are your habits.",
"Focus beats motivation.",
"No zero days."
];

const tasks={
  Morning:["Wake up","Water","Workout","Bath","Make bed"],
  Focus:["Deep work","No distractions"],
  College:["Attend classes","Take notes"],
  Skill:["Project work","1 output"],
  Night:["Revise","Plan tomorrow","Journal","Sleep early"]
};

function login(){
  const p=document.getElementById('pass').value;
  if(p===PASSWORD){
    localStorage.setItem('auth','1');
    document.getElementById('loginScreen').style.display='none';
    init();
  } else document.getElementById('msg').innerText='Wrong password';
}

function auth(){return localStorage.getItem('auth')==='1';}

function getState(){return JSON.parse(localStorage.getItem('t')||'{}');}
function saveState(s){localStorage.setItem('t',JSON.stringify(s));}

function toggle(k){
  const s=getState();
  s[k]=!s[k];
  saveState(s);
  render();
  calc();
}

function resetAll(){localStorage.removeItem('t');render();calc();}

function calc(){
  const s=getState();
  let total=0,done=0;

  Object.keys(tasks).forEach(sec=>{
    tasks[sec].forEach(t=>{
      total++; if(s[sec+t]) done++;
    });
  });

  let p=total?Math.round((done/total)*100):0;

  document.getElementById('score').innerText=p+"%";
  document.getElementById('fill').style.width=p+"%";

  let level="Beginner";
  if(p>40) level="Disciplined";
  if(p>70) level="Advanced";
  if(p>90) level="Elite";

  document.getElementById('level').innerText=level;
  return p;
}

function streak(){
  let last=localStorage.getItem('last');
  let st=parseInt(localStorage.getItem('streak')||"0");

  let today=new Date().toDateString();
  let y=new Date(Date.now()-86400000).toDateString();

  if(last===y) st++;
  else if(last!==today) st=1;

  localStorage.setItem('streak',st);
  localStorage.setItem('last',today);

  document.getElementById('streak').innerText=st;
}

function render(){
  const s=getState();
  const app=document.getElementById('app');
  app.innerHTML='';

  Object.keys(tasks).forEach(sec=>{
    const div=document.createElement('div');
    div.className='section';

    const h=document.createElement('h2');
    h.innerText=sec;
    div.appendChild(h);

    tasks[sec].forEach(t=>{
      const key=sec+t;
      const label=document.createElement('label');

      const cb=document.createElement('input');
      cb.type='checkbox';
      cb.checked=!!s[key];
      cb.onchange=()=>{toggle(key);};

      const sp=document.createElement('span');
      sp.innerText=t;
      if(s[key]) sp.className='done';

      label.appendChild(cb);
      label.appendChild(sp);
      div.appendChild(label);
    });

    app.appendChild(div);
  });

  calc();
}

function init(){
  document.getElementById('quote').innerText=quotes[Math.floor(Math.random()*quotes.length)];
  streak();
  render();
}

if('serviceWorker' in navigator){
  const sw='self.addEventListener("install",e=>self.skipWaiting());self.addEventListener("activate",e=>self.clients.claim());self.addEventListener("fetch",()=>{});';
  const blob=new Blob([sw],{type:'application/javascript'});
  navigator.serviceWorker.register(URL.createObjectURL(blob));
}

if(auth()){
  document.getElementById('loginScreen').style.display='none';
  init();
}
