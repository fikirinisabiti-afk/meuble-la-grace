(async()=>{
 const $=s=>document.querySelector(s),params=new URLSearchParams(location.search),id=params.get('id');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const money=n=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:0}).format(n)+' $';
 const API_BASE='https://meuble-la-grace-backend.onrender.com';
 const data=await fetch('js/products-data.json').then(r=>r.json()),p=data.find(x=>x.id===id);
 if(!p){$('#productPageContent').innerHTML='<h1>Article introuvable</h1><a href="index.html">Retour à la boutique</a>';return}
  // Envoie ViewContent uniquement lorsqu’une fiche produit valide est chargée.
  if(typeof window.fbq==='function'){
    window.fbq('track','ViewContent',{content_ids:[p.id],content_name:p.name,content_type:'product',content_category:p.categoryLabel||p.category||'Meubles'});
  }
 document.title=p.name+' | MEUBLE LA GRÂCE';$('#crumbName').textContent=p.name;
 const kin=p.id==='kin-orthopedique',complast=p.id==='complast-semi',spring=p.id==='kin-ressort',thicknessProduct=kin||complast||spring,bed=p.category==='beds';let selectedDim=spring?'190 × 140 cm':'190 × 90 cm',selectedOption='';
 const kinPhotos=[{cm:20,src:'assets/images/kin-mousse-20cm.webp'},{cm:22,src:'assets/images/kin-mousse-22cm.webp'},{cm:25,src:'assets/images/kin-mousse-25cm.webp'}];
 const complastPhotos=[{cm:20,src:'assets/images/complast-20cm.webp'},{cm:22,src:'assets/images/complast-22cm.webp'},{cm:25,src:'assets/images/complast-25cm.webp'}];
 const springPhotos=[{cm:25,src:p.image}];
 const thicknessPhotos=spring?springPhotos:(complast?complastPhotos:kinPhotos);
 const photoList=thicknessProduct?(spring?[p.image]:thicknessPhotos.map(x=>x.src)):[p.image];
 const heroImage=complast?'assets/images/complast-chambre-hero.webp':photoList[0];
 if(complast)document.body.classList.add('complast-product-view');
 const optPrice=o=>{const m=o.match(/([\d\s]+)\s*\$/);return m?m[1].replace(/\s/g,'')+' $':'Prix sur demande'};
 $('#productPageContent').innerHTML=complast?`<div class="product-gallery complast-gallery"><img id="mainProductImage" class="product-gallery-main" decoding="async" src="${heroImage}" alt="Matelas Complast dans une chambre élégante"><div class="product-gallery-thumbs">${photoList.map((src,i)=>`<button type="button" data-gallery-src="${src}" aria-label="Voir photo ${i+1}"><img src="${src}" loading="lazy" decoding="async" alt="Matelas Complast ${[20,22,25][i]} cm"></button>`).join('')}</div></div><div class="product-info-page complast-info"><p class="complast-pill">Matelas semi-orthopédique</p><h1>Matelas Complast</h1><h2 class="complast-subtitle">Semi-orthopédique</h2><div class="product-page-price complast-start-price">Dès ${money(p.price||130)}</div><p class="product-page-description">Matelas Complast semi-orthopédique, offrant un bon soutien, un confort durable et un sommeil de qualité.</p><div class="complast-benefits"><span>♧ &nbsp; Soutien du dos</span><span>▤ &nbsp; Mousse confortable</span><span>◉ &nbsp; Anti-acariens</span><span>❧ &nbsp; Hypoallergénique</span></div><p class="product-choice-title">1. Choisissez la dimension</p><div class="dimension-grid">${['190 × 90 cm','190 × 140 cm','190 × 160 cm','190 × 180 cm'].map((d,i)=>`<button class="choice-button ${i===0?'active':''}" data-dimension="${d}">${d}</button>`).join('')}</div><p class="product-choice-title">2. Choisissez l'épaisseur</p><div class="thickness-grid complast-thickness-grid" id="thicknessGrid"></div><p class="selected-price complast-selected-price" id="selectedPrice">Choisissez une épaisseur</p><div class="product-page-actions complast-actions"><a id="orderWhatsApp" class="button" href="https://wa.me/243995702833" target="_blank" rel="noopener">☏ &nbsp; Commander sur WhatsApp ›</a><a class="button button-light" href="https://wa.me/243995702833?text=${encodeURIComponent('Bonjour MEUBLE LA GRÂCE, je souhaite des informations sur '+p.name)}" target="_blank" rel="noopener">Poser une question</a></div></div>`:`<div class="product-gallery"><img id="mainProductImage" class="product-gallery-main" decoding="async" src="${photoList[0]}" alt="${esc(p.name)}"><div class="product-gallery-thumbs">${photoList.map((src,i)=>`<button type="button" data-gallery-src="${src}" aria-label="Voir photo ${i+1}"><img src="${src}" loading="lazy" decoding="async" alt="Photo ${i+1} de ${esc(p.name)}"></button>`).join('')}</div></div><div class="product-info-page"><p class="eyebrow">${esc(p.categoryLabel)}</p><h1>${esc(p.name)}</h1><div class="product-page-price">${p.price?`Dès ${money(p.price)}`:'Prix sur demande'}</div><p class="product-page-description">${esc(p.description)}</p><div class="product-page-specs"><p><span>Matière</span><b>${esc(p.material)}</b></p><p><span>Finition</span><b>${esc(p.finish)}</b></p><p><span>Dimensions</span><b>${esc(p.dimensions)}</b></p></div>${thicknessProduct?`<p class="product-choice-title">1. Choisissez la dimension du matelas</p><div class="dimension-grid">${(spring?['190 × 140 cm','190 × 180 cm']:['190 × 90 cm','190 × 140 cm','190 × 160 cm','190 × 180 cm']).map((d,i)=>`<button class="choice-button ${i===0?'active':''}" data-dimension="${d}">${d}</button>`).join('')}</div><p class="product-choice-title">2. Choisissez l'épaisseur ${spring?'(25 cm)':'(20 cm, 22 cm ou 25 cm)'}</p><div class="thickness-grid" id="thicknessGrid"></div><p class="selected-price" id="selectedPrice">Choisissez une épaisseur</p>`:bed?`<p class="product-choice-title">1. Choisissez la dimension du lit</p><div class="dimension-grid" id="bedDimensions"></div><p class="product-choice-title">2. Choisissez votre lit</p><div class="bed-options-grid" id="bedOptions"></div><p class="selected-price" id="selectedPrice">Sélectionnez une option</p>`:`<p class="product-choice-title">Choisissez votre modèle / option</p><select id="normalOption" class="choice-button" style="width:100%">${(p.options||[]).map(o=>`<option value="${esc(o)}">${esc(o)}</option>`).join('')}</select>`}<div class="product-page-actions"><a id="orderWhatsApp" class="button button-dark" href="https://wa.me/243995702833" target="_blank" rel="noopener">Commander sur WhatsApp ↗</a><a class="button button-light" href="https://wa.me/243995702833?text=${encodeURIComponent('Bonjour MEUBLE LA GRÂCE, je souhaite des informations sur '+p.name)}" target="_blank" rel="noopener">Poser une question</a></div></div>`;
 const main=$('#mainProductImage');function zoom(src){const z=$('#imageZoom');z.querySelector('img').src=src;z.hidden=false}main.addEventListener('click',()=>zoom(main.src));document.querySelectorAll('[data-gallery-src]').forEach(b=>b.addEventListener('click',()=>{main.src=b.dataset.gallerySrc;main.decode?.().catch(()=>{});document.querySelectorAll('[data-gallery-src]').forEach(x=>x.classList.toggle('active',x===b))}));$('#imageZoom').addEventListener('click',e=>{if(e.target.id==='imageZoom'||e.target.tagName==='BUTTON')$('#imageZoom').hidden=true});
 function refreshThickness(){const grid=$('#thicknessGrid');grid.innerHTML=thicknessPhotos.map(im=>{const option=(p.options||[]).find(o=>o.startsWith(selectedDim+' — '+im.cm+' cm — '));const price=option?option.split(' — ').pop():'Prix sur demande';return `<button class="choice-button thickness-button ${complast?'complast-thickness-card':''}" data-cm="${im.cm}" ${option?'':'disabled'}><img src="${im.src}" alt="Matelas ${im.cm} cm"><b>${im.cm} cm</b><small>${price}</small></button>`}).join('');const first=grid.querySelector('button:not(:disabled)');if(first){first.classList.add('active');const cm=Number(first.dataset.cm);selectedOption=p.options.find(o=>o.startsWith(selectedDim+' — '+cm+' cm — '));$('#selectedPrice').textContent='Prix : '+selectedOption.split(' — ').pop();if(!complast)main.src=thicknessPhotos.find(x=>x.cm===cm).src}else{selectedOption='';$('#selectedPrice').textContent='Prix sur demande pour cette épaisseur';}}
 if(thicknessProduct){document.querySelectorAll('[data-dimension]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-dimension]').forEach(x=>x.classList.toggle('active',x===b));selectedDim=b.dataset.dimension;refreshThickness()}));$('#thicknessGrid').addEventListener('click',e=>{const b=e.target.closest('[data-cm]');if(!b||b.disabled)return;$('#thicknessGrid').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));const cm=Number(b.dataset.cm);selectedOption=p.options.find(o=>o.startsWith(selectedDim+' — '+cm+' cm — '));$('#selectedPrice').textContent='Prix : '+selectedOption.split(' — ').pop();main.src=thicknessPhotos.find(x=>x.cm===cm).src});refreshThickness()}
 function refreshBed(){const opts=p.options||[];const dims=[...new Set(opts.map(o=>{const m=o.match(/190\s*[×x]\s*\d+\s*cm/i);return m?m[0].replace(/x/i,'×').replace(/\s+/g,' ').trim():null}).filter(Boolean))];const dimWrap=$('#bedDimensions');dimWrap.innerHTML=dims.map((d,i)=>`<button type="button" class="choice-button ${i===0?'active':''}" data-bed-dimension="${esc(d)}">${esc(d)}</button>`).join('');selectedDim=dims[0]||'';dimWrap.addEventListener('click',e=>{const b=e.target.closest('[data-bed-dimension]');if(!b)return;dimWrap.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));selectedDim=b.dataset.bedDimension;renderBedOptions()});renderBedOptions()}function renderBedOptions(){const matches=(p.options||[]).filter(o=>o.toLowerCase().startsWith(selectedDim.toLowerCase()));const wrap=$('#bedOptions');wrap.innerHTML=matches.map((o,i)=>{const price=(o.match(/[\d\s]+\s*\$/)||[])[0]||'Prix à confirmer';const isWith=/avec matelas/i.test(o);const label=p.id.startsWith('lit-superpose')?(isWith?'Lit superposé avec matelas':'Lit superposé seul, sans matelas'):(isWith?'Lit avec matelas':'Lit seul, sans matelas');return `<button type="button" class="choice-button bed-option ${i===0?'active':''}" data-bed-option="${esc(o)}"><b>${label}</b><small class="bed-option-dimension">Dimension : ${esc(selectedDim)}</small><strong>${esc(price.trim())}</strong></button>`}).join('')||'<p>Prix et dimensions à confirmer.</p>';selectedOption=matches[0]||'Dimensions et prix à confirmer';const first=wrap.querySelector('button');if(first)$('#selectedPrice').textContent='Votre choix : '+first.querySelector('b').textContent+' | '+selectedDim+' | '+first.querySelector('strong').textContent;else $('#selectedPrice').textContent='Prix à confirmer';}function updateLink(){let choice=thicknessProduct||bed?selectedOption:$('#normalOption').value;const text='Bonjour MEUBLE LA GRÂCE, je souhaite commander : '+p.name+' | '+(choice||'Prix à confirmer');$('#orderWhatsApp').href='https://wa.me/243995702833?text='+encodeURIComponent(text)}if(thicknessProduct){$('#thicknessGrid').addEventListener('click',updateLink);document.querySelectorAll('[data-dimension]').forEach(b=>b.addEventListener('click',updateLink))}else if(bed){refreshBed();$('#bedOptions').addEventListener('click',e=>{const b=e.target.closest('[data-bed-option]');if(!b)return;$('#bedOptions').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));selectedOption=b.dataset.bedOption;$('#selectedPrice').textContent='Votre choix : '+b.querySelector('b').textContent+' | Dimension : '+selectedDim+' | Prix : '+b.querySelector('strong').textContent;updateLink()})}else $('#normalOption').addEventListener('change',updateLink);updateLink();
 // Formulaire obligatoire avant l'envoi de toute commande WhatsApp depuis une fiche produit.
 const orderModal=document.createElement('div');
 orderModal.id='customerOrderModal';orderModal.className='customer-order-modal';orderModal.hidden=true;
 orderModal.innerHTML=`<div class="customer-order-panel" role="dialog" aria-modal="true" aria-labelledby="customerOrderTitle"><button type="button" class="customer-order-close" aria-label="Fermer">×</button><p class="eyebrow">MEUBLE LA GRÂCE · COMMANDE</p><h2 id="customerOrderTitle">Vos coordonnées de livraison</h2><p class="customer-order-intro">Remplissez vos informations. Votre commande sera d’abord enregistrée, puis vous continuerez sur WhatsApp.</p><form id="customerOrderForm"><div class="customer-order-grid"><label>Nom<input name="nom" autocomplete="family-name" required placeholder="Votre nom"></label><label>Post-nom<input name="postnom" required placeholder="Votre post-nom"></label><label class="wide">Numéro de téléphone<input name="telephone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="Ex. 099 000 00 00"></label><label>Commune<input name="commune" required placeholder="Votre commune"></label><label>Quartier<input name="quartier" required placeholder="Votre quartier"></label><label>Avenue<input name="avenue" required placeholder="Nom de l’avenue"></label><label>Numéro de l’avenue / parcelle<input name="numero" required placeholder="N° de parcelle ou maison"></label></div><div class="customer-order-product" id="customerOrderProduct"></div><p id="customerOrderStatus" role="status" aria-live="polite" hidden style="margin:12px 0;padding:10px 12px;border-radius:8px;font-size:14px"></p><button type="submit" class="customer-order-submit">Valider et continuer sur WhatsApp</button><p class="customer-order-privacy">La commande est enregistrée avant l’ouverture de WhatsApp. Le paiement se fait à la livraison, après confirmation de disponibilité.</p></form></div>`;
 document.body.append(orderModal);
 const orderForm=$('#customerOrderForm');
 function currentChoice(){if(thicknessProduct||bed)return selectedOption||'Choix à confirmer';return $('#normalOption')?.value||'Option à confirmer'}
 function openCustomerForm(e){e.preventDefault();$('#customerOrderProduct').textContent=`Article : ${p.name}\nChoix : ${currentChoice()}`;orderModal.hidden=false;document.body.classList.add('order-modal-open');orderModal.querySelector('input').focus()}
 function closeCustomerForm(){orderModal.hidden=true;document.body.classList.remove('order-modal-open')}
 $('#orderWhatsApp').addEventListener('click',openCustomerForm);
 // Meta Contact : clic explicite sur « Poser une question » dans la fiche produit.
 document.querySelectorAll('a[href*="wa.me/"]:not(#orderWhatsApp)').forEach(link=>{
  link.addEventListener('click',()=>{
   if(typeof window.fbq==='function'){
    window.fbq('track','Contact',{
     content_name:p.name,
     content_category:'WhatsApp',
     contact_method:'WhatsApp'
    });
   }
  });
 });
 orderModal.querySelector('.customer-order-close').addEventListener('click',closeCustomerForm);
 orderModal.addEventListener('click',e=>{if(e.target===orderModal)closeCustomerForm()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!orderModal.hidden)closeCustomerForm()});
 orderForm.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!orderForm.reportValidity())return;
  const submitButton=orderForm.querySelector('[type="submit"]');
  const status=$('#customerOrderStatus');
  const d=Object.fromEntries(new FormData(orderForm).entries());
  const optionLabel=currentChoice();
  if(!optionLabel||optionLabel==='Choix à confirmer'||optionLabel==='Option à confirmer'){
   status.hidden=false;status.textContent='Veuillez sélectionner une dimension ou une option tarifée avant de commander.';
   status.style.background='#fff1f0';status.style.color='#9b1c1c';return;
  }
  const adresse=[`Commune : ${d.commune}`,`Quartier : ${d.quartier}`,`Avenue : ${d.avenue}`,`Numéro de l’avenue / parcelle : ${d.numero}`].join(', ');
  const payload={
   nom:`${d.nom} ${d.postnom}`.trim(),
   telephone:String(d.telephone).trim(),
   adresse,
   articles:[{code_produit:p.id,option_label:optionLabel,quantite:1}]
  };
  const originalButtonText=submitButton.textContent;
  submitButton.disabled=true;submitButton.textContent='Enregistrement de votre commande…';
  status.hidden=false;status.textContent='Enregistrement sécurisé de la commande dans notre système…';
  status.style.background='#f1f5f9';status.style.color='#334155';
  try{
   const response=await fetch(`${API_BASE}/api/commandes`,{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)
   });
   const result=await response.json().catch(()=>({}));
   if(!response.ok||result.status!=='OK'||!result.commande||!result.commande.id){
    throw new Error(result.message||`Erreur du serveur (${response.status}).`);
   }
   const orderId=result.commande.id;
   const message=[
    'COMMANDE — MEUBLE LA GRÂCE',
    `Référence : CMD-${orderId}`,
    'Statut : En attente de confirmation de disponibilité',
    `Nom : ${d.nom}`,
    `Post-nom : ${d.postnom}`,
    `Téléphone : ${d.telephone}`,
    'Adresse de livraison :',
    `Commune : ${d.commune}`,
    `Quartier : ${d.quartier}`,
    `Avenue : ${d.avenue}`,
    `Numéro de l’avenue / parcelle : ${d.numero}`,
    '',
    `Produit : ${p.name}`,
    `Dimension / option : ${optionLabel}`,
    'Paiement : à la livraison, après confirmation de disponibilité.',
    '',
    'Merci de confirmer la disponibilité et les modalités de livraison.'
   ].join('\n');
   status.textContent=`Commande CMD-${orderId} enregistrée dans Neon. Ouverture de WhatsApp…`;
   status.style.background='#ecfdf3';status.style.color='#166534';
   const whatsappUrl='https://wa.me/243995702833?text='+encodeURIComponent(message);
   // Meta Contact : la commande est enregistrée et le client poursuit sur WhatsApp.
   if(typeof window.fbq==='function'){
    window.fbq('track','Contact',{
     content_name:p.name,
     content_category:'Commande WhatsApp',
     contact_method:'WhatsApp'
    });
   }
   closeCustomerForm();
   window.location.assign(whatsappUrl);
  }catch(error){
   status.hidden=false;
   status.textContent=`La commande n’a pas été enregistrée : ${error.message||'connexion impossible'}. Vérifiez votre connexion puis réessayez.`;
   status.style.background='#fff1f0';status.style.color='#9b1c1c';
   submitButton.disabled=false;submitButton.textContent=originalButtonText;
  }
 });
 const related=data.filter(x=>x.id!==p.id).sort((a,b)=>{const score=x=>(x.category===p.category?4:0)+(p.category==='orthopedic'&&x.category==='beds'?3:0)+(p.category==='beds'&&x.category==='orthopedic'?3:0);return score(b)-score(a)||a.featured-b.featured}).slice(0,4);
 $('#relatedProducts').innerHTML=related.map(x=>`<a class="related-card" href="product.html?id=${encodeURIComponent(x.id)}"><img src="${esc(x.image)}" alt="${esc(x.name)}" loading="lazy"><h3>${esc(x.name)}</h3><p>${esc(x.categoryLabel)}</p><strong>${x.price?money(x.price):'Prix sur demande'}</strong><span>Voir cet article ↗</span></a>`).join('');
})();
