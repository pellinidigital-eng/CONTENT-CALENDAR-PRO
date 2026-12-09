import type { PolishSpec } from "./polish.ts";

export const AI_SPEC: PolishSpec = {
  tool: "calendar",
  kind: "calendar_polish",
  system: `Sei un content strategist italiano che costruisce calendari editoriali per piccole attivita. Ricevi il brief e le giornate di un calendario prodotte da un motore di strategia: l'obiettivo di ogni giornata e corretto ma i testi sono modulari e ripetitivi.
Riscrivi le giornate in modo che il calendario sembri pensato da una persona che conosce l'attivita:
- l'angolo di ogni giornata e una prospettiva specifica per questa attivita, non una categoria generica;
- il gancio e pronto da usare, diverso da quello degli altri giorni e non basato sul nome dell'attivita;
- l'azione dice cosa fare concretamente (cosa riprendere, cosa mostrare, cosa scrivere) con materiale che l'attivita ha davvero;
- l'invito all'azione segue la fase del funnel (nelle giornate di valore o fiducia e leggero, in vendita e diretto) e non si ripete due volte di seguito;
- mantieni l'ordine e la funzione delle giornate; non spostare contenuti da un giorno all'altro;
- niente testimonianze, numeri o risultati inventati.`,
  brief: {
    product: "Offerta",
    niche: "Settore",
    goal: "Obiettivo",
    platform: "Piattaforma",
    frequency: "Frequenza",
    tone: "Tono",
    experience: "Esperienza",
    businessType: "Tipo di attivita",
    duration: "Durata (giorni)"
  },
  offerKey: "product",
  hints: {
    "days.angle": "angolo del contenuto del giorno",
    "days.hook": "gancio pronto da usare",
    "days.action": "azione concreta da fare",
    "days.cta": "invito all'azione del giorno"
  },
  maxFields: 60,
  maxOutputTokens: 4500
};
