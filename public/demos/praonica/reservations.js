'use strict';
(() => {
 const C=globalThis.LaundryReservationCore;
 const COPY={
 hr:{title:'Rezervacije',reserve:'Rezerviraj',close:'Zatvori',mine:'Moji termini',empty:'Nemaš nadolazećih rezervacija.',cancel:'Otkaži',edit:'Promijeni rezervaciju',editConfirm:'Potvrdi promjenu',changed:'Rezervacija je promijenjena.',keep:'Postojeći termin ostaje sačuvan dok promjena nije potvrđena.',date:'Datum',from:'Od',to:'Do',confirm:'Potvrdi rezervaciju',retry:'Provjeri rezervaciju',window:'Do 7 dana unaprijed · vrijeme Bruxellesa',rule:'Jedan termin po uređaju dok ne završi ili ga otkažeš.',separate:'Rezervacija čuva termin; provjeri i trenutačno stanje uređaja.',demo:'SIMULACIJA · Rezervacije se spremaju samo u ovom pregledniku.',saving:'Spremam rezervaciju…',loading:'Dohvaćam rezervacije…',unavailable:'Rezervacije trenutačno nisu dostupne. Pokušaj ponovno.',refresh:'Osvježi rezervacije',busy:'Zauzeto',none:'Za ovaj datum nema slobodnog termina.',limit:'Već imaš termin za ovaj uređaj. Možeš ga promijeniti ili otkazati u svojim rezervacijama.',conflict:'Termin se preklapa ili već imaš rezervaciju za ovaj uređaj. Odaberi drugi termin.',invalid:'Odaberi od 30 minuta do 4 sata unutar sljedećih 7 dana.',forbidden:'Možeš otkazati samo svoju rezervaciju.',unknown:'Potvrda još nije stigla.',saved:'Rezervacija je potvrđena.',cancelled:'Rezervacija je otkazana.',alreadyCancelled:'Ova rezervacija je već otkazana.',editEnded:'Termin je u međuvremenu otkazan, promijenjen ili je završio. Provjeri raspored.',today:'danas',tomorrow:'sutra',next:'Sljedeći termin',active:'Rezervirano do',reserved:'Rezervirano',min:'min',open:'Otvori uređaj',own:'Tvoj termin',ownSaved:'Rezervacija potvrđena',ownChanged:'Termin promijenjen',ownChange:'Promijeni termin',ownCancel:'Otkaži',nextDay:'završava idući dan',moveTo:'Premjesti na',moving:'Već imaš termin {slot}. Potvrdom ga premještaš na odabrano vrijeme.',running:'Stroj trenutačno radi. Vrijeme završetka još nije poznato.',openDetails:'Otvori detalje',reserveSlot:'Rezerviraj termin',reserveHint:'Odaberi slobodan termin u sljedećih 7 dana.'},
 en:{title:'Reservations',reserve:'Reserve',close:'Close',mine:'My reservations',empty:'You have no upcoming reservations.',cancel:'Cancel',edit:'Change reservation',editConfirm:'Confirm change',changed:'Reservation changed.',keep:'Your current slot is kept until the change is confirmed.',date:'Date',from:'From',to:'To',confirm:'Confirm reservation',retry:'Check reservation',window:'Up to 7 days ahead · Brussels time',rule:'One booking per appliance until it ends or you cancel it.',separate:'A reservation holds a time slot; also check the current appliance status.',demo:'SIMULATION · Reservations are saved only in this browser.',saving:'Saving reservation…',loading:'Loading reservations…',unavailable:'Reservations are currently unavailable. Please try again.',refresh:'Refresh reservations',busy:'Booked',none:'No free slots on this date.',limit:'You already have a booking for this appliance. You can change or cancel it in your reservations.',conflict:'This slot overlaps or you already have a booking for this appliance. Choose another time.',invalid:'Choose between 30 minutes and 4 hours within the next 7 days.',forbidden:'You can only cancel your own reservation.',unknown:'Confirmation has not arrived yet.',saved:'Reservation confirmed.',cancelled:'Reservation cancelled.',alreadyCancelled:'This reservation was already cancelled.',editEnded:'This booking has been cancelled, changed or has ended. Check the schedule.',today:'today',tomorrow:'tomorrow',next:'Next booking',active:'Reserved until',reserved:'Reserved',min:'min',open:'Open appliance',own:'Your booking',ownSaved:'Booking confirmed',ownChanged:'Booking changed',ownChange:'Change booking',ownCancel:'Cancel',nextDay:'ends the next day',moveTo:'Move to',moving:'You already have a booking {slot}. Confirming moves it to the selected time.',running:'The machine is running now. Its end time is not known yet.',openDetails:'Open details',reserveSlot:'Reserve a time',reserveHint:'Choose an available time within the next 7 days.'},
 fr:{title:'Réservations',reserve:'Réserver',close:'Fermer',mine:'Mes réservations',empty:'Vous n’avez aucune réservation à venir.',cancel:'Annuler',edit:'Modifier la réservation',editConfirm:'Confirmer la modification',changed:'Réservation modifiée.',keep:'Votre créneau actuel est conservé tant que la modification n’est pas confirmée.',date:'Date',from:'De',to:'À',confirm:'Confirmer la réservation',retry:'Vérifier la réservation',window:'Jusqu’à 7 jours à l’avance · heure de Bruxelles',rule:'Un créneau par appareil jusqu’à ce qu’il se termine ou que vous l’annuliez.',separate:'Une réservation retient un créneau ; vérifiez aussi l’état actuel de l’appareil.',demo:'SIMULATION · Les réservations sont enregistrées uniquement dans ce navigateur.',saving:'Enregistrement de la réservation…',loading:'Chargement des réservations…',unavailable:'Les réservations sont actuellement indisponibles. Réessayez.',refresh:'Actualiser les réservations',busy:'Réservé',none:'Aucun créneau libre à cette date.',limit:'Vous avez déjà un créneau pour cet appareil. Vous pouvez le modifier ou l’annuler dans vos réservations.',conflict:'Ce créneau en chevauche un autre ou vous avez déjà une réservation pour cet appareil. Choisissez un autre créneau.',invalid:'Choisissez entre 30 minutes et 4 heures dans les 7 prochains jours.',forbidden:'Vous ne pouvez annuler que votre propre réservation.',unknown:'La confirmation n’est pas encore arrivée.',saved:'Réservation confirmée.',cancelled:'Réservation annulée.',alreadyCancelled:'Cette réservation était déjà annulée.',editEnded:'Ce créneau a été annulé, modifié ou est terminé. Consultez le planning.',today:'aujourd’hui',tomorrow:'demain',next:'Prochain créneau',active:'Réservé jusqu’à',reserved:'Réservé',min:'min',open:'Ouvrir l’appareil',own:'Votre créneau',ownSaved:'Réservation confirmée',ownChanged:'Créneau modifié',ownChange:'Modifier le créneau',ownCancel:'Annuler',nextDay:'se termine le lendemain',moveTo:'Déplacer à',moving:'Vous avez déjà un créneau {slot}. En confirmant, vous le déplacez à l’heure choisie.',running:'La machine tourne en ce moment. Son heure de fin n’est pas encore connue.',openDetails:'Ouvrir les détails',reserveSlot:'Réserver un créneau',reserveHint:'Choisissez un créneau disponible dans les 7 prochains jours.'},
 nl:{title:'Reserveringen',reserve:'Reserveren',close:'Sluiten',mine:'Mijn reserveringen',empty:'Je hebt geen komende reserveringen.',cancel:'Annuleren',edit:'Reservering wijzigen',editConfirm:'Wijziging bevestigen',changed:'Reservering gewijzigd.',keep:'Je huidige tijdslot blijft behouden tot de wijziging is bevestigd.',date:'Datum',from:'Van',to:'Tot',confirm:'Reservering bevestigen',retry:'Reservering controleren',window:'Tot 7 dagen vooruit · Brusselse tijd',rule:'Eén tijdslot per toestel tot het afloopt of je het annuleert.',separate:'Een reservering houdt een tijdslot vrij; controleer ook de huidige status van het toestel.',demo:'SIMULATIE · Reserveringen worden alleen in deze browser opgeslagen.',saving:'Reservering opslaan…',loading:'Reserveringen laden…',unavailable:'Reserveringen zijn momenteel niet beschikbaar. Probeer opnieuw.',refresh:'Reserveringen vernieuwen',busy:'Gereserveerd',none:'Geen vrije tijdsloten op deze datum.',limit:'Je hebt al een tijdslot voor dit toestel. Je kunt het wijzigen of annuleren bij je reserveringen.',conflict:'Dit tijdslot overlapt of je hebt al een reservering voor dit toestel. Kies een ander tijdstip.',invalid:'Kies tussen 30 minuten en 4 uur binnen de komende 7 dagen.',forbidden:'Je kunt alleen je eigen reservering annuleren.',unknown:'De bevestiging is nog niet binnen.',saved:'Reservering bevestigd.',cancelled:'Reservering geannuleerd.',alreadyCancelled:'Deze reservering was al geannuleerd.',editEnded:'Deze reservering is geannuleerd, gewijzigd of afgelopen. Bekijk het overzicht.',today:'vandaag',tomorrow:'morgen',next:'Volgend tijdslot',active:'Gereserveerd tot',reserved:'Gereserveerd',min:'min',open:'Toestel openen',own:'Jouw tijdslot',ownSaved:'Reservering bevestigd',ownChanged:'Tijdslot gewijzigd',ownChange:'Tijdslot wijzigen',ownCancel:'Annuleren',nextDay:'eindigt de volgende dag',moveTo:'Verplaatsen naar',moving:'Je hebt al een tijdslot {slot}. Door te bevestigen verplaats je het naar het gekozen tijdstip.',running:'De machine draait nu. De eindtijd is nog niet bekend.',openDetails:'Details openen',reserveSlot:'Reserveer een tijdslot',reserveHint:'Kies een beschikbaar tijdslot binnen de komende 7 dagen.'}
 };
 function el(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n;}
 function uuid(){if(globalThis.crypto?.randomUUID)return crypto.randomUUID();const b=crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;const h=[...b].map(v=>v.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);}
 const problem=(status)=>Object.assign(new Error('Reservation request failed'),{status});
 function httpAdapter(selected){
  async function call(body,machine=selected){let response;try{response=await fetch('/api/reservations'+(!body&&machine?'?machine='+encodeURIComponent(machine):''),{method:body?'POST':'GET',headers:{'X-Praonica':'1',...(body?{'Content-Type':'application/json'}:{})},cache:'no-store',signal:AbortSignal.timeout(8000),...(body?{body:JSON.stringify(body)}:{})});}catch{throw problem(0);}
   if(!response.ok)throw problem(response.status);try{return await response.json();}catch{throw problem(0);}}
  return {read:machine=>call(undefined,machine),write:body=>call(body)};
 }
 function demoAdapter(getDevices,selected){
  const key='praonica.demo.reservations.v1';
  const locked=fn=>globalThis.navigator?.locks? navigator.locks.request(key,fn):Promise.resolve().then(fn);
  function readStore(){const raw=localStorage.getItem(key);if(raw){const v=JSON.parse(raw);if(v.version!==1||!Array.isArray(v.bookings)||v.bookings.length>3000)throw problem(503);return v.bookings.map(r=>({...C.booking(r),...(r.replaces_id?{replaces_id:r.replaces_id}:{})}));}
   const ids=getDevices().map(d=>d.id);const stamp=Math.ceil((Date.now()/1000+7200)/C.STEP)*C.STEP;
   const candidates=[ids.find(id=>id.includes('washer-2')),ids.find(id=>id.includes('dryer-1'))].filter(Boolean);
   return candidates.map((id,i)=>({id:'20000000-0000-4000-8000-'+String(i+1).padStart(12,'0'),machine_id:id,starts_at:stamp+i*3600,ends_at:stamp+(i+1)*3600,is_mine:false,cancelled:false}));
  }
  function save(rows){localStorage.setItem(key,JSON.stringify({version:1,bookings:rows}));}
  return {
   read:(machine=selected)=>locked(()=>{const now=Date.now()/1000;const ids=new Set(getDevices().map(d=>d.id));const rows=readStore().filter(r=>r.ends_at>now&&ids.has(r.machine_id));save(rows);const active=rows.filter(r=>!r.cancelled);const next=[];for(const id of ids){const first=active.filter(r=>r.machine_id===id).sort((a,b)=>a.starts_at-b.starts_at)[0];if(first)next.push(first);}
    return {schema_version:1,server_at:now,window_end:now+C.WINDOW,timezone:C.TZ,reservations:active.filter(r=>r.machine_id===machine),mine:active.filter(r=>r.is_mine),next};}),
   write:body=>locked(()=>{if(!C.validRequest(body)||!getDevices().some(d=>d.id===body.machine_id))throw problem(400);const now=Date.now()/1000;const rows=readStore();let r;let status='accepted';
    if(body.operation==='cancel'){r=rows.find(r=>r.id===body.reservation_id&&r.machine_id===body.machine_id);if(!r)throw problem(404);if(!r.is_mine)throw problem(403);if(r.cancelled)status='duplicate';r.cancelled=true;}
    else{r=rows.find(r=>r.id===body.request_id);if(r){if(!r.is_mine||r.machine_id!==body.machine_id||r.starts_at!==body.starts_at||r.ends_at!==body.ends_at||(r.replaces_id||null)!==(body.reservation_id||null))throw problem(409);status='duplicate';}
     else{let old=null;if(body.operation==='reschedule'){old=rows.find(r=>r.id===body.reservation_id&&r.machine_id===body.machine_id);if(!old)throw problem(404);if(!old.is_mine)throw problem(403);if(old.cancelled||old.starts_at<=now)throw problem(409);}
     if(body.starts_at<=now||body.ends_at>now+C.WINDOW)throw problem(400);const current=rows.filter(r=>r.machine_id===body.machine_id&&!r.cancelled&&r.ends_at>now&&r.id!==old?.id);if(current.some(r=>r.is_mine)||current.some(r=>C.overlaps(r,body)))throw problem(409);r={id:body.request_id,machine_id:body.machine_id,starts_at:body.starts_at,ends_at:body.ends_at,is_mine:true,cancelled:false};if(old){old.cancelled=true;r.replaces_id=old.id;}rows.push(r);}}
    save(rows);return {status,server_at:now,reservation:{...r}};})
  };
 }
 function mount({root,selectedMachine=null,getDevices,blockedUntil=()=>null,runningUnknown=()=>false,language='hr',demo=false,enabled=true,adapter,onChange,confirmAction=message=>globalThis.confirm(message)}={}){
  if(!root||!enabled)return null;
  const lang=Object.hasOwn(COPY,language)?language:'hr';const l=COPY[lang];const locale={hr:'hr-HR',en:'en-GB',fr:'fr-BE',nl:'nl-BE'}[lang];
  const wording = {
   hr:['Završava drugi dan','Datum završetka','Otkazati ovaj termin?','Zadrži termin','Otkaži termin'],
   en:['Ends on another day','End date','Cancel this booking?','Keep booking','Cancel booking'],
   fr:['Se termine un autre jour','Date de fin','Annuler cette réservation ?','Garder le créneau','Annuler le créneau'],
   nl:['Eindigt op een andere dag','Einddatum','Deze reservering annuleren?','Reservatie behouden','Reservatie annuleren']
  };
  const [anotherDayLabel,endDateLabel,cancelQuestion,keepBooking,cancelSlot]=wording[lang];
  const dayKeyFormat=new Intl.DateTimeFormat('en-CA',{timeZone:C.TZ,year:'numeric',month:'2-digit',day:'2-digit'});
  const timeFormat=new Intl.DateTimeFormat(locale,{timeZone:C.TZ,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const dayFormat=new Intl.DateTimeFormat(locale,{timeZone:C.TZ,weekday:'short',day:'numeric',month:'short'});
  const dayKey=t=>dayKeyFormat.format(new Date(t*1000));
  const shortTime=t=>timeFormat.format(new Date(t*1000));
  const zoneTime=new Intl.DateTimeFormat(locale,{timeZone:C.TZ,hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'shortOffset'});
  function time(t){
   // During the autumn clock change both occurrences of a wall time can be booked.
   const label=shortTime(t);
   if(shortTime(t-3600)===label||shortTime(t+3600)===label)return zoneTime.format(new Date(t*1000));
   return label;
  }
  let data=null,dataMachine=null,arrival=0,failed=false,loading=false,busy=false,pending=null,selectedDay='',selectedStart=0,selectedEnd=0,preferredLength=3600,notice='',formError='',editing=null,moving=false,ownState=null,announce=false,formMachine=selectedMachine;
  const api=adapter||(demo?demoAdapter(getDevices,selectedMachine):httpAdapter(selectedMachine));
  const now=()=>data?data.server_at+Math.max(0,(performance.now()-arrival)/1000):Date.now()/1000;
  let loadGeneration=0, refreshPending=false;
  const fresh=()=>!!data&&!failed&&!refreshPending&&(performance.now()-arrival)<60000;
  const names=id=>getDevices().find(d=>d.id===id)?.name||id;
  let firstSchedule=false;
  const tomorrowKey=()=>{const parts=dayKeyFormat.formatToParts(new Date(now()*1000));const part=k=>Number(parts.find(p=>p.type===k).value);return new Date(Date.UTC(part('year'),part('month')-1,part('day')+1)).toISOString().slice(0,10);};
  const when=t=>dayKey(t)===dayKey(now())?l.today:dayKey(t)===tomorrowKey()?l.tomorrow:dayFormat.format(new Date(t*1000));
  const slotText=r=>when(r.starts_at)+' · '+time(r.starts_at)+'–'+(dayKey(r.starts_at)!==dayKey(r.ends_at)?when(r.ends_at)+' ':'')+time(r.ends_at);
  function rangeText(s,e){
   const startDay=dayKey(s),endDay=dayKey(e);
   if(startDay===endDay)return time(s)+'–'+time(e);
   const adjacent=Date.parse(endDay)-Date.parse(startDay)===86400000;
   return adjacent?time(s)+'–'+time(e)+' ('+l.nextDay+')':time(s)+'–'+dayFormat.format(new Date(e*1000))+' '+time(e);
  }
  const cardText=r=>names(r.machine_id)+' · '+when(r.starts_at)+', '+time(r.starts_at)+'–'+(dayKey(r.starts_at)!==dayKey(r.ends_at)?when(r.ends_at)+' ':'')+time(r.ends_at);
  function settle(r,kind,replaces=null){if(r.cancelled){notice=l.alreadyCancelled;return;}if(data&&!data.mine.some(x=>x.id===r.id))data={...data,mine:[...data.mine.filter(x=>x.id!==replaces),r]};if(selectedMachine&&r.machine_id===selectedMachine){ownState={id:r.id,kind};announce=true;notice='';}else notice=l[kind];}
  root.className='booking-section';root.hidden=false;
  const header=el('div','booking-heading');header.append(el('h2','',l.title));
  // Card redesign (Codex 5.12.2026.): the machine card may move this one button (and its hint) next to
  // "Ja koristim ovaj stroj"; it keeps this handler and visibility, so there is never a second button.
  const reserve=el('button','booking-primary',l.reserveSlot);reserve.type='button';reserve.hidden=!selectedMachine;header.append(reserve);
  const reserveHint=el('p','booking-reserve-hint',l.reserveHint);reserveHint.hidden=reserve.hidden;
  const info=el('p','booking-info',demo?l.demo:l.window);
  const feedback=el('p','booking-feedback');feedback.setAttribute('role','status');
  const reload=el('button','booking-link',l.refresh);reload.type='button';reload.hidden=true;
  const nextText=el('p','booking-next');nextText.hidden=!selectedMachine;
  const ownBox=el('section','booking-own');ownBox.hidden=true;ownBox.setAttribute('aria-labelledby','booking-own-title');const ownTitle=el('h3','booking-own-title');ownTitle.id='booking-own-title';const ownText=el('p','booking-own-text');const ownLive=el('p','booking-sr');ownLive.setAttribute('role','status');ownLive.setAttribute('aria-live','polite');const ownChange=el('button','booking-link',l.ownChange);ownChange.type='button';const ownCancel=el('button','booking-link',l.ownCancel);ownCancel.type='button';const ownSep=el('span','booking-sep','·');ownSep.setAttribute('aria-hidden','true');const ownActions=el('div','booking-own-actions');ownActions.append(ownChange,ownSep,ownCancel);ownBox.append(ownTitle,ownText,ownActions);let ownRow=null;
  ownChange.addEventListener('click',()=>{if(ownRow)openForm(ownRow);});ownCancel.addEventListener('click',()=>{if(ownRow)cancelBooking(ownRow);});
  const mine=el('details','booking-mine');const summary=el('summary','',l.mine);const list=el('div','booking-list');mine.append(summary,list);
  mine.open=!!root.closest?.('[data-screen="reservations"]');
  const empty=el('p','booking-empty',l.empty);list.append(empty);const myRefs=new Map();
  root.append(header,ownBox,ownLive,info,nextText,feedback,reload,mine);
  const dialog=el('dialog','booking-dialog');dialog.setAttribute('aria-labelledby','booking-dialog-title');
  const dialogHead=el('div','booking-dialog-head');const title=el('h2');title.id='booking-dialog-title';const close=el('button','booking-close','×');close.type='button';close.setAttribute('aria-label',l.close);dialogHead.append(title,close);
  const form=el('form');const daysLabel=el('p','booking-field-title',l.date);const days=el('div','booking-days');days.setAttribute('role','group');days.setAttribute('aria-label',l.date);
  function timeField(label,select){
   const field=el('label','booking-field',label);
   select.required=true;select.setAttribute('aria-label',label);field.append(select);
   return field;
  }
  const start=el('select'),end=el('select');
  const fields=el('div','booking-fields');fields.append(timeField(l.from,start),timeField(l.to,end));
  const endDateOptions=el('div','booking-end-options');
  const otherDay=el('input');otherDay.type='checkbox';
  const otherDayLabel=el('label','booking-other-day');otherDayLabel.append(otherDay,el('span','',anotherDayLabel));
  const endDate=el('select');
  const endDateField=timeField(endDateLabel,endDate);
  endDateOptions.append(otherDayLabel,endDateField);
  const endsByDay=new Map();
  const preview=el('p','booking-next');preview.setAttribute('aria-live','polite');
  // Someone is using the machine now and no end is known: a slot can still be accepted, so say so.
  const runningNote=el('p','booking-info booking-running',l.running);runningNote.hidden=true;
  const warning=el('p','booking-warning');warning.setAttribute('role','status');
  const submit=el('button','booking-primary',l.confirm);submit.type='submit';
  form.append(el('p','booking-info',l.window),daysLabel,days,fields,endDateOptions,preview,el('p','booking-info',l.rule),el('p','booking-info',l.separate),runningNote,warning,submit);
  dialog.append(dialogHead,form);document.body.append(dialog);
  function badge(){const box=el('span','tile-booking');box.setAttribute('aria-hidden','true');const top=el('span','tile-booking-top');
   const ns='http://www.w3.org/2000/svg';const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 16 16');svg.setAttribute('class','tile-booking-clock');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
   const ring=document.createElementNS(ns,'circle');ring.setAttribute('cx','8');ring.setAttribute('cy','8');ring.setAttribute('r','6.5');const hand=document.createElementNS(ns,'path');hand.setAttribute('d','M8 4.5V8l2.6 2');svg.append(ring,hand);
   box.name=el('span','tile-booking-name');top.append(svg,el('span','tile-booking-r','R'),box.name);const slot=el('span','tile-booking-slot');box.day=el('span','tile-booking-day');box.range=el('span','tile-booking-range');slot.append(box.day,el('span','tile-booking-sep',' · '),box.range);box.append(top,slot);return box;}
  const tileRefs=new Map();let daySignature='';const dayButtons=new Map();
  function repaint(){
   // Only the note follows live machine state while the form is open; the slot list is not rebuilt here.
   runningNote.hidden=!runningUnknown(formMachine);
   const valid=fresh();reserve.disabled=busy||!getDevices().some(d=>d.id===selectedMachine);
   reload.hidden=!failed&&fresh();reload.disabled=loading||busy;
   if(!pending&&!busy)feedback.textContent=failed?l.unavailable:loading&&!data?l.loading:notice;
   if(data){
    ownRow=selectedMachine?data.mine.filter(r=>r.machine_id===selectedMachine&&r.ends_at>now()).sort((a,b)=>a.starts_at-b.starts_at)[0]||null:null;ownBox.hidden=!ownRow;reserve.hidden=!selectedMachine||!!ownRow;reserveHint.hidden=reserve.hidden;
    if(ownState&&ownState.id!==ownRow?.id&&!announce)ownState=null;
    if(ownRow){const done=ownState?.id===ownRow.id;ownTitle.textContent=done?'✓ '+(ownState.kind==='changed'?l.ownChanged:l.ownSaved):l.own;ownText.textContent=cardText(ownRow);ownBox.classList?.toggle('booking-own-done',done);
     if(done&&announce){announce=false;const said=(ownState.kind==='changed'?l.ownChanged:l.ownSaved)+': '+cardText(ownRow);ownLive.textContent='';setTimeout(()=>{ownLive.textContent=said;setTimeout(()=>{if(ownLive.textContent===said)ownLive.textContent='';},10000);},150);
      const calm=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;setTimeout(()=>{const target=ownChange.disabled?ownCancel:ownChange;const active=document.activeElement;if(!dialog.open&&!ownBox.hidden&&(!active||active===document.body||active===reserve||dialog.contains?.(active)))target.focus?.({preventScroll:true});ownBox.scrollIntoView?.({block:'nearest',behavior:calm?'auto':'smooth'});},0);}ownChange.setAttribute('aria-label',l.ownChange+' · '+names(ownRow.machine_id)+' · '+slotText(ownRow));ownCancel.setAttribute('aria-label',l.ownCancel+' · '+names(ownRow.machine_id)+' · '+slotText(ownRow));ownChange.disabled=busy||!valid||ownRow.starts_at<=now();ownCancel.disabled=busy||!!pending||!valid;}
    const next=(dataMachine===selectedMachine?data.reservations:data.next).filter(r=>r.machine_id===selectedMachine&&r.ends_at>now()&&r.id!==ownRow?.id).sort((a,b)=>a.starts_at-b.starts_at)[0];nextText.textContent=next?l.next+': '+slotText(next):'';nextText.hidden=!next||!selectedMachine;
    const mineRows=data.mine.filter(r=>r.ends_at>now());summary.textContent=l.mine+(mineRows.length?' · '+mineRows.length:'');empty.hidden=mineRows.length>0;
    const ids=new Set(mineRows.map(r=>r.id));for(const [id,refs]of myRefs)if(!ids.has(id)){refs.item.remove();myRefs.delete(id);}
    for(const r of mineRows){let refs=myRefs.get(r.id);if(!refs){const item=el('article','booking-item');const text=el('div');const name=el('a','booking-appliance');name.href='?machine='+encodeURIComponent(r.machine_id);const date=el('p');text.append(name,date);const edit=el('button','booking-link',l.edit);edit.type='button';edit.addEventListener('click',()=>openForm(r));const cancel=el('button','booking-link',l.cancel);cancel.type='button';cancel.addEventListener('click',()=>cancelBooking(r));const actions=el('div','booking-actions');actions.append(edit,cancel);item.append(text,actions);list.append(item);refs={item,name,date,edit,cancel};myRefs.set(r.id,refs);}refs.name.textContent=names(r.machine_id);refs.date.textContent=slotText(r);refs.cancel.disabled=busy||!!pending||!valid;refs.edit.disabled=busy||!valid||r.starts_at<=now();}
   }
   for(const link of document.querySelectorAll('.machine-tile[data-machine-id]')){
    const id=link.getAttribute('data-machine-id');let text=tileRefs.get(link);const r=valid?data.next.find(r=>r.machine_id===id&&r.ends_at>now()):null;
    // Gordan 4.12.2026.: a separate blue badge (clock, R, "Rezervirano", then the full day and range) below
    // the machine state; it never replaces or recolours the state. The whole name and slot are in the label.
    if(r){if(!text){text=badge();link.append(text);tileRefs.set(link,text);}const day=when(r.starts_at),range=time(r.starts_at)+'–'+(dayKey(r.starts_at)!==dayKey(r.ends_at)?when(r.ends_at)+' ':'')+time(r.ends_at);
     const label=r.is_mine?l.own:l.reserved;text.name.textContent=label;
     text.day.textContent=day.charAt(0).toLocaleUpperCase(locale)+day.slice(1);text.range.textContent=range;text.range.className='tile-booking-range'+(dayKey(r.starts_at)===dayKey(r.ends_at)?' same-day':'');text.label=label+', '+day+' · '+range;text.hidden=false;}
    else if(text)text.hidden=true;
    const name=link.querySelector('.tile-name')?.textContent||id;const state=link.querySelector('.tile-state')?.textContent||'';
    const extra=['.tile-timer','.tile-hint','.tile-mine'].map(s=>link.querySelector(s)).filter(n=>n&&!n.hidden&&n.textContent).map(n=>n.textContent);
    link.setAttribute('aria-label',[name,state,...extra,...(r?[text.label]:[]),l.openDetails].join(' · '));
   }
  }
  function selectBooking(row){
   selectedStart=row?.starts_at||0;
   selectedEnd=row?.ends_at||0;
   selectedDay=row?dayKey(selectedStart):'';
   preferredLength=row?selectedEnd-selectedStart:3600;
   // An older booking longer than 4 hours keeps its start; a change offers ends within the new limit.
   if(row&&preferredLength>C.MAX_DURATION){selectedEnd=0;preferredLength=C.MAX_DURATION;}
  }
  function timeOption(value,label,disabled=false){
   const option=el('option','',label);
   option.value=String(value);option.disabled=disabled;
   return option;
  }
  function paintForm(){
   if(!dialog.open)return;
   const valid=fresh()&&dataMachine===formMachine;
   // Codex 7.12./11.12.: the booking being changed was cancelled or replaced elsewhere: close the form
   // instead of silently turning it into a new reservation; a new booking starts with a new choice.
   if(valid&&editing&&!pending&&!data.mine.some(r=>r.id===editing.id)){
    notice=l.editEnded;
    dialog.close();
    repaint();
    return;
   }
   if(valid&&firstSchedule&&!pending){
    firstSchedule=false;
    if(!editing){
     const mineHere=data.mine.find(r=>r.machine_id===formMachine&&r.starts_at>now());
     if(mineHere){editing=mineHere;moving=true;selectBooking(mineHere);}
    }
   }
   title.textContent=(editing?l.edit:l.reserve)+' · '+names(formMachine);
   const own=data?.mine.some(r=>r.machine_id===formMachine&&r.id!==editing?.id&&r.ends_at>now());
   const stamp=now(),limit=data?.window_end??stamp+C.WINDOW;
   const held=blockedUntil(formMachine);
   const others=(data?.reservations||[]).filter(r=>r.machine_id===formMachine&&r.id!==editing?.id).sort((a,b)=>a.starts_at-b.starts_at);
   function latestEnd(t){
    if(t<=stamp||(Number.isFinite(held)&&t<held))return 0;
    const next=others.find(r=>r.ends_at>t);
    return next?Math.min(next.starts_at,limit):limit;
   }
   const groups=new Map();
   for(let t=(Math.floor(stamp/C.STEP)+1)*C.STEP;t+C.MIN_DURATION<=limit;t+=C.STEP){
    const day=dayKey(t);
    if(!groups.has(day))groups.set(day,[]);
    groups.get(day).push(t);
   }
   if(!selectedDay)selectedDay=groups.keys().next().value||'';
   const signature=[...groups.keys()].join('|');
   if(signature!==daySignature){
    days.replaceChildren();dayButtons.clear();
    for(const [key,values]of groups){
     const button=el('button','booking-day',dayFormat.format(new Date(values[0]*1000)));
     button.type='button';
     button.addEventListener('click',()=>{selectedDay=key;selectedStart=selectedEnd=0;formError='';paintForm();});
     days.append(button);dayButtons.set(key,button);
    }
    daySignature=signature;
   }
   for(const [key,button]of dayButtons){button.setAttribute('aria-pressed',String(key===selectedDay));button.disabled=busy||!!pending||!!own;}
   const starts=(groups.get(selectedDay)||[]).map(t=>{
    const blocked=t+C.MIN_DURATION>latestEnd(t);
    return timeOption(t,time(t)+(blocked?' · '+l.busy:''),blocked);
   });
   if(!selectedStart&&valid)selectedStart=Number(starts.find(o=>!o.disabled)?.value)||0;
   // A concurrent booking or clock tick must never silently replace the chosen interval.
   if(selectedStart&&!starts.some(o=>Number(o.value)===selectedStart))starts.push(timeOption(selectedStart,time(selectedStart),true));
   start.replaceChildren(...starts);start.value=selectedStart?String(selectedStart):'';
   // Ends stop at the first other booking and at most 4 hours after the start (Gordan 7.12.2026.).
   const last=selectedStart?Math.min(Math.floor(latestEnd(selectedStart)/C.STEP)*C.STEP,selectedStart+C.MAX_DURATION):0;
   const first=selectedStart+C.MIN_DURATION;
   endsByDay.clear();
   for(let stamp=first;stamp<=last;stamp+=C.STEP){
    const key=dayKey(stamp);
    if(!endsByDay.has(key))endsByDay.set(key,[]);
    endsByDay.get(key).push(stamp);
   }
   if(!selectedEnd&&valid&&first<=last){
    const firstDay=endsByDay.values().next().value;
    selectedEnd=Math.min(selectedStart+preferredLength,firstDay[firstDay.length-1]);
   }
   const selectable=!!selectedStart&&selectedEnd>=first&&selectedEnd<=last&&C.requestTimes(selectedStart,selectedEnd);
   const chosenDay=selectedEnd?dayKey(selectedEnd):selectedDay;
   const dayOptions=[];
   for(const [key,times] of endsByDay) if(key!==selectedDay)
    dayOptions.push(timeOption(key,dayFormat.format(new Date(times[0]*1000))));
   if(selectedEnd&&chosenDay!==selectedDay&&!endsByDay.has(chosenDay))
    dayOptions.push(timeOption(chosenDay,dayFormat.format(new Date(selectedEnd*1000)),true));
   otherDay.checked=chosenDay!==selectedDay;
   endDateOptions.hidden=!dayOptions.length;
   endDateField.hidden=!otherDay.checked;
   endDate.replaceChildren(...dayOptions);endDate.value=chosenDay;
   const ends=(endsByDay.get(chosenDay)||[]).map(stamp=>timeOption(stamp,time(stamp)));
   if(selectedEnd&&!selectable)ends.push(timeOption(selectedEnd,time(selectedEnd)+' · '+l.busy,true));
   end.replaceChildren(...ends);end.value=selectedEnd?String(selectedEnd):'';
   preview.textContent=selectedStart&&selectedEnd?slotText({starts_at:selectedStart,ends_at:selectedEnd}):'';
   runningNote.hidden=!runningUnknown(formMachine);
   start.disabled=busy||!!pending||!valid||!!own;
   end.disabled=start.disabled||first>last;
   otherDay.disabled=start.disabled||!endsByDay.has(selectedDay)||!dayOptions.length;
   endDate.disabled=end.disabled||endDateField.hidden;
   submit.textContent=busy?l.saving:pending?l.retry:selectable?(editing?l.moveTo:l.reserve)+' '+rangeText(selectedStart,selectedEnd):editing?l.editConfirm:l.confirm;
   submit.disabled=busy||!valid||!!own||!selectable;
   if(pending){submit.disabled=busy;warning.textContent=busy?l.saving:l.unknown;}
   else warning.textContent=formError||(!valid?(failed?l.unavailable:l.loading):own?l.limit:!selectable?(selectedEnd?l.conflict:l.none):moving?l.moving.replace('{slot}',slotText(editing)):editing?l.keep:'');
  }
  function restoreSelectedMachine(){if(!dialog.open&&!pending){formMachine=selectedMachine;editing=null;moving=false;}}
  async function load(){
   if(loading)return;
   const generation=loadGeneration;
   loading=true;repaint();
   try{const requestedMachine=formMachine;const value=C.publicRead(await api.read(requestedMachine));
    if(generation!==loadGeneration)return;
    data=value;dataMachine=requestedMachine;arrival=performance.now();failed=false;
    if(pending&&data.mine.some(r=>r.id===pending.request_id)){settle(data.mine.find(r=>r.id===pending.request_id),pending.operation==='reschedule'?'changed':'saved');pending=null;editing=null;formError='';if(dialog.open)dialog.close();}}
   catch{if(generation===loadGeneration)failed=true;}
   finally{
    const superseded=generation!==loadGeneration;
    loading=false;
    if(!superseded)refreshPending=false;
    restoreSelectedMachine();
    if(superseded||(!failed&&dataMachine!==formMachine))load();
    repaint();paintForm();onChange?.();
   }
  }
  function refreshAfterReturn(){
   loadGeneration+=1;
   refreshPending=true;
   failed=false;
   if(loading){repaint();paintForm();}
   else load();
  }
  const message=e=>e.status===409?l.conflict:e.status===400?l.invalid:e.status===403?l.forbidden:l.unavailable;
  async function send(body){
   let last;for(let attempt=0;attempt<2;attempt++){try{return await api.write(body);}catch(e){last=e;if(e.status>=400&&e.status<500)throw e;}}throw last;
  }
  async function reserveBooking(event){
   event.preventDefault();if(!dialog.open||busy||(!pending&&(!fresh()||dataMachine!==formMachine)))return;
   if(!pending){paintForm();if(!dialog.open||submit.disabled)return;const body={operation:'reserve',machine_id:formMachine,...(editing?{operation:'reschedule',reservation_id:editing.id}:{}),request_id:uuid(),starts_at:selectedStart,ends_at:selectedEnd};if(!C.validRequest(body)){warning.textContent=l.invalid;return;}pending=body;}
   busy=true;repaint();paintForm();
   try{const result=await send(pending);const r=C.booking(result.reservation);if(r.id!==pending.request_id||!r.is_mine||r.machine_id!==formMachine||r.starts_at!==pending.starts_at||r.ends_at!==pending.ends_at)throw problem(0);settle(r,pending.operation==='reschedule'?'changed':'saved',pending.reservation_id||null);pending=null;editing=null;formError='';dialog.close();}
   catch(e){if(e.status>=400&&e.status<500){pending=null;formError=message(e);}else warning.textContent=l.unknown;}
   finally{busy=false;await load();repaint();paintForm();}
  }
  async function cancelBooking(r){
   if(busy||pending||!fresh())return;
   const date=dayFormat.format(new Date(r.starts_at*1000));
   const prompt=cancelQuestion+'\n'+names(r.machine_id)+' · '+date+' · '+rangeText(r.starts_at,r.ends_at);
   if(!await confirmAction(prompt,{backLabel:keepBooking,okLabel:cancelSlot}))return;
   const stillMine=data?.mine.some(item=>item.id===r.id&&item.machine_id===r.machine_id&&
    item.starts_at===r.starts_at&&item.ends_at===r.ends_at&&item.ends_at>now()&&!item.cancelled);
   if(busy||pending||!fresh()||!stillMine){await load();return;}
   busy=true;repaint();
   try{
    const result=await send({operation:'cancel',machine_id:r.machine_id,reservation_id:r.id});
    const item=C.booking(result.reservation);
    if(item.id!==r.id||item.machine_id!==r.machine_id||!item.is_mine||!item.cancelled)throw problem(0);
    notice=l.cancelled;
   }catch(e){notice=message(e);}finally{busy=false;await load();}
  }
  function openForm(r=null, machine=selectedMachine){
   if(dialog.open||busy)return;
   if(!pending){
    editing=r;moving=false;formMachine=r?r.machine_id:machine;
    selectBooking(r);firstSchedule=true;formError='';daySignature='';
   }
   dialog.showModal();paintForm();load();
  }
  reserve.addEventListener('click',()=>openForm());
  dialog.addEventListener('close',()=>{restoreSelectedMachine();load();});
  close.addEventListener('click',()=>dialog.close());form.addEventListener('submit',reserveBooking);
  start.addEventListener('change',()=>{selectedStart=Number(start.value);selectedEnd=0;formError='';paintForm();});
  end.addEventListener('change',()=>{selectedEnd=Number(end.value);preferredLength=selectedEnd-selectedStart;formError='';paintForm();});
  function chooseEndDay(key){
   const choices=endsByDay.get(key);
   if(!choices?.length)return;
   const priorTime=shortTime(selectedEnd);
   selectedEnd=choices.find(stamp=>shortTime(stamp)===priorTime)??choices[0];
   preferredLength=selectedEnd-selectedStart;
   formError='';paintForm();
  }
  otherDay.addEventListener('change',()=>chooseEndDay(otherDay.checked?[...endsByDay.keys()].find(key=>key!==selectedDay):selectedDay));
  endDate.addEventListener('change',()=>chooseEndDay(endDate.value));
  reload.addEventListener('click',load);
  load();const interval=setInterval(()=>{if(!busy)load();},30000);
  return {update:repaint,refresh:load,refreshAfterReturn,reserveButton:reserve,reserveHint,
   placeMessages(detail){
    const container=detail||root;
    if(ownBox.parentElement===container)return;
    const messages=[ownBox,ownLive,nextText,feedback,reload];
    if(detail)detail.append(...messages);
    else mine.before(...messages);
   },
   openFor(id){openForm(null,id);},
   selectMachine(id){
    if(selectedMachine===id)return;
    selectedMachine=id;ownState=null;announce=false;
    if(!dialog.open&&!pending){formMachine=id;editing=null;moving=false;load();}
    repaint();
   },
   upcoming(id){
   if(!fresh()||dataMachine!==id)return {known:false,loading:loading&&!failed};
   const at=now();const r=data.reservations.filter(r=>r.machine_id===id&&!r.is_mine&&r.starts_at>at).sort((a,b)=>a.starts_at-b.starts_at)[0];
   return {known:true,reservation:r?{...r}:null,seconds_until:r?r.starts_at-at:null};
  },current(id){const r=fresh()?data.next.find(r=>r.machine_id===id):null;return r&&r.starts_at<=now()&&r.ends_at>now()?r:null;},destroy(){clearInterval(interval);dialog.remove();reserve.remove();reserveHint.remove();}};
 }
 globalThis.LaundryBookings=Object.freeze({mount,demoAdapter,httpAdapter});
})();
