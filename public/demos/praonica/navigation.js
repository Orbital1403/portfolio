'use strict';
// Shared presentation policy for the private app and the public simulation.
(() => {
  const COPY = {
    hr: {washer:'Perilice',dryer:'Sušilice',other:'Ostali uređaji',available:'Slobodno',busy:'Zauzeto',
      waiting:'Čeka preuzimanje',waitingLong:'Čeka preuzimanje više od 2 h',unknown:'Nepoznato',confirmed:'Preuzimanje potvrđeno',
      confirmRule:'Slobodno = potvrđeno preuzimanje uz svježe stanje.',details:'Otvori detalje',empty:'Nema prijavljenih uređaja.',
      meterRule:'Slobodno = potvrđeno preuzimanje nakon zadnjeg rada i svježe očitanje mirovanja.',usage:'Aktivna prijava',
      estimate:'Procjena iz potrošnje',stale:'Očitanje je zastarjelo',unavailable:'Očitanje nije dostupno',mine:'Tvoja prijava',legendTitle:'Što znače stanja?',unreported:'korištenje nije prijavljeno',
      measured:'Stroj radi (izmjereno)',since:'od {time}',sinceYesterday:'od jučer u {time}',sinceDay:'od {day} u {time}',
      lost:'veza s mjeračem je prekinuta', starting:'Potvrđujem početak ciklusa…', refreshing:'Osvježavam stanje…', interrupted:'Mjerenje je prekinuto. Zadnje poznato stanje: Zauzeto.',gap:'mjerenje je bilo prekinuto',endUnknown:'kraj nepoznat (mjerenje je bilo prekinuto)',drawing:'mjerač bilježi potrošnju',unconfirmed:'Stroj je radio. Kraj još nije potvrđen.',gapUnknown:'Mjerenje je bilo prekinuto. Potvrdi da je bubanj prazan.',
      washingFor:'Pranje: {d}',dryingFor:'Sušenje: {d}',waitingFor:'Čeka: {d}',minutes:'{m}\u00a0min',hours:'{h}\u00a0h\u00a0{m}\u00a0min'},
    en: {washer:'Washers',dryer:'Dryers',other:'Other appliances',available:'Available',busy:'Occupied',
      waiting:'Awaiting collection',waitingLong:'Awaiting collection for over 2 h',unknown:'Unknown',confirmed:'Collection confirmed',
      confirmRule:'Available = collection confirmed and appliance status is current.',details:'Open details',empty:'No appliances registered.',
      meterRule:'Available = collection confirmed after the last run and a fresh idle reading.',usage:'Active usage',
      estimate:'Power-based estimate',stale:'Reading is out of date',unavailable:'Reading unavailable',mine:'Your usage',legendTitle:'What do the states mean?',unreported:'use not checked in',
      measured:'Running (measured)',since:'since {time}',sinceYesterday:'since yesterday at {time}',sinceDay:'since {day} at {time}',
      lost:'connection to the meter is lost', starting:'Confirming the start of the cycle…', refreshing:'Refreshing status…', interrupted:'Measurements interrupted. Last known status: Occupied.',gap:'measurement was interrupted',endUnknown:'end unknown (measurement was interrupted)',drawing:'the meter shows power use',unconfirmed:'The machine ran. Its end is not confirmed yet.',gapUnknown:'Measurement was interrupted. Confirm that the drum is empty.',
      washingFor:'Washing: {d}',dryingFor:'Drying: {d}',waitingFor:'Waiting: {d}',minutes:'{m}\u00a0min',hours:'{h}\u00a0h\u00a0{m}\u00a0min'},
    fr: {washer:'Lave-linge',dryer:'Sèche-linge',other:'Autres appareils',available:'Libre',busy:'Occupé',
      waiting:'Linge à récupérer',waitingLong:'Linge à récupérer depuis plus de 2 h',unknown:'Inconnu',confirmed:'Récupération confirmée',
      confirmRule:'Libre = récupération confirmée et état de l’appareil à jour.',details:'Ouvrir les détails',empty:'Aucun appareil enregistré.',
      meterRule:'Libre = récupération confirmée après la dernière utilisation et mesure récente au repos.',usage:'Utilisation signalée',
      estimate:'Estimation d’après la consommation',stale:'Mesure périmée',unavailable:'Mesure indisponible',mine:'Votre utilisation',legendTitle:'Que signifient les états ?',unreported:'utilisation non signalée',
      measured:'En marche (mesuré)',since:'depuis {time}',sinceYesterday:'depuis hier à {time}',sinceDay:'depuis {day} à {time}',
      lost:'connexion avec le compteur interrompue', starting:'Confirmation du début du cycle…', refreshing:'Actualisation de l’état…', interrupted:'Mesure interrompue. Dernier état connu : Occupé.',gap:'la mesure a été interrompue',endUnknown:'fin inconnue (la mesure a été interrompue)',drawing:'le compteur enregistre une consommation',unconfirmed:'La machine a fonctionné. La fin n’est pas encore confirmée.',gapUnknown:'La mesure a été interrompue. Confirmez que le tambour est vide.',
      washingFor:'Lavage\u00a0: {d}',dryingFor:'Séchage\u00a0: {d}',waitingFor:'En attente\u00a0: {d}',minutes:'{m}\u00a0min',hours:'{h}\u00a0h\u00a0{m}\u00a0min'},
    nl: {washer:'Wasmachines',dryer:'Droogkasten',other:'Andere toestellen',available:'Vrij',busy:'Bezet',
      waiting:'Wacht op ophalen',waitingLong:'Wacht al meer dan 2 u op ophalen',unknown:'Onbekend',confirmed:'Ophalen bevestigd',
      confirmRule:'Vrij = ophalen bevestigd en de status van het toestel is actueel.',details:'Details openen',empty:'Geen toestellen geregistreerd.',
      meterRule:'Vrij = ophalen bevestigd na het laatste gebruik en een recente meting in rust.',usage:'Gemeld gebruik',
      estimate:'Schatting op basis van verbruik',stale:'Meting is verouderd',unavailable:'Meting niet beschikbaar',mine:'Jouw gebruik',legendTitle:'Wat betekenen de statussen?',unreported:'gebruik niet gemeld',
      measured:'Bezig (gemeten)',since:'sinds {time}',sinceYesterday:'sinds gisteren om {time}',sinceDay:'sinds {day} om {time}',
      lost:'verbinding met de meter is verbroken', starting:'Start van de cyclus wordt bevestigd…', refreshing:'Status wordt vernieuwd…', interrupted:'Meting onderbroken. Laatst bekende status: Bezet.',gap:'de meting was onderbroken',endUnknown:'einde onbekend (de meting was onderbroken)',drawing:'de meter registreert verbruik',unconfirmed:'De machine heeft gedraaid. Het einde is nog niet bevestigd.',gapUnknown:'De meting was onderbroken. Bevestig dat de trommel leeg is.',
      washingFor:'Wassen: {d}',dryingFor:'Drogen: {d}',waitingFor:'Wacht: {d}',minutes:'{m}\u00a0min',hours:'{h}\u00a0u\u00a0{m}\u00a0min'}
  };
  // Shared with i18n.js: the private app may show four languages, the public demo hr/en.
  const LOCALES = {hr:'hr-HR', en:'en-GB', fr:'fr-BE', nl:'nl-BE'};
  const copyFor = language => COPY[Object.hasOwn(COPY, language) ? language : 'hr'];
  const busyStates = ['RUNNING','PAUSED','DELAYED_START'];
  const restStates = ['IDLE','OFF','READY_TO_START','END_OF_CYCLE'];
  const meterWork = ['RUNNING','DRYING','COOLING','PAUSED'];
  const finite = value => Number.isFinite(value) && value > 0;
  // Real power meters: the meter only estimates; a human usage record and confirmed collection
  // decide occupied/available. Green needs collection (database clock) after the last received
  // work and after the start of the unbroken history tail; a missing record is never proof of no work.
  // Sustained load from the server (load_since: 3 samples over 30 s). A dryer without heating (< 200 W) counts
  // only after 1 min of MEASURED load, like the database opens its cycle (zaključano pravilo, 8.12.; Codex
  // 11.12.2026.: the card was red after 30 s). The minute is measured between the receipt of the run's first
  // sample (load_since) and the latest receipt (received_at), both on the database clock; the display clock
  // passing a minute without a new reading proves nothing (Codex 11.12.2026., runda 2). The dryer's fast start
  // after a confirmed empty drum is separate (starting).
  function sustained(device) {
    if (!finite(device.load_since)) return false;
    if (device.kind !== 'dryer' || device.power_w >= 200) return true;
    return finite(device.received_at) && device.received_at - device.load_since >= 60;
  }
  function classifyMeter(device, {fresh, age, usage, pending, l, recordEnd=false}) {
    // recordEnd: the persistent cycle record exists (202612030005); it decides work and end, not the 4 h estimate.
    const estimate = fresh ? device.estimate : null;
    const time = key => finite(device[key]) ? device[key] : null;
    const lastRun = time('last_run_at'), lastEnd = time('last_end_at'), since = time('run_known_since');
    const mine = usage?.active === true && usage.is_mine === true ? l.mine : '';
    const quiet = fresh && Number.isFinite(device.power_w) && device.power_w < 20;
    // Sustained load from the server (load_since): occupied even when the phase is unknown (dryer
    // without heat). It never feeds the end or green.
    const loaded = fresh && Number.isFinite(device.power_w) && device.power_w >= 20 && sustained(device);
    const limit = Number.isFinite(device.stale_after_seconds) ? device.stale_after_seconds : 180;
    const expired = Number.isFinite(age) && age > limit;
    let key = 'unknown', reason = fresh ? '' : expired ? l.stale : l.unavailable;
    if (fresh && device.measurement_usable === false) reason = l.unavailable;
    // Awaiting collection only with an active usage record and an end decided by the server: a
    // work-to-end transition after the last work, in the unbroken tail. A DONE estimate alone is not an end.
    // With the persistent cycle record the end comes only from it (classifyCycle), never from the 4 h estimate.
    const ended = !recordEnd && quiet && ['DONE','ANTICREASE','IDLE','OFF'].includes(estimate) && lastEnd !== null && lastRun !== null &&
      since !== null && lastRun >= since && lastEnd >= lastRun;
    if (usage?.active === true) {
      const linked = ended && finite(usage.started_at) && lastRun >= usage.started_at;
      key = linked ? 'waiting' : 'busy';
      reason = linked ? l.estimate : l.usage;
    } else if ((!recordEnd && meterWork.includes(estimate)) || loaded) {
      key = 'busy'; reason = l.estimate;
    } else if (usage?.active === false) {
      const collected = !pending && usage.closure_kind !== 'owner_closed' && finite(usage.collected_at) ? usage.collected_at : null;
      const known = collected !== null && since !== null && collected >= since && (lastRun === null || collected >= lastRun);
      // Rest now: quiet reading whose current age (response age + time since) is within the 45 s bridge rhythm.
      // With the record (4.12.2026., grey only when something is not normal): any quiet fresh reading
      // (<= 180 s); the record already says no measured cycle runs or awaits pickup.
      const resting = recordEnd ? quiet && Number.isFinite(age) && age <= limit :
        ['IDLE','OFF','DONE'].includes(estimate) && quiet && Number.isFinite(age) && age <= 45;
      // Without an active usage record there is no awaiting state: only a confirmed collection is known.
      // Green speaks for itself (Gordan 5.12.2026.): no second "Preuzimanje potvrđeno" line.
      if (known && resting) { key = 'available'; reason = ''; }
    }
    return {key, label:l[key], hint:reason, mine};
  }
  // "od 18:00" / "od jučer u 18:00" / "od pon 1. 12. u 18:00", Brussels time like the reservations.
  function sinceText(at, now, language, l) {
    const zone = 'Europe/Brussels', locale = LOCALES[language] || 'hr-HR';
    const day = new Intl.DateTimeFormat('en-CA', {timeZone:zone, year:'numeric', month:'2-digit', day:'2-digit'});
    const time = new Intl.DateTimeFormat(locale, {timeZone:zone, hour:'2-digit', minute:'2-digit', hourCycle:'h23'}).format(new Date(at * 1000));
    const key = t => day.format(new Date(t * 1000));
    if (key(at) === key(now)) return l.since.replace('{time}', time);
    // Calendar yesterday in Brussels (also across a daylight-saving change).
    const [y, m, d] = key(now).split('-').map(Number);
    if (key(at) === new Date(Date.UTC(y, m - 1, d - 1)).toISOString().slice(0, 10)) return l.sinceYesterday.replace('{time}', time);
    const date = new Intl.DateTimeFormat(locale, {timeZone:zone, weekday:'short', day:'numeric', month:'numeric'}).format(new Date(at * 1000));
    return l.sinceDay.replace('{day}', date).replace('{time}', time);
  }
  // Run counter (Gordan 11.12.2026.): how long the measured cycle has been running ("Pranje: 23 min") or how long
  // its laundry has been waiting ("Čeka: 40 min"). Counted from the database's own times (cycle.started_at =
  // receipt of the run's first load sample, cycle.ended_at = measured end) to the caller's now (server time
  // plus the monotonic time since the response), never the phone clock. Only the measured run: the meter
  // knows power, not the programme phase, and the remaining time stays hidden (zaključano pravilo 3.12.).
  function durationText(seconds, l) {
    const minutes = Math.floor(Math.max(0, seconds) / 60);
    if (minutes < 60) return l.minutes.replace('{m}', String(minutes));
    return l.hours.replace('{h}', String(Math.floor(minutes / 60))).replace('{m}', String(minutes % 60).padStart(2, '0'));
  }
  function timerText(device, since, waiting, now, l) {
    if (!finite(since) || !Number.isFinite(now)) return '';
    const template = waiting ? l.waitingFor : device.kind === 'dryer' ? l.dryingFor : l.washingFor;
    return template.replace('{d}', durationText(now - since, l));
  }
  // Persistent measured cycle (database record, 202612030005). One definition of the end for the
  // card, the detail text and the pickup button. Green keeps the f8188f1 rule (classifyMeter).
  // Codex round 1: an ended, unconfirmed cycle stays yellow until it is confirmed or new sustained work
  // opens a new cycle; a later check-in, a pause estimate or short anti-crease tumbling do not hide it.
  function classifyCycle(device, options) {
    const {fresh, age, usage, l, now, language, verifying, counter} = options;
    // Codex 12.12.2026. (P3): until the database's usage answer for this cycle is here (none yet, expired, failed or
    // asked for an older cycle) the card makes no claim about a check-in; colour and counter stay.
    const useUnknown = usage == null || options.usageUnanswered === true;
    // Codex 12.12.2026. (design): after a break the reason the counter is missing comes first, then the check-in.
    const c = device.cycle;
    const mine = usage?.active === true && usage.is_mine === true ? l.mine : '';
    const confirmedByUsage = usage?.active === false && !options.pending && usage.closure_kind !== 'owner_closed' && finite(usage.collected_at) && finite(c.ended_at) && usage.collected_at >= c.ended_at &&
      !(finite(usage.started_at) && usage.started_at > c.ended_at);
    const awaiting = finite(c.ended_at) && c.collected_at === null && !c.superseded && !confirmedByUsage;
    const open = c.ended_at === null && c.collected_at === null && !c.superseded;
    const loaded = fresh && Number.isFinite(device.power_w) && device.power_w >= 20 && sustained(device);
    const drawing = fresh && Number.isFinite(device.power_w) && device.power_w >= 20;
    const limit = Number.isFinite(device.stale_after_seconds) ? device.stale_after_seconds : 180;
    if (awaiting) {
      // An uncertain end (measurement interrupted during the run) is shown as such, not as an exact time.
      const when = c.end_uncertain === true ? l.endUnknown : sinceText(c.ended_at, now, language, l);
      const note = verifying ? '' : !fresh || !(Number.isFinite(age) && age <= limit) ? l.lost :
        drawing ? l.drawing : c.gap_after_end ? l.gap : '';
      // The cycle id enables the confirmation only with a reading as fresh and quiet as the server requires.
      const ready = fresh && Number.isFinite(age) && age <= 45 && Number.isFinite(device.power_w) && device.power_w < 20 && !loaded;
      // After 2 hours reminders stop, but the card stays yellow: time alone never makes it available.
      // Both count from when the end was recognised (end_seen_at); older data: end + quiet time per kind
      // (meter_quiet_s since 202612110001: dryer 300 s, washer 420 s).
      const seen = finite(c.end_seen_at) ? c.end_seen_at : c.ended_at + (device.kind === 'dryer' ? 300 : 420);
      const long = finite(now) && now - seen > 7200;
      // Codex krug 2 P3: as on red, "Tvoja prijava" only for a check-in the database says covers this cycle.
      const owns = usage?.active === true && (!Object.hasOwn(usage, 'covers_cycle') || usage.covers_cycle === c.id);
      // An uncertain end has no exact time to count from (same as the "od" text).
      const timer = c.end_uncertain === true || !counter ? '' : timerText(device, c.ended_at, true, now, l);
      // Codex izgled 11.12.2026.: with the counter the status stays "Čeka preuzimanje" past 2 h (the counter
      // gives the exact time) and the overview tile shows only a real notice; "od 19:19" stays in the detail.
      return {key:'waiting', label:long && !timer ? l.waitingLong : l.waiting, hint:[when, note].filter(Boolean).join(' · '),
        ...(timer ? {tileHint:note} : {}), mine:owns ? mine : '', record:true, endedAt:c.ended_at, timer,
        ...(note === l.lost ? {lost:true} : {}), ...(ready ? {cycle:c.id} : {})};
    }
    // "Zauzeto · korištenje nije prijavljeno" (Gordan 6.12.2026.): measured work without an active check-in.
    // A check-in the database says does not cover this cycle (covers_cycle) is not shown as its use (Codex P3).
    const covering = usage?.active === true && (!Object.hasOwn(usage, 'covers_cycle') || usage.covers_cycle === c.id);
    if (!fresh) return open ? {key:'unknown', label:l.unknown, hint:verifying ? l.refreshing : l.interrupted, mine:covering ? mine : '', record:true} : null;
    if (open) {
      // Gordan/Codex 12.12.2026.: the counter never adds hours without readings. It runs only while the unbroken
      // measurement chain (run_known_since = tail_since: reset by a disconnect, a plug restart or a gap beyond 45 s
      // without the energy counter's proof of rest) reaches back to the cycle's start. After a break the card says
      // so and hides the counter until a new measured cycle starts; a short pause below 20 W does not stop it.
      // Codex 12.12.2026.: the database may keep the chain across a gap the energy counter proves quiet and still
      // mark the open cycle's end uncertain (end_uncertain); that gap is not measured work either, so it also hides.
      const since = finite(device.run_known_since) ? device.run_known_since : null;
      const uncertain = c.end_uncertain === true;
      const unbroken = since !== null && since <= c.started_at && !uncertain;
      const broken = (since !== null && since > c.started_at) || uncertain;
      return {key:'busy', label:l.busy, hint:[broken ? l.gap : '', covering ? l.usage : useUnknown ? '' : l.unreported].filter(Boolean).join(' · '),
        mine:covering ? mine : '', record:true, measured:true, ...(broken ? {runGap:true} : {}),
        timer:counter && unbroken ? timerText(device, c.started_at, false, now, l) : ''};
    }
    // With the record only sustained load (load_since) means work outside a cycle; the 4 h estimate does not.
    if (loaded) return {key:'busy', label:l.busy, hint:usage?.active === true ? l.usage : useUnknown ? '' : l.unreported, mine, record:true, measured:true};
    return null;
  }
  function classify(device, {fresh=false, age=null, usage=null, lastBusyAt=0, simulatedPickup=false, pending=false, verificationPending=false, usageMissing=false, usageUnanswered=false, language='hr', now=null, counter=true} = {}) {
    const l = copyFor(language);
    // age: current age of the reading (response age plus time since the response), from the caller.
    if (device.source === 'power_meter' && device.simulated === false) {
      const measurementUsable = !device.error && device.measurement_usable !== false;
      const options = {fresh:fresh && measurementUsable, verifying:verificationPending && measurementUsable,
        age, usage, usageUnanswered, pending, l, now:Number.isFinite(now) ? now : Date.now() / 1000, language, counter};
      // Flags for the pickup button only (self-check): power drawn right now, or an open measured cycle
      // without fresh data (the database refuses a confirmation in both cases).
      const flags = {...(options.fresh && Number.isFinite(device.power_w) && device.power_w >= 20 ? {drawing:true} : {}),
        ...(!options.fresh && device.cycle && device.cycle.ended_at === null && device.cycle.collected_at === null && !device.cycle.superseded ? {openLost:true} : {}),
        // "Odustani od korištenja" (202612060003): fresh rest right now, as the database checks it (<= 45 s, < 20 W).
        ...(options.fresh && Number.isFinite(age) && age <= 45 && Number.isFinite(device.power_w) && device.power_w < 20 ? {quiet:true} : {}),
        // Load within the database's 45 s (202612060005): no plain check-in now.
        ...(options.fresh && Number.isFinite(age) && age <= 45 && Number.isFinite(device.power_w) && device.power_w >= 20 ? {loadNow:true} : {})};
      if (device.cycle && typeof device.cycle === 'object') {
        const measured = classifyCycle(device, options);
        if (measured) return {...measured, ...flags, ...(options.verifying ? {verifying:true} : {})};
      }
      const result = classifyMeter(device, {...options, recordEnd:Boolean(device.cycle && typeof device.cycle === 'object')});
      // Busy from the meter itself (not only from a check-in): pickup waits for the end.
      if (result.key === 'busy' && options.fresh && (meterWork.includes(device.estimate) ||
          (Number.isFinite(device.power_w) && device.power_w >= 20 && sustained(device)))) result.measured = true;
      // A fresh start indication stays visible through short pauses before the measured cycle opens.
      const lastWork = finite(device.last_run_at) ? options.now - device.last_run_at : Infinity;
      const afterPickup = !finite(usage?.collected_at) || device.last_run_at > usage.collected_at;
      const afterCheckIn = !usage?.active || !finite(usage.started_at) || device.last_run_at >= usage.started_at;
      // Dryer too (Gordan 11.12.2026.: same start as the washer), but only after its last measured cycle
      // was confirmed empty: anti-crease tumbling happens only while laundry is still inside after an end
      // (yellow, or grey without a confirmation), and those short spikes are never red (3.12.).
      const lastCycle = device.cycle && typeof device.cycle === 'object' ? device.cycle : null;
      // Same definition of a confirmation by pickup as classifyCycle (confirmedByUsage).
      const usageConfirmed = lastCycle !== null && usage?.active === false && !pending && usage.closure_kind !== 'owner_closed' &&
        finite(usage.collected_at) && finite(lastCycle.ended_at) && usage.collected_at >= lastCycle.ended_at &&
        !(finite(usage.started_at) && usage.started_at > lastCycle.ended_at);
      const confirmedAt = lastCycle === null ? null : finite(lastCycle.collected_at) ? lastCycle.collected_at :
        usageConfirmed ? usage.collected_at : null;
      // Samoprovjera P2: the confirmation counts only with an unbroken measurement chain since it
      // (as green does): after a gap a whole unmeasured run may have left laundry inside.
      const dryerConfirmed = device.kind === 'dryer' && confirmedAt !== null && finite(device.run_known_since) &&
        confirmedAt >= device.run_known_since;
      const startKind = device.kind === 'washer' || dryerConfirmed;
      const starting = startKind && options.fresh && Number.isFinite(age) && age <= 45 &&
        (flags.loadNow || (afterPickup && afterCheckIn && lastWork >= 0 && lastWork <= 90 &&
          // Samoprovjera P2: a dryer spike before "Bubanj je prazan" does not turn red after it.
          (!dryerConfirmed || device.last_run_at > confirmedAt)));
      if (starting && !['available','waiting'].includes(result.key)) return {...result, ...flags, key:'busy', label:l.busy, hint:l.starting, starting:true};
      // Grey with run evidence after the last confirmation: say why (pilot review #3).
      if (result.key === 'unknown' && options.fresh && usage?.active !== true) {
        // Gordan 11.12.2026. (all machines): grey only because the usage record is not here yet or expired
        // (it decides green) explains that, instead of "Stroj je radio. Kraj još nije potvrđen.".
        // 11.12.2026.: a dryer drawing power right now (its first minute, before sustained load opens the
        // cycle) says so instead of "Stroj je radio. Kraj još nije potvrđen."; the colour rule of 3.12. stays.
        if (device.cycle && flags.loadNow) result.hint = l.drawing;
        else if (usageMissing && usage == null) result.hint = l.refreshing;
        else if (device.cycle) {
          const collected = finite(usage?.collected_at) ? usage.collected_at : 0;
          if (finite(device.last_run_at) && device.last_run_at > collected) result.hint = l.unconfirmed;
          else result.hint = l.gapUnknown;
        }
        // The way back to green after an interruption: "Bubanj je prazan" without a cycle, quiet now (45 s).
        // Also when no measured cycle is recorded at all (Codex 6.12.2026., runda 2: grey after a withdrawal
        // or before the first confirmation); the database checks that nothing runs or awaits pickup.
        if (Number.isFinite(age) && age <= 45 && Number.isFinite(device.power_w) && device.power_w < 20 && !pending && !(usageMissing && usage == null)) result.emptyOk = true;
      }
      return {...result, ...flags};
    }
    let key = 'unknown';
    if (fresh && device.usable === true && !device.error) {
      if (busyStates.includes(device.state) || usage?.active === true) key = 'busy';
      else {
        const collected = usage?.closure_kind !== 'owner_closed' && usage?.active === false && Number.isFinite(usage.collected_at) &&
          usage.collected_at > 0 && usage.collected_at >= lastBusyAt;
        const example = simulatedPickup && device.simulated === true && device.pickup_confirmed === true;
        if (!pending && restStates.includes(device.state) && (collected || example)) key = 'available';
        else if (device.state === 'END_OF_CYCLE') key = 'waiting';
      }
    }
    return {key, label:l[key], hint:'', mine:''};
  }
  function node(tag, className, value) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (value !== undefined) el.textContent = value;
    return el;
  }
  function set(el,value) { if (el.textContent !== value) el.textContent = value; }
  function createDashboard(root, {language='hr',href=device=>'?machine='+encodeURIComponent(device.id),icon}={}) {
    if (!root) return null;
    const l = copyFor(language);
    root.className = 'machine-dashboard';
    root.hidden = true;
    const legend = node('div','machine-legend');
    for (const key of ['available','busy','waiting','unknown']) legend.append(node('span','legend-item tone-'+key,l[key]));
    const rule = node('p','availability-rule',l.confirmRule);
    // Codex 6.12.2026. (odabrani prikaz 1): the machines come right under the title; the colour legend and the
    // "Slobodno" rule sit folded under "Što znače stanja?" after the last group, before the reservations.
    const legendBox = node('details','machine-legend-box');
    legendBox.append(node('summary','',l.legendTitle),legend,rule);
    const groups = new Map();
    for (const kind of ['washer','dryer','other']) {
      const section = node('section','machine-group');
      const heading = node('h2','machine-group-heading');
      const count = node('span','machine-group-count','0');
      heading.append(node('span','',l[kind]),count);
      const grid = node('div','machine-grid');
      const empty = node('p','machine-empty',l.empty);
      section.append(heading,grid,empty);
      root.append(section);
      groups.set(kind,{section,count,grid,empty});
    }
    root.append(legendBox);
    const tiles = new Map();
    function render(readings) {
      const ids = new Set(readings.map(r=>r.device.id));
      for (const [id,refs] of tiles) if (!ids.has(id)) { refs.link.remove();tiles.delete(id); }
      const counts={washer:0,dryer:0,other:0};
      let meter=false;
      for (const reading of readings) {
        const d=reading.device;
        const kind=['washer','dryer'].includes(d.kind || d.type) ? d.kind || d.type : 'other';
        counts[kind]++;
        let refs=tiles.get(d.id);
        if (!refs) {
          const link=node('a','machine-tile');
          const top=node('div','tile-top');
          if (icon) top.append(icon(d));
          const name=node('h3','tile-name');
          const status=node('span','tile-state');
          const timer=node('span','tile-timer');
          const hint=node('span','tile-hint');
          const mine=node('span','tile-mine');
          top.append(name);link.append(top,status,timer,hint,mine);
          refs={link,name,status,timer,hint,mine};tiles.set(d.id,refs);
        }
        refs.kind=kind;
        const a=reading.availability;
        refs.link.className='machine-tile tone-'+a.key;
        refs.link.href=href(d);
        const hint=Object.hasOwn(a,'tileHint') ? a.tileHint : a.hint;
        refs.link.setAttribute('aria-label',[d.name,a.label,a.timer,hint,a.mine,l.details].filter(Boolean).join(' · '));
        refs.link.setAttribute('data-machine-id',d.id);
        set(refs.name,d.name);set(refs.status,a.label);set(refs.timer,a.timer||'');refs.timer.hidden=!a.timer;set(refs.hint,hint);refs.hint.hidden=!hint;
        set(refs.mine,a.mine||'');refs.mine.hidden=!a.mine;
        if (d.source === 'power_meter' && d.simulated === false) meter = true;
        if (refs.link.parentNode !== groups.get(kind).grid) groups.get(kind).grid.append(refs.link);
      }
      for (const [kind,g] of groups) { set(g.count,String(counts[kind]));g.empty.hidden=counts[kind]>0;g.section.hidden=kind==='other'&&counts.other===0; }
      set(rule,meter ? l.meterRule : l.confirmRule);
      root.className='machine-dashboard'+(meter?' meter-dashboard':'');
      root.hidden=false;
      equalize();
    }
    // Codex 6.12.2026.: every visible washer and dryer tile takes the height of the tallest one, across both groups
    // (each kind has its own grid, so CSS alone cannot). Shorter tiles keep their content on top, space below.
    function equalize() {
      for (const r of tiles.values()) if (r.link.style) r.link.style.minHeight='';
      const links=[...tiles.values()].filter(r=>r.kind!=='other'&&r.link.isConnected!==false&&r.link.style).map(r=>r.link);
      if (root.hidden||typeof links[0]?.getBoundingClientRect!=='function') return;
      const max=Math.max(0,...links.map(link=>link.getBoundingClientRect().height||0));
      if (max>0) for (const link of links) link.style.minHeight=Math.ceil(max)+'px';
    }
    let pending=false;
    const again=()=>{ if (pending) return; pending=true;
      (globalThis.requestAnimationFrame||(f=>setTimeout(f,0)))(()=>{ pending=false; equalize(); }); };
    globalThis.addEventListener?.('resize',again);
    globalThis.document?.fonts?.ready?.then?.(again);
    return {render,tiles,groups,equalize};
  }
  function stickerName(device) {
    const display = globalThis.LaundryI18n?.machineName || (name => name);
    const name = display(device.name);
    const standard = display((device.kind || device.type) === 'dryer' ? 'Sušilica' : 'Perilica');
    const number = /-(\d+)$/.exec(device.id)?.[1];
    return name === standard && number ? name + ' ' + number.padStart(2, '0') : name;
  }
  globalThis.LaundryNavigation=Object.freeze({classify,createDashboard,stickerName});
})();
