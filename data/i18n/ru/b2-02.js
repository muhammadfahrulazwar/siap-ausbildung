/* ============================================================
   Learner-language text (ru) for data/core/b2-02.js, unit b2-u05.
   Keys point at ids in the neutral layer; arrays merge by index,
   so their length has to match core.
   Checked by scripts/parity.mjs.
   ============================================================ */
LINGUAI.addStrings("ru", {
  "unit:b2-u05": {
    title: "Она сказала, что больна",
    grammarNote: "Konjunktiv I в косвенной речи (er sei, er habe, er werde) · Konjunktiv II как замена (sie hätten) · смена времени, места и лица · косвенные вопросы с ob и с вопросительным словом · косвенные приказы с sollen"
  },
  "lesson:b2-u05-l1": {
    theme: "Новости и показания свидетелей",
    title: "От прямой речи к косвенной",
    objectives: [
      "узнавать и образовывать Konjunktiv I в третьем лице",
      "передавать чужие слова с дистанцией, как в прессе",
      "заменять Konjunktiv I формой Konjunktiv II, когда он звучит как изъявительное наклонение",
      "использовать глаголы вроде behaupten, erklären, betonen"
    ],
    theory: [
      {
        h: "Konjunktiv I",
        p: "Газеты, протоколы и отчёты передают чужие слова в <strong>Konjunktiv I</strong>: пишущий показывает, что это версия самого говорившего. Форма образуется от <strong>основы инфинитива</strong> + <em>-e</em> и используется особенно часто в третьем лице единственного числа (но и в других лицах, когда форма отличается от изъявительной: <em>sie seien</em>), где она отличается от изъявительного наклонения: <em>er habe, er komme, er wisse, er könne, er werde</em>. Глагол <em>sein</em> неправильный: <em>er sei, sie seien</em>. <em>Der Minister sagte, er sei mit dem Ergebnis zufrieden.</em>"
      },
      {
        h: "Прошедшее время и замена",
        p: "Прошедшее время образуется с <strong>habe</strong> или <strong>sei</strong> + причастие: <em>Die Zeugin erklärte, sie habe nichts gesehen. Laut Polizei sei der Fahrer zu schnell gefahren.</em> Будущее: <strong>werde</strong> + инфинитив: <em>Die Firma werde keine Stellen streichen.</em> Если Konjunktiv I звучит так же, как изъявительное наклонение, особенно во множественном числе (<em>sie haben</em>), берут <strong>Konjunktiv II</strong>: <em>Sie sagten, sie hätten keine Zeit.</em>"
      },
      {
        contrast: "В русском косвенная речь не меняет ни время, ни наклонение: <em>«Я больна»</em> → <em>она сказала, что больна</em>. В немецком время тоже сохраняется, но в письменных текстах меняется наклонение: <em>sie sagte, sie sei krank</em>. Чтобы показать, что это чужая версия, русский прибегает к словам: <em>якобы</em>, <em>по словам полиции</em>, <em>дескать</em>. Немецкий может обойтись одной формой глагола: <em>Laut Polizei sei der Fahrer zu schnell gefahren</em>, «по данным полиции, водитель ехал слишком быстро». Русские слова вроде <em>по словам полиции</em> нейтрально называют источник; <em>якобы</em> добавляет оттенок сомнения, которого сама форма <em>sei</em> не несёт: Konjunktiv I только отмечает чужое высказывание."
      },
      {
        trap: "Konjunktiv I не выражает сомнения: он лишь показывает, что слова принадлежат кому-то другому. В разговорной речи он редок: <em>Er hat gesagt, er ist krank</em> — нормальная фраза в разговоре. В письменной речи Konjunktiv I чётко указывает на источник; изъявительное наклонение тоже возможно, особенно с <em>dass</em> и названным источником, и оно не означает, что пишущий ручается за сказанное. Не путай эту форму с русским сослагательным «бы»: <em>sie sei krank</em> не значит «она была бы больна»."
      },
      {
        tip: "У глаголов на <em>-en</em> третье лицо единственного числа Konjunktiv I получается отбрасыванием <em>-n</em> от инфинитива: <em>haben → habe, kommen → komme, wissen → wisse, können → könne</em>. Исключение: <em>sein → sei</em>. У глаголов на <em>-eln</em> безударное <em>e</em> сокращается (<em>handeln → er handle</em>), у <em>tun</em> форма такая: <em>er tue</em>."
      }
    ],
    grammar: {
      title: "Konjunktiv I в косвенной речи",
      note: "<b>Настоящее</b>: основа + <i>-e</i> (er habe, er komme; er sei). <b>Прошедшее</b>: habe / sei + причастие. <b>Будущее</b>: werde + инфинитив. Если форма звучит как изъявительное наклонение: <b>Konjunktiv II</b> (sie hätten).",
      table: {
        head: ["инфинитив", "изъявительное (er)", "Konjunktiv I (er)", "Konjunktiv I (sie, мн. ч.)", "замена"],
        rows: [
          ["sein", "er ist", "er sei", "sie seien", "-"],
          ["haben", "er hat", "er habe", "sie haben", "sie hätten"],
          ["werden", "er wird", "er werde", "sie werden", "sie würden"],
          ["wissen", "er weiß", "er wisse", "sie wissen", "sie wüssten"],
          ["können", "er kann", "er könne", "sie können", "sie könnten"]
        ]
      },
      examples: [
        { tr: "Министр сказал, что доволен результатом.", note: "er sei: Konjunktiv I от sein" },
        { tr: "Свидетельница заявила, что ничего не видела.", note: "прошедшее: habe + причастие" },
        { tr: "По данным полиции, водитель ехал слишком быстро.", note: "laut + Konjunktiv I: информация приписана полиции" },
        { tr: "Представитель подчеркнул, что фирма не будет сокращать штаты.", note: "будущее: werde + инфинитив" },
        { tr: "Они сказали, что у них нет времени.", note: "sie haben звучит как изъявительное: hätten" },
        { tr: "Он утверждает, что ничего не знает.", note: "er wisse: Konjunktiv I от wissen" }
      ]
    },
    vocab: [
      "показание, заявление",
      "свидетель",
      "свидетельница",
      "представитель, пресс-секретарь",
      "сообщение, известие",
      "отчёт, репортаж",
      "утверждать",
      "заявлять, объяснять",
      "подчёркивать",
      "сообщать (über + Akkusativ: о)",
      "согласно, по данным (+ Dativ или Genitiv)",
      "якобы, по утверждению (die angebliche Krankheit, болезнь, о которой говорят)"
    ],
    exercises: [
      {
        q: "Как газета передаст слова «Я больна», сказанные ею?",
        opts: [
          "Sie sagte, sie sei krank.",
          "Sie sagte, sie wäre krank gewesen.",
          "Sie sagte, sie seien krank."
        ],
        why: "Konjunktiv I от <i>sein</i>, третье лицо единственного числа: <b>sie sei</b>. Время не меняется: <i>wäre krank gewesen</i> говорило бы о прошлом, а <i>seien</i> — это множественное число."
      },
      {
        q: "Какова форма Konjunktiv I от haben в третьем лице единственного числа?",
        opts: [
          "er habe",
          "er hat",
          "er hatte"
        ],
        why: "Основа инфинитива <i>hab-</i> + <i>-e</i>: <b>er habe</b>. <i>hat</i> — настоящее время изъявительного наклонения, <i>hatte</i> — Präteritum."
      },
      {
        q: "Заполни пропуск формой, которая заменяет Konjunktiv I в газетном стиле: «Sie sagten, sie ___ keine Zeit.»",
        opts: [
          "hätten",
          "haben",
          "hatten"
        ],
        why: "Konjunktiv I <i>sie haben</i> звучит как изъявительное наклонение, поэтому берут Konjunktiv II: <b>hätten</b>. <i>hatten</i> — это Präteritum."
      },
      {
        q: "Заполни пропуск: «Der Minister sagte, er ___ zufrieden.»",
        hint: "Konjunktiv I от sein, er",
        why: "<b>sei</b>: Konjunktiv I от <i>sein</i>, типичная газетная форма."
      },
      {
        q: "Заполни пропуск: «Die Zeugin erklärte, sie ___ nichts gesehen.»",
        hint: "Konjunktiv I от haben, sie (она)",
        why: "<b>habe</b>: прошедшее время в Konjunktiv I образуется из <i>habe</i> + причастие."
      },
      {
        q: "Дополни предложение.",
        tr: "Он утверждает, что ничего не знает.",
        why: "<i>Er behauptet, er wisse von nichts</i>: <i>wisse</i> — Konjunktiv I от <i>wissen</i>; <i>von nichts wissen</i> значит «ничего об этом не знать»."
      },
      {
        q: "Соотнеси каждый глагол с его значением.",
        pairs: [
          "утверждать",
          "подчёркивать",
          "сообщать, информировать",
          "заявлять, объяснять"
        ]
      },
      {
        q: "Расставь слова в правильном порядке.",
        tr: "По данным полиции, водитель ехал слишком быстро.",
        why: "<i>Laut Polizei sei der Fahrer zu schnell gefahren.</i> <i>Laut Polizei</i> занимает первое место, затем глагол <i>sei</i>, а причастие <i>gefahren</i> стоит в конце."
      },
      {
        q: "Переведи для статьи: «Представитель сказал, что фирма не будет сокращать штаты.» (Stellen streichen)",
        why: "<i>Der Sprecher sagte, die Firma werde keine Stellen streichen</i>: будущее в Konjunktiv I с <i>werde</i>. С <i>dass</i> глагол уходит в конец: <i>..., dass die Firma keine Stellen streichen werde</i>."
      },
      {
        tr: "Полиция сообщила, что авария произошла около восьми. Свидетель рассказал, что водитель не тормозил.",
        why: "В <i>teilte ... mit</i> приставка уходит в конец; в <i>Zeuge</i> <b>Z</b> звучит как [ts], а <b>eu</b> как [ɔʏ]; в <i>gebremst</i> приставка <b>ge-</b> безударна."
      },
      {
        tr: "Представительница заявила, что проблема уже решена.",
        why: "В <i>Sprecherin</i> начальное <b>sp</b> звучит как [ʃp]; в <i>inzwischen</i> <b>z</b> — это [ts], а <b>sch</b> — [ʃ]; в <i>gelöst</i> <b>ö</b> долгое."
      }
    ]
  },
  "lesson:b2-u05-l2": {
    theme: "Протоколы и пресс-конференции",
    title: "Время, место, лицо",
    objectives: [
      "менять лицо, время и место в косвенной речи",
      "сохранять в Konjunktiv I временное соотношение прямой речи",
      "использовать am Tag davor, am nächsten Tag, dort",
      "пересказывать пресс-конференцию или интервью"
    ],
    theory: [
      {
        h: "Что меняется",
        p: "Когда ты передаёшь чужие слова в другое время или в другом месте, обычно меняются <strong>лицо</strong> (<em>ich → er/sie, mein → sein/ihr</em>; это зависит от того, кто говорит и кто пересказывает, и иногда лицо остаётся прежним), указания <strong>времени</strong> (<em>heute → an diesem Tag, morgen → am nächsten Tag / am folgenden Tag, gestern → am Tag davor / am Vortag, nächste Woche → in der folgenden Woche</em>) и <strong>места</strong> (<em>hier → dort</em>). Если ты пересказываешь в тот же день или на том же месте, <em>heute</em> и <em>hier</em> могут остаться. «Ich komme morgen.» → <em>Er sagte, er komme am nächsten Tag.</em> «Das ist mein Auto.» → <em>Er sagte, das sei sein Auto.</em>"
      },
      {
        h: "Что не меняется",
        p: "Сохраняется <strong>временное соотношение</strong> прямой речи: настоящее остаётся настоящим, будущее будущим, а любая форма прошедшего (Präteritum, Perfekt, Plusquamperfekt) обычно даёт одну прошедшую форму Konjunktiv I: <em>habe</em> / <em>sei</em> + причастие; если важно, что одно действие предшествовало другому, это показывает контекст. Настоящее → Konjunktiv I настоящего времени («Ich kenne ihn nicht.» → <em>sie kenne ihn nicht</em>); прошедшее → Konjunktiv I прошедшего («Ich war gestern hier.» → <em>sie sei am Tag davor dort gewesen</em>); будущее → <em>werde</em> + инфинитив («Ich werde anrufen.» → <em>er werde anrufen</em>)."
      },
      {
        contrast: "Здесь немецкий близок к русскому: по-русски время тоже не сдвигается (<em>«Я его не знаю»</em> → <em>она сказала, что не знает его</em>; <em>«Я позвоню»</em> → <em>он сказал, что позвонит</em>), а замены лица, времени и места такие же (<em>вчера → накануне</em>, <em>здесь → там</em>). Разница одна: в немецком письменном тексте глагол переходит в Konjunktiv I: <em>sie kenne</em>, <em>er werde anrufen</em>. А вот русские видовые пары здесь не помогают: «позвонит» (совершенный вид) и «будет звонить» (несовершенный) в немецком не различаются формой Konjunktiv I: оба случая могут передаваться как <em>werde anrufen</em>. Если разница важна, её показывают контекст и лексика (<em>immer wieder</em> для повторяемости, <em>werde telefonieren</em> для длящейся деятельности)."
      },
      {
        trap: "Переданное будущее — это <em>er werde anrufen</em>. Во множественном числе <em>sie werden</em> звучит как изъявительное наклонение, поэтому его заменяют формой <em>sie würden anrufen</em>; это по-прежнему пересказ «что позвонят», а не русское «позвонили бы». А «накануне» — это <em>am Tag davor</em> или <em>am Vortag</em>, а не <em>der Tag vorher</em> в роли обстоятельства времени."
      },
      {
        tip: "Прежде чем передавать фразу, подчеркни в прямой речи местоимения и слова времени и места: меняются они, а затем проверь и остальное, включая форму глагола."
      }
    ],
    grammar: {
      title: "Изменения в косвенной речи",
      note: "Меняется <b>лицо</b>, а если рассказчик говорит в другое время или в другом месте, то и указания <b>времени</b> и <b>места</b>; сохраняется <b>временное соотношение</b>: настоящее → Konjunktiv I настоящего времени, любое прошедшее → habe / sei + причастие, будущее → werde + инфинитив.",
      table: {
        head: ["прямая речь", "косвенная речь"],
        rows: [
          ["heute", "an diesem Tag"],
          ["morgen", "am nächsten Tag, am folgenden Tag"],
          ["gestern", "am Tag davor, am Vortag"],
          ["nächste Woche", "in der folgenden Woche"],
          ["hier", "dort"]
        ]
      },
      examples: [
        { tr: "Он сказал, что придёт на следующий день.", note: "«Ich komme morgen.»: настоящее → Konjunktiv I настоящего времени" },
        { tr: "Она сказала, что была там накануне.", note: "«Ich war gestern hier.»: прошедшее → sei ... gewesen" },
        { tr: "Они сказали, что в тот день у них нет времени.", note: "«Wir haben heute keine Zeit.»: hätten вместо haben" },
        { tr: "Он сказал, что позвонит на следующей неделе.", note: "«Ich werde nächste Woche anrufen.»: werde + инфинитив" },
        { tr: "Он сказал, что это его машина.", note: "mein → sein" },
        { tr: "Она сказала, что не знает его.", note: "«Ich kenne ihn nicht.»: kenne" }
      ]
    },
    vocab: [
      "предыдущий день, накануне",
      "сообщение, уведомление",
      "протокол",
      "пресс-конференция",
      "интервью",
      "источник",
      "извещать, сообщать",
      "заверять",
      "цитировать",
      "передавать, воспроизводить (чьи-то слова)",
      "следующий, последующий",
      "тем временем, уже (за это время)"
    ],
    exercises: [
      {
        q: "Неделю спустя ты пересказываешь «Ich komme morgen» (он). Какое предложение передаёт это в Konjunktiv I?",
        opts: [
          "Er sagte, er komme am nächsten Tag.",
          "Er sagte, ich komme am nächsten Tag.",
          "Er sagte, er kam am nächsten Tag."
        ],
        why: "Меняется лицо (<i>ich → er</i>) и время (<i>morgen → am nächsten Tag</i>); глагол принимает Konjunktiv I настоящего времени: <b>komme</b>. <i>kam</i> — Präteritum изъявительного наклонения, а не Konjunktiv I."
      },
      {
        q: "Несколько дней спустя, в другом городе, ты пересказываешь «Ich war gestern hier» (она). Какое предложение верно?",
        opts: [
          "Sie sagte, sie sei am Tag davor dort gewesen.",
          "Sie sagte, sie war gestern hier.",
          "Sie sagte, sie sei am Tag davor hier."
        ],
        why: "Прошедшее → <b>sei ... gewesen</b>; <i>gestern → am Tag davor</i>, <i>hier → dort</i>. В третьем предложении потерялось прошедшее время."
      },
      {
        q: "Как ты передашь «Das ist mein Auto» (он)?",
        opts: [
          "Er sagte, das sei sein Auto.",
          "Er sagte, das sei mein Auto.",
          "Er sagte, das ist sein Auto sei."
        ],
        why: "Притяжательное местоимение меняется вместе с лицом: <i>mein → sein</i> (машина принадлежит тому, чьи слова передают); глагол переходит в Konjunktiv I: <b>sei</b>."
      },
      {
        q: "«Ich kenne ihn nicht.» → «Sie sagte, sie ___ ihn nicht.»",
        hint: "Konjunktiv I от kennen, sie (она)",
        why: "<b>kenne</b>: основа <i>kenn-</i> + <i>-e</i>. Время остаётся настоящим, как и в русском «что не знает его»."
      },
      {
        q: "Передача через несколько дней: «Wir haben heute keine Zeit.» → «Sie sagten, sie ___ an diesem Tag keine Zeit.»",
        hint: "множественное число: Konjunktiv I звучит как изъявительное",
        why: "<b>hätten</b>: <i>sie haben</i> звучало бы как изъявительное наклонение, поэтому Konjunktiv II. И <i>heute → an diesem Tag</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "«Ich werde nächste Woche anrufen.» → Он сказал, что позвонит на следующей неделе.",
        why: "<i>Er sagte, er werde in der folgenden Woche anrufen</i>: переданное будущее — это <i>werde</i> + инфинитив (форма косвенной речи, а не гипотеза)."
      },
      {
        q: "Какие предложения правильно передают в газетном стиле «Ich bin müde», сказанное ею?",
        opts: [
          "Sie sagte, sie sei müde.",
          "Sie sagte, dass sie müde sei.",
          "Sie sagte, ich sei müde.",
          "Sie sagte, dass sie sei müde."
        ],
        why: "Верны первые два: без <i>dass</i> глагол стоит на втором месте, с <i>dass</i> — в конце. В третьем не изменено лицо, в четвёртом после <i>dass</i> глагол не стоит в конце."
      },
      {
        q: "Расставь слова в правильном порядке.",
        tr: "Она сказала, что была там накануне.",
        why: "<i>Sie sagte, sie sei am Tag davor dort gewesen.</i> <i>sei</i> на втором месте, причастие <i>gewesen</i> в конце."
      },
      {
        q: "Переведи в газетном стиле: «(Он) сказал, что накануне смотрел этот фильм.»",
        why: "<i>Er sagte, er habe den Film am Tag davor gesehen</i> (или <i>am Vortag</i>): прошедшее время в Konjunktiv I."
      },
      {
        tr: "На пресс-конференции бургомистр сообщила, что мост снова откроют в следующий понедельник. Она заверила, что все работы уже закончены.",
        why: "В <i>Bürgermeisterin</i> ударение падает на <b>Bür</b>; в <i>versicherte</i> <b>v</b> звучит как [f]; в <i>abgeschlossen</i> <b>b</b> перед <i>g</i> звучит как [p]."
      },
      {
        tr: "Министр заверил, что ничего не знал о проблеме.",
        why: "В <i>Minister</i> ударение падает на <b>nis</b>; в <i>Problem</i> на <b>blem</b>; в <i>gewusst</i> <b>u</b> краткое."
      }
    ]
  },
  "lesson:b2-u05-l3": {
    theme: "Косвенные вопросы и приказы",
    title: "Он спросил, ... ли; она сказала, чтобы я...",
    objectives: [
      "передавать общий вопрос с ob",
      "передавать вопрос с вопросительным словом",
      "передавать приказ с sollen",
      "передавать вежливую просьбу с jemanden bitten, etwas zu tun"
    ],
    theory: [
      {
        h: "Косвенные вопросы",
        p: "<strong>Общий</strong> вопрос (да или нет) передают с <strong>ob</strong> и глаголом в конце: «Hast du Zeit?» → <em>Er fragte, ob ich Zeit hätte.</em> Вопрос <strong>с вопросительным словом</strong> сохраняет это слово, а глагол тоже уходит в конец: «Wann fährt der Zug?» → <em>Sie fragte, wann der Zug fahre.</em> Кроме <em>fragen</em> используют <em>wissen wollen</em> и <em>sich erkundigen</em>: <em>Sie wollte wissen, ob ich mitkäme.</em>"
      },
      {
        h: "Косвенные приказы и просьбы",
        p: "Приказ передают с <strong>sollen</strong> в Konjunktiv I: «Warte hier!» → <em>Sie sagte, ich solle hier warten.</em> <em>Der Arzt sagte, ich solle mehr schlafen.</em> В разговорной речи возможен и инфинитив с лицом в роли дополнения: <em>Sie sagte mir, hier zu warten.</em> Просьбу часто передают через <strong>jemanden bitten</strong>, а требование или побуждение через <strong>jemanden auffordern</strong>, <em>etwas zu tun</em>: «Rufen Sie mich bitte an!» → <em>Er bat mich, ihn anzurufen.</em> <em>Er forderte mich auf, zu warten.</em>"
      },
      {
        contrast: "По-русски косвенный вопрос вводится частицей <em>ли</em> (<em>он спросил, есть ли у меня время</em>), а приказ — союзом <em>чтобы</em> с прошедшим временем (<em>она сказала, чтобы я подождал</em>). Немецкое <em>ob</em> соответствует <em>ли</em>, но стоит в начале придаточного, а не после слова, о котором спрашивают, и глагол уходит в конец; в косвенной речи его обычно ставят в Konjunktiv (<em>ob ich Zeit hätte</em>). Порядок «слово + ли» (<em>есть ли</em>) в немецком невозможен. Для приказа и просьбы в косвенной речи отдельного аналога <em>чтобы</em> нет (целевое <em>damit</em> или <em>um ... zu</em> выражают цель, а не приказ): приказ чаще всего передаёт глагол <em>sollen</em>, а придаточное вводится союзом <em>dass</em> или обходится без него (<em>Sie sagte, ich solle warten</em>, или <em>Sie sagte, dass ich warten solle</em>). Значение просьбы или требования может нести и сам вводящий глагол: <em>Sie bat mich zu warten</em>, <em>Sie verlangte, dass ich warte</em>; такое <em>dass</em>-придаточное требуется глаголом, оно не выражает цель, как <em>damit</em>. Русское прошедшее время после <em>чтобы</em> («подождал») не имеет отношения к прошлому, поэтому не переноси его в немецкий."
      },
      {
        trap: "<em>ob</em> — это не <em>dass</em>: <em>Er fragte, dass ich Zeit hätte</em> бессмысленно, как и «спросил, что у меня есть время». А после <em>ob</em> или вопросительного слова глагол уходит в конец, а не стоит на втором месте, как в прямом вопросе: <em>wann der Zug fahre</em>, а не <em>wann fährt der Zug</em>. Русский порядок слов свободный, а в этом придаточном спрягаемый глагол остаётся в конце: <em>ob ich Zeit hätte</em>."
      },
      {
        tip: "В разговорной речи в косвенных вопросах часто хватает изъявительного наклонения (<em>Er hat gefragt, ob ich Zeit habe</em>); Konjunktiv — форма письменных текстов и пересказов."
      }
    ],
    grammar: {
      title: "Вопросы и приказы в косвенной речи",
      note: "<b>Общий вопрос</b>: ob + глагол в конце. <b>Вопрос с вопросительным словом</b>: вопросительное слово + глагол в конце. <b>Приказ</b>: sollen в Konjunktiv I. <b>Просьба</b>: jemanden bitten / jemanden auffordern, etwas zu tun (Er bat mich, ihn anzurufen. Er forderte mich auf, zu warten.).",
      table: {
        head: ["прямая речь", "косвенная речь"],
        rows: [
          ["«Hast du Zeit?»", "Er fragte, ob ich Zeit hätte."],
          ["«Wann fährt der Zug?»", "Sie fragte, wann der Zug fahre."],
          ["«Warte hier!»", "Sie sagte, ich solle hier warten."],
          ["«Rufen Sie mich bitte an!»", "Er bat mich, ihn anzurufen."]
        ]
      },
      examples: [
        { tr: "Он спросил, есть ли у меня время.", note: "ob + глагол в конце, Konjunktiv II вместо ich habe" },
        { tr: "Она спросила, когда отходит поезд.", note: "вопросительное слово + fahre" },
        { tr: "Она сказала, чтобы я подождал здесь.", note: "приказ: ich solle" },
        { tr: "Он попросил меня позвонить ему.", note: "bitten + zu + инфинитив" },
        { tr: "Она хотела знать, пойду ли я с ней.", note: "wissen wollen, ob ..." },
        { tr: "Врач сказал, чтобы я больше спал.", note: "совет, переданный через sollen" }
      ]
    },
    vocab: [
      "просьба",
      "указание, инструкция",
      "приказ",
      "справка, информация (Auskunft geben: давать справку)",
      "допрос",
      "побуждать (кого-то сделать что-то)",
      "просить (um + Akkusativ: о чём-то)",
      "справляться, узнавать (nach + Dativ: о)",
      "хотеть знать",
      "требовать",
      "прямо, недвусмысленно",
      "срочно"
    ],
    exercises: [
      {
        q: "Как ты передашь «Hast du Zeit?» (он мне)?",
        opts: [
          "Er fragte, ob ich Zeit hätte.",
          "Er fragte, dass ich Zeit hätte.",
          "Er fragte, ob hätte ich Zeit."
        ],
        why: "Общий вопрос: <b>ob</b> + глагол в конце. <i>dass</i> не вводит вопросы, а после <i>ob</i> глагол должен уходить в конец, а не стоять сразу за ним."
      },
      {
        q: "Как передать приказ «Warte hier!» (она мне), сохранив его значение?",
        opts: [
          "Sie sagte, ich solle hier warten.",
          "Sie sagte, ich warte hier.",
          "Sie sagte, warte ich hier."
        ],
        why: "Переданный приказ выражает <b>sollen</b> в Konjunktiv I: <i>ich solle ... warten</i>, там, где по-русски было бы <i>чтобы я подождал</i>."
      },
      {
        q: "Как ты передашь «Wann fährt der Zug?» (она)?",
        opts: [
          "Sie fragte, wann der Zug fahre.",
          "Sie fragte, wann fährt der Zug.",
          "Sie fragte, ob wann der Zug fahre."
        ],
        why: "Вопросительное слово остаётся, а глагол уходит в конец: <b>wann der Zug fahre</b>. <i>ob</i> не добавляют."
      },
      {
        q: "Заполни пропуск: «Er fragte, ___ ich mitkommen wolle.»",
        hint: "косвенный общий вопрос",
        why: "<b>ob</b>: вводит косвенный общий вопрос и переносит глагол в конец (по смыслу это русское «ли», но стоит оно в начале придаточного)."
      },
      {
        q: "Заполни пропуск: «Der Arzt sagte, ich ___ mehr schlafen.»",
        hint: "sollen в Konjunktiv I, ich",
        why: "<b>solle</b>: Konjunktiv I от <i>sollen</i>, который здесь отличается от изъявительного <i>ich soll</i>."
      },
      {
        q: "Дополни предложение.",
        tr: "«Позвоните мне, пожалуйста!» → Он попросил меня позвонить ему.",
        why: "<i>Er bat mich, ihn anzurufen</i>: <i>bat</i> — Präteritum от <i>bitten</i>; у глагола с отделяемой приставкой <i>zu</i> стоит между приставкой и глаголом."
      },
      {
        q: "Соотнеси каждый глагол с его значением.",
        pairs: [
          "просить",
          "побуждать (кого-то сделать что-то)",
          "справляться, узнавать",
          "требовать"
        ]
      },
      {
        q: "Расставь слова в правильном порядке.",
        tr: "Она хотела знать, есть ли у меня завтра время.",
        why: "<i>Sie wollte wissen, ob ich morgen Zeit hätte.</i> После <i>ob</i> глагол <i>hätte</i> замыкает предложение."
      },
      {
        q: "Переведи: «(Она) спросила меня, где я живу.»",
        why: "<i>Sie fragte mich, wo ich wohnte</i> или <i>wo ich wohne</i>, тоже верно. Konjunktiv I <i>ich wohne</i> звучит как изъявительное наклонение, а <i>wohnte</i> как Präteritum: если Konjunktiv должен быть узнаваем, используй <i>wo ich wohnen würde</i>."
      },
      {
        tr: "Полицейский спросил меня, видел ли я аварию. Потом он потребовал, чтобы я показал ему удостоверение личности.",
        why: "В <i>Polizist</i> ударение падает на <b>zist</b>; в <i>forderte ... auf</i> приставка уходит в конец; в <i>Ausweis</i> <b>au</b> звучит как [aʊ], а <b>ei</b> как [aɪ]."
      },
      {
        tr: "Она попросила меня срочно перезвонить ей.",
        why: "В <i>dringend</i> <b>ng</b> звучит как [ŋ], а конечное <b>d</b> как [t]; в <i>zurückzurufen</i> второе <i>zu</i> стоит между <i>zurück</i> и <i>rufen</i>."
      }
    ]
  },
  "lesson:b2-u05-test": {
    theme: "Контрольная",
    title: "Тест: Она сказала, что больна",
    objectives: [
      "проверить Konjunktiv I, изменения в косвенной речи, ob и sollen"
    ],
    theory: [
      {
        p: "Десять вопросов по всей теме. Порог — 70%. Не заглядывай в уроки, пока отвечаешь: если что-то не помнишь, лучше вернуться и повторить."
      }
    ],
    exercises: [
      {
        q: "Заполни пропуск: «Sie sagte, sie ___ keine Zeit.»",
        hint: "Konjunktiv I от haben, sie (она)",
        why: "<b>habe</b>: в третьем лице единственного числа Konjunktiv I отличается от изъявительного <i>hat</i>."
      },
      {
        q: "Заполни пропуск: «Er erklärte, er ___ am Vortag in Berlin gewesen.»",
        hint: "Konjunktiv I от sein, er",
        why: "<b>sei</b>: прошедшее время в Konjunktiv I с <i>sein</i> + <i>gewesen</i>."
      },
      {
        q: "Заполни пропуск: «Sie fragte, ___ ich Hunger hätte.»",
        hint: "косвенный общий вопрос",
        why: "<b>ob</b>, с глаголом <i>hätte</i> в конце."
      },
      {
        q: "Какова форма Konjunktiv I от können в третьем лице единственного числа?",
        opts: [
          "er könne",
          "er kann",
          "er könnte"
        ],
        why: "Основа инфинитива <i>könn-</i> + <i>-e</i>: <b>er könne</b>. <i>könnte</i> — это Konjunktiv II."
      },
      {
        q: "Как передать приказ «Bring mir das Buch!» (он мне), сохранив его значение?",
        opts: [
          "Er sagte, ich solle ihm das Buch bringen.",
          "Er sagte, ich bringe ihm das Buch.",
          "Er sagte, bring ihm das Buch."
        ],
        why: "Переданный приказ: <b>sollen</b> в Konjunktiv I, а <i>mir</i> меняется на <i>ihm</i>."
      },
      {
        q: "Заполни пропуск формой, которая заменяет Konjunktiv I в газетном стиле: «Die Kinder sagten, sie ___ Hunger.»",
        opts: [
          "hätten",
          "haben",
          "habe"
        ],
        why: "Во множественном числе <i>sie haben</i> звучит как изъявительное наклонение, поэтому берут Konjunktiv II <b>hätten</b>. <i>habe</i> — единственное число."
      },
      {
        q: "Какие предложения правильно передают в газетном стиле «Ich kann nicht kommen», сказанное им?",
        opts: [
          "Er sagte, er könne nicht kommen.",
          "Er sagte, dass er nicht kommen könne.",
          "Er sagte, er kann nicht kommen könne.",
          "Er sagte, ich könne nicht kommen."
        ],
        why: "Верны первые два. В третьем смешаны изъявительное наклонение и Konjunktiv, в четвёртом не изменено лицо."
      },
      {
        q: "Дополни предложение.",
        tr: "«Вчера я отправила письмо.» (schicken) → Она сказала, что накануне отправила письмо.",
        why: "<i>Sie sagte, sie habe den Brief am Tag davor geschickt</i>: прошедшее время в Konjunktiv I и <i>gestern → am Tag davor</i>."
      },
      {
        tr: "Представительница фирмы заявила, что клиентов сразу проинформировали. На вопрос, есть ли другие проблемы, она ответила, что пока не может этого сказать.",
        why: "В <i>Sprecherin</i> <b>sp</b> звучит как [ʃp]; в <i>informiert</i> ударение падает на <b>miert</b>; в <i>weitere</i> <b>ei</b> звучит как [aɪ]."
      },
      {
        tr: "Свидетель сказал, что никогда раньше не видел этого мужчину.",
        why: "В <i>Zeuge</i> <b>Z</b> звучит как [ts]; в <i>zuvor</i> <b>v</b> звучит как [f]; в <i>gesehen</i> <b>h</b> не читается."
      }
    ]
  }
});
