/* The teacher's ears and the course. No page access here, so tests can run it on its own. Needs GT. */
const GC=(()=>{
/* ---------- listening ---------- */
const fftMag=(x,at,n,size)=>{const re=new Float64Array(size),im=new Float64Array(size);for(let i=0;i<n;i++){const j=at+i;re[i]=(j>=0&&j<x.length?x[j]:0)*(.5-.5*Math.cos(2*Math.PI*i/(n-1)))}
 for(let i=1,j=0;i<size;i++){let b=size>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){const t=re[i];re[i]=re[j];re[j]=t}}
 for(let len=2;len<=size;len<<=1){const a=-2*Math.PI/len,h=len>>1;for(let k=0;k<h;k++){const c=Math.cos(a*k),s=Math.sin(a*k);for(let i=k;i<size;i+=len){const u=re[i+h]*c-im[i+h]*s,v=re[i+h]*s+im[i+h]*c;re[i+h]=re[i]-u;im[i+h]=im[i]-v;re[i]+=u;im[i]+=v}}}
 const m=new Float64Array(size>>1);for(let i=0;i<m.length;i++)m[i]=Math.hypot(re[i],im[i])/n;return m};
const peaks=(m,hz)=>{let mx=0;for(const v of m)if(v>mx)mx=v;const o=[];for(let i=2;i<m.length-2&&i*hz<2700;i++)if(m[i]>m[i-1]&&m[i]>=m[i+1]&&m[i]>.006*mx){const a=m[i-1],b=m[i],c=m[i+1],k=a+c-2*b;o.push([(i+(k?(a-c)/(2*k):0))*hz,b])}return o};
const near=(ps,f,c=38)=>{const w=Math.max(f*(2**(c/1200)-1),1.7);let v=0;for(const[g,a]of ps)if(Math.abs(g-f)<w&&a>v)v=a;return v};
// A new note is what appeared in the sound since just before the pluck, so strings still ringing do not confuse it.
class Ear{
 constructor(rate,{gap=.14,seconds=90}={}){this.rate=rate;this.x=new Float32Array(rate*seconds|0);this.n=0;this.hop=Math.round(rate*.01);this.e=[];this.gap=gap;this.last=-9;this.wait=[];this.notes=[];this.floor=.02;this.loud=0;this.ref=0;this.devs=[];this.offTune=false;this.relook=false}
 push(chunk){const k=Math.min(chunk.length,this.x.length-this.n);this.x.set(k===chunk.length?chunk:chunk.subarray(0,k),this.n);this.n+=k;const out=[];
  while((this.e.length+1)*this.hop<=this.n){const a=this.e.length*this.hop;let h=0,l=0;for(let i=a;i<a+this.hop;i++){const v=this.x[i],d=v-.95*(i?this.x[i-1]:0);h+=d*d;l+=v*v}h=Math.sqrt(h/this.hop);l=Math.sqrt(l/this.hop);this.loud=l;const i=this.e.length;this.e.push(h);
   if(i>3)this.floor=Math.min(this.floor*1.002,Math.max(h,.0002));const from=Math.max(0,i-7);let p=0,c=0;for(let j=from;j<i-1;j++){p+=this.e[j];c++}p=c?p/c:0;const t=i*this.hop/this.rate;
   if(l>.0016&&h>Math.max(.0004,this.floor*4)&&h>p*1.7&&t-this.last>this.gap){this.last=t;this.wait.push(t)}}
  while(this.wait.length&&this.n>=(this.wait[0]+.22)*this.rate){const n=this.look(this.wait.shift());if(n){this.notes.push(n);out.push(n)}}return out}
 finish(){const out=[];while(this.wait.length){const n=this.look(this.wait.shift());if(n){this.notes.push(n);out.push(n)}}return out}
 // A whole guitar tuned a little flat or sharp is learned, and notes already heard are heard again with it.
 // Strings out of tune with each other cannot be learned: that is flagged, so the teacher can offer the tuner.
 tuning(c){const D=this.devs;D.push(c);if(D.length>7)D.shift();this.offTune=D.length>=3&&D.filter(x=>Math.abs(x-this.ref)>33).length>=Math.ceil(D.length*.5);if(D.length<3)return;const m=[...D].sort((a,b)=>a-b)[D.length>>1],old=this.ref;
  if(D.every(x=>Math.abs(x-m)<=15)&&Math.abs(m)>30&&Math.abs(m-old)>12){this.offTune=false;this.ref=Math.max(-50,Math.min(50,m));this.relook=true;this.notes=this.notes.map(n=>this.look(n.t)||n);this.relook=false}}
 look(t){const r=this.rate,n=Math.round(r*.18),size=16384,hz=r/size,on=Math.round(t*r),post=fftMag(this.x,on+Math.round(r*.025),n,size),pre=fftMag(this.x,on-n-Math.round(r*.012),n,size),d=post.map((v,i)=>Math.max(0,v-1.1*pre[i]));
  const dp=peaks(d,hz),pp=peaks(post,hz),sal=[];const F=m=>GT.freq(m)*2**(this.ref/1200);let best=0,bm=null;for(let m=40;m<=84;m++){const f=F(m);let s=0;for(let h=1;h<=6;h++)s+=.8**(h-1)*Math.sqrt(near(dp,f*h));sal[m]=s;if(s>best){best=s;bm=m}}
  const close=sal.map((s,m)=>s>=.93*best?GT.mod(m,12):-1).filter(x=>x>=0),ch=new Array(12).fill(0);for(let m=40;m<=79;m++)ch[m%12]+=Math.sqrt(near(pp,F(m),32));
  const y=GT.pitch(this.x.subarray(Math.min(this.n,on+Math.round(r*.05)),Math.min(this.n,on+Math.round(r*.05)+4096)),r);if(y){const raw=69+12*Math.log2(y/440),ym=Math.round(raw-this.ref/100);if(sal[ym]>=.45*best){bm=ym}if(!this.relook){const was=this.ref;this.tuning(100*(raw-Math.round(raw-this.ref/100)));if(this.ref!==was){this.relook=true;const again=this.look(t);this.relook=false;return again}}}
  return best>0?{t,midi:bm,pcs:[...new Set([GT.mod(bm,12),...close])],chroma:ch}:null}
}
const tpl={};const template=frets=>{const k=frets.join();if(tpl[k])return tpl[k];const v=new Array(12).fill(0);frets.forEach((f,s)=>{if(f===null)return;const p=GT.midi(s,f);[[0,1],[12,.75],[19,.5],[24,.42],[28,.3]].forEach(([h,w])=>{if(p+h<=79)v[(p+h)%12]+=w})});return tpl[k]=v};
const cos=(a,b)=>{const mean=x=>x.reduce((p,q)=>p+q)/12,ma=mean(a),mb=mean(b);let ab=0,aa=0,bb=0;for(let i=0;i<12;i++){const p=a[i]-ma,q=b[i]-mb;ab+=p*q;aa+=p*p;bb+=q*q}return aa&&bb?ab/Math.sqrt(aa*bb):0};
const chordScore=(chroma,name)=>cos(chroma,template(chord(name).frets));
const chord=n=>{const c=GT.CHORDS.find(c=>c.name===n);if(!c)throw Error('no chord '+n);return c};
// Free time: were the right notes heard, in the right order?
const judgeFree=(heard,want)=>{const n=heard.length,m=want.length,L=Array.from({length:n+1},()=>new Array(m+1).fill(0)),eq=(h,w)=>h.pcs.includes(GT.mod(w,12));for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)L[i][j]=eq(heard[i-1],want[j-1])?L[i-1][j-1]+1:Math.max(L[i-1][j],L[i][j-1]);
 const got=new Array(m).fill(false),at=new Array(m).fill(-1);let i=n,j=m;while(i&&j){if(eq(heard[i-1],want[j-1])&&L[i][j]===L[i-1][j-1]+1){got[j-1]=true;at[j-1]=i-1;i--;j--}else if(L[i-1][j]>=L[i][j-1])i--;else j--}
 const missed=got.map((g,k)=>g?-1:k).filter(k=>k>=0),near={};
 // what was heard in place of each missed note: the unmatched notes between its matched neighbors, in order
 for(const k of missed){let p=k-1;while(p>=0&&at[p]<0)p--;let q=k+1;while(q<m&&at[q]<0)q++;const lo=p>=0?at[p]+1:0,hi=q<m?at[q]:n,h=heard[lo+(k-p-1)];if(h&&lo+(k-p-1)<hi)near[k]=h.midi;else if(n){const g=heard[Math.min(n-1,Math.round(k*(n-1)/Math.max(1,m-1)))];if(!eq(g,want[k]))near[k]=g.midi}}
 return{ok:!missed.length||(m>=8&&missed.length<=1),got,missed,near,extra:n-got.filter(Boolean).length,total:m,heard:n}};
// In time: a steady delay between player, room and microphone is measured and forgiven. Uneven playing is not.
const judgeTimed=(heard,ev,bpm,need=.85)=>{const beat=60/bpm,gaps=ev.slice(1).map((e,i)=>e.t-ev[i].t),tol=Math.min(.17*beat,.4*Math.min(...gaps,9)),max=Math.min(.32,.4*beat);
 const match=off=>{let k=0,used=new Set(),hit=[];for(const e of ev){let b=-1,bd=tol;for(let i=k;i<heard.length;i++){const d=Math.abs(heard[i].t-e.t-off);if(d<bd&&!used.has(i)){bd=d;b=i}if(heard[i].t>e.t+off+tol)break}if(b>=0){used.add(b);k=b+1}hit.push(b)}return hit};
 let best=null,score=-1;for(let o=-.06;o<=max;o+=.01){const h=match(o),s=h.filter(x=>x>=0).length-h.reduce((a,x,i)=>a+(x>=0?Math.abs(heard[x].t-ev[i].t-o):0),0)*.5;if(s>score){score=s;best=h}}
 const hits=best.filter(x=>x>=0).length,late=best.map((x,i)=>x<0?i:-1).filter(i=>i>=0);
 const wrong=[],near={};ev.forEach((e,i)=>{if(e.midi!=null&&best[i]>=0&&!heard[best[i]].pcs.includes(GT.mod(e.midi,12))){wrong.push(i);near[i]=heard[best[i]].midi}});
 const names=[...new Set(ev.map(e=>e.chord).filter(Boolean))],bars={};ev.forEach((e,i)=>{if(e.chord&&best[i]>=0){const c=heard[best[i]].chroma,b=bars[e.bar]??={name:e.chord,s:{}};for(const n of names)b.s[n]=(b.s[n]||0)+chordScore(c,n)}});
 const badBars=Object.entries(bars).filter(([,b])=>names.length>1?b.s[b.name]<Math.max(...Object.values(b.s))-.001:false).map(([k,b])=>({bar:+k,name:b.name}));
 let pace=null;const hg=heard.slice(1).map((h,i)=>h.t-heard[i].t).sort((a,b)=>a-b),wg=[...gaps].sort((a,b)=>a-b);if(hg.length>=3&&Math.abs(heard.length-ev.length)<=2){const r=(heard[heard.length-1].t-heard[0].t)/(heard.length-1)/((ev[ev.length-1].t-ev[0].t)/(ev.length-1));pace=r<.95?'fast':r>1.05?'slow':null}
 const nb=Object.keys(bars).length;return{ok:hits>=need*ev.length&&wrong.length<=(1-need)*ev.length&&badBars.length<=(nb>=4?.25*nb:0),hits,total:ev.length,late,wrong,badBars,pace,near,heard:heard.length}};

/* ---------- the course ---------- */
const N=s=>s.split(' ').map(x=>{const[a,b]=x.split(':').map(Number);return[6-a,b]}); // "string:fret"
const EX={},ex=(id,o)=>{EX[id]={id,...o}};
const notes=(id,name,seq,say,fix,bpm,goal,o={})=>ex(id,{kind:'notes',name,seq:N(seq),say,fix,bpm,goal,per:1,...o});
const pick=(id,name,ch,say,fix,o={})=>{const c=chord(ch),only=o.only||[0,1,2,3,4,5];ex(id,{kind:'pick',name,chord:ch,seq:c.frets.map((f,s)=>[s,f]).filter(([s,f])=>f!==null&&only.includes(s)),say,fix,...o})};
const play=(id,name,chords,say,fix,bpm,goal,o={})=>ex(id,{kind:'strum',name,chords:chords.split(' | '),pat:[0,1,2,3],say,fix,bpm,goal,...o});
const DU=[0,1,1.5,2,3,3.5],CH=[0,1.5];
// never played
notes('open','The six open strings','6:0 5:0 4:0 3:0 2:0 1:0','Pluck each string once, from the thickest to the thinnest. Nothing to press. Let each one ring.','Slow down, and give each string its own clear pluck.');
notes('press','First pressed note','1:3 1:3 1:3 1:3','Put your ring finger on the thinnest string at fret 3, close behind the metal bar. Pluck it four times.','Slide the fingertip closer to the metal bar.',50,60);
notes('efg','E, F and G on string 1','1:0 1:1 1:3 1:1 1:0','Open is E, fret 1 is F and fret 3 is G. Play up and back down: E, F, G, F, E.','Say the note names aloud as you play.');
notes('steps','First Steps','1:0 1:1 1:3 1:1 1:0 1:3 1:1 1:0','Your first tune, made of the same three notes: E, F, G, F, E, G, F, E.','Say the note names aloud as you play.',50,60,{song:1});
pick('em','The E minor chord','Em','Two fingers, side by side, at fret 2. Now pluck all six strings one at a time, thickest first.','A quiet string is usually being touched. Curl the finger next to it.');
play('emstrum','Steady strums on E minor','Em | Em','Hold E minor and strum down once on every beat.','Aim for even strums. Loud or soft does not matter.',50,64,{hand:1});
pick('am','The A minor chord','Am','Keep the same finger shape as E minor, move it one string thinner, and add your index on string 2. Leave out the thickest string.','Stand the index finger on its tip.');
play('tide','Slow Tide','Em | Em | Am | Am','Four strums each. Two bars of E minor, two bars of A minor.','Move your fingers on the last strum of the bar, even if that strum sounds messy.',50,64,{song:1});
notes('bcd','B, C and D on string 2','2:0 2:1 2:3 2:1 2:0','Open is B, fret 1 is C and fret 3 is D.','If you hit string 1 by accident, curl the finger more.');
notes('ga','G and A on string 3','3:0 3:2 3:0 3:2','Open is G. Fret 2 is A, with your middle finger.','Use the middle finger, close behind the bar at fret 2.');
notes('eight','Eight notes in a row','3:0 3:2 2:0 2:1 2:3 1:0 1:1 1:3','From G up to the next G, across three strings.','Say each note name before you play it.');
play('ring3','Three chords, one strum each','Em | Am | E | Am','One slow strum for each chord. Let it ring while you count to four, and use that time to move.','Start moving on beat 3, so your fingers are down in time.',50,60,{pat:[0],song:1});
play('eighths','Down and up, evenly','Em | Em','Down on the numbers and up on the ands. Your arm swings at one steady speed.','Say the count out loud, and brush only the thin strings on the way up.',50,66,{pat:[0,.5,1,1.5,2,2.5,3,3.5],hand:1});
play('road','Open Road','G | D | Em | C','Four down strums on each chord. This order of chords is in hundreds of songs.','Start moving on beat 4, even if that strum is messy.',50,72,{song:1});
play('sunday','Sunday Drive','Em | C | G | D','The chords of Open Road in a new order. This order is behind a long list of pop hits.','Start moving on beat 4. Make the first strum of each bar the loudest.',50,72,{song:1});
notes('low','Notes on the three low strings','6:0 6:1 6:3 5:0 5:2 5:3 4:0 4:2 4:3','E, F, G, then A, B, C, then D, E, F.','Say each note name before you play it.');
pick('dm','The D minor chord','Dm','Four strings, starting from string 4.','Stand the index on its tip so it does not lean on string 2.');
play('winter','Winter Road','Am | Dm | E | Am','Four strums on each chord. A minor to E is one shape moving over by one string.','Get the first finger down on beat 1 and let the others follow.',60,80,{song:1});
notes('two','Notes on string 2','2:0 2:1 2:3 2:1 2:0','The same frets as before, now on string 2. Open, 1, 3, 1, open.','Use one finger for each fret: index at 1, ring at 3.',50,64);
notes('ode','Ode to Joy','1:0 1:0 1:1 1:3 1:3 1:1 1:0 2:3 2:1 2:1 2:3 1:0 2:3 2:1 2:1','A famous tune by Beethoven, on two strings. Follow the lit notes.','Learn it in halves. The first half stays on string 1 until its last note.',54,70,{song:1,dur:[1,1,1,1,1,1,1,1,1,1,1,1,1.5,.5,2]});
notes('ode1','Ode to Joy, first half','1:0 1:0 1:1 1:3 1:3 1:1 1:0 2:3','Eight notes. Only the last one is on string 2, so the first seven are the string you already know.','Say the fret numbers aloud as you play. String 2 comes only at the end.',50,64);
// beginner
pick('e','The E major chord','E','E minor with your index added on string 3. Pluck each string, thickest first.','Curl the index so string 2 can ring.');
pick('a','The A major chord','A','Three fingers in a row at fret 2. Start from string 5.','Squeeze the three fingers close together, near the fret.');
pick('d','The D major chord','D','A small triangle on the three thinnest strings. Pluck four strings, starting from string 4.','Bring the ring finger up onto its tip so string 1 rings.');
play('porch','Porch Light','D | A | Em | A','One bar on each chord, one strum on each beat.','Get to the new chord on beat 1, even with only one finger down.',60,80,{song:1});
pick('g','The G major chord','G','A wide stretch. Pluck all six strings, thickest first.','Lean the middle finger so it just clears string 5.');
pick('c','The C major chord','C','Start from string 5, and pluck down to the thinnest.','Arch the index so string 1 stays open and clear.');
play('gcd','G, C and D','G | C | D | G','One bar each. These three belong together, and hundreds of songs use them.','Move the finger with the furthest to go first.',60,84,{pat:DU});
notes('grace','Amazing Grace','4:0 3:0 2:0 3:0 2:0 3:2 3:0 4:2 4:0','The opening of an old hymn. Play it in free time first, like singing.','Hum the line once, then play it.',60,76,{song:1,free:1,meter:3,pickup:1,dur:[1,2,.5,.5,2,1,2,1,2]});
pick('a7','The A7 chord','A7','A major with the middle finger lifted out. Start from string 5.','Leave a clear gap over string 3.');
play('sevens','A7, D7 and E7','A7 | D7 | A7 | E7','One bar on each. These chords sound like they want to move on.','Keep the strumming hand moving, and let the fretting hand catch up.',64,88);
play('kitchen','Kitchen Blues','A7 | A7 | A7 | A7 | D7 | D7 | A7 | A7 | E7 | D7 | A7 | E7','A whole twelve-bar blues. Watch the chart and stay with the beat.','If you get lost, wait for the next bar and come back in.',70,92,{song:1});
notes('gscale','G major scale','6:3 5:0 5:2 5:3 4:0 4:2 4:4 3:0','Eight notes from G up to G.','One finger per fret, and let each note last until the next.',64,92);
notes('scar','Scarborough Fair','3:2 3:2 1:0 1:0 1:0 2:0 2:1 2:0 3:2','The opening of an old English song.','Take the jump from string 3 to string 1 on its own first.',64,84,{song:1,free:1,meter:3,dur:[2,1,1.5,.5,1,1.5,.5,1,3]});
notes('empent','E minor pentatonic','6:0 6:3 5:0 5:2 4:0 4:2 3:0 3:2 2:0 2:3 1:0 1:3','Five notes, over and over, that all fit with E minor.','Two notes on each string. Think in pairs.',64,96);
pick('fmaj7','The F major 7 chord','Fmaj7','A first step to the big F chord. Four strings, starting from string 4.','Keep string 1 open and clear.');
play('campfire','Four-chord song','G | D | Em | C','One bar each, down and up strums. Keep your hand swinging the whole time.','Strum lighter and let the hand swing like a pendulum.',64,88,{pat:DU,song:1});
play('jukebox','Jukebox Night','G | Em | C | D','The classic 1950s order of chords, with your down and up pattern. Swing it gently.','Keep the arm swinging through the change, and land on beat 1.',64,88,{pat:DU,song:1});
play('du','Down and up on E minor','Em | Em','Down on every number, and up on the and after 2 and after 4. Your arm never stops swinging.','Keep the arm swinging, even on the up you do not play.',54,80,{pat:DU,hand:1});
// intermediate
pick('fsmall','Small F','F','Only the four thinnest strings. Your index lies flat across strings 1 and 2.','Roll the index slightly onto its side.',{only:[2,3,4,5]});
pick('f','F barre','F','Now all six. Let the weight of your arm pull the index in, instead of squeezing.','Move the index closer to the fret, and drop the elbow.');
play('amfcg','A minor, F, C, G','Am | F | C | G','One bar each, down and up. The barre comes and goes, so rest the hand on the open chords.','Let go completely as soon as you leave the F.',66,96,{pat:DU});
pick('bm','B minor barre','Bm','Start from string 5. The index covers fret 2.','Check that the index lies straight behind the fret.');
play('harbour','Harbor Road','Bm | G | D | A','Two easy chords after each barre. Down and up strums.','Aim the index first. The other fingers follow.',70,100,{pat:DU,song:1});
notes('ampent','A minor pentatonic, frets 5 to 8','6:5 6:8 5:5 5:7 4:5 4:7 3:5 3:7 2:5 2:8 1:5 1:8','Two notes on every string. The first is A, your home note.','Keep the little finger low and ready for fret 8.',70,112,{per:2});
notes('question','Question and answer','3:7 2:5 2:8 2:5 3:7 3:5 4:7','A question that climbs, and an answer that falls back home to A.','Leave a breath after the third note.',72,100,{song:1});
play('caminor','C, A minor, F, G','C | Am | F | G','Chords one, six, four and five in C. Same numbers, any key.','Say the numbers as you change: one, six, four, five.',72,108,{pat:DU});
notes('cscale','C major scale, movable','5:3 5:5 4:2 4:3 4:5 3:2 3:4 3:5','No open strings, so this shape works in any key.','Keep one finger per fret and stay in position.',72,112,{per:2});
play('newkey','The same song in G','G | Em | C | D','One, six, four and five again, now in G.','Think of the numbers and not of the letters.',72,108,{pat:DU,song:1});
notes('finger','Fingerstyle on C major 7','5:3 4:2 3:0 2:0 5:3 4:2 3:0 2:0','Hold C major 7. Thumb on strings 5 and 4, then index and middle.','Let every note ring into the next.',72,104,{per:2});
notes('join','Pentatonic across two positions','6:5 6:8 5:5 5:7 4:5 4:7 4:10 3:7 3:9 2:8 2:10 1:8 1:10','Slide up on string 4 and carry on in the higher shape.','Practice only the slide: fret 7 to fret 10.',72,104,{per:2});
// advanced
pick('g7shell','G7 shell','G7 (shell)','Four notes. The third is on string 3 and the seventh is on string 4.','Damp string 5 with the finger that plays string 6.');
play('charleston','The Charleston on D minor 7','Dm7 (barre) | Dm7 (barre)','Two short hits in each bar. One on beat 1, one on the and after 2.','Count aloud. The second hit comes just before beat 3.',84,126,{pat:CH});
notes('guide','Guide tones, two five one','4:3 3:5 4:3 3:4 4:2 3:4','Third and seventh of each chord. F and C, then F and B, then E and B.','Watch how little moves. One note drops by one fret each time.',84,120);
play('iivi','Two, five, one in C','Dm7 (barre) | G7 (shell) | Cmaj7 (barre) | Cmaj7 (barre)','Listen to the seventh of each chord fall to the third of the next.','Move the inner voices first and let the bass follow.',90,132,{pat:CH});
notes('line','A line through the changes','5:5 4:3 4:7 3:5 3:4 4:5 4:3 5:5 4:2','Up D minor 7, down G7, and land on E, the third of C.','Aim for the last note. Everything before leads there.',84,132,{per:2});
notes('dorian','D Dorian','5:5 4:2 4:3 4:5 3:2 3:4 3:5 2:3','Minor, with a bright sixth. Listen for the B.','Lean on the B so the color comes out.',92,144,{per:2});
play('color','C9, G13 and E7 sharp 9','C9 | G13 | C9 | E7♯9','Three colors of the same kind of chord. Keep the strikes short.','Relax the hand straight after each strike.',88,120,{pat:CH});
play('ferry','Late Ferry','Dm7 (barre) | G7 (shell) | Cmaj7 (barre) | Cmaj7 (barre) | Cm7 | F7 | B♭maj7 | B♭maj7','The same small journey twice, the second time a step lower.','Learn bars 4 to 6 on their own, then join them.',92,132,{pat:CH,song:1});
notes('fast','Two positions, faster','6:5 6:8 5:5 5:7 4:5 4:7 4:10 3:7 3:9 2:8 2:10 1:8 1:10 1:8 2:10 2:8','Relaxed and even. Speed comes from small movements.','Drop the tempo until it feels lazy, then climb.',96,150,{per:2});
//LESSONS
const CHECK={never:['open','press'],beginner:['em','tide'],intermediate:['campfire','fsmall'],advanced:['join','iivi']};
const STEP=l=>GT.CFG[l].step;
const unitOf=(st,level)=>{const us=COURSE[level],done=st.units||{},i=us.findIndex(u=>!done[u.id]);if(i>=0)return{unit:us[i],i,of:us.length,again:false};let k=0;us.forEach((u,j)=>{if(done[u.id].at<done[us[k].id].at)k=j});return{unit:us[k],i:k,of:us.length,again:true}};
const skillKey=e=>GT.slug(e.name),exOf=k=>Object.values(EX).find(e=>skillKey(e)===k);
const dueEx=(st,today,skip=[])=>GT.due(st,today).map(([k])=>exOf(k)).filter(e=>e&&!skip.includes(e.id)).slice(0,2);
// The stages of one exercise: free first, then in time, a little faster each time it is clean.
const stages=(e,level,saved)=>{if(e.kind==='pick')return[{free:true},{free:true}];const s=STEP(level),top=Math.max(e.goal||0,saved||0)+(saved>=e.goal?10:0),b=e.bpm?Math.min(top,Math.max(e.bpm,saved||0)):0,t=b?[b,b+s,b+2*s].filter(x=>x<=top).map(bpm=>({bpm})):[];return e.kind==='notes'?[{free:true},...t]:t};
const begin=list=>({list,i:0,tries:0,miss:0,run:0,best:0,passed:0,done:null});
const after=(s,ok,step)=>{const n={...s,tries:s.tries+1,list:s.list.map(x=>({...x}))},cur=n.list[n.i];if(ok){n.run=0;n.passed++;if(cur.bpm)n.best=Math.max(n.best,cur.bpm);if(n.i>=n.list.length-1)n.done='pass';else n.i++}else{n.miss++;n.run++;if(cur.bpm)cur.bpm=Math.max(40,cur.bpm-2*step);if(n.miss>=3)n.done=n.passed?'shaky':'miss'}if(!n.done&&n.tries>=6)n.done=n.passed>=n.list.length-1?'pass':'shaky';return n};
// What the student is asked to play, as a list of moments
const events=(e,bpm)=>{const b=60/bpm;if(e.kind!=='strum'){let t=0;return e.seq.map(([s,f],i)=>{const v={t:t*b,midi:GT.midi(s,f)};t+=e.dur?e.dur[i]:1/e.per;return v})}const o=[];e.chords.forEach((c,bar)=>{for(const p of e.pat)o.push({t:(bar*4+p)*b,chord:c,bar})});return o};
const length=(e,bpm)=>e.kind==='strum'?e.chords.length*4*60/bpm:((e.dur?e.dur.reduce((a,x)=>a+x,0):e.seq.length/(e.per||1))+.5)*60/bpm;
const where=([s,f])=>`string ${6-s}, ${f?'fret '+f:'open'}`;
const spoken=n=>n.replace(/ \(.*/,'').replace('maj7',' major 7').replace(/^([A-G][♯♭]?)m7♭5$/,'$1 half-diminished').replace(/^([A-G][♯♭]?)m7$/,'$1 minor 7').replace(/^([A-G][♯♭]?)m$/,'$1 minor').replace('♯',' sharp ').replace('♭',' flat ').replace(/ +/g,' ').trim();
// One thing to say about what was heard. Never more than one correction.
// Why a note came out wrong, from the pitch heard instead: one fret off, the open string (finger not pressing), or another string.
const why=([s,f],h)=>{if(h==null)return'';const w=GT.midi(s,f),d=GT.mod(h-w,12),open=GT.mod(GT.midi(s,0),12)===GT.mod(h,12);
 if(!f&&d)return`At ${where([s,f])} I heard a pressed note. Lift your finger so that string rings open.`;
 if(f&&open)return`At ${where([s,f])} I heard the open string, so your finger was not pressing it down. Press firmly, just behind the metal bar.`;
 if(d===1||d===11)return`At ${where([s,f])} I heard a note one fret too ${d===1?'high':'low'}. Check which fret your finger is behind.`;
 return`At ${where([s,f])} I heard a different note. Check that your finger is on string ${6-s}.`};
const coach=(e,r,stage)=>{if(!r.heard)return{text:'I did not hear the guitar that time. Play a bit louder, or bring this device closer.',quiet:true};
 if(stage.free){if(r.ok)return{text:e.kind==='pick'?(r.missed.length?`${r.total-r.missed.length} of ${r.total} strings rang.`:`All ${r.total} strings rang.`):(r.missed.length?`${r.total-r.missed.length} of ${r.total} notes, in order. ${why(e.seq[r.missed[0]],r.near&&r.near[r.missed[0]])}`.trim():`All ${r.total} notes, in order.`)};
  if(r.missed.length>r.total/2){const k=r.missed[0],y=e.kind==='pick'?'':why(e.seq[k],r.near&&r.near[k]);return{text:`I only caught ${r.total-r.missed.length} of ${r.total}. ${y||'Go slower, one clear note at a time.'}`,at:k}}const k=r.missed[0],y=e.kind==='pick'?'':why(e.seq[k],r.near&&r.near[k]);return{text:e.kind==='pick'?`I did not hear string ${6-e.seq[k][0]} clearly. ${e.fix}`:y||`I missed the note at ${where(e.seq[k])}. ${e.fix}`,at:k}}
 if(r.ok)return{text:`${r.hits} of ${r.total} on the beat${r.badBars.length?`. Bar ${r.badBars[0].bar+1} was the untidy one`:''}.`};
 if(r.hits<.85*r.total)return{text:r.pace==='fast'?'You ran ahead of the beat. Breathe out and let it be slower.':r.pace==='slow'?'You fell behind the beat. I will slow it down for you.':`${r.hits} of ${r.total} landed on the beat. ${e.fix}`,at:r.late[0]};
 if(r.badBars.length)return{text:`Your rhythm held. The ${spoken(r.badBars[0].name)} in bar ${r.badBars[0].bar+1} was not clear. ${e.fix}`,at:r.badBars[0].bar};
 const k=r.wrong[0];return{text:`Your timing held. ${e.seq&&e.seq[k]?why(e.seq[k],r.near&&r.near[k])||`The note at ${where(e.seq[k])} came out different. ${e.fix}`:e.fix}`,at:k}};
const jamReport=(heard,[root,scale])=>{const ds=GT.SCALES[scale][1].split(' '),p=GT.spell(root,ds).map(GT.pc),inn=heard.filter(h=>h.pcs.some(x=>p.includes(x))).length,last=heard[heard.length-1];return{n:heard.length,inn,home:!!last&&last.pcs.includes(GT.pc(root))}};
return{BUZZ,DEAD,Ear,judgeFree,judgeTimed,chordScore,chord,EX,COURSE,CHECK,STEP,unitOf,skillKey,exOf,dueEx,stages,begin,after,events,length,coach,why,jamReport,spoken,where}})();
if(typeof module!=='undefined')module.exports=GC;
