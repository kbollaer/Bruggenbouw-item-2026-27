/* Opzoekvragen zonder timer. Alle tabellen blijven beschikbaar zonder de juiste rij te verklappen. */
(function(){'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function lookup(item,veld,klaar){
 const root=Spel.el('div',{class:'interactieve-opdracht doe-opdracht kerf-opdracht'});veld.append(root);let active=true;
 root.innerHTML=`<p class="muted">Gebruik de kerfklassetabellen. Neem aan dat de overige uitvoeringseisen vervuld zijn.</p><div class="kerf-images">${item.images.map(src=>`<img src="${esc(src)}" alt="Constructiedetail bij deze opzoekvraag">`).join('')}</div>${item.links.map(l=>`<p><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a></p>`).join('')}<details class="kerf-tables"><summary>Open kerfklassetabellen (p. 126–132)</summary><div class="doe-controls"><label>Pagina <select id="kerfpage">${Array.from({length:7},(_,i)=>`<option value="${126+i}">${126+i}</option>`).join('')}</select></label><a id="kerfopen" href="img/xi/tabellen/p126.png" target="_blank" rel="noopener">Vergroot in nieuw tabblad</a></div><img id="kerftable" src="img/xi/tabellen/p126.png" alt="Kerfklassetabellen cursuspagina 126"></details><div class="kerf-fields">${item.fields.map((f,i)=>`<label>${esc(f.label)}${f.choices?`<select data-field="${i}"><option value="">Kies</option>${f.choices.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select>`:`<input data-field="${i}" type="text" inputmode="decimal" placeholder="Vul in">`}</label>`).join('')}</div><div class="doe-controls"><button class="primary" id="dcheck">Controleer</button><button id="skiplookup">Sla vraag over</button></div><p id="dmsg" aria-live="polite" class="muted"></p>`;
 const $=s=>root.querySelector(s);
 $('#kerfpage').onchange=e=>{let src=`img/xi/tabellen/p${e.target.value}.png`;$('#kerftable').src=src;$('#kerftable').alt=`Kerfklassetabellen cursuspagina ${e.target.value}`;$('#kerfopen').href=src;};
 $('#dcheck').onclick=()=>{if(!active)return;let vals=[...root.querySelectorAll('[data-field]')].map(e=>e.value.trim());if(vals.some(v=>!v)){$('#dmsg').textContent='Vul alle antwoorden in.';return;}let ok=item.fields.every((f,i)=>typeof f.value==='number'?Number(vals[i].replace(',','.'))===f.value:vals[i]===f.value);active=false;klaar(ok,{juist:item.antwoord});};
 $('#skiplookup').onclick=()=>{if(!active)return;active=false;klaar(false,{skip:true})};
 return()=>{active=false;root.querySelectorAll('button,input,select').forEach(e=>e.disabled=true);};
}
lookup.verplicht=['images','fields','antwoord'];lookup.juistTekst=i=>i.antwoord;Spel.types.kerflookup=lookup;
})();
