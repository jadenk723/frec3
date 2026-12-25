/* ECG rhythm strip generator for the FREC 4 rhythm trainer.
   Draws 6-second strips at 25 mm/s and 10 mm/mV on standard ECG paper.
   Synthetic teaching strips: shapes are simplified but timings follow real criteria. */
var ECG=(function(){
const R=[
{id:"nsr",name:"Sinus rhythm",why:"Regular, rate 60–100, a P wave before every QRS, PR 0.12–0.20 s and a narrow QRS."},
{id:"brady",name:"Sinus bradycardia",why:"Looks like sinus rhythm, but the rate is under 60: more than 5 large squares between R waves."},
{id:"tachy",name:"Sinus tachycardia",why:"Looks like sinus rhythm with a P before each QRS, but the rate is over 100: fewer than 3 large squares between R waves."},
{id:"af",name:"Atrial fibrillation",why:"Irregularly irregular R–R intervals, no clear P waves and a wavy baseline. QRS usually narrow."},
{id:"flutter",name:"Atrial flutter",why:"Sawtooth flutter waves (about 300 a minute) with a regular QRS, here at a 4:1 ratio."},
{id:"svt",name:"Supraventricular tachycardia",why:"Regular, narrow and very fast (often 150–250), with P waves hidden."},
{id:"vt",name:"Ventricular tachycardia",why:"Regular, broad, fast complexes with no P waves. Check the patient: pulseless VT is shockable."},
{id:"vf",name:"Ventricular fibrillation",why:"Chaotic, irregular waves with no recognisable QRS complexes. Cardiac arrest: shockable."},
{id:"asys",name:"Asystole",why:"A near-flat line with only slight drift. Check leads, gain and the patient. Not shockable."},
{id:"hb1",name:"First-degree heart block",why:"Every P is followed by a QRS, but the PR interval is long (over 0.20 s, more than 1 large square) and constant."},
{id:"mob1",name:"Second-degree block, Mobitz I (Wenckebach)",why:"The PR interval lengthens beat by beat until a P wave has no QRS, then the cycle repeats."},
{id:"mob2",name:"Second-degree block, Mobitz II",why:"The PR interval stays the same, but some P waves are suddenly not followed by a QRS."},
{id:"chb",name:"Third-degree (complete) heart block",why:"P waves and QRS complexes run independently with no fixed relationship; the ventricular rate is slow and the QRS may be broad."},
{id:"ve",name:"Sinus rhythm with ventricular ectopics",why:"Mostly sinus rhythm, with early broad beats that have no P wave, followed by a pause."}
];
const FS=250,DUR=6,NPT=FS*DUR;
const g=(t,mu,s,a)=>{const x=(t-mu)/s;return a*Math.exp(-x*x/2)};
const rnd=(a,b)=>a+Math.random()*(b-a);
function narrow(t,q,rr){const to=Math.min(0.28,0.42*rr);return g(t,q-0.025,0.008,-0.12)+g(t,q,0.01,1.1)+g(t,q+0.025,0.01,-0.3)+g(t,q+to,0.045,0.3)}
function broad(t,q,amp){amp=amp||1;return g(t,q,0.035,1.0*amp)+g(t,q+0.075,0.035,-0.65*amp)+g(t,q+0.3,0.06,-0.3*amp)}
function pw(t,c){return g(t,c,0.022,0.15)}
function gen(id){
  const beats=[],ps=[],wides=[];let rate=null,base=null;
  const start=rnd(0.1,0.5);
  const sinus=(rr,pr,jit)=>{for(let q=start+0.2;q<DUR+0.6;q+=rr+rnd(-jit,jit)){beats.push([q,rr]);ps.push(q-pr)}rate=Math.round(60/rr)};
  switch(id){
    case"nsr":sinus(rnd(0.72,0.9),0.16,0.02);break;
    case"brady":sinus(rnd(1.25,1.5),0.16,0.03);break;
    case"tachy":sinus(rnd(0.46,0.54),0.14,0.01);break;
    case"hb1":sinus(rnd(0.78,0.92),rnd(0.28,0.34),0.02);break;
    case"af":{let q=start,s=0,n=0;while(q<DUR+0.6){const rr=rnd(0.42,1.05);beats.push([q,rr]);q+=rr;s+=rr;n++}rate=Math.round(60/(s/n));
      const ph=[rnd(0,6),rnd(0,6),rnd(0,6)],fr=[rnd(5,6),rnd(6.5,7.5),rnd(8,9)];base=t=>0.035*Math.sin(2*Math.PI*fr[0]*t+ph[0])+0.03*Math.sin(2*Math.PI*fr[1]*t+ph[1])+0.02*Math.sin(2*Math.PI*fr[2]*t+ph[2]);break}
    case"flutter":{const f=5,off=rnd(0,0.2);base=t=>{const x=((t-off)*f)%1;const y=x<0?x+1:x;return y<0.8?0.12-0.3*(y/0.8):-0.18+0.3*((y-0.8)/0.2)};
      for(let k=0;k<40;k++){const q=off+k*0.8+0.16;if(q>DUR+0.6)break;if(q>-0.2)beats.push([q,0.8])}rate=75;break}
    case"svt":{const rr=rnd(0.3,0.36);for(let q=start;q<DUR+0.6;q+=rr)beats.push([q,rr]);rate=Math.round(60/rr);break}
    case"vt":{const rr=rnd(0.33,0.4);for(let q=start;q<DUR+0.6;q+=rr)wides.push([q,1.15]);rate=Math.round(60/rr);break}
    case"vf":{const k=[0,1,2,3].map(()=>({f:rnd(3,7.5),p:rnd(0,6),a:rnd(0.12,0.28)})),env=[rnd(0.3,0.7),rnd(0,6)];
      base=t=>(0.75+0.35*Math.sin(2*Math.PI*env[0]*t+env[1]))*k.reduce((s,o)=>s+o.a*Math.sin(2*Math.PI*o.f*t+o.p),0);break}
    case"asys":{const p=rnd(0,6);base=t=>0.04*Math.sin(2*Math.PI*0.25*t+p);break}
    case"mob1":{const pp=rnd(0.72,0.82),seq=[0.16,0.26,0.34,null];let i=0;for(let c=start;c<DUR+0.6;c+=pp,i++){ps.push(c);const pr=seq[i%4];if(pr!==null)beats.push([c+pr,pp])}rate=Math.round(60/pp*0.75);break}
    case"mob2":{const pp=rnd(0.62,0.72);let i=0;for(let c=start;c<DUR+0.6;c+=pp,i++){ps.push(c);if(i%3!==2)beats.push([c+0.16,pp])}rate=Math.round(60/pp*2/3);break}
    case"chb":{const pp=rnd(0.66,0.76),vv=rnd(1.5,1.8);for(let c=start;c<DUR+0.6;c+=pp)ps.push(c);for(let q=start+rnd(0.2,0.6);q<DUR+0.6;q+=vv)wides.push([q,0.9]);rate=Math.round(60/vv);break}
    case"ve":{const rr=rnd(0.75,0.88);let n=0;for(let q=start+0.2;q<DUR+0.6;n++){if(n===3||n===8){wides.push([q-0.3,1.0])}else{beats.push([q,rr]);ps.push(q-0.16)}q+=rr}rate=Math.round(60/rr);break}
  }
  const v=new Array(NPT);
  for(let i=0;i<NPT;i++){const t=i/FS;let y=base?base(t):0;
    for(const c of ps)if(Math.abs(t-c)<0.12)y+=pw(t,c);
    for(const [q,rr] of beats)if(t>q-0.1&&t<q+0.45)y+=narrow(t,q,rr);
    for(const [q,a] of wides)if(t>q-0.15&&t<q+0.55)y+=broad(t,q,a);
    y+=rnd(-0.008,0.008);v[i]=y}
  return{v,rate};
}
function svg(v,label){
  const W=150,H=40,B=25;let d="";
  for(let i=0;i<v.length;i++){const x=(i/FS*25).toFixed(2),y=(B-Math.max(-1.4,Math.min(2.4,v[i]))*10).toFixed(2);d+=(i?"L":"M")+x+" "+y}
  return `<svg viewBox="0 0 ${W} ${H}" class="ecgsvg" role="img" aria-label="${label||"ECG rhythm strip"}"><rect width="${W}" height="${H}" fill="url(#ecgGrid)"/><path d="${d}" fill="none" stroke="#1b1b1b" stroke-width="0.45" stroke-linejoin="round"/></svg>`;
}
return{R,gen,svg};
})();
