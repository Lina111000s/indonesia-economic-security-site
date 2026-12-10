document.querySelectorAll('[data-year], #year').forEach(el=>el.textContent=new Date().getFullYear());
const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});}
const years=['2015','2016','2017','2018','2019','2020','2021','2022','2023','2024'];
const growth=[1.7,1.7,1.7,0.2,0.4,-6.9,5.2,4.5,0.8,3.1];
const inflation=[8.7,9.6,6.2,7.6,7.9,9.8,7.7,9.1,5.9,4.8];
const unemployment=[7.5,7.8,7.9,8.6,8.8,10.4,9.3,7.9,8.4,8.5];
function fallback(canvas,message){canvas.insertAdjacentHTML('afterend','<p class="chart-fallback">'+message+'</p>');canvas.remove();}
const chartDefaults={responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'bottom',labels:{boxWidth:12}}}};
if(document.getElementById('gdpChart')){if(typeof Chart==='undefined'){fallback(document.getElementById('gdpChart'),'Графік тимчасово недоступний.');}else{new Chart(document.getElementById('gdpChart'),{type:'line',data:{labels:years,datasets:[{label:'Зростання ВВП, %',data:growth,borderColor:'#245b8f',backgroundColor:'rgba(36,91,143,.12)',fill:true,tension:.35}]},options:{...chartDefaults,scales:{y:{ticks:{callback:v=>v+' %'}}}}});}}
if(document.getElementById('macroChart')){if(typeof Chart==='undefined'){fallback(document.getElementById('macroChart'),'Графік тимчасово недоступний.');}else{new Chart(document.getElementById('macroChart'),{type:'bar',data:{labels:years,datasets:[{label:'Інфляція, %',data:inflation,backgroundColor:'#245b8f',borderRadius:4},{label:'Безробіття, %',data:unemployment,backgroundColor:'#c64b4b',borderRadius:4}]},options:{...chartDefaults,scales:{y:{beginAtZero:true,ticks:{callback:v=>v+' %'}}}}});}
