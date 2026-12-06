'use strict';
(()=>{
let pending=null,installed=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const es=()=>document.documentElement.lang==='es';
const ios=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function say(message){const el=document.querySelector('[data-pwa-status]');if(el){el.textContent=message;el.hidden=false}}
function help(){
 if(ios())return es()?'Abre esta página en Safari. Pulsa Compartir → Añadir a pantalla de inicio. Activa «Abrir como app web» si aparece y confirma.':'Open this page in Safari. Tap Share → Add to Home Screen. Turn on Open as Web App if shown, then confirm.';
 return es()?'Abre el menú del navegador y busca Instalar aplicación o Añadir a pantalla de inicio. Si no aparece, prueba Chrome o Edge.':'Open your browser menu and look for Install app or Add to Home Screen. If unavailable, try Chrome or Edge.';
}
function markInstalled(){installed=true;document.documentElement.classList.add('pwa-installed')}
if(installed)markInstalled();
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();pending=event});
window.addEventListener('appinstalled',()=>{pending=null;markInstalled();say(es()?'¡Aplicación instalada!':'App installed!')});
document.addEventListener('click',async event=>{
 const button=event.target.closest('[data-pwa-install]');if(!button||installed)return;
 if(!pending){say(help());return}
 const prompt=pending;pending=null;button.disabled=true;
 try{await prompt.prompt();const choice=await prompt.userChoice;if(choice.outcome==='accepted'){say(es()?'¡Listo! Busca same? en tu pantalla de inicio.':'Done! Look for same? on your home screen.')}else say(es()?'Puedes instalarla cuando quieras.':'You can install it whenever you like.')}
 catch{say(help())}finally{button.disabled=false}
});
if('serviceWorker' in navigator&&window.isSecureContext){navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'}).catch(error=>console.warn('same? offline setup unavailable:',error))}
})();
