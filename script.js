
// Config
const PRICES = { dag: 8, week: 40, maand: 120 };
const DEPOSIT_EUR = 150;

function formatEUR(amount){
  return new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'}).format(amount);
}
function daysBetween(s,e){
  if(!s||!e) return 0;
  const start = new Date(s);
  const end = new Date(e);
  const ms = end.getTime() - start.getTime();
  return Math.max(0, Math.ceil(ms/(1000*60*60*24)));
}
function ceilDiv(a,b){ return Math.ceil(a/b); }

function calcPrice(tarief, dagen, aantal){
  if(dagen<=0 || aantal<=0) return 0;
  if(tarief==='dag') return aantal * PRICES.dag * dagen;
  if(tarief==='week'){ const weken = ceilDiv(dagen,7); return aantal * PRICES.week * Math.max(1,weken); }
  const maanden = ceilDiv(dagen,28);
  return aantal * PRICES.maand * Math.max(1,maanden);
}

function updateQuick(){
  const s = document.getElementById('start').value;
  const e = document.getElementById('end').value;
  const a = parseInt(document.getElementById('aantal').value || '1',10);
  const t = document.getElementById('tarief').value;
  const d = daysBetween(s,e);
  const price = calcPrice(t,d,a);
  const borg = Math.max(0, a*DEPOSIT_EUR);
  document.getElementById('summary-line').textContent = `${d} dag(en) • ${a} fiets(en) • tarief: ${t}`;
  document.getElementById('total').textContent = formatEUR(price);
  document.getElementById('borg').textContent = formatEUR(borg);
}

function updateReserve(){
  const s = document.getElementById('start2').value;
  const e = document.getElementById('end2').value;
  const a = parseInt(document.getElementById('aantal2').value || '1',10);
  const t = document.getElementById('tarief2').value;
  const d = daysBetween(s,e);
  const price = calcPrice(t,d,a);
  const borg = Math.max(0, a*DEPOSIT_EUR);
  document.getElementById('summary-line-2').textContent = `${d} dag(en) • ${a} fiets(en) • tarief: ${t}`;
  document.getElementById('total-2').textContent = formatEUR(price);
  document.getElementById('borg-2').textContent = formatEUR(borg);
}

['start','end','aantal','tarief'].forEach(id=>{
  const el = document.getElementById(id);
  el && el.addEventListener('input', updateQuick);
});
['start2','end2','aantal2','tarief2'].forEach(id=>{
  const el = document.getElementById(id);
  el && el.addEventListener('input', updateReserve);
});

// Default year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Initialize summaries
updateQuick();
updateReserve();

// Handle reservation submit
document.getElementById('reserve-form').addEventListener('submit', function(e){
  e.preventDefault();
  const akkoord = document.getElementById('akkoord').checked;
  if(!akkoord){ alert('Vink de huurvoorwaarden aan.'); return; }

  const payload = {
    ref: `KB-${Date.now().toString().slice(-6)}`,
    naam: document.getElementById('naam').value.trim(),
    email: document.getElementById('email').value.trim(),
    telefoon: document.getElementById('telefoon').value.trim(),
    snelleAfhaal: document.getElementById('snelleAfhaal').checked,
    start: document.getElementById('start2').value,
    eind: document.getElementById('end2').value,
    aantal: parseInt(document.getElementById('aantal2').value || '1',10),
    tarief: document.getElementById('tarief2').value,
    opmerkingen: document.getElementById('opmerkingen').value.trim()
  };

  const d = daysBetween(payload.start, payload.eind);
  const price = calcPrice(payload.tarief, d, payload.aantal);
  const borg = Math.max(0, payload.aantal*DEPOSIT_EUR);

  console.table(payload);
  alert(
    `Bedankt ${payload.naam}!\n\n`+
    `Voorlopige reservering aangemaakt (referentie ${payload.ref}).\n`+
    `Totaal huur: ${formatEUR(price)} + borg: ${formatEUR(borg)} (contant of Tikkie bij afhalen).\n\n`+
    `We mailen je z.s.m. op ${payload.email}.`
  );

  // TODO: stuur dit echt naar je email:
  // 1) Maak een gratis Formspree formulier en vervang onderstaande URL.
  // 2) Of gebruik Netlify Forms / Make / Zapier.
  // fetch('https://formspree.io/f/XXXXXXX', {
  //   method:'POST',
  //   headers: { 'Accept':'application/json','Content-Type':'application/json' },
  //   body: JSON.stringify({ ...payload, priceEUR: price, borgEUR: borg })
  // }).then(()=>this.reset());
});
