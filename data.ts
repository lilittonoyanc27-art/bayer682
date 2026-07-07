import { LessonContent, TopicId, TopicExercise } from './types';

export const GRAMMAR_LESSONS: Record<TopicId, LessonContent> = {
  gender: {
    title: 'Գոյականների սեռը (El género)',
    description: 'Իսպաներենում քերականական սեռի խորը ըմբռնում։ Ինչու են -o/-a վերջավորությունները միայն այսբերգի գագաթը, և ինչ տրամաբանություն է թաքնված բացառությունների հետևում։',
    logicOverview: 'Իսպաներենում գոյականների սեռը միշտ չէ, որ համընկնում է ֆիզիկական սեռի կամ հայախոսների բնազդային ընկալման հետ։ Գլխավոր կանոնը՝ սեռը որոշվում է բառի պատմական ծագմամբ (հիմնականում լատիներենից և հունարենից) և դրա հնչյունական հարմարավետությամբ։ Մեխանիկորեն անգիր անելու փոխարեն կարևոր է հասկանալ բացառությունների տրամաբանական խմբերը։',
    subtopics: [
      {
        title: 'Հունական արմատներ -ma, -ta, -pa, -ma վերջավորություններով',
        description: 'Հունական ծագմամբ բառերը, որոնք վերջանում են -ma, -pa, -ta-ով, իսպաներենում պատմականորեն պահպանել են արական սեռը (հունարենում դրանք չեզոք սեռի էին)։',
        examples: [
          { id: 'g1', spanish: 'el problema', translation: 'խնդիր', logic: 'Վերջանում է -ma-ով, հունական ծագման է։ Ասում ենք՝ "un gran problema" (մեծ խնդիր)։' },
          { id: 'g2', spanish: 'el planeta', translation: 'մոլորակ', logic: 'Վերջանում է -ta-ով, հունական արմատ է։ Արական սեռ՝ "el planeta rojo" (կարմիր մոլորակ)։' },
          { id: 'g3', spanish: 'el mapa', translation: 'քարտեզ', logic: 'Վերջանում է -pa-ով, հունական ծագում։ Արական սեռ՝ "un mapa detallado" (մանրամասն քարտեզ)։' },
          { id: 'g3_1', spanish: 'el tema', translation: 'թեմա', logic: 'Հունական ծագման -ma վերջավորությամբ բառ։ Արական սեռ՝ "el tema de hoy" (այսօրվա թեման)։' },
          { id: 'g3_2', spanish: 'el idioma', translation: 'լեզու', logic: 'Հունական ծագմամբ բառ է։ Արական սեռ՝ "un idioma extranjero" (օտար լեզու)։' }
        ]
      },
      {
        title: 'Իմաստի փոփոխություն՝ կախված սեռից (Համանուններ)',
        description: 'Որոշ գոյականներ հոդի փոփոխության դեպքում ամբողջությամբ փոխում են իրենց բառային իմաստը։',
        examples: [
          { id: 'g5', spanish: 'el capital / la capital', translation: 'կապիտալ (դրամագլուխ) / մայրաքաղաք (քաղաք)', logic: 'Արական սեռը նշանակում է ֆինանսական միջոցներ, իգականը՝ երկրի գլխավոր քաղաքը։' },
          { id: 'g6', spanish: 'el frente / la frente', translation: 'ճակատ (ռազմական/եղանակային) / ճակատ (դեմքի մաս)', logic: 'El frente — բախման գիծ կամ ազդեցության գոտի, la frente — մարմնի մաս (ճակատ)։' },
          { id: 'g7', spanish: 'el orden / la orden', translation: 'կարգ (կառուցվածք) / հրաման (կամ կրոնական միաբանություն)', logic: 'Կարգի հաստատումը պահանջում է արական սեռ ("el orden alfabético"` այբբենական կարգ), իսկ կարգադրությունը կամ խումբը՝ իգական սեռ ("la orden militar"` զինվորական հրաման/միաբանություն)։' }
        ]
      },
      {
        title: 'Հատուկ դեպքեր՝ -o-ով վերջացող բառեր (իգական սեռ) և -a-ով վերջացող բառեր (արական սեռ)',
        description: 'Գոյություն ունեն պատմական կրճատումներ և փոխառություններ, որոնք խախտում են ստանդարտ ասոցիացիաները։',
        examples: [
          { id: 'g9', spanish: 'la mano', translation: 'ձեռք (թաթ)', logic: 'Պատմականորեն լատիներեն չորրորդ հոլովման բառ է ("manus"), որը պահպանել է իգական սեռը բոլոր ռոմանական լեզուներում։' },
          { id: 'g10', spanish: 'la foto / la moto / la radio', translation: 'լուսանկար / մոտոցիկլետ / ռադիո', logic: 'Սրանք լիարժեք իգական բառերի կրճատումներն են՝ "la fotografía", "la motocicleta", "la radiodifusión"։ -o վերջավորությունը խաբուսիկ է։' },
          { id: 'g11', spanish: 'el día', translation: 'օր', logic: 'Լատինական ծագում ("dies"), որը դասական լատիներենում տատանվում էր սեռերի միջև, բայց ամրապնդվեց արական սեռում։' },
          { id: 'g12', spanish: 'el sofá / el tranvía', translation: 'բազմոց / տրամվայ', logic: 'Փոխառություններ այլ լեզուներից (արաբերեն, անգլերեն), որոնք ստացել են արական սեռ։' }
        ]
      },
      {
        title: 'Գոյականներ -z վերջավորությամբ և այլ բացառություններ (Nombres en -z y excepciones)',
        description: 'Իսպաներենում -z վերջավորությամբ վերացական կամ ընդհանուր գոյականների մեծ մասը իգական սեռի են, բայց կան նաև կարևոր արական սեռի բացառություններ։',
        examples: [
          { id: 'g12_1', spanish: 'la luz / la paz', translation: 'լույս / խաղաղություն', logic: '-z-ով վերջացող բառերը հաճախ իգական սեռի են՝ "la luz brillante" (պայծառ լույս), "la paz justa" (արդար խաղաղություն)։' },
          { id: 'g12_2', spanish: 'la nariz / la vez', translation: 'քիթ / անգամ', logic: 'Իգական սեռի բառեր են՝ "la nariz roja" (կարմիր քիթ), "una vez" (մեկ անգամ)։' },
          { id: 'g12_3', spanish: 'el lápiz / el pez', translation: 'մատիտ / ձուկ', logic: 'Կարևոր արական բացառություններ, որոնք ավարտվում են -z-ով, բայց արական սեռի են՝ "el lápiz negro" (սև մատիտ), "el pez rápido" (արագ ձուկ)։' },
          { id: 'g12_4', spanish: 'la flor', translation: 'ծաղիկ', logic: 'Թեև ավարտվում է բաղաձայն -r-ով, այս բառը միշտ իգական սեռի է՝ "la hermosa flor" (գեղեցիկ ծաղիկը)։' }
        ]
      },
      {
        title: 'Ընդհանուր սեռի գոյականներ (Comunes en cuanto al género)',
        description: 'Բառեր, որոնք չեն փոխում իրենց վերջավորությունը, իսկ դրանց սեռն արտահայտվում է բացառապես հոդով կամ համաձայնեցված ածականով։ Սովորաբար սրանք մասնագիտություններ և մարդկանց բնութագրեր են։',
        examples: [
          { id: 'g13', spanish: 'el/la estudiante', translation: 'ուսանող / ուսանողուհի', logic: '-nte վերջավորությունը գալիս է լատիներեն ներկա դերբայից, այն չեզոք է։ Սեռը որոշում է հոդը՝ "un estudiante aplicado", "una estudiante aplicada"։' },
          { id: 'g14', spanish: 'el/la periodista', translation: 'լրագրող / լրագրողուհի', logic: '-ista սուֆիքսը (մասնագիտական գործունեություն) միշտ նույնն է երկու սեռերի համար էլ։' },
          { id: 'g15', spanish: 'el/la testigo', translation: 'վկա', logic: '«testigo» բառը չի փոխում իր վերջավորությունը կանանց համար՝ "la testigo clave" (գլխավոր վկա)։' }
        ]
      }
    ],
    commonMistakes: [
      {
        id: 'gm1',
        incorrect: 'la problema es difícil',
        correct: 'el problema es difícil',
        explanation: 'Հունական ծագման -ma վերջավորությամբ «problema» բառը արական սեռի է։ Համաձայնեցվող ածականները նույնպես պետք է լինեն արական սեռով։'
      },
      {
        id: 'gm2',
        incorrect: 'el agua es frío',
        correct: 'el agua está fría',
        explanation: '«agua» բառը իգական սեռի է։ Եզակի թվով մենք օգտագործում ենք «el» հոդը բացառապես երկու շեշտված «ա» հնչյունների անբարեհունչ բախումից (la á-gua) խուսափելու համար։ Հոգնակի թվով հոդը վերադառնում է նորմային («las aguas»), իսկ բոլոր ածականները միշտ համաձայնեցվում են իգական սեռով՝ «el agua fría» (սառը ջուր)։'
      },
      {
        id: 'gm3',
        incorrect: 'la foto es bonito',
        correct: 'la foto es bonita',
        explanation: 'Թեև բառն ավարտվում է -o-ով, այն հանդիսանում է իգական սեռի «la fotografía» բառի կրճատումը, ուստի համաձայնեցվում է իգական սեռով։'
      }
    ]
  },
  agreement: {
    title: 'Համաձայնեցում (La concordancia)',
    description: 'Գոյականների և ածականների՝ ըստ սեռի և թվի ներդաշնակ համադրման կանոնները։ Ինչպես է բառերի կարգը փոխում արտահայտության իմաստը։',
    logicOverview: 'Իսպաներենում ածականը գոյականի ստվերն է։ Այն պարտավոր է կրկնել դրա սեռն ու թիվը։ Բայց իրական խորությունը թաքնված է ածականի դիրքի մեջ (գոյականից առաջ թե հետո) և տարբեր սեռերի գոյականների խմբի համաձայնեցման մեջ։',
    subtopics: [
      {
        title: 'Ածականի դիրքը և իմաստի փոփոխությունը',
        description: 'Գոյականից հետո դրվող ածականը (լռելյայն դիրքը) կոնկրետացնում և դասակարգում է։ Գոյականից առաջ դրվող ածականը կրում է սուբյեկտիվ, պոետիկ կամ հուզական բնույթ, իսկ երբեմն ամբողջությամբ փոխում է իմաստը։',
        examples: [
          { id: 'a1', spanish: 'un hombre grande / un gran hombre', translation: 'մեծ տղամարդ / ականավոր մարդ', logic: '«Grande»-ն գոյականից հետո նշանակում է ֆիզիկական չափս։ Գոյականից առաջ այն կրճատվում է դառնալով «gran» և նշանակում է բացառիկ որակներ։' },
          { id: 'a2', spanish: 'un amigo viejo / un viejo amigo', translation: 'տարեց ընկեր / հին ընկեր (վաղեմի)', logic: '«Viejo»-ն հետո դրվելիս նշանակում է կենսաբանական տարիք։ Առաջ դրվելիս՝ հարաբերությունների տևողություն։' },
          { id: 'a3', spanish: 'una casa nueva / una nueva casa', translation: 'նոր տուն (նոր կառուցված) / նոր տուն (մեկ ուրիշ տուն, բնակարանի փոփոխություն)', logic: '«Nueva»-ն հետո դրվելիս նշանակում է բացարձակապես նոր ֆիզիկական օբյեկտ։ Առաջ դրվելիս՝ նորը իրադարձությունների հաջորդականության մեջ։' },
          { id: 'a4', spanish: 'un coche pobre / un pobre hombre', translation: 'աղքատիկ մեքենա / խեղճ մարդ', logic: '«Pobre»-ն հետո դրվելիս նշանակում է փողի կամ որակի բացակայություն։ Գոյականից առաջ այն արտահատում է խղճահարություն, կարեկցանք։' }
        ]
      },
      {
        title: 'Համաձայնեցում մի քանի գոյականների հետ',
        description: 'Ինչպես ճիշտ ընտրել ածականի սեռն ու թիվը, եթե այն վերաբերում է միանգամից երկու կամ ավելի առարկաների։',
        examples: [
          { id: 'a5', spanish: 'el perro y el gato negros', translation: 'սև շունը և կատուն', logic: 'Եզակի թվով երկու արական սեռի գոյականները պահանջում են հոգնակի թվով արական սեռի ածական։' },
          { id: 'a6', spanish: 'la camisa y la falda rojas', translation: 'կարմիր շապիկը և կիսաշրջազգեստը', logic: 'Երկու իգական սեռի գոյականները պահանջում են հոգնակի թվով իգական սեռի ածական։' },
          { id: 'a7', spanish: 'el coche y la moto rápidos', translation: 'արագընթաց մեքենան և մոտոցիկլետը', logic: 'Քերականական գերակայության կանոնը՝ եթե գոյականների մեջ կա գեթ մեկ արական սեռի բառ, ընդհանուր համաձայնեցվող ածականը ընդունում է արական սեռի հոգնակի թվի ձևը։' },
          { id: 'a8', spanish: 'un libro y una revista interesantes', translation: 'հետաքրքիր գիրք և ամսագիր', logic: 'Եթե ածականն ավարտվում է չեզոք -e ձայնավորով կամ բաղաձայնով, սեռը չի փոխվում, փոխվում է միայն թիվը՝ դառնալով հոգնակի (-es)։' }
        ]
      },
      {
        title: 'Ածականների կրճատում (Apócope)',
        description: 'Որոշ արական սեռի ածականներ կորցնում են իրենց վերջին ձայնավորը կամ վանկը, երբ գտնվում են անմիջապես եզակի թվով գոյականից ԱՌԱՋ։',
        examples: [
          { id: 'a9', spanish: 'bueno -> un buen amigo', translation: 'լավ ընկեր', logic: 'Եզակի թվով արական սեռի գոյականից առաջ «bueno»-ն վերածվում է «buen»-ի։' },
          { id: 'a10', spanish: 'malo -> un mal día', translation: 'վատ օր', logic: '«Malo»-ն կորցնում է -o-ն անմիջապես արական սեռի գոյականից առաջ։' },
          { id: 'a11', spanish: 'grande -> un gran edificio / una gran mujer', translation: 'մեծ շենք / մեծ կին', logic: '«Grande»-ն վերածվում է «gran»-ի և՛ արական, և՛ իգական սեռի գոյականներից առաջ։' },
          { id: 'a12', spanish: 'primero -> el primer paso', translation: 'առաջին քայլ', logic: 'Դասական թվականներ «primero»-ն և «tercero»-ն կրճատվում են արական սեռի գոյականներից առաջ («el tercer piso»` երրորդ հարկ)։' }
        ]
      }
    ],
    commonMistakes: [
      {
        id: 'am1',
        incorrect: 'el padre y la madre cariñosas',
        correct: 'el padre y la madre cariñosos',
        explanation: 'Արական և իգական սեռի գոյականների հետ համաձայնեցնելիս ածականը պարտավոր է ընդունել արական սեռի հոգնակի թվի ձևը։'
      },
      {
        id: 'am2',
        incorrect: 'un primero amor',
        correct: 'un primer amor',
        explanation: '«primero» թվականը կրճատվում է դառնալով «primer» եզակի թվով արական սեռի գոյականից առաջ։'
      },
      {
        id: 'am3',
        incorrect: 'mi viejo amigo (երբ ընկերը 90 տարեկան է)',
        correct: 'mi amigo viejo',
        explanation: 'Եթե ցանկանում եք ընդգծել ընկերոջ տարեց լինելը, «viejo» ածականը պետք է դնեք գոյականից հետո։ Դնելով այն առաջ («mi viejo amigo»)` դուք խոսում եք վաղեմի ընկերության մասին, ընդ որում ընկերն ինքը կարող է երիտասարդ լինել։'
      }
    ]
  },
  articles: {
    title: 'Հոդեր (Los artículos)',
    description: 'Երբ օգտագործել որոշյալ հոդ (el, la), անորոշ հոդ (un, una) կամ չեզոք հոդ (lo)։ Հոդի բացակայության տրամաբանությունը։',
    logicOverview: 'Իսպաներենում հոդերը պարզապես որոշակիության ցուցիչներ չեն։ Դրանք արտացոլում են խոսողի ուշադրության կենտրոնացումը և իրականության դասակարգումը։ Դժվարություն են առաջացնում հոդի բացթողման դեպքերը և չեզոք սեռի «lo» խորհրդավոր հոդը։',
    subtopics: [
      {
        title: 'Որոշյալ հոդն ընդդեմ զրոյական հոդի',
        description: 'Ի տարբերություն հայերենի, ընդհանրացված հասկացությունները և վերացական գոյականները ենթակայի դերում միշտ պահանջում են որոշյալ հոդ։',
        examples: [
          { id: 'ar1', spanish: 'La libertad es un derecho.', translation: 'Ազատությունը իրավունք է։', logic: 'Վերացական հասկացությունները (ազատություն, սեր, ժամանակ), երբ խոսում ենք դրանց մասին ընդհանուր իմաստով, միշտ պահանջում են հոդ՝ «La libertad», «El amor»։' },
          { id: 'ar2', spanish: 'Me gusta el café.', translation: 'Ես սիրում եմ սուրճ (ընդհանրապես որպես խմիչքի տեսակ)։', logic: 'Նախընտրություն արտահատող բայերի հետ (gustar, encantar, odiar, preferir) օբյեկտը ընդհանրացված է, ուստի օգտագործվում է որոշյալ հոդը։' },
          { id: 'ar3', spanish: 'Soy médico. vs Soy un médico famoso.', translation: 'Ես բժիշկ եմ։ / Ես հայտնի բժիշկ եմ։', logic: '«Ser» բայից հետո մասնագիտություն կամ ազգություն նշելիս հոդը բաց է թողնվում։ Բայց եթե մասնագիտությունը ստանում է անհատական նկարագրություն կամ գնահատական, անորոշ հոդը վերադառնում է։' },
          { id: 'ar4', spanish: 'Busco piso. vs Busco el piso que me recomendaste.', translation: 'Ես բնակարան եմ փնտրում (որևէ)։ / Ես փնտրում եմ այն բնակարանը, որը դու ինձ խորհուրդ տվեցիր։', logic: 'Որոնման/ունենալու բայերի հետ (buscar, tener, comprar) հոդը բաց է թողնվում, եթե կարևոր է իրի հենց կատեգորիան, այլ ոչ թե կոնկրետ օրինակը։' }
        ]
      },
      {
        title: 'Հնչյունական «el» հոդը իգական սեռի բառերից առաջ',
        description: 'Բարեհնչյունության կանոնը (eufonía), որը հաճախ շփոթեցնում է ուսանողներին։',
        examples: [
          { id: 'ar5', spanish: 'el agua / las aguas', translation: 'ջուր / ջրեր', logic: 'Եթե իգական սեռի գոյականը սկսվում է շեշտված «ա» կամ «ha» հնչյունով, եզակի թվով «la» հոդը փոխվում է «el»-ի՝ ձայնավորների միաձուլումը կանխելու համար։ Բայց բառը մնում է իգական սեռի։' },
          { id: 'ar6', spanish: 'el águila rápida', translation: 'արագընթաց արծիվը', logic: 'Շեշտված «á», ուստի՝ «el águila»։ «rápida» ածականը համաձայնեցվում է իգական սեռով։' },
          { id: 'ar7', spanish: 'la habitación', translation: 'սենյակ', logic: 'Թեև սկսվում է «h»-ով և պարունակում է «ա», շեշտը ընկնում է վերջին վանկի վրա (ción), այլ ոչ թե առաջինի։ Ուստի բարեհնչյունության կանոնը չի կիրառվում՝ «la habitación»։' },
          { id: 'ar8', spanish: 'la aguja', translation: 'ասեղ', logic: 'Շեշտը ընկնում է «gu» վանկի վրա (a-gú-ja), առաջին «ա» հնչյունը անշեշտ է։ Գրում ենք ստանդարտ «la aguja» հոդով։' }
        ]
      },
      {
        title: 'Չեզոք հոդ «lo»',
        description: 'Չեզոք սեռի «lo» հոդը երբեք չի օգտագործվում գոյականների հետ (քանի որ դրանք չունեն չեզոք սեռ), այլ գոյականացնում է ածականները՝ դրանք վերածելով վերացական հասկացությունների։',
        examples: [
          { id: 'ar9', spanish: 'lo bueno', translation: 'լավը / այն, ինչ լավ է', logic: '«bueno» ածականը վերածում է բարու կամ ինչ-որ բանի լավ կողմի վերացական հասկացության։' },
          { id: 'ar10', spanish: 'lo que quiero', translation: 'այն, ինչ ես ուզում եմ', logic: '«lo que» կառույցը թարգմանվում է որպես հարաբերական դերանուն՝ «այն, ինչ» կամ «ինչ որ»։' },
          { id: 'ar11', spanish: 'lo difícil de aprender español', translation: 'իսպաներեն սովորելու դժվար մասը', logic: '«lo» + ածական + «de» կառույցն առանձնացնում է խնդրի կոնկրետ ասպեկտը՝ դժվարությունը...' }
        ]
      }
    ],
    commonMistakes: [
      {
        id: 'arm1',
        incorrect: 'Es un ingeniero.',
        correct: 'Es ingeniero.',
        explanation: 'Մի օգտագործեք հոդ «ser» բայից հետո նշվող մասնագիտություններից առաջ, եթե մասնագիտությունը չունի լրացուցիչ որակական որոշիչներ։'
      },
      {
        id: 'arm2',
        incorrect: 'El agua es limpio.',
        correct: 'El agua está limpia.',
        explanation: '«Agua»-ն իգական սեռի է։ «el» հոդն օգտագործվում է միայն հնչյունաբար եզակի թվում։ Բոլոր ածականները պարտավոր են լինել իգական սեռով։'
      },
      {
        id: 'arm3',
        incorrect: 'La gente son simpáticos.',
        correct: 'La gente es simpática.',
        explanation: '«Gente»-ն (մարդիկ) իսպաներենում ԵԶԱԿԻ թվով իգական սեռի գոյական է։ Բայը պետք է լինի եզակի թվով ձևով («es»), իսկ ածականը՝ համաձայնեցված եզակի թվով իգական սեռով («simpática»)։'
      }
    ]
  },
  accents: {
    title: 'Շեշտադրության կանոններ (La acentuación)',
    description: 'Շեշտադրության մաթեմատիկորեն ճշգրիտ կանոնները իսպաներենում։ Ինչպես անսխալ կարդալ ցանկացած բառ և հասկանալ վանկերի կառուցվածքը։',
    logicOverview: 'Շեշտադրության իսպանական համակարգը ամենատրամաբանականներից մեկն է աշխարհում։ Գրաֆիկական շեշտը (tilde `´` նշանը) դրվում է ՄԻԱՅՆ այն ժամանակ, երբ բառի իրական արտասանությունը հակասում է շեշտադրության բնական կանոնին։ Հասկանալով այս տրամաբանությունը՝ դուք կկարողանաք ճիշտ կարդալ ցանկացած անծանոթ բառ և անսխալ գրել tilde-ն։',
    subtopics: [
      {
        title: 'Բնական (չնշվող) շեշտ',
        description: 'Եթե բառում չկա շեշտի նշան (tilde), շեշտը ընկնում է խստորեն ըստ երկու կանոնների՝ կախված նրանից, թե ինչ հնչյունով է ավարտվում բառը։',
        examples: [
          { id: 'ac1', spanish: 'ca-sa / ex-a-men', translation: 'տուն / քննություն', logic: 'Կանոն 1. Եթե բառն ավարտվում է ձայնավորով կամ -n, -s բաղաձայններով, շեշտը բնականաբար ընկնում է նախավերջին վանկի վրա (penúltimo)։ Կարիք չկա գրել tilde։' },
          { id: 'ac2', spanish: 'or-de-na-dor / pa-pel', translation: 'համակարգիչ / թուղթ', logic: 'Կանոն 2. Եթե բառն ավարտվում է ցանկացած բաղաձայնով, ԲԱՑԻ -n, -s-ից, շեշտը բնականաբար ընկնում է ամենավերջին վանկի վրա (ultimo)։ Կարիք չկա գրել tilde։' }
        ]
      },
      {
        title: 'Բառերի դասակարգումն ըստ շեշտի',
        description: 'Իսպաներենում բոլոր բառերը բաժանվում են 4 խմբի՝ կախված այն բանից, թե որ վանկի վրա է ընկնում շեշտը։',
        examples: [
          { id: 'ac3', spanish: 'Agudas (օքսիտոններ)', translation: 'Շեշտը վերջին վանկի վրա', logic: 'Օրինակ՝ «canción», «hablar»։ Ունեն tilde-ի կարիք, եթե ավարտվում են ձայնավորով, -n կամ -s-ով (canción - ավարտվում է -n-ով, ուստի tilde-ն անհրաժեշտ է)։' },
          { id: 'ac4', spanish: 'Llanas / Graves (պարօքսիտոններ)', translation: 'Շեշտը նախավերջին վանկի վրա', logic: 'Օրինակ՝ «árbol», «casa»։ Ունեն tilde-ի կարիք, եթե ավարտվում են ցանկացած բաղաձայնով, բացի -n, -s-ից կամ ձայնավորից (árbol - ավարտվում է -l-ով, ուստի tilde-ն անհրաժեշտ է)։' },
          { id: 'ac5', spanish: 'Esdrújulas (պրոպարօքսիտոններ)', translation: 'Շեշտը վերջից երրորդ վանկի վրա', logic: 'Օրինակ՝ «esdrújula», «música», «pájaro»։ Դրանք ՄԻՇՏ և առանց բացառության գրվում են tilde-ով։' },
          { id: 'ac6', spanish: 'Sobresdrújulas', translation: 'Շեշտը վերջից չորրորդ և ավելի հեռու վանկի վրա', logic: 'Սովորաբար սրանք կցված դերանուններով բայերն են։ Օրինակ՝ «búscamelo» (գտիր դա ինձ համար)։ Նույնպես ՄԻՇՏ գրվում են tilde-ով։' }
        ]
      },
      {
        title: 'Երկհնչյուններ, եռհնչյուններ և հիատուս (Diptongo, hiato)',
        description: 'Ձայնավորները բաժանվում են ուժեղների (A, E, O) և թույլերի (I, U)։ Դրանց համակցությունները որոշում են բառի բաժանումը վանկերի։',
        examples: [
          { id: 'ac7', spanish: 'hiato: dí-a / rí-o', translation: 'օր / գետ', logic: 'Եթե թույլ ձայնավորը (i, u) գտնվում է ուժեղի կողքին, բայց շեշտը ընկնում է թույլի վրա, երկհնչյունը տրոհվում է (հիատուս)։ Գրավոր խոսքում վանկերի այս բաժանումը ցույց տալու համար թույլ ձայնավորի վրա անպայման դրվում է tilde։' },
          { id: 'ac8', spanish: 'diptongo: rui-do / cau-sa', translation: 'աղմուկ / պատճառ', logic: 'Ուժեղ և անշեշտ թույլ ձայնավորի կամ երկու թույլերի համադրությունը կազմում է մեկ վանկ։ Շեշտն ընկնում է ընդհանուր կանոններով։' }
        ]
      }
    ],
    commonMistakes: [
      {
        id: 'acm1',
        incorrect: 'cancion (առանց շեշտի)',
        correct: 'canción',
        explanation: '«canción» բառը aguda է (շեշտն ընկնում է վերջին վանկի վրա)։ Այն ավարտվում է -n-ով, ուստի գրաֆիկական tilde շեշտը խիստ պարտադիր է։'
      },
      {
        id: 'acm2',
        incorrect: 'arbol (առանց շեշտի)',
        correct: 'árbol',
        explanation: '«árbol» բառը llana է (շեշտն ընկնում է նախավերջին վանկի վրա)։ Այն ավարտվում է -l բաղաձայնով, որը -n կամ -s չէ։ Հետևաբար, գրաֆիկական շեշտն անհրաժեշտ է։'
      },
      {
        id: 'acm3',
        incorrect: 'exámen',
        correct: 'examen',
        explanation: 'Սա շատ հաճախակի հանդիպող սխալ է։ Եզակի թվով «examen»-ն ավարտվում է -n-ով, շեշտն ընկնում է նախավերջին վանկի վրա (ex-a-men)։ Սա բնական կանոն է, tilde պետք ՉԷ։ Սակայն հոգնակի թվով բառը դառնում է esdrújula՝ «exámenes», և հենց այդ ժամանակ tilde-ն դառնում է պարտադիր։'
      }
    ]
  },
  exceptions: {
    title: 'Դժվար դեպքեր և tilde diacrítica',
    description: 'Գրությամբ նման, բայց իմաստով և քերականությամբ տարբեր բառերի միջև տարբերությունները։ Դիակրիտիկ շեշտերի վերլուծություն։',
    logicOverview: 'Դիակրիտիկ շեշտը (tilde diacrítica) դրվում է միավանկ բառերի վրա՝ դրանց գործառույթները տարբերակելու համար. շեշտված խոսքի մասը (դերանուն, մակբայ) սովորաբար ստանում է tilde, իսկ անշեշտ սպասարկու բառը (հոդ, նախդիր, շաղկապ) գրվում է առանց դրա։',
    subtopics: [
      {
        title: 'Tilde diacrítica-ի հիմնական զույգերը',
        description: 'Միավանկ բառեր, որոնք փոխում են իմաստը։',
        examples: [
          { id: 'ex1', spanish: 'el (հոդ) vs él (դերանուն)', translation: 'el libro (գիրքը) / él canta (նա երգում է)', logic: 'Հոդն անշեշտ է, իսկ «նա» անձնական դերանունը միշտ կրում է ուժային շեշտ և գրվում է tilde-ով։' },
          { id: 'ex2', spanish: 'tu (ստացական) vs tú (անձնական)', translation: 'tu coche (քո մեքենան) / tú sabes (դու գիտես)', logic: '«tu»-ն ստացական դերանուն է (առանց tilde), «tú»-ն՝ անձնական դերանուն (tilde-ով)։' },
          { id: 'ex3', spanish: 'mi (ստացական) vs mí (անձնական)', translation: 'mi casa (իմ տունը) / para mí (ինձ համար)', logic: '«mi»-ն ստացական է (առանց tilde), «mí»-ն՝ դերանուն նախդիրներից հետո (tilde-ով)։' },
          { id: 'ex4', spanish: 'si (շաղկապ "եթե") vs sí (հաստատում "այո" / իրեն)', translation: 'si vienes... (եթե գաս...) / sí, quiero (այո, ուզում եմ) / piensa en sí mismo (մտածում է իր մասին)', logic: 'Հաստատական «այո»-ն և անդրադարձ «իրեն/իր մասին» դերանունը միշտ գրվում են tilde-ով, ի տարբերություն պայմանական «եթե» շաղկապի։' },
          { id: 'ex5', spanish: 'te (դերանուն) vs té (թեյ)', translation: 'te quiero (ես քեզ սիրում եմ) / tomo un té (ես թեյ եմ խմում)', logic: '«թեյ» գոյականը գրվում է շեշտով, որպեսզի չշփոթվի «քեզ» դերանվան հետ։' },
          { id: 'ex6', spanish: 'se (դերանուն) vs sé (բայ)', translation: 'se lava (նա լվացվում է) / yo sé (ես գիտեմ) / ¡sé bueno! (եղիր լավը՛)', logic: 'Tilde-ով «sé»-ն «saber» (ես գիտեմ) կամ «ser» (եղիր) բայերի ձևերն են։ Առանց tilde-ի՝ անդրադարձ դերանուն է։' }
        ]
      },
      {
        title: 'Հարցական և բացականչական բառեր',
        description: 'Qué, quién, cómo, dónde, cuándo, cuánto բառերը գրվում են tilde-ով միայն այն ժամանակ, երբ կատարում են հարցական կամ բացականչական գործառույթ (ուղղակի կամ անուղղակի հարց)։ Որպես հարաբերական դերանուններ դրանք գրվում են առանց tilde-ի։',
        examples: [
          { id: 'ex7', spanish: '¿Qué quieres? vs El libro que leo.', translation: 'Ի՞նչ ես ուզում։ / Գիրքը, որը ես կարդում եմ։', logic: 'Հարցի մեջ «qué»-ն կրում է ուժեղ շեշտ (tilde)։ Կապակցող դերում «que»-ն արտասանվում է արագ և առանց շեշտի։' },
          { id: 'ex8', spanish: 'No sé dónde está. vs Vivo donde trabajas.', translation: 'Ես չգիտեմ, թե որտեղ է դա գտնվում (անուղղակի հարց)։ / Ես ապրում եմ այնտեղ, որտեղ դու աշխատում ես (հարաբերական մակբայ)։', logic: 'Անուղղակի հարցը պահպանում է հարցական հնչերանգը և պահանջում է tilde «dónde»-ի վրա։' }
        ]
      },
      {
        title: 'Հատուկ բացառություններ՝ Solo և Ցուցական դերանուններ',
        description: 'Իսպաներենի թագավորական ակադեմիայի (RAE) բարեփոխումները պարզեցրել են որոշ վիճահարույց դեպքեր, բայց դրանք դեռևս բազմաթիվ քննարկումների տեղիք են տալիս։',
        examples: [
          { id: 'ex9', spanish: 'solo (մակբայ "միայն" և ածական "մենակ")', translation: 'solo tú (միայն դու) / estoy solo (ես մենակ եմ)', logic: 'Նախկինում «միայն» մակբայը գրվում էր tilde-ով («sólo»), որպեսզի տարբերվեր «solo» (միայնակ) ածականից։ Այժմ RAE-ն չեղարկել է պարտադիր tilde-ն՝ թույլ տալով երկու դեպքերն էլ գրել առանց դրա, բացառությամբ ծայրահեղ երկիմաստության պահերի։' },
          { id: 'ex10', spanish: 'este / esta (ցուցական)', translation: 'este libro (այս գիրքը) / este es mío (այս մեկն իմն է)', logic: 'Նախկինում ենթակայի դերում հանդես եկող ցուցական դերանունները գրվում էին tilde-ով («éste»), այժմ RAE-ն խորհուրդ է տալիս բոլոր դեպքերում դրանք գրել առանց tilde-ի։' }
        ]
      }
    ],
    commonMistakes: [
      {
        id: 'exm1',
        incorrect: 'Si, yo sé español (առանց շեշտի Si-ի վրա)',
        correct: 'Sí, yo sé español',
        explanation: '«Այո» համաձայնությունը գրվում է որպես «Sí»։ Առանց շեշտի «Si»-ն թարգմանվում է որպես «եթե» («Si estudias, sabrás» — Եթե սովորես, կիմանաս)։'
      },
      {
        id: 'exm2',
        incorrect: 'Es para mi.',
        correct: 'Es para mí.',
        explanation: 'Tilde-ով «mí»-ն «ինձ/ինձ համար» դերանունն է։ Առանց tilde-ի «mi»-ն «իմ» ստացական դերանունն է («mi coche»` իմ մեքենան)։'
      },
      {
        id: 'exm3',
        incorrect: 'Dime que haces.',
        correct: 'Dime qué haces.',
        explanation: '«Ասա ինձ, թե ինչ ես անում» նախադասության մեջ պարունակվում է անուղղակի հարց, ուստի «qué»-ն անպայման պետք է գրվի շեշտի նշանով։'
      }
    ]
  }
};

export const INTERACTIVE_EXERCISES: Record<TopicId, TopicExercise> = {
  gender: {
    sorting: [
      { id: 's1', word: 'problema', category: 'masculine', hint: 'Հունական ծագում, -ma վերջավորություն', explanation: 'Հունական ծագմամբ -ma, -pa, -ta (el problema, el sistema, el mapa) վերջավորություններով բառերը պատկանում են արական սեռին։' },
      { id: 's2', word: 'mano', category: 'feminine', hint: 'Լատիներեն չորրորդ հոլովման բացառություն', explanation: '«La mano»-ն իգական սեռի բառ է՝ չնայած -o վերջավորությանը։ Սա լատիներենի ժառանգությունն է։' },
      { id: 's3', word: 'mapa', category: 'masculine', hint: 'Հունական արմատ -pa վերջավորությամբ', explanation: '«El mapa»-ն արական սեռի է։ -pa վերջավորությունը խաբուսիկ է։' },
      { id: 's4', word: 'radio', category: 'feminine', hint: 'Կրճատում երկար իգական բառից', explanation: '«La radio»-ն իգական սեռի է, քանի որ այն «la radiodifusión» բառի կրճատումն է։' },
      { id: 's5', word: 'agua', category: 'feminine', hint: '«Ջուր» բառի սեռը համաձայնեցման ժամանակ', explanation: '«Agua»-ն իգական սեռի է։ Մենք ասում ենք «el agua» միայն եզակի թվով բարեհնչյունության համար, բայց համաձայնեցնում ենք հոգնակի թվով՝ «las aguas frías»։' },
      { id: 's6', word: 'clima', category: 'masculine', hint: 'Հունական ծագում -ma վերջավորությամբ', explanation: '«El clima»-ն արական սեռի է։' },
      { id: 's7', word: 'planeta', category: 'masculine', hint: 'Հունական ծագում -ta վերջավորությամբ', explanation: '«El planeta»-ն արական սեռի է՝ չնայած -a վերջավորությանը։' },
      { id: 's8', word: 'gente', category: 'feminine', hint: '«Մարդիկ» բառի եզակի թիվը', explanation: '«La gente»-ն եզակի թվով իգական սեռի հավաքական գոյական է։' },
      { id: 's9', word: 'sofá', category: 'masculine', hint: 'Բազմոց (առօրյա բառ -ա վերջավորությամբ)', explanation: '«El sofá»-ն արական սեռի բառ է՝ չնայած -a վերջավորությանը։ Սա փոխառյալ բառ է, որն իսպաներենում ստացել է արական սեռ։' },
      { id: 's10', word: 'día', category: 'masculine', hint: 'Օր (շատ հաճախակի օգտագործվող բառ)', explanation: '«El día»-ն արական սեռի է։ Ասում ենք «¡Buen día!» կամ «el día anterior» (նախորդ օրը)։' },
      { id: 's11', word: 'tema', category: 'masculine', hint: 'Թեմա (հունական ծագմամբ բառ)', explanation: '«El tema»-ն արական սեռի է։ Օրինակ՝ «el tema principal» (գլխավոր թեման)։' },
      { id: 's12', word: 'flor', category: 'feminine', hint: 'Ծաղիկ (չնայած -r բաղաձայնին)', explanation: '«La flor»-ը իգական սեռի է։ Օրինակ՝ «la hermosa flor» (գեղեցիկ ծաղիկը)։' },
      { id: 's13', word: 'foto', category: 'feminine', hint: 'Լուսանկար (կրճատում երկար բառից)', explanation: '«La foto»-ն իգական սեռի է, քանի որ այն «la fotografía» բառի կրճատումն է։' },
      { id: 's14', word: 'idioma', category: 'masculine', hint: 'Լեզու (հունական ծագում)', explanation: '«El idioma»-ն արական սեռի է՝ չնայած -a վերջավորությանը (հունական ծագման -ma վերջավորությամբ բառ է)։' },
      { id: 's15', word: 'luz', category: 'feminine', hint: 'Լույս (ավարտվում է -z-ով)', explanation: '«La luz»-ը իգական սեռի բառ է։ Օրինակ՝ «la luz del sol» (արևի լույսը)։' },
      { id: 's16', word: 'paz', category: 'feminine', hint: 'Խաղաղություն (ավարտվում է -z-ով)', explanation: '«La paz»-ը իգական սեռի վերացական գոյական է։' },
      { id: 's17', word: 'nariz', category: 'feminine', hint: 'Քիթ (ավարտվում է -z-ով)', explanation: '«La nariz»-ը իգական սեռի է։ Օրինակ՝ «la nariz roja» (կարմիր քիթ)։' },
      { id: 's18', word: 'vez', category: 'feminine', hint: 'Անգամ (ավարտվում է -z-ով)', explanation: '«La vez»-ը իգական սեռի է։ Օրինակ՝ «una vez» (մեկ անգամ), «otra vez» (մեկ անգամ ևս)։' },
      { id: 's19', word: 'lápiz', category: 'masculine', hint: 'Մատիտ (արական բացառություն -z վերջավորությամբ)', explanation: '«El lápiz»-ը արական սեռի բառ է՝ չնայած -z վերջավորությանը։' },
      { id: 's20', word: 'pez', category: 'masculine', hint: 'Ձուկ (արական բացառություն -z վերջավորությամբ)', explanation: '«El pez»-ը արական սեռի է (կենդանի ձուկը ջրում, ի տարբերություն սննդի մեջ օգտագործվող «el pescado»-ի)։' }
    ],
    questions: [
      {
        id: 'q_g1',
        question: 'Ինչպե՞ս ճիշտ թարգմանել «գեղեցիկ մայրաքաղաք»-ը։',
        options: [
          'el capital bonito',
          'la capital bonita',
          'el capital bonita',
          'la capital bonito'
        ],
        correctAnswer: 'la capital bonita',
        explanation: 'Իգական սեռի «capital»-ը («la capital») նշանակում է մայրաքաղաք։ Ածականը պարտավոր է համաձայնեցվել՝ «bonita»։ Արական սեռի «el capital»-ը նշանակում է ֆինանսական կապիտալ։'
      },
      {
        id: 'q_g2',
        question: 'Նախադասություններից ո՞րն է քերականորեն ՃԻՇՏ։',
        options: [
          'El agua está muy frío hoy.',
          'La agua está muy fría hoy.',
          'El agua es fría hoy.',
          'El agua está muy fría hoy.'
        ],
        correctAnswer: 'El agua está muy fría hoy.',
        explanation: 'Եզակի թվով բարեհնչյունության համար օգտագործվում է «el» հոդը («el agua»), բայց ինքնին գոյականը մնում է իգական սեռի, ուստի ածականը պարտավոր է լինել իգական սեռով՝ «fría»։'
      }
    ]
  },
  agreement: {
    questions: [
      {
        id: 'q_a1',
        question: 'Ի՞նչ է նշանակում «un gran director» արտահայտությունը։',
        options: [
          'Մեծ, բարձրահասակ տնօրեն (ֆիզիկական չափսեր)',
          'Ականավոր, մեծ տնօրեն',
          'Հերթական տնօրենը',
          'Խեղճ տնօրեն'
        ],
        correctAnswer: 'Ականավոր, մեծ տնօրեն',
        explanation: '«Grande» ածականը կրճատվում է դառնալով «gran» գոյականից առաջ և փոխում է իմաստը ֆիզիկական չափսից («un director grande») բացառիկ որակների («gran director»)։'
      },
      {
        id: 'q_a2',
        question: 'Ինչպե՞ս ճիշտ ասել՝ «խելացի կատու և շուն» (շունը՝ el perro, կատուն՝ la gata)։',
        options: [
          'la gata y el perro inteligentes',
          'la gata y el perro inteligente',
          'la gata y el perro inteligento',
          'la gata y el perro inteligentas'
        ],
        correctAnswer: 'la gata y el perro inteligentes',
        explanation: 'Գոյականների խմբի հետ համաձայնեցնելիս ածականը դրվում է հոգնակի թվով։ Քանի որ «inteligente»-ն ավարտվում է -e-ով, նրա սեռը համընդհանուր է, փոխվում է միայն թիվը՝ դառնալով «inteligentes»։'
      },
      {
        id: 'q_a3',
        question: 'Ո՞ր համաձայնեցումն է ճիշտ «առաջին վատ քայլ» արտահայտության համար (քայլը՝ el paso)։',
        options: [
          'el primero malo paso',
          'el primer malo paso',
          'el primer mal paso',
          'el primero mal paso'
        ],
        correctAnswer: 'el primer mal paso',
        explanation: 'Ե՛վ «primero»-ն, և՛ «malo»-ն կրճատվում են եզակի թվով արական սեռы գոյականից առաջ՝ վերածվելով «primer»-ի և «mal»-ի։'
      },
      {
        id: 'q_a4',
        question: 'Ինչպե՞ս է թարգմանվում «mi viejo amigo»-ն՝ ի համեմատություն «mi amigo viejo»-ի։',
        options: [
          'Երկու դեպքում էլ՝ իմ տարեց ընկերը',
          'իմ վաղեմի ընկերը / իմ տարեց ընկերը',
          'իմ տարեց ընկերը / իմ վաղեմի ընկերը',
          'իմ նախկին ընկերը / իմ միակ ընկերը'
        ],
        correctAnswer: 'իմ վաղեմի ընկերը / իմ տարեց ընկերը',
        explanation: '«Viejo»-ն գոյականից առաջ մատնանշում է հարաբերությունների տևողությունը (վաղեմի), իսկ գոյականից հետո՝ կենսաբանական տարիքը (տարեց, ծեր)։'
      }
    ]
  },
  articles: {
    questions: [
      {
        id: 'q_ar1',
        question: 'Արդյո՞ք անհրաժեշտ է հոդ հետևյալ նախադասության մեջ՝ «Ես աշխատանք եմ փնտրում» (Աշխատանք՝ el trabajo / un trabajo)։',
        options: [
          'Անպայման որոշյալ՝ "Busco el trabajo"',
          'Անպայման անորոշ՝ "Busco un trabajo"',
          'Առանց հոդի, քանի որ փնտրվում է ընդհանուր կատեգորիա՝ "Busco trabajo"',
          'Չեզոք հոդով՝ "Busco lo trabajo"'
        ],
        correctAnswer: 'Առանց հոդի, քանի որ փնտրվում է ընդհանուր կատեգորիա՝ "Busco trabajo"',
        explanation: '«Buscar» (փնտրել) բայի և ոչ թե կոնկրետ առարկա, այլ հենց ընդհանուր կատեգորիա (աշխատանք, բնակարան, մեքենա) մատնանշող գոյականի հետ հոդը բաց է թողնվում՝ "Busco trabajo"։'
      },
      {
        id: 'q_ar2',
        question: 'Ո՞ր նախադասությունն է քերականորեն ճիշտ։',
        options: [
          'El español es una lengua hermosa.',
          'Español es una lengua hermosa.',
          'Un español es una lengua hermosa.',
          'Lo español es una lengua hermosa.'
        ],
        correctAnswer: 'El español es una lengua hermosa.',
        explanation: 'Լեզուների անունները ենթակայի դերում միշտ պահանջում են արական սեռի որոշյալ հոդ՝ «El español», «El ruso»։'
      },
      {
        id: 'q_ar3',
        question: 'Ի՞նչ է նշանակում «lo barato sale caro» չեզոք արտահայտությունը։',
        options: [
          'Էժան ապրանքը միշտ թանկ արժե։',
          'Էժանը թանկ է նստում (Ժլատը վճարում է երկու անգամ)։',
          'Այն էժան յուղը փչացել է։',
          'Էժան իրեր գնելը շահավետ է։'
        ],
        correctAnswer: 'Էժանը թանկ է նստում (Ժլատը վճարում է երկու անգամ)։',
        explanation: '«Lo barato»-ն գոյականացնում է «barato» (էժան) ածականը՝ վերածելով այն «էժանություն» կամ «այն, ինչ էժան է» վերացական հասկացության։ Սա իսպանական առած է։'
      }
    ]
  },
  accents: {
    accents: [
      { id: 'ac_ex1', word: 'corazón', unaccented: 'corazon', syllables: ['co', 'ra', 'zon'], stressedSyllableIndex: 2, needsTilde: true, classification: 'aguda', explanation: 'Շեշտն ընկնում է վերջին վանկի վրա (zon)։ Բառն ավարտվում է -n-ով, ուստի tilde-ն անհրաժեշտ է (aguda)։' },
      { id: 'ac_ex2', word: 'árbol', unaccented: 'arbol', syllables: ['ar', 'bol'], stressedSyllableIndex: 0, needsTilde: true, classification: 'llana', explanation: 'Շեշտը նախավերջին վանկի վրա է (ar)։ Ավարտվում է -l-ով (ոչ -n, -s կամ ձայնավոր), ուստի tilde-ն անհրաժեշտ է (llana)։' },
      { id: 'ac_ex3', word: 'examen', unaccented: 'examen', syllables: ['ex', 'a', 'men'], stressedSyllableIndex: 1, needsTilde: false, classification: 'llana', explanation: 'Շեշտը նախավերջին վանկի վրա է (a)։ Ավարտվում է -n-ով։ Սա բնական կանոն է, ուստի tilde անհրաժեշտ ՉԷ։' },
      { id: 'ac_ex4', word: 'exámenes', unaccented: 'examenes', syllables: ['ex', 'á', 'me', 'nes'], stressedSyllableIndex: 1, needsTilde: true, classification: 'esdrújula', explanation: 'Շեշտը վերջից երրորդ վանկի վրա է (á)։ Բոլոր esdrújulas բառերը գրվում են tilde-ով առանց բացառության։' },
      { id: 'ac_ex5', word: 'música', unaccented: 'musica', syllables: ['mú', 'si', 'ca'], stressedSyllableIndex: 0, needsTilde: true, classification: 'esdrújula', explanation: 'Շեշտը վերջից երրորդ վանկի վրա է։ Միշտ tilde-ով (esdrújula)։' },
      { id: 'ac_ex6', word: 'computadora', unaccented: 'computadora', syllables: ['com', 'pu', 'ta', 'do', 'ra'], stressedSyllableIndex: 3, needsTilde: false, classification: 'llana', explanation: 'Շեշտը նախավերջին վանկի վրա է (do)։ Ավարտվում է -a ձայնավորով, բնական շեշտադրություն է, tilde անհրաժեշտ չէ։' },
      { id: 'ac_ex7', word: 'difícil', unaccented: 'dificil', syllables: ['di', 'fí', 'cil'], stressedSyllableIndex: 1, needsTilde: true, classification: 'llana', explanation: 'Շեշտը նախավերջին վանկի վրա է (fí)։ Ավարտվում է -l բաղաձայնով։ Պահանջվում է tilde։' },
      { id: 'ac_ex8', word: 'café', unaccented: 'cafe', syllables: ['ca', 'fé'], stressedSyllableIndex: 1, needsTilde: true, classification: 'aguda', explanation: 'Շեշտն ընկնում է վերջին վանկի վրա։ Ավարտվում է ձայնավորով, tilde-ն անհրաժեշտ է։' }
    ]
  },
  exceptions: {
    questions: [
      {
        id: 'q_ex1',
        question: 'Ո՞ր դեպքում «Si/Sí» բառը պետք է գրվի գրաֆիկական tilde շեշտով։',
        options: [
          'Եթե այն նշանակում է պայման՝ «Եթե դու գաս ինձ հետ...»',
          'Եթե այն արտահայտում է «Այո» համաձայնություն կամ «իրեն» անդրադարձ դերանունը',
          'Միշտ, քանի որ այն միավանկ բառ է',
          'Երբեք, միավանկ բառերը իսպաներենում չեն ունենում tilde'
        ],
        correctAnswer: 'Եթե այն արտահայտում է «Այո» համաձայնություն կամ «իրեն» անդրադարձ դերանունը',
        explanation: 'Tilde-ով «Sí»-ն արտահայտում է համաձայնություն («Այո») կամ անդրադարձ դերանուն (նա մտածում է իր մասին — «piensa en sí»)։ Պայմանական «եթե» շաղկապը գրվում է առանց tilde-ի («si»)։'
      },
      {
        id: 'q_ex2',
        question: 'Որտե՞ղ է թույլ տրված սխալ անուղղակի հարցի գրության մեջ։',
        options: [
          'Quiero saber qué hora es.',
          '¿Quién ha venido hoy?',
          'No entiendo como funciona esto.',
          'Dime dónde has puesto las llaves.'
        ],
        correctAnswer: 'No entiendo como funciona esto.',
        explanation: '«Չեմ հասկանում, թե ինչպես է սա աշխատում» նախադասության մեջ «como» բառն օգտագործվում է անուղղակի հարցում և արտահատում է հարցական իմաստ, ուստի պետք է լինի «cómo» (tilde-ով)։'
      },
      {
        id: 'q_ex3',
        question: 'Նախադասություններից ո՞րն է թարգմանվում որպես «Իմ թեյը տաք է»։',
        options: [
          'Mí té está caliente.',
          'Mi te está caliente.',
          'Mi té está caliente.',
          'Mí te está caliente.'
        ],
        correctAnswer: 'Mi té está caliente.',
        explanation: '«իմ» ստացական դերանունը գրվում է առանց tilde-ի («mi»), իսկ «թեյ» գոյականը՝ միշտ tilde-ով («té»)՝ «te» (քեզ) դերանունից տարբերվելու համար։'
      }
    ]
  }
};
