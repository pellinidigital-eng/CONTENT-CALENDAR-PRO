// Contenuti del calendario ancorati al settore del cliente.
// Ogni settore ha 8 pilastri; i modelli per fase del funnel li trasformano in hook, azioni e materiali concreti.
// Nessun numero, recensione o risultato inventati: la prova sociale richiede sempre materiale reale con permesso.

import type { FunnelPhase } from "@/types/planner";

export type Pillar = { topic: string; show: string; ask: string; doubt: string };
export type CalendarPlaybook = { id: string; label: string; match: RegExp; action: string; pillars: Pillar[] };

export const calendarPlaybooks: CalendarPlaybook[] = [
  {
    id: "ristorazione", label: "Ristorazione", action: "Prenota il tuo tavolo",
    match: /ristorant|trattori|pizzeri|osteri|bar\b|pasticcer|gelater|cucina|menu|menù|pesce|carne|enotec|panificio|forno|street food|locale/i,
    pillars: [
      { topic: "il piatto del giorno", show: "il piatto in uscita dalla cucina", ask: "Qual è il tuo piatto preferito del nostro menu?", doubt: "cosa ordinare la prima volta" },
      { topic: "gli ingredienti che scegliamo", show: "il banco o il fornitore con gli ingredienti in vista", ask: "Quale ingrediente vorresti vedere nel prossimo piatto?", doubt: "la freschezza degli ingredienti" },
      { topic: "il servizio in sala", show: "la sala prima del servizio", ask: "Cosa conta di più per te quando scegli dove mangiare?", doubt: "come prenotare e quando" },
      { topic: "dietro le quinte della cucina", show: "le mani dello chef al lavoro", ask: "Vuoi vedere come prepariamo un piatto passo per passo?", doubt: "allergie e richieste particolari" },
      { topic: "come scegliere il menu giusto", show: "la lavagna o il menu stampato", ask: "Menu degustazione o alla carta: tu cosa scegli?", doubt: "porzioni e prezzi" },
      { topic: "la serata ideale", show: "un tavolo apparecchiato", ask: "Con chi verresti a cena da noi?", doubt: "tavoli per gruppi e famiglie" },
      { topic: "una ricetta di casa", show: "la preparazione in tempo reale", ask: "Quale ricetta tradizionale non può mancare?", doubt: "opzioni per chi ha esigenze alimentari" },
      { topic: "il nostro team", show: "una persona dello staff che si presenta", ask: "Chi vorresti conoscere dietro le quinte?", doubt: "orari di apertura" }
    ]
  },
  {
    id: "consulenza", label: "Consulenza e professionisti", action: "Richiedi un primo colloquio",
    match: /commercialist|consulen|avvocat|studio\b|fiscal|partita iva|contabil|notai|architett|geometra|coach|psicolog|assicura|agenzia di|web agency|formatore/i,
    pillars: [
      { topic: "gli errori più comuni all'inizio", show: "un foglio con l'errore e la correzione", ask: "Quale di questi errori ti è già capitato?", doubt: "da dove iniziare" },
      { topic: "le scadenze da non dimenticare", show: "un calendario con le scadenze evidenziate", ask: "Quale scadenza ti mette più in difficoltà?", doubt: "cosa serve per un primo colloquio" },
      { topic: "come lavoriamo, passo per passo", show: "uno schema scritto a mano del metodo", ask: "Quale passaggio vuoi che approfondiamo?", doubt: "tempi e modalità di lavoro" },
      { topic: "una domanda che ci fanno spesso", show: "il professionista che risponde in camera", ask: "Qual è la tua domanda? Rispondiamo nei prossimi contenuti.", doubt: "costi e modalità di preventivo" },
      { topic: "la differenza tra fare da soli e farsi affiancare", show: "due colonne a confronto su un foglio", ask: "Tu come gestisci oggi questa parte?", doubt: "quando conviene farsi affiancare" },
      { topic: "gli strumenti che consigliamo", show: "lo schermo con lo strumento in uso", ask: "Quali strumenti usi oggi?", doubt: "cosa è incluso nel servizio" },
      { topic: "una giornata in studio", show: "la scrivania e gli appunti", ask: "Cosa vorresti sapere sul nostro lavoro?", doubt: "riservatezza dei dati" },
      { topic: "le novità che riguardano i nostri clienti", show: "il professionista davanti a un documento ufficiale", ask: "Vuoi un riepilogo semplice delle novità?", doubt: "come restare aggiornati" }
    ]
  },
  {
    id: "artigianato", label: "Prodotti artigianali e negozi", action: "Scegli il tuo pezzo",
    match: /artigian|ceramic|gioiell|handmade|fatto a mano|fatte a mano|negozio|boutique|abbigliament|borsa|candel|sapon|arredo|bottega|prodotti|tazz|regal/i,
    pillars: [
      { topic: "come nasce un pezzo", show: "le mani al lavoro in laboratorio", ask: "Quale fase del lavoro ti piacerebbe vedere?", doubt: "tempi di realizzazione" },
      { topic: "i materiali che usiamo", show: "una macro del materiale", ask: "Quale materiale preferisci toccare e usare?", doubt: "cura e manutenzione" },
      { topic: "la novità in negozio", show: "il nuovo arrivo su un piano pulito", ask: "Quale colore o forma vorresti vedere?", doubt: "disponibilità e spedizione" },
      { topic: "un pezzo in una casa vera", show: "il prodotto in uso quotidiano", ask: "Come lo useresti a casa tua?", doubt: "misure e dimensioni" },
      { topic: "come scegliere un regalo", show: "tre prodotti affiancati", ask: "A chi pensi per il prossimo regalo?", doubt: "confezione e personalizzazione" },
      { topic: "la storia del laboratorio", show: "il laboratorio e gli attrezzi", ask: "Cosa ti piace degli oggetti fatti a mano?", doubt: "differenza rispetto a un oggetto industriale" },
      { topic: "l'imballaggio di un ordine", show: "il pacco preparato con cura", ask: "Preferisci il ritiro o la spedizione?", doubt: "tempi e costi di spedizione" },
      { topic: "gli errori e i pezzi unici", show: "due pezzi simili ma diversi", ask: "Preferisci il pezzo perfetto o quello unico?", doubt: "resi e sostituzioni" }
    ]
  },
  {
    id: "beauty", label: "Beauty e benessere", action: "Prenota il tuo appuntamento",
    match: /estetic|parrucch|barbier|unghie|nail|spa\b|massagg|benessere|capelli|trucco|skincare|salone|trattament|yoga|pilates/i,
    pillars: [
      { topic: "come si svolge un trattamento", show: "la cabina e gli strumenti in ordine", ask: "Quale trattamento vorresti provare?", doubt: "durata e preparazione" },
      { topic: "i prodotti che usiamo", show: "i prodotti allineati con le etichette visibili", ask: "Quale prodotto usi di più ogni giorno?", doubt: "pelle sensibile e controindicazioni" },
      { topic: "la prima volta da noi", show: "l'accoglienza all'ingresso", ask: "Cosa ti preoccupa della prima visita?", doubt: "come prenotare e cosa portare" },
      { topic: "la routine di tutti i giorni", show: "i gesti della routine in tempo reale", ask: "Qual è il tuo gesto di cura quotidiano?", doubt: "quanto tempo serve" },
      { topic: "i consigli di stagione", show: "il professionista che spiega in camera", ask: "Cosa cambi nella routine con la stagione?", doubt: "frequenza consigliata" },
      { topic: "un trattamento spiegato", show: "un dettaglio del trattamento", ask: "Vuoi che spieghiamo un altro trattamento?", doubt: "cosa aspettarsi" },
      { topic: "l'ambiente del centro", show: "gli spazi luminosi e ordinati", ask: "Cosa rende rilassante un posto per te?", doubt: "igiene e sicurezza" },
      { topic: "una domanda che ci fanno spesso", show: "il professionista che risponde", ask: "Qual è la tua domanda sulla cura di sé?", doubt: "cosa è incluso nel prezzo" }
    ]
  },
  {
    id: "fitness", label: "Fitness e sport", action: "Prenota una prova",
    match: /palestr|personal trainer|fitness|allenament|crossfit|corsa|running|dimagr|nutrizion|dietolog|sport|calisthenics/i,
    pillars: [
      { topic: "un esercizio spiegato bene", show: "l'esercizio eseguito per intero", ask: "Quale esercizio vuoi che spieghiamo?", doubt: "tecnica corretta e livello" },
      { topic: "una scheda da seguire", show: "la scheda scritta con serie e ripetizioni", ask: "Quanti giorni a settimana riesci ad allenarti?", doubt: "come adattarla al tuo livello" },
      { topic: "gli errori comuni in sala", show: "l'errore e la correzione a confronto", ask: "Quale errore ti è capitato?", doubt: "evitare infortuni" },
      { topic: "come restare costanti", show: "un calendario con gli allenamenti segnati", ask: "Cosa ti ferma più spesso?", doubt: "da dove iniziare se parti da zero" },
      { topic: "una giornata di allenamento", show: "la sala e gli attrezzi in uso", ask: "A che ora preferisci allenarti?", doubt: "orari e modalità di prova" },
      { topic: "l'alimentazione di base", show: "un piatto semplice preparato in pochi minuti", ask: "Qual è il tuo pasto pre-allenamento?", doubt: "cosa non è incluso nel percorso" },
      { topic: "il riscaldamento", show: "la sequenza di riscaldamento", ask: "Fai sempre il riscaldamento?", doubt: "quanto tempo serve" },
      { topic: "il percorso passo per passo", show: "uno schema delle fasi del percorso", ask: "Qual è il tuo obiettivo del mese?", doubt: "cosa include il percorso" }
    ]
  },
  {
    id: "digitale", label: "Prodotti digitali, corsi e software", action: "Scopri cosa include",
    match: /software|\bapp\b|saas|corso|ebook|e-book|template|tool|piattaforma|digitale|gestionale|prompt|bundle|download|webinar|creator|freelance|planner/i,
    pillars: [
      { topic: "come si usa in tre passaggi", show: "una registrazione dello schermo dall'inizio alla fine", ask: "Quale passaggio vuoi vedere più da vicino?", doubt: "cosa serve per iniziare" },
      { topic: "il problema che risolve", show: "il prima e il dopo sullo schermo", ask: "Qual è il tuo problema più frequente?", doubt: "a chi è adatto e a chi no" },
      { topic: "cosa include", show: "l'elenco dei contenuti aperti sullo schermo", ask: "Quale funzione ti serve di più?", doubt: "formato dei file e accesso" },
      { topic: "un esempio reale", show: "un esempio compilato con dati propri", ask: "Vuoi vedere un esempio nel tuo settore?", doubt: "tempo necessario per usarlo" },
      { topic: "gli errori da evitare", show: "l'errore e la correzione sullo schermo", ask: "Quale errore fai più spesso?", doubt: "supporto dopo l'acquisto" },
      { topic: "una domanda frequente", show: "chi risponde in camera con lo schermo accanto", ask: "Qual è la tua domanda? Rispondiamo qui.", doubt: "differenze tra le versioni" },
      { topic: "dietro le quinte della creazione", show: "il lavoro di progettazione in corso", ask: "Quale prodotto vorresti vedere?", doubt: "aggiornamenti futuri" },
      { topic: "come iniziare oggi", show: "il primo passo sullo schermo", ask: "Hai già provato qualcosa di simile?", doubt: "condizioni di acquisto e rimborso" }
    ]
  },
  {
    id: "immobiliare", label: "Immobiliare", action: "Richiedi una visita",
    match: /immobil|appartament|affitt|ristruttur|edil|interior|arredament|casa nova/i,
    pillars: [
      { topic: "un immobile appena arrivato", show: "una visita continua dall'ingresso", ask: "Cosa cerchi in una casa?", doubt: "come organizzare una visita" },
      { topic: "come valutare una zona", show: "la zona ripresa a piedi", ask: "Quale servizio non può mancare vicino a casa?", doubt: "costi e spese accessorie" },
      { topic: "le domande prima di comprare", show: "una lista di controllo a schermo", ask: "Qual è la tua domanda sull'acquisto?", doubt: "documenti da preparare" },
      { topic: "come presentare una casa in vendita", show: "prima e dopo la sistemazione degli spazi", ask: "Hai una casa da vendere?", doubt: "tempi di vendita" },
      { topic: "gli errori di chi vende da solo", show: "l'errore e la correzione su un foglio", ask: "Hai mai venduto una casa?", doubt: "valutazione dell'immobile" },
      { topic: "una giornata in agenzia", show: "l'agente al lavoro", ask: "Cosa vorresti vedere del nostro lavoro?", doubt: "cosa include il servizio" },
      { topic: "un dettaglio che fa la differenza", show: "un dettaglio dell'immobile in macro", ask: "Quale dettaglio guardi per primo?", doubt: "condizioni dell'immobile" },
      { topic: "la planimetria spiegata", show: "la planimetria con le stanze indicate", ask: "Come useresti questi spazi?", doubt: "metrature e disposizione" }
    ]
  },
  {
    id: "turismo", label: "Turismo e ospitalità", action: "Chiedi disponibilità",
    match: /hotel|b&b|agriturism|struttura|vacanz|viaggi|escursion|tour\b|campeggio|resort|guida turistica/i,
    pillars: [
      { topic: "la camera che ti aspetta", show: "la camera ripresa come la trova un ospite", ask: "Cosa non può mancare in una camera?", doubt: "orari di arrivo e partenza" },
      { topic: "la colazione", show: "il tavolo della colazione", ask: "Dolce o salata: tu cosa scegli?", doubt: "esigenze alimentari" },
      { topic: "cosa fare nei dintorni", show: "un luogo vicino ripreso a piedi", ask: "Quale posto vuoi visitare?", doubt: "come arrivare" },
      { topic: "i consigli del posto", show: "il titolare che indica un itinerario su una mappa", ask: "Hai un itinerario da suggerirci?", doubt: "periodo migliore per venire" },
      { topic: "gli spazi comuni", show: "gli spazi comuni in una ripresa continua", ask: "Cosa cerchi in una struttura?", doubt: "servizi inclusi" },
      { topic: "una giornata tipo", show: "una sequenza di momenti della giornata", ask: "Come immagini la tua giornata di vacanza?", doubt: "animali, bambini e accessibilità" },
      { topic: "la stagione in corso", show: "il panorama della stagione", ask: "Qual è la tua stagione preferita per viaggiare?", doubt: "disponibilità e prenotazione" },
      { topic: "i prodotti locali", show: "i prodotti locali sul tavolo", ask: "Quale specialità del posto vuoi assaggiare?", doubt: "condizioni di cancellazione" }
    ]
  }
];

export const genericCalendarPlaybook: CalendarPlaybook = {
  id: "generico", label: "Generico", match: /$^/, action: "Scrivici per maggiori informazioni",
  pillars: [
    { topic: "come lavoriamo", show: "il lavoro mostrato dall'inizio alla fine", ask: "Cosa vorresti vedere del nostro lavoro?", doubt: "da dove iniziare" },
    { topic: "gli errori più comuni", show: "l'errore e la correzione a confronto", ask: "Quale errore ti è capitato?", doubt: "come evitarlo" },
    { topic: "una domanda frequente", show: "chi risponde direttamente in camera", ask: "Qual è la tua domanda? Rispondiamo qui.", doubt: "cosa è incluso" },
    { topic: "dietro le quinte", show: "il lavoro quotidiano in corso", ask: "Cosa ti incuriosisce di più?", doubt: "tempi e modalità" },
    { topic: "un esempio concreto", show: "un esempio reale con materiale proprio", ask: "Vuoi un esempio nel tuo caso?", doubt: "a chi è adatto" },
    { topic: "come scegliere", show: "le opzioni a confronto", ask: "Cosa conta di più per te quando scegli?", doubt: "prezzi e condizioni" },
    { topic: "le novità", show: "la novità mostrata da vicino", ask: "Cosa vorresti trovare in più?", doubt: "disponibilità" },
    { topic: "il nostro team", show: "una persona del team che si presenta", ask: "Chi vorresti conoscere?", doubt: "contatti e orari" }
  ]
};

export function detectCalendarPlaybook(niche: string, product: string): CalendarPlaybook {
  let best = genericCalendarPlaybook;
  let bestScore = 0;
  for (const pb of calendarPlaybooks) {
    const re = new RegExp(pb.match.source, "gi");
    const score = 3 * (niche.match(re)?.length ?? 0) + 2 * (product.match(re)?.length ?? 0);
    if (score > bestScore) {
      best = pb;
      bestScore = score;
    }
  }
  return best;
}

const up = (v: string) => (v ? v.charAt(0).toLocaleUpperCase("it-IT") + v.slice(1) : v);
const clean = (v: string) => v.trim().replace(/\s+/g, " ").replace(/[.!?;:,]+$/u, "");

type Tokens = { product: string; niche: string };
type Fill = (p: Pillar, t: Tokens) => { hook: string; angle: string; action: string; material: string };

const phaseTemplates: Record<FunnelPhase, Fill[]> = {
  awareness: [
    (p) => ({ hook: `${up(p.topic)}: quello che non si vede da fuori.`, angle: `Far conoscere ${p.topic} a chi non ci segue ancora`, action: `Riprendi ${p.show} con una sola inquadratura e una frase di apertura.`, material: p.show }),
    (p) => ({ hook: `Ti mostro ${p.topic} in pochi secondi.`, angle: `Anteprima rapida: ${p.topic}`, action: `Mostra ${p.show} senza spiegare troppo: lascia che sia l'immagine a parlare.`, material: p.show }),
    (p) => ({ hook: `${up(p.topic)}: ecco com'è davvero.`, angle: `Curiosità: ${p.topic}`, action: `Apri con la domanda e rispondi mostrando ${p.show}.`, material: p.show })
  ],
  fiducia: [
    (p) => ({ hook: `${up(p.topic)}: come lo affrontiamo noi.`, angle: `Il nostro metodo: ${p.topic}`, action: `Racconta in tre passaggi come lavorate su ${p.topic}, mostrando ${p.show}.`, material: p.show }),
    (p) => ({ hook: `Come lavoriamo: ${p.topic}.`, angle: `Trasparenza: ${p.topic}`, action: `Mostra ${p.show} e dichiara cosa fate e cosa non fate.`, material: p.show }),
    (p) => ({ hook: `${up(p.topic)}: cosa promettiamo e cosa no.`, angle: `Chiarezza sui limiti: ${p.topic}`, action: `Scrivi due frasi oneste su cosa fate e cosa non fate, e leggile in camera.`, material: "testo scritto e voce in camera" })
  ],
  engagement: [
    (p) => ({ hook: p.ask, angle: `Domanda aperta: ${p.topic}`, action: `Pubblica una sola domanda e rispondi ai commenti il prima possibile.`, material: `${p.show} come sfondo, con la domanda in sovrimpressione` }),
    (p) => ({ hook: `${up(p.topic)}: ti interessa vederne di più? Scrivilo nei commenti.`, angle: `Sondaggio: ${p.topic}`, action: `Usa un sondaggio nelle storie sul tema e commenta i risultati nel contenuto successivo.`, material: "storia con sondaggio" }),
    (p) => ({ hook: `Scegli tu: vuoi vedere altro su «${p.topic}»?`, angle: `Coinvolgere il pubblico nella scelta`, action: `Offri due opzioni sul prossimo contenuto e pubblica quella più votata.`, material: "due opzioni scritte a schermo" })
  ],
  valore: [
    (p) => ({ hook: `${up(p.topic)}: tre cose da sapere.`, angle: `Guida breve: ${p.topic}`, action: `Spiega il tema in tre punti, mostrando ${p.show}.`, material: p.show }),
    (p) => ({ hook: `${up(p.topic)}: la guida in breve.`, angle: `Riassunto utile: ${p.topic}`, action: `Prepara un carosello o un video da tre schermate sul tema.`, material: "tre schermate con un punto ciascuna" }),
    (p) => ({ hook: `${up(p.topic)}: i dettagli che contano.`, angle: `I dettagli che contano: ${p.topic}`, action: `Mostra ${p.show} e indica tre dettagli da notare.`, material: p.show })
  ],
  vendita: [
    (p, t) => ({ hook: `${up(t.product)}: cosa include e per chi è.`, angle: `Presentare ${t.product}`, action: `Mostra ${t.product} nello stesso contenuto in cui riprendi ${p.show}; indica come contattarvi o prenotare.`, material: p.show }),
    (p, t) => ({ hook: `Un dubbio frequente: ${p.doubt}. Rispondiamo qui.`, angle: `Rispondere a un dubbio frequente su ${t.product}`, action: `Rispondi in camera al dubbio «${p.doubt}» e collega ${t.product}.`, material: "chi risponde in camera" }),
    (p, t) => ({ hook: `Se cerchi ${t.product}, guarda questo prima di scegliere.`, angle: `Aiutare a scegliere ${t.product}`, action: `Presenta condizioni, tempi e modalità per ${t.product} con ${p.show}.`, material: p.show })
  ],
  "prova sociale": [
    (p) => ({ hook: `Un riscontro reale: ${p.topic}.`, angle: `Riscontro vero: ${p.topic}`, action: `Chiedi il permesso a un cliente e mostra un suo messaggio o una sua foto legata al tema, senza modificarlo.`, material: "messaggio o foto reale con permesso" }),
    (p) => ({ hook: `${up(p.topic)}: le domande reali che riceviamo.`, angle: `Le domande reali dei clienti: ${p.topic}`, action: `Raccogli tre domande vere dai messaggi e rispondi a una in camera.`, material: "screenshot di domande con dati oscurati" }),
    (p) => ({ hook: `Un esempio reale: ${p.topic}.`, angle: `Esempio reale: ${p.topic}`, action: `Mostra un lavoro vero (con permesso) legato al tema, raccontando cosa è stato fatto.`, material: p.show })
  ]
};

export function sectorCandidates(playbook: CalendarPlaybook, phase: FunnelPhase, input: { niche: string; product: string }) {
  const tokens: Tokens = { product: clean(input.product) || "la tua proposta", niche: clean(input.niche) || "la tua attività" };
  return playbook.pillars.flatMap((pillar) => phaseTemplates[phase].map((tpl) => ({ pillar, ...tpl(pillar, tokens) })));
}

const phaseCtas: Record<Exclude<FunnelPhase, "vendita">, string[]> = {
  awareness: ["Salva questo contenuto e seguici per i prossimi.", "Seguici per non perdere i prossimi contenuti.", "Condividilo con chi potrebbe esserne interessato.", "Tocca segui: ogni settimana mostriamo qualcosa di nuovo.", "Inoltralo a un amico che ne ha bisogno.", "Resta con noi: nel prossimo contenuto andiamo più a fondo."],
  fiducia: ["Seguici per vedere come lavoriamo ogni settimana.", "Scrivici se vuoi vedere un altro passaggio del nostro lavoro.", "Salva questo contenuto per ricordarti come lavoriamo.", "Se vuoi sapere altro sul nostro metodo, chiedi nei commenti.", "Condividilo con chi sta valutando a chi affidarsi.", "Scrivici in privato se hai un dubbio sul nostro modo di lavorare."],
  engagement: ["Rispondi nei commenti: leggiamo tutto.", "Scrivici la tua risposta in un commento.", "Dicci la tua nei commenti: ne parliamo nel prossimo contenuto.", "Vota nelle storie: il risultato lo mostriamo domani.", "Taggiamo chi risponde per primo nel prossimo contenuto.", "Raccontaci la tua esperienza: ci aiuta a scegliere il prossimo tema."],
  valore: ["Salva questa guida e condividila con chi può servire.", "Salva questo contenuto per riguardarlo quando ti serve.", "Condividilo con chi ha lo stesso dubbio.", "Hai un dubbio su questo tema? Scrivilo nei commenti.", "Mandalo a chi sta per affrontare lo stesso passaggio.", "Fai uno screenshot e tienilo come promemoria."],
  "prova sociale": ["Raccontaci la tua esperienza nei messaggi.", "Scrivici se vuoi condividere il tuo riscontro.", "Hai una domanda simile? Scrivicela in privato.", "Se sei stato nostro cliente, lascia un tuo riscontro nei commenti.", "Chiedi nei messaggi di vedere un altro esempio reale.", "Segui la serie: mostriamo altri riscontri veri nelle prossime settimane."]
};

export function ctaFor(playbook: CalendarPlaybook, phase: FunnelPhase, _pillar: Pillar, goal: string, variant = 0) {
  if (phase === "vendita") {
    const opts = goal === "lead generation"
      ? [`${playbook.action}: scrivici in privato.`, `${playbook.action}: il modulo è nel link in bio.`, `Scrivici un messaggio: ${playbook.action.toLowerCase()}.`, `${playbook.action}: ti rispondiamo noi.`, `Vuoi saperne di più? ${playbook.action}.`, `Il primo passo è semplice: ${playbook.action.toLowerCase()}.`]
      : [`${playbook.action}: il link è in bio.`, `${playbook.action}: scrivici in privato.`, `Hai domande? Scrivici, poi: ${playbook.action.toLowerCase()}.`, `${playbook.action}: tutti i dettagli sono nel link in bio.`, `Se fa per te: ${playbook.action.toLowerCase()}.`, `Il primo passo è semplice: ${playbook.action.toLowerCase()}.`];
    return opts[variant % opts.length];
  }
  const list = phaseCtas[phase];
  return list[variant % list.length];
}
