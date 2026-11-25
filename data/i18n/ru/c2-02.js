/* ============================================================
   Learner-language text (ru) for data/core/c2-02.js, unit c2-u04.
   Keys point at ids in the neutral layer; arrays merge by index,
   so their length has to match core.
   Checked by scripts/parity.mjs.
   ============================================================ */
LINGUAI.addStrings("ru", {
  "unit:c2-u04": {
    title: "То, что меня тревожит",
    grammarNote: "Относительные придаточные с родительным падежом dessen и deren (die Forscherin, deren Ergebnisse ...) и с предлогом перед местоимением (mit dem, auf dessen Grundlage) · придаточные с wer, was и wo(r)- + предлог (Wer zu spät kommt, den ...; alles, was ...; vieles, worüber ...) · управление глаголов и прилагательных, которое не выводится из русского: родительный падеж (bedürfen, sich enthalten, beschuldigen, sich bewusst sein) и предлоги (zweifeln an, stolz auf, bestehen auf/in)"
  },
  "lesson:c2-u04-l1": {
    theme: "Аргументация и формальное письмо",
    title: "dessen, deren, mit dem",
    objectives: [
      "употреблять dessen и deren в значении «чей, чья, чьи»",
      "согласовывать dessen и deren с антецедентом, а не с существительным, которое следует дальше",
      "ставить предлог перед относительным местоимением (mit dem, auf deren Grundlage)",
      "склонять прилагательное после dessen и deren"
    ],
    theory: [
      {
        h: "Родительный падеж относительного местоимения",
        p: "Чтобы сказать «чей, чья, чьи» в относительном придаточном, немецкий использует родительный падеж относительного местоимения: <strong>dessen</strong>, если антецедент мужского или среднего рода, и <strong>deren</strong>, если женского рода или во множественном числе. <em>Der Autor, dessen Roman verfilmt wurde</em>, «автор, роман которого экранизировали»; <em>die Forscherin, deren Ergebnisse umstritten sind</em>, «исследовательница, результаты которой оспариваются». После <em>dessen</em> и <em>deren</em> артикля нет: его место занимает само местоимение, а следующее за ним существительное стоит в том падеже, которого требует придаточное."
      },
      {
        h: "Предлог стоит впереди",
        p: "Если глагол придаточного требует предлога, этот предлог открывает придаточное и управляет местоимением в нужном падеже: <em>die Kommission, mit der wir zusammenarbeiten</em> (mit + Dativ), <em>das Thema, für das sie sich interessiert</em> (für + Akkusativ). То же верно и с родительным падежом: <em>das Gesetz, auf dessen Grundlage die Behörde entschieden hat</em>; <em>die Kollegen, mit deren Hilfe wir das Projekt abgeschlossen haben</em>. Спрягаемый глагол уходит в конец, как в любом придаточном."
      },
      {
        contrast: "В русском есть слово <em>который</em>: оно склоняется и согласуется с антецедентом в роде и числе, а падеж берёт из придаточного (<em>автор, роман которого</em>, <em>коллеги, с помощью которых</em>). Для «чей» в таких предложениях у русского есть ещё <em>чей</em>, согласующийся с тем, что принадлежит: <em>писательница, чей роман</em>, <em>автор, чья книга</em>. В немецком же всё наоборот: <em>dessen</em> и <em>deren</em> не меняются по роду и числу следующего слова, они выбираются по владельцу, то есть по антецеденту, а артикля после них нет. <em>Das Unternehmen, dessen Chefin zurückgetreten ist</em>: <em>dessen</em>, потому что <em>das Unternehmen</em> среднего рода, хотя <em>Chefin</em> женского. Русскоговорящий, привыкший к <em>чья</em>, легко пишет <em>deren Chefin</em> там, где нужно <em>dessen Chefin</em>. Предлог тоже ведёт себя иначе: <em>с которым, на которую, для которого</em> по-русски стоит предлог + <em>который</em> в нужном падеже, а по-немецки то же делает местоимение: <em>mit dem, auf die, für das</em>. Различие в формах: немецкое местоимение выбирает род по антецеденту, а падеж по предлогу, и по-русски соответствия форм нет."
      },
      {
        trap: "<em>deren</em> и <em>derer</em> не одно и то же: <em>derer</em> это указательное местоимение, которое готовит придаточное (<em>die Zahl derer, die das Angebot nutzen</em>, «число тех, кто ...»), а не притяжательное относительное. И прилагательное после <em>dessen</em> и <em>deren</em> получает сильное склонение, как будто артикля нет: <em>mit dessen neuem Vorschlag</em>, <em>deren letzter Roman</em>; <em>mit dessen neuen Vorschlag</em> тоже встречается, но в аккуратном письме предпочитают <em>neuem</em>."
      },
      {
        tip: "Чтобы построить придаточное, начни с самостоятельного предложения: <em>Die Regierung beruft sich auf ihre Ergebnisse.</em> Владелец слова <em>Ergebnisse</em> это <em>die Studie</em>, женского рода: <em>ihre</em> становится <em>deren</em>, и вся группа с предлогом идёт в начало придаточного: <em>die Studie, auf deren Ergebnisse sich die Regierung beruft</em>."
      }
    ],
    grammar: {
      title: "Относительное местоимение в родительном падеже и с предлогом",
      note: "<b>dessen</b>: антецедент мужского или среднего рода · <b>deren</b>: антецедент женского рода или во множественном числе. Они согласуются с владельцем, а не с существительным, которое следует дальше, и снимают артикль. Предлог открывает придаточное: <i>mit dem, auf deren Grundlage</i>. Прилагательное после dessen/deren: сильное склонение.",
      table: {
        head: ["антецедент", "родительный падеж", "с предлогом"],
        rows: [
          ["der Autor", "dessen Roman", "mit dem, auf dessen Grundlage"],
          ["das Gesetz", "dessen Text", "nach dem, auf dessen Grundlage"],
          ["die Forscherin", "deren Ergebnisse", "mit der, mit deren Hilfe"],
          ["die Kollegen", "deren Hilfe", "mit denen, mit deren Hilfe"]
        ]
      },
      examples: [
        { tr: "Автор, роман которого экранизировали, живёт очень уединённо.", note: "dessen: der Autor мужского рода" },
        { tr: "Исследовательница, результаты которой оспариваются, обнародовала свои данные.", note: "deren: die Forscherin женского рода, хотя Ergebnisse во множественном числе" },
        { tr: "Коллеги, с помощью которых мы завершили проект, тем временем ушли.", note: "предлог + deren: антецедент во множественном числе" },
        { tr: "Закон, на основании которого принял решение орган власти, проверяет суд.", note: "auf dessen Grundlage: das Gesetz среднего рода" },
        { tr: "Комиссия, с которой мы сотрудничаем уже много лет, опубликовала свои рекомендации.", note: "mit + Dativ женского рода: mit der" },
        { tr: "Министр, с чьим новым предложением почти никто не согласен, настаивает на своём плане.", note: "после dessen прилагательное сильное: neuem" }
      ]
    },
    vocab: [
      "возражение",
      "оговорка, сомнение",
      "значение, последствия (решения)",
      "обстоятельства дела, фактический состав",
      "основа, основание",
      "автор, инициатор (чего-либо)",
      "достоверность, доверие",
      "профессиональный путь",
      "оставить (должность), выйти (из органа)",
      "обнародовать, заявить публично",
      "спорный, оспариваемый",
      "уединённый, замкнутый"
    ],
    exercises: [
      {
        q: "Дополни: «Der Schriftsteller, ___ Roman gerade verfilmt wird, gibt keine Interviews.»",
        opts: [
          "dessen",
          "deren",
          "dem"
        ],
        why: "Антецедент <i>der Schriftsteller</i> мужского рода: <b>dessen</b>, «чей». <i>deren</i> подошло бы к антецеденту женского рода или множественного числа; <i>dem</i> это дательный падеж, а не притяжательное."
      },
      {
        q: "Дополни: «Das Unternehmen, ___ Chefin vergangene Woche zurückgetreten ist, sucht einen Nachfolger.»",
        opts: [
          "dessen",
          "deren",
          "der"
        ],
        why: "Важен владелец, <i>das Unternehmen</i>, а он среднего рода: <b>dessen</b>. Род слова <i>Chefin</i> не играет роли: кто выбирает <i>deren</i>, тот рассуждает по-русски, как с «чья»."
      },
      {
        q: "Дополни: «Die Ministerin, mit deren ___ Vorschlag niemand einverstanden war, trat zurück.»",
        opts: [
          "neuem",
          "neuen",
          "neue"
        ],
        why: "После <i>dessen</i> и <i>deren</i> прилагательное получает сильное склонение, как без артикля: <i>mit</i> + мужской род в дательном падеже, <b>neuem</b>. <i>neuen</i> встречается и в письме, но нормативной в аккуратном стиле считается форма <i>neuem</i>; <i>neue</i> не дательный падеж."
      },
      {
        q: "Дополни: «Das ist die Kollegin, mit ___ Hilfe ich die Studie abgeschlossen habe.»",
        hint: "притяжательное относительное местоимение, антецедент женского рода",
        why: "<b>deren</b>: <i>die Kollegin</i> женского рода, а <i>mit deren Hilfe</i> значит «с помощью которой». Предлог остаётся впереди, у существительного после местоимения артикля нет."
      },
      {
        q: "Дополни: «Der Kollege, mit ___ ich das Büro teile, ist im Urlaub.»",
        hint: "относительное местоимение после mit, антецедент мужского рода",
        why: "<b>dem</b>: <i>mit</i> требует дательного падежа, а антецедент <i>der Kollege</i> мужского рода. По-русски достаточно «с которым» с нужными окончаниями; по-немецки склоняется само местоимение."
      },
      {
        q: "Дополни притяжательным относительным местоимением: в первом пропуске речь о Studie, во втором об Institut.",
        tr: "Исследование, на результаты которого опирается правительство, выполнил институт, финансирование которого пока не выяснено.",
        why: "<b>deren</b>: <i>die Studie</i> женского рода (<i>auf deren Ergebnisse</i>, с <i>sich berufen auf</i> + Akkusativ). <b>dessen</b>: <i>das Institut</i> среднего рода, хотя <i>Finanzierung</i> женского."
      },
      {
        q: "В каких предложениях относительное местоимение употреблено верно? (два ответа)",
        opts: [
          "Die Nachbarin, deren Sohn bei uns arbeitet, ist Ärztin.",
          "Das Projekt, an dessen Erfolg niemand mehr glaubte, wurde doch abgeschlossen.",
          "Die Nachbarin, dessen Sohn bei uns arbeitet, ist Ärztin.",
          "Das Projekt, an den Erfolg niemand mehr glaubte, wurde doch abgeschlossen."
        ],
        why: "Верны первые два: <i>deren</i> для антецедента женского рода <i>die Nachbarin</i>, <i>an dessen Erfolg</i> для среднего рода <i>das Projekt</i>. В третьем <i>dessen</i> следует роду слова <i>Sohn</i> вместо рода владельца; в четвёртом нет родительного падежа: <i>an den Erfolg</i> не говорит, чей это успех."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Фирма, продукцию которой она рекламирует, уже несколько месяцев под огнём критики.",
        why: "<i>Die Firma, für deren Produkte sie wirbt, steht seit Monaten in der Kritik.</i> <i>werben für</i>: предлог открывает придаточное, <i>deren</i> относится к <i>die Firma</i>, глагол <i>wirbt</i> закрывает придаточное."
      },
      {
        q: "Переведи: «Писательница, чей последний роман переведён на двадцать языков, живёт в Вене.» (übersetzen)",
        why: "<i>Die Schriftstellerin, deren letzter Roman in zwanzig Sprachen übersetzt wurde, lebt in Wien.</i> <i>deren</i>, потому что антецедент женского рода; у <i>letzter</i> сильное окончание мужского рода в именительном падеже. Подойдёт и <i>Autorin</i>, и пассивный перфект <i>übersetzt worden ist</i>."
      },
      {
        tr: "Доклад, публикации которого ждали месяцами, почти не содержит нового. Эксперты, на мнение которых опирается правительство, остаются анонимными.",
        why: "В <i>Veröffentlichung</i> ударение падает на <b>öf</b>; в <i>Urteil</i> ударение падает на <b>Ur</b>; в <i>anonym</i> ударение падает на <b>nym</b>."
      },
      {
        tr: "Писательница, роман которой экранизировали, живёт очень уединённо.",
        why: "В <i>Autorin</i> ударение падает на <b>to</b>; в <i>verfilmt</i> ударение падает на <b>filmt</b>; в <i>zurückgezogen</i> ударение падает на <b>rück</b>."
      }
    ]
  },
  "lesson:c2-u04-l2": {
    theme: "Аргументация и формальное письмо",
    title: "wer, was, worüber",
    objectives: [
      "употреблять wer в значении обобщённого «тот, кто» и выбирать падеж коррелята (der, den, dem)",
      "употреблять was после alles, nichts, etwas, das и нейтральных превосходных степеней",
      "относить was ко всему предложению («что, в свою очередь»)",
      "заменять предлог + was на wo(r)- + предлог (worüber, wofür, wovor)"
    ],
    theory: [
      {
        h: "wer: «тот, кто» без антецедента",
        p: "<strong>wer</strong> открывает относительное придаточное, которому не на что опереться: <em>Wer zu spät kommt, den bestraft das Leben</em>, «кто опаздывает, того наказывает жизнь». Главное предложение подхватывает придаточное указательным местоимением, коррелятом, в нужном падеже: <em>den</em> (Akkusativ, <em>bestrafen</em>), <em>dem</em> (Dativ: <em>Wer viel verspricht, dem glaubt man nicht</em>). Если падежи совпадают, коррелят можно опустить: <em>Wer A sagt, (der) muss auch B sagen</em>. <em>Wer</em> тоже склоняется: <em>wem</em>, <em>wen</em>, <em>wessen</em>."
      },
      {
        h: "was и wo(r)-",
        p: "<strong>was</strong> заменяет <em>das</em>, когда антецедент не конкретное существительное: после <em>alles, nichts, etwas, vieles, manches, das</em> и после нейтральной субстантивированной превосходной степени (<em>das Beste, was ...</em>). Его употребляют и без антецедента (<em>Was mich beunruhigt, ist ...</em>), и чтобы подхватить всё предложение: <em>Er hat bestanden, was niemand erwartet hatte</em>, «что никто не ожидал». Если глагол требует предлога, вместо предлога + <em>was</em> ставится <strong>wo(r)- + предлог</strong>: <em>vieles, worüber wir uns nicht einig waren</em>. Буква <em>r</em> появляется перед гласной: <em>woran, worauf, worüber</em>, но <em>wofür, womit, wovon, wovor</em>."
      },
      {
        contrast: "В русском для этого есть <em>кто</em>, <em>что</em> и <em>который</em>, и разница та же, что в немецком: <em>wer</em> для людей, <em>was</em> для всего остального. Но русский говорит <em>всё, что</em>, <em>то, о чём</em>, склоняя <em>что</em> (<em>о чём, за что, из-за чего</em>), а немецкий соединяет предлог с местоимением и ставит <em>wo(r)-</em> впереди: <em>das, worüber wir sprechen</em>, <em>alles, wofür sie gekämpft hat</em>. Слитная форма естественна после <em>alles, etwas, das</em> и т. п., а также когда подхватывает целое предложение; при конкретном существительном в аккуратном письме обычно стоит предлог + <em>der/die/das</em> (<em>die Frage, über die wir sprechen</em>). Ещё одно отличие: русское <em>кто</em> в начале предложения обычно подхватывается словом <em>тот</em> лишь в нужном падеже (<em>кто опаздывает, тот ...</em>), а немецкий при смене падежа коррелят добавляет почти всегда: <em>Wem die Reform schadet, den hat man nicht gefragt</em>. И последнее: <em>was</em> в значении «что, в свою очередь» относится ко всей предыдущей фразе, как русское <em>что</em> после запятой: <em>Er hat bestanden, was niemand erwartet hatte</em>. Тут русский и немецкий совпадают, и это удобная опора."
      },
      {
        trap: "После <em>alles, nichts, etwas, das Einzige, das Beste</em> нужно <em>was</em>, а не <em>das</em>: <em>Alles, was er sagt</em>, а не <em>alles, das er sagt</em>. Русское <em>всё, что</em> этому не мешает, а вот русское <em>который</em> подталкивает поставить <em>das</em>, потому что <em>alles</em> среднего рода. В формальном письме избегай <em>über was, für was</em>: это разговорные формы, аккуратный вариант <em>worüber, wofür</em>. С конкретным существительным в роли антецедента остаются предлог + <em>der/die/das</em>: <em>die Frage, über die wir sprechen</em>."
      },
      {
        tip: "Чтобы выбрать между <em>wer</em> и коррелятом, задай два отдельных вопроса: какого падежа требует глагол придаточного (<em>schaden</em> + Dativ: <em>wem</em>)? И какого падежа требует глагол главного (<em>fragen</em> + Akkusativ: <em>den</em>)? Ответы могут различаться, и именно здесь нужен коррелят."
      }
    ],
    grammar: {
      title: "Относительные придаточные с wer, was и wo(r)-",
      note: "<b>wer ..., der/den/dem</b>: «тот, кто», коррелят в падеже главного предложения (можно опустить, если падеж совпадает). <b>was</b>: после alles, nichts, etwas, das, das Beste; без антецедента; относится ко всему предложению. <b>wo(r)- + предлог</b> (в разговорной речи встречается и <i>über was</i>, стандартная форма — <i>worüber</i>) вместо предлог + was: <i>worüber, woran, wofür, wovor</i>.",
      table: {
        head: ["антецедент", "относительное местоимение", "пример"],
        rows: [
          ["нет (люди)", "wer, wem, wen", "Wer lügt, dem glaubt man nicht."],
          ["alles, nichts, etwas, das", "was", "Alles, was er sagt, stimmt."],
          ["нейтральная превосходная степень", "was", "das Beste, was passieren konnte"],
          ["всё предложение целиком", "was", "..., was niemand erwartet hatte."],
          ["was + предлог", "wo(r)- + предлог", "vieles, worüber wir streiten"]
        ]
      },
      examples: [
        { tr: "Кто опаздывает, того наказывает жизнь.", note: "wer + коррелят в аккузативе: bestrafen требует аккузатива" },
        { tr: "То, что меня тревожит, это равнодушие многих людей.", note: "was без антецедента: подлежащее придаточного, а всё придаточное — подлежащее главного (ist)" },
        { tr: "Всё, что он утверждал, удалось опровергнуть.", note: "после alles: was" },
        { tr: "Лучшее, что могло с нами случиться, это этот отказ.", note: "после нейтральной превосходной степени: was" },
        { tr: "Он сдал экзамен, чего никто не ожидал.", note: "was подхватывает всё предыдущее предложение" },
        { tr: "Было много вещей, в которых мы не были согласны.", note: "sich einig sein über: worüber" }
      ]
    },
    vocab: [
      "равнодушие",
      "утверждение, тезис",
      "противоречие",
      "(логический) вывод",
      "ошибочное рассуждение, иллюзия",
      "просьба, насущный вопрос",
      "опровергать",
      "документировать, подтверждать документально",
      "тревожить, беспокоить",
      "признавать, допускать",
      "обоснованный, убедительный",
      "сомнительный, спорный"
    ],
    exercises: [
      {
        q: "Дополни: «Alles, ___ sie gesagt hat, war gelogen.»",
        opts: [
          "was",
          "das",
          "welches"
        ],
        why: "После <i>alles</i> относительное местоимение <b>was</b>: антецедент не конкретное существительное. <i>das</i> и <i>welches</i> требуют существительного среднего рода в роли антецедента."
      },
      {
        q: "Дополни: «___ sich nicht an die Regeln hält, ___ droht ein Bußgeld.»",
        opts: [
          "Wer ... dem",
          "Wer ... der",
          "Der ... wer"
        ],
        why: "<i>Wer</i> подлежащее при <i>sich halten</i>; в главном предложении <i>drohen</i> требует дательного падежа, поэтому коррелят <b>dem</b>: «тому, кто не соблюдает правила, грозит штраф». <i>der</i> было бы именительным."
      },
      {
        q: "В формальном письменном тексте: «Das ist eine Frage, ___ ich lange nachgedacht habe.»",
        opts: [
          "über die",
          "worüber",
          "über was"
        ],
        why: "Антецедент конкретное существительное, <i>eine Frage</i>, женского рода: <b>über die</b> (<i>nachdenken über</i> + Akkusativ). <i>worüber</i> употребляется после <i>alles, etwas, das</i> или со всем предложением; при существительном оно устарело или разговорно. <i>über was</i> разговорное."
      },
      {
        q: "Дополни: «Das Einzige, ___ mich an dem Vorschlag stört, ist der Zeitplan.»",
        hint: "относительное местоимение после das Einzige",
        why: "<b>was</b>: после <i>das Einzige</i>, как и после <i>alles</i> и нейтральных превосходных степеней, ставится <i>was</i>."
      },
      {
        q: "Дополни: «Das ist genau das, ___ ich Angst hatte.»",
        hint: "wo(r)- + предлог глагола Angst haben",
        why: "<b>wovor</b>: <i>Angst haben vor</i>; после <i>das</i> предлог + <i>was</i> превращается в <i>wo(r)-</i> + предлог. Перед согласной <i>r</i> не нужна: <i>wovor</i>, а не <i>worvor</i>."
      },
      {
        q: "Дополни склонённым wer и коррелятом.",
        tr: "Кому реформа вредит больше всего, того спросили меньше всех.",
        why: "<b>Wem</b>: <i>schaden</i> требует дательного падежа. <b>den</b>: в главном <i>fragen</i> требует аккузатива. Падежи разные, поэтому коррелят <i>den</i> необходим: дательный падеж придаточного не может заменить аккузатив, которого требует <i>fragen</i>."
      },
      {
        q: "Соедини каждое слово с его значением.",
        pairs: [
          "признавать, допускать",
          "опровергать",
          "обоснованный, убедительный",
          "ошибочное рассуждение"
        ]
      },
      {
        q: "Расставь слова по порядку.",
        tr: "То, что в докладе меня тревожит, это равнодушие властей.",
        why: "<i>Was mich an dem Bericht beunruhigt, ist die Gleichgültigkeit der Behörden.</i> Придаточное с <i>was</i> служит подлежащим и стоит на первом месте; глагол <i>ist</i> следует сразу после запятой."
      },
      {
        q: "Переведи: «Всё, о чём мы говорили, остаётся конфиденциальным.» (vertraulich)",
        why: "<i>Alles, worüber wir gesprochen haben, bleibt vertraulich.</i> С <i>sprechen über</i> нужно <i>worüber</i>; с переходным глаголом достаточно <i>was</i>: <i>Alles, was wir besprochen haben</i> (или <i>diskutiert haben</i>)."
      },
      {
        tr: "То, что тревожит многих читателей, не само исследование, а то, что с ним делает политика. Кто внимательно читает цифры, почти ничего не находит там, из-за чего стоило бы волноваться.",
        why: "В <i>beunruhigt</i> ударение падает на <b>un</b>; в <i>aufregen</i> ударение падает на <b>auf</b>; в <i>worüber</i> ударение падает на <b>ü</b>."
      },
      {
        tr: "Всё, что он утверждал, удалось опровергнуть.",
        why: "В <i>behauptet</i> ударение падает на <b>haup</b>; в <i>widerlegen</i>, глаголе с неотделяемой приставкой, ударение падает на <b>le</b>; в <i>ließ</i> <b>ie</b> долгое."
      }
    ]
  },
  "lesson:c2-u04-l3": {
    theme: "Аргументация и формальное письмо",
    title: "Управление, которое не угадать",
    objectives: [
      "употреблять глаголы и прилагательные с родительным падежом (bedürfen, sich enthalten, beschuldigen, sich bewusst sein)",
      "выбирать правильный предлог там, где русский употребляет другой (zweifeln an, stolz auf)",
      "различать bestehen auf, bestehen aus и bestehen in",
      "узнавать формальный регистр управления с родительным падежом"
    ],
    theory: [
      {
        h: "Глаголы и прилагательные с родительным падежом",
        p: "Небольшая группа глаголов требует дополнения в родительном падеже: <em>bedürfen</em> (нуждаться в), <em>gedenken</em> (поминать, чтить память), <em>sich enthalten</em> (воздерживаться от), <em>sich vergewissern</em> (убеждаться в), <em>sich bedienen</em> (пользоваться). У некоторых есть аккузатив и родительный: <em>jemanden einer Sache beschuldigen</em> или <em>anklagen</em>, «обвинять кого-то в чём-то», и <em>jemanden einer Sache verdächtigen</em>, «подозревать кого-то в чём-то». То же с некоторыми прилагательными: <em>sich einer Sache bewusst sein</em>, <em>einer Sache würdig</em>, <em>sich einer Sache schuldig machen</em>. Глаголы <em>bedürfen</em>, <em>gedenken</em>, <em>sich enthalten</em> и <em>beschuldigen</em> принадлежат к письменному, более формальному регистру (<em>beschuldigen</em> употребителен и в обычной речи); вместо <em>bedürfen</em> в разговоре говорят <em>brauchen</em>. А <em>sich einer Sache bewusst sein</em> употребляется и в обычной речи."
      },
      {
        h: "Предлог нужно учить вместе с глаголом",
        p: "Многие немецкие глаголы и прилагательные требуют постоянного предлога, и падеж после него входит в управление: <em>zweifeln an</em> + Dativ, <em>stolz auf</em> + Akkusativ, <em>angewiesen auf</em> + Akkusativ, <em>sich erkundigen nach</em> + Dativ. Один и тот же глагол меняет значение вместе с предлогом: <em>bestehen auf</em> (настаивать на), <em>bestehen aus</em> (состоять из), <em>bestehen in</em> (заключаться в)."
      },
      {
        contrast: "Для русскоговорящего здесь две ловушки. Первая: предлоги и падежи не совпадают с русскими, и перевод слово в слово даёт ошибку. «Сомневаться <em>в</em> чём-то» это <em>zweifeln an</em> + Dativ, «гордиться <em>чем</em>» (творительный падеж!) это <em>stolz sein auf</em> + Akkusativ, «зависеть <em>от</em>» это <em>abhängen von</em>, «привыкать <em>к</em>» это <em>sich gewöhnen an</em> + Akkusativ. Русский творительный падеж без предлога нередко соответствует немецкому обороту с предлогом (<em>гордиться успехом</em> — <em>stolz auf den Erfolg</em>, <em>интересоваться музыкой</em> — <em>sich für Musik interessieren</em>), но не всегда: «пользоваться чем-то» — <em>etwas benutzen</em>, «владеть» — <em>besitzen</em>, и там предлога нет. Вторая ловушка: родительный падеж. В русском «нуждаться <em>в</em>», «обвинять <em>в</em>», «отдавать себе отчёт <em>в</em>» требуют предлога, а немецкий формальный язык использует просто родительный: <em>der Hilfe bedürfen</em>, <em>des Betrugs beschuldigen</em>, <em>sich der Risiken bewusst sein</em>. Не бойся родительного: здесь он ещё жив, в отличие от повседневной речи, где его вытесняют предлоги."
      },
      {
        trap: "<em>sich interessieren für</em>, но <em>interessiert an</em>: у глагола и прилагательного разные предлоги. А с <em>bedürfen</em> дополнение никогда не стоит в аккузативе: <em>Der Plan bedarf einer Überarbeitung</em>, а не <em>eine Überarbeitung</em>. Русское «нуждаться в чём-то» (предложный падеж) здесь сбивает: тянет написать <em>bedürfen an</em> или <em>bedürfen für</em>, но предлога нет."
      },
      {
        tip: "Учи глаголы и прилагательные всегда вместе с управлением, как одно слово: не <em>zweifeln</em>, а <em>an etwas (Dat.) zweifeln</em>; не <em>bewusst</em>, а <em>sich einer Sache (Gen.) bewusst sein</em>."
      }
    ],
    grammar: {
      title: "Управление глаголов и прилагательных",
      note: "<b>Родительный падеж (Genitiv)</b>: bedürfen, gedenken, sich enthalten, sich vergewissern; jemanden einer Sache beschuldigen; sich einer Sache bewusst sein, einer Sache würdig. <b>Предлоги</b>: zweifeln an + Dat., stolz auf + Akk., angewiesen auf + Akk., bestehen auf / aus / in + Dat. Глаголы с родительным падежом относятся к формальному регистру.",
      table: {
        head: ["немецкий", "русский"],
        rows: [
          ["einer Sache bedürfen", "нуждаться в чём-то"],
          ["jemanden einer Sache beschuldigen", "обвинять кого-то в чём-то"],
          ["sich einer Sache bewusst sein", "осознавать что-то"],
          ["an einer Sache zweifeln", "сомневаться в чём-то"],
          ["auf etwas stolz sein", "гордиться чем-то"],
          ["auf einer Sache bestehen / aus einer Sache bestehen / in einer Sache bestehen", "настаивать на чём-то / состоять из чего-то / заключаться в чём-то"]
        ]
      },
      examples: [
        { tr: "Реформа нуждается в тщательной проверке.", note: "bedürfen + Genitiv: einer gründlichen Prüfung" },
        { tr: "Его обвинили в мошенничестве.", note: "beschuldigen + аккузатив лица + родительный падеж обвинения" },
        { tr: "Она прекрасно осознаёт риски.", note: "sich bewusst sein + родительный падеж множественного числа: der Risiken" },
        { tr: "Два депутата воздержались при голосовании.", note: "sich der Stimme enthalten: родительный падеж" },
        { tr: "Никто не сомневается в подлинности документа.", note: "zweifeln an + Dativ, а не «von»" },
        { tr: "Оппозиция настаивает на публичных слушаниях.", note: "bestehen auf + Dativ: настаивать" }
      ]
    },
    vocab: [
      "нуждаться в (+ Genitiv)",
      "воздерживаться от (+ Genitiv)",
      "обвинять (кого-то в чём-то)",
      "поминать, чтить память (+ Genitiv)",
      "убеждаться в (+ Genitiv)",
      "сомневаться в",
      "зависеть от, быть вынужденным полагаться на",
      "осознающий",
      "гордый (чем-то)",
      "достойный (+ Genitiv)",
      "управление (глагола)",
      "упрёк, обвинение"
    ],
    exercises: [
      {
        q: "Дополни: «Die Gesetzesänderung bedarf ___.»",
        opts: [
          "der Zustimmung des Bundesrats",
          "die Zustimmung des Bundesrats",
          "auf die Zustimmung des Bundesrats"
        ],
        why: "<i>bedürfen</i> требует родительного падежа: <b>der Zustimmung</b>. Аккузатив <i>die Zustimmung</i> идёт с <i>brauchen</i>; <i>bedürfen</i> предлогов не требует."
      },
      {
        q: "Дополни: «Niemand zweifelt ___ ihrer Ehrlichkeit.»",
        opts: [
          "an",
          "von",
          "über"
        ],
        why: "<b>zweifeln an</b> + Dativ. Русское «сомневаться в» подталкивает к другим предлогам, которые здесь неверны."
      },
      {
        q: "«Оппозиция настаивает на публичных слушаниях.» Дополни: «Die Opposition besteht ___ einer öffentlichen Anhörung.»",
        opts: [
          "auf",
          "aus",
          "in"
        ],
        why: "<b>bestehen auf</b>: настаивать. <i>bestehen aus</i> значит «состоять из», <i>bestehen in</i> «заключаться в»."
      },
      {
        q: "Дополни: «Sie ist sich ___ Risiken durchaus bewusst.»",
        hint: "sich bewusst sein + родительный падеж множественного числа",
        why: "<b>der</b>: <i>sich einer Sache bewusst sein</i> требует родительного падежа; в родительном падеже множественного числа артикль имеет форму <i>der</i>."
      },
      {
        q: "Дополни: «Viele Rentner sind ___ die Hilfe ihrer Kinder angewiesen.»",
        hint: "предлог при angewiesen",
        why: "<b>auf</b>: <i>angewiesen sein auf</i> + Akkusativ, «зависеть от, быть вынужденным полагаться на»."
      },
      {
        q: "Дополни: в первом пропуске относительное местоимение, во втором предлог при bestehen.",
        tr: "Депутат, обвинённый во взяточничестве, отвергает обвинение и настаивает на независимом расследовании.",
        why: "<b>den</b>: <i>beschuldigen</i> требует лицо в аккузативе (а обвинение в родительном падеже, <i>der Bestechung</i>). <b>auf</b>: <i>bestehen auf</i>, «настаивать на»."
      },
      {
        q: "В каких предложениях управление верно? (два ответа)",
        opts: [
          "Der Plan bedarf einer gründlichen Überarbeitung.",
          "Wir sind stolz auf unsere Ergebnisse.",
          "Der Plan bedarf eine gründliche Überarbeitung.",
          "Sie interessiert sich an moderner Kunst."
        ],
        why: "Верны первые два: <i>bedürfen</i> + Genitiv, <i>stolz auf</i> + Akkusativ. В третьем аккузатив вместо родительного; в четвёртом глагол требует <i>für</i>: <i>sich für moderne Kunst interessieren</i>, а <i>an</i> идёт с прилагательным <i>interessiert</i>."
      },
      {
        q: "Расставь слова по порядку.",
        tr: "Подсудимая отрицает, что виновна в мошенничестве.",
        why: "<i>Die Angeklagte bestreitet, sich des Betrugs schuldig gemacht zu haben.</i> <i>sich einer Sache schuldig machen</i> требует родительного падежа; перфектный инфинитив <i>gemacht zu haben</i> закрывает фразу."
      },
      {
        q: "Переведи: «Мы осознаём ответственность, которую берём на себя.» (sich bewusst sein, übernehmen)",
        why: "<i>Wir sind uns der Verantwortung bewusst, die wir übernehmen.</i> <i>sich bewusst sein</i> требует родительного падежа, а возвратное местоимение стоит в дательном падеже: <i>uns</i>. Придаточное может стоять и сразу после <i>Verantwortung</i>: <i>Wir sind uns der Verantwortung, die wir übernehmen, bewusst</i>."
      },
      {
        tr: "Заявка нуждается в одобрении всех членов. Тем, кто не может участвовать в голосовании, стоит заранее узнать у правления о сроках.",
        why: "В <i>Zustimmung</i> ударение падает на <b>Zu</b>; в <i>Abstimmung</i> ударение падает на <b>Ab</b>; в <i>erkundigen</i> ударение падает на <b>kun</b>."
      },
      {
        tr: "Она прекрасно осознаёт риски.",
        why: "В <i>Risiken</i> ударение падает на <b>Ri</b>; в <i>durchaus</i> ударение может падать на <b>durch</b> или на <b>aus</b>; в <i>bewusst</i> <b>u</b> краткое."
      }
    ]
  },
  "lesson:c2-u04-test": {
    theme: "Проверка",
    title: "Тест: То, что меня тревожит",
    objectives: [
      "проверить относительные придаточные и управление этой единицы и повторить уровень C2 в итоговом экзамене"
    ],
    theory: [
      {
        p: "Итоговый экзамен уровня C2: двенадцать вопросов по единице, с повторением причастного определения (единица 1) и регистра (единица 3). Для зачёта нужно набрать 70%. Не заглядывай в уроки во время ответа: если что-то не помнишь, лучше вернись и повтори."
      }
    ],
    exercises: [
      {
        q: "Дополни: «Die Firma, ___ Gründerin den Preis erhalten hat, sitzt in Basel.»",
        hint: "притяжательное относительное местоимение, антецедент женского рода",
        why: "<b>deren</b>: <i>die Firma</i> женского рода, а <i>deren Gründerin</i> значит «основательница которой»."
      },
      {
        q: "Дополни: «Er hat alles verloren, ___ ihm wichtig war.»",
        hint: "относительное местоимение после alles",
        why: "<b>was</b>: после <i>alles</i> относительное местоимение всегда <i>was</i>."
      },
      {
        q: "Дополни: «Das Vorhaben bedarf ___ sorgfältigen Planung.»",
        hint: "bedürfen + родительный падеж, артикль",
        why: "<b>einer</b> (или <b>der</b>): <i>bedürfen</i> требует родительного падежа, а родительный падеж женского рода артикля <i>einer</i> или <i>der</i>."
      },
      {
        q: "Дополни причастным определением: «Die im Bericht ___ Mängel wurden inzwischen behoben.» (beanstanden: отмечать как недостаток, критически указывать на дефект)",
        hint: "Partizip II от beanstanden, множественное число после die",
        why: "<b>beanstandeten</b>: Partizip II с пассивным значением («недостатки, отмеченные в отчёте как дефекты»), окончание <i>-en</i> после артикля множественного числа <i>die</i>. <i>beanstanden</i> с неотделяемой приставкой: <i>ge-</i> нет."
      },
      {
        q: "В официальном письме какая фраза уместна?",
        opts: [
          "Wir bitten Sie, uns die fehlenden Unterlagen bis zum 15. März zukommen zu lassen.",
          "Schicken Sie uns mal die fehlenden Sachen bis zum 15. März.",
          "Wär nett, wenn Sie uns die Unterlagen bis zum 15. März schicken."
        ],
        why: "Первая написана в формальном регистре: <i>wir bitten Sie</i>, <i>Unterlagen</i>, <i>zukommen lassen</i>. Во второй <i>mal</i> и <i>Sachen</i> разговорные; в третьей <i>Wär nett</i> из устной речи."
      },
      {
        q: "Дополни: «Die Frage, ___ es eigentlich ankommt, hat niemand gestellt.»",
        opts: [
          "auf die",
          "auf der",
          "auf welcher"
        ],
        why: "<i>es kommt auf etwas an</i> требует <i>auf</i> + Akkusativ, а антецедент <i>die Frage</i> женского рода: <b>auf die</b>. <i>auf der</i> и <i>auf welcher</i> стоят в дательном падеже."
      },
      {
        q: "«Трудность заключается в том, чтобы убедить всех заинтересованных.» Дополни: «Die Schwierigkeit besteht ___, alle Beteiligten zu überzeugen.»",
        opts: [
          "darin",
          "darauf",
          "daraus"
        ],
        why: "<b>bestehen in</b>, «заключаться в», с местоименным наречием <i>darin</i>, которое предвосхищает инфинитив. <i>darauf</i> значило бы «настаивать», <i>daraus</i> «состоять из»."
      },
      {
        q: "Какие фразы верны? (два ответа)",
        opts: [
          "Wer zuletzt lacht, lacht am besten.",
          "Die Studie, auf deren Ergebnisse sich der Bericht stützt, ist veraltet.",
          "Die Studie, auf dessen Ergebnisse sich der Bericht stützt, ist veraltet.",
          "Er ist sich die Risiken bewusst."
        ],
        why: "Верны первые две: <i>wer</i> без коррелята (в обеих частях один и тот же падеж) и <i>deren</i> для антецедента женского рода <i>die Studie</i>. В третьей <i>dessen</i> не согласуется с <i>Studie</i>; в четвёртой <i>sich bewusst sein</i> требует родительного падежа: <i>der Risiken</i>."
      },
      {
        q: "Дополни: в первом пропуске притяжательное относительное местоимение, во втором артикль, которого требует sich schuldig machen.",
        tr: "Министр, отставки которой требуют уже несколько недель, отрицает, что виновна в ненадлежащем поведении.",
        why: "<b>deren</b>: <i>die Ministerin</i> женского рода. <b>eines</b> (или <b>des</b>): <i>sich einer Sache schuldig machen</i> требует родительного падежа, а <i>Fehlverhalten</i> среднего рода: <i>eines Fehlverhaltens</i>."
      },
      {
        q: "Переведи в формальном регистре: «Кто осознаёт риски, тому не нужны дополнительные предупреждения.» (sich bewusst sein, bedürfen)",
        why: "<i>Wer sich der Risiken bewusst ist, bedarf keiner weiteren Warnungen.</i> <i>sich bewusst sein</i> и <i>bedürfen</i> оба требуют родительного падежа; коррелят <i>der</i> можно добавить или опустить, потому что <i>wer</i> и подлежащее главного предложения оба стоят в именительном падеже."
      },
      {
        tr: "То, что тревожит экспертов, это не столько число случаев, сколько равнодушие, с которым реагируют власти. Меры, указанные в докладе, остро нуждаются в проверке.",
        why: "В <i>Gleichgültigkeit</i> ударение падает на <b>Gleich</b>; в <i>Behörden</i> ударение падает на <b>hör</b>; в <i>Überprüfung</i> ударение падает на <b>prü</b>."
      },
      {
        tr: "Кто осознаёт значение своего решения, действует осторожнее.",
        why: "В <i>Tragweite</i> ударение падает на <b>Trag</b>; в <i>Entscheidung</i> ударение падает на <b>schei</b>; в <i>vorsichtiger</i> ударение падает на <b>vor</b>."
      }
    ]
  }
});
