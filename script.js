import { artist } from "./config.js";

const icon = (name, size = 18) => `<kubai-icon name="${name}" size="${size}" trigger="parent"></kubai-icon>`;
const socials = document.querySelector("#socials");
socials.innerHTML = artist.socials.map(s => `<a class="social-pill" href="${s.url}" target="_blank" rel="noreferrer" data-kubai-trigger>${icon(s.icon)}<span>${s.name}</span>${icon("arrow-up-right",14)}</a>`).join("");

const gallery = document.querySelector("#gallery");
gallery.innerHTML = artist.artwork.map(art=>`<article class="art-card ${art.size}" data-image="${art.src}"><img src="${art.src}" alt="${art.title}" loading="lazy" onerror="this.closest('.art-card').hidden=true"><div class="art-info"><div><h3>${art.title}</h3><p>${art.type}</p></div>${icon("expand",18)}</div></article>`).join("");
gallery.querySelectorAll(".art-card").forEach(card=>card.addEventListener("click",()=>{const img=document.querySelector("#lightbox-image");img.src=card.dataset.image;img.alt=card.querySelector("h3").textContent;document.querySelector("#lightbox").classList.add("open")}));

const videos = document.querySelector("#videos-list");
const fallbackVideos = Array.from({length:10},(_,i)=>({id:"VIDEO_ID_"+(i+1),title:["Latest animation","Animation meme","Original character animation","YCH animation","Animation short","Character showcase","Art & animation","A little story","Livestream highlight","More from sandeevee"][i],date:"From the channel"}));
const renderVideos = items => {
  videos.innerHTML = items.slice(0,10).map(v=>`<article class="video-card" data-video="${v.id}"><div class="video-thumb"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.title}" loading="lazy"><div class="play"><span>${icon("play",22)}</span></div></div><div class="video-meta"><h3>${v.title}</h3><p>${v.date} · YouTube</p></div></article>`).join("");
  videos.querySelectorAll(".video-card").forEach(card=>card.addEventListener("click",()=>{const id=card.dataset.video;if(!id||id.startsWith("VIDEO_ID_")){window.open("https://www.youtube.com/@sandvee/videos","_blank");return}card.querySelector(".video-thumb").innerHTML=`<iframe title="YouTube video player" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture;web-share" allowfullscreen style="width:100%;height:100%;border:0"></iframe>`}));
};
renderVideos(artist.videos.length ? artist.videos : fallbackVideos);
fetch("https://api.rss2json.com/v1/api.json?rss_url="+encodeURIComponent("https://www.youtube.com/feeds/videos.xml?user=sandvee")).then(r=>r.json()).then(data=>{if(data.items?.length)renderVideos(data.items.slice(0,10).map(item=>({id:new URL(item.link).searchParams.get("v"),title:item.title,date:new Date(item.pubDate).toLocaleDateString()})))}).catch(()=>{});
document.querySelector(".prev").addEventListener("click",()=>videos.scrollBy({left:-videos.clientWidth*.8,behavior:"smooth"}));
document.querySelector(".next").addEventListener("click",()=>videos.scrollBy({left:videos.clientWidth*.8,behavior:"smooth"}));
const lightbox=document.querySelector("#lightbox");lightbox.addEventListener("click",e=>{if(e.target===lightbox||e.target.closest(".lightbox-close"))lightbox.classList.remove("open")});document.addEventListener("keydown",e=>{if(e.key==="Escape")lightbox.classList.remove("open")});
document.querySelector("#year").textContent=new Date().getFullYear();

const canvas=document.querySelector("#dither"),ctx=canvas.getContext("2d");let w,h,frame=0;
function resize(){w=canvas.width=canvas.clientWidth*devicePixelRatio;h=canvas.height=canvas.clientHeight*devicePixelRatio}
function draw(){if(!ctx||matchMedia("(prefers-reduced-motion: reduce)").matches)return;ctx.clearRect(0,0,w,h);const step=5*devicePixelRatio;ctx.fillStyle="#d8f47a";for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step){const n=(Math.sin(x*.017+y*.013+frame*.008)+Math.cos(y*.021-x*.009+frame*.006)+2)/4;if(n>.72)ctx.fillRect(x,y,devicePixelRatio,devicePixelRatio)}frame++;requestAnimationFrame(draw)}
resize();new ResizeObserver(resize).observe(canvas);draw();