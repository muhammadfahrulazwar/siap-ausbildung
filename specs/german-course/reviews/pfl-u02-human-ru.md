# pfl-u02: campione human-ru

Elementi letti: data/i18n/ru/pfl-02.js lezioni l2 «Значения и единицы измерения» e l3 «Температура, пульс и сахар в крови» (teoria, grammatica, vocabolario, dialogo l2, culture) contro data/core/pfl-02.js. Il seme pfl-u02-human.md non nomina lezioni scelte. Avviso `pfl.notice` intatto in ui-ru.js.
Lettore: modello (Claude), non madrelingua. Rilievi per il revisore umano:
- pfl-02.js lezione l2, contrast: la resa «der obere und der untere Wert» dopo «вслух» contraddice theory[0], che dice di leggere «hundertzwanzig zu achtzig»; chiarire che sono due modi.
- pfl-02.js lezione l2, vocab[2] (Puls): la glossa «частота сердечных сокращений измеряется по пульсу, но это не одно и то же» è confusa; sostituire con una definizione semplice.
- pfl-02.js lezione l2, dialogue[5]: «в лист» per Kurve; in russo la scheda si chiama «температурный лист» o «лист наблюдения», «лист показателей» non è standard.
- pfl-02.js lezione l3, grammar.table.rows[3]: «die Überwärmung» come parola del paziente per Hyperthermie è poco attestata in tedesco (più comune «Überhitzung»); da confermare con l'infermiera, insieme a «der Sauerstoffwert».
- pfl-02.js lezione l3, vocab[4] e table.rows[0]: Herzrasen glossato «тахикардия, сердцебиение»; in russo clinico «сердцебиение» è la sensazione e «тахикардия» il dato misurato, distinzione presente nella tabella ma non nella glossa (residuo D8 della coppia, voce del core).
- pfl-02.js lezione l3, contrast: il confronto «сердцебиение» n. contro «der Herzschlag» m. mette a paragone parole non equivalenti a Herzrasen e confonde; riscrivere o togliere.
- pfl-02.js lezione l3, trap: la frase su Hypotonie («русскоговорящему стоит всё же помнить, что слово означает давление») è contorta; il termine russo coincide, bastano due righe.
- seed e culture: «tiefer Blutdruck» come uso svizzero, RR da Riva-Rocci e la conversione 1 mmol/l ≈ 18 mg/dl (60 mg/dl = 3,3 mmol/l, corretta) da confermare con l'infermiera.

Corretto il 2026-11-25 (Q10 A):
- lezione l2: tolto «вслух — der obere und der untere Wert», in contraddizione con theory[0] (si legge «hundertzwanzig zu achtzig»).
- vocab Puls: glossa confusa sostituita con «пульс (число ударов в минуту)».
- Kurve: «лист показателей» -> «лист наблюдения» (e «температурный лист» nel testo di cultura), «в лист» -> «в лист наблюдения».
- Herzrasen: glossa «сердцебиение, ощущение учащённого пульса (слово для пациента)»; tolto il confronto non equivalente con der Herzschlag (sostituito da una riga sugli articoli); trap Hypotonie ridotto a una frase.
- Oberarm: «руку» -> «плечо» dove il core dice Oberarm (esempio, ordine, dialogo, esercizi).
- «ab/an всегда стоит в конце» -> «в простой форме ... стоит в конце».
Non corretto:
- «die Überwärmung», «der Sauerstoffwert»: voci del core, da confermare con l'infermiera.
- «tiefer Blutdruck», RR, conversione mg/dl e mmol/l: affermazioni corrette (60 mg/dl = 3,3 mmol/l), da confermare con l'infermiera.

ESITO: lettore modello, 8 rilievi da confermare
REVISORE: in attesa
