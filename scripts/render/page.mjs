// The presentation page as one HTML string. Pure markup and drawing code: index.mjs feeds it and takes the pictures.
import fs from "node:fs";
import { readWidget } from "../lib/widget-source.mjs";

const asset = (name, file) => fs.readFileSync(new URL(`../../node_modules/${name}/${file}`, import.meta.url));

const FILL = ["cell-signal-full", "wifi-high", "battery-high", "phone", "chat-circle", "music-notes", "camera", "check-circle", "trophy", "confetti", "star", "fire"];
const icon = (name, style) => asset("@phosphor-icons/core", `assets/${style}/${name}-${style}.svg`).toString();
const face = (family, weight, name, file) => `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/woff2;base64,${asset(name, `files/${file}.woff2`).toString("base64")})}`;

const { themeSource, meds } = readWidget();
const icons = {
  ...Object.fromEntries([...new Set([...FILL, ...meds.map((m) => m.icon)])].map((n) => [n, icon(n, "fill")])),
  "caret-left": icon("caret-left", "bold"),
  palette: icon("palette", "bold"),
};
const faces = [
  face("Inter", "100 900", "@fontsource-variable/inter", "inter-latin-opsz-normal"),
  ...[400, 700, 800].map((w) => face("R", w, "@fontsource/nunito", `nunito-latin-${w}-normal`)),
].join("");

const widgetCalls = (theme, story) => story
  ? `widget("small","small",${theme},[0,1],12,1.25);widget("small2","small",${theme},[0,1,2,3,4,5],13,1.25);widget("xl","xl",${theme},[0,2],12,1.06);`
  : `widget("med","medium",${theme},[0],12,1.2);widget("small","small",${theme},[0,1],12,1.2);widget("small2","small",${theme},[0,1,2,3,4],12,1.2);widget("party","large",${theme},[0,1,2,3,4,5],13,1.2);widget("xl","xl",${theme},[0,2],12,1.06);`;

export function page(version, story) {
  const calls = widgetCalls(version.tema, story);
  return `<!DOCTYPE html><meta charset=utf-8><style>${faces}
*{box-sizing:border-box;margin:0}body{width:1600px;height:1200px;background:#000;font-family:Inter;color:#f5f5f7;-webkit-font-smoothing:antialiased;position:relative;overflow:hidden}
.w{font-family:R;position:relative;border-radius:30px;line-height:1.2}.w svg,.ph svg{display:block;fill:currentColor}.w div{position:absolute;white-space:nowrap}
.a{position:absolute}header{position:absolute;top:56px;left:0;right:0;text-align:center}.e{font-size:24px;font-weight:600;color:${version.eye}}
h1{font-size:92px;line-height:1.08;letter-spacing:-.035em;font-weight:700}h1 b{font-weight:700;background:linear-gradient(90deg,${version.title});-webkit-background-clip:text;color:transparent;padding-right:6px}
.s{font-size:26px;font-weight:600;margin-top:12px;color:#f5f5f7}.s i,.h i,li i{font-style:normal;color:#86868b;font-weight:500}.h{font-size:23px;font-weight:600;letter-spacing:-.01em;white-space:nowrap}
ul{list-style:none;padding:0}li{font-size:20px;font-weight:600;line-height:38px;display:flex;align-items:center;gap:6px;white-space:nowrap}li:before{content:"";margin-right:8px;width:10px;height:10px;border-radius:5px;background:var(--c)}
.ph{left:581px;top:290px;width:438px;height:872px;border-radius:62px;background:#2b2b30;padding:4px;box-shadow:0 0 0 1.5px #55555c inset,0 0 140px 10px ${version.glow}}
.in{width:100%;height:100%;border-radius:58px;background:#000;padding:11px}.sc{position:relative;width:100%;height:100%;border-radius:47px;overflow:hidden;background:radial-gradient(90% 55% at 10% 0,${version.wall[0]},transparent),radial-gradient(90% 60% at 100% 35%,${version.wall[1]},transparent),radial-gradient(100% 60% at 0 100%,${version.wall[2]},transparent),linear-gradient(${version.wall[3]},${version.wall[4]})}
.ap{width:62px;height:62px;border-radius:19px;display:grid;place-items:center}.ap svg{width:36px}
.sw{display:grid;grid-template-columns:repeat(8,1fr);gap:12px}.sw i{aspect-ratio:1;border-radius:12px;display:block}
${story ? `body{width:1080px;height:1920px}header{top:124px}.e{font-size:30px}h1{font-size:122px}.s{font-size:34px;line-height:1.3}.ph{left:321px;top:500px;transform:scale(1.12);transform-origin:50% 0}.q{font-size:28px;font-weight:600;line-height:1.25;letter-spacing:-.01em}.q i{font-style:normal;color:#8e8e93}.sw{grid-template-columns:repeat(12,1fr);gap:22px 20px}.sw i{border-radius:15px}` : ""}</style>${story ? `<body class=st><header><div class=e>Novo widget para iPhone</div><h1>Meus <b>Remédios.</b></h1><div class=s>O que falta, o que já foi e os seus<br>dias seguidos, <i>em blocos de cor.</i></div></header>
<div class="a ph"><div class=in><div class=sc>
<div class=a style="left:34px;top:17px;font-size:18px;font-weight:700;color:${version.bar}">08:12</div><div class=a id=st style="right:30px;top:17px;display:flex;gap:5px;color:${version.bar}"></div><div class=a style="left:50%;top:18px;width:17px;height:17px;margin-left:-8px;border-radius:9px;background:#000"></div>
<div class=a id=xl style="left:50%;top:58px;transform:translateX(-50%)"></div>
<div class=a id=dock style="left:16px;right:16px;bottom:16px;height:92px;border-radius:34px;background:rgba(255,255,255,.28);display:flex;align-items:center;justify-content:space-evenly"></div>
</div></div></div>

<div class=a id=small style="left:40px;top:560px"></div><div class="a q" style="left:40px;top:780px">Um toque<br>marca. <i>Outro<br>desfaz.</i></div>
<div class=a id=small2 style="right:40px;top:800px"></div><div class="a q" style="right:40px;width:202px;top:1020px">Dia completo.<br><i>Vira festa.</i></div>
<div class="a h" style="left:0;right:0;top:1508px;text-align:center;font-size:32px">24 temas. <i>Troque com um toque.</i></div><div class="a sw" id=sw style="left:90px;top:1572px;width:900px"></div>
` : `<body><header><div class=e>Novo widget para iPhone</div><h1>Meus <b>Remédios.</b></h1><div class=s>O que falta, o que já foi e a sua sequência de dias, <i>em blocos de cor.</i></div></header>
<div class="a h" style="left:80px;top:318px">Um toque marca. <i>Outro desfaz.</i></div>
<div class=a id=med style="left:80px;top:362px"></div><div class=a id=small style="left:80px;top:578px"></div><div class=a id=small2 style="left:296px;top:578px"></div>
<ul class=a style="left:82px;top:822px"><li style="--c:${version.dots[0%version.dots.length]}">Cada remédio <i>com cor e ícone próprios</i></li><li style="--c:${version.dots[1%version.dots.length]}">Manhã ou pós-almoço <i>em cada bloco</i></li><li style="--c:${version.dots[2%version.dots.length]}">Calendário do mês <i>com os dias tomados</i></li><li style="--c:${version.dots[3%version.dots.length]}">Dias seguidos <i>sempre à vista</i></li><li style="--c:${version.dots[4%version.dots.length]}">Frases <i>que mudam com o progresso</i></li><li style="--c:${version.dots[5%version.dots.length]}">Zera sozinho <i>à meia-noite</i></li></ul>
<div class="a ph"><div class=in><div class=sc>
<div class=a style="left:34px;top:17px;font-size:18px;font-weight:700;color:${version.bar}">08:12</div><div class=a id=st style="right:30px;top:17px;display:flex;gap:5px;color:${version.bar}"></div><div class=a style="left:50%;top:18px;width:17px;height:17px;margin-left:-8px;border-radius:9px;background:#000"></div>
<div class=a id=xl style="left:50%;top:58px;transform:translateX(-50%)"></div>
<div class=a id=dock style="left:16px;right:16px;bottom:16px;height:92px;border-radius:34px;background:rgba(255,255,255,.28);display:flex;align-items:center;justify-content:space-evenly"></div>
</div></div></div>
<div class="a h" style="left:1110px;top:318px">Dia completo. <i>Vira festa.</i></div><div class=a id=party style="left:1110px;top:362px"></div>
<div class="a h" style="left:1110px;top:836px">24 temas. <i>Troque com um toque.</i></div><div class="a sw" id=sw style="left:1110px;top:884px;width:410px"></div>
`}<script>${themeSource}
Object.assign(window,{THEMES,ratio,inkFor,themeOf});
const I=${JSON.stringify(icons)};
const M=${JSON.stringify(meds.map(m => [m.name, m.icon, m.when]))};
const SAYS=["Zerou o dia!","Só mais um!","Quase lá","Metade já foi","Tá indo bem","Bom começo","Bora começar"];
const rgba=(h,a)=>"rgba("+[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join()+","+a+")";
function widget(id,fam,tema,on,run,S){
 const T=themeOf({state:{tema}}),n=on.length,left=6-n,all=!left,G=all?T.pop:T.ground,K=inkFor(G,T.dark),soft=rgba(K,.14);
 const W={small:162,medium:342,large:342,xl:342}[fam],H={small:162,medium:162,large:358,xl:554}[fam];let o="";
 const viv=c=>all&&ratio(c,G)<1.2?T.ground:c,col=i=>viv(T.blocks[i]),is=i=>on.includes(i);
 const fill=i=>is(i)&&!all?soft:col(i),ink=i=>is(i)&&!all?K:inkFor(col(i),T.dark);
 const box=(x,y,w,h,r,bg,c,inner,ex="")=>o+='<div style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;border-radius:'+r+'px;background:'+bg+';color:'+c+';'+ex+'">'+inner+'</div>';
 const tx=(x,y,s,z,w,c,ex="")=>'<div style="left:'+x+'px;top:'+y+'px;font-size:'+z+'px;font-weight:'+w+';color:'+c+';'+ex+'">'+s+'</div>';
 const ic=(x,y,nm,z,ex="")=>'<div style="left:'+x+'px;top:'+y+'px;width:'+z+'px;'+ex+'">'+I[nm]+'</div>';
 const pic=(i,p)=>is(i)?(all&&p)||"check-circle":M[i][1],sub=i=>is(i)?"Desfazer":M[i][2];
 if(fam=="small"){const w=(W-48)/3;o+=tx(20,19,all?run+" dias seguidos":"Remédios",15,400,K)+tx(20,38,all?SAYS[0]:left==1?"Só mais um!":"Faltam "+left,17,800,K);
  M.forEach((m,i)=>box(16+(i%3)*(w+8),70+(i>2)*42,w,34,14,fill(i),ink(i),ic(w/2-11,6,m[1],22),is(i)?"box-shadow:inset 0 0 0 2px "+K:""));}
 else if(fam=="medium"){o+=tx(20,20,"Faltam "+left+" remédios",20,800,K);box(W-88,16,32,32,16,soft,K,ic(7,7,"caret-left",18));box(W-48,16,32,32,16,soft,K,ic(7,7,"palette",18));
  let x=16;[104,88,102,94,84,116].forEach((w,i)=>{if(i==3)x=16;box(x,i>2?105:56,w,41,14,fill(i),ink(i),ic(8,11,pic(i),19)+tx(32,4,M[i][0],13,800,ink(i))+tx(32,20,is(i)?"Feito":M[i][2],13,400,ink(i)));x+=w+8;});}
 else{const u=(W-48)/3,h=fam=="xl"?80:78,y0=fam=="xl"?86:92;
  o+=tx(20,19,all?run+" dias seguidos":left==1?"Falta 1 remédio":"Faltam "+left+" remédios",15,400,K)+tx(20,39,SAYS[left],28,800,K);
  box(W-88,16,32,32,16,soft,K,ic(7,7,"caret-left",18));box(W-48,16,32,32,16,soft,K,ic(7,7,"palette",18));
  if(all)[30,0,60,0,-40,0,15].forEach((t,i)=>{const c=i%3==2?K:viv(T.blocks[i%6]);box(W-88+i*10.5,i%2?65:57,i%2?7:6,i%2?7:10,i%2?4:2,c,c,"","transform:rotate("+t+"deg)")});
  else o+=tx(0,54,T.name,13,400,K,"left:auto;right:20px");
  const one=(i,x,y)=>box(x,y,u,h,16,fill(i),ink(i),ic(11,9,pic(i),22)+tx(12,32,M[i][0],15,800,ink(i))+tx(12,51,sub(i),13,400,ink(i)));
  const two=(i,x,y,p)=>box(x,y,u*2+8,h,16,fill(i),ink(i),tx(16,h/2-21,M[i][0],20,800,ink(i))+tx(16,h/2+4,sub(i),13,400,ink(i))+ic(u*2+8-66,h/2-25,pic(i,p),50));
  two(0,16,y0,"trophy");box(24+2*u+8-0,y0,u,h*2+8,16,fill(1),ink(1),ic(12,14,pic(1,"confetti"),50)+tx(12,h*2+8-52,M[1][0],15,800,ink(1))+tx(12,h*2+8-33,sub(1),13,400,ink(1)));
  one(2,16,y0+h+8);one(3,24+u,y0+h+8);one(4,16,y0+2*h+16);two(5,24+u,y0+2*h+16,"star");
  if(fam=="xl"){const y=y0+3*h+24,cw=(W-32)/7,p=28;
   o+=tx(20,y+2,"Dezembro",15,700,K)+tx(0,y+4,run+" dias seguidos",13,700,K,"left:auto;right:20px")+ic(0,y+3,"fire",17,"left:auto;right:"+(run>9?126:118)+"px;color:"+K);
   [..."DSTQQSS"].forEach((l,i)=>o+=tx(16+i*cw,y+26,l,13,400,K,"width:"+cw+"px;text-align:center"));
   for(let d=1;d<=31;d++){const c=(d+1)%7,r=Math.floor((d+1)/7),x=16+c*cw+cw/2-13,yy=y+46+r*p+1,full=d>=4&&d<16,part=d==2||d==16;
    box(x,yy,26,26,13,full?K:"transparent",full?G:K,'<div style="width:26px;text-align:center;top:5px;font-size:13px;font-weight:'+(d==16?800:400)+'">'+d+'</div>',(part?"box-shadow:inset 0 0 0 2px "+K+";":"")+(d>16?"opacity:.75":""));}}}
 document.getElementById(id).innerHTML='<div style="width:'+W*S+'px;height:'+H*S+'px"><div class=w style="width:'+W+'px;height:'+H+'px;background:'+G+';transform:scale('+S+');transform-origin:0 0">'+o+'</div></div>';}
sw.innerHTML=THEMES.map((_,i)=>{const T=themeOf({state:{tema:i}}),c=[T.ground,T.blocks[0],T.blocks[1],T.blocks[3]];return '<i style="'+(i==${version.tema}?"box-shadow:0 0 0 3px #000,0 0 0 6px #fff;":"")+'background:conic-gradient('+c.map((x,k)=>x+" "+k*25+"% "+(k+1)*25+"%").join()+')"></i>'}).join("");
${calls}
st.innerHTML=["cell-signal-full","wifi-high","battery-high"].map(n=>'<span style="width:21px">'+I[n]+'</span>').join("");
const app=([n,b,c])=>'<div class=ap style="background:'+b+';color:'+c+'">'+I[n]+'</div>';
dock.innerHTML=["phone","chat-circle","music-notes","camera"].map((n,i)=>{const c=${JSON.stringify(version.apps)}[i];return app([n,c,inkFor(c,"#0D0D0D")])}).join("");
</script>`;
}
