/* Music and progress logic. No page access here, so tests can run it on its own. */
const GT=(()=>{
const LEVELS=['never','beginner','intermediate','advanced'];
const OPEN=[40,45,50,55,59,64]; // E2 A2 D3 G3 B3 E4, string 6 to string 1
const SH=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'],FL=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
const LET='CDEFGAB',LPC=[0,2,4,5,7,9,11],mod=(a,n)=>((a%n)+n)%n;
const pc=n=>{let v=LPC[LET.indexOf(n[0])];for(const c of n.slice(1))v+=c==='♯'?1:c==='♭'?-1:0;return mod(v,12)};
const label=p=>SH[mod(p,12)]===FL[mod(p,12)]?SH[mod(p,12)]:SH[mod(p,12)]+'/'+FL[mod(p,12)];
const midi=(s,f)=>OPEN[s]+f,freq=(m,a=440)=>a*2**((m-69)/12);
const DEG={1:0,2:2,3:4,4:5,5:7,6:9,7:11,9:14,11:17,13:21};
const deg=d=>{const m=/^([♭♯]*)(\d+)$/.exec(d);let v=DEG[m[2]];for(const c of m[1])v+=c==='♯'?1:-1;return{n:+m[2],semi:v}};
const accs=(root,ds)=>ds.map(d=>{const{n,semi}=deg(d),li=mod(LET.indexOf(root[0])+n-1,7);let a=mod(pc(root)+semi-LPC[li],12);if(a>6)a-=12;return{l:LET[li],a}});
const spell=(root,ds)=>{let r=accs(root,ds);if(r.some(x=>Math.abs(x.a)>1)){const p=pc(root),alt=SH[p]===root?FL[p]:SH[p],q=accs(alt,ds);if(!q.some(x=>Math.abs(x.a)>1))r=q}
 return r.map(x=>x.l+(x.a>0?'♯'.repeat(x.a):'♭'.repeat(-x.a)))};
const QUAL={maj:['','major','1 3 5'],m:['m','minor','1 ♭3 5'],'7':['7','dominant 7','1 3 5 ♭7'],m7:['m7','minor 7','1 ♭3 5 ♭7'],maj7:['maj7','major 7','1 3 5 7'],m7b5:['m7♭5','half-diminished','1 ♭3 ♭5 ♭7'],dim7:['°7','diminished 7','1 ♭3 ♭5 ♭♭7'],sus2:['sus2','suspended 2','1 2 5'],sus4:['sus4','suspended 4','1 4 5'],add9:['add9','major with an added 9','1 3 5 9'],'9':['9','dominant 9','1 3 5 ♭7 9'],'13':['13','dominant 13','1 3 5 ♭7 9 13'],'7#9':['7♯9','dominant 7 sharp 9','1 3 5 ♭7 ♯9'],'5':['5','power chord','1 5']};
const degs=q=>QUAL[q][2].split(' ');
// root, quality, frets (string 6 to 1), fingers, level index, note
const C=(root,q,f,g,lv,tag='')=>({root,q,lv,tag,frets:f.split(' ').map(x=>x==='x'?null:+x),fingers:g.split(' ').map(Number),name:root+QUAL[q][0]+(tag?' '+tag:'')});
const CHORDS=[
C('E','m','0 2 2 0 0 0','0 2 3 0 0 0',0),C('E','m7','0 2 0 0 0 0','0 2 0 0 0 0',0),C('G','maj','x x 0 0 0 3','0 0 0 0 0 3',0,'(small)'),C('C','maj','x x x 0 1 0','0 0 0 0 1 0',0,'(small)'),C('A','sus2','x 0 2 2 0 0','0 0 1 2 0 0',0),C('A','m','x 0 2 2 1 0','0 0 2 3 1 0',0),
C('E','maj','0 2 2 1 0 0','0 2 3 1 0 0',1),C('A','maj','x 0 2 2 2 0','0 0 1 2 3 0',1),C('D','maj','x x 0 2 3 2','0 0 0 1 3 2',1),C('D','m','x x 0 2 3 1','0 0 0 2 3 1',1),C('G','maj','3 2 0 0 0 3','2 1 0 0 0 3',1),C('C','maj','x 3 2 0 1 0','0 3 2 0 1 0',1),C('E','7','0 2 0 1 0 0','0 2 0 1 0 0',1),C('A','7','x 0 2 0 2 0','0 0 2 0 3 0',1),C('D','7','x x 0 2 1 2','0 0 0 2 1 3',1),C('G','7','3 2 0 0 0 1','3 2 0 0 0 1',1),C('B','7','x 2 1 2 0 2','0 2 1 3 0 4',1),C('F','maj7','x x 3 2 1 0','0 0 3 2 1 0',1),C('C','add9','x 3 2 0 3 0','0 2 1 0 3 0',1),C('D','sus4','x x 0 2 3 3','0 0 0 1 3 4',1),
C('F','maj','1 3 3 2 1 1','1 3 4 2 1 1',2),C('B','m','x 2 4 4 3 2','0 1 3 4 2 1',2),C('B♭','maj','x 1 3 3 3 1','0 1 2 3 4 1',2),C('F♯','m','2 4 4 2 2 2','1 3 4 1 1 1',2),C('C♯','m','x 4 6 6 5 4','0 1 3 4 2 1',2),C('G','m','3 5 5 3 3 3','1 3 4 1 1 1',2),C('B','maj','x 2 4 4 4 2','0 1 2 3 4 1',2),C('A','m7','x 0 2 0 1 0','0 0 2 0 1 0',2),C('D','m7','x x 0 2 1 1','0 0 0 2 1 1',2),C('C','maj7','x 3 2 0 0 0','0 3 2 0 0 0',2),C('G','maj7','3 2 0 0 0 2','3 1 0 0 0 2',2),C('D','maj7','x x 0 2 2 2','0 0 0 1 2 3',2),C('E','5','0 2 2 x x x','0 1 2 0 0 0',2),C('A','5','x 0 2 2 x x','0 0 1 2 0 0',2),
C('G','7','3 x 3 4 3 x','2 0 3 4 1 0',3,'(shell)'),C('G','maj7','3 x 4 4 3 x','2 0 3 4 1 0',3,'(shell)'),C('G','m7','3 x 3 3 3 x','2 0 3 3 3 0',3),C('C','m7','x 3 5 3 4 3','0 1 3 1 2 1',3),C('C','7','x 3 5 3 5 3','0 1 3 1 4 1',3),C('C','maj7','x 3 5 4 5 3','0 1 3 2 4 1',3,'(barre)'),C('D','m7','x 5 7 5 6 5','0 1 3 1 2 1',3,'(barre)'),C('F','7','1 3 1 2 1 1','1 3 1 2 1 1',3),C('B♭','maj7','x 1 3 2 3 1','0 1 3 2 4 1',3),C('C','m7b5','x 3 4 3 4 x','0 1 3 2 4 0',3),C('F♯','m7b5','2 x 2 2 1 x','2 0 3 4 1 0',3),C('D','dim7','x x 0 1 0 1','0 0 0 1 0 2',3),C('C','9','x 3 2 3 3 3','0 2 1 3 3 3',3),C('G','13','3 x 3 4 5 x','1 0 2 3 4 0',3),C('E','7#9','0 7 6 7 8 x','0 2 1 3 4 0',3)];
const SCALES={minpent:['Minor pentatonic','1 ♭3 4 5 ♭7',0],majpent:['Major pentatonic','1 2 3 5 6',1],major:['Major','1 2 3 4 5 6 7',1],blues:['Blues','1 ♭3 4 ♭5 5 ♭7',2],minor:['Natural minor','1 2 ♭3 4 5 ♭6 ♭7',2],dorian:['Dorian','1 2 ♭3 4 5 6 ♭7',3],mixo:['Mixolydian','1 2 3 4 5 6 ♭7',3],lydian:['Lydian','1 2 3 ♯4 5 6 7',3],phryg:['Phrygian','1 ♭2 ♭3 4 5 ♭6 ♭7',3],harm:['Harmonic minor','1 2 ♭3 4 5 ♭6 7',3],mel:['Melodic minor','1 2 ♭3 4 5 6 7',3]};
const INTERVALS={1:'Minor 2nd',2:'Major 2nd',3:'Minor 3rd',4:'Major 3rd',5:'Perfect 4th',6:'Tritone',7:'Perfect 5th',8:'Minor 6th',9:'Major 6th',10:'Minor 7th',11:'Major 7th',12:'Octave'};
const PROG={'I–IV':[0,5],'I–V':[0,7],'I–vi':[0,-9],'I–V–vi–IV':[0,7,-9,5],'I–vi–IV–V':[0,-9,5,7],'ii–V–I':[-2,7,0],'I–IV–V–I':[0,5,7,0]}; // negative = minor chord
const CFG={
never:{bpm:50,to:70,step:2,sub:1,notes:{strings:[5,4],to:3,sharps:false},roots:['E','A'],pos:'0-3',mins:10,plan:[1,2,3,3,1],ear:{updown:['Higher','Lower','Same'],home:['Home','Not home']}},
beginner:{bpm:60,to:90,step:4,sub:1,notes:{strings:[0,1],to:5,sharps:false},roots:['E','A','G','C','D'],pos:'0-3',mins:15,plan:[2,3,4,5,1],ear:{quality:['maj','m'],home:['Home','Not home'],interval:[12,7,4]}},
intermediate:{bpm:70,to:120,step:5,sub:2,notes:{strings:[0,1,2,3],to:12,sharps:true},roots:['E','A','G','C','D','F','B','B♭','F♯'],pos:'5-8',mins:25,plan:[2,6,7,8,2],ear:{interval:[7,5,12,4,3,2,9],quality:['maj','m','7','sus4'],prog:['I–IV','I–V','I–vi']}},
advanced:{bpm:90,to:160,step:4,sub:4,notes:{strings:[0,1,2,3,4,5],to:15,sharps:true},roots:FL.slice(),pos:'0-15',mins:40,plan:[3,8,12,14,3],ear:{interval:[7,5,4,3,2,1,9,8,10,11,6,12],quality:['7','m7','maj7','m7b5','dim7'],prog:['ii–V–I','I–V–vi–IV','I–vi–IV–V','I–IV–V–I']}}};
const PHASES=['Warm up','Review','One new thing','Play music','Look back'];
const REVIEW=[1,2,4,7,14,30];
const day=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const plus=(s,n)=>{const[y,m,d]=s.split('-').map(Number);return day(new Date(y,m-1,d+n,12))};
const blank=()=>({v:1,level:null,levelAt:0,resetAt:0,skills:{},sessions:{},units:{},prefs:{left:false},prefsAt:0,next:'',nextAt:0,pos:null});
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'skill';
const review=(sk,result,today,at)=>{const box=result==='pass'?Math.min(sk.box+1,REVIEW.length-1):result==='shaky'?sk.box:Math.max(0,sk.box-2);return{...sk,box,last:today,due:plus(today,REVIEW[box]),at}};
const newSkill=(name,today,at,extra={})=>({name,box:0,last:today,due:plus(today,1),at,...extra});
const due=(st,today)=>Object.entries(st.skills).filter(([,s])=>!s.gone&&s.due<=today).sort((a,b)=>a[1].due<b[1].due?-1:1);
const str=(x,n)=>typeof x==='string'?x.slice(0,n):'',num=(x,a,b)=>Number.isFinite(+x)&&x!==null&&x!==''&&typeof x!=='boolean'?Math.min(b,Math.max(a,+x)):null,isDay=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x);
const clean=o=>{const r=blank();if(!o||typeof o!=='object')return r;r.level=LEVELS.includes(o.level)?o.level:null;for(const k of['levelAt','resetAt','prefsAt','nextAt'])r[k]=num(o[k],0,9e15)||0;r.next=str(o.next,200);
 if(o.prefs&&typeof o.prefs==='object'){r.prefs.left=!!o.prefs.left;for(const k of['goals','likes'])if(typeof o.prefs[k]==='string')r.prefs[k]=str(o.prefs[k],300)}
 for(const[k,s]of Object.entries(o.skills||{}).slice(0,300)){if(!s||typeof s!=='object')continue;const t=day(),e={name:str(s.name,60)||k.slice(0,60),box:Math.round(num(s.box,0,5)||0),last:isDay(s.last)?s.last:t,due:isDay(s.due)?s.due:t,at:num(s.at,0,9e15)||0};for(const f of['bpm','goal','count']){const n=num(s[f],0,400);if(n!==null)e[f]=n}if(s.hard)e.hard=str(s.hard,200);if(s.gone)e.gone=true;r.skills[slug(k)]=e}
 for(const[k,u]of Object.entries(o.units||{}).slice(0,100))if(u&&num(u.at,1,9e15))r.units[slug(k)]={at:num(u.at,1,9e15)};
 if(o.prefs&&typeof o.prefs==='object')for(const k of['voice','mic'])if(typeof o.prefs[k]==='boolean')r.prefs[k]=o.prefs[k];
 if(o.pos&&typeof o.pos==='object'&&typeof o.pos.unit==='string')r.pos={unit:slug(o.pos.unit),step:Math.round(num(o.pos.step,0,200)||0),at:num(o.pos.at,0,9e15)||0};
 for(const[k,s]of Object.entries(o.sessions||{}).slice(-1000)){if(!s||!isDay(s.date))continue;r.sessions[slug(k)]={date:s.date,min:num(s.min,0,600)||0,win:str(s.win,200),hard:str(s.hard,200),at:num(s.at,0,9e15)||0}}
 return r};
const merge=(a,b)=>{a=clean(a);b=clean(b);const r=blank();r.resetAt=Math.max(a.resetAt,b.resetAt);const live=x=>x.at>r.resetAt||(!r.resetAt);
 const L=[a,b].filter(x=>x.level&&(x.levelAt>r.resetAt||!r.resetAt)).sort((x,y)=>y.levelAt-x.levelAt)[0];if(L){r.level=L.level;r.levelAt=L.levelAt}
 const P=a.prefsAt>=b.prefsAt?a:b;r.prefs=P.prefs;r.prefsAt=P.prefsAt;const N=a.nextAt>=b.nextAt?a:b;if(N.nextAt>r.resetAt||!r.resetAt){r.next=N.next;r.nextAt=N.nextAt}
 {const p=[a.pos,b.pos].filter(x=>x&&live(x)).sort((x,y)=>y.at-x.at)[0];if(p)r.pos=p}
 for(const x of[a,b])for(const[k,u]of Object.entries(x.units))if(live(u)&&(!r.units[k]||u.at>r.units[k].at))r.units[k]=u;
 for(const x of[a,b]){for(const[k,s]of Object.entries(x.skills))if(live(s)&&(!r.skills[k]||s.at>r.skills[k].at))r.skills[k]=s;for(const[k,s]of Object.entries(x.sessions))if(live(s)&&(!r.sessions[k]||s.at>r.sessions[k].at))r.sessions[k]=s}return r};
const toCode=st=>'GUITAR-PROGRESS '+JSON.stringify(st);
const fromCode=t=>{const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)throw Error('no code');const o=JSON.parse(t.slice(a,b+1));if(o.v!==1||typeof o.skills!=='object')throw Error('not progress');return clean(o)};
// tempo ladder: 3 clean in a row up, 2 misses in a row down
const ladder=(l,ok)=>{const n={...l};if(ok){n.miss=0;n.ok=l.ok+1;if(n.ok>=3){n.ok=0;if(l.bpm>=l.to)n.done=true;else n.bpm=Math.min(l.to,l.bpm+l.step)}}else{n.ok=0;n.done=false;n.miss=l.miss+1;if(n.miss>=2){n.miss=0;n.bpm=Math.max(30,l.bpm-l.step)}}return n};
const clicks=(bpm,sub,n,t0=0)=>Array.from({length:n},(_,i)=>t0+i*60/bpm/sub);
// pitch detection (YIN)
const pitch=(buf,rate)=>{const W=buf.length>>1;let e=0;for(let i=0;i<buf.length;i++)e+=buf[i]*buf[i];if(Math.sqrt(e/buf.length)<.006)return null;
 const max=Math.min(W,Math.floor(rate/60)),min=Math.floor(rate/1100),d=new Float32Array(max+1);let run=0;d[0]=1;
 for(let t=1;t<=max;t++){let s=0;for(let i=0;i<W;i++){const x=buf[i]-buf[i+t];s+=x*x}run+=s;d[t]=run?s*t/run:1}
 let t=min;for(;t<max;t++)if(d[t]<.15){while(t+1<max&&d[t+1]<d[t])t++;break}if(t>=max)return null;
 const a=d[t-1],b=d[t],c=d[t+1],k=a+c-2*b,p=k?t+(a-c)/(2*k):t;return rate/p};
const nearest=(f,a4=440)=>{let b=0,c=1e9;OPEN.forEach((m,i)=>{const x=1200*Math.log2(f/freq(m,a4));if(Math.abs(x)<Math.abs(c)){c=x;b=i}});return{string:b,cents:c}};
const scaleNotes=(root,type,from,to)=>{const ds=SCALES[type][1].split(' '),names=spell(root,ds),pcs=names.map(pc),out=[];for(let s=0;s<6;s++)for(let f=from;f<=to;f++){const i=pcs.indexOf(mod(midi(s,f),12));if(i>=0)out.push({s,f,name:names[i],deg:ds[i],root:i===0,midi:midi(s,f)})}return out};
return{LEVELS,OPEN,SH,FL,pc,label,midi,freq,deg,degs,spell,QUAL,CHORDS,SCALES,INTERVALS,PROG,CFG,PHASES,REVIEW,day,plus,blank,slug,review,newSkill,due,clean,merge,toCode,fromCode,ladder,clicks,pitch,nearest,scaleNotes,mod}})();
if(typeof module!=='undefined')module.exports=GT;
