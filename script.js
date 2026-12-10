document.querySelectorAll('[data-year], #year').forEach(el=>el.textContent=new Date().getFullYear());
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});}

const years=['2015','2016','2017','2018','2019','2020','2021','2022','2023','2024'];
const growth=[4.88,5.03,5.07,5.17,5.02,-2.07,3.70,5.31,5.05,5.03];
const inflation=[3.53,3.53,3.81,3.27,2.82,2.07,1.56,4.21,3.67,2.30];
const unemployment=[6.18,5.61,5.50,5.34,5.28,6.46,6.49,5.86,5.32,4.82];

function fallback(canvas,message){canvas.insertAdjacentHTML('afterend','<p class="chart-fallback">'+message+'</p>');canvas.remove();}
const chartDefaults={responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'bottom',labels:{boxWidth:12}}}};

if(document.getElementById('gdpChart')){
  if(typeof Chart==='undefined'){fallback(document.getElementById('gdpChart'),'Графік тимчасово недоступний. Перевірте підключення до мережі.');}
  else{new Chart(document.getElementById('gdpChart'),{type:'line',data:{labels:years,datasets:[{label:'Зростання ВВП, %',data:growth,borderColor:'#245b8f',backgroundColor:'rgba(36,91,143,.13)',fill:true,tension:.28,pointRadius:3}]},options:{...chartDefaults,scales:{y:{title:{display:true,text:'%'},grid:{color:'#e7edf4'}}}}});}
}
if(document.getElementById('macroChart')){
  if(typeof Chart==='undefined'){fallback(document.getElementById('macroChart'),'Графік тимчасово недоступний. Перевірте підключення до мережі.');}
  else{new Chart(document.getElementById('macroChart'),{type:'bar',data:{labels:years,datasets:[{label:'Інфляція, %',data:inflation,backgroundColor:'#245b8f',borderRadius:4},{label:'Безробіття, %',data:unemployment,backgroundColor:'#9ab8d2',borderRadius:4}]},options:{...chartDefaults,scales:{y:{beginAtZero:true,title:{display:true,text:'%'},grid:{color:'#e7edf4'}}}}});}
}
