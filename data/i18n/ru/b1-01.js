/* ============================================================
   Strings in the student's language (ru) for data/core/b1-01.js.
   Keys refer to ids in the neutral layer; arrays join by index, so
   their length must match core. Checked by scripts/parity.mjs.
   ============================================================ */
LINGUAI.addStrings("ru", {
  "unit:b1-u01": {
    title: "Если бы я был тобой",
    grammarNote: "Konjunktiv II в настоящем (wäre, hätte, würde + инфинитив, модальные глаголы) · реальное и нереальное условие · Ich finde, dass ... и Meiner Meinung nach ... · obwohl и trotzdem"
  },
  "lesson:b1-u01-l1": {
    theme: "Желания и советы",
    title: "Был бы, имел бы, сделал бы",
    objectives: [
      "выразить желание или предположение с помощью wäre и hätte",
      "использовать würde + инфинитив, который у большинства глаголов заменяет собственную форму",
      "дать совет с помощью An deiner Stelle würde ich ...",
      "делать предложения и просьбы с könnte"
    ],
    theory: [
      {
        h: "Konjunktiv II у sein и haben",
        p: "<strong>Konjunktiv II</strong> нужен для желаний, предположений, просьб и советов. У <em>sein</em> и <em>haben</em> он строится от Präteritum (<em>war, hatte</em>): появляется <strong>Umlaut</strong> и окончания <em>-e, -st, -e, -en, -t, -en</em> (у <em>haben</em>: <em>-e, -est, -e, -en, -et, -en</em>): <em>ich wäre, du wärst, wir wären</em> и <em>ich hätte, du hättest, wir hätten</em>. <em>Ich wäre gern Ärztin</em> (я хотела бы быть врачом), <em>Wir hätten gern mehr Zeit</em> (нам хотелось бы иметь больше времени). Это не прошедшее время: форма говорит о том, чего желают, что воображают или что возможно сейчас или позже."
      },
      {
        h: "würde + инфинитив",
        p: "У почти всех остальных глаголов употребляется <strong>würde</strong> + <strong>инфинитив в конце</strong>: <em>Ich würde gern im Ausland arbeiten. Wir würden gern am Meer wohnen.</em> <em>Würde</em> спрягается так: <em>ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden</em>. Есть собственная форма и у некоторых модальных глаголов: <em>ich könnte</em> (я мог бы), <em>ich müsste</em> (мне пришлось бы). Совет часто дают так: <em>An deiner Stelle würde ich umziehen</em> (на твоём месте я переехал бы)."
      },
      {
        contrast: "В русском сослагательное наклонение строится одной частицей <em>бы</em> и формой прошедшего времени: <em>я был бы, я пошёл бы, я сделал бы</em>. Для любого глагола работает один и тот же приём. В немецком такой частицы нет, а приёмов два. У нескольких частотных глаголов (<em>wäre, hätte, könnte, müsste</em>) есть собственная форма с Umlaut. У остальных почти всегда ставится <em>würde</em> + инфинитив в конце: <em>я пошёл бы</em> передаётся как <em>ich würde gehen</em>, <em>я сделал бы</em> как <em>ich würde machen</em>. Так что <em>würde</em> можно считать немецким <em>бы</em>, только оно спрягается и в главном предложении стоит на втором месте. Время у русского <em>бы</em> определяется контекстом: «Если бы я знал вчера, я бы пришёл» относится к прошлому с той же формой, что и «Если бы я знал сейчас». В немецком простые формы вроде <em>wäre</em> и <em>würde gehen</em> обычно относятся к настоящему или будущему, хотя похожи на прошедшее (<em>war</em> → <em>wäre</em>), а для прошлого нужна составная форма, например <em>wäre gegangen</em>. <em>Ich wäre</em> значит «я был бы», а не «я был»."
      },
      {
        trap: "Не путай <em>würde</em> и <em>wurde</em>: <em>wurde</em> (без Umlaut) это Präteritum от <em>werden</em> («стал»), а <em>würde</em> (с Umlaut) это условная форма. Одна буква меняет смысл, и различие слышно: <em>ü</em> это звук <strong>и</strong>, произнесённый с губами, округлёнными как для <strong>у</strong>. Русская <em>ю</em> здесь не подходит: она смягчает предыдущую согласную и даёт [у], а <em>ü</em> это один гласный звук без смягчения. В твоём произношении <em>würde</em> легко превращается в «вюрде» или сливается с <em>wurde</em>. С <em>sein</em> и <em>haben</em> обычно берут <em>wäre</em> и <em>hätte</em>, а не «würde sein» и «würde haben»: <em>Das wäre schön</em> встречается чаще всего, «Das würde schön sein» правильно, но тяжеловато."
      },
      {
        tip: "Чтобы дать совет вежливо, используй <em>An deiner Stelle würde ich ...</em> вместо повелительного наклонения: так звучит мягче. А для желания: <em>Ich hätte gern</em> + дополнение (<em>Ich hätte gern mehr Zeit</em>), <em>Ich wäre gern</em> + прилагательное или название профессии (<em>Ich wäre gern glücklich, Ich wäre gern Pilot</em>). По-русски это «мне хотелось бы» или «я хотел бы», а в немецком хватает <em>gern</em> и Konjunktiv II."
      }
    ],
    grammar: {
      title: "Konjunktiv II: wäre, hätte, würde",
      note: "<b>wäre</b> и <b>hätte</b> для sein и haben, <b>könnte</b> и <b>müsste</b> для модальных глаголов, <b>würde</b> + инфинитив в конце почти для всех остальных.",
      table: {
        head: ["глагол", "ich", "du", "wir"],
        rows: [
          ["sein", "wäre", "wärst", "wären"],
          ["haben", "hätte", "hättest", "hätten"],
          ["werden (würde + инфинитив)", "würde", "würdest", "würden"],
          ["können", "könnte", "könntest", "könnten"]
        ]
      },
      examples: [
        { tr: "Я хотела бы быть врачом.", note: "wäre + gern: желание" },
        { tr: "Нам хотелось бы иметь больше времени.", note: "hätte + gern: желание" },
        { tr: "На твоём месте я переехал бы.", note: "An deiner Stelle: würde + инфинитив в конце" },
        { tr: "Я мог бы помочь тебе завтра.", note: "könnte: собственная форма модального глагола" },
        { tr: "Это была бы хорошая идея.", note: "wäre вместо «würde sein»" },
        { tr: "Я хотел бы работать за границей.", note: "würde + gern + инфинитив в конце" }
      ]
    },
    vocab: [
      "желание",
      "совет",
      "идея",
      "заграница (im Ausland: за границей)",
      "работа мечты",
      "поездка, путешествие",
      "море",
      "свобода",
      "желать (sich etwas wünschen: желать для себя)",
      "мечтать",
      "предлагать",
      "возможный"
    ],
    exercises: [
      {
        tr: "Konjunktiv II от sein, все лица.",
        why: "<i>Wäre, wärst, wäre, wären, wärt, wären</i>: от Präteritum <i>war</i> с Umlaut и окончаниями Konjunktiv II. Первое и третье лицо единственного числа совпадают."
      },
      {
        tr: "Konjunktiv II от haben, все лица.",
        why: "<i>Hätte, hättest, hätte, hätten, hättet, hätten</i>: от Präteritum <i>hatte</i> с Umlaut."
      },
      {
        tr: "Konjunktiv II от werden, все лица (форма, которая служит вспомогательным глаголом).",
        why: "<i>Würde, würdest, würde, würden, würdet, würden</i>: это вспомогательный глагол условного наклонения, за ним в конце стоит инфинитив."
      },
      {
        q: "Как сказать «Я хотел бы быть врачом»?",
        opts: [
          "Ich wäre gern Arzt.",
          "Ich war gern Arzt.",
          "Ich werde gern Arzt."
        ],
        why: "Желание требует Konjunktiv II: <b>wäre</b>. <i>War</i> это Präteritum (был), а <i>werde</i> это будущее время или «становлюсь»."
      },
      {
        q: "Какое предложение значит «На твоём месте я переехал бы»?",
        opts: [
          "An deiner Stelle würde ich umziehen.",
          "An deiner Stelle werde ich umziehen.",
          "An deiner Stelle wurde ich umziehen."
        ],
        why: "<b>würde</b> (с Umlaut) это условная форма. <i>Werde</i> это будущее («я переселюсь»), а <i>wurde</i> это Präteritum от <i>werden</i>, смысл совсем другой."
      },
      {
        q: "Вставь Konjunktiv II от haben: «Ich ___ gern ein Haus am Meer.» (хотел бы иметь)",
        hint: "Konjunktiv II от haben, ich",
        why: "<b>Hätte</b>: <i>Ich hätte gern ein Haus am Meer</i> выражает желание, на <i>ä</i> стоит Umlaut."
      },
      {
        q: "Вставь Konjunktiv II от sein: «Das ___ eine gute Idee.» (было бы)",
        hint: "Konjunktiv II от sein",
        why: "<b>Wäre</b>: с <i>sein</i> предпочитают собственную форму, а не «würde sein»."
      },
      {
        q: "Заверши предложение (в первом пропуске используй würde).",
        tr: "Я хотел бы работать за границей.",
        why: "<i>Ich würde gern im Ausland arbeiten</i>: <i>würde</i> на втором месте, инфинитив <i>arbeiten</i> в конце."
      },
      {
        q: "Переведи: «На твоём месте я пошёл бы к врачу.» (используй würde)",
        why: "<i>An deiner Stelle würde ich zum Arzt gehen</i>: <i>würde</i> на втором месте, <i>gehen</i> в конце. Можно и так: <i>Ich würde an deiner Stelle zum Arzt gehen</i>."
      },
      {
        tr: "Я хотел бы быть пилотом и работать за границей. Это была бы работа моей мечты.",
        why: "В <i>würde</i> звук <b>ü</b> округлённый (губы как для <i>у</i>, язык как для <i>и</i>); в <i>Ausland</i> сочетание <b>au</b> читается [aʊ]; в <i>Traumberuf</i> <b>au</b> читается так же."
      },
      {
        tr: "На твоём месте я съездил бы в путешествие. Это была бы хорошая идея.",
        why: "В <i>Reise</i> сочетание <b>ei</b> читается [aɪ]; в <i>wäre</i> буква <b>w</b> читается [v], как русская «в»; <i>Stelle</i> начинается с <b>st</b> = [ʃt]."
      }
    ]
  },
  "lesson:b1-u01-l2": {
    theme: "Если бы я мог ...",
    title: "Если бы у меня было время, ...",
    objectives: [
      "сформулировать нереальное предположение о настоящем с помощью wenn + Konjunktiv II",
      "отличать реальное условие (wenn + презенс) от нереального",
      "ставить глагол в конец после wenn и на первое место в главной части, которая следует за ним",
      "дать совет с помощью Wenn ich du wäre, ..."
    ],
    theory: [
      {
        h: "Реальное и нереальное условие",
        p: "С <strong>wenn</strong> говорят «если». Если условие <strong>возможно</strong> или обычно, в немецком обычно в обеих частях стоит <strong>презенс</strong>: <em>Wenn es morgen regnet, bleiben wir zu Hause. Wenn du Hunger hast, kannst du etwas essen.</em> Если условие <strong>нереально</strong> или маловероятно (сейчас это неправда или это воображаемое предположение), употребляется <strong>Konjunktiv II</strong>: <em>Wenn ich Zeit hätte, würde ich mehr reisen. Wenn ich reich wäre, würde ich ein Haus kaufen.</em>"
      },
      {
        h: "Где стоит глагол",
        p: "После <em>wenn</em> спрягаемый глагол уходит <strong>в конец</strong> придаточной, а запятая отделяет её от главной. Если предложение с <em>wenn</em> стоит первым, главная часть <strong>начинается с глагола</strong>: <em>Wenn ich Zeit hätte, würde ich mehr reisen.</em> Если оно стоит вторым, порядок слов в главной не меняется: <em>Ich würde mehr reisen, wenn ich Zeit hätte.</em> Обе конструкции могут стоять в обеих частях: <em>Wenn ich weniger arbeiten würde, hätte ich mehr Zeit</em> так же правильно, как <em>Wenn ich Zeit hätte, würde ich mehr reisen</em>. С <em>sein</em>, <em>haben</em> и модальными глаголами обычно предпочитают собственную форму (<em>wäre, hätte, könnte</em>), с остальными часто <em>würde</em> + инфинитив."
      },
      {
        h: "Wenn ich du wäre, ...",
        p: "Формула <strong>Wenn ich du wäre, würde ich ...</strong> соответствует русскому «если бы я был тобой» и служит для совета: <em>Wenn ich du wäre, würde ich ihn anrufen.</em> Это более длинный вариант <em>An deiner Stelle würde ich ...</em> из предыдущего урока."
      },
      {
        contrast: "Схема нереального условия тебе знакома: по-русски <em>бы</em> стоит и в придаточной, и в главной: <em>Если бы у меня было время, я бы больше путешествовал</em>. В немецком то же самое: Konjunktiv II в обеих частях (<em>wenn ich Zeit hätte</em> и <em>würde ich reisen</em>). Разница в реальном условии. В русском там обычно будущее время: <em>Если завтра пойдёт дождь, мы останемся дома</em>. В немецком в обеих частях стоит презенс: <em>Wenn es morgen regnet, bleiben wir zu Hause</em>, а <em>Wenn es morgen regnen wird</em> так обычно не говорят. Вторая разница в порядке слов. В русском он свободный, а в немецком после <em>wenn</em> спрягаемый глагол уходит в конец, и главная после придаточной начинается с глагола."
      },
      {
        trap: "Нельзя писать «Wenn ich hätte Zeit»: после <em>wenn</em> спрягаемый глагол стоит в конце: <em>Wenn ich Zeit hätte</em>. Главная после придаточной не начинается с подлежащего: «Wenn ich Zeit hätte, ich würde reisen» неверно, правильно <em>..., würde ich reisen</em>. Русское «я бы поехал» нельзя переносить слово в слово: <em>бы</em> не становится отдельным словом, его роль играет <em>würde</em> или форма вроде <em>hätte</em>. И не путай <em>wenn</em> (если) с <em>wann</em> (когда): русское «когда» стоит и в вопросах, и в придаточных времени, а немецкое <em>wann</em> только в вопросах, прямых и косвенных (<em>Wann kommt er? Ich weiß nicht, wann er kommt</em>). Условие вводит <em>wenn</em>."
      },
      {
        tip: "Прежде чем писать предложение с <em>wenn</em>, реши, как ты подаёшь условие. Как реальное или открытое? Основной вариант: презенс в обеих частях. Как гипотетическое, маловероятное или противоречащее фактам? Тогда Konjunktiv II в обеих частях (даже для чего-то возможного: <em>Wenn es morgen regnen würde, würden wir zu Hause bleiben</em>): <em>hätte, wäre, könnte</em> у <em>haben</em>, <em>sein</em> и модальных, <em>würde</em> + инфинитив почти у всех остальных. Подсказка: если по-русски в условии с «если» стоит «бы», в немецком обычно нужен Konjunktiv II."
      }
    ],
    grammar: {
      title: "Wenn + презенс или Konjunktiv II",
      note: "<b>Реальное</b>: <i>wenn</i> + презенс, презенс. <b>Нереальное</b>: в примерах урока Konjunktiv II в обеих частях (<i>hätte, wäre, könnte</i> или <i>würde</i> + инфинитив). Глагол <i>wenn</i>-предложения стоит в конце, а главная часть, которая следует за ним, начинается с глагола.",
      table: {
        head: ["тип", "пример", "примечание"],
        rows: [
          ["реальное", "Wenn es morgen regnet, bleiben wir zu Hause.", "презенс в обеих частях"],
          ["нереальное", "Wenn ich Zeit hätte, würde ich mehr reisen.", "Konjunktiv II + würde"],
          ["нереальное с sein", "Wenn ich reich wäre, würde ich ein Haus kaufen.", "wäre, а не «würde sein»"],
          ["совет", "Wenn ich du wäre, würde ich ihn anrufen.", "на твоём месте"]
        ]
      },
      examples: [
        { tr: "Если бы у меня было время, я путешествовал бы больше.", note: "wenn-Satz стоит первым: главная начинается с würde" },
        { tr: "Если бы я был богат, я купил бы дом.", note: "wäre после wenn" },
        { tr: "Я занимался бы спортом больше, если бы у меня было больше времени.", note: "wenn-Satz стоит вторым: порядок слов в главной не меняется" },
        { tr: "Если ты голоден, можешь что-нибудь поесть.", note: "реальное условие: презенс" },
        { tr: "Если завтра пойдёт дождь, мы останемся дома.", note: "реальное условие: презенс, глагол wenn-Satz в конце" },
        { tr: "Если бы я был тобой, я позвонил бы ему.", note: "формула совета" }
      ]
    },
    vocab: [
      "выигрыш",
      "выигрывать",
      "богатый",
      "деньги",
      "экономить, откладывать",
      "зарабатывать",
      "отпуск, каникулы",
      "дом",
      "сад",
      "кругосветное путешествие",
      "язык",
      "профессия, ремесло"
    ],
    exercises: [
      {
        q: "Как сказать «Если бы у меня было время, я путешествовал бы больше»?",
        opts: [
          "Wenn ich Zeit hätte, würde ich mehr reisen.",
          "Wenn ich Zeit hatte, würde ich mehr reisen.",
          "Wenn ich hätte Zeit, würde ich mehr reisen."
        ],
        why: "Нереальное условие: <b>hätte</b> после <i>wenn</i>, глагол <i>wenn</i>-предложения в конце, а в главной <i>würde ich</i>, глагол на первом месте."
      },
      {
        q: "Какое предложение говорит о возможной и реальной ситуации, а не о нереальном предположении?",
        opts: [
          "Wenn ich reich wäre, würde ich ein Haus kaufen.",
          "Wenn es morgen regnet, bleiben wir zu Hause.",
          "Wenn ich du wäre, würde ich ihn anrufen."
        ],
        why: "Во втором презенс в обеих частях: завтрашний дождь возможен. В двух других Konjunktiv II: это нереальные предположения."
      },
      {
        q: "Вставь: «Wenn ich mehr Geld hätte, ___ ich ein Auto kaufen.»",
        opts: [
          "würde",
          "wurde",
          "werde"
        ],
        why: "<b>würde</b> это условная форма, она стоит после запятой, и глагол в главной части на первом месте. <i>Wurde</i> это Präteritum, <i>werde</i> это презенс."
      },
      {
        q: "Какие предложения верны?",
        opts: [
          "Wenn ich reich wäre, würde ich weniger arbeiten.",
          "Ich würde weniger arbeiten, wenn ich reich wäre.",
          "Wenn ich wäre reich, würde ich weniger arbeiten.",
          "Wenn ich reich wäre, ich würde weniger arbeiten.",
          "Ich würde weniger arbeiten, wenn wäre ich reich."
        ],
        why: "Верны первые два: <i>wenn</i> отправляет <i>wäre</i> в конец, а главная после придаточной начинается с глагола. В 3 и 5 глагол <i>wenn</i>-предложения стоит не на своём месте, в 4 главная не начинается с глагола."
      },
      {
        q: "Вставь презенс от regnen: «Wenn es morgen ___, bleiben wir zu Hause.»",
        hint: "презенс, 3-е лицо единственного числа",
        why: "<b>Regnet</b>: реальное условие, значит презенс. Глагол <i>wenn</i>-предложения стоит в конце."
      },
      {
        q: "Вставь Konjunktiv II от haben: «Wenn ich viel Geld ___, würde ich um die Welt reisen.»",
        hint: "Konjunktiv II от haben, ich",
        why: "<b>Hätte</b> в конце <i>wenn</i>-предложения. В главной <i>würde</i> + инфинитив."
      },
      {
        q: "Заверши предложение (во втором пропуске используй würde).",
        tr: "Если бы у меня было больше времени, я чаще ходил бы в кино.",
        why: "<i>Wenn ich mehr Zeit hätte, würde ich öfter ins Kino gehen</i>: <i>hätte</i> в конце <i>wenn</i>-предложения, <i>würde</i> на первом месте в главной, <i>gehen</i> в конце."
      },
      {
        q: "Переведи: «Если бы я был богат, я купил бы дом.»",
        why: "<i>Wenn ich reich wäre, würde ich ein Haus kaufen</i>. Подходят и <i>mir ein Haus kaufen</i>, и обратный порядок: <i>Ich würde ein Haus kaufen, wenn ich reich wäre.</i>"
      },
      {
        tr: "Если бы у меня было больше денег, я совершил бы кругосветное путешествие. Если бы я был богат, я купил бы ещё и дом с садом.",
        why: "В <i>Weltreise</i> буква <b>w</b> читается [v], а <b>ei</b> это [aɪ]; в <i>Garten</i> буква <b>g</b> читается [g]; в <i>reich</i> сочетание <b>ch</b> после <b>ei</b> читается [ç], это мягкий шипящий звук, близкий к «х» в слове «хитрый»."
      },
      {
        tr: "Если бы у меня было больше времени, я стал бы учить новый язык.",
        why: "В <i>Sprache</i> сочетание <b>sp</b> в начале читается [ʃp], а <b>ch</b> после <b>a</b> это [x]; в <i>lernen</i> буква <b>l</b> светлая, мягче русской «л»."
      }
    ]
  },
  "lesson:b1-u01-l3": {
    theme: "Мнения",
    title: "Я думаю, что ... По-моему ...",
    objectives: [
      "высказать мнение с помощью Ich finde, dass ... и Ich glaube, dass ...",
      "ставить глагол в конец после dass",
      "выражать своё мнение с помощью Meiner Meinung nach ...",
      "отличать dass (союз) от das (артикль или местоимение)"
    ],
    theory: [
      {
        h: "Ich finde, dass ...",
        p: "Чтобы сказать, что думаешь, используют глаголы <strong>finden, glauben, denken</strong> и выражение <strong>der Meinung sein</strong>, за которыми следует союз <strong>dass</strong>. После <em>dass</em> спрягаемый глагол стоит <strong>в конце</strong>, а запятая обязательна: <em>Ich finde, dass das eine gute Idee ist. Ich bin der Meinung, dass wir mehr Zeit brauchen.</em> Можно отрицать глагол мнения: <em>Ich glaube nicht, dass das funktioniert.</em>"
      },
      {
        h: "Без dass",
        p: "В разговорной речи <em>dass</em> можно опустить: тогда вторая часть это обычное главное предложение с глаголом на <strong>втором месте</strong>: <em>Ich denke, er hat recht. Ich finde, das ist zu teuer.</em> С <em>dass</em> глагол уходит в конец (<em>dass er recht hat</em>), без <em>dass</em> остаётся на втором месте (<em>er hat recht</em>)."
      },
      {
        h: "Meiner Meinung nach ...",
        p: "<strong>Meiner Meinung nach</strong> (по-моему, на мой взгляд) занимает первое место, поэтому глагол следует сразу за ним: <em>Meiner Meinung nach ist das zu teuer.</em> <em>Meiner Meinung</em> это дательный падеж (<em>die Meinung</em>), а <em>nach</em> стоит после. Если же начинать с подлежащего, <em>meiner Meinung nach</em> может стоять в середине: <em>Das ist meiner Meinung nach zu teuer.</em>"
      },
      {
        contrast: "Русское «что» выполняет сразу несколько работ: «Я думаю, что это хорошо» (союз), «Что это?» (вопрос), «книга, что я читал» (относительное слово). В немецком эти роли делят разные слова: <em>dass</em> (союз), <em>was</em> (вопрос), <em>das</em> (артикль, указательное или относительное местоимение). Поэтому «что» нельзя переводить автоматически. Хорошо, что в обоих языках после глаголов мнения запятая обязательна, а в наших примерах стоит индикатив: <em>Ich denke, dass das richtig ist</em>. Хуже с порядком слов: по-русски придаточное «что он прав» можно свободно перестроить, а в немецком спрягаемый глагол уходит в конец: <em>dass er recht hat</em>."
      },
      {
        trap: "Нельзя писать «Ich finde, dass das ist gut»: после <em>dass</em> глагол стоит в конце: <em>dass das gut ist</em>. Не путай <strong>dass</strong> (союз, две <em>s</em>) и <strong>das</strong> (артикль или местоимение, одна <em>s</em>): <em>Ich glaube, dass das Buch gut ist</em>. В <em>Ich glaube, das ist gut</em> слово <em>das</em> это местоимение «это». И не переноси русское «ты прав» слово в слово: «du bist recht» неправильно, говорят <em>du hast recht</em>, с глаголом <em>haben</em>."
      },
      {
        tip: "Если не уверен, писать <em>das</em> или <em>dass</em>, смотри на немецкую конструкцию, а не на русское «что» (оно бывает и союзом, и местоимением: <em>Ich glaube, das ist gut</em> = «Я думаю, что это хорошо»). <em>Dass</em> вводит придаточное с глаголом в конце (<em>Ich glaube, dass es gut ist</em>); <em>das</em> в предложении с глаголом на втором месте это местоимение «это» (вопросительное «что» в косвенном вопросе, например «не знаю, что купить», это <em>was</em>). Артикль <em>das</em> перед существительным можно заменить на <em>dieses</em> (<em>das Buch</em> → <em>dieses Buch</em>), относительное <em>das</em> на <em>welches</em> (<em>das Buch, das ich lese</em> → <em>das Buch, welches ich lese</em>), а <em>dass</em> заменить нельзя."
      }
    ],
    grammar: {
      title: "dass и мнение",
      note: "<b>Ich finde, dass ...</b> с глаголом в конце. Без <i>dass</i> глагол остаётся на втором месте. <b>Meiner Meinung nach</b> на первом месте, потом глагол.",
      table: {
        head: ["конструкция", "пример", "примечание"],
        rows: [
          ["Ich finde, dass ...", "Ich finde, dass das eine gute Idee ist.", "глагол в конце"],
          ["без dass", "Ich denke, er hat recht.", "глагол на втором месте"],
          ["Meiner Meinung nach", "Meiner Meinung nach ist das zu teuer.", "глагол сразу после"],
          ["der Meinung sein", "Ich bin der Meinung, dass wir mehr Zeit brauchen.", "запятая обязательна"]
        ]
      },
      examples: [
        { tr: "Я думаю, что это хорошая идея.", note: "dass: глагол в конце, индикатив" },
        { tr: "Я думаю, что он прав.", note: "dass: recht hat, спрягаемый глагол в конце" },
        { tr: "Я думаю, он прав.", note: "без dass: глагол на втором месте" },
        { tr: "По-моему, это слишком дорого.", note: "Meiner Meinung nach на первом месте, потом ist" },
        { tr: "Я придерживаюсь мнения, что нам нужно больше времени.", note: "der Meinung sein + dass" },
        { tr: "Не думаю, что это сработает.", note: "nicht перед dass: Ich glaube nicht, dass ..." }
      ]
    },
    vocab: [
      "мнение",
      "предложение",
      "тема",
      "причина, мотив",
      "преимущество",
      "недостаток",
      "полагать, думать",
      "находить, считать",
      "соглашаться (с дательным падежом)",
      "быть правым (recht haben)",
      "согласный",
      "верный, правильный"
    ],
    exercises: [
      {
        q: "Какое предложение верно?",
        opts: [
          "Ich finde, dass das eine gute Idee ist.",
          "Ich finde, dass das ist eine gute Idee.",
          "Ich finde, dass ist das eine gute Idee."
        ],
        why: "После <b>dass</b> спрягаемый глагол стоит в конце: <i>dass das eine gute Idee ist</i>."
      },
      {
        q: "Какое предложение полностью правильное?",
        opts: [
          "Ich glaube, dass er recht hat.",
          "Ich glaube, das er recht hat.",
          "Ich glaube, dass er hat recht."
        ],
        why: "Союз пишется с двумя <i>s</i>: <b>dass</b>, и отправляет спрягаемый глагол в конец (<i>recht hat</i>)."
      },
      {
        q: "Вставь: «Ich finde, ___ wir mehr Zeit brauchen.»",
        hint: "союз",
        why: "<b>dass</b> вводит то, что думаешь, а <i>brauchen</i> уходит в конец."
      },
      {
        q: "Вставь: «Meiner ___ nach ist das zu teuer.»",
        hint: "мнение",
        why: "<b>Meinung</b>: <i>meiner Meinung nach</i> это формула «по-моему»."
      },
      {
        q: "Соедини каждое выражение с его значением.",
        pairs: [
          "я думаю, что ...",
          "по-моему ...",
          "я согласен",
          "ты прав"
        ]
      },
      {
        q: "Заверши предложение (используй dass и глагол funktionieren).",
        tr: "Не думаю, что это сработает.",
        why: "<i>Ich glaube nicht, dass das funktioniert</i>: <i>dass</i> отправляет <i>funktioniert</i> в конец. Подходит и <i>klappt</i>."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Я думаю, что это хорошая идея.",
        why: "<i>Ich finde, dass das eine gute Idee ist.</i> Запятая стоит после <i>finde</i>, а глагол <i>ist</i> замыкает придаточное."
      },
      {
        q: "Переведи: «По-моему, это слишком дорого.» (используй meiner Meinung nach)",
        why: "<i>Meiner Meinung nach ist das zu teuer</i>: глагол стоит сразу после выражения. Подходит и <i>Das ist meiner Meinung nach zu teuer</i>."
      },
      {
        tr: "Я думаю, что это хорошая идея. По-моему, нам нужно больше времени, но я не думаю, что это возможно.",
        why: "В <i>Meinung</i> сочетание <b>ei</b> читается [aɪ]; в <i>möglich</i> звук <b>ö</b> округлённый (губы как для «о», язык как для «э»), а конечное <b>ch</b> это [ç]; в <i>brauchen</i> сочетание <b>au</b> это [aʊ], а <b>ch</b> это [x]."
      },
      {
        tr: "Я придерживаюсь мнения, что нам нужно больше времени.",
        why: "В <i>Meinung</i> сочетание <b>ei</b> читается [aɪ]; в <i>dass</i> сочетание <b>ss</b> это глухая <b>s</b>; в <i>mehr</i> буква <b>h</b> не читается, она показывает долготу гласной."
      }
    ]
  },
  "lesson:b1-u01-l4": {
    theme: "Контрасты",
    title: "Хотя ..., всё равно",
    objectives: [
      "выразить уступку с помощью obwohl и глагола в конце",
      "использовать trotzdem: на первом месте глагол идёт сразу после него",
      "отличать obwohl от weil",
      "сказать, что кто-то продолжает, несмотря на трудности"
    ],
    theory: [
      {
        h: "obwohl: придаточное предложение",
        p: "<strong>Obwohl</strong> (хотя, несмотря на то что) вводит обстоятельство, которое должно было бы помешать, но не мешает: <em>Obwohl es regnet, gehen wir spazieren.</em> Он работает как <em>weil</em> и <em>dass</em>: спрягаемый глагол стоит <strong>в конце</strong>, запятая отделяет две части. Если предложение с <em>obwohl</em> стоит первым, главная часть начинается с глагола: <em>Obwohl er müde war, hat er noch gearbeitet.</em> Если вторым: <em>Wir gehen spazieren, obwohl es regnet.</em>"
      },
      {
        h: "trotzdem: главное предложение",
        p: "<strong>Trotzdem</strong> (всё равно, всё-таки, тем не менее) говорит то же самое двумя отдельными предложениями. Порядок слов не меняется: оно может стоять на <strong>первом месте</strong>, и тогда глагол следует сразу за ним: <em>Es regnet. Trotzdem gehen wir spazieren.</em> Или внутри предложения: <em>Wir gehen trotzdem spazieren.</em> С <em>aber</em> тоже можно: <em>Sie ist krank, aber sie geht trotzdem zur Arbeit.</em>"
      },
      {
        contrast: "В русском «хотя» и «всё равно» (или «всё-таки», «тем не менее») тоже две отдельные конструкции, и в таких предложениях они соответствуют немецким: «хотя» чаще всего передаётся как <em>obwohl</em>, «всё равно» (в значении «несмотря на это») как <em>trotzdem</em>. Но у «всё равно» есть и другое значение, «не важно», и тогда <em>trotzdem</em> не подходит. Разница в порядке слов. Русское «хотя» не влияет на место глагола, а «всё равно» можно поставить куда угодно: «Мы всё равно идём гулять», «Идём гулять всё равно». В немецком после <em>obwohl</em> спрягаемый глагол уходит в конец, а <em>trotzdem</em> на первом месте требует глагола сразу за собой (<em>Trotzdem gehen wir</em>). В примерах из урока наклонение то же, что в русском: после «хотя» и после <em>obwohl</em> стоит индикатив (<em>obwohl es regnet</em>). Конъюнктив возможен в обоих языках, если по смыслу это предположение."
      },
      {
        trap: "После предложения с <em>obwohl</em> главная часть начинается с глагола: <em>Obwohl es regnet, gehen wir spazieren</em>, а не «..., wir gehen». И после <em>trotzdem</em> на первом месте глагол идёт сразу: <em>trotzdem gehen wir</em>, а не «trotzdem wir gehen». <em>Obwohl</em> и <em>trotzdem</em> могут стоять и вместе, тогда уступка усиливается: <em>Obwohl es regnet, gehen wir trotzdem spazieren</em>, где <em>trotzdem</em> стоит после глагола. Не путай <em>obwohl</em> с <em>weil</em>: <em>weil</em> вводит причину, а <em>obwohl</em> факт, вопреки которому происходит то, о чём говорит главная часть."
      },
      {
        tip: "<em>Obwohl</em> открывает придаточное, и глагол уходит в конец: <em>Obwohl es regnet, gehen wir spazieren.</em> <em>Trotzdem</em> это наречие в главном предложении. Когда оно стоит на первом месте, глагол идёт сразу после него, а внутри предложения оно стоит после глагола (<em>Wir gehen trotzdem spazieren</em>). Первое место: <em>Es regnet. Trotzdem gehen wir spazieren</em> (так же после точки с запятой или запятой: <em>Es regnet, trotzdem gehen wir spazieren</em>)."
      }
    ],
    grammar: {
      title: "obwohl и trotzdem",
      note: "<b>obwohl</b> = хотя, глагол в конце. <b>trotzdem</b> = всё равно, на первом месте глагол идёт сразу за ним. Два способа сказать одно и то же.",
      table: {
        head: ["слово", "пример", "примечание"],
        rows: [
          ["obwohl", "Obwohl es regnet, gehen wir spazieren.", "глагол в конце, потом главная начинается с глагола"],
          ["obwohl во второй части", "Wir gehen spazieren, obwohl es regnet.", "порядок слов в главной не меняется"],
          ["trotzdem", "Es regnet. Trotzdem gehen wir spazieren.", "глагол сразу после trotzdem"],
          ["aber ... trotzdem", "Sie ist krank, aber sie geht trotzdem zur Arbeit.", "trotzdem после глагола"]
        ]
      },
      examples: [
        { tr: "Хотя идёт дождь, мы идём гулять.", note: "obwohl: глагол в конце, потом gehen на первом месте" },
        { tr: "Мы идём гулять, хотя идёт дождь.", note: "obwohl после главной части" },
        { tr: "Идёт дождь. Мы всё равно идём гулять.", note: "trotzdem: глагол сразу после" },
        { tr: "Хотя он устал, он ещё работал.", note: "obwohl: war в конце" },
        { tr: "Он устал, но всё равно работал.", note: "trotzdem на первом месте" },
        { tr: "Она больна, но всё равно идёт на работу.", note: "aber + trotzdem внутри предложения" }
      ]
    },
    vocab: [
      "хотя, несмотря на то что",
      "всё равно, всё-таки",
      "дождь",
      "прогулка",
      "погода",
      "утомительный",
      "трудный",
      "трудность",
      "ошибка",
      "сдаваться, отказываться",
      "идти дальше, продолжать",
      "успех"
    ],
    exercises: [
      {
        q: "Какое предложение верно?",
        opts: [
          "Obwohl es regnet, gehen wir spazieren.",
          "Obwohl es regnet, wir gehen spazieren.",
          "Obwohl es regnet, trotzdem wir gehen spazieren."
        ],
        why: "После предложения с <b>obwohl</b> главная часть начинается с глагола: <i>gehen wir</i>. В третьем глагол стоит не на своём месте: после <i>trotzdem</i> на первом месте сразу должен идти глагол."
      },
      {
        q: "Какое предложение верно?",
        opts: [
          "Es regnet, trotzdem wir gehen spazieren.",
          "Es regnet, trotzdem gehen wir spazieren.",
          "Es regnet, trotzdem wir spazieren gehen."
        ],
        why: "<b>Trotzdem</b> на первом месте требует глагола сразу за собой: <i>trotzdem gehen wir</i>. Оно не отправляет глагол в конец, в отличие от <i>obwohl</i>."
      },
      {
        q: "Вставь trotzdem: «Sie ist krank, ___ geht sie zur Arbeit.»",
        hint: "всё равно",
        why: "<b>Trotzdem</b> на первом месте, а глагол <i>geht</i> сразу после него."
      },
      {
        q: "Заверши предложение (используй obwohl).",
        tr: "Хотя он устал, он ещё работал.",
        why: "<i>Obwohl er müde war, hat er noch gearbeitet</i>: <i>war</i> в конце придаточной, потом <i>hat</i> на первом месте в главной."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: [
          "хотя (глагол в конце)",
          "всё равно (на первом месте глагол сразу после)",
          "потому что (глагол в конце)",
          "но (порядок слов не меняется)"
        ]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Хотя он устал, он ещё работал.",
        why: "<i>Obwohl er müde war, hat er noch gearbeitet.</i> Запятая стоит после <i>war</i>, потом главная начинается с <i>hat</i>."
      },
      {
        q: "Переведи: «Хотя идёт дождь, мы идём гулять.» (используй obwohl)",
        why: "<i>Obwohl es regnet, gehen wir spazieren</i>. Подходит и обратный порядок (<i>Wir gehen spazieren, obwohl es regnet</i>), и <i>einen Spaziergang machen</i>."
      },
      {
        q: "Друг знает, что завтра ты собираешься выйти из дома в плохую погоду.",
        setting: "Погода плохая, и ты болеешь, но всё равно выходишь.",
        lines: [
          { tr: "Ты завтра остаёшься дома? Погода плохая." },
          { tr: "Ответь: нет, ты пойдёшь гулять, хотя погода плохая.", answerTr: "Нет, хотя погода плохая, я пойду гулять." },
          { tr: "Но ты же болеешь!" },
          { tr: "Ответь: да, но всё равно пойдёшь.", answerTr: "Да, но я всё равно пойду." },
          { tr: "Ты тоже устал. Ты правда хочешь идти?" },
          { tr: "Ответь, что всё равно выходишь, но ненадолго.", answerTr: "Да, я всё равно выйду, но ненадолго." }
        ]
      },
      {
        tr: "Хотя погода плохая, мы идём гулять. Это утомительно, но мы всё равно идём дальше.",
        why: "В <i>Wetter</i> буква <b>w</b> читается [v]; в <i>anstrengend</i> сочетание <b>ng</b> это носовой звук [ŋ]; в <i>weiter</i> сочетание <b>ei</b> это [aɪ]."
      },
      {
        tr: "Хотя я устал, я не сдаюсь.",
        why: "В <i>müde</i> звук <b>ü</b> округлённый; в <i>Obwohl</i> буква <b>w</b> читается [v]; в <i>nicht</i> сочетание <b>ch</b> после <b>i</b> читается [ç]."
      }
    ]
  },
  "lesson:b1-u01-test": {
    theme: "Проверка",
    title: "Тест: Если бы я был тобой",
    objectives: [
      "проверить Konjunktiv II, условные предложения, dass и мнение, obwohl и trotzdem"
    ],
    theory: [
      {
        p: "Десять вопросов по всему разделу. Чтобы пройти, нужно набрать 70%. Не перечитывай уроки во время ответов: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        tr: "Konjunktiv II от können, все лица.",
        why: "<i>Könnte, könntest, könnte, könnten, könntet, könnten</i>: от Präteritum <i>konnte</i> с Umlaut."
      },
      {
        tr: "Konjunktiv II от müssen, все лица.",
        why: "<i>Müsste, müsstest, müsste, müssten, müsstet, müssten</i>: от Präteritum <i>musste</i> с Umlaut."
      },
      {
        q: "Вставь правильную форму Konjunktiv II от werden: «An deiner Stelle ___ ich umziehen.»",
        hint: "условное наклонение, ich",
        why: "<b>Würde</b>: <i>An deiner Stelle würde ich umziehen</i>. Инфинитив <i>umziehen</i> стоит в конце."
      },
      {
        q: "Вставь Konjunktiv II от sein: «Wenn ich du ___, würde ich ihn anrufen.»",
        hint: "Konjunktiv II от sein, ich",
        why: "<b>Wäre</b> в конце <i>wenn</i>-предложения, а главная часть начинается с <i>würde</i>."
      },
      {
        q: "Вставь: «Ich glaube nicht, ___ er recht hat.»",
        hint: "союз",
        why: "<b>dass</b> отправляет глагол <i>hat</i> в конец."
      },
      {
        q: "Вставь нужный союз: «___ es regnet, gehen wir spazieren.» (хотя)",
        hint: "глагол в конце",
        why: "<b>Obwohl</b> это союз, который отправляет глагол в конец и вводит уступку."
      },
      {
        q: "Какое предложение верно?",
        opts: [
          "Es ist spät, trotzdem arbeite ich noch.",
          "Es ist spät, trotzdem ich arbeite noch.",
          "Es ist spät, obwohl arbeite ich noch."
        ],
        why: "<b>Trotzdem</b> на первом месте требует глагола сразу за собой: <i>trotzdem arbeite ich</i>. В третьем <i>obwohl</i> стоит с глаголом не на своём месте."
      },
      {
        q: "Какие предложения верны?",
        opts: [
          "Wenn ich mehr Zeit hätte, würde ich Sport machen.",
          "Ich finde, dass das zu teuer ist.",
          "Obwohl ich müde bin, gehe ich zur Arbeit.",
          "Wenn ich hätte mehr Zeit, würde ich Sport machen.",
          "Ich finde, dass das ist zu teuer."
        ],
        why: "Первые три верны: спрягаемый глагол стоит в конце после <i>wenn</i>, <i>dass</i> и <i>obwohl</i>, а если придаточное с <i>wenn</i> или <i>obwohl</i> стоит первым, главная часть начинается с глагола. В 4 и 5 глагол стоит слишком рано."
      },
      {
        tr: "Если бы я был тобой, я не уволился бы. Я думаю, что место хорошее, хотя работа утомительная.",
        why: "В <i>kündigen</i> звук <b>ü</b> округлённый; в <i>Stelle</i> начальное <b>st</b> это [ʃt]; в <i>anstrengend</i> сочетание <b>ng</b> это носовой звук [ŋ]."
      },
      {
        tr: "Если бы у меня было больше денег, я купил бы дом, хотя это дорого.",
        why: "В <i>würde</i> звук <b>ü</b> округлённый; в <i>teuer</i> сочетание <b>eu</b> читается [ɔʏ]; в <i>kaufen</i> сочетание <b>au</b> читается [aʊ]."
      }
    ]
  },
  "unit:b1-u02": {
    title: "О чём ты думаешь?",
    grammarNote: "глаголы с постоянным предлогом · darauf, worauf · относительные предложения (именительный, винительный, дательный, с предлогом) · jemand, niemand, jeder"
  },
  "lesson:b1-u02-l1": {
    theme: "Интересы и тревоги",
    title: "Я жду тебя",
    objectives: [
      "использовать самые частотные глаголы с постоянным предлогом (warten auf, denken an, sich interessieren für)",
      "выбирать правильный падеж после предлога",
      "говорить о страхах, мечтах и интересах",
      "не переводить предлог с русского"
    ],
    theory: [
      {
        h: "Глагол учится вместе со своим предлогом",
        p: "Многие немецкие глаголы требуют <strong>постоянного предлога</strong> и <strong>определённого падежа</strong> после него: <em>warten auf + Akk</em>, <em>denken an + Akk</em>, <em>sich interessieren für + Akk</em>, <em>sich kümmern um + Akk</em>. Другие требуют дательного падежа: <em>Angst haben vor + Dat</em>, <em>träumen von + Dat</em>, <em>teilnehmen an + Dat</em>. После предлога артикль или местоимение принимает этот падеж: <em>Ich warte auf den Bus</em> (винительный), <em>Sie hat Angst vor dem Test</em> (дательный), <em>Ich warte auf dich</em> (местоимение в винительном падеже)."
      },
      {
        h: "Один и тот же <em>an</em>, два падежа",
        p: "Предлог <em>an</em> требует винительного падежа с <em>denken</em> (<em>Ich denke an meine Familie</em>) и дательного с <em>teilnehmen</em> (<em>Ich nehme an dem Kurs teil</em>). Падеж не выводится из значения: его учат вместе с глаголом."
      },
      {
        contrast: "В русском у глаголов тоже есть свои падежи и предлоги, но они почти никогда не совпадают с немецкими. «Ждать тебя» стоит без предлога, а в немецком он нужен: <em>warten auf + Akk</em>. «Думать <strong>о</strong> тебе» (предложный падеж) это <em>denken an + Akk</em>. «Интересоваться музыкой» (творительный падеж, без предлога) это <em>sich interessieren für + Akk</em>. «Бояться теста» (родительный падеж, без предлога) это <em>Angst haben vor + Dat</em>. «Мечтать <strong>о</strong> доме» это <em>träumen von + Dat</em>, «участвовать <strong>в</strong> курсе» это <em>teilnehmen an + Dat</em>. В этих примерах закономерность такая: где по-русски стоит падеж без предлога, по-немецки нужен предлог (но «видеть кого-то» это просто <em>jemanden sehen</em>, без предлога). А русские «о» и «в» не переводятся каким-то одним немецким предлогом."
      },
      {
        trap: "Не выбирай предлог по русскому глаголу: <em>Ich warte dich</em> (по образцу «жду тебя») и <em>Ich denke von dir</em> не являются правильными немецкими предложениями. После глагола стоит тот предлог, которого требует глагол, а потом падеж, которым управляет этот предлог: <em>Ich warte auf dich</em>, <em>Ich denke an dich</em>. Особенно осторожно с «думать о»: <em>denken über</em> тоже существует, но значит «иметь мнение о чём-то» (<em>Was denkst du über ...?</em>), а не «вспоминать, думать о ком-то». С возвратным глаголом возвратное местоимение остаётся: <em>Sie interessiert sich für Musik</em>."
      },
      {
        tip: "Когда учишь новый глагол такого типа, всегда записывай его с предлогом и падежом: <em>warten auf + Akk</em>, <em>Angst haben vor + Dat</em>. Это как учить артикль вместе с существительным. А в русском падеж виден по окончанию, в немецком его часто показывает артикль или местоимение после предлога."
      }
    ],
    grammar: {
      title: "Глаголы с постоянным предлогом",
      note: "Глагол требует определённого <b>предлога</b> и определённого <b>падежа</b>: <b>warten auf + Akk</b>, <b>Angst haben vor + Dat</b>. Их учат вместе.",
      table: {
        head: ["глагол + предлог", "падеж", "пример"],
        rows: [
          ["warten auf", "винительный", "Ich warte auf dich."],
          ["denken an", "винительный", "Er denkt oft an seine Familie."],
          ["sich interessieren für", "винительный", "Sie interessiert sich für Musik."],
          ["sich kümmern um", "винительный", "Wir kümmern uns um die Kinder."],
          ["Angst haben vor", "дательный", "Sie hat Angst vor dem Test."],
          ["träumen von", "дательный", "Er träumt von einem Haus am Meer."],
          ["teilnehmen an", "дательный", "Ich nehme an dem Kurs teil."]
        ]
      },
      examples: [
        { tr: "Я жду тебя.", note: "warten auf + винительный: в русском нет предлога" },
        { tr: "Он часто думает о своей семье.", note: "denken an + винительный" },
        { tr: "Она интересуется музыкой.", note: "sich interessieren für + винительный, с возвратным местоимением" },
        { tr: "Мы заботимся о детях.", note: "sich kümmern um + винительный" },
        { tr: "Она боится теста.", note: "Angst haben vor + дательный: dem Test" },
        { tr: "Он мечтает о доме у моря.", note: "träumen von + дательный: von einem Haus" }
      ]
    },
    vocab: [
      "ждать (warten auf + Akk.)",
      "думать о (denken an + Akk.)",
      "интересоваться (sich interessieren für + Akk.)",
      "заниматься, заботиться о (sich kümmern um + Akk.)",
      "участвовать в (teilnehmen an + Dat.)",
      "мечтать (träumen von + Dat.)",
      "страх",
      "курс",
      "экзамен",
      "беспокойство, тревога",
      "интерес",
      "мечта"
    ],
    exercises: [
      {
        q: "Какое предложение значит «Я жду автобус»?",
        opts: ["Ich warte auf den Bus.", "Ich warte den Bus.", "Ich warte für den Bus."],
        why: "<b>Warten auf + винительный</b>: <i>auf den Bus</i>. Русское «ждать» предлога не требует, а немецкое требует."
      },
      {
        q: "Какое предложение верно?",
        opts: [
          "Sie hat Angst vor dem Test.",
          "Sie hat Angst von dem Test.",
          "Sie hat Angst auf den Test."
        ],
        why: "<b>Angst haben vor + дательный</b>: <i>vor dem Test</i>. В двух других стоит предлог, которого этот глагол не требует."
      },
      {
        q: "Вставь: «Ich warte ___ dich.»",
        hint: "ждать",
        why: "<b>Auf</b>: <i>warten auf</i>, а местоимение <i>dich</i> стоит в винительном падеже."
      },
      {
        q: "Вставь: «Er denkt oft ___ seine Familie.»",
        hint: "думать о",
        why: "<b>An</b>: <i>denken an + винительный</i>."
      },
      {
        q: "Вставь: «Wir kümmern uns ___ die Kinder.»",
        hint: "заботиться о",
        why: "<b>Um</b>: <i>sich kümmern um + винительный</i>."
      },
      {
        q: "Заверши предложение.",
        tr: "Она интересуется музыкой.",
        why: "<i>Sie interessiert sich für Musik</i>: <i>sich interessieren für + винительный</i>, с возвратным местоимением <i>sich</i>."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Я часто думаю о тебе.",
        why: "<i>Ich denke oft an dich.</i> Подходит и <i>Oft denke ich an dich</i>, с глаголом на втором месте."
      },
      {
        q: "Переведи: «Я жду Анну.» (используй warten)",
        why: "<i>Ich warte auf Anna</i>: предлог <i>auf</i> обязателен и перед именем человека."
      },
      {
        tr: "Я жду тебя. Я часто думаю о нашем отпуске. Она интересуется музыкой и заботится о детях.",
        why: "В <i>warte</i> буква <b>w</b> читается [v]; в <i>interessiert</i> сочетание <b>ie</b> долгое [iː]; в <i>für</i> и <i>kümmert</i> звук <b>ü</b> округлённый; в <i>dich</i> сочетание <b>ch</b> это [ç]."
      },
      {
        tr: "Я жду тебя и думаю об экзамене.",
        why: "В <i>Prüfung</i> звук <b>ü</b> округлённый, а <b>ng</b> это носовой звук [ŋ]; в <i>auf</i> сочетание <b>au</b> читается [aʊ]; в <i>dich</i> сочетание <b>ch</b> это [ç]."
      }
    ]
  },
  "lesson:b1-u02-l2": {
    theme: "Ожидания и раздражение",
    title: "Я жду этого с радостью. Чего?",
    objectives: [
      "заменять предложное дополнение формами darauf, daran, davon",
      "задавать вопросы с worauf, woran, worüber",
      "спрашивать о человеке с помощью предлога + wen",
      "различать sich freuen auf и sich freuen über"
    ],
    theory: [
      {
        h: "darauf, daran, darüber: предлог без существительного",
        p: "Когда глагол с предлогом относится к <strong>вещи</strong> или уже известной ситуации, предлог соединяется с <strong>da-</strong>: <em>Ich warte auf den Bus. Ich warte darauf.</em> <em>Ich denke an die Prüfung. Ich denke daran.</em> Перед гласной вставляется <strong>r</strong>: <em>darauf, daran, darüber</em>. Перед согласной: <em>davon, dafür, davor</em>."
      },
      {
        h: "worauf, woran, worüber: вопрос",
        p: "Чтобы спросить о вещи, употребляют <strong>wo-</strong> (перед гласной <strong>wor-</strong>): <em>Worauf wartest du? Woran denkst du? Worüber ärgerst du dich? Wovor hast du Angst?</em> О <strong>человеке</strong> спрашивают, наоборот, предлогом с <em>wen</em> (винительный) или <em>wem</em> (дательный): <em>Auf wen wartest du? An wen denkst du? Mit wem sprichst du?</em> А в ответе стоит предлог с местоимением: <em>Ich warte auf ihn.</em>"
      },
      {
        h: "sich freuen auf или über",
        p: "<em>Sich freuen</em> требует винительного падежа с двумя предлогами. <strong>Auf</strong> смотрит вперёд, на то, что ещё впереди: <em>Ich freue mich auf das Wochenende.</em> <strong>Über</strong> обычно смотрит на то, что есть или уже произошло: <em>Ich freue mich über das Geschenk.</em> С <em>sich ärgern</em> употребляется <em>über</em>: <em>Er ärgert sich über den Lärm.</em>"
      },
      {
        contrast: "По-русски вместо da- и wo- есть предлог + «это» или «что»: «я думаю <strong>об этом</strong>», «я жду <strong>этого</strong>», «о чём ты думаешь?», «на что ты смотришь?». Принцип тот же, что в немецком: вещи и люди спрашиваются разными словами (<em>что</em> и <em>кто</em>, <em>wo-</em> и <em>wen/wem</em>): «о чём?» после <em>sprechen über</em> соответствует <em>worüber</em>, а «о ком?» это <em>über wen</em>; после <em>denken an</em> будет <em>woran</em> и <em>an wen</em>, так что русский предлог не даёт готового ответа. Отличие в том, что по-немецки предлог и местоимение срастаются в одно слово: <em>daran</em> = «об этом», а предлог не стоит отдельно перед словом. Ещё одно отличие: по-русски радость о будущем часто передаётся как «ждать с нетерпением», а о настоящем как «радоваться», а в немецком один глагол <em>sich freuen</em> и выбор предлога <em>auf</em> или <em>über</em>."
      },
      {
        trap: "Формы с <em>da-</em> и <em>wo-</em> служат для <strong>вещей</strong>. О человеке говорят предлогом с местоимением: <em>Ich warte auf ihn</em>, <em>Ich denke an sie</em>, а в вопросе <em>Auf wen wartest du?</em>. Если по привычке от русского «я жду этого» сказать про человека <em>Ich warte darauf</em>, получится вещь, а не человек. И помни про <strong>r</strong> перед гласной: <em>darauf</em> и <em>worauf</em>, а не «daauf» или «woauf»."
      },
      {
        tip: "Форма с <em>da-</em> может и объявлять следующую фразу: <em>Ich freue mich darauf, dass du kommst.</em> Здесь <em>darauf</em> указывает на предложение с <em>dass</em>."
      }
    ],
    grammar: {
      title: "darauf, daran, worauf, woran",
      note: "Для <b>вещи</b>: <b>da-</b> (<b>dar-</b> перед гласной) в ответе, <b>wo-</b> (<b>wor-</b>) в вопросе. Для <b>человека</b>: предлог + местоимение или <b>wen/wem</b>.",
      table: {
        head: ["глагол + предлог", "ответ (вещь)", "вопрос (вещь)", "вопрос (человек)"],
        rows: [
          ["warten auf", "darauf", "worauf", "auf wen"],
          ["denken an", "daran", "woran", "an wen"],
          ["sich ärgern über", "darüber", "worüber", "über wen"],
          ["sich freuen auf", "darauf", "worauf", "auf wen"],
          ["Angst haben vor", "davor", "wovor", "vor wem"]
        ]
      },
      examples: [
        { tr: "Я с нетерпением жду выходных.", note: "sich freuen auf + винительный: то, что ещё впереди" },
        { tr: "Я жду этого с нетерпением.", note: "darauf вместо auf das Wochenende" },
        { tr: "Чего ты ждёшь с радостью?", note: "worauf: wo + r + auf" },
        { tr: "Он злится из-за шума.", note: "sich ärgern über + винительный" },
        { tr: "Из-за чего ты злишься?", note: "worüber: wo + r + über" },
        { tr: "Я не могу дождаться встречи с ним. Кого ты ждёшь?", note: "для человека: auf ihn, auf wen" }
      ]
    },
    vocab: [
      "с нетерпением ждать, радоваться (sich freuen auf + Akk.: тому, что ещё впереди)",
      "радоваться (sich freuen über + Akk.: тому, что уже есть)",
      "злиться из-за (sich ärgern über + Akk.)",
      "вспоминать (sich erinnern an + Akk.)",
      "говорить о (sprechen über + Akk.)",
      "выходные",
      "подарок",
      "шум",
      "новость",
      "встреча",
      "праздник",
      "сюрприз"
    ],
    exercises: [
      {
        q: "Как спросить «О чём ты думаешь?»",
        opts: ["Woran denkst du?", "Wonach denkst du?", "Wohin denkst du?"],
        why: "<i>Denken an</i> превращается в <b>woran</b> (wo + r + an). Остальные варианты не значат «о чём ты думаешь?»: <i>wonach</i> относится к предлогу <i>nach</i>, а <i>Wohin denkst du?</i> спрашивает о направлении («куда ты думаешь?»), а не о предмете мысли."
      },
      {
        q: "Замени формой с da-: «Ich warte auf den Bus. Ich warte ___.»",
        opts: ["darauf", "daran", "davon"],
        why: "<b>Darauf</b>: <i>warten auf</i> + <i>da-</i> + <i>r</i> перед гласной слова <i>auf</i>."
      },
      {
        q: "Спроси: «Кого ты ждёшь?»",
        opts: ["Auf wen wartest du?", "Worauf wartest du?", "Wen wartest du?"],
        why: "О <b>человеке</b> спрашивают предлогом с <i>wen</i>: <i>Auf wen wartest du?</i> <i>Worauf</i> относится к вещи, а в <i>Wen wartest du</i> нет предлога."
      },
      {
        q: "Вставь вопрос: «___ freust du dich? - Auf das Wochenende.»",
        hint: "вопрос с auf, о вещи",
        why: "<b>Worauf</b>: <i>wo</i> + <i>r</i> + <i>auf</i>. В ответе тот же <i>auf</i>: <i>Auf das Wochenende</i>."
      },
      {
        q: "Вставь: «Er denkt oft an den Urlaub. Er denkt oft ___.»",
        hint: "da- + an",
        why: "<b>Daran</b>: <i>da</i> + <i>r</i> + <i>an</i>. Перед гласной слова <i>an</i> вставляется <b>r</b>, как в <i>darauf</i>."
      },
      {
        q: "Заверши предложение.",
        tr: "Из-за чего ты злишься? Я злюсь из-за шума.",
        why: "<i>Worüber ärgerst du dich? Ich ärgere mich über den Lärm.</i> <i>Sich ärgern über + винительный</i>, а в вопросе <i>wor-</i> перед гласной."
      },
      {
        q: "Соедини каждое предложение с его значением.",
        pairs: ["Чего ты ждёшь?", "Я думаю об этом.", "Кого ты ждёшь?", "Я думаю о нём."]
      },
      {
        q: "Переведи: «Я часто об этом думаю.» (используй denken)",
        why: "<i>Ich denke oft daran</i>: «об этом» превращается в <i>daran</i>. Подходит и <i>Oft denke ich daran</i>."
      },
      {
        tr: "Чего ты ждёшь с радостью? Я с нетерпением жду выходных. А из-за чего ты разозлился? Из-за шума. Я часто злюсь из-за этого.",
        why: "В <i>freust</i> сочетание <b>eu</b> читается [ɔʏ]; в <i>Wochenende</i> буква <b>w</b> это [v], а <b>ch</b> это [x]; в <i>über</i> и <i>darüber</i> звук <b>ü</b> округлённый."
      },
      {
        tr: "Я с нетерпением жду выходных и уже думаю об этом.",
        why: "В <i>freue</i> сочетание <b>eu</b> читается [ɔʏ]; в <i>mich</i> сочетание <b>ch</b> это [ç], а в <i>Wochenende</i> это [x]; в <i>schon</i> сочетание <b>sch</b> читается [ʃ]."
      }
    ]
  },
  "lesson:b1-u02-l3": {
    theme: "Описывать людей и вещи",
    title: "Книга, которую я прочитал",
    objectives: [
      "построить относительное предложение с der, die, das",
      "выбирать род и число по существительному, а падеж по роли в относительном предложении",
      "использовать относительные местоимения в именительном, винительном и дательном падежах",
      "построить относительное предложение с предлогом"
    ],
    theory: [
      {
        h: "Относительное местоимение",
        p: "<strong>Относительное предложение</strong> даёт информацию о существительном. Оно начинается с <strong>относительного местоимения</strong>, спрягаемый глагол в нём стоит <strong>в конце</strong>, а от главного предложения оно <strong>отделяется запятыми</strong>: <em>Das Buch, das ich gelesen habe, ist spannend.</em> При Perfekt в конце стоят причастие и вспомогательный глагол: <em>gelesen habe</em>."
      },
      {
        h: "Два вопроса для выбора формы",
        p: "<strong>Род и число</strong> берутся от существительного, к которому относится местоимение (<em>Buch</em> среднего рода, значит <em>das</em>). <strong>Падеж</strong> зависит от роли местоимения внутри относительного предложения: подлежащее (именительный), прямое дополнение (винительный) или косвенное дополнение, например получатель при <em>geben</em> или объект при <em>helfen</em> (дательный): <em>das Buch, das ich den Kindern gebe</em> (то, что отдают: винительный), <em>die Kinder, denen ich das Buch gebe</em> (тот, кто получает: дательный). В трёх изученных здесь падежах формы совпадают с формами определённого артикля, кроме дательного множественного, где стоит <strong>denen</strong> (родительный падеж, <em>dessen, deren</em>, появится позже)."
      },
      {
        h: "С предлогом",
        p: "Предлог стоит <strong>перед</strong> местоимением и определяет его падеж: <em>Der Mann, mit dem ich spreche, ist mein Chef. Die Freundin, auf die ich warte, kommt aus Rom.</em> Есть и формы родительного падежа (<em>dessen, deren</em>), но пока они не нужны."
      },
      {
        contrast: "Тебе это знакомо: русское «который» тоже берёт <strong>род и число</strong> от существительного, а <strong>падеж</strong> от своей роли в придаточном: «книга, <em>которую</em> я читал», «человек, <em>с которым</em> я говорю». Правило то же, что в немецком. Разница в том, как это выглядит: в русском падеж и род видны по окончанию («которого, которой, которым»), а в немецком относительное местоимение в основном совпадает с формами артикля (<em>der, den, dem</em>; исключение — дательный множественного <em>denen</em>). И род берётся от <strong>немецкого</strong> слова, а не от русского: <em>das Mädchen, das</em> («девочка, которая», но в немецком средний род). Русское «что» в роли относительного слова после «всё» по-немецки передаётся словом <em>was</em>: «всё, что» это <em>alles, was</em>, а не <em>alles, das</em>. После конкретного существительного вроде <em>Buch</em> стоит <em>das</em>. И запятые стоят всегда, как и по-русски."
      },
      {
        trap: "Не путай местоимение <em>das</em> с союзом <em>dass</em>: <em>das Buch, das ich lese</em> (относительное, относится к <em>Buch</em>) и <em>Ich glaube, dass du recht hast</em> (вводит предложение). Другая ловушка это падеж: в <em>Die Frau, der ich geholfen habe</em> стоит <em>der</em>, потому что <em>helfen</em> требует дательного, хотя <em>Frau</em> стоит в именительном. И не выбирай форму по русскому роду слова: в единственном числе <em>das Mädchen, das</em>, а не «die Mädchen, die» (<em>die Mädchen, die</em> это уже множественное число: «девочки, которые»)."
      },
      {
        tip: "Прежде чем писать относительное предложение, задай себе два вопроса: к какому существительному относится местоимение (род и число)? И какую роль оно играет внутри относительного предложения (падеж)? Два ответа дают форму."
      }
    ],
    grammar: {
      title: "Относительное предложение",
      note: "Относительное местоимение = <b>род и число</b> существительного, <b>падеж</b> по роли в относительном предложении. Глагол <b>в конце</b>, предложение между <b>запятыми</b>.",
      table: {
        head: ["падеж", "м.", "ж.", "ср.", "мн. ч."],
        rows: [
          ["именительный", "der", "die", "das", "die"],
          ["винительный", "den", "die", "das", "die"],
          ["дательный", "dem", "der", "dem", "denen"]
        ]
      },
      examples: [
        { tr: "Мужчина, который стоит там, мой учитель.", note: "der: мужской род, подлежащее относительного предложения" },
        { tr: "Книга, которую я прочитал, захватывающая.", note: "das: средний род, прямое дополнение" },
        { tr: "Женщину, которой я помог, зовут Эва.", note: "der: женский род, дательный с helfen" },
        { tr: "Детям, которым я даю книгу, по семь лет.", note: "denen: дательный множественного числа" },
        { tr: "Мужчина, с которым я разговариваю, мой начальник.", note: "mit dem: предлог стоит перед местоимением" },
        { tr: "Подруга, которую я жду, родом из Рима.", note: "auf die: warten auf + винительный" }
      ]
    },
    vocab: [
      "роман",
      "фильм",
      "сосед",
      "коллега (ж.)",
      "ключ",
      "сумка",
      "мобильный телефон",
      "очки",
      "магазин",
      "захватывающий",
      "терять",
      "советовать, рекомендовать"
    ],
    exercises: [
      {
        q: "Выбери относительное местоимение: «Der Film, ___ wir gestern gesehen haben, war lang.»",
        opts: ["der", "den", "dem"],
        why: "<i>Film</i> мужского рода, а в относительном предложении это прямое дополнение (<i>wir haben den Film gesehen</i>): значит <b>den</b>."
      },
      {
        q: "Выбери относительное местоимение: «Das ist der Kollege, mit ___ ich arbeite.»",
        opts: ["dem", "den", "der"],
        why: "<i>Kollege</i> мужского рода, а <i>mit</i> требует дательного: <b>dem</b>. Предлог стоит перед местоимением."
      },
      {
        q: "Вставь: «Das ist das Buch, ___ ich gelesen habe.»",
        hint: "средний род, винительный",
        why: "<b>Das</b>: <i>Buch</i> среднего рода, а в относительном предложении это прямое дополнение (<i>das</i> в винительном падеже совпадает с именительным)."
      },
      {
        q: "Вставь: «Die Frau, ___ ich gestern getroffen habe, heißt Eva.»",
        hint: "женский род, винительный",
        why: "<b>Die</b>: <i>Frau</i> женского рода, а в относительном предложении это прямое дополнение. У женского рода <i>die</i> и в именительном, и в винительном падеже."
      },
      {
        q: "Вставь: «Die Kinder, ___ ich das Buch gebe, sind sieben Jahre alt.»",
        hint: "множественное число, дательный",
        why: "<b>Denen</b>: дательный множественного числа. В трёх изученных здесь падежах относительное местоимение совпадает с определённым артиклем, кроме дательного множественного: <i>denen</i>."
      },
      {
        q: "Заверши предложение.",
        tr: "Это ключ, который я потерял.",
        why: "<i>Das ist der Schlüssel, den ich verloren habe</i>: <i>den</i>, потому что <i>Schlüssel</i> мужского рода и это прямое дополнение, а <i>verloren</i> с <i>habe</i> стоят в конце."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Это сумка, которую я купил вчера.",
        why: "<i>Das ist die Tasche, die ich gestern gekauft habe.</i> После запятой спрягаемый глагол <i>habe</i> стоит в конце, перед ним <i>gekauft</i>."
      },
      {
        q: "Переведи: «Фильм, который мы посмотрели, был длинным.»",
        why: "<i>Der Film, den wir gesehen haben, war lang</i>: <i>den</i> (мужской род, дополнение), <i>gesehen haben</i> в конце относительного предложения, а главная часть продолжается словом <i>war</i>."
      },
      {
        tr: "Это книга, которую я прочитал. Это захватывающий роман. Коллега, которой я посоветовал роман, тоже считает его захватывающим.",
        why: "В <i>spannend</i> начальное <b>sp</b> читается [ʃp]; в <i>empfohlen</i> сочетание <b>pf</b> это аффриката [pf]; в <i>ich</i> сочетание <b>ch</b> это [ç]."
      },
      {
        tr: "Ключ, который я потерял, лежал в моей сумке.",
        why: "В <i>Schlüssel</i> сочетание <b>sch</b> читается [ʃ], а <b>ü</b> округлённый; в <i>verloren</i> буква <b>v</b> читается [f], а в <i>war</i> буква <b>w</b> читается [v]."
      }
    ]
  },
  "lesson:b1-u02-l4": {
    theme: "Говорить обобщённо",
    title: "Кто-то, никто, каждый",
    objectives: [
      "использовать jemand и niemand в винительном и дательном падежах",
      "использовать jeder (единственное число) и alle (множественное число)",
      "использовать etwas и nichts",
      "строить отрицание без лишнего nicht"
    ],
    theory: [
      {
        h: "jemand и niemand",
        p: "<strong>Jemand</strong> (кто-то) и <strong>niemand</strong> (никто) говорят о людях обобщённо. Они могут оставаться неизменными или принимать <em>-en</em> в винительном падеже и <em>-em</em> в дательном: <em>Ich habe niemanden gesehen</em> или <em>Ich habe niemand gesehen</em>. <em>Ich habe jemandem geholfen</em> или <em>Ich habe jemand geholfen</em>. Обе формы правильны, и в письменной речи тоже; формы с окончанием делают падеж заметнее."
      },
      {
        h: "jeder и alle",
        p: "<strong>Jeder</strong> (каждый) стоит в <strong>единственном числе</strong>: <em>Jeder weiß das.</em> Склоняется как <em>dieser</em>: <em>jeder, jeden, jedem</em> (<em>Ich kenne jeden hier</em>). <strong>Alle</strong> (все) стоит во <strong>множественном числе</strong>: <em>Alle sind da. Alle wissen das.</em>"
      },
      {
        h: "etwas и nichts",
        p: "<strong>Etwas</strong> (что-то) и <strong>nichts</strong> (ничего) не изменяются: <em>Ich habe etwas gehört. Ich habe nichts gesehen.</em> Прилагательное после них пишется с большой буквы и принимает <em>-es</em> в именительном и винительном падежах (<em>etwas Neues, nichts Besonderes</em>), <em>-em</em> в дательном (<em>mit etwas Neuem, mit nichts Besonderem</em>)."
      },
      {
        contrast: "По-русски отрицание удваивается: «Я <strong>никого не</strong> видел, <strong>ничего не</strong> слышал». В предложении с глаголом без «не» после «никто» и «ничего» не обойтись, даже перед глаголом: «Никто <strong>не</strong> звонил». В немецком отрицание уже заключено в <em>niemand</em> и <em>nichts</em>, и <em>nicht</em> не добавляется: <em>Ich habe niemanden gesehen. Ich habe nichts gemacht. Niemand hat angerufen.</em> Остальное соответствует: «кто-то, кто-нибудь» это <em>jemand</em>, «каждый» это <em>jeder</em> (единственное число), «все» это <em>alle</em> (множественное число). И ещё одно отличие: прилагательное после <em>etwas</em> и <em>nichts</em> пишется по-немецки с большой буквы (<em>etwas Neues</em>), а по-русски «что-то новое» с маленькой."
      },
      {
        trap: "По привычке от русского «не ... никого» легко написать <em>Ich habe nicht niemanden gesehen</em>. Но в немецком отрицания не накапливаются, как в русском, и смысл меняется: <em>Ich habe nicht nichts gehört</em> значит, что что-то я всё-таки слышал. И как по-русски: <em>jeder</em> в единственном числе (<em>Jeder weiß das</em>, с <em>weiß</em>, 3-е лицо единственного числа), а <em>alle</em> требует множественного: <em>Alle wissen das</em>."
      },
      {
        tip: "Для «кто-то другой» говорят <em>jemand anders</em>. Для общего вопроса <em>Hat jemand eine Frage?</em> звучит естественнее всего."
      }
    ],
    grammar: {
      title: "jemand, niemand, jeder",
      note: "<b>jemand</b> и <b>niemand</b>: без изменений или с <b>-en</b> (вин.) и <b>-em</b> (дат.). <b>jeder</b> в единственном числе, <b>alle</b> во множественном. <b>nichts</b> и <b>niemand</b> отрицают сами: лишнего <b>nicht</b> не нужно.",
      table: {
        head: ["", "именительный", "винительный", "дательный"],
        rows: [
          ["jemand", "jemand", "jemanden, jemand", "jemandem, jemand"],
          ["niemand", "niemand", "niemanden, niemand", "niemandem, niemand"],
          ["jeder (м.)", "jeder", "jeden", "jedem"],
          ["alle (мн. ч.)", "alle", "alle", "allen"]
        ]
      },
      examples: [
        { tr: "Кто-нибудь видел мой ключ?", note: "jemand в именительном падеже" },
        { tr: "Я никого не видел.", note: "niemanden: винительный, никакого nicht" },
        { tr: "Я помог кому-то.", note: "jemandem: дательный с helfen" },
        { tr: "Каждый это знает.", note: "jeder, единственное число: weiß" },
        { tr: "Все здесь.", note: "alle, множественное число: sind" },
        { tr: "Я ничего не слышал.", note: "nichts: никакого nicht" }
      ]
    },
    vocab: [
      "кто-то",
      "никто",
      "каждый (ед. ч.)",
      "все (мн. ч.)",
      "что-то",
      "ничего",
      "особа, лицо",
      "человек (мн. ч. die Menschen: люди)",
      "проблема",
      "вопрос",
      "ответ",
      "тайна"
    ],
    exercises: [
      {
        q: "Как сказать «Я ничего не сделал»?",
        opts: [
          "Ich habe nichts gemacht.",
          "Ich habe niemanden gemacht.",
          "Ich habe etwas nicht gemacht."
        ],
        why: "<b>Nichts</b> уже содержит отрицание. <i>Niemanden</i> относится к людям, а <i>etwas nicht</i> значит «кое-чего я не сделал»."
      },
      {
        q: "Какое предложение верно?",
        opts: ["Jeder weiß das.", "Jeder wissen das.", "Jeder wisst das."],
        why: "<b>Jeder</b> стоит в единственном числе: глагол в 3-м лице единственного числа, <i>weiß</i>."
      },
      {
        q: "Какие предложения верны?",
        opts: [
          "Ich kenne niemanden hier.",
          "Hat jemand Fragen?",
          "Alle sind da.",
          "Jeder sind da.",
          "Alle ist da."
        ],
        why: "Первые три верны. <i>Jeder</i> стоит в единственном числе, поэтому в 4 глагол во множественном числе неверен; <i>alle</i> стоит во множественном числе, поэтому в 5 глагол в единственном числе неверен."
      },
      {
        q: "Вставь: «Ich habe ___ gesehen.» (я никого не видел)",
        hint: "никто, винительный",
        why: "<b>Niemanden</b>: винительный падеж с окончанием; правильно и <i>niemand</i>. Никакого <i>nicht</i>."
      },
      {
        q: "Вставь: «Ich habe ___ geholfen.» (кому-то)",
        hint: "кто-то, дательный",
        why: "<b>Jemandem</b>: <i>helfen</i> требует дательного падежа. Правильно и <i>jemand</i> без окончания."
      },
      {
        q: "Вставь: «___ weiß das.» (каждый)",
        hint: "каждый, единственное число",
        why: "<b>Jeder</b>: единственное число, с <i>weiß</i>. Если бы предложение было во множественном числе, понадобилось бы <i>alle</i>."
      },
      {
        q: "Вставь: «Ich habe gestern ___ gegessen.» (ничего)",
        hint: "ничего",
        why: "<b>Nichts</b>: не изменяется и не требует <i>nicht</i>."
      },
      {
        q: "Заверши предложение.",
        tr: "Я никого не видел и ничего не слышал.",
        why: "<i>Ich habe niemanden gesehen und nichts gehört</i>: каждое местоимение отрицает своё дополнение, а русскому «не» не соответствует никакое дополнительное <i>nicht</i>."
      },
      {
        tr: "Кто-нибудь видел мои очки? Нет, никто их не видел. Каждый их ищет, но мы ничего не находим.",
        why: "В <i>jemand</i> и <i>jeder</i> буква <b>j</b> читается [j]; в <i>niemand</i> сочетание <b>ie</b> долгое [iː]; в <i>sucht</i> сочетание <b>ch</b> это [x], а в <i>nichts</i> это [ç]; в <i>meine</i> сочетание <b>ei</b> это [aɪ]."
      },
      {
        tr: "Я никого не видел и ничего не слышал.",
        why: "В <i>niemanden</i> сочетание <b>ie</b> долгое [iː]; в <i>ich</i> и <i>nichts</i> сочетание <b>ch</b> это [ç]; в <i>gehört</i> звук <b>ö</b> долгий и округлённый [øː]."
      }
    ]
  },
  "lesson:b1-u02-test": {
    theme: "Проверка",
    title: "Тест: О чём ты думаешь?",
    objectives: [
      "проверить глаголы с предлогом, darauf и worauf, относительные предложения, jemand, niemand и jeder"
    ],
    theory: [
      {
        p: "Десять вопросов по всему разделу. Чтобы пройти, нужно набрать 70%. Не перечитывай уроки во время ответов: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        q: "Вставь: «Ich warte ___ dich.»",
        hint: "ждать",
        why: "<b>Auf</b>: <i>warten auf + винительный</i>."
      },
      {
        q: "Вставь: «Sie hat Angst ___ dem Test.»",
        hint: "бояться",
        why: "<b>Vor</b>: <i>Angst haben vor + дательный</i>."
      },
      {
        q: "Вставь вопрос: «___ denkst du? - An den Urlaub.»",
        hint: "вопрос с an, о вещи",
        why: "<b>Woran</b>: <i>denken an</i> + <i>wo</i> + <i>r</i> перед гласной."
      },
      {
        q: "Вставь: «Das ist der Mann, ___ ich gestern gesehen habe.»",
        hint: "мужской род, винительный",
        why: "<b>Den</b>: <i>Mann</i> мужского рода, а в относительном предложении это прямое дополнение."
      },
      {
        q: "Вставь: «Das Buch, ___ ich gelesen habe, ist spannend.»",
        hint: "средний род, винительный",
        why: "<b>Das</b>: средний род, прямое дополнение относительного предложения."
      },
      {
        q: "Вставь: «Ich habe ___ gesehen.» (я никого не видел)",
        hint: "никто, винительный",
        why: "<b>Niemanden</b> (или <i>niemand</i>, тоже правильно), без <i>nicht</i>."
      },
      {
        q: "Ты уже получил подарок и рад ему. Какое предложение верно?",
        opts: [
          "Ich freue mich über das Geschenk.",
          "Ich freue mich für das Geschenk.",
          "Ich freue mich mit das Geschenk."
        ],
        why: "<b>Sich freuen über + винительный</b> для того, что уже есть. С <i>auf</i> смотрят вперёд (<i>Ich freue mich auf das Geschenk</i> относится к событию, которого ты ещё ждёшь, например к моменту, когда откроешь подарок)."
      },
      {
        q: "Выбери относительное местоимение: «Die Frau, mit ___ ich spreche, ist meine Chefin.»",
        opts: ["der", "die", "dem"],
        why: "<i>Frau</i> женского рода, а <i>mit</i> требует дательного: <b>der</b>."
      },
      {
        tr: "Я жду тебя. Женщина, которая стоит там, боится теста. Никто ей не помогает.",
        why: "В <i>warte</i> буква <b>w</b> это [v]; в <i>steht</i> начальное <b>st</b> это [ʃt]; в <i>niemand</i> сочетание <b>ie</b> долгое [iː]; в <i>dich</i> сочетание <b>ch</b> это [ç]."
      },
      {
        tr: "Я часто думаю о книге, которую прочитал.",
        why: "В <i>ich</i> сочетание <b>ch</b> это [ç], а в <i>Buch</i> это [x]; гласная <b>u</b> в <i>Buch</i> долгая [uː]; в <i>gelesen</i> буква <b>s</b> звонкая [z]."
      }
    ]
  }
});

LINGUAI.addStrings("ru", {
  "unit:b1-u03": {
    title: "Учреждения и договоры",
    grammarNote: "пассив (Vorgangspassiv) в настоящем времени и в Präteritum · родительный падеж и wegen, während, innerhalb · um ... zu и damit · официальный регистр"
  },
  "lesson:b1-u03-l1": {
    theme: "Бюрократия",
    title: "Регистрация по месту жительства",
    objectives: [
      "понимать и образовывать пассив с werden в настоящем времени и в Präteritum",
      "сказать, кто выполняет действие, с помощью von + дательный падеж (Dativ), когда это нужно",
      "различать процесс (wird geprüft) и результат (ist geprüft)",
      "общаться у окошка в учреждении в официальном регистре"
    ],
    theory: [
      {
        h: "Пассив с werden",
        p: "Пассив (страдательный залог) выдвигает на первый план <strong>то, что происходит</strong>, а не того, кто это делает. Он образуется из спрягаемого <strong>werden</strong> и <strong>Partizip II</strong> (причастия II) в конце: <em>Das Formular wird ausgefüllt.</em> В прошедшем времени берут Präteritum от <em>werden</em>: <em>Das Formular wurde ausgefüllt.</em> Дополнение из активного предложения становится подлежащим: <em>Die Beamtin prüft den Ausweis</em> превращается в <em>Der Ausweis wird geprüft.</em>"
      },
      {
        h: "Кто действует: von + дательный падеж",
        p: "Если нужно назвать исполнителя, добавляют <strong>von + Dativ</strong>: <em>Der Ausweis wird von der Beamtin geprüft.</em> Очень часто исполнителя не называют: он очевиден или неважен: <em>Termine werden online vergeben.</em> Поэтому пассив так типичен для бланков, объявлений и учреждений."
      },
      {
        h: "У окошка: официальный регистр",
        p: "В учреждении говорят <strong>Sie</strong>, с <em>Herr</em> или <em>Frau</em> и фамилией (без имени и отчества, как это принято по-русски). Просьбу формулируют с <em>ich möchte</em> или в Konjunktiv II: <em>Ich möchte mich anmelden. Könnten Sie mir helfen?</em> <strong>Anmeldung</strong> — это регистрация своего адреса в Bürgeramt; обычно её нужно сделать в течение двух недель после переезда."
      },
      {
        contrast: "В русском тоже есть два способа: краткое причастие (<em>бланк заполнен</em>) и глагол на <em>-ся</em> (<em>бланк заполняется</em>). Это удобное соответствие: <em>заполняется</em> — это <em>wird ausgefüllt</em> (процесс), а <em>заполнен</em> — <em>ist ausgefüllt</em> (результат). Исполнитель по-русски стоит в творительном падеже (<em>проверяется сотрудницей</em>), а по-немецки — после <em>von</em> в дательном: <em>von der Beamtin</em>. Вспомогательный глагол один, <strong>werden</strong>, а причастие не меняется по роду и числу: <em>der Ausweis wird geprüft</em>, <em>die Karte wird geprüft</em>, <em>die Formulare werden geprüft</em>, тогда как по-русски причастие согласуется: <em>проверен, проверена, проверены</em>."
      },
      {
        trap: "<em>Das Formular wird ausgefüllt</em> выдвигает на первый план <strong>действие</strong> заполнения, не говоря, что оно идёт прямо сейчас: это может быть обычная процедура или то, что произойдёт позже. <em>Das Formular ist ausgefüllt</em> — правильное предложение, но оно описывает <strong>результат</strong>: бланк уже заполнен. Это не одно и то же: с <em>wird</em> мы смотрим на действие, с <em>ist</em> — на состояние, которое осталось после него. Русская форма <em>был заполнен</em> легко подталкивает к <em>war ausgefüllt</em>, но по смыслу <em>wurde geprüft</em> — это процесс в прошлом (<em>werden</em>), а <em>war geprüft</em> описывает прошлое состояние."
      },
      {
        tip: "Чтобы перейти от активного залога к пассиву, найди дополнение в винительном падеже (Akkusativ): оно становится подлежащим. <em>Man gibt das Formular ab</em> превращается в <em>Das Formular wird abgegeben.</em> По-русски это похоже на неопределённо-личное предложение (<em>бланк сдают</em>). У глагола с отделяемой приставкой Partizip II пишется слитно: <em>abgegeben, ausgefüllt, angemeldet</em>."
      }
    ],
    grammar: {
      title: "Пассив в настоящем времени и в Präteritum",
      note: "<b>werden</b> + <b>Partizip II</b> в конце: <b>wird geprüft</b> (настоящее), <b>wurde geprüft</b> (Präteritum). Исполнитель, если он назван, обычно вводится через <b>von + Dativ</b>.",
      table: {
        head: ["", "настоящее время", "Präteritum"],
        rows: [
          ["ich", "werde geprüft", "wurde geprüft"],
          ["du", "wirst geprüft", "wurdest geprüft"],
          ["er/sie/es", "wird geprüft", "wurde geprüft"],
          ["wir", "werden geprüft", "wurden geprüft"],
          ["ihr", "werdet geprüft", "wurdet geprüft"],
          ["sie/Sie", "werden geprüft", "wurden geprüft"]
        ]
      },
      examples: [
        { tr: "Бланк заполняется.", note: "werden + Partizip II: действие на первом плане" },
        { tr: "Удостоверение личности проверяется.", note: "причастие не меняется по роду" },
        { tr: "Регистрацию подтвердили вчера.", note: "wurde: Präteritum от werden" },
        { tr: "Записи на приём распределяются онлайн.", note: "без исполнителя, множественное число: werden" },
        { tr: "Справку выдали сразу.", note: "причастие глагола с отделяемой приставкой: ausgestellt" },
        { tr: "Бланк проверяется сотрудницей.", note: "von + Dativ: von der Beamtin" }
      ]
    },
    vocab: [
      "регистрация по месту жительства",
      "управление по обслуживанию граждан",
      "немецкий налоговый идентификатор (Steuer-ID)",
      "приём, назначенное время",
      "бланк, формуляр",
      "справка, свидетельство",
      "удостоверение личности",
      "окошко, стойка",
      "зарегистрироваться по месту жительства (sich anmelden)",
      "заполнять",
      "сдавать, подавать",
      "выдавать"
    ],
    exercises: [
      {
        q: "Какое предложение значит «Бланк заполняется»?",
        opts: ["Das Formular wird ausgefüllt.", "Das Formular ist ausgefüllt.", "Das Formular hat ausgefüllt."],
        why: "<b>Wird ausgefüllt</b>: <i>werden</i> + Partizip II, процесс. <i>Ist ausgefüllt</i> — правильное предложение, но оно говорит, что бланк уже заполнен; <i>Das Formular hat ausgefüllt</i> — активный залог: бланк оказывается тем, кто заполняет, и смысла нет."
      },
      {
        q: "Вчера заявление проверили. Какое предложение?",
        opts: [
          "Der Antrag wurde gestern geprüft.",
          "Der Antrag wird gestern geprüft.",
          "Der Antrag werden gestern geprüft."
        ],
        why: "<b>Wurde geprüft</b>: Präteritum от <i>werden</i>. <i>Wird</i> — настоящее время, а <i>werden</i> не согласуется с единственным числом <i>Antrag</i>."
      },
      {
        q: "Какое предложение правильное?",
        opts: [
          "Der Ausweis wird von der Beamtin geprüft.",
          "Der Ausweis wird von die Beamtin geprüft.",
          "Der Ausweis wird von der Beamtin prüfen."
        ],
        why: "<b>Von + Dativ</b>: <i>von der Beamtin</i>. Partizip II (<i>geprüft</i>) стоит в конце, а не инфинитив."
      },
      {
        q: "Вставь: «Das Formular ___ ausgefüllt.»",
        hint: "werden, настоящее время",
        why: "<b>Wird</b>: подлежащее в единственном числе, пассив процесса в настоящем времени."
      },
      {
        q: "Вставь: «Der Pass ___ gestern ausgestellt.»",
        hint: "werden, Präteritum",
        why: "<b>Wurde</b>: подсказка требует Präteritum от <i>werden</i>, то есть <i>wurde</i>. Одного <i>gestern</i> мало: пассив в Perfekt (<i>ist ... ausgestellt worden</i>) — другая форма, здесь не нужная."
      },
      {
        q: "Дополни предложение.",
        tr: "Бланк сдаётся у окошка (пассив в настоящем времени).",
        why: "<i>Das Formular wird am Schalter abgegeben.</i> <i>Wird</i> + Partizip II <i>abgegeben</i>, который пишется слитно."
      },
      {
        q: "Соедини каждое предложение с его значением.",
        pairs: [
          "Бланк заполняется.",
          "Удостоверение личности проверили.",
          "Запись на приём назначается.",
          "Справка выдана."
        ]
      },
      {
        q: "Переведи: «Заявление проверяется.»",
        why: "<i>Der Antrag wird geprüft</i>: <i>werden</i> + Partizip II. Подойдёт и <i>überprüft</i>."
      },
      {
        tr: "Добрый день, я хотел бы зарегистрироваться по месту жительства. Бланк сдаётся у окошка. Документ проверяется, и справку выдают сразу.",
        why: "В <i>möchte</i> звук <b>ö</b> произносится с округлёнными губами (это не русское «ё» и не «э»), а <b>ch</b> — это [ç], мягкий выдох без русского «х»; в <i>Schalter</i> <b>sch</b> — [ʃ], как «ш»; в <i>Ausweis</i> <b>au</b> — [aʊ], а <b>w</b> — [v], как «в»; в <i>geprüft</i> <b>ü</b> — округлённый звук, не «ю»."
      },
      {
        tr: "Добрый день, я хотел бы зарегистрироваться по месту жительства. Бланк уже заполнен.",
        why: "В <i>ich</i> <b>ch</b> — [ç]; в <i>schon</i> <b>sch</b> — [ʃ], «ш»; в <i>wurde</i> <b>w</b> — [v], «в»; в <i>ausgefüllt</i> <b>ü</b> — округлённый звук, не «ю»."
      }
    ]
  },
  "lesson:b1-u03-l2": {
    theme: "Банк и аренда",
    title: "Банк и договор аренды",
    objectives: [
      "использовать родительный падеж (Genitiv), чтобы сказать, кому что принадлежит",
      "узнавать окончания -(e)s у мужского и среднего рода и -(e)n у слабых существительных мужского рода",
      "использовать wegen, während и innerhalb с родительным падежом",
      "говорить у банковского окошка в официальном регистре"
    ],
    theory: [
      {
        h: "Родительный падеж: второй падеж",
        p: "<strong>Genitiv</strong> (родительный падеж) выражает принадлежность или отношение и обычно стоит <strong>после</strong> существительного, к которому относится (с именами собственными порядок обратный: <em>Annas Konto</em>): <em>der Vertrag des Vermieters</em>, <em>die Höhe der Miete</em>. Меняется артикль: у мужского и среднего рода <strong>des</strong>, у женского и множественного числа <strong>der</strong>. У мужского и среднего рода большинство существительных получает ещё <strong>-s</strong> или <strong>-es</strong>: <em>des Vermieters, des Vertrags, des Hauses</em>. Слабые существительные мужского рода получают <strong>-(e)n</strong>: <em>des Kunden, des Studenten</em>."
      },
      {
        h: "wegen, während, innerhalb",
        p: "Некоторые предлоги требуют родительного падежа: <strong>wegen</strong> (из-за), <strong>während</strong> (во время), <strong>innerhalb</strong> (в течение, в пределах). <em>Wegen des Umzugs brauche ich ein neues Konto. Während des Urlaubs habe ich viel gelesen. Innerhalb einer Woche bekommen Sie Ihre Karte.</em> В разговорной речи после <em>wegen</em> часто слышен и дательный падеж; в письменных текстах и в учреждениях ожидается родительный."
      },
      {
        h: "Имена собственные и von + дательный падеж",
        p: "С <strong>именем собственным</strong> родительный падеж получает <em>-s</em> и стоит <strong>перед</strong> существительным, без апострофа: <em>Annas Konto</em>. Если имя оканчивается на шипящий или свистящий (<em>-s, -x, -z, -ß</em>), ставится только апостроф: <em>Hans’ Konto, Max’ Konto</em>. В разговорной речи его часто заменяют на <strong>von + Dativ</strong>: <em>das Konto von meinem Bruder</em>."
      },
      {
        contrast: "Порядок слов тебе знаком: русское <em>договор арендодателя</em> и немецкое <em>der Vertrag des Vermieters</em> строятся одинаково, владелец стоит после. Но есть три различия. Во-первых, по-русски падеж виден по окончанию самого существительного (<em>арендодателя, аренды</em>), а по-немецки его показывает <strong>артикль</strong> (<em>des, der</em>), а само существительное в единственном числе меняется только у мужского и среднего рода. Во-вторых, русский родительный падеж встречается повсюду (<em>нет времени, пять домов, много людей</em>), а в немецком он встречается реже: в разговорной речи часто говорят <em>von</em> + Dativ, а родительный остаётся для письменной речи и для предлогов вроде <em>wegen</em> и <em>während</em>. В-третьих, с именами собственными порядок обратный: <em>Annas Konto</em>, а не «счёт Анны»."
      },
      {
        trap: "Русские <em>из-за</em>, <em>во время</em> и <em>в течение</em> тоже требуют родительного падежа, так что <em>wegen des Umzugs</em> получится само. Ошибка в другом: по привычке к русскому родительному (<em>пять домов, нет времени</em>) его ставят там, где в немецком он не нужен: <em>fünf Häuser</em>, <em>keine Zeit</em> без всякого родительного. <em>Während</em> может быть и союзом, и тогда глагол уходит в конец: <em>Während ich arbeite, ...</em> (по-русски <em>пока</em> или <em>в то время как</em>). Как предлог (<em>während des Urlaubs</em>) оно требует родительного падежа, и спрягаемого глагола после него нет. У женского рода существительное не меняется: <em>die Höhe der Miete</em>."
      },
      {
        tip: "У банковского окошка говори <em>Sie</em>: <em>Ich möchte ein Konto eröffnen. Könnten Sie mir bitte das Formular geben?</em> Для официального регистра не нужны сложные слова, нужны полные предложения и глагол на своём месте."
      }
    ],
    grammar: {
      title: "Родительный падеж и wegen, während, innerhalb",
      note: "Genitiv: <b>des</b> (м. и ср. р.) + существительное на <b>-(e)s</b> (слабые существительные мужского рода: <b>-(e)n</b>, <i>des Kunden</i>), <b>der</b> (ж. р. и мн. число). Обычно стоит <b>после</b> существительного, которому принадлежит (имена собственные идут перед ним: <i>Annas Konto</i>). С <b>wegen, während, innerhalb</b>.",
      table: {
        head: ["", "м. р.", "ж. р.", "ср. р.", "мн. ч."],
        rows: [
          ["артикль", "des", "der", "des", "der"],
          ["пример", "des Vermieters", "der Miete", "des Kontos", "der Mieter"]
        ]
      },
      examples: [
        { tr: "Это договор арендодателя.", note: "des Vermieters: мужской род, существительное на -s" },
        { tr: "Размер арендной платы указан в договоре.", note: "der Miete: женский род, существительное не меняется" },
        { tr: "Из-за переезда мне нужен новый счёт.", note: "wegen + Genitiv: des Umzugs" },
        { tr: "Во время отпуска я много читал.", note: "während + Genitiv: des Urlaubs" },
        { tr: "В течение недели Вы получите карту.", note: "innerhalb + Genitiv: einer Woche" },
        { tr: "Счёт Анны находится в другом банке.", note: "имя собственное: Annas, перед существительным" }
      ]
    },
    vocab: [
      "договор аренды",
      "счёт (в банке)",
      "арендная плата, квартплата",
      "арендодатель (хозяин квартиры)",
      "арендатор, съёмщик",
      "залог, депозит",
      "расторжение договора, уведомление о выезде",
      "срок",
      "банковский перевод",
      "открыть (счёт)",
      "подписать",
      "сделать перевод"
    ],
    exercises: [
      {
        q: "Какое предложение правильное?",
        opts: [
          "Die Höhe der Miete steht im Vertrag.",
          "Die Höhe den Miete steht im Vertrag.",
          "Die Höhe Miete steht im Vertrag."
        ],
        why: "<b>Der Miete</b>: <i>Miete</i> женского рода, а родительный падеж женского рода — <i>der</i>. <i>Den</i> не форма женского рода в единственном числе, а без артикля не показан падеж."
      },
      {
        q: "Вставь: «Das ist der Vertrag ___ Vermieters.»",
        hint: "Genitiv мужского рода",
        why: "<b>Des</b>: родительный падеж мужского рода, и существительное получает <i>-s</i> (<i>des Vermieters</i>)."
      },
      {
        q: "Вставь: «Die Höhe ___ Miete steht im Vertrag.»",
        hint: "Genitiv женского рода",
        why: "<b>Der</b>: родительный падеж женского рода в единственном числе. Существительное <i>Miete</i> не меняется."
      },
      {
        q: "Дополни предложение.",
        tr: "Во время отпуска я много читал.",
        why: "<i>Während des Urlaubs habe ich viel gelesen.</i> <i>Während</i> как предлог требует родительного падежа: <i>des Urlaubs</i>."
      },
      {
        q: "Соедини каждое выражение с его значением.",
        pairs: ["машина отца", "из-за погоды", "во время отпуска", "в течение недели"]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Из-за переезда мне нужен новый счёт.",
        why: "<i>Wegen des Umzugs brauche ich ein neues Konto.</i> Подойдёт и <i>Ich brauche wegen des Umzugs ein neues Konto</i>. В первом варианте глагол <i>brauche</i> стоит на втором месте после группы <i>Wegen des Umzugs</i>."
      },
      {
        q: "Переведи: «Это счёт моего брата.»",
        why: "<i>Das ist das Konto meines Bruders</i>: родительный падеж мужского рода с <i>meines</i> и <i>-s</i> у существительного. В разговорной речи подойдёт и <i>das Konto von meinem Bruder</i>."
      },
      {
        q: "Ты в банке и говоришь с сотрудником.",
        setting: "Ты хочешь открыть счёт и пользуешься официальным регистром.",
        lines: [
          { tr: "Добрый день. Чем могу Вам помочь?" },
          { tr: "Ответь: ты хотел бы открыть счёт.", answerTr: "Добрый день, я хотел бы открыть счёт." },
          { tr: "С удовольствием. У Вас с собой есть копия договора аренды?" },
          { tr: "Ответь: конечно, из-за переезда все документы у тебя с собой.", answerTr: "Конечно. Из-за переезда все документы у меня с собой." },
          { tr: "Отлично. В течение недели Вы получите карту." },
          { tr: "Спроси, присылают ли карту по почте.", answerTr: "Карту присылают по почте?" }
        ]
      },
      {
        tr: "Добрый день, я хотел бы открыть счёт. Вот договор аренды. Из-за переезда мне нужен новый счёт. В течение недели я получу карту.",
        why: "В <i>eröffnen</i> звук <b>ö</b> округлённый (не «ё» и не «э»); в <i>Mietvertrag</i> <b>ie</b> — долгий [iː], а <b>v</b> — [f], как «ф»; в <i>Wegen</i> <b>W</b> — [v], как «в»; в <i>Woche</i> <b>ch</b> после <b>o</b> — [x], как русское «х»."
      },
      {
        tr: "Арендную плату переводят банковским переводом первого числа месяца.",
        why: "В <i>Miete</i> <b>ie</b> — долгий [iː]; в <i>überwiesen</i> <b>ü</b> округлённый, <b>w</b> — [v], а <b>s</b> между гласными звонкая [z], как «з»."
      }
    ]
  },
  "lesson:b1-u03-l3": {
    theme: "Жалобы",
    title: "Я жалуюсь, чтобы ...",
    objectives: [
      "выражать цель с помощью um ... zu, когда подлежащее одно и то же",
      "выражать цель с помощью damit, особенно когда подлежащие разные",
      "вежливо формулировать жалобу в Konjunktiv II",
      "не путать damit (цель) и weil (причина)"
    ],
    theory: [
      {
        h: "um ... zu: цель при одном и том же подлежащем",
        p: "Чтобы сказать, <strong>зачем</strong> что-то делается, при одном и том же подлежащем в обеих частях используют <strong>um ... zu</strong> с инфинитивом в конце: <em>Ich rufe an, um mich zu beschweren.</em> У глагола с отделяемой приставкой <em>zu</em> встаёт в середину: <em>Ich gehe zum Bürgeramt, um mich anzumelden.</em> Перед <em>um</em> всегда стоит запятая."
      },
      {
        h: "damit: цель со спрягаемым глаголом",
        p: "<strong>Damit</strong> выражает цель и вводит предложение со спрягаемым глаголом в конце, в примерах урока в индикативе. Оно возможно при разных подлежащих (<em>Ich schicke ein Foto, damit er den Schaden sieht.</em>) и при одном и том же (<em>..., damit ich pünktlich bin</em>). В примерах урока при разных подлежащих <em>um ... zu</em> не подходит; при одном и том же подлежащем <em>um ... zu</em> — более естественная форма."
      },
      {
        h: "Вежливая жалоба",
        p: "В жалобе важен тон: Konjunktiv II смягчает просьбу. <em>Könnten Sie das bitte reparieren? Ich würde gern mit Ihrem Chef sprechen. Wir hätten gern eine schnelle Lösung.</em> Просьба в повелительном наклонении (<em>Reparieren Sie das!</em>) звучит гораздо жёстче."
      },
      {
        contrast: "Тебе это будет легко: русское <em>чтобы</em> устроено так же. При одном подлежащем после него стоит инфинитив (<em>звоню, чтобы пожаловаться</em> = <em>um mich zu beschweren</em>), а при разных подлежащих — форма на <em>-л</em> (<em>посылаю фото, чтобы он увидел ущерб</em> = <em>damit er den Schaden sieht</em>). Есть два отличия. Русская форма на <em>-л</em> выглядит как прошедшее время, но по смыслу это сослагательное наклонение, а в немецком после <em>damit</em> стоит обычный <strong>индикатив</strong> (в примерах урока настоящего времени). И русское <em>чтобы</em> одно слово на оба случая, а в немецком это две разные конструкции: <em>um ... zu</em> и <em>damit</em>."
      },
      {
        trap: "<em>Weil</em> называет причину, <em>damit</em> — цель, и по-русски это тоже разные слова (<em>потому что</em> и <em>чтобы</em>): <em>Ich rufe an, weil die Heizung kaputt ist</em> (причина) и <em>Ich rufe an, damit jemand sie repariert</em> (цель). Из русского легко перенести форму на <em>-л</em> и сказать «damit er sah» о цели, которая ещё впереди: нужен индикатив настоящего, <em>damit er sieht</em>. Время в <em>damit</em>-предложении выбирается по смыслу рассказа, а не по русской форме на <em>-л</em>. Один <em>um</em> нельзя соединить с предложением, у которого другое подлежащее: <em>Ich rufe an, um der Handwerker kommt</em> — неправильно. Цель, выраженную существительным, можно передать через <em>für</em> + Akkusativ (<em>Ich lerne für die Prüfung</em>) или через <em>zu</em> + Dativ (<em>zur Anmeldung</em>, <em>zur Reparatur</em>): выбор зависит от конструкции."
      },
      {
        tip: "Прежде чем выбирать, спроси себя: кто выполняет оба действия? В примерах урока, если один и тот же человек, естественнее <em>um ... zu</em> (<em>damit</em> тоже возможно); если разные люди, берём <em>damit</em>. Вне урока всегда определяй, кто именно выполняет действие инфинитива. А если ты говоришь с учреждением или компанией, начинай с <em>Guten Tag</em> и обращайся на <em>Sie</em> (по-русски на «Вы»)."
      }
    ],
    grammar: {
      title: "Цель: um ... zu и damit",
      note: "Цель: <b>um ... zu</b> + инфинитив (одно подлежащее, более естественная форма) или <b>damit</b> + спрягаемый глагол в конце, в индикативе, как во всех примерах урока (одно подлежащее или разные).",
      table: {
        head: ["конструкция", "когда", "пример"],
        rows: [
          ["um ... zu + инфинитив", "одно подлежащее", "Ich rufe an, um mich zu beschweren."],
          ["damit + глагол в конце", "одно подлежащее или разные", "Ich schicke ein Foto, damit er den Schaden sieht."],
          ["weil + глагол в конце", "причина, не цель", "Ich rufe an, weil die Heizung kaputt ist."]
        ]
      },
      examples: [
        { tr: "Я звоню, чтобы пожаловаться.", note: "um ... zu, одно подлежащее: ich" },
        { tr: "Я иду в управление, чтобы зарегистрироваться по месту жительства.", note: "глагол с отделяемой приставкой: um mich anzumelden" },
        { tr: "Я посылаю фото, чтобы он увидел ущерб.", note: "damit: цель, два подлежащих (ich и er)" },
        { tr: "Не могли бы Вы это починить?", note: "Konjunktiv II от können: вежливая просьба" },
        { tr: "Я хотел бы поговорить с Вашим начальником.", note: "würde gern + инфинитив" },
        { tr: "Мы хотели бы быстрого решения.", note: "hätten gern: Konjunktiv II от haben" }
      ]
    },
    vocab: [
      "жалоба, претензия",
      "дефект, недостаток",
      "ущерб, повреждение",
      "ремонт",
      "мастер (рабочий, который чинит)",
      "счёт (который нужно оплатить)",
      "гарантия",
      "замена, заменитель",
      "жаловаться",
      "чинить, ремонтировать",
      "заменять",
      "срочный"
    ],
    exercises: [
      {
        q: "Вставь: «Ich rufe an, ___ mich zu beschweren.»",
        opts: ["um", "damit", "weil"],
        why: "<b>Um</b>: подлежащее одно (<i>ich</i>) и инфинитив с <i>zu</i>. <i>Damit</i> требует спрягаемого глагола, а <i>weil</i> называет причину."
      },
      {
        q: "Вставь, чтобы выразить цель: «Ich schicke ein Foto, ___ der Vermieter den Schaden sieht.» (Я посылаю фото, чтобы арендодатель увидел ущерб.)",
        opts: ["damit", "um", "weil"],
        why: "<b>Damit</b>: подлежащие разные (<i>ich</i> и <i>der Vermieter</i>), и есть спрягаемый глагол. <i>Um</i> не употребляется с новым подлежащим. <i>Weil</i> дало бы причину («потому что арендодатель видит ущерб»), а не нужную цель."
      },
      {
        q: "Вставь: «Ich schreibe eine E-Mail, ___ der Vermieter die Heizung repariert.»",
        hint: "цель, разные подлежащие",
        why: "<b>Damit</b>: цель со спрягаемым глаголом в конце (здесь подлежащие разные)."
      },
      {
        q: "Вставь: «Ich rufe an, um mich ___ beschweren.»",
        hint: "um ... ?",
        why: "<b>Zu</b>: <i>um ... zu + инфинитив</i>, с <i>zu</i> прямо перед глаголом."
      },
      {
        q: "Дополни предложение.",
        tr: "Я иду в управление, чтобы зарегистрироваться по месту жительства (sich anmelden).",
        why: "<i>Ich gehe zum Bürgeramt, um mich anzumelden.</i> У отделяемого глагола <i>anmelden</i> <i>zu</i> встаёт в середину: <i>anzumelden</i>."
      },
      {
        q: "Соедини каждое выражение с его функцией.",
        pairs: [
          "цель, инфинитив (одно подлежащее)",
          "цель, спрягаемый глагол в конце",
          "указывает причину",
          "указывает цель с помощью существительного"
        ]
      },
      {
        q: "Расставь слова по порядку (начни с Ich).",
        tr: "Я посылаю фото, чтобы он увидел ущерб.",
        why: "<i>Ich schicke ein Foto, damit er den Schaden sieht.</i> После <i>damit</i> спрягаемый глагол <i>sieht</i> уходит в конец."
      },
      {
        q: "Переведи: «Я звоню, чтобы пожаловаться.» (используй anrufen и um ... zu)",
        why: "<i>Ich rufe an, um mich zu beschweren</i>: <i>anrufen</i> отделяемый, а после <i>um</i> возвратное <i>mich</i> стоит перед инфинитивом."
      },
      {
        tr: "Добрый день, я звоню, чтобы пожаловаться. Отопление сломано. Я посылаю фото, чтобы Вы увидели ущерб. Не могли бы Вы как можно скорее прислать кого-нибудь?",
        why: "В <i>beschweren</i> <b>sch</b> — [ʃ], «ш», а <b>w</b> — [v], «в»; в <i>Heizung</i> <b>z</b> — [ts], «ц»; в <i>Könnten</i> <b>ö</b> округлённый (не «ё»); в <i>schicke</i> <b>sch</b> — [ʃ], а <b>ck</b> показывает краткий гласный."
      },
      {
        tr: "Я хотел бы поговорить с Вашим начальником, чтобы пожаловаться.",
        why: "В <i>würde</i> <b>ü</b> округлённый (не «ю»); в <i>Chef</i> <b>ch</b> — [ʃ] (слово французского происхождения); в <i>sprechen</i> <b>sp</b> в начале слога читается [ʃp], а <b>ch</b> — [ç]."
      }
    ]
  },
  "lesson:b1-u03-l4": {
    theme: "Работа",
    title: "Трудовой договор",
    objectives: [
      "читать основные пункты трудового договора",
      "использовать пассив и родительный падеж вместе в официальных фразах",
      "узнавать испытательный срок, срок уведомления и зарплату",
      "понимать разницу между срочным и бессрочным договором"
    ],
    theory: [
      {
        h: "Язык договора",
        p: "В трудовом договоре много <strong>пассива</strong> и <strong>родительного падежа</strong>, потому что он описывает правила, не говоря, кто их применяет: <em>Das Gehalt wird am Ende des Monats bezahlt. Die Probezeit des Arbeitnehmers dauert sechs Monate. Die Kündigungsfrist des Vertrags beträgt vier Wochen.</em> Кто узнаёт <em>wird ... bezahlt</em> и <em>des ... s</em>, тот уже понимает строение фразы."
      },
      {
        h: "Пассив и родительный падеж в одном предложении",
        p: "Эти две структуры сочетаются: <em>Der Vertrag wurde von beiden Seiten unterschrieben.</em> (пассив с исполнителем) и <em>Die Arbeitszeit des Mitarbeiters wird im Vertrag genannt.</em> (родительный падеж и пассив). В пассиве Partizip II стоит в конце, а родительный падеж следует за существительным, к которому относится."
      },
      {
        h: "Слова, которые возвращаются",
        p: "<strong>Arbeitgeber</strong> — тот, кто нанимает, <strong>Arbeitnehmer</strong> — тот, кого нанимают. <strong>Probezeit</strong> — начальный период, когда расторгнуть отношения легче; <strong>Kündigungsfrist</strong> — срок уведомления. Договор <strong>befristet</strong>, если у него есть срок окончания, и <strong>unbefristet</strong>, если он бессрочный."
      },
      {
        contrast: "В русском такие понятия передаются сочетанием прилагательного с существительным (<em>испытательный срок, трудовой договор</em>) или существительным в родительном падеже (<em>срок уведомления</em>), а в немецком это одно <strong>составное слово</strong>: <em>Probezeit, Kündigungsfrist, Arbeitsvertrag</em>. Род определяется последним элементом: <em>die Zeit</em> даёт <em>die Probezeit</em>, <em>die Frist</em> даёт <em>die Kündigungsfrist</em>. Внутри составных слов часто есть маленький соединительный элемент, например <em>-s-</em> в <em>Arbeitsvertrag</em>. Читай такое слово справа налево: главное — последняя часть."
      },
      {
        trap: "Не путай Präteritum пассива с Präteritum актива: <em>Er wurde eingestellt</em> (его приняли на работу) и <em>Er stellte ein</em> (он принял на работу, актив) различаются ролью подлежащего. В русском эту разницу передают разными конструкциями («его приняли», «он принял»), поэтому смотри на смысл: кто выполняет действие? <em>Его приняли</em> (или <em>он был принят</em>) — это <em>wurde eingestellt</em>, а <em>он принял</em> — <em>stellte ein</em>. И с <em>des Arbeitnehmers</em> помни про <em>-s</em> родительного падежа мужского рода."
      },
      {
        tip: "Читая договор, подчёркивай глаголы с <em>werden</em> и группы <em>des/der + существительное</em>. Именно эти две структуры несут правила, а остальное — почти всегда лексика."
      }
    ],
    grammar: {
      title: "Пассив и родительный падеж в договорах",
      note: "<b>werden</b> + Partizip II для правил (<b>wird bezahlt</b>), <b>des/der + существительное</b> для владельца (<b>des Vertrags</b>).",
      table: {
        head: ["структура", "пример", "значение"],
        rows: [
          ["пассив, настоящее время", "Das Gehalt wird bezahlt.", "зарплата выплачивается"],
          ["пассив, Präteritum", "Der Arbeitnehmer wurde eingestellt.", "работника приняли на работу"],
          ["родительный падеж мужского рода", "die Probezeit des Arbeitnehmers", "испытательный срок работника"],
          ["родительный падеж женского рода", "die Höhe der Miete", "размер арендной платы"]
        ]
      },
      examples: [
        { tr: "Договор подписан обеими сторонами.", note: "пассив с исполнителем: von beiden Seiten" },
        { tr: "Зарплата выплачивается в конце месяца.", note: "пассив, настоящее время, des Monats" },
        { tr: "Испытательный срок работника длится шесть месяцев.", note: "родительный падеж мужского рода: des Arbeitnehmers" },
        { tr: "Рабочее время указывается в договоре.", note: "пассив: wird ... genannt" },
        { tr: "Работника приняли на работу в мае.", note: "пассив в Präteritum: wurde eingestellt" },
        { tr: "Срок уведомления по договору составляет четыре недели.", note: "родительный падеж мужского рода: des Vertrags" }
      ]
    },
    vocab: [
      "трудовой договор",
      "зарплата",
      "испытательный срок",
      "работодатель",
      "работник (наёмный сотрудник)",
      "срок уведомления (об увольнении)",
      "рабочее время",
      "рабочее место",
      "уволиться / расторгнуть договор (jemandem kündigen = уволить кого-то)",
      "нанимать, принимать на работу",
      "платить, выплачивать",
      "срочный (на определённый срок)"
    ],
    exercises: [
      {
        q: "Какое предложение правильное?",
        opts: [
          "Das Gehalt wird am Ende des Monats bezahlt.",
          "Das Gehalt wird am Ende des Monats bezahlen.",
          "Das Gehalt wird am Ende der Monat bezahlt."
        ],
        why: "<b>Wird ... bezahlt</b> с Partizip II в конце и <b>des Monats</b> в родительном падеже мужского рода. Инфинитив <i>bezahlen</i> в пассиве неверен, а <i>der Monat</i> — не родительный падеж."
      },
      {
        q: "Вчера договор подписали обе стороны. Какое предложение?",
        opts: [
          "Der Vertrag wurde gestern von beiden Seiten unterschrieben.",
          "Der Vertrag wird gestern von beiden Seiten unterschrieben.",
          "Der Vertrag hat gestern von beiden Seiten unterschrieben."
        ],
        why: "<b>Wurde ... unterschrieben</b>: пассив в Präteritum, с <i>von + Dativ</i> для исполнителя. <i>Hat</i> сделало бы договор подлежащим, которое подписывает."
      },
      {
        q: "Вставь: «Die Probezeit ___ dauert sechs Monate.»",
        opts: ["des Arbeitnehmers", "dem Arbeitnehmer", "den Arbeitnehmers"],
        why: "<b>Des Arbeitnehmers</b>: родительный падеж мужского рода в единственном числе, с <i>des</i> и <i>-s</i> у существительного."
      },
      {
        q: "Вставь: «Die Kündigungsfrist ___ Vertrags beträgt vier Wochen.»",
        hint: "Genitiv мужского рода",
        why: "<b>Des</b>: <i>Vertrag</i> мужского рода, а родительный падеж — <i>des</i> и <i>-s</i>: <i>des Vertrags</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Работника приняли на работу в мае (пассив в Präteritum).",
        why: "<i>Der Arbeitnehmer wurde im Mai eingestellt.</i> Пассив в Präteritum: <i>wurde</i> + Partizip II <i>eingestellt</i>, который пишется слитно."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["испытательный срок", "срок уведомления", "работодатель", "зарплата"]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Испытательный срок работника длится шесть месяцев.",
        why: "<i>Die Probezeit des Arbeitnehmers dauert sechs Monate.</i> Родительный падеж <i>des Arbeitnehmers</i> следует за существительным <i>Probezeit</i>."
      },
      {
        q: "Переведи: «Зарплата выплачивается в конце месяца.»",
        why: "<i>Das Gehalt wird am Ende des Monats bezahlt.</i> Подойдут и <i>am Monatsende</i>, и <i>ausgezahlt</i>."
      },
      {
        tr: "Трудовой договор был вчера подписан обеими сторонами. Испытательный срок длится шесть месяцев, а зарплата выплачивается в конце месяца. Срок уведомления по договору составляет четыре недели.",
        why: "В <i>Arbeitsvertrag</i> <b>ei</b> — [aɪ], «ай», а <b>v</b> — [f], «ф»; в <i>unterschrieben</i> <b>sch</b> — [ʃ], «ш», а <b>ie</b> — долгий [iː]; в <i>Probezeit</i> <b>z</b> — [ts], «ц»."
      },
      {
        tr: "Зарплата работника выплачивается в конце месяца.",
        why: "В <i>Arbeitnehmers</i> <b>ei</b> — [aɪ], «ай», а <b>eh</b> в <i>-nehmer</i> удлиняет гласный [eː]; в <i>Monatsende</i> <b>o</b> долгое [oː]; в <i>bezahlt</i> <b>ah</b> удлиняет гласный [aː]."
      }
    ]
  },
  "lesson:b1-u03-test": {
    theme: "Проверка",
    title: "Проверка: Учреждения и договоры",
    objectives: [
      "проверить пассив, родительный падеж с wegen, während и innerhalb, um ... zu и damit"
    ],
    theory: [
      {
        p: "Десять вопросов по всему разделу. Для зачёта нужно 70%. Не заглядывай в уроки во время ответов: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        q: "Вставь: «Das Formular ___ am Schalter abgegeben.»",
        hint: "werden, настоящее время",
        why: "<b>Wird</b>: пассив процесса в настоящем времени, подлежащее в единственном числе."
      },
      {
        q: "Вставь: «Der Mietvertrag ___ gestern unterschrieben.»",
        hint: "werden, Präteritum",
        why: "<b>Wurde</b>: подсказка требует Präteritum от <i>werden</i>, то есть <i>wurde</i>. Одного <i>gestern</i> мало: пассив в Perfekt (<i>ist ... unterschrieben worden</i>) — другая форма, здесь не нужная."
      },
      {
        q: "Вставь: «Die Höhe ___ Miete steht im Vertrag.»",
        hint: "Genitiv женского рода",
        why: "<b>Der</b>: родительный падеж женского рода в единственном числе."
      },
      {
        q: "Вставь: «Ich schicke ein Foto, ___ er den Schaden sieht.»",
        hint: "цель, разные подлежащие",
        why: "<b>Damit</b>: <i>ich</i> и <i>er</i> — разные подлежащие, и спрягаемый глагол уходит в конец."
      },
      {
        q: "Вчера счёт был открыт. Какое предложение?",
        opts: [
          "Das Konto wurde gestern eröffnet.",
          "Das Konto wird gestern eröffnet.",
          "Das Konto haben gestern eröffnet."
        ],
        why: "<b>Wurde ... eröffnet</b>: пассив в Präteritum. <i>Wird</i> — настоящее время, а <i>haben</i> не согласуется с <i>Konto</i>."
      },
      {
        q: "Какое предложение правильное?",
        opts: [
          "Während des Urlaubs bin ich nicht im Büro.",
          "Während der Urlaub bin ich nicht im Büro.",
          "Während des Urlaubs ich bin nicht im Büro."
        ],
        why: "<b>Während des Urlaubs</b>: предлог с родительным падежом, а глагол <i>bin</i> сразу после него, на втором месте."
      },
      {
        q: "Вставь: «Er schickt eine E-Mail, ___ der Chef Bescheid weiß.»",
        opts: ["damit", "um", "ohne"],
        why: "<b>Damit</b>: подлежащие разные (<i>er</i> и <i>der Chef</i>), и спрягаемый глагол уходит в конец."
      },
      {
        q: "Соедини каждое выражение с его значением.",
        pairs: [
          "Бланк проверяется.",
          "из-за погоды",
          "цель, инфинитив (одно подлежащее)",
          "цель, спрягаемый глагол в конце"
        ]
      },
      {
        tr: "Бланк сдаётся у окошка. Из-за переезда мне нужен счёт. Я звоню, чтобы кто-нибудь починил отопление.",
        why: "В <i>Schalter</i> <b>sch</b> — [ʃ], «ш»; в <i>Umzugs</i> <b>z</b> — [ts], «ц»; в <i>Heizung</i> <b>ei</b> — [aɪ], «ай», а <b>z</b> — [ts]; в <i>repariert</i> <b>ie</b> — долгий [iː]."
      },
      {
        tr: "Договор аренды подписан, а залог вносится банковским переводом.",
        why: "В <i>Mietvertrag</i> <b>ie</b> — долгий [iː], а <b>v</b> — [f], «ф»; в <i>unterschrieben</i> <b>sch</b> — [ʃ], «ш»; в <i>überwiesen</i> <b>ü</b> округлённый, не «ю»."
      }
    ]
  },
  "unit:b1-u04": {
    title: "Мнения и СМИ",
    grammarNote: "dass в косвенной речи · Präteritum и Plusquamperfekt в письменных текстах · nachdem и bevor · zwar ... aber, sowohl ... als auch · склонение прилагательного"
  },
  "lesson:b1-u04-l1": {
    theme: "Пересказ",
    title: "Он сказал, что ...",
    objectives: [
      "передавать чужие слова придаточным предложением с dass",
      "менять местоимения в зависимости от точки зрения пересказывающего",
      "передавать вопрос с ob или с вопросительным словом",
      "использовать глаголы речи в Perfekt: gesagt, erzählt, berichtet, behauptet"
    ],
    theory: [
      {
        h: "Пересказ с dass",
        p: "Чтобы передать, что кто-то сказал, берут глагол речи (<em>sagen, erzählen, berichten, behaupten, meinen</em>) и придаточное с <strong>dass</strong>. Спрягаемый глагол уходит <strong>в конец</strong>, а перед <em>dass</em> всегда стоит запятая: <em>Anna hat gesagt, dass sie keine Zeit hat.</em> Глагол речи обычно стоит в Perfekt (<em>hat gesagt, hat erzählt</em>), когда рассказывают что-то устно."
      },
      {
        h: "Местоимения меняются вместе с точкой зрения",
        p: "Пересказывающий говорит с другой позиции, поэтому лица подстраиваются. Анна говорит <em>«Ich habe keine Zeit»</em>, а ты передаёшь <em>Anna hat gesagt, dass <strong>sie</strong> keine Zeit hat.</em> Если кто-то говорит тебе <em>«Ich helfe dir»</em>, ты передаёшь <em>Er hat gesagt, dass er <strong>mir</strong> hilft.</em> В повествовательных предложениях, как в этих примерах, подлежащее нужно называть: по-немецки его нельзя опустить."
      },
      {
        h: "Вопросы и просьбы в косвенной речи",
        p: "Вопрос без вопросительного слова превращается в придаточное с <strong>ob</strong>, вопрос с вопросительным словом сохраняет это слово, и в обоих случаях глагол уходит в конец: <em>Sie hat gefragt, ob ich mitkomme. Er hat gefragt, wann der Zug kommt.</em> Просьбу обычно передают через <em>sollen</em>: <em>Sie hat gesagt, dass ich bald kommen soll.</em>"
      },
      {
        h: "Без dass",
        p: "После <em>sagen, meinen, glauben</em> <em>dass</em> можно и опустить: тогда глагол остаётся на <strong>втором месте</strong>, как в обычном предложении. <em>Sie hat gesagt, sie hat keine Zeit.</em> — правильно, но это более разговорный вариант; с <em>dass</em> спрягаемый глагол, наоборот, уходит в конец: <em>..., dass sie keine Zeit hat.</em>"
      },
      {
        contrast: "С временами проще: русский, как и немецкий, не сдвигает время прямой речи назад. Немецкое настоящее при этом может относиться к будущему, если это ясно из контекста (<em>он сказал, что придёт завтра</em> = <em>Er hat gesagt, dass er morgen kommt</em>). А вот с порядком слов труднее. По-русски в придаточном после <em>что</em> слова стоят свободно (<em>сказала, что времени у неё нет</em>), а по-немецки спрягаемый глагол обязан быть в конце. Второе различие: по-русски подлежащее можно не называть (<em>сказал, что придёт</em>), и вместо «иметь» работает конструкция <em>у неё нет времени</em>, где «она» стоит в родительном падеже, а по-немецки нужно полноценное подлежащее: <em>dass sie keine Zeit hat</em>. Для общего вопроса русское <em>ли</em> (<em>спросила, приду ли я</em>) соответствует <em>ob</em>, но <em>ob</em> стоит в начале придаточного, а не после глагола."
      },
      {
        trap: "Русское <em>что</em> — это и союз, и местоимение, поэтому с <em>dass</em> и <em>das</em> легко запутаться: <em>dass</em> с двумя <em>s</em> — союз (<em>сказал, что ...</em>), а <em>das</em> с одной — артикль или местоимение (<em>das Buch, das ich lese</em>, то есть <em>книга, которую я читаю</em>). В придаточном с <em>dass</em> спрягаемый глагол стоит в конце: <em>dass sie keine Zeit hat</em>, а не <s>dass sie hat keine Zeit</s>, как позволил бы русский свободный порядок слов. Глагол на втором месте допустим только в варианте без <em>dass</em>."
      },
      {
        tip: "Порядок действий в три шага: 1) выбери глагол речи в Perfekt; 2) поставь запятую и <em>dass</em> (или <em>ob</em> для вопроса без вопросительного слова); 3) перепиши фразу с нужными лицами и глаголом в конце."
      }
    ],
    grammar: {
      title: "От прямой речи к косвенной",
      note: "глагол речи в Perfekt + <b>dass</b> (утверждение) или <b>ob</b> (общий вопрос) + спрягаемый глагол <b>в конце</b>; местоимения подстраиваются под пересказывающего.",
      table: {
        head: ["прямая речь", "косвенная речь"],
        rows: [
          ["Anna: «Ich habe keine Zeit.»", "Anna hat gesagt, dass sie keine Zeit hat."],
          ["Tom: «Ich komme morgen.»", "Tom hat erzählt, dass er morgen kommt."],
          ["Anna und Tom: «Wir ziehen um.»", "Anna und Tom haben erzählt, dass sie umziehen."],
          ["Er: «Kommst du mit?»", "Er hat gefragt, ob ich mitkomme."],
          ["Sie: «Wann kommt der Zug?»", "Sie hat gefragt, wann der Zug kommt."]
        ]
      },
      examples: [
        { tr: "Анна сказала, что у неё нет времени.", note: "ich превращается в sie; глагол в конце" },
        { tr: "Том рассказывает, что завтра придёт.", note: "настоящее время, потому что это ещё актуально" },
        { tr: "В новостях сообщают, что цены растут.", note: "«говорить» может и текст" },
        { tr: "Она спросила, пойду ли я с ней.", note: "общий вопрос: ob" },
        { tr: "Он утверждал, что ничего не видел.", note: "behaupten + dass; Perfekt в придаточном" },
        { tr: "Она сказала, что мне нужно скоро прийти.", note: "просьба в косвенной речи с sollen" }
      ]
    },
    vocab: [
      "новость, сообщение",
      "короткая заметка, сообщение",
      "утверждение, выдвинутый тезис",
      "заявление, показание",
      "отчёт, репортаж",
      "слух",
      "ответ",
      "вопрос",
      "рассказывать",
      "утверждать, настаивать",
      "сообщать, докладывать",
      "отвечать"
    ],
    exercises: [
      {
        q: "Анна говорит: «Ich habe keine Zeit.» Как ты это передашь?",
        opts: [
          "Anna sagt, dass sie keine Zeit hat.",
          "Anna sagt, dass ich keine Zeit habe.",
          "Anna sagt, dass sie hat keine Zeit."
        ],
        why: "<b>Sie</b> вместо <i>ich</i>, а глагол <i>hat</i> стоит в конце придаточного. <i>Ich</i> осталось бы лицом говорящего, а не Анны."
      },
      {
        q: "Вставь: «Tom hat gesagt, ___ er morgen kommt.»",
        hint: "союз, утверждение",
        why: "<b>Dass</b>: вводит пересказанное утверждение и отправляет глагол в конец."
      },
      {
        q: "Вставь: «Sie fragt, ___ du mitkommst.»",
        hint: "общий вопрос в косвенной речи",
        why: "<b>Ob</b>: исходный вопрос был «Kommst du mit?», то есть «да» или «нет»."
      },
      {
        q: "Пауль говорит: «Ich bin müde.» Вставь: «Paul sagt, dass ___ müde ist.»",
        hint: "местоимение, 3-е лицо мужского рода",
        why: "<b>Er</b>: Пауль — мужчина, а пересказывающий не говорит <i>ich</i>."
      },
      {
        q: "Вставь: «Sie hat mir alles ___.»",
        hint: "erzählen, Partizip II",
        why: "<b>Erzählt</b>: <i>hat erzählt</i>, Perfekt от <i>erzählen</i>. Partizip II слабых глаголов — <i>ge-</i> + основа + <i>-t</i>, но <i>erzählen</i> начинается с <i>er-</i> и <i>ge-</i> не получает."
      },
      {
        q: "Дополни предложение.",
        tr: "В новостях сообщают, что цены растут.",
        why: "<i>Die Meldung sagt, dass die Preise steigen.</i> После <i>dass</i> глагол <i>steigen</i> уходит в конец."
      },
      {
        q: "Соедини каждое предложение с его значением.",
        pairs: [
          "Он утверждает, что невиновен.",
          "Она спросила, приду ли я.",
          "В новостях сообщают, что идёт снег.",
          "Том рассказывает, что переезжает."
        ]
      },
      {
        q: "Переведи: «Анна сказала, что у неё нет времени.»",
        why: "<i>Anna hat gesagt, dass sie keine Zeit hat.</i> Здесь настоящее время <i>hat</i> передаёт ситуацию с точки зрения говорящего; после <i>hat gesagt</i> время менять автоматически не нужно. Подойдёт и вариант без <i>dass</i> с глаголом на втором месте: <i>Anna hat gesagt, sie hat keine Zeit.</i>"
      },
      {
        tr: "Ты уже слышал новость? Анна рассказала, что переезжает. Она сказала, что квартира очень большая, и спросила, поможем ли мы ей.",
        why: "В <i>Nachricht</i> первое <b>ch</b> — [x] (после <i>a</i>), а второе — [ç] (после <i>i</i>), мягкий выдох, не русское «х»; в <i>umzieht</i> <b>z</b> — [ts], «ц», а <b>ie</b> — долгий [iː]; в <i>sehr</i> <b>e</b> долгое."
      },
      {
        tr: "Мой коллега рассказал, что завтра утром придёт.",
        why: "В <i>früh</i> <b>ü</b> округлённый и долгий (не «ю»); в <i>kommt</i> <b>o</b> краткое; в <i>dass</i> <b>a</b> краткое, а <b>ss</b> — [s]."
      }
    ]
  },
  "lesson:b1-u04-l2": {
    theme: "Пресса",
    title: "Читаем статью",
    objectives: [
      "узнавать и использовать Präteritum слабых, сильных и смешанных глаголов в письменных текстах",
      "образовывать Plusquamperfekt с hatte или war и Partizip II",
      "использовать nachdem с Plusquamperfekt и bevor",
      "понимать, как газетный текст выстраивает события во времени"
    ],
    theory: [
      {
        h: "Präteritum в письменной речи",
        p: "В письменных текстах о прошлом (статьи, отчёты, романы) повествовательным временем обычно служит <strong>Präteritum</strong>; в разговоре чаще используют Perfekt. <strong>Слабые</strong> глаголы получают <em>-te</em> (<em>meldete, machte</em>), <strong>сильные</strong> обычно меняют гласный основы (<em>schrieb, ging, las</em>; формы лучше учить наизусть) и не имеют окончания в 1-м и 3-м лице единственного числа. <strong>Смешанные</strong> глаголы (<em>dachte, brachte</em>) меняют основу, но получают слабые окончания. В разговоре <em>sein, haben</em> и модальные глаголы очень часто стоят в Präteritum (<em>war, hatte, konnte</em>)."
      },
      {
        h: "Plusquamperfekt: раньше другого прошлого события",
        p: "Образуется из вспомогательного глагола в Präteritum, <strong>hatte</strong> или <strong>war</strong>, и Partizip II в конце: <em>Er hatte lange recherchiert. Der Zug war schon abgefahren.</em> Вспомогательный глагол тот же, что в Perfekt (<em>haben</em> или <em>sein</em>). Он нужен, чтобы сказать, что событие произошло <strong>раньше</strong> другого: <em>Die Nachricht stand in der Zeitung, aber niemand hatte sie gelesen.</em>"
      },
      {
        h: "nachdem и bevor",
        p: "<strong>nachdem</strong> (после того как) вводит придаточное с глаголом в конце и, если главное предложение стоит в Präteritum, как правило, требует <strong>Plusquamperfekt</strong>: <em>Nachdem der Minister gesprochen hatte, gingen die Gäste nach Hause.</em> <strong>bevor</strong> (прежде чем, до того как) обычно имеет то же время, что и главное предложение: <em>Bevor die Zeitung den Artikel veröffentlichte, prüfte die Redaktion die Quelle.</em> Когда придаточное стоит впереди, главное предложение начинается со спрягаемого глагола."
      },
      {
        contrast: "В русском языке одно прошедшее время, а немецкие Präteritum и Perfekt различаются не видом, а стилем: разговор или письменное повествование. Это не <em>несовершенный</em> и <em>совершенный</em> вид. У русского <em>читал</em> и <em>прочитал</em> нет прямого соответствия в немецких временах. Plusquamperfekt в русском вообще нет: <em>после того как министр выступил, гости разошлись</em> звучит одним и тем же прошедшим временем. По-немецки в придаточном с <em>nachdem</em> при главном предложении в Präteritum обычно ставят Plusquamperfekt (<em>gesprochen hatte</em>); если главное предложение в настоящем, обычно ставят Perfekt (<em>Nachdem er gesprochen hat, gehen die Gäste nach Hause</em>). Ещё одно отличие: по-русски при одном подлежащем часто говорят <em>после выступления</em> или используют деепричастие (<em>выступив</em>), а в немецком с <em>nachdem</em> и <em>bevor</em> нужно <strong>полноценное придаточное с подлежащим</strong> и спрягаемым глаголом."
      },
      {
        trap: "Не путай <em>nachdem</em> с <em>nach</em>: <em>nach</em> — предлог и требует существительного в дательном падеже (<em>nach dem Essen</em>), а <em>nachdem</em> требует предложения с глаголом в конце. Русскому <em>после</em> соответствуют оба: <em>после обеда</em> = <em>nach dem Essen</em>, <em>после того как ...</em> = <em>nachdem ...</em>. В придаточном с <em>nachdem</em> оба глагола стоят в конце вместе, вспомогательный последним: <em>..., nachdem er gesprochen hatte</em>."
      },
      {
        tip: "Читая статью, сначала найди глаголы в Präteritum: это сама история. Глаголы в Plusquamperfekt (<em>hatte ... gesagt, war ... gekommen</em>) отмечают то, что случилось <em>до</em> истории. Зная три основные формы (инфинитив, Präteritum, Partizip II), ты прочтёшь большинство статей."
      }
    ],
    grammar: {
      title: "Präteritum и Plusquamperfekt",
      note: "<b>Präteritum</b> для самой истории (<b>schrieb, ging, meldete</b>), <b>Plusquamperfekt</b> для того, что произошло раньше (<b>hatte geschrieben, war gegangen</b>); <b>nachdem</b> + Plusquamperfekt, <b>bevor</b>: часто то же время, что у главного предложения; возможен и Plusquamperfekt в главном предложении, чтобы подчеркнуть предшествование.",
      table: {
        head: ["инфинитив", "Präteritum (er/sie)", "Partizip II"],
        rows: [
          ["schreiben", "schrieb", "geschrieben"],
          ["lesen", "las", "gelesen"],
          ["gehen", "ging", "gegangen"],
          ["sprechen", "sprach", "gesprochen"],
          ["erscheinen", "erschien", "erschienen"],
          ["melden", "meldete", "gemeldet"],
          ["denken", "dachte", "gedacht"],
          ["bringen", "brachte", "gebracht"]
        ]
      },
      examples: [
        { tr: "Журналист написал статью вечером.", note: "сильный глагол в Präteritum: schrieb" },
        { tr: "Газета выходила каждое утро.", note: "erscheinen: erschien" },
        { tr: "После того как министр выступил, гости разошлись по домам.", note: "nachdem + Plusquamperfekt" },
        { tr: "Прежде чем газета опубликовала статью, редакция проверила источник.", note: "bevor + Präteritum" },
        { tr: "Он долго собирал материал, прежде чем писать.", note: "Plusquamperfekt: hatte recherchiert" },
        { tr: "Новость была в газете, но никто её не прочитал.", note: "hatte ... gelesen: раньше описываемой сцены" }
      ]
    },
    vocab: [
      "статья",
      "газета",
      "заголовок на первой полосе, шапка",
      "заголовок (текста)",
      "журналист",
      "источник",
      "читатель",
      "редакция",
      "публиковать",
      "выходить, появляться (в печати)",
      "собирать материал, изучать тему",
      "сообщать, извещать"
    ],
    exercises: [
      {
        q: "Выбери правильную форму: «Der Journalist ___ den Artikel am Abend.»",
        opts: ["schrieb", "schreibte", "geschrieben"],
        why: "<b>Schrieb</b>: <i>schreiben</i> — сильный глагол, в Präteritum меняется гласный. <i>Schreibte</i> не существует; <i>geschrieben</i> — причастие и требует вспомогательного глагола."
      },
      {
        q: "Выбери вспомогательный глагол: «Nachdem die Redaktion die Quelle geprüft ___, veröffentlichte sie den Artikel.»",
        opts: ["hatte", "wurde", "war"],
        why: "<b>Hatte</b>: <i>prüfen</i> образуется с <i>haben</i>, а с <i>nachdem</i> обычно используют Plusquamperfekt, потому что главное предложение стоит в Präteritum."
      },
      {
        q: "В каком предложении правильный порядок слов?",
        opts: [
          "Nachdem er den Artikel gelesen hatte, rief er die Redaktion an.",
          "Nachdem er hatte den Artikel gelesen, rief er die Redaktion an.",
          "Nachdem er den Artikel gelesen hatte, er rief die Redaktion an."
        ],
        why: "В придаточном причастие и вспомогательный глагол стоят в конце (<i>gelesen hatte</i>); затем главное предложение начинается со спрягаемого глагола (<i>rief er</i>)."
      },
      {
        q: "Вставь: «Die Zeitung ___ jeden Morgen.»",
        hint: "erscheinen, Präteritum, 3-е лицо",
        why: "<b>Erschien</b>: сильный глагол, в Präteritum меняется гласный основы."
      },
      {
        q: "Вставь: «Bevor er den Artikel ___, recherchierte er lange.»",
        hint: "schreiben, Präteritum, 3-е лицо",
        why: "<b>Schrieb</b>: <i>bevor</i> здесь имеет то же время, что и главное предложение (так бывает часто; Plusquamperfekt в главном предложении подчеркнуло бы предшествование), а сильный глагол без окончания."
      },
      {
        q: "Дополни предложение.",
        tr: "После того как министр выступил, гости разошлись по домам.",
        why: "<i>Nachdem der Minister gesprochen hatte, gingen die Gäste nach Hause.</i> Причастие <i>gesprochen</i> и вспомогательный глагол <i>hatte</i> стоят в конце."
      },
      {
        q: "Соедини каждое предложение с его значением.",
        pairs: [
          "Она читала газету.",
          "Он написал отчёт.",
          "Статья вышла вчера.",
          "Редакция проверила источник."
        ]
      },
      {
        q: "Переведи: «Журналист написал статью вчера вечером.»",
        why: "<i>Der Journalist schrieb den Artikel gestern Abend.</i> В разговорной речи говорят и <i>hat ... geschrieben</i>, а предложение можно начать с <i>Gestern Abend</i>."
      },
      {
        tr: "Газета опубликовала статью в понедельник. После того как редакция проверила источник, журналист написал заголовок. Многие читатели прочитали статью уже утром.",
        why: "В <i>veröffentlichte</i> <b>v</b> — [f], «ф», а <b>ö</b> округлённый; в <i>Quelle</i> <b>qu</b> — [kv]; в <i>Überschrift</i> <b>sch</b> — [ʃ], «ш»; в <i>Leser</i> <b>s</b> между гласными звонкая [z], «з»."
      },
      {
        tr: "После того как журналист написал отчёт, он пошёл домой.",
        why: "В <i>Journalist</i> начальное <b>J</b> — [ʒ], как «ж» (как во французском <i>jour</i>); в <i>Bericht</i> <b>ch</b> — [ç]; в <i>geschrieben</i> <b>sch</b> — [ʃ]; в <i>Hause</i> <b>au</b> — [aʊ]."
      }
    ]
  },
  "lesson:b1-u04-l3": {
    theme: "Радио и подкасты",
    title: "zwar ... aber, sowohl ... als auch",
    objectives: [
      "признавать что-то и затем возражать с помощью zwar ... aber",
      "соединять два элемента с помощью sowohl ... als auch",
      "сохранять порядок слов после aber",
      "говорить о радио, передачах и подкастах"
    ],
    theory: [
      {
        h: "zwar ... aber: правда, но",
        p: "<strong>zwar</strong> признаёт факт, а <strong>aber</strong> вводит противопоставление: <em>Die Sendung ist zwar lang, aber sie ist interessant.</em> <em>Zwar</em> обычно стоит после глагола, но может и открывать предложение: <em>Zwar ist die Sendung lang, aber sie ist interessant.</em> <em>Aber</em> стоит на нулевой позиции: глагол второго предложения остаётся на втором месте, а перед ним стоит один элемент, обычно подлежащее (<em>..., aber morgen kommt er</em>)."
      },
      {
        h: "sowohl ... als auch: как ..., так и",
        p: "<strong>sowohl ... als auch</strong> соединяет два однородных элемента: <em>Der Sender bringt sowohl Nachrichten als auch Musik.</em> Это могут быть два подлежащих, два дополнения, два обстоятельства. При двух подлежащих глагол стоит во множественном числе: <em>Sowohl Anna als auch Tom hören den Podcast.</em> Запятой между двумя элементами, как правило, нет."
      },
      {
        h: "Ещё одна пара: weder ... noch",
        p: "Чтобы отрицать два элемента, используют <strong>weder ... noch</strong> (ни ... ни): <em>Ich habe weder Zeit noch Lust.</em> Глагол уже отрицается самой парой, поэтому <em>nicht</em> и <em>kein</em> не добавляются."
      },
      {
        contrast: "<em>zwar ... aber</em> по-русски передаётся как <em>хотя и ..., но ...</em> или <em>правда, ..., но ...</em> (<em>Передача-то длинная, но интересная</em>), а в немецком эта пара очень частотна. <em>sowohl ... als auch</em> соответствует <em>как ..., так и ...</em>, а <em>weder ... noch</em> — <em>ни ... ни ...</em>. Здесь есть важная ловушка: по-русски <em>ни ... ни</em> требует ещё и <em>не</em> перед глаголом (<em>у меня нет ни времени, ни желания</em>), а в немецком отрицание уже внутри пары: <em>Ich habe weder Zeit noch Lust.</em> Русское <em>хотя</em> — подчинительный союз, а <em>zwar ... aber</em> соединяет два самостоятельных предложения, поэтому порядок слов в обоих обычный."
      },
      {
        trap: "<em>aber</em> не меняет порядок слов: <em>..., aber sie ist interessant</em>, а не <s>aber ist sie interessant</s> и не <s>aber sie interessant ist</s>. Глагол в конце характерен для придаточных (<em>obwohl, weil, dass</em>), а <em>aber</em> не подчинительный союз. Русская пара <em>хотя ..., но ...</em> подталкивает к <s>obwohl ..., aber ...</s>: так обычно нельзя: <em>obwohl</em> отправляет глагол в конец, и добавлять <em>aber</em> ко второй части не нужно (<em>Obwohl er müde ist, arbeitet er weiter.</em>). После <em>sowohl</em> вторая часть — <em>als auch</em>, а не <s>aber</s> и не <s>und auch</s>."
      },
      {
        tip: "Если хочешь придать меньший вес одному факту и больший — второму, поставь первый с <em>zwar</em>, а мнение дай после <em>aber</em>: <em>Der Podcast ist zwar neu, aber er ist wirklich gut.</em> Читателю ясно, откуда берётся твоё мнение."
      }
    ],
    grammar: {
      title: "zwar ... aber и sowohl ... als auch",
      note: "<b>zwar ... aber</b> признаёт и противопоставляет; <b>aber</b> на нулевой позиции. <b>sowohl ... als auch</b> соединяет два элемента; при двух подлежащих глагол во множественном числе.",
      table: {
        head: ["пара", "значение", "пример"],
        rows: [
          ["zwar ... aber", "правда, что ..., но", "Die Sendung ist zwar lang, aber sie ist interessant."],
          ["sowohl ... als auch", "как ..., так и", "Ich höre sowohl Radio als auch Podcasts."],
          ["weder ... noch", "ни ... ни", "Ich habe weder Zeit noch Lust."]
        ]
      },
      examples: [
        { tr: "Передача длинная, правда, но интересная.", note: "aber: нулевая позиция, обычный порядок слов" },
        { tr: "Программа хорошая, правда, но у меня мало времени.", note: "Zwar открывает предложение: глагол следует сразу за ним" },
        { tr: "Радиостанция передаёт как новости, так и музыку.", note: "sowohl ... als auch с двумя дополнениями" },
        { tr: "Я слушаю и радио, и подкасты.", note: "без запятой между двумя элементами" },
        { tr: "И Анна, и Том слушают подкаст.", note: "два подлежащих: глагол во множественном числе" },
        { tr: "У него мало времени, но он слушает подкаст каждый день.", note: "zwar после глагола, затем aber" }
      ]
    },
    vocab: [
      "радио",
      "передача",
      "радиостанция",
      "программа",
      "подкаст",
      "интервью",
      "комментарий",
      "слушатель",
      "слушать, внимательно слушать",
      "включать",
      "выключать",
      "подписаться"
    ],
    exercises: [
      {
        q: "В каком предложении правильный порядок слов?",
        opts: [
          "Die Sendung ist zwar lang, aber sie ist interessant.",
          "Die Sendung ist zwar lang, aber ist sie interessant.",
          "Die Sendung ist zwar lang, aber sie interessant ist."
        ],
        why: "После <b>aber</b> глагол остаётся на втором месте, после подлежащего: <i>aber sie ist interessant</i>. <i>Aber</i> не отправляет глагол в конец."
      },
      {
        q: "Какая пара значит «как ..., так и ...»?",
        opts: ["sowohl ... als auch", "zwar ... aber", "weder ... noch"],
        why: "<b>Sowohl ... als auch</b>: соединяет два элемента. <i>Zwar ... aber</i> признаёт и противопоставляет, <i>weder ... noch</i> отрицает."
      },
      {
        q: "Какое предложение значит «Я слушаю и радио, и подкасты»?",
        opts: [
          "Ich höre sowohl Radio als auch Podcasts.",
          "Ich höre zwar Radio als auch Podcasts.",
          "Ich höre sowohl Radio aber Podcasts."
        ],
        why: "<b>Sowohl ... als auch</b> — правильная пара. <i>Zwar</i> требует <i>aber</i>, а <i>sowohl</i> требует <i>als auch</i>: две пары не смешиваются."
      },
      {
        q: "Вставь: «Das Programm ist ___ gut, aber ich habe wenig Zeit.»",
        hint: "признание, перед aber",
        why: "<b>Zwar</b>: признаёт, что программа хорошая, затем <i>aber</i> вводит противопоставление."
      },
      {
        q: "Вставь: «Der Sender bringt sowohl Nachrichten ___ auch Musik.»",
        hint: "вторая часть пары",
        why: "<b>Als</b>: пара — <i>sowohl ... als auch</i>."
      },
      {
        q: "Вставь пару zwar ... aber: «Die Sendung ist ___ kurz, ___ sie ist sehr interessant.»",
        why: "<b>Zwar ... aber</b>: первое слово признаёт факт, второе вводит противопоставление."
      },
      {
        q: "Соедини каждое предложение с его значением.",
        pairs: [
          "Интервью короткое, правда, но хорошее.",
          "Я слушаю и радио, и подкасты.",
          "Подкаст выходит каждый понедельник.",
          "Слушатели включают радио."
        ]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Программа длинная, правда, но интересная.",
        why: "<i>Das Programm ist zwar lang, aber es ist interessant</i>: <i>zwar</i> после глагола, затем <i>aber</i> и глагол <i>ist</i> на втором месте."
      },
      {
        tr: "Я слушаю радио каждое утро. Радиостанция передаёт как новости, так и музыку. Передача длинная, правда, но по-настоящему интересная.",
        why: "В <i>höre</i> <b>ö</b> долгое и округлённое (не «ё»); в <i>sowohl</i> <b>s</b> звонкая [z], «з», а <b>w</b> — [v], «в»; в <i>Nachrichten</i> первое <b>ch</b> — [x], а второе — [ç]; в <i>wirklich</i> <b>w</b> — [v], а конечное <b>ch</b> — [ç]."
      },
      {
        tr: "Я слушаю и радио, и подкасты, но не каждый день.",
        why: "В <i>sowohl</i> <b>s</b> звонкая [z], «з», а <b>w</b> — [v], «в»; в <i>höre</i> <b>ö</b> округлённое; в <i>nicht</i> <b>ch</b> — [ç]; в <i>auch</i> <b>ch</b> — [x], после <i>au</i>."
      }
    ]
  },
  "lesson:b1-u04-l4": {
    theme: "Дискуссия",
    title: "Отстаиваем своё мнение",
    objectives: [
      "использовать окончания прилагательного после определённого артикля, после ein и без артикля",
      "выражать согласие и несогласие устойчивыми формулами",
      "строить аргумент с помощью zwar ... aber и sowohl ... als auch",
      "читать и использовать прилагательные с окончаниями в текстах-рассуждениях"
    ],
    theory: [
      {
        h: "Три серии окончаний",
        p: "Перед существительным прилагательное получает окончание, которое зависит от того, что стоит перед ним. После <strong>определённого артикля</strong> (<em>der, die, das</em>, а также <em>dieser, jeder</em>) окончания почти всегда <strong>-en</strong>; <strong>-e</strong> встречается в именительном падеже единственного числа всех трёх родов и в винительном падеже женского и среднего рода: <em>der gute Beitrag, die gute Idee, das gute Beispiel, die guten Argumente.</em>"
      },
      {
        h: "После ein, kein и притяжательных слов",
        p: "Там, где у <em>ein</em> нет окончания, его несёт прилагательное: <strong>ein guter</strong> Standpunkt (мужской род, именительный падеж), <strong>ein gutes</strong> Argument (средний род, именительный и винительный падеж). В остальном действуют те же окончания, что и после определённого артикля: <em>eine gute Idee, einen guten Beitrag, mit einem guten Argument.</em>"
      },
      {
        h: "Без артикля",
        p: "Без артикля прилагательное само несёт признак рода и падежа, с окончаниями артикля: <em>interessante Kommentare</em> (множественное число), <em>guter Rat, gutes Wetter, gute Laune</em>. Исключение — родительный падеж мужского и среднего рода, где прилагательное получает <strong>-en</strong>, потому что у существительного уже есть <em>-(e)s</em>: <em>guten Weines, guten Wetters</em>. Несколько прилагательных перед одним существительным обычно имеют одинаковое окончание: <em>ein klarer, gut begründeter Standpunkt.</em>"
      },
      {
        h: "Формулы для дискуссии",
        p: "Чтобы выразить согласие: <em>Ich stimme dir zu. Das sehe ich auch so.</em> Чтобы выразить несогласие: <em>Da muss ich widersprechen. Ich bin anderer Meinung.</em> Чтобы представить свою позицию: <em>Ich bin der Meinung, dass ... Meiner Ansicht nach ...</em> Чтобы признать пункт и затем возразить: <em>Das ist zwar richtig, aber ...</em>; чтобы сложить доводы: <em>Das hat sowohl Vorteile als auch Nachteile.</em>"
      },
      {
        contrast: "Тебе это знакомо лучше, чем многим: русское прилагательное тоже стоит <strong>перед</strong> существительным, согласуется в роде, числе и падеже и всегда показывает падеж своим окончанием (<em>хороший аргумент, хорошего аргумента, о хорошем аргументе</em>). В немецком принцип другой: окончание зависит от того, показывает ли падеж и род уже артикль. После <em>der</em> или <em>dem</em> прилагательное получает слабое <em>-e/-en</em>, а без такого сигнала (<em>ein</em> без окончания в мужском именительном и в среднем именительном и винительном, нет артикля) сильное <em>-er, -es</em>. Русского артикля нет, поэтому сначала нужно запомнить: в этих формах <em>ein</em> окончания не имеет. И второе отличие: русское прилагательное в роли сказуемого тоже согласуется (<em>аргумент хороший, идея хорошая</em>), а немецкое после <em>sein</em> <strong>не меняется</strong>: <em>Der Standpunkt ist gut. Die Idee ist gut.</em>"
      },
      {
        trap: "В мужском именительном после определённого артикля нет <em>-er</em>: <em>der gute Standpunkt</em>, а не <s>der guter Standpunkt</s>. Окончание <em>-er</em> или <em>-es</em> ставится там, где артикль его не показывает: <em>ein guter Standpunkt</em>, <em>ein gutes Argument</em>. Ошибается обычно тот, кто применяет серию <em>ein</em> к <em>der</em> или наоборот. Из русского легко перенести и окончание на сказуемое: не <s>Die Idee ist gute</s>, а <em>Die Idee ist gut</em>."
      },
      {
        tip: "Чтобы выбрать окончание, спроси себя: есть ли перед прилагательным сигнал рода и падежа? Если есть (<em>der, die, dem, einer</em>), прилагательное получает <em>-e</em> или <em>-en</em>; если нет, его показывает само прилагательное."
      }
    ],
    grammar: {
      title: "Прилагательное после определённого артикля",
      note: "после <b>der, die, das</b>: <b>-e</b> в именительном падеже единственного числа и в винительном падеже женского и среднего рода, <b>-en</b> в остальных случаях. После <b>ein</b> окончание <b>-er / -es</b> появляется там, где <i>ein</i> его не показывает.",
      table: {
        head: ["", "м. р.", "ж. р.", "ср. р.", "мн. ч."],
        rows: [
          ["именительный", "der gute Beitrag", "die gute Idee", "das gute Beispiel", "die guten Argumente"],
          ["винительный", "den guten Beitrag", "die gute Idee", "das gute Beispiel", "die guten Argumente"],
          ["дательный", "dem guten Beitrag", "der guten Idee", "dem guten Beispiel", "den guten Argumenten"],
          ["родительный", "des guten Beitrags", "der guten Idee", "des guten Beispiels", "der guten Argumente"]
        ]
      },
      examples: [
        { tr: "Это хорошая точка зрения.", note: "ein + мужской род, именительный падеж: -er" },
        { tr: "У меня есть хороший аргумент.", note: "ein + средний род, винительный падеж: -es" },
        { tr: "Хорошим аргументом она убеждает всех.", note: "дательный падеж среднего рода после dem: -en" },
        { tr: "Он пишет длинную статью.", note: "einen + мужской род, винительный падеж: -en" },
        { tr: "Я с удовольствием читаю интересные комментарии.", note: "без артикля, множественное число: -e" },
        { tr: "Она отстаивает чёткое мнение, но и слушает других.", note: "eine + женский род, винительный падеж: -e" }
      ]
    },
    vocab: [
      "мнение, точка зрения",
      "аргумент, довод",
      "точка зрения, позиция",
      "дискуссия",
      "пример",
      "преимущество",
      "недостаток",
      "вклад, выступление, статья",
      "убеждать",
      "возражать, противоречить",
      "обосновывать",
      "соглашаться"
    ],
    exercises: [
      {
        q: "Какое предложение правильное?",
        opts: [
          "Das ist ein guter Standpunkt.",
          "Das ist ein gute Standpunkt.",
          "Das ist ein guten Standpunkt."
        ],
        why: "<b>Ein guter Standpunkt</b>: мужской род, именительный падеж, а у <i>ein</i> нет окончания, поэтому его показывает прилагательное с <i>-er</i>."
      },
      {
        q: "Вставь: «mit der ___ Idee»",
        opts: ["guten", "gute", "guter"],
        why: "<b>Guten</b>: дательный падеж женского рода после определённого артикля, поэтому <i>-en</i>."
      },
      {
        q: "Вставь: «Ich lese einen ___ Beitrag.»",
        hint: "interessant, винительный падеж мужского рода после einen",
        why: "<b>Interessanten</b>: винительный падеж мужского рода после <i>einen</i>, поэтому <i>-en</i>."
      },
      {
        q: "Вставь: «Sie hat ein ___ Argument.»",
        hint: "stark, средний род, винительный падеж после ein",
        why: "<b>Starkes</b>: винительный падеж среднего рода после <i>ein</i>, у которого нет окончания, поэтому <i>-es</i>."
      },
      {
        q: "Дополни предложение: «Mit dem ___ Beispiel ___ sie alle.»",
        why: "<b>Guten</b> (дательный падеж среднего рода после <i>dem</i>) и <b>überzeugt</b> (настоящее время, 3-е лицо)."
      },
      {
        q: "Соедини каждую формулу с её значением.",
        pairs: [
          "Я считаю, что ...",
          "Здесь я должен возразить.",
          "Я с тобой согласен.",
          "Это сильный аргумент."
        ]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Я считаю, что это большое преимущество.",
        why: "<i>Ich bin der Meinung, dass das ein großer Vorteil ist.</i> <i>Dass</i> отправляет глагол <i>ist</i> в конец, а <i>ein großer Vorteil</i> — мужской род, именительный падеж."
      },
      {
        q: "Переведи: «Я прочитал длинную статью.»",
        why: "<i>Ich habe einen langen Artikel gelesen.</i> <i>Artikel</i> мужского рода, винительный падеж: <i>einen langen</i>. Подойдёт и Präteritum: <i>Ich las einen langen Artikel.</i>"
      },
      {
        tr: "Я считаю, что это хороший план. У него есть и преимущества, и недостатки, но преимущества весомее. Он стоит денег, правда, но приносит хороший результат.",
        why: "В <i>Meinung</i> <b>ei</b> — [aɪ], «ай»; в <i>Vorteile</i> <b>V</b> — [f], «ф», а <b>ei</b> — [aɪ]; в <i>Nachteile</i> <b>ch</b> — [x]; в <i>größer</i> <b>ö</b> долгое и округлённое, а <b>ß</b> — [s]."
      },
      {
        tr: "Это сильный аргумент, но я другого мнения.",
        why: "В <i>starkes</i> начальное <b>st</b> — [ʃt]; в <i>Argument</i> <b>g</b> — [g]; в <i>aber</i> <b>a</b> долгое; в <i>Meinung</i> <b>ei</b> — [aɪ], «ай»."
      }
    ]
  },
  "lesson:b1-u04-test": {
    theme: "Проверка",
    title: "Проверка: Мнения и СМИ",
    objectives: [
      "проверить косвенную речь, nachdem и bevor, zwar ... aber и sowohl ... als auch, склонение прилагательного"
    ],
    theory: [
      {
        p: "Двенадцать вопросов по всему разделу. Для зачёта нужно 70%. Не заглядывай в уроки во время ответов: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        tr: "Plusquamperfekt от gehen, все лица.",
        why: "<i>War gegangen, warst gegangen, war gegangen, waren gegangen, wart gegangen, waren gegangen</i>: <i>sein</i> в Präteritum + Partizip II."
      },
      {
        q: "Вставь: «Anna hat gesagt, ___ sie keine Zeit hat.»",
        hint: "союз, пересказанное утверждение",
        why: "<b>Dass</b>: вводит пересказанное утверждение и отправляет глагол в конец."
      },
      {
        q: "Вставь: «Nachdem sie die Nachricht gelesen ___, rief sie an.»",
        hint: "Plusquamperfekt, haben",
        why: "<b>Hatte</b>: <i>nachdem</i> с главным предложением в Präteritum (<i>rief</i>) обычно требует Plusquamperfekt."
      },
      {
        q: "Вставь Präteritum от veröffentlichen: «Bevor die Zeitung den Artikel ___, prüfte die Redaktion die Quelle.»",
        hint: "Präteritum, 3-е лицо единственного числа",
        why: "<b>Veröffentlichte</b>: <i>bevor</i> здесь имеет то же время, что и главное предложение (<i>prüfte</i>), то есть Präteritum. Слабый глагол: основа + <i>-te</i>."
      },
      {
        q: "Вставь: «Die Sendung ist ___ kurz, aber sie ist sehr interessant.»",
        hint: "первый элемент пары с aber",
        why: "<b>Zwar</b>: <i>zwar ... aber</i> признаёт пункт и затем возражает."
      },
      {
        q: "Вставь: «Er hört sowohl Radio ___ auch Podcasts.»",
        hint: "второй элемент пары с sowohl",
        why: "<b>Als</b>: пара — <i>sowohl ... als auch</i>."
      },
      {
        q: "Вставь прилагательное kurz: «Sie schreibt einen ___ Kommentar.»",
        hint: "kurz, винительный падеж мужского рода после einen",
        why: "<b>Kurzen</b>: в винительном падеже мужского рода после <i>einen</i> прилагательное получает <i>-en</i>."
      },
      {
        q: "Том говорит: «Ich komme morgen.» Какое предложение передаёт это без dass?",
        opts: [
          "Tom hat gesagt, er kommt morgen.",
          "Tom hat gesagt, er morgen kommt.",
          "Tom hat gesagt, dass er kommt morgen."
        ],
        why: "<b>Tom hat gesagt, er kommt morgen.</b> Без <i>dass</i> глагол остаётся на втором месте; глагол в конце принадлежит только варианту с <i>dass</i>, а с <i>dass</i> он не может стоять на втором месте."
      },
      {
        q: "Какое предложение правильное?",
        opts: [
          "Das ist ein gutes Argument.",
          "Das ist ein guter Argument.",
          "Das ist ein gute Argument."
        ],
        why: "<b>Ein gutes Argument</b>: <i>Argument</i> среднего рода, а <i>ein</i> не показывает окончания в именительном падеже среднего рода, поэтому его несёт прилагательное: <i>-es</i>."
      },
      {
        q: "Переведи: «Том сказал, что у него есть хороший аргумент.»",
        why: "<i>Tom hat gesagt, dass er ein gutes Argument hat.</i> Подойдёт и вариант без <i>dass</i>, с глаголом на втором месте, или с <i>sagte</i>. Настоящее время <i>hat</i> передаёт ситуацию с точки зрения говорящего."
      },
      {
        tr: "Анна рассказала, что каждое утро читает газету. После того как она прочитала заголовок, она позвонила подруге. Статья длинная, правда, но у неё чёткая точка зрения.",
        why: "В <i>Zeitung</i> <b>z</b> — [ts], «ц», а <b>ei</b> — [aɪ]; в <i>Schlagzeile</i> <b>sch</b> — [ʃ], «ш»; в <i>Freundin</i> <b>eu</b> — [ɔʏ], «ой»."
      },
      {
        tr: "Он сказал, что слушает и радио, и подкасты.",
        why: "В <i>sowohl</i> <b>w</b> — [v], «в», а <b>o</b> в <i>wohl</i> долгое; в <i>Radio</i> <b>a</b> долгое; в <i>Podcasts</i> <b>c</b> — [k], а конечное <b>ts</b> — [ts]."
      }
    ]
  }
});
