/* ============================================================
   Strings in the student's language (ru) for data/core/a2-02.js.
   Keys refer to ids in the neutral layer; arrays join by index, so
   their length must match core. Checked by scripts/parity.mjs.
   ============================================================ */
LINGUAI.addStrings("ru", {
  "unit:a2-u05": {
    title: "Дом и район",
    grammarNote: "прилагательное после ein, kein и притяжательного местоимения · stellen/stehen, legen/liegen · род сложных слов · Könnten Sie ...?"
  },
  "lesson:a2-u05-l1": {
    theme: "Поиск жилья",
    title: "Я ищу светлую квартиру",
    objectives: [
      "прочитать объявление об аренде с прилагательными перед существительным",
      "выбрать окончание прилагательного после ein, kein и притяжательных местоимений",
      "описать жильё словами hell, ruhig, günstig, möbliert"
    ],
    theory: [
      {
        h: "Прилагательное перед существительным",
        p: "Перед существительным прилагательное получает <strong>окончание</strong>, которое показывает род, число и падеж. После <em>ein, kein</em> и притяжательных местоимений (<em>mein, dein, sein ...</em>) практическое правило одно: там, где у <em>ein</em> <strong>нет окончания</strong> (мужской род в именительном, средний род в именительном и винительном), его несёт прилагательное, <strong>-er</strong> или <strong>-es</strong>. В женском роде в именительном и винительном падеже прилагательное получает <strong>-e</strong>; во всех остальных случаях, включая дательный, <strong>-en</strong>. <em>Ich suche eine helle Wohnung. Die Wohnung hat einen großen Balkon. Das ist ein altes Haus.</em>"
      },
      {
        contrast: "Окончания прилагательных вам знакомы: по-русски они тоже меняются по роду, числу и падежу, <em>светлая квартира, светлую квартиру, в светлой квартире</em>. Поэтому не забывайте их ставить: <em>eine helle Wohnung</em>, а не «eine hell Wohnung». Трудность в другом: по-немецки окончание зависит ещё и от артикля, а у <em>ein</em> в некоторых формах окончания нет, и тогда его берёт на себя прилагательное: <em>ein neuer Balkon</em>, но <em>der neue Balkon</em>. Русскому говорящему здесь помогает совпадение родов: <em>квартира</em> и <em>die Wohnung</em> женского рода, <em>балкон</em> и <em>der Balkon</em> мужского, <em>кухня</em> и <em>die Küche</em> женского. После <em>sein</em> прилагательное остаётся без окончания: <em>Die Wohnung ist hell</em>, тогда как по-русски краткая форма согласуется: <em>квартира светла, дома светлы</em>."
      },
      {
        trap: "Чаще всего путают <strong>-en</strong> и <strong>-er</strong>. <em>-er</em> бывает только в мужском роде в именительном падеже (<em>ein neuer Balkon</em>); в винительном оно уже превращается в <em>-en</em> (<em>einen neuen Balkon</em>). По-русски у неодушевлённых существительных мужского рода винительный совпадает с именительным (<em>новый балкон</em> в обоих случаях), и по этой привычке легко оставить <em>-er</em> и после <em>einen</em>. Кроме того, <em>Wohnung</em> и <em>Haus</em> не совпадают с русским «дом»: <em>die Wohnung</em> это квартира, в которой вы живёте, а <em>das Haus</em> это здание или дом целиком."
      },
      {
        tip: "У <em>dunkel</em> перед окончанием выпадает <em>e</em>: <em>eine dunkle Küche, ein dunkles Zimmer</em>. С притяжательными местоимениями действует то же правило, что и с <em>ein</em>: <em>mein neuer Nachbar, meine neue Wohnung</em>. Во множественном числе после <em>kein</em> и притяжательных местоимений прилагательное получает <em>-en</em>: <em>keine neuen Möbel</em>."
      }
    ],
    grammar: {
      title: "Прилагательное после ein, kein и притяжательного местоимения",
      note: "Там, где у <b>ein</b> нет окончания, его несёт прилагательное (<b>-er, -es</b>); женский род в именительном и винительном <b>-e</b>; в остальных случаях <b>-en</b>.",
      table: {
        head: ["падеж", "мужской род", "женский род", "средний род"],
        rows: [
          ["именительный", "ein neuer Balkon", "eine neue Küche", "ein neues Zimmer"],
          ["винительный", "einen neuen Balkon", "eine neue Küche", "ein neues Zimmer"],
          ["дательный", "einem neuen Balkon", "einer neuen Küche", "einem neuen Zimmer"]
        ]
      },
      examples: [
        { tr: "Я ищу светлую квартиру.", note: "Wohnung женского рода: eine helle" },
        { tr: "В квартире большой балкон.", note: "винительный, мужской род: einen großen" },
        { tr: "Это старый дом.", note: "средний род, именительный: ein altes" },
        { tr: "У нас нет новой кухни.", note: "kein + женский род: keine neue" },
        { tr: "Это мой новый сосед.", note: "притяжательное как ein: mein neuer" },
        { tr: "Она живёт в маленькой квартире.", note: "дательный, женский род: einer kleinen" }
      ]
    },
    vocab: [
      "квартира, дом",
      "арендная плата, аренда",
      "балкон",
      "сосед",
      "объявление",
      "светлый, яркий",
      "тёмный",
      "тихий, спокойный",
      "выгодный, недорогой",
      "меблированный",
      "искать",
      "арендовать, снимать"
    ],
    exercises: [
      {
        q: "Как сказать «Я ищу светлую квартиру»?",
        opts: ["Ich suche eine helle Wohnung.", "Ich suche ein helle Wohnung.", "Ich suche eine heller Wohnung."],
        why: "<i>Wohnung</i> женского рода: после <i>eine</i> прилагательное получает <b>-e</b>, то есть <i>helle</i>."
      },
      {
        q: "Вставь правильное окончание: «Das ist ein ___ Haus.» (alt)",
        opts: ["alter", "altes", "alten"],
        why: "<i>Haus</i> среднего рода, и в именительном падеже у <i>ein</i> нет окончания: его несёт прилагательное, <b>-es</b>."
      },
      {
        q: "Какое предложение правильное?",
        opts: [
          "Wir wohnen in einer ruhige Straße.",
          "Wir wohnen in einer ruhigen Straße.",
          "Wir wohnen in einer ruhiger Straße."
        ],
        why: "После <i>in</i> с вопросом <i>wo?</i> стоит дательный падеж, а ему нужно <b>-en</b>: <i>in einer ruhigen Straße</i>."
      },
      {
        q: "Вставь: «Das ist meine ___ Wohnung.» (neu, с окончанием)",
        hint: "притяжательное местоимение + женский род, именительный",
        why: "После <i>meine</i> женский род в именительном падеже получает <b>-e</b>: <i>neue</i>."
      },
      {
        q: "Соедини каждое прилагательное с его значением.",
        pairs: ["светлый", "тёмный", "тихий", "недорогой"]
      },
      {
        tr: "Я ищу тихую и недорогую квартиру.",
        why: "<i>Ich suche eine ruhige und günstige Wohnung</i>: два прилагательных, соединённых через <i>und</i>, получают одно и то же окончание, <b>-e</b>. Обратный порядок тоже подходит."
      },
      {
        q: "Дополни предложение.",
        tr: "В квартире большой балкон и новая кухня.",
        why: "<i>Balkon</i> мужского рода в винительном падеже: <b>einen großen</b> Balkon. <i>Küche</i> женского рода: <b>eine neue</b> Küche."
      },
      {
        tr: "Мы ищем недорогую квартиру.",
        why: "Спрягаемый глагол стоит на втором месте: <i>Wir suchen eine günstige Wohnung</i>. Прилагательное <i>günstige</i> получает <b>-e</b>, потому что <i>Wohnung</i> женского рода."
      },
      {
        tr: "В квартире большой балкон и новая кухня.",
        why: "В <i>großen</i> буква <b>ß</b> это глухой <b>с</b>, а <b>o</b> долгое; в <i>Küche</i> буква <b>ü</b> краткая и открытая [ʏ] (это не русское «ю»), а <b>ch</b> читается [ç], мягче русского [х]: <i>Küche</i> [ˈkʏçə]."
      },
      {
        tr: "Я ищу светлую и тихую квартиру.",
        why: "В <i>Wohnung</i> буква <b>h</b> не читается и лишь удлиняет <b>o</b>, а <b>w</b> читается как русское «в»; в <i>helle</i> начальное <b>h</b> это лёгкий выдох (не русское [х]), а <b>ll</b> показывает краткое <b>e</b>."
      }
    ]
  },
  "lesson:a2-u05-l2": {
    theme: "Обстановка",
    title: "Куда мне поставить диван?",
    objectives: [
      "употреблять wohin? с винительным и wo? с дательным падежом",
      "выбирать между stellen/stehen и legen/liegen",
      "сказать, куда ставят мебель и где она стоит"
    ],
    theory: [
      {
        h: "wohin? или wo?",
        p: "Предлоги <em>in, an, auf, vor, hinter, neben, über, unter, zwischen</em> требуют двух падежей. Если предложение указывает на <strong>направление</strong> (<strong>wohin?</strong>, куда?), падеж <strong>винительный</strong>; если на <strong>место</strong> (<strong>wo?</strong>, где?), падеж <strong>дательный</strong>, даже когда в этом месте есть движение (<em>Ich laufe im Garten</em>). <em>Ich stelle das Sofa an die Wand</em> (wohin?), <em>Das Sofa steht an der Wand</em> (wo?). Слияния: <em>in das → ins, an das → ans, auf das → aufs, in dem → im, an dem → am</em>."
      },
      {
        p: "Немецкий выбирает глагол по положению предмета. <strong>stellen / stehen</strong> для того, что стоит вертикально (<em>die Lampe, der Schrank, das Regal</em>), <strong>legen / liegen</strong> для того, что лежит горизонтально (<em>das Buch, der Teppich</em>). <em>stellen</em> и <em>legen</em> обозначают направление и отвечают на <em>wohin?</em>; <em>stehen</em> и <em>liegen</em> обозначают место и отвечают на <em>wo?</em>. Падеж относится к обстоятельству места с предлогом двойного управления (<em>auf, in, an, unter</em>...): винительный для <em>wohin?</em>, дательный для <em>wo?</em>."
      },
      {
        contrast: "Вам повезло: русский различает то же самое. Направление (<em>куда?</em>) требует винительного падежа, место (<em>где?</em>) предложного: <em>положить книгу на стол</em>, но <em>книга лежит на столе</em>. Предложному падежу после <em>где?</em> соответствует немецкий <strong>дательный</strong> (<em>auf dem Tisch</em>), винительному после <em>куда?</em> соответствует немецкий винительный (<em>auf den Tisch</em>). Русский различает и глаголы: <em>поставить / стоять</em>, <em>положить / лежать</em>, в точности как <em>stellen / stehen</em>, <em>legen / liegen</em>. Разница в том, что по-русски падеж виден по окончанию существительного (<em>на стол</em> и <em>на столе</em>), а по-немецки его показывает только артикль: <em>auf <strong>den</strong> Tisch</em> и <em>auf <strong>dem</strong> Tisch</em>. Не забывайте менять артикль."
      },
      {
        trap: "Не путайте переходные <em>stellen</em> и <em>legen</em> (они требуют объекта: <em>Ich lege das Buch</em>) с непереходными <em>stehen</em> и <em>liegen</em> (объекта нет: <em>Das Buch liegt</em>). Нельзя сказать «Ich liege das Buch auf den Tisch». Кроме того, с <em>stehen</em> и <em>liegen</em>, обозначающими место (<em>wo?</em>), обстоятельство с предлогом двойного управления стоит в дательном падеже: <em>Die Lampe steht auf dem Tisch</em>, а не «auf den Tisch». И ещё одна ловушка: русское «поставить» не всегда <em>stellen</em>, а «положить» не всегда <em>legen</em>, всё зависит от положения предмета, а не от русского слова."
      }
    ],
    grammar: {
      title: "wohin? + винительный, wo? + дательный",
      note: "С предлогом двойного управления: <b>wohin?</b> (направление, с stellen, legen) = винительный; <b>wo?</b> (место, с stehen, liegen) = дательный.",
      table: {
        head: ["вопрос", "глагол", "пример"],
        rows: [
          ["wohin? (винительный)", "stellen", "Ich stelle die Lampe in die Ecke."],
          ["wo? (дательный)", "stehen", "Die Lampe steht in der Ecke."],
          ["wohin? (винительный)", "legen", "Ich lege den Teppich unter den Tisch."],
          ["wo? (дательный)", "liegen", "Der Teppich liegt unter dem Tisch."]
        ]
      },
      examples: [
        { tr: "Я ставлю диван к стене.", note: "wohin?: an die Wand это винительный" },
        { tr: "Диван стоит у стены.", note: "stehen + дательный: an der Wand" },
        { tr: "Я кладу ковёр под стол.", note: "wohin?: unter den Tisch это винительный" },
        { tr: "Ковёр лежит под столом.", note: "liegen + дательный: unter dem Tisch" },
        { tr: "Куда ты ставишь лампу? В угол.", note: "wohin? отвечает винительным: in die Ecke" },
        { tr: "Лампа стоит в углу.", note: "wo? отвечает дательным: in der Ecke" }
      ]
    },
    vocab: [
      "ставить (вертикально)",
      "стоять",
      "класть (горизонтально)",
      "лежать",
      "диван",
      "шкаф",
      "полка, стеллаж",
      "лампа",
      "ковёр",
      "картина",
      "стена",
      "угол"
    ],
    exercises: [
      {
        q: "Как сказать «Я ставлю диван к стене»?",
        opts: ["Ich stelle das Sofa an der Wand.", "Ich stelle das Sofa an die Wand.", "Ich stehe das Sofa an die Wand."],
        why: "Здесь есть направление (<i>wohin?</i>): <i>stellen</i> и винительный падеж, <b>an die Wand</b>."
      },
      {
        q: "Выбери глагол: «Der Schrank ___ in der Ecke.»",
        opts: ["steht", "stellt", "legt"],
        why: "Шкаф стоит вертикально, а предложение говорит о том, где он находится (<i>in der Ecke</i>, дательный): <b>steht</b>."
      },
      {
        q: "Вставь: «Ich lege das Buch auf ___ Tisch.»",
        opts: ["dem", "den", "der"],
        why: "<i>Legen</i> обозначает направление (<i>wohin?</i>), значит винительный: <i>Tisch</i> мужского рода, <b>den</b> Tisch."
      },
      {
        q: "Какие предложения правильные, если stellen и legen должны говорить о том, куда попадает предмет (wohin?)?",
        opts: [
          "Ich stelle die Lampe in die Ecke.",
          "Die Lampe steht in der Ecke.",
          "Ich lege das Buch auf dem Tisch.",
          "Der Teppich liegt unter dem Tisch.",
          "Ich stelle das Regal an der Wand."
        ],
        why: "В предложении 3 нужен винительный (<i>auf den Tisch</i>), в предложении 5 тоже (<i>an die Wand</i>): <i>legen</i> и <i>stellen</i> отвечают на <i>wohin?</i>."
      },
      {
        q: "Вставь: «Ich stelle das Sofa an ___ Wand.» (определённый артикль)",
        hint: "wohin? женский род, винительный",
        why: "<i>Stellen</i> + <i>wohin?</i> требует винительного, а <i>Wand</i> женского рода: <b>die</b>."
      },
      {
        q: "Вставь: «Der Teppich ___ unter dem Tisch.» (liegen, третье лицо единственного числа)",
        hint: "состояние, глагол положения",
        why: "<i>Liegen</i> в третьем лице единственного числа: <b>liegt</b>. <i>Unter dem Tisch</i> это дательный, ответ на <i>wo?</i>."
      },
      {
        tr: "Я ставлю лампу в угол.",
        why: "<i>Ich stelle die Lampe in die Ecke</i>: лампа стоит вертикально, поэтому <i>stellen</i>, а <i>in die Ecke</i> это винительный падеж."
      },
      {
        q: "Дополни предложение.",
        tr: "Я ставлю полку к стене. Теперь она стоит там.",
        why: "<i>Stelle</i> обозначает направление, <i>steht</i> место: первый глагол отвечает на <i>wohin?</i> (винительный), второй на <i>wo?</i> (дательный)."
      },
      {
        tr: "Я ставлю диван к стене, а ковёр кладу под стол.",
        why: "В <i>Teppich</i> буквы <b>pp</b> показывают краткое <b>e</b>, а <b>ch</b> после <b>i</b> читается [ç]; в <i>unter</i> <b>u</b> краткое, а <b>t</b> произносится чётко, с лёгким придыханием."
      },
      {
        tr: "Полка стоит у стены, а ковёр лежит под столом.",
        why: "В <i>Regal</i> ударение падает на <b>gal</b>; <i>Wand</i> начинается с <b>W</b>, которое читается как русское «в»."
      }
    ]
  },
  "lesson:a2-u05-l3": {
    theme: "Комнаты",
    title: "гостиная, кухня",
    objectives: [
      "образовывать и читать сложные существительные",
      "определять род по последнему элементу сложного слова",
      "называть комнаты и части дома"
    ],
    theory: [
      {
        h: "Род определяет последний элемент",
        p: "Немецкий склеивает два существительных (или глагол и существительное) в одно слово, и род определяет <strong>последний элемент</strong>: <em>wohnen + das Zimmer = das Wohnzimmer</em>, <em>die Küche + der Tisch = der Küchentisch</em>, <em>das Haus + die Tür = die Haustür</em>. Первый элемент уточняет значение, но артикль не меняет. Иногда появляется соединительная буква: существительные на <em>-ung</em> обычно получают <em>-s</em>, <em>die Wohnung + die Tür = die Wohnungstür</em>."
      },
      {
        contrast: "Русский тоже умеет склеивать слова (<em>пароход, самолёт, кофемолка</em>), но чаще называет комнату словосочетанием или прилагательным: <em>гостиная, ванная (комната), входная дверь, стиральная машина</em>. Род в таких словах идёт от самого слова, а в немецком складывается из последнего элемента, и он часто не совпадает с русским: <em>спальня</em>, <em>гостиная</em>, <em>ванная</em> женского рода, а <em>das Schlafzimmer, das Wohnzimmer, das Badezimmer</em> среднего (потому что <em>das Zimmer</em>). Совпадают <em>кухня</em> и <em>die Küche</em>, <em>стиральная машина</em> и <em>die Waschmaschine</em>, <em>холодильник</em> и <em>der Kühlschrank</em>, <em>дверь</em> и <em>die Tür</em>, <em>ключ</em> и <em>der Schlüssel</em>. Русская соединительная гласная (<em>пароход, лесопарк</em>) соответствует немецкому <em>-s-</em> в <em>Wohnungstür</em>."
      },
      {
        trap: "Первый элемент не определяет род: <em>die Haustür</em> женского рода, хотя <em>das Haus</em> среднего, а <em>der Küchentisch</em> мужского, хотя <em>die Küche</em> женского. Чтобы узнать артикль, всегда смотрите на <strong>конец</strong> слова. Не берите артикль из русского слова («спальня» женского рода, но <em>das Schlafzimmer</em> среднего). Длинное сложное слово разбирайте справа налево."
      },
      {
        tip: "Чтобы понять новое сложное слово, читайте его с конца: <em>der Kühlschrank</em> это <em>Schrank</em> (шкаф), который охлаждает (<em>kühlen</em>). Для каждой комнаты учите слово целиком с артиклем: <em>das Wohnzimmer, das Schlafzimmer, das Badezimmer, die Küche</em>."
      }
    ],
    grammar: {
      title: "Сложные существительные и их род",
      note: "Род берётся от <b>последнего</b> элемента: <b>das</b> Zimmer, значит <b>das</b> Wohnzimmer. После -ung часто появляется <b>-s</b>: Wohnung<b>s</b>tür.",
      table: {
        head: ["сложное слово", "образование", "значение"],
        rows: [
          ["das Wohnzimmer", "wohnen + das Zimmer", "гостиная"],
          ["das Schlafzimmer", "schlafen + das Zimmer", "спальня"],
          ["die Haustür", "das Haus + die Tür", "входная дверь дома"],
          ["der Küchentisch", "die Küche + der Tisch", "кухонный стол"],
          ["die Wohnungstür", "die Wohnung + s + die Tür", "входная дверь квартиры"]
        ]
      },
      examples: [
        { tr: "Гостиная большая и светлая.", note: "das Zimmer среднего рода, значит das Wohnzimmer" },
        { tr: "Входная дверь новая.", note: "die Tür женского рода, значит die Haustür" },
        { tr: "Ключ лежит на кухонном столе.", note: "дательный с wo?: auf dem Küchentisch" },
        { tr: "Холодильник стоит на кухне.", note: "der Kühlschrank: как der Schrank" },
        { tr: "У нас маленькая ванная.", note: "ein kleines Badezimmer: средний род, -es" },
        { tr: "Стиральная машина в подвале.", note: "im Keller: слитый дательный" }
      ]
    },
    vocab: [
      "гостиная",
      "спальня",
      "ванная",
      "кухня",
      "коридор, прихожая",
      "подвал",
      "сад",
      "входная дверь дома",
      "входная дверь квартиры",
      "холодильник",
      "стиральная машина",
      "ключ"
    ],
    exercises: [
      {
        q: "Выбери правильный определённый артикль для каждого существительного.",
        items: ["гостиная", "кухня", "входная дверь", "холодильник", "спальня", "стиральная машина"]
      },
      {
        q: "Соедини каждое сложное слово с его значением.",
        pairs: ["гостиная", "спальня", "ванная", "входная дверь"]
      },
      {
        q: "Почему «Schlafzimmer» среднего рода?",
        opts: [
          "Потому что Zimmer среднего рода, а род берётся от последнего элемента.",
          "Потому что schlafen это глагол.",
          "Потому что слово оканчивается на -er."
        ],
        why: "Род сложного слова определяется последним элементом: <i>das Zimmer</i>, значит <b>das</b> Schlafzimmer."
      },
      {
        q: "Вставь: «Die Küche + der Schrank = ___ Küchenschrank» (определённый артикль)",
        hint: "смотри на последний элемент",
        why: "Последний элемент <i>der Schrank</i>: сложное слово мужского рода, <b>der</b> Küchenschrank."
      },
      {
        q: "Дополни сложное слово соединительной буквой: «Wohnung + Tür = Wohnung___tür»",
        hint: "одна буква",
        why: "После <i>-ung</i> обычно появляется <b>-s</b>: <i>die Wohnungstür</i>."
      },
      {
        tr: "Гостиная большая и светлая.",
        why: "<i>Das Wohnzimmer ist groß und hell</i>: после <i>sein</i> прилагательные окончаний не получают. Обратный порядок тоже подходит."
      },
      {
        q: "Дополни предложение.",
        tr: "Стиральная машина в подвале, а холодильник на кухне.",
        why: "<i>Waschmaschine</i> женского рода (<i>die</i>), <i>Keller</i> берёт <i>im</i> (слитый дательный), <i>Küche</i> требует <i>in der</i>."
      },
      {
        tr: "Ключ лежит на кухонном столе.",
        why: "<i>Der Schlüssel liegt auf dem Küchentisch</i>: ключ лежит горизонтально (<i>liegen</i>), состояние требует дательного падежа, <i>auf dem</i>."
      },
      {
        tr: "Холодильник на кухне, а стиральная машина в подвале.",
        why: "В <i>Küche</i> буква <b>ü</b> краткая и открытая [ʏ], а <b>ch</b> читается [ç] ([ˈkʏçə]); в <i>Keller</i> <b>K</b> произносится с придыханием, а <b>e</b> краткое."
      },
      {
        tr: "Спальня и ванная маленькие, а гостиная большая.",
        why: "В <i>Schlafzimmer</i> сочетание <b>sch</b> читается [ʃ], а ударение падает на <b>Schlaf</b>; в <i>Badezimmer</i> буква <b>a</b> долгая."
      }
    ]
  },
  "lesson:a2-u05-l4": {
    theme: "Поломка в доме",
    title: "Отопление сломано",
    objectives: [
      "сообщить о поломке в управляющую компанию или консьержу",
      "вежливо попросить с помощью Könnten Sie ...?",
      "держать инфинитив в конце предложения"
    ],
    theory: [
      {
        h: "Könnten Sie ...?",
        p: "Чтобы о чём-то попросить незнакомого человека, консьержа или управляющую компанию, используют вежливую форму <strong>Könnten Sie ...?</strong> (<em>Konjunktiv II</em> от <em>können</em>) с <strong>инфинитивом в конце</strong>: <em>Könnten Sie bitte morgen vorbeikommen? Könnten Sie die Heizung reparieren?</em> Столь же вежливая альтернатива это <strong>Würden Sie ...?</strong> с конечным инфинитивом. Чтобы сообщить о проблеме, хватит простых предложений: <em>Die Heizung ist kaputt. Der Wasserhahn tropft. Die Heizung funktioniert nicht.</em>"
      },
      {
        contrast: "Вам эта конструкция знакома: <em>Könnten Sie ...?</em> соответствует русскому «<em>Не могли бы вы ...?</em>», и в обоих языках просьбу смягчает форма сослагательного наклонения (русское «бы», немецкий <em>Konjunktiv II</em>). Совпадает и местоимение: русское «вы» и <em>Sie</em> (в немецком оно всегда с большой буквы и с глаголом в форме третьего лица <strong>множественного</strong> числа: <em>Könnten Sie</em>, <em>Sie sind</em>). Но порядок слов другой: по-русски инфинитив идёт сразу за «могли бы вы» (<em>Не могли бы вы починить отопление?</em>), а по-немецки он уходит <strong>в конец</strong> предложения. Ещё одно отличие: русская краткая форма «сломан, сломана, сломаны» согласуется, а немецкое <em>kaputt</em> после <em>sein</em> не изменяется: <em>Die Heizung ist kaputt, Die Fenster sind kaputt</em>. И не забывайте <em>ist</em>: по-русски «отопление сломано» обходится без глагола, а по-немецки «Die Heizung kaputt» неверно."
      },
      {
        trap: "Инфинитив не идёт сразу за <em>Könnten</em>: он стоит в конце предложения, после всех дополнений. <em>Könnten Sie die Heizung reparieren?</em>, а не «Könnten Sie reparieren die Heizung?». По телефону обычная формула <em>Guten Tag, hier ist Weber</em> (по-русски «Говорит Вебер» или «Это Вебер», но не «Das ist Weber»); <em>Ich bin Weber</em> тоже верно, но для телефона это не типичная формула. Не путайте также <em>der Wasserhahn</em> (водопроводный кран) с <em>der Kran</em>: так называется только подъёмный кран, а русское «кран» в обоих значениях по-немецки разное. Из вежливости оставайтесь на <em>Sie</em>, даже если собеседник моложе."
      },
      {
        tip: "Если просьба срочная, добавьте <em>dringend</em> или <em>so schnell wie möglich</em>, не теряя вежливости: <em>Könnten Sie bitte so schnell wie möglich vorbeikommen?</em> <em>Bitte</em> обычно стоит после местоимения."
      }
    ],
    grammar: {
      title: "Könnten Sie ...? и поломка",
      note: "<b>Könnten Sie</b> + дополнения + <b>инфинитив</b> в конце. Поломка: <b>... ist kaputt</b> или <b>... funktioniert nicht</b>.",
      table: {
        head: ["ситуация", "фраза", "функция"],
        rows: [
          ["представиться", "Guten Tag, hier ist Weber.", "по телефону"],
          ["сообщить", "Die Heizung ist kaputt.", "о поломке"],
          ["сообщить", "Der Wasserhahn tropft.", "о поломке"],
          ["попросить", "Könnten Sie bitte morgen vorbeikommen?", "вежливая просьба"],
          ["попросить", "Würden Sie das bitte reparieren?", "вежливая просьба"]
        ]
      },
      examples: [
        { tr: "Добрый день, это Вебер, Хауптштрассе, 5.", note: "по телефону: hier ist ..." },
        { tr: "Отопление сломано.", note: "после sein kaputt не изменяется" },
        { tr: "Кран на кухне капает.", note: "tropfen: третье лицо единственного числа" },
        { tr: "Не могли бы вы зайти завтра?", note: "инфинитив в конце: vorbeikommen" },
        { tr: "Не могли бы вы починить отопление?", note: "Könnten Sie ... reparieren" },
        { tr: "Не могли бы вы починить его как можно скорее?", note: "Würden Sie ... reparieren" }
      ]
    },
    vocab: [
      "отопление",
      "сломанный, неисправный",
      "работать, функционировать",
      "чинить, ремонтировать",
      "управляющая компания (дома)",
      "консьерж, смотритель дома",
      "ремонт",
      "водопроводный кран",
      "окно",
      "капать",
      "зайти, заглянуть (к кому-то)",
      "срочный"
    ],
    exercises: [
      {
        q: "Как вежливо попросить починить отопление?",
        opts: [
          "Könnten Sie reparieren die Heizung?",
          "Könnten Sie die Heizung reparieren?",
          "Könnten Sie die Heizung repariert?"
        ],
        why: "После <i>Könnten</i> инфинитив стоит <b>в конце</b> предложения: <i>Könnten Sie die Heizung reparieren?</i>."
      },
      {
        q: "Какое предложение является вежливой просьбой?",
        opts: ["Kommen Sie morgen!", "Sie kommen morgen.", "Könnten Sie morgen vorbeikommen?"],
        why: "<b>Könnten Sie ...?</b> это вежливая формула. Два других варианта это приказ и утверждение."
      },
      {
        q: "Вставь: «Die Heizung ist ___.» (сломано)",
        hint: "после sein, без окончания",
        why: "<b>kaputt</b>, с ударением на последнем слоге; после <b>sein</b> слово остаётся без окончания."
      },
      {
        q: "Вставь: «___ Sie bitte morgen vorbeikommen?» (вежливая форма от können)",
        hint: "Konjunktiv II, с Sie",
        why: "<b>Könnten</b>: <i>ich könnte</i>, <i>Sie könnten</i>. С <i>Sie</i> употребляется форма множественного числа."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["отопление", "кран", "консьерж", "управляющая компания"]
      },
      {
        tr: "Не могли бы вы починить отопление, пожалуйста?",
        why: "<i>Könnten Sie bitte die Heizung reparieren</i>: инфинитив замыкает предложение. Подходит и <i>Könnten Sie die Heizung bitte reparieren</i>."
      },
      {
        tr: "Кран на кухне капает.",
        why: "<i>Der Wasserhahn in der Küche tropft</i>: <i>in der Küche</i> это дательный падеж (<i>wo?</i>). Подходит и <i>Der Wasserhahn tropft in der Küche</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Добрый день, это Вебер. Отопление сломано. Не могли бы вы зайти сегодня?",
        why: "По телефону обычная формула <i>hier ist Weber</i> (<i>ich bin Weber</i> тоже верно). Для вежливой просьбы подходят <i>Könnten</i> и <i>Würden</i>; <i>Können</i> тоже верно, но менее вежливо."
      },
      {
        tr: "Добрый день, это Вебер. Отопление сломано. Не могли бы вы зайти сегодня?",
        why: "В <i>Heizung</i> сочетание <b>ei</b> читается [aɪ], как в «май», а <b>z</b> это [ts]; в <i>kaputt</i> ударение падает на последний слог."
      },
      {
        tr: "Не могли бы вы починить кухонный кран, пожалуйста?",
        why: "В <i>Wasserhahn</i> первое <b>h</b> в <i>Hahn</i> это лёгкий выдох, второе не читается и удлиняет <b>a</b>; в <i>Küche</i> сочетание <b>ch</b> читается [ç]."
      }
    ]
  },
  "lesson:a2-u05-test": {
    theme: "Проверка",
    title: "Тест: Дом и район",
    objectives: ["проверить прилагательное после ein, wohin и wo с предлогами, сложные существительные и вежливые просьбы"],
    theory: [
      {
        p: "Десять вопросов по теме. Чтобы сдать, нужно набрать 70%. Не перечитывай уроки во время ответов: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        q: "Вставь: «Ich suche eine ___ Wohnung.» (hell, с окончанием)",
        hint: "женский род, винительный падеж после eine",
        why: "После <i>eine</i> женский род получает <b>-e</b>: <i>helle</i>."
      },
      {
        q: "Вставь: «Das ist ein ___ Haus.» (alt, с окончанием)",
        hint: "средний род, именительный падеж после ein",
        why: "У <i>ein</i> в среднем роде в именительном падеже нет окончания, поэтому его несёт прилагательное: <b>altes</b>."
      },
      {
        q: "Вставь: «Ich stelle die Lampe in ___ Ecke.» (определённый артикль)",
        hint: "wohin?",
        why: "<i>Stellen</i> отвечает на <i>wohin?</i>: винительный падеж женского рода, <b>die</b> Ecke."
      },
      {
        q: "Вставь: «Der Teppich ___ unter dem Tisch.» (liegen)",
        hint: "третье лицо единственного числа",
        why: "Состояние и дательный падеж: <b>liegt</b>."
      },
      {
        q: "Вставь: «Die Küche + der Schrank = ___ Küchenschrank» (определённый артикль)",
        hint: "смотри на последний элемент",
        why: "Род определяет последний элемент: <b>der</b> Schrank, значит <b>der</b> Küchenschrank."
      },
      {
        q: "Какое предложение говорит о том, куда попадает книга (wohin?)?",
        opts: [
          "Ich lege das Buch auf dem Tisch.",
          "Ich lege das Buch auf den Tisch.",
          "Ich liege das Buch auf den Tisch."
        ],
        why: "<i>Legen</i> обозначает направление (<i>wohin?</i>) и требует винительного: <b>auf den Tisch</b>. У <i>liegen</i> нет объекта."
      },
      {
        q: "Какое предложение является вежливой просьбой?",
        opts: ["Sie reparieren die Heizung jetzt.", "Könnten Sie die Heizung reparieren?", "Die Heizung reparieren Sie."],
        why: "<b>Könnten Sie ...?</b> с инфинитивом в конце это вежливая формула."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["отопление", "консьерж", "балкон", "ключ"]
      },
      {
        tr: "Холодильник на кухне, а диван в гостиной.",
        why: "В <i>Kühlschrank</i> буква <b>ü</b> долгая [yː], а <b>sch</b> это [ʃ] ([ˈkyːlʃʁaŋk]); в <i>Sofa</i> ударение падает на <b>o</b>, которое долгое."
      },
      {
        tr: "Я ищу светлую квартиру с большим балконом.",
        why: "В <i>großen</i> буква <b>ß</b> это глухой <b>с</b>; <i>einem großen Balkon</i> это дательный падеж после <i>mit</i>, поэтому <b>-en</b>."
      }
    ]
  },
  "unit:a2-u06": {
    title: "В офисе",
    grammarNote: "Könnten Sie ...? · косвенные вопросы с ob и вопросительным словом · официальное письмо · man · zuerst, dann, danach, außerdem"
  },
  "lesson:a2-u06-l1": {
    theme: "По телефону",
    title: "Не могли бы вы перезвонить мне?",
    objectives: [
      "позвонить и оставить сообщение с помощью Könnten Sie ...?",
      "задать косвенный вопрос с ob или с вопросительным словом",
      "ставить глагол в конец в предложении с ob, wann, wo и dass"
    ],
    theory: [
      {
        h: "Попросить перезвонить и оставить сообщение",
        p: "По телефону с незнакомым человеком используют вежливую форму: <em>Guten Tag, hier ist Weber. Könnten Sie mich bitte zurückrufen?</em> Чтобы оставить сообщение: <em>Könnten Sie Frau Keller etwas ausrichten?</em> Тот, кто отвечает, обычно говорит <em>Ich verbinde Sie</em> (соединяю вас) или <em>Frau Keller ist gerade nicht am Platz</em> (госпожи Келлер сейчас нет на месте). <em>Zurückrufen</em> и <em>ausrichten</em> это отделяемые глаголы: в инфинитиве, после <em>Könnten Sie ...</em>, они остаются целыми и уходят в конец."
      },
      {
        h: "Косвенные вопросы: ob и вопросительное слово",
        p: "Вопрос может входить в состав другого предложения. Если прямой вопрос требует ответа <strong>да/нет</strong> (<em>Ist Herr Weber im Büro?</em>), его вводят с помощью <strong>ob</strong>; если в нём есть <strong>вопросительное слово</strong> (<em>wann, wo, wer, wie, warum</em>), оно остаётся и открывает придаточное. В обоих случаях спрягаемый глагол уходит <strong>в конец</strong>, а перед ним ставится запятая: <em>Ich möchte wissen, ob Herr Weber heute im Büro ist. Ich weiß nicht, wann die Besprechung beginnt. Könnten Sie mir sagen, wo Frau Keller ist?</em> С отделяемым глаголом приставка соединяется с глаголом: <em>Ich weiß nicht, wann er anruft.</em> То же верно для <strong>dass</strong>: <em>Könnten Sie ihr sagen, dass ich morgen wieder anrufe?</em>"
      },
      {
        contrast: "По-русски порядок слов свободный и в косвенном вопросе обычно сохраняется тот же, что в прямом: <em>я не знаю, когда начинается совещание</em> или <em>когда совещание начинается</em>. По-немецки порядок жёсткий, как в придаточном, со спрягаемым глаголом в конце: <em>Ich weiß nicht, wann die Besprechung beginnt</em>, а не «wann beginnt die Besprechung». Запятая перед вопросительным словом и перед <em>dass</em> ставится и там и там, так что здесь вам легче. Частица <em>ли</em> соответствует <em>ob</em>: <em>не знаю, придёт ли он</em>, <em>ich weiß nicht, ob er kommt</em>. Но <em>ли</em> стоит после глагола, а <em>ob</em> стоит в начале придаточного, и глагол после него идёт в конец. Русское <em>если</em> это <em>wenn</em>: <em>если он придёт, ...</em>, то есть условие, а не вопрос."
      },
      {
        trap: "После <em>ob</em> нельзя ставить <em>wenn</em>: <em>Ich weiß nicht, ob er kommt</em>, а не «wenn er kommt». Это ловушка для тех, кто по привычке разговорного русского говорит «не знаю, если он придёт». И запятая перед <em>ob</em>, <em>dass</em> и вопросительным словом обязательна. После <em>Könnten Sie mir sagen</em> вопрос уже не прямой: <em>Könnten Sie mir sagen, wo Frau Keller ist?</em>, а не «wo ist Frau Keller»."
      },
      {
        tip: "Другие полезные формулы: <em>Die Leitung ist besetzt</em> (линия занята), <em>Ich erreiche ihn nicht</em> (я не могу до него дозвониться), <em>Wie ist Ihre Telefonnummer?</em>. При вежливом общении на протяжении всего разговора остаются на <em>Sie</em>."
      }
    ],
    grammar: {
      title: "Könnten Sie ...? и косвенные вопросы",
      note: "<b>Könnten Sie</b> + инфинитив в конце. Косвенный вопрос: <b>ob</b> или вопросительное слово, и спрягаемый глагол <b>в конце</b>. С <b>dass</b> (утверждение, а не вопрос) глагол уходит в конец точно так же: <i>Ich rufe morgen wieder an</i> превращается в <i>..., dass ich morgen wieder anrufe.</i>",
      table: {
        head: ["прямой вопрос", "косвенный вопрос", "вводится словом"],
        rows: [
          ["Ist Herr Weber im Büro?", "..., ob Herr Weber im Büro ist.", "ob (да/нет)"],
          ["Wann beginnt die Besprechung?", "..., wann die Besprechung beginnt.", "wann"],
          ["Wo ist Frau Keller?", "..., wo Frau Keller ist.", "wo"]
        ]
      },
      examples: [
        { tr: "Не могли бы вы перезвонить мне, пожалуйста?", note: "zurückrufen остаётся целым, в конце" },
        { tr: "Не могли бы вы передать госпоже Келлер сообщение?", note: "ausrichten, в конце" },
        { tr: "Я хотел бы узнать, в офисе ли сегодня господин Вебер.", note: "ob: глагол ist уходит в конец" },
        { tr: "Я не знаю, когда начинается совещание.", note: "wann: глагол beginnt уходит в конец" },
        { tr: "Не могли бы вы сказать, где госпожа Келлер?", note: "wo: глагол ist уходит в конец" },
        { tr: "Не могли бы вы сказать ей, что я завтра перезвоню?", note: "dass: anrufe соединяется" }
      ]
    },
    vocab: [
      "звонить по телефону",
      "перезвонить",
      "сообщение",
      "передать, сообщить",
      "внутренний номер",
      "соединить, переключить",
      "автоответчик",
      "дозвониться, связаться",
      "занят",
      "номер телефона",
      "встреча, срок",
      "линия"
    ],
    exercises: [
      {
        q: "Как вежливо попросить, чтобы вам перезвонили?",
        opts: [
          "Könnten Sie mich bitte zurückrufen?",
          "Könnten Sie zurückrufen mich bitte?",
          "Könnten Sie mich bitte zurückrufe?"
        ],
        why: "<i>Könnten Sie</i> + дополнения + <b>целый</b> инфинитив в конце: <i>zurückrufen</i>."
      },
      {
        tr: "Все формы können в Konjunktiv II.",
        why: "<i>könnte, könntest, könnte, könnten, könntet, könnten</i>: <b>ö</b> с умлаутом и <b>-e-</b> Konjunktiv II. У <i>ich</i> и <i>er/sie/es</i> форма одинаковая, а с <i>Sie</i> употребляется <b>könnten</b>."
      },
      {
        q: "Вставь: «Ich weiß nicht, ___ Herr Weber heute im Büro ist.» (ли)",
        hint: "вопрос да/нет",
        why: "Вопрос да/нет становится косвенным с помощью <b>ob</b>, и глагол <i>ist</i> уходит в конец."
      },
      {
        q: "Вставь: «Ich möchte wissen, ___ die Besprechung beginnt.» (когда)",
        hint: "вопросительное слово",
        why: "<b>wann</b> это вопросительное слово, и оно остаётся: <i>..., wann die Besprechung beginnt</i>."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["звонить", "сообщение", "внутренний номер", "занят"]
      },
      {
        tr: "Не могли бы вы перезвонить мне, пожалуйста?",
        why: "<i>Könnten Sie mich bitte zurückrufen</i>: целый инфинитив замыкает предложение. Подходит и <i>Könnten Sie mich zurückrufen, bitte</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Не могли бы вы что-нибудь передать господину Веберу? Я хотел бы узнать, в офисе ли он.",
        why: "<i>Etwas ausrichten</i>: инфинитив остаётся целым, в конце. <i>Wissen, ob ...</i>: вопрос да/нет становится косвенным с <b>ob</b>."
      },
      {
        q: "Ты разговариваешь по телефону с фирмой.",
        setting: "Ты звонишь, чтобы поговорить с госпожой Келлер.",
        lines: [
          { tr: "Фирма Брандт, добрый день." },
          {
            tr: "Представься и попроси соединить тебя с госпожой Келлер.",
            answerTr: "Добрый день, это Вебер. Не могли бы вы соединить меня с госпожой Келлер?"
          },
          { tr: "Госпожи Келлер нет на месте. Что-нибудь ей передать?" },
          {
            tr: "Ответь «да» и попроси сказать ей, что ты перезвонишь завтра.",
            answerTr: "Да, спасибо. Не могли бы вы сказать ей, что я завтра перезвоню?"
          }
        ]
      },
      {
        tr: "Добрый день, это Вебер. Не могли бы вы перезвонить мне, пожалуйста? Я хотел бы узнать, назначена ли встреча на понедельник.",
        why: "В <i>zurückrufen</i> ударение падает на <b>rück</b> (<b>ü</b> краткая [ʏ]); в <i>Könnten</i> <b>ö</b> краткая и открытая [œ]; <i>Weber</i> начинается с <b>w</b> = [v], как русское «в»."
      },
      {
        tr: "Не могли бы вы сказать госпоже Келлер, что я завтра перезвоню?",
        why: "В <i>wieder</i> сочетание <b>ie</b> это долгая <b>i</b> [iː], а начальная <b>w</b> читается [v]; в <i>anrufe</i> ударение падает на <b>an</b>, а глагол стоит в конце после <i>dass</i>."
      }
    ]
  },
  "lesson:a2-u06-l2": {
    theme: "Пишем письмо",
    title: "Уважаемая госпожа Келлер",
    objectives: [
      "начать и закончить официальное письмо формулами Sehr geehrte Frau ... и Mit freundlichen Grüßen",
      "писать вежливые формы Sie, Ihr, Ihnen с большой буквы",
      "попросить подтверждение с помощью Könnten Sie ...?"
    ],
    theory: [
      {
        h: "Начало и конец официального письма",
        p: "У официального письма есть устойчивые формулы. В начале: <strong>Sehr geehrte Frau Keller,</strong> женщине, <strong>Sehr geehrter Herr Weber,</strong> мужчине, <strong>Sehr geehrte Damen und Herren,</strong> нескольким людям или незнакомому адресату. Пишут <em>Frau</em> или <em>Herr</em> и фамилию, без имени. В конце: <strong>Mit freundlichen Grüßen</strong> и ниже имя, без запятой в конце. Само сообщение короткое: <em>Vielen Dank für Ihre E-Mail. Im Anhang finden Sie die Datei. Könnten Sie mir den Termin bitte bestätigen?</em>"
      },
      {
        contrast: "По-русски письмо начинается словами «Уважаемая госпожа Келлер» или «Уважаемый господин Вебер» и заканчивается словами «С уважением». Немецкое <em>Sehr geehrte</em> (буквально «очень почитаемая») это прилагательное без артикля, и поэтому оно получает <strong>-e</strong> с <em>Frau</em> и <strong>-er</strong> с <em>Herr</em>, как русское «уважаемая / уважаемый» согласуется с адресатом. Есть и важное отличие: по-русски к адресату в деловом письме часто обращаются по имени и отчеству («Уважаемая Анна Ивановна»), а по-немецки используют <em>Frau</em> или <em>Herr</em> и <strong>фамилию</strong>, имя в официальном письме не пишут. К взрослой женщине обращаются только <em>Frau</em>: слово <em>Fräulein</em> считается устаревшим. Сходство есть и в написании: русское «Вы» в письме пишут с большой буквы, так же и немецкое <em>Sie</em>. С <em>du</em> письмо начинают словами <em>Liebe Anna,</em> или <em>Lieber Tim,</em> и заканчивают <em>Viele Grüße</em>."
      },
      {
        trap: "Вежливая форма всегда пишется с большой буквы: <em>Sie</em>, <em>Ihr</em>, <em>Ihre</em> и <em>Ihnen</em> (в отличие от русского «вы» в обычной речи, которое с большой буквы пишут только в письме и обращении к одному человеку). Заглавная буква отличает «Вы, Ваш» от <em>sie</em> и <em>ihre</em> (она, они; её, их). В <em>Mit freundlichen Grüßen</em> слово <em>Grüßen</em> стоит во множественном числе и в дательном падеже: не пишите «Mit freundliche Gruß». И не переводите «С уважением» дословно как «Mit Respekt»: в письме принята формула <em>Mit freundlichen Grüßen</em>."
      },
      {
        tip: "Другие формулы: <em>Vielen Dank für Ihre schnelle Antwort</em>, <em>Im Anhang finden Sie ...</em>, <em>Könnten Sie ...?</em> В теме письма (<em>Betreff</em>) достаточно нескольких слов, например <em>Termin am Montag</em>."
      }
    ],
    grammar: {
      title: "Официальный стиль: письмо",
      note: "Начало <b>Sehr geehrte Frau</b> / <b>Sehr geehrter Herr</b> + фамилия; конец <b>Mit freundlichen Grüßen</b>. <b>Sie, Ihre, Ihnen</b> с большой буквы.",
      table: {
        head: ["часть письма", "формула", "значение"],
        rows: [
          ["начало (женщина)", "Sehr geehrte Frau Keller,", "Уважаемая госпожа Келлер"],
          ["начало (мужчина)", "Sehr geehrter Herr Weber,", "Уважаемый господин Вебер"],
          ["начало (несколько человек)", "Sehr geehrte Damen und Herren,", "Уважаемые дамы и господа"],
          ["основная часть", "Vielen Dank für Ihre E-Mail.", "Благодарю за Ваше письмо"],
          ["конец", "Mit freundlichen Grüßen", "С уважением"]
        ]
      },
      examples: [
        { tr: "Уважаемая госпожа Келлер,", note: "Frau: geehrt + e" },
        { tr: "Уважаемый господин Вебер,", note: "Herr: geehrt + er" },
        { tr: "Благодарю за Ваше письмо.", note: "Ihre с большой буквы" },
        { tr: "Во вложении Вы найдёте файл.", note: "глагол на втором месте: finden Sie" },
        { tr: "Не могли бы вы подтвердить мне встречу, пожалуйста?", note: "Könnten Sie ... bestätigen" },
        { tr: "С уважением", note: "Grüßen: множественное число и дательный падеж" }
      ]
    },
    vocab: [
      "электронное письмо",
      "тема (письма)",
      "обращение, приветствие",
      "заключительная формула",
      "вложение",
      "файл",
      "отправитель",
      "отправлять, посылать",
      "прикреплять",
      "подтверждать",
      "сердечный, дружелюбный",
      "официальный"
    ],
    exercises: [
      {
        q: "Какое начало правильное для письма женщине?",
        opts: ["Sehr geehrter Frau Keller,", "Sehr geehrte Frau Keller,", "Sehr geehrt Frau Keller,"],
        why: "<i>Frau</i> женского рода, поэтому прилагательное получает <b>-e</b>: <i>Sehr geehrte Frau Keller,</i>. С <i>Herr</i> было бы <i>geehrter</i>."
      },
      {
        q: "Какая заключительная формула правильная?",
        opts: ["Mit freundlichen Grüßen", "Mit freundliche Grüße", "Mit freundlichem Grüßen"],
        why: "<i>Mit</i> требует дательного падежа, а <i>Grüße</i> стоит во множественном числе: <b>Mit freundlichen Grüßen</b>."
      },
      {
        q: "Вставь: «Sehr ___ Herr Weber,» (geehrt, с окончанием)",
        hint: "мужской род, без артикля",
        why: "С <i>Herr</i> прилагательное без артикля получает <b>-er</b>: <i>Sehr geehrter Herr Weber,</i>."
      },
      {
        q: "Вставь: «Vielen Dank für ___ E-Mail.» (Ваше, с большой буквы)",
        hint: "вежливая форма",
        why: "<b>Ihre</b> с большой буквы это вежливое притяжательное местоимение: Ваше. <i>Ihre</i>, <i>Ihr</i> и <i>Ihnen</i> в официальных письмах пишутся именно так."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["тема", "вложение", "отправитель", "файл"]
      },
      {
        tr: "Во вложении Вы найдёте файл.",
        why: "<i>Im Anhang finden Sie die Datei</i>: глагол на втором месте. Подходят также <i>Sie finden im Anhang die Datei</i>, <i>Sie finden die Datei im Anhang</i> и <i>Die Datei finden Sie im Anhang</i>."
      },
      {
        tr: "Уважаемая госпожа Келлер, благодарю за Ваше письмо.",
        why: "<i>Sehr geehrte Frau Keller, vielen Dank für Ihre E-Mail</i>. Подходит также <i>herzlichen Dank</i> или <i>danke</i>; <i>Ihre</i> пишется с большой буквы."
      },
      {
        q: "Дополни предложение.",
        tr: "Уважаемая госпожа Келлер, благодарю за Ваше письмо. С уважением",
        why: "<i>Sehr geehrte</i> (женский род), <i>Ihre</i> (Ваше, с большой буквы) и <i>Mit freundlichen Grüßen</i> (дательный падеж множественного числа)."
      },
      {
        tr: "Уважаемая госпожа Келлер, благодарю за Ваше письмо. Во вложении Вы найдёте файл. С уважением",
        why: "В <i>Grüßen</i> буква <b>ü</b> долгая [yː], а <b>ß</b> это глухой <b>с</b>; в <i>geehrte</i> слог <b>ge</b> безударный, а ударение падает на <b>ehr</b> с долгим <b>e</b>."
      },
      {
        tr: "Не могли бы вы подтвердить мне встречу, пожалуйста?",
        why: "В <i>Termin</i> ударение падает на последний слог с долгим <b>i</b>; в <i>bestätigen</i> сочетание <b>st</b> после <b>be-</b> читается [ʃt], а ударение падает на <b>stä</b>."
      }
    ]
  },
  "lesson:a2-u06-l3": {
    theme: "Порядки в офисе",
    title: "У нас так принято",
    objectives: [
      "употреблять man с глаголом в третьем лице единственного числа",
      "описывать правила и привычки на рабочем месте",
      "употреблять man с muss, darf и kann"
    ],
    theory: [
      {
        h: "man: любой человек",
        p: "<strong>man</strong> обозначает любого человека, людей вообще, и употребляется для правил и привычек: <em>Bei uns beginnt man um acht Uhr. Hier duzt man sich. In der Mittagspause isst man in der Kantine.</em> Глагол стоит в <strong>третьем лице единственного числа</strong>, хотя по смыслу это множественное число. У глаголов с изменением гласной изменение сохраняется: <em>man isst, man liest, man fährt, man spricht</em>. С модальными глаголами: <em>man muss, man darf, man kann</em>: <em>Hier darf man nicht rauchen. Man muss pünktlich sein.</em> Частый вопрос: <em>Wie sagt man das auf Deutsch?</em>"
      },
      {
        contrast: "По-русски для того же служат неопределённо-личные предложения: подлежащего нет, а глагол стоит в третьем лице <strong>множественного</strong> числа: <em>здесь не курят, в двенадцать обедают, это говорят по-русски</em>. Немецкий подлежащее опустить не может, и вместо него ставит <em>man</em> с глаголом в <strong>единственном</strong> числе: <em>Man isst um zwölf Uhr. Hier raucht man nicht.</em> Русские слова <em>можно, нужно, нельзя</em> соответствуют <em>man darf, man muss, man darf nicht</em>: <em>Hier darf man nicht rauchen</em> это «здесь нельзя курить». В разговорной речи <em>man</em> нередко заменяет и <em>wir</em>: <em>Da trifft man sich um acht.</em>"
      },
      {
        trap: "Русскому говорящему тянет поставить глагол во множественное число, как в «здесь не курят». По-немецки нельзя: <em>man sagt</em>, а не «man sagen», и с модальными <em>man muss</em>, а не «man müssen». И не опускайте подлежащее: «Hier darf nicht rauchen» неверно, нужно <em>Hier darf man nicht rauchen</em>. <em>man</em> это не <em>der Mann</em> (мужчина): у <em>man</em> одна <strong>n</strong> и маленькая буква. Возвратное местоимение <em>sich</em>: <em>Man duzt sich</em>, <em>Man trifft sich um acht</em>. И ещё одна ловушка: русское «нельзя» бывает и «запрещено», и «невозможно»; по-немецки это разные слова: <em>man darf nicht</em> (запрещено) и <em>man kann nicht</em> (невозможно)."
      },
      {
        tip: "Чтобы ввести правило офиса, начните с <em>Hier</em>, <em>Bei uns</em> или <em>In der Firma</em>; глагол остаётся на втором месте: <em>Bei uns beginnt man um acht Uhr.</em> Для «ты» и «вы»: <em>duzen</em> и <em>siezen</em>: <em>Den Chef siezt man hier.</em> Это соответствует русскому «говорить на «ты» / на «вы»»."
      }
    ],
    grammar: {
      title: "man + третье лицо единственного числа",
      note: "<b>man</b> всегда подлежащее; глагол стоит в <b>третьем лице единственного числа</b>: <b>man isst, man muss, man darf</b>.",
      table: {
        head: ["глагол", "с man", "пример"],
        rows: [
          ["essen", "man isst", "In der Kantine isst man warm."],
          ["sagen", "man sagt", "Wie sagt man das auf Deutsch?"],
          ["müssen", "man muss", "Man muss pünktlich sein."],
          ["dürfen", "man darf", "Hier darf man nicht rauchen."],
          ["duzen", "man duzt sich", "Hier duzt man sich."]
        ]
      },
      examples: [
        { tr: "Здесь все говорят друг другу «ты».", note: "man duzt sich: третье лицо единственного числа" },
        { tr: "У нас начинают в восемь.", note: "инверсия после Bei uns: beginnt man" },
        { tr: "В обеденный перерыв обедают в столовой.", note: "essen меняет гласную: man isst" },
        { tr: "Здесь нельзя курить.", note: "man darf, с nicht" },
        { tr: "Как это сказать по-немецки?", note: "man sagt, а не man sagen" },
        { tr: "Нужно быть пунктуальным.", note: "man muss" }
      ]
    },
    vocab: [
      "офис",
      "коллега (м.)",
      "коллега (ж.)",
      "начальник, шеф",
      "обеденный перерыв",
      "столовая",
      "принтер",
      "рабочее время",
      "пунктуальный",
      "говорить на «ты»",
      "говорить на «вы»",
      "обычный, принятый"
    ],
    exercises: [
      {
        q: "Какое предложение правильное?",
        opts: [
          "Hier arbeiten man bis fünf Uhr.",
          "Hier arbeitet man bis fünf Uhr.",
          "Hier arbeitest man bis fünf Uhr."
        ],
        why: "С <i>man</i> глагол стоит в третьем лице единственного числа: <b>arbeitet</b>."
      },
      {
        q: "Как сказать «В Германии рано обедают»?",
        opts: [
          "In Deutschland isst man früh.",
          "In Deutschland essen man früh.",
          "In Deutschland esst man früh."
        ],
        why: "<i>Essen</i> меняет гласную в третьем лице единственного числа: <i>er isst</i>, значит <b>man isst</b>."
      },
      {
        q: "Какие предложения правильные?",
        opts: [
          "Man darf hier nicht rauchen.",
          "Man muss pünktlich sein.",
          "Man müssen pünktlich sein.",
          "Wie sagt man das auf Deutsch?",
          "Man fahren mit dem Bus."
        ],
        why: "С <i>man</i> и модальный глагол стоит в третьем лице единственного числа: <i>man muss</i>, а не «man müssen». <i>Man fahren</i> неверно: нужно <i>man fährt</i>."
      },
      {
        q: "Вставь: «In der Kantine ___ man mittags warm.» (essen)",
        hint: "третье лицо единственного числа, меняется гласная",
        why: "<b>isst</b>: <i>essen</i> меняет <i>e</i> на <i>i</i>, и после <i>man</i> употребляется именно эта форма."
      },
      {
        q: "Вставь: «Wie ___ man das auf Deutsch?» (sagen)",
        hint: "третье лицо единственного числа",
        why: "<b>sagt</b>: <i>man</i> требует третьего лица единственного числа."
      },
      {
        tr: "У нас начинают в восемь.",
        why: "<i>Bei uns beginnt man um acht Uhr</i>. Подходят также <i>Man beginnt bei uns um acht Uhr</i> и <i>Um acht Uhr beginnt man bei uns</i>: глагол остаётся на втором месте."
      },
      {
        tr: "Здесь все говорят друг другу «ты».",
        why: "<i>Hier duzt man sich</i>. Подходит и <i>Man duzt sich hier</i>. <i>Sich</i> это возвратное местоимение для <i>man</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Здесь нужно быть пунктуальным, и нельзя курить.",
        why: "<i>Hier muss man pünktlich sein, und man darf nicht rauchen.</i> Для «нельзя курить» (запрещено) по-немецки говорят <i>man darf nicht rauchen</i>. <i>Man kann nicht rauchen</i> означало бы, что курить невозможно, а не запрещено."
      },
      {
        tr: "У нас начинают в восемь. В обеденный перерыв обедают в столовой. Здесь все говорят друг другу «ты».",
        why: "В <i>isst</i> сочетание <b>ss</b> это глухой <b>с</b>, а <b>i</b> краткая; в <i>Kantine</i> ударение падает на <b>ti</b> с долгой <b>i</b> [kanˈtiːnə]."
      },
      {
        tr: "Здесь нужно быть пунктуальным, а в офисе нельзя курить.",
        why: "В <i>pünktlich</i> буква <b>ü</b> краткая [ʏ], <b>n</b> перед <b>k</b> это заднеязычный носовой [ŋ], а конечное <b>ch</b> после <b>i</b> читается [ç]."
      }
    ]
  },
  "lesson:a2-u06-l4": {
    theme: "Совещание",
    title: "На совещании",
    objectives: [
      "упорядочивать выступления с помощью zuerst, dann, danach и außerdem",
      "ставить глагол сразу после этих слов, перед подлежащим",
      "сделать предложение и выразить согласие"
    ],
    theory: [
      {
        h: "zuerst, dann, danach, außerdem",
        p: "<strong>zuerst</strong> (сначала), <strong>dann</strong> (потом), <strong>danach</strong> (после этого, затем) и <strong>außerdem</strong> (кроме того) могут открывать предложение. Когда они стоят на <strong>первом месте</strong>, спрягаемый глагол идёт <strong>сразу за ними</strong>, а подлежащее после него: <em>Zuerst besprechen wir die Tagesordnung. Dann diskutieren wir den Vorschlag. Danach schreibt Anna das Protokoll. Außerdem brauchen wir einen neuen Drucker.</em> Они могут стоять и дальше, после подлежащего: <em>Wir besprechen zuerst die Tagesordnung.</em> Для предложения: <em>Ich schlage vor, dass wir einen neuen Termin machen.</em> Для согласия: <em>Ich bin einverstanden. Ich stimme zu.</em>"
      },
      {
        contrast: "По-русски порядок слов свободный: <em>сначала мы обсудим повестку</em> и <em>сначала обсудим мы повестку</em> оба звучат нормально, и слова <em>сначала, потом, затем, кроме того</em> порядок не меняют. Поэтому русскому говорящему естественно оставить подлежащее перед глаголом, но по-немецки спрягаемый глагол при начале предложения с этих слов остаётся на втором месте: <em>Zuerst besprechen wir ...</em>, а не «Zuerst wir besprechen». Русское «до» и «сначала» нужно различать: «сначала» это <em>zuerst</em>, а «перед совещанием» это <em>vor</em> + дательный падеж: <em>vor der Besprechung</em>. А русское «предлагаю + инфинитив» (<em>предлагаю назначить новую встречу</em>) по-немецки передаётся придаточным с <em>dass</em>: <em>Ich schlage vor, dass wir einen neuen Termin machen.</em> Русскому «Я согласен» без глагола соответствует <em>Ich bin einverstanden</em> с обязательным <em>sein</em>."
      },
      {
        trap: "Если в начале стоят <em>zuerst, dann, danach, außerdem</em>, то <em>wir besprechen</em> превращается в <em>besprechen wir</em>. Отделяемый глагол остаётся разделённым: <em>Danach fängt Anna an.</em> После <em>dass</em>, напротив, спрягаемый глагол уходит в конец: <em>Ich schlage vor, dass wir einen neuen Termin machen.</em> После <em>glauben</em> и <em>meinen</em> можно и опустить <em>dass</em>, и тогда глагол возвращается на второе место: <em>Ich meine, wir machen einen neuen Termin.</em>"
      },
      {
        tip: "Чтобы вежливо не согласиться: <em>Das sehe ich anders.</em> Чтобы попросить слова или перерыв: <em>Ich habe eine Frage. Könnten wir eine Pause machen?</em> Перечисление в три шага строится с <em>zuerst, dann, danach</em>, а ещё один пункт добавляется с помощью <em>außerdem</em>."
      }
    ],
    grammar: {
      title: "zuerst, dann, danach, außerdem: глагол сразу после",
      note: "Если <b>zuerst, dann, danach, außerdem</b> стоят на первом месте, спрягаемый глагол стоит на <b>втором</b> месте, а подлежащее идёт после него.",
      table: {
        head: ["слово", "значение", "пример"],
        rows: [
          ["zuerst", "сначала", "Zuerst besprechen wir die Tagesordnung."],
          ["dann", "потом", "Dann diskutieren wir den Vorschlag."],
          ["danach", "после этого, затем", "Danach schreibt Anna das Protokoll."],
          ["außerdem", "кроме того", "Außerdem brauchen wir einen neuen Drucker."]
        ]
      },
      examples: [
        { tr: "Сначала мы обсудим повестку дня.", note: "zuerst: глагол + подлежащее" },
        { tr: "Потом мы обсудим предложение.", note: "dann: diskutieren wir" },
        { tr: "После этого Анна напишет протокол.", note: "danach: schreibt Anna" },
        { tr: "Кроме того, нам нужен новый принтер.", note: "außerdem: brauchen wir" },
        { tr: "Я предлагаю назначить новую встречу.", note: "dass: глагол уходит в конец" },
        { tr: "Я согласен.", note: "einverstanden с sein" }
      ]
    },
    vocab: [
      "совещание",
      "предложение",
      "повестка дня",
      "результат",
      "протокол",
      "пункт",
      "предлагать",
      "соглашаться, одобрять",
      "согласный",
      "сначала, прежде всего",
      "после этого, затем",
      "кроме того"
    ],
    exercises: [
      {
        q: "Какое предложение правильное?",
        opts: [
          "Zuerst wir besprechen die Tagesordnung.",
          "Zuerst besprechen wir die Tagesordnung.",
          "Zuerst wir die Tagesordnung besprechen."
        ],
        why: "Если <i>zuerst</i> стоит на первом месте, глагол идёт сразу за ним, а потом подлежащее: <b>Zuerst besprechen wir ...</b>."
      },
      {
        q: "Вставь: «Zuerst besprechen wir die Tagesordnung, ___ diskutieren wir den Vorschlag.» (потом)",
        hint: "возможны два слова",
        why: "Подходят <b>dann</b> и <b>danach</b>: оба открывают предложение, и глагол идёт сразу за ними."
      },
      {
        q: "Вставь: «Außerdem ___ wir einen neuen Drucker.» (brauchen)",
        hint: "настоящее время, wir",
        why: "<b>brauchen</b>: после <i>außerdem</i> глагол стоит на втором месте, потом <i>wir</i>."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["предложение", "повестка дня", "результат", "протокол"]
      },
      {
        tr: "После этого Анна пишет протокол.",
        why: "<i>Danach schreibt Anna das Protokoll</i>: глагол стоит сразу после <i>danach</i>. Подходит и <i>Anna schreibt danach das Protokoll</i>."
      },
      {
        tr: "Кроме того, у меня есть вопрос.",
        why: "<i>Außerdem habe ich eine Frage</i>: глагол стоит перед подлежащим. Подходит и <i>Ich habe außerdem eine Frage</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Сначала мы обсудим предложение. Потом Анна напишет протокол.",
        why: "<i>Zuerst besprechen wir den Vorschlag. Dann schreibt Anna das Protokoll.</i> Для «потом» подходят <i>dann</i> и <i>danach</i>."
      },
      {
        q: "Ты на совещании.",
        setting: "Начальник спрашивает, с чего начать.",
        lines: [
          { tr: "Добрый день! Сегодня у нас много работы. С чего начнём?" },
          {
            tr: "Ответь, что сначала вы обсудите повестку дня.",
            answerTr: "Сначала мы обсудим повестку дня."
          },
          { tr: "Хорошо. А потом?" },
          {
            tr: "Ответь, что потом вы обсудите предложение господина Вебера.",
            answerTr: "Потом мы обсудим предложение господина Вебера."
          }
        ]
      },
      {
        tr: "Сначала мы обсудим повестку дня. Потом обсудим предложение. Кроме того, Анна напишет протокол.",
        why: "В <i>Besprechung</i> сочетание <b>sp</b> после <b>Be-</b> читается [ʃp], а <b>ch</b> это [ç]; в <i>Protokoll</i> ударение падает на последний слог; в <i>außerdem</i> буква <b>ß</b> это глухой <b>с</b>."
      },
      {
        tr: "Я предлагаю сначала обсудить повестку дня.",
        why: "В <i>vor</i> буква <b>v</b> читается [f], а в <i>schlage</i> сочетание <b>sch</b> это [ʃ]; <i>zuerst</i> читается [tsuˈʔeːɐ̯st], где <b>z</b> = [ts]."
      }
    ]
  },
  "lesson:a2-u06-test": {
    theme: "Проверка",
    title: "Тест: В офисе",
    objectives: ["проверить вежливые просьбы, косвенные вопросы, официальное письмо, man и слова последовательности"],
    theory: [
      {
        p: "Десять вопросов по теме. Чтобы сдать, нужно набрать 70%. Не перечитывай уроки во время ответов: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        tr: "Проспрягай können в Konjunktiv II: du, wir, ihr.",
        why: "<i>könntest, könnten, könntet</i>: <b>ö</b> с умлаутом и <b>-e-</b> Konjunktiv II."
      },
      {
        q: "Вставь: «Ich weiß nicht, ___ Herr Weber im Büro ist.» (ли)",
        hint: "вопрос да/нет",
        why: "Вопрос да/нет становится косвенным с помощью <b>ob</b>, и глагол уходит в конец."
      },
      {
        q: "Вставь: «Hier ___ man pünktlich sein.» (müssen)",
        hint: "третье лицо единственного числа",
        why: "<b>muss</b>: с <i>man</i> модальный глагол стоит в третьем лице единственного числа."
      },
      {
        q: "Вставь: «Sehr ___ Frau Keller,» (geehrt, с окончанием)",
        hint: "женский род, без артикля",
        why: "С <i>Frau</i> прилагательное без артикля получает <b>-e</b>: <i>geehrte</i>."
      },
      {
        q: "Вставь: «Zuerst ___ wir die Tagesordnung.» (besprechen)",
        hint: "глагол перед подлежащим",
        why: "После <i>zuerst</i> идёт глагол, потом подлежащее: <b>besprechen wir</b>."
      },
      {
        q: "Какое предложение является вежливой просьбой?",
        opts: ["Rufen Sie mich zurück!", "Könnten Sie mich bitte zurückrufen?", "Sie rufen mich zurück."],
        why: "<b>Könnten Sie ...?</b> с инфинитивом в конце это вежливая формула; два других варианта это приказ и утверждение."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["сообщение", "тема (письма)", "совещание", "коллега"]
      },
      {
        tr: "Не могли бы вы подтвердить мне встречу, пожалуйста?",
        why: "<i>Könnten Sie mir den Termin bitte bestätigen</i>: инфинитив замыкает предложение. Подходит и <i>Könnten Sie mir bitte den Termin bestätigen</i>."
      },
      {
        tr: "Я хотел бы узнать, в офисе ли сегодня господин Вебер. Не могли бы вы перезвонить мне, пожалуйста?",
        why: "В <i>Büro</i> буква <b>ü</b> это [y], а ударение падает на <b>ro</b>; в <i>ich</i> сочетание <b>ch</b> это [ç]; в <i>wissen</i> <b>w</b> это [v], а <b>ss</b> это глухой <b>с</b>."
      },
      {
        tr: "У нас начинают в восемь, и сначала мы обсуждаем повестку дня.",
        why: "В <i>acht</i> сочетание <b>ch</b> после <b>a</b> это [x]; в <i>Bei</i> сочетание <b>ei</b> это [aɪ]; в <i>zuerst</i> <b>z</b> это [ts], а гласные <b>u</b> и <b>e</b> произносятся раздельно."
      }
    ]
  }
});

LINGUAI.addStrings("ru", {
  "unit:a2-u07": {
    title: "Праздники и обычаи",
    grammarNote: "gratulieren и другие глаголы с Dativ · даты (am 3. Oktober) · Hast du Lust, ... zu ...? · прилагательное в роли наречия · normalerweise, leider, hoffentlich"
  },
  "lesson:a2-u07-l1": {
    theme: "Поздравления и подарки",
    title: "Поздравляю!",
    objectives: [
      "поздравлять с помощью gratulieren и Herzlichen Glückwunsch",
      "употреблять Dativ с gratulieren, schenken и danken",
      "называть дату с am и порядковым числительным (am 3. Oktober)"
    ],
    theory: [
      {
        h: "Как поздравить",
        p: "Чтобы поздравить кого-то, есть глагол <strong>gratulieren</strong>: человек стоит в <strong>дательном падеже</strong> (Dativ), а повод вводится через <strong>zu</strong> + Dativ, то есть <em>zum</em> (<em>zu dem</em>, мужской и средний род) или <em>zur</em> (<em>zu der</em>, женский род): <em>Ich gratuliere dir zum Geburtstag. Wir gratulieren euch zur Hochzeit.</em> Как устойчивая формула, без глагола: <em>Herzlichen Glückwunsch zum Geburtstag!</em> или <em>Alles Gute zum Geburtstag!</em> К праздникам: <em>Frohe Weihnachten!</em> и <em>Frohes neues Jahr!</em>"
      },
      {
        h: "Дарить и благодарить: снова Dativ",
        p: "<strong>schenken</strong> (дарить) и <strong>danken</strong> (благодарить) тоже требуют человека в Dativ: <em>Ich schenke meiner Schwester ein Buch. Ich danke dir für das Geschenk.</em> При <em>schenken</em> подаренная вещь стоит в винительном падеже (Akkusativ: <em>ein Buch</em>); при <em>danken</em> причина вводится через <strong>für</strong> + Akkusativ."
      },
      {
        h: "Даты: am + порядковое числительное",
        p: "Дата выражается с <strong>am</strong> и <strong>порядковым числительным</strong>. Пишется с точкой: <em>am 3. Oktober</em>, а читается <em>am dritten Oktober</em>. Точка после числа как раз показывает, что это порядковое числительное. До 19 к числу, как правило, добавляется <em>-ten</em> (<em>am vierten, am zwölften</em>), начиная с 20 — <em>-sten</em> (<em>am zwanzigsten, am dreißigsten</em>); <em>am zweiten</em> (2.) образуется по правилу; особые формы у <em>am ersten</em> (1.), <em>am dritten</em> (3.), <em>am siebten</em> (7.) и <em>am achten</em> (8.). Чтобы сказать, когда у тебя день рождения: <em>Wann hast du Geburtstag? Am 3. Oktober.</em> или <em>Ich habe am 3. Oktober Geburtstag.</em>"
      },
      {
        contrast: "По-русски поздравляют <em>кого</em> (винительный падеж) <em>с чем</em> (творительный): «поздравляю тебя с днём рождения». По-немецки человек стоит в Dativ, а русское «с» превращается в <em>zu</em>: <em>ich gratuliere <b>dir</b> <b>zum</b> Geburtstag</em>. «Благодарить» по-русски тоже требует винительного («благодарю тебя»), а <em>danken</em> требует Dativ: <em>ich danke <b>dir</b></em>. «Дарить» совпадает: «дарю тебе» = <em>ich schenke <b>dir</b></em>. Дата по-русски стоит в родительном падеже («третьего октября»); по-немецки для любого дня нужны <em>am</em> и порядковое числительное: <em>am 3. Oktober</em>, <em>am dritten Oktober</em>."
      },
      {
        trap: "Нельзя сказать «ich danke dich» или «ich gratuliere dich»: это дословный перенос русского винительного, а по-немецки нужно <em>dir</em>. Русское «с» нельзя переводить как <em>mit</em>: не «mit Geburtstag», а <em>zum Geburtstag</em>. Что нужно, <em>zum</em> или <em>zur</em>, зависит от рода: <em>der Geburtstag</em> → <em>zum</em>, <em>die Hochzeit</em> → <em>zur</em>, <em>das Fest</em> → <em>zum</em>. В дате часто забывают точку: <em>am 3 Oktober</em> выглядит как количественное число, а по-немецки правильно <em>am 3. Oktober</em>."
      },
      {
        tip: "Целая фраза для открытки: <em>Liebe Anna, herzlichen Glückwunsch zum Geburtstag! Ich schenke dir ein Buch.</em> Месяц называется с <em>im</em> (<em>im Oktober</em>), конкретный день с <em>am</em> (<em>am 3. Oktober</em>)."
      }
    ],
    grammar: {
      title: "Глаголы с Dativ и даты",
      note: "<b>gratulieren, schenken, danken</b>: человек стоит в <b>Dativ</b>. Повод: <b>zum / zur</b> + Dativ. Дата: <b>am</b> + порядковое числительное с точкой, <b>am 3. Oktober</b>.",
      table: {
        head: ["глагол", "человек (Dativ)", "остальная часть предложения"],
        rows: [
          ["gratulieren", "Ich gratuliere dir", "zum Geburtstag."],
          ["schenken", "Ich schenke meiner Schwester", "ein Buch."],
          ["danken", "Ich danke dir", "für das Geschenk."],
          ["Geburtstag haben", "Ich habe", "am 3. Oktober Geburtstag."]
        ]
      },
      examples: [
        { tr: "Поздравляю тебя с днём рождения.", note: "gratulieren + dir; zum = zu dem" },
        { tr: "С днём рождения!", note: "устойчивая формула, без глагола" },
        { tr: "Поздравляем вас со свадьбой.", note: "zur = zu der (die Hochzeit женского рода)" },
        { tr: "Мой день рождения 3 октября.", note: "am + порядковое числительное с точкой" },
        { tr: "Я дарю сестре книгу.", note: "meiner Schwester: Dativ женского рода" },
        { tr: "Благодарю тебя за подарок.", note: "danken + Dativ; für + Akkusativ" }
      ]
    },
    vocab: [
      "день рождения",
      "подарок",
      "свадьба",
      "поздравление, пожелание",
      "поздравлять",
      "дарить",
      "благодарить",
      "праздник, торжество",
      "торт, пирог",
      "праздновать",
      "праздник (в кругу друзей), вечеринка",
      "свеча"
    ],
    exercises: [
      {
        q: "Как поздравить друга с днём рождения?",
        opts: [
          "Ich gratuliere dir zum Geburtstag.",
          "Ich gratuliere dich zum Geburtstag.",
          "Ich gratuliere dir für Geburtstag."
        ],
        why: "<i>Gratulieren</i> требует человека в Dativ (<b>dir</b>), а повод вводится через <b>zu</b> + Dativ: <i>zum Geburtstag</i>."
      },
      {
        q: "Как сказать «Мой день рождения 3 октября»?",
        opts: [
          "Mein Geburtstag ist an 3. Oktober.",
          "Mein Geburtstag ist am 3. Oktober.",
          "Mein Geburtstag ist im 3. Oktober."
        ],
        why: "Для даты нужны <b>am</b> и порядковое числительное с точкой: <i>am 3. Oktober</i>. <i>Im</i> употребляется для целого месяца: <i>im Oktober</i>."
      },
      {
        q: "Что сказать тому, кто женится или выходит замуж?",
        opts: [
          "Herzlichen Glückwunsch zum Hochzeit!",
          "Herzlichen Glückwunsch in der Hochzeit!",
          "Herzlichen Glückwunsch zur Hochzeit!"
        ],
        why: "<i>Die Hochzeit</i> женского рода: <b>zur</b> = <i>zu der</i>. <i>Zum</i> подошло бы к существительному мужского или среднего рода."
      },
      {
        q: "Вставь: «Ich schenke ___ Schwester ein Buch.» (моей сестре)",
        opts: ["meiner", "meine", "meinem"],
        why: "<i>Schenken</i> требует человека в Dativ, а <i>die Schwester</i> женского рода: <b>meiner</b>. <i>Meinem</i> — Dativ мужского и среднего рода."
      },
      {
        q: "Вставь: «Ich gratuliere ___ zum Geburtstag.» (тебе)",
        hint: "Dativ от du",
        why: "<b>dir</b> — Dativ от <i>du</i>: <i>Ich gratuliere dir zum Geburtstag.</i>"
      },
      {
        q: "Вставь: «Mein Geburtstag ist ___ 3. Oktober.» (в)",
        hint: "предлог для даты",
        why: "С датой употребляется <b>am</b>: <i>am 3. Oktober</i>."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["день рождения", "подарок", "свадьба", "пожелание"]
      },
      {
        tr: "Я поздравляю Тима с днём рождения. (глагол: gratulieren)",
        why: "<i>Ich gratuliere Tim zum Geburtstag</i>. Подходят также <i>Zum Geburtstag gratuliere ich Tim</i> и <i>Ich gratuliere Tim zu seinem Geburtstag</i>."
      },
      {
        tr: "С днём рождения, Анна! Я поздравляю тебя и дарю тебе книгу.",
        why: "В <i>Glückwunsch</i> <b>ü</b> краткая [ʏ], <b>ck</b> читается [k], а <b>sch</b> — [ʃ]; в <i>herzlichen</i> <b>z</b> читается [ts], а <b>ch</b> после <b>i</b> — [ç]; в <i>gratuliere</i> <b>ie</b> — долгая <b>i</b> [iː]."
      },
      {
        tr: "Я поздравляю сестру с днём рождения и дарю ей книгу.",
        why: "В <i>Schwester</i> <b>sch</b> читается [ʃ], а <b>w</b> — [v]; в <i>Geburtstag</i> ударение падает на <b>bur</b>, а конечная <b>g</b> читается [k]."
      }
    ]
  },
  "lesson:a2-u07-l2": {
    theme: "Приглашения",
    title: "Хочешь прийти?",
    objectives: [
      "приглашать с помощью Hast du Lust, ... zu ...?",
      "отвечать на приглашение: принимать и отказываться",
      "ставить zu перед инфинитивом, а у отделяемого глагола внутрь (mitzukommen)"
    ],
    theory: [
      {
        h: "Hast du Lust, ... zu ...?",
        p: "Чтобы пригласить кого-то, говорят <strong>Hast du Lust, ...</strong>, а затем ставят второй глагол в инфинитиве: перед ним стоит <strong>zu</strong>, а сам инфинитив уходит <strong>в конец</strong>: <em>Hast du Lust, am Samstag zu meiner Party zu kommen? Ich habe Lust, ins Kino zu gehen. Ich habe keine Zeit, am Samstag zu kommen.</em> Так работают и другие выражения, например <em>Es ist schön, ...</em> или <em>Ich habe vor, ...</em> (см. справку по грамматике)."
      },
      {
        h: "Отделяемые глаголы и запятая",
        p: "У отделяемого глагола <strong>zu стоит посередине</strong>, между приставкой и глаголом, и всё пишется одним словом: <em>mitkommen</em> → <em>Hast du Lust, mitzukommen?</em>; <em>einladen</em> → <em>Es ist schön, Freunde einzuladen.</em> <strong>Запятая</strong> обязательна, когда группа с <em>zu</em> зависит от существительного вроде <em>Lust</em> или <em>Zeit</em> (<em>Hast du Lust, mitzukommen?</em>) или от слова, которое на неё указывает; в остальных случаях, например после глагола (<em>Ich versuche zu schlafen</em>), она часто необязательна."
      },
      {
        contrast: "По-русски после «хочешь», «есть желание», «нет времени» стоит просто инфинитив: «Хочешь пойти в кино?», «У меня нет времени приехать». По-немецки перед инфинитивом нужно <em>zu</em> (после <em>Lust haben</em>, <em>Zeit haben</em>, <em>vorhaben</em> и т. п.), и инфинитив уходит в конец группы; у отделяемых глаголов <em>zu</em> встаёт внутрь слова: <em>mitzukommen</em>, <em>anzurufen</em>. Зато после модальных глаголов (<em>können, müssen, wollen</em>) <em>zu</em> <strong>нет</strong>, как и по-русски нет «чтобы»: <em>Kannst du kommen?</em> (можешь прийти?). Запятая здесь тебе знакома: по-русски она тоже стоит перед придаточной частью."
      },
      {
        trap: "Нельзя написать «zu mitkommen» или «mit zu kommen»: правильная форма <em>mitzukommen</em>, одним словом. И нельзя сказать «Hast du Lust, kommen?», как по-русски «Хочешь прийти?»: нужно <em>zu</em>, <em>Hast du Lust, zu kommen?</em>. После модального глагола, наоборот, <em>zu</em> не ставится: <em>Ich kann kommen</em>, а не «Ich kann zu kommen»."
      },
      {
        tip: "Чтобы ответить: <em>Danke für die Einladung! Ich komme gern.</em> или <em>Ich sage gern zu</em> (принимаю приглашение). Чтобы отказаться: <em>Leider habe ich keine Zeit.</em> или <em>Leider muss ich absagen.</em> Чтобы пригласить: <em>Ich lade dich zu meiner Party ein.</em>"
      }
    ],
    grammar: {
      title: "zu + инфинитив",
      note: "<b>zu</b> + инфинитив <b>в конце</b>: <i>Ich habe Lust, ins Kino zu gehen.</i> Отделяемый глагол: <b>zu</b> посередине (<i>mitzukommen</i>). После существительного (<i>Lust</i>, <i>Zeit</i>): <b>запятая</b> обязательна. После модального глагола <i>zu</i> нет.",
      table: {
        head: ["конструкция", "пример", "примечание"],
        rows: [
          ["Lust haben", "Ich habe Lust, ins Kino zu gehen.", "zu перед инфинитивом, в конце"],
          ["keine Zeit haben", "Ich habe keine Zeit, am Samstag zu kommen.", "после существительного Zeit запятая обязательна"],
          ["отделяемый глагол", "Hast du Lust, mitzukommen?", "zu посередине: mitzukommen"],
          ["модальный глагол", "Kannst du kommen?", "zu нет"]
        ]
      },
      examples: [
        { tr: "Хочешь пойти с нами?", note: "mitkommen: zu посередине, mitzukommen" },
        { tr: "Хочешь прийти в субботу ко мне на вечеринку?", note: "после существительного Lust запятая обязательна" },
        { tr: "Мне хочется пойти в кино.", note: "zu gehen: zu перед инфинитивом" },
        { tr: "У меня нет времени прийти в субботу.", note: "keine Zeit, ... zu kommen" },
        { tr: "Приятно приглашать друзей.", note: "einladen: zu посередине, einzuladen" },
        { tr: "Спасибо за приглашение! Я с удовольствием приду.", note: "ответ на приглашение" }
      ]
    },
    vocab: [
      "приглашение",
      "приглашать",
      "желание, охота",
      "пойти с кем-то, прийти тоже",
      "отказаться (от приглашения)",
      "принять (приглашение)",
      "идея",
      "гость",
      "визит, гости",
      "сюрприз",
      "заглянуть (в гости)",
      "время"
    ],
    exercises: [
      {
        q: "Как пригласить друга пойти с тобой?",
        opts: [
          "Hast du Lust, mitzukommen?",
          "Hast du Lust, zu mitkommen?",
          "Hast du Lust, mitkommen zu?"
        ],
        why: "У отделяемого глагола <b>zu</b> стоит посередине, всё одним словом: <i>mitzukommen</i>."
      },
      {
        q: "Вставь: «Hast du Lust, heute Abend ins Kino ___ gehen?»",
        hint: "короткое слово перед инфинитивом",
        why: "<b>zu</b> стоит прямо перед инфинитивом: <i>ins Kino zu gehen</i>."
      },
      {
        q: "Вставь: «Hast du ___, mitzukommen?» (желание)",
        hint: "существительное, с заглавной буквы",
        why: "<b>Lust</b> haben: <i>Hast du Lust, mitzukommen?</i>"
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["приглашать", "отказаться", "принять (приглашение)", "сюрприз"]
      },
      {
        tr: "Хочешь заглянуть к нам в гости?",
        why: "<i>Hast du Lust, uns zu besuchen?</i>: запятая после <i>Lust</i>, <i>zu</i> прямо перед <i>besuchen</i>, в конце."
      },
      {
        tr: "Хочешь пойти в кино?",
        why: "<i>Hast du Lust, ins Kino zu gehen?</i> Подходит и <i>in das Kino</i>. <i>Zu gehen</i> завершает предложение."
      },
      {
        q: "Дополни предложение.",
        tr: "Спасибо за приглашение! Мне хочется прийти на вашу вечеринку.",
        why: "<i>Die Einladung</i> — приглашение. <i>Zu eurer Party zu kommen</i>: первое <b>zu</b> — предлог, второе вводит инфинитив."
      },
      {
        q: "Тебя приглашают на вечеринку.",
        setting: "Подруга приглашает тебя на свою субботнюю вечеринку.",
        lines: [
          { tr: "Привет! В субботу у меня вечеринка. Хочешь прийти?" },
          {
            tr: "Поблагодари за приглашение и скажи, что с удовольствием придёшь.",
            answerTr: "Спасибо за приглашение! Я с удовольствием приду."
          },
          { tr: "Отлично! Можешь принести торт?" },
          {
            tr: "Ответь «да» и скажи, что тебе хочется испечь торт.",
            answerTr: "Да, с удовольствием. Мне хочется испечь торт."
          }
        ]
      },
      {
        tr: "Хочешь прийти в субботу ко мне на вечеринку? К сожалению, у меня нет времени, но спасибо за приглашение!",
        why: "В <i>Einladung</i> <b>ei</b> читается [aɪ]; в <i>Samstag</i> начальная <b>s</b> звонкая [z]; в <i>Zeit</i> <b>z</b> читается [ts], а <b>ei</b> — [aɪ]."
      },
      {
        tr: "Хочешь пойти со мной в кино?",
        why: "В <i>Kino</i> <b>i</b> долгая [iː]; в <i>mit</i> <b>i</b> краткая; в <i>Lust</i> <b>u</b> краткая, а <b>st</b> читается [st]."
      }
    ]
  },
  "lesson:a2-u07-l3": {
    theme: "Приветствия и обычаи",
    title: "Германия, Австрия, Швейцария",
    objectives: [
      "знать несколько типичных приветствий трёх регионов (Grüß Gott, Grüezi, Servus)",
      "описывать обычай как тенденцию, с oft и meistens",
      "говорить, как здороваются и в каком регистре, между du и Sie"
    ],
    theory: [
      {
        h: "Один язык, три страны",
        p: "По-немецки говорят в Германии, Австрии и Швейцарии (где, кроме немецкого, есть ещё французский, итальянский и ретороманский). Германия, Австрия и Швейцария пользуются общим литературным немецким, с некоторыми национальными различиями в лексике, произношении и орфографии; приветствия и некоторые обычаи меняются от региона к региону. <em>Guten Tag</em> подходит более или менее везде. <em>Grüß Gott</em> чаще слышно на юге Германии и в Австрии, <em>Servus</em> главным образом в Австрии и Баварии (так говорят и при прощании), <em>Grüezi</em> в немецкоязычной Швейцарии, <em>Moin</em> на севере Германии. Это <strong>тенденции</strong>, а не правила: поэтому в предложениях этого урока встречаются <em>oft</em> и <em>meistens</em>."
      },
      {
        h: "Как рассказать об обычае",
        p: "Чтобы описать обычай, используют <strong>man</strong> с глаголом в третьем лице единственного числа: <em>In der Schweiz sagt man oft Grüezi.</em> Тенденция обозначается словами <em>oft, meistens, in vielen Familien</em>: <em>In vielen Familien feiert man Weihnachten am 24. Dezember.</em> Регистр выбирается через <em>du</em> и <em>Sie</em>: <em>Im Büro siezt man oft, unter Freunden duzt man sich.</em>"
      },
      {
        contrast: "По-русски безличный оборот передаётся глаголом в третьем лице множественного числа: «в Швейцарии говорят Grüezi», «в офисе обычно говорят друг другу „вы“». По-немецки для этого есть <em>man</em> + третье лицо единственного числа; <em>sie sagen</em> значит «они говорят» о конкретных людях и здесь не подходит. Выбор между <em>du</em> и <em>Sie</em> устроен как «ты» и «вы», но <em>Sie</em> всегда пишется с заглавной буквы (не только в письмах, как «Вы» по-русски) и требует глагола в форме третьего лица множественного числа. С праздниками тоже есть разница. В России главный семейный праздник зимой — Новый год, 31 декабря, а Рождество отмечают 25 декабря или 7 января. В Германии во многих семьях главный момент — вечер 24 декабря, <em>Heiligabend</em>, с подарками; 25 и 26 декабря — <em>Feiertage</em> (праздничные дни). Это тенденции, а не правила: у каждой семьи и каждого региона свои привычки. На <em>Silvester</em> (31 декабря) многие празднуют с друзьями и встречают полночь фейерверком."
      },
      {
        trap: "Не обобщай: «In Deutschland sagt man Grüß Gott» слишком широко, потому что во многих районах севера этого почти не слышно. Лучше осторожная фраза: <em>In Süddeutschland und in Österreich sagt man oft Grüß Gott.</em> Ещё одно различие на письме: в Швейцарии обычно пишут <em>ss</em> вместо <em>ß</em> (<em>Strasse</em>, <em>Grüsse</em>), в Германии и Австрии пишут <em>ß</em> (<em>Straße</em>, <em>Grüße</em>)."
      },
      {
        tip: "Когда не знаешь, какое приветствие выбрать, <em>Guten Tag</em> (и <em>Auf Wiedersehen</em>) — надёжный вариант, а с незнакомыми остаётся форма <em>Sie</em>."
      }
    ],
    grammar: {
      title: "Приветствия в трёх регионах и регистр",
      note: "Приветствие или обычай описывают как <b>тенденцию</b>: <b>man</b> + <b>oft / meistens</b>. С незнакомыми <b>Sie</b>, с друзьями <b>du</b>.",
      table: {
        head: ["приветствие", "где слышно чаще всего", "примечание"],
        rows: [
          ["Guten Tag", "во всех трёх регионах", "нейтральное, подходит ко многим ситуациям"],
          ["Grüß Gott", "юг Германии, Австрия", "часто слышно и в магазинах"],
          ["Servus", "Австрия, Бавария", "неформальное, и для приветствия, и для прощания"],
          ["Grüezi", "немецкоязычная Швейцария", "часто говорят малознакомым людям"],
          ["Moin", "север Германии", "неформальное, в любое время суток"],
          ["Hallo", "во всех трёх регионах", "неформальное, между друзьями и коллегами"]
        ]
      },
      examples: [
        { tr: "На юге Германии и в Австрии часто говорят Grüß Gott.", note: "oft: тенденция" },
        { tr: "В Швейцарии часто говорят Grüezi.", note: "man + третье лицо единственного числа" },
        { tr: "Между друзьями говорят и Hallo.", note: "unter Freunden: неформальный регистр" },
        { tr: "В Австрии часто говорят Servus.", note: "Servus: неформальное" },
        { tr: "Во многих семьях Рождество празднуют 24 декабря.", note: "in vielen Familien: тенденция" },
        { tr: "В офисе часто говорят друг другу «вы», между друзьями «ты».", note: "siezen и duzen" }
      ]
    },
    vocab: [
      "обычай",
      "традиция",
      "страна",
      "регион",
      "праздничный день",
      "рождественская ярмарка",
      "приветствие, встреча",
      "приветствовать, встречать",
      "типичный",
      "разный, различный",
      "различие, разница",
      "Сильвестр (31 декабря)"
    ],
    exercises: [
      {
        q: "Какое приветствие часто слышно в немецкоязычной Швейцарии?",
        opts: ["Grüß Gott.", "Grüezi.", "Moin."],
        why: "<i>Grüezi</i> — приветствие, которое часто слышно в немецкоязычной Швейцарии. <i>Grüß Gott</i> чаще встречается на юге Германии и в Австрии, <i>Moin</i> на севере Германии."
      },
      {
        q: "С клиентом, которого ты не знаешь, обычно говорят на...",
        opts: ["Sie", "du", "ihr"],
        why: "С незнакомыми людьми и в официальной обстановке обычно употребляют <b>Sie</b>; <i>du</i> для друзей и родных."
      },
      {
        q: "Какая фраза сформулирована осторожно, без обобщения?",
        opts: [
          "In der Schweiz gibt es keine Traditionen.",
          "In Deutschland feiern alle Weihnachten gleich.",
          "Die Bräuche sind oft von Region zu Region verschieden."
        ],
        why: "<b>oft</b> подаёт обычаи как тенденции. Две другие фразы слишком категоричны и неверны."
      },
      {
        q: "Дополни типичное приветствие юга Германии и Австрии: «Grüß ___.»",
        hint: "второе слово приветствия",
        why: "<b>Grüß Gott</b>: часто слышно на юге Германии и в Австрии."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["обычай", "праздничный день", "рождественская ярмарка", "различие"]
      },
      {
        tr: "В Австрии часто говорят Servus.",
        why: "<i>In Österreich sagt man oft Servus</i>. Подходят также <i>Man sagt in Österreich oft Servus</i>, <i>Oft sagt man in Österreich Servus</i>, <i>Man sagt oft in Österreich Servus</i> и <i>Servus sagt man in Österreich oft</i>."
      },
      {
        tr: "У нас часто говорят Hallo.",
        why: "<i>Bei uns sagt man oft Hallo</i>. Подходят также <i>Man sagt bei uns oft Hallo</i>, <i>Oft sagt man bei uns Hallo</i>, <i>Man sagt oft bei uns Hallo</i> и <i>Hallo sagt man bei uns oft</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "В Швейцарии часто говорят Grüezi. В Австрии часто говорят Servus.",
        why: "<i>Die Schweiz</i> после <i>in der</i>; <i>Österreich</i> после <i>in</i>, без артикля."
      },
      {
        tr: "На юге Германии и в Австрии часто говорят Grüß Gott. В Швейцарии часто говорят Grüezi. Между друзьями говорят и Hallo.",
        why: "В <i>Grüß</i> <b>ü</b> долгая [yː], а <b>ß</b> — глухая <b>s</b>; в <i>Österreich</i> <b>ö</b> долгая [øː], а конечная <b>ch</b> после <b>ei</b> — [ç]; в <i>Schweiz</i> <b>sch</b> читается [ʃ], а <b>w</b> — [v]."
      },
      {
        tr: "Обычаи часто бывают разными в разных регионах.",
        why: "В <i>Bräuche</i> <b>äu</b> читается [ɔʏ], а <b>ch</b> после <b>äu</b> — [ç]; в <i>verschieden</i> <b>sch</b> читается [ʃ], а <b>ie</b> — долгая <b>i</b> [iː]."
      }
    ]
  },
  "lesson:a2-u07-l4": {
    theme: "Как и когда",
    title: "обычно, медленно",
    objectives: [
      "употреблять прилагательное как наречие, без окончания (langsam, schnell, laut)",
      "употреблять normalerweise, leider, hoffentlich и vielleicht",
      "ставить наречие в начало предложения, а глагол на второе место"
    ],
    theory: [
      {
        h: "Прилагательное в роли наречия",
        p: "В немецком <strong>прилагательное</strong> без окончания может выступать как <strong>наречие</strong>, то есть говорить, как совершается действие: <em>Er spricht langsam. Sie fährt schnell. Wir singen laut.</em> Это то же слово, которым описывают существительное: <em>Der Zug ist langsam</em>, но перед существительным у него есть окончание (<em>ein langsamer Zug</em>); как наречие оно окончания не имеет никогда."
      },
      {
        h: "Наречия, относящиеся ко всему предложению: normalerweise, leider, hoffentlich, vielleicht",
        p: "Некоторые наречия говорят что-то обо <strong>всём предложении</strong>: <strong>normalerweise</strong> (обычно), <strong>leider</strong> (к сожалению), <strong>hoffentlich</strong> (хорошо бы, надеюсь, что), <strong>vielleicht</strong> (возможно, может быть). Они могут открывать предложение, и тогда глагол остаётся на <strong>втором месте</strong>, а подлежащее переходит после него: <em>Normalerweise feiere ich meinen Geburtstag mit Freunden. Leider habe ich am Samstag keine Zeit. Hoffentlich kommst du zur Party. Vielleicht kommt Tim später.</em> Внутри предложения они обычно стоят после глагола: <em>Ich habe leider keine Zeit.</em>"
      },
      {
        contrast: "По-русски наречия образуются от прилагательных окончанием <em>-о</em>: «медленный» → «медленно», «быстрый» → «быстро», «громкий» → «громко». По-немецки окончания нет: <em>langsam</em> значит и «медленный», и «медленно»; <em>Er spricht langsam</em> = «он говорит медленно». <em>Hoffentlich</em> — наречие само по себе: по-русски фраза строится с глаголом («надеюсь, что ты придёшь», «будем надеяться, что он придёт»), а по-немецки нет: <em>Hoffentlich kommst du</em>, без <em>dass</em>. А ещё по-русски порядок слов свободный: «К сожалению, у меня нет времени» и «К сожалению, я не могу прийти». По-немецки после <em>leider</em> глагол всегда стоит сразу: <em>Leider habe ich keine Zeit</em>."
      },
      {
        trap: "<em>normal</em> значит «нормальный» (<em>Das ist normal</em>) и как наречие «нормально, обычным образом» (<em>Er spricht normal</em>), а «обычно» по-немецки <em>normalerweise</em>. Когда такое слово открывает предложение, глагол идёт сразу за ним: <em>Leider habe ich keine Zeit</em>, а не «Leider ich habe keine Zeit», как можно было бы по-русски. И не добавляй окончание к наречию: <em>Er spricht langsam</em>, а не «Er spricht langsame»."
      },
      {
        tip: "Ещё несколько полезных наречий, которые стоит выучить вместе с этими: <em>deutlich</em> (чётко), <em>leise</em> (тихо), <em>später</em> (позже), <em>natürlich</em> (конечно, естественно)."
      }
    ],
    grammar: {
      title: "Наречия: прилагательное без окончания и наречия предложения",
      note: "<b>Прилагательное без окончания</b> служит наречием: <i>Er spricht langsam.</i> Наречия предложения <b>normalerweise, leider, hoffentlich, vielleicht</b> могут открывать предложение: глагол остаётся на <b>втором месте</b>.",
      table: {
        head: ["слово", "значение", "пример"],
        rows: [
          ["normalerweise", "обычно", "Normalerweise esse ich um zwölf Uhr."],
          ["leider", "к сожалению", "Leider habe ich keine Zeit."],
          ["hoffentlich", "надеюсь, что; хорошо бы", "Hoffentlich kommst du zur Party."],
          ["vielleicht", "возможно, может быть", "Vielleicht komme ich später."],
          ["langsam", "медленный; медленно", "Er spricht langsam."]
        ]
      },
      examples: [
        { tr: "Обычно я праздную день рождения с друзьями.", note: "normalerweise открывает предложение: глагол на втором месте" },
        { tr: "К сожалению, в субботу у меня нет времени.", note: "leider: habe ich" },
        { tr: "Надеюсь, ты придёшь на вечеринку.", note: "hoffentlich, без dass" },
        { tr: "Анна танцует медленно и красиво.", note: "langsam и schön: прилагательные как наречия" },
        { tr: "Мы поём громко.", note: "laut: никакого окончания" },
        { tr: "Может быть, Тим придёт позже.", note: "vielleicht: kommt Tim" }
      ]
    },
    vocab: [
      "обычно, как правило",
      "к сожалению",
      "надеюсь, что; хорошо бы",
      "возможно, может быть",
      "медленный; медленно",
      "быстрый; быстро",
      "громкий, громко",
      "тихий, тихо",
      "ясный, чёткий; чётко",
      "позже, потом",
      "особенно, в частности",
      "конечно, естественно"
    ],
    exercises: [
      {
        q: "Какое слово значит «к сожалению»?",
        opts: ["hoffentlich", "leider", "vielleicht"],
        why: "<b>leider</b> = к сожалению. <i>Hoffentlich</i> значит «надеюсь, что», <i>vielleicht</i> — «может быть»."
      },
      {
        q: "В каком предложении <i>langsam</i> описывает глагол, без окончания?",
        opts: ["Das Kind ist langsam.", "Das ist ein langsames Kind.", "Das Kind spricht langsam."],
        why: "В <i>Das Kind spricht langsam</i> слово <b>langsam</b> говорит, как говорит ребёнок, и стоит без окончания. В двух других предложениях оно описывает самого ребёнка."
      },
      {
        q: "Вставь слово из урока: «___ feiere ich meinen Geburtstag zu Hause.» (обычно)",
        hint: "начинается на n",
        why: "<b>Normalerweise</b> открывает предложение, а глагол остаётся на втором месте: <i>feiere ich</i>."
      },
      {
        q: "Вставь: «___ habe ich am Samstag keine Zeit.» (к сожалению)",
        hint: "наречие предложения",
        why: "<b>Leider</b> открывает предложение, а глагол идёт сразу за ним: <i>habe ich</i>."
      },
      {
        q: "Вставь: «Die Kinder singen sehr ___.» (громко)",
        hint: "прилагательное, без окончания",
        why: "<b>laut</b> — прилагательное без окончания, выступающее как наречие."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["обычно", "к сожалению", "надеюсь, что", "возможно"]
      },
      {
        tr: "К сожалению, у меня нет времени.",
        why: "<i>Leider habe ich keine Zeit</i>. Подходит и <i>Ich habe leider keine Zeit</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Он говорит медленно, и я его хорошо понимаю. Надеюсь, ты придёшь на вечеринку!",
        why: "<i>Langsam</i> — прилагательное без окончания в роли наречия; <i>Hoffentlich</i> открывает предложение, а глагол <i>kommst</i> остаётся на втором месте."
      },
      {
        tr: "Обычно я праздную день рождения дома. К сожалению, в субботу у меня нет времени, но, может быть, мы отпразднуем позже.",
        why: "В <i>normalerweise</i> <b>w</b> читается [v], а <b>ei</b> — [aɪ]; в <i>vielleicht</i> <b>v</b> читается [f], первая <b>i</b> краткая и безударная, ударение падает на второй слог [fɪˈlaɪçt], а <b>ch</b> после <b>ei</b> — [ç]; в <i>später</i> начальное <b>sp</b> читается [ʃp]."
      },
      {
        tr: "Надеюсь, ты придёшь на вечеринку. Может быть, мы отпразднуем позже.",
        why: "В <i>hoffentlich</i> <b>ch</b> после <b>i</b> читается [ç]; в <i>später</i> начальное <b>sp</b> читается [ʃp]; в <i>vielleicht</i> <b>v</b> читается [f]."
      }
    ]
  },
  "lesson:a2-u07-test": {
    theme: "Проверка",
    title: "Тест: Праздники и обычаи",
    objectives: ["проверить gratulieren и Dativ, даты, zu + инфинитив и наречия"],
    theory: [
      {
        p: "Десять вопросов по разделу. Чтобы пройти, нужно набрать 70%. Не заглядывай в уроки, пока отвечаешь: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        q: "Вставь: «Wir gratulieren ___ zur Hochzeit.» (вам)",
        hint: "Dativ от ihr",
        why: "<b>euch</b> — Dativ от <i>ihr</i>: <i>Wir gratulieren euch zur Hochzeit.</i>"
      },
      {
        q: "Вставь: «Der Kurs beginnt ___ 5. Mai.» (в)",
        hint: "предлог для даты",
        why: "С датой употребляется <b>am</b>: <i>am 5. Mai</i>."
      },
      {
        q: "Вставь: «Hast du Lust, ins Kino ___ gehen?»",
        hint: "перед инфинитивом",
        why: "<b>zu</b> стоит прямо перед инфинитивом: <i>ins Kino zu gehen</i>."
      },
      {
        q: "Вставь: «___ kommst du zur Party.» (надеюсь, что)",
        hint: "наречие предложения",
        why: "<b>Hoffentlich</b> открывает предложение, а глагол <i>kommst</i> остаётся на втором месте. После <i>hoffentlich</i> <i>dass</i> не нужно."
      },
      {
        q: "Вставь: «Ich schenke ___ Bruder ein Buch.» (моему брату)",
        opts: ["meinem", "meinen", "mein"],
        why: "<i>Schenken</i> требует человека в Dativ, а <i>der Bruder</i> мужского рода: <b>meinem</b>."
      },
      {
        q: "Какое предложение является правильным приглашением?",
        opts: ["Hast du Lust, zu mitkommen?", "Hast du Lust, mitzukommen?", "Hast du Lust, mitkommen?"],
        why: "У отделяемого глагола <b>zu</b> стоит посередине: <i>mitzukommen</i>, одним словом."
      },
      {
        q: "Что значит <i>leider</i>?",
        opts: ["обычно", "может быть", "к сожалению"],
        why: "<b>leider</b> = к сожалению. <i>Normalerweise</i> — «обычно», <i>vielleicht</i> — «может быть»."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: ["поздравлять", "подарок", "приглашение", "обычай"]
      },
      {
        tr: "С днём рождения! Хочешь прийти в субботу ко мне на вечеринку?",
        why: "В <i>Glückwunsch</i> <b>ü</b> краткая [ʏ], а <b>sch</b> читается [ʃ]; в <i>Samstag</i> начальная <b>s</b> звонкая [z]; в <i>Lust</i> <b>u</b> краткая."
      },
      {
        tr: "Я поздравляю тебя с днём рождения. Хочешь отпраздновать с нами?",
        why: "В <i>gratuliere</i> <b>ie</b> — долгая <b>i</b> [iː]; в <i>Geburtstag</i> ударение падает на <b>bur</b>; в <i>feiern</i> <b>ei</b> читается [aɪ]."
      }
    ]
  },
  "unit:a2-u08": {
    title: "Планы",
    grammarNote: "vorhaben + zu · повторение времён (Perfekt, Präteritum, Futur, Konjunktiv II) · повторение падежей и местоимений · weil, dass, als, wenn"
  },
  "lesson:a2-u08-l1": {
    theme: "Планы и намерения",
    title: "Я собираюсь ...",
    objectives: [
      "говорить, что собираешься делать, с Ich habe vor, ... zu ...",
      "спрашивать о планах с Was hast du vor?",
      "говорить о будущем с помощью настоящего времени и указания на время или с werden"
    ],
    theory: [
      {
        h: "vorhaben + zu + инфинитив",
        p: "Чтобы сказать, что ты <strong>собираешься</strong> сделать, употребляют глагол <strong>vorhaben</strong> и второй глагол в инфинитиве с <strong>zu</strong>, в конце предложения: <em>Ich habe vor, im Sommer nach Wien zu ziehen. Hast du vor, nach dem Studium in Berlin zu arbeiten?</em> У отделяемого глагола <em>zu</em> стоит посередине, одним словом: <em>umziehen</em> → <em>Ich habe vor, im Sommer umzuziehen.</em> Запятая ставится, когда в группе с <em>zu</em> есть слова кроме инфинитива."
      },
      {
        h: "vorhaben — отделяемый глагол",
        p: "<em>Vorhaben</em> отделяется, как <em>aufstehen</em>: <strong>haben</strong> принимает окончания, а <strong>vor</strong> уходит в конец главного предложения: <em>Ich habe vor, ... / Wir haben vor, ...</em> Без второго глагола можно спросить <em>Was hast du morgen vor?</em> (что у тебя запланировано на завтра?), а ответить <em>Ich habe nichts vor</em> (у меня нет планов)."
      },
      {
        h: "Будущее: настоящее время или werden",
        p: "Говоря о планах, по-немецки часто используют <strong>настоящее время</strong> с указанием на время: <em>Nächstes Jahr ziehe ich nach Berlin.</em> <strong>Futur I</strong> (<em>werden</em> на втором месте, инфинитив в конце) подчёркивает решение или обещание: <em>Ich werde im Herbst Informatik studieren.</em> После <em>werden</em> и после модальных глаголов <em>zu</em> нет."
      },
      {
        contrast: "По-русски говорят «собираюсь», «в планах» и ставят инфинитив без всяких частиц: «я собираюсь переехать летом». По-немецки для этого есть <em>vorhaben</em> с <em>zu</em> + инфинитив, и частица <em>vor</em> отделяется и уходит в конец. С будущим тоже есть различие. По-русски будущее выражается видом глагола: «буду учиться» (несовершенный вид) и «перееду» (совершенный вид). В немецком вида нет: <em>werden</em> + инфинитив подходит и для «буду изучать», и для «перееду». Зато настоящее время с указанием на время, как в русском «в следующем году я переезжаю в Берлин», по-немецки очень обычно: <em>Nächstes Jahr ziehe ich nach Berlin um</em>."
      },
      {
        trap: "Нельзя сказать «Ich habe vor, umziehen», как по-русски «собираюсь переехать», или «Ich habe vor, zu umziehen»: у отделяемого глагола форма <em>umzuziehen</em>. И после <em>werden</em> <em>zu</em> не ставится: <em>Ich werde studieren</em>, а не «Ich werde zu studieren». Не путай <em>Ich habe vor, ... zu ...</em> с <em>Ich will ...</em>: после <em>wollen</em> инфинитив идёт без <em>zu</em> (<em>Ich will umziehen</em>)."
      },
      {
        tip: "Чтобы рассказать о плане двумя фразами: <em>Ich habe vor, im Sommer umzuziehen. Dort werde ich studieren.</em> Сначала намерение с <em>vorhaben</em>, затем продолжение с <em>werden</em>."
      }
    ],
    grammar: {
      title: "vorhaben + zu и будущее",
      note: "<b>vorhaben</b> + <b>zu</b> + инфинитив в конце: <i>Ich habe vor, nach Wien zu ziehen.</i> Отделяемый глагол: <b>zu</b> посередине (<i>umzuziehen</i>). Будущее: настоящее время + указание на время, или <b>werden</b> + инфинитив.",
      table: {
        head: ["конструкция", "пример", "примечание"],
        rows: [
          ["vorhaben + zu", "Ich habe vor, im Sommer nach Wien zu ziehen.", "vor в конце главного предложения, zu + инфинитив в конце"],
          ["отделяемый глагол", "Ich habe vor, im Sommer umzuziehen.", "zu посередине: umzuziehen"],
          ["настоящее + время", "Nächstes Jahr ziehe ich nach Berlin.", "будущее с указанием на время"],
          ["Futur I", "Ich werde im Herbst Informatik studieren.", "werden на втором месте, инфинитив в конце"]
        ]
      },
      examples: [
        { tr: "Я собираюсь переехать летом.", note: "umziehen: zu посередине, umzuziehen" },
        { tr: "Ты собираешься работать в Вене после учёбы?", note: "вопрос: Hast du vor, ... zu ...?" },
        { tr: "Мы собираемся искать квартиру.", note: "zu перед suchen, в конце" },
        { tr: "Какие у тебя планы на завтра?", note: "vorhaben без второго глагола: vor в конце" },
        { tr: "В следующем году я переезжаю в Берлин.", note: "настоящее время с указанием на время" },
        { tr: "Осенью я буду изучать информатику.", note: "Futur I: werden + инфинитив" }
      ]
    },
    vocab: [
      "проект, план",
      "собираться, иметь в планах",
      "планировать",
      "переезд",
      "переезжать",
      "учёба в университете, курс обучения (мн. ч. die Studien, употребляется редко)",
      "учиться (в университете)",
      "рабочее место, должность",
      "работа (разговорное)",
      "расторгнуть (договор), уволиться",
      "экзамен",
      "профессиональное обучение"
    ],
    exercises: [
      {
        tr: "Настоящее время vorhaben, все лица.",
        why: "<i>Ich habe vor, du hast vor, er hat vor, wir haben vor, ihr habt vor, sie haben vor</i>: <i>haben</i> принимает окончания, а <i>vor</i> уходит в конец главного предложения."
      },
      {
        q: "Как сказать «Я собираюсь переехать летом»?",
        opts: [
          "Ich habe vor, im Sommer umzuziehen.",
          "Ich habe vor, im Sommer zu umziehen.",
          "Ich habe vor, im Sommer umziehen zu."
        ],
        why: "У отделяемого глагола <b>zu</b> стоит посередине, всё одним словом: <i>umzuziehen</i>."
      },
      {
        q: "Вставь: «Ich habe vor, nach dem Studium in Berlin ___ arbeiten.»",
        hint: "перед инфинитивом",
        why: "<b>zu</b> стоит прямо перед инфинитивом: <i>in Berlin zu arbeiten</i>."
      },
      {
        q: "Вставь вспомогательный глагол werden в настоящем времени, лицо wir, чтобы образовать Futur I: «Wir ___ im Sommer nach Wien ziehen.»",
        hint: "werden, wir",
        why: "<b>Werden</b> стоит на втором месте, а инфинитив <i>ziehen</i> остаётся в конце: <i>Wir werden im Sommer nach Wien ziehen.</i>"
      },
      {
        q: "Вставь: «Ich habe ___, im Herbst zu studieren.» (vorhaben)",
        hint: "отделённая часть vorhaben",
        why: "<b>Vor</b>: <i>vorhaben</i> отделяемый, и приставка остаётся в конце главного предложения, перед запятой."
      },
      {
        q: "Дополни предложение.",
        tr: "Я собираюсь летом расторгнуть договор аренды.",
        why: "<i>Ich habe vor, im Sommer meine Wohnung zu kündigen</i>: <i>habe</i> с <i>ich</i>, а <i>zu</i> стоит перед <i>kündigen</i>, в конце."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Я собираюсь переехать летом.",
        why: "<i>Ich habe vor, im Sommer umzuziehen.</i> «Летом» относится к переезду, а не к намерению: поэтому оно стоит внутри группы с <i>zu</i>, после запятой."
      },
      {
        q: "Переведи: «Я собираюсь летом переехать в Вену.» (используй vorhaben)",
        why: "<i>Ich habe vor, im Sommer nach Wien umzuziehen</i>: <i>umzuziehen</i> одним словом. Подходит и <i>nach Wien zu ziehen</i>."
      },
      {
        tr: "Я собираюсь летом переехать в Вену. Там я буду изучать информатику.",
        why: "В <i>Wien</i> <b>W</b> читается [v], а <b>ie</b> — [iː]; в <i>Sommer</i> начальная <b>S</b> перед гласной, как правило, звонкая [z]; в <i>studieren</i> начальное <b>st</b> читается [ʃt]."
      },
      {
        tr: "После учёбы я собираюсь работать в Берлине.",
        why: "В <i>Studium</i> начальное <b>st</b> читается [ʃt]; в <i>nach</i> <b>ch</b> после <b>a</b> читается [x]."
      }
    ]
  },
  "lesson:a2-u08-l2": {
    theme: "Повторение времён",
    title: "Повторение: времена",
    objectives: [
      "выбирать правильное время: Perfekt, Präteritum, настоящее или Futur I, Konjunktiv II",
      "образовывать Perfekt с haben или sein и Partizip II",
      "употреблять Präteritum от sein, haben и модальных глаголов",
      "выражать просьбу или желание с könnten и hätte gern"
    ],
    theory: [
      {
        h: "Четыре способа говорить о времени",
        p: "<strong>Perfekt</strong> (<em>haben</em> или <em>sein</em> + Partizip II) — прошедшее время разговорной речи: <em>Gestern habe ich gearbeitet. Wir sind nach Wien umgezogen.</em> <strong>Präteritum</strong> употребляется главным образом с <em>sein, haben</em> и модальными глаголами, в том числе в разговоре: <em>Ich war krank. Wir hatten keinen Hund. Ich musste arbeiten.</em> Для будущего: настоящее время с указанием на время (<em>Morgen fahre ich</em>) или <strong>werden</strong> + инфинитив. <strong>Konjunktiv II</strong> нужен для просьб и желаний: <em>Könnten Sie mir helfen? Ich hätte gern mehr Zeit.</em>"
      },
      {
        h: "haben или sein в Perfekt",
        p: "Большинство глаголов образует Perfekt с <strong>haben</strong>: <em>Ich habe studiert.</em> Непереходные глаголы, обозначающие перемещение или изменение состояния, берут <strong>sein</strong> (не все глаголы движения: у <em>tanzen</em> нужен <strong>haben</strong>): <em>Ich bin umgezogen. Wir sind angekommen.</em> Так же <em>sein</em> и <em>bleiben</em>: <em>Ich bin geblieben.</em> Спрягаемый глагол стоит на втором месте, Partizip II в конце."
      },
      {
        contrast: "По-русски у прошедшего времени одна форма, а различие передаёт вид: «я работал» (несовершенный) и «я поработал» (совершенный), «я переезжал» и «я переехал». В немецком Perfekt и Präteritum не противопоставлены по виду: <em>Ich habe gearbeitet</em> может перевести и «я работал», и «я поработал»; а <em>Ich habe damals in Berlin gewohnt</em> — «я тогда жил в Берлине». В разговоре почти всё идёт через Perfekt, а Präteritum появляется в основном с <em>war, hatte</em> и модальными глаголами. Вспомогательный глагол по-русски вообще не нужен, а по-немецки обязателен: <em>haben</em> или <em>sein</em>. <em>Konjunktiv II</em> вежливости (<em>Könnten Sie ...?</em>, <em>Ich hätte gern ...</em>) соответствует русскому сослагательному наклонению с «бы»: «Не могли бы вы мне помочь?», «Я бы хотел иметь больше времени»."
      },
      {
        trap: "Порядок слов по-русски свободный («Вчера я работал»), по-немецки нет: «Gestern ich habe gearbeitet» ставит глагол на третье место, а <em>Gestern habe ich gearbeitet</em> ставит спрягаемый глагол на второе. Нельзя сказать «Ich habe umgezogen»: <em>umziehen</em> ведёт себя как глагол движения и берёт <em>sein</em>, <em>Ich bin umgezogen</em>. И просьба звучит <em>Könnten Sie ...?</em>, а не «Könnte Sie ...?»."
      },
      {
        tip: "Прежде чем написать фразу, спроси себя: это уже случилось (Perfekt или <em>war/hatte</em>), это будет (настоящее + время или <em>werden</em>) или это просьба (Konjunktiv II)? Потом проверь, где спрягаемый глагол: на втором месте."
      }
    ],
    grammar: {
      title: "Повторение времён",
      note: "<b>Perfekt</b>: haben/sein + Partizip II в конце. <b>Präteritum</b>: war, hatte, модальные. <b>Будущее</b>: настоящее время + указание на время, или <b>werden</b> + инфинитив. <b>Konjunktiv II</b>: könnten, hätte gern.",
      table: {
        head: ["время", "пример", "употребление"],
        rows: [
          ["Perfekt", "Gestern habe ich den ganzen Tag gearbeitet.", "прошедшее время разговорной речи"],
          ["Perfekt с sein", "Letztes Jahr sind wir nach Wien umgezogen.", "перемещение или изменение состояния"],
          ["Präteritum", "Als Kind war ich oft krank.", "sein, haben, модальные"],
          ["Будущее", "Morgen werde ich dich anrufen.", "настоящее время + время, или werden"],
          ["Konjunktiv II", "Könnten Sie mir bitte helfen?", "просьбы и желания"]
        ]
      },
      examples: [
        { tr: "Вчера я работал целый день.", note: "Perfekt с haben" },
        { tr: "В прошлом году мы переехали в Вену.", note: "Perfekt с sein" },
        { tr: "В детстве я часто болел, и у нас не было собаки.", note: "Präteritum от sein и haben" },
        { tr: "На следующей неделе я еду в Гамбург.", note: "настоящее время с указанием на время" },
        { tr: "Завтра я тебе позвоню.", note: "Futur I: werden + инфинитив" },
        { tr: "Не могли бы вы мне помочь? Мне бы хотелось иметь больше времени.", note: "Konjunktiv II вежливости и желания" }
      ]
    },
    vocab: [
      "резюме",
      "опыт",
      "стажировка",
      "заявка на должность, подача документов",
      "начальник",
      "коллега",
      "зарплата",
      "курс"
    ],
    exercises: [
      {
        tr: "Perfekt от umziehen, все лица.",
        why: "<i>Ich bin umgezogen, du bist umgezogen, er ist umgezogen, wir sind umgezogen, ihr seid umgezogen, sie sind umgezogen</i>: <i>umziehen</i> берёт <i>sein</i>, а у Partizip II посередине стоит <i>-ge-</i>."
      },
      {
        tr: "Präteritum от arbeiten, все лица.",
        why: "<i>Arbeitete, arbeitetest, arbeitete, arbeiteten, arbeitetet, arbeiteten</i>: основа оканчивается на <i>-t</i>, поэтому между основой и окончанием вставляется <b>-e-</b>."
      },
      {
        tr: "Konjunktiv II от können, все лица.",
        why: "<i>Könnte, könntest, könnte, könnten, könntet, könnten</i>: форма образуется от Präteritum <i>konnte</i> с умлаутом."
      },
      {
        q: "Какое предложение верное? (Вчера я написал письмо.)",
        opts: [
          "Gestern ich habe einen Brief geschrieben.",
          "Gestern habe ich einen Brief geschrieben.",
          "Gestern habe ich einen Brief schrieben."
        ],
        why: "Когда <i>gestern</i> стоит на первом месте, спрягаемый глагол (<i>habe</i>) остаётся на втором, подлежащее идёт за ним, а Partizip II <i>geschrieben</i> уходит в конец."
      },
      {
        q: "Какое предложение является вежливой просьбой?",
        opts: [
          "Könnten Sie mir bitte helfen?",
          "Können Sie mir bitte geholfen?",
          "Könnte Sie mir bitte helfen?"
        ],
        why: "<b>Könnten Sie ...?</b>: с <i>Sie</i> форма <i>könnten</i>, а инфинитив <i>helfen</i> уходит в конец."
      },
      {
        q: "Дополни предложение (употреби umziehen в Perfekt).",
        tr: "В прошлом году мы переехали в Вену.",
        why: "<i>Letztes Jahr sind wir nach Wien umgezogen</i>: <i>umziehen</i> образует Perfekt с <b>sein</b>."
      },
      {
        q: "Дополни предложение.",
        tr: "В детстве я часто болел, и у нас не было собаки.",
        why: "<i>Als Kind war ich oft krank, und wir hatten keinen Hund</i>: Präteritum от <i>sein</i> (<i>war</i>) и от <i>haben</i> (<i>hatten</i>)."
      },
      {
        q: "Дополни предложение (первый пропуск: werden, Futur I; второй пропуск: haben в Konjunktiv II).",
        tr: "Завтра я тебе позвоню. Мне бы хотелось иметь больше времени.",
        why: "<i>Morgen werde ich dich anrufen</i>: Futur I, с инфинитивом в конце. <i>Ich hätte gern mehr Zeit</i>: Konjunktiv II от <i>haben</i>, для желания."
      },
      {
        q: "Переведи: «Вчера я работал целый день.» (используй Perfekt)",
        why: "<i>Gestern habe ich den ganzen Tag gearbeitet</i> или <i>Ich habe gestern den ganzen Tag gearbeitet</i>: <i>habe</i> на втором месте, <i>gearbeitet</i> в конце."
      },
      {
        tr: "В прошлом году я переехал в Вену. Сейчас я там работаю, а в следующем году пойду на курс. Мне бы хотелось иметь больше времени.",
        why: "В <i>Wien</i> <b>W</b> читается [v]; в <i>besuchen</i> <b>ch</b> после <b>u</b> читается [x]; в <i>gern</i> <b>g</b> читается [g]."
      },
      {
        tr: "В прошлом году я переехал, а осенью буду учиться.",
        why: "В <i>umgezogen</i> <b>z</b> всегда читается [ts], а <b>g</b> — [g]; в <i>studieren</i> начальное <b>st</b> читается [ʃt]; в <i>werde</i> <b>w</b> читается [v]."
      }
    ]
  },
  "lesson:a2-u08-l3": {
    theme: "Повторение падежей и местоимений",
    title: "Повторение: падежи и местоимения",
    objectives: [
      "выбирать между местоимением в Akkusativ и в Dativ",
      "употреблять артикль в Dativ (dem, der, dem, den)",
      "правильно располагать местоимение и существительное, Akkusativ и Dativ",
      "узнавать глаголы, требующие Dativ (helfen, danken, gehören, schenken)"
    ],
    theory: [
      {
        h: "Местоимения: Nominativ, Akkusativ, Dativ",
        p: "<strong>ich / mich / mir</strong>, <strong>du / dich / dir</strong>, <strong>er / ihn / ihm</strong>, <strong>sie / sie / ihr</strong>, <strong>es / es / ihm</strong>, <strong>wir / uns / uns</strong>, <strong>ihr / euch / euch</strong>, <strong>sie / sie / ihnen</strong>. Падеж определяется управлением немецкого глагола: <em>sehen</em> требует Akkusativ (<em>Ich sehe ihn.</em>), <em>helfen</em> — Dativ (<em>Ich helfe ihm.</em>), и не важно, как это звучит по-русски. Вопросы <em>wen? was?</em> (Akkusativ) и <em>wem?</em> (Dativ) служат только подсказкой: не определяй падеж по русским вопросам «кого? кому?». У <em>wir</em> и <em>ihr</em> Akkusativ и Dativ совпадают: <em>Er sieht uns. Er hilft uns.</em>"
      },
      {
        h: "Артикль в Dativ",
        p: "В Dativ определённый артикль: <strong>dem</strong> (мужской и средний род), <strong>der</strong> (женский род), <strong>den</strong> (множественное число; существительное получает <strong>-n</strong>, кроме форм множественного числа, которые уже оканчиваются на -n или -en, форм на -s и некоторых иностранных по происхождению с другими окончаниями, например <em>Praktika</em>): <em>dem Vermieter, der Mutter, den Kindern, den Nachbarn, den Jobs, den Praktika.</em> С неопределённым артиклем или притяжательным местоимением: <em>einem, einer, meinem, meiner.</em> Глаголы, требующие Dativ: <strong>helfen, danken, gehören, gefallen, gratulieren</strong>. С <strong>schenken</strong> (jemandem etwas schenken) получатель стоит в Dativ, а подаренная вещь в Akkusativ: <em>Ich schenke meiner Mutter einen Kuchen.</em>"
      },
      {
        h: "Порядок слов",
        p: "С двумя существительными обычно сначала идёт <strong>Dativ</strong>, потом Akkusativ: <em>Ich gebe dem Mann das Buch.</em> С двумя местоимениями сначала <strong>Akkusativ</strong>, потом Dativ: <em>Ich gebe es ihm.</em> С местоимением и существительным сначала идёт местоимение: <em>Ich gebe ihm das Buch. Ich gebe es dem Mann.</em>"
      },
      {
        contrast: "В русском шесть падежей, и падеж виден по окончанию самого слова. В немецком четыре падежа, и их показывают артикль и местоимение: <em>dem Mann</em>, <em>den Kindern</em>. Хорошая новость: многие глаголы управляют так же, как по-русски. «Помогать кому» = <em>helfen</em> + Dativ (<em>ich helfe ihm</em> = «помогаю ему»), «дарить кому» = <em>schenken</em> + Dativ, «видеть кого» = <em>sehen</em> + Akkusativ. Но есть и расхождения: «благодарить кого» стоит в винительном (<em>благодарю его</em>), а <em>danken</em> требует Dativ (<em>ich danke ihm</em>); «звонить кому» стоит в дательном (<em>звоню ему</em>), а <em>anrufen</em> требует Akkusativ (<em>ich rufe ihn an</em>). Поэтому управление нужно учить вместе с каждым новым глаголом. Русское «его» — и Akkusativ, и родительный падеж, а <em>ihn</em> только Akkusativ: «ему» = <em>ihm</em>. Форма <em>ihm</em> подходит и для существительных среднего рода. Свободный порядок слов в русском («Я ему это даю» и «Я это ему даю») по-немецки не переносится: <em>Ich gebe es ihm</em>."
      },
      {
        trap: "Нельзя сказать «Ich helfe ihn» или «Ich sehe ihm»: <em>helfen</em> требует Dativ (<em>ihm</em>), а <em>sehen</em> — Akkusativ (<em>ihn</em>). Нельзя сказать «Ich danke dich» и «Ich rufe ihm an», перенося русское управление: <em>danken</em> требует Dativ, <em>anrufen</em> — Akkusativ. Нельзя сказать «Ich gebe ihm es»: с двумя местоимениями Akkusativ идёт первым, <em>Ich gebe es ihm</em>. И после <em>mit, bei, zu</em> артикль всегда в Dativ: <em>beim Umzug</em> (<em>bei dem Umzug</em>), <em>mit dem Auto</em>."
      },
      {
        tip: "Чтобы выбрать падеж, сначала спроси себя, требует ли глагол Dativ (<em>helfen, danken, gehören</em>), а потом — получает ли человек что-нибудь. С каждым новым глаголом учи и его падеж."
      }
    ],
    grammar: {
      title: "Akkusativ, Dativ и местоимения",
      note: "<b>mich/mir, dich/dir, ihn/ihm, sie/ihr, uns/uns, euch/euch, sie/ihnen</b>. Артикль в Dativ: <b>dem, der, dem, den</b>; во множественном числе существительное получает <b>-n</b> (<i>den Kindern</i>), кроме форм на -n/-en, форм на -s и некоторых иностранных по происхождению с другими окончаниями (<i>den Nachbarn, den Jobs, den Praktika</i>). Два местоимения: сначала <b>Akkusativ</b> (<i>Ich gebe es ihm</i>).",
      table: {
        head: ["Nominativ", "Akkusativ", "Dativ"],
        rows: [
          ["ich", "mich", "mir"],
          ["du", "dich", "dir"],
          ["er", "ihn", "ihm"],
          ["sie", "sie", "ihr"],
          ["es", "es", "ihm"],
          ["wir", "uns", "uns"],
          ["ihr", "euch", "euch"],
          ["sie", "sie", "ihnen"]
        ]
      },
      examples: [
        { tr: "Я вижу его каждый день в офисе.", note: "sehen + Akkusativ: ihn" },
        { tr: "Я помогаю ему с переездом.", note: "helfen + Dativ: ihm" },
        { tr: "Ключ принадлежит владельцу квартиры.", note: "gehören + Dativ: dem Vermieter" },
        { tr: "Я дарю маме цветы.", note: "Dativ женского рода: meiner Mutter" },
        { tr: "Я даю это ему.", note: "два местоимения: сначала Akkusativ, es ihm" },
        { tr: "Мы благодарим соседей за помощь.", note: "Dativ множественного числа: den Nachbarn" }
      ]
    },
    vocab: [
      "владелец квартиры, арендодатель",
      "сосед",
      "аренда, арендная плата",
      "договор аренды",
      "ключ",
      "картонная коробка",
      "адрес",
      "предмет мебели"
    ],
    exercises: [
      {
        q: "Как сказать «Я помогаю ему с переездом» (другу)?",
        opts: [
          "Ich helfe ihm beim Umzug.",
          "Ich helfe ihn beim Umzug.",
          "Ich helfe er beim Umzug."
        ],
        why: "<i>Helfen</i> требует Dativ: <b>ihm</b>. <i>Beim</i> — это <i>bei dem</i>, снова Dativ."
      },
      {
        q: "В каком предложении верный порядок слов?",
        opts: [
          "Ich gebe ihm es.",
          "Ich gebe es ihm.",
          "Ich es gebe ihm."
        ],
        why: "С двумя местоимениями сначала идёт Akkusativ (<i>es</i>), потом Dativ (<i>ihm</i>), а спрягаемый глагол остаётся на втором месте."
      },
      {
        q: "Какие предложения верные?",
        opts: [
          "Ich helfe dir.",
          "Ich helfe dich.",
          "Das gehört mir.",
          "Ich sehe ihm im Büro.",
          "Wir danken euch."
        ],
        why: "<i>Helfen, gehören, danken</i> требуют Dativ (<i>dir, mir, euch</i>). <i>Sehen</i> требует Akkusativ: <i>Ich sehe ihn.</i>"
      },
      {
        q: "Вставь: «Ich schenke ___ Mutter Blumen.» (определённый артикль)",
        hint: "Dativ женского рода",
        why: "<i>Die Mutter</i> женского рода, и в Dativ артикль <b>der</b>: <i>Ich schenke der Mutter Blumen.</i>"
      },
      {
        q: "Вставь: «Der Schlüssel gehört ___ Vermieter.» (определённый артикль)",
        hint: "Dativ мужского рода",
        why: "<i>Gehören</i> требует Dativ, а <i>der Vermieter</i> мужского рода: <b>dem</b>."
      },
      {
        q: "Вставь: «Kennst du Tim? Ich sehe ___ oft im Büro.» (его)",
        hint: "Akkusativ от er",
        why: "<i>Sehen</i> требует Akkusativ: <b>ihn</b>."
      },
      {
        q: "Вставь: «Das sind Anna und Tim. Ich danke ___ für die Hilfe.» (им)",
        hint: "Dativ множественного числа",
        why: "<i>Danken</i> требует Dativ, а во множественном числе местоимение <b>ihnen</b>."
      },
      {
        q: "Дополни предложение.",
        tr: "Где коробка? Я давно её ищу. Ты можешь мне помочь?",
        why: "<i>Der Karton</i> мужского рода, а <i>suchen</i> требует Akkusativ: <b>ihn</b>. <i>Helfen</i> требует Dativ: <b>mir</b>."
      },
      {
        tr: "Я помогаю подруге с переездом. Она дарит мне торт, а я её благодарю.",
        why: "В <i>Freundin</i> <b>eu</b> читается [ɔʏ]; в <i>schenkt</i> <b>sch</b> читается [ʃ]; в <i>Kuchen</i> <b>ch</b> после <b>u</b> читается [x]."
      },
      {
        tr: "Я даю ему ключ, а он помогает мне с переездом.",
        why: "В <i>Schlüssel</i> <b>sch</b> читается [ʃ], а <b>ü</b> — огублённая гласная; в <i>Umzug</i> <b>z</b> читается [ts]; в <i>hilft</i> начальная <b>h</b> — лёгкий выдох."
      }
    ]
  },
  "lesson:a2-u08-l4": {
    theme: "Придаточные предложения",
    title: "Готовы к B1",
    objectives: [
      "называть причину с weil и пересказывать с dass",
      "выбирать между als и wenn",
      "ставить спрягаемый глагол в конец придаточного предложения",
      "справляться с модальными глаголами, Perfekt и отделяемыми глаголами в придаточном предложении"
    ],
    theory: [
      {
        h: "weil, dass, als, wenn: глагол уходит в конец",
        p: "После <strong>weil</strong> (потому что), <strong>dass</strong> (что), <strong>als</strong> и <strong>wenn</strong> (когда) спрягаемый глагол уходит <strong>в конец</strong>, а между главным и придаточным предложением ставится запятая: <em>Ich bleibe zu Hause, weil ich arbeiten muss. Ich hoffe, dass ich bald eine Stelle finde.</em> Если в конце модальный глагол, стоит именно он (<em>muss</em>), при Perfekt вспомогательный (<em>weil ich umgezogen bin</em>), а у отделяемого глагола приставка снова приклеивается (<em>weil ich früh aufstehe</em>)."
      },
      {
        h: "Если придаточное предложение стоит первым",
        p: "Если придаточное предложение открывает фразу, главное начинается со <strong>спрягаемого глагола</strong>: <em>Weil ich krank bin, bleibe ich zu Hause. Wenn ich Zeit habe, lerne ich Deutsch.</em> Придаточное предложение занимает первое место целиком, а глагол главного остаётся на втором."
      },
      {
        h: "als или wenn?",
        p: "<strong>Als</strong> вводит единичный факт в прошлом: <em>Als ich in Wien angekommen bin, habe ich dich angerufen.</em> <strong>Wenn</strong> употребляется для настоящего, будущего и повторяющихся действий: <em>Wenn ich Zeit habe, lerne ich Deutsch.</em> В прямом вопросе употребляется <em>wann</em>: <em>Wann kommst du?</em>"
      },
      {
        contrast: "В русском порядок слов в придаточном предложении не меняется: «я остаюсь дома, потому что мне нужно работать». Запятая перед придаточным, как и перед <em>weil</em> и <em>dass</em>, тебе знакома. Новое в немецком другое: <em>weil ich arbeiten muss</em> отправляет глагол в конец. У русского один союз «когда» на все случаи, а у немецкого <em>als</em> (один раз, в прошлом) и <em>wenn</em> (каждый раз, а также настоящее и будущее); «если» тоже переводится как <em>wenn</em>, а в вопросе нужно <em>wann</em>. <em>Dass</em> соответствует «что», но не путай его с <em>was</em> («что» в вопросе): <em>Ich weiß, dass er kommt</em>, а <em>Was machst du?</em>."
      },
      {
        trap: "Нельзя написать «weil ich muss arbeiten»: модальный глагол уходит в конец, <em>weil ich arbeiten muss</em>. Для «потому что» есть <em>weil</em> и <em>denn</em>, но <em>denn</em> оставляет глагол на втором месте (<em>..., denn ich muss arbeiten</em>). Нельзя сказать «wenn ich in Wien angekommen bin» о единичном факте в прошлом: здесь нужно <em>als</em>. А <em>weil</em> не вопрос: спрашивают <em>Warum?</em>."
      },
      {
        tip: "Когда фраза начинается с <em>weil, dass, als, wenn</em>, найди спрягаемый глагол и отправь его в конец. Если в предложении два глагола (<em>muss arbeiten</em>), в самом конце стоит спрягаемый: <em>arbeiten muss</em>."
      }
    ],
    grammar: {
      title: "weil, dass, als, wenn",
      note: "В придаточном предложении спрягаемый глагол уходит <b>в конец</b>. <b>weil</b> = потому что, <b>dass</b> = что, <b>als</b> = когда (единичный факт в прошлом), <b>wenn</b> = когда или если (настоящее, будущее, привычка). Придаточное первым: главное предложение начинается с глагола.",
      table: {
        head: ["союз", "пример", "примечание"],
        rows: [
          ["weil", "Ich bleibe zu Hause, weil ich arbeiten muss.", "модальный глагол в конце"],
          ["dass", "Ich hoffe, dass ich bald eine Stelle finde.", "запятая обязательна"],
          ["als", "Als ich in Wien angekommen bin, habe ich dich angerufen.", "единичный факт в прошлом"],
          ["wenn", "Wenn ich Zeit habe, lerne ich Deutsch.", "настоящее, будущее, привычка"]
        ]
      },
      examples: [
        { tr: "Я остаюсь дома, потому что мне нужно работать.", note: "weil: модальный глагол muss в конце" },
        { tr: "Так как я болен, я остаюсь дома.", note: "придаточное первым: главное начинается с глагола" },
        { tr: "Надеюсь, что скоро найду работу.", note: "dass: спрягаемый глагол в конце" },
        { tr: "Когда я приехал в Вену, я тебе позвонил.", note: "als: единичный факт в прошлом" },
        { tr: "Когда у меня есть время, я учу немецкий.", note: "wenn: настоящее, привычка" },
        { tr: "Я знаю, что завтра он не сможет прийти.", note: "dass: kommen kann, модальный глагол в конце" }
      ]
    },
    vocab: [
      "будущее",
      "мечта",
      "цель",
      "возможность",
      "решение",
      "надеяться",
      "важный",
      "уверенный, надёжный"
    ],
    exercises: [
      {
        tr: "Настоящее время wollen, все лица.",
        why: "<i>Will, willst, will, wollen, wollt, wollen</i>: у первого и третьего лица единственного числа форма одинаковая, без окончания."
      },
      {
        tr: "Präteritum от müssen, все лица.",
        why: "<i>Musste, musstest, musste, mussten, musstet, mussten</i>: умлаут исчезает, а первое и третье лицо единственного числа совпадают."
      },
      {
        tr: "Perfekt от bleiben, все лица.",
        why: "<i>Ich bin geblieben, du bist geblieben, er ist geblieben, wir sind geblieben, ihr seid geblieben, sie sind geblieben</i>: <i>bleiben</i> берёт <i>sein</i>."
      },
      {
        q: "Вставь: «Ich bleibe hier, ___ ich arbeiten muss.» (потому что)",
        hint: "союз, отправляющий глагол в конец",
        why: "<b>weil</b> отправляет спрягаемый глагол в конец: <i>weil ich arbeiten muss</i>. <i>Denn</i> оставило бы глагол на втором месте."
      },
      {
        q: "Вставь: «Ich hoffe, ___ ich bald eine Stelle finde.» (что)",
        hint: "союз для передачи содержания",
        why: "<b>dass</b> вводит то, на что надеются, а спрягаемый глагол <i>finde</i> уходит в конец."
      },
      {
        q: "Вставь: «___ ich in Wien angekommen bin, habe ich dich angerufen.» (когда)",
        hint: "единичный факт в прошлом",
        why: "Единичный факт в прошлом требует <b>als</b>. Когда придаточное стоит первым, главное начинается с глагола: <i>habe ich dich angerufen</i>."
      },
      {
        q: "Вставь: «___ ich Zeit habe, lerne ich Deutsch.» (когда, обычно)",
        hint: "настоящее время или привычка",
        why: "Для настоящего и для повторяющихся действий употребляется <b>wenn</b>."
      },
      {
        q: "Вставь: «Ich weiß, dass er morgen nicht kommen ___.» (können, er)",
        hint: "модальный глагол уходит в конец",
        why: "В придаточном предложении модальный глагол стоит в конце: <b>kann</b>. Фраза заканчивается на <i>kommen kann</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "Я остаюсь дома, потому что я болен.",
        why: "<i>Ich bleibe zu Hause, weil ich krank bin</i>: <i>weil</i> отправляет <i>bin</i> в конец."
      },
      {
        q: "Переведи: «Я остаюсь дома, потому что мне нужно работать.»",
        why: "<i>Ich bleibe zu Hause, weil ich arbeiten muss</i>: модальный глагол <i>muss</i> в конце. Подходит и <i>daheim</i>, а придаточное может стоять первым: <i>Weil ich arbeiten muss, bleibe ich zu Hause.</i>"
      },
      {
        tr: "Надеюсь, что осенью найду работу. Когда у меня есть время, я учу немецкий, потому что он важен для моей работы.",
        why: "В <i>Herbst</i> <b>b</b> перед <b>st</b> звучит как [p]; в <i>wichtig</i> окончание <b>-ig</b> в стандартном немецком (de-DE) обычно читается [ɪç], а <b>w</b> остаётся [v]; в <i>Deutsch</i> <b>eu</b> читается [ɔʏ], а <b>tsch</b> — [tʃ]."
      },
      {
        tr: "Я знаю, что мне нужно много учиться, потому что экзамен трудный.",
        why: "В <i>weiß</i> <b>ß</b> — глухая <b>s</b>, а <b>ei</b> читается [aɪ]; в <i>Prüfung</i> <b>ü</b> огублённая; в <i>schwer</i> <b>sch</b> читается [ʃ]."
      }
    ]
  },
  "lesson:a2-u08-test": {
    theme: "Проверка",
    title: "Тест: Планы",
    objectives: [
      "проверить vorhaben + zu, времена A2 (Perfekt, Präteritum, Konjunktiv II), местоимения и Dativ, weil, dass, als и wenn"
    ],
    theory: [
      {
        p: "Двенадцать вопросов по всему уровню A2. Чтобы пройти, нужно набрать 70%. Не заглядывай в уроки, пока отвечаешь: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        tr: "Perfekt от gehen, все лица.",
        why: "<i>Ich bin gegangen, du bist gegangen, er ist gegangen, wir sind gegangen, ihr seid gegangen, sie sind gegangen</i>: <i>gehen</i> берёт <i>sein</i>."
      },
      {
        tr: "Konjunktiv II от haben, все лица.",
        why: "<i>Hätte, hättest, hätte, hätten, hättet, hätten</i>: Präteritum <i>hatte</i> с умлаутом."
      },
      {
        q: "Вставь: «Ich habe vor, im Herbst in Wien ___ studieren.»",
        hint: "перед инфинитивом",
        why: "<b>zu</b> стоит прямо перед инфинитивом: <i>in Wien zu studieren</i>."
      },
      {
        q: "Вставь: «Als Kind ___ ich oft krank.» (быть)",
        hint: "Präteritum от sein, ich",
        why: "<b>War</b>: у первого лица единственного числа окончания нет."
      },
      {
        q: "Вставь: «Ich helfe ___ beim Umzug.» (ему)",
        hint: "Dativ от er",
        why: "<i>Helfen</i> требует Dativ: <b>ihm</b>."
      },
      {
        q: "Вставь: «Ich bleibe zu Hause, ___ ich krank bin.» (потому что)",
        hint: "союз, отправляющий глагол в конец",
        why: "<b>weil</b> отправляет спрягаемый глагол в конец: <i>weil ich krank bin</i>."
      },
      {
        q: "Вставь: «Ich ___ gern ein Zimmer.» (хотел бы иметь)",
        hint: "Konjunktiv II от haben, ich",
        why: "<b>Hätte</b>: <i>Ich hätte gern ein Zimmer</i> — вежливая форма желания."
      },
      {
        q: "Вставь: «Wir sind gestern in Berlin ___.» (Partizip II от ankommen)",
        hint: "Partizip II с -ge- посередине",
        why: "<b>angekommen</b>: у отделяемых глаголов <i>-ge-</i> стоит между приставкой и глаголом, а <i>ankommen</i> берёт <i>sein</i>."
      },
      {
        q: "Какое предложение верное?",
        opts: [
          "Ich habe vor, nach dem Studium in Berlin zu arbeiten.",
          "Ich habe vor, nach dem Studium in Berlin arbeiten zu.",
          "Ich habe vor, nach dem Studium in Berlin zu arbeitet."
        ],
        why: "<b>zu</b> стоит перед инфинитивом, а инфинитив <i>arbeiten</i> завершает предложение."
      },
      {
        q: "Дополни предложение (употреби ankommen в Perfekt).",
        tr: "Когда я приеду в Вену, я тебе позвоню.",
        why: "<i>Wenn ich in Wien angekommen bin, rufe ich dich an</i>: <i>wenn</i> употребляется для будущего, у Perfekt вспомогательный глагол <i>bin</i> стоит в конце, а главное предложение начинается с глагола <i>rufe</i>."
      },
      {
        q: "Переведи: «Я отдал ключ Тиму.» (используй местоимение для Тима и Perfekt)",
        why: "<i>Ich habe ihm den Schlüssel gegeben</i>: местоимение в Dativ <i>ihm</i> стоит перед существительным в Akkusativ, <i>den Schlüssel</i>."
      },
      {
        tr: "Я собираюсь переехать, потому что у меня новая работа.",
        why: "В <i>umzuziehen</i> <b>z</b> читается [ts], а <i>zu</i> стоит посередине; в <i>weil</i> <b>w</b> читается [v]; в <i>Stelle</i> начальное <b>st</b> читается [ʃt]."
      }
    ]
  }
});
