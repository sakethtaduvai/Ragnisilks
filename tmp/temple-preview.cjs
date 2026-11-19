const sharp = require('sharp');
const W=640,H=330, size=W*H*3, frameCount=84;
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const svg=s=>Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="330">'+s+'</svg>');
(async()=>{
const asset='C:/Users/Admin/AppData/Local/Temp/codex-clipboard-a420d718-aae4-4cfa-a86a-8dc915d3b0ab.png';
const mark=await sharp('apps/web/public/brand/mark-brown.png').resize(148,142).ensureAlpha().raw().toBuffer();
const name=await sharp(asset).extract({left:236,top:29,width:565,height:140}).resize(266,66).removeAlpha().raw().toBuffer();
const photo=await sharp('apps/web/public/sarees/saree-1.jpg').resize(289,285,{position:'attention'}).jpeg().toBuffer();
const headLogo=await sharp(asset).trim().resize(134,32,{fit:'contain',background:'#faf7ee'}).png().toBuffer();
const home=await sharp(svg('<rect width="640" height="330" fill="#461d31"/><rect width="640" height="45" fill="#faf7ee"/><g font-family="Georgia" fill="#fff6e6"><text x="22" y="96" font-family="Arial" font-size="9" letter-spacing="2" fill="#e7c287">HERITAGE · QUALITY · TRADITION</text><text x="22" y="146" font-size="35">Pure silks &amp; graceful</text><text x="22" y="189" font-size="38">weaves for</text><text x="22" y="229" font-style="italic" fill="#edce97" font-size="38">every occasion</text><rect x="22" y="256" width="111" height="29" rx="15" fill="#ead197"/><text x="34" y="275" fill="#46242b" font-size="12">Explore the sarees</text></g><text x="464" y="27" font-family="Arial" font-size="11" fill="#502e26">Collections　　 Reels　　 Enquire</text>')).composite([{input:photo,left:351,top:45},{input:headLogo,left:15,top:6}]).removeAlpha().raw().toBuffer();
const sheet=Buffer.alloc(size*frameCount);
for(let f=0;f<frameCount;f++){
 const t=f/16, dest=sheet.subarray(f*size,(f+1)*size), logoMove=ease((t-2.15)/.63), templeX=Math.round(246-142*logoMove);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 const j=(y*W+x)*3,shine=2.5*Math.cos((x+y*.48)/70);
 let color=[248+shine,242+shine,228+shine];
 const mx=x-templeX,my=y-95;
 if(mx>=0&&mx<148&&my>=0&&my<142){
 const k=(my*148+mx)*4;
 const progress=my>=87 ? .08+.66*Math.max(Math.abs(mx-74)/74,(141-my)/55) : .72+Math.floor((86-my)/8)*.128 + ((Math.floor((86-my)/8)%2)?(148-mx):mx)/148*.19;
 const a=mark[k+3]/255*ease((t-progress)/.09);color=color.map((v,i)=>v+(mark[k+i]-v)*a);
 }
 const nx=x-271,ny=y-131;
 if(nx>=0&&nx<266&&ny>=0&&ny<66){const k=(ny*266+nx)*3;const ink=clamp((249-name[k])/190)*ease((t-2.35-nx/850)/.35);color=color.map((v,i)=>v+(([66,34,23][i]+(ny>40?[66,66,24][i]:0))-v)*ink);}
 const reveal=ease((t-3.35-(1-y/H)*.3)/.55);
 const jy=(Math.max(0,y-Math.round(9*(1-reveal)))*W+x)*3;
 for(let c=0;c<3;c++)dest[j+c]=color[c]+(home[jy+c]-color[c])*reveal;
 }
}
await sharp(sheet,{raw:{width:W,height:H*frameCount,channels:3,pageHeight:H}}).gif({loop:0,delay:Array(frameCount).fill(63),colours:128,effort:3}).toFile('output/temple-opening-preview.gif');
const m=await sharp('output/temple-opening-preview.gif',{animated:true}).metadata();console.log(m.pages,m.pageHeight);
})().catch(e=>{console.error(e);process.exitCode=1});
