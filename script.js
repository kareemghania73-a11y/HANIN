function go(){if(document.getElementById('p').value==='2805'){gate.style.display='none';site.style.display='block';type();}else alert('الباسورد غلط');}
const t='مش كل الناس بتقابل شخص يغير حياتها للأحسن... وأنا كنت محظوظ إني قابلتك.';let i=0;
function type(){let x=setInterval(()=>{txt.innerHTML+=t[i++]||'';if(i>t.length)clearInterval(x)},45)}
const s=new Date('2019-05-19');
setInterval(()=>{let d=Math.floor((Date.now()-s)/(1000*60*60*24));counter.innerHTML='❤️ '+d+' يوم مع بعض ❤️'},1000);