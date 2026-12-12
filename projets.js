const data=[
['Résidence de Damas','Yaoundé · Réhabilitation · 2025 – 2026','d22-1','Mission indépendante pour MAHOL SARL · Direction Paul Pondi Nsombay','J’ai relevé les dimensions du bâtiment existant, redistribué les pièces des 8 logements et repensé les espaces extérieurs. Après le chiffrage, j’ai suivi les travaux sur place de décembre 2025 à mai 2026.',{
'Avant et chantier':['La première photo montre le bâtiment avant intervention. La seconde documente les travaux en cours.','d5-1|État initial','site0|Façades en travaux'],
'Plans':['Le rez-de-chaussée accueille deux T2 et le stationnement. Les trois étages courants accueillent six T3. J’ai dessiné les plans sous AutoCAD et Archicad.','dplan8|Rez-de-chaussée','dplan10|Étage courant','dplan11|Faux plafonds des étages'],
'Rendus':['Perspectives réalisées sous Lumion pour présenter les aménagements proposés.','d18-0|Façade projetée','d19-0|Vue arrière','d22-1|Séjour projeté'],
'Chiffrage':['J’ai établi le devis quantitatif et estimatif sous Excel à partir de la mercuriale et de consultations de fournisseurs. Le devis de novembre 2025 estime le génie civil à 52,02 millions FCFA et les annexes et la clôture à 39,98 millions FCFA. Le second œuvre du bâtiment principal reste hors de ces 92 millions FCFA.','site1|Fourreaux en tranchée · photographie de chantier'],
'Suivi':['J’ai encadré quatre ouvriers lors des démolitions et de la reprise des murs. J’ai aussi coordonné les interventions sur les fenêtres, les faux plafonds et la peinture. Les photos montrent des travaux en cours.','site2|Faux plafond en cours de finition','site3|Aménagement intérieur en cours']}],
['BLOOM LOUNGE','Yaoundé · Restaurant · 2025 – 2026','b5-1','Cabinet Moudio et Associés · Architecte Alain Olivier Moudio','J’ai dessiné quatre plans et réalisé les vues 3D sous le contrôle de l’architecte. En stage professionnel, j’ai ensuite suivi le gros œuvre et les finitions de maçonnerie sur un chantier d’environ six intervenants.',{
'Suivi de chantier':['Extraits reformulés de mes rapports au directeur du cabinet, au chef de chantier et au maître d’ouvrage. En novembre 2025, j’ai consigné la fin de l’élévation des murs de la salle. En décembre, le crépissage de la salle a commencé. En janvier 2026, le suivi portait notamment sur les escaliers et la clôture.','rap24-3|Novembre 2025 · Baies','rap03-2|Décembre 2025 · Maçonnerie','rap27-2|Janvier 2026 · Escalier'],
'Plans':['Plans de distribution et de toiture au 1/100 dans le dossier original.','bplan1|Rez-de-chaussée','bplan2|Étage','bplan3|Toiture-terrasse','bplan4|Toiture'],
'Rendus':['Images de synthèse réalisées sous Lumion.','b5-1|Façade projetée','b5-7|Terrasse projetée','b5-3|Volume intérieur','b5-4|Aménagement intérieur']}],
['Notre-Dame-des-Victoires','Yaoundé · Avant-projet sommaire · 2026','cathedrale-2','Cabinet Moudio et Associés · Architecte Alain Olivier Moudio','J’ai conçu la géométrie du faux plafond, préparé la présentation de l’avant-projet et chiffré le plafond et ses travaux annexes. La proposition a été retenue et réalisée. Mon intervention portait sur les études.',{'Études':['La voûte et la nef en images de synthèse.','cathedrale-2|Nef','cathedrale-3|Voûte'],'Plan':['Extrait de l’avant-projet sommaire.','cathedrale-plan|Distribution']}],
['Hôtel Baobab','Douala · Réaménagement · 2025 – 2026','baobab-1','Cabinet Moudio et Associés · Architecte Alain Olivier Moudio','J’ai travaillé sur le dessin des niveaux et des façades à partir de 2025. Le dossier d’avant-projet sommaire a été livré en février 2026.',{'Plan':['Organisation du rez-de-chaussée.','baobab-plan|Extrait du plan'],'Rendus':['Images de synthèse du projet.','baobab-3|Façade latérale','baobab-4|Cour intérieure']}],
['Duplex avec sous-sol','Nkolfoulou · Avant-projet définitif · 2026','duplex-1','Mission indépendante pour MAHOL SARL · Juin 2026','J’ai dessiné cette habitation sur un terrain en pente et préparé le devis descriptif et estimatif. Cette mission indépendante a suivi mes trois stages chez MAHOL.',{'Plan':['Implantation et distribution intérieure.','duplex-plan|Plan du duplex'],'Rendus':['Images de synthèse de l’avant-projet.','duplex-1|Vue nocturne','duplex-3|Vue aérienne']}]]
const q=s=>document.querySelector(s),pic=f=>'assets/'+f+'.webp'
q('#cards').innerHTML=data.map(([n,m,f],i)=>'<button class="card" onclick="show('+i+')"><img loading="lazy" src="'+pic(f)+'" alt="Image de synthèse"><div class="row"><b>'+n+' ↗</b><span>'+m+'</span></div><small>0'+(i+1)+' / Image de synthèse</small></button>').join('')
function show(i){
const [n,m,f,c,s,groups]=data[i],d=q('#detail')
q('#content').innerHTML='<small>'+m+'</small><h2 id="titre">'+n+'</h2><p>'+s+'</p><p class="credit">'+c+'</p><div class="tabs"></div><p id="desc"></p><div class="gallery"></div>'
for(const [k,[desc,...imgs]] of Object.entries(groups)){
let el=document.createElement('button');el.textContent=k;q('.tabs').append(el)
el.onclick=()=>{for(const t of q('.tabs').children)t.setAttribute('aria-pressed',String(t===el))
q('#desc').textContent=desc;q('.gallery').replaceChildren()
for(const x of imgs){let [file,cap]=x.split('|'),b=document.createElement('button')
b.innerHTML='<img src="'+pic(file)+'" alt="'+cap+'">'+cap+' ↗'
b.onclick=()=>{let im=q('#full');im.src=pic(file);im.alt=cap;im.className='';q('#zoom').showModal();q('#zoom').scrollTo(0,0)}
q('.gallery').append(b)}}}
q('.tabs button').click();q('#next').onclick=()=>show((i+1)%data.length);if(!d.open)d.showModal();d.scrollTop=0}

