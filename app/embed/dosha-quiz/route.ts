import { questions, results } from "@/lib/dosha-quiz-data"
import { DOSHA_RESULT_TYPES } from "@/lib/dosha-result"
import { HEIGHT_MESSAGE, SITE_ORIGIN, WIDGET_UTM } from "@/lib/quiz-widget"

// The embeddable dosha quiz. Other sites load this page in an iframe, so it is
// a single self-contained HTML document: inline CSS and JS, no fonts, no
// framework bundle, no analytics, no cookies. It asks the same 25 questions
// and uses the same result rule as /quiz.
//
// It is kept out of search (X-Robots-Tag: noindex, canonical to /quiz) so it
// never competes with the real quiz page as a duplicate.

export const dynamic = "force-static"

const GUIDE_PATH: Record<string, string> = {
  V: "/vata",
  P: "/pitta",
  K: "/kapha",
  T: "/start-here",
}

function widgetData() {
  const resultCopy = Object.fromEntries(
    DOSHA_RESULT_TYPES.map((type) => {
      const r = results[type]
      return [
        type,
        {
          title: r.title,
          subtitle: r.subtitle,
          description: r.description,
          tips: r.diet.slice(0, 3),
          color: r.kitColor,
        },
      ]
    }),
  )
  return {
    origin: SITE_ORIGIN,
    utm: WIDGET_UTM,
    heightMessage: HEIGHT_MESSAGE,
    guides: GUIDE_PATH,
    questions: questions.map((q) => ({
      c: q.category,
      q: q.question,
      a: q.answers.map((a) => [a.text, a.dosha]),
    })),
    results: resultCopy,
  }
}

// JSON inside a <script> tag: escape "<" so no string can close the tag.
function safeJson(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c")
}

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#faf6ef}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Georgia,sans-serif;color:#3d2e1e;line-height:1.5;padding:20px 18px 16px}
.w{max-width:560px;margin:0 auto}
.tag{display:inline-block;background:rgba(200,132,58,.14);color:#9a5f1f;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;padding:5px 12px;border-radius:99px;margin-bottom:12px}
h1{font-size:24px;line-height:1.25;font-weight:800;letter-spacing:-.3px;margin-bottom:8px}
h2{font-size:19px;line-height:1.35;font-weight:700;margin-bottom:16px}
p{font-size:15px;color:#5a4a3a}
.muted{color:#7a6a58;font-size:13px}
.btn{display:inline-block;width:100%;text-align:center;background:#c8843a;color:#fff;border:0;border-radius:99px;padding:13px 18px;font:inherit;font-size:15px;font-weight:700;cursor:pointer;text-decoration:none}
.btn:hover,.btn:focus-visible{background:#a96a26}
.link{background:none;border:0;color:#7a6a58;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;padding:6px 0}
.bar{background:#e8dfd1;border-radius:99px;height:7px;overflow:hidden;margin:4px 0 6px}
.fill{height:100%;background:#c8843a;border-radius:99px;transition:width .25s}
.meta{display:flex;justify-content:space-between;font-size:12px;color:#7a6a58;margin-bottom:18px}
.ans{display:block;width:100%;text-align:left;background:#fff;border:1.5px solid #e0d8cc;border-radius:14px;padding:13px 15px;margin-bottom:10px;font:inherit;font-size:15px;color:#3d2e1e;cursor:pointer;transition:border-color .15s,background .15s}
.ans:hover,.ans:focus-visible{border-color:#c8843a;outline:none}
.ans.on{border-color:#c8843a;background:#fbefe1}
.card{background:#fff;border:1px solid #e0d8cc;border-radius:14px;padding:16px;margin:16px 0}
.row{margin-bottom:10px}.row:last-child{margin-bottom:0}
.lab{display:flex;justify-content:space-between;font-size:13px;font-weight:600}
.lab span{color:#7a6a58;font-weight:400}
ul{padding-left:18px;margin-top:6px}li{font-size:14px;color:#5a4a3a;margin-bottom:4px}
.rt{font-size:34px;font-weight:900;letter-spacing:-1px;line-height:1.1}
.credit{margin-top:16px;text-align:center;font-size:12px;color:#7a6a58}
.credit a{color:#7a4a1e}
`

const SCRIPT = `
(function(){
var D=JSON.parse(document.getElementById("qd").textContent);
var Q=D.questions,R=D.results,app=document.getElementById("app");
var i=0,picks=[];
function host(){
  var p=new URLSearchParams(location.search).get("ref")||"";
  if(!p&&document.referrer){try{p=new URL(document.referrer).hostname}catch(e){}}
  return p.toLowerCase().replace(/^www\\./,"").replace(/[^a-z0-9.-]/g,"").slice(0,60);
}
var H=host();
function href(path,content){
  var u=D.origin+path+"?"+D.utm+(H?"&utm_campaign="+encodeURIComponent(H):"");
  return content?u+"&utm_content="+content:u;
}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function size(){try{parent.postMessage({type:D.heightMessage,height:Math.ceil(document.documentElement.scrollHeight)},"*")}catch(e){}}
function credit(){return '<p class="credit">Dosha quiz by <a href="'+href("/quiz","credit")+'" target="_blank" rel="noopener">DoshaFlow</a> &middot; Educational, not medical advice</p>'}
function intro(){
  app.innerHTML='<span class="tag">Free dosha quiz</span><h1>Which dosha are you: Vata, Pitta or Kapha?</h1>'+
  '<p>25 quick questions about your body, sleep, digestion and mood. About 3 minutes, and you see your result right here.</p>'+
  '<div style="margin-top:20px"><button class="btn" id="go">Start the quiz</button></div>'+credit();
  document.getElementById("go").onclick=function(){i=0;picks=[];ask();};
  size();
}
function ask(){
  var q=Q[i],pct=Math.round(i/Q.length*100),h="";
  h+='<div class="meta"><span>'+esc(q.c)+'</span><span>'+(i+1)+' of '+Q.length+'</span></div>';
  h+='<div class="bar" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><div class="fill" style="width:'+pct+'%"></div></div>';
  h+='<h2 id="qt" tabindex="-1">'+esc(q.q)+'</h2>';
  q.a.forEach(function(a,n){h+='<button class="ans" data-n="'+n+'">'+esc(a[0])+'</button>'});
  if(i>0)h+='<button class="link" id="back">Back</button>';
  h+=credit();
  app.innerHTML=h;
  var busy=false;
  Array.prototype.forEach.call(app.querySelectorAll(".ans"),function(b){
    b.onclick=function(){
      if(busy)return;busy=true;b.classList.add("on");
      setTimeout(function(){picks[i]=q.a[+b.getAttribute("data-n")][1];i++;if(i>=Q.length)done();else ask();},250);
    };
  });
  var bk=document.getElementById("back");
  if(bk)bk.onclick=function(){i--;picks.length=i;ask();};
  var t=document.getElementById("qt");if(t&&i>0)t.focus({preventScroll:true});
  size();
}
function classify(v,p,k){
  var s=[{k:"V",p:v},{k:"P",p:p},{k:"K",p:k}].sort(function(a,b){return b.p-a.p});
  if(s[0].p-s[2].p<=15)return"T";
  if(s[0].p-s[1].p>=15)return s[0].k;
  var c=[s[0].k,s[1].k].sort().join("");
  return c==="PV"?"VP":c==="KV"?"VK":c==="KP"?"PK":s[0].k;
}
function done(){
  var n={V:0,P:0,K:0};picks.forEach(function(d){n[d]++});
  var t=picks.length,v=Math.round(n.V/t*100),p=Math.round(n.P/t*100),k=Math.round(n.K/t*100);
  var type=classify(v,p,k),r=R[type],h="";
  // Dual types point to the guide for whichever dosha scored highest.
  var top=[["V",v,"Vata"],["P",p,"Pitta"],["K",k,"Kapha"]].sort(function(a,b){return b[1]-a[1]})[0];
  var guide=type==="T"?D.guides.T:D.guides[top[0]],guideName=type==="T"?null:top[2];
  h+='<span class="tag">Your result</span>';
  h+='<div class="rt" style="color:'+esc(r.color)+'">'+esc(r.title)+'</div>';
  h+='<p class="muted" style="margin:4px 0 0">'+esc(r.subtitle)+'</p>';
  h+='<div class="card">';
  [["Vata",v],["Pitta",p],["Kapha",k]].forEach(function(x){
    h+='<div class="row"><div class="lab">'+x[0]+'<span>'+x[1]+'%</span></div><div class="bar"><div class="fill" style="width:'+x[1]+'%"></div></div></div>';
  });
  h+='</div><p>'+esc(r.description)+'</p>';
  h+='<div class="card"><strong style="font-size:14px">Where to start with food</strong><ul>';
  r.tips.forEach(function(x){h+='<li>'+esc(x)+'</li>'});
  h+='</ul></div>';
  var label=guideName?"Read the full "+guideName+" guide on DoshaFlow":"Read where to start on DoshaFlow";
  h+='<a class="btn" href="'+href(guide,"result")+'" target="_blank" rel="noopener">'+esc(label)+'</a>';
  h+='<div style="text-align:center"><button class="link" id="again">Take the quiz again</button></div>';
  h+=credit();
  app.innerHTML=h;
  document.getElementById("again").onclick=function(){i=0;picks=[];ask();};
  size();
}
if(window.ResizeObserver){new ResizeObserver(size).observe(document.documentElement)}
window.addEventListener("load",size);
intro();
})();
`

export function GET() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Free dosha quiz by DoshaFlow</title>
<link rel="canonical" href="${SITE_ORIGIN}/quiz">
<style>${CSS}</style>
</head>
<body>
<main class="w" id="app" aria-live="polite"><p>Loading the dosha quiz...</p></main>
<noscript><p style="text-align:center"><a href="${SITE_ORIGIN}/quiz?${WIDGET_UTM.replace(/&/g, "&amp;")}" target="_blank" rel="noopener">Take the free dosha quiz on DoshaFlow</a></p></noscript>
<script type="application/json" id="qd">${safeJson(widgetData())}</script>
<script>${SCRIPT}</script>
</body>
</html>`

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      // Any site may frame the widget; that is its purpose.
      "Content-Security-Policy": "frame-ancestors *",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  })
}
