/* ============================================================
   Strings in the student's language (ru) for data/core/c1-01.js.
   Keys refer to ids in the neutral layer; arrays join by index, so
   their length must match core. Checked by scripts/parity.mjs.
   ============================================================ */
LINGUAI.addStrings("ru", {
  "unit:c1-u01": {
    title: "Лики werden",
    grammarNote: "Пять функций werden (становиться, будущее время, предположение, пассив, würde) · geworden и worden · субстантивированные прилагательные и причастия (der Bekannte, ein Bekannter) · etwas Neues, alles Gute · höchst, äußerst, überaus и превосходная степень с am"
  },
  "lesson:c1-u01-l1": {
    theme: "Перемены и прогнозы",
    title: "Одно слово, пять функций",
    objectives: [
      "узнавать пять функций werden в тексте",
      "строить предположения о прошлом с помощью Futur II",
      "различать geworden и worden в Perfekt",
      "не принимать пассив настоящего времени за будущее"
    ],
    theory: [
      {
        h: "Что стоит рядом с werden",
        p: "Чтобы понять, что делает <strong>werden</strong> в предложении, посмотри, что стоит рядом с ним. С существительным или прилагательным это полнозначный глагол, «становиться»: <em>Sie wird Ärztin. Es wird dunkel.</em> С инфинитивом он образует <strong>будущее время</strong> (<em>Wir werden Sie informieren</em>) или, часто вместе с <em>wohl</em>, <strong>предположение</strong> (<em>Er wird wohl im Büro sein</em>). С причастием II он образует <strong>пассив</strong>: <em>Der Antrag wird bearbeitet.</em> Форма <strong>würde</strong> + инфинитив это Konjunktiv II: <em>Ich würde das nicht tun.</em> Для предположения о прошлом используется <strong>Futur II</strong>, то есть <em>werden</em> + причастие II + <em>haben</em> или <em>sein</em>: <em>Er wird den Termin wohl vergessen haben. Sie wird schon losgefahren sein.</em>"
      },
      {
        h: "geworden или worden",
        p: "В Perfekt полнозначный глагол имеет форму <strong>geworden</strong>: <em>Sie ist Ärztin geworden. Es ist dunkel geworden.</em> В пассиве стоит <strong>worden</strong>, без <em>ge-</em>: <em>Das Haus ist 1950 gebaut worden.</em> Оба варианта образуются со вспомогательным глаголом <em>sein</em>."
      },
      {
        contrast: "В русском эти функции передаются разными средствами: <em>стать</em> или <em>становиться</em> с творительным падежом (<em>она стала врачом</em>), будущее время (<em>мы вас проинформируем</em>, у глагола совершенного вида без «буду»; у несовершенного — <em>буду информировать</em>), вводные слова для предположения (<em>он, наверное, в офисе</em>), возвратные глаголы и краткие причастия в пассиве (<em>заявление обрабатывается</em>), сослагательное наклонение с <em>бы</em> (<em>я бы так не сделал</em>). В немецком во всех этих конструкциях стоит <em>werden</em> (хотя будущее нередко выражается и настоящим временем: <em>Morgen komme ich</em>), а функцию определяет конструкция и контекст. Обрати внимание: после <em>werden</em> в значении «становиться» стоит <strong>Nominativ</strong>, а не творительный, как в русском (<em>она стала врачом</em>): <em>Sie wird Ärztin</em>, <em>er wird Lehrer</em>. Будущее и предположение выглядят одинаково (<em>Er wird zu Hause sein</em>), и без подсказок вроде <em>wohl</em> или указания на время смысл может остаться двусмысленным."
      },
      {
        trap: "<em>Der Antrag wird bearbeitet</em> не будущее время: это пассив настоящего времени, «заявление обрабатывается». Не поддавайся и ложной аналогии с русским <em>будет</em>: немецкое <em>wird</em> может быть и «становится», и «будет», и «обрабатывается». А предположение о прошлом не выражается простым будущим: <em>он, наверное, был уставшим</em> (уже случившееся) это <em>Er wird müde gewesen sein</em> (Futur II), а <em>Er wird müde sein</em> («он, наверное, устал», о настоящем, при подходящем контексте и о будущем). Futur II для предположения о прошлом возможен, но не единственный вариант: часто хватает Perfekt с <em>wohl</em> (<em>Er hat den Termin wohl vergessen</em>)."
      },
      {
        tip: "Если werden кажется сложным, посмотри на всю конструкцию в конце предложения: <em>werden</em> с причастием II другого глагола (<em>wird bearbeitet</em>) это пассив, а <em>geworden</em> (<em>ist müde geworden</em>) это Perfekt глагола «становиться»; <em>werden</em> + причастие II + <em>haben</em> или <em>sein</em> (<em>wird vergessen haben</em>) это Futur II (предположение о прошлом или действие, завершённое к определённому моменту в будущем: <em>Bis morgen werde ich den Bericht fertiggestellt haben</em>), а инфинитив (<em>informieren, sein</em>) означает будущее время или предположение."
      }
    ],
    grammar: {
      title: "Функции werden",
      note: "<b>Существительное или прилагательное</b>: становиться. <b>Инфинитив</b>: будущее время или, часто с <i>wohl</i>, предположение. <b>Причастие II</b>: пассив. <b>würde + инфинитив</b>: Konjunktiv II. Perfekt: <i>geworden</i> (становиться), <i>worden</i> (пассив).",
      table: {
        head: ["функция", "что стоит рядом", "пример"],
        rows: [
          ["становиться", "существительное или прилагательное", "Sie wird Ärztin."],
          ["будущее время", "инфинитив", "Wir werden Sie informieren."],
          ["предположение", "инфинитив, часто с wohl", "Er wird wohl im Büro sein."],
          ["пассив", "причастие II", "Der Antrag wird bearbeitet."],
          ["Konjunktiv II", "würde + инфинитив", "Ich würde das nicht tun."]
        ]
      },
      examples: [
        { tr: "Из небольшого стартапа за это время вырос глобальный концерн.", note: "полнозначный глагол «становиться» в Perfekt: aus ... ist ... geworden" },
        { tr: "Постепенно становится ясно, что проект может провалиться.", note: "полнозначный глагол с предикативным прилагательным и придаточным в постпозиции (dass ...)" },
        { tr: "Мы проинформируем вас вовремя.", note: "будущее время: werden + инфинитив" },
        { tr: "Заявление обрабатывается прямо сейчас.", note: "пассив настоящего времени, не будущее" },
        { tr: "На твоём месте я бы этого не делал.", note: "Konjunktiv II с würde" },
        { tr: "Он, наверное, ещё в офисе.", note: "предположение: werden + wohl + инфинитив" }
      ]
    },
    vocab: [
      "изменение, перемена",
      "развитие, ход событий",
      "состояние",
      "предположение, гипотеза",
      "прогноз",
      "заявление (официальное), ходатайство",
      "меняться, преобразовываться",
      "возникать, появляться",
      "предполагать",
      "обрабатывать, рассматривать (дело)",
      "постепенно",
      "вероятно, предположительно"
    ],
    exercises: [
      {
        q: "В сообщении из больницы: «Ihr Vater wird morgen früh operiert.» Какую функцию выполняет werden?",
        opts: [
          "образует пассив настоящего времени со значением будущего из-за morgen",
          "образует активное будущее время: отец будет оперировать",
          "выражает предположение: его, возможно, прооперируют"
        ],
        why: "С причастием II <i>operiert</i> это <b>пассив</b>; настоящее время имеет значение будущего благодаря <i>morgen früh</i>, как это часто бывает в немецком. Нет ни <i>wohl</i>, ни инфинитива: это не предположение."
      },
      {
        q: "Коллега переживает из-за цифры в отчёте. Ты отвечаешь: «Das wird schon stimmen.» Что ты хочешь сказать?",
        opts: [
          "успокаивающее предположение: «наверняка всё верно»",
          "прогноз: «станет верным»",
          "пассив: «исправляется»"
        ],
        why: "<i>werden</i> + инфинитив с <i>schon</i> выражает <b>предположение</b>, которое успокаивает; <i>stimmen</i> это инфинитив, а не причастие, поэтому это не пассив."
      },
      {
        q: "В экономической статье: «Seit der Fusion ist aus zwei Konkurrenten ein einziger Konzern ___.»",
        opts: [
          "geworden",
          "worden",
          "werden"
        ],
        why: "У <i>werden</i> как полнозначного глагола («становиться») причастие <b>geworden</b>. <i>worden</i> бывает только в пассиве."
      },
      {
        q: "Поставь в пассив: «Das Haus ist 1950 gebaut ___.»",
        hint: "причастие werden в пассиве",
        why: "<b>worden</b>: в Perfekt пассива причастие <i>werden</i> теряет <i>ge-</i>."
      },
      {
        q: "Твой друг не пришёл на встречу. Ты предполагаешь: «Er wird den Termin wohl vergessen ___.»",
        hint: "Futur II: werden + причастие + вспомогательный глагол",
        why: "<b>haben</b>: предположение о прошлом с помощью Futur II, <i>wird ... vergessen haben</i>, «он, наверное, забыл о встрече»."
      },
      {
        q: "Закончи предложение.",
        tr: "На твоём месте я бы этого не делал.",
        why: "<i>An deiner Stelle würde ich das nicht tun</i> (или <i>machen</i>): Konjunktiv II с <i>würde</i> и инфинитивом в конце."
      },
      {
        q: "В каких предложениях werden образует пассив?",
        opts: [
          "Der Brief wird morgen geschickt.",
          "Die Tür wurde geöffnet.",
          "Er wird morgen kommen.",
          "Sie wird Lehrerin."
        ],
        why: "В первых двух стоит причастие II (<i>geschickt, geöffnet</i>): пассив. В третьем <i>werden</i> + инфинитив это будущее время, в четвёртом с существительным это «становиться»."
      },
      {
        q: "Перефразируй с помощью Futur II как предположение: «Вероятно, он забыл о встрече.» (der Termin)",
        why: "<i>Er wird den Termin wohl vergessen haben</i>: <i>werden</i> + причастие + <i>haben</i>, с <i>wohl</i> или <i>vermutlich</i> вместо «вероятно» (<i>sicher</i> выражало бы большую уверенность)."
      },
      {
        tr: "Город становится всё больше. Через десять лет в нём, вероятно, будет вдвое больше жителей, а многие старые дома снесут.",
        why: "В слове <i>Einwohner</i> ударение падает на <b>Ein</b>; в <i>doppelt</i> гласная <b>o</b> краткая; в <i>abgerissen</i> буква <b>b</b> перед <i>g</i> читается как [p]."
      },
      {
        tr: "Если бы у меня было больше времени, я стала бы врачом.",
        why: "В <i>hätte</i> гласная <b>ä</b> краткая; в <i>Ärztin</i> буква <b>z</b> читается как [ts]; в <i>werden</i> звук <b>r</b> вокализуется."
      }
    ]
  },
  "lesson:c1-u01-l2": {
    theme: "Люди и оценки",
    title: "der Bekannte, etwas Neues",
    objectives: [
      "склонять прилагательные и причастия, употреблённые как существительные",
      "выбирать окончание в зависимости от артикля (der Bekannte, ein Bekannter)",
      "употреблять etwas, nichts и alles с субстантивированным прилагательным",
      "давать оценку результату"
    ],
    theory: [
      {
        h: "Прилагательное, ставшее существительным",
        p: "Многих людей называют прилагательным или причастием в роли существительного: <em>der Bekannte</em> (знакомый), <em>der Angestellte</em> (служащий), <em>der Erwachsene</em>, <em>der Verletzte</em>. Они пишутся с большой буквы, но склоняются как прилагательные: окончание зависит от артикля. <em>der Bekannte, die Bekannten</em>, но <em>ein Bekannter, Bekannte</em> (множественное число без артикля). С <em>kein</em> единственное число следует за <em>ein</em> (<em>kein Bekannter</em>), а множественное за притяжательными местоимениями (<em>keine Bekannten</em>)."
      },
      {
        h: "etwas Neues, nichts Besseres, alles Gute",
        p: "После <strong>etwas, nichts, viel, wenig</strong> субстантивированное прилагательное среднего рода, пишется с большой буквы и в Nominativ и Akkusativ имеет окончание <em>-es</em>: <em>etwas Neues, nichts Besseres, viel Interessantes</em>. После <strong>alles</strong> оно получает <em>-e</em>: <em>alles Gute, alles Wichtige</em>."
      },
      {
        contrast: "Русские <em>знакомый, служащий, больной, взрослый</em> тоже склоняются как прилагательные, так что сама идея вам знакома. Но в русском окончание задаёт падеж, род и число (<em>знакомый, знакомого, знакомому</em>), а в немецком оно ещё зависит от артикля: <em>der Bekannte</em>, но <em>ein Bekannter</em>, и вместе с артиклем нужно выучить, какое окончание за ним следует. Ещё одно различие: в русском после <em>ничего</em> прилагательное стоит в родительном падеже (<em>ничего нового</em>), а после <em>что-то</em> падеж зависит от роли в предложении (<em>что-то хорошее</em>). В немецком после <em>etwas, nichts</em> прилагательное пишется с большой буквы и склоняется как существительное среднего рода, а падеж тоже определяется ролью в предложении: <em>etwas Neues, nichts Besseres</em>."
      },
      {
        trap: "Не приписывай <em>der Bekannte</em> окончание слабого существительного мужского рода: оно ведёт себя как прилагательное, поэтому <em>mit einem Bekannten</em>, но <em>ein Bekannter</em> в Nominativ, а не <em>ein Bekannte</em>. Русскоязычные часто переносят привычку из родного языка и ставят одно окончание для всех артиклей. А во множественном числе без артикля в Nominativ и Akkusativ: <em>Wir haben Verwandte in Wien</em>, а не <em>Verwandten</em>; в Dativ же <em>mit Verwandten</em>."
      },
      {
        tip: "Если не знаешь, какое окончание поставить, представь существительное после прилагательного: <em>ein bekannter (Mann)</em> → <em>ein Bekannter</em>; <em>dem bekannten (Mann)</em> → <em>dem Bekannten</em>."
      }
    ],
    grammar: {
      title: "Субстантивированные прилагательные и причастия",
      note: "Склоняются как прилагательные: <b>der Bekannte</b>, <b>ein Bekannter</b>, <b>die Bekannten</b>, <b>Bekannte</b>. После <i>etwas, nichts, viel, wenig</i>: <b>-es</b> (etwas Neues). После <i>alles</i>: <b>-e</b> (alles Gute).",
      table: {
        head: ["", "с der, die, das", "с ein или без артикля"],
        rows: [
          ["мужской род", "der Bekannte", "ein Bekannter"],
          ["женский род", "die Bekannte", "eine Bekannte"],
          ["множественное число", "die Bekannten", "Bekannte"],
          ["Dativ мужского рода", "dem Bekannten", "einem Bekannten"]
        ]
      },
      examples: [
        { tr: "Один знакомый посоветовал мне эту квартиру.", note: "ein Bekannter: окончание -er после ein" },
        { tr: "Служащие сегодня работают дольше.", note: "die Angestellten: -en после die" },
        { tr: "Раненого доставили в больницу.", note: "der Verletzte: субстантивированное причастие" },
        { tr: "Едва ли есть что-нибудь досаднее, чем пропущенная пересадка.", note: "etwas + субстантивированная сравнительная степень: etwas Ärgerlicheres" },
        { tr: "Нет ничего лучше свежего хлеба.", note: "nichts Besseres: субстантивированная сравнительная степень" },
        { tr: "Всего наилучшего ко дню рождения!", note: "alles Gute: -e после alles" }
      ]
    },
    vocab: [
      "знакомый",
      "служащий, сотрудник",
      "взрослый",
      "родственник",
      "подросток, молодой человек",
      "депутат",
      "превосходный, отличный",
      "посредственный",
      "удавшийся, удачный",
      "неудавшийся, неудачный",
      "убедительный",
      "единственный в своём роде, ни с чем не сравнимый"
    ],
    exercises: [
      {
        q: "В экономической заметке: «Die Zahl der ___ ist im Herbst gestiegen.»",
        opts: [
          "Arbeitslosen",
          "Arbeitslose",
          "Arbeitsloser"
        ],
        why: "Genitiv множественного числа после <i>der</i>: субстантивированное прилагательное получает <b>-en</b>, <i>die Zahl der Arbeitslosen</i>. <i>Arbeitslose</i> это множественное число в Nominativ или Akkusativ без артикля; <i>Arbeitsloser</i> это единственное число после <i>ein</i> либо Genitiv множественного числа без артикля (<i>die Zahl Arbeitsloser</i>). После <i>der</i> в Genitiv множественного числа нужно <i>Arbeitslosen</i>."
      },
      {
        q: "В заявлении профсоюза: «Die Interessen der ___ wurden bei der Umstrukturierung kaum berücksichtigt.»",
        opts: [
          "Beschäftigten",
          "Beschäftigte",
          "Beschäftigter"
        ],
        why: "Genitiv множественного числа после <i>der</i>: субстантивированное причастие получает <b>-en</b>, <i>der Beschäftigten</i> (занятых, работников)."
      },
      {
        q: "В репортаже о слиянии: «Den Angestellten stand nach der Übernahme nichts ___ bevor.»",
        opts: [
          "Gutes",
          "Gute",
          "Guten"
        ],
        why: "После <i>nichts</i> субстантивированное прилагательное среднего рода с <b>-es</b>, даже в сложном предложении: <i>nichts Gutes</i> («ничего хорошего»). <i>Gute</i> стоит после <i>alles</i>."
      },
      {
        q: "Закончи: «Es gibt nichts ___ als frisches Brot.»",
        opts: [
          "Besseres",
          "Bessere",
          "Besser"
        ],
        why: "После <i>nichts</i> субстантивированное прилагательное среднего рода с <b>-es</b>: <i>nichts Besseres</i>, и в сравнительной степени тоже."
      },
      {
        q: "Закончи предложение: в первый пропуск «подростки», во второй «взрослые».",
        tr: "Вход для подростков бесплатный, взрослые платят десять евро.",
        why: "<i>Jugendliche</i> и <i>Erwachsene</i>: множественное число без артикля, поэтому <i>-e</i>, а не <i>-en</i>."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: [
          "знакомый",
          "служащий",
          "родственник",
          "депутат"
        ]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Раненого доставили в больницу.",
        why: "<i>Der Verletzte wurde ins Krankenhaus gebracht.</i> <i>der Verletzte</i> это субстантивированное причастие; <i>wurde ... gebracht</i> это пассив в Präteritum."
      },
      {
        q: "Переведи: «Я говорил со знакомым раненого.»",
        why: "<i>Ich habe mit einem Bekannten des Verletzten gesprochen</i>: два субстантивированных слова, в Dativ после <i>mit einem</i> (<i>Bekannten</i>) и в Genitiv после <i>des</i> (<i>Verletzten</i>), оба с <i>-en</i>."
      },
      {
        tr: "Вчера я встретил старого знакомого. Он рассказал мне кое-что интересное: его фирма ищет новых служащих.",
        why: "В <i>Bekannten</i> ударение падает на <b>kann</b>; в <i>Interessantes</i> ударение падает на <b>sant</b>."
      },
      {
        tr: "Для взрослых вход стоит двенадцать евро.",
        why: "В <i>Erwachsene</i> ударение падает на <b>wach</b>, а <b>chs</b> читается как [ks]; в <i>Eintritt</i> ударение падает на <b>Ein</b>; в <i>zwölf</i> гласная <b>ö</b> краткая."
      }
    ]
  },
  "lesson:c1-u01-l3": {
    theme: "Оценка качества",
    title: "höchst, äußerst, am besten",
    objectives: [
      "выражать очень высокую степень без сравнения",
      "различать äußerst schwierig и am schwierigsten",
      "употреблять höchst, äußerst, überaus, ziemlich",
      "формулировать оценку результата или произведения"
    ],
    theory: [
      {
        h: "Очень высокая степень без сравнения",
        p: "Чтобы сказать, что у чего-то качество в очень высокой степени, не сравнивая его с другим, немецкий ставит наречие перед прилагательным: <em>sehr</em> и, в письменной речи, <strong>höchst</strong>, <strong>äußerst</strong>, <strong>überaus</strong>; <strong>besonders</strong> («особенно») скорее выделяет качество, часто на фоне других. <em>Das ist ein höchst interessanter Vorschlag. Die Lage ist äußerst schwierig.</em> Чтобы смягчить: <strong>ziemlich</strong> (довольно), <em>relativ</em>, <em>einigermaßen</em>."
      },
      {
        h: "Превосходная степень остаётся сравнением",
        p: "Как правило, <em>am</em> + превосходная степень (<em>am kürzesten, am besten</em>) сравнивает предмет с другими; бывают и употребления без реального сравнения, например <em>Das weißt du am besten selbst</em>. Обычное значение, то, которое разбирается в этом уроке, это сравнение: <em>Von den drei Wegen ist dieser am kürzesten.</em> В официальной письменной речи есть и <em>aufs</em> + превосходная степень, с большой или маленькой буквы, со значением очень высокой степени: <em>Sie hat uns aufs Herzlichste begrüßt.</em>"
      },
      {
        contrast: "В русском есть форма на <em>-ейший</em> (<em>труднейший, интереснейший</em>), которая может выражать высокую степень без сравнения («труднейшая задача» = очень трудная) или настоящее сравнение («труднейший из экзаменов» = самый трудный). В немецком эти значения обычно разделены: высокая степень без сравнения чаще выражается так: <em>äußerst schwierig</em> или <em>sehr schwierig</em> (хотя встречается и элатив вроде <em>in höchster Gefahr</em>), а сравнение это <em>der schwierigste</em> или <em>am schwierigsten</em>, в зависимости от функции в предложении. Русские <em>крайне, чрезвычайно, весьма</em> соответствуют <em>äußerst, höchst, überaus</em>, и, как и они, не изменяются. Различай также две русские конструкции: «самый трудный» (<em>der schwierigste</em>, перед существительным) и «труднее всего» (<em>am schwierigsten</em>, при глаголе или сказуемом)."
      },
      {
        trap: "<em>höchst</em> перед прилагательным это наречие и не изменяется: <em>ein höchst interessanter Vorschlag</em>, а не <em>ein höchster interessanter Vorschlag</em>. Окончание получает только следующее за ним прилагательное. Для носителя русского это привычно (<em>крайне интересное предложение</em>), но тут легко ошибиться, если вспомнить о согласовании прилагательных в русском и перенести его на наречие."
      },
      {
        tip: "В разговорной речи слышны также <em>total, echt, super</em> (<em>echt gut, total spannend</em>); в официальном письме или в отчёте остаются <em>äußerst, höchst, überaus</em>."
      }
    ],
    grammar: {
      title: "Очень высокая степень и превосходная степень",
      note: "<b>höchst, äußerst, überaus</b> + прилагательное: очень высокая степень без сравнения (сильнее, чем <i>sehr</i>). <b>besonders</b> скорее выделяет качество, часто на фоне других. <b>am</b> + превосходная степень: сравнение. <b>aufs</b> + превосходная степень: очень высокая степень, официальная письменная речь.",
      table: {
        head: ["форма", "значение", "пример"],
        rows: [
          ["sehr, äußerst, höchst + прилагательное", "очень высокая степень", "Die Lage ist äußerst schwierig."],
          ["ziemlich + прилагательное", "средне-высокая степень", "Der Film war ziemlich langweilig."],
          ["am + превосходная степень", "сравнение", "Dieser Weg ist am kürzesten."],
          ["aufs + превосходная степень", "очень высокая степень, официально", "Sie hat uns aufs Herzlichste begrüßt."]
        ]
      },
      examples: [
        { tr: "Это крайне интересное предложение.", note: "höchst: наречие, не изменяется" },
        { tr: "Ситуация чрезвычайно сложная.", note: "äußerst вместо формы на -ейший" },
        { tr: "Проект имел необыкновенный успех.", note: "überaus: официальная письменная речь" },
        { tr: "Этот путь самый короткий.", note: "am kürzesten: сравнение" },
        { tr: "Она поприветствовала нас самым сердечным образом.", note: "aufs Herzlichste: официально" },
        { tr: "Фильм был довольно скучным.", note: "ziemlich: смягчает" }
      ]
    },
    vocab: [
      "качество",
      "впечатление",
      "оценка, рецензия",
      "суждение, мнение",
      "критерий, мерило",
      "достижение, результативность",
      "в высшей степени, крайне",
      "крайне, чрезвычайно",
      "чрезвычайно, необыкновенно",
      "довольно, достаточно",
      "впечатляющий",
      "примечательный"
    ],
    exercises: [
      {
        q: "В экспертном заключении ты хочешь смягчить оценку результатов. Какое предложение выбрать?",
        opts: [
          "Die Ergebnisse sind ziemlich widersprüchlich.",
          "Die Ergebnisse sind äußerst widersprüchlich.",
          "Die Ergebnisse sind höchst widersprüchlich."
        ],
        why: "<b>ziemlich</b> смягчает («довольно противоречивые»); <i>äußerst</i> и <i>höchst</i> усиливают оценку."
      },
      {
        q: "Из трёх путей этот самый короткий: «Von den drei Wegen ist dieser ___.»",
        opts: [
          "am kürzesten",
          "äußerst kurz",
          "höchst kurz"
        ],
        why: "Здесь сравнение трёх путей: <b>am kürzesten</b>. <i>äußerst kurz</i> лишь говорит, что путь очень короткий."
      },
      {
        q: "Ты отвечаешь письмом на коммерческое предложение. Какое предложение выражает очень высокий интерес без сравнения и в подходящем регистре?",
        opts: [
          "Ihr Angebot ist für uns äußerst interessant.",
          "Ihr Angebot ist für uns echt super.",
          "Ihr Angebot ist für uns am interessantesten."
        ],
        why: "В официальном письме используют <b>äußerst</b> (или <i>höchst</i>); <i>echt super</i> это неформальная разговорная речь. <i>am interessantesten</i> это сравнение, а сравнивать здесь не с чем."
      },
      {
        q: "В рецензии: «Das Ergebnis übertraf selbst die ___ Erwartungen.» (превосходная степень от kühn)",
        hint: "превосходная степень в роли определения после die, множественное число",
        why: "<b>kühnsten</b>: превосходная степень в роли определения, с окончанием <i>-en</i> после <i>die</i>; «превзошёл даже самые смелые ожидания»."
      },
      {
        q: "Закончи: «Die Aussicht ist ___ beeindruckend.»",
        hint: "«крайне», начинается на ä",
        why: "<b>äußerst</b>: очень высокая степень без сравнения, характерная для письменной речи."
      },
      {
        q: "Закончи предложение.",
        tr: "Она поприветствовала нас самым сердечным образом.",
        why: "<i>Sie hat uns aufs Herzlichste begrüßt</i> (пишут также <i>aufs herzlichste</i>): <i>aufs</i> + превосходная степень, формула официальной письменной речи."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: [
          "оценка, рецензия",
          "суждение, мнение",
          "критерий, мерило",
          "впечатление"
        ]
      },
      {
        q: "Напиши в официальном регистре: «Результат крайне примечателен, хотя расходы были довольно высокими.»",
        why: "<i>Das Ergebnis ist äußerst bemerkenswert, auch wenn die Kosten ziemlich hoch waren</i>: <i>äußerst</i> (или <i>höchst, überaus</i>) для высокой степени, <i>ziemlich</i> для смягчения; подойдут также <i>obwohl</i> и Perfekt <i>gewesen sind</i>."
      },
      {
        tr: "Эту новую выставку настоятельно стоит посетить. Картины крайне необычны, а посетители остались необыкновенно впечатлены.",
        why: "В <i>Ausstellung</i> ударение падает на <b>Aus</b>; в <i>sehenswert</i> буква <b>h</b> не читается; в <i>beeindruckt</i> сочетание <b>ee</b> не долгая гласная: <i>be-</i> и <i>ein</i> произносятся раздельно."
      },
      {
        tr: "Это крайне примечательный результат.",
        why: "В <i>bemerkenswertes</i> ударение падает на <b>mer</b>; в <i>Ergebnis</i> ударение падает на <b>geb</b>; в <i>höchst</i> сочетание <b>ch</b> читается как [ç]."
      }
    ]
  },
  "lesson:c1-u01-test": {
    theme: "Проверка",
    title: "Тест: Лики werden",
    objectives: [
      "проверить функции werden, субстантивированные прилагательные и очень высокую степень"
    ],
    theory: [
      {
        p: "Десять вопросов по всему модулю. Тест пройден, если набрано 70%. Не перечитывай уроки, пока отвечаешь: если что-то не помнишь, лучше вернись и повтори."
      }
    ],
    exercises: [
      {
        q: "Закончи: «Aus der Idee zweier Studenten ist ein erfolgreiches Unternehmen ___.»",
        hint: "причастие werden «становиться»",
        why: "<b>geworden</b>: в значении «становиться» у причастия есть <i>ge-</i>."
      },
      {
        q: "Закончи: «Ich habe gestern mit einem ___ von dir gesprochen.»",
        hint: "от bekannt, мужской род, Dativ после einem",
        why: "<b>Bekannten</b>: после <i>einem</i> (Dativ) субстантивированное прилагательное получает <i>-en</i>."
      },
      {
        q: "Закончи: «Wir wohnen zurzeit in der Wohnung eines ___.»",
        hint: "от verwandt, мужской род, Genitiv после eines",
        why: "<b>Verwandten</b>: после <i>eines</i> (Genitiv) субстантивированное прилагательное получает <i>-en</i>."
      },
      {
        q: "Коллега не отвечает на телефон. Что означает «Sie wird den Zug verpasst haben»?",
        opts: [
          "предположение о прошлом: «она, наверное, опоздала на поезд»",
          "будущее время: «она опоздает на поезд»",
          "пассив: «поезд был упущен»"
        ],
        why: "<i>werden</i> + причастие + <i>haben</i> это <b>Futur II</b>: здесь предположение о том, что уже произошло."
      },
      {
        q: "В техническом отчёте: какое предложение формулирует причину неисправности осторожнее всего?",
        opts: [
          "Der Fehler wird wohl bei der Software liegen.",
          "Der Fehler liegt bei der Software.",
          "Der Fehler wird bei der Software gesucht."
        ],
        why: "<i>werden</i> + инфинитив с <i>wohl</i> подаёт причину как <b>предположение</b>; второе предложение это утверждение, третье пассив («ищется»)."
      },
      {
        q: "Гость опаздывает. Какое предложение выражает самое слабое предположение?",
        opts: [
          "Er wird vielleicht noch kommen.",
          "Er wird sicher noch kommen.",
          "Er kommt bestimmt noch."
        ],
        why: "<b>vielleicht</b> оставляет возможность открытой; <i>sicher</i> и <i>bestimmt</i> выражают очень сильное предположение."
      },
      {
        q: "Из всех кандидатов она лучшая: «Von allen Kandidaten ist sie ___.»",
        opts: [
          "am besten",
          "äußerst gut",
          "höchst gut"
        ],
        why: "Здесь сравнение с другими кандидатами: <b>am besten</b>."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: [
          "взрослый",
          "подросток, молодой человек",
          "родственник",
          "служащий"
        ]
      },
      {
        tr: "Проект, вероятно, будет завершён только в следующем году. Расходы крайне высоки, и многим служащим, вероятно, придётся работать дольше.",
        why: "В <i>vermutlich</i> ударение падает на <b>mut</b>; в <i>abgeschlossen</i> буква <b>b</b> читается как [p]; в <i>äußerst</i> сочетание <b>äu</b> читается как [ɔʏ]."
      },
      {
        tr: "Один мой знакомый стал депутатом.",
        why: "В <i>Abgeordneter</i> ударение падает на <b>Ab</b>; в <i>geworden</i> гласная <b>o</b> краткая; в <i>Bekannter</i> ударение падает на <b>kann</b>."
      }
    ]
  }
});

LINGUAI.addStrings("ru", {
  "unit:c1-u02": {
    title: "Суметь что-то осуществить",
    grammarNote: "Функциональные глагольные сочетания (zur Verfügung stellen, in Frage kommen, eine Entscheidung treffen) · замены пассива: sich lassen, sein + zu, прилагательные на -bar · отделяемые и неотделяемые приставки с разным смыслом (umfahren) · устойчивые выражения"
  },
  "lesson:c1-u02-l1": {
    theme: "Работа и проекты",
    title: "Функциональные глагольные сочетания",
    objectives: [
      "понимать и употреблять функциональные глагольные сочетания официальных текстов",
      "подбирать правильный глагол к существительному (eine Entscheidung treffen)",
      "ставить группу с существительным ближе к концу предложения",
      "прочесть короткое объявление или протокол"
    ],
    theory: [
      {
        h: "Смысл несёт существительное",
        p: "В официальных текстах многие действия выражаются <strong>существительным</strong>, которое несёт смысл, и почти «пустым» <strong>глаголом</strong>: <em>eine Entscheidung treffen</em> (принять решение), <em>zur Verfügung stellen</em> (предоставить в распоряжение), <em>in Kraft treten</em> (вступить в силу), <em>in Frage kommen</em> (рассматриваться, быть возможным), <em>zum Ausdruck bringen</em> (выразить), <em>Rücksicht nehmen auf</em> (считаться с кем-то). В сочетаниях с предлогом ни предлог, ни артикль не выбираются свободно (<em>zur Verfügung</em>); в сочетаниях с объектом артикль может меняться (<em>eine Entscheidung treffen, die Entscheidung treffen</em>)."
      },
      {
        h: "Место в предложении",
        p: "Как правило, сочетания с предлогом (<em>zur Verfügung stellen, in Kraft treten, in Frage kommen</em>) стоят ближе к концу предложения, примерно как отделяемая частица: глагол спрягается на своём месте, а группа его дополняет. Приставками глагола они при этом не являются, и ради выделения могут стоять на первом месте: <em>In Frage kommt nur diese Lösung.</em> <em>Die Firma <strong>stellt</strong> uns die Räume <strong>zur Verfügung</strong>.</em> В Perfekt и с модальным глаголом группа стоит перед причастием или инфинитивом: <em>Die Firma hat uns die Räume zur Verfügung gestellt. Das Gesetz soll im Januar in Kraft treten.</em> Сочетания с прямым дополнением (<em>eine Entscheidung treffen</em>) подчиняются обычному порядку слов: <em>Wir treffen heute eine Entscheidung über den Antrag. Wir müssen bis Freitag eine Entscheidung treffen.</em> Отрицание обычно стоит перед группой: <em>Das kommt nicht in Frage.</em>"
      },
      {
        contrast: "Русскому такая конструкция хорошо знакома: <em>принять решение</em>, <em>вступить в силу</em>, <em>предоставить в распоряжение</em>, <em>принять во внимание</em> строятся по той же схеме «глагол + существительное», и это хорошая опора. Опасность в другом: русский глагол не всегда совпадает с немецким. <em>Принять решение</em> это <em>eine Entscheidung treffen</em> (буквально «встретить, поразить»), а не <em>nehmen</em>; <em>задать вопрос</em> это <em>eine Frage stellen</em> («поставить»), а не <em>geben</em> и не <em>machen</em>. Ещё одно отличие: в русском предлог и падеж тоже входят в выражение (<em>в распоряжение</em>, <em>в силу</em>), но в немецком к ним добавляется артикль или его отсутствие: <em>zur Verfügung</em> (со слитным артиклем), <em>in Kraft</em> (без артикля). Предлог и форму артикля нужно запоминать вместе с выражением."
      },
      {
        trap: "<em>in Frage kommen</em> не имеет отношения к вопросам: это «рассматриваться, быть возможным». <em>Das kommt nicht in Frage</em> это решительный отказ, «об этом не может быть и речи». Русское «не вопрос» (то есть «без проблем») передаёт почти обратное: не переноси его в немецкий."
      },
      {
        tip: "Учи эти сочетания целыми блоками, с предлогом и артиклем: <em>zur Verfügung</em>, <em>in Kraft</em>, <em>zum Ausdruck</em>. Если запомнишь только существительное, неправильный глагол появится сразу же."
      }
    ],
    grammar: {
      title: "Функциональные глагольные сочетания",
      note: "Существительное + почти «пустой» глагол, устойчивая группа. Глагол спрягается на своём месте, а группа с предлогом, как правило, стоит ближе к концу (<i>Die Firma stellt uns die Räume zur Verfügung</i>); положение может меняться в зависимости от структуры предложения и от того, что нужно выделить.",
      table: {
        head: ["функциональное сочетание", "значение", "простой глагол"],
        rows: [
          ["eine Entscheidung treffen", "принять решение", "entscheiden"],
          ["zur Verfügung stellen", "предоставить в распоряжение", "bereitstellen"],
          ["in Kraft treten", "вступить в силу", "gültig werden"],
          ["in Frage kommen", "рассматриваться, быть возможным", "möglich sein"],
          ["zum Ausdruck bringen", "выразить", "ausdrücken"],
          ["Rücksicht nehmen auf", "считаться с кем-то, учитывать", "berücksichtigen"]
        ]
      },
      examples: [
        { tr: "Фирма предоставляет нам помещения.", note: "существительное ближе к концу: zur Verfügung" },
        { tr: "Мы должны принять решение до пятницы.", note: "treffen, а не nehmen" },
        { tr: "Новый закон вступает в силу в январе.", note: "in Kraft treten" },
        { tr: "На это место могут рассматриваться только два кандидата.", note: "in Frage kommen: быть возможным" },
        { tr: "Она ясно выразила своё разочарование.", note: "zum Ausdruck bringen, формальный регистр" },
        { tr: "Пожалуйста, считайтесь с соседями.", note: "Rücksicht nehmen auf + Akkusativ" }
      ]
    },
    vocab: [
      "проект, намерение",
      "мера, мероприятие",
      "разрешение, допуск",
      "заказ, поручение",
      "срок",
      "влияние",
      "вступать в силу",
      "предоставлять в распоряжение",
      "рассматриваться, быть возможным",
      "принимать решение",
      "считаться, учитывать",
      "выражать"
    ],
    exercises: [
      {
        q: "Прочти объявление: «Ab dem 1. März tritt die neue Hausordnung in Kraft. Die Verwaltung bittet alle Mieter, Rücksicht auf die Nachbarn zu nehmen.» Что произойдёт 1 марта?",
        opts: [
          "вступят в силу новые правила проживания в доме",
          "управляющая компания примет решение о соседях",
          "новые жильцы въедут в квартиры"
        ],
        why: "<i>in Kraft treten</i> значит «вступить в силу»: с 1 марта действуют новые правила (<i>Hausordnung</i>)."
      },
      {
        q: "На совещании коллега говорит: «Diese Lösung kommt für uns nicht in Frage.» Что он имеет в виду?",
        opts: [
          "что это решение исключено",
          "что он хочет задать вопрос об этом решении",
          "что решение ещё обсуждается"
        ],
        why: "<i>nicht in Frage kommen</i> это решительный отказ: решение <b>исключено</b>, оно не рассматривается. К вопросам это отношения не имеет."
      },
      {
        q: "Вставь: «Wir müssen bis Freitag eine Entscheidung ___.»",
        hint: "функциональный глагол к die Entscheidung",
        why: "<b>treffen</b> (в формальном стиле также <i>fällen</i>): <i>eine Entscheidung treffen</i>, «принять решение»; не <i>nehmen</i>."
      },
      {
        q: "Вставь: «Die Firma stellt den Mitarbeitern Laptops zur ___.»",
        hint: "zur ... stellen: предоставить в распоряжение",
        why: "<b>Verfügung</b>: <i>zur Verfügung stellen</i>, устойчивая группа с <i>zur</i>."
      },
      {
        q: "Вставь: «Sie hat ihre Kritik deutlich zum ___ gebracht.»",
        hint: "zum ... bringen: выразить",
        why: "<b>Ausdruck</b>: <i>zum Ausdruck bringen</i>, «выразить», типично для формального письменного стиля."
      },
      {
        q: "Дополни протокол.",
        tr: "Вчера городской совет принял важное решение: новое правило вступает в силу в январе. Для его реализации город предоставляет дополнительные средства.",
        why: "<i>getroffen</i> (Perfekt от <i>treffen</i>), <i>tritt</i> (с <i>in Kraft</i>), <i>stellt</i> (с <i>zur Verfügung</i>): каждый глагол идёт со своим существительным."
      },
      {
        q: "Соедини каждое сочетание с его значением.",
        pairs: [
          "вступать в силу",
          "быть возможным",
          "считаться с кем-то",
          "предоставлять в распоряжение"
        ]
      },
      {
        q: "Переведи для протокола: «Руководство предоставило зал для совещания.» (die Leitung, der Raum, die Besprechung)",
        why: "<i>Die Leitung hat einen Raum für die Besprechung zur Verfügung gestellt</i>: группа <i>zur Verfügung</i> стоит перед причастием; подойдёт и Präteritum <i>stellte ... zur Verfügung</i>."
      },
      {
        tr: "С будущего месяца в офисе вступает в силу новое правило. Фирма предоставляет всем сотрудникам ноутбуки; личные устройства больше не будут вариантом.",
        why: "В слове <i>Regelung</i> ударение падает на <b>Re</b>; в <i>Verfügung</i> ударение падает на <b>fü</b>; в <i>Geräte</i> буква <b>ä</b> долгая."
      },
      {
        tr: "Мы должны принять решение сегодня же.",
        why: "В слове <i>Entscheidung</i> ударение падает на <b>schei</b>, а <b>ei</b> читается [aɪ]; в <i>treffen</i> буква <b>e</b> краткая."
      }
    ]
  },
  "lesson:c1-u02-l2": {
    theme: "Формальности и объявления",
    title: "Это можно сделать, это нужно сделать",
    objectives: [
      "использовать sich lassen + инфинитив для значения «можно»",
      "понимать sein + zu + инфинитив в объявлениях и правилах",
      "узнавать и образовывать прилагательные на -bar",
      "перефразировать пассив с модальным глаголом"
    ],
    theory: [
      {
        h: "Три способа сказать «можно» или «нужно»",
        p: "Наряду с пассивом с модальным глаголом (<em>Das Problem kann gelöst werden</em>) в немецком есть более компактные формы. <strong>sich lassen</strong> + инфинитив значит «можно»: <em>Das Problem lässt sich leicht lösen.</em> <strong>sein + zu</strong> + инфинитив значит «можно» или «нужно», а в объявлениях это обычно обязанность: <em>Der Antrag ist bis Freitag abzugeben.</em> Прилагательные на <strong>-bar</strong>, образованные от глагола, говорят, что с предметом можно что-то сделать: <em>lösbar, machbar, trinkbar</em> (не все: у <em>dankbar</em> и <em>fruchtbar</em> другие значения)."
      },
      {
        h: "zu с отделяемыми глаголами",
        p: "У отделяемого глагола <em>zu</em> стоит между частицей и глаголом и пишется слитно: <em>abgeben → abzugeben, einreichen → einzureichen, ausfüllen → auszufüllen</em>. <em>Das Formular ist vollständig auszufüllen.</em>"
      },
      {
        contrast: "У русского здесь много общего. Возвратный пассив на <em>-ся</em> (<em>проблема легко решается</em>) близок к <em>lässt sich lösen</em>; суффиксы <em>-емый, -имый</em> (<em>решаемый, выполнимый</em>) работают как <em>-bar</em>; а канцелярское <em>заявление подлежит подаче до пятницы</em> или <em>надлежит сдать</em> соответствует <em>ist bis Freitag abzugeben</em>. Но дословно переводить нельзя: <em>Das lässt sich machen</em> это «это можно сделать», а не «это позволяет себя делать». И запомни, что в немецком возвратное <em>sich</em> здесь обязательно, а в русском смысл несёт сам глагол на <em>-ся</em>."
      },
      {
        trap: "<em>zu</em> меняет всё: <em>Die Rechnung ist zu bezahlen</em> выражает обязанность, «счёт нужно оплатить»; <em>Die Rechnung ist bezahlt</em> описывает состояние (Zustandspassiv), «счёт оплачен»; Perfekt пассива действия это <em>Die Rechnung ist bezahlt worden</em>."
      },
      {
        tip: "Чтобы понять <em>sein + zu</em> в правилах, попробуй заменить его на <em>muss ... werden</em>: <em>ist abzugeben</em> = <em>muss abgegeben werden</em>. Если смысл сохраняется, это обязанность."
      }
    ],
    grammar: {
      title: "Замены пассива с модальным значением",
      note: "<b>sich lassen</b> + инфинитив: можно. <b>sein + zu</b> + инфинитив: можно или нужно (в объявлениях обычно нужно). <b>-bar</b>: тот, что можно (сделать). С отделяемыми глаголами: <i>abzugeben</i>.",
      table: {
        head: ["форма", "равнозначно", "пример"],
        rows: [
          ["sich lassen + инфинитив", "kann ... werden", "Das Problem lässt sich lösen."],
          ["sein + zu + инфинитив", "muss / kann ... werden", "Der Antrag ist abzugeben."],
          ["прилагательное на -bar", "kann ... werden", "Das Problem ist lösbar."],
          ["man + актив", "безличное", "Das macht man so."]
        ]
      },
      examples: [
        { tr: "Проблему можно легко решить.", note: "sich lassen + инфинитив" },
        { tr: "Заявление нужно подать до пятницы.", note: "sein + zu: обязанность" },
        { tr: "Счёт нужно оплатить в течение 14 дней.", note: "sein + zu в объявлениях" },
        { tr: "Эта задача вряд ли разрешима.", note: "-bar как «-имый»" },
        { tr: "Эту воду пить нельзя.", note: "trinkbar" },
        { tr: "Здесь нельзя курить.", note: "пассив с модальным глаголом, для сравнения" }
      ]
    },
    vocab: [
      "норма, предписание",
      "сбор, пошлина (подлежащие уплате)",
      "справка, свидетельство",
      "подтверждение, доказательство",
      "счёт (на оплату)",
      "документ; во мн. ч. документация",
      "уладить, довести до конца",
      "подавать, представлять (заявление)",
      "заполнять",
      "решаемый, разрешимый",
      "выполнимый, осуществимый",
      "допустимый, разрешённый"
    ],
    exercises: [
      {
        q: "Прочти объявление: «Die Unterlagen sind bis zum 15. Mai beim Amt einzureichen.» Что оно значит?",
        opts: [
          "документы должны быть поданы в ведомство до 15 мая",
          "документы можно подать и после 15 мая",
          "ведомство пришлёт документы до 15 мая"
        ],
        why: "<i>sind ... einzureichen</i> это <i>sein + zu</i>: в объявлении оно выражает <b>обязанность</b>, «должны быть поданы»."
      },
      {
        q: "Клиент просит тебя ускорить поставку. Ты отвечаешь: «Das lässt sich machen.» Что ты ему сообщаешь?",
        opts: [
          "что это можно сделать",
          "что ты этого не сделаешь",
          "что тебе кто-то это позволяет"
        ],
        why: "<i>Das lässt sich machen</i> = <i>Das kann gemacht werden</i>: ты соглашаешься, «это можно сделать»."
      },
      {
        q: "Какое предложение значит то же, что «Das Problem kann leicht gelöst werden»?",
        opts: [
          "Das Problem lässt sich leicht lösen.",
          "Das Problem lässt leicht lösen.",
          "Das Problem ist leicht gelöst worden."
        ],
        why: "<b>sich lassen</b> + инфинитив равнозначно <i>kann ... werden</i>; без <i>sich</i> предложение не работает, а третье это Perfekt пассива с другим значением."
      },
      {
        q: "Дополни объявление: «Die Rechnung ist innerhalb von 14 Tagen zu ___.»",
        hint: "оплатить",
        why: "<b>bezahlen</b> (или <i>zahlen</i>): <i>ist zu bezahlen</i>, «нужно оплатить»."
      },
      {
        q: "В отчёте: «Die Folgen der Entscheidung sind noch nicht ___.»",
        hint: "от vorhersehen, прилагательное на -bar",
        why: "<b>vorhersehbar</b> (или <i>absehbar</i>): «предсказуемый»; суффикс <i>-bar</i> говорит, что это можно сделать."
      },
      {
        q: "Дополни объявление для жильцов (в третьем пропуске прилагательное на -bar от beheben).",
        tr: "Уважаемые жильцы, отопление, к сожалению, удастся починить только на следующей неделе. До тех пор окна нужно держать закрытыми. Но неисправность устранима: мастер придёт в понедельник.",
        why: "<i>lässt sich ... reparieren</i> (можно), <i>sind ... zu halten</i> (нужно держать), <i>behebbar</i> (устранимый): повреждение устраняют (<i>beheben</i>), а чинят сам предмет (<i>Die Heizung ist reparierbar</i>)."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Заявление нужно подать в ведомство до пятницы.",
        why: "<i>Der Antrag ist bis Freitag beim Amt abzugeben.</i> <i>abzugeben</i> замыкает предложение; <i>bis Freitag</i> и <i>beim Amt</i> могут меняться местами."
      },
      {
        q: "Переведи: «Эту проблему нельзя решить за один день.»",
        why: "<i>Dieses Problem lässt sich nicht an einem Tag lösen</i>; подойдут также <i>ist nicht ... zu lösen</i>, <i>kann nicht ... gelöst werden</i> и <i>kann man nicht ... lösen</i>."
      },
      {
        tr: "Уважаемые дамы и господа, бланк нужно заполнить полностью и подать до конца месяца. Недостающие документы можно сдать и позже.",
        why: "В слове <i>vollständig</i> буква <b>v</b> читается [f]; в <i>auszufüllen</i> ударение падает на <b>aus</b>; в <i>nachreichen</i> ударение падает на <b>nach</b>."
      },
      {
        tr: "Это наверняка можно уладить до завтра.",
        why: "В слове <i>lässt</i> буква <b>ä</b> краткая; в <i>bestimmt</i> ударение падает на <b>stimmt</b>; в <i>erledigen</i> ударение падает на <b>le</b>."
      }
    ]
  },
  "lesson:c1-u02-l3": {
    theme: "Движение на дороге и устойчивые выражения",
    title: "umfahren или umfahren? Устойчивые выражения",
    objectives: [
      "различать отделяемые и неотделяемые приставки у одного и того же глагола",
      "понимать сводку о ситуации на дорогах",
      "узнавать и употреблять некоторые частотные устойчивые выражения",
      "понимать, когда выражение нельзя переводить буквально"
    ],
    theory: [
      {
        h: "Один глагол, два разных глагола",
        p: "С приставками <strong>durch-, über-, um-, unter-, wieder-</strong> один и тот же глагол может быть отделяемым или неотделяемым, и значения будут разными. <em>Er hat das Schild <strong>umgefahren</strong></em>: он сбил его машиной (отделяемый, ударение на <em>um</em>). <em>Wir haben den Stau <strong>umfahren</strong></em>: мы его объехали (неотделяемый, ударение на <em>fah</em>). Когда спрягаемый глагол стоит на первом или втором месте, отделяемая приставка отходит (<em>Die Fähre setzt uns über</em>), неотделяемая остаётся (<em>Sie übersetzt den Text</em>); в конце придаточного даже отделяемый глагол остаётся цельным (<em>..., weil die Fähre uns übersetzt</em>)."
      },
      {
        h: "Устойчивые выражения",
        p: "У устойчивых выражений (<em>Redewendungen</em>) переносный смысл, который не следует из слов: <em>Das geht mir gegen den Strich</em> (это мне не по душе), <em>den Nagel auf den Kopf treffen</em> (попасть в точку), <em>jemandem auf die Nerven gehen</em> (действовать на нервы), <em>etwas auf die lange Bank schieben</em> (отложить в долгий ящик). Их употребляют главным образом в разговоре и в газетных текстах; в очень формальном тексте предпочитают прямое выражение."
      },
      {
        contrast: "В русском приставки всегда неотделяемы и меняют смысл сами по себе: <em>объехать</em> пробку и <em>наехать</em> на знак это два разных глагола с разными приставками. В немецком приставка одна и та же (<em>um-</em>), а различие создают <strong>ударение и отделяемость</strong>, которые в написании инфинитива не видны (причастие же различается: <em>umgefahren</em> и <em>umfahren</em>). Поэтому русскоязычному читателю нужно слушать, куда падает ударение. Среди выражений есть удачные совпадения: <em>auf die lange Bank schieben</em> это почти наш «отложить в долгий ящик» (скамья вместо ящика), <em>den Nagel auf den Kopf treffen</em> это «попасть в точку», <em>auf die Nerven gehen</em> это «действовать на нервы». Образ <em>gegen den Strich gehen</em> (<em>Strich</em> здесь направление ворса или шерсти) близок русскому «против шерсти» (<em>гладить против шерсти</em>), и на него можно опереться; по-русски в этом значении обычнее сказать «мне это не по душе» или «поперёк горла». Но слово в слово переводить остальные выражения опасно: получаются фразы, которых никто не поймёт."
      },
      {
        trap: "В этой паре причастие различает два глагола: <em>umgefahren</em> (сбил) или <em>umfahren</em> (объехал). В целом важны и ударение, и отделение приставки в спрягаемых формах, потому что у некоторых отделяемых глаголов нет <em>ge-</em> (<em>anprobiert</em>). Фраза <em>Wir haben den Stau umgefahren</em> значит, что вы сбили пробку, а не объехали её. Инфинитив <em>umfahren</em> пишется одинаково в обоих значениях, и различие скрыто в ударении и в отделяемости приставки: на письме его не видно, поэтому смысл приходится выбирать по контексту."
      },
      {
        tip: "Встретив новое выражение, запиши его целой фразой и с ситуацией: <em>Er schiebt die Steuererklärung auf die lange Bank.</em> Отдельно оно забывается, а внутри сцены остаётся в памяти."
      }
    ],
    grammar: {
      title: "Отделяемые и неотделяемые приставки, устойчивые выражения",
      note: "<b>Отделяемая</b>: ударение на приставке, приставка отходит, причастие с <i>-ge-</i>, если оно есть у основного глагола (<i>umgefahren</i>). <b>Неотделяемая</b>: приставка безударна, ударение на корне (<i>wiederholen</i> с ударением на <i>ho</i>), приставка не отходит, причастие без <i>ge-</i> (<i>umfahren</i>).",
      table: {
        head: ["отделяемая", "значение", "неотделяемая", "значение"],
        rows: [
          ["Er hat das Schild umgefahren.", "сбить машиной", "Wir haben den Stau umfahren.", "объехать"],
          ["Die Fähre setzt uns über.", "переправить на пароме", "Sie hat den Text übersetzt.", "перевести"],
          ["Wir sind durchgefahren.", "проехать без остановки", "Wir haben die Schweiz durchfahren.", "проехать (страну) насквозь"]
        ]
      },
      examples: [
        { tr: "Он сбил машиной дорожный знак.", note: "отделяемая: umgefahren" },
        { tr: "Мы объехали пробку.", note: "неотделяемая: umfahren" },
        { tr: "Она перевела письмо на английский.", note: "неотделяемая: übersetzt" },
        { tr: "Паром переправляет нас на другой берег.", note: "отделяемая: setzt ... über" },
        { tr: "Это мне совсем не по душе.", note: "выражение: gegen den Strich gehen, неприятие" },
        { tr: "Ты попал в точку.", note: "выражение: den Nagel auf den Kopf treffen" }
      ]
    },
    vocab: [
      "устойчивое выражение",
      "пословица",
      "объезд, окольный путь",
      "берег",
      "объезд (дорожный)",
      "пробка, затор",
      "объезжать (неотделяемый); сбить машиной (отделяемый)",
      "переводить (неотделяемый); переправлять на пароме (отделяемый)",
      "ехать без остановки (отделяемый); проезжать насквозь (неотделяемый)",
      "беседовать, болтать",
      "повторять",
      "mit + Dativ: уметь обращаться (отделяемый); etwas umgehen: обходить, избегать (неотделяемый)"
    ],
    exercises: [
      {
        q: "Сводка о дорогах: «Wegen eines Unfalls ist die A8 gesperrt. Autofahrer sollten den Bereich weiträumig umfahren.» Что рекомендуют?",
        opts: [
          "объехать участок по широкой дуге",
          "медленно проехать через участок",
          "сбивать препятствия на дороге"
        ],
        why: "Здесь <i>umfahren</i> неотделяемый (ударение на <i>fah</i>): «объехать». <i>weiträumig</i> значит «по широкой дуге, с большим запасом»."
      },
      {
        q: "Вставь: «Der Fahrer hat das Schild ___.» (он сбил его машиной)",
        opts: [
          "umgefahren",
          "umfahren",
          "umgefährt"
        ],
        why: "В значении «сбить» <i>umfahren</i> отделяемый, поэтому причастие с <i>-ge-</i>: <b>umgefahren</b>."
      },
      {
        q: "На совещании коллега говорит тебе: «Da hast du den Nagel auf den Kopf getroffen.» Что она имеет в виду?",
        opts: [
          "что ты попал в точку",
          "что ты сделал серьёзную ошибку",
          "что ты высказался слишком прямо"
        ],
        why: "<i>den Nagel auf den Kopf treffen</i> = «попасть в точку»: это комплимент."
      },
      {
        q: "Вставь: «Die Fähre ___ uns ans andere Ufer über.»",
        hint: "übersetzen отделяемый, 3-е лицо ед. числа",
        why: "<b>setzt</b>: в значении «переправлять на пароме» <i>übersetzen</i> отделяемый, и <i>über</i> уходит в конец."
      },
      {
        q: "Дополни рассказ.",
        tr: "Центр был закрыт для движения из-за стройки, поэтому нам пришлось его объехать. Потом мы всю ночь ехали без остановки и приехали только утром.",
        why: "<i>umfahren</i> (неотделяемый, инфинитив после <i>mussten</i>) и <i>durchgefahren</i> (отделяемый, причастие с <i>-ge-</i>)."
      },
      {
        q: "Соедини каждое выражение с его значением.",
        pairs: [
          "быть против своих принципов или вкусов",
          "попасть в точку",
          "действовать на нервы",
          "откладывать"
        ]
      },
      {
        q: "В каких предложениях приставка неотделяемая?",
        opts: [
          "Wir haben den Stau umfahren.",
          "Sie hat den Text übersetzt.",
          "Er hat das Schild umgefahren.",
          "Die Fähre setzt uns über."
        ],
        why: "В первых двух: причастие без <i>ge-</i> (<i>umfahren, übersetzt</i>). В третьем причастие с <i>-ge-</i>, в четвёртом приставка отходит: они отделяемые."
      },
      {
        q: "Переведи: «Это выражение нельзя перевести буквально.» (die Redewendung, wörtlich)",
        why: "<i>Diese Redewendung lässt sich nicht wörtlich übersetzen</i>; подойдут также <i>ist nicht wörtlich zu übersetzen</i>, <i>kann man nicht ...</i>, <i>kann nicht ... übersetzt werden</i> и <i>Wort für Wort</i>."
      },
      {
        tr: "Из-за аварии на A8 организован объезд. Лучше всего объехать участок по федеральной трассе; рассчитывайте на крюк в двадцать минут.",
        why: "В слове <i>umfahren</i> здесь ударение падает на <b>fah</b>; в <i>Umleitung</i> ударение падает на <b>Um</b>; в <i>Bundesstraße</i> <b>ß</b> читается [s]."
      },
      {
        tr: "Это выражение почти невозможно перевести.",
        why: "В слове <i>Redewendung</i> ударение падает на <b>Re</b>; в <i>kaum</i> <b>au</b> читается [aʊ]; в <i>übersetzen</i> ударение падает на <b>set</b>."
      }
    ]
  },
  "lesson:c1-u02-test": {
    theme: "Проверка",
    title: "Тест: Суметь что-то осуществить",
    objectives: [
      "проверить функциональные глагольные сочетания, замены пассива и отделяемые и неотделяемые приставки"
    ],
    theory: [
      {
        p: "Десять вопросов по всему разделу. Чтобы пройти, нужно набрать 70%. Не перечитывай уроки во время ответов: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        q: "Вставь: «Wann ___ das neue Gesetz in Kraft?»",
        hint: "treten, 3-е лицо ед. числа",
        why: "<b>tritt</b>: <i>in Kraft treten</i>, со сменой гласной в настоящем времени."
      },
      {
        q: "Вставь: «Das Problem ___ sich leicht lösen.» (проблему можно легко решить)",
        hint: "глагол, 3-е лицо ед. числа",
        why: "<b>lässt</b>: <i>lässt sich lösen</i> = <i>kann gelöst werden</i>."
      },
      {
        q: "Дополни объявление: «Der Bericht ist bis Montag ___.»",
        hint: "отчёт нужно сдать до понедельника (abgeben)",
        why: "<b>abzugeben</b>: <i>sein + zu</i>, с <i>zu</i> между частицей и глаголом."
      },
      {
        q: "Вставь: «Wir haben die Baustelle ___.» (мы её объехали)",
        hint: "umfahren неотделяемый, причастие",
        why: "<b>umfahren</b>: в значении «объехать» глагол неотделяемый, и причастие без <i>ge-</i>."
      },
      {
        q: "Прочти объявление: «Für die Stelle kommen nur Bewerber mit Erfahrung in Frage.» Кого могут выбрать?",
        opts: [
          "только кандидатов с опытом",
          "всех кандидатов, которые задают вопросы",
          "пока никого из кандидатов"
        ],
        why: "<i>in Frage kommen</i> = «быть возможным»: рассматриваются <b>только те, у кого есть опыт</b>."
      },
      {
        q: "В университетском регламенте: какое предложение выражает обязанность, а не только возможность?",
        opts: [
          "Die Hausarbeit ist bis zum 30. Juni abzugeben.",
          "Die Hausarbeit lässt sich bis zum 30. Juni abgeben.",
          "Die Hausarbeit kann bis zum 30. Juni abgegeben werden."
        ],
        why: "В регламенте <b>sein + zu</b> как правило выражает обязанность («нужно сдать»). Остальные два корректны, но говорят только о том, что сдача возможна."
      },
      {
        q: "Коллега говорит о встрече в пятницу вечером: «Das geht mir gegen den Strich.» Что она чувствует?",
        opts: [
          "раздражение",
          "радость",
          "усталость"
        ],
        why: "<i>gegen den Strich gehen</i> = «раздражать, быть неприятным»."
      },
      {
        q: "Соедини каждое сочетание с его значением.",
        pairs: [
          "предоставлять в распоряжение",
          "принимать решение",
          "быть возможным",
          "выражать"
        ]
      },
      {
        tr: "С января вступает в силу новая норма: все заявления нужно подавать онлайн. Для этого город предоставляет компьютеры в каждой библиотеке.",
        why: "В слове <i>Vorschrift</i> ударение падает на <b>Vor</b>; в <i>einzureichen</i> ударение падает на <b>ein</b>; в <i>Bibliothek</i> ударение падает на <b>thek</b>."
      },
      {
        tr: "Документы нужно подать до конца месяца.",
        why: "В слове <i>Monats</i> буква <b>o</b> долгая; в <i>einzureichen</i> <b>ei</b> читается [aɪ]."
      }
    ]
  },
  "unit:c1-u03": {
    title: "Регистры и построение текста",
    grammarNote: "Номинальный стиль и канцелярский язык (Amtsdeutsch) · частицы и эллипсис в разговорной речи · корреляты (darauf, dass; es, dass) и связки для связного текста · повторение разделов 1-3"
  },
  "lesson:c1-u03-l1": {
    theme: "Учреждения и официальные объявления",
    title: "Канцелярский немецкий",
    objectives: [
      "понимать объявление на Amtsdeutsch",
      "переформулировать номинальный стиль в глагольный и наоборот",
      "узнавать типичные канцелярские глаголы (erfolgen, erheben, gewähren)",
      "выбирать регистр, подходящий адресату"
    ],
    theory: [
      {
        h: "Что такое Amtsdeutsch",
        p: "Язык учреждений широко использует <strong>номинальный стиль</strong>: глаголы превращаются в существительные (<em>die Antragstellung, die Nichtbeachtung, das Betreten</em>), придаточные заменяются группами с предлогом (<em>nach Abschluss, bei Nichtbeachtung, zur Vermeidung</em>), а вместо выразительных глаголов стоят бледные, вроде <em>erfolgen</em> (происходить), <em>erheben</em> (взимать), <em>gewähren</em> (предоставлять). <em>Die Antragstellung erfolgt online</em> значит просто «заявление подаётся онлайн»."
      },
      {
        h: "От номинального стиля к глагольному",
        p: "Чтобы понять объявление, преврати именную группу в придаточное: <em>Nach Abschluss der Arbeiten</em> → <em>Nachdem die Arbeiten abgeschlossen sind</em>; <em>Bei Nichtbeachtung</em> → <em>Wenn man das nicht beachtet</em>; <em>Zur Vermeidung von Wartezeiten</em> → <em>Um Wartezeiten zu vermeiden</em>. Генитив именной группы (<em>der Arbeiten</em>) становится подлежащим или дополнением придаточного."
      },
      {
        contrast: "Русскому это знакомо лучше, чем кому-либо: канцелярит строится так же. «По окончании работ», «при несоблюдении правил», «в целях предотвращения очередей», «имеет место» (почти <em>erfolgen</em>) это <em>nach Abschluss der Arbeiten</em>, <em>bei Nichtbeachtung</em>, <em>zur Vermeidung von Wartezeiten</em>. Даже управление то же: русский родительный падеж дополнения (<em>соблюдение правил</em>) соответствует немецкому генитиву без предлога (<em>die Beachtung der Regeln</em>). Различия вот в чём: предлог в немецком требует своего падежа (<em>nach, zu, bei</em> + Dativ), а Genitiv зависит от стоящего перед ним существительного: <em>nach Abschluss der Arbeiten</em>, где <em>der Arbeiten</em> — дополнение к <em>Abschluss</em>; возможны и другие конструкции, например <em>zur Vermeidung von Wartezeiten</em> с <em>von</em>. В русском предлог тоже задаёт падеж (<em>по окончании</em>, предложный); и в объявлениях немецкий номинальный стиль часто соединяется с <em>sein + zu</em> (<em>ist ein Helm aufzusetzen</em>). Русское «надлежит надеть каску» это почти буквально оно."
      },
      {
        trap: "Номинальный стиль подходит для объявлений и официальных писем, но не для сообщения другу: <em>Nach Abschluss der Arbeiten erfolgt unser Treffen</em> в личной переписке звучит смешно. Там пишут <em>Wir sehen uns, sobald die Arbeiten fertig sind</em>. Русскоязычный автор, привыкший к канцеляриту на работе, особенно легко переносит такой тон в немецкие письма: следи за адресатом."
      },
      {
        tip: "Увидев существительное на <em>-ung</em> или субстантивированный инфинитив (<em>das Betreten</em>), спроси себя, какой глагол за ним стоит (<em>betreten</em>) и кто совершает действие: чаще всего «любой», то есть <em>man</em>."
      }
    ],
    grammar: {
      title: "Номинальный и глагольный стиль",
      note: "<b>Номинальный</b>: предлог + существительное, часто с генитивом, зависящим от существительного (<i>nach Abschluss der Arbeiten</i>). <b>Глагольный</b>: конструкция с глаголом, то есть придаточное (<i>nachdem die Arbeiten abgeschlossen sind</i>) или инфинитив с <i>zu</i> (<i>um Wartezeiten zu vermeiden</i>). Типичные глаголы: <i>erfolgen, erheben, gewähren</i>.",
      table: {
        head: ["номинальный стиль", "глагольный стиль"],
        rows: [
          ["Nach Abschluss der Arbeiten ...", "Nachdem die Arbeiten abgeschlossen sind, ..."],
          ["Bei Nichtbeachtung ...", "Wenn man das nicht beachtet, ..."],
          ["Zur Vermeidung von Wartezeiten ...", "Um Wartezeiten zu vermeiden, ..."],
          ["Vor Betreten der Baustelle ...", "Bevor man die Baustelle betritt, ..."],
          ["Die Antragstellung erfolgt online.", "Man stellt den Antrag online."]
        ]
      },
      examples: [
        { tr: "По окончании работ улица будет вновь открыта.", note: "nach требует Dativ (Abschluss); der Arbeiten это генитив, зависящий от Abschluss" },
        { tr: "При несоблюдении налагается штраф.", note: "bei Nichtbeachtung = wenn man die Vorschriften nicht beachtet" },
        { tr: "Чтобы избежать ожидания, просим записаться на приём.", note: "zur Vermeidung = um ... zu vermeiden" },
        { tr: "Из-за сильного дождя концерт не состоялся.", note: "wegen + Genitiv вместо weil" },
        { tr: "Заявление подаётся онлайн.", note: "erfolgen: происходить, типично для учреждений" },
        { tr: "Перед входом на стройплощадку обязательно надеть каску.", note: "vor Betreten + sein zu" }
      ]
    },
    vocab: [
      "распоряжение, официальное уведомление",
      "штраф, взыскание",
      "орган власти, ведомство",
      "компетенция (ведомства)",
      "постановление, указ",
      "несоблюдение",
      "происходить, иметь место",
      "взимать (налог); налагать (штраф)",
      "предоставлять, назначать",
      "запрашивать (официально)",
      "компетентный",
      "согласно, в соответствии с"
    ],
    exercises: [
      {
        q: "Прочти: «Bei Nichtbeachtung der Parkregeln wird ein Bußgeld erhoben.» Как объяснить это другу?",
        opts: [
          "Wenn man sich nicht an die Parkregeln hält, muss man eine Strafe zahlen.",
          "Wer die Parkregeln nicht kennt, bekommt Geld zurück.",
          "Die Stadt beachtet die Parkregeln nicht."
        ],
        why: "<i>bei Nichtbeachtung</i> = «если не соблюдать»; <i>ein Bußgeld erheben</i> = «наложить штраф». Первое предложение говорит то же самое в глагольном стиле."
      },
      {
        q: "Какая именная группа соответствует «Weil es stark regnete, ...»?",
        opts: [
          "Wegen des starken Regens ...",
          "Trotz des starken Regens ...",
          "Während des starken Regens ..."
        ],
        why: "<i>weil</i> выражает причину: <b>wegen</b> + Genitiv. <i>trotz</i> уступительное, <i>während</i> временное."
      },
      {
        q: "Ты пишешь подруге о ремонте дома. Какое предложение подходит по регистру?",
        opts: [
          "Wir sehen uns, sobald die Arbeiten fertig sind.",
          "Nach Abschluss der Arbeiten erfolgt unser Wiedersehen.",
          "Bei Fertigstellung der Arbeiten wird ein Treffen durchgeführt."
        ],
        why: "Между друзьями употребляют глагольный стиль. Остальные два правильны, но это Amtsdeutsch, в личном сообщении неуместный."
      },
      {
        q: "Дополни объявление: «Die Antragstellung ___ ausschließlich online.»",
        hint: "канцелярский глагол: «происходит»",
        why: "<b>erfolgt</b>: <i>erfolgen</i> это типичный глагол учреждений для «происходить, иметь место»."
      },
      {
        q: "Дополни объявление администрации.",
        tr: "Уважаемые жители, по окончании работ улица будет вновь открыта. Чтобы избежать ожидания, просим записаться на приём.",
        why: "<i>Nach Abschluss der Bauarbeiten</i>: <i>nach</i> + Dativ, а генитив <i>der Bauarbeiten</i> зависит от <i>Abschluss</i>. <i>Zur Vermeidung von Wartezeiten</i>: <i>zu</i> + Dativ, а <i>von</i> + Dativ заменяет генитив. Обе группы заменяют придаточное."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: [
          "распоряжение, официальное уведомление",
          "орган власти, ведомство",
          "штраф",
          "постановление"
        ]
      },
      {
        q: "Расставь слова таблички по порядку.",
        tr: "Перед входом на стройплощадку обязательно надеть каску.",
        why: "<i>Vor Betreten der Baustelle ist ein Helm aufzusetzen.</i> Именная группа на первом месте, затем <i>ist</i>, а <i>aufzusetzen</i> в конце."
      },
      {
        q: "Переформулируй в глагольном стиле, с придаточным: «Nach Abschluss der Arbeiten wird die Straße freigegeben.»",
        why: "<i>Nachdem die Arbeiten abgeschlossen sind, wird die Straße freigegeben</i>: генитив <i>der Arbeiten</i> становится подлежащим; подойдут также <i>sobald</i> или <i>wenn</i> и <i>abgeschlossen worden sind</i>."
      },
      {
        tr: "Уважаемые дамы и господа, согласно новому постановлению с мая заявление подаётся исключительно онлайн. По вопросам обращайтесь в компетентное ведомство.",
        why: "В слове <i>Verordnung</i> ударение падает на <b>ord</b>; в <i>ausschließlich</i> ударение падает на <b>aus</b>; в <i>zuständige</i> ударение падает на <b>zu</b>."
      },
      {
        tr: "Оплата производится банковским переводом.",
        why: "В слове <i>Zahlung</i> буква <b>a</b> долгая, а <b>h</b> не читается; в <i>erfolgt</i> ударение падает на <b>folgt</b>; в <i>Überweisung</i> ударение падает на <b>wei</b>."
      }
    ]
  },
  "lesson:c1-u03-l2": {
    theme: "Разговорная речь",
    title: "Как на самом деле говорят",
    objectives: [
      "понимать модальные частицы разговорной речи (doch, ja, mal, halt, eben)",
      "узнавать типичный для устной речи эллипсис (Weiß ich nicht, Passt schon)",
      "естественно отвечать в неформальной беседе",
      "отличать разговорную речь от формального письменного стиля"
    ],
    theory: [
      {
        h: "Частицы меняют тон",
        p: "В разговорной речи модальные частицы показывают отношение говорящего. <strong>doch</strong> подбадривает или напоминает (<em>Komm doch mit!</em>), <strong>ja</strong> подаёт что-то как известное или удивительное (<em>Das hast du ja schon gesagt. Das ist ja toll!</em>), <strong>mal</strong> смягчает просьбу (<em>Hast du mal kurz Zeit?</em>), <strong>halt</strong> и <strong>eben</strong> выражают смирение (<em>Das ist halt so</em>). Без частицы предложение остаётся правильным, но теряет оттенок: просьба может прозвучать резче, а восклицание лишается удивления или отсылки к тому, что известно обоим."
      },
      {
        h: "Эллипсис и формулы",
        p: "В разговорной речи опускается то, что понятно из контекста, часто подлежащее или начальное <em>das</em>: <em>Weiß ich nicht</em> (разговорный эллипсис от <em>Das weiß ich nicht</em>: начальное <em>das</em> опущено), <em>Kann sein</em>, <em>Passt schon</em>, <em>Mal sehen</em>. Между друзьями и коллегами это нормально; в письме или на письменном экзамене употребляют полные предложения."
      },
      {
        contrast: "Русский богат частицами не меньше немецкого, и это твоя сильная сторона: <em>Komm doch mit!</em> это «пойдём же!», «ну пойдём!»; <em>Das hast du ja schon gesagt</em> это «ты ведь уже говорил»; <em>Hast du mal kurz Zeit?</em> передаётся и частицей <em>-ка</em> («скажи-ка»), и просто интонацией; <em>Das ist halt so</em> это «ну, так уж вышло, что поделаешь». Но готового соответствия слово в слово нет: <em>же, ведь, -ка, ну, вот</em> не совпадают с <em>doch, ja, mal, halt</em> один к одному. Учи функцию, а не перевод. Эллипсис тебе тоже знаком: русский легко опускает <em>быть</em> и местоимения (<em>Не знаю. Может быть.</em>), а вот в немецком опущенное <em>das</em> ограничено разговорным регистром."
      },
      {
        trap: "С таким значением частицы не стоят на первом месте: <em>Komm doch mit</em>, а не <em>Doch komm mit</em>. А <em>doch</em> как ответ на отрицательный вопрос (<em>Kommst du nicht? – Doch!</em>) это совсем другое: оно значит «нет, как раз приду». Русскому тут особенно важно: на вопрос «Ты не придёшь?» русское «да» двусмысленно (да, не приду / да, приду), а немецкое <em>doch</em> однозначно опровергает отрицание."
      },
      {
        tip: "Слушая речь, замечай, где стоят частицы: обычно сразу после глагола и местоимений, перед новой информацией. <em>Ich bin eigentlich ziemlich müde.</em>"
      }
    ],
    grammar: {
      title: "Частицы и эллипсис в разговорной речи",
      note: "<b>doch</b>: подбадривает, напоминает. <b>ja</b>: известное, удивление. <b>mal</b>: смягчает. <b>halt / eben</b>: смирение. Эллипсис: <i>Weiß ich nicht, Kann sein, Passt schon</i>.",
      table: {
        head: ["частица или форма", "эффект", "пример"],
        rows: [
          ["doch", "подбадривает, напоминает", "Komm doch mit!"],
          ["ja", "известное, удивление", "Das ist ja unglaublich!"],
          ["mal", "смягчает просьбу", "Hast du mal kurz Zeit?"],
          ["halt, eben", "смирение", "Das ist halt so."],
          ["эллипсис", "опускается то, что ясно", "Weiß ich nicht. Passt schon."]
        ]
      },
      examples: [
        { tr: "Ну пойдём же с нами!", note: "doch + einfach: приглашение" },
        { tr: "Да это же невероятно!", note: "ja: удивление" },
        { tr: "У тебя есть минутка?", note: "mal: более вежливая просьба" },
        { tr: "Ну, может быть.", note: "эллипсис: Kann sein" },
        { tr: "Не знаю.", note: "эллипсис: нет das" },
        { tr: "Всё нормально, ничего страшного.", note: "формула разговорной речи" }
      ]
    },
    vocab: [
      "отговорка, предлог",
      "намёк",
      "тон (голоса)",
      "расхожая фраза, формула вежливости",
      "недоразумение",
      "разговорная речь, разговорный регистр",
      "болтать (разговорное)",
      "договариваться о встрече",
      "переспрашивать, наводить справки",
      "на самом деле, собственно",
      "в любом случае, так или иначе",
      "так уж есть (подаёт факт как неизбежный)"
    ],
    exercises: [
      {
        q: "В кафе друг говорит: «Komm doch mit!» Что добавляет doch?",
        opts: [
          "ободряющее приглашение",
          "упрёк",
          "сомнение"
        ],
        why: "В просьбе или приглашении <b>doch</b> подбадривает: «ну пойдём с нами»."
      },
      {
        q: "Коллега говорит: «Das hast du ja schon gestern gesagt.» Что сигнализирует ja?",
        opts: [
          "что это уже известно обоим",
          "что он не верит",
          "что он задаёт вопрос"
        ],
        why: "Здесь <b>ja</b> подаёт информацию как известную: «ты ведь уже говорил вчера, мы знаем»."
      },
      {
        q: "Подруга спрашивает: «Kommst du heute Abend?» Какой ответ естественнее для разговорной речи?",
        opts: [
          "Weiß ich noch nicht.",
          "Das Wissen darüber besitze ich noch nicht.",
          "Eine Entscheidung darüber ist noch nicht erfolgt."
        ],
        why: "В разговорной речи <i>das</i> опускается: <b>Weiß ich noch nicht</b>. Остальные два это канцелярский стиль, между друзьями неуместный."
      },
      {
        q: "Вставь: «Hast du ___ kurz Zeit?»",
        hint: "частица, смягчающая просьбу",
        why: "<b>mal</b>: смягчает просьбу, примерно как «на минутку»."
      },
      {
        q: "Вставь: «Das ist ___ so, da kann man nichts machen.»",
        hint: "частица смирения",
        why: "<b>halt</b> (или <i>eben</i>): «так уж есть, что поделаешь»."
      },
      {
        q: "Дополни диалог словами eigentlich, doch и echt.",
        tr: "«Пойдёшь сегодня в кино?» «Не знаю, вообще-то я довольно устал.» «Ну давай, пойдём, фильм правда классный!»",
        why: "<i>eigentlich</i> (вообще-то), <i>doch</i> (подбадривает), <i>echt</i> или <i>wirklich</i> (правда): три слова, типичные для разговорной речи."
      },
      {
        q: "Какие предложения типичны для неформальной разговорной речи?",
        opts: [
          "Weiß ich nicht.",
          "Passt schon.",
          "Bei Nichtbeachtung erfolgt eine Mahnung.",
          "Gemäß der Verordnung ist dies untersagt."
        ],
        why: "Первые два это эллипсис разговорной речи. Остальные два это Amtsdeutsch."
      },
      {
        q: "Переведи в неформальном тоне: «Ну пойдём с нами, ты всё равно идёшь в центр!» (mitkommen, sowieso, in die Stadt gehen)",
        why: "<i>Komm doch mit, du gehst sowieso in die Stadt</i>: <i>doch</i> для приглашения, <i>sowieso</i> для «всё равно»; перед <i>sowieso</i> можно добавить <i>ja</i> или <i>doch</i>."
      },
      {
        tr: "«Ну, как вчера прошло?» «А, в общем хорошо. Фильм был немного длинным, ну да, но в остальном правда классный.»",
        why: "В слове <i>eigentlich</i> ударение падает на <b>ei</b>; в <i>bisschen</i> <b>ss</b> читается [s]; в <i>sonst</i> буква <b>o</b> краткая."
      },
      {
        tr: "Ну пойдём с нами, будет наверняка весело!",
        why: "В слове <i>einfach</i> ударение падает на <b>ein</b>; в <i>bestimmt</i> ударение падает на <b>stimmt</b>; в <i>lustig</i> конечная <b>g</b> читается [ç]."
      }
    ]
  },
  "lesson:c1-u03-l3": {
    theme: "Доклады и презентации",
    title: "Связность: darauf, dass ...",
    objectives: [
      "использовать корреляты darauf, daran, darüber перед придаточным",
      "использовать es как предваряющее слово",
      "выстраивать текст с помощью связок (zunächst, darüber hinaus, schließlich)",
      "связывать предложения абзаца отсылками (dadurch, deshalb)"
    ],
    theory: [
      {
        h: "Предварять придаточное",
        p: "Когда глагол управляет предлогом (<em>sich freuen auf, bestehen auf, sich einigen auf, hinweisen auf</em>), а дополнением служит целое предложение, в главном может стоять местоименное наречие, которое его предваряет; с некоторыми глаголами оно обязательно (<em>bestehen auf</em>), с другими факультативно или меняет оттенок (<em>Ich freue mich, dass du kommst</em> выражает радость по поводу факта, <em>Ich freue mich darauf, dass du kommst</em> ожидание будущего события): <em>Er besteht <strong>darauf</strong>, dass wir bleiben. Wir haben uns <strong>darauf</strong> geeinigt, den Termin zu verschieben.</em> Без предлога предваряющим словом может быть <strong>es</strong>: <em>Es ist wichtig, dass alle pünktlich sind.</em> Если придаточное выходит на первое место, <em>es</em>, которое лишь заменяет придаточное, исчезает: <em>Dass alle pünktlich sind, ist wichtig.</em>"
      },
      {
        h: "Как удержать текст вместе",
        p: "Связный текст ведёт читателя. Для последовательности: <em>zunächst, zuerst, dann, anschließend, schließlich</em>. Для добавления: <em>darüber hinaus, außerdem</em>. Для отсылки к сказанному: <em>dadurch, deshalb, dabei, darauf</em>: <em>Die Mieten steigen. Dadurch wird Wohnen für viele unbezahlbar.</em>"
      },
      {
        contrast: "Это то место, где русский на твоей стороне: «Он настаивает <strong>на том</strong>, что (чтобы) мы остались», «Мы договорились <strong>о том</strong>, чтобы перенести встречу», «Я обращаю внимание <strong>на то</strong>, что срок истекает». Русское «то» с предлогом, который требует глагол, предваряет придаточное так же, как немецкое <em>da(r)</em> + предлог, но предлог определяет глагол: <em>на том, что</em> это <em>darauf</em> (<em>bestehen auf</em>), <em>о том, чтобы</em> это <em>darauf</em> (<em>sich einigen auf</em>), <em>на то, что</em> это <em>darauf</em> (<em>aufmerksam machen auf</em>), а для <em>о</em> + глагол вроде «говорить о том» будет <em>darüber</em> (<em>sprechen über</em>). Разница в двух вещах. Во-первых, русское «то» меняет падеж (<em>на то, о том, в том</em>), а немецкое слово неизменяемо и срастается с предлогом (<em>da(r)</em> + предлог). Во-вторых, русский часто обходится без него (<em>Он настаивает, чтобы мы остались</em>), а немецкий с <em>bestehen auf</em> этого не допускает. Предваряющее <em>es</em> в русском вообще отсутствует: <em>Важно, чтобы все пришли вовремя</em>, а в немецком в конструкции <em>Es ist wichtig, dass ...</em> на первом месте стоит <em>es</em>; без него первое место занимает другой элемент (<em>Wichtig ist, dass ...</em>). И наконец, русское «чтобы» при другом выраженном подлежащем обычно требует формы на «-л» (<em>чтобы мы остались</em>), тогда как при общем подлежащем возможен инфинитив (<em>чтобы перенести</em>); в примере <em>Er besteht darauf, dass alle teilnehmen</em> после <em>dass</em> стоит обычный индикатив: речь о реальном требовании, а не о сомнении или нереальном случае (Konjunktiv возможен, но по другой причине)."
      },
      {
        trap: "Местоименное наречие берёт предлог глагола: <em>bestehen auf → darauf</em>, <em>denken an → daran</em>, <em>sich ärgern über → darüber</em>. <em>Er besteht daran, dass ...</em> неверно. Русский выбор падежа и предлога («на том», «о том», «в том») тут не помогает, потому что предлоги в двух языках не совпадают: «настаивать <em>на</em>» совпадает с <em>auf</em>, а «договариваться <em>о</em>» это уже <em>auf</em>, а не <em>über</em>."
      },
      {
        tip: "Учи глаголы вместе с предлогом и местоименным наречием: <em>sich einigen auf / darauf</em>, <em>hinweisen auf / darauf</em>, <em>eingehen auf / darauf</em>. В презентациях они встречаются постоянно."
      }
    ],
    grammar: {
      title: "Корреляты и текстовые связки",
      note: "Глагол + предлог + предложение: <b>da(r)- + предлог</b> в главном (<i>darauf, dass ...</i>). Без предлога: <b>es</b> (<i>Es ist wichtig, dass ...</i>). Порядок в тексте: <i>zunächst, dann, schließlich</i>; добавление: <i>darüber hinaus</i>.",
      table: {
        head: ["глагол", "коррелят", "пример"],
        rows: [
          ["bestehen auf", "darauf", "Er besteht darauf, dass wir bleiben."],
          ["sich einigen auf", "darauf", "Wir haben uns darauf geeinigt, den Termin zu verschieben."],
          ["hinweisen auf", "darauf", "Ich weise darauf hin, dass die Frist endet."],
          ["denken an", "daran", "Denk daran, das Licht auszumachen."],
          ["wichtig sein", "es", "Es ist wichtig, dass alle pünktlich sind."]
        ]
      },
      examples: [
        { tr: "Жду не дождусь, когда ты приедешь.", note: "sich freuen auf → darauf" },
        { tr: "Важно, чтобы все пришли вовремя.", note: "es предваряет придаточное" },
        { tr: "Мы договорились перенести встречу.", note: "sich einigen auf → darauf + инфинитив" },
        { tr: "Он настаивает, чтобы мы остались.", note: "bestehen auf → darauf" },
        { tr: "Этот пункт решающий, поэтому я хотел бы остановиться на нём подробнее.", note: "eingehen auf → darauf" },
        { tr: "Кроме того, есть и другие проблемы.", note: "darüber hinaus: добавляет" }
      ]
    },
    vocab: [
      "связь, контекст",
      "введение",
      "конец; вывод (die Schlüsse — «выводы»)",
      "абзац",
      "отсылка, ссылка",
      "структура, схема (текста)",
      "договариваться (auf: о)",
      "настаивать (auf: на)",
      "подробно остановиться, затронуть (auf: тему)",
      "обратить внимание, указать (auf: на что-то)",
      "кроме того, сверх этого",
      "наконец, в конце"
    ],
    exercises: [
      {
        q: "Вставь: «Er besteht ___, dass wir bleiben.»",
        opts: [
          "darauf",
          "daran",
          "dafür"
        ],
        why: "<i>bestehen auf</i>: коррелят берёт тот же предлог, <b>darauf</b>."
      },
      {
        q: "Какое предложение правильное?",
        opts: [
          "Dass alle pünktlich sind, ist wichtig.",
          "Dass alle pünktlich sind, ist es wichtig.",
          "Es, dass alle pünktlich sind, ist wichtig."
        ],
        why: "Когда придаточное стоит на первом месте, предваряющее <i>es</i> исчезает: его заменяет само придаточное."
      },
      {
        q: "В эссе: «Die Mieten steigen. ___ wird Wohnen für viele Familien unbezahlbar.» Какая связка даёт верную связь?",
        opts: [
          "Dadurch",
          "Trotzdem",
          "Stattdessen"
        ],
        why: "Второе предложение следствие первого: <b>dadurch</b>, «из-за этого, благодаря этому»."
      },
      {
        q: "Вставь: «Wir haben uns ___ geeinigt, den Termin zu verschieben.»",
        hint: "sich einigen auf + предложение",
        why: "<b>darauf</b>: предваряет инфинитив с <i>zu</i>."
      },
      {
        q: "Вставь: «Auf diese Frage gehe ich später ___.»",
        hint: "частица от eingehen",
        why: "<b>ein</b>: <i>eingehen auf</i> отделяемый глагол, «остановиться подробнее, ответить на»."
      },
      {
        q: "Дополни план презентации.",
        tr: "Сначала я хотел бы описать проблему. Затем укажу возможные решения и наконец сделаю вывод.",
        why: "<i>Zuerst/Zunächst</i>, <i>Danach/Dann/Anschließend</i>, <i>schließlich/abschließend</i>: связки ведут слушателя за собой."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: [
          "введение",
          "абзац",
          "связь, контекст",
          "структура (текста)"
        ]
      },
      {
        q: "Переведи: «Он настаивает на том, чтобы все участвовали в совещании.» (bestehen auf, die Besprechung)",
        why: "<i>Er besteht darauf, dass alle an der Besprechung teilnehmen</i>: <i>darauf</i> предваряет придаточное; там, где русский употребляет «чтобы» с прошедшим временем, немецкий ставит индикатив."
      },
      {
        tr: "В своём докладе я сначала разберу причины. Кроме того, я хотел бы указать, что уже есть первые решения. В заключение коротко подведу итог.",
        why: "В слове <i>Vortrag</i> ударение падает на <b>Vor</b>; в <i>Ursachen</i> ударение падает на <b>Ur</b>; в <i>zusammen</i> ударение падает на <b>sam</b>."
      },
      {
        tr: "Я хотел бы указать, что срок истекает завтра.",
        why: "В слове <i>hinweisen</i> ударение падает на <b>hin</b>; в <i>Frist</i> буква <b>i</b> краткая; в <i>endet</i> первая <b>e</b> краткая."
      }
    ]
  },
  "lesson:c1-u03-test": {
    theme: "Проверка",
    title: "Тест: Регистры и построение текста",
    objectives: [
      "проверить раздел и повторить werden, функциональные глагольные сочетания и номинальный стиль из разделов 1-3"
    ],
    theory: [
      {
        p: "Двенадцать вопросов по этому разделу и по разделам 1-3. Чтобы пройти, нужно набрать 70%. Не перечитывай уроки во время ответов: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        q: "Вставь: «Er ist Lehrer ___.»",
        hint: "причастие от werden «становиться»",
        why: "<b>geworden</b>: смысловой глагол, с <i>ge-</i>."
      },
      {
        q: "Вставь: «Das neue Gesetz tritt im Mai in ___.»",
        hint: "вступать в силу",
        why: "<b>Kraft</b>: <i>in Kraft treten</i>."
      },
      {
        q: "Дополни объявление: «Die Zahlung ___ per Überweisung.»",
        hint: "происходит",
        why: "<b>erfolgt</b>: типичный глагол Amtsdeutsch."
      },
      {
        q: "Вставь: «Wir müssen noch eine Entscheidung ___.»",
        hint: "принять (решение)",
        why: "<b>treffen</b>: <i>eine Entscheidung treffen</i> (в формальном стиле также <i>fällen</i>)."
      },
      {
        q: "Вставь: «Sie besteht ___, dass wir pünktlich sind.»",
        hint: "коррелят к bestehen auf",
        why: "<b>darauf</b>: предваряет придаточное."
      },
      {
        q: "Вставь: «___ Abschluss der Arbeiten wird die Straße freigegeben.»",
        hint: "предлог: «после»",
        why: "<b>Nach</b>: <i>nach</i> + Dativ (<i>Abschluss</i>) вместо <i>nachdem</i>; <i>der Arbeiten</i> это генитив, зависящий от существительного."
      },
      {
        q: "Коллега ещё не пришёл. Что выражает «Er wird den Zug wohl verpasst haben»?",
        opts: [
          "предположение о прошлом",
          "будущее время",
          "пассив"
        ],
        why: "Futur II со значением <b>предположения</b>: «он, наверное, опоздал на поезд»."
      },
      {
        q: "Какая именная группа соответствует «Um die Kosten zu senken, ...»?",
        opts: [
          "Zur Senkung der Kosten ...",
          "Bei Senkung der Kosten ...",
          "Trotz Senkung der Kosten ..."
        ],
        why: "Цель (<i>um ... zu</i>) передаётся через <b>zu</b> + существительное: <i>zur Senkung der Kosten</i>."
      },
      {
        q: "По телефону коллега говорит: «Das ist halt so.» Какое отношение она выражает?",
        opts: [
          "смирение",
          "восторг",
          "упрёк"
        ],
        why: "<i>halt</i> показывает, что ничего не изменить: <b>смирение</b>."
      },
      {
        q: "В правилах: какое предложение выражает обязанность?",
        opts: [
          "Der Ausweis ist stets mitzuführen.",
          "Der Ausweis lässt sich mitführen.",
          "Der Ausweis ist mitgeführt."
        ],
        why: "<b>sein + zu</b> в правилах выражает обязанность: «удостоверение нужно всегда иметь при себе»."
      },
      {
        q: "Переформулируй в номинальном стиле: «Weil es stark regnete, wurde das Konzert abgesagt.»",
        why: "<i>Wegen des starken Regens wurde das Konzert abgesagt</i>: <i>wegen</i> (или <i>aufgrund</i>) + Genitiv вместо <i>weil</i>."
      },
      {
        tr: "По окончании работ улица будет вновь открыта.",
        why: "В слове <i>Abschluss</i> ударение падает на <b>Ab</b>; в <i>Arbeiten</i> ударение падает на <b>Ar</b>; в <i>freigegeben</i> ударение падает на <b>frei</b>."
      }
    ]
  }
});
