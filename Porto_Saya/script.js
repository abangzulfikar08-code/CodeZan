const R=document.documentElement,mq=matchMedia("(prefers-reduced-motion:reduce)").matches;
R.dataset.theme="dark";
th.onclick=()=>{R.dataset.theme=R.dataset.theme==="dark"?"light":"dark"};
// kata peran
const rs=["IoT Engineer","Computer Vision Developer","Embedded & Software Developer"];let ri=0,ci=0,del=false;
(function t(){const w=rs[ri];ty.textContent=w.slice(0,ci);if(mq){ty.textContent=w;return}
if(!del&&ci==w.length){del=true;return setTimeout(t,1600)}
if(del&&ci==0){del=false;ri=(ri+1)%rs.length}ci+=del?-1:1;setTimeout(t,del?35:70)})();
// kode profil
const src=`<s># tentang_saya.py</s>
class Fauzan:
    pendidikan = "S1 Teknik Elektro, UNRAM"
    fokus = ["IoT", "Computer Vision", "Pemrograman"]
    proyek = ["Deteksi merokok YOLOv8",
              "Deteksi kebakaran ESP32",
              "Aplikasi keuangan"]
    siap_ditempatkan = "Seluruh Indonesia"

    def kerja(self):
        return "Aman, rapi, tepat waktu"`;
if(mq)code.innerHTML=src;else{let i=0,out="";(function k(){if(i<src.length){if(src[i]=="<"){const j=src.indexOf(">",i);out+=src.slice(i,j+1);i=j+1}else out+=src[i++];
code.innerHTML=out+(src.slice(i).includes("</s>")&&out.split("<s>").length>out.split("</s>").length?"</s>":"");setTimeout(k,18)}})()}
// marquee
const sk=["Python","C/C++","JavaScript","YOLOv8","ESP32","Arduino","Raspberry Pi","Firebase","MySQL","Git/GitHub"];
mqEl=document.getElementById("mq");mqEl.innerHTML=[...sk,...sk].map(s=>`<span>${s}</span>`).join("");
// hitung
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const n=+e.target.dataset.n;let v=0;const s=setInterval(()=>{e.target.textContent=++v;if(v>=n)clearInterval(s)},300)}));
document.querySelectorAll("[data-n]").forEach(b=>io.observe(b));
// jaringan titik
const c=bg,x=c.getContext("2d");let P=[],W,H;
function rz(){W=c.width=innerWidth;H=c.height=innerHeight;P=Array.from({length:Math.min(60,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))}
rz();addEventListener("resize",rz);
function dr(){x.clearRect(0,0,W,H);const col=getComputedStyle(R).getPropertyValue("--fg").trim()||"#fff";x.strokeStyle=col;x.fillStyle=col;
for(const p of P){p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H;x.globalAlpha=.6;x.fillRect(p.x,p.y,2,2)}
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);if(d<130){x.globalAlpha=(1-d/130)*.25;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(P[j].x,P[j].y);x.stroke()}}
if(!mq)requestAnimationFrame(dr)}
dr();

// Formulir kontak: membuka tulisan email di Gmail web (tanpa aplikasi email bawaan)
const EMAIL = "fauzanzulfikar001@gmail.com";
cf.addEventListener("submit", ev => {
  ev.preventDefault();
  const su = encodeURIComponent("Kontak dari " + fn.value);
  const body = encodeURIComponent(fm.value + "\n\nSalam,\n" + fn.value + "\n" + fe.value);
  const a = document.createElement("a");
  a.href = "https://mail.google.com/mail/?view=cm&fo=1&to=" + EMAIL + "&su=" + su + "&body=" + body;
  a.target = "_blank"; a.rel = "noopener";
  document.body.appendChild(a); a.click(); a.remove();
  st.textContent = "Gmail terbuka di tab baru. Jika tidak muncul, tekan Salin email lalu kirim manual.";
});
cp.addEventListener("click", () => {
  const ok = () => st.textContent = "Email disalin: " + EMAIL;
  const no = () => st.textContent = "Salin manual: " + EMAIL;
  navigator.clipboard ? navigator.clipboard.writeText(EMAIL).then(ok, no) : no();
});

