/* ============================================================
   Learner-language text (ru) for data/core/b2-03.js, unit b2-u06.
   Keys point at ids in the neutral layer; arrays merge by index,
   so their length has to match core.
   Checked by scripts/parity.mjs.
   ============================================================ */
LINGUAI.addStrings("ru", {
  "unit:b2-u06": {
    title: "Даже если идёт дождь",
    grammarNote: "Уступительные придаточные с obwohl и obgleich · trotz + Genitiv · trotzdem и dennoch с инверсией · auch wenn и selbst wenn, в том числе с Konjunktiv II · jedoch, allerdings, sondern, vielmehr, hingegen, zwar ... aber"
  },
  "lesson:b2-u06-l1": {
    theme: "Аргументация в дебатах",
    title: "obwohl, obgleich, trotz",
    objectives: [
      "выражать уступку с помощью obwohl и obgleich",
      "использовать trotz с Genitiv",
      "использовать trotzdem и dennoch в главном предложении",
      "выбирать между союзом, предлогом и наречием"
    ],
    theory: [
      {
        h: "Три слова для одной мысли",
        p: "Немецкий выражает уступку тремя разными средствами, и разница кроется в синтаксисе. <strong>obwohl</strong> (более официально: <em>obgleich</em>) — это союз: он открывает придаточное предложение с глаголом в конце. <em>Obwohl es regnet, gehen wir spazieren.</em> <strong>trotz</strong> — предлог с Genitiv, он не соединяется с глаголом: <em>Trotz des Regens gehen wir spazieren.</em> <strong>trotzdem</strong> и <strong>dennoch</strong> — наречия: они стоят в главном предложении, а когда занимают первое место, глагол идёт сразу за ними. <em>Es regnet. Trotzdem gehen wir spazieren.</em>"
      },
      {
        h: "После придаточного — инверсия",
        p: "Когда предложение с <em>obwohl</em> стоит в начале, оно само занимает первое место в главном предложении: сразу за ним идёт личный глагол, потом подлежащее. <em>Obwohl er müde war, <strong>arbeitete er</strong> weiter.</em> Если придаточное стоит в конце, главное предложение имеет обычный порядок слов: <em>Er arbeitete weiter, obwohl er müde war.</em>"
      },
      {
        contrast: "Для русского здесь есть и привычное, и новое. Привычное: <em>хотя</em> и <em>несмотря на то что</em> открывают придаточное (<em>obwohl</em>), <em>несмотря на</em> требует существительного, как <em>trotz</em> (<em>несмотря на дождь</em> = <em>trotz des Regens</em>), а <em>всё же</em> и <em>тем не менее</em> стоят в главном предложении (<em>trotzdem</em>, <em>dennoch</em>). Новое для тебя — падеж и порядок слов: после <em>несмотря на</em> в русском стоит винительный падеж (<em>несмотря на дождь</em>), а после <em>trotz</em> в письменном немецком — Genitiv (<em>des Regens</em>). И в русском порядок свободный (<em>всё же мы идём</em> или <em>мы всё же идём</em>), а в немецком после <em>Trotzdem</em> спрягаемый глагол идёт сразу за ним, на втором месте (<em>Trotzdem gehen wir</em>), а после придаточного с <em>obwohl</em> он открывает главное предложение, перед подлежащим (<em>Obwohl es regnet, gehen wir</em>)."
      },
      {
        trap: "В стандартном письменном языке <em>trotzdem</em> — наречие, а не союз: <em>Trotzdem gehen wir</em>, а не <em>trotzdem wir gehen</em>. Русское «несмотря на то, что» может подтолкнуть к союзу, но это <em>obwohl</em>. А <em>trotz</em> требует Genitiv: <em>trotz des Regens</em>. В устной речи слышно и <em>trotz dem Regen</em>, но в письме используют Genitiv."
      },
      {
        tip: "В сильном склонении Genitiv мужского и среднего рода добавляет <em>-s</em> или <em>-es</em> и к существительному (слабые существительные мужского рода получают <em>-(e)n</em>: <em>trotz des Studenten</em>): <em>trotz des Regens, trotz des schlechten Wetters</em>. В женском роде и во множественном числе в примерах существительное остаётся прежним: <em>trotz der Kälte, trotz der hohen Kosten</em> (у слабых существительных во множественном числе форма зависит от типа склонения). Русское окончание <em>-а</em> родительного падежа тут не поможет: окончание родительного несёт прежде всего артикль (и прилагательное), а у существительного оно зависит от типа склонения (<em>-s</em>, <em>-es</em>, <em>-(e)n</em> или никакого)."
      }
    ],
    grammar: {
      title: "Уступка: союз, предлог, наречие",
      note: "<b>obwohl / obgleich</b> + придаточное с глаголом в конце. <b>trotz</b> + Genitiv, без глагола. <b>trotzdem / dennoch</b> в главном предложении; на первом месте глагол идёт сразу за ними.",
      table: {
        head: ["слово", "что это", "место глагола", "пример"],
        rows: [
          ["obwohl, obgleich", "союз", "в конце придаточного", "obwohl es regnet"],
          ["trotz", "предлог + Genitiv", "без глагола", "trotz des Regens"],
          ["trotzdem, dennoch", "наречие", "сразу за ним, если стоит в начале", "Trotzdem gehen wir."]
        ]
      },
      examples: [
        { tr: "Хотя идёт дождь, мы идём гулять.", note: "obwohl + изъявительное, затем инверсия: gehen wir" },
        { tr: "Мы идём гулять, хотя идёт дождь.", note: "придаточное в конце: главное предложение с обычным порядком слов" },
        { tr: "Идёт дождь. Тем не менее мы идём гулять.", note: "trotzdem на первом месте: gehen wir" },
        { tr: "Несмотря на дождь, мы идём гулять.", note: "trotz + Genitiv: des Regens" },
        { tr: "Хотя расходы выросли, цена остаётся прежней.", note: "obgleich: более официально, чем obwohl" },
        { tr: "Несмотря на высокие расходы, город продолжил проект.", note: "Genitiv множественного числа: der hohen Kosten" }
      ]
    },
    vocab: [
      "возражение, довод против",
      "противоречие",
      "аргумент",
      "дебаты",
      "компромисс",
      "недостаток, минус",
      "хотя, несмотря на то что",
      "несмотря на (+ Genitiv)",
      "тем не менее",
      "всё же, однако",
      "возражать, выдвигать возражение",
      "возражать, противоречить (+ Dativ)"
    ],
    exercises: [
      {
        q: "Какое предложение верно?",
        opts: [
          "Obwohl es regnet, gehen wir spazieren.",
          "Obwohl es regnet, wir gehen spazieren.",
          "Obwohl regnet es, gehen wir spazieren."
        ],
        why: "С <i>obwohl</i> глагол уходит в конец придаточного (<i>es regnet</i>), а следующее за ним главное предложение начинается с глагола: <b>gehen wir</b>."
      },
      {
        q: "Какая форма верна в письменном тексте?",
        opts: [
          "trotz des Regens",
          "trotz der Regen",
          "trotz des Regen"
        ],
        why: "<i>trotz</i> требует Genitiv: <i>der Regen</i> превращается в <b>des Regens</b>, с <i>-s</i> и у существительного."
      },
      {
        q: "Какое предложение верно?",
        opts: [
          "Es regnet. Trotzdem gehen wir spazieren.",
          "Es regnet. Trotzdem wir gehen spazieren.",
          "Es regnet. Trotzdem wir spazieren gehen."
        ],
        why: "<i>trotzdem</i> — наречие: на первом месте сразу за ним идёт личный глагол, <b>gehen wir</b>."
      },
      {
        q: "Заполни пропуск: «___ sie krank war, ging sie zur Arbeit.»",
        hint: "уступительный союз, глагол в конце",
        why: "<b>Obwohl</b> (или <i>obgleich</i>, <i>obschon</i>): открывает придаточное с глаголом <i>war</i> в конце."
      },
      {
        q: "Заполни пропуск: «Trotz ___ schlechten Wetters fand das Konzert statt.»",
        hint: "Genitiv среднего рода",
        why: "<b>des</b>: <i>trotz</i> требует Genitiv, а <i>das Wetter</i> превращается в <i>des schlechten Wetters</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Погода была плохая. Тем не менее концерт состоялся.",
        why: "<i>Trotzdem</i> (или <i>Dennoch</i>) на первом месте, затем глагол <i>fand</i>; приставка от <i>stattfinden</i> уходит в конец: <i>fand ... statt</i>."
      },
      {
        q: "Соотнеси каждое слово с его значением.",
        pairs: [
          "возражение, довод против",
          "противоречие",
          "компромисс",
          "недостаток, минус"
        ]
      },
      {
        q: "Расставь слова в правильном порядке.",
        tr: "Несмотря на высокие расходы, город продолжил проект.",
        why: "<i>Trotz der hohen Kosten hat die Stadt das Projekt fortgesetzt.</i> Оборот с <i>trotz</i> занимает первое место, затем глагол <i>hat</i>, причастие в конце."
      },
      {
        q: "Переведи: «Хотя он устал, он продолжал работать.» (weiterarbeiten)",
        why: "<i>Obwohl er müde war, hat er weitergearbeitet</i> (или <i>arbeitete er weiter</i>): после предложения с <i>obwohl</i> глагол стоит перед подлежащим. Придаточное в конце тоже верно."
      },
      {
        tr: "Хотя аренда в городе сильно подорожала, многие молодые люди хотят там жить. Несмотря на высокие цены, спрос велик.",
        why: "В <i>gestiegen</i> <b>ie</b> долгое; в <i>Nachfrage</i> ударение падает на <b>Nach</b>; в <i>Leute</i> <b>eu</b> звучит как [ɔʏ]."
      },
      {
        tr: "Несмотря на дождь, на демонстрацию пришло много людей.",
        why: "В <i>Regens</i> <b>e</b> первого слога долгое; в <i>Demonstration</i> ударение падает на последний слог, <b>tion</b> [tsi̯oːn]."
      }
    ]
  },
  "lesson:b2-u06-l2": {
    theme: "Условия и позиции",
    title: "auch wenn, selbst wenn",
    objectives: [
      "выражать уступку по отношению к возможной ситуации с помощью auch wenn",
      "усиливать её с помощью selbst wenn",
      "сочетать уступку с нереальной гипотезой в Konjunktiv II",
      "различать obwohl и auch wenn"
    ],
    theory: [
      {
        h: "Факт или возможная ситуация",
        p: "<strong>obwohl</strong> говорит о факте: <em>Obwohl es regnet</em> — дождь действительно идёт. <strong>auch wenn</strong> подходит и к факту, и к ситуации лишь возможной: <em>Auch wenn es morgen regnet, fahren wir los</em> — может, будет дождь, а может, и нет. <strong>selbst wenn</strong> сильнее: «даже если». Как и после <em>obwohl</em>, следующее главное предложение начинается с глагола: <em>Auch wenn du recht hast, <strong>solltest du</strong> höflich bleiben.</em>"
      },
      {
        h: "С нереальной гипотезой",
        p: "Если ситуация нереальна, как в этом образце, в обоих предложениях стоит <strong>Konjunktiv II</strong>: <em>Selbst wenn ich Zeit hätte, würde ich nicht mitkommen.</em> В прошедшем: <em>Selbst wenn sie gewonnen hätte, wäre sie nicht zufrieden gewesen.</em> Близкая конструкция — <strong>wie ... auch</strong>, «как бы ни»: <em>Wie schwer es auch sein mag, wir schaffen das.</em> Здесь главное предложение обычно сохраняет свой порядок слов: <em>wir schaffen</em>."
      },
      {
        contrast: "В русском это различие передаётся иначе: <em>даже если</em> для возможной ситуации (<em>auch wenn</em>, <em>selbst wenn</em>) и <em>даже если бы</em> для нереальной, причём нереальность показывает частица <em>бы</em>: <em>Даже если бы у меня было время, я бы не пошёл</em>. В немецком для этой конструкции нет обязательного отдельного аналога <em>бы</em> (самостоятельные частицы вроде <em>doch</em>, <em>ja</em> есть, но другого рода): нереальность несёт сама форма глагола, Konjunktiv II, и в наших примерах она стоит в обоих предложениях: <em>Selbst wenn ich Zeit hätte, würde ich nicht mitkommen</em> (при другом смысле главного предложения возможны и иные сочетания). Русское <em>бы</em> — частица, которая присоединяется к разным словам, а в немецком нереальность передают сами формы <em>hätte</em> и <em>würde</em>. Ещё одна разница: русское <em>даже если</em> (<em>auch wenn</em>, <em>selbst wenn</em>) отличается от <em>хотя</em>, которое вводит факт (<em>obwohl</em>); в немецком эти пары легко спутать."
      },
      {
        trap: "<em>selbst</em> здесь не значит «сам»: <em>selbst wenn</em> — это «даже если». И после придаточного не возвращайся к русскому порядку слов: <em>Auch wenn es regnet, gehen wir</em>, а не <em>Auch wenn es regnet, wir gehen</em>."
      },
      {
        tip: "Если по-русски ты говоришь «даже если» или «даже если бы», в немецком подходит <em>auch wenn</em> или <em>selbst wenn</em>; если ты говоришь «хотя» о том, что является фактом, сначала подумай об <em>obwohl</em>."
      }
    ],
    grammar: {
      title: "auch wenn, selbst wenn и нереальная гипотеза",
      note: "<b>obwohl</b>: факт. <b>auch wenn</b>: факт или возможная ситуация. <b>selbst wenn</b>: «даже если». Нереальная гипотеза, как в примере: <b>Konjunktiv II</b> в обоих предложениях.",
      table: {
        head: ["предложение", "что выражает"],
        rows: [
          ["Obwohl es regnet, gehen wir spazieren.", "факт: дождь действительно идёт"],
          ["Auch wenn es morgen regnet, fahren wir los.", "возможная ситуация"],
          ["Selbst wenn ich Zeit hätte, würde ich nicht mitkommen.", "нереальная гипотеза, Konjunktiv II"],
          ["Wie schwer es auch sein mag, wir schaffen das.", "«как бы ни»: главное предложение обычно без инверсии"]
        ]
      },
      examples: [
        { tr: "Даже если идёт дождь, мы идём гулять.", note: "auch wenn: факт или возможность" },
        { tr: "Даже если бы у меня было время, я бы не пошёл.", note: "нереальное: hätte ... würde" },
        { tr: "Даже если ты прав, тебе следует оставаться вежливым.", note: "после придаточного: solltest du" },
        { tr: "Мы уезжаем завтра, даже если погода будет плохой.", note: "selbst wenn: даже если" },
        { tr: "Как бы трудно это ни было, мы справимся.", note: "wie ... auch: главное предложение остаётся wir schaffen" },
        { tr: "Даже если бы она выиграла, она не была бы довольна.", note: "нереальное в прошлом: hätte ... gewonnen, wäre ... gewesen" }
      ]
    },
    vocab: [
      "условие",
      "предпосылка, требование",
      "риск",
      "решение",
      "точка зрения, позиция",
      "большинство",
      "даже если, пусть",
      "даже если, даже если бы",
      "даже",
      "признавать (ся)",
      "уступать",
      "настаивать (auf + Dativ: на)"
    ],
    exercises: [
      {
        q: "Какое предложение верно?",
        opts: [
          "Auch wenn es regnet, gehen wir spazieren.",
          "Auch wenn es regnet, wir gehen spazieren.",
          "Auch wenn regnet es, gehen wir spazieren."
        ],
        why: "Глагол в конце придаточного (<i>es regnet</i>), затем главное предложение начинается с глагола: <b>gehen wir</b>."
      },
      {
        q: "Какое предложение правильно выражает нереальную гипотезу (и условие, и следствие нереальны)?",
        opts: [
          "Selbst wenn ich Zeit hätte, würde ich nicht mitkommen.",
          "Selbst wenn ich Zeit habe, würde ich nicht mitkommen.",
          "Selbst wenn hätte ich Zeit, würde ich nicht mitkommen."
        ],
        why: "Нереальное: Konjunktiv II в обоих предложениях, <b>hätte ... würde</b>. Во втором смешаны изъявительное наклонение и Konjunktiv, в третьем глагол не ушёл в конец."
      },
      {
        q: "Ты ещё не знаешь, будет ли завтра дождь. Какое предложение подходит?",
        opts: [
          "Auch wenn es morgen regnet, fahren wir los.",
          "Obwohl es morgen regnet, fahren wir los.",
          "Trotz es morgen regnet, fahren wir los."
        ],
        why: "<b>auch wenn</b> подходит для лишь возможной ситуации; <i>obwohl</i> подаёт дождь как достоверный факт. <i>trotz</i> — предлог и не открывает придаточное."
      },
      {
        q: "Заполни пропуск: «___ wenn du recht hast, solltest du höflich bleiben.»",
        hint: "auch или selbst",
        why: "<b>Auch</b> или <b>Selbst</b>: <i>auch wenn</i> «даже если», <i>selbst wenn</i> более сильное «даже если»."
      },
      {
        q: "Заполни пропуск: «Selbst wenn ich das Geld hätte, ___ ich das Auto nicht kaufen.»",
        hint: "Konjunktiv II от werden, ich",
        why: "<b>würde</b>: в нереальной гипотезе и главное предложение переходит в Konjunktiv II, <i>würde ... kaufen</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Мы уезжаем завтра, даже если погода плохая.",
        why: "<i>Wir fahren morgen los, auch wenn das Wetter schlecht ist</i> (или <i>selbst wenn</i>): глагол <i>ist</i> уходит в конец придаточного."
      },
      {
        q: "Какие предложения верны?",
        opts: [
          "Auch wenn es spät ist, rufe ich dich an.",
          "Selbst wenn er fragt, sage ich nichts.",
          "Auch wenn es spät ist, ich rufe dich an.",
          "Selbst wenn fragt er, sage ich nichts."
        ],
        why: "Первые два. В третьем после придаточного глагол не стоит на первом месте, в четвёртом глагол не ушёл в конец придаточного."
      },
      {
        q: "Расставь слова в правильном порядке.",
        tr: "Даже если бы у меня было время, я бы не пошёл с вами.",
        why: "<i>Selbst wenn ich Zeit hätte, würde ich nicht mitkommen.</i> <i>hätte</i> замыкает придаточное, <i>würde</i> открывает главное, инфинитив <i>mitkommen</i> уходит в конец."
      },
      {
        q: "Переведи: «Даже если (он) прав, ему не следует кричать.» (schreien)",
        why: "<i>Auch wenn er recht hat, sollte er nicht schreien</i> (также <i>selbst wenn</i> или <i>Recht</i> с большой буквы): после придаточного глагол <i>sollte</i> стоит в начале."
      },
      {
        tr: "Хотя большинство было против, бургомистр придерживался своего плана. Даже если будут протесты, он не хочет уступать.",
        why: "В <i>Mehrheit</i> <b>e</b> долгое, а <b>h</b> в <i>-heit</i> произносится [h]; в <i>festgehalten</i> ударение падает на <b>fest</b>; в <i>Proteste</i> на <b>tes</b>."
      },
      {
        tr: "Даже если бы у меня было больше денег, я бы всё равно продолжал здесь жить.",
        why: "В <i>hätte</i> <b>ä</b> краткое; в <i>würde</i> <b>ü</b> краткое; в <i>wohnen</i> <b>o</b> долгое, а <b>h</b> не читается."
      }
    ]
  },
  "lesson:b2-u06-l3": {
    theme: "Исправление и уточнение",
    title: "jedoch, allerdings, sondern, vielmehr",
    objectives: [
      "противопоставлять две мысли с помощью jedoch и hingegen",
      "сужать утверждение с помощью allerdings и zwar ... aber",
      "исправлять утверждение с помощью sondern и vielmehr",
      "узнавать союзы, типичные для письменного языка"
    ],
    theory: [
      {
        h: "Противопоставление и ограничение",
        p: "<strong>jedoch</strong> («однако») типично для письменного языка: оно ведёт себя как наречие и может стоять на первом месте, с глаголом сразу за ним, или внутри предложения. <em>Der Vorschlag klingt gut. Er ist jedoch zu teuer.</em> <strong>allerdings</strong> («правда, впрочем») сужает только что сказанное: <em>Die Wohnung ist schön, allerdings ziemlich laut.</em> <strong>hingegen</strong> («напротив, в отличие от этого») противопоставляет два элемента или две ситуации: <em>Ich trinke Kaffee, meine Frau hingegen trinkt Tee.</em> <strong>zwar ... aber</strong> сначала признаёт, потом возражает: <em>Das Auto ist zwar alt, aber es fährt gut.</em>"
      },
      {
        h: "Исправление",
        p: "<strong>sondern</strong> следует за отрицанием (<em>nicht</em>, <em>kein</em>) и ставит верный элемент на место отрицаемого: <em>Das Problem ist nicht das Geld, sondern die Zeit.</em> Встречается и в <em>nicht nur ... sondern auch</em>: <em>Er ist nicht nur Arzt, sondern auch Musiker.</em> <strong>vielmehr</strong> («скорее, напротив») исправляет сильнее, часто в новом предложении: <em>Das war kein Zufall. Vielmehr hatte er alles geplant.</em>"
      },
      {
        contrast: "Русскому здесь проще и сложнее одновременно. Проще: <em>а</em> после отрицания исправляет (<em>не сегодня, а завтра</em> = <em>nicht heute, sondern morgen</em>), а <em>не только ..., но и</em> — это <em>nicht nur ... sondern auch</em>. Сложнее: русские <em>но</em> и <em>а</em> в разговорной речи часто смешиваются, а в немецком нет: <em>aber</em> добавляет оговорку (<em>он небогат, но счастлив</em> = <em>Er ist nicht reich, aber er ist glücklich</em>), а <em>sondern</em> ставит верный элемент на место отрицаемого. Выбор определяется логической связью, а не русским союзом: если обе части остаются верными, это <em>aber</em>; если вторая часть заменяет первую, это <em>sondern</em>. Русские <em>однако</em> и <em>впрочем</em> можно поставить довольно свободно, а <em>jedoch</em> и <em>allerdings</em> на первом месте требуют глагол сразу за собой."
      },
      {
        trap: "<em>sondern</em> вводит поправку после отрицания (<em>Er kommt nicht heute, sondern morgen</em>); в <em>nicht nur ..., sondern auch</em> оно, наоборот, добавляет второй элемент. Если первое утверждение остаётся верным, а ты добавляешь ограничение, нужно <em>aber</em> или <em>allerdings</em>: <em>Das Essen war gut, aber teuer.</em> Перед <em>sondern</em> в немецком всегда есть запятая, как и перед русским <em>а</em>, но выбирать между ними нужно по смыслу."
      },
      {
        tip: "<em>allerdings</em> бывает и усиленным ответом, «ещё бы»: <em>Hat es dir gefallen? – Allerdings!</em>"
      }
    ],
    grammar: {
      title: "Союзы для противопоставления, ограничения и исправления",
      note: "<b>jedoch</b>, <b>allerdings</b>, <b>hingegen</b>, <b>vielmehr</b> ведут себя как наречия: на первом месте глагол идёт сразу за ними. <b>sondern</b> после отрицания, чтобы исправить, и в <i>nicht nur ... sondern auch</i>.",
      table: {
        head: ["союз", "значение", "употребление"],
        rows: [
          ["jedoch", "однако", "письменный язык; на первом месте или внутри предложения"],
          ["allerdings", "правда, впрочем (оговорка)", "сужает только что сказанное"],
          ["hingegen", "напротив, в отличие от этого", "противопоставляет два элемента или ситуации"],
          ["zwar ... aber", "правда, ..., но", "признаёт, затем возражает"],
          ["sondern", "а, но (после отрицания)", "после nicht или kein, исправляет"],
          ["vielmehr", "скорее, вернее", "исправляет сильнее, часто в новом предложении"]
        ]
      },
      examples: [
        { tr: "Предложение звучит хорошо. Однако оно слишком дорогое.", note: "jedoch внутри предложения" },
        { tr: "Квартира красивая, правда, довольно шумная.", note: "allerdings: сужает" },
        { tr: "Проблема не в деньгах, а во времени.", note: "nicht ..., sondern: поправка" },
        { tr: "Он не только врач, но и музыкант.", note: "nicht nur ... sondern auch" },
        { tr: "Это не было случайностью. Напротив, он всё спланировал.", note: "vielmehr на первом месте: hatte er" },
        { tr: "Я пью кофе, а моя жена, напротив, пьёт чай.", note: "hingegen: противопоставление двух элементов" }
      ]
    },
    vocab: [
      "тезис",
      "утверждение",
      "доказательство, подтверждение",
      "вывод",
      "противоположность, контраст (im Gegensatz zu: в противоположность)",
      "ограничение, оговорка",
      "однако",
      "правда, впрочем (оговорка)",
      "а, но (после отрицания)",
      "скорее, вернее",
      "напротив, в отличие от этого",
      "правда (zwar ... aber)"
    ],
    exercises: [
      {
        q: "Заполни пропуск: «Er kommt nicht heute, ___ morgen.»",
        opts: [
          "sondern",
          "denn",
          "obwohl"
        ],
        why: "После отрицания <b>sondern</b> ставит верную информацию на место отрицаемой: не сегодня, а завтра. <i>denn</i> вводит причину, <i>obwohl</i> — придаточное с глаголом в конце."
      },
      {
        q: "Заполни пропуск: «Das Essen war gut, ___ etwas teuer.»",
        opts: [
          "allerdings",
          "sondern",
          "vielmehr"
        ],
        why: "<b>allerdings</b> сужает утверждение, которое остаётся верным. <i>sondern</i> и <i>vielmehr</i> исправляют, а здесь исправлять нечего."
      },
      {
        q: "Заполни пропуск: «Sie spricht nicht nur Deutsch, ___ auch Japanisch.»",
        opts: [
          "sondern",
          "denn",
          "vielmehr"
        ],
        why: "<i>nicht nur ... <b>sondern</b> auch</i> соответствует «не только ..., но и»."
      },
      {
        q: "Заполни пропуск: «Er ist nicht krank, ___ nur müde.»",
        hint: "поправка после отрицания",
        why: "<b>sondern</b>: он не болен, а просто устал."
      },
      {
        q: "Заполни пропуск: «Das Auto ist ___ alt, aber es fährt gut.»",
        hint: "правда ..., но",
        why: "<b>zwar</b> ... <i>aber</i>: ты признаёшь, что она старая, а потом добавляешь оговорку."
      },
      {
        q: "Дополни предложение.",
        tr: "Это не было случайностью. Напротив, он всё спланировал.",
        why: "<i>Vielmehr hatte er alles geplant</i>: <i>vielmehr</i> на первом месте, затем глагол <i>hatte</i>, причастие <i>geplant</i> в конце."
      },
      {
        q: "Соотнеси каждый союз с его значением.",
        pairs: [
          "однако",
          "правда, впрочем (оговорка)",
          "скорее, вернее",
          "напротив, в отличие от этого"
        ]
      },
      {
        q: "Расставь слова в правильном порядке.",
        tr: "Я пью кофе, а моя жена, напротив, пьёт чай.",
        why: "<i>Ich trinke Kaffee, meine Frau hingegen trinkt Tee</i>: <i>hingegen</i> после подлежащего; может стоять и после глагола, <i>meine Frau trinkt hingegen Tee</i>."
      },
      {
        q: "Переведи: «Проблема не в деньгах, а во времени.»",
        why: "<i>Das Problem ist nicht das Geld, sondern die Zeit</i>: после отрицания поправка требует <i>sondern</i>, а не <i>aber</i>."
      },
      {
        tr: "Исследование хотя и показывает прогресс, но результаты пока не окончательны. Проблема не в технике, а в нехватке денег.",
        why: "В <i>Fortschritte</i> ударение падает на <b>Fort</b>; в <i>Ergebnisse</i> на <b>geb</b>; в <i>Technik</i> <b>ch</b> звучит как [ç]."
      },
      {
        tr: "Дело не в деньгах, скорее в уважении.",
        why: "В <i>vielmehr</i> ударение падает на <b>mehr</b>; в <i>Respekt</i> на <b>spekt</b>; в <i>geht</i> <b>h</b> не читается."
      }
    ]
  },
  "lesson:b2-u06-test": {
    theme: "Контрольная",
    title: "Тест: Даже если идёт дождь",
    objectives: [
      "проверить уступительные предложения и союзы, а также повторить Konjunktiv II, Konjunktiv I и пассив уровня B2"
    ],
    theory: [
      {
        p: "Двенадцать вопросов по теме и по всему уровню B2. Порог — 70%. Не заглядывай в уроки, пока отвечаешь: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        q: "Заполни пропуск: «___ des Regens fand das Fest statt.»",
        hint: "уступительный предлог + Genitiv",
        why: "<b>Trotz</b>: уступительный предлог с Genitiv <i>des Regens</i>."
      },
      {
        q: "Заполни пропуск: «Wenn ich mehr Zeit gehabt ___, wäre ich gekommen.»",
        hint: "Konjunktiv II от haben, ich",
        why: "<b>hätte</b>: нереальная гипотеза в прошлом, <i>hätte ... gehabt</i>."
      },
      {
        q: "Заполни пропуск в газетном стиле: «Sie erklärte, sie ___ das Problem nicht gekannt.»",
        hint: "Konjunktiv I от haben, sie (она)",
        why: "<b>habe</b>: косвенная речь в прошедшем времени, <i>habe ... gekannt</i>."
      },
      {
        q: "Заполни пропуск в пассиве, в Präteritum: «Die Brücke ___ im Jahr 1900 gebaut.»",
        hint: "Präteritum от werden, третье лицо единственного числа",
        why: "<b>wurde</b>: пассив с <i>werden</i> + причастие, <i>wurde ... gebaut</i>."
      },
      {
        q: "Продолжи: «Obwohl er krank war, ...»",
        opts: [
          "ging er zur Arbeit.",
          "er ging zur Arbeit.",
          "ging zur Arbeit er."
        ],
        why: "После придаточного главное предложение начинается с глагола: <b>ging er</b>."
      },
      {
        q: "Какое предложение верно?",
        opts: [
          "Das Formular muss heute ausgefüllt werden.",
          "Das Formular muss heute ausgefüllt worden.",
          "Das Formular muss heute ausfüllen werden."
        ],
        why: "Пассив с модальным глаголом: модальный + причастие + <b>werden</b>. <i>worden</i> встречается в сложных временах, а не после модального глагола в настоящем времени."
      },
      {
        q: "Заполни пропуск: «Er tut so, als ob er nichts ___.»",
        opts: [
          "wüsste",
          "gewusst",
          "wissen"
        ],
        why: "В нереальных сравнениях с <i>als ob</i> обычно используют Konjunktiv II: из этих вариантов верно только <b>wüsste</b>."
      },
      {
        q: "Какие предложения верны?",
        opts: [
          "Auch wenn es regnet, gehen wir spazieren.",
          "Trotz des Regens gehen wir spazieren.",
          "Obwohl es regnet, wir gehen spazieren.",
          "Trotz es regnet, gehen wir spazieren."
        ],
        why: "Первые два. В третьем после придаточного глагол не стоит на первом месте; в четвёртом <i>trotz</i> употреблён как союз, а это предлог."
      },
      {
        q: "Дополни предложение.",
        tr: "Даже если бы у меня было время, я бы не пошёл с вами.",
        why: "<i>Selbst wenn ich Zeit hätte, würde ich nicht mitkommen</i>: Konjunktiv II в обоих предложениях."
      },
      {
        q: "Переведи: «Несмотря на дорожное движение, мы приехали вовремя.» (der Verkehr)",
        why: "<i>Trotz des Verkehrs sind wir pünktlich angekommen</i>: <i>trotz</i> + Genitiv, как русское «несмотря на движение»; верны также <i>kamen wir ... an</i> и вариант с <i>wir</i> в начале."
      },
      {
        tr: "Хотя правительство обещало новые законы, долгое время ничего не менялось. Критики говорили, что граждан не восприняли всерьёз.",
        why: "В <i>Regierung</i> ударение падает на <b>gie</b>; в <i>versprochen</i> <b>v</b> звучит как [f]; в <i>Kritiker</i> ударение падает на <b>Kri</b>."
      },
      {
        tr: "Даже если расходы высоки, проект следует продолжить.",
        why: "В <i>Kosten</i> <b>o</b> краткое; в <i>Projekt</i> ударение падает на <b>jekt</b>; в <i>fortgesetzt</i> на <b>fort</b>."
      }
    ]
  }
});
