/* ============================================================
   Strings in the student's language (ru) for data/core/c2-01.js.
   Keys refer to ids in the neutral layer; arrays join by index, so
   their length must match core. Checked by scripts/parity.mjs.
   ============================================================ */
LINGUAI.addStrings("ru", {
  "unit:c2-u01": {
    title: "Распространённые определения",
    grammarNote: "Распространённое причастное определение (die seit Jahren geforderte Reform) · Partizip I и Partizip II в роли определения · Gerundivum: zu + Partizip I (die zu lösende Aufgabe) · Funktionsverbgefüge в научной и публицистической прозе (zur Anwendung kommen, Rechnung tragen, in Abrede stellen)"
  },
  "lesson:c2-u01-l1": {
    theme: "Научная и эссеистическая проза",
    title: "Распространённое причастное определение",
    objectives: [
      "узнавать артикль и существительное, между которыми заключено распространённое определение",
      "читать определение с несколькими зависимыми словами и понимать его строение",
      "превращать придаточное определительное в определение и обратно",
      "выбирать между Partizip I и Partizip II"
    ],
    theory: [
      {
        h: "Придаточное, сжатое перед существительным",
        p: "В письменном немецком причастие может взять с собой свои зависимые слова и встать между артиклем и существительным: <em>die seit Jahren von Fachleuten geforderte Reform</em>. Это сжатое придаточное определительное: <em>die Reform, die seit Jahren von Fachleuten gefordert wird</em>. Артикль открывает скобку, существительное её закрывает, а всё, что между ними, относится к причастию (кроме сочинённых с ним определений), которое стоит прямо перед существительным и получает окончание прилагательного. <strong>Partizip II</strong> у переходных глаголов имеет пассивное значение, и оно не всегда указывает на завершённость (<em>die vorgelegten Daten</em>, представленные данные), а у непереходных, как правило, обозначает завершённое действие, но значение зависит от глагола и контекста (<em>die gestiegenen Kosten</em>, выросшие расходы); <strong>Partizip I</strong> обозначает действие активное и одновременное (<em>die vorliegenden Gutachten</em>, имеющиеся в распоряжении экспертные заключения)."
      },
      {
        h: "Как это читать",
        p: "Если после артикля стоит предлог или второй артикль (<em>die von der ..., der dem ...</em>), жди распространённого определения: перепрыгни вперёд к существительному и найди перед ним склонённые причастия (их может быть несколько, сочинённых), затем вернись и прочитай зависимые слова каждого из них. Внутри порядок слов как в придаточном: сначала зависимые слова, причастие в конце, как глагол в конце придаточного. Возвратное местоимение остаётся внутри: <em>die sich verschärfende Wohnungsnot</em>. Два сочинённых определения без союза разделяются запятой: <em>die in der Studie befragten, überwiegend jungen Erwachsenen</em>; с <em>und</em> запятая не нужна: <em>die angekündigte und vielfach kritisierte Reform</em>."
      },
      {
        contrast: "В русском причастный оборот свободно стоит и перед существительным, и после него, причём после него он обычно обособляется запятыми и звучит естественнее: <em>реформа, которой эксперты добиваются годами</em> или <em>реформа, требуемая экспертами уже много лет</em>. В немецком у склоняемого причастия с зависимыми словами нет такого выбора: вся группа стоит слева, между артиклем и существительным, а причастие замыкает её прямо перед существительным. Причастный оборот после существительного (<em>die Reform, seit Jahren von Fachleuten gefordert, ...</em>) существует, но это другая, несклоняемая и обособленная конструкция, редкая и книжная. Второе отличие: русские причастия делятся на действительные и страдательные, настоящего и прошедшего времени (<em>требующий, требуемый, потребовавший, потребованный</em>), а немецкий обходится двумя. Partizip I соответствует <em>-ущий / -ящий</em> (<em>vorliegend</em> = «имеющийся в наличии», <em>steigend</em> = «растущий»), Partizip II страдательного значения соответствует <em>-нный / -тый</em> (<em>vorgelegt</em> = «представленный»). Но Partizip II непереходных глаголов с <em>sein</em> соответствует русскому действительному причастию прошедшего времени: <em>die gestiegenen Kosten</em> это «возросшие затраты», <em>die über Jahrzehnte gewachsenen Strukturen</em> это «структуры, складывавшиеся десятилетиями»."
      },
      {
        trap: "Причастие страдательного залога в Perfekt в определении обычно обходится без <em>worden</em>: <em>die Daten, die erhoben worden sind</em> превращается в <em>die erhobenen Daten</em>, а не в <em>die erhoben wordenen Daten</em>. И не путай два причастия: <em>die steigenden Kosten</em> ещё растут, <em>die gestiegenen Kosten</em> уже выросли."
      },
      {
        tip: "Переводя на русский, разверни определение в придаточное или в причастный оборот после существительного. Когда пишешь по-немецки, начни с придаточного и определи роль существительного: если оно само совершает действие, одновременное с контекстом или обычное для него, нужен Partizip I (<em>die steigenden Kosten</em>); если действие уже завершилось у непереходного глагола, нужен Partizip II (<em>die gestiegenen Kosten</em>); если действие совершается над существительным, тоже Partizip II (<em>die Daten, die die Kommission vorgelegt hat</em> → <em>die von der Kommission vorgelegten Daten</em>, не <em>die vorlegenden Daten</em>). Затем убери относительное местоимение, склони причастие и поставь его прямо перед существительным; если исполнитель действия назван, он чаще всего вводится через <em>von</em> (иногда через <em>durch</em>)."
      }
    ],
    grammar: {
      title: "Распространённое причастное определение",
      note: "<b>артикль + зависимые слова + склонённое причастие + существительное</b>. Partizip II: пассивное значение или завершённое действие (<i>die vorgelegten Daten</i>). Partizip I: активное значение, одновременное действие (<i>die vorliegenden Gutachten</i>). Причастие получает окончание прилагательного; <i>worden</i> исчезает.",
      table: {
        head: ["придаточное", "распространённое определение"],
        rows: [
          ["die Reform, die seit Jahren gefordert wird", "die seit Jahren geforderte Reform"],
          ["die Daten, die die Kommission vorgelegt hat", "die von der Kommission vorgelegten Daten"],
          ["die Gutachten, die dem Gericht vorliegen", "die dem Gericht vorliegenden Gutachten"],
          ["die Wohnungsnot, die sich verschärft", "die sich verschärfende Wohnungsnot"]
        ]
      },
      examples: [
        { tr: "Реформа авторского права, которой эксперты добиваются уже много лет, по-прежнему заставляет себя ждать.", note: "Partizip II с двумя зависимыми словами: seit Jahren, von Fachleuten" },
        { tr: "Опрошенные в ходе исследования взрослые, по большей части молодые, демонстрировали на удивление низкое доверие к СМИ.", note: "два сочинённых определения, разделённых запятой" },
        { tr: "Жилищный кризис, обостряющийся уже десятилетиями, не является новым явлением.", note: "Partizip I возвратного глагола: sich остаётся внутри определения" },
        { tr: "Доклад опирается на данные, представленные комиссией прошлой осенью.", note: "Partizip II: von der Kommission указывает на исполнителя действия" },
        { tr: "Заключения, которыми располагает суд, противоречат друг другу по существенным пунктам.", note: "Partizip I с дативом, которого требует vorliegen" },
        { tr: "Модель, которую многие считают устаревшей, оказывается на удивление прочной.", note: "für ... halten: предикатив остаётся внутри определения" }
      ]
    },
    vocab: [
      "трактат, научная работа",
      "находка, результат (исследования)",
      "экспертное заключение",
      "гипотеза",
      "предмет, тема (исследования)",
      "исследование, расследование",
      "представлять (документ)",
      "оказываться",
      "доказывать, подтверждать",
      "основываться на",
      "преимущественно, по большей части",
      "решающий, решающим образом"
    ],
    exercises: [
      {
        q: "В эссе: «Die von der Regierung im Frühjahr angekündigte und von der Opposition scharf kritisierte Reform ist bis heute nicht umgesetzt.» Что является подлежащим предложения?",
        opts: [
          "die Reform вместе со всем определением",
          "die Regierung",
          "die Opposition"
        ],
        why: "Артикль <i>Die</i> открывает скобку, а <b>Reform</b> её закрывает: то, что между ними, то есть два определения, сочинённых через <i>und</i>, описывает реформу. <i>von der Regierung</i> и <i>von der Opposition</i> указывают на исполнителей двух причастий."
      },
      {
        q: "Преврати в определение: «die Daten, die im letzten Jahr erhoben worden sind»",
        opts: [
          "die im letzten Jahr erhobenen Daten",
          "die im letzten Jahr erhoben wordenen Daten",
          "die im letzten Jahr erhebenden Daten"
        ],
        why: "Пассив превращается в склонённое Partizip II: <b>erhobenen</b>. в нормальной форме определения <i>worden</i> не остаётся; <i>erhebenden</i>, Partizip I, означало бы, что сами данные что-то собирают."
      },
      {
        q: "Вставь: «Die Zahl der ___ Menschen ist im vergangenen Jahrzehnt gestiegen.» (людей, живущих в бедности)",
        opts: [
          "in Armut lebenden",
          "in Armut gelebten",
          "lebenden in Armut"
        ],
        why: "Действие активное и одновременное: Partizip I, <b>lebenden</b>. В распространённом определении зависимое слово <i>in Armut</i> стоит перед причастием, а не после него, как в русском «живущих в бедности»; <i>gelebten</i> это Partizip II, оно означало бы действие, которое испытывают, или завершённое."
      },
      {
        q: "Вставь: «Das dem Ausschuss seit März ___ Gutachten wurde bislang nicht veröffentlicht.»",
        hint: "от vorliegen, Partizip I, средний род после das",
        why: "<b>vorliegende</b>: Partizip I (комитет располагает заключением), окончание <i>-e</i> после <i>das</i> в именительном падеже. <i>dem Ausschuss</i> это датив, которого требует <i>vorliegen</i>."
      },
      {
        q: "Вставь два Partizip II: в первый пропуск «предсказанные», во второй «ущемлённые».",
        tr: "Последствия изменения климата, давно предсказанные многими исследователями, затрагивают прежде всего и без того ущемлённые регионы юга.",
        why: "<i>vorhergesagten</i> (также <i>vorausgesagten</i> или <i>prognostizierten</i>) и <i>benachteiligten</i>: Partizip II с <i>-en</i> после артикля множественного числа <i>die</i>. <i>ohnehin</i> («и без того») стоит внутри второго определения."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: [
          "экспертное заключение",
          "находка, результат",
          "трактат, научная работа",
          "гипотеза"
        ]
      },
      {
        q: "В каких предложениях есть распространённое причастное определение?",
        opts: [
          "Die vom Gericht bestellte Gutachterin widersprach dem Kläger.",
          "Die über Jahrzehnte gewachsenen Strukturen lassen sich nicht über Nacht ändern.",
          "Die Gutachterin, die das Gericht bestellt hatte, widersprach dem Kläger.",
          "Die Strukturen sind über Jahrzehnte gewachsen."
        ],
        why: "В первых двух причастие со своими зависимыми словами стоит между артиклем и существительным (<i>die vom Gericht bestellte Gutachterin</i>, <i>die über Jahrzehnte gewachsenen Strukturen</i>). Третье говорит то же, что первое, но придаточным; в четвёртом <i>gewachsen</i> часть Perfekt и не является определением."
      },
      {
        q: "Переведи с распространённым причастным определением: «Исследование, представленное на прошлой неделе университетом, противоречит распространённым до сих пор предположениям.» (vorlegen, die Annahme)",
        why: "<i>Die von der Universität letzte Woche vorgelegte Studie widerspricht den bisher verbreiteten Annahmen</i>: всё, что по-русски стоит после слова «исследование», по-немецки идёт перед <i>Studie</i>, а причастие замыкает группу. <i>widersprechen</i> требует датива: <i>den ... Annahmen</i>."
      },
      {
        tr: "Тезис, отстаиваемый в настоящем трактате, опирается на результаты, по большей части более ранние. Вышедшие с тех пор исследования вызывают серьёзные сомнения на его счёт.",
        why: "В <i>Abhandlung</i> ударение падает на <b>Ab</b>; в <i>Befunde</i> ударение падает на <b>fun</b>; в <i>Zweifel</i> <b>z</b> произносится [ts], а <b>ei</b> как [aɪ]."
      },
      {
        tr: "Реформа, проведения которой требуют уже много лет, по-прежнему заставляет себя ждать.",
        why: "В <i>geforderte</i> ударение падает на <b>for</b>; в <i>Reform</i> ударение падает на <b>form</b>; в <i>lässt</i> <b>ä</b> краткое."
      }
    ]
  },
  "lesson:c2-u01-l2": {
    theme: "Нормы и договоры",
    title: "Задача, которую предстоит решить",
    objectives: [
      "понимать и образовывать Gerundivum: zu + Partizip I как определение",
      "различать die zu prüfenden Anträge и die geprüften Anträge",
      "ставить zu в глаголах с отделяемой приставкой (die einzureichenden Unterlagen)",
      "чередовать Gerundivum и модальный пассив в юридической прозе"
    ],
    theory: [
      {
        h: "sein + zu, перенесённое перед существительное",
        p: "На уровне C1 ты видел <em>sein + zu</em> + инфинитив: <em>Die Aufgabe ist zu lösen</em>, «задачу нужно решить». То же содержание, превращённое в определение, становится <strong>zu + Partizip I</strong> в склонённой форме: <em>die zu lösende Aufgabe</em>. Это так называемый Gerundivum: он имеет пассивное значение и модальный оттенок, «который должен» или «который может» быть решён. Как всякое причастное определение, он распространяется зависимыми словами: <em>die bis Monatsende einzureichenden Unterlagen</em>."
      },
      {
        h: "Долженствование или возможность",
        p: "Значение определяется контекстом, как и у <em>sein + zu</em>. В нормативных текстах и формулярах преобладает долженствование: <em>die einzureichenden Unterlagen</em>, документы, которые нужно подать. С отрицанием значение зависит от глагола: <em>ein nicht zu unterschätzendes Risiko</em> это предупреждение, риск, который нельзя недооценивать; <em>eine nicht zu lösende Aufgabe</em> выражает невозможность, задачу, которую нельзя решить. С <em>kaum</em> преобладает возможность: <em>eine kaum zu beziffernde Zahl</em>, число, которое трудно выразить в цифрах. С <em>erwarten</em> это прогноз: <em>die zu erwartenden Kosten</em>, ожидаемые затраты."
      },
      {
        contrast: "В русском для такого значения есть канцелярский «подлежащий» с дательным падежом и существительным: <em>заявления, подлежащие рассмотрению</em>, <em>документы, подлежащие представлению</em>; в обычной речи вместо него говорят <em>задача, которую предстоит решить</em> или <em>документы, которые нужно подать</em>. Немецкому <em>zu</em> не нужно ни такого слова, ни придаточного: всё содержание сжато в одно причастие. Отличие в расположении и в форме: по-русски придаточное или оборот идёт после существительного, глагол остаётся в неопределённой форме или в личной, а по-немецки всё стоит перед существительным и глагол становится причастием настоящего времени с окончанием прилагательного: <em>die zu lösende Aufgabe</em>, <em>bei der zu lösenden Aufgabe</em>."
      },
      {
        trap: "Не путай <em>die zu prüfenden Anträge</em> (заявления, которые предстоит рассмотреть, ещё открытые) и <em>die geprüften Anträge</em> (заявления, уже рассмотренные). В русском это тоже две разные формы, но привычка читать «рассматриваемые» как нечто среднее подводит: у немецкого <em>zu</em> всегда есть долженствование или возможность. Глаголы с отделяемой приставкой принимают <em>zu</em> между приставкой и глаголом, в одном слове: <em>einzureichenden, vorzunehmenden, abzugebenden</em>, а не <em>zu einreichenden</em>."
      },
      {
        tip: "Чтобы проверить Gerundivum, верни его в предикативную форму, а затем в модальный пассив: <em>die zu lösende Aufgabe</em> → <em>die Aufgabe ist zu lösen</em> → <em>die Aufgabe muss gelöst werden</em> (модальный глагол зависит от контекста: <em>muss</em> или <em>kann</em>). Если переход получается, форма верна."
      }
    ],
    grammar: {
      title: "Gerundivum: zu + Partizip I",
      note: "<b>sein + zu + инфинитив</b> в роли сказуемого (<i>ist zu lösen</i>) превращается в <b>zu + Partizip I</b> в роли определения (<i>die zu lösende Aufgabe</i>). Пассивное значение, оттенок долженствования или возможности. Отделяемые глаголы: <i>einzureichenden</i>.",
      table: {
        head: ["сказуемое", "определение", "значение"],
        rows: [
          ["Die Aufgabe ist zu lösen.", "die zu lösende Aufgabe", "должна быть решена"],
          ["Die Unterlagen sind einzureichen.", "die einzureichenden Unterlagen", "должны быть поданы"],
          ["Das Risiko ist nicht zu unterschätzen.", "ein nicht zu unterschätzendes Risiko", "нельзя недооценивать"],
          ["Die Kosten sind zu erwarten.", "die zu erwartenden Kosten", "ожидаемы"]
        ]
      },
      examples: [
        { tr: "Задача, которую предстоит решить, сложнее, чем предполагалось.", note: "zu + Partizip I: lösende" },
        { tr: "Документы, которые нужно подать до конца месяца, находятся в приложении.", note: "отделяемый глагол: ein-zu-reichenden" },
        { tr: "Это риск, который нельзя недооценивать.", note: "с nicht: предупреждение, «который не следует»" },
        { tr: "Ожидаемые затраты намного превышают бюджет.", note: "zu erwarten: прогноз" },
        { tr: "Задачу нужно решить до пятницы.", note: "предикативная форма: sein + zu + инфинитив" },
        { tr: "Вопросы, которые ещё предстоит прояснить, будут рассмотрены на следующем заседании.", note: "noch: «ещё подлежащие»" }
      ]
    },
    vocab: [
      "положение, норма",
      "доверенное лицо, представитель по доверенности",
      "оговорка, пункт договора",
      "средство обжалования",
      "условие, предписание (к разрешению)",
      "фактические обстоятельства дела",
      "подать дополнительно, представить позднее (документы)",
      "оспаривать, указывать (на недостаток)",
      "недооценивать",
      "гарантировать, обеспечивать",
      "необходимый",
      "в установленный срок"
    ],
    exercises: [
      {
        q: "В протоколе: «Die zu prüfenden Anträge werden bis Ende Mai bearbeitet.» Что значит «die zu prüfenden Anträge»?",
        opts: [
          "заявления, которые должны быть рассмотрены",
          "заявления, которые рассматривают",
          "заявления, уже рассмотренные"
        ],
        why: "<i>zu</i> + Partizip I это <b>Gerundivum</b>: пассивное значение и оттенок долженствования, как в <i>die Anträge sind zu prüfen</i>. Без <i>zu</i> <i>prüfend</i> было бы активным; <i>geprüften</i> означало бы уже рассмотренные заявления."
      },
      {
        q: "В договоре аренды: «Der Mieter hat die Wohnung in ordnungsgemäßem Zustand zurückzugeben.» Какое значение у haben + zu?",
        opts: [
          "обязанность с активным подлежащим: арендатор должен вернуть",
          "возможность: арендатор может вернуть",
          "пассив: квартира возвращается"
        ],
        why: "<b>haben + zu</b> это активный аналог <i>sein + zu</i>: подлежащее должно что-то сделать. Пассивом было бы <i>Die Wohnung ist ... zurückzugeben</i>, откуда определение <i>die zurückzugebende Wohnung</i>."
      },
      {
        q: "Преврати в определение: «Die Kosten sind nicht vorherzusehen.» → «___ Kosten»",
        opts: [
          "die nicht vorherzusehenden",
          "die nicht vorhergesehenen",
          "die nicht vorherzusehende"
        ],
        why: "Gerundivum отделяемого глагола: <i>zu</i> между <i>vorher</i> и <i>sehen</i>, окончание <b>-en</b> после артикля множественного числа. <i>vorhergesehenen</i> описывает факт («непредвиденные затраты»), а не невозможность предвидеть; у <i>vorherzusehende</i> неверное окончание."
      },
      {
        q: "Вставь: «Das ist ein nicht zu ___ Problem.» (недооценивать)",
        hint: "от unterschätzen, средний род после ein",
        why: "<b>unterschätzendes</b>: <i>unterschätzen</i> неотделяемый, поэтому <i>zu</i> остаётся перед ним отдельным словом; после <i>ein</i> в среднем роде именительного падежа окончание <i>-es</i>."
      },
      {
        q: "Вставь: «Die bis zum 30. Juni ___ Unterlagen finden Sie in der Anlage.» (подать)",
        hint: "от einreichen, отделяемый, множественное число после die",
        why: "<b>einzureichenden</b>: у отделяемого глагола <i>zu</i> встаёт между приставкой и глаголом, а причастие получает <i>-en</i> после <i>die</i>."
      },
      {
        q: "Вставь Gerundivum: в первый пропуск «решить», во второй «выразить в цифрах» (beziffern).",
        tr: "В докладе названы три проблемы, которые нужно решить до конца года, и трудно поддающееся подсчёту число открытых производств.",
        why: "<i>drei ... zu lösende Probleme</i> (или <i>zu behebende</i>): после числительного без артикля окончание <i>-e</i>. <i>eine kaum zu beziffernde Zahl</i>: с <i>kaum</i> Gerundivum выражает почти нулевую возможность, с <i>-e</i> после <i>eine</i>."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Заявления, которые ведомству предстоит рассмотреть, имеются в наличии уже несколько недель.",
        why: "<i>Die von der Behörde zu prüfenden Anträge liegen seit Wochen vor.</i> Исполнитель <i>von der Behörde</i> стоит внутри определения, перед <i>zu prüfenden</i>; <i>vor</i>, приставка глагола <i>vorliegen</i>, уходит в конец."
      },
      {
        q: "Переведи с Gerundivum: «Изменения, которые необходимо внести в договор, должны быть одобрены обеими сторонами.» (vornehmen, genehmigen, die Vertragspartei)",
        why: "<i>Die am Vertrag vorzunehmenden Änderungen müssen von beiden Vertragsparteien genehmigt werden</i> или, в нормативном стиле, <i>... sind von beiden Vertragsparteien zu genehmigen</i>. <i>vornehmen</i> отделяемый: <i>vorzunehmenden</i>."
      },
      {
        tr: "Документы, которые заявитель должен представить дополнительно, необходимо подать до конца месяца. В противном случае следует ожидать отклонения заявления.",
        why: "В <i>nachzureichenden</i> ударение падает на <b>nach</b>; в <i>Andernfalls</i> ударение падает на <b>An</b>; в <i>Ablehnung</i> ударение падает на <b>Ab</b>, а <b>b</b> произносится как [p]."
      },
      {
        tr: "Ожидаемые затраты трудно выразить в цифрах.",
        why: "В <i>erwartenden</i> ударение падает на <b>war</b>; в <i>beziffern</i> ударение падает на <b>zif</b>, а <b>z</b> произносится [ts]; в <i>Kosten</i> <b>o</b> краткое."
      }
    ]
  },
  "lesson:c2-u01-l3": {
    theme: "Публицистика и общественная дискуссия",
    title: "Funktionsverbgefüge в тексте",
    objectives: [
      "узнавать Funktionsverbgefüge в длинном периоде",
      "выбирать правильный функциональный глагол (kommen или bringen, finden или stoßen)",
      "заменять Funktionsverbgefüge простым глаголом или пассивом и наоборот",
      "понимать разницу между in Abrede stellen и nicht in Abrede stellen"
    ],
    theory: [
      {
        h: "Существительное несёт значение, глагол задаёт перспективу",
        p: "В Funktionsverbgefüge значение заключено в существительном (<em>Anwendung, Zweifel, Beweis</em>), а глагол (<em>kommen, ziehen, stellen, finden</em>) сам по себе говорит мало и в основном определяет перспективу: активную или пассивную, начало процесса или состояние. На уровне C1 ты учил их как готовые формулы; на C2 задача в том, чтобы узнавать их в длинном предложении, где существительное и глагол стоят на разных концах рамки: <em>Die Ergebnisse wurden von Fachleuten in Zweifel gezogen.</em>"
      },
      {
        h: "Пары, меняющие перспективу",
        p: "Многие Funktionsverbgefüge существуют парами. <strong>zur Anwendung kommen</strong> имеет пассивное значение (<em>wird angewendet</em>), <strong>zur Anwendung bringen</strong> активное (<em>anwenden</em>). <strong>Berücksichtigung finden</strong> и <strong>auf Kritik stoßen</strong> заменяют пассив: <em>Die Einwände fanden Berücksichtigung</em> = <em>wurden berücksichtigt</em>; <em>Der Plan stieß auf Kritik</em> = <em>wurde kritisiert</em>. Другие стоят рядом с простым глаголом почти того же значения: <em>Rechnung tragen</em> (учитывать, с дативом) обычно равно <em>berücksichtigen</em>, с различиями только в контексте и регистре. А у <em>zur Debatte stehen</em> нет одного устойчивого глагола-эквивалента: в зависимости от контекста подходят <em>diskutiert werden</em> или <em>debattiert werden</em>."
      },
      {
        contrast: "Русский знает такие обороты хорошо, это целый пласт официально-делового стиля: <em>находить применение</em> (<em>zur Anwendung kommen</em>), <em>подвергаться критике</em> (<em>auf Kritik stoßen</em>), <em>ставить под сомнение</em> (<em>in Zweifel ziehen</em>), <em>брать в расчёт</em> (<em>in Betracht ziehen</em>), <em>брать на себя ответственность</em>. Но функциональный глагол не переводится слово в слово, и русская модель тут подводит: русское <em>ставить под сомнение</em> имеет глагол «ставить», а немецкое <em>in Zweifel ziehen</em> «тянет» (<em>ziehen</em>); <em>unter Beweis stellen</em> это не «поставить под доказательство», а «доказать, продемонстрировать»; <em>zur Sprache bringen</em> это «поднять (вопрос)»; <em>in Abrede stellen</em> это «отрицать». Предлог и артикль закреплены: <em>zur Anwendung</em>, никогда не <em>in die Anwendung</em>. Кроме того, падеж закреплён за каждым оборотом: <em>zur Anwendung kommen</em> (<em>zu</em> + Dativ), но <em>in Zweifel ziehen</em>, <em>in Betracht ziehen</em>, <em>in Abrede stellen</em> (<em>in</em> + Akkusativ; артикля в них нет, поэтому падеж по форме не виден). Он не выводится из русского предлога и запоминается вместе с оборотом."
      },
      {
        trap: "<em>in Abrede stellen</em> означает «отрицать»; поэтому <em>Sie stellt nicht in Abrede, dass ...</em> значит «она не отрицает, что ...»: осторожная уступка, которая не обязательно равна прямому признанию. И <em>Rechnung tragen</em> требует датива без предлога: <em>den Bedenken Rechnung tragen</em>, а не <em>auf die Bedenken</em>; русское «учитывать (что?)» с винительным падежом тут вводит в заблуждение."
      },
      {
        tip: "В формальных текстах Funktionsverbgefüge придаёт вес существительному и позволяет менять перспективу без пассива; в тексте, который должен читаться легко, простой глагол часто лучше. Когда пишешь, используй его там, где он что-то добавляет (перспективу, начало процесса, регистр), а не чтобы удлинить фразу."
      }
    ],
    grammar: {
      title: "Funktionsverbgefüge в научной и публицистической прозе",
      note: "<b>Существительное</b> = значение; <b>функциональный глагол</b> = перспектива. <i>kommen, finden, stoßen auf</i>: пассивное значение. <i>bringen, stellen, ziehen</i>: активное значение. Предлог и артикль закреплены.",
      table: {
        head: ["Funktionsverbgefüge", "простой глагол или пассив", "значение"],
        rows: [
          ["zur Anwendung kommen", "angewendet werden", "находить применение"],
          ["in Zweifel ziehen", "bezweifeln", "ставить под сомнение"],
          ["unter Beweis stellen", "beweisen", "доказывать"],
          ["Berücksichtigung finden", "berücksichtigt werden", "приниматься во внимание"],
          ["auf Kritik stoßen", "kritisiert werden", "подвергаться критике"],
          ["in Abrede stellen", "bestreiten", "отрицать"]
        ]
      },
      examples: [
        { tr: "Новый метод уже применяется в нескольких клиниках.", note: "zur Anwendung kommen: пассивное значение" },
        { tr: "Результаты исследования были поставлены экспертами под сомнение.", note: "in Zweifel ziehen в пассиве: существительное и причастие на двух концах предложения" },
        { tr: "Закон недостаточно учитывает изменившиеся условия жизни.", note: "Rechnung tragen + датив" },
        { tr: "Автор доказывает свой тезис многочисленными примерами.", note: "unter Beweis stellen = beweisen" },
        { tr: "Предложение встретило широкую поддержку в комиссии.", note: "auf Zustimmung stoßen: пассивное значение, как auf Kritik stoßen" },
        { tr: "Вопрос о финансировании на заседании не поднимался.", note: "zur Sprache bringen в пассиве" }
      ]
    },
    vocab: [
      "находить применение, применяться",
      "ставить под сомнение",
      "учитывать (+ датив)",
      "доказывать, демонстрировать",
      "поднимать (вопрос)",
      "рассматривать, принимать к рассмотрению",
      "приниматься во внимание",
      "подвергаться критике",
      "отрицать, оспаривать",
      "быть предметом обсуждения",
      "позиция, заключение",
      "заведённая практика, принятый обычай"
    ],
    exercises: [
      {
        q: "Какой простой глагол соответствует «etwas in Zweifel ziehen»?",
        opts: [
          "bezweifeln",
          "verzweifeln",
          "überziehen"
        ],
        why: "<b>bezweifeln</b>, «ставить под сомнение». <i>verzweifeln</i> означает «приходить в отчаяние»; <i>überziehen</i> «превысить лимит», например «уйти в минус» на счёте."
      },
      {
        q: "В отчёте: «Die Methode wird in drei Kliniken angewendet.» Какая перефразировка с Funktionsverbgefüge имеет тот же смысл?",
        opts: [
          "Die Methode kommt in drei Kliniken zur Anwendung.",
          "Die Methode bringt in drei Kliniken zur Anwendung.",
          "Die Methode stellt in drei Kliniken zur Anwendung."
        ],
        why: "<b>kommen</b> даёт пассивное значение: метод «применяется». <i>zur Anwendung bringen</i> активно и требует подлежащего, которое применяет: <i>Drei Kliniken bringen die Methode zur Anwendung</i>. <i>stellen</i> не образует такого Funktionsverbgefüge."
      },
      {
        q: "В рецензии: «Die Verfasserin stellt nicht in Abrede, dass ihre Quellen lückenhaft sind.» Что делает автор?",
        opts: [
          "не отрицает, что её источники неполны",
          "отрицает, что её источники неполны",
          "доказывает, что её источники неполны"
        ],
        why: "<i>in Abrede stellen</i> = «отрицать»; с <i>nicht</i> получается <b>«не отрицать»</b>. Это осторожная уступка, типичная для научной прозы."
      },
      {
        q: "Вставь: «Der Entwurf trägt den Einwänden der Verbände kaum ___.» (учитывает)",
        hint: "существительное, которое идёт с tragen",
        why: "<b>Rechnung</b>: <i>einer Sache Rechnung tragen</i>, «учитывать что-либо», с дативом (<i>den Einwänden</i>)."
      },
      {
        q: "Вставь: «Die Finanzierung des Projekts steht derzeit nicht zur ___.» (не обсуждается или не подлежит переговорам)",
        hint: "zur ... stehen",
        why: "<b>Debatte</b> или <b>Diskussion</b>: «не обсуждается». <b>Disposition</b> передаёт второе прочтение: <i>nicht zur Disposition stehen</i>, «не подлежит обсуждению, не ставится под вопрос»."
      },
      {
        q: "Вставь: в первый пропуск предлог, во второй существительное Funktionsverbgefüge.",
        tr: "Комиссия действительно рассмотрела предложения оппозиции, но в итоговом докладе почти не учла их.",
        why: "<i>in Betracht ziehen</i> («рассмотреть, взять в расчёт») и <i>Rechnung tragen</i> + датив (<i>ihnen</i>). Предложение показывает различие между ними: рассмотреть предложение не значит учесть его."
      },
      {
        q: "Соедини каждое выражение с его значением.",
        pairs: [
          "отрицать",
          "доказывать",
          "поднимать (вопрос)",
          "подвергаться критике"
        ]
      },
      {
        q: "Переведи: «Возражения граждан в проекте учтены не были.» (der Einwand, der Entwurf, Berücksichtigung finden)",
        why: "С Funktionsverbgefüge: <i>Die Einwände der Bürger haben im Entwurf keine Berücksichtigung gefunden</i> (или <i>fanden ... keine Berücksichtigung</i>). Отрицание переходит на существительное: <i>keine Berücksichtigung</i>, а не <i>nicht Berücksichtigung</i>. Допустим и простой пассив: <i>... wurden im Entwurf nicht berücksichtigt</i>."
      },
      {
        tr: "Описанный в исследовании метод пока находит применение лишь изредка. Авторы не ставят под сомнение его эффективность, но поднимают вопрос о высоких затратах.",
        why: "В <i>Studie</i> начальное <b>st</b> произносится [ʃt]; в <i>Autoren</i> ударение падает на <b>to</b>; в <i>Sprache</i> <b>sp</b> произносится [ʃp]."
      },
      {
        tr: "Министр отрицала всякую ответственность.",
        why: "В <i>Ministerin</i> ударение падает на <b>nis</b>; в <i>Verantwortung</i> ударение падает на <b>ant</b>; в <i>Abrede</i> ударение падает на <b>Ab</b>, а <b>b</b> произносится как [p]."
      }
    ]
  },
  "lesson:c2-u01-test": {
    theme: "Проверка",
    title: "Тест: Распространённые определения",
    objectives: [
      "проверить распространённое причастное определение, Gerundivum и Funktionsverbgefüge"
    ],
    theory: [
      {
        p: "Десять вопросов по всему разделу. Чтобы сдать, нужно набрать 70%. Не перечитывай уроки, пока отвечаешь: если что-то не помнишь, лучше вернись назад и повтори."
      }
    ],
    exercises: [
      {
        q: "Вставь: «Die von der Kommission im Herbst ___ Daten sind inzwischen veraltet.» (представить)",
        hint: "от vorlegen, Partizip II, множественное число после die",
        why: "<b>vorgelegten</b>: Partizip II с пассивным значением («представленные комиссией»), <i>-en</i> после артикля множественного числа."
      },
      {
        q: "Вставь: «Die bis Freitag ___ Berichte liegen noch nicht vor.» (сдать)",
        hint: "от abgeben, Gerundivum",
        why: "<b>abzugebenden</b>: <i>zu</i> между приставкой и глаголом, Partizip I, <i>-en</i> после <i>die</i>: «отчёты, которые нужно сдать до пятницы»."
      },
      {
        q: "Вставь: «Das neue Verfahren kommt ab Januar zur ___.» (будет применяться)",
        hint: "существительное, которое идёт с zur ... kommen",
        why: "<b>Anwendung</b>: <i>zur Anwendung kommen</i>, «применяться»."
      },
      {
        q: "Вставь: «Die Autorin hat ihr Können erneut unter ___ gestellt.» (доказала)",
        hint: "unter ... stellen",
        why: "<b>Beweis</b>: <i>unter Beweis stellen</i>, «доказывать, демонстрировать»."
      },
      {
        q: "«Die sich aus den neuen Vorschriften für kleine Betriebe ergebenden Pflichten sind kaum zu überblicken.» К какому существительному относится определение?",
        opts: [
          "Pflichten",
          "Vorschriften",
          "Betriebe"
        ],
        why: "Артикль <i>Die</i> открывает скобку, которая закрывается причастием <i>ergebenden</i> и существительным <b>Pflichten</b>: «обязанности, вытекающие из новых норм для малых предприятий». <i>Vorschriften</i> и <i>Betriebe</i> находятся внутри зависимых слов."
      },
      {
        q: "Что значит «die zu befragenden Personen»?",
        opts: [
          "люди, которых нужно опросить",
          "люди, которые опрашивают",
          "опрошенные люди"
        ],
        why: "<i>zu</i> + Partizip I это <b>Gerundivum</b>: пассивное значение и оттенок долженствования. <i>befragend</i> было бы активным, <i>befragt</i> уже завершённым."
      },
      {
        q: "Какое предложение имеет тот же смысл, что «Die Reform stieß auf heftige Kritik»?",
        opts: [
          "Die Reform wurde heftig kritisiert.",
          "Die Reform kritisierte heftig.",
          "Die Reform hat heftige Kritik geübt."
        ],
        why: "<i>auf Kritik stoßen</i> имеет пассивное значение: реформу <b>критикуют</b>. <i>Kritik üben</i> активно: критикует подлежащее."
      },
      {
        q: "Преврати в определение: «die Fragen, die noch geklärt werden müssen»",
        opts: [
          "die noch zu klärenden Fragen",
          "die noch geklärten Fragen",
          "die noch klärenden Fragen"
        ],
        why: "Пассив с <i>müssen</i> превращается в <b>Gerundivum</b>: <i>zu klärenden</i>. <i>geklärten</i> сказало бы, что вопросы уже прояснены; <i>klärenden</i> что они сами что-то проясняют."
      },
      {
        tr: "Результаты, представленные комиссией экспертов, встретили широкую поддержку. Предполагается, что меры, которые следует из них вывести, будут применены в следующем году.",
        why: "В <i>Expertenkommission</i> главное ударение падает на <b>per</b>; в <i>stießen</i> <b>ie</b> долгое, а <b>ß</b> произносится как [s]; в <i>Maßnahmen</i> ударение падает на <b>Maß</b>, с долгим <b>a</b>."
      },
      {
        tr: "Вопросы, которые ещё предстоит прояснить, будут подняты на следующем заседании.",
        why: "В <i>klärenden</i> <b>ä</b> долгое; в <i>nächsten</i> <b>ä</b> долгое и перед <b>chst</b>; в <i>Sitzung</i> <b>tz</b> произносится как [ts]."
      }
    ]
  }
});

LINGUAI.addStrings("ru", {
  "unit:c2-u02": {
    title: "Множественное число и словообразование",
    grammarNote: "Двойное множественное число с разным значением (die Banken и die Bänke, die Worte и die Wörter) · заместительное множественное число (Ratschläge, Regenfälle, Streitigkeiten) · сложные слова: Grundwort и соединительный элемент (Arbeitszeit, Hundebesitzer, Schulpflicht) · словообразование с -ung, -heit, -keit и с ver-, zer-, ent-, miss- · род заимствований (-ion, -ität, -ismus)"
  },
  "lesson:c2-u02-l1": {
    theme: "Лексика и значение",
    title: "Die Banken и die Bänke",
    objectives: [
      "различать формы множественного числа, меняющие значение (Banken и Bänke, Worte и Wörter)",
      "употреблять заместительное множественное число существительных, у которых его нет (Ratschläge, Regenfälle)",
      "выбирать нужное множественное число по контексту",
      "не путать Mütter и Muttern, Bände и Bänder"
    ],
    theory: [
      {
        h: "Одно единственное число, два множественных",
        p: "У некоторых существительных две формы множественного числа, и каждая несёт своё значение. <em>die Bank</em> — это и банк, и скамейка: банки — <strong>Banken</strong>, скамейки — <strong>Bänke</strong>. У <em>das Wort</em> множественное число <strong>Wörter</strong>, когда речь о словах как единицах словаря, взятых по отдельности (<em>ein Wörterbuch mit 100 000 Wörtern</em>), и <strong>Worte</strong>, когда речь о словах, из которых складывается высказывание (<em>mit anderen Worten, Worte des Dankes</em>). <em>die Mutter</em> даёт <strong>Mütter</strong> (матери) и <strong>Muttern</strong> (гайки). Иногда за одной формой скрываются два существительных разного рода: <em>der Band</em> (том) имеет множественное число <strong>Bände</strong>, <em>das Band</em> (лента, связка) — <strong>Bänder</strong>, а <em>die Band</em>, музыкальная группа, — <em>Bands</em>."
      },
      {
        h: "Когда множественного числа нет: заместительное множественное число",
        p: "У других существительных множественного числа в обычном употреблении нет или оно редкое, и немецкий берёт его от сложного слова или от производного. <em>der Rat</em> в значении «совет, рекомендация» превращается в <strong>Ratschläge</strong>: <em>Räte</em>, напротив, это коллегиальные органы или их члены (<em>die Stadträte</em>). <em>der Regen</em> превращается в <strong>Regenfälle</strong>, <em>der Schnee</em> — в <strong>Schneefälle</strong>, <em>der Streit</em> обычно — в <strong>Streitigkeiten</strong> (<em>Streite</em> существует, но редко). Заместительное множественное число — место, где словоизменение встречается со словообразованием: берут сложное слово, последний элемент которого имеет множественное число (<em>Regenfälle, Ratschläge</em>), или производное (<em>Streitigkeiten</em>)."
      },
      {
        contrast: "Двойное множественное число знакомо и русскому: <em>листы</em> бумаги и <em>листья</em> дерева, <em>зубы</em> во рту и <em>зубья</em> пилы, <em>образы</em> в литературе и <em>образа</em> в красном углу. Механизм тот же, но немецкие пары другие и с русскими не совпадают: <em>банк</em> и <em>скамейка</em> для тебя два разных слова, поэтому ничто не подсказывает, что по-немецки надо выбирать между <em>Banken</em> и <em>Bänke</em>. С <em>Rat</em> наоборот: русский <em>совет</em> тоже значит и рекомендацию, и орган, но в обоих значениях у него одно обычное множественное число <em>советы</em>, а немецкий разводит <em>Ratschläge</em> и <em>Räte</em>. А вот <em>Regenfälle</em> звучит знакомо: русские <em>дожди</em> тоже стоят во множественном числе, когда речь о периодах дождя; <em>осадки</em> шире и соответствуют скорее <em>Niederschläge</em>."
      },
      {
        trap: "В словаре стоят <em>Wörter</em>, никогда не <em>Worte</em>; трогательная речь состоит из <em>Worten</em>. Русский язык тут не помогает: <em>слова</em> в обоих случаях одна и та же форма, и разницу придётся запоминать самому. Критерий не число (<em>ein paar Worte</em> тоже можно сосчитать), а точка зрения: единица словаря — <em>Wörter</em>; высказывание, то, что кто-то говорит, — <em>Worte</em>. Ещё одна ловушка для русскоговорящего: у <em>Regen</em> обычного множественного числа нет, хотя русское <em>дожди</em> совершенно нормально; форма <em>die Regen</em> очень редка и маркирована, в обычной речи говорят <em>Regenfälle</em>. И следи за умлаутом и окончанием, которые здесь различают значение: <em>Muttern</em> (без умлаута, с <em>-n</em>) — гайки, <em>Mütter</em> — матери; <em>Bänke</em> — скамейки, <em>Banken</em> — кредитные учреждения."
      },
      {
        tip: "Учи множественное число вместе со значением, а не как отдельную форму. Одноязычные словари (например, Duden) приводят обе формы, каждую со своим определением: проверять стоит там."
      }
    ],
    grammar: {
      title: "Двойное и заместительное множественное число",
      note: "Одно существительное, два множественных числа, два значения: <b>Banken</b> (банки) и <b>Bänke</b> (скамейки), <b>Wörter</b> (слова как единицы словаря) и <b>Worte</b> (слова, высказывание). Если множественного числа нет, его поставляет сложное слово: <b>Ratschläge</b>, <b>Regenfälle</b>, <b>Streitigkeiten</b>.",
      table: {
        head: ["единственное число", "множественное число", "значение"],
        rows: [
          ["die Bank", "die Banken", "банки"],
          ["die Bank", "die Bänke", "скамейки"],
          ["das Wort", "die Wörter", "слова (отдельные единицы словаря)"],
          ["das Wort", "die Worte", "слова (в речи, высказывание)"],
          ["die Mutter", "die Muttern", "гайки"],
          ["der Rat", "die Ratschläge", "советы, рекомендации"]
        ]
      },
      examples: [
        { tr: "Банки снова повысили процентные ставки.", note: "Banken: кредитные учреждения" },
        { tr: "Перед ратушей поставили новые скамейки.", note: "Bänke: скамейки, с умлаутом" },
        { tr: "Несколькими словами она точно обозначила суть проблемы.", note: "Worte: слова как высказывание, а не как единицы словаря" },
        { tr: "В словаре зарегистрировано более ста тысяч слов.", note: "Wörter: слова как единицы словаря" },
        { tr: "Она с благодарностью приняла советы коллег.", note: "Ratschläge: заместительное множественное число от der Rat" },
        { tr: "После сильных дождей река вышла из берегов.", note: "Regenfälle: заместительное множественное число от der Regen" }
      ]
    },
    vocab: [
      "кредитное учреждение",
      "скамейка",
      "гайка",
      "спор, ссора",
      "дождь, осадки",
      "снегопад",
      "вид спорта",
      "оборот речи, идиоматическое выражение",
      "разница в значении",
      "форма множественного числа",
      "многозначный",
      "различать"
    ],
    exercises: [
      {
        q: "На экономической полосе: «Mehrere ___ haben ihre Gebühren erhöht.»",
        opts: [
          "Banken",
          "Bänke",
          "Banke"
        ],
        why: "Кредитные учреждения — это <b>Banken</b>; <i>Bänke</i> — скамейки. <i>Banke</i> не существует."
      },
      {
        q: "Дополни: «Zur Begrüßung sprach der Direktor ein paar ___.» (несколько слов, короткая речь)",
        opts: [
          "Worte",
          "Wörter",
          "Worten"
        ],
        why: "Слова, из которых складывается высказывание: <b>Worte</b>. <i>Wörter</i> — слова как единицы словаря; <i>Worten</i> — дательный падеж множественного числа (<i>mit wenigen Worten</i>), а здесь нужен винительный (Akkusativ)."
      },
      {
        q: "Какое обычное множественное число у «der Rat» в значении «совет, рекомендация»?",
        opts: [
          "die Ratschläge",
          "die Räte",
          "die Rate"
        ],
        why: "В значении «рекомендация» у <i>Rat</i> нет обычного множественного числа: берут заместительное <b>Ratschläge</b>. <i>Räte</i> — коллегиальные органы или их члены (<i>Stadträte</i>); <i>die Rate</i> — взнос, платёж в рассрочку, другое слово."
      },
      {
        q: "Дополни: «Das neue Wörterbuch verzeichnet rund 140 000 ___.»",
        hint: "множественное число от das Wort: единицы словаря",
        why: "<b>Wörter</b>: словарь фиксирует слова как единицы словаря. Следи за умлаутом: <i>Worter</i> не существует."
      },
      {
        q: "Дополни: «An der Schraube fehlt eine Mutter; im Werkzeugkasten liegen aber noch zwei ___.»",
        hint: "множественное число от die Mutter в значении «гайка»",
        why: "<b>Muttern</b> (или <b>Schraubenmuttern</b>): гайка образует множественное число на <i>-n</i>, без умлаута. <i>Mütter</i> — матери."
      },
      {
        q: "Дополни двумя формами заместительного множественного числа: в первом пропуске форма вместо «der Regen», во втором форма вместо «der Rat» (совет).",
        tr: "Сильные дожди последних недель погубили урожай; теперь фермеры получают со всех сторон доброжелательные советы.",
        why: "У <i>Regen</i> нет обычного множественного числа: говорят <b>Regenfälle</b>. <i>Niederschläge</i> было бы шире: оно охватывает и снег, и град. Для советов нужно <b>Ratschläge</b>. Обе формы без <i>-n</i>: первая — именительный падеж (Nominativ) множественного числа, вторая — винительный (Akkusativ)."
      },
      {
        q: "Соедини каждую форму множественного числа с её значением.",
        pairs: [
          "банки",
          "скамейки",
          "слова (в речи, высказывание)",
          "слова (отдельные единицы словаря)"
        ]
      },
      {
        q: "Переведи: «Банки проигнорировали советы экспертов.» (ignorieren, der Ratschlag, der Experte)",
        why: "<i>Die Banken haben die Ratschläge der Experten ignoriert</i>. Две формы множественного числа, которые нужно выбрать аккуратно: <i>Banken</i>, а не <i>Bänke</i>, и <i>Ratschläge</i>, потому что у <i>Rat</i> в значении «совет» множественного числа нет. Принимаются также <i>Fachleute</i>, Präteritum <i>ignorierten</i> и глагол <i>missachten</i>."
      },
      {
        tr: "На скамейках перед банком клиенты ждали с раннего утра. Несколькими словами один из сотрудников объяснил, почему филиал оставался закрытым.",
        why: "В <i>Bänken</i> <b>ä</b> краткое, [ɛ]; в <i>Angestellter</i> ударение падает на <b>An</b>; в <i>Filiale</i> ударение падает на долгое <b>a</b>: fi-li-<b>a</b>-le."
      },
      {
        tr: "Несколькими словами она сказала всё.",
        why: "В <i>Worten</i> <b>o</b> краткое, [ɔ]; в <i>wenigen</i> ударение падает на <b>we</b>; в <i>gesagt</i> ударение падает на <b>sagt</b>, а <b>g</b> перед конечным <b>t</b> произносится [k]."
      }
    ]
  },
  "lesson:c2-u02-l2": {
    theme: "Специальная и административная лексика",
    title: "Сложные слова и Fugenelement",
    objectives: [
      "разлагать сложное слово на Bestimmungswort и Grundwort",
      "определять род сложного слова по последнему элементу",
      "вставлять нужный соединительный элемент (-s-, -e-, -n-, -er-)",
      "узнавать суффиксы, после которых -s- является нормой (-ung, -heit, -keit, -tät)"
    ],
    theory: [
      {
        h: "Решает существительное справа",
        p: "В сложном слове (<em>Kompositum</em>) последний элемент, <strong>Grundwort</strong>, определяет род, множественное число и часть речи; предшествующие ему элементы, <strong>Bestimmungswörter</strong>, его уточняют. <em>das Haus + die Tür + der Schlüssel</em> дают <em>der Haustürschlüssel</em>, мужского рода, как <em>Schlüssel</em>. Сложное слово пишется слитно, а главное ударение, как правило, падает на первый элемент: <em><b>Haus</b>türschlüssel</em>."
      },
      {
        h: "Соединительный элемент",
        p: "Между элементами может стоять <strong>Fugenelement</strong>: <em>-s-</em> (<em>Arbeitszeit, Wohnungsmarkt</em>), <em>-es-</em> (<em>Tageslicht</em>), <em>-e-</em> (<em>Hundebesitzer</em>), <em>-n-</em> или <em>-en-</em> (<em>Sonnenenergie, Leinenpflicht</em>), <em>-er-</em> (<em>Kinderbuch</em>); иногда, наоборот, конечное <em>-e</em> первого элемента отпадает (<em>die Schule</em> → <em>Schulpflicht</em>). Надёжный ориентир: после суффиксов <em>-ung, -heit, -keit, -schaft, -ion, -tät</em> соединительный элемент, как правило, <em>-s-</em> (<em>Gesundheitswesen, Freiheitsstrafe, Universitätsbibliothek</em>); у <em>-ling</em> единого правила нет, и такие слова (<em>Lieblingsbuch</em>, но <em>Frühlingstag</em>) запоминают по одному. Но это ориентир, а не гарантия; в остальных случаях соединительный элемент учат вместе со словом, и он порой колеблется: <em>Schadensersatz</em> и <em>Schadenersatz</em> оба верны, а в Австрии говорят <em>Schweinsbraten</em>, где в Германии говорят <em>Schweinebraten</em>."
      },
      {
        contrast: "Русский строит такие понятия описательно и ставит главное слово слева: <em>рынок жилья, библиотека университета, университетская библиотека</em>, с родительным падежом или прилагательным. Немецкий переворачивает порядок: сначала то, что уточняет, потом главное слово, всё одним словом: <em>Wohnungsmarkt, Universitätsbibliothek</em>. Чтобы перевести, читай справа налево. Русские сложные слова существуют (<em>пароход, землетрясение, самолёт</em>), но они, как правило, короче, и во многих из них (как в этих примерах) части скреплены гласной <em>о/е</em>; немецкие могут нанизывать четыре-пять элементов. И немецкая <em>-s-</em> не родительный падеж: она встречается и после существительных женского рода (<em>die Arbeit</em> → <em>Arbeitszeit</em>, <em>die Liebe</em> → <em>Liebesbrief</em>), которые в родительном падеже никогда не принимают <em>-s</em>."
      },
      {
        trap: "Род всегда берётся от последнего элемента, даже когда первый «заметнее»: <em>das Arbeitsamt</em> среднего рода, как <em>das Amt</em>, хотя <em>Arbeit</em> женского рода; <em>der Wohnungsmarkt</em> мужского рода, как <em>der Markt</em>. Русскоговорящий склонен писать такие слова раздельно, как словосочетание, а сложное слово не разрывается: <em>Arbeitsbedingungen</em>, а не <em>Arbeits Bedingungen</em>. Дефис ставят только ради ясности или при аббревиатурах и именах собственных (<em>E-Mail-Adresse</em>). И не опирайся на род русского слова: <em>der Wohnungsmarkt</em> мужского рода, как <em>der Markt</em>, а русское <em>рынок жилья</em> тоже мужского рода лишь случайно, и совпадение рода не правило."
      },
      {
        tip: "Чтобы понять длинное сложное слово, начни справа: <em>Arbeits|bedingungen</em> — это условия, а первый элемент говорит, какие (рабочие). Отбрось возможный соединительный элемент и ищи части в словаре по очереди."
      }
    ],
    grammar: {
      title: "Сложные слова и соединительный элемент",
      note: "<b>Bestimmungswort + (соединительный элемент) + Grundwort</b>. Grundwort справа определяет род и множественное число; главное ударение, как правило, падает на первый элемент. После <i>-ung, -heit, -keit, -schaft, -ion, -tät</i> соединительный элемент, как правило, <i>-s-</i>.",
      table: {
        head: ["элементы", "соединительный элемент", "сложное слово"],
        rows: [
          ["die Arbeit + die Zeit", "-s-", "die Arbeitszeit"],
          ["die Wohnung + der Markt", "-s-", "der Wohnungsmarkt"],
          ["der Hund + der Besitzer", "-e-", "der Hundebesitzer"],
          ["die Sonne + die Energie", "-n-", "die Sonnenenergie"],
          ["das Kind + das Buch", "-er-", "das Kinderbuch"],
          ["die Schule + die Pflicht", "-e отпадает", "die Schulpflicht"]
        ]
      },
      examples: [
        { tr: "Условия труда в сфере ухода почти не улучшились.", note: "Arbeit + s + Bedingungen: -s- и после существительного женского рода" },
        { tr: "Владелец собаки отвечает за ущерб.", note: "Hund + e + Besitzer" },
        { tr: "Солнечная энергия уже покрывает часть потребности в электричестве.", note: "Sonne + n + Energie; Strom + Bedarf без соединительного элемента: -s в Strombedarfs — окончание родительного падежа" },
        { tr: "Детская книга переведена на двадцать языков.", note: "Kind + er + Buch: соединительный элемент совпадает с множественным числом Kinder" },
        { tr: "Её любовное письмо так и не пришло.", note: "Liebe + s + Brief: -s- после существительного женского рода, значит, это не родительный падеж" },
        { tr: "Обязательное школьное обучение, как правило, начинается в шесть лет.", note: "Schule + Pflicht: конечное -e отпадает" }
      ]
    },
    vocab: [
      "сложное слово",
      "основное слово (последний элемент сложного слова)",
      "определяющее слово (элемент перед основным)",
      "соединительный элемент",
      "условие труда",
      "рынок жилья",
      "университетская библиотека",
      "лишение свободы, тюремное заключение",
      "возмещение ущерба",
      "здравоохранение",
      "состоять из, слагаться из",
      "сложный, составной (о слове)"
    ],
    exercises: [
      {
        q: "Какого рода «Haustürschlüssel» (ключ от входной двери)?",
        opts: [
          "der, как Schlüssel",
          "die, как Tür",
          "das, как Haus"
        ],
        why: "Род всегда определяет последний элемент, Grundwort: <b>der</b> Schlüssel, значит, <b>der</b> Haustürschlüssel."
      },
      {
        q: "Дополни: «Der ___ in München ist seit Jahren angespannt.»",
        hint: "die Wohnung + der Markt, с соединительным элементом",
        why: "<b>Wohnungsmarkt</b>: после <i>-ung</i> соединительный элемент <i>-s-</i>. Род мужской, как у <i>der Markt</i>."
      },
      {
        q: "Дополни: «Die ___ ist auch am Sonntag geöffnet.»",
        hint: "die Universität + die Bibliothek",
        why: "<b>Universitätsbibliothek</b>: после <i>-tät</i> соединительный элемент <i>-s-</i>, а всё слово пишется слитно."
      },
      {
        q: "Дополни: «Der Angeklagte wurde zu einer ___ von drei Jahren verurteilt.»",
        hint: "die Freiheit + die Strafe",
        why: "<b>Freiheitsstrafe</b>, «лишение свободы»: после <i>-heit</i> соединительный элемент <i>-s-</i>."
      },
      {
        q: "Дополни: «Die ___ beginnt in Deutschland in der Regel mit sechs Jahren.»",
        hint: "die Schule + die Pflicht",
        why: "<b>Schulpflicht</b>: здесь ничего не добавляется, более того, конечное <i>-e</i> в <i>Schule</i> отпадает, как в <i>Schulbuch</i> и <i>Schulweg</i>."
      },
      {
        q: "Дополни двумя сложными словами: в первом пропуске «der Hund + der Besitzer», во втором «die Leine + die Pflicht».",
        tr: "Многие владельцы собак протестуют против нового требования держать собак на поводке в городских парках.",
        why: "<b>Hundebesitzer</b> с соединительным элементом <i>-e-</i>, <b>Leinenpflicht</b> с <i>-n-</i>. Множественное число от <i>Hundebesitzer</i> совпадает с единственным; <i>Leinenpflicht</i> женского рода, как <i>die Pflicht</i>."
      },
      {
        q: "В каких сложных словах есть соединительный элемент?",
        opts: [
          "Arbeitszeit",
          "Liebesbrief",
          "Haustür",
          "Tischbein"
        ],
        why: "В <i>Arbeit<b>s</b>zeit</i> и <i>Liebe<b>s</b>brief</i> соединительный элемент <i>-s-</i>, хотя <i>Arbeit</i> и <i>Liebe</i> женского рода. <i>Haus|tür</i> и <i>Tisch|bein</i> соединяют два существительных без чего-либо между ними."
      },
      {
        q: "Переведи: «Условия труда в здравоохранении ухудшились.» (die Arbeitsbedingung, das Gesundheitswesen, sich verschlechtern)",
        why: "<i>Die Arbeitsbedingungen im Gesundheitswesen haben sich verschlechtert</i>. Два сложных слова с <i>-s-</i>: <i>Arbeit<b>s</b>bedingungen</i> и <i>Gesundheit<b>s</b>wesen</i>. Принимаются также <i>sind schlechter geworden</i>, Präteritum <i>verschlechterten sich</i> и порядок слов с <i>Im Gesundheitswesen</i> на первом месте."
      },
      {
        tr: "Рынок жилья в университетских городах напряжён уже много лет. Многие студенты находят комнату по доступной цене только после месяцев поисков.",
        why: "В <i>Wohnungsmarkt</i> ударение падает на <b>Woh</b>, с долгим <b>o</b>; в <i>Universitätsstädten</i> главное ударение падает на <b>tät</b>; в <i>monatelanger</i> ударение падает на <b>Mo</b>."
      },
      {
        tr: "Условия труда заметно улучшились.",
        why: "В <i>Arbeitsbedingungen</i> главное ударение падает на <b>Ar</b>, первый элемент сложного слова; в <i>deutlich</i> <b>eu</b> произносится [ɔʏ]; в <i>verbessert</i> ударение падает на <b>bes</b>."
      }
    ]
  },
  "lesson:c2-u02-l3": {
    theme: "Абстрактная лексика",
    title: "Словообразование и Fremdwörter",
    objectives: [
      "образовывать отвлечённые существительные с -ung, -heit, -keit",
      "выбирать между -heit и -keit",
      "понимать значение приставок ver-, zer-, ent-, miss-",
      "определять род Fremdwörter по суффиксу"
    ],
    theory: [
      {
        h: "Суффиксы, определяющие род",
        p: "Суффиксы <em>-ung, -heit, -keit</em> чаще всего образуют существительные от глаголов и прилагательных и фиксируют род. <em>-ung</em> образует существительные от глаголов: <em>verbessern</em> → <em>die Verbesserung</em>. <em>-heit</em>, <em>-keit</em> и <em>-igkeit</em> образуют существительные от прилагательных: <em>frei</em> → <em>die Freiheit</em>, <em>nachhaltig</em> → <em>die Nachhaltigkeit</em>, <em>genau</em> → <em>die Genauigkeit</em>. Существительные, образованные суффиксами <strong>-ung, -heit, -keit, -schaft</strong>, всегда женского рода (слова вроде <em>der Sprung</em> или <em>der Schwung</em> образованы иначе), и если множественное число употребляется, оно, как правило, оканчивается на <em>-en</em>."
      },
      {
        h: "-heit или -keit?",
        p: "<strong>-keit</strong> идёт за прилагательными на <em>-bar, -ig, -lich, -sam</em> (<em>Dankbarkeit, Nachhaltigkeit, Höflichkeit, Wirksamkeit</em>) и обычно за прилагательными на <em>-el</em> и <em>-er</em> (<em>Eitelkeit, Sauberkeit</em>), с исключениями вроде <em>Sicherheit</em> и <em>Dunkelheit</em>. <strong>-heit</strong> чаще встречается в остальных случаях (<em>Freiheit, Gelassenheit, Schönheit</em>), но это лишь тенденции: бывают и <em>Traurigkeit, Schnelligkeit</em>, поэтому образование лучше проверять по словарю. <strong>-igkeit</strong> присоединяется к прилагательным на <em>-los</em> и к некоторым другим: <em>Arbeitslosigkeit, Genauigkeit, Müdigkeit</em>."
      },
      {
        h: "Неотделяемые глагольные приставки",
        p: "<em>ver-</em> имеет несколько значений: изменение (<em>verändern</em>), ошибку у возвратных глаголов (<em>sich verschreiben, sich verrechnen, sich verlaufen</em>), расходование до конца (<em>verbrauchen</em>). <em>zer-</em> обозначает разрушение на части (<em>zerreißen, zerbrechen</em>). <em>ent-</em> обозначает удаление или лишение (<em>entfernen, entwerten</em>). <em>miss-</em> указывает, что что-то получается плохо (<em>missverstehen, misslingen</em>). Все они неотделяемые и не принимают <em>ge-</em> в причастии: <em>zerrissen, missverstanden, entwertet</em>. <em>ver-, zer-, ent-</em> никогда не несут ударения; <em>miss-</em> несёт его не во всех глаголах: например, в <em>misslingen</em> ударение падает на корень. Ударение в глаголах с <em>miss-</em> лучше проверять по словарю."
      },
      {
        h: "Fremdwörter: суффикс даёт род",
        p: "И в иностранных словах суффикс подсказывает род: <em>-ion, -ität, -ur, -ie</em> как правило женского рода (<em>die Nation, die Qualität, die Kultur, die Demokratie</em>); <em>-ismus</em> мужского (<em>der Realismus</em>); <em>-ment</em> почти всегда среднего (<em>das Dokument, das Argument</em>). Многие глаголы на <em>-ieren</em> образуют существительные на <em>-ierung</em> (<em>digitalisieren</em> → <em>die Digitalisierung</em>), но не все: от <em>studieren</em> обычно образуют <em>das Studium</em>."
      },
      {
        contrast: "Для русскоговорящего суффиксы знакомы: <em>-ung</em> ≈ <em>-ние</em> (<em>Verbesserung</em> — <em>улучшение</em>), <em>-keit/-heit</em> ≈ <em>-ость</em> (<em>Dankbarkeit</em> — <em>благодарность</em>), <em>-ion</em> ≈ <em>-ция</em> (<em>Nation</em> — <em>нация</em>), <em>-ismus</em> ≈ <em>-изм</em>. Но род не копируется: русские <em>-ние</em> и <em>-ство</em> среднего рода, а немецкие <em>-ung</em> и <em>-schaft</em> женского; русские <em>документ</em> и <em>аргумент</em> мужского рода, а <em>das Dokument</em> и <em>das Argument</em> (суффикс <em>-ment</em>) среднего. Приставка <em>zer-</em> похожа на русскую <em>раз-/рас-</em> (<em>разорвать</em> — <em>zerreißen</em>), а возвратное <em>sich verschreiben</em> передаёт русское <em>описаться</em>. И есть ложный друг: <em>der Konkurs</em> — банкротство, а не <em>конкурс</em> (<em>der Wettbewerb</em>)."
      },
      {
        trap: "<em>ver-</em> не всегда обозначает ошибку: <em>verkaufen</em> — продавать, <em>verschreiben</em> без возвратного местоимения — выписывать (<em>ein Medikament verschreiben</em>), а <em>sich einer Sache verschreiben</em> значит посвятить себя чему-то. И <em>verreißen</em> не то же, что <em>zerreißen</em>: критик <em>verreißt</em> книгу, то есть разносит её, а не рвёт."
      },
      {
        tip: "Увидев незнакомое отвлечённое существительное, отбрось приставки и суффиксы и найди основу: <em>Unzuverlässigkeit</em> → <em>un-</em> + <em>zuverlässig</em> + <em>-keit</em>, «ненадёжность»."
      }
    ],
    grammar: {
      title: "Словообразование: суффиксы, приставки, Fremdwörter",
      note: "<b>-ung, -heit, -keit, -schaft, -ion, -ität</b>: женский род. <b>-ismus</b>: мужской род. <b>-ment</b>: почти всегда средний род. <b>ver-, zer-, ent-, miss-</b>: неотделяемые приставки, причастие без <i>ge-</i>.",
      table: {
        head: ["основа", "производное", "значение"],
        rows: [
          ["verbessern", "die Verbesserung", "улучшение"],
          ["gelassen", "die Gelassenheit", "спокойствие, невозмутимость"],
          ["nachhaltig", "die Nachhaltigkeit", "устойчивость, экологичность"],
          ["reißen", "zerreißen", "разорвать на куски"],
          ["verstehen", "missverstehen", "понять неправильно"],
          ["digitalisieren", "die Digitalisierung", "цифровизация"]
        ]
      },
      examples: [
        { tr: "Улучшение условий труда должно было наступить уже давно.", note: "verbessern + -ung: существительное женского рода от глагола" },
        { tr: "Я восхищаюсь её спокойствием в трудных ситуациях.", note: "gelassen + -heit" },
        { tr: "Устойчивость проекта экспертами ставится под сомнение.", note: "nachhaltig + -keit: -keit после -ig" },
        { tr: "Я ошибся, когда писал дату.", note: "sich verschreiben: ver- обозначает ошибку" },
        { tr: "Во время ссоры она разорвала письмо на мелкие клочки.", note: "zer-: разрушение на части; причастие zerrissen, без ge-" },
        { tr: "Цифровизация государственного управления продвигается лишь медленно.", note: "digitalisieren + -ung: частая модель для глаголов на -ieren" }
      ]
    },
    vocab: [
      "словообразование, производное слово",
      "суффикс",
      "приставка",
      "иностранное слово, заимствование",
      "спокойствие, невозмутимость",
      "устойчивость (в том числе экологическая)",
      "надёжность",
      "цифровизация",
      "разрывать (на части)",
      "описаться",
      "понять неправильно",
      "обесценивать; гасить (билет)"
    ],
    exercises: [
      {
        q: "Какое существительное правильно образовано от «dankbar»?",
        opts: [
          "die Dankbarkeit",
          "die Dankbarheit",
          "die Dankbarung"
        ],
        why: "После <i>-bar</i> суффикс <b>-keit</b>: <i>Dankbarkeit</i>, как <i>Verfügbarkeit</i>. <i>-ung</i> обычно образует существительные от глаголов, а не от прилагательных, поэтому для <i>dankbar</i> подходит именно <i>Dankbarkeit</i>."
      },
      {
        q: "Какого рода «Realismus»?",
        opts: [
          "der",
          "die",
          "das"
        ],
        why: "Существительные на <b>-ismus</b> мужского рода: <i>der Realismus, der Optimismus</i>. Множественное число, когда оно есть, на <i>-ismen</i>."
      },
      {
        q: "В анкете: «Entschuldigung, ich habe mich beim Datum verschrieben.» Что произошло?",
        opts: [
          "я ошибся, когда писал дату",
          "я записался на эту дату",
          "я выписал дату"
        ],
        why: "<b>sich verschreiben</b>: здесь <i>ver-</i> обозначает ошибку, как в <i>sich verrechnen</i> и <i>sich verlaufen</i>. Без возвратного местоимения <i>verschreiben</i> значит «выписывать» (лекарство); <i>sich einer Sache verschreiben</i> значит «посвятить себя чему-то»."
      },
      {
        q: "Дополни: «Seine ___ ist legendär: Er hat noch nie eine Frist versäumt.»",
        hint: "существительное от zuverlässig",
        why: "<b>Zuverlässigkeit</b>: после <i>-ig</i> суффикс <i>-keit</i>; существительное женского рода и пишется с большой буквы."
      },
      {
        q: "Дополни двумя производными существительными: в первом пропуске от «digitalisieren», во втором от «wirksam».",
        tr: "Цифровизация управления должна ускорить процедуры, но о её эффективности эксперты расходятся во мнениях.",
        why: "<b>Digitalisierung</b>: от многих глаголов на <i>-ieren</i> образуется существительное на <i>-ierung</i>. <b>Wirksamkeit</b>: после <i>-sam</i> суффикс <i>-keit</i>."
      },
      {
        q: "Соедини каждый глагол с его значением.",
        pairs: [
          "разорвать на куски",
          "заблудиться, потерять дорогу",
          "понять неправильно",
          "обесценить"
        ]
      },
      {
        q: "Какие из этих существительных женского рода?",
        opts: [
          "Nation",
          "Qualität",
          "Dokument",
          "Optimismus"
        ],
        why: "<i>die Nation</i> и <i>die Qualität</i>: <b>-ion</b> и <b>-ität</b> дают женский род. <i>das Dokument</i> среднего рода, <i>der Optimismus</i> мужского."
      },
      {
        q: "Переведи: «Устойчивость проекта была поставлена под сомнение.» (die Nachhaltigkeit, in Zweifel ziehen)",
        why: "<i>Die Nachhaltigkeit des Projekts wurde in Zweifel gezogen</i> (или <i>ist ... in Zweifel gezogen worden</i>). Принимаются также простой глагол <i>bezweifeln</i> и родительный падеж <i>Projektes</i>."
      },
      {
        tr: "Цифровизация меняет не только мир труда, но и язык. Многие иностранные слова, пришедшие из английского, теперь употребляются с полной естественностью.",
        why: "В <i>Digitalisierung</i> ударение падает на <b>sie</b>; в <i>Fremdwörter</i> ударение падает на <b>Fremd</b>; в <i>Englischen</i> ударение падает на <b>Eng</b>, а <b>ng</b> произносится [ŋ]."
      },
      {
        tr: "Её спокойствие произвело на меня впечатление.",
        why: "В <i>Gelassenheit</i> ударение падает на <b>las</b>; в <i>beeindruckt</i> две гласные произносятся раздельно, be-<b>ein</b>-druckt, с ударением на <b>ein</b>."
      }
    ]
  },
  "lesson:c2-u02-test": {
    theme: "Проверка",
    title: "Тест: множественное число и словообразование",
    objectives: [
      "проверить двойное и заместительное множественное число, сложные слова и словообразование"
    ],
    theory: [
      {
        p: "Десять вопросов по всему разделу. Чтобы сдать, нужно набрать 70%. Не перечитывай уроки, пока отвечаешь: если что-то не помнишь, лучше вернуться назад и повторить."
      }
    ],
    exercises: [
      {
        q: "Дополни: «In der Innenstadt gibt es zu wenige ___ für ältere Menschen.» (скамейки)",
        hint: "множественное число от die Bank в значении «скамейка»",
        why: "<b>Bänke</b> (или <b>Sitzbänke</b>): у скамеек умлаут; <i>Banken</i> — кредитные учреждения."
      },
      {
        q: "Дополни: «Die ___ zwischen Vermieter und Mieter landeten schließlich vor Gericht.» (ссоры)",
        hint: "обычное множественное число от der Streit",
        why: "<b>Streitigkeiten</b>: в этом значении («ссоры, споры») берут производное <i>Streitigkeit</i> во множественном числе; собственное множественное число <i>Streite</i> существует, но встречается редко."
      },
      {
        q: "Дополни: «Das ___ hat die Schließung des Restaurants angeordnet.»",
        hint: "die Gesundheit + das Amt",
        why: "<b>Gesundheitsamt</b>: <i>-s-</i> после <i>-heit</i>; средний род, как <i>das Amt</i>."
      },
      {
        q: "Дополни: «Mit großer ___ steuerte die Pilotin die Maschine durch den Sturm.»",
        hint: "существительное от besonnen (рассудительный, осмотрительный)",
        why: "<b>Besonnenheit</b>: <i>besonnen</i> + <i>-heit</i>, женский род."
      },
      {
        q: "В каком предложении «Worte» употреблено правильно?",
        opts: [
          "Ihre Worte haben mich tief berührt.",
          "Das Wörterbuch enthält 50 000 Worte.",
          "Er kennt schon viele Worte auf Englisch."
        ],
        why: "Слова речи, которые трогают или убеждают, — это <b>Worte</b>. Для слов как единиц словаря, в словаре или в словарном запасе языка, нужно <i>Wörter</i>."
      },
      {
        q: "Какого рода «Bahnhofsvorplatz» (привокзальная площадь)?",
        opts: [
          "der",
          "die",
          "das"
        ],
        why: "Решает последний элемент: <b>der</b> Platz. <i>-s-</i> после <i>Bahnhof</i> — соединительный элемент."
      },
      {
        q: "Критик очень плохо отозвался о романе. Какое предложение использует газета?",
        opts: [
          "Der Kritiker hat den Roman verrissen.",
          "Der Kritiker hat den Roman zerbrochen.",
          "Der Kritiker hat den Roman entrissen."
        ],
        why: "<b>verreißen</b> значит «разнести в пух и прах». <i>zerbrechen</i> — сломать хрупкий предмет; <i>entreißen</i> — вырвать из рук у кого-то, и требует дательного падежа (Dativ) лица."
      },
      {
        q: "Соедини каждую форму множественного числа с её значением.",
        pairs: [
          "ленты, связки",
          "тома (произведения)",
          "банки",
          "скамейки"
        ]
      },
      {
        tr: "Несколькими словами лингвистка объяснила разницу между Wörter и Worte. Студенты слушали её с большим вниманием.",
        why: "В <i>Sprachwissenschaftlerin</i> ударение падает на <b>Sprach</b>; в <i>Wörtern</i> <b>ö</b> краткое, [œ]; в <i>Aufmerksamkeit</i> ударение падает на <b>Auf</b>."
      },
      {
        tr: "Санитарное управление распорядилось закрыть объект.",
        why: "В <i>Gesundheitsamt</i> главное ударение падает на первый элемент, на слог <b>sund</b>; в <i>Schließung</i> <b>ie</b> долгое, а <b>ß</b> произносится [s]; в <i>angeordnet</i> ударение падает на <b>an</b>."
      }
    ]
  },
  "unit:c2-u03": {
    title: "Оттенки",
    grammarNote: "Литота и understatement (nicht schlecht, nicht ganz ohne, nicht gerade billig) · ирония с частицами (Das ist ja eine schöne Bescherung!) · Umgangssprache и регистр · австрийские и швейцарские слова, которые нужно узнавать (Jänner, Paradeiser, Velo, grüezi) · латинизмы и Bildungssprache (obsolet, konsistent, die Prämisse) и множественное число Fremdwörter (Kriterien, Gremien)"
  },
  "lesson:c2-u03-l1": {
    theme: "Разговор и критика",
    title: "Ирония и understatement",
    objectives: [
      "узнавать литоту и understatement (nicht schlecht, nicht ganz ohne, nicht gerade)",
      "понимать, когда похвала или восклицание иронические",
      "узнавать роль ja и mir в иронических восклицаниях",
      "смягчать отрицательную оценку с помощью gelinde gesagt и nicht ganz"
    ],
    theory: [
      {
        h: "Сказать меньше, чтобы сказать больше",
        p: "Разговорный немецкий, да и язык газет, любит <strong>литоту</strong>: отрицается противоположное тому, что думают. <em>Nicht schlecht</em> часто полноценная похвала, <em>nicht ganz ohne</em> значит «сложно, рискованно», <em>nicht gerade billig</em> значит «дорого», <em>nicht ganz unproblematisch</em> значит «довольно проблематично» (степень зависит от контекста и интонации). Формула <strong>gelinde gesagt</strong> («мягко говоря», буквально «сказанное снисходительно») предупреждает, что реальность хуже выбранного слова: <em>Die Lage ist, gelinde gesagt, angespannt.</em> Похвала тоже бывает сдержанной: <em>Das kann sich sehen lassen</em> признаёт заметный результат без пафоса."
      },
      {
        h: "Ирония в частицах",
        p: "Немецкая ирония часто идёт через модальные частицы и через положительное прилагательное в отрицательном контексте. <em>Das ist <strong>ja</strong> eine schöne Bescherung!</em> («вот так подарочек!»): <em>ja</em> в восклицании выражает удивление, а <em>schön</em> читается наоборот. <em>Du bist <strong>mir</strong> ja ein schöner Freund!</em> — упрёк: этический дательный падеж (Dativ) <em>mir</em> вовлекает говорящего, как русское «хорош друг!». <em>Na, das hast du ja toll hingekriegt!</em> говорят тому, кто только что всё испортил. Частицы сами по себе не делают фразу иронической: они усиливают восклицание и вовлечённость говорящего. Настоящий сигнал — контраст между словом и ситуацией вместе с интонацией: именно эти признаки позволяют распознать перевёрнутый смысл."
      },
      {
        contrast: "Русскому такой приём хорошо знаком: <em>неплохо</em>, <em>не без этого</em>, <em>не лишено интереса</em>, <em>не самый умный</em>. Русское <em>неплохо</em> совпадает с немецким <em>nicht schlecht</em>, а <em>nicht ganz ohne</em> (дело непростое, не без риска) ближе к «дело непростое». Разница в обиходе: по-русски <em>неплохо</em> от начальника звучит как сдержанная, скорее прохладная оценка, а <em>nicht schlecht</em> в немецком, в зависимости от говорящего, интонации и ситуации, может быть и сдержанной оценкой, и искренней похвалой. И ирония в русском держится на интонации и на кратких формах вроде «Хорош!», «Ну ты даёшь!», а в немецком ей помогают частицы <em>ja</em> и <em>doch</em> и этический дательный <em>mir</em>; как и в русском («же», «ведь», «ну»), решающими остаются контекст и интонация."
      },
      {
        trap: "Не понимай <em>nicht ganz ohne</em> буквально: это не «не совсем без», а «далеко не просто». А <em>nicht unbedingt</em> значит не «не абсолютно», а «не обязательно»: <em>Das ist nicht unbedingt nötig</em> оставляет возможность открытой. Следи и за <em>jemanden auf den Arm nehmen</em>: в переносном смысле это «разыгрывать, подшучивать над кем-то»; буквально — «взять на руки», и различает их только контекст. Русское «взять на руки» не имеет переносного значения, поэтому легко принять идиому за буквальную фразу."
      },
      {
        tip: "Если не уверен в тоне, ориентируйся на интонацию и контекст, а не на слова: произнесённое вяло и протяжно <em>Na toll!</em> почти всегда иронично."
      }
    ],
    grammar: {
      title: "Литота, understatement и ирония",
      note: "<b>nicht + противоположное</b>: <i>nicht schlecht</i> (хорошо), <i>nicht gerade billig</i> (дорого), <i>nicht ganz ohne</i> (непросто). <b>gelinde gesagt</b> смягчает отрицательную оценку. Ирония возникает из контраста между положительным прилагательным и ситуацией; <b>ja</b> в восклицании и этический дательный падеж <b>mir</b> усиливают её, но сами по себе её не создают.",
      table: {
        head: ["выражение", "буквально", "реальное значение"],
        rows: [
          ["nicht schlecht", "не плохо", "неплохо; довольно хорошо"],
          ["nicht ganz ohne", "не совсем без", "непросто, рискованно"],
          ["nicht gerade billig", "не совсем дёшево", "дорого"],
          ["nicht ganz unproblematisch", "не совсем без проблем", "довольно проблематично"],
          ["Das kann sich sehen lassen.", "это можно показать", "это заметный результат"],
          ["Das ist ja eine schöne Bescherung!", "вот так подарок!", "вот так неприятность!"]
        ]
      },
      examples: [
        { tr: "Переговоры прошли не совсем без проблем.", note: "литота: на самом деле они были трудными" },
        { tr: "Фильм был не так уж плох.", note: "gar nicht mal so: сдержанная похвала" },
        { tr: "Он не самый усердный.", note: "nicht gerade + превосходная степень: смягчённая критика" },
        { tr: "Вот так неприятность!", note: "ирония: ja в восклицании, schön наоборот" },
        { tr: "Хорош друг!", note: "ироничный упрёк с этическим дательным падежом mir" },
        { tr: "Результат вполне достойный.", note: "sich sehen lassen können: похвала без пафоса" }
      ]
    },
    vocab: [
      "ирония",
      "understatement, нарочито сдержанное выражение",
      "преуменьшение, понижение тона",
      "преувеличение",
      "намёк",
      "подтекст, скрытый тон",
      "колкость, шпилька",
      "лёгкий намёк",
      "двусмысленный",
      "с лукавой улыбкой, с понимающей иронией",
      "преуменьшать",
      "подшучивать над кем-то"
    ],
    exercises: [
      {
        q: "Коллега говорит о новом начальнике: «Er ist nicht gerade ein Organisationstalent.» Что он имеет в виду?",
        opts: [
          "Начальник плохо организует работу.",
          "Начальник блестяще организует работу.",
          "Начальник не занимается организацией."
        ],
        why: "<b>nicht gerade</b> + положительное выражение — смягчённая критика: начальник неорганизован, но об этом говорят деликатно."
      },
      {
        q: "После шестичасового подъёма в горах гид говорит: «Die Tour war nicht ganz ohne.» Что это значит?",
        opts: [
          "Поход был довольно тяжёлым.",
          "Поход был лёгким и приятным.",
          "Поход был незаконченным."
        ],
        why: "<b>nicht ganz ohne</b> — устойчивая литота: «далеко не просто, с известным риском». Это не имеет отношения к тому, чего не хватает."
      },
      {
        q: "Твой коллега опрокинул кофе на клавиатуру. Дополни ироническое восклицание: «Das ist ___ eine schöne Bescherung!»",
        opts: [
          "ja",
          "denn",
          "etwa"
        ],
        why: "В восклицании стоит частица <b>ja</b>, выражающая удивление; вместе с <i>schön</i>, употреблённым наоборот, она даёт смысл «вот так неприятность!». <i>denn</i> и <i>etwa</i> — частицы вопросов."
      },
      {
        q: "Какое предложение — сдержанная похвала очень хорошего результата?",
        opts: [
          "Das kann sich sehen lassen.",
          "Das lässt zu wünschen übrig.",
          "Das ist unter aller Kritik."
        ],
        why: "<b>sich sehen lassen können</b> признаёт заметный результат без пафоса. <i>zu wünschen übrig lassen</i> («оставлять желать лучшего») — отрицательная оценка; <i>unter aller Kritik</i> — разнос без полутонов."
      },
      {
        q: "Ты забыл про день рождения друга. Он говорит тебе: «Du bist mir ja ein schöner Freund!» Что он имеет в виду?",
        opts: [
          "Упрекает тебя: ты никудышный друг.",
          "Делает тебе комплимент: ты очаровательный друг.",
          "Говорит, что ты его лучший друг."
        ],
        why: "Это ироничный упрёк: <i>schön</i> читается наоборот, а этический дательный падеж <b>mir</b> подчёркивает, что говорящего это задело, как русское «хорош друг!»."
      },
      {
        q: "Дополни: в первом пропуске наречие из смягчающей формулы «мягко говоря», во втором слово, описывающее результат («удавшийся»).",
        tr: "Презентация, мягко говоря, удалась не совсем: проектор сломался, а докладчица забыла свои заметки.",
        why: "<b>gelinde gesagt</b> (также <i>milde</i> или <i>vorsichtig gesagt</i>) предупреждает, что реальность хуже выбранного слова; <b>nicht ganz gelungen</b> (или <i>geglückt</i>, <i>glücklich</i>) — литота: «не совсем удалась», и здесь контекст подсказывает, что всё прошло плохо."
      },
      {
        q: "Соедини каждое выражение с его реальным значением.",
        pairs: [
          "неплохо; довольно хорошо",
          "непросто, рискованно",
          "довольно дорого",
          "не обязательно"
        ]
      },
      {
        q: "Переведи с помощью литоты: «Ресторан был не совсем дешёвым.» (nicht gerade, billig)",
        why: "<i>Das Restaurant war nicht gerade billig</i>: <i>nicht gerade</i> смягчает и даёт понять, что счёт был немаленьким. Принимаются также <i>günstig</i> или <i>preiswert</i>, <i>nicht eben</i> и Perfekt <i>ist ... gewesen</i>."
      },
      {
        tr: "Еда подгорела, вино было тёплым, а на улице лил дождь как из ведра. «Не совсем тот вечер, который я себе представлял», — сухо сказал хозяин дома.",
        why: "В <i>angebrannt</i> ударение падает на <b>an</b>; в <i>Strömen</i> <b>ö</b> долгое, [øː]; в <i>vorgestellt</i> ударение падает на <b>vor</b>. Ирония возникает из контраста между описанной катастрофой и сдержанной репликой; сухой тон её усиливает."
      },
      {
        tr: "Это было, мягко говоря, не совсем без проблем.",
        why: "В <i>gelinde</i> ударение падает на <b>lin</b>; в <i>unproblematisch</i> ударение падает на <b>un</b> или на <b>ma</b>: Duden фиксирует оба варианта произношения. Две паузы вокруг <i>gelinde gesagt</i> дают услышать вставную конструкцию."
      }
    ]
  },
  "lesson:c2-u03-l2": {
    theme: "Разновидности немецкого языка",
    title: "Umgangssprache, диалект, национальные варианты",
    objectives: [
      "узнавать черты разговорного языка (hab, 'ne, was вместо etwas)",
      "понимать самые распространённые австрийские и швейцарские слова (Jänner, Paradeiser, Velo, Grüezi)",
      "различать диалект и национальный вариант стандарта",
      "выбирать стандартный немецкий язык в письме и в формальной речи"
    ],
    theory: [
      {
        h: "Три стандарта, много диалектов",
        p: "Немецкий — язык <strong>плюрицентрический</strong>: у Германии, Австрии и Швейцарии есть свой вариант литературного языка со своими словами, произношением, а иногда и грамматическими формами, и все они правильные. В Австрии январь — <em>der Jänner</em>, помидор — <em>der Paradeiser</em>, картофель — <em>der Erdapfel</em>, абрикос — <em>die Marille</em>; в Швейцарии велосипед — <em>das Velo</em>, говорят <em>parkieren</em> вместо <em>parken</em>, а железнодорожный билет — <em>das Billett</em>. Это стандартные слова в своей стране, а не диалект: австрийские слова встречаются в газетах, официальных документах и школьных учебниках. <strong>Диалект</strong> (<em>Mundart</em>) — другое: баварские, швабские или швейцарско-немецкие говоры, которые северный немец порой не понимает вовсе."
      },
      {
        h: "Разговорный язык",
        p: "<strong>Umgangssprache</strong> проходит через все регионы. Она сокращает формы (<em>ich hab</em> вместо <em>ich habe</em>, <em>'ne</em> вместо <em>eine</em>, <em>was</em> вместо <em>etwas</em>, <em>mal</em> вместо <em>einmal</em>), использует неформальную лексику (<em>keinen Bock haben</em>, «не иметь желания»; <em>der Kram</em>, «барахло, всякая всячина») и предпочитает Perfekt претериту (Präteritum). В разговоре с друзьями это естественно; в письме преподавателю или клиенту звучит небрежно, то есть <em>salopp</em>."
      },
      {
        contrast: "Региональные различия есть и в русском: в Петербурге <em>поребрик</em>, <em>парадная</em> и <em>булка</em>, в Москве <em>бордюр</em>, <em>подъезд</em> и <em>батон</em>. Но литературная норма одна, и такие слова воспринимаются как региональные, а не как принадлежащие другому стандарту. У немецкого их три: австриец, пишущий <em>Jänner</em>, или цюрихец, пишущий <em>parkieren</em>, ошибки не делает. Практическое правило для изучающего простое: узнавать нужно все варианты, а производить один, последовательно, обычно стандарт Германии. И следи за произношением: русское <em>х</em> совпадает с ach-Laut [x], но не с ich-Laut [ç]; в некоторых районах Австрии и юга Германии начальное <em>ch</em> в <em>Chemie</em> вообще звучит как [k]."
      },
      {
        trap: "<em>Im Jänner fahre ich mit dem Velo</em> сочетает австрицизм и гельвецизм: это не ошибка, и в реальной речи такое случается, но изучающему лучше выбрать один вариант и держаться его в пределах одного текста. И не принимай региональное произношение за ошибку: во многих районах Австрии и юга Германии <em>Chemie</em> и <em>China</em> произносят с начальным [k], и это правильно."
      },
      {
        tip: "В словарях региональные слова помечены: <em>österr.</em> для Австрии, <em>schweiz.</em> для Швейцарии, <em>südd.</em> для юга Германии, <em>ugs.</em> для разговорных. Эта пометка подсказывает, где и когда слово уместно."
      }
    ],
    grammar: {
      title: "Три стандартных варианта",
      note: "У Германии, Австрии и Швейцарии свой стандарт. <b>Австрицизмы</b> и <b>гельвецизмы</b> — стандартные слова в своей стране: узнавать нужно все; когда в упражнении требуется форма, которую надо образовать самому, в задании сказано, какой вариант нужен, обычно стандарт Германии. <b>Umgangssprache</b> сокращает формы (<i>hab</i>, <i>'ne</i>, <i>was</i>) и её следует избегать в формальном письме.",
      table: {
        head: ["Германия", "Австрия", "Швейцария", "русский"],
        rows: [
          ["der Januar", "der Jänner", "der Januar", "январь"],
          ["die Tomate", "der Paradeiser", "die Tomate", "помидор"],
          ["die Kartoffel", "der Erdapfel", "die Kartoffel", "картофель"],
          ["das Fahrrad", "das Fahrrad", "das Velo", "велосипед"],
          ["parken", "parken", "parkieren", "парковаться"],
          ["Guten Tag", "Grüß Gott", "Grüezi", "добрый день"]
        ]
      },
      examples: [
        { tr: "Добрый день! Мне нужен килограмм помидоров.", note: "австрийский вариант: Grüß Gott, der Paradeiser" },
        { tr: "В январе в Инсбруке обычно лежит снег.", note: "австрийский вариант: der Jänner" },
        { tr: "Добрый день! Где здесь можно припарковаться?", note: "швейцарский вариант: Grüezi, parkieren" },
        { tr: "Она каждый день ездит на работу на велосипеде.", note: "швейцарский вариант: das Velo" },
        { tr: "Есть минутка? Мне нужно тебе кое-что рассказать.", note: "разговорный язык: 'ne вместо eine, was вместо etwas" },
        { tr: "У меня нет никакого желания возиться со всей этой бумажной волокитой.", note: "разговорный язык: hab, keinen Bock haben, der Papierkram" }
      ]
    },
    vocab: [
      "разговорный язык",
      "литературный язык, стандартный язык",
      "диалект (также в литературном смысле)",
      "диалект, говор",
      "разновидность (языка)",
      "австрицизм",
      "гельвецизм",
      "акцент (в произношении)",
      "окраска, оттенок (речи)",
      "диалектный",
      "непринуждённый, небрежный (о регистре)",
      "объясняться, общаться"
    ],
    exercises: [
      {
        q: "В венском ресторане ты видишь в меню «Erdäpfelsalat». Что ты закажешь?",
        opts: [
          "картофельный салат",
          "салат из помидоров",
          "салат из яблок"
        ],
        why: "<b>der Erdapfel</b> (множественное число <i>Erdäpfel</i>) — австрицизм для <i>die Kartoffel</i>. Помидоры в Вене называются <i>Paradeiser</i>."
      },
      {
        q: "В Цюрихе на табличке написано «Velos abstellen verboten». Что запрещено?",
        opts: [
          "оставлять велосипеды",
          "парковать автомобили",
          "останавливать мотороллеры"
        ],
        why: "<b>das Velo</b> (множественное число <i>Velos</i>) — это велосипед в Швейцарии; в Германии говорят <i>das Fahrrad</i>."
      },
      {
        q: "Какое предложение подходит для письма ректору с просьбой о продлении срока?",
        opts: [
          "Ich möchte Sie fragen, ob eine Verlängerung der Frist möglich wäre.",
          "Ich wollt' mal fragen, ob ich noch 'n bisschen mehr Zeit krieg.",
          "Geht das klar mit der Frist, oder was?"
        ],
        why: "Только первое стандартное и формальное: <i>Sie</i>, Konjunktiv II вежливости, отвлечённое существительное <i>Verlängerung</i>. Второе разговорное (<i>wollt'</i>, <i>'n</i>, <i>krieg</i>), третье попросту грубое."
      },
      {
        q: "Венец произносит «Chemie» с начальным [k]. Что это значит?",
        opts: [
          "Это правильное региональное произношение, распространённое в Австрии и на юге Германии.",
          "Это ошибка произношения.",
          "Он говорит о другом предмете."
        ],
        why: "Перед <i>e</i> и <i>i</i> начальное <i>ch</i> произносится как [ç] на большей части Германии и как [k] во многих районах Австрии и юга: это <b>региональные варианты, оба стандартные</b>."
      },
      {
        q: "Дополни словом стандарта Германии: «In Wien sagt man Paradeiser, in Hamburg sagt man ___.»",
        hint: "помидор в стандартном немецком языке Германии",
        why: "<b>Tomaten</b> (или <b>Tomate</b>): <i>der Paradeiser</i> — австрицизм, <i>die Tomate</i> — слово Германии и Швейцарии."
      },
      {
        q: "Дополни: в первом пропуске множественное число от «der Dialekt», во втором от «die Varietät».",
        tr: "Австрийский и швейцарский стандартный немецкий не диалекты, а равноправные варианты немецкого языка.",
        why: "<b>Dialekte</b> (или <i>Mundarten</i>) и <b>Varietäten</b>: национальные варианты — полноправный стандарт, а диалекты — региональные разновидности, употребляемые главным образом в устной речи. Лингвист говорит также <i>Standardvarietäten</i>."
      },
      {
        q: "Соедини каждое региональное слово с его значением.",
        pairs: [
          "январь (Австрия)",
          "помидор (Австрия)",
          "велосипед (Швейцария)",
          "добрый день (Швейцария)"
        ]
      },
      {
        q: "Переведи: «Она говорит с лёгким швейцарским акцентом.» (leicht, der Akzent)",
        why: "<i>Sie spricht mit einem leichten Schweizer Akzent</i>. <i>Schweizer</i>, производное на <i>-er</i> от названия страны (<i>die Schweiz</i>), не склоняется и пишется с большой буквы. Принимаются также <i>mit leichtem Schweizer Akzent</i> и прилагательное <i>schweizerisch</i>, которое, напротив, склоняется."
      },
      {
        tr: "В Вене говорят Paradeiser вместо Tomaten и Erdäpfel вместо Kartoffeln. Тот, кто впервые делает покупки в Австрии, поэтому не должен этому удивляться.",
        why: "В <i>Paradeiser</i> ударение падает на <b>dei</b>; в <i>Erdäpfel</i> ударение падает на <b>Erd</b>; в <i>Österreich</i> <b>Ö</b> долгое, а последний слог <b>reich</b> произносится [ʁaɪ̯ç]."
      },
      {
        tr: "Он говорит на диалекте, но понимает и литературный язык.",
        why: "В <i>Dialekt</i> ударение падает на <b>lekt</b>; в <i>versteht</i> ударение падает на <b>steht</b>, а <b>st</b> произносится [ʃt]; в <i>Standardsprache</i> главное ударение падает на <b>Stan</b>."
      }
    ]
  },
  "lesson:c2-u03-l3": {
    theme: "Эссеистика и университет",
    title: "Латинизмы и Bildungssprache",
    objectives: [
      "узнавать латинизмы, типичные для образованной речи (These, Prämisse, obsolet, konsistent)",
      "образовывать множественное число Fremdwörter на -um (Kriterien, Gremien)",
      "образовывать существительные от латинских прилагательных (konsistent, Konsistenz)",
      "не путать ordinär с «ординарный» и различать Konfession (вероисповедание) и Beichte (исповедь)"
    ],
    theory: [
      {
        h: "Язык эссе",
        p: "<strong>Bildungssprache</strong> — регистр эссеистики, университета и серьёзной журналистики. Наряду с немецкой лексикой она использует много <strong>латинизмов</strong> (и грецизмов): <em>die These, die Prämisse, das Phänomen, das Kriterium, obsolet, konsistent, ambivalent, verifizieren, implizieren</em>. Часто существует немецкий эквивалент (<em>veraltet</em> вместо <em>obsolet</em>, <em>bestätigen</em> вместо <em>verifizieren</em>), и выбор зависит от контекста: латинизм нередко звучит технически, а в эссе он встречается часто."
      },
      {
        h: "Множественное число и производные Fremdwörter",
        p: "У многих существительных среднего рода на <em>-um</em> окончание <em>-um</em> отпадает, и на его место приходит <strong>-en</strong>: <em>Gremi|um → Gremi|en</em>, <em>Kriteri|um → Kriteri|en</em>, <em>Spektr|um → Spektr|en</em>, <em>Muse|um → Muse|en</em>. Это не единственная модель: <em>das Visum</em> даёт <em>die Visa</em> (или <em>Visen</em>), <em>das Praktikum</em> — <em>die Praktika</em>, а некоторые недавно вошедшие слова принимают <em>-s</em>. Множественное число проверяют по каждому слову отдельно. Две частые схемы словообразования, не правила без исключений: многие глаголы на <em>-ieren</em> дают существительные на <em>-ation</em> или <em>-ierung</em> (<em>verifizieren → die Verifikation, die Verifizierung</em>); многие прилагательные на <em>-ent</em> и <em>-ant</em> дают существительные на <em>-enz</em> и <em>-anz</em>: <em>konsistent → die Konsistenz</em>, <em>ambivalent → die Ambivalenz</em>, <em>tolerant → die Toleranz</em>. Эти существительные женского рода; производное всё равно нужно проверять по словарю."
      },
      {
        contrast: "Для русскоговорящего Bildungssprache самый прозрачный регистр немецкого: <em>Prämisse, Konsequenz, obsolet, ambivalent</em> понятны сразу (<em>предпосылка, последствие, устаревший, амбивалентный</em>), как и <em>тезис, феномен, критерий</em>. Но род и множественное число не копируются: <em>das Kriterium</em> среднего рода, а русское <em>критерий</em> мужского; <em>das Dokument</em> среднего рода, а <em>документ</em> мужского. Опасность в <strong>ложных друзьях</strong>: <em>ordinär</em>, сказанное о человеке или поведении, значит «вульгарный, грубый», а не «ординарный, обычный»; <em>die Konfession</em> — вероисповедание и совпадает с русским <em>конфессия</em> (это не ложный друг), а исповедь в церкви — <em>die Beichte</em>. И латинское множественное число не следует русскому: <em>die Kriterien</em>, а не <em>Kriteria</em>."
      },
      {
        trap: "Не образуй множественное число с <em>-s</em> или исконными окончаниями там, где словарь даёт латинское: <em>die Gremiums</em> и <em>die Kriteriume</em> не существуют. И проверяй ударение по словарю: у Fremdwörter оно падает на разные слоги, ср. <em>Phäno<b>men</b>, Prä<b>mis</b>se, konsis<b>tent</b>, verifi<b>zie</b>ren</em> и <em><b>Gre</b>mium, <b>Spek</b>trum</em>."
      },
      {
        tip: "Один латинизм на абзац даёт точность; пять в одном предложении дают педантизм. Если немецкий эквивалент говорит то же самое, в научно-популярных текстах он часто лучший выбор."
      }
    ],
    grammar: {
      title: "Латинизмы, множественное число и производные",
      note: "У многих существительных на <b>-um</b> окончание <i>-um</i> отпадает, и на его место приходит <b>-en</b> (<i>Gremi|um → Gremi|en, Spektr|um → Spektr|en</i>), но не у всех (<i>Visa, Praktika</i>): множественное число нужно учить вместе со словом. Частые схемы, которые надо проверять по каждому слову: прилагательные на <b>-ent/-ant</b> → существительное женского рода на <b>-enz/-anz</b> (<i>Konsistenz, Ambivalenz</i>); глаголы на <b>-ieren</b> → существительное на <b>-ation</b> или <b>-ierung</b>.",
      table: {
        head: ["латинизм", "немецкий эквивалент", "русский"],
        rows: [
          ["obsolet", "veraltet, überholt", "устаревший, вышедший из употребления"],
          ["verifizieren", "als richtig bestätigen", "верифицировать, установить истинность"],
          ["implizieren", "mit sich bringen", "подразумевать, влечь за собой"],
          ["die Prämisse", "die Voraussetzung", "предпосылка"],
          ["das Gremium, die Gremien", "der Ausschuss", "коллегиальный орган"],
          ["konsistent, die Konsistenz", "widerspruchsfrei", "непротиворечивый, последовательность"]
        ]
      },
      examples: [
        { tr: "Этот тезис едва ли можно эмпирически подтвердить.", note: "verifizieren: глагол на -ieren" },
        { tr: "Предложение было единогласно принято коллегиальным органом.", note: "das Gremium, множественное число die Gremien" },
        { tr: "Его аргументация внутренне непоследовательна.", note: "konsistent, существительное: die Konsistenz" },
        { tr: "Это явление нельзя объяснить одной-единственной причиной.", note: "monokausal: одна причина; ударение падает на sal" },
        { tr: "Результаты следует интерпретировать с осторожностью.", note: "zu + инфинитив со значением долженствования" },
        { tr: "Критерии, применявшиеся до сих пор, считаются устаревшими.", note: "das Kriterium, множественное число die Kriterien" }
      ]
    },
    vocab: [
      "тезис",
      "явление, феномен",
      "коллегиальный орган, комитет",
      "критерий",
      "спектр, диапазон",
      "предпосылка",
      "следствие",
      "последовательный, непротиворечивый",
      "устаревший, вышедший из употребления",
      "амбивалентный",
      "верифицировать",
      "подразумевать, влечь за собой"
    ],
    exercises: [
      {
        q: "Какое множественное число у «das Kriterium»?",
        opts: [
          "die Kriterien",
          "die Kriteriums",
          "die Kriteriume"
        ],
        why: "В <i>Kriterium</i> окончание <i>-um</i> заменяется на <b>-en</b>: <i>Kriteri|um → Kriteri|en</i>, как <i>Gremium → Gremien</i>. Это самая частая модель, но не единственная (<i>Visum → Visa</i>)."
      },
      {
        q: "В эссе «Die Methode ist veraltet» превращается в:",
        opts: [
          "Die Methode ist obsolet.",
          "Die Methode ist absolut.",
          "Die Methode ist obszön."
        ],
        why: "<b>obsolet</b> — латинизм для <i>veraltet, überholt</i>. <i>absolut</i> значит «абсолютный», <i>obszön</i> — «непристойный»."
      },
      {
        q: "Критик возмущается манерами политика и называет их «ordinär». Что он имеет в виду?",
        opts: [
          "вульгарное, грубое",
          "обычное, нормальное",
          "упорядоченное, правильное"
        ],
        why: "Ложный друг: в оценке поведения <b>ordinär</b> значит «вульгарный». Есть и значение «обыкновенный, заурядный» (<i>ganz ordinäres Papier</i>), но здесь контекст его исключает."
      },
      {
        q: "Дополни: «Der Antrag wurde in mehreren ___ der Universität diskutiert.»",
        hint: "множественное число от das Gremium",
        why: "<b>Gremien</b>: <i>-um</i> заменяется на <i>-en</i> (<i>Gremi|um → Gremi|en</i>). Здесь дательный падеж множественного числа, но форма не меняется."
      },
      {
        q: "Дополни: «Die ___ seiner Argumentation überzeugte die Kommission.»",
        hint: "существительное от konsistent",
        why: "<b>Konsistenz</b>: у некоторых прилагательных на <i>-ent</i> существительное женского рода образуется на <i>-enz</i>, как <i>ambivalent → Ambivalenz</i>."
      },
      {
        q: "Дополни: в первом пропуске латинизм со значением «предпосылка», во втором прилагательное со значением «утративший силу».",
        tr: "Предпосылка, на которой основано всё исследование, оказалась ложной; поэтому результаты утратили силу.",
        why: "<b>Prämisse</b> (принимаются также <i>Annahme</i>, <i>Grundannahme</i>, <i>Voraussetzung</i>) и <b>hinfällig</b> (или <i>ungültig</i>): опровергнутый результат — <i>hinfällig</i>, тогда как <i>obsolet</i> говорит лишь о том, что что-то устарело со временем. <i>Prämisse</i> женского рода: <i>die Prämisse, auf der</i>."
      },
      {
        q: "Соедини каждый латинизм с его значением.",
        pairs: [
          "устаревший, вышедший из употребления",
          "уступчивый, готовый к компромиссу",
          "амбивалентный, с противоречивыми чувствами",
          "маргинальный, второстепенный"
        ]
      },
      {
        q: "Переведи: «Этот тезис эмпирически не верифицируем.», в том смысле, что его истинность нельзя установить по данным (die These, empirisch, verifizierbar)",
        why: "<i>Die These ist empirisch nicht verifizierbar</i>. Принимаются также <i>lässt sich nicht verifizieren</i>, <i>ist nicht zu verifizieren</i>. Не подходит <i>überprüfbar</i>: <i>überprüfen</i> значит «проверять» и не подразумевает подтверждения, тогда как <i>verifizieren</i> значит установить, что что-то истинно."
      },
      {
        tr: "Предпосылка исследования спорна. Критики считают результаты не поддающимися верификации, а сделанные из них выводы поспешными.",
        why: "В <i>Prämisse</i> ударение падает на <b>mis</b>; в <i>verifizierbar</i> ударение падает на <b>zier</b>; в <i>Konsequenzen</i> ударение падает на <b>quen</b>, а <b>qu</b> произносится [kv]."
      },
      {
        tr: "Это явление нельзя объяснить одной-единственной причиной.",
        why: "В <i>Phänomen</i> ударение падает на <b>men</b>, с долгим <b>e</b>; в <i>monokausal</i> ударение падает на <b>sal</b>; <b>ph</b> произносится [f]."
      }
    ]
  },
  "lesson:c2-u03-test": {
    theme: "Проверка",
    title: "Тест: оттенки",
    objectives: [
      "проверить understatement, региональные варианты и Bildungssprache, с повторением материала предыдущих разделов курса C2"
    ],
    theory: [
      {
        p: "Двенадцать вопросов по всему разделу, с повторением материала предыдущих разделов курса C2 (распространённые причастные определения, словообразование, Fremdwörter). Чтобы сдать, нужно набрать 70%. Не перечитывай уроки, пока отвечаешь: если что-то не помнишь, лучше вернуться назад и повторить."
      }
    ],
    exercises: [
      {
        q: "Дополни причастным определением: «Die von den Bürgern ___ Fragen blieben unbeantwortet.»",
        hint: "Partizip II от stellen, в склонённой форме",
        why: "<b>gestellten</b>: Partizip II в роли определения, со слабым окончанием <i>-en</i> после артикля <i>die</i> во множественном числе."
      },
      {
        q: "Дополни: «Die ___ für die Vergabe der Stipendien sind streng.»",
        hint: "множественное число от das Kriterium",
        why: "<b>Kriterien</b>: <i>-um</i> заменяется на <i>-en</i> (<i>Kriteri|um → Kriteri|en</i>)."
      },
      {
        q: "Дополни смягчающую формулу: «Die Lage ist, ___ gesagt, angespannt.»",
        hint: "«мягко говоря»",
        why: "<b>gelinde gesagt</b> (также <i>milde</i> или <i>vorsichtig gesagt</i>): реальность хуже, чем говорит выбранное слово."
      },
      {
        q: "Дополни: «Die ___ ihrer Gefühle war nicht zu übersehen.»",
        hint: "существительное от ambivalent",
        why: "<b>Ambivalenz</b>: у некоторых прилагательных на <i>-ent</i> оно превращается в <i>-enz</i>; женский род."
      },
      {
        q: "После четырнадцатичасового перелёта, двух пересадок, потерянного багажа и бессонной ночи коллега говорит: «Die Reise war etwas anstrengend.» Тон такой:",
        opts: [
          "understatement: поездка была изнурительной",
          "преувеличение: поездка была спокойной",
          "ироничный комплимент авиакомпании"
        ],
        why: "<i>etwas anstrengend</i> после такой поездки — <b>understatement</b>: говорят меньше, чем думают."
      },
      {
        q: "В Граце торговец фруктами предлагает тебе «Marillen». Что это?",
        opts: [
          "абрикосы",
          "черника",
          "сливы"
        ],
        why: "<b>die Marille</b> — австрицизм для <i>die Aprikose</i>."
      },
      {
        q: "На швейцарском вокзале контролёр спрашивает: «Ihr Billett, bitte.» Что он просит?",
        opts: [
          "билет",
          "удостоверение личности",
          "багаж"
        ],
        why: "<b>das Billett</b> — это билет в Швейцарии; в Германии говорят <i>die Fahrkarte</i> или <i>das Ticket</i>."
      },
      {
        q: "В каком предложении правильно построено распространённое причастное определение?",
        opts: [
          "Die von der Regierung geplanten Maßnahmen stoßen auf Kritik.",
          "Die Maßnahmen von der Regierung geplanten stoßen auf Kritik.",
          "Die geplanten von der Regierung Maßnahmen stoßen auf Kritik."
        ],
        why: "Распространённое определение стоит между артиклем и существительным, причастие непосредственно перед существительным: <i>die [von der Regierung geplanten] Maßnahmen</i>."
      },
      {
        q: "Какое предложение принадлежит образованной речи (Bildungssprache)?",
        opts: [
          "Die Befunde implizieren eine Revision der bisherigen These.",
          "Aus den Befunden folgt, dass die alte Meinung nicht mehr stimmt.",
          "Die Befunde zeigen, dass die alte These Quatsch ist."
        ],
        why: "Первое использует латинизмы (<i>implizieren, Revision, These</i>) и номинальный стиль, типичные для образованного регистра. Второе нейтральное, третье разговорное (<i>Quatsch</i>)."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: [
          "коллегиальный орган",
          "предпосылка",
          "колкость, шпилька",
          "диалект"
        ]
      },
      {
        q: "Переведи с причастным определением: «Меры, предложенные комиссией, устарели.» (vorschlagen, obsolet)",
        why: "<i>Die von der Kommission vorgeschlagenen Maßnahmen sind obsolet</i>: распространённое определение стоит между <i>die</i> и <i>Maßnahmen</i>. Принимаются также <i>veraltet</i> и <i>überholt</i>. Придаточное определительное (<i>die Maßnahmen, die die Kommission vorgeschlagen hat</i>) верно, но в задании требуется причастное определение."
      },
      {
        tr: "Меры, предложенные комиссией, мягко говоря, спорны.",
        why: "В <i>vorgeschlagenen</i> ударение падает на <b>vor</b>; в <i>Kommission</i> ударение падает на <b>sion</b>; в <i>umstritten</i> ударение падает на <b>strit</b>."
      }
    ]
  }
});
