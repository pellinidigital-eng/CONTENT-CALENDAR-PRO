import type { BusinessType, ExperienceLevel, FunnelPhase, Goal, Platform, Tone } from "@/types/planner";

const strategyMoves = [
  "smontare una convinzione costosa",
  "aprire un contrasto prima/dopo",
  "mostrare un criterio di scelta invisibile",
  "trasformare un dubbio in checklist",
  "rendere visibile un errore silenzioso",
  "mettere in scena una decisione difficile",
  "far emergere il costo dell'inazione",
  "creare una cornice di priorita",
  "scomporre una trasformazione in micro step",
  "usare una prova laterale invece di una promessa",
  "presentare un benchmark di qualita",
  "anticipare un'obiezione ricorrente",
  "fare un audit pubblico ma gentile",
  "ordinare le opzioni in una mappa semplice",
  "mostrare il metodo dietro al risultato",
  "separare sintomo e causa",
  "raccontare un punto di svolta operativo",
  "dare un filtro per decidere meglio",
  "convertire una domanda frequente in diagnosi",
  "mettere a confronto due comportamenti"
];

const strategicFrames = [
  "per attrarre pubblico freddo",
  "per qualificare chi e gia interessato",
  "per alzare percezione di competenza",
  "per ridurre attrito prima della CTA",
  "per creare conversazioni private",
  "per far salvare il contenuto",
  "per costruire fiducia progressiva",
  "per aumentare desiderio senza pressione",
  "per posizionare una scelta premium",
  "per far emergere urgenza reale",
  "per trasformare attenzione in relazione",
  "per spostare il pubblico da curioso a pronto"
];

const angleStarts = [
  "errore che sembra innocuo",
  "verita scomoda del mercato",
  "decisione che separa principianti e professionisti",
  "segnale che il pubblico sottovaluta",
  "differenza tra visibilita e domanda reale",
  "passaggio che rende il messaggio piu credibile",
  "criterio per evitare scelte impulsive",
  "momento in cui serve cambiare approccio",
  "dettaglio che fa percepire valore",
  "paradosso tra volume e qualita",
  "abitudine che rallenta la crescita",
  "prova pratica che elimina confusione",
  "domanda che rivela intenzione d'acquisto",
  "confine tra contenuto utile e contenuto strategico",
  "scelta editoriale che aumenta fiducia",
  "lezione nata da un caso reale",
  "comparazione tra metodo improvvisato e metodo solido",
  "micro trasformazione visibile in poco tempo",
  "obiezione che nasconde un bisogno piu profondo",
  "sequenza che prepara alla conversione"
];

const angleEnds = [
  "senza forzare la vendita",
  "con un tono maturo e concreto",
  "rendendo la prossima azione ovvia",
  "con esempi rapidi e memorabili",
  "senza dipendere da trend casuali",
  "tenendo alta la qualita percepita",
  "usando una tensione narrativa pulita",
  "con una chiusura orientata alla conversazione",
  "facendo sentire il lettore compreso",
  "spostando il focus dal prodotto al problema",
  "mettendo ordine prima della proposta",
  "con un invito leggero ma preciso"
];

const hookOpeners = [
  "Il segnale che stai guardando il problema dal lato sbagliato",
  "Prima di aumentare i contenuti, controlla questo",
  "La domanda che cambia la qualita delle richieste",
  "Quasi tutti ottimizzano la parte meno decisiva",
  "Questo e il motivo per cui un contenuto utile non sempre converte",
  "Se il pubblico salva ma non scrive, guarda qui",
  "La differenza si vede nel momento della scelta",
  "Un contenuto premium non spinge: orienta",
  "Quando manca fiducia, il calendario lo rivela",
  "Il modo piu rapido per rendere chiaro il valore",
  "Non serve dire di piu, serve ordinare meglio",
  "La crescita solida inizia da questo filtro",
  "Se la CTA sembra debole, spesso il problema e prima",
  "Il pubblico caldo ha bisogno di un contenuto diverso",
  "Questa sequenza evita il classico picco senza risultati",
  "Il contenuto giusto fa percepire metodo prima dell'offerta",
  "Ecco dove si perde autorevolezza senza accorgersene",
  "Un buon piano non alterna post: costruisce progressione",
  "La prova migliore non sempre e una testimonianza",
  "Quando il messaggio e maturo, la vendita sembra naturale"
];

const hookClosers = [
  "in meno di un minuto",
  "prima del prossimo lancio",
  "anche con un pubblico piccolo",
  "senza aumentare il rumore",
  "con una logica da brand premium",
  "senza sembrare aggressivo",
  "partendo da segnali semplici",
  "con un esempio facile da replicare",
  "prima di pubblicare ancora",
  "quando vuoi alzare la qualita delle conversazioni",
  "se vuoi contenuti piu intenzionali",
  "quando il calendario deve portare risultati veri"
];

const ctaIntentsByPhase: Record<FunnelPhase, string[]> = {
  awareness: [
    "Salva questo esempio per la prossima volta",
    "Condividilo con chi si trova nella stessa situazione",
    "Segui la serie per vedere il prossimo passaggio"
  ],
  fiducia: [
    "Chiedimi come verificare questo passaggio",
    "Indicami il dubbio che ti resta sul metodo",
    "Confronta l'esempio con una situazione che conosci"
  ],
  engagement: [
    "Racconta quale delle due opzioni useresti",
    "Rispondi con una domanda concreta",
    "Scrivi il passaggio che ti crea più difficoltà"
  ],
  valore: [
    "Salva la sequenza e provala sul tuo prossimo lavoro",
    "Condividi il passaggio più utile con il tuo team",
    "Applica il primo passaggio e annota il risultato"
  ],
  vendita: [
    "Chiedi se questa soluzione è adatta al tuo caso",
    "Scrivici per conoscere condizioni e disponibilità",
    "Descrivi cosa vuoi ottenere per valutare la soluzione"
  ],
  "prova sociale": [
    "Chiedimi come leggere questo esempio nel tuo contesto",
    "Confronta il punto di partenza con il tuo",
    "Indica quale aspetto del caso vorresti approfondire"
  ]
};

const ctaContexts = [
  "Parti da un caso concreto",
  "Scegli un solo punto da approfondire",
  "Usa un esempio che puoi verificare",
  "Indica il contesto in una frase",
  "Prendi come riferimento un lavoro recente",
  "Considera prima il tuo obiettivo",
  "Parti da ciò che hai già provato",
  "Tieni a mente il vincolo più importante",
  "Confronta due situazioni simili",
  "Usa le informazioni che hai già",
  "Fissa una prossima azione semplice",
  "Indica da dove vuoi iniziare"
];

export const contentFormats = [
  "Reel parlato",
  "Carosello checklist",
  "Storia interattiva",
  "Mini audit",
  "Caso studio sintetico",
  "Post opinione forte",
  "Backstage ragionato",
  "Confronto prima/dopo",
  "Live breve",
  "Thread visuale",
  "Mappa decisionale",
  "FAQ strategica",
  "Demo guidata",
  "Breakdown di processo",
  "Sequenza stories",
  "Post salvabile",
  "Short verticale",
  "Analisi comparativa",
  "Test rapido",
  "Swipe file commentato",
  "Rubrica mito/realta",
  "Diagramma decisionale",
  "Duetto o risposta commento",
  "Serie in tre frame",
  "Micro tutorial screen",
  "Post manifesto",
  "Analisi di errore",
  "Timeline trasformazione",
  "Teardown di esempio",
  "Quiz con risposta ragionata",
  "Sintesi da newsletter",
  "Recap settimanale",
  "Prompt community",
  "Obiezione in stories",
  "Proof snapshot",
  "Guida rapida",
  "Mini intervista",
  "Post confronto prezzi/valore",
  "Routine da salvare",
  "Framework visuale",
  "Contenuto scenario",
  "Opinion poll",
  "Behind the numbers",
  "Post leva decisionale",
  "Matrice errore/soluzione",
  "Storia cliente anonima",
  "Checklist commentata",
  "Mini lezione a capitoli",
  "Carousel diagnostico",
  "Reel con lavagna",
  "Story sondaggio a bivio",
  "Post analisi trend",
  "Short con esempio pratico",
  "Audit di profilo tipo",
  "Sequenza FAQ in stories",
  "Carosello framework",
  "Post anti-obiezione",
  "Video risposta DM",
  "Mini case breakdown",
  "Post guida alla scelta",
  "Reel scenario reale",
  "Story prima/dopo",
  "Live Q&A verticale",
  "Post errore da evitare",
  "Carousel roadmap",
  "Demo senza vendita",
  "Post prova indiretta",
  "Rubrica strumenti",
  "Contenuto teardown",
  "Post posizione controcorrente",
  "Mini guida operativa",
  "Story con scala di priorita",
  "Reel checklist parlata",
  "Post insight da cliente",
  "Carosello segnali",
  "Video micro-consiglio",
  "Post benchmark",
  "Story quiz diagnostico",
  "Contenuto recap decisionale",
  "Post metodo in 3 step",
  "Reel comparativo",
  "Carosello salva-tempo",
  "Post rischio/opportunita",
  "Story richiesta opinione"
];

export const contentTypes = [
  "Educativo ad alta densita",
  "Autorita e metodo",
  "Conversazione guidata",
  "Prova sociale",
  "Conversione morbida",
  "Diagnosi del problema",
  "Backstage professionale",
  "Comparativo",
  "Storytelling operativo",
  "Community prompt",
  "Valore pratico",
  "Obiezione risolta",
  "Trend filtrato",
  "Offerta contestualizzata",
  "Visione di mercato",
  "Routine esperta",
  "Errore evitabile",
  "Risorsa salvabile",
  "Mini framework",
  "Decision aid",
  "Contrasto narrativo",
  "Segnale di mercato",
  "Guida alla scelta",
  "Prova di processo",
  "Riposizionamento",
  "Analisi di rischio",
  "Principio operativo",
  "Sintesi direzionale",
  "Contenuto ponte",
  "Asset commerciale leggero"
];

export const materials = [
  "video selfie con apertura netta",
  "3 slide con punti essenziali",
  "screenshot annotato",
  "nota vocale trasformata in scaletta",
  "prima pagina di checklist",
  "micro caso con contesto e risultato",
  "sequenza di stories con sondaggio",
  "grafico semplice o matrice 2x2",
  "clip backstage del processo",
  "domanda box gia preparata",
  "bozza visual con titolo forte",
  "lista di errori da ordinare",
  "screen recording breve",
  "foto del workspace o materiale reale",
  "quote card con insight proprietario",
  "mini script in tre blocchi",
  "comparazione su due colonne",
  "risorsa PDF o lead magnet",
  "testimonianza pulita e contestualizzata",
  "outline per live di 10 minuti",
  "schema problema-causa-soluzione",
  "3 domande raccolte da clienti o follower",
  "elenco di obiezioni reali",
  "mini storyboard verticale",
  "foto di un dettaglio operativo",
  "tabella con criteri di scelta",
  "messaggio DM anonimizzato",
  "clip con gesto o processo concreto",
  "bozza di sondaggio a due opzioni",
  "prima/dopo testuale in due righe",
  "lista di segnali da osservare",
  "template visuale con 4 blocchi",
  "micro prova numerica contestualizzata",
  "nota con insight personale",
  "screen di calendario editoriale",
  "domanda provocatoria per apertura",
  "mini script hook-sviluppo-cta",
  "raccolta di screenshot social proof",
  "asset brand con palette coerente",
  "clip B-roll del contesto reale",
  "bozza di matrice priorita/impatto",
  "elenco di alternative da confrontare",
  "frase guida per voice-over",
  "mappa mentale del contenuto",
  "visual con errore evidenziato",
  "checklist stampabile in 5 punti",
  "foto prodotto o servizio in uso",
  "outline di caso studio anonimo",
  "script per stories in 4 schermate",
  "grafico progresso o trasformazione",
  "lista di parole da evitare",
  "domanda box con contesto iniziale",
  "proof screenshot con dati sensibili coperti",
  "carosello grezzo in 6 slide",
  "clip verticale da 12 secondi",
  "titolo alternativo per A/B test",
  "esempio prima/dopo senza promessa",
  "pagina note con criteri decisionali",
  "voice memo da trasformare in hook",
  "bozza di offerta contestualizzata",
  "sintesi di feedback ricevuto",
  "lista di falsi miti del mercato",
  "sequenza di 3 visual coerenti",
  "micro tutorial registrato da schermo",
  "schema cosa fare/cosa evitare",
  "foto team, studio o backstage",
  "citazione proprietaria da riformulare",
  "elenco di casi limite frequenti",
  "mini tabella costi/benefici",
  "spunto da recensione o testimonianza",
  "clip con errore corretto in tempo reale",
  "visual con timer o step progressivi",
  "scaletta per intervista breve",
  "lista di domande per community",
  "screenshot analytics commentato",
  "sequenza di esempi buoni/cattivi",
  "bozza di risorsa scaricabile",
  "foto di materiale fisico o digitale",
  "outline per recap settimanale",
  "script di risposta a obiezione",
  "mappa contenuti awareness-fiducia-vendita",
  "mini libreria di hook alternativi",
  "nota su rischio da chiarire",
  "screen recording con passaggi essenziali",
  "visual comparativo con due scenari",
  "traccia per post opinione ragionata",
  "bozza di checklist per salvataggi",
  "asset CTA con parola chiave",
  "raccolta di commenti da trasformare",
  "mini prova visiva del processo",
  "schema situazione-errore-correzione"
];

export const weeklyChecklists = [
  "Allinea ogni contenuto a una fase del funnel, non solo a un tema.",
  "Prepara hook, visual e CTA prima di aprire l'editor.",
  "Bilancia almeno un contenuto salvabile con uno conversazionale.",
  "Controlla che due post consecutivi non chiedano la stessa azione.",
  "Raccogli segnali reali: commenti, DM, salvataggi, risposte alle stories.",
  "Trasforma una domanda ricevuta in contenuto di fiducia.",
  "Mantieni un asset di prova sociale pronto per fine settimana.",
  "Rivedi le CTA: una per conversazione, una per salvataggio, una per conversione.",
  "Riusa un insight, non la stessa forma.",
  "Chiudi la settimana con una lettura: cosa ha mosso attenzione vera?",
  "Verifica che ogni post abbia una sola azione richiesta.",
  "Alterna almeno tre format nella settimana.",
  "Inserisci un contenuto che riduca il rischio percepito.",
  "Prepara una prova concreta prima del contenuto commerciale.",
  "Rileggi gli hook eliminando parole vaghe.",
  "Trasforma un commento in una domanda per stories.",
  "Controlla che il contenuto vendita arrivi dopo fiducia o prova.",
  "Sposta i post simili a distanza di almeno 48 ore.",
  "Aggiungi un asset visivo reale quando parli di metodo.",
  "Segna quali contenuti generano conversazioni, non solo like.",
  "Usa una CTA diversa per post consecutivi.",
  "Crea una cartella con materiali pronti per la settimana.",
  "Rimuovi le promesse troppo assolute dal copy.",
  "Controlla che il piano non sembri una lista casuale di idee.",
  "Mantieni un contenuto leggero per riattivare il pubblico.",
  "Prepara varianti di apertura prima di registrare.",
  "Raccogli una prova sociale anche piccola ma verificabile.",
  "Controlla se il pubblico capisce cosa fare dopo ogni contenuto.",
  "Dedica un blocco a risposte DM e follow-up.",
  "Rivedi il ritmo: attenzione, valore, fiducia, azione.",
  "Usa dati e segnali senza trasformarli in promesse.",
  "Taglia una CTA se il contenuto e ancora troppo freddo.",
  "Metti i contenuti piu densi nei giorni di maggiore attenzione.",
  "Crea una variante breve per riuso multi piattaforma.",
  "Prepara sottotitoli leggibili per i video verticali.",
  "Sostituisci un contenuto generico con una diagnosi specifica.",
  "Verifica che ogni card abbia materiale producibile in poco tempo.",
  "Inserisci un contenuto ponte tra valore e offerta.",
  "Non ripetere lo stesso tono emotivo per tre post di fila.",
  "Usa una storia concreta quando la settimana sembra troppo didattica.",
  "Chiudi almeno un contenuto con domanda aperta.",
  "Controlla che le prove sociali siano contestualizzate.",
  "Fai emergere un criterio di scelta, non solo un vantaggio.",
  "Prepara una risposta pubblica a un dubbio ricevuto.",
  "Bilancia contenuti rapidi e contenuti salvabili.",
  "Rimuovi esempi troppo astratti prima della pubblicazione.",
  "Sposta una CTA commerciale se manca ancora fiducia.",
  "Tieni un contenuto di backup per giorni con poco tempo.",
  "Misura salvataggi, risposte e click separatamente.",
  "Aggiorna il calendario con segnali emersi in settimana.",
  "Crea una mini serie se un tema genera risposte.",
  "Controlla che il weekend non sia solo riempitivo.",
  "Prepara una domanda box collegata al post precedente.",
  "Usa un contenuto di backstage per rendere umano il metodo.",
  "Inserisci un confronto quando il pubblico non sa scegliere.",
  "Evita due contenuti consecutivi con stessa struttura narrativa.",
  "Programma il contenuto piu commerciale dopo un asset di fiducia.",
  "Trasforma una metrica in insight, non in vanto.",
  "Crea una versione sintetica per stories.",
  "Raccogli screenshot e feedback con consenso o anonimizzazione.",
  "Controlla se il piano parla al livello di esperienza corretto.",
  "Semplifica un contenuto se richiede troppi asset.",
  "Aggiungi una domanda di qualificazione quando l'obiettivo e lead.",
  "Rendi chiaro il motivo per cui il pubblico dovrebbe salvare.",
  "Prepara titoli alternativi per i post chiave.",
  "Evita frasi che sembrano garanzia di risultato.",
  "Usa almeno un esempio applicabile senza comprare nulla.",
  "Prepara una sequenza DM coerente con la CTA.",
  "Mantieni una prova sociale separata dalla vendita diretta.",
  "Chiudi la settimana con una revisione di qualita, non solo numeri.",
  "Archivia i contenuti migliori come asset riutilizzabili.",
  "Controlla che il piano non copi parole interne al form.",
  "Sostituisci un format ripetuto con una story o un audit.",
  "Aggiungi un contenuto che faccia emergere obiezioni.",
  "Prepara materiali prima di scegliere musica o trend.",
  "Verifica che ogni contenuto abbia un perche strategico.",
  "Riduci il numero di CTA se il pubblico e freddo.",
  "Inserisci un momento di ascolto community.",
  "Rendi la proposta chiara senza promettere risultati automatici.",
  "Rileggi il calendario come sequenza, non come singoli post."
];

export const practicalActions = [
  "scrivi una scaletta in tre blocchi: tensione, criterio, prossima azione",
  "apri con una domanda che seleziona chi ha davvero il problema",
  "mostra un esempio concreto e chiudi con una scelta semplice",
  "ordina le idee in una matrice prima di creare il visual",
  "registra una versione breve e una piu completa dello stesso insight",
  "prepara due hook alternativi e scegli quello meno generico",
  "inserisci una prova concreta prima della CTA",
  "usa un caso anonimo per rendere pratico il ragionamento",
  "trasforma un'obiezione in passaggi di risposta",
  "chiudi con una domanda che apre conversazioni qualificate",
  "riduci il contenuto a una sola decisione da prendere",
  "aggiungi un esempio di errore e una correzione immediata",
  "collega il contenuto al post precedente con una frase ponte",
  "prepara il visual prima di rifinire il testo",
  "taglia ogni promessa che sembri garantire risultati",
  "scegli un dato, un segnale o un feedback da interpretare",
  "crea una mini sequenza stories dopo il post principale",
  "rendi la CTA coerente con la temperatura del pubblico",
  "separa il messaggio educativo dalla proposta commerciale",
  "usa un confronto per far percepire il criterio di scelta",
  "prepara un asset salvabile con massimo cinque punti",
  "trasforma la domanda piu frequente in diagnosi rapida",
  "aggiungi un dettaglio operativo che aumenti credibilita",
  "verifica che il contenuto sia comprensibile senza caption lunga",
  "metti la parte piu forte nei primi tre secondi",
  "prepara una chiusura che chieda una risposta precisa",
  "scegli un solo segmento di pubblico per il contenuto",
  "trasforma il tema in una decisione pratica da facilitare",
  "aggiungi un passaggio visivo che chiarisca il metodo",
  "scrivi prima la CTA e costruisci il contenuto a ritroso",
  "sostituisci un aggettivo con una prova o un dettaglio",
  "apri con il costo nascosto di un errore comune",
  "prepara una versione stories con domanda finale",
  "crea un confronto tra approccio istintivo e approccio guidato",
  "usa una sequenza prima, criterio, azione",
  "inserisci una pausa narrativa prima del punto chiave",
  "rendi esplicito cosa non fare dopo aver visto il contenuto",
  "collega il materiale a un risultato osservabile ma non promesso",
  "prepara una slide con il criterio piu importante",
  "scegli un esempio piccolo invece di una panoramica ampia",
  "trasforma una frase vaga in un passaggio verificabile",
  "usa una domanda di autovalutazione a meta contenuto",
  "chiudi con un invito proporzionato alla fase funnel",
  "scrivi una nota operativa da usare come caption breve",
  "prepara un'apertura che faccia riconoscere il problema",
  "mostra un errore e poi il criterio per evitarlo",
  "usa un dettaglio di processo per sostenere l'autorevolezza",
  "scegli un materiale reale prima di scegliere il format",
  "trasforma un insight in una mini procedura",
  "crea una scaletta con massimo quattro passaggi",
  "rendi la proposta una conseguenza del ragionamento",
  "prepara una domanda che faccia emergere intenzione",
  "usa il contenuto per qualificare, non solo attirare",
  "spezza il messaggio in apertura, prova, invito",
  "aggiungi una micro-storia se il contenuto sembra freddo",
  "elimina ogni frase che l'utente potrebbe aver gia letto altrove",
  "costruisci il visual intorno al contrasto principale",
  "seleziona una sola obiezione e trattala a fondo",
  "trasforma il contenuto in una risorsa da salvare",
  "prepara una frase ponte verso il contenuto successivo",
  "usa una domanda box per raccogliere esempi reali",
  "scrivi il punto di vista prima dell'esempio",
  "mostra la differenza tra sintomo e causa",
  "chiudi con una richiesta facile da completare",
  "prepara una versione breve per chi scopre il profilo oggi",
  "scegli una prova laterale invece di un'affermazione forte",
  "metti una scelta concreta al centro del contenuto",
  "usa un audit leggero per rendere utile il post",
  "trasforma una metrica in una lettura pratica",
  "prepara due titoli e scegli quello piu specifico",
  "inserisci un elemento umano senza perdere precisione",
  "rendi il contenuto applicabile in meno di dieci minuti",
  "collega la CTA a un beneficio operativo immediato",
  "usa una sequenza di tre esempi rapidi",
  "mostra cosa cambia quando il criterio viene applicato",
  "prepara una mini check prima di invitare all'azione",
  "trasforma il contenuto in una conversazione privata possibile",
  "riduci il numero di concetti finche resta un messaggio netto",
  "usa una comparazione per far percepire maturita",
  "prepara una prova di processo invece di una promessa",
  "scrivi una chiusura che non sembri pressione",
  "inserisci un segnale da monitorare nei prossimi giorni",
  "prepara una domanda di follow-up coerente con la CTA",
  "ordina il contenuto dal problema piu urgente al passo piu leggero",
  "scegli un contenuto che completi, non replichi, il giorno precedente",
  "crea un passaggio di fiducia prima della proposta",
  "usa il materiale piu credibile, non quello piu decorativo",
  "sostituisci un esempio generico con un caso plausibile",
  "rendi il contenuto autonomo anche senza spiegazioni extra",
  "prepara una struttura con apertura, frizione, criterio, invito",
  "usa una domanda iniziale che non abbia risposta ovvia",
  "trasforma un falso mito in una decisione migliore",
  "chiudi con una micro-azione osservabile",
  "collega il contenuto a una fase precisa della relazione"
];

export const quickTips = [
  "Non chiedere vendita se il contenuto non ha prima costruito contesto.",
  "Una CTA specifica batte tre inviti generici.",
  "Il contenuto deve far capire una scelta, non solo informare.",
  "Se sembra troppo astratto, aggiungi un caso o un numero contestuale.",
  "Mantieni una sola idea centrale per card.",
  "Evita parole assolute: rendono il piano meno credibile.",
  "Il valore percepito aumenta quando mostri il criterio dietro la scelta.",
  "Usa DM e commenti come segnali, non come semplice metrica vanity.",
  "La ripetizione utile e di tema; la forma deve cambiare.",
  "Un contenuto commerciale funziona meglio dopo fiducia o prova.",
  "Se il pubblico e freddo, chiedi una micro-azione.",
  "La prova sociale deve spiegare il contesto, non solo mostrare un risultato.",
  "Un buon post salvabile risolve una decisione ricorrente.",
  "Le stories servono a leggere domanda, non solo a riempire il calendario.",
  "Un contenuto premium lascia una prossima azione chiara.",
  "Se il format si ripete, cambia punto di vista o materiale.",
  "Non trasformare ogni insight in offerta.",
  "Il backstage funziona quando rivela metodo, non casualita.",
  "La promessa va sostituita con processo e criteri.",
  "Il piano e una base operativa: adatta esempi e voce al brand."
];

export const engagementTactics = angleStarts.flatMap((start) =>
  ["domanda a scelta", "sondaggio a bivio", "commento guidato"].map((mode) => `${mode} su ${start}`)
);

export const socialProofIdeas = strategyMoves.flatMap((move) =>
  ["con evidenza anonima", "con contesto prima/dopo", "con dettaglio di processo"].map((mode) => `${move} ${mode}`)
);

export const softSellIdeas = strategicFrames.flatMap((frame) =>
  ["invito a diagnosi", "risorsa ponte", "proposta leggera", "follow-up in DM", "call to clarity"].map((mode) => `${mode} ${frame}`)
);

export const funnelSequences: Record<Goal, FunnelPhase[]> = {
  "crescita follower": ["awareness", "valore", "engagement", "fiducia", "awareness", "prova sociale", "engagement"],
  vendite: ["awareness", "fiducia", "valore", "prova sociale", "vendita", "engagement", "vendita"],
  "lead generation": ["awareness", "valore", "fiducia", "engagement", "prova sociale", "vendita", "fiducia"],
  "personal brand": ["awareness", "fiducia", "engagement", "valore", "prova sociale", "awareness", "vendita"],
  engagement: ["awareness", "engagement", "valore", "engagement", "fiducia", "prova sociale", "engagement"]
};

const baseFunnelPatterns: FunnelPhase[][] = [
  ["awareness", "valore", "fiducia", "engagement", "prova sociale", "vendita"],
  ["awareness", "engagement", "valore", "fiducia", "vendita", "prova sociale"],
  ["valore", "awareness", "fiducia", "engagement", "prova sociale", "vendita"],
  ["awareness", "fiducia", "prova sociale", "valore", "engagement", "vendita"],
  ["engagement", "awareness", "valore", "fiducia", "vendita", "prova sociale"],
  ["awareness", "valore", "engagement", "fiducia", "vendita", "prova sociale"],
  ["fiducia", "awareness", "valore", "prova sociale", "engagement", "vendita"],
  ["awareness", "engagement", "fiducia", "valore", "prova sociale", "vendita"],
  ["valore", "fiducia", "awareness", "engagement", "vendita", "prova sociale"],
  ["awareness", "prova sociale", "valore", "fiducia", "engagement", "vendita"],
  ["engagement", "valore", "fiducia", "awareness", "prova sociale", "vendita"],
  ["awareness", "fiducia", "engagement", "valore", "prova sociale", "vendita"],
  ["valore", "engagement", "awareness", "fiducia", "prova sociale", "vendita"],
  ["awareness", "valore", "prova sociale", "fiducia", "engagement", "vendita"],
  ["fiducia", "valore", "engagement", "awareness", "prova sociale", "vendita"]
];

export const funnelPatterns: FunnelPhase[][] = baseFunnelPatterns.flatMap((pattern): FunnelPhase[][] => [
  pattern,
  [...pattern.slice(1), ...pattern.slice(0, 1)],
  [...pattern.slice(2), ...pattern.slice(0, 2)],
  [...pattern.slice(3), ...pattern.slice(0, 3)]
]);

export const phaseWeights: Record<FunnelPhase, number> = {
  awareness: 18,
  fiducia: 18,
  engagement: 17,
  valore: 17,
  vendita: 15,
  "prova sociale": 15
};

export const platformBias: Record<Platform, string[]> = {
  Instagram: ["Reel parlato", "Carosello checklist", "Sequenza stories", "Post salvabile", "Mini audit"],
  TikTok: ["Short verticale", "Post opinione forte", "Test rapido", "Backstage ragionato", "Reel parlato"],
  Facebook: ["Post opinione forte", "Live breve", "FAQ strategica", "Caso studio sintetico", "Community prompt"],
  "Multi piattaforma": ["Reel parlato", "Carosello checklist", "Short verticale", "Thread visuale", "Sequenza stories"]
};

export const toneModifiers: Record<Tone, string[]> = {
  autorevole: ["con taglio netto", "con criteri chiari", "senza frasi decorative"],
  empatico: ["partendo da una tensione reale", "con linguaggio vicino", "facendo sentire ordine"],
  diretto: ["andando subito al punto", "con contrasto evidente", "senza preamboli"],
  ispirazionale: ["aprendo una visione", "con ritmo narrativo", "collegando scelta e identita"],
  premium: ["alzando percezione di valore", "con essenzialita elegante", "mostrando metodo prima del risultato"],
  educativo: ["con passaggi applicabili", "rendendo semplice il criterio", "con esempi compatti"]
};

export const businessLens: Record<BusinessType, string[]> = {
  creator: ["relazione creator-community", "voce personale riconoscibile", "rituale editoriale"],
  professionista: ["fiducia consulenziale", "diagnosi del problema", "criterio professionale"],
  ecommerce: ["decisione d'acquisto", "prova prodotto", "riduzione del rischio"],
  agenzia: ["metodo di lavoro", "prova di processo", "lettura strategica"],
  "local business": ["prossimita", "esperienza reale", "motivo per tornare"],
  startup: ["posizionamento", "adozione", "chiarezza del problema"]
};

export const experienceLens: Record<ExperienceLevel, string[]> = {
  principiante: ["spiega il criterio senza gergo", "usa esempi semplici", "riduci il numero di step"],
  intermedio: ["aggiungi trade-off pratici", "mostra alternative", "dai un framework leggero"],
  avanzato: ["porta insight controintuitivi", "usa benchmark", "mostra decisioni di qualita"]
};

export const strategies = strategyMoves.flatMap((move) =>
  strategicFrames.map((frame) => `${move} ${frame}`)
);

export const angles = angleStarts.flatMap((start) =>
  angleEnds.map((end) => `${start} ${end}`)
);

export const hooks = hookOpeners.flatMap((opener) =>
  hookClosers.map((closer) => `${opener} ${closer}`)
);

export function ctasForPhase(phase: FunnelPhase) {
  return ctaIntentsByPhase[phase].flatMap((intent) =>
    ctaContexts.map((context) => `${intent}. ${context}.`)
  );
}

export const ctas = (Object.keys(ctaIntentsByPhase) as FunnelPhase[]).flatMap(ctasForPhase);

export const phaseObjectiveCopy: Record<FunnelPhase, string[]> = {
  awareness: [
    "Attirare attenzione fredda",
    "Aprire un problema sentito",
    "Rendere memorabile un insight"
  ],
  fiducia: [
    "Costruire credibilita",
    "Mostrare metodo e cura",
    "Ridurre percezione di rischio"
  ],
  engagement: [
    "Stimolare risposta attiva",
    "Far emergere bisogni reali",
    "Creare micro conversazioni"
  ],
  valore: [
    "Dare uno strumento applicabile",
    "Ordinare la complessita",
    "Far salvare il contenuto"
  ],
  vendita: [
    "Guidare verso azione commerciale",
    "Rendere chiara la prossima scelta",
    "Convertire domanda latente"
  ],
  "prova sociale": [
    "Rendere visibile la trasformazione",
    "Usare evidenze concrete",
    "Dimostrare affidabilita"
  ]
};
