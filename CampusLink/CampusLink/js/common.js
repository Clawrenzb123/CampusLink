(async()=>{
 const P=document.body.dataset.page,L=[['index','Home'],['map','Campus Map'],['buildings','Buildings & Places'],['about','About Us']];
 document.body.insertAdjacentHTML('afterbegin',`<div class="top"><span>Davao Oriental State University · Mati City</span><span class="account"><span class="account-name">Campus visitor</span></span></div><header class="hd"><div class="brand"><img src="img/dorsu-logo.png" alt="Davao Oriental State University seal"><div><b>CampusLink</b><small>An Interactive Digital Wayfinding and Connectivity System</small></div></div><nav>${L.map(([k,t])=>`<a href="${k}.html" class="${k==P?'on':''}">${t}</a>`).join('')}</nav></header>`);
 document.body.insertAdjacentHTML('beforeend','<footer class="ft">© Davao Oriental State University · CampusLink</footer>');
 document.body.classList.add('ready');dispatchEvent(new Event('campus-ready'));
})();
