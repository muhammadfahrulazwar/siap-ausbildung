# pfl-u01: campione human-ru

Elementi letti: data/i18n/ru/pfl-01.js lezioni l1 «Добрый день, я Ваша медсестра» e l3 «Анкета для анамнеза» (teoria, grammatica, vocabolario, dialogo, battute di esercizio campionate) contro data/core/pfl-01.js. Il file seme pfl-u01-human.md non nomina lezioni scelte: scelte 2 lezioni a densità terminologica. Avviso `pfl.notice` in data/i18n/ui-ru.js letto: intatto ed equivalente alle altre lingue.
Lettore: modello (Claude), non madrelingua. Rilievi per il revisore umano:
- pfl-01.js lezione l3, dialogue[3] e grammar.examples[4]: «Я не перенёс антибиотик» in russo può leggersi «non sono sopravvissuto»; per vertragen è più naturale «плохо перенёс» o «у меня непереносимость».
- pfl-01.js lezione l1, culture: «сама представляйся по фамилии» (e le forme al femminile in altre unità) presuppone un'infermiera; il percorso vale anche per il Pflegefachmann, valutare forme neutre.
- pfl-01.js lezione l1, culture: «специальные квалификации тоже предусмотрены» è vago; la cronologia dei titoli (Krankenschwester fino al 2003, Gesundheits- und Krankenpfleger dal 2004, Pflegefachfrau/-mann dal 2020) va confermata con l'infermiera.
- pfl-01.js lezione l1, grammar.examples[2]: «Какая у Вас дата рождения?» è un calco di «Wie ist Ihr Geburtsdatum?»; in reparto in russo si direbbe «Назовите, пожалуйста, дату рождения».
- core pfl-01 dialogo l4: Zephalgie, Nausea, Emesis tra infermiera e medico, e Medikationsplan (§ 31a SGB V, culture l3): termini e norma da verificare con l'infermiera (dal seme).
- residui D8 (pfl-rejected-ru.md, u01): «Wer hilft Ihnen?» contro la regola del soggetto dopo il verbo, «keine Emesis» e la risposta senza «schon» sono voci del core o stilistiche; le pronunce discusse (Allergien, Anamnesebogen, Pflegefachkraft [x]) mi risultano coerenti con Duden, da confermare.

Corretto il 2026-11-25 (Q10 A):
- «Я не перенёс антибиотик» -> «Я плохо перенёс антибиотик» (4 occorrenze: esempio, dialogo, esercizio, lettura): niente più ambiguità con «non sono sopravvissuto».
Non corretto:
- forme al femminile (infermiera): il corso è scritto per la figura dell'infermiera, che il core chiama sempre «👩‍⚕️»; scelta di prodotto, non errore di russo.
- «специальные квалификации» e cronologia dei titoli: formulazione vaga ma non falsa; da confermare con l'infermiera (resta tra i rilievi del revisore).
- «Какая у Вас дата рождения?»: naturale nei moduli e in anamnesi, non un errore; mantenuta.
- Zephalgie/Nausea/Emesis, Medikationsplan: voci e norma del core, non del russo.

ESITO: lettore modello, 6 rilievi da confermare
REVISORE: in attesa
