/* ============================================================
   Strings in the student's language (ru) for data/core/a2-01.js.
   Keys refer to ids in the neutral layer; arrays join by index, so
   their length must match core. Checked by scripts/parity.mjs.
   ============================================================ */
LINGUAI.addStrings("ru", {
  "unit:a2-u01": {
    title: "Раньше и сейчас",
    grammarNote: "Präteritum от sein, haben и модальных глаголов · als и wenn · weil с глаголом в конце · возвратные глаголы и sich erinnern an"
  },
  "lesson:a2-u01-l1": {
    theme: "Детство",
    title: "В детстве я был ...",
    objectives: [
      "рассказывать, каким было твоё детство, с помощью war и hatte",
      "спрягать sein, haben и können в Präteritum",
      "использовать früher и damals, чтобы отнести событие к прошлому"
    ],
    theory: [
      {
        h: "Präteritum глаголов sein и haben",
        p: "Чтобы рассказать, как было раньше, в устной речи берут простые формы глаголов <strong>sein</strong> и <strong>haben</strong>: <em>ich war</em>, <em>ich hatte</em>. Вместо Perfekt (<em>Ich bin gewesen</em>, <em>Ich habe gehabt</em>) разговорный немецкий почти всегда выбирает эти короткие формы: <em>Als Kind war ich oft krank</em>, <em>Wir hatten einen großen Garten</em>. В первом и третьем лице единственного числа форма одинакова: <em>ich war, er war</em>; <em>ich hatte, er hatte</em>."
      },
      {
        contrast: "В русском у прошедшего времени одна форма, и она меняется по роду и числу: <em>был, была, было, были</em>. По-немецки <em>ich war</em> одинаково говорит и мужчина, и женщина, а род подлежащего на форму не влияет. Есть и вторая разница, более коварная. По-русски «у меня был пёс» строится через <em>быть</em>: пёс здесь подлежащее, а владелец стоит в родительном падеже («у меня»). В немецком всё наоборот: владелец подлежащее, а пёс прямое дополнение, и глагол нужен другой: <em>Ich hatte einen Hund</em>. Значит, в конструкции владения («у меня был, было, была» + предмет) нужен <em>hatte</em>, а <em>war</em> подходит там, где есть состояние, место или тождество (<em>Ich war krank</em>, <em>Ich war beim Arzt</em>). И мелочь: в <em>als Kind</em> («в детстве», «ребёнком») нет артикля, а <em>Kind</em> среднего рода, хотя русский «ребёнок» мужского."
      },
      {
        trap: "Не переноси русскую конструкцию «у меня был пёс» на <em>sein</em>: <em>Ich war ein Hund</em> означало бы «я был собакой». Для «иметь, у меня было» нужен <em>haben</em>: <em>Ich hatte einen Hund</em>, и <em>Hund</em> стоит в винительном падеже (<em>einen</em>). Не смешивай и две формы: <em>Ich habe war</em> не существует. С <em>sein</em> и <em>haben</em> выбирают Präteritum (<em>Ich war</em>, <em>Ich hatte</em>) или Perfekt (<em>Ich bin gewesen</em>, <em>Ich habe gehabt</em>), но не гибрид. Следи и за <em>wir hatten</em>, <em>wir waren</em>: в первом лице множественного числа окончание <em>-en</em>, как в инфинитиве, а для <em>ihr</em> форма другая: <em>wart</em>, <em>hattet</em>."
      },
      {
        tip: "Полезные слова для рассказа о прошлом: <em>früher</em> (раньше, прежде), <em>damals</em> (тогда, в то время), <em>als Kind</em> (в детстве), <em>als Jugendlicher</em> / <em>als Jugendliche</em> (в юности, о юноше и о девушке). Начни фразу с любого из них, и глагол останется на втором месте: <em>Früher hatte ich ein rotes Fahrrad.</em>"
      }
    ],
    grammar: {
      title: "Präteritum от sein, haben и können",
      note: "В 1-м и 3-м лице единственного числа форма одинакова. У <i>sein</i> окончания простые: <b>-st</b> (du warst) и <b>-t</b> (ihr wart), а для wir и sie <b>-en</b>. У <i>haben</i> и <i>können</i> основы <i>hatt-</i> и <i>konnt-</i>, а окончания такие: <b>-e, -est, -e, -en, -et, -en</b> (hatte, hattest, hatten, hattet; konnte, konntest, konnten, konntet).",
      table: {
        head: ["лицо", "sein", "haben", "können"],
        rows: [
          ["ich", "war", "hatte", "konnte"],
          ["du", "warst", "hattest", "konntest"],
          ["er, sie, es", "war", "hatte", "konnte"],
          ["wir", "waren", "hatten", "konnten"],
          ["ihr", "wart", "hattet", "konntet"],
          ["sie, Sie", "waren", "hatten", "konnten"]
        ]
      },
      examples: [
        { tr: "В детстве я часто болел.", note: "als Kind: без артикля" },
        { tr: "У нас был большой сад.", note: "wir hatten" },
        { tr: "У моего дедушки была собака.", note: "er hatte, как и ich hatte" },
        { tr: "Раньше каждое лето мы были на море.", note: "früher + sein: wir/sie/Sie waren, но ihr wart" },
        { tr: "Тогда у меня не было мобильного телефона.", note: "damals" },
        { tr: "Каким было твоё детство?", note: "Wie war ...?" }
      ]
    },
    vocab: [
      "детство",
      "детский сад",
      "начальная школа",
      "учитель",
      "учительница",
      "деревня",
      "город",
      "сад",
      "собака",
      "велосипед",
      "раньше, прежде",
      "тогда, в то время"
    ],
    exercises: [
      {
        tr: "Präteritum от sein, все лица.",
        why: "<i>War, warst, war, waren, wart, waren</i>: неправильные формы, которые нужно знать наизусть. В 1-м и 3-м лице единственного числа форма одинакова."
      },
      {
        tr: "Präteritum от haben, все лица.",
        why: "<i>Hatte, hattest, hatte, hatten, hattet, hatten</i>: <i>haben</i> в Präteritum неправильный: основа <i>hatt-</i> и окончания <i>-e, -est, -e, -en, -et, -en</i>."
      },
      {
        tr: "Präteritum от können, все лица.",
        why: "<i>Konnte, konntest, konnte, konnten, konntet, konnten</i>: умлаут исчезает, а 1-е и 3-е лицо единственного числа совпадают."
      },
      {
        q: "Как сказать «В детстве у меня была собака»?",
        opts: ["Als Kind war ich einen Hund.", "Als Kind hatte ich einen Hund.", "Als Kind habe ich einen Hund war."],
        why: "Для «иметь, у меня было» нужен <b>hatte</b>; <i>sein</i> значит «быть» и с прямым дополнением не употребляется. <i>Hund</i> мужского рода: <i>einen Hund</i> в винительном падеже."
      },
      {
        q: "Вставь: «Früher ___ wir ein Fahrrad.» (у нас был, используй haben)",
        hint: "haben, Präteritum, wir",
        why: "<b>Hatten</b>: основа <i>hatt-</i> с окончанием <i>-en</i>, как в инфинитиве. После <i>früher</i> глагол остаётся на втором месте."
      },
      {
        q: "Вставь: «Als Kind ___ ich oft krank.» (я был, используй sein)",
        hint: "sein, Präteritum, ich",
        why: "<b>War</b>: в 1-м лице единственного числа окончания нет."
      },
      {
        q: "Дополни предложение.",
        tr: "Раньше у нас был дом в деревне. Он был маленький, но у моих бабушки и дедушки был сад.",
        why: "<i>Wir hatten</i>, <i>es war</i>, <i>die Großeltern hatten</i>: с <i>wir</i> и с подлежащим во множественном числе форма <i>hatten</i>."
      },
      {
        q: "Переведи: «В детстве я часто болел.»",
        why: "<i>Als Kind war ich oft krank</i>: <i>als Kind</i> открывает фразу, затем идут <i>war</i> и подлежащее. Можно и <i>Ich war als Kind oft krank</i>."
      },
      {
        tr: "В детстве у меня была собака, и она была очень ласковая.",
        why: "В <i>Hund</i> звук <b>u</b> краткий, а конечное <b>d</b> произносится как <b>t</b>, как в русских словах «друг» и «хлеб»; <i>lieb</i> заканчивается глухим <b>p</b>."
      },
      {
        tr: "Раньше каждое лето мы были на море и очень хорошо веселились.",
        why: "В <i>Früher</i> звук <b>ü</b> долгий: губы как для «у», а язык как для «и». В <i>Spaß</i> начальное <b>sp</b> звучит как [ʃp], то есть «шп», а <b>ß</b> обозначает глухой звук <b>s</b>."
      }
    ]
  },
  "lesson:a2-u01-l2": {
    theme: "Когда он был маленьким",
    title: "Когда я был маленьким, ...",
    objectives: [
      "связывать два события с помощью als (единичный факт или один период в прошлом) и wenn (повторяющиеся случаи)",
      "ставить спрягаемый глагол в конец предложения после als и wenn",
      "начинать главное предложение с глагола, когда придаточное стоит перед ним"
    ],
    theory: [
      {
        h: "Als для единичного факта или одного периода, wenn для повторяющихся случаев",
        p: "В немецком для временного «когда» есть два слова. <strong>Als</strong> вводит <b>единичный</b> факт или один период прошлого (в том числе с повторяющимися действиями внутри): <em>Als ich zehn war, sind wir nach Berlin umgezogen</em>; <em>Als ich klein war, bin ich jeden Tag Fahrrad gefahren</em>. <strong>Wenn</strong> вводит <b>повторяющийся</b> факт (в том числе в прошлом: <em>Immer wenn es geschneit hat, ...</em>) или факт <b>настоящего или будущего</b>: <em>Wenn ich müde bin, gehe ich früh ins Bett</em>. В придаточном спрягаемый глагол стоит <b>в конце</b>."
      },
      {
        contrast: "В русском для «когда» одно слово, и единичное действие от повторяющегося отличают по виду глагола, наречиям и контексту: <em>Когда мне было десять, мы переехали</em> и <em>Каждый раз, когда шёл снег, мы катались на санках</em>. В немецком эту разницу несёт сам союз: <em>als</em> для одного случая или одного периода, <em>wenn</em> для повторения. Кроме того, одно русское «когда» работает и в вопросе, и в придаточном, а по-немецки это три слова: <em>als</em>, <em>wenn</em> и вопросительное <em>wann</em>. Наконец, порядок слов: по-русски после «когда» порядок свободный (<em>Когда я был маленьким</em>), а по-немецки спрягаемый глагол уходит в конец: <em>Als ich klein war, ...</em>, а не «Als ich war klein». Если придаточное стоит первым, главное предложение сразу после запятой начинается с глагола: <em>Als ich klein war, haben wir in einem Dorf gewohnt.</em>"
      },
      {
        trap: "Русское «когда» ведёт к двум ошибкам. Первая: сказать <em>wann</em> в придаточном («Wann ich klein war»). <b>Wann</b> вводит вопрос (<em>Wann bist du angekommen?</em>) или косвенный вопрос (<em>Ich weiß nicht, wann er kommt</em>), а временное придаточное «когда…» вводят <em>als</em> или <em>wenn</em>. Вторая: для повторяющегося факта в прошлом поставить <em>als</em>, потому что глагол стоит в прошедшем времени. Но нужен <b>wenn</b>: <em>Immer wenn es geschneit hat, sind wir Schlitten gefahren</em> («каждый раз, когда шёл снег»). Как выбрать: если речь об одном эпизоде или об одном периоде прошлого, нужен <em>als</em> (даже если внутри привычные действия: <em>Als ich klein war, bin ich jeden Tag Fahrrad gefahren</em>), а если о случаях, которые повторяются, нужен <em>wenn</em>. В настоящем и будущем <em>als</em> как временной союз не употребляется."
      },
      {
        tip: "<em>Als</em> это то же слово, что в сравнении (<em>älter als ich</em>), но здесь у него другая роль: оно связывает два предложения. С Perfekt в придаточном спрягаемый глагол (вспомогательный) стоит в конце, после причастия: <em>Als wir in Wien gewohnt haben, ...</em>"
      }
    ],
    grammar: {
      title: "Als и wenn с глаголом в конце",
      note: "После <b>als</b> и <b>wenn</b> спрягаемый глагол стоит <b>в конце</b>; если придаточное стоит первым, главное предложение начинается с глагола.",
      table: {
        head: ["ситуация", "слово", "пример"],
        rows: [
          ["единичный факт в прошлом", "als", "Als ich zehn war, sind wir umgezogen."],
          ["повторяющийся факт в прошлом", "wenn", "Immer wenn es geschneit hat, sind wir Schlitten gefahren."],
          ["настоящее или будущее", "wenn", "Wenn ich müde bin, gehe ich früh ins Bett."]
        ]
      },
      examples: [
        { tr: "Когда я был маленьким, мы жили в деревне.", note: "als: завершённый период; затем глагол + подлежащее" },
        { tr: "Когда мы жили в Вене, я часто ездил на велосипеде.", note: "Perfekt в придаточном: gewohnt haben" },
        { tr: "Когда мне было десять лет, мы переехали в Берлин.", note: "als: один факт" },
        { tr: "Каждый раз, когда шёл снег, мы катались на санках.", note: "immer wenn: повторяющийся факт" },
        { tr: "Каждый раз, когда к нам приезжала бабушка, она пекла пирог.", note: "jedes Mal, wenn" },
        { tr: "Когда я устаю, я рано ложусь спать.", note: "wenn: настоящее время" }
      ]
    },
    vocab: [
      "переезд",
      "каникулы (только во множественном числе)",
      "лето",
      "зима",
      "снег",
      "санки",
      "бабушка",
      "дедушка",
      "сосед",
      "всегда",
      "часто",
      "каждый раз"
    ],
    exercises: [
      {
        q: "Какое слово нужно? «___ ich klein war, haben wir in einem Dorf gewohnt.» (когда я был маленьким)",
        opts: ["Als", "Wenn", "Wann"],
        why: "Завершённый период прошлого: <b>als</b>. <i>Wenn</i> подошло бы для повторяющихся фактов или для настоящего."
      },
      {
        q: "Какое слово нужно? «___ es geschneit hat, sind wir Schlitten gefahren.» (каждый раз, когда шёл снег)",
        opts: ["Als", "Wenn", "Wann"],
        why: "«Каждый раз» указывает на повторяющийся факт: <b>wenn</b>, хотя фраза стоит в прошедшем времени."
      },
      {
        q: "Какая фраза верна?",
        opts: [
          "Als ich klein war, wir haben viel gespielt.",
          "Als ich klein war, haben wir viel gespielt.",
          "Als ich war klein, haben wir viel gespielt."
        ],
        why: "В придаточном глагол идёт в конец (<i>klein war</i>); затем главное предложение начинается с глагола: <i>haben wir</i>."
      },
      {
        q: "Какие фразы верны? (больше одной)",
        opts: [
          "Als ich zehn war, sind wir umgezogen.",
          "Wenn ich müde bin, trinke ich Kaffee.",
          "Als ich Kind war, ich habe viel gespielt.",
          "Immer wenn wir Ferien hatten, sind wir ans Meer gefahren."
        ],
        why: "Третья фраза неверна: после придаточного главное предложение начинается с глагола (<i>habe ich viel gespielt</i>). В остальных соблюдено различие между <i>als</i> и <i>wenn</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Когда я был маленьким, мы жили в деревне.",
        why: "<i>Als</i> вводит завершённый период прошлого; причастие (<i>gewohnt</i> или <i>gelebt</i>) замыкает главное предложение."
      },
      {
        q: "Дополни предложение.",
        tr: "Каждый раз, когда зимой шёл снег, мы катались на санках.",
        why: "Повторяющийся факт: <i>immer wenn</i>, то есть <b>wenn</b>. В главном предложении спрягаемый глагол (<i>sind</i>) стоит перед подлежащим."
      },
      {
        q: "Дополни предложение.",
        tr: "Когда мы жили в Вене, я часто ездил на велосипеде.",
        why: "В придаточном с Perfekt причастие (<i>gewohnt</i>) стоит перед вспомогательным глаголом (<i>haben</i>), который замыкает предложение."
      },
      {
        q: "Переведи: «Когда мне было десять лет, мы переехали в Берлин.» (используй umziehen)",
        why: "<i>Als</i> для одного факта. Perfekt от <i>umziehen</i> образуется с <b>sein</b>: <i>sind umgezogen</i>."
      },
      {
        tr: "Когда мне было десять лет, мы переехали в Берлин, и там у меня не было друзей.",
        why: "В <i>keine</i> сочетание <b>ei</b> читается как «ай»; в <i>Freunde</i> сочетание <b>eu</b> читается как «ой». В <i>Berlin</i> ударение падает на последний слог."
      },
      {
        tr: "Каждый раз, когда шёл снег, мы катались на санках.",
        why: "В <i>geschneit</i> и <i>Schlitten</i> сочетание <b>sch</b> читается [ʃ], как русское «ш»; <i>wenn</i> начинается с <b>w</b>, которое произносится как «в»."
      }
    ]
  },
  "lesson:a2-u01-l3": {
    theme: "Правила и разрешения",
    title: "Я должен был, мне разрешалось, потому что ...",
    objectives: [
      "использовать musste, konnte, wollte и durfte в Präteritum",
      "объяснять причину с помощью weil и глагола в конце",
      "рассказывать о правилах и запретах своего детства"
    ],
    theory: [
      {
        h: "Модальные глаголы в Präteritum",
        p: "Чтобы сказать, что в детстве нужно было, хотелось или можно было делать, берут модальные глаголы в <strong>Präteritum</strong>: <em>ich musste</em> (я должен был), <em>ich konnte</em> (я мог, был в состоянии), <em>ich durfte</em> (мне было разрешено), <em>ich wollte</em> (я хотел). В Präteritum у <em>müssen, können, dürfen</em> пропадает умлаут, а у <em>wollen</em> и <em>sollen</em> его не было. Модальный глагол идёт с инфинитивом в конце предложения: <em>Ich musste jeden Tag Hausaufgaben machen.</em>"
      },
      {
        contrast: "В русском есть особые слова для разрешения и запрета: «можно» и «нельзя». Поэтому «мне нельзя было выходить» и «я не мог выйти» звучат по-русски совсем по-разному, и в немецком эта разница сохраняется: <em>Ich durfte nicht ausgehen</em> (мне не разрешали), <em>Ich konnte nicht ausgehen</em> (у меня не получалось, мне что-то мешало). Ловушка в том, что русское «не мог» часто стоит и там, где по смыслу запрет: «мне не разрешали» тоже можно сказать «я не мог». Решай по смыслу: способность или возможность это <em>können</em>, разрешение это <em>dürfen</em>. Ещё одно отличие: по-русски «должен был» состоит из двух слов, а в немецком <em>musste</em> один глагол, и <em>war</em> к нему добавлять не нужно. Как и с <em>sein</em> и <em>haben</em>, разговорный немецкий предпочитает Präteritum: <em>Ich konnte nicht kommen</em> естественнее, чем <em>Ich habe nicht kommen können</em>."
      },
      {
        trap: "Русское «потому что» не меняет порядок слов: <em>потому что мне надо было работать</em>. Немецкое <b>weil</b> отправляет спрягаемый глагол в конец, после инфинитива: <em>..., weil ich arbeiten musste</em>, а не «weil ich musste arbeiten» и не «weil musste ich arbeiten». Из-за свободного порядка слов в русском эта ошибка встречается очень часто. Запятая перед <em>weil</em> обязательна, как и перед «потому что». Не путай <em>weil</em> с <em>deshalb</em> («поэтому»): после <em>deshalb</em> глагол стоит на втором месте, <em>Ich musste arbeiten, deshalb konnte ich nicht kommen.</em>"
      },
      {
        tip: "Чтобы назвать причину, не переставляя глагол, можно взять <em>denn</em> (<em>Ich war müde, denn ich musste früh aufstehen</em>), но здесь тренируется именно <em>weil</em>. На вопрос <em>Warum?</em> можно ответить одним придаточным: <em>Warum warst du traurig? Weil ich nicht ins Kino gehen durfte.</em>"
      }
    ],
    grammar: {
      title: "Модальные глаголы в Präteritum и weil",
      note: "В Präteritum у <b>müssen</b>, <b>können</b> и <b>dürfen</b> пропадает умлаут (musste, konnte, durfte; <b>mögen</b> тоже превращается в mochte); у <b>wollen</b> и <b>sollen</b> его нет даже в инфинитиве. После <b>weil</b> спрягаемый глагол стоит в конце.",
      table: {
        head: ["инфинитив", "Präteritum (ich)", "значение", "с weil"],
        rows: [
          ["müssen", "musste", "я должен был", "weil ich arbeiten musste"],
          ["können", "konnte", "я мог, был в состоянии", "weil ich nicht schwimmen konnte"],
          ["dürfen", "durfte", "мне было разрешено", "weil ich nicht ins Kino gehen durfte"],
          ["wollen", "wollte", "я хотел", "weil ich spielen wollte"]
        ]
      },
      examples: [
        { tr: "Мне приходилось каждый день делать уроки.", note: "ich musste + инфинитив в конце" },
        { tr: "Нам не разрешали подолгу смотреть телевизор.", note: "dürfen: wir durften" },
        { tr: "Я хотел собаку, но мои родители не хотели.", note: "wollen: ich wollte, sie wollten" },
        { tr: "Мне было грустно, потому что мне нельзя было пойти в кино.", note: "weil: глагол durfte стоит в конце" },
        { tr: "Я не мог прийти, потому что мне нужно было работать.", note: "weil ich arbeiten musste" },
        { tr: "Мы могли играть в саду, потому что погода была хорошая.", note: "weil ... war" }
      ]
    },
    vocab: [
      "домашнее задание",
      "правило",
      "телевизор",
      "карманные деньги",
      "сладости, конфеты (множественное число от <i>die Süßigkeit</i>)",
      "мобильный телефон",
      "день рождения",
      "домашнее животное",
      "наказание",
      "строгий",
      "разрешённый",
      "запрещённый"
    ],
    exercises: [
      {
        q: "Какая фраза верна?",
        opts: [
          "Ich konnte nicht kommen, weil musste ich arbeiten.",
          "Ich konnte nicht kommen, weil ich musste arbeiten.",
          "Ich konnte nicht kommen, weil ich arbeiten musste."
        ],
        why: "После <i>weil</i> спрягаемый глагол (<i>musste</i>) стоит в конце, после инфинитива <i>arbeiten</i>."
      },
      {
        q: "Вставь: «Ich ___ jeden Tag Hausaufgaben machen.» (я должен был, используй müssen)",
        hint: "müssen, Präteritum, ich",
        why: "<b>Musste</b>: без умлаута и с окончанием <i>-te</i>; с <i>ich</i> больше ничего не добавляется."
      },
      {
        q: "Вставь: «Wir ___ nicht lange fernsehen.» (нам не разрешали, используй dürfen)",
        hint: "dürfen, Präteritum, wir",
        why: "<b>Durften</b>: у <i>dürfen</i> пропадает умлаут, а с <i>wir</i> окончание <i>-en</i>."
      },
      {
        q: "Вставь: «Ich war traurig, ___ ich nicht ins Kino gehen durfte.» (потому что, используй weil)",
        hint: "используй weil",
        why: "<b>Weil</b> отправляет глагол в конец: <i>..., weil ich nicht ins Kino gehen durfte</i>."
      },
      {
        q: "Соедини каждую форму с её значением.",
        pairs: ["я должен был", "я мог, был в состоянии", "я хотел", "мне было разрешено"]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Я не мог прийти, потому что мне нужно было работать.",
        why: "В главном предложении <i>konnte</i> стоит на втором месте; в придаточном <i>weil ich arbeiten musste</i> спрягаемый глагол идёт в конец."
      },
      {
        q: "Дополни предложение.",
        tr: "Я был усталым, потому что мне нужно было рано вставать.",
        why: "Глагол с отделяемой приставкой остаётся целым при модальном: <i>früh aufstehen musste</i>, и <i>musste</i> стоит в конце."
      },
      {
        q: "Переведи: «Я не мог играть (не получалось или не разрешали), потому что мне нужно было делать уроки.»",
        why: "<i>Ich konnte nicht spielen, weil ich Hausaufgaben machen musste</i>. Подойдёт и <i>durfte</i>, если ты имеешь в виду запрет."
      },
      {
        tr: "Мне не разрешали подолгу смотреть телевизор, потому что мне нужно было рано ложиться спать.",
        why: "В <i>durfte</i> звук <b>u</b> краткий; в <i>früh</i> звук <b>ü</b> долгий. В <i>lange</i> сочетание <b>ng</b> даёт один носовой звук [ŋ], без отдельного звука «г»."
      },
      {
        tr: "В детстве мне не разрешали есть сладкое, потому что мои родители были строгими.",
        why: "В <i>Süßigkeiten</i> звук <b>ü</b> долгий, а <b>ß</b> обозначает глухой <b>s</b>; <i>streng</i> начинается с [ʃtʁ], то есть «штр»."
      }
    ]
  },
  "lesson:a2-u01-l4": {
    theme: "Воспоминания",
    title: "Ты помнишь?",
    objectives: [
      "использовать возвратные местоимения mich, dich, sich, uns, euch",
      "говорить sich erinnern an и sich freuen auf с нужным падежом",
      "образовывать Perfekt возвратных глаголов с haben"
    ],
    theory: [
      {
        h: "Возвратные глаголы: mich, dich, sich, uns, euch",
        p: "Некоторым немецким глаголам нужно <b>возвратное</b> местоимение, которое относится к подлежащему: <em>Ich erinnere mich</em> (я вспоминаю, лексическое употребление) или <em>Wir treffen uns</em> (мы встречаемся, взаимное употребление). Местоимение меняется по лицам: <em>mich, dich, sich, uns, euch, sich</em>. В главном предложении с подлежащим на первом месте в примерах этого урока оно стоит после спрягаемого глагола: <em>Du erinnerst dich an unsere Schule.</em> (если в предложении есть ещё одно местоимение, порядок может быть другим) В вопросах глагол идёт первым, а местоимение следует за подлежащим: <em>Erinnerst du dich an unsere Schule?</em> В Perfekt глаголы этого урока образуются с вспомогательным <em>haben</em>, а местоимение, как правило, стоит в начале среднего поля (Mittelfeld), после подлежащего-местоимения, если оно есть: <em>Wir haben uns am Bahnhof getroffen. Gestern haben wir uns getroffen. Gestern habe ich mich mit Anna getroffen.</em> В придаточном при подлежащем-местоимении оно идёт за подлежащим: <em>weil ich mich erinnere</em>; при существительном-подлежащем возможен и другой порядок: <em>weil sich der Mann an seine Schule erinnert</em>. С <em>sich erinnern</em> и <em>sich freuen</em> предлог и его падеж учат вместе с глаголом: <em>sich erinnern an</em> + винительный падеж (Akkusativ), <em>sich freuen auf</em> + винительный падеж (радоваться чему-то будущему), <em>sich freuen über</em> + винительный падеж (радоваться чему-то настоящему или прошедшему)."
      },
      {
        contrast: "В русском возвратность выражается суффиксом <em>-ся / -сь</em>, который приклеивается к глаголу и не меняется по лицам: <em>я радуюсь, ты радуешься, мы радуемся</em>. В немецком это отдельное слово, и оно изменяется: <em>mich, dich, sich, uns, euch</em>. Списки глаголов тоже не совпадают. Многие русские глаголы на -ся по-немецки не возвратные: <em>нравиться</em> это <em>gefallen</em>, <em>просыпаться</em> это <em>aufwachen</em>, <em>учиться</em> это <em>lernen</em>, <em>начинаться</em> это <em>anfangen</em>, а возвратные <em>sich ärgern</em> («сердиться») и <em>sich setzen</em> («садиться») как раз соответствуют русским. Главное, что нужно запомнить: падежи и предлоги другие. <em>Радоваться чему</em> (дательный) это <em>sich freuen auf / über</em> + Akkusativ; <em>интересоваться чем</em> (творительный) это <em>sich interessieren für</em> + Akkusativ; <em>вспоминать о ком, о чём</em> (предложный) это <em>sich erinnern an</em> + Akkusativ; <em>сердиться на кого</em> это <em>sich ärgern über</em> + Akkusativ; <em>встречаться с кем</em> это <em>sich treffen mit</em> + Dativ."
      },
      {
        trap: "Русское «-ся» встроено в глагол, поэтому немецкое местоимение легко забыть: <em>Ich freue auf die Ferien</em> неверно, нужно <em>Ich freue mich auf die Ferien</em>. Вторая ловушка касается падежа. В русском «мне» и «меня» разные падежи, и в немецком у 1-го и 2-го лица тоже две формы: винительный <em>mich, dich</em> и дательный <em>mir, dir</em>. С <em>sich erinnern an</em> нужен <b>винительный</b>: <em>Ich erinnere mich</em>, а не «Ich erinnere mir», хотя русское «мне вспомнилось» стоит в дательном. Будь внимателен и к <em>erinnern</em> без местоимения: <em>Ich erinnere dich an den Termin</em> значит «я напоминаю тебе о встрече», то есть совсем другое. Здесь человек, которому напоминают, стоит в немецком в винительном падеже (<em>dich</em>), хотя по-русски это «тебе»."
      },
      {
        tip: "Возвратный глагол всегда учи вместе с его предлогом: <em>sich erinnern an</em>, <em>sich freuen auf/über</em>, <em>sich interessieren für</em>, <em>sich ärgern über</em>, <em>sich treffen mit</em> + Dativ (<em>Ich treffe mich mit meinem Freund</em>). Запоминай каждую конструкцию целиком: глагол, предлог, падеж и значение (у <em>sich freuen</em> есть и <em>auf</em>, и <em>über</em>)."
      }
    ],
    grammar: {
      title: "Возвратное местоимение",
      note: "В главном предложении с подлежащим на первом месте в примерах урока местоимение стоит после спрягаемого глагола (если в предложении есть ещё одно местоимение, например <i>es</i>, порядок может быть другим; если подлежащее-местоимение стоит после глагола, то после него: <i>Gestern habe ich mich ...</i>; в придаточном: <i>weil ich mich erinnere</i>). В 3-м лице (единственное и множественное число) местоимение всегда <b>sich</b>.",
      table: {
        head: ["лицо", "местоимение", "пример"],
        rows: [
          ["ich", "mich", "Ich erinnere mich an meine Lehrerin."],
          ["du", "dich", "Erinnerst du dich an unsere Schule?"],
          ["er, sie, es", "sich", "Er freut sich auf die Ferien."],
          ["wir", "uns", "Wir haben uns am Bahnhof getroffen."],
          ["ihr", "euch", "Freut ihr euch auf das Klassentreffen?"],
          ["sie, Sie", "sich", "Sie ärgern sich über das Wetter."]
        ]
      },
      examples: [
        { tr: "Ты помнишь нашу школу?", note: "sich erinnern an + Akkusativ" },
        { tr: "Я хорошо помню свою учительницу.", note: "ich erinnere mich" },
        { tr: "Мы встретились на вокзале.", note: "Perfekt с haben: haben uns getroffen" },
        { tr: "Он с радостью ждёт каникул.", note: "sich freuen auf + Akkusativ" },
        { tr: "Она сердится из-за погоды.", note: "sich ärgern über + Akkusativ" },
        { tr: "Я интересуюсь старыми фотографиями.", note: "sich interessieren für + Akkusativ" }
      ]
    },
    vocab: [
      "помнить, вспоминать (о)",
      "радоваться (чему)",
      "сердиться (на, из-за)",
      "встречаться (с)",
      "интересоваться (чем)",
      "садиться",
      "воспоминание",
      "фотография",
      "альбом",
      "встреча бывших одноклассников",
      "одноклассник",
      "удовольствие, веселье"
    ],
    exercises: [
      {
        q: "Какая фраза верна?",
        opts: ["Ich erinnere mir an meine Schule.", "Ich erinnere mich an meine Schule.", "Ich erinnere mich meine Schule."],
        why: "<i>Sich erinnern</i> требует винительного падежа <b>mich</b> и предлога <b>an</b>."
      },
      {
        q: "Вставь: «Erinnerst du ___ an unsere Lehrerin?» (возвратное местоимение)",
        hint: "du: Akkusativ",
        why: "<b>Dich</b>: возвратное местоимение 2-го лица единственного числа в винительном падеже."
      },
      {
        q: "Вставь: «Wir freuen ___ auf die Ferien.» (возвратное местоимение)",
        hint: "wir: Akkusativ",
        why: "<b>Uns</b>: для <i>wir</i> возвратное местоимение <i>uns</i>."
      },
      {
        q: "Соедини каждый глагол с его значением.",
        pairs: ["помнить, вспоминать", "радоваться", "сердиться", "интересоваться"]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Я хорошо помню свою учительницу.",
        why: "Возвратное местоимение стоит после спрягаемого глагола (<i>erinnere mich</i>); <i>an</i> вводит то, что вспоминают."
      },
      {
        q: "Дополни предложение.",
        tr: "Вчера я встретился с Анной, и мы вспомнили школу.",
        why: "В Perfekt вспомогательный глагол <i>haben</i>: <i>habe mich ... getroffen</i> и <i>haben uns ... erinnert</i>."
      },
      {
        q: "Переведи: «Я хорошо помню свою школу.»",
        why: "<i>Ich erinnere mich gut an meine Schule</i>: <i>an</i> + Akkusativ, а <i>gut</i> стоит после местоимения."
      },
      {
        q: "Старый одноклассник тебя узнаёт.",
        setting: "Бывший одноклассник здоровается с тобой на улице.",
        lines: [
          { tr: "Привет, Лена! Ты меня помнишь?" },
          { tr: "Ответь, что да, и что ты помнишь его.", answerTr: "Да, я помню тебя!" },
          { tr: "Мы вместе учились в начальной школе." },
          { tr: "Ответь, что после школы вы часто встречались.", answerTr: "Да, и мы часто встречались после школы." },
          { tr: "Ты рад встрече бывших одноклассников?" },
          { tr: "Ответь, что ты очень рад.", answerTr: "Да, я очень рад!" }
        ]
      },
      {
        tr: "Мы часто встречались после школы, и я с удовольствием вспоминаю то время.",
        why: "В <i>ich</i> сочетание <b>ch</b> после гласной переднего ряда произносится [ç]: лёгкий шипящий звук, которого в русском нет; это не «х» и не «ш». В <i>erinnere</i> ударение на втором слоге, а <i>er-</i> безударное."
      },
      {
        tr: "Я хорошо помню свою начальную школу и с радостью жду встречи с бывшими одноклассниками.",
        why: "В <i>Grundschule</i> сочетание <b>sch</b> читается [ʃ], как «ш», а <b>d</b> в <i>Grund</i> произносится как <b>t</b>; в <i>Klassentreffen</i> <b>ss</b> обозначает глухой звук <b>s</b>."
      }
    ]
  },
  "lesson:a2-u01-test": {
    theme: "Проверка",
    title: "Проверка по первому разделу",
    objectives: ["проверить Präteritum, als и wenn, weil, модальные глаголы в прошедшем времени и возвратные глаголы с их предлогами"],
    theory: [
      {
        p: "Десять вопросов по всему разделу. Чтобы пройти проверку, нужно набрать 70%. Не заглядывай в уроки, пока отвечаешь: если что-то не вспоминается, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        tr: "Präteritum от sein, все лица.",
        why: "<i>War, warst, war, waren, wart, waren</i>."
      },
      {
        tr: "Präteritum от müssen, все лица.",
        why: "<i>Musste, musstest, musste, mussten, musstet, mussten</i>: без умлаута."
      },
      {
        q: "Вставь: «Immer ___ ich Zeit hatte, habe ich gelesen.» (каждый раз, когда, повторяющийся факт)",
        hint: "повторяющийся факт в прошлом",
        why: "Повторяющийся факт в прошлом: <b>wenn</b>, а не <i>als</i>. В придаточном <i>hatte</i> стоит в конце."
      },
      {
        q: "Вставь: «Meine Eltern haben viel gearbeitet, ___ ich klein war.» (когда, завершённый период)",
        hint: "один период в прошлом",
        why: "Завершённый период прошлого: <b>als</b>."
      },
      {
        q: "Дополни предложение.",
        tr: "Я с удовольствием вспоминаю своё детство.",
        why: "<i>Sich erinnern an</i> + Akkusativ: возвратное местоимение <i>mich</i> стоит после глагола, затем идёт предлог <i>an</i>."
      },
      {
        q: "Какая фраза верна?",
        opts: [
          "Ich bleibe zu Hause, weil ich müde bin.",
          "Ich bleibe zu Hause, weil ich bin müde.",
          "Ich bleibe zu Hause, weil bin ich müde."
        ],
        why: "После <i>weil</i> спрягаемый глагол стоит в конце: <i>weil ich müde bin</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Когда я был маленьким, у меня была собака.",
        why: "<i>War</i> в конце придаточного; затем главное предложение начинается с глагола: <i>hatte ich</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Я не мог играть (не получалось или не разрешали), потому что мне нужно было делать уроки.",
        why: "Возможны оба варианта, <i>konnte</i> или <i>durfte</i>, в зависимости от того, идёт ли речь о невозможности или о запрете. В придаточном <i>machen</i> стоит перед модальным <i>musste</i>, которое замыкает предложение."
      },
      {
        tr: "Когда я был маленьким, мне не разрешали подолгу смотреть телевизор, потому что мои родители были строгими.",
        why: "В <i>durfte</i> звук <b>u</b> краткий; в <i>streng</i> сочетание <b>str</b> начинается с [ʃtʁ]; сочетание <b>ng</b> даёт один носовой звук [ŋ]."
      },
      {
        tr: "Когда я был ребёнком, у меня была собака, и я мог играть с ней каждый день.",
        why: "В <i>Hund</i> конечное <b>d</b> произносится как <b>t</b>; в <i>jeden Tag</i> конечное <b>g</b> произносится как глухое <b>k</b>."
      }
    ]
  },
  "unit:a2-u02": {
    title: "В пути",
    grammarNote: "wohin? с nach, zu и in + винительный падеж · настоящее время с указанием времени и Futur I · Perfekt и речевой регистр в гостинице · wenn + Perfekt для будущего действия, которое уже завершится"
  },
  "lesson:a2-u02-l1": {
    theme: "На вокзале",
    title: "На вокзале: nach Wien, in die Schweiz",
    objectives: [
      "говорить, куда ты едешь, с помощью nach, in + винительный падеж и zu",
      "различать wohin? (направление) и wo? (место)",
      "покупать билет и спрашивать информацию на вокзале"
    ],
    theory: [
      {
        h: "Wohin? nach, in или zu",
        p: "На вопрос <b>wohin?</b> (куда?) предлог в немецком выбирается по пункту назначения. Для <b>городов и стран без артикля</b> берут <strong>nach</strong>: <em>Ich fahre nach Wien. Wir fliegen nach Italien.</em> Для <b>стран с артиклем</b> берут <strong>in</strong> + <b>винительный падеж (Akkusativ)</b>: <em>Wir fahren in die Schweiz.</em> К <b>человеку</b>, а как правило и к <b>зданию или конкретному месту</b>, идут с <strong>zu</strong> + дательный падеж (Dativ): <em>Ich fahre zu meiner Tante. Wir gehen zum Bahnhof.</em> Если нужно подчеркнуть, что входишь внутрь здания, берут <strong>in</strong> + Akkusativ: <em>Ich gehe ins Hotel. Wir gehen in den Bahnhof.</em> У <em>zu</em> с артиклем есть слитные формы: <em>zum</em> (zu dem) и <em>zur</em> (zu der)."
      },
      {
        contrast: "Русскому языку эта система знакома: <em>в</em> + винительный отвечает на «куда?» (<em>еду в Швейцарию</em>), <em>в</em> + предложный на «где?» (<em>живу в Швейцарии</em>), а к человеку едут <em>к</em> тёте. Но границы другие. Русское «в» подходит и к городам (<em>в Вену</em>), и к любым странам (<em>в Италию</em>), а в немецком города и страны без артикля требуют <em>nach</em>: <em>Italien</em>, <em>Deutschland</em>, <em>Österreich</em> стоят без артикля, как города, а <em>die Schweiz</em>, <em>die Türkei</em>, <em>die USA</em> с артиклем и требуют <em>in die</em>. Русский здесь не помощник: артиклей в нём нет, поэтому <em>die Schweiz</em> нужно просто выучить вместе с артиклем, как единое целое. Падеж по-русски показывает окончание (<em>в Швейцарию, в Швейцарии</em>), а по-немецки артикль (<em>die</em> и <em>der</em>). Русское «к тёте» это <em>zu meiner Tante</em>, а «у тёти» (где?) это <em>bei meiner Tante</em>. А «на вокзал» это <em>zum Bahnhof</em>, а не «auf den Bahnhof»."
      },
      {
        trap: "Самая частая ошибка у русскоговорящих: перенести русское «в» на города. На вопрос <b>wohin?</b> к городу нужен <em>nach</em>: <em>Ich fahre nach Wien</em>, а <em>Ich fahre in Wien</em> значило бы, что я езжу по Вене. Падеж зависит от вопроса: с <b>wohin?</b> (движение к месту) предлог <em>in</em> требует <b>винительного</b> падежа (<em>Wir fahren in die Schweiz</em>), с <b>wo?</b> (где?) <b>дательного</b> (<em>Meine Tante wohnt in der Schweiz</em>). Две почти одинаковые фразы, два падежа, и единственная подсказка это <em>die</em> или <em>der</em>. Не существует и <em>nach die Schweiz</em>: <em>nach</em> не сочетается со странами, у которых есть артикль."
      },
      {
        tip: "На вокзале пригодится несколько готовых фраз: <em>Eine Fahrkarte nach Wien, bitte.</em> <em>Einfach oder hin und zurück?</em> (в один конец или туда и обратно?) <em>Von welchem Gleis fährt der Zug ab?</em> Выучи <em>die Schweiz</em> с артиклем, как одно целое."
      }
    ],
    grammar: {
      title: "Wohin? nach, in + винительный падеж, zu",
      note: "Предлог зависит от пункта назначения. У <b>nach</b> артикля нет, <b>zu</b> требует дательного падежа (<i>zum</i>, <i>zur</i>), <b>in</b> с wohin? требует винительного.",
      table: {
        head: ["пункт назначения", "предлог", "пример"],
        rows: [
          ["города, страны без артикля", "nach", "nach Wien, nach Italien"],
          ["страны с артиклем", "in + Akkusativ", "in die Schweiz, in die Türkei"],
          ["люди", "zu + Dativ", "zu meiner Tante, zum Arzt"],
          ["здания, места", "zu + Dativ (к месту); in + Akkusativ, если важно войти внутрь", "zum Bahnhof, zur Post; ins Hotel"],
          ["местонахождение (wo?)", "in + Dativ", "in der Schweiz"]
        ]
      },
      examples: [
        { tr: "Я еду в Вену.", note: "nach + город, без артикля" },
        { tr: "Мы летим в Италию.", note: "nach + страна без артикля" },
        { tr: "Летом они едут в Швейцарию.", note: "wohin? in + Akkusativ: in die Schweiz" },
        { tr: "Он едет к своей тёте.", note: "zu + Dativ: zu seiner Tante" },
        { tr: "Мы едем на вокзал.", note: "zu + Dativ: zum (zu dem) Bahnhof" },
        { tr: "Моя тётя живёт в Швейцарии.", note: "wo? in + Dativ: in der Schweiz" }
      ]
    },
    vocab: [
      "вокзал",
      "поезд",
      "путь (железнодорожный)",
      "билет на транспорт",
      "расписание (поездов)",
      "отправление",
      "прибытие",
      "Швейцария",
      "страна, государство",
      "информация (справочное бюро)",
      "в один конец",
      "туда и обратно"
    ],
    exercises: [
      {
        q: "Вставь: «Wohin fährst du? Ich fahre ___ Wien.»",
        opts: ["nach", "in", "zu"],
        why: "С городами без артикля употребляется <b>nach</b>. <i>In Wien</i> говорит о том, где ты находишься, а не куда едешь."
      },
      {
        q: "Ты говоришь, что вы едете в Швейцарию. Какая фраза верна?",
        opts: ["Wir fahren nach die Schweiz.", "Wir fahren in die Schweiz.", "Wir fahren in der Schweiz."],
        why: "У <i>die Schweiz</i> есть артикль: нужен <b>in</b> + винительный падеж (<i>in die Schweiz</i>). <i>In der Schweiz</i> это дательный падеж, он говорит о местонахождении."
      },
      {
        q: "Вставь: «Morgen fliege ich ___ Italien.» (в страну без артикля)",
        hint: "nach, in или zu?",
        why: "У <i>Italien</i> артикля нет, поэтому <b>nach</b>, как с городами."
      },
      {
        q: "Вставь: «Ich fahre ___ meiner Tante.» (к человеку)",
        hint: "предлог + дательный падеж (Dativ)",
        why: "К человеку едут с <b>zu</b> + Dativ: <i>zu meiner Tante</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Я еду в Вену. Потом мы едем в Швейцарию, а вечером я иду к своему другу.",
        why: "Три пункта назначения, три предлога: <i>nach Wien</i>, <i>in die Schweiz</i> (Akkusativ, страна с артиклем), <i>zu meinem Freund</i> (человек, Dativ)."
      },
      {
        q: "Соедини каждый пункт назначения с его переводом.",
        pairs: ["в Вену", "в Швейцарию (направление)", "к моей тёте", "на вокзал"]
      },
      {
        q: "Переведи: «Завтра мы едем в Швейцарию.»",
        why: "<i>Morgen fahren wir in die Schweiz</i>: <i>fahren</i> для транспортного средства; <i>reisen</i> тоже подойдёт. Порядок слов может меняться (<i>Wir fahren morgen ...</i>), спрягаемый глагол остаётся на втором месте."
      },
      {
        q: "У вокзальной кассы.",
        setting: "Ты покупаешь билет до Вены.",
        lines: [
          { tr: "Добрый день. Куда едете?" },
          { tr: "Ответь, что едешь в Вену.", answerTr: "Я еду в Вену." },
          { tr: "В один конец или туда и обратно?" },
          { tr: "Ответь: туда и обратно, пожалуйста.", answerTr: "Туда и обратно, пожалуйста." },
          { tr: "Вы поедете дальше?" },
          { tr: "Ответь, что потом поедешь к своей тёте.", answerTr: "Да, потом я еду к своей тёте." }
        ]
      },
      {
        tr: "Добрый день, я бы хотел билет до Вены, туда и обратно, пожалуйста.",
        why: "В <i>Fahrkarte</i> первое <b>a</b> долгое; в <i>Wien</i> буква <b>W</b> читается как «в», а <b>ie</b> даёт долгое «и»; в <i>zurück</i> звук <b>ü</b> краткий."
      },
      {
        tr: "Летом я еду в Швейцарию, а потом к своей тёте в Вену.",
        why: "В <i>Schweiz</i> сочетание <b>sch</b> читается [ʃ], <b>w</b> как «в», <b>ei</b> как «ай», а конечное <b>z</b> как [ts], то есть «ц». В <i>Sommer</i> начальное <b>S</b> перед гласной обычно звонкое, как русское «з»."
      }
    ]
  },
  "lesson:a2-u02-l2": {
    theme: "Планы на поездку",
    title: "Завтра я еду, я поеду",
    objectives: [
      "говорить о будущем с помощью настоящего времени и указания времени",
      "образовывать Futur I с werden + инфинитив в конце",
      "узнавать, когда Futur I уместен (обещание, решение, прогноз)"
    ],
    theory: [
      {
        h: "Будущее: настоящее время с указанием времени или Futur I",
        p: "О будущем по-немецки обычно говорят в <b>настоящем времени</b> и с указанием времени: <em>Morgen fahre ich nach Wien. Nächste Woche fliegen wir nach Spanien.</em> Существует и <strong>Futur I</strong>: <em>werden</em> стоит в спряжении на втором месте, а <b>инфинитив</b> в конце предложения: <em>Ich werde dich morgen anrufen. Wir werden im Sommer in die Schweiz fahren.</em> Futur I употребляют для обещания, решения, прогноза (<em>Es wird heute Abend regnen</em>) или тогда, когда нет указания времени."
      },
      {
        contrast: "В русском будущее бывает простым (<em>уеду, позвоню</em>, совершенный вид) и составным (<em>буду ехать, буду звонить</em>, <em>буду</em> + инфинитив несовершенного вида). Составная форма внешне похожа на немецкий Futur I, но это не одно и то же: русское «буду ехать» подчёркивает процесс (<em>завтра весь день буду ехать</em>), а Futur I вид не передаёт. Привычное русское «Завтра позвоню» по-немецки это обычное настоящее время с обстоятельством: <em>Morgen rufe ich an</em>. Futur I правильный, но реже: <em>Morgen werde ich nach Wien fahren</em> сказать можно, но <em>Morgen fahre ich nach Wien</em> привычнее. И ещё отличие: <em>werden</em> как самостоятельный глагол значит «становиться», а после него стоит именительный падеж: <em>Er wird Arzt</em>, тогда как по-русски «станет врачом» (творительный)."
      },
      {
        trap: "Из-за свободного порядка слов в русском (<em>буду завтра ехать в Вену</em>) легко поставить инфинитив сразу после <em>werden</em>: «Ich werde fahren morgen nach Wien» не соответствует нейтральному порядку слов: в этом уроке инфинитив стоит в конце. Инфинитив стоит <b>в конце</b> и не спрягается: <em>Ich werde morgen nach Wien fahren</em>, а не «Ich werde fahre». Глагол с отделяемой приставкой остаётся целым: <em>Ich werde dich anrufen</em>. Не злоупотребляй и самим Futur I: если в предложении есть <em>morgen</em> или <em>nächste Woche</em>, хватит настоящего времени, как и в русском («Завтра еду»). Если в конце нет инфинитива, <em>werden</em> здесь самостоятельный глагол, а не Futur I: <em>Es wird kalt</em> значит «становится холодно» (смысл может относиться и к будущему, но форма другая)."
      },
      {
        tip: "Сначала ищи указание времени: <em>morgen, nächste Woche, im Sommer, bald, am Wochenende</em>. Если оно есть, достаточно настоящего времени. Если хочешь придать фразе тон обещания или решения (<em>Ich werde es nicht vergessen</em>), используй Futur I. В обоих случаях на первом месте может стоять время: <em>Morgen fahre ich ...</em>, а глагол на втором."
      }
    ],
    grammar: {
      title: "Futur I с werden",
      note: "<b>werden</b> спрягается и стоит на втором месте, смысловой глагол идёт <b>инфинитивом в конец</b>. С указанием времени обычная форма это настоящее время.",
      table: {
        head: ["лицо", "werden", "пример"],
        rows: [
          ["ich", "werde", "Ich werde fahren."],
          ["du", "wirst", "Du wirst fahren."],
          ["er, sie, es", "wird", "Es wird regnen."],
          ["wir", "werden", "Wir werden fliegen."],
          ["ihr", "werdet", "Ihr werdet ankommen."],
          ["sie, Sie", "werden", "Sie werden bleiben."]
        ]
      },
      examples: [
        { tr: "Завтра я еду в Вену.", note: "настоящее время + morgen: обычная форма" },
        { tr: "На следующей неделе мы летим в Испанию.", note: "настоящее время + nächste Woche" },
        { tr: "Я позвоню тебе завтра.", note: "Futur I: отделяемый глагол целым инфинитивом в конце" },
        { tr: "Сегодня вечером будет дождь.", note: "Futur I как прогноз" },
        { tr: "Летом мы поедем в Швейцарию.", note: "werden на втором месте, инфинитив в конце" },
        { tr: "Я пришлю тебе фотографию.", note: "Futur I: обещание" }
      ]
    },
    vocab: [
      "поездка, путешествие",
      "отпуск, каникулы",
      "неделя",
      "выходные",
      "рейс, полёт",
      "аэропорт",
      "чемодан",
      "билет (на рейс, на мероприятие)",
      "завтра",
      "на следующей неделе",
      "скоро",
      "летом"
    ],
    exercises: [
      {
        tr: "Настоящее время от werden, все лица.",
        why: "<i>Werde, wirst, wird, werden, werdet, werden</i>: <i>werden</i> неправильный глагол (<i>e</i> превращается в <i>i</i> у <i>du</i> и у <i>er, sie, es</i>) и вспомогательный для Futur I."
      },
      {
        tr: "Futur I от fahren, все лица.",
        why: "<i>Ich werde fahren, du wirst fahren, er wird fahren, wir werden fahren, ihr werdet fahren, sie werden fahren</i>: меняется <i>werden</i>, инфинитив остаётся прежним."
      },
      {
        tr: "Futur I от fliegen, все лица.",
        why: "В Futur I инфинитив не спрягается: <i>ich werde fliegen, du wirst fliegen ...</i>. В обычной фразе он стоит в конце."
      },
      {
        q: "В какой фразе Futur I употреблён правильно?",
        opts: [
          "Ich werde morgen nach Wien fahren.",
          "Ich werde morgen nach Wien fahre.",
          "Ich werde morgen nach Wien fährt."
        ],
        why: "<b>werden</b> на втором месте и <b>инфинитив в конце</b>. Смысловой глагол не спрягается и на втором месте не стоит: он остаётся инфинитивом в конце."
      },
      {
        q: "Какая фраза верна? (Завтра я еду в Берлин.)",
        opts: [
          "Morgen ich fahre nach Berlin.",
          "Morgen fahre ich nach Berlin.",
          "Morgen werde fahre ich nach Berlin."
        ],
        why: "Если на первом месте стоит <i>morgen</i>, спрягаемый глагол остаётся на втором (<i>fahre</i>), а подлежащее идёт за ним: <i>Morgen fahre ich ...</i>."
      },
      {
        q: "Вставь: «Wir ___ im Sommer nach Spanien fliegen.» (werden, wir)",
        hint: "werden, wir",
        why: "<b>Werden</b>: в 1-м лице множественного числа форма совпадает с инфинитивом, а <i>fliegen</i> остаётся инфинитивом в конце."
      },
      {
        q: "Вставь: «Nächste Woche ___ ich nach Hamburg.» (настоящее время от fahren)",
        hint: "fahren, Präsens, ich",
        why: "<b>Fahre</b>: с <i>nächste Woche</i> достаточно настоящего времени. <i>Nächste Woche</i> стоит на первом месте, глагол на втором."
      },
      {
        q: "Дополни предложение (для «прислать» подойдут schicken и senden).",
        tr: "Завтра я пришлю тебе фотографию.",
        why: "<i>Morgen werde ich dir ein Foto schicken</i>: после <i>morgen</i> спрягаемый глагол (<i>werde</i>) стоит на втором месте, подлежащее идёт за ним, а инфинитив в конце. Подойдёт и <i>senden</i>."
      },
      {
        tr: "На следующей неделе я поеду в Вену на поезде, а летом мы полетим в Швейцарию на самолёте.",
        why: "В <i>Nächste</i> сочетание <b>st</b> в середине слова остаётся [st], а не [ʃt]; в <i>Woche</i> сочетание <b>ch</b> после <b>o</b> даёт звук [x], похожий на русское «х», но чуть глубже в горле. В <i>werden</i> буква <b>w</b> читается как «в»."
      },
      {
        tr: "Завтра я еду в Гамбург, а на следующей неделе поеду навестить свою подругу.",
        why: "В <i>Hamburg</i> конечное <b>g</b> обычно звучит как глухое [k], как в русском «друг»; в <i>besuchen</i> сочетание <b>ch</b> после <b>u</b> даёт [x], а ударение падает на второй слог, потому что <i>be-</i> безударное."
      }
    ]
  },
  "lesson:a2-u02-l3": {
    theme: "В гостинице",
    title: "Я забронировал номер",
    objectives: [
      "говорить, что ты забронировал (в том числе онлайн), с помощью Perfekt",
      "образовывать причастие от reservieren и buchen",
      "выбирать между Sie и du в гостинице и использовать вежливые формулы"
    ],
    theory: [
      {
        h: "Perfekt: бронировать и приезжать",
        p: "Чтобы сказать, что ты уже забронировал, берут <strong>Perfekt</strong>: вспомогательный глагол на втором месте и <b>причастие II</b> в конце. <em>Ich habe ein Zimmer reserviert. Wir haben ein Doppelzimmer gebucht.</em> Глаголы на <em>-ieren</em> не получают <em>ge-</em>: <em>reservieren → reserviert</em>. <em>Buchen</em> правильный: <em>gebucht</em>. Как правило, непереходные глаголы движения или перемены состояния образуют Perfekt с <em>sein</em>, а переходные и возвратные с <em>haben</em>. Здесь тебе нужны <em>ankommen</em> и <em>abfahren</em>: <em>Wir sind gestern Abend angekommen</em> (причастие <em>angekommen</em>, с <em>ge-</em> посередине)."
      },
      {
        contrast: "В русском прошедшее время одно, без вспомогательного глагола, и оно согласуется с подлежащим в роде и числе: <em>он приехал, она приехала, мы приехали</em>. В немецком причастие не согласуется: <em>Er ist angekommen, sie ist angekommen, wir sind angekommen</em>, а вот вспомогательный глагол (<em>haben</em> или <em>sein</em>) нужно выбрать, и в русском аналога такого выбора нет. Русское «забронировал» (совершенный вид) обычно соответствует Perfekt, но не всегда: вид и время в немецком не совпадают. Хорошая новость: глаголы на <em>-ировать</em> легко узнаются, и многие из них соответствуют немецким на <em>-ieren</em> (<em>резервировать, функционировать</em> это <em>reservieren, funktionieren</em>), а у них нет <em>ge-</em>. Для вежливости русский использует «вы», а немецкий <em>Sie</em>, которое спрягается как 3-е лицо <b>множественного</b> числа (русское «вы» берёт форму 2-го лица множественного: «вы идёте»): <em>Haben Sie ein Zimmer?</em> (<em>У вас есть номер?</em>). Но будь внимателен: «вы» в русском это и вежливое обращение к одному человеку (<em>Sie</em>), и обращение к нескольким знакомым (<em>ihr</em>)."
      },
      {
        trap: "Не говори «Ich habe ein Zimmer reservieren» (инфинитив вместо причастия) и не выбирай <em>haben</em> по привычке: по-русски вспомогательного глагола нет, поэтому легко сказать «Wir haben angekommen» вместо <em>Wir sind angekommen</em>. Помни и про приставки: у <em>ankommen</em> <em>ge-</em> встаёт между приставкой и корнем (<em>angekommen</em>), а русская приставка «при-» не отделяется. Теперь регистр. На стойке регистрации обычно говорят <em>Sie</em>, а <em>Könnten Sie mir bitte ...?</em> вежливее, чем <em>Können Sie ...?</em>. Не путай <em>Sie</em> (вежливое «вы») с <em>ihr</em> (вы, когда обращаешься к нескольким знакомым): <em>Habt ihr ein Zimmer?</em> по-русски тоже «у вас есть номер?», но говорят так друзьям. В хостеле среди молодых обычно говорят <em>du</em>, но если сомневаешься, выбирай <em>Sie</em>."
      },
      {
        tip: "Три фразы, которые стоит держать наготове в гостинице: <em>Ich habe ein Zimmer reserviert.</em> <em>Haben Sie ein Zimmer für zwei Nächte frei?</em> <em>Könnten Sie mir bitte den Schlüssel geben?</em> Причастие глаголов на <em>-ieren</em> оканчивается на <em>-iert</em> и не получает <em>ge-</em>."
      }
    ],
    grammar: {
      title: "Perfekt: reservieren, buchen, ankommen",
      note: "Вспомогательный глагол на втором месте, причастие II в конце. <b>haben</b> почти со всеми глаголами, <b>sein</b> как правило с непереходными глаголами движения или перемены состояния (здесь ankommen, abfahren), но не с переходными и возвратными. Глаголы на <b>-ieren</b> не получают <i>ge-</i>.",
      table: {
        head: ["инфинитив", "причастие II", "пример"],
        rows: [
          ["reservieren", "reserviert", "Ich habe ein Zimmer reserviert."],
          ["buchen", "gebucht", "Wir haben ein Zimmer gebucht."],
          ["ankommen", "angekommen", "Wir sind gestern angekommen."],
          ["abfahren", "abgefahren", "Der Zug ist abgefahren."]
        ]
      },
      examples: [
        { tr: "Я забронировал номер.", note: "-ieren: reserviert, без ge-" },
        { tr: "Мы забронировали двухместный номер на две ночи.", note: "haben + gebucht в конце" },
        { tr: "Вчера вечером мы приехали.", note: "ankommen требует sein" },
        { tr: "У вас есть бронь?", note: "вежливая форма с Sie (как 3-е лицо множественного числа)" },
        { tr: "Не могли бы вы мне помочь, пожалуйста?", note: "Könnten Sie: вежливая просьба" },
        { tr: "Ты уже забронировал гостиницу?", note: "с du: Hast du ...?" }
      ]
    },
    vocab: [
      "гостиница",
      "номер",
      "двухместный номер",
      "бронь, бронирование",
      "ночь",
      "ключ",
      "завтрак",
      "стойка регистрации",
      "гость",
      "багаж",
      "бронировать (место)",
      "бронировать (номер, поездку)"
    ],
    exercises: [
      {
        q: "Вставь: «Ich habe ein Zimmer ___.» (причастие от reservieren)",
        opts: ["gereserviert", "reserviert", "reservieren"],
        why: "Глаголы на <i>-ieren</i> не получают <i>ge-</i>: <b>reserviert</b>. Инфинитив (<i>reservieren</i>) на место причастия не ставится."
      },
      {
        q: "Вставь: «Wir haben ein Doppelzimmer ___.» (причастие от buchen)",
        hint: "buchen правильный",
        why: "<b>Gebucht</b>: <i>ge-</i> + основа + <i>-t</i>."
      },
      {
        q: "Вставь: «Wir ___ gestern Abend im Hotel angekommen.» (haben или sein?)",
        hint: "ankommen это глагол движения",
        why: "<b>Sind</b>: <i>ankommen</i> означает смену места и в Perfekt требует <i>sein</i>."
      },
      {
        q: "Вставь: «Guten Abend, ___ Sie ein Zimmer frei?» (настоящее время от haben, вежливая форма)",
        hint: "haben, Präsens, Sie",
        why: "<b>Haben</b>: вежливое <i>Sie</i> спрягается как 3-е лицо множественного числа."
      },
      {
        q: "Дополни предложение (для номера подойдут reservieren и buchen).",
        tr: "Я забронировал номер. Вчера вечером мы приехали.",
        why: "<i>Ich habe ein Zimmer reserviert</i> (можно и <i>gebucht</i>) и <i>Wir sind gestern Abend angekommen</i>. В двух фразах разные вспомогательные глаголы: <i>haben</i> и <i>sein</i>."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["двухместный номер", "бронь", "ключ", "завтрак"]
      },
      {
        q: "Переведи: «Мы забронировали двухместный номер на две ночи.»",
        why: "<i>Wir haben ein Doppelzimmer für zwei Nächte reserviert</i>. Подойдёт и <i>gebucht</i>; порядок <i>für zwei Nächte</i> и <i>ein Doppelzimmer</i> может меняться, причастие остаётся в конце."
      },
      {
        q: "На стойке регистрации.",
        setting: "Ты приезжаешь в гостиницу и разговариваешь с администратором.",
        lines: [
          { tr: "Добрый вечер. У вас есть бронь?" },
          { tr: "Ответь, что ты забронировал номер.", answerTr: "Да, я забронировал номер." },
          { tr: "Вы давно в пути?" },
          { tr: "Ответь, что вы выехали в пять часов.", answerTr: "Да, мы выехали в пять часов." },
          { tr: "Завтрак с семи до десяти. У вас есть ещё вопросы?" },
          { tr: "Вежливо попроси ключ, обращаясь на «вы».", answerTr: "Да, не могли бы вы дать мне ключ, пожалуйста?" }
        ]
      },
      {
        tr: "Добрый вечер, я забронировал двухместный номер на две ночи.",
        why: "В <i>Doppelzimmer</i> буква <b>z</b> читается [ts], то есть «ц»; в <i>Nächte</i> сочетание <b>ch</b> после <b>ä</b> даёт [ç], лёгкий шипящий звук, которого в русском нет. В <i>Abend</i> звук <b>b</b> звонкий, потому что он не в конце слога."
      },
      {
        tr: "Мы забронировали номер и вчера вечером приехали в гостиницу.",
        why: "В <i>angekommen</i> гласный <b>o</b> краткий, а <b>mm</b> читается как один звук [m]; в <i>gebucht</i> сочетание <b>ch</b> после <b>u</b> даёт [x], как русское «х», но чуть глубже в горле."
      }
    ]
  },
  "lesson:a2-u02-l4": {
    theme: "После приезда",
    title: "Когда я приеду, я позвоню",
    objectives: [
      "использовать wenn + Perfekt для будущего действия, которое уже завершится",
      "различать wenn (настоящее, будущее, повторение) и als (единичный факт в прошлом)",
      "сочетать wenn с настоящим временем или с Futur I в главном предложении"
    ],
    theory: [
      {
        h: "Wenn + Perfekt: после того как я приеду",
        p: "<strong>Wenn</strong> вводит факт настоящего или будущего. Если действие придаточного будет <b>уже завершено</b> до действия главного, в придаточном можно поставить <b>Perfekt</b>, чтобы подчеркнуть завершённость: <em>Wenn ich angekommen bin, rufe ich dich an</em> (когда я приеду, я позвоню). Настоящее время тоже возможно: <em>Wenn ich ankomme, rufe ich dich an</em>. Спрягаемый глагол (<em>bin</em>) стоит <b>в конце</b>; главное предложение начинается с глагола: <em>rufe ich</em>. В главном можно взять настоящее время (<em>rufe ich ... an</em>) или Futur I (<em>werde ich ... anrufen</em>)."
      },
      {
        contrast: "По-русски в таких предложениях будущее ставится в обеих частях: <em>Когда я приеду, я позвоню</em> (оба глагола в будущем времени, <em>приеду</em> и <em>позвоню</em>, совершенного вида). По-немецки в придаточном с <em>wenn</em> обычно ставят настоящее время (<em>Wenn ich ankomme</em>), а чтобы подчеркнуть завершённость, Perfekt (<em>Wenn ich angekommen bin</em>); Futur I здесь возможен, но звучит тяжело. Русское «приеду» может соответствовать и тому и другому: вид глагола не определяет выбор формы. Русское «когда» одно, а немецких слов три: <em>wenn</em> (будущее, настоящее, повторение), <em>als</em> (один случай в прошлом), <em>wann</em> (вопрос). Для единичного события в прошлом используется <em>als</em>; здесь мы тренируем его с Perfekt: <em>Als wir gestern angekommen sind, hat es geregnet.</em>"
      },
      {
        trap: "Главная ловушка для говорящего по-русски: перенести будущее из русского придаточного, «Wenn ich ankommen werde» (громоздко) или «Wenn ich werde ankommen» (неверный порядок). После <em>wenn</em> естественнее настоящее время или Perfekt, а <em>werden</em> лучше оставить для главного предложения (Futur I в придаточном возможен, но звучит тяжело). Порядок «Wenn ich werde ankommen» неверен в любом случае. И следи за порядком: не пиши «Wenn ich bin angekommen», потому что после <em>wenn</em> спрягаемый глагол стоит в конце, после причастия. Не заменяй <em>wenn</em> на <em>als</em> (для единичного факта в прошлом нужен <b>als</b>: <em>Als ich gestern angekommen bin, ...</em>, а для настоящего, будущего и повторяющихся фактов нужен <b>wenn</b>) и не путай <em>wenn</em> с <em>wann</em>, словом вопроса (<em>Wann kommst du an?</em>)."
      },
      {
        tip: "Строй фразу из двух частей: придаточное <em>Wenn ich angekommen bin,</em> с глаголом в конце, затем запятая и главное, которое начинается с глагола: <em>rufe ich dich an</em>. Если придаточное стоит после главного, порядок обычный: <em>Ich rufe dich an, wenn ich angekommen bin.</em>"
      }
    ],
    grammar: {
      title: "Wenn + Perfekt, als + Perfekt",
      note: "Спрягаемый глагол (вспомогательный) стоит <b>в конце</b>, после причастия. Если придаточное стоит первым, главное предложение начинается с глагола.",
      table: {
        head: ["ситуация", "слово и время", "пример"],
        rows: [
          ["завершённое будущее действие", "wenn + Perfekt", "Wenn ich angekommen bin, rufe ich dich an."],
          ["настоящее или будущее", "wenn + Präsens", "Wenn ich Zeit habe, besuche ich dich."],
          ["единичный факт в прошлом", "als + Perfekt", "Als wir gestern angekommen sind, hat es geregnet."]
        ]
      },
      examples: [
        { tr: "Когда я приеду, я позвоню тебе.", note: "wenn + Perfekt: вспомогательный глагол в конце" },
        { tr: "Когда мы найдём гостиницу, мы пойдём поесть.", note: "gefunden haben, затем gehen wir" },
        { tr: "Когда поезд уйдёт, я позвоню тебе.", note: "главное с Futur I: werde ich anrufen" },
        { tr: "Когда у меня есть время, я захожу к тебе.", note: "wenn + Präsens" },
        { tr: "Когда мы вчера приехали, шёл дождь.", note: "als: единичный факт в прошлом" },
        { tr: "Я напишу тебе сообщение, когда пересяду на другой поезд.", note: "придаточное после главного: обычный порядок" }
      ]
    },
    vocab: [
      "приезжать, прибывать",
      "отправляться (о транспорте)",
      "пересаживаться (на другой транспорт, поезд)",
      "звонить (кому-либо; по-немецки Akkusativ: jemanden anrufen)",
      "опоздание",
      "сообщение",
      "пересадка, стыковка",
      "остановка",
      "такси",
      "связь, маршрут",
      "пунктуальный, вовремя",
      "позже"
    ],
    exercises: [
      {
        q: "Как сказать: «Когда я приеду, я позвоню тебе»?",
        opts: [
          "Wenn ich angekommen bin, rufe ich dich an.",
          "Wenn ich ankomme bin, rufe ich dich an.",
          "Wenn ich bin angekommen, rufe ich dich an."
        ],
        why: "В придаточном причастие стоит раньше, а вспомогательный глагол в конце: <i>angekommen bin</i>. Главное предложение начинается с глагола: <i>rufe ich ... an</i>."
      },
      {
        q: "Какое слово нужно? «___ ich gestern angekommen bin, hat es geregnet.»",
        opts: ["Als", "Wenn", "Wann"],
        why: "Единичный факт в прошлом: <b>als</b>. <i>Wenn</i> нужно для настоящего, будущего и повторяющихся фактов."
      },
      {
        q: "Вставь: «Ich rufe dich an, ___ ich angekommen bin.» (когда, используй wenn)",
        hint: "используй wenn",
        why: "<b>Wenn</b> для факта в будущем. Спрягаемый глагол (<i>bin</i>) стоит в конце."
      },
      {
        q: "Вставь: «Wenn ich angekommen ___, rufe ich dich an.» (sein, Präsens, ich)",
        hint: "sein, Präsens, ich",
        why: "<b>Bin</b>: вспомогательный глагол от <i>ankommen</i> это <i>sein</i>, и в конце придаточного стоит спрягаемый глагол."
      },
      {
        q: "Дополни предложение.",
        tr: "Когда мы найдём гостиницу, мы пойдём поесть.",
        why: "<i>Wenn wir das Hotel gefunden haben, gehen wir essen</i>: в придаточном <i>haben</i> замыкает фразу; в главном глагол (<i>gehen</i>) стоит сразу после запятой."
      },
      {
        q: "Соедини каждый глагол с его значением.",
        pairs: ["приезжать", "отправляться", "пересаживаться (на другой поезд)", "звонить"]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Когда я приеду, я позвоню тебе.",
        why: "Здесь слова расставляют так, чтобы придаточное было первым: <i>Wenn ich angekommen bin, rufe ich dich an</i> (в целом возможен и обратный порядок, <i>Ich rufe dich an, wenn ich angekommen bin</i>, но у этого упражнения ответ с придаточным впереди). У отделяемого глагола <i>anrufen</i> частица <i>an</i> уходит в конец главного предложения."
      },
      {
        q: "Переведи: «Когда я приеду, я позвоню тебе.»",
        why: "Достаточно настоящего времени: <i>Wenn ich ankomme, rufe ich dich an</i>. Подойдёт и Perfekt в придаточном (<i>angekommen bin</i>) или Futur I в главном (<i>werde ich dich anrufen</i>), а порядок частей можно поменять."
      },
      {
        tr: "Когда я приеду, я позвоню тебе, а потом мы вместе пойдём поесть.",
        why: "В <i>angekommen</i> гласный <b>o</b> краткий, а <b>mm</b> читается как один звук [m]; в <i>zusammen</i> буква <b>z</b> читается [ts], то есть «ц», а <b>s</b> перед гласной обычно звонкое, как «з»."
      },
      {
        tr: "Когда я приеду в гостиницу, я пришлю тебе сообщение.",
        why: "В <i>Nachricht</i> сочетание <b>ch</b> читается [x] после <b>a</b> и [ç] после <b>i</b>: два разных звука в одном слове, а <b>sch</b> в <i>schicke</i> это [ʃ]. В <i>Hotel</i> ударение падает на последний слог."
      }
    ]
  },
  "lesson:a2-u02-test": {
    theme: "Проверка",
    title: "Проверка по второму разделу",
    objectives: ["проверить wohin? (nach, in, zu), Futur I и wenn + Perfekt"],
    theory: [
      {
        p: "Десять вопросов по всему разделу. Чтобы пройти проверку, нужно набрать 70%. Не заглядывай в уроки, пока отвечаешь: если что-то не вспоминается, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        tr: "Futur I от kommen, все лица.",
        why: "<i>Ich werde kommen, du wirst kommen, er wird kommen, wir werden kommen, ihr werdet kommen, sie werden kommen</i>."
      },
      {
        q: "Вставь: «Wir fahren ___ Italien.» (в страну без артикля)",
        hint: "nach, in или zu?",
        why: "<b>Nach</b>: у <i>Italien</i> нет артикля."
      },
      {
        q: "Вставь: «Ich fahre ___ die Schweiz.» (в страну с артиклем)",
        hint: "предлог + винительный падеж (Akkusativ)",
        why: "<b>In</b> + Akkusativ: <i>in die Schweiz</i>."
      },
      {
        q: "Вставь: «Wir fahren ___ meiner Oma.» (к человеку)",
        hint: "предлог + дательный падеж (Dativ)",
        why: "<b>Zu</b> + Dativ: <i>zu meiner Oma</i>."
      },
      {
        q: "Вставь: «Ich ___ morgen nach Wien fahren.» (Futur I, werden, ich)",
        hint: "werden, ich",
        why: "<b>Werde</b> на втором месте, <i>fahren</i> инфинитивом в конце."
      },
      {
        q: "Вставь: «Ich rufe dich an, ___ ich im Hotel angekommen bin.» (когда, используй wenn)",
        hint: "используй wenn",
        why: "<b>Wenn</b>: факт в будущем, со спрягаемым глаголом в конце."
      },
      {
        q: "Вставь: «Meine Tante wohnt ___ Schweiz.» (где живёт: местонахождение)",
        opts: ["in der", "in die", "nach der"],
        why: "Местонахождение (wo?): <b>in</b> + Dativ, и <i>die Schweiz</i> в дательном падеже это <i>in der Schweiz</i>."
      },
      {
        q: "Переведи: «Завтра мы едем в Вену.»",
        why: "<i>Morgen fahren wir nach Wien</i>: <i>nach</i> с городом. Порядок слов может меняться, глагол остаётся на втором месте."
      },
      {
        tr: "Завтра я еду в Вену и, когда приеду, позвоню тебе.",
        why: "В <i>Wien</i> буква <b>W</b> читается как «в», а <b>ie</b> даёт долгое «и»; в <i>angekommen</i> гласный <b>o</b> краткий, а <b>mm</b> читается как один звук [m]."
      },
      {
        tr: "Летом мы поедем в Швейцарию, а потом я поеду к своей тёте.",
        why: "В <i>Schweiz</i> сочетание <b>sch</b> это [ʃ], <b>w</b> читается как «в», а <b>ei</b> как «ай»."
      }
    ]
  }
});

LINGUAI.addStrings("ru", {
  "unit:a2-u03": {
    title: "Я вижу его, я помогаю ему",
    grammarNote: "местоимения в винительном и дательном падеже · глаголы с дательным (helfen, gefallen, gehören, danken) · порядок дополнений · повелительное наклонение с du и ihr · mal и doch"
  },
  "lesson:a2-u03-l1": {
    theme: "Разговор о людях",
    title: "ihn, sie, es",
    objectives: [
      "заменять существительное на mich, dich, ihn, sie, es, uns, euch, sie, Sie",
      "выбирать местоимение по роду немецкого существительного",
      "ставить местоимение после глагола в главном предложении"
    ],
    theory: [
      {
        h: "Местоимение в винительном падеже (Akkusativ) вместо существительного",
        p: "Чтобы не повторять существительное, которое является <b>прямым дополнением</b>, ставят местоимение в винительном падеже: <em>mich, dich, ihn, sie, es, uns, euch, sie, Sie</em>. По сравнению с именительным меняются <em>ich, du, er, wir, ihr</em>, а <em>sie</em> и <em>es</em> остаются прежними. Местоимение берётся по <b>роду немецкого слова</b>, даже когда речь о вещах: <em>der Bruder → ihn</em>, <em>die Kollegin → sie</em>, <em>das Kind → es</em>, <em>der Schlüssel → ihn</em>. Нейтральный порядок в главном предложении, если оно начинается с подлежащего: местоимение стоит сразу после спрягаемого глагола, <em>Ich kenne ihn gut.</em> Другие члены предложения (<em>gestern</em>, составной глагол) могут сдвигать его: <em>Ich habe ihn gestern gesehen.</em> Если предложение начинается с другого элемента, а подлежащее — местоимение, то дополнение идёт за ним: <em>Morgen sehe ich ihn.</em> Если подлежащее — существительное, местоимение-дополнение обычно стоит перед ним: <em>Morgen sieht ihn mein Bruder.</em> В придаточном при подлежащем-местоимении оно стоит после союза и подлежащего, перед глаголом в конце: <em>..., weil ich ihn gut kenne.</em> При подлежащем-существительном возможны оба порядка: <em>..., weil ihn mein Bruder kennt</em> и <em>..., weil mein Bruder ihn kennt</em> (второй нейтральный и очень частый)."
      },
      {
        contrast: "В русском <em>его, её, их, меня, тебя</em> свободно стоят до или после глагола («я его вижу», «вижу его»), а в немецком место закреплено: в главном предложении с подлежащим на первом месте местоимение стоит сразу после глагола, <em>Ich sehe ihn.</em> (при подлежащем-местоимении и другом порядке слов оно следует за подлежащим: <em>Morgen sehe ich ihn.</em>; при существительном-подлежащем возможно и «Morgen sieht ihn mein Bruder»). Ещё важнее род. Русский <em>его</em> подходит и для «он», и для «оно», а в немецком надо выбирать между <em>ihn</em> и <em>es</em> по <b>немецкому</b> слову, и не всегда род совпадает с русским. Русское «ребёнок» мужского рода, но <em>das Kind</em> среднего: <em>Ich sehe es</em>, а не «ihn». Русское «письмо» среднего рода, но <em>der Brief</em> мужского: <em>Ich lese ihn</em>. Поэтому род надо учить вместе с артиклем: в русском артикля нет и подсказать нечему."
      },
      {
        trap: "<em>Sie</em> может значить «она», «они», «её», «их» или «Вас»: это видно по глаголу и по контексту (<em>Ich sehe sie</em> само по себе неоднозначно). Во множественном числе род не различается: <em>Ich sehe die Brüder → Ich sehe sie</em> = «Я вижу братьев → Я вижу их». Внутри предложения заглавная буква означает вежливое обращение: <em>Ich kenne Sie</em>. В начале предложения заглавная есть всегда, поэтому решают контекст и форма глагола (<em>Sie kommt</em> = она приходит, <em>Sie kommen</em> = они приходят или Вы приходите). И не смешивай <em>ihn</em> (Akkusativ) с <em>ihm</em> (Dativ): <em>Ich sehe ihm</em> неверно, потому что <em>sehen</em> требует винительного падежа."
      },
      {
        tip: "Прежде чем писать местоимение, произнеси немецкое слово с артиклем: <em>der → ihn</em>, <em>die → sie</em>, <em>das → es</em>, <em>die</em> (мн. число) <em>→ sie</em>. Для человека местоимение то же, что для вещи того же рода."
      }
    ],
    grammar: {
      title: "Местоимения в винительном падеже",
      note: "Заменяют уже известное прямое дополнение. Род и число определяются немецким существительным: <b>der → ihn</b>, <b>die → sie</b>, <b>das → es</b>.",
      table: {
        head: ["именительный", "винительный", "пример"],
        rows: [
          ["ich", "mich", "Er sieht mich."],
          ["du", "dich", "Ich kenne dich."],
          ["er", "ihn", "Wir sehen ihn."],
          ["sie", "sie", "Ich treffe sie."],
          ["es", "es", "Ich nehme es."],
          ["wir", "uns", "Sie laden uns ein."],
          ["ihr", "euch", "Ich besuche euch."],
          ["sie, Sie", "sie, Sie", "Wir kennen Sie."]
        ]
      },
      examples: [
        { tr: "Я хорошо его знаю.", note: "ihn для существительного мужского рода (der Bruder)" },
        { tr: "Завтра мы с ней встречаемся.", note: "sie: например, die Kollegin" },
        { tr: "Он меня не видит.", note: "mich: винительный падеж от ich" },
        { tr: "Вечером я тебе позвоню.", note: "dich; anrufen отделяемый, an уходит в конец" },
        { tr: "Ребёнок болен. Сегодня я его навещу.", note: "es для das Kind, средний род" },
        { tr: "Нас приглашают на праздник.", note: "uns; einladen отделяемый, ein уходит в конец" }
      ]
    },
    vocab: [
      "брат",
      "сестра",
      "сосед",
      "коллега (женщина)",
      "начальник",
      "ребёнок",
      "ключ",
      "газета",
      "знать (кого-то)",
      "видеть",
      "встречать, встречаться",
      "приглашать"
    ],
    exercises: [
      {
        q: "Ты говоришь о своём брате: «Я часто его вижу.» Какое предложение верно?",
        opts: ["Ich sehe er oft.", "Ich sehe ihn oft.", "Ich sehe ihm oft."],
        why: "<b>Ihn</b>: <i>sehen</i> требует винительного падежа, а для <i>der Bruder</i> местоимение — <i>ihn</i>. <i>Er</i> — именительный, <i>ihm</i> — дательный."
      },
      {
        q: "Вставь: «Das Kind ist krank. Ich besuche ___ heute.»",
        opts: ["ihn", "sie", "es"],
        why: "<i>Das Kind</i> среднего рода, поэтому <b>es</b>. Род определяется немецким словом, а не полом человека (по-русски «ребёнок» мужского рода, но по-немецки не <i>ihn</i>)."
      },
      {
        q: "Какие предложения верны? (несколько)",
        opts: [
          "Ich sehe dich morgen.",
          "Wir laden sie zur Party ein.",
          "Er kennt mich gut.",
          "Ich treffe ihm heute."
        ],
        why: "В первых трёх стоит правильное местоимение в винительном падеже. <i>Ihm</i> — дательный, а <i>treffen</i> требует винительного: <i>Ich treffe ihn heute.</i>"
      },
      {
        q: "Вставь: «Das ist mein Bruder. Ich kenne ___ sehr gut.» (er, винительный)",
        hint: "местоимение в винительном падеже",
        why: "<b>Ihn</b>: <i>kennen</i> требует винительного падежа, а <i>der Bruder</i> мужского рода."
      },
      {
        q: "Вставь: «Wo ist Lisa? Ich sehe ___ nicht.» (Lisa)",
        hint: "местоимение в винительном падеже",
        why: "<b>Sie</b>: винительный падеж от <i>sie</i> (она) совпадает с именительным."
      },
      {
        q: "Дополни предложение (второй пропуск: ich, винительный).",
        tr: "Моя коллега приятная. Я часто с ней встречаюсь, и иногда она приглашает меня.",
        why: "<i>Sie</i> — винительный падеж для <i>die Kollegin</i>, <i>mich</i> — винительный от <i>ich</i>. <i>Einladen</i> отделяемый: <i>ein</i> уходит в конец."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Сегодня я встречаюсь с ней в кафе.",
        why: "Глагол остаётся на втором месте, а местоимение <i>sie</i> идёт за подлежащим <i>ich</i> в нейтральном порядке. Подойдут и <i>Ich treffe sie heute im Café</i>, и <i>Im Café treffe ich sie heute</i>. Местоимение-дополнение можно поставить и на первое место для контраста или выделения: <i>Sie treffe ich heute im Café</i> тоже верно, глагол всё равно на втором месте."
      },
      {
        q: "Переведи (ты говоришь о своём брате): «Завтра я его увижу.»",
        why: "<i>Ich sehe ihn morgen</i>: местоимение стоит после глагола. Если впереди <i>morgen</i>, глагол остаётся на втором месте, а подлежащее идёт за ним (<i>Morgen sehe ich ihn</i>)."
      },
      {
        tr: "Ты знаешь моего брата? Я вижу его каждый день, и он часто меня навещает.",
        why: "В <i>ihn</i> и <i>sehe</i> буква <b>h</b> не читается, а предшествующая гласная долгая; в <i>besucht</i> ударение падает на <i>-sucht</i>, а <b>ch</b> после <b>u</b> читается как [x], почти как русское «х»."
      },
      {
        tr: "Моя коллега приятная. Я часто с ней встречаюсь, и иногда она приглашает меня.",
        why: "В <i>sie</i> буква <b>s</b> звонкая [z], а <b>ie</b> — долгое «и»; в <i>manchmal</i> <b>ch</b> после <b>n</b> читается [ç], мягкий шипящий звук, которого в русском нет."
      }
    ]
  },
  "lesson:a2-u03-l2": {
    theme: "Помощь и вкусы",
    title: "Я помогаю тебе, мне нравится",
    objectives: [
      "использовать mir, dir, ihm, ihr, uns, euch, ihnen",
      "узнавать глаголы с дательным падежом: helfen, gefallen, gehören, danken",
      "сказать, что вещь нравится или принадлежит кому-то"
    ],
    theory: [
      {
        h: "Дательный падеж (Dativ) с местоимениями и некоторыми глаголами",
        p: "Дательный падеж отвечает на вопрос <em>кому?</em>. Местоимения: <em>mir, dir, ihm, ihr, ihm, uns, euch, ihnen</em> (вежливая форма: <em>Ihnen</em>). Некоторые глаголы требуют дательного падежа для дополнения: <em>helfen</em> (<em>Ich helfe dir</em>), <em>danken</em> (<em>Ich danke dir</em>), <em>antworten</em> (<em>Er antwortet mir</em>), <em>gehören</em> (<em>Das Handy gehört mir</em>) и <em>gefallen</em> (<em>Die Jacke gefällt mir</em>). С <em>gefallen</em> нравящаяся вещь — подлежащее, а человек стоит в дательном падеже: если вещь во множественном числе, глагол согласуется с ней (<em>Die Schuhe gefallen mir</em>)."
      },
      {
        contrast: "Для русскоговорящего дательный падеж знаком: «помогать кому», «отвечать кому», «принадлежать кому», «нравиться кому» тоже требуют дательного. Структура <em>gefallen</em> совпадает с русским «нравиться»: <em>Мне нравится куртка</em> и <em>Die Jacke gefällt mir</em> построены одинаково, вещь — подлежащее, человек — в дательном (<em>мне</em>, <em>mir</em>). Ловушка в другом. Русское «благодарить» требует винительного («благодарю тебя»), а немецкое <em>danken</em> — дательного: <em>Ich danke dir</em>. Так же русское «звонить» требует дательного («звоню тебе»), а немецкое <em>anrufen</em> — винительного: <em>Ich rufe dich an</em>. Не переноси падеж из русского, учи глагол вместе с падежом."
      },
      {
        trap: "С этими глаголами винительный падеж — ошибка: <em>Ich helfe dich</em> и <em>Ich danke ihn</em> неверны. Осторожно и с <em>ihr</em>: как именительный падеж оно значит «вы» (<em>Ihr helft mir</em>), как дательный — «ей» (<em>Ich helfe ihr</em>). Какое из двух перед тобой, подсказывают глагол и падеж. <em>Ihm</em> подходит и для <em>er</em>, и для <em>es</em>: <em>Ich helfe dem Kind → Ich helfe ihm</em> (по-русски тоже «ему», но по-немецки род берётся от <em>das Kind</em>)."
      },
      {
        tip: "Учи эти глаголы сразу с дательным падежом: <em>helfen + Dativ</em>, <em>gefallen + Dativ</em>, <em>gehören + Dativ</em>, <em>danken + Dativ</em>. Если глагол из этого списка, местоимение будет <em>mir, dir, ihm, ihr, uns, euch, ihnen</em>."
      }
    ],
    grammar: {
      title: "Местоимения в дательном падеже и глаголы с дательным",
      note: "Дательный падеж — падеж человека, который получает что-то или помощь, которому что-то нравится или принадлежит, в зависимости от глагола. <b>helfen, danken, antworten, gehören, gefallen</b> требуют дательного падежа.",
      table: {
        head: ["именительный", "дательный", "пример"],
        rows: [
          ["ich", "mir", "Das gehört mir."],
          ["du", "dir", "Ich helfe dir."],
          ["er", "ihm", "Wir danken ihm."],
          ["sie", "ihr", "Das Buch gefällt ihr."],
          ["es", "ihm", "Ich helfe ihm."],
          ["wir", "uns", "Er hilft uns."],
          ["ihr", "euch", "Ich danke euch."],
          ["sie", "ihnen", "Ich antworte ihnen."],
          ["Sie", "Ihnen", "Ich danke Ihnen."]
        ]
      },
      examples: [
        { tr: "Я охотно тебе помогу.", note: "helfen + Dativ: dir" },
        { tr: "Этот телефон мой.", note: "gehören + Dativ: mir" },
        { tr: "Мне очень нравится эта куртка.", note: "gefallen: вещь — подлежащее, человек — в дательном падеже" },
        { tr: "Мы благодарим его за подарок.", note: "danken + Dativ: ihm (по-русски «благодарить» с винительным)" },
        { tr: "Он мне не отвечает.", note: "antworten + Dativ: mir" },
        { tr: "Моей сестре нужна помощь. Я ей помогаю.", note: "helfen + Dativ: ihr" }
      ]
    },
    vocab: [
      "подарок",
      "помощь",
      "рюкзак",
      "мобильный телефон",
      "куртка",
      "книга",
      "помогать",
      "нравиться",
      "принадлежать",
      "благодарить",
      "отвечать",
      "охотно"
    ],
    exercises: [
      {
        q: "Ты говоришь о своём брате: «Я ему помогаю.» Какое предложение верно?",
        opts: ["Ich helfe ihn.", "Ich helfe ihm.", "Ich helfe er."],
        why: "<b>Ihm</b>: <i>helfen</i> требует дательного падежа (как и русское «помогать кому»). <i>Ihn</i> — винительный."
      },
      {
        q: "Как сказать «Мне нравится куртка»?",
        opts: ["Die Jacke gefällt mich.", "Die Jacke gefällt mir.", "Ich gefalle die Jacke."],
        why: "Вещь — подлежащее (<i>die Jacke</i>), человек стоит в дательном падеже (<i>mir</i>), как в русском «мне нравится»."
      },
      {
        q: "Какие глаголы требуют дательного падежа? (несколько)",
        opts: ["helfen", "gehören", "sehen", "danken"],
        why: "<i>Helfen</i>, <i>gehören</i> и <i>danken</i> требуют дательного падежа. <i>Sehen</i> требует винительного: <i>Ich sehe ihn.</i>"
      },
      {
        q: "Вставь: «Das ist mein Handy. Es gehört ___.» (ich, дательный)",
        hint: "местоимение в дательном падеже",
        why: "<b>Mir</b>: <i>gehören</i> требует дательного падежа."
      },
      {
        q: "Вставь: «Meine Schwester braucht Hilfe. Ich helfe ___ gern.» (sie: сестра)",
        hint: "местоимение в дательном падеже",
        why: "<b>Ihr</b>: дательный падеж от <i>sie</i> в единственном числе. <i>Helfen</i> требует дательного."
      },
      {
        q: "Дополни предложение.",
        tr: "Спасибо, Анна! Я благодарю тебя за твою помощь.",
        why: "<i>Ich danke dir</i>: <i>danken</i> требует дательного падежа, значит <b>dir</b>, а не <i>dich</i> (по-русски «благодарить» с винительным, не переноси это в немецкий)."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Куртка мне очень нравится.",
        why: "Вещь как подлежащее: <i>Die Jacke gefällt mir sehr</i>. Подойдёт и <i>Mir gefällt die Jacke sehr</i>, с дательным падежом в начале."
      },
      {
        q: "Переведи (другу): «Я охотно тебе помогу.»",
        why: "<i>Ich helfe dir gern</i>: <i>helfen</i> требует дательного падежа (<i>dir</i>). Допустимы и варианты с <i>gerne</i> и с <i>gern</i> в начале."
      },
      {
        tr: "Можешь мне помочь, пожалуйста? Я тебя благодарю, это очень мило с твоей стороны.",
        why: "В <i>helfen</i> буква <b>e</b> краткая; в <i>danke</i> буква <b>n</b> перед <b>k</b> читается носовым заднеязычным [ŋ] (язык поднят к мягкому нёбу, как у русского «н» перед «к» в слове «банк»), а <b>a</b> краткая."
      },
      {
        tr: "Рюкзак мой, и куртка мне очень нравится.",
        why: "В <i>gehört</i> ударение падает на <i>-hört</i>, где <b>ö</b> долгая ([øː]), звука, как в русском, нет; в <i>Rucksack</i> обе гласные краткие: <i>Ruck</i> + <i>Sack</i>, а <b>ck</b> показывает, что предыдущая гласная краткая."
      }
    ]
  },
  "lesson:a2-u03-l3": {
    theme: "Подарки и одолжения",
    title: "Я даю его ему",
    objectives: [
      "использовать дательный и винительный падежи в одном предложении",
      "ставить в обычном порядке два существительных, местоимение и существительное, два местоимения",
      "использовать geben, schenken, zeigen, schicken, leihen, erklären"
    ],
    theory: [
      {
        h: "Два дополнения: дательный и винительный падежи",
        p: "С глаголами вроде <em>geben, schenken, zeigen, schicken, leihen, erklären</em> есть два дополнения: человек (Dativ) и вещь (Akkusativ). Обычный порядок в нейтральном предложении такой. С <b>двумя существительными</b> дательный стоит перед винительным: <em>Ich schenke meiner Schwester ein Buch.</em> С <b>местоимением и существительным</b> местоимение идёт первым, в каком бы падеже оно ни было: <em>Ich gebe ihm das Buch. Ich gebe es meinem Bruder.</em> С <b>двумя местоимениями</b> винительный стоит перед дательным: <em>Ich gebe es ihm.</em> Это обычный порядок, а не абсолютное правило: существительное или ударное местоимение можно вынести на первое место для выделения (<em>Das gebe ich ihm</em>), но безударное <em>es</em> не стоит первым как дополнение: нельзя <s>Es gebe ich ihm</s>."
      },
      {
        contrast: "В русском порядок слов свободный: «я даю ему книгу» и «я даю книгу ему» оба правильны, а два местоимения можно поставить как угодно («даю его ему», «даю ему его»). В немецком порядок строже, и с двумя местоимениями нейтральный порядок обычно один: сначала вещь (<em>es</em>, <em>ihn</em>, <em>sie</em> в винительном), потом человек (<em>mir</em>, <em>dir</em>, <em>ihm</em> в дательном): <em>Ich gebe es ihm</em>, <em>Ich gebe es dir</em>. Падежи при этом русскому понятны: вещь в винительном, человек в дательном, как «даю (что) кому». Если переводишь по частям, расставь по немецкому правилу: сначала «его» (<em>es</em>), затем «тебе» или «ему» (<em>dir</em> или <em>ihm</em>)."
      },
      {
        trap: "В обычном порядке <em>Ich gebe ihm es</em> звучит неверно: с двумя местоимениями сначала винительный, <em>Ich gebe es ihm</em>. Выбирай местоимение по немецкому слову: <em>das Foto → es</em>, <em>der Brief → ihn</em> (по-русски «письмо» среднего рода, не обманись), <em>die Postkarte → sie</em>. С существительным мужского рода два местоимения выглядят по-разному: <em>Ich gebe ihn ihm</em> (первое — винительный, второе — дательный)."
      },
      {
        tip: "Сначала найди вещь и поставь её местоимение (<em>es, ihn, sie</em>) сразу после глагола, потом добавь человека (<em>mir, dir, ihm, ihr</em>). С существительными, наоборот, начни с человека: <em>Ich zeige meiner Mutter das Foto.</em>"
      }
    ],
    grammar: {
      title: "Порядок дательного и винительного падежей",
      note: "В нейтральном предложении: два существительных, <b>сначала дательный</b>; местоимение и существительное, <b>сначала местоимение</b>; два местоимения, <b>сначала винительный</b>.",
      table: {
        head: ["дополнения", "обычный порядок", "пример"],
        rows: [
          ["два существительных", "дательный, винительный", "Ich schenke meiner Schwester ein Buch."],
          ["местоимение + существительное", "местоимение первым", "Ich gebe ihm das Buch."],
          ["существительное + местоимение", "местоимение первым", "Ich gebe es meinem Bruder."],
          ["два местоимения", "винительный, дательный", "Ich gebe es ihm."]
        ]
      },
      examples: [
        { tr: "Я даю его ему.", note: "два местоимения: es (винительный) перед ihm (дательный)" },
        { tr: "Я покажу тебе фото.", note: "местоимение в дательном перед существительным" },
        { tr: "Я дарю сестре книгу.", note: "два существительных: дательный перед винительным" },
        { tr: "Завтра он мне его пришлёт.", note: "es mir: винительный перед дательным" },
        { tr: "Мы одолжим ему велосипед.", note: "местоимение в дательном перед существительным" },
        { tr: "Я объясню тебе это потом.", note: "es dir: винительный перед дательным" }
      ]
    },
    vocab: [
      "фото",
      "письмо",
      "посылка",
      "деньги",
      "открытка",
      "велосипед",
      "давать",
      "дарить",
      "показывать",
      "посылать",
      "одалживать",
      "объяснять"
    ],
    exercises: [
      {
        q: "Ты говоришь: «Я даю её ему» (книгу, моему брату). Какое предложение в обычном порядке?",
        opts: ["Ich gebe ihm es.", "Ich gebe es ihm.", "Ich gebe ihm ihn."],
        why: "С двумя местоимениями винительный падеж стоит перед дательным: <i>es ihm</i>. <i>Das Buch</i> среднего рода, поэтому <i>es</i>."
      },
      {
        q: "Какое предложение имеет нейтральный порядок с двумя существительными?",
        opts: [
          "Ich schenke ein Buch meiner Schwester.",
          "Ich schenke meiner Schwester ein Buch.",
          "Ich meiner Schwester schenke ein Buch."
        ],
        why: "С двумя существительными сначала дательный (человек), потом винительный (вещь). Первое предложение не ошибочно, но переносит человека в конец ради выделения, а нейтральным порядком не является. Третье нарушает правило второго места для глагола."
      },
      {
        q: "В каких предложениях обычный порядок? (несколько)",
        opts: [
          "Ich gebe es ihm.",
          "Ich zeige dir das Foto.",
          "Ich schicke dem Chef es.",
          "Ich schenke ihm einen Schlüssel."
        ],
        why: "Местоимение стоит перед существительным (<i>dir das Foto</i>, <i>ihm einen Schlüssel</i>), а с двумя местоимениями верно <i>es ihm</i>. В «Ich schicke dem Chef es» существительное стоит перед местоимением: обычный порядок — <i>Ich schicke es dem Chef</i>."
      },
      {
        q: "Вставь: «Wo ist das Foto? Ich zeige ___ dir gleich.» (das Foto)",
        hint: "местоимение в винительном падеже",
        why: "<b>Es</b>: <i>das Foto</i> среднего рода, а винительный <i>es</i> стоит перед дательным <i>dir</i>."
      },
      {
        q: "Вставь: «Der Schlüssel gehört Paul. Ich gebe ihn ___ heute.» (Paul: er)",
        hint: "местоимение в дательном падеже",
        why: "<b>Ihm</b>: дательный падеж от <i>er</i>. Винительный <i>ihn</i> (вещь, <i>der Schlüssel</i>) стоит первым."
      },
      {
        q: "Дополни предложение (второй пропуск: du, дательный).",
        tr: "Письмо готово. Завтра я тебе его отправлю.",
        why: "<i>Der Brief</i> мужского рода (по-русски «письмо» среднего, не перенеси род): <b>ihn</b> (винительный) стоит перед <b>dir</b> (дательный). В русском порядок свободный, а в немецком он закреплён."
      },
      {
        q: "Сопоставь каждое предложение с его переводом.",
        pairs: ["Я даю её (книгу) ему.", "Я даю ему книгу.", "Я даю её (книгу) моему брату.", "Я даю её (книгу) тебе."]
      },
      {
        q: "Переведи: «Завтра я дам тебе её.» (книгу: используй местоимение es)",
        why: "<i>Ich gebe es dir morgen</i>: сначала винительный <i>es</i>, потом дательный <i>dir</i>. Если впереди <i>morgen</i>, глагол остаётся на втором месте: <i>Morgen gebe ich es dir</i>."
      },
      {
        tr: "Я нашёл твою фотографию. Сейчас я её тебе покажу, а завтра отправлю твоей сестре.",
        why: "В <i>zeigen</i> буква <b>z</b> читается [ts], а <b>ei</b> звучит [aɪ]; в <i>gleich</i> конечная <b>ch</b> после <b>ei</b> читается [ç], мягко, как шёпот, а не русское «х»."
      },
      {
        tr: "Ключ принадлежит моему брату. Завтра я ему его отдам.",
        why: "В <i>Schlüssel</i> <b>sch</b> читается [ʃ] (как «ш»), а <b>ü</b> краткая, в русском такого звука нет; в <i>ihn</i> и <i>ihm</i> буква <b>h</b> не читается, а <b>i</b> долгая."
      }
    ]
  },
  "lesson:a2-u03-l4": {
    theme: "Указания и советы",
    title: "Скажи-ка! Позвони мне!",
    objectives: [
      "образовывать повелительное наклонение с du и с ihr",
      "запомнить глаголы с изменением основы и sein",
      "использовать mal и doch, чтобы изменить тон просьбы"
    ],
    theory: [
      {
        h: "Повелительное наклонение с du и с ihr",
        p: "Чтобы попросить кого-то, кому говоришь <em>ты</em>, что-то сделать, берут <b>основу глагола</b> без <em>du</em>: <em>Komm! Ruf mich an! Mach das Fenster zu!</em> У слабых глаголов, основа которых оканчивается на <em>-t</em> или <em>-d</em>, обычно добавляется <b>-e</b>: <em>Warte! Arbeite! Antworte!</em> Сильные глаголы с чередованием <em>e → i/ie</em> берут изменённую основу и не имеют <em>-e</em>: <em>Nimm! Lies! Gib! Sprich!</em> Без умлаута: <em>Fahr!</em>, а не <em>Fähr!</em> <em>Sein</em> неправильный: <em>Sei!</em> Для нескольких человек (<em>ihr</em>) повелительное совпадает с формой <em>ihr</em> без местоимения: <em>Kommt! Wartet! Ruft an!</em> У отделяемого глагола приставка уходит в конец: <em>Ruf mich an!</em>"
      },
      {
        h: "mal и doch: маленькие слова, меняющие тон",
        p: "<em>Mal</em> и <em>doch</em> — <b>модальные частицы</b>: грамматику они не меняют, зато меняют, <b>как звучит</b> предложение. <em>Komm mal her!</em> мягче, чем <em>Komm her!</em>, примерно «ну-ка, подойди на минутку». <em>Ruf mich doch an!</em> — дружеское приглашение или настойчивость: «позвони мне же», «да позвони ты мне». Они стоят в средней части предложения, обычно после местоимения: <em>Ruf mich doch mal an!</em> Постоянного перевода у них нет."
      },
      {
        contrast: "Повелительное наклонение в русском устроено похоже: основа плюс окончание (<em>читай, жди, иди</em>), а для нескольких людей и для вежливого «Вы» — <em>-те</em> (<em>читайте</em>). В немецком форма для нескольких людей (<em>ihr</em>) и вежливая форма (<em>Sie</em>) разные: <em>Kommt!</em> и <em>Kommen Sie!</em>. В русском порядок свободный («позвони мне» и «мне позвони» оба возможны), а в немецком обычный порядок такой: <em>Ruf mich an! Sag es mir! Hilf mir!</em> Следи и за падежом: русское «звонить» требует дательного («позвони мне»), а <em>anrufen</em> винительного (<em>mich</em>), тогда как <em>helfen</em> по-немецки, как и по-русски, берёт дательный. Отрицательное повелительное в русском часто берёт несовершенный вид («не приходи»), но возможен и совершенный («не опоздай!»): выбор зависит от контекста. В немецком же просто <em>nicht</em>: <em>Komm nicht zu spät!</em> Вида в немецком нет. Чередования бывают и в русском (<em>лечь</em> → <em>ляг</em>), но немецкое <em>e → i/ie</em> (<em>nimm, lies</em>) нужно выучить отдельно для каждого сильного глагола. Модальным частицам <em>mal</em> и <em>doch</em> близки русские «-ка», «же», «ну», «давай»: <em>Иди-ка сюда! Позвони же мне!</em> Но однозначного соответствия нет, смысл передаёт интонация."
      },
      {
        trap: "Не добавляй <em>-st</em>: <em>Kommst!</em> не повелительное наклонение. С сильными глаголами с <em>e → i/ie</em> нельзя говорить <em>Lese!</em>, а нужно <em>Lies!</em>, и не <em>Nehm!</em>, а <em>Nimm!</em> С <em>sein</em> форма такая: <em>Sei vorsichtig!</em> Не думай, что <em>mal</em> и <em>doch</em> пустые слова: без них предложение остаётся верным, но звучит суше. Оттенок зависит от интонации и ситуации: <em>doch</em> может прозвучать и как дружеский совет, и как настойчивое требование."
      },
      {
        tip: "Когда даёшь другу приказ или совет, с правильным глаголом: возьми инфинитив, отбрось <em>-en</em>, добавь <em>-e</em>, если основа оканчивается на <em>-t</em> или <em>-d</em>, и поставь <em>mal</em> (смягчить просьбу) или <em>doch</em> (дружеское приглашение, при другой интонации настойчивость): <em>Warte mal! Komm doch mit!</em> Глаголы с изменением гласной и <em>sein</em> — исключения: <em>Nimm! Lies! Sei!</em>"
      }
    ],
    grammar: {
      title: "Повелительное наклонение с du и ihr; mal и doch",
      note: "С <b>du</b> основа без местоимения (<i>Komm!</i>), с <b>ihr</b> форма ihr (<i>Kommt!</i>). <b>mal</b> обычно смягчает просьбу, а <b>doch</b> зависит от контекста и интонации: это может быть дружеское приглашение, но может быть и настойчивость или раздражение.",
      table: {
        head: ["инфинитив", "du", "ihr"],
        rows: [
          ["kommen", "Komm!", "Kommt!"],
          ["warten", "Warte!", "Wartet!"],
          ["anrufen", "Ruf an!", "Ruft an!"],
          ["nehmen", "Nimm!", "Nehmt!"],
          ["lesen", "Lies!", "Lest!"],
          ["sein", "Sei!", "Seid!"]
        ]
      },
      examples: [
        { tr: "Подойди-ка сюда!", note: "mal делает просьбу легче" },
        { tr: "Подожди минутку!", note: "основа на -t: добавляется -e" },
        { tr: "Да позвони мне!", note: "doch: дружеское приглашение; an в конце" },
        { tr: "Сделай перерыв!", note: "machen: основа Mach, без -en" },
        { tr: "Скажи-ка, у тебя есть время?", note: "Sag mal: так в разговорной речи начинают вопрос" },
        { tr: "Будьте осторожны, пожалуйста!", note: "ihr: форма sein, Seid" }
      ]
    },
    vocab: [
      "совет",
      "идея",
      "момент",
      "перерыв",
      "звонить (по телефону)",
      "ждать",
      "брать",
      "читать",
      "mal (модальная частица)",
      "doch (модальная частица)",
      "осторожный",
      "пожалуйста"
    ],
    exercises: [
      {
        q: "Ты говоришь другу: «Подожди минутку!» Какое предложение верно?",
        opts: ["Warte einen Moment!", "Wartest einen Moment!", "Warten einen Moment!"],
        why: "С <i>du</i> повелительное наклонение — основа без местоимения; основа оканчивается на <i>-t</i>, поэтому добавляется <b>-e</b>: <i>Warte!</i>"
      },
      {
        q: "Ты говоришь другу: «Прочитай это!» (lesen)",
        opts: ["Lese das!", "Lies das!", "Les das!"],
        why: "<i>Lesen</i> — сильный глагол с чередованием <i>e → ie</i>: в повелительном меняется основа (<b>Lies!</b>), а <i>-e</i> нет."
      },
      {
        q: "Вставь: «___ bitte einen Moment, Kinder!» (warten, ihr)",
        hint: "warten, повелительное ihr",
        why: "Повелительное наклонение с <i>ihr</i> совпадает с формой <i>ihr</i> без местоимения: <b>Wartet!</b>"
      },
      {
        q: "Вставь: «Ruf mich doch ___!» (anrufen: позвони мне)",
        hint: "приставка отделяемого глагола",
        why: "<i>Anrufen</i> отделяемый: приставка <b>an</b> уходит в конец, а глагол остаётся на первом месте."
      },
      {
        q: "Вставь: «___ vorsichtig!» (sein, du)",
        hint: "sein, повелительное du",
        why: "<b>Sei</b>: повелительное от <i>sein</i> неправильное (<i>sei, seid</i>)."
      },
      {
        q: "Дополни предложение (подойдут и doch, и mal).",
        tr: "Ты устал? Тогда сделай перерыв!",
        why: "<b>Mach</b>: основа от <i>machen</i> — <i>mach-</i>, без <i>-en</i> и без <i>du</i>. Подойдут <i>doch</i> (дружеское приглашение) и <i>mal</i> (более лёгкий тон)."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Давай, позвони мне!",
        why: "Глагол открывает предложение, местоимение идёт за ним, частицы <i>doch mal</i> стоят перед приставкой <i>an</i> в конце."
      },
      {
        q: "Переведи (другу, используй doch): «Позвони мне!»",
        why: "<i>Ruf mich doch an!</i>: повелительное без <i>du</i>, местоимение после глагола, приставка <i>an</i> в конце; <i>doch</i> придаёт фразе оттенок приглашения (по интонации может быть и настойчивым). Подойдёт и вариант с добавленным <i>mal</i>."
      },
      {
        tr: "Скажи-ка, завтра у тебя есть время? Тогда позвони мне, и мы вместе пойдём поесть.",
        why: "В <i>Sag</i> конечная <b>g</b> читается обычно как [k], то есть оглушается, как в русском; в <i>zusammen</i> <b>z</b> читается [ts], а <b>s</b> в слоге <i>-sam-</i> перед гласной звонкая [z]."
      },
      {
        tr: "Давай, заходи и найди минутку!",
        why: "В <i>vorbei</i> буква <b>v</b> читается [f]; в <i>Moment</i> ударение падает на второй слог."
      }
    ]
  },
  "lesson:a2-u03-test": {
    theme: "Проверка",
    title: "Проверка по третьему разделу",
    objectives: [
      "проверить местоимения в винительном и дательном падеже, глаголы с дательным и порядок дополнений"
    ],
    theory: [
      {
        p: "Десять вопросов о местоимениях в винительном и дательном падеже, о глаголах с дательным и о порядке дополнений. Чтобы пройти, нужно набрать 70%. Не перечитывай уроки, пока отвечаешь: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        q: "Вставь: «Wo ist Anna? Ich sehe ___ nicht.» (sie: Анна)",
        hint: "местоимение в винительном падеже",
        why: "<b>Sie</b>: <i>sehen</i> требует винительного падежа, а у <i>sie</i> (она) он совпадает с именительным."
      },
      {
        q: "Вставь: «Du brauchst Hilfe? Ich helfe ___ gern.» (du)",
        hint: "местоимение в дательном падеже",
        why: "<b>Dir</b>: <i>helfen</i> требует дательного падежа."
      },
      {
        q: "Вставь: «Das Handy gehört ___.» (ich)",
        hint: "местоимение в дательном падеже",
        why: "<b>Mir</b>: <i>gehören</i> требует дательного падежа."
      },
      {
        q: "Вставь: «Ich habe das Buch. Ich gebe es ___ gleich.» (mein Bruder: er)",
        hint: "местоимение в дательном падеже",
        why: "<b>Ihm</b>: с двумя местоимениями сначала идёт винительный (<i>es</i>), потом дательный (<i>ihm</i>)."
      },
      {
        q: "Вставь: «Ihr helft uns oft. Wir danken ___ sehr.» (ihr)",
        hint: "местоимение в дательном падеже",
        why: "<b>Euch</b>: <i>danken</i> требует дательного падежа (по-русски «благодарить» с винительным, не переноси его), а дательный от <i>ihr</i> — <i>euch</i>."
      },
      {
        q: "Как сказать «Мне очень нравится эта идея»?",
        opts: ["Die Idee gefällt mich sehr.", "Die Idee gefällt mir sehr.", "Ich gefalle die Idee sehr."],
        why: "Вещь — подлежащее (<i>die Idee</i>), а человек стоит в дательном падеже (<i>mir</i>)."
      },
      {
        q: "Ты говоришь: «Я покажу тебе её» (книгу). Какое предложение в обычном порядке?",
        opts: ["Ich zeige es dir.", "Ich zeige dir es.", "Ich zeige du es."],
        why: "С двумя местоимениями винительный (<i>es</i>) стоит перед дательным (<i>dir</i>)."
      },
      {
        q: "Переведи: «Завтра я дам ему книгу.» (определённую, уже известную книгу)",
        why: "<i>Ich gebe ihm das Buch morgen</i>: местоимение в дательном <i>ihm</i> стоит перед существительным <i>das Buch</i>. Подойдут и <i>Morgen gebe ich ihm das Buch</i>, и <i>Ich gebe ihm morgen das Buch</i>."
      },
      {
        tr: "У моего брата день рождения. Я дарю ему книгу и завтра ему её отдам.",
        why: "В <i>Geburtstag</i> ударение падает на <i>-burts-</i> (<i>ge-</i> безударное), а конечная <b>g</b> читается обычно как [k]."
      },
      {
        tr: "Моей коллеге нужна помощь. Я охотно ей помогаю и завтра ей позвоню.",
        why: "В <i>braucht</i> <b>au</b> звучит [aʊ], а <b>ch</b> после неё читается [x], как русское «х»; в <i>sie</i> <b>s</b> звонкая [z]."
      }
    ]
  },
  "unit:a2-u04": {
    title: "Здоровье",
    grammarNote: "mir tut ... weh · bei и zu с дательным · выражения времени (am, um, seit, vor) · Konjunktiv II для совета (du solltest, ich würde) · возвратные глаголы · dass · deshalb"
  },
  "lesson:a2-u04-l1": {
    theme: "Боль и симптомы",
    title: "У меня болит голова",
    objectives: [
      "сказать, где болит, с человеком в дательном падеже: mir, dir, ihm, ihr, uns, euch, ihnen",
      "согласовать tut или tun с частью тела, которая является подлежащим",
      "называть части тела с артиклем и множественным числом"
    ],
    theory: [
      {
        h: "Человек в дательном падеже, часть тела в именительном",
        p: "Чтобы сказать, что часть тела болит, по-немецки используют <em>wehtun</em>. <b>Человек</b> стоит в <b>дательном падеже</b> (<em>mir, dir, ihm, ihr, uns, euch, ihnen</em>), а <b>часть тела</b> — <b>подлежащее</b>, поэтому глагол согласуется с ней: <em>Mir tut der Kopf weh</em> (единственное число, <em>tut</em>), <em>Mir tun die Füße weh</em> (множественное, <em>tun</em>). <em>Weh</em> уходит в конец предложения, потому что <em>wehtun</em> — отделяемый глагол. С существительным человек получает дательный падеж этого существительного: <em>Meiner Schwester tut der Rücken weh.</em> Порядок можно поменять, смысл останется: <em>Der Kopf tut mir weh.</em> Чтобы спросить: <em>Wo tut es dir weh?</em> или <em>Was tut dir weh?</em>"
      },
      {
        contrast: "Русская конструкция очень похожа: «У меня болит голова», «У меня болят ноги». Глагол согласуется с частью тела (<em>болит / болят</em>), как и <em>tut / tun</em>, и человек не подлежащее. Различие в падеже и в форме: по-русски человек вводится предлогом «у» + родительный (<em>у меня</em>), а по-немецки это просто дательный падеж без предлога, <em>mir</em>. Не строй <em>Ich habe Kopf weh</em> по русскому «у меня» с глаголом «иметь»: <em>haben</em> здесь не нужен. Роды тоже расходятся: «голова» женского рода, а <em>der Kopf</em> мужского; «нога» женского, а <em>das Bein</em> среднего; «спина» женского, а <em>der Rücken</em> мужского; «шея» женского, а <em>der Hals</em> мужского. Для головной боли есть и <em>Ich habe Kopfschmerzen</em>, где подлежащее — человек (<em>ich</em>), тогда как в русском «у меня головная боль» подлежащее — «головная боль», а «у меня» указывает на того, кому она принадлежит. Осторожно с <em>der Hals</em>: это и шея, и горло."
      },
      {
        trap: "С <em>wehtun</em> человек не подлежащее: <em>Ich tut der Kopf weh</em> и <em>Mich tut der Kopf weh</em> неверны, нужно <em>mir</em>. И глагол согласуется не с человеком, а с частью тела: <em>Mir tun die Füße weh</em> (множественное число), а не <em>Mir tut die Füße weh</em>. Верно и <em>Mein Kopf tut weh</em>: притяжательное <em>mein</em> показывает, у кого болит, а подлежащее остаётся <em>Kopf</em>."
      },
      {
        tip: "Сначала найди часть тела и посмотри, единственное она или множественное: от этого зависит <em>tut</em> или <em>tun</em>. Потом добавь человека в дательном падеже. Множественное число названий частей тела учи вместе с артиклем: <em>der Fuß, die Füße</em>; <em>das Ohr, die Ohren</em>."
      }
    ],
    grammar: {
      title: "mir tut ... weh",
      note: "Человек в <b>дательном падеже</b>, часть тела — <b>подлежащее</b> и определяет <b>tut</b> (единственное число) или <b>tun</b> (множественное). <b>Weh</b> уходит в конец.",
      table: {
        head: ["лицо", "дательный", "пример"],
        rows: [
          ["ich", "mir", "Mir tut der Kopf weh."],
          ["du", "dir", "Dir tun die Füße weh."],
          ["er", "ihm", "Ihm tut der Bauch weh."],
          ["sie", "ihr", "Ihr tut der Rücken weh."],
          ["wir", "uns", "Uns tun die Beine weh."],
          ["ihr", "euch", "Euch tut der Hals weh."],
          ["sie, Sie", "ihnen, Ihnen", "Ihnen tun die Ohren weh."]
        ]
      },
      examples: [
        { tr: "У меня болит голова.", note: "mir: дательный падеж от ich; der Kopf — подлежащее" },
        { tr: "Где у тебя болит?", note: "es — общее подлежащее: Wo tut es dir weh?" },
        { tr: "У него болят зубы.", note: "ihm; die Zähne во множественном числе, поэтому tun" },
        { tr: "У моей сестры болит спина.", note: "дательный падеж и у существительного: meiner Schwester" },
        { tr: "У нас болят ноги.", note: "uns; das Bein, die Beine" },
        { tr: "У меня головная боль.", note: "альтернатива: подлежащее здесь ich, Kopfschmerzen во множественном числе" }
      ]
    },
    vocab: [
      "голова",
      "шея, горло",
      "живот",
      "спина",
      "нога",
      "ступня",
      "зуб",
      "ухо",
      "боль",
      "болеть",
      "больной",
      "усталый"
    ],
    exercises: [
      {
        q: "Как сказать «У меня болит голова»?",
        opts: ["Ich tut der Kopf weh.", "Mir tut der Kopf weh.", "Mich tut der Kopf weh."],
        why: "Человек стоит в дательном падеже: <b>mir</b>. <i>Der Kopf</i> — подлежащее, поэтому глагол <i>tut</i>. <i>Ich</i> — именительный, <i>mich</i> — винительный."
      },
      {
        q: "Как сказать «У меня болят ступни»?",
        opts: ["Mir tut die Füße weh.", "Mir tun die Füße weh.", "Mich tun die Füße weh."],
        why: "<i>Die Füße</i> во множественном числе и является подлежащим: глагол <b>tun</b>. Человек остаётся в дательном падеже, <i>mir</i>."
      },
      {
        q: "Вставь: «Mir ___ die Beine weh.» (делать, множественное число части тела)",
        hint: "tun, форма множественного числа",
        why: "<b>Tun</b>: подлежащее <i>die Beine</i> во множественном числе. С подлежащим в единственном числе было бы <i>tut</i>."
      },
      {
        q: "Вставь: «Anna ist krank. ___ tut der Hals weh.» (ей: дательный от sie)",
        hint: "местоимение в дательном падеже",
        why: "<b>Ihr</b>: дательный падеж от <i>sie</i> (она). <i>Der Hals</i> — подлежащее в единственном числе."
      },
      {
        q: "Дополни предложение.",
        tr: "Я устал. У меня болят ноги. А у Лизы? У неё болит спина.",
        why: "<i>Mir</i> для <i>ich</i> и <i>ihr</i> для <i>Lisa</i>: это дательные падежи. Глагол согласуется с частью тела: <i>tun</i> с <i>die Beine</i>, <i>tut</i> с <i>der Rücken</i>."
      },
      {
        q: "Сопоставь каждое предложение с его переводом.",
        pairs: [
          "У меня болит голова.",
          "У меня болят ступни.",
          "У неё болит живот.",
          "У него болят уши."
        ]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "У меня болят ступни.",
        why: "Глагол остаётся на втором месте. Подойдут и <i>Mir tun die Füße weh</i>, и <i>Die Füße tun mir weh</i>: меняется порядок, а не смысл."
      },
      {
        q: "Переведи с tun ... weh и дательным падежом: «У меня болит голова.»",
        why: "<i>Mir tut der Kopf weh</i> или <i>Der Kopf tut mir weh</i>. По-русски «голова» женского рода, а <i>der Kopf</i> мужского."
      },
      {
        tr: "Здравствуйте, доктор. У меня болит голова, и уши тоже болят.",
        why: "В <i>Kopf</i> буква <b>o</b> краткая, а <b>pf</b> — аффриката [pf], оба звука произносятся вместе; в <i>Ohren</i> буква <b>h</b> не читается, а <b>o</b> долгая."
      },
      {
        tr: "Я болен. У меня болит горло, и ноги тоже болят.",
        why: "В <i>Hals</i> начальная <b>h</b> — лёгкий выдох [h], а не русское «х»; в <i>weh</i> <b>w</b> читается [v], а <b>h</b> не читается; в <i>Beine</i> <b>ei</b> звучит [aɪ]."
      }
    ]
  },
  "lesson:a2-u04-l2": {
    theme: "У врача",
    title: "У врача",
    objectives: [
      "различать bei + Dativ (нахождение) и zu + Dativ (движение), чтобы сказать «у врача» и «к врачу»",
      "использовать слитные формы beim, zum, zur",
      "говорить, когда и как давно, с помощью am, um, seit и vor",
      "договариваться о приёме понятным образом"
    ],
    theory: [
      {
        h: "bei, чтобы быть у кого-то, zu, чтобы идти к нему",
        p: "Чтобы сказать, <b>где находишься</b> у человека, используют <b>bei + Dativ</b>: <em>Ich bin beim Arzt</em> (<em>bei dem</em> становится <em>beim</em>). Чтобы сказать, <b>куда идёшь</b>, используют <b>zu + Dativ</b>: <em>Ich gehe zum Arzt</em> (<em>zu dem</em> становится <em>zum</em>), <em>Ich gehe zur Ärztin</em> (<em>zu der</em> становится <em>zur</em>). И <em>zur Apotheke</em> тоже движение к месту. Для времени: <b>am</b> с днём (<em>am Montag</em>), <b>um</b> с часом (<em>um zehn Uhr</em>), <b>seit + Dativ</b> для того, что длится с какого-то момента и продолжается (<em>seit drei Tagen</em>), <b>vor + Dativ</b> для того, что было раньше (<em>vor drei Tagen</em>). Чтобы договориться о приёме: <em>Ich möchte einen Termin vereinbaren.</em>"
      },
      {
        contrast: "Здесь русский и немецкий различают одно и то же, но разными средствами. Нахождение у человека — «<b>у</b> врача», движение к нему — «<b>к</b> врачу»: это точное соответствие <em>bei</em> и <em>zu</em>. Но в русском «у» ведёт родительный падеж, а «к» — дательный, а в немецком оба предлога требуют дательного: <em>beim Arzt</em>, <em>zum Arzt</em>. Время устроено иначе. Русское «в» служит и для дня, и для часа («в понедельник», «в десять»), а в немецком два разных слова: <em>am Montag</em>, <em>um zehn Uhr</em>. «Три дня назад» по-русски заканчивается словом «назад», а <em>vor drei Tagen</em> начинается с предлога. «Уже три дня» с настоящим временем, как <em>Ich habe seit drei Tagen Fieber</em> («у меня температура уже три дня»): немецкий, как и русский, ставит глагол в настоящее."
      },
      {
        trap: "<em>Bei</em> и <em>zu</em> требуют дательного падежа. <em>Zum Arzt</em> и <em>zur Ärztin</em> — обычные слитные формы: <em>zu dem</em> и <em>zu der</em> появляются, когда хотят выделить артикль. Чтобы сказать, что идёшь к врачу, используй <em>Ich gehe zum Arzt</em>; <em>beim Arzt</em> значит, что ты уже у врача. После <em>seit</em> и <em>vor</em> и множественное число стоит в дательном падеже, с окончанием <b>-n</b>: <em>seit drei Tagen</em>, а не <em>seit drei Tage</em>. Не переноси русское «в» в немецкий: для дня нужно <em>am</em>, для часа — <em>um</em>, а не <em>in</em>."
      },
      {
        tip: "Сначала спроси себя: «я там или иду туда?». Для «я у человека» и «иду к человеку» работает пара: <em>Wo?</em> с <em>bei</em>, <em>wohin?</em> с <em>zu</em> (<em>beim Arzt</em>, <em>zum Arzt</em>); с другими словами предлог зависит от слова. Для приёма держи день и час вместе: <em>am Montag um zehn Uhr</em>."
      }
    ],
    grammar: {
      title: "bei, zu, am, um, seit, vor",
      note: "У врача: <b>bei</b> + Dativ для нахождения, <b>zu</b> + Dativ для движения. Во времени: <b>am</b> (день), <b>um</b> (час), <b>seit</b> (с каких пор), <b>vor</b> (назад).",
      table: {
        head: ["вопрос", "форма", "пример"],
        rows: [
          ["Wo? (у человека)", "bei + Dativ", "Ich bin beim Arzt."],
          ["Wohin? (к человеку)", "zu + Dativ", "Ich gehe zum Arzt."],
          ["Wohin? (в место)", "zu + Dativ", "Ich gehe zur Apotheke."],
          ["когда (день)", "am", "am Montag"],
          ["когда (час)", "um", "um zehn Uhr"],
          ["как давно длится", "seit + Dativ", "seit drei Tagen"],
          ["сколько времени назад", "vor + Dativ", "vor drei Tagen"]
        ]
      },
      examples: [
        { tr: "Я у врача.", note: "bei dem становится beim: нахождение" },
        { tr: "Я иду к врачу.", note: "zu dem становится zum: движение к человеку" },
        { tr: "Моя мама идёт к врачу (женщине).", note: "zu der становится zur" },
        { tr: "Я иду к аптеке.", note: "zur Apotheke: движение к месту" },
        { tr: "У меня температура уже три дня.", note: "seit + Dativ во множественном числе: Tagen" },
        { tr: "Приём в понедельник в десять.", note: "am с днём, um с часом" }
      ]
    },
    vocab: [
      "врач",
      "врач (женщина)",
      "кабинет врача",
      "приём, запись",
      "больничная касса, медицинская страховка",
      "рецепт",
      "аптека",
      "таблетка",
      "температура, жар",
      "кашель",
      "договариваться (о приёме)",
      "уже (о времени)"
    ],
    exercises: [
      {
        q: "Ты у врача, а не идёшь к нему. Какое предложение верно?",
        opts: ["Ich bin zum Arzt.", "Ich bin beim Arzt.", "Ich bin bei Arzt."],
        why: "Чтобы сказать, где находишься у человека: <b>bei</b> + Dativ, а <i>bei dem</i> становится <i>beim</i>. <i>Zum</i> указывает на движение."
      },
      {
        q: "Вставь: «Ich gehe ___ Ärztin.» (используй zu с артиклем в слитной форме)",
        hint: "zu + der, слитная форма",
        why: "<b>Zur</b>: <i>zu der</i> сливается в <i>zur</i>. После глагола движения к человеку нужно <i>zu</i> + Dativ."
      },
      {
        q: "Вставь: «Ich habe ___ drei Tagen Fieber.» (У меня температура уже три дня.)",
        hint: "как давно, + Dativ",
        why: "<b>Seit</b> + Dativ для того, что длится с какого-то момента и продолжается; у <i>Tagen</i> есть <b>-n</b> дательного падежа во множественном числе."
      },
      {
        q: "Дополни предложение.",
        tr: "Я хотел бы записаться на приём. Вам подойдёт понедельник в десять?",
        why: "<i>Am Montag</i> с днём, <i>um zehn Uhr</i> с часом."
      },
      {
        q: "Сопоставь каждое выражение с его переводом.",
        pairs: [
          "у врача (я там)",
          "к врачу (я иду)",
          "уже три дня",
          "три дня назад"
        ]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Завтра я иду к врачу.",
        why: "Глагол остаётся на втором месте. Подойдут и <i>Ich gehe morgen zum Arzt</i>, и <i>Morgen gehe ich zum Arzt</i>; возможен и порядок с <i>zum Arzt</i> на первом месте или с <i>morgen</i> в конце, они выделяют один из элементов."
      },
      {
        q: "Переведи (используй am и zu): «В понедельник я иду к врачу (женщине).»",
        why: "<i>Ich gehe am Montag zur Ärztin</i>: <i>am</i> с днём, <i>zur</i> (= <i>zu der</i>) с движением. Если впереди <i>Am Montag</i>, глагол остаётся на втором месте: <i>Am Montag gehe ich zur Ärztin</i>."
      },
      {
        q: "Ты звонишь в кабинет врача, чтобы записаться на приём.",
        setting: "Ты звонишь в кабинет доктора Бергера, потому что у тебя температура.",
        lines: [
          { tr: "Кабинет Бергера, добрый день." },
          {
            tr: "Скажи, что хотел бы записаться на приём.",
            answerTr: "Добрый день, я хотел бы записаться на приём."
          },
          { tr: "Пожалуйста. Как давно у вас температура?" },
          {
            tr: "Ответь, что у тебя температура уже три дня.",
            answerTr: "У меня температура уже три дня."
          }
        ]
      },
      {
        tr: "Добрый день, я хотел бы записаться на приём. У меня температура уже три дня, и болит голова.",
        why: "В <i>seit</i> начальная <b>s</b> звонкая [z], а <b>ei</b> звучит [aɪ]; в <i>Termin</i> ударение падает на последний слог."
      },
      {
        tr: "В понедельник в десять у меня приём у врача.",
        why: "В <i>zehn</i> буква <b>z</b> читается [ts], а <b>e</b> долгая, <b>h</b> не читается; в <i>Uhr</i> <b>u</b> долгая, а конечная <b>r</b> часто вокализуется."
      }
    ]
  },
  "lesson:a2-u04-l3": {
    theme: "Советы",
    title: "Тебе стоило бы отдохнуть",
    objectives: [
      "давать совет с du solltest, ihr solltet, Sie sollten",
      "выражать личный совет с ich würde + инфинитив",
      "использовать правильное возвратное местоимение с глаголом вроде sich ausruhen",
      "ставить возвратное местоимение перед инфинитивом в конце предложения"
    ],
    theory: [
      {
        h: "Совет с Konjunktiv II",
        p: "Чтобы дать совет, по-немецки используют Konjunktiv II. С <b>sollen</b> говорят <em>solltest</em>, <em>solltet</em>, <em>sollten</em>: <em>Du solltest dich ausruhen.</em> Чтобы сказать, что сделал бы ты на месте другого, используют <b>würde + инфинитив</b>: <em>Ich würde zum Arzt gehen.</em> Выражение <em>an deiner Stelle</em> хорошо сочетается с <em>würde</em>: <em>An deiner Stelle würde ich im Bett bleiben.</em> Инфинитив уходит в конец предложения, а возвратное местоимение стоит перед ним."
      },
      {
        h: "Лексические возвратные глаголы",
        p: "<em>Sich ausruhen, sich hinlegen, sich erholen, sich fühlen</em> возвратные по своей природе: местоимение — часть глагола и не значит «отдыхать самого себя». Местоимение стоит в <b>винительном падеже (Akkusativ)</b> и меняется по лицам: <em>mich, dich, sich, uns, euch, sich</em>. После спрягаемого глагола при подлежащем в начале предложения оно идёт сразу: <em>Ich ruhe mich aus.</em> (при другом порядке слов подлежащее может встать между ними: <em>Heute ruhe ich mich aus.</em>) С <em>sollen</em> и <em>würde</em> оно стоит перед инфинитивом: <em>Du solltest dich ausruhen. Ich würde mich hinlegen.</em> С вежливой формой: <em>Sie sollten sich hinlegen</em> (<em>sich</em> пишется со строчной)."
      },
      {
        contrast: "В русском есть похожая конструкция: частица «бы» с инфинитивом («тебе бы отдохнуть») или с формой прошедшего времени («я бы пошёл к врачу»). Разница в том, что «бы» одна и та же для всех лиц, а немецкий меняет форму: <em>ich würde, du würdest, wir würden</em>. Совет «тебе стоило бы» чаще всего передаётся через <em>du solltest</em>. С возвратными глаголами русский ставит «-ся» на конец глагола (<em>ложиться, одеваться, мыться</em>), а в немецком местоимение отдельное слово, которое меняется по лицам (<em>mich, dich, sich</em>) и стоит перед инфинитивом: <em>dich ausruhen</em>. Совпадают глаголы не всегда: русское «отдыхать» не возвратное, а немецкое <em>sich ausruhen</em> возвратное; «чувствовать себя» по-русски с «себя», а по-немецки <em>sich fühlen</em>; <em>sich hinlegen</em> — «ложиться», а <em>sich erholen</em> — «приходить в себя, поправляться»."
      },
      {
        trap: "<em>Du solltest</em> — совет, а <em>du sollst</em> — обязанность или поручение от кого-то, и звучит гораздо жёстче. Не переноси возвратное местоимение в конец: <em>Du solltest ausruhen dich</em> неверно, порядок такой: <em>dich ausruhen</em>. С <em>würde</em> инфинитив остаётся в конце: <em>Ich würde mich ausruhen</em>, а не <em>Ich würde ausruhen mich</em>. И не бери <em>ausruhen</em> без местоимения только потому, что русское «отдыхать» без «-ся»."
      },
      {
        tip: "Для совета придумай две версии: <em>Du solltest ...</em>, чтобы сказать другому, и <em>Ich würde ...</em>, чтобы сказать, что сделал бы ты сам. Потом проверь возвратное местоимение: то же лицо, что и подлежащее (<em>ich ... mich</em>, <em>du ... dich</em>)."
      }
    ],
    grammar: {
      title: "Konjunktiv II для совета",
      note: "<b>sollen</b> в Konjunktiv II для совета (<b>du solltest</b>), <b>würde + инфинитив</b>, чтобы сказать, что сделал бы ты. Возвратное местоимение стоит в винительном падеже и перед инфинитивом.",
      table: {
        head: ["лицо", "sollen", "würde", "возвратное"],
        rows: [
          ["ich", "sollte", "würde", "mich"],
          ["du", "solltest", "würdest", "dich"],
          ["er, sie, es", "sollte", "würde", "sich"],
          ["wir", "sollten", "würden", "uns"],
          ["ihr", "solltet", "würdet", "euch"],
          ["sie, Sie", "sollten", "würden", "sich"]
        ]
      },
      examples: [
        { tr: "Тебе стоило бы отдохнуть.", note: "du solltest + dich + инфинитив в конце" },
        { tr: "Я бы пошёл к врачу.", note: "ich würde + инфинитив в конце" },
        { tr: "На твоём месте я остался бы в постели.", note: "an deiner Stelle: дательный падеж после an (по-русски «на твоём месте» стоит в предложном падеже, это другая конструкция)" },
        { tr: "Вам стоило бы пить побольше чая.", note: "ihr solltet: sollte- + личное окончание -t" },
        { tr: "Вам стоило бы лечь.", note: "вежливая форма: Sie sollten sich hinlegen" },
        { tr: "Я бы пришёл в себя в отпуске.", note: "sich erholen: würde + mich + инфинитив" }
      ]
    },
    vocab: [
      "отдыхать",
      "ложиться",
      "приходить в себя, поправляться",
      "чувствовать себя",
      "совет",
      "чай",
      "постель",
      "покой, отдых",
      "отпуск, каникулы",
      "здоровый, выздоровевший",
      "быть должным (sollen)",
      "на твоём месте"
    ],
    exercises: [
      {
        q: "Дай совет уставшей подруге: «Тебе стоило бы отдохнуть.»",
        opts: ["Du sollst dich ausruhen.", "Du solltest dich ausruhen.", "Du solltest ausruhen dich."],
        why: "<b>Du solltest dich ausruhen</b>: Konjunktiv II от <i>sollen</i> выражает совет, а <i>dich</i> стоит перед инфинитивом. <i>Du sollst</i> — обязанность; в третьем варианте местоимение стоит не на месте."
      },
      {
        tr: "Konjunktiv II от sollen, все лица.",
        why: "<i>Sollte, solltest, sollte, sollten, solltet, sollten</i>: это формы Präteritum, но здесь они служат для совета. Первое и третье лицо единственного числа совпадают."
      },
      {
        tr: "Konjunktiv II от sich ausruhen с würde, все лица.",
        why: "<i>Würde mich ausruhen, würdest dich ausruhen, würde sich ausruhen, würden uns ausruhen, würdet euch ausruhen, würden sich ausruhen</i>: <i>würde</i> + возвратное местоимение + инфинитив."
      },
      {
        q: "Вставь: «Du bist krank. Du ___ zum Arzt gehen.» (тебе стоило бы: sollen)",
        hint: "sollen, Konjunktiv II, du",
        why: "<b>Solltest</b>: форма для <i>du</i> — <i>solltest</i>, с <b>-st</b>. Инфинитив <i>gehen</i> стоит в конце."
      },
      {
        q: "Вставь: «Wir sind müde. Wir sollten ___ ausruhen.» (wir)",
        hint: "возвратное местоимение, винительный",
        why: "<b>Uns</b>: возвратное местоимение для <i>wir</i> — <i>uns</i>, перед инфинитивом."
      },
      {
        q: "Дополни предложение.",
        tr: "У тебя температура. На твоём месте я пошёл бы к врачу. И тебе стоило бы отдохнуть.",
        why: "<i>An deiner Stelle würde ich ...</i>, чтобы сказать, что сделал бы ты; <i>du solltest dich ausruhen</i>, с <i>dich</i> для <i>du</i>."
      },
      {
        q: "Сопоставь каждое предложение с его переводом.",
        pairs: [
          "Тебе стоило бы отдохнуть.",
          "Я бы пошёл к врачу.",
          "Вам стоило бы пить побольше чая.",
          "Вам стоило бы лечь."
        ]
      },
      {
        q: "Переведи (используй sich ausruhen): «На твоём месте я бы отдохнул.»",
        why: "<i>An deiner Stelle würde ich mich ausruhen</i>: <i>würde</i> после <i>An deiner Stelle</i> на втором месте, затем <i>ich mich</i> и инфинитив в конце. Подойдёт и <i>Ich würde mich an deiner Stelle ausruhen</i>."
      },
      {
        tr: "Ты выглядишь усталым. На твоём месте я бы лёг, и тебе стоило бы пить побольше чая.",
        why: "В <i>Stelle</i> начальное <b>st</b> звучит [ʃt], а в <i>solltest</i> это [st]; в <i>würde</i> буква <b>ü</b> краткая [ʏ], в русском такого звука нет."
      },
      {
        tr: "Тебе стоило бы отдохнуть, а я бы пошёл к врачу.",
        why: "В <i>ausruhen</i> <b>au</b> звучит [aʊ], а <b>h</b> не читается; в <i>dich</i> <b>ch</b> после <b>i</b> читается [ç], мягкий звук, которого в русском нет."
      }
    ]
  },
  "lesson:a2-u04-l4": {
    theme: "Образ жизни",
    title: "Жить здорово",
    objectives: [
      "вводить содержание с dass после ich finde, ich glaube, ich weiß, der Arzt sagt",
      "ставить спрягаемый глагол в конец в предложении с dass",
      "связывать причину и следствие с deshalb, после которого глагол стоит сразу, если оно открывает предложение",
      "говорить о спорте, питании, сне и привычках"
    ],
    theory: [
      {
        h: "dass отправляет глагол в конец",
        p: "После глаголов вроде <em>finden, glauben, denken, wissen, sagen</em> содержание вводят с <b>dass</b>. Следующая за ним часть — придаточное предложение: спрягаемый глагол уходит в <b>конец</b>, а запятая перед <em>dass</em> обязательна. <em>Ich finde, dass Sport wichtig ist. Der Arzt sagt, dass ich mehr Wasser trinken soll.</em> Если есть инфинитив и модальный глагол, модальный в спрягаемой форме закрывает предложение: <em>... trinken soll</em>. Порядок слов такой же, как в придаточных с <em>weil</em> и <em>wenn</em>: спрягаемый глагол в конце."
      },
      {
        h: "deshalb: следствие, с инверсией",
        p: "<b>Deshalb</b> («поэтому») связывает два главных предложения и обычно занимает <b>первое место</b> во втором (но не обязательно: <em>Ich bin deshalb müde</em> тоже верно); когда оно стоит в начале, спрягаемый глагол занимает второе место, то есть идёт сразу за ним, а выраженное подлежащее следует за глаголом (как в примерах ниже). <em>Ich schlafe schlecht. Deshalb bin ich müde.</em> Синонимы: <em>deswegen, darum</em>. Можно поставить его и после запятой: <em>Ich schlafe schlecht, deshalb bin ich müde.</em>"
      },
      {
        contrast: "В таких предложениях запятая перед «что» по-русски ставится, как и перед <em>dass</em>, и после «я думаю», «я знаю» глагол стоит в изъявительном наклонении, как и в немецком: «я думаю, что спорт важен» — <em>Ich denke, dass Sport wichtig ist</em>. Различие в порядке слов. В русском придаточном порядок свободный («что спорт важен» и «что важен спорт» оба верны), а в немецком спрягаемый глагол всегда в конце: <em>dass Sport wichtig <b>ist</b></em>. Русское «поэтому» («я плохо сплю, поэтому я устал») не меняет порядок слов, а <em>deshalb</em> в начале требует инверсии: <em>Deshalb bin ich müde</em>. Русское «что» служит и союзом, и вопросительным словом, а в немецком это разные слова: союз <em>dass</em> (с двумя <em>s</em>), вопросительное <em>was</em> и артикль или местоимение <em>das</em>."
      },
      {
        trap: "<em>Deshalb</em> не отправляет глагол в конец, как это делает <em>dass</em>: <em>Deshalb ich bin müde</em> и <em>Deshalb ich müde bin</em> неверны. А после <em>dass</em> глагол не остаётся на втором месте: <em>Ich finde, dass Sport ist wichtig</em> неверно. Не путай <em>dass</em> (союз) с <em>das</em> (артикль или местоимение). И не переноси русский порядок слов: по-русски можно сказать «я знаю, что плавает он каждый день», а по-немецки глагол всегда последний: <em>Ich weiß, dass er jeden Tag schwimmt</em>."
      },
      {
        tip: "Перед <em>dass</em> ставь запятую и отправляй глагол в конец; если <em>deshalb</em> открывает предложение, пиши глагол сразу. Прежде чем писать, спроси себя: предложение начинается с союза (<em>dass</em>, глагол в конце) или с наречия вроде <em>deshalb</em> (глагол сразу)?"
      }
    ],
    grammar: {
      title: "dass и deshalb",
      note: "<b>dass</b>: спрягаемый глагол уходит в конец. <b>deshalb</b> на первом месте: глагол идёт сразу за ним, а подлежащее после него.",
      table: {
        head: ["элемент", "положение глагола", "пример"],
        rows: [
          ["главное предложение", "второе место", "Sport ist wichtig."],
          ["dass", "в конце", "Ich finde, dass Sport wichtig ist."],
          ["dass с модальным", "модальный закрывает", "..., dass ich mehr trinken soll."],
          ["deshalb", "сразу после deshalb, если оно открывает предложение", "Ich schlafe schlecht. Deshalb bin ich müde."]
        ]
      },
      examples: [
        { tr: "Я думаю, что спорт важен.", note: "dass + глагол в конце; и по-русски, и по-немецки после «думаю» изъявительное наклонение" },
        { tr: "Врач говорит, что я должен пить больше воды.", note: "модальный soll закрывает предложение после trinken" },
        { tr: "Я знаю, что сигареты вредны.", note: "dass ... sind: глагол в конце" },
        { tr: "Я плохо сплю. Поэтому я устал.", note: "deshalb на первом месте, затем bin ich" },
        { tr: "Она ест много овощей. Поэтому она редко болеет.", note: "deshalb, затем ist sie" },
        { tr: "Я думаю, что прогулка полезна.", note: "dass ... gesund ist" }
      ]
    },
    vocab: [
      "яблоко",
      "овощи",
      "приём пищи",
      "прогулка",
      "сигарета",
      "сон",
      "здоровье",
      "вода",
      "курить",
      "регулярно",
      "нездоровый, вредный",
      "двигаться, заниматься спортом"
    ],
    exercises: [
      {
        q: "С dass: «Я думаю, что спорт важен.» Какое предложение верно?",
        opts: [
          "Ich finde, dass Sport ist wichtig.",
          "Ich finde, dass Sport wichtig ist.",
          "Ich finde dass, Sport wichtig ist."
        ],
        why: "<b>Dass</b> отправляет глагол в конец, а запятая стоит <b>перед</b> <i>dass</i>. В первом предложении глагол на втором месте (как в русском порядке слов), в третьем запятая не на месте."
      },
      {
        q: "Какое предложение верно? «Я плохо сплю. Поэтому я устал.»",
        opts: [
          "Ich schlafe schlecht. Deshalb ich bin müde.",
          "Ich schlafe schlecht. Deshalb bin ich müde.",
          "Ich schlafe schlecht. Deshalb ich müde bin."
        ],
        why: "С <b>deshalb</b> на первом месте глагол идёт сразу, потом подлежащее: <i>Deshalb bin ich müde</i>. <i>Deshalb</i> не отправляет глагол в конец."
      },
      {
        q: "Вставь: «Der Arzt sagt, ___ ich mehr Wasser trinken soll.» (что)",
        hint: "союз",
        why: "<b>Dass</b> вводит то, что говорит врач, и отправляет глагол в конец: <i>trinken soll</i>."
      },
      {
        q: "Вставь: «Ich glaube, dass er viel Gemüse ___.» (essen, er)",
        hint: "essen, er, глагол в конце",
        why: "<b>Isst</b>: форма для <i>er</i> — <i>isst</i>, и после <i>dass</i> она стоит в конце предложения."
      },
      {
        q: "Вставь: «Ich bin oft müde. Deshalb ___ ich früh ins Bett.» (gehen, ich)",
        hint: "gehen, ich",
        why: "<b>Gehe</b>: с <i>Deshalb</i> на первом месте глагол идёт сразу, затем <i>ich</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Я знаю, что спорт полезен. Но я занимаюсь им слишком мало. Поэтому я часто устаю.",
        why: "<i>Dass</i> после <i>Ich weiß,</i> с глаголом в конце; <i>deshalb</i> (также <i>deswegen</i> или <i>darum</i>) открывает следующее предложение, и <i>bin ich</i> идёт сразу за ним."
      },
      {
        q: "Сопоставь каждое слово с его переводом.",
        pairs: [
          "что (вводит придаточное)",
          "поэтому",
          "регулярно",
          "нездоровый, вредный"
        ]
      },
      {
        q: "Переведи (используй dass): «Врач говорит, что я должен больше спать.»",
        why: "<i>Der Arzt sagt, dass ich mehr schlafen soll</i>: запятая, <i>dass</i> и модальный <i>soll</i> в конце после инфинитива. Подойдёт и <i>muss</i>, потому что русское «должен» может передавать и то, и другое."
      },
      {
        tr: "Врач говорит, что я должен больше спать. Я плохо сплю, поэтому часто бываю уставшим.",
        why: "В <i>schlafen</i> и <i>schlecht</i> <b>sch</b> читается [ʃ], как «ш»; в <i>dass</i> <b>ss</b> — глухая <b>s</b>, а <b>a</b> краткая."
      },
      {
        tr: "Я думаю, что спорт полезен. Поэтому я каждый день хожу гулять.",
        why: "В <i>Sport</i> начальное <b>sp</b> звучит [ʃp]; в <i>gesund</i> <b>s</b> звонкая [z]; в <i>spazieren</i> <b>sp</b> это [ʃp], а <b>z</b> — [ts]."
      }
    ]
  },
  "lesson:a2-u04-test": {
    theme: "Проверка",
    title: "Проверка по четвёртому разделу",
    objectives: [
      "проверить дательный падеж с wehtun, Konjunktiv II для совета (solltest, würde, в том числе с возвратным глаголом) и предложения с dass"
    ],
    theory: [
      {
        p: "Десять вопросов о дательном падеже с <em>wehtun</em>, о Konjunktiv II для совета и о предложениях с <em>dass</em>. Чтобы пройти, нужно набрать 70%. Не перечитывай уроки, пока отвечаешь: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        tr: "Konjunktiv II от sollen, все лица.",
        why: "<i>Sollte, solltest, sollte, sollten, solltet, sollten</i>: первое и третье лицо единственного числа совпадают."
      },
      {
        q: "Вставь: «Anna hat Fieber. ___ tut der Kopf weh.» (ей)",
        hint: "местоимение в дательном падеже",
        why: "<b>Ihr</b>: дательный падеж от <i>sie</i>; <i>der Kopf</i> — подлежащее."
      },
      {
        q: "Вставь: «Wir sind müde. ___ tun die Beine weh.» (нам)",
        hint: "местоимение в дательном падеже",
        why: "<b>Uns</b>: дательный падеж от <i>wir</i>; <i>die Beine</i> во множественном числе, поэтому <i>tun</i>."
      },
      {
        q: "Вставь: «Ich denke, ___ du dich ausruhen solltest.» (что)",
        hint: "союз",
        why: "<b>Dass</b> вводит то, что думают, и отправляет глагол в конец: <i>ausruhen solltest</i>."
      },
      {
        q: "Вставь: «Du bist krank. An deiner Stelle ___ ich zum Arzt gehen.» (werden, Konjunktiv II)",
        hint: "werden, Konjunktiv II, ich",
        why: "<b>Würde</b>: <i>würde</i> + инфинитив, чтобы сказать, что сделал бы ты."
      },
      {
        q: "Как сказать «У меня болят ноги»?",
        opts: ["Mir tut die Beine weh.", "Mir tun die Beine weh.", "Ich tun die Beine weh."],
        why: "<i>Die Beine</i> во множественном числе и является подлежащим, поэтому <b>tun</b>; человек остаётся в дательном падеже, <i>mir</i>."
      },
      {
        q: "Сопоставь каждое предложение с его переводом.",
        pairs: [
          "У меня болит голова.",
          "Тебе стоило бы отдохнуть.",
          "Я бы пошёл к врачу.",
          "Я знаю, что он болен."
        ]
      },
      {
        q: "Переведи (используй dass и sollen): «Врач говорит, что я должен отдохнуть.»",
        why: "<i>Der Arzt sagt, dass ich mich ausruhen soll</i>: <i>dass</i> отправляет глагол в конец; <i>mich</i> стоит перед инфинитивом <i>ausruhen</i>."
      },
      {
        tr: "У меня болит голова. Я думаю, что мне стоило бы отдохнуть.",
        why: "В <i>denke</i> буква <b>n</b> перед <b>k</b> звучит [ŋ], как в русском «банк»; в <i>sollte</i> <b>o</b> краткая."
      },
      {
        tr: "Мой брат болен. У него болит спина, и я думаю, что ему стоило бы пойти к врачу.",
        why: "В <i>Rücken</i> <b>ü</b> краткая [ʏ], а <b>ck</b> звучит [k]; в <i>Mein</i> <b>ei</b> это [aɪ]; в <i>ihm</i> <b>h</b> не читается, а <b>i</b> долгая."
      }
    ]
  }
});
