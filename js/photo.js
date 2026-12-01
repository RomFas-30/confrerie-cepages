(function(){
let photoBlob=null,photoPrev='';
function compress(file,max,q){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const s=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error('blob')),'image/jpeg',q)};img.onerror=()=>rej(new Error('image illisible'));img.src=u})}
function toDataUrl(blob){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(blob)})}
async function savePhoto(id,blob){try{if(firebase.storage){const ref=firebase.storage().ref('soirees/'+C+'/'+id+'.jpg');await ref.put(blob,{contentType:'image/jpeg'});const url=await ref.getDownloadURL();await R.child('bottles/'+id+'/photoUrl').set(url);return 'storage'}}catch(e){console.warn('Storage indisponible, repli BDD',e)}const d=await toDataUrl(blob);await R.child('bottles/'+id+'/photoUrl').set(d);return 'db'}
window.addPhotoUI=function(id){const old=document.getElementById('photoBox-'+id);if(old)old.remove();const box=document.createElement('div');box.id='photoBox-'+id;box.innerHTML='<div class="small" style="margin:8px 0 4px">Photo de la bouteille (optionnel)</div>';
const input=document.createElement('input');input.type='file';input.accept='image/*';input.setAttribute('capture','environment');input.style.display='none';
const btn=document.createElement('button');btn.type='button';btn.className='sec';btn.textContent='📷 Ajouter / modifier la photo';
const img=document.createElement('img');img.alt='Aperçu';img.style.cssText='display:none;max-width:100%;max-height:220px;border-radius:8px;margin:8px 0';
const msg=document.createElement('div');msg.className='small';
const save=document.createElement('button');save.type='button';save.textContent='Enregistrer la photo';
box.append(input,btn,img,msg,save);const host=document.querySelector('.card');host.appendChild(box);
btn.onclick=()=>input.click();
input.onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{photoBlob=await compress(f,640,0.6);photoPrev=URL.createObjectURL(photoBlob);img.src=photoPrev;img.style.display='block';msg.textContent='Photo prête ('+Math.round(photoBlob.size/1024)+' Ko).'}catch(err){msg.textContent='Photo illisible, réessaie.'}};
save.onclick=async()=>{if(!photoBlob)return alert('Prends d’abord une photo.');try{const mode=await savePhoto(id,photoBlob);photoBlob=null;photoPrev='';img.style.display='none';msg.textContent='';alert('Photo enregistrée ✓ ('+mode+')')}catch(err){console.error(err);alert('Échec de l’envoi de la photo : '+(err&&err.message||err))}};
};
window.__ccPhoto={compress,savePhoto};
})();