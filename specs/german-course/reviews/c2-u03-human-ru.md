# c2-u03: campione human-ru

Elementi letti: lezione c2-u03-l3 (c2-01.js, lesson:c2-u03-l3) (seme: c2-u03-human.md) (russo in data/i18n/ru/ contro il tedesco in data/core/)
Lettore: modello (Claude), non madrelingua. Rilievi per il revisore umano:
- c2-01.js lesson:c2-u03-l3 objectives[3]: contiene tag <em> (riga 1248); views-lesson.js:78 passa gli obiettivi da esc(), quindi lo studente vede i tag letterali; da togliere (difetto di resa, non solo di lingua)
- c2-01.js lesson:c2-u03-l3 theory[2] (trap): «ударение падает ближе к концу слова» e «русскоговорящий склонен ставить ударение как в русском аналоге» sono dubbi: феномЕн, верифицировАть hanno lo stesso accento, e Gremium/Kriterium/Spektrum non lo hanno vicino alla fine
- c2-01.js lesson:c2-u03-l3 theory[2] (contrast): «консеквенция» in elenco non è parola naturale; «последствие» o «следствие»
- residui D8 archiviati (stilistici, c2-rejected-ru.md, c2-u03): theory[2].contrast «ordinär» falso amico di «ординарный» (la differenza di valore è il punto didattico, ma «ординарный» in russo può già essere spregiativo); grammar.examples[0] «Этот тезис» per «Die These» (scelta di naturalezza); lessons[0].vocab[5] «Unterton» come «подтекст», fuori dalla lezione letta

Corretto il 2026-11-25 (Q10 A):
- theory[2].trap: tolta l'affermazione che l'accento cada verso la fine e che il russofono lo trasferisca; ora «проверяй ударение по словарю» con esempi di accenti diversi (Phänomen, Prämisse, konsistent, verifizieren, Gremium, Spektrum).
- theory[2].contrast: «консеквенция» sostituito (предпосылка, последствие, устаревший, амбивалентный).

- Non corretto: objectives[3] con tag <em>: nel file i tag non ci sono più; residui stilistici su «ординарный», «Этот тезис» e «Unterton» (scelte di naturalezza o fuori dalla lezione).

ESITO: lettore modello, 4 rilievi da confermare
REVISORE: in attesa
