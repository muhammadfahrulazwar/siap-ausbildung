/* ============================================================
   Strings in the student's language (ru) for data/core/b2-01.js.
   Keys refer to ids in the neutral layer; arrays join by index, so
   their length must match core. Checked by scripts/parity.mjs.
   ============================================================ */
LINGUAI.addStrings("ru", {
  "unit:b2-u01": {
    title: "Если бы я знал",
    grammarNote: "Konjunktiv II в прошедшем (hätte gemacht, wäre gegangen) · двойной инфинитив с модальными глаголами (hätte anrufen sollen) · als ob, als wenn, als + глагол"
  },
  "lesson:b2-u01-l1": {
    theme: "Выбор и сожаления",
    title: "Я бы сделал, я бы был",
    objectives: [
      "образовывать Konjunktiv II в прошедшем с hätte или wäre + Partizip II",
      "выбирать между hätte и wäre, как в Perfekt",
      "выражать сожаление (Hätte ich bloß ...!)",
      "строить нереальное условие о прошлом"
    ],
    theory: [
      {
        h: "hätte или wäre + Partizip II",
        p: "Чтобы сказать о том, что <strong>могло случиться, но не случилось</strong>, используют Konjunktiv II в прошедшем: спрягаемое <strong>hätte</strong> или <strong>wäre</strong> + <strong>Partizip II</strong> в конце. <em>Ich hätte das nicht gemacht</em> (я бы этого не сделал), <em>Wir wären gern länger geblieben</em> (мы бы с удовольствием остались подольше). Выбор между <em>hätte</em> и <em>wäre</em> тот же, что в Perfekt: глаголы, которые в Perfekt берут <em>sein</em> (<em>ich bin gegangen, ich bin gewesen</em>), здесь берут <em>wäre</em> (<em>ich wäre gegangen, ich wäre gewesen</em>); все остальные берут <em>hätte</em>."
      },
      {
        h: "Нереальное условие о прошлом",
        p: "Если и условие, и следствие относятся к прошлому, в обеих частях стоит Konjunktiv II в прошедшем: <em>Wenn ich das gewusst hätte, wäre ich früher gekommen</em>. Если следствие относится к настоящему, в нём стоит Konjunktiv II настоящего времени: <em>Hätte ich die Gelegenheit genutzt, wäre ich jetzt in Berlin.</em> После <em>wenn</em> вспомогательный глагол уходит в конец, после Partizip II; в главном предложении, которое идёт следом, вспомогательный глагол стоит на втором месте (после <em>dann</em> он тоже остаётся вторым). Можно опустить <em>wenn</em> и начать с глагола: <em>Hätte ich das gewusst, wäre ich früher gekommen.</em> С частицами <strong>bloß</strong>, <strong>nur</strong> или <strong>doch</strong> та же форма превращается в сожаление: <em>Hätte ich bloß mehr gelernt!</em>"
      },
      {
        contrast: "Здесь вам знакомо одно: русское условное наклонение тоже стоит в обеих частях, <em>если бы я знал, я бы пришёл</em>. Но у русского «бы» нет различия между настоящим и прошлым: <em>если бы у меня было время</em> может значить и «сейчас», и «тогда». В немецком это разные формы: <em>Wenn ich Zeit hätte</em> (сейчас) и <em>Wenn ich Zeit gehabt hätte</em> (тогда). Второе отличие: в русском «бы» не требует выбора вспомогательного глагола, а в немецком в составных формах его нужно выбрать, <em>hätte</em> или <em>wäre</em>, и поставить после Partizip II: в придаточном с <em>wenn</em> вспомогательный глагол замыкает предложение, а Partizip II стоит перед ним."
      },
      {
        trap: "Из-за русского «бы» легко сказать <em>Wenn ich das wüsste, wäre ich gekommen</em>: форма настоящего в условии, а следствие в прошлом (смешанное условие возможно, но не в этом смысле). Когда и условие, и следствие относятся к прошлому и событие уже не изменить, нужен Konjunktiv II прошедшего в обеих частях: <em>Wenn ich das gewusst hätte, wäre ich gekommen</em>. И <em>Wenn ich das gewusst habe</em> это обычный Perfekt в изъявительном наклонении: он не говорит, что вы не знали. Следите и за глаголами движения: <em>Ich wäre gekommen</em>, а не «Ich hätte gekommen», потому что в Perfekt говорят <em>ich bin gekommen</em>."
      },
      {
        tip: "Чтобы не ошибиться с вспомогательным глаголом, сначала подумайте о Perfekt: <em>ich habe gemacht</em> превращается в <em>ich hätte gemacht</em>, <em>ich bin geblieben</em> превращается в <em>ich wäre geblieben</em>. Вспомогательный глагол заменяется своей формой Konjunktiv II, а Partizip II остаётся прежним."
      }
    ],
    grammar: {
      title: "Konjunktiv II в прошедшем: hätte / wäre + Partizip II",
      note: "<b>hätte</b> + Partizip II с глаголами, которые в Perfekt берут <i>haben</i>, <b>wäre</b> + Partizip II с теми, что берут <i>sein</i>. Если и условие, и следствие относятся к прошлому, в обеих частях стоит Konjunktiv II в прошедшем; следствие в настоящем берёт Konjunktiv II настоящего времени.",
      table: {
        head: ["Perfekt", "Konjunktiv II в прошедшем", "по-русски"],
        rows: [
          ["ich habe gemacht", "ich hätte gemacht", "я бы сделал"],
          ["ich bin gegangen", "ich wäre gegangen", "я бы пошёл"],
          ["ich bin gewesen", "ich wäre gewesen", "я был бы"],
          ["ich habe gewusst", "ich hätte gewusst", "я бы знал"]
        ]
      },
      examples: [
        { tr: "Я бы этого не сделал.", note: "hätte + Partizip II в конце" },
        { tr: "Мы бы с удовольствием остались подольше.", note: "bleiben берёт sein: wäre" },
        { tr: "Если бы я знал, я пришёл бы раньше.", note: "условие и следствие в прошлом: Konjunktiv II в прошедшем в обеих частях" },
        { tr: "Если бы я только учился больше!", note: "сожаление: глагол на первом месте + bloß" },
        { tr: "Она чуть не опоздала.", note: "fast + Konjunktiv II: событие, которое почти произошло, но не произошло (она почти опоздала, но не опоздала)" },
        { tr: "Без твоей помощи я бы не справился.", note: "ohne + существительное вместо предложения с wenn" }
      ]
    },
    vocab: [
      "случай, возможность",
      "решение",
      "ошибка",
      "шанс, возможность",
      "выбор (во мн. ч. также «выборы»)",
      "удача (Glück haben: везти)",
      "упустить (поезд, возможность)",
      "сожалеть о, раскаиваться в",
      "использовать, воспользоваться",
      "решить, решиться (für + Akkusativ: в пользу)",
      "справиться, суметь",
      "вовремя"
    ],
    exercises: [
      {
        tr: "Konjunktiv II в прошедшем от machen, все лица.",
        why: "<i>hätte, hättest, hätte, hätten, hättet, hätten</i> + <i>gemacht</i>: <i>machen</i> в Perfekt берёт <i>haben</i>, поэтому здесь <i>hätte</i>."
      },
      {
        tr: "Konjunktiv II в прошедшем от gehen, все лица.",
        why: "<i>gehen</i> в Perfekt берёт <i>sein</i> (<i>ich bin gegangen</i>), поэтому <i>wäre gegangen</i>. Для <i>du</i> и <i>ihr</i> допустимы и <i>wärst, wärt</i>, и <i>wärest, wäret</i>."
      },
      {
        tr: "Konjunktiv II в прошедшем от sein, все лица.",
        why: "<i>wäre gewesen</i>: <i>sein</i> тоже образует Perfekt с самим собой (<i>ich bin gewesen</i>), поэтому <i>wäre</i> + <i>gewesen</i>."
      },
      {
        q: "Как сказать «Если бы я знал, я бы пришёл»?",
        opts: [
          "Wenn ich das gewusst hätte, wäre ich gekommen.",
          "Wenn ich das gewusst habe, bin ich gekommen.",
          "Wenn ich das wüsste, würde ich kommen."
        ],
        why: "Для прошлого нужен Konjunktiv II в прошедшем в обеих частях: <b>gewusst hätte</b> и <b>wäre gekommen</b>. Вторая фраза это реальный факт в Perfekt, третья предположение о настоящем."
      },
      {
        q: "Вставьте: «Wir ___ gern länger geblieben.» (мы бы остались)",
        opts: [
          "wären",
          "hätten",
          "würden"
        ],
        why: "<i>bleiben</i> в Perfekt берёт <i>sein</i> (<i>wir sind geblieben</i>), значит <b>wären</b>. Конструкции <i>würden ... geblieben</i> в таком виде не существует."
      },
      {
        q: "Вставьте: «Ich ___ das nicht gemacht.» (я бы этого не сделал)",
        hint: "Konjunktiv II от haben, ich",
        why: "<b>Hätte</b>: <i>machen</i> в Perfekt берёт <i>haben</i>, а Partizip II <i>gemacht</i> стоит в конце."
      },
      {
        q: "Вставьте: «Sie ___ fast zu spät gekommen.» (она чуть не опоздала)",
        hint: "Konjunktiv II от sein, sie (она)",
        why: "<b>Wäre</b>: <i>kommen</i> берёт <i>sein</i>. <i>fast</i> с Konjunktiv II указывает на событие, которое почти произошло, но в действительности не произошло."
      },
      {
        q: "Закончите предложение.",
        tr: "Если бы у нас было больше времени, мы остались бы подольше.",
        why: "<i>Wenn wir mehr Zeit gehabt hätten</i>: после <i>wenn</i> сначала Partizip II <i>gehabt</i>, потом вспомогательный <i>hätten</i> в самом конце."
      },
      {
        q: "Переведите: «Если бы ты пришёл раньше, ты бы его увидел.» (ты, он)",
        why: "<i>Wenn du früher gekommen wärst, hättest du ihn gesehen</i>. <i>kommen</i> берёт <i>wäre</i>, <i>sehen</i> берёт <i>hätte</i>. Без <i>wenn</i>: <i>Wärst du früher gekommen, hättest du ihn gesehen</i>."
      },
      {
        tr: "Если бы я воспользовался случаем, сейчас я был бы в Берлине. Но я решил иначе.",
        why: "В <i>Gelegenheit</i> ударение падает на <b>le</b>: ge-<b>LE</b>-gen-heit; в <i>wäre</i> буква <b>ä</b> это долгий открытый [ɛː], что-то вроде протянутого «э»; в <i>entschieden</i> сочетание <b>ie</b> это долгое [iː]."
      },
      {
        tr: "Если бы я знал, я бы остался дома.",
        why: "В <i>gewusst</i> буква <b>u</b> краткая перед двойным <i>s</i>; в <i>hätte</i> буква <b>ä</b> краткая [ɛ]; в <i>geblieben</i> сочетание <b>ie</b> долгое."
      }
    ]
  },
  "lesson:b2-u01-l2": {
    theme: "Упрёки и извинения",
    title: "Мне надо было позвонить",
    objectives: [
      "использовать двойной инфинитив с модальными глаголами в Konjunktiv II прошедшего времени",
      "образовывать Perfekt модального глагола с другим глаголом",
      "ставить вспомогательный глагол на нужное место в придаточном",
      "упрекнуть и извиниться"
    ],
    theory: [
      {
        h: "Двойной инфинитив",
        p: "Модальный глагол, который стоит с другим глаголом в прошедшем сложном времени, <strong>не принимает Partizip II</strong> (<em>gekonnt, gesollt</em>), а остаётся в <strong>инфинитиве</strong>. В конце предложения оказываются два инфинитива: сначала основной глагол, потом модальный. Вспомогательный глагол всегда <strong>haben</strong>. В Konjunktiv II: <em>Ich hätte dich anrufen sollen</em> (мне надо было тебе позвонить), <em>Wir hätten früher losfahren können</em> (мы могли бы выехать раньше). В Perfekt: <em>Er hat gestern nicht kommen können</em> (вчера он не смог прийти)."
      },
      {
        h: "В придаточном",
        p: "В придаточном вспомогательный глагол не уходит в конец, как обычно: он встаёт <strong>перед двумя инфинитивами</strong>. <em>Ich weiß, dass ich hätte fragen sollen. Es tut mir leid, dass ich nicht habe kommen können.</em> С модальными в двойном инфинитиве такой порядок обязателен."
      },
      {
        contrast: "По-русски модальный глагол стоит перед инфинитивом: <em>надо было позвонить, мог бы выехать</em>. По-немецки порядок обратный: <em>anrufen sollen, losfahren können</em>, и в самом конце оказывается именно модальный. К тому же в русском прошедшее время модального глагола образуется как у любого другого (<em>должен был</em>), без всяких особых форм, а в немецком появляется <em>haben</em> в Konjunktiv II и два инфинитива подряд. И <em>haben</em> здесь всегда, даже если основной глагол обычно берёт <em>sein</em>: <em>Ich hätte kommen sollen</em>, а не «Ich wäre kommen sollen»."
      },
      {
        trap: "<em>Ich hätte das gekonnt</em> существует, когда модальный глагол стоит <strong>один</strong>, без второго глагола: «я бы с этим справился». Когда появляется второй глагол, в стандартном немецком, который учат здесь, ставят двойной инфинитив: <em>Ich hätte das machen können</em>, а не «Ich hätte das machen gekonnt». Русский «надо было бы» тоже может сбить: <em>Ich hätte anrufen sollen</em> уже само содержит «бы», добавлять к <em>sollen</em> ничего не нужно."
      },
      {
        tip: "Для мягкого упрёка часто используют <em>eigentlich</em>: <em>Eigentlich hättest du mir Bescheid sagen müssen.</em> Это звучит не так резко, как прямой упрёк, но говорит то же самое."
      }
    ],
    grammar: {
      title: "Двойной инфинитив: hätte + инфинитив + модальный глагол",
      note: "С вторым глаголом модальный остаётся в <b>инфинитиве</b> и замыкает предложение; вспомогательный глагол всегда <b>haben</b>. В придаточном вспомогательный глагол встаёт <b>перед</b> двумя инфинитивами.",
      table: {
        head: ["", "главное предложение", "придаточное"],
        rows: [
          ["Konjunktiv II в прошедшем", "Ich hätte anrufen sollen.", "..., dass ich hätte anrufen sollen."],
          ["Perfekt", "Ich habe nicht kommen können.", "..., dass ich nicht habe kommen können."],
          ["модальный глагол один", "Ich hätte das nicht gekonnt.", "..., dass ich das nicht gekonnt hätte."]
        ]
      },
      examples: [
        { tr: "Мне надо было тебе позвонить.", note: "двойной инфинитив: anrufen sollen" },
        { tr: "Ты должен был мне сказать.", note: "müssen: более сильная обязанность, чем sollen" },
        { tr: "Мы могли бы выехать раньше.", note: "вспомогательный глагол остаётся haben и с losfahren" },
        { tr: "Вчера он не смог прийти.", note: "Perfekt: hat + kommen können" },
        { tr: "Ей не следовало этого делать.", note: "nicht dürfen: здесь запрет в прошлом как упрёк: ей этого делать было нельзя, а она, вероятно, сделала" },
        { tr: "Я знаю, что мне надо было спросить.", note: "придаточное: hätte перед двумя инфинитивами" }
      ]
    },
    vocab: [
      "упрёк (jemandem Vorwürfe machen: упрекать кого-то)",
      "долг, обязанность",
      "опоздание, задержка",
      "отговорка (предлог)",
      "намерение",
      "недосмотр (aus Versehen: по ошибке)",
      "упрекать",
      "извиняться",
      "забыть",
      "предупредить, дать знать",
      "к сожалению",
      "вообще-то, по правде говоря"
    ],
    exercises: [
      {
        q: "Как сказать «Мне надо было тебе позвонить»?",
        opts: [
          "Ich hätte dich anrufen sollen.",
          "Ich hätte dich angerufen gesollt.",
          "Ich wäre dich anrufen sollen."
        ],
        why: "Двойной инфинитив: <b>anrufen sollen</b> в конце, вспомогательный <b>hätte</b>. Partizip II <i>gesollt</i> со вторым глаголом не употребляется, а вспомогательным никогда не бывает <i>wäre</i>."
      },
      {
        q: "Как сказать «Я не смог прийти»?",
        opts: [
          "Ich habe nicht kommen können.",
          "Ich bin nicht kommen können.",
          "Ich habe nicht kommen gekonnt."
        ],
        why: "В Perfekt модальный глагол с другим глаголом берёт <b>haben</b> и остаётся в инфинитиве: <i>habe ... kommen können</i>, хотя сам по себе <i>kommen</i> требует <i>sein</i>."
      },
      {
        q: "Какое придаточное правильное?",
        opts: [
          "Ich weiß, dass ich hätte fragen sollen.",
          "Ich weiß, dass ich fragen sollen hätte.",
          "Ich weiß, dass ich hätte gefragt sollen."
        ],
        why: "С двойным инфинитивом вспомогательный глагол встаёт <b>перед</b> двумя инфинитивами: <i>hätte fragen sollen</i>. В третьем варианте смешаны Partizip II и инфинитив."
      },
      {
        q: "Вставьте: «Du ___ mir Bescheid sagen sollen.» (тебе надо было)",
        hint: "Konjunktiv II от haben, du",
        why: "<b>Hättest</b>: вспомогательный глагол двойного инфинитива всегда <i>haben</i>, здесь во втором лице."
      },
      {
        q: "Вставьте модальный глагол: «Wir hätten früher losfahren ___.» (мы могли бы выехать)",
        hint: "мочь, в инфинитиве",
        why: "<b>können</b> в инфинитиве, в самом конце после <i>losfahren</i>: это и есть двойной инфинитив."
      },
      {
        q: "Закончите предложение.",
        tr: "Мне надо было позвонить тебе вчера.",
        why: "<i>Ich hätte dich gestern anrufen sollen</i>: <i>hätte</i> на втором месте, <i>anrufen sollen</i> в конце. Подойдёт и <i>müssen</i>, он делает обязанность более сильной."
      },
      {
        q: "Закончите предложение в Perfekt.",
        tr: "Вчера он не смог прийти.",
        why: "<i>Er hat gestern nicht kommen können</i>: вспомогательный <i>hat</i>, потом два инфинитива. Правильно и Präteritum <i>Er konnte gestern nicht kommen</i>, но в этом упражнении нужен Perfekt."
      },
      {
        q: "Переведите: «Ты должен был мне это сказать.»",
        why: "<i>Du hättest es mir sagen sollen</i> (или <i>müssen</i>): <i>hättest</i> на втором месте, <i>sagen sollen</i> в конце. Можно начать и с <i>Das</i>: <i>Das hättest du mir sagen sollen</i>."
      },
      {
        tr: "Извини, мне надо было тебя предупредить. К сожалению, я забыл о встрече.",
        why: "В <i>Bescheid</i> буква <b>sch</b> это [ʃ] (как «ш», но с чуть округлёнными губами), а <b>ei</b> это [aɪ], как «ай»; в <i>vergessen</i> буква <b>v</b> читается [f], как «ф»; в <i>leider</i> <b>ei</b> снова [aɪ]."
      },
      {
        tr: "Вообще-то мне надо было выехать раньше.",
        why: "В <i>eigentlich</i> конечное <b>ch</b> это мягкий звук [ç], похожий на тихий шипящий выдох, а не на русское «х»; в <i>müssen</i> буква <b>ü</b> краткая и округлая, это не русское «ю»; в <i>losfahren</i> буква <b>h</b> лишь удлиняет <i>a</i>."
      }
    ]
  },
  "lesson:b2-u01-l3": {
    theme: "Видимость",
    title: "Как будто он ничего не знает",
    objectives: [
      "делать нереальное сравнение с als ob и als wenn",
      "использовать als отдельно, с глаголом сразу после него",
      "различать одновременность и предшествование",
      "описывать впечатление с помощью aussehen, wirken, klingen"
    ],
    theory: [
      {
        h: "als ob, als wenn",
        p: "<strong>als ob</strong> и <strong>als wenn</strong> значат <em>как будто, словно</em> и вводят гипотетическое сравнение: впечатление, которое может быть ложным или в истинности которого не уверены. Обычно требуют <strong>Konjunktiv II</strong>, форму которого вы изучаете здесь, и глагол в конце: <em>Er tut so, als ob er nichts wüsste</em> (он делает вид, что ничего не знает). Часто встречаются после <em>so tun</em> (делать вид), <em>aussehen</em> (выглядеть), <em>klingen</em> (звучать), <em>sich benehmen</em> (вести себя)."
      },
      {
        h: "Одновременность или предшествование",
        p: "Если воображаемое событие <strong>одновременно</strong>, ставят Konjunktiv II настоящего времени: <em>Du siehst aus, als ob du müde wärst</em>. Если оно <strong>предшествует</strong>, ставят прошедшее: <em>Sie sieht aus, als ob sie nicht geschlafen hätte</em>. Когда <strong>als</strong> стоит один, спрягаемый глагол идёт <strong>сразу после него</strong>, как в вопросе: <em>Du redest, als wärst du der Chef. Mir ist, als hätte ich ihn schon einmal gesehen.</em>"
      },
      {
        contrast: "По-русски после <em>как будто, словно, будто бы</em> часто стоит обычный индикатив: <em>он делает вид, как будто ничего не знает</em>, <em>она выглядит так, как будто не спала</em>. В немецком на B2 здесь ожидают Konjunktiv II, и различаются два времени: <em>als ob er nichts wüsste</em> (в данный момент ничего не знает) и <em>als ob sie nicht geschlafen hätte</em> (не спала раньше). Сравните <em>как будто он не знает</em> (сейчас) и <em>как будто он не знал</em> (раньше): по-русски разницу несёт время глагола, а по-немецки её передают две формы Konjunktiv II, <em>wüsste</em> и <em>gewusst hätte</em>, и их нужно выбрать. Порядок слов тоже другой: после <em>als ob</em> глагол в конце, после одинокого <em>als</em> сразу следом."
      },
      {
        trap: "Не смешивайте две конструкции: <em>als ob er krank wäre</em> или <em>als wäre er krank</em>, но не «als ob wäre er krank» и не «als er krank wäre». Не путайте этот <em>als</em> и с <em>als</em> сравнительной степени (<em>größer als</em>, «больше, чем»), и с временным <em>als</em> (<em>Als ich jung war</em>, «когда я был молод»): здесь сразу после него стоит глагол в Konjunktiv II. Русский индикатив после «как будто» переносить в немецкий не стоит: Konjunktiv II подчёркивает гипотетичность сравнения, и на уровне B2 ожидают <em>wüsste</em>; <em>als ob er nichts weiß</em> встречается, но в учебном задании это не лучший выбор."
      },
      {
        tip: "В разговорной речи часто слышится <em>würde</em> + инфинитив вместо собственной формы: <em>Sie tut so, als ob sie mich nicht kennen würde.</em> Но с <em>sein</em>, <em>haben</em> и модальными лучше собственная форма: <em>als ob er krank wäre</em>."
      }
    ],
    grammar: {
      title: "als ob, als wenn, als + Konjunktiv II",
      note: "<b>als ob / als wenn</b>: глагол в конце. <b>als</b>: глагол сразу после. Настоящее время для одновременного события, прошедшее (<b>hätte / wäre</b> + Partizip II) для предшествующего.",
      table: {
        head: ["", "одновременно", "раньше"],
        rows: [
          ["als ob", "..., als ob er nichts wüsste.", "..., als ob er nichts gehört hätte."],
          ["als wenn", "..., als wenn er nichts wüsste.", "..., als wenn er nichts gehört hätte."],
          ["als", "..., als wüsste er nichts.", "..., als hätte er nichts gehört."]
        ]
      },
      examples: [
        { tr: "Он делает вид, что ничего не знает.", note: "so tun, als ob + Konjunktiv II настоящего" },
        { tr: "Она выглядит так, будто не спала.", note: "предшествующее событие: geschlafen hätte" },
        { tr: "Ты говоришь, как будто ты начальник.", note: "als отдельно: глагол сразу после" },
        { tr: "Звучит так, как будто на улице идёт дождь.", note: "als wenn + würde: разговорная форма" },
        { tr: "Он ведёт себя так, как будто ничего не случилось.", note: "passieren берёт sein: passiert wäre" },
        { tr: "У меня такое чувство, что я его уже когда-то видел.", note: "Mir ist, als ...: ощущение" }
      ]
    },
    vocab: [
      "впечатление",
      "поведение",
      "видимость, кажущееся (Der Schein trügt: внешность обманчива)",
      "понятие, представление (keine Ahnung haben: не иметь понятия)",
      "вести себя",
      "делать вид",
      "выглядеть, иметь вид",
      "производить впечатление, казаться",
      "звучать (Das klingt gut: звучит хорошо)",
      "казаться (+ zu + инфинитив)",
      "странный",
      "удивлённый"
    ],
    exercises: [
      {
        q: "Как сказать «Он делает вид, что ничего не знает»?",
        opts: [
          "Er tut so, als ob er nichts wüsste.",
          "Er tut so, als ob er wüsste nichts.",
          "Er tut so, als ob er nichts wissen."
        ],
        why: "После <b>als ob</b> глагол в Konjunktiv II уходит в конец: <i>nichts wüsste</i>. В третьем варианте стоит инфинитив без спрягаемого глагола."
      },
      {
        q: "Какое предложение правильное?",
        opts: [
          "Sie sieht aus, als ob sie nicht geschlafen hätte.",
          "Sie sieht aus, als ob hätte sie nicht geschlafen.",
          "Sie sieht aus, als sie nicht geschlafen hätte."
        ],
        why: "С <b>als ob</b> глагол стоит в конце; с одиноким <b>als</b> он идёт сразу следом (<i>als hätte sie nicht geschlafen</i>). Второй и третий варианты смешивают обе конструкции."
      },
      {
        q: "Вставьте: «Du redest, als ___ du der Chef.» (был бы)",
        hint: "Konjunktiv II от sein, du; после als глагол идёт сразу",
        why: "<b>Wärst</b> (или <i>wärest</i>): после одинокого <i>als</i> спрягаемый глагол стоит сразу за ним."
      },
      {
        q: "Вставьте: «Er benimmt sich, als ob nichts passiert ___.» (как будто ничего не случилось)",
        hint: "Konjunktiv II от sein",
        why: "<b>Wäre</b>: <i>passieren</i> в Perfekt берёт <i>sein</i>, а после <i>als ob</i> вспомогательный глагол замыкает предложение."
      },
      {
        q: "Закончите предложение.",
        tr: "У меня такое чувство, что я его уже когда-то видел.",
        why: "<i>Mir ist, als hätte ich ihn schon einmal gesehen</i>: после <i>als</i> глагол <i>hätte</i> идёт сразу, а Partizip II <i>gesehen</i> в конце."
      },
      {
        q: "Какие предложения правильные?",
        opts: [
          "Er tut so, als ob er krank wäre.",
          "Er tut so, als wäre er krank.",
          "Er tut so, als wenn er krank wäre.",
          "Er tut so, als ob wäre er krank.",
          "Er tut so, als er krank wäre."
        ],
        why: "Первые три верны: <i>als ob</i> и <i>als wenn</i> с глаголом в конце, <i>als</i> с глаголом сразу после. В 4 и 5 смешаны две конструкции."
      },
      {
        q: "Расставьте слова по порядку.",
        tr: "Она делает вид, что меня не знает.",
        why: "<i>Sie tut so, als ob sie mich nicht kennen würde.</i> После <i>als ob</i> спрягаемый глагол <i>würde</i> замыкает предложение, перед ним инфинитив."
      },
      {
        q: "Переведите: «Он ведёт себя так, как будто ничего не случилось.» (он; допустим и вариант с «делает вид»)",
        why: "<i>Er benimmt sich, als ob nichts passiert wäre</i>, или <i>als wäre nichts passiert</i>. Вместо <i>passiert</i> подойдёт <i>geschehen</i>, а вместо <i>sich benehmen</i> можно сказать <i>so tun</i>, тогда смысл смещается к «делает вид»."
      },
      {
        tr: "Он сделал вид, что меня не заметил. Но у меня было впечатление, что он меня прекрасно узнал.",
        why: "В <i>Eindruck</i> сочетание <b>ei</b> это [aɪ], а <b>u</b> краткая [ʊ]; в <i>erkannt</i> в безударной приставке er- «р» вокализуется и не звучит как русское раскатистое «р»; в <i>genau</i> сочетание <b>au</b> читается [aʊ], как «ау»."
      },
      {
        tr: "Ты выглядишь так, как будто всю ночь не спал.",
        why: "В <i>siehst</i> сочетание <b>ie</b> долгое, а <b>h</b> не читается; в <i>Nacht</i> сочетание <b>ch</b> после <i>a</i> это твёрдый звук [x], как русское «х»; в <i>hättest</i> буква <b>ä</b> краткая."
      }
    ]
  },
  "lesson:b2-u01-test": {
    theme: "Проверка",
    title: "Тест: Если бы я знал",
    objectives: [
      "проверить Konjunktiv II в прошедшем, двойной инфинитив и als ob"
    ],
    theory: [
      {
        p: "Десять вопросов по всему разделу. Чтобы пройти, нужно набрать 70%. Не заглядывайте в уроки, пока отвечаете: если что-то не помните, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        tr: "Konjunktiv II в прошедшем от fahren (ехать, перемещаться), все лица.",
        why: "<i>fahren</i> в Perfekt берёт <i>sein</i> (<i>ich bin gefahren</i>), поэтому <i>wäre gefahren</i>. Таблица спрашивает непереходный глагол движения; в значении «вести транспортное средство» с прямым дополнением обычный вспомогательный глагол <i>haben</i> (<i>Ich hätte das Auto gefahren</i>)."
      },
      {
        tr: "Konjunktiv II в прошедшем от lernen, все лица.",
        why: "<i>lernen</i> в Perfekt берёт <i>haben</i>: <i>hätte gelernt</i>."
      },
      {
        q: "Вставьте: «Wenn ich das gewusst ___, wäre ich gekommen.»",
        hint: "Konjunktiv II от haben, ich",
        why: "<b>Hätte</b> в конце предложения с <i>wenn</i>, после Partizip II <i>gewusst</i>."
      },
      {
        q: "Вставьте модальный глагол: «Du hättest mich anrufen ___.» (ты мог бы)",
        hint: "мочь, в инфинитиве",
        why: "<b>können</b>: двойной инфинитив, модальный глагол остаётся в инфинитиве в конце."
      },
      {
        q: "Вставьте: «Er tut so, als ob er nichts ___.» (знал бы)",
        hint: "Konjunktiv II от wissen",
        why: "<b>Wüsste</b>: Konjunktiv II от <i>wissen</i>, в конце после <i>als ob</i>."
      },
      {
        q: "Вставьте: «Ich ___ nie weggefahren.» (я бы никогда не уехал)",
        opts: [
          "wäre",
          "hätte",
          "würde"
        ],
        why: "<i>wegfahren</i> в Perfekt берёт <i>sein</i>: <b>wäre</b> + <i>weggefahren</i>."
      },
      {
        q: "Какая фраза выражает сожаление?",
        opts: [
          "Hätte ich bloß mehr gelernt!",
          "Ich habe bloß mehr gelernt.",
          "Ich lerne bloß mehr."
        ],
        why: "Сожаление здесь выражено Konjunktiv II в прошедшем, глаголом на первом месте и <i>bloß</i> (подойдут и <i>nur</i>, <i>doch</i> или <i>Wenn ich doch ... hätte!</i>): <b>Hätte ich bloß mehr gelernt!</b> Остальные две фразы стоят в изъявительном наклонении."
      },
      {
        q: "Какие предложения правильные?",
        opts: [
          "Wir wären gern länger geblieben.",
          "Ich hätte früher aufstehen sollen.",
          "Sie sieht aus, als wäre sie krank.",
          "Ich hätte früher aufgestanden sollen.",
          "Wir hätten gern länger geblieben."
        ],
        why: "Первые три верны. В 4 вместо инфинитива в двойном инфинитиве стоит Partizip II; в 5 с <i>bleiben</i>, которое требует <i>sein</i>, употреблено <i>hätten</i>."
      },
      {
        tr: "Если бы мы выехали вовремя, мы бы не опоздали на поезд. Мне надо было тебя послушать.",
        why: "В <i>rechtzeitig</i> сочетание <b>ch</b> это [ç], а <b>z</b> это [ts], как «ц»; в <i>verpasst</i> буква <b>v</b> читается [f]; в <i>hören</i> буква <b>ö</b> долгая и округлая [øː]: губы как для «о», а язык как для «э»; такого звука в русском нет."
      },
      {
        tr: "Если бы я только знал это раньше, я бы решил иначе.",
        why: "В <i>bloß</i> буква <b>o</b> долгая, а <b>ß</b> это глухой звук «с»; в <i>früher</i> буква <b>h</b> не читается и удлиняет <i>ü</i> [yː] (губы как для «у», язык как для «и»); в <i>entschieden</i> сочетание <b>sch</b> это [ʃ]."
      }
    ]
  },
  "unit:b2-u02": {
    title: "Условия",
    grammarNote: "реальное, нереальное в настоящем, нереальное в прошедшем и смешанное условие · falls, sofern, es sei denn, vorausgesetzt · условие без wenn (Hätte ich ..., Sollten Sie ...) · bloß, nur, doch в желаниях"
  },
  "lesson:b2-u02-l1": {
    theme: "Решения",
    title: "Реальное, нереальное, смешанное",
    objectives: [
      "различать реальное и нереальное условное предложение",
      "строить нереальное условие в настоящем и в прошедшем",
      "сочетать условие в прошлом со следствием в настоящем",
      "ставить глагол на нужное место после предложения с wenn"
    ],
    theory: [
      {
        h: "Три типа условных предложений",
        p: "<strong>Реальное</strong> условное предложение говорит о возможном условии и употребляет <strong>изъявительное наклонение</strong>: <em>Wenn es morgen regnet, bleiben wir zu Hause.</em> <strong>Нереальное в настоящем</strong> говорит о том, что сегодня не так, и употребляет <strong>Konjunktiv II настоящего времени</strong>: <em>Wenn ich mehr Geld hätte, würde ich weniger arbeiten.</em> <strong>Нереальное в прошедшем</strong> говорит о том, чего не было, и употребляет <strong>Konjunktiv II в прошедшем</strong>: <em>Wenn du mich gefragt hättest, hätte ich dir geholfen.</em>"
      },
      {
        h: "Смешанный случай",
        p: "Условие и следствие могут относиться к разному времени. Условие в прошлом, следствие в настоящем: <em>Wenn er den Job angenommen hätte, würde er jetzt in München wohnen.</em> Первый глагол стоит в Konjunktiv II прошедшего, второй в настоящем: каждая часть берёт время того, о чём говорит. После предложения с <em>wenn</em> главное предложение начинается со спрягаемого глагола: <em>Wenn das Wetter schön ist, <strong>gehen</strong> wir wandern.</em>"
      },
      {
        contrast: "Три типа знакомы и русскому: <em>если идёт дождь, мы остаёмся</em>; <em>если бы у меня было больше денег, я работал бы меньше</em>; <em>если бы ты меня спросил, я бы тебе помог</em>. Но есть два отличия. В реальном типе, когда условие относится к будущему, по-русски после <em>если</em> стоит будущее время (<em>если завтра будет дождь</em>), а по-немецки настоящее: <em>Wenn es morgen regnet</em>. В нереальных типах русский использует одну и ту же форму «бы + прошедшее» и для настоящего, и для прошлого, а немецкий их разделяет: <em>hätte</em> (сейчас) и <em>gehabt hätte</em> (тогда). Кроме того, русское «то» (<em>если ..., то ...</em>) в немецком соответствует необязательному <em>dann</em>."
      },
      {
        trap: "В русском порядок слов свободен, поэтому после придаточного можно сказать <em>если идёт дождь, мы остаёмся</em>. В немецком предложение с <em>wenn</em> занимает первое место, и глагол идёт сразу за ним: <em>Wenn es regnet, bleiben wir</em>, а не «Wenn es regnet, wir bleiben». С <em>haben</em> и <em>sein</em> в предложении с <em>wenn</em> обычно ставят <em>hätte</em> и <em>wäre</em>: <em>Wenn ich Zeit hätte</em> встречается чаще, чем <em>Wenn ich Zeit haben würde</em>, которое возможно, но тяжеловесно."
      },
      {
        tip: "Чтобы выбрать тип, спросите себя, как вы представляете условие. Открытое, то есть возможное: изъявительное наклонение. Воображаемое, маловероятное или противоречащее сегодняшним фактам: <em>hätte, wäre, würde</em>. Противоречащее тому, что было: Partizip II и <em>hätte</em> или <em>wäre</em> (в придаточном с <em>wenn</em>: <em>Wenn ich Zeit gehabt hätte</em>, в главном: <em>wäre ich gekommen</em>)."
      }
    ],
    grammar: {
      title: "Условное предложение: реальное, нереальное, смешанное",
      note: "<b>Реальное</b>: изъявительное наклонение. <b>Нереальное в настоящем</b>: Konjunktiv II настоящего. <b>Нереальное в прошедшем</b>: Konjunktiv II в прошедшем. <b>Смешанное</b>: каждая часть берёт время того, о чём говорит.",
      table: {
        head: ["тип", "условие (wenn ...)", "следствие"],
        rows: [
          ["реальное", "Wenn es regnet,", "bleiben wir zu Hause."],
          ["нереальное в настоящем", "Wenn ich Zeit hätte,", "würde ich kommen."],
          ["нереальное в прошедшем", "Wenn ich Zeit gehabt hätte,", "wäre ich gekommen."],
          ["смешанное", "Wenn ich den Job angenommen hätte,", "würde ich jetzt in München wohnen."]
        ]
      },
      examples: [
        { tr: "Если завтра пойдёт дождь, мы останемся дома.", note: "реальное: Präsens и для будущего" },
        { tr: "Если бы у меня было больше денег, я работал бы меньше.", note: "нереальное в настоящем" },
        { tr: "Если бы ты меня спросил, я бы тебе помог.", note: "нереальное в прошедшем" },
        { tr: "Если бы он принял эту работу, сейчас он жил бы в Мюнхене.", note: "смешанное: условие в прошлом, следствие в настоящем" },
        { tr: "Если погода хорошая, мы идём в поход.", note: "реальное: главное предложение начинается с глагола" },
        { tr: "На твоём месте я бы принял предложение.", note: "нереальное: классический совет" }
      ]
    },
    vocab: [
      "условие",
      "предложение (оферта)",
      "возможность",
      "случай (in diesem Fall: в этом случае)",
      "следствие, последствие",
      "риск",
      "принять (предложение)",
      "отказаться, отклонить",
      "зависеть (von + Dativ: от)",
      "рисковать",
      "при определённых обстоятельствах, возможно",
      "всерьёз"
    ],
    exercises: [
      {
        q: "Как сказать «Если завтра пойдёт дождь, мы останемся дома» (реальное условие)?",
        opts: [
          "Wenn es morgen regnet, bleiben wir zu Hause.",
          "Wenn es morgen regnen würde, blieben wir zu Hause.",
          "Wenn es morgen regnet, wir bleiben zu Hause."
        ],
        why: "Возможное условие: изъявительное наклонение, а после предложения с <i>wenn</i> глагол идёт сразу: <b>bleiben wir</b>. Второй вариант подаёт дождь как более отдалённое предположение; в третьем неверный порядок слов."
      },
      {
        q: "Какой это тип условного предложения: «Wenn ich mehr Geld hätte, würde ich weniger arbeiten»?",
        opts: [
          "нереальное в настоящем",
          "реальное",
          "нереальное в прошедшем"
        ],
        why: "<i>hätte</i> и <i>würde arbeiten</i> это Konjunktiv II настоящего времени: сегодня лишних денег у меня нет. Для прошедшего нужно было бы <i>gehabt hätte</i>."
      },
      {
        q: "Как сказать «Если бы ты меня спросил, я бы тебе помог»?",
        opts: [
          "Wenn du mich gefragt hättest, hätte ich dir geholfen.",
          "Wenn du mich fragen würdest, würde ich dir helfen.",
          "Wenn du mich gefragt hast, habe ich dir geholfen."
        ],
        why: "Нереальное в прошедшем: Konjunktiv II в прошедшем в обеих частях. Вторая фраза в настоящем, третья в изъявительном наклонении."
      },
      {
        q: "Как сказать «Если бы он принял эту работу, сейчас он жил бы в Мюнхене»?",
        opts: [
          "Wenn er den Job angenommen hätte, würde er jetzt in München wohnen.",
          "Wenn er den Job angenommen hätte, hätte er jetzt in München gewohnt.",
          "Wenn er den Job annehmen würde, hätte er jetzt in München gewohnt."
        ],
        why: "Смешанный случай: условие относится к прошлому (<b>angenommen hätte</b>), следствие к настоящему (<b>würde ... wohnen</b>), как говорит <i>jetzt</i>."
      },
      {
        q: "Вставьте: «Wenn ich du ___, würde ich das Angebot annehmen.»",
        hint: "Konjunktiv II от sein, ich",
        why: "<b>Wäre</b>: <i>Wenn ich du wäre</i> это устойчивая формула совета, с <i>wäre</i> в конце предложения с <i>wenn</i>."
      },
      {
        q: "Закончите предложение.",
        tr: "Если погода хорошая, мы идём в поход.",
        why: "<i>Wenn das Wetter schön ist, gehen wir wandern</i>: <i>ist</i> в конце предложения с <i>wenn</i>, потом главное предложение начинается с глагола <i>gehen</i>."
      },
      {
        q: "Закончите предложение.",
        tr: "Если бы ты меня спросил, я бы тебе помог.",
        why: "<i>Wenn du mich gefragt hättest, hätte ich dir geholfen</i>: Konjunktiv II в прошедшем в обеих частях."
      },
      {
        q: "Переведите: «Если бы у меня было больше денег, я работал бы меньше.»",
        why: "<i>Wenn ich mehr Geld hätte, würde ich weniger arbeiten</i>. Без <i>wenn</i>: <i>Hätte ich mehr Geld, würde ich weniger arbeiten</i>."
      },
      {
        tr: "Если бы я принял предложение, сейчас я работал бы в Гамбурге. Но не всё зависит от денег.",
        why: "В <i>Angebot</i> ударение падает на <b>An</b>; в <i>Hamburg</i> конечная <b>g</b> читается [k] (как и по-русски, звонкий согласный на конце оглушается); в <i>hängt</i> сочетание <b>ng</b> даёт носовой [ŋ], а не [n] + [k]: [hɛŋt]: звук [ŋ] сразу переходит в [t], без [k]."
      },
      {
        tr: "Если завтра пойдёт дождь, мы останемся дома и поиграем в карты.",
        why: "В <i>regnet</i> звук <b>g</b> слышен перед <i>n</i>: <i>reg-net</i>; в <i>bleiben</i> сочетание <b>ei</b> это [aɪ]; в <i>spielen</i> начальное <b>sp</b> читается [ʃp], как «шп»."
      }
    ]
  },
  "lesson:b2-u02-l2": {
    theme: "Неожиданности",
    title: "Falls, sofern, es sei denn",
    objectives: [
      "выражать условие с помощью falls, sofern и vorausgesetzt",
      "говорить «если только не» с es sei denn",
      "строить условие без wenn, с глаголом на первом месте",
      "узнавать формулы официального регистра (Sollten Sie ..., im Notfall)"
    ],
    theory: [
      {
        h: "Другие союзы условия",
        p: "<strong>falls</strong> (<em>в случае, если</em>) подаёт условие как возможное, но не обязательное: <em>Falls du Hilfe brauchst, ruf mich an.</em> <strong>sofern</strong> (<em>при условии, что; если только</em>) более официальный союз: <em>Sofern nichts dazwischenkommt, sind wir um acht da.</em> <strong>vorausgesetzt</strong> (<em>при условии, что</em>) употребляется с <em>dass</em> и глаголом в конце или с главным предложением после запятой: <em>Wir grillen, vorausgesetzt, das Wetter ist gut.</em> После <strong>es sei denn</strong> (<em>разве что, если только не</em>) идёт предложение с глаголом на втором месте: <em>Wir fahren morgen los, es sei denn, es schneit.</em>"
      },
      {
        h: "Условие без wenn и официальный регистр",
        p: "<em>wenn</em> можно опустить и поставить спрягаемый глагол на <strong>первое место</strong>: <em>Hätte ich das gewusst, wäre ich gekommen.</em> В письмах, объявлениях и деловых письмах часто употребляют <strong>sollte</strong> на первом месте: <em>Sollten Sie Fragen haben, wenden Sie sich bitte an uns.</em> Официальный стиль предпочитает и существительное вместо предложения: <em>im Notfall</em> (в экстренном случае), <em>im Falle eines Brandes</em> (в случае пожара, с Genitiv)."
      },
      {
        contrast: "После <em>в случае, если</em>, <em>при условии, что</em>, <em>если только не</em> русский не требует особого наклонения: условие стоит в обычном изъявительном наклонении, <em>в случае, если у вас возникнут вопросы</em>. Так же и в немецком: открытое условие с <em>falls</em> и <em>sofern</em> выражается <strong>изъявительным наклонением</strong>, <em>falls es regnet</em>, <em>sofern nichts dazwischenkommt</em>. Если нужно подать его как более отдалённое, можно поставить Konjunktiv II: <em>Falls du Hilfe brauchen solltest, ...</em> Официальное <em>Sollten Sie Fragen haben</em> соответствует русскому «в случае, если у вас возникнут вопросы» или «если у вас вдруг появятся вопросы»."
      },
      {
        trap: "Здесь русский обманывает: <em>если только не пойдёт дождь</em> содержит настоящее отрицание «не», и по-русски оно логично. По-немецки <em>es sei denn</em> уже само означает «разве что», и <em>nicht</em> обычно не нужно: <em>es sei denn, es regnet</em>. Здесь с <em>nicht</em> фраза скажет обратное: «если только дождя не будет». И после <em>es sei denn</em> глагол стоит на втором месте, а не в конце."
      },
      {
        tip: "В разговорной речи почти всегда хватает <em>wenn</em>; <em>falls</em> полезен, когда хочется подчеркнуть, что этого может и не случиться (<em>Falls ich mich verspäte, ...</em>). В официальных письмах <em>Sollten Sie ...</em> сразу звучит профессионально."
      }
    ],
    grammar: {
      title: "falls, sofern, es sei denn и условие без wenn",
      note: "<b>falls, sofern</b>: глагол в конце. <b>es sei denn,</b> + предложение с глаголом на втором месте. <b>Без wenn</b>: спрягаемый глагол на первом месте (<b>Hätte ich ..., Sollten Sie ...</b>).",
      table: {
        head: ["", "пример", "по-русски"],
        rows: [
          ["falls", "Falls du Hilfe brauchst, ruf mich an.", "в случае, если"],
          ["sofern", "Sofern nichts dazwischenkommt, ...", "при условии, что; если только"],
          ["es sei denn", "..., es sei denn, es schneit.", "разве что, если только не"],
          ["без wenn", "Sollten Sie Fragen haben, ...", "в случае, если"]
        ]
      },
      examples: [
        { tr: "Если тебе понадобится помощь, позвони мне.", note: "falls: возможное условие, изъявительное наклонение" },
        { tr: "Если ничего не помешает, мы будем там в восемь.", note: "sofern: официально; dazwischenkommen = случиться чему-то непредвиденному" },
        { tr: "Мы выезжаем завтра, если только не пойдёт снег.", note: "es sei denn: никакого «не» по-немецки" },
        { tr: "Если бы я знал, я бы пришёл.", note: "без wenn: глагол на первом месте" },
        { tr: "В случае, если у вас возникнут вопросы, обращайтесь к нам.", note: "Sollten Sie ...: формула писем" },
        { tr: "В экстренном случае звоните по этому номеру.", note: "im Notfall: существительное вместо предложения" }
      ]
    },
    vocab: [
      "экстренный случай",
      "исключение",
      "предпосылка, необходимое условие",
      "сомнение (im Zweifel: в случае сомнения)",
      "запрос (о справках)",
      "помешать, случиться (о непредвиденном)",
      "обращаться к",
      "уведомлять, сообщать",
      "отменить, отказаться",
      "перенести, отложить",
      "при необходимости, в случае надобности",
      "при условии, что"
    ],
    exercises: [
      {
        q: "Как сказать «Мы пойдём гулять, если только не будет дождя»?",
        opts: [
          "Wir gehen spazieren, es sei denn, es regnet.",
          "Wir gehen spazieren, es sei denn, es regnet nicht.",
          "Wir gehen spazieren, es sei denn, regnet es."
        ],
        why: "<b>es sei denn</b> уже значит «разве что» и «не» не требует (с <i>nicht</i> здесь условие стало бы противоположным); после него идёт предложение с глаголом на втором месте: <i>es regnet</i>."
      },
      {
        q: "Какая фраза больше подходит для официального письма?",
        opts: [
          "Sollten Sie Fragen haben, wenden Sie sich bitte an uns.",
          "Wenn du Fragen hast, frag einfach.",
          "Falls du was wissen willst, sag Bescheid."
        ],
        why: "<b>Sollten Sie ...</b> на первом месте, с <i>Sie</i> и <i>sich wenden an</i>, это формула писем и деловой почты. Две другие фразы на «ты» и разговорные."
      },
      {
        q: "Вставьте: «___ du Hilfe brauchst, ruf mich an.» (в случае, если; не wenn)",
        hint: "союз для возможного условия",
        why: "<b>Falls</b>: подаёт условие как возможное, но не обязательное, и отправляет глагол <i>brauchst</i> в конец."
      },
      {
        q: "Вставьте без wenn: «___ ich das gewusst, wäre ich gekommen.»",
        hint: "глагол на первом месте, Konjunktiv II от haben",
        why: "<b>Hätte</b>: без <i>wenn</i> спрягаемый глагол открывает предложение, а главное предложение начинается с <i>wäre</i>."
      },
      {
        q: "Закончите предложение.",
        tr: "Мы выезжаем завтра, если только не пойдёт снег.",
        why: "<i>es sei denn</i> это устойчивая формула: после <i>es</i> два слова, потом запятая и предложение с глаголом на втором месте."
      },
      {
        q: "Сопоставьте каждое выражение с его значением.",
        pairs: [
          "в случае, если",
          "при условии, что",
          "разве что, если только не",
          "при необходимости"
        ]
      },
      {
        q: "Расставьте слова по порядку.",
        tr: "В случае, если у вас возникнут вопросы, обращайтесь к нам.",
        why: "<i>Sollten Sie Fragen haben, wenden Sie sich bitte an uns.</i> <i>Sollten</i> открывает условие, <i>haben</i> его закрывает; главное предложение начинается с глагола <i>wenden</i>."
      },
      {
        q: "Переведите без wenn: «Если бы я знал это, я бы пришёл.»",
        why: "<i>Hätte ich das gewusst, wäre ich gekommen</i>. Можно добавить <i>dann</i>: <i>Hätte ich das gewusst, dann wäre ich gekommen</i>."
      },
      {
        tr: "Если завтра пойдёт снег, мы отложим поездку. Если у вас есть вопросы, обращайтесь на ресепшн.",
        why: "В <i>schneien</i> сочетание <b>sch</b> это [ʃ], а <b>ei</b> это [aɪ]; в <i>verschieben</i> буква <b>v</b> читается [f]; в <i>Rezeption</i> окончание <b>tion</b> читается [tsi̯oːn], как «цион», и на нём стоит ударение."
      },
      {
        tr: "Если ничего не помешает, мы будем там в восемь.",
        why: "В <i>dazwischenkommt</i> буква <b>z</b> это [ts], как «ц», а <b>sch</b> это [ʃ]; в <i>acht</i> сочетание <b>ch</b> после <i>a</i> это твёрдый звук [x], как русское «х»; в <i>Uhr</i> буква <b>h</b> удлиняет <i>u</i>."
      }
    ]
  },
  "lesson:b2-u02-l3": {
    theme: "Желания и сожаления",
    title: "Если бы только ...",
    objectives: [
      "выражать нереальное желание с wenn ... bloß / nur / doch",
      "выражать сожаление глаголом на первом месте",
      "усиливать приказ с помощью bloß",
      "понимать nur внутри полного условного предложения (Wenn du nur ..., würdest du ...)"
    ],
    theory: [
      {
        h: "Нереальные желания",
        p: "Желание, поданное как далёкое от сегодняшней действительности, или сожаление о прошлом, имеет форму условия без следствия, с <strong>Konjunktiv II</strong> и обычно с частицей, которая усиливает желание или сожаление (она не обязательна): <strong>bloß</strong>, <strong>nur</strong> или <strong>doch</strong>. С <em>wenn</em> глагол уходит в конец: <em>Wenn ich bloß mehr Zeit hätte!</em> Без <em>wenn</em> глагол идёт на первое место: <em>Hätte ich nur nicht so viel gegessen! Wäre ich doch zu Hause geblieben!</em> Для настоящего употребляют и <em>würde</em>: <em>Wenn es doch endlich regnen würde!</em>"
      },
      {
        h: "bloß в приказах и nur в условии",
        p: "В приказе <strong>bloß</strong> делает его более настойчивым (предупреждение, тревога или угроза, по контексту): <em>Mach das bloß nicht!</em> (только не делай этого). Внутри полного условного предложения, то есть со следствием, <strong>nur</strong> может ограничивать то, что следует дальше, или усиливать желание: <em>Wenn du nur ein bisschen Geduld hättest, würdest du es schaffen</em> можно передать как «будь у тебя хоть немного терпения, ты бы справился»."
      },
      {
        contrast: "Русский выражает то же желание с помощью <em>если бы только</em>, <em>вот бы</em>, <em>эх, если бы</em>, <em>лучше бы</em>: <em>Если бы только у меня было больше времени! Лучше бы я остался дома!</em> Немецкие <em>bloß</em>, <em>nur</em> и <em>doch</em> не стоят в начале, как <em>если бы только</em>: они вставляются внутрь предложения, обычно после подлежащего и местоимений и перед отрицанием: <em>Hätte ich nur nicht so viel gegessen! Wenn du es mir bloß früher gesagt hättest!</em> Точное место зависит и от того, что хочется выделить. Русское «бы» здесь тоже есть, но в немецком его роль целиком берёт Konjunktiv II."
      },
      {
        trap: "<em>nur</em> и <em>bloß</em> здесь не значат «только» в смысле «лишь»: <em>Wenn ich bloß mehr Zeit hätte!</em> не ограничивает время («только больше времени и ничего больше»), это желание «если бы у меня было больше времени!». А <em>doch</em> в желании это не <em>doch</em> ответа: <em>Doch!</em> на отрицательный вопрос значит «нет, как раз да» (по-русски обычное «да» тут двусмысленно), а в желании <em>doch</em> лишь усиливает его. Приказ <em>Mach das bloß nicht!</em> русский слышит как «только не делай этого!», с тем же настойчивым тоном."
      },
      {
        tip: "Три частицы в желаниях почти взаимозаменяемы; <em>doch</em> усиливает желание или сожаление так же, как и остальные, а выбор зависит от контекста и интонации, а не от регистра: <em>Hätte ich doch ...!</em> слышится и в повседневной беседе. Чтобы не ошибиться в порядке слов, сначала запишите фразу без частицы, а потом вставьте её после подлежащего и возможных местоимений."
      }
    ],
    grammar: {
      title: "Нереальные желания: wenn ... bloß / nur / doch + Konjunktiv II",
      note: "<b>Wenn</b> + частица + глагол в конце, или глагол на <b>первом месте</b> + частица. Частица стоит внутри предложения, обычно после подлежащего и местоимений и перед <i>nicht</i>.",
      table: {
        head: ["", "настоящее", "прошедшее"],
        rows: [
          ["с wenn", "Wenn ich bloß mehr Zeit hätte!", "Wenn ich bloß früher gekommen wäre!"],
          ["без wenn", "Hätte ich nur mehr Zeit!", "Wäre ich doch früher gekommen!"],
          ["с würde", "Wenn es doch endlich regnen würde!", "-"]
        ]
      },
      examples: [
        { tr: "Если бы только у меня было больше времени!", note: "wenn + bloß, глагол в конце" },
        { tr: "Если бы я только не съел так много!", note: "глагол на первом месте, nur перед nicht" },
        { tr: "Лучше бы я остался дома!", note: "doch: желание о прошлом" },
        { tr: "Если бы наконец пошёл дождь!", note: "würde + инфинитив в настоящем" },
        { tr: "Только не делай этого!", note: "bloß в приказе: настойчивое предупреждение: тон, тревожный или угрожающий, зависит от контекста" },
        { tr: "Будь у тебя хоть немного терпения, ты бы справился.", note: "nur в полном условном предложении: ограничивает то, что следует дальше" }
      ]
    },
    vocab: [
      "терпение",
      "невезение (So ein Pech!: какое невезение!)",
      "случай, совпадение",
      "судьба",
      "забота, беспокойство",
      "злость, досада, неприятности",
      "злиться, сердиться",
      "надеяться",
      "страстно желать (nach + Dativ)",
      "наконец",
      "непременно, во что бы то ни стало",
      "напрасно"
    ],
    exercises: [
      {
        q: "Как сказать «Если бы только у меня было больше времени!»?",
        opts: [
          "Wenn ich bloß mehr Zeit hätte!",
          "Wenn ich bloß mehr Zeit habe!",
          "Wenn ich bloß hätte mehr Zeit!"
        ],
        why: "Нереальное желание требует Konjunktiv II (<b>hätte</b>), а <b>bloß</b> стоит после подлежащего. Второй вариант в изъявительном наклонении; в третьем глагол не ушёл в конец, как требует <i>wenn</i>."
      },
      {
        q: "Что значит «Mach das bloß nicht!»?",
        opts: [
          "Только не делай этого!",
          "Сделай это только один раз.",
          "Не делай только это."
        ],
        why: "В приказе <b>bloß</b> делает запрет настойчивым; тон зависит от контекста (тревога или угроза). Здесь оно не ограничивает действие, как «лишь»; «только не» передаёт предостережение."
      },
      {
        q: "Вставьте частицу: «Hätte ich ___ nicht so viel gegessen!»",
        hint: "частица сожаления, перед nicht",
        why: "<b>nur</b>, <b>bloß</b> или <b>doch</b>: все три усиливают сожаление и стоят перед <i>nicht</i>."
      },
      {
        q: "Вставьте: «___ ich doch zu Hause geblieben!»",
        hint: "глагол на первом месте, Konjunktiv II от sein",
        why: "<b>Wäre</b>: <i>bleiben</i> берёт <i>sein</i>, а без <i>wenn</i> спрягаемый глагол открывает предложение."
      },
      {
        q: "Закончите предложение.",
        tr: "Если бы наконец пошёл дождь!",
        why: "<i>Wenn es doch endlich regnen würde!</i> В настоящем часто употребляют <i>würde</i> + инфинитив; <i>würde</i> замыкает предложение с <i>wenn</i>."
      },
      {
        q: "Сопоставьте каждое выражение с его значением.",
        pairs: [
          "Если бы только ...!",
          "наконец",
          "непременно, во что бы то ни стало",
          "напрасно"
        ]
      },
      {
        q: "Расставьте слова по порядку.",
        tr: "Если бы я только не съел так много!",
        why: "<i>Hätte ich nur nicht so viel gegessen!</i> Глагол на первом месте, потом подлежащее, частица <i>nur</i>, отрицание и Partizip II в конце."
      },
      {
        q: "Переведите: «Если бы ты только сказал мне это раньше!»",
        why: "<i>Wenn du es mir bloß früher gesagt hättest!</i> или <i>Hättest du es mir bloß früher gesagt!</i> Вместо <i>bloß</i> подойдут <i>nur</i> и <i>doch</i>."
      },
      {
        tr: "Если бы я только не ждал так долго! Теперь квартиры уже нет. Какое невезение.",
        why: "В <i>bloß</i> буква <b>o</b> долгая; в <i>gewartet</i> буква <b>w</b> это [v], как русское «в»; в <i>Pech</i> сочетание <b>ch</b> после <i>e</i> это мягкий звук [ç], не русское «х»."
      },
      {
        tr: "Если бы у меня было хоть немного больше терпения!",
        why: "В <i>Geduld</i> ударение падает на <b>duld</b>; в <i>bisschen</i> звуки <b>s</b> и <b>ch</b> произносятся раздельно, [sç]; в <i>gehabt</i> буква <b>b</b> перед <i>t</i> читается [p]."
      }
    ]
  },
  "lesson:b2-u02-test": {
    theme: "Проверка",
    title: "Тест: Условия",
    objectives: [
      "проверить типы условных предложений, falls, es sei denn и условие без wenn"
    ],
    theory: [
      {
        p: "Десять вопросов по всему разделу. Чтобы пройти, нужно набрать 70%. Не заглядывайте в уроки, пока отвечаете: если что-то не помните, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        q: "Вставьте: «Wenn er früher losgefahren ___, hätte er den Zug erreicht.»",
        hint: "Konjunktiv II от sein, er",
        why: "<b>Wäre</b>: <i>losfahren</i> берёт <i>sein</i>, а Konjunktiv II в прошедшем замыкает предложение с <i>wenn</i>."
      },
      {
        q: "Вставьте: «Wir kommen, es sei denn, es ___ etwas dazwischen.»",
        hint: "dazwischenkommen, изъявительное наклонение, настоящее время",
        why: "<b>kommt</b>: в этом примере после <i>es sei denn</i> идёт предложение в изъявительном наклонении, с глаголом на втором месте и частицей <i>dazwischen</i> в конце."
      },
      {
        q: "Вставьте официальную формулу: «___ Sie Fragen haben, wenden Sie sich an uns.»",
        hint: "модальный глагол на первом месте",
        why: "<b>Sollten</b>: условие без <i>wenn</i> из официальных писем, с <i>haben</i> в конце."
      },
      {
        q: "Какое предложение является нереальным условием в прошедшем?",
        opts: [
          "Wenn sie angerufen hätte, wäre ich gekommen.",
          "Wenn sie anruft, komme ich.",
          "Wenn sie anrufen würde, käme ich."
        ],
        why: "Только в первом есть Konjunktiv II в прошедшем (<i>angerufen hätte</i>, <i>wäre gekommen</i>). Второе реальное, третье нереальное в настоящем."
      },
      {
        q: "Какое предложение значит «Я приду завтра, если только не буду болен»?",
        opts: [
          "Ich komme morgen, es sei denn, ich bin krank.",
          "Ich komme morgen, es sei denn, ich bin nicht krank.",
          "Ich komme morgen, es sei denn, ich krank bin."
        ],
        why: "<i>es sei denn</i> уже значит «если только не», поэтому <i>nicht</i> здесь обратило бы условие; глагол стоит на втором месте (<i>ich bin krank</i>)."
      },
      {
        q: "Закончите следствием, которое относится к настоящему (смешанное условие): «Hätte ich gestern nicht so viel gearbeitet, ...»",
        opts: [
          "wäre ich jetzt nicht so müde.",
          "wäre ich jetzt nicht so müde gewesen.",
          "bin ich jetzt nicht so müde."
        ],
        why: "Смешанный случай: условие в прошлом, следствие относится к настоящему (<i>jetzt</i>), значит Konjunktiv II настоящего: <b>wäre ... müde</b>."
      },
      {
        q: "Закончите предложение.",
        tr: "Если бы у меня было больше времени, я бы чаще занимался спортом.",
        why: "<i>Wenn ich mehr Zeit hätte, würde ich öfter Sport machen</i>: нереальное в настоящем, <i>hätte</i> в конце и <i>würde</i> в начале главного предложения."
      },
      {
        q: "Закончите предложение без wenn.",
        tr: "Если бы я знал, я бы тебе помог.",
        why: "<i>Hätte ich das gewusst, hätte ich dir geholfen</i>: первое <i>hätte</i> открывает условие, второе открывает главное предложение."
      },
      {
        tr: "Если у тебя завтра будет время, зайди ко мне. Если бы я знал, что ты в городе, я бы позвонил тебе уже вчера.",
        why: "В <i>vorbei</i> буква <b>v</b> читается [f]; в <i>Stadt</i> начальное <b>St</b> читается [ʃt], а конечное <b>dt</b> это просто [t]; в <i>angerufen</i> ударение падает на <b>an</b>."
      },
      {
        tr: "Если у вас не получится, пожалуйста, вовремя сообщите об отмене.",
        why: "В <i>verhindert</i> буква <b>v</b> читается [f]; в <i>rechtzeitig</i> сочетание <b>ch</b> это [ç], а <b>z</b> это [ts], как «ц»; в <i>absagen</i> буква <b>b</b> в конце приставки <i>ab-</i> читается [p]."
      }
    ]
  }
});

LINGUAI.addStrings("ru", {
  "unit:b2-u03": {
    title: "Пассив и время рассказа",
    grammarNote: "пассив в Perfekt и Plusquamperfekt (ist gebaut worden) · пассив с модальными глаголами (muss ausgefüllt werden) · пассив состояния (ist geschlossen) · Präteritum в повествовании · ohne ... zu, statt ... zu, ohne dass, anstatt dass"
  },
  "lesson:b2-u03-l1": {
    theme: "История и технические процессы",
    title: "Было построено, было отремонтировано",
    objectives: [
      "образовывать пассив в Perfekt и Plusquamperfekt с worden",
      "использовать пассив с модальным глаголом",
      "различать пассив процесса (wird geschlossen) и пассив состояния (ist geschlossen)",
      "рассказывать историю здания или изобретения"
    ],
    theory: [
      {
        h: "Пассив в Perfekt",
        p: "В Perfekt пассив образуется из <strong>sein</strong> + причастие II + <strong>worden</strong>: <em>Die Brücke ist letztes Jahr renoviert worden</em> (мост был отремонтирован в прошлом году). В Plusquamperfekt <em>sein</em> стоит в Präteritum: <em>Der Fehler war schon vorher entdeckt worden</em> (ошибку обнаружили ещё раньше). В письменных текстах и в рассказах об истории часто выбирают и Präteritum: <em>Das Rathaus wurde im sechzehnten Jahrhundert gebaut.</em>"
      },
      {
        h: "С модальными глаголами и пассив состояния",
        p: "С <strong>модальным глаголом</strong> спрягается модальный глагол, а пассив остаётся в инфинитиве: в главном предложении причастие + <em>werden</em> стоят в самом конце: <em>Das Formular muss bis Freitag ausgefüllt werden. Die Daten konnten nicht gespeichert werden.</em> <strong>Пассив состояния</strong> (Zustandspassiv) образуется из <strong>sein</strong> + причастие и описывает результат действия: <em>Das Geschäft ist sonntags geschlossen.</em> Пассив процесса с <em>werden</em> описывает само действие: <em>Das Geschäft wird um acht geschlossen.</em>"
      },
      {
        contrast: "В русском пассив состояния и пассив процесса часто различают так, например: «магазин <em>закрыт</em>» (краткое причастие, состояние) и «магазин <em>закрывается</em>» (глагол на <em>-ся</em>, процесс). В немецком эту работу делают два глагола: <em>sein</em> для состояния (<em>ist geschlossen</em>), <em>werden</em> для процесса (<em>wird geschlossen</em>). А русскому «был построен» соответствует не одна форма: <em>wurde gebaut</em> в рассказе или <em>ist gebaut worden</em> в разговоре, и в обеих есть вспомогательный глагол <em>werden</em>, у которого в русском нет аналога."
      },
      {
        trap: "Причастие от <em>werden</em> в пассиве — <strong>worden</strong>, без <em>ge-</em>: <em>ist gebaut worden</em>, а не «ist gebaut geworden». <em>Geworden</em> — причастие самостоятельного глагола <em>werden</em> («становиться»): <em>Er ist Arzt geworden.</em> Русское «был» тоже подталкивает к ошибке: «<em>был построен</em>» не переводится как «ist gebaut gewesen» и «war gebaut». Форма <em>war gebaut</em> существует и в подходящем контексте описывает состояние («здание стояло построенным»); для события нужны <em>wurde gebaut</em>, <em>ist gebaut worden</em> или <em>war gebaut worden</em> (действие раньше другого)."
      },
      {
        tip: "Чтобы выбрать между <em>werden</em> и <em>sein</em>, спроси себя: что-то происходит или я описываю, как обстоят дела? <em>Die Tür wird geöffnet</em>: кто-то её открывает. <em>Die Tür ist geöffnet</em>: она открыта."
      }
    ],
    grammar: {
      title: "Пассив: Perfekt, модальные глаголы, пассив состояния",
      note: "<b>Perfekt</b>: ist + причастие + <b>worden</b>. <b>Plusquamperfekt</b>: war + причастие + worden. <b>С модальным глаголом</b>: модальный глагол + причастие + werden. <b>Состояние</b>: sein + причастие.",
      table: {
        head: ["", "пример", "по-русски"],
        rows: [
          ["Präteritum", "Das Haus wurde 1900 gebaut.", "дом был построен"],
          ["Perfekt", "Das Haus ist 1900 gebaut worden.", "дом был построен"],
          ["Plusquamperfekt", "Das Haus war schon gebaut worden.", "дом уже был построен"],
          ["с модальным глаголом", "Das Haus muss renoviert werden.", "дом нужно отремонтировать"],
          ["пассив состояния", "Das Haus ist renoviert.", "дом отремонтирован"]
        ]
      },
      examples: [
        { tr: "Ратушу построили в шестнадцатом веке.", note: "Präteritum: типично для исторических текстов" },
        { tr: "Мост отремонтировали в прошлом году.", note: "Perfekt: ist + причастие + worden" },
        { tr: "Ошибку обнаружили ещё раньше.", note: "Plusquamperfekt: war + причастие + worden" },
        { tr: "Бланк нужно заполнить до пятницы.", note: "модальный глагол + причастие + werden" },
        { tr: "Данные не удалось сохранить.", note: "konnten ... gespeichert werden: модальный глагол в Präteritum" },
        { tr: "По воскресеньям магазин закрыт.", note: "пассив состояния: sein + причастие" }
      ]
    },
    vocab: [
      "век, столетие",
      "здание",
      "мост",
      "сооружение, постройка",
      "изобретение",
      "способ, процесс",
      "возводить, строить",
      "разрушать",
      "изобретать",
      "производить, изготавливать",
      "открывать, обнаруживать",
      "ремонтировать, реставрировать"
    ],
    exercises: [
      {
        q: "Как сказать «Мост был отремонтирован»?",
        opts: [
          "Die Brücke ist renoviert worden.",
          "Die Brücke ist renoviert geworden.",
          "Die Brücke hat renoviert worden."
        ],
        why: "Пассив в Perfekt: <b>ist</b> + причастие + <b>worden</b>. <i>Geworden</i> — причастие глагола <i>werden</i> в значении «становиться», а вспомогательный глагол здесь <i>sein</i>, а не <i>haben</i>."
      },
      {
        q: "Какое предложение описывает состояние: «Магазин закрыт»?",
        opts: [
          "Das Geschäft ist geschlossen.",
          "Das Geschäft wird geschlossen.",
          "Das Geschäft ist geschlossen worden."
        ],
        why: "Состояние выражается через <b>sein</b> + причастие. <i>Wird geschlossen</i> описывает само действие закрытия, а <i>ist geschlossen worden</i> — действие, которое уже произошло в прошлом."
      },
      {
        q: "Как сказать «Бланк нужно заполнить»?",
        opts: [
          "Das Formular muss ausgefüllt werden.",
          "Das Formular muss ausfüllen werden.",
          "Das Formular wird ausgefüllt müssen."
        ],
        why: "С модальным глаголом: спрягается модальный глагол (<b>muss</b>), затем причастие и в самом конце <b>werden</b>."
      },
      {
        q: "Дополни пассив в Perfekt: «Die Kirche ist 1890 gebaut ___.»",
        hint: "причастие от werden в пассиве",
        why: "<b>worden</b>: в пассиве Perfekt причастие от <i>werden</i> теряет приставку <i>ge-</i>."
      },
      {
        q: "Дополни Plusquamperfekt: «Der Fehler ___ schon vorher entdeckt worden.»",
        hint: "Präteritum от sein",
        why: "<b>war</b>: Plusquamperfekt пассива содержит <i>sein</i> в Präteritum, потом причастие и <i>worden</i>."
      },
      {
        q: "Дополни: «Die Daten konnten nicht gespeichert ___.»",
        hint: "инфинитив пассива",
        why: "<b>werden</b>: после модального глагола пассив остаётся в инфинитиве: причастие + <i>werden</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Здесь с 1950 года производят автомобили.",
        why: "<i>Hier werden seit 1950 Autos hergestellt</i>: русское «производят» (или «производятся») по-немецки передаётся пассивом с <i>werden</i>, во множественном числе, потому что подлежащее — <i>Autos</i>."
      },
      {
        q: "Переведи: «Город был разрушен во время войны.»",
        why: "<i>Die Stadt ist im Krieg zerstört worden</i> или в Präteritum <i>Die Stadt wurde im Krieg zerstört</i>. Вместо <i>im Krieg</i> подойдёт и <i>während des Krieges</i>."
      },
      {
        tr: "Старую ратушу построили в шестнадцатом веке. Во время войны она была почти полностью разрушена, но потом её восстановили в точности такой, какой она была.",
        why: "В <i>Jahrhundert</i> буква <b>J</b> читается как [j], то есть как русское «й»; в <i>vollständig</i> буква <b>v</b> читается как [f], а конечное <b>-ig</b> как [ɪç]; в <i>originalgetreu</i> сочетание <b>eu</b> читается как [ɔʏ], то есть «ой»."
      },
      {
        tr: "Мост отремонтировали в прошлом году, и теперь он снова открыт.",
        why: "В <i>Brücke</i> звук <b>ü</b> краткий; в <i>renoviert</i> буква <b>v</b> читается как [v], потому что слово латинского происхождения; в <i>geöffnet</i> звук <b>ö</b> краткий и округлённый, это не русское «ё»."
      }
    ]
  },
  "lesson:b2-u03-l2": {
    theme: "Рассказы",
    title: "Präteritum в рассказе",
    objectives: [
      "рассказывать историю в Präteritum",
      "спрягать в Präteritum самые частотные сильные глаголы",
      "использовать Plusquamperfekt для того, что случилось раньше",
      "узнавать стиль сказок (Es war einmal ...)"
    ],
    theory: [
      {
        h: "Время письменного рассказа",
        p: "В сказках, романах, биографиях и газетных репортажах о прошлом рассказывают в <strong>Präteritum</strong>: <em>Es war einmal ein armer Müller. Plötzlich klingelte das Telefon. Sie stand auf und ging zum Fenster.</em> Слабые глаголы получают <em>-te</em> (<em>klingelte, erzählte</em>); сильные меняют корневую гласную, а в 1-м и 3-м лице единственного числа окончания у них нет (<em>ich lief, er lief</em>). То, что произошло раньше, выражается через <strong>Plusquamperfekt</strong>: <em>Als sie ankam, war der Zug schon abgefahren.</em>"
      },
      {
        h: "Сильные глаголы, которые нужно узнавать",
        p: "В рассказах всё время встречаются одни и те же сильные глаголы: <em>gehen → ging, kommen → kam, stehen → stand, sitzen → saß, liegen → lag, laufen → lief, rufen → rief, ziehen → zog, treffen → traf, finden → fand, schreiben → schrieb, erschrecken → erschrak</em>. Гласный у многих из них меняется (<em>heißen → hieß</em>, <em>kommen → kam</em>), поэтому формы нужно учить по отдельности. В репликах героев часто стоит Perfekt, потому что это время разговорной речи (хотя <em>war</em>, <em>hatte</em> и модальные глаголы в Präteritum звучат и в разговоре): <em>«Ich habe einen Traum gehabt», sagte sie.</em>"
      },
      {
        contrast: "В русском нет двух прошедших времён вроде Präteritum и Perfekt (формы «шёл, шла» меняются по роду): «шёл» и «пришёл» различаются не временем, а видом, и в рассказе, и в разговоре говорят одинаково. В немецком картина другая. Во-первых, Präteritum и Perfekt — два основных способа говорить о прошлом: Präteritum чаще в письменном рассказе, Perfekt в разговоре (есть и Plusquamperfekt для предшествования). Во-вторых, <strong>Präteritum и Perfekt — это не несовершенный и совершенный вид</strong>: <em>Sie saß am Fenster</em> («сидела у окна», несовершенный вид) и <em>Plötzlich stand sie auf</em> («вдруг встала», совершенный вид) стоят в одном и том же Präteritum. Разницу между длительным и однократным действием здесь передают наречия (<em>plötzlich, immer, jeden Tag</em>) и контекст, а не форма глагола."
      },
      {
        trap: "Формы сильных глаголов нельзя вывести из инфинитива по правилу: их учат вместе с причастием (<em>laufen, lief, gelaufen</em>; <em>ziehen, zog, gezogen</em>). Осторожнее с <em>erschrecken</em>: в значении «испугаться» он сильный (<em>sie erschrak</em>), а в значении «напугать кого-то» слабый (<em>er erschreckte das Kind</em>)."
      },
      {
        tip: "Читать сказки братьев Гримм — самый быстрый способ закрепить Präteritum: почти в каждом предложении он есть, а сильные формы повторяются снова и снова."
      }
    ],
    grammar: {
      title: "Präteritum и Plusquamperfekt в рассказе",
      note: "<b>Слабые глаголы</b>: основа + <i>-te</i> (klingelte). <b>Сильные глаголы</b>: чаще всего смена гласной, у ich и er нет окончания (lief, zog); формы учат наизусть. <b>Plusquamperfekt</b>: hatte / war + причастие, для того, что произошло раньше.",
      table: {
        head: ["инфинитив", "Präteritum (er)", "Perfekt (er)"],
        rows: [
          ["klingeln", "klingelte", "hat geklingelt"],
          ["laufen", "lief", "ist gelaufen"],
          ["ziehen", "zog", "hat gezogen (тянуть) / ist gezogen (переехать)"],
          ["treffen", "traf", "hat getroffen"],
          ["erschrecken (испугаться)", "erschrak", "ist erschrocken"]
        ]
      },
      examples: [
        { tr: "Жил-был бедный мельник.", note: "Es war einmal: начало сказок" },
        { tr: "Вдруг зазвонил телефон.", note: "слабый глагол: klingelte" },
        { tr: "Она встала и подошла к окну.", note: "сильные глаголы: stand, ging" },
        { tr: "Он бежал так быстро, как только мог.", note: "lief: Präteritum от laufen" },
        { tr: "Когда она приехала, поезд уже ушёл.", note: "Plusquamperfekt для того, что произошло раньше" },
        { tr: "Никто не знал, кто написал это письмо.", note: "wusste (смешанный глагол) и Plusquamperfekt hatte geschrieben" }
      ]
    },
    vocab: [
      "история, рассказ",
      "сказка",
      "герой",
      "повествование",
      "начало",
      "конец",
      "рассказывать",
      "происходить, случаться",
      "пугаться (erschrak, ist erschrocken)",
      "вдруг, внезапно",
      "тогда, в то время",
      "наконец, в конце концов"
    ],
    exercises: [
      {
        tr: "Präteritum от laufen, все лица.",
        why: "<i>lief, liefst, lief, liefen, lieft, liefen</i>: гласная <i>ie</i>, в 1-м и 3-м лице единственного числа окончания нет."
      },
      {
        tr: "Präteritum от ziehen, все лица.",
        why: "<i>zog, zogst, zog, zogen, zogt, zogen</i>: гласная меняется на <i>o</i>, а <i>h</i> исчезает."
      },
      {
        tr: "Präteritum от treffen, все лица.",
        why: "<i>traf, trafst, traf, trafen, traft, trafen</i>: двойное <i>f</i> основы <i>treffen</i> в форме <i>traf</i> становится одинарным, а гласная <i>a</i> здесь долгая [aː]."
      },
      {
        q: "В каком предложении используется время, типичное для письменного рассказа?",
        opts: [
          "Sie stand auf und ging zum Fenster.",
          "Sie ist aufgestanden und zum Fenster gegangen.",
          "Sie steht auf und geht zum Fenster."
        ],
        why: "Письменный рассказ использует <b>Präteritum</b>: <i>stand auf, ging</i>. Perfekt — время разговорной речи; настоящее время иногда берут для живости, но это не обычное время повествования."
      },
      {
        q: "Какое Präteritum у laufen (er)?",
        opts: [
          "lief",
          "laufte",
          "lauf"
        ],
        why: "<i>laufen</i> — сильный глагол: <b>lief</b>. Слабой формы <i>laufte</i> не существует."
      },
      {
        q: "Дополни в Präteritum: «Plötzlich ___ das Telefon.» (klingeln)",
        hint: "слабый глагол, er/es",
        why: "<b>klingelte</b>: слабый глагол, основа <i>klingel-</i> + <i>-te</i>."
      },
      {
        q: "Дополни: «Als sie ankam, ___ der Zug schon abgefahren.» (уже ушёл)",
        hint: "Präteritum от sein",
        why: "<b>war</b>: <i>abfahren</i> здесь без дополнения, поезд сам уезжает (перемещение с изменением места), поэтому Plusquamperfekt образуется с <i>sein</i>; у переходных глаголов вроде <i>fahren</i> + винительный падеж стоит <i>haben</i>."
      },
      {
        q: "Дополни предложение: laufen в Präteritum и второй глагол (können) в нужной форме.",
        tr: "Он бежал так быстро, как только мог.",
        why: "<i>Er lief, so schnell er konnte</i>: <i>lief</i> от <i>laufen</i>, <i>konnte</i> от <i>können</i>."
      },
      {
        q: "Переведи: «Вдруг погас свет.»",
        why: "<i>Plötzlich ging das Licht aus</i>: <i>ausgehen</i> в Präteritum — <i>ging ... aus</i>, приставка уходит в конец. Подойдёт и <i>auf einmal</i>."
      },
      {
        tr: "Уже стемнело, когда он вернулся домой. Дверь была открыта, и никто не отвечал. Он испугался и вызвал полицию.",
        why: "В <i>dunkel</i> гласная <b>u</b> краткая; в <i>erschrak</i> сочетание <b>sch</b> читается как [ʃ], а <b>a</b> долгая; в <i>Polizei</i> ударение падает на последний слог, <b>zei</b>."
      },
      {
        tr: "Тогда интернета ещё не было, и мы писали друг другу длинные письма.",
        why: "В <i>damals</i> ударение падает на <b>da</b>; в <i>schrieben</i> сочетание <b>ie</b> читается как долгая <i>и</i>; в <i>Briefe</i> сочетание <b>ie</b> снова долгая <i>и</i>."
      }
    ]
  },
  "lesson:b2-u03-l3": {
    theme: "Способы действия",
    title: "Не спросив, вместо того чтобы ждать",
    objectives: [
      "использовать ohne ... zu и statt ... zu при одном подлежащем",
      "использовать ohne dass и anstatt dass при разных подлежащих",
      "правильно ставить zu при глаголах с отделяемой приставкой",
      "рассказывать, как кто-то что-то сделал"
    ],
    theory: [
      {
        h: "ohne ... zu, statt ... zu",
        p: "<strong>ohne ... zu</strong> (<em>без того чтобы</em> + инфинитив) и <strong>statt / anstatt ... zu</strong> (<em>вместо того чтобы</em> + инфинитив) образуют инфинитивный оборот, чей подразумеваемый субъект (в примерах ниже) совпадает с <strong>подлежащим</strong> главного предложения. <em>zu</em> + инфинитив стоит в конце: <em>Er ging, ohne sich zu verabschieden. Statt zu warten, rief sie sofort an. Anstatt zu lernen, sieht er fern.</em> С отделяемой приставкой <em>zu</em> встаёт между приставкой и глаголом: <em>ohne nachzudenken, statt fernzusehen</em>."
      },
      {
        h: "ohne dass, anstatt dass",
        p: "Если у действия во второй части <strong>другой</strong> субъект, чем в главном предложении, и его нужно назвать, вместо инфинитива нужны <strong>ohne dass</strong> или <strong>anstatt dass</strong> со спрягаемым глаголом в конце. <em>Er ging, ohne dass ich es merkte</em> (он ушёл так, что я этого не заметил). <em>Anstatt dass du alles allein machst, helfen wir dir</em> (вместо того чтобы ты всё делал один, мы тебе поможем; в немецком презенс со значением будущего). Конструкция с <em>dass</em> возможна и при одном подлежащем (<em>Anstatt dass du hilfst, schaust du nur zu</em>), но тогда естественнее оборот с <em>zu</em>."
      },
      {
        contrast: "Русскому «не попрощавшись» соответствует <em>ohne sich zu verabschieden</em>, а «вместо того чтобы ждать» — <em>statt zu warten</em>, и русский деепричастный оборот тоже требует одного и того же подлежащего. Но есть различия. Во-первых, в русском «не» входит в деепричастие («не прочитав»), а в немецком отрицание уже заключено в <em>ohne</em>, поэтому второго <em>nicht</em> не нужно. Во-вторых, при другом подлежащем деепричастие невозможно, и по-русски приходится менять конструкцию («так, что я не заметил»); по-немецки для этого есть <em>ohne dass ich es merkte</em> с глаголом в конце. В-третьих, <em>zu</em> + инфинитив уходит в конец своего инфинитивного оборота, после всех его дополнений: <em>ohne den Vertrag zu lesen</em>, «не прочитав договор»."
      },
      {
        trap: "Не пропускай <em>zu</em>: <em>ohne sich verabschieden</em> — ошибка, нужно <em>ohne sich zu verabschieden</em>. Не добавляй отрицание: <em>ohne nicht zu fragen</em> здесь не нужно: русскому «не спросив» соответствует просто <em>ohne zu fragen</em>, потому что <em>ohne</em> уже значит «без». И не используй инфинитив с другим подлежащим: <em>Er ging, ohne mich es zu merken</em> бессмысленно; правильно <em>ohne dass ich es merkte</em>."
      },
      {
        tip: "Для проверки мысленно замени на <em>um ... zu</em>, которое ты уже знаешь: конструкция та же (<em>um zu lernen, ohne zu lernen, statt zu lernen</em>), меняется только значение."
      }
    ],
    grammar: {
      title: "ohne ... zu, statt ... zu, ohne dass, anstatt dass",
      note: "<b>Одно подлежащее</b>: ohne / statt / anstatt + ... + <b>zu</b> + инфинитив в конце. <b>Разные подлежащие</b>: ohne dass / anstatt dass + спрягаемый глагол в конце, обычно в индикативе.",
      table: {
        head: ["", "одно подлежащее", "разные подлежащие"],
        rows: [
          ["без", "Er ging, ohne sich zu verabschieden.", "Er ging, ohne dass ich es merkte."],
          ["вместо", "Statt zu warten, rief sie an.", "Anstatt dass du alles allein machst, helfen wir dir."],
          ["отделяемая приставка", "..., ohne nachzudenken.", "..., ohne dass er nachdachte."]
        ]
      },
      examples: [
        { tr: "Он ушёл, не попрощавшись.", note: "ohne ... zu: одно подлежащее" },
        { tr: "Вместо того чтобы ждать, она сразу позвонила.", note: "statt ... zu в начале, затем глагол главного предложения" },
        { tr: "Она подписала договор, не прочитав его.", note: "zu + инфинитив после всех дополнений" },
        { tr: "Вместо того чтобы учиться, он смотрит телевизор.", note: "anstatt ... zu; fernsehen отделяемый" },
        { tr: "Он ушёл так, что я этого не заметил.", note: "ohne dass: другое подлежащее, обычно индикатив" },
        { tr: "Вместо того чтобы помогать, ты только смотришь.", note: "anstatt dass: возможно и при одном подлежащем" }
      ]
    },
    vocab: [
      "договор",
      "разрешение",
      "прощание",
      "план, проект",
      "подпись",
      "подписывать",
      "прощаться",
      "наблюдать со стороны, бездействовать",
      "размышлять (über + Akkusativ: о)",
      "замечать",
      "просто, попросту",
      "тайком, втихомолку"
    ],
    exercises: [
      {
        q: "Как сказать «Он ушёл, не попрощавшись»?",
        opts: [
          "Er ging, ohne sich zu verabschieden.",
          "Er ging, ohne zu verabschieden sich.",
          "Er ging, ohne sich verabschieden."
        ],
        why: "<b>ohne ... zu</b> + инфинитив в конце: <i>ohne sich zu verabschieden</i>. Возвратное местоимение стоит перед <i>zu</i>, а само <i>zu</i> опускать нельзя."
      },
      {
        q: "Как сказать «Он ушёл так, что я этого не заметил»?",
        opts: [
          "Er ging, ohne dass ich es merkte.",
          "Er ging, ohne mich es zu merken.",
          "Er ging, ohne dass ich es merken."
        ],
        why: "Подлежащие разные (<i>er</i>, <i>ich</i>), поэтому нужно <b>ohne dass</b> со спрягаемым глаголом в конце: <i>merkte</i>."
      },
      {
        q: "Дополни: «Sie hat unterschrieben, ohne den Vertrag ___ lesen.»",
        hint: "частица инфинитива",
        why: "<b>zu</b>: <i>ohne ... zu lesen</i>, <i>zu</i> стоит прямо перед инфинитивом в конце."
      },
      {
        q: "Дополни глаголом nachdenken: «Sie antwortete, ohne ___.»",
        hint: "отделяемый глагол с zu",
        why: "<b>nachzudenken</b>: у отделяемого глагола <i>zu</i> вставляется между приставкой <i>nach</i> и глаголом, всё пишется одним словом."
      },
      {
        q: "Дополни: «___ du hilfst, schaust du nur zu.» (вместо того чтобы)",
        hint: "подлежащее выражено: два слова",
        why: "<b>Anstatt dass</b> (или <i>Statt dass</i>): здесь придаточное с выраженным подлежащим (<i>du hilfst</i>), поэтому нужен <i>dass</i> с глаголом в конце (при том же подлежащем возможен и оборот <i>statt zu helfen</i>)."
      },
      {
        q: "Дополни предложение.",
        tr: "Вместо того чтобы ждать, она сразу позвонила.",
        why: "<i>Statt zu warten, rief sie sofort an</i>: инфинитивный оборот занимает первое место, поэтому сразу за ним идёт глагол <i>rief</i>; приставка <i>an</i> уходит в конец."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Вместо того чтобы учиться, он целый день смотрит телевизор.",
        why: "<i>Anstatt zu lernen, sieht er den ganzen Tag fern.</i> Оборот с <i>anstatt</i> стоит на первом месте, глагол <i>sieht</i> идёт сразу за ним, а приставка <i>fern</i> стоит в конце."
      },
      {
        q: "Переведи: «Он подписал договор, не прочитав его.» (он)",
        why: "<i>Er hat den Vertrag unterschrieben, ohne ihn zu lesen</i>. Подойдёт и Präteritum <i>unterschrieb</i>, или <i>ohne ihn gelesen zu haben</i>."
      },
      {
        tr: "Он уволился, ни с кем об этом не поговорив. Вместо того чтобы спросить, он сразу всё решил.",
        why: "В <i>gekündigt</i> звук <b>ü</b> краткий и округлённый; в <i>jemandem</i> буква <b>j</b> читается как [j], то есть «й»; в <i>entschieden</i> сочетание <b>ie</b> долгое."
      },
      {
        tr: "Вместо того чтобы ждать, нам следовало бы сразу позвонить.",
        why: "В <i>anstatt</i> ударение падает на <b>statt</b>; в <i>sollten</i> гласная <b>o</b> краткая; в <i>sofort</i> ударение падает на <b>fort</b>."
      }
    ]
  },
  "lesson:b2-u03-test": {
    theme: "Проверка",
    title: "Проверка: Пассив и время рассказа",
    objectives: [
      "проверить пассив в Perfekt и с модальными глаголами, Präteritum в повествовании и ohne ... zu"
    ],
    theory: [
      {
        p: "Десять вопросов по всему разделу. Чтобы пройти проверку, нужно набрать 70%. Не заглядывай в уроки, пока отвечаешь: если что-то не вспоминается, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        tr: "Präteritum от finden, все лица.",
        why: "<i>fand, fandest, fand, fanden, fandet, fanden</i>: после <i>d</i> перед <i>-st</i> и <i>-t</i> вставляется <i>e</i>."
      },
      {
        q: "Дополни: «Das Museum ist 1910 eröffnet ___.»",
        hint: "пассив в Perfekt",
        why: "<b>worden</b>: <i>ist eröffnet worden</i>, пассив в Perfekt."
      },
      {
        q: "Дополни: «Der Antrag muss bis Montag abgegeben ___.»",
        hint: "инфинитив пассива после модального глагола",
        why: "<b>werden</b>: модальный глагол + причастие + <i>werden</i>."
      },
      {
        q: "Дополни в Präteritum: «Plötzlich ___ sie ein Geräusch.» (hören)",
        hint: "слабый глагол, sie (она)",
        why: "<b>hörte</b>: слабый глагол, <i>hör-</i> + <i>-te</i>."
      },
      {
        q: "Дополни: «Er ging, ohne ein Wort ___ sagen.»",
        hint: "частица инфинитива",
        why: "<b>zu</b>: <i>ohne ein Wort zu sagen</i>."
      },
      {
        q: "Как сказать «К тому времени мост уже перекрыли» (до другого события)?",
        opts: [
          "Die Brücke war schon gesperrt worden.",
          "Die Brücke ist schon gesperrt geworden.",
          "Die Brücke hatte schon gesperrt worden."
        ],
        why: "Plusquamperfekt пассива без модального глагола образуется из <b>war</b> + причастие + <b>worden</b>, а не с <i>hatte</i>."
      },
      {
        q: "Какое предложение верное?",
        opts: [
          "Statt dass du hilfst, schaust du zu.",
          "Statt zu du hilfst, schaust du zu.",
          "Statt dass du helfen, schaust du zu."
        ],
        why: "В таком придаточном с выраженным подлежащем нужно <b>statt dass</b> + спрягаемый глагол в конце: <i>du hilfst</i> (при том же подлежащем возможен и оборот <i>statt zu helfen</i>)."
      },
      {
        q: "Переведи: «Письмо было написано вчера.»",
        why: "<i>Der Brief ist gestern geschrieben worden</i> или в Präteritum <i>Der Brief wurde gestern geschrieben</i>."
      },
      {
        tr: "Замок построили в восемнадцатом веке. Позже его несколько раз перестраивали, но при этом его характер не изменился.",
        why: "В <i>Schloss</i> гласная <b>o</b> краткая; в <i>achtzehnten</i> сочетание <b>ch</b> читается как [x], а <b>z</b> как [ts]; в <i>Charakter</i> начальное <b>Ch</b> читается как [k]."
      },
      {
        tr: "Вместо того чтобы долго спорить, мы просто решили проблему.",
        why: "В <i>diskutieren</i> ударение падает на <b>tie</b>; в <i>Problem</i> ударение падает на <b>blem</b>; в <i>gelöst</i> звук <b>ö</b> долгий."
      }
    ]
  },
  "unit:b2-u04": {
    title: "Общество и дискуссия",
    grammarNote: "слабое склонение существительных мужского рода (der Kunde, den Kunden, des Kunden) · je ... desto / umso, immer + сравнительная степень · einerseits ... andererseits, zwar ... aber · выражение позиции с помощью Konjunktiv II (Ich würde sagen ..., Es wäre besser, wenn ...)"
  },
  "lesson:b2-u04-l1": {
    theme: "Экономика и работа",
    title: "Клиент, клиента",
    objectives: [
      "узнавать существительные мужского рода со слабым склонением",
      "добавлять у этих существительных -n или -en во всех падежах, кроме именительного единственного числа",
      "использовать Herr и Herrn в письмах и электронных сообщениях",
      "говорить о клиентах, коллегах и поставщиках"
    ],
    theory: [
      {
        h: "Что такое n-Deklination",
        p: "Группа <strong>мужских</strong> существительных получает <strong>-n</strong> или <strong>-en</strong> во всех падежах, кроме именительного единственного числа: <em>der Kunde, den Kunden, dem Kunden, des Kunden</em>. Это многие (но не все) существительные мужского рода на <strong>-e</strong>, обозначающие людей и животных (<em>der Kollege, der Experte, der Junge</em>), и слова иностранного происхождения на <strong>-ent, -ant, -ist, -at, -oge</strong> (<em>der Präsident, der Praktikant, der Lieferant, der Journalist</em>). Во множественном числе у них тоже <em>-n</em> или <em>-en</em>: <em>die Kunden, die Präsidenten</em>. Родительный падеж лучше проверять в словаре: у <em>der Staat</em> он <em>des Staates</em>."
      },
      {
        h: "Herr, Herrn",
        p: "<strong>Herr</strong> тоже склоняется так: <em>-n</em> в единственном числе и <em>-en</em> во множественном. В письмах и сообщениях это встречается постоянно: <em>Sehr geehrter Herr Müller</em> (именительный падеж, в обращении), но <em>Ich habe Herrn Müller eine Mail geschrieben</em> (дательный падеж) и <em>Kennen Sie Herrn Müller?</em> (винительный падеж). <em>Meine Damen und Herren</em> — множественное число."
      },
      {
        contrast: "Русское существительное тоже меняет окончание по падежам (<em>клиент, клиента, клиенту</em>), а в немецком падеж обычно показывает артикль, а не само слово: <em>der Tisch, den Tisch, dem Tisch</em>. Слабое склонение — исключение, где окончание меняется и у слова: <em>der Kunde, den Kunden</em>. Привычка к русским окончаниям здесь не помогает: падежи не совпадают. В русском винительный падеж одушевлённого совпадает с родительным («вижу клиента»), а в немецком <em>den Kunden</em> — винительный, и родительный здесь <em>des Kunden</em>. К тому же <em>-n</em> похоже на множественное число: <em>den Kunden</em> может быть одним клиентом (винительный единственного числа) или несколькими клиентами (дательный множественного числа) с одним и тем же артиклем. Различает их падеж, который требует глагол: <em>Ich rufe den Kunden an</em> (одного клиента), <em>Ich helfe den Kunden</em> (клиентам)."
      },
      {
        trap: "Чаще всего забывают окончание: <em>Ich frage den Student</em> вместо <em>den Studenten</em>, <em>mit dem Kollege</em> вместо <em>mit dem Kollegen</em>. Женский род этому склонению не подчиняется: <em>die Kundin, der Kundin</em>, и не все мужские существительные его используют: <em>der Lehrer, den Lehrer</em>."
      },
      {
        tip: "Когда учишь мужское существительное, обозначающее человека, смотри на родительный падеж в словаре: <em>der Kunde, -n, -n</em> значит, что родительный падеж — <em>des Kunden</em>, множественное число — <em>die Kunden</em>, и это признак слабого склонения; остальные формы тоже стоит проверить в словаре."
      }
    ],
    grammar: {
      title: "n-Deklination",
      note: "Существительные мужского рода на <b>-e</b> (люди, животные) и многие иностранные слова на <b>-ent, -ant, -ist, -at, -oge</b>: <b>-n / -en</b> во всех падежах, кроме именительного единственного числа (исключения бывают, например <i>der Staat</i>; Genitiv лучше проверять в словаре). Также <b>Herr → Herrn</b>.",
      table: {
        head: ["", "der Kunde", "der Präsident", "der Herr"],
        rows: [
          ["именительный", "der Kunde", "der Präsident", "der Herr"],
          ["винительный", "den Kunden", "den Präsidenten", "den Herrn"],
          ["дательный", "dem Kunden", "dem Präsidenten", "dem Herrn"],
          ["родительный", "des Kunden", "des Präsidenten", "des Herrn"],
          ["множественное число", "die Kunden", "die Präsidenten", "die Herren"]
        ]
      },
      examples: [
        { tr: "Клиент пожаловался.", note: "именительный падеж: без -n" },
        { tr: "Мы сразу позвонили клиенту.", note: "винительный падеж: den Kunden" },
        { tr: "Завтра я поговорю с коллегой.", note: "дательный падеж после mit: dem Kollegen" },
        { tr: "Это кабинет президента.", note: "родительный падеж: des Präsidenten, без -s" },
        { tr: "Стажёр помогает журналисту.", note: "helfen + дательный падеж: dem Journalisten" },
        { tr: "Я написал письмо господину Мюллеру.", note: "Herrn в дательном падеже" }
      ]
    },
    vocab: [
      "клиент",
      "коллега",
      "стажёр",
      "президент",
      "поставщик",
      "эксперт",
      "фирма, компания",
      "оборот (выручка)",
      "заказ (клиента)",
      "жаловаться (über + Akkusativ: на)",
      "консультировать, давать совет",
      "нанимать на работу"
    ],
    exercises: [
      {
        q: "Как сказать «Я позвонил клиенту»?",
        opts: [
          "Ich habe den Kunden angerufen.",
          "Ich habe den Kunde angerufen.",
          "Ich habe dem Kunden angerufen."
        ],
        why: "<i>anrufen</i> требует винительного падежа, а <i>Kunde</i> получает <b>-n</b>: <b>den Kunden</b>. В третьем варианте стоит дательный падеж, которого <i>anrufen</i> не требует, хотя по-русски «позвонить кому» тоже звучит как дательный."
      },
      {
        q: "Какое существительное склоняется слабо (den ...-en)?",
        opts: [
          "der Student",
          "der Lehrer",
          "die Studentin"
        ],
        why: "<b>der Student</b> — иностранное существительное мужского рода на <i>-ent</i>: <i>den Studenten</i>. У <i>der Lehrer</i> форма <i>den Lehrer</i>, а женский род этому склонению не подчиняется."
      },
      {
        q: "Дополни: «Ich spreche morgen mit dem ___.» (der Kollege)",
        hint: "дательный падеж после mit",
        why: "<b>Kollegen</b>: после <i>mit</i> стоит дательный падеж, а <i>Kollege</i> получает <i>-n</i>."
      },
      {
        q: "Дополни: «Das ist das Büro des ___.» (der Präsident)",
        hint: "родительный падеж",
        why: "<b>Präsidenten</b>: в родительном падеже эти слова получают <i>-en</i>, а не <i>-s</i>, как обычные существительные мужского рода."
      },
      {
        q: "Дополни предложение.",
        tr: "Стажёр помогает журналисту.",
        why: "<i>Der Praktikant hilft dem Journalisten</i>: <i>helfen</i> требует дательного падежа, а <i>Journalist</i> получает <i>-en</i>."
      },
      {
        q: "Соотнеси каждое слово с его значением.",
        pairs: [
          "клиент",
          "поставщик",
          "стажёр",
          "эксперт"
        ]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Мы попросили совета у эксперта.",
        why: "<i>Wir haben einen Experten um Rat gefragt.</i> <i>fragen</i> требует винительного падежа: <i>einen Experten</i>, с <i>-n</i>; <i>um Rat</i> значит «совета»."
      },
      {
        q: "Переведи: «Я написал господину Мюллеру электронное письмо.»",
        why: "<i>Ich habe Herrn Müller eine Mail geschrieben</i>: в дательном падеже <i>Herr</i> превращается в <i>Herrn</i>. Подойдёт и <i>E-Mail</i>."
      },
      {
        tr: "Вчера один клиент пожаловался на поставщика. Наш коллега сразу перезвонил клиенту и дал ему совет.",
        why: "В <i>beschwert</i> сочетание <b>sch</b> читается как [ʃ], то есть «ш»; в <i>Lieferanten</i> ударение падает на <b>ran</b>; в <i>zurückgerufen</i> ударение падает на <b>rück</b>."
      },
      {
        tr: "Фирма нанимает нового стажёра.",
        why: "В <i>Firma</i> гласная <b>i</b> краткая; в <i>Praktikanten</i> ударение падает на <b>kan</b>; в <i>stellt ... ein</i> приставка <b>ein</b> уходит в конец."
      }
    ]
  },
  "lesson:b2-u04-l2": {
    theme: "Окружающая среда и технологии",
    title: "Чем больше ..., тем больше ...",
    objectives: [
      "выражать пропорциональную зависимость с помощью je ... desto / umso",
      "правильно ставить глагол в обеих частях",
      "говорить, что что-то растёт или уменьшается, с помощью immer + сравнительная степень",
      "говорить о потреблении, отходах и энергии"
    ],
    theory: [
      {
        h: "je ... desto, je ... umso",
        p: "Чтобы сказать, что две величины меняются вместе (в одну сторону или в противоположные), используют <strong>je</strong> + сравнительная степень в первой части и <strong>desto</strong> или <strong>umso</strong> + сравнительная степень во второй. Часть с <em>je</em> — придаточное предложение, глагол стоит <strong>в конце</strong>; часть с <em>desto</em> — главное предложение, и глагол идёт <strong>сразу после</strong> группы со сравнительной степенью, в которую может входить и существительное (<em>desto weniger Müll gibt es</em>): <em>Je mehr wir recyceln, desto weniger Müll gibt es. Je länger man wartet, umso teurer wird es.</em> Если есть существительное с <em>mehr</em> или <em>weniger</em>, оно стоит сразу после них: <em>Je mehr Autos fahren, desto schlechter wird die Luft.</em>"
      },
      {
        h: "Краткие формы и immer + сравнительная степень",
        p: "В разговоре часто используют краткую форму без глаголов: <em>Je früher, desto besser.</em> Для постоянного роста берут <strong>immer</strong> + сравнительную степень: <em>Solarstrom wird immer billiger</em> (становится всё дешевле), <em>Die Winter werden immer wärmer.</em>"
      },
      {
        contrast: "Конструкция очень похожа на русскую: «<em>чем</em> больше мы перерабатываем, <em>тем</em> меньше мусора» — те же две части со сравнительной степенью впереди. Но порядок слов не совпадает. В русском он свободный, а в немецком в части с <em>je</em> глагол уходит в конец, а в части с <em>desto</em> он стоит сразу после всей группы со сравнительной степенью: <em>desto weniger Müll gibt es</em> (группа <em>weniger Müll</em> идёт первой). Не путай <em>je</em> с союзом <em>als</em> в сравнении: «чем» в «больше, чем я» — это <em>als</em>, а «чем» в «чем..., тем...» — это <em>je ... desto</em>. Русское «всё дешевле» и «всё более дешёвый» в сказуемом по-немецки передаются как <em>immer billiger</em> (перед существительным нужно окончание: <em>ein immer billigeres Gerät</em>); «всё более» не переводится как «immer mehr» перед прилагательным: «immer mehr billig» — ошибка."
      },
      {
        trap: "После <em>desto</em> на первом месте стоит вся группа со сравнительной степенью (она может включать и существительное: <em>desto weniger Autos fahren</em>), а за ней сразу глагол: <em>desto weniger Müll gibt es</em>, а не «desto es gibt weniger Müll». И <em>je</em>, и <em>desto</em> требуют сравнительной степени, а не простого прилагательного: <em>je länger</em>, а не «je lang». Запятая между частями обязательна, как и в русском."
      },
      {
        tip: "Представь предложение как две половины, вставленные друг в друга: первая заканчивается глаголом (<em>... wartet,</em>), вторая начинается с группы сравнительной степени, а потом идёт глагол (<em>umso teurer wird ...</em>, <em>desto weniger Müll gibt ...</em>)."
      }
    ],
    grammar: {
      title: "je ... desto / umso",
      note: "<b>je</b> + сравнительная степень + ... + глагол в конце, <b>desto / umso</b> + группа со сравнительной степенью (в том числе с существительным) + глагол (подлежащее идёт после глагола, если оно не вошло в эту группу: <em>desto weniger Autos fahren</em>). Для постоянного роста: <b>immer</b> + сравнительная степень.",
      table: {
        head: ["первая часть (je ...)", "вторая часть (desto / umso ...)"],
        rows: [
          ["Je mehr wir recyceln,", "desto weniger Müll gibt es."],
          ["Je länger man wartet,", "umso teurer wird es."],
          ["Je weniger Energie wir verbrauchen,", "desto besser ist es für das Klima."],
          ["Je früher,", "desto besser."]
        ]
      },
      examples: [
        { tr: "Чем больше мы перерабатываем, тем меньше мусора.", note: "je + глагол в конце, desto + weniger Müll + глагол" },
        { tr: "Чем дольше ждёшь, тем дороже становится.", note: "umso вместо desto" },
        { tr: "Чем раньше, тем лучше.", note: "краткая форма без глаголов" },
        { tr: "Чем больше машин едет, тем хуже становится воздух.", note: "существительное стоит сразу после сравнительной степени" },
        { tr: "Солнечное электричество становится всё дешевле.", note: "immer + сравнительная степень" },
        { tr: "Чем меньше энергии мы потребляем, тем лучше для климата.", note: "weniger: сравнительная степень от wenig" }
      ]
    },
    vocab: [
      "окружающая среда",
      "отходы, мусор",
      "энергия (erneuerbare Energien: возобновляемые источники энергии)",
      "изменение климата",
      "прибор, устройство",
      "выброс",
      "защищать",
      "потреблять",
      "экономить",
      "расти, увеличиваться",
      "падать, уменьшаться",
      "устойчивый, экологичный (nachhaltig)"
    ],
    exercises: [
      {
        q: "Как сказать «Чем больше я читаю, тем лучше понимаю»?",
        opts: [
          "Je mehr ich lese, desto besser verstehe ich.",
          "Je mehr ich lese, desto ich verstehe besser.",
          "Je mehr lese ich, desto besser verstehe ich."
        ],
        why: "В части с <b>je</b> глагол уходит в конец (<i>ich lese</i>); в части с <b>desto</b> глагол стоит сразу после сравнительной степени (<i>besser verstehe ich</i>)."
      },
      {
        q: "Как сказать «Чем раньше, тем лучше»?",
        opts: [
          "Je früher, desto besser.",
          "Je früher, so besser.",
          "Desto früher, je besser."
        ],
        why: "Устойчивая краткая форма — <b>Je früher, desto besser</b>: <i>je</i> в первой части, <i>desto</i> во второй."
      },
      {
        q: "Дополни: «Je länger man wartet, ___ teurer wird es.»",
        hint: "вторая часть зависимости",
        why: "<b>desto</b> или <b>umso</b>: оба слова открывают вторую часть, за ними идут сравнительная степень и глагол."
      },
      {
        q: "Дополни: «Je mehr Autos fahren, desto schlechter ___ die Luft.» (становится)",
        hint: "werden, 3-е лицо",
        why: "<b>wird</b>: после <i>desto</i> + сравнительной степени сразу идёт глагол, а затем подлежащее <i>die Luft</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Чем меньше энергии мы потребляем, тем лучше для климата.",
        why: "<i>Je weniger Energie wir verbrauchen, desto besser ist es für das Klima</i>: <i>verbrauchen</i> стоит в конце первой части, <i>ist</i> идёт сразу после <i>besser</i>."
      },
      {
        q: "Соотнеси каждый глагол с его значением.",
        pairs: [
          "расти, увеличиваться",
          "падать, уменьшаться",
          "экономить",
          "защищать"
        ]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Чем больше мы перерабатываем, тем меньше мусора.",
        why: "<i>Je mehr wir recyceln, desto weniger Müll gibt es.</i> <i>recyceln</i> стоит в конце первой части, <i>gibt es</i> идёт после <i>weniger Müll</i>."
      },
      {
        q: "Переведи: «Чем дольше ждёшь, тем дороже становится.»",
        why: "<i>Je länger man wartet, desto teurer wird es</i> (или <i>umso teurer</i>). «Чем дольше» относится ко времени, поэтому нужно <i>länger</i>, а не <i>mehr</i>."
      },
      {
        tr: "Чем больше людей ездит на велосипеде, тем чище становится воздух в городе. К тому же они экономят деньги.",
        why: "В <i>sauberer</i> сочетание <b>au</b> читается как [aʊ], то есть «ау»; в <i>Außerdem</i> буква <b>ß</b> обозначает глухой звук <i>s</i>; в <i>Fahrrad</i> буква <b>h</b> не читается, а делает <i>a</i> долгой."
      },
      {
        tr: "Чем раньше мы начнём экономить энергию, тем лучше для окружающей среды.",
        why: "В <i>Energie</i> ударение падает на последний слог, <b>gie</b>, а <b>g</b> читается как [g]; в <i>Umwelt</i> буква <b>w</b> читается как [v], то есть «в»; в <i>sparen</i> начальное <b>sp</b> читается как [ʃp]."
      }
    ]
  },
  "lesson:b2-u04-l3": {
    theme: "Дискуссии",
    title: "Отстаивать свою позицию",
    objectives: [
      "представлять две стороны вопроса с помощью einerseits ... andererseits",
      "уступать в одном пункте с помощью zwar ... aber",
      "осторожно выражать мнение (Ich würde sagen ..., Es wäre besser, wenn ...)",
      "вежливо соглашаться и не соглашаться"
    ],
    theory: [
      {
        h: "einerseits ... andererseits, zwar ... aber",
        p: "Чтобы представить две стороны вопроса, используют <strong>einerseits ... andererseits</strong> (<em>с одной стороны ... с другой стороны</em>). Оба слова занимают первое место, поэтому глагол стоит сразу за ними: <em>Einerseits ist das Homeoffice praktisch, andererseits fehlt der Kontakt zu den Kollegen.</em> Чтобы признать один пункт, а затем его ограничить, используют <strong>zwar ... aber</strong>: <em>Zwar ist die Technik teuer, aber sie spart Zeit.</em> После <em>aber</em> порядок слов обычный (<em>aber sie spart</em>)."
      },
      {
        h: "Осторожно высказанное мнение",
        p: "В дискуссии <strong>Konjunktiv II</strong> делает мнение менее резким: <em>Ich würde sagen, dass die Vorteile überwiegen. Es wäre besser, wenn die Stadt mehr Radwege bauen würde. Man sollte das Problem anders lösen.</em> Согласие и несогласие: <em>Da stimme ich Ihnen zu. Da muss ich Ihnen widersprechen.</em> Для мнения: <em>Meiner Ansicht nach ..., Ich bin der Meinung, dass ...</em>"
      },
      {
        contrast: "Русское «с одной стороны ... с другой стороны» не меняет порядок слов, потому что он свободный. В немецком <em>einerseits</em> и <em>andererseits</em> занимают первое место, и глагол следует сразу за ними. Русскому «правда, ..., но ...» или «хотя ..., но ...» соответствует <em>zwar ..., aber ...</em>. Здесь легко ошибиться: русское «хотя» вводит придаточное предложение, а <em>zwar</em> нет, и глагол после него стоит на втором месте. Это не <em>obwohl</em>: <em>Obwohl die Technik teuer ist, spart sie Zeit</em> строится по-другому. Хорошая новость: русское «было бы лучше, если бы ...» с частицей «бы» в обеих частях очень близко к <em>es wäre besser, wenn</em> + Konjunktiv II, потому что наклонение одно и то же в обеих частях."
      },
      {
        trap: "После <em>andererseits</em> глагол идёт сразу: <em>andererseits fehlt der Kontakt</em>, а не «andererseits der Kontakt fehlt», как после «хотя» в русском. Само <em>aber</em> не вызывает инверсии и не занимает первую позицию: <em>aber der Kontakt ist wichtig</em>; порядок остальных слов зависит от того, что стоит на первом месте."
      },
      {
        tip: "В дискуссии, прежде чем возразить, признай один довод собеседника: <em>Da haben Sie zwar recht, aber ...</em> Это звучит убедительнее, чем резкое «нет»."
      }
    ],
    grammar: {
      title: "Связки для дискуссии и Konjunktiv II",
      note: "<b>einerseits / andererseits / zwar</b> на первом месте: глагол сразу за ними. <b>aber</b>: без инверсии. Осторожное мнение: <b>Ich würde sagen ..., Es wäre besser, wenn ...</b>",
      table: {
        head: ["функция", "пример"],
        rows: [
          ["две стороны", "Einerseits ist es praktisch, andererseits ist es teuer."],
          ["уступка", "Zwar ist es teuer, aber es lohnt sich."],
          ["осторожное мнение", "Ich würde sagen, dass ..."],
          ["предложение", "Es wäre besser, wenn ..."],
          ["согласие / несогласие", "Da stimme ich zu. / Da muss ich widersprechen."]
        ]
      },
      examples: [
        { tr: "С одной стороны, работа из дома удобна, с другой стороны, не хватает общения с коллегами.", note: "einerseits / andererseits: глагол сразу за ними" },
        { tr: "Я бы сказал, что преимущества перевешивают.", note: "würde sagen: осторожное мнение" },
        { tr: "Было бы лучше, если бы город построил больше велодорожек.", note: "es wäre besser, wenn + Konjunktiv II" },
        { tr: "Правда, техника дорога, но она экономит время.", note: "zwar ... aber" },
        { tr: "По-моему, эту проблему следовало бы решать иначе.", note: "meiner Ansicht nach + sollte" },
        { tr: "Я считаю, что нам нужно больше инвестировать.", note: "der Meinung sein, dass ..." }
      ]
    },
    vocab: [
      "преимущество",
      "недостаток",
      "мнение, точка зрения",
      "аргумент, довод",
      "решение",
      "общество",
      "преобладать, перевешивать",
      "отстаивать (позицию), представлять",
      "возражать (+ Dativ)",
      "соглашаться (+ Dativ)",
      "инвестировать, вкладывать",
      "убеждённый"
    ],
    exercises: [
      {
        q: "Какое предложение верное?",
        opts: [
          "Einerseits ist es praktisch, andererseits ist es teuer.",
          "Einerseits es ist praktisch, andererseits es ist teuer.",
          "Einerseits ist es praktisch, andererseits es ist teuer."
        ],
        why: "<b>einerseits</b> и <b>andererseits</b> занимают первое место, поэтому глагол стоит сразу за ними в обеих частях."
      },
      {
        q: "Дополни: «Es ___ besser, wenn wir mehr Radwege hätten.» (было бы)",
        hint: "Konjunktiv II от sein",
        why: "<b>wäre</b>: осторожное предложение в Konjunktiv II, а в предложении с <i>wenn</i> тоже стоит Konjunktiv II (<i>hätten</i>)."
      },
      {
        q: "Дополни: «Da stimme ich Ihnen ___.» (я с Вами согласен)",
        hint: "приставка глагола zustimmen",
        why: "<b>zu</b>: <i>zustimmen</i> отделяемый, приставка уходит в конец. Глагол требует дательного падежа: <i>Ihnen</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Правда, техника дорога, но она экономит время.",
        why: "<i>Zwar ist die Technik teuer, aber sie spart Zeit</i>: после <i>zwar</i> на первом месте глагол идёт сразу; после <i>aber</i> порядок обычный."
      },
      {
        q: "Соотнеси каждое выражение с его значением.",
        pairs: [
          "преимущество",
          "недостаток",
          "соглашаться",
          "возражать"
        ]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Я бы сказал, что преимущества перевешивают.",
        why: "<i>Ich würde sagen, dass die Vorteile überwiegen.</i> <i>würde ... sagen</i> в главном предложении, <i>überwiegen</i> в конце предложения с <i>dass</i>."
      },
      {
        q: "Коллега спрашивает тебя, что ты думаешь о работе из дома.",
        setting: "Обсуждение в офисе: ты видишь преимущества и недостатки.",
        lines: [
          { tr: "Что Вы думаете о работе из дома?" },
          { tr: "Ответь: с одной стороны, это удобно, с другой, не хватает общения с коллегами.", answerTr: "С одной стороны, это удобно, с другой, не хватает общения с коллегами." },
          { tr: "Значит, фирме стоит это запретить?" },
          { tr: "Ответь: нет, но было бы лучше, если бы все приходили в офис два раза в неделю.", answerTr: "Нет, но было бы лучше, если бы все приходили в офис два раза в неделю." },
          { tr: "А расходы на офис?" },
          { tr: "Ответь: правда, офис стоит денег, но общение важно.", answerTr: "Правда, офис стоит денег, но общение важно." }
        ]
      },
      {
        q: "Переведи: «По-моему, городу следует больше инвестировать.»",
        why: "<i>Meiner Meinung nach sollte die Stadt mehr investieren</i>: после <i>meiner Meinung nach</i> глагол идёт сразу. Подойдут и <i>Meiner Ansicht nach</i>, <i>Ich finde, ...</i> и <i>Ich bin der Meinung, dass ...</i> с глаголом в конце."
      },
      {
        tr: "С одной стороны, я понимаю доводы противников, с другой, я убеждён, что нужно действовать. Ждать дальше было бы ошибкой.",
        why: "В <i>Argumente</i> ударение падает на <b>men</b>; в <i>überzeugt</i> буква <b>z</b> читается как [ts], а <b>eu</b> как [ɔʏ], то есть «ой»; в <i>handeln</i> начальное <b>h</b> произносится как лёгкий выдох, а не как русское «х»."
      },
      {
        tr: "По-моему, преимущества перевешивают, хотя недостатки тоже есть.",
        why: "В <i>Ansicht</i> сочетание <b>ch</b> читается как [ç]; в <i>überwiegen</i> ударение падает на <b>wie</b>; в <i>Nachteile</i> сочетание <b>ch</b> после <i>a</i> читается как [x], ближе всего к русскому «х»."
      }
    ]
  },
  "lesson:b2-u04-test": {
    theme: "Проверка",
    title: "Проверка: Общество и дискуссия",
    objectives: [
      "повторить разделы 1-4: Konjunktiv II прошедшего времени, условные предложения, пассив, n-Deklination, je ... desto"
    ],
    theory: [
      {
        p: "Двенадцать вопросов по первым четырём разделам уровня. Чтобы пройти проверку, нужно набрать 70%. Не заглядывай в уроки, пока отвечаешь: если что-то не вспоминается, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        tr: "Konjunktiv II прошедшего времени от kommen, все лица.",
        why: "<i>kommen</i> в Perfekt требует <i>sein</i>: <i>wäre gekommen</i>. Для <i>du</i> и <i>ihr</i> подходят <i>wärst, wärt</i> и <i>wärest, wäret</i>."
      },
      {
        q: "Дополни: «Wir ___ gern länger geblieben.» (мы бы остались)",
        hint: "Konjunktiv II от sein, wir",
        why: "<b>wären</b>: <i>bleiben</i> в Perfekt требует <i>sein</i>."
      },
      {
        q: "Дополни модальным глаголом: «Du hättest mich anrufen ___.» (тебе следовало бы; допустим и более сильный вариант)",
        hint: "долженствовать, в инфинитиве",
        why: "<b>sollen</b> (<i>müssen</i> тоже принимается, но звучит как более сильная необходимость): двойной инфинитив, модальный глагол остаётся в инфинитиве в конце."
      },
      {
        q: "Дополни: «Wir gehen spazieren, es sei denn, es ___.» (regnen)",
        hint: "индикатив настоящего времени",
        why: "<b>regnet</b>: условие подано как реальное, поэтому после <i>es sei denn</i> стоит индикатив с глаголом на втором месте (Konjunktiv II возможен, но тогда условие стало бы гипотетическим)."
      },
      {
        q: "Дополни: «Die Brücke ist 1990 gebaut ___.»",
        hint: "пассив в Perfekt",
        why: "<b>worden</b>: <i>ist gebaut worden</i>."
      },
      {
        q: "Дополни: «Ich habe gestern mit dem ___ gesprochen.» (der Kunde)",
        hint: "дательный падеж после mit",
        why: "<b>Kunden</b>: n-Deklination, <i>-n</i> в дательном падеже."
      },
      {
        q: "Дополни: «Je mehr ich lerne, ___ besser verstehe ich.»",
        hint: "вторая часть зависимости",
        why: "<b>desto</b> или <b>umso</b>, за ними идут сравнительная степень и глагол."
      },
      {
        q: "Какое предложение верное?",
        opts: [
          "Er tut so, als ob er nichts wüsste.",
          "Er tut so, als ob er wüsste nichts.",
          "Er tut so, als er nichts wüsste."
        ],
        why: "После <b>als ob</b> глагол стоит в конце. С одним <i>als</i> глагол шёл бы сразу после него: <i>als wüsste er nichts</i>."
      },
      {
        q: "Как сказать «Проблему нужно решить»?",
        opts: [
          "Das Problem muss gelöst werden.",
          "Das Problem muss lösen werden.",
          "Das Problem muss gelöst worden."
        ],
        why: "Пассив с модальным глаголом: модальный глагол + причастие + <b>werden</b>."
      },
      {
        q: "Дополни предложение без wenn.",
        tr: "Если бы у меня было больше времени, я бы тоже пошёл.",
        why: "<i>Hätte ich mehr Zeit gehabt, wäre ich mitgekommen</i>: глагол стоит на первом месте, Konjunktiv II прошедшего времени в обеих частях."
      },
      {
        q: "Переведи: «Мы могли бы выехать раньше.» (допустим и более общий вариант: отправиться)",
        why: "<i>Wir hätten früher losfahren können</i>: двойной инфинитив с <i>hätten</i>. Подойдут и <i>abfahren</i>, и <i>aufbrechen</i>."
      },
      {
        tr: "С одной стороны, город дорогой, с другой, там много рабочих мест.",
        why: "В <i>einerseits</i> ударение падает на <b>ei</b>; в <i>andererseits</i> первое <b>r</b> в конце слога звучит как краткий гласный; в <i>Jobs</i> буква <b>J</b> читается как в английском, [dʒ]."
      }
    ]
  }
});
