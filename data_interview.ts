import { InteractiveGameStep } from './data_interactive_games';

export const INTERVIEW_STEPS: InteractiveGameStep[] = [
  {
    id: 'i1',
    interlocutorText: 'Bienvenido. He revisado su perfil profesional y es impresionante. ¿Por qué cree que usted es el candidato idóneo para incorporarse a nuestra empresa?',
    interlocutorTranslation: 'Բարի գալուստ։ Ես ուսումնասիրեցի ձեր մասնագիտական պրոֆիլը, այն տպավորիչ է։ Ինչո՞ւ եք կարծում, որ հենց դուք եք լավագույն թեկնածուն մեր ընկերությանը միանալու համար։',
    options: [
      {
        id: 'i1_a',
        text: 'Es un honor. Su firma es un referente en el sector y considero que mi trayectoria internacional puede aportar un valor estratégico muy significativo a sus proyectos.',
        translation: 'Պատիվ է ինձ համար։ Ձեր ընկերությունը ոլորտի առաջատարն է, և ես կարծում եմ, որ իմ միջազգային փորձը կարող է զգալի ռազմավարական արժեք բերել ձեր նախագծերին։',
        points: 10,
        explanation: 'Բացարձակապես կատարյալ։ Օգտագործված է բարձրակարգ գործարար իսպաներեն, «su firma» (ձեր ֆիրման/ընկերությունը) և պաշտոնական «usted» ձևաչափը։'
      },
      {
        id: 'i1_b',
        text: 'Hola. Tu empresa mola un montón y yo soy un trabajador muy rápido y inteligente.',
        translation: 'Ողջույն։ Քո ընկերությունը շատ թույն է, իսկ ես շատ արագ ու խելացի աշխատող եմ։',
        points: 2,
        explanation: 'Կոպիտ սխալներ. 1. Հարցազրույցի ժամանակ տնօրենին «tú»-ով դիմելը և «mola un montón» սլենգ օգտագործելը անթույլատրելի է։ 2. «y inteligente» սխալ է, պետք է լինի «e inteligente» (բարեհնչյունության համար)։'
      },
      {
        id: 'i1_c',
        text: 'Creo que soy idóneo porque quiero ganar un buen sueldo y trabajar en Madrid.',
        translation: 'Կարծում եմ՝ ես համապատասխան եմ, որովհետև ցանկանում եմ լավ աշխատավարձ ստանալ և աշխատել Մադրիդում։',
        points: 5,
        explanation: 'Քերականորեն ճիշտ է, բայց հնչում է էգոիստական և զուրկ է մասնագիտական մոտիվացիայից։'
      }
    ]
  },
  {
    id: 'i2',
    interlocutorText: 'Interesante. En situaciones de alta presión o conflicto dentro del equipo, ¿cómo suele reaccionar usted para asegurar los objetivos?',
    interlocutorTranslation: 'Հետաքրքիր է։ Թիմում բարձր ճնշման կամ կոնֆլիկտների իրավիճակում ինչպե՞ս եք սովորաբար արձագանքում՝ նպատակների իրագործումն ապահովելու համար։',
    options: [
      {
        id: 'i2_a',
        text: 'Ante la presión, mantengo una postura analítica y busco el consenso. Es vital que el equipo trabaje en un ambiente constructivo para que las soluciones surjan eficazmente.',
        translation: 'Ճնշման պայմաններում ես պահպանում եմ վերլուծական կեցվածք և փնտրում եմ փոխհամաձայնություն։ Կենսական է, որ թիմն աշխատի կառուցողական մթնոլորտում, որպեսզի լուծումներն արդյունավետորեն ի հայտ գան։',
        points: 10,
        explanation: 'Փայլուն պատասխան։ Ցույց է տալիս հասունություն և առաջնորդական ձիրք։ «Para que las soluciones surjan» կառույցում ճիշտ կերպով կիրառված է Subjuntivo-ն։'
      },
      {
        id: 'i2_b',
        text: 'No me gustan los conflictos. Yo siempre me voy a mi oficina a trabajar solo.',
        translation: 'Ինձ դուր չեն գալիս կոնֆլիկտները։ Ես միշտ գնում եմ իմ գրասենյակ՝ միայնակ աշխատելու։',
        points: 3,
        explanation: 'Այսպիսի պատասխանը բնութագրում է ձեզ որպես թիմային աշխատանքից խուսափող անձնավորության, ինչը գործարար աշխարհում բացասական է ընկալվում։'
      },
      {
        id: 'i2_c',
        text: 'Yo hablo muy fuerte con la gente para que terminen la tarea rápido.',
        translation: 'Ես շատ բարձր եմ խոսում մարդկանց հետ, որպեսզի նրանք արագ ավարտեն առաջադրանքը։',
        points: 4,
        explanation: 'Հնչում է ագրեսիվ և բռնապետական։'
      }
    ]
  },
  {
    id: 'i3',
    interlocutorText: 'Bien. Para concluir, ¿cuáles son sus pretensiones salariales y cuándo estima que podría incorporarse a nuestras oficinas?',
    interlocutorTranslation: 'Լավ։ Եվ վերջում, որոնք են ձեր աշխատավարձային սպասելիքները և երբ եք կարծում, որ կարող եք սկսել աշխատանքը մեր գրասենյակում։',
    options: [
      {
        id: 'i3_a',
        text: 'Busco una retribución competitiva acorde a mi experiencia. Respecto a mi incorporación, podría comenzar de manera inmediata si el proyecto lo requiere.',
        translation: 'Ես ակնկալում եմ մրցունակ վարձատրություն՝ համապատասխան իմ փորձին։ Ինչ վերաբերում է աշխատանքի անցնելուն, ես պատրաստ եմ սկսել անմիջապես, եթե նախագիծը դա պահանջի։',
        points: 10,
        explanation: 'Իդեալական։ Օգտագործված են բարձրարժեք գործարար եզրույթներ՝ «retribución competitiva» (մրցունակ վարձատրություն) և «incorporación» (միանալը/աշխատանքի անցնելը)։'
      },
      {
        id: 'i3_b',
        text: 'Quiero ganar tres mil euros netos cada mes y puedo empezar la próximo semana.',
        translation: 'Ես ուզում եմ ստանալ երեք հազար եվրո մաքուր ամեն ամիս և կարող եմ սկսել հաջորդ շաբաթ։',
        points: 3,
        explanation: '«Semana» բառը իգական սեռի է, ուստի պետք է լինի «la próxima semana» (այլ ոչ թե próximo)։'
      },
      {
        id: 'i3_c',
        text: 'No sé, lo que ustedes decidan está bien. Estoy libre mañana.',
        translation: 'Չգիտեմ, ինչպես դուք որոշեք, լավ կլինի։ Ես ազատ եմ վաղը։',
        points: 5,
        explanation: 'Ցույց է տալիս ցածր ինքնագնահատական և սեփական արժեքի չիմացություն, թեև քերականորեն ճիշտ է։'
      }
    ]
  },
  {
    id: 'i4',
    interlocutorText: '¿Cómo definiría usted su estilo de liderazgo y cómo motiva a sus colaboradores?',
    interlocutorTranslation: 'Ինչպե՞ս կբնութագրեք ձեր առաջնորդության ոճը և ինչպե՞ս եք մոտիվացնում ձեր աշխատակիցներին։',
    options: [
      {
        id: 'i4_a',
        text: 'Fomento un liderazgo colaborativo basado en la confianza. Considero crucial delegar responsabilidades y reconocer el mérito de cada integrante.',
        translation: 'Ես խրախուսում եմ համագործակցային առաջնորդությունը՝ հիմնված վստահության վրա։ Կարևորում եմ պատասխանատվությունների պատվիրակումը և յուրաքանչյուր անդամի արժանիքների ճանաչումը։',
        points: 10,
        explanation: 'Գերազանց է։ Օգտագործված է բարձր մակարդակի գործարար բառապաշար («fomentar»` խրախուսել/զարգացնել, «delegar»` պատվիրակել)։'
      },
      {
        id: 'i4_b',
        text: 'Yo soy el jefe y todos tienen que escucharme porque tengo mucha experiencia.',
        translation: 'Ես ղեկավարն եմ և բոլորը պետք է լսեն ինձ, որովհետև ես մեծ փորձ ունեմ։',
        points: 3,
        explanation: 'Անհամեստ և բռնապետական պատասխան է, որը հակասում է ժամանակակից կորպորատիվ մշակույթին։'
      },
      {
        id: 'i4_c',
        text: 'No me gusta mandar a la gente, prefiero que cada uno haga lo que quiera.',
        translation: 'Չեմ սիրում մարդկանց հրամայել, նախընտրում եմ, որ յուրաքանչյուրն անի այն, ինչ ուզում է։',
        points: 5,
        explanation: 'Ցույց է տալիս կառավարման և առաջնորդության հմտությունների լիակատար բացակայություն։'
      }
    ]
  },
  {
    id: 'i5',
    interlocutorText: 'Nuestra firma se expande rápidamente. ¿Cómo maneja usted la incertidumbre y los cambios de prioridades?',
    interlocutorTranslation: 'Մեր ընկերությունն արագորեն ընդլայնվում է։ Ինչպե՞ս եք դուք հաղթահարում անորոշությունը և առաջնահերթությունների փոփոխությունները։',
    options: [
      {
        id: 'i5_a',
        text: 'Considero la adaptabilidad como una fortaleza clave. Ante los cambios, reevalúo los recursos y ajusto la planificación de manera ágil.',
        translation: 'Հարմարվողականությունը համարում եմ առանցքային ուժեղ կողմ։ Փոփոխությունների դեպքում վերագնահատում եմ ռեսուրսները և ճկուն կերպով հարմարեցնում եմ պլանավորումը։',
        points: 10,
        explanation: 'Կատարյալ։ «De manera ágil» (ճկուն կերպով) արտահայտությունը շատ արդիական է Agile կառավարման համատեքստում։'
      },
      {
        id: 'i5_b',
        text: 'No me gustan los cambios, prefiero un trabajo muy estático y tranquilo.',
        translation: 'Ինձ դուր չեն գալիս փոփոխությունները, ես նախընտրում եմ շատ ստատիկ և հանգիստ աշխատանք։',
        points: 4,
        explanation: 'Այսպիսի պատասխանը ցույց է տալիս ճկունության բացակայություն, ինչը արագ զարգացող ընկերությունների համար անընդունելի է։'
      },
      {
        id: 'i5_c',
        text: 'Me da igual, yo hago lo que me digan mis jefes sin pensar mucho.',
        translation: 'Ինձ համար մեկ է, ես անում եմ այն, ինչ ինձ ասում են ղեկավարներս՝ առանց շատ մտածելու։',
        points: 5,
        explanation: 'Ցույց է տալիս սեփական նախաձեռնության լիակատար բացակայություն, թեև քերականորեն ճիշտ է։'
      }
    ]
  },
  {
    id: 'i6',
    interlocutorText: '¿Tiene usted experiencia en la gestión de presupuestos significativos?',
    interlocutorTranslation: 'Ունե՞ք նշանակալի բյուջեների կառավարման փորձ։',
    options: [
      {
        id: 'i6_a',
        text: 'Sí, he administrado partidas presupuestarias complejas, optimizando costes sin comprometer la calidad técnica de los entregables.',
        translation: 'Այո, ես կառավարել եմ բյուջետային բարդ հոդվածներ՝ օպտիմալացնելով ծախսերը՝ առանց վտանգելու հանձնվող արդյունքների տեխնիկական որակը։',
        points: 10,
        explanation: 'Ֆանտաստիկ պատասխան։ «Partidas presupuestarias» (բյուջետային հոդվածներ) և «entregables» (հանձնվող արդյունքներ) տերմինները ցուցադրում են պրոֆեսիոնալիզմ։'
      },
      {
        id: 'i6_b',
        text: 'Sí, yo manejé muchos dineros en mi trabajo anterior pero no recuerdo el número.',
        translation: 'Այո, ես շատ փողեր եմ կառավարել իմ նախորդ աշխատանքում, բայց թիվը չեմ հիշում։',
        points: 4,
        explanation: '«Dinero» բառը իսպաներենում եզակի թվով է օգտագործվում («mucho dinero»)` այլ ոչ թե հոգնակի «muchos dineros»։'
      },
      {
        id: 'i6_c',
        text: 'No, nunca he tocado dinero porque creo que el dinero corrompe el alma.',
        translation: 'Ոչ, ես երբեք փողի չեմ դիպչել, որովհետև կարծում եմ, որ փողը փչացնում է հոգին։',
        points: 3,
        explanation: 'Չափազանց ոչ պրոֆեսիոնալ և փիլիսոփայական պատասխան է, որը տեղին չէ բիզնես հարցազրույցում։'
      }
    ]
  },
  {
    id: 'i7',
    interlocutorText: '¿Qué opina usted de la transformación digital y el uso de la inteligencia artificial en nuestro sector?',
    interlocutorTranslation: 'Ի՞նչ եք կարծում մեր ոլորտում թվային տրանսֆորմացիայի և արհեստական բանականության կիրառման մասին։',
    options: [
      {
        id: 'i7_a',
        text: 'La considero un catalizador indispensable para la eficiencia. Automatiza tareas rutinarias, permitiendo al equipo centrarse en la innovación estratégica.',
        translation: 'Ես այն համարում եմ արդյունավետության անփոխարինելի կատալիզատոր։ Այն ավտոմատացնում է առօրյա առաջադրանքները՝ թույլ տալով թիմին կենտրոնանալ ռազմավարական նորարարության վրա։',
        points: 10,
        explanation: 'Փայլուն պատասխան։ «Catalizador indispensable» (անփոխարինելի կատալիզատոր) արտահայտությունը շատ ազդեցիկ է։'
      },
      {
        id: 'i7_b',
        text: 'La inteligencia artificial es malo porque va a quitar todos los trabajos de los humanos.',
        translation: 'Արհեստական բանականությունը վատ է, որովհետև այն պատրաստվում է խլել մարդկանց բոլոր աշխատանքները։',
        points: 4,
        explanation: '«Inteligencia» բառը իգական սեռի է, ուստի պետք է լինի «es mala» (այլ ոչ թե malo)։'
      },
      {
        id: 'i7_c',
        text: 'No me interesa la tecnología, yo prefiero hacer todo en papel y lápiz.',
        translation: 'Ինձ տեխնոլոգիան չի հետաքրքրում, ես նախընտրում եմ ամեն ինչ անել թղթով և մատիտով։',
        points: 3,
        explanation: 'Ցույց է տալիս ժամանակակից զարգացումներից լիակատար հետ մնալու փաստը։'
      }
    ]
  },
  {
    id: 'i8',
    interlocutorText: 'Descríbame una ocasión en la que tuvo que convencer a un cliente difícil.',
    interlocutorTranslation: 'Նկարագրեք մի դեպք, երբ ստիպված եք եղել համոզել դժվար հաճախորդին։',
    options: [
      {
        id: 'i8_a',
        text: 'Escuché activamente sus preocupaciones y presenté datos cuantitativos que demostraban el retorno de inversión de nuestra propuesta.',
        translation: 'Ես ակտիվորեն լսեցի նրա անհանգստությունները և ներկայացրեցի քանակական տվյալներ, որոնք ապացուցում էին մեր առաջարկի ներդրումների վերադարձը (ROI)։',
        points: 10,
        explanation: 'Հոյակապ պատասխան։ Օգտագործված են բիզնես տերմիններ՝ «escucha activa» (ակտիվ լսում) և «datos cuantitativos» (քանակական տվյալներ)։'
      },
      {
        id: 'i8_b',
        text: 'Hablé muy largo con él hasta que él aceptó mi opinión porque yo sé vender.',
        translation: 'Ես շատ երկար խոսեցի նրա հետ, մինչև նա ընդունեց իմ կարծիքը, որովհետև ես գիտեմ վաճառել։',
        points: 4,
        explanation: '«Hablé muy largo» սխալ ձևակերպում է, ավելի ճիշտ է՝ «Hablé detalladamente» կամ «Hablé durante mucho tiempo»։'
      },
      {
        id: 'i8_c',
        text: 'Le dije que si no le gustaba nuestra oferta, podía buscar otra empresa.',
        translation: 'Ես նրան ասացի, որ եթե մեր առաջարկը դուր չի գալիս, կարող է ուրիշ ընկերություն գտնել։',
        points: 3,
        explanation: 'Չափազանց կոպիտ և ագրեսիվ պատասխան, որը բերում է հաճախորդների կորստի։'
      }
    ]
  },
  {
    id: 'i9',
    interlocutorText: 'Si detectara un error grave en un informe ya enviado al director general, ¿cómo procedería?',
    interlocutorTranslation: 'Եթե հայտնաբերեիք լուրջ սխալ արդեն գլխավոր տնօրենին ուղարկված զեկույցում, ինչպե՞ս կվարվեիք։',
    options: [
      {
        id: 'i9_a',
        text: 'Asumiría el error de inmediato, redactaría la versión corregida y solicitaría una breve reunión para explicar la rectificación con total transparencia.',
        translation: 'Ես անմիջապես կընդունեի սխալը, կկազմեի ուղղված տարբերակը և կարճ հանդիպում կխնդրեի՝ ուղղումը լիակատար թափանցիկությամբ բացատրելու համար։',
        points: 10,
        explanation: 'Կատարյալ դիրքորոշում։ «Asumir el error» (սխալն ընդունել) և «rectificación» (ուղղում) բառերը ցույց են տալիս պրոֆեսիոնալ հասունություն։'
      },
      {
        id: 'i9_b',
        text: 'No diría nada porque el director general nunca lee los informes completos.',
        translation: 'Ոչինչ չէի ասի, որովհետև գլխավոր տնօրենը երբեք ամբողջական զեկույցները չի կարդում։',
        points: 3,
        explanation: 'Ցույց է տալիս պատասխանատվության և անձնական էթիկայի լիակատար բացակայություն։'
      },
      {
        id: 'i9_c',
        text: 'Echaría la culpa a mi asistente porque él fue quien escribió esa página.',
        translation: 'Մեղքը կգցեի օգնականիս վրա, որովհետև հենց նա էր գրել այդ էջը։',
        points: 2,
        explanation: 'Ամենավատ պատասխանը։ Սեփական թիմի վրա մեղքը բարդելը թիմային աշխատանքի կոպտագույն խախտում է։'
      }
    ]
  },
  {
    id: 'i10',
    interlocutorText: '¿Cómo evalúa usted el éxito de sus proyectos?',
    interlocutorTranslation: 'Ինչպե՞ս եք դուք գնահատում ձեր նախագծերի հաջողությունը։',
    options: [
      {
        id: 'i10_a',
        text: 'Mediante indicadores clave de rendimiento (KPIs), el cumplimiento de los plazos y, sobre todo, el nivel de satisfacción de los usuarios finales.',
        translation: 'Հիմնական արդյունավետության ցուցանիշների (KPIs) միջոցով, ժամկետների պահպանմամբ և, ամենակարևորը, վերջնական օգտագործողների գոհունակության մակարդակով։',
        points: 10,
        explanation: 'Փայլուն է։ Բոլոր անհրաժեշտ մասնագիտական տերմինները օգտագործված են ճիշտ տեղում։'
      },
      {
        id: 'i10_b',
        text: 'Si mi jefe me dice que está bien, entonces el proyecto es un éxito total.',
        translation: 'Եթե ղեկավարս ասում է, որ լավ է, ուրեմն նախագիծը լիակատար հաջողություն է։',
        points: 5,
        explanation: 'Քերականորեն ճիշտ է, բայց չափազանց կախվածության մեջ գտնվող և սահմանափակ պատասխան է։'
      },
      {
        id: 'i10_c',
        text: 'No sé cómo medirlo, solo sé que trabajo duro y eso debería bastar.',
        translation: 'Չգիտեմ ինչպես չափել, միայն գիտեմ, որ ծանր աշխատում եմ, և դա պետք է բավարար լինի։',
        points: 4,
        explanation: 'Բիզնեսում արդյունքները չափելի պետք է լինեն։ Նման պատասխանը ցույց է տալիս վերլուծական հմտությունների թուլություն։'
      }
    ]
  },
  {
    id: 'i11',
    interlocutorText: '¿Qué opina usted sobre el trabajo en remoto y la flexibilidad laboral?',
    interlocutorTranslation: 'Ի՞նչ կարծիք ունեք հեռավար աշխատանքի և աշխատանքային ճկունության մասին։',
    options: [
      {
        id: 'i11_a',
        text: 'Considero que incrementa la productividad y mejora la conciliación de la vida laboral y familiar, siempre que existan objetivos claros.',
        translation: 'Կարծում եմ, որ այն բարձրացնում է արտադրողականությունը և բարելավում աշխատանքային ու անձնական կյանքի համատեղումը, քանի դեռ կան հստակ նպատակներ։',
        points: 10,
        explanation: 'Կատարյալ։ «Conciliación de la vida laboral y familiar» (աշխատանքային և ընտանեկան կյանքի համատեղում/հավասարակշռում) շատ կարևոր գործարար եզրույթ է Իսպանիայում։'
      },
      {
        id: 'i11_b',
        text: 'Me gusta trabajar en remoto porque puedo dormir más y no ver a mis compañeros.',
        translation: 'Ինձ դուր է գալիս աշխատել հեռավար, որովհետև կարող եմ ավելի շատ քնել և չտեսնել գործընկերներիս։',
        points: 4,
        explanation: 'Չափազանց ոչ պրոֆեսիոնալ և անձնական շահերից բխող պատասխան է։'
      },
      {
        id: 'i11_c',
        text: 'El trabajo en remoto es malo para el control, la gente no hace nada en sus casas.',
        translation: 'Հեռավար աշխատանքը վատ է վերահսկողության համար, մարդիկ իրենց տներում ոչինչ չեն անում։',
        points: 4,
        explanation: 'Չափազանց պահպանողական և թիմին չվստահող դիրքորոշում է։'
      }
    ]
  },
  {
    id: 'i12',
    interlocutorText: '¿Cómo gestiona usted el estrés en épocas de lanzamientos o auditorías?',
    interlocutorTranslation: 'Ինչպե՞ս եք դուք կառավարում սթրեսը թողարկումների կամ աուդիտների ժամանակահատվածում։',
    options: [
      {
        id: 'i12_a',
        text: 'Priorizo la planificación anticipada y mantengo canales de comunicación abiertos con mi equipo para delegar tareas de manera equitativa.',
        translation: 'Ես նախապատվությունը տալիս եմ կանխավ պլանավորմանը և բաց հաղորդակցմանալիքներ եմ պահպանում թիմիս հետ՝ առաջադրանքները հավասարապես պատվիրակելու համար։',
        points: 10,
        explanation: 'Հիանալի պատասխան, որը ցույց է տալիս կազմակերպչական բարձր ընդունակություններ։'
      },
      {
        id: 'i12_b',
        text: 'Yo tomo muchos cafés y trabajo por las noches sin dormir nada.',
        translation: 'Ես շատ սուրճ եմ խմում և աշխատում եմ գիշերները՝ առանց ընդհանրապես քնելու։',
        points: 4,
        explanation: 'Հնչում է որպես Burnout-ի (ինքնասպառման) հակված անձնավորություն, ինչը երկարաժամկետ կտրվածքով վտանգավոր է ընկերության համար։'
      },
      {
        id: 'i12_c',
        text: 'Me pongo de muy mal humor y prefiero que nadie me hable en esos días.',
        translation: 'Ես շատ վատ տրամադրություն եմ ունենում և նախընտրում եմ, որ այդ օրերին ինձ հետ ոչ ոք չխոսի։',
        points: 3,
        explanation: 'Կոնֆլիկտային և հաղորդակցման խնդիրներ ունեցող անձի պատասխան։'
      }
    ]
  },
  {
    id: 'i13',
    interlocutorText: 'Nuestra empresa tiene un fuerte compromiso social. ¿Tiene usted experiencia en proyectos de responsabilidad social corporativa (RSC)?',
    interlocutorTranslation: 'Մեր ընկերությունն ունի ուժեղ սոցիալական պատասխանատվություն։ Դուք ունե՞ք կորպորատիվ սոցիալական պատասխանատվության (RSC) նախագծերի փորձ։',
    options: [
      {
        id: 'i13_a',
        text: 'Sí, he colaborado en iniciativas locales para promover la sostenibilidad y la diversidad dentro de los entornos corporativos.',
        translation: 'Այո, ես համագործակցել եմ տեղական նախաձեռնությունների հետ՝ կորպորատիվ միջավայրերում կայունությունը և բազմազանությունը խթանելու համար։',
        points: 10,
        explanation: 'Գերազանց է։ «Sostenibilidad» (կայունություն) և «diversidad» (բազմազանություն) բառերը շատ կարևոր են ժամանակակից ESG ստանդարտներում։'
      },
      {
        id: 'i13_b',
        text: 'No me interesan esas cosas porque el único objetivo de una empresa es ganar dinero.',
        translation: 'Ինձ այդպիսի բաներ չեն հետաքրքրում, որովհետև ընկերության միակ նպատակը փող աշխատելն է։',
        points: 3,
        explanation: 'Չափազանց ագրեսիվ և հնացած բիզնես մոտեցում է, որը վնասում է ընկերության իմիջին։'
      },
      {
        id: 'i13_c',
        text: 'Sí, una vez di un euro a un hombre pobre en la calle de Madrid.',
        translation: 'Այո, մի անգամ ես մեկ եվրո տվեցի Մադրիդի փողոցում գտնվող մի աղքատ մարդու։',
        points: 4,
        explanation: 'Սա անձնական ողորմություն է, այլ ոչ թե Կորպորատիվ Սոցիալական Պատասխանատվություն (RSC)։ Պատասխանը բարեհամբույր է, բայց միամիտ։'
      }
    ]
  },
  {
    id: 'i14',
    interlocutorText: '¿Cómo gestionaría usted la disidencia si un miembro clave de su equipo no estuviera de acuerdo con su estrategia?',
    interlocutorTranslation: 'Ինչպե՞ս կկառավարեիք տարաձայնությունը, եթե ձեր թիմի առանցքային անդամը համաձայն չլիներ ձեր ռազմավարության հետ։',
    options: [
      {
        id: 'i14_a',
        text: 'Organizaría una sesión privada para comprender sus argumentos técnicos y buscaría una solución de consenso sin comprometer la viabilidad del proyecto.',
        translation: 'Ես կկազմակերպեի առանձնազրույց՝ հասկանալու նրա տեխնիկական փաստարկները, և կփնտրեի փոխհամաձայնեցված լուծում՝ առանց վտանգելու նախագծի կենսունակությունը։',
        points: 10,
        explanation: 'Փայլուն պատասխան։ «Viabilidad» (կենսունակություն/իրագործելիություն) բառի կիրառումը շատ տեղին է։'
      },
      {
        id: 'i14_b',
        text: 'Si no está de acuerdo conmigo, yo puedo despedirle inmediatamente porque soy el líder.',
        translation: 'Եթե նա համաձայն չէ ինձ հետ, ես կարող եմ անմիջապես ազատել նրան աշխատանքից, որովհետև ես եմ առաջնորդը։',
        points: 2,
        explanation: 'Չափազանց բռնապետական և անհանդուրժողական մոտեցում է, որը քանդում է թիմային ոգին։'
      },
      {
        id: 'i14_c',
        text: 'Cambiaría toda mi estrategia para que él esté feliz y no tengamos problemas.',
        translation: 'Ես կփոխեի իմ ամբողջ ռազմավարությունը, որպեսզի նա երջանիկ լինի, և մենք խնդիրներ չունենանք։',
        points: 5,
        explanation: 'Թույլ կառավարչի պատասխան է, ով պատրաստ է զոհաբերել ռազմավարությունը հանուն կոնֆլիկտից խուսափելու։'
      }
    ]
  },
  {
    id: 'i15',
    interlocutorText: '¿Qué experiencia tiene usted en el uso de metodologías ágiles (Scrum, Kanban)?',
    interlocutorTranslation: 'Ի՞նչ փորձ ունեք ճկուն մեթոդաբանությունների կիրառման մեջ (Scrum, Kanban)։',
    options: [
      {
        id: 'i15_a',
        text: 'He trabajado bajo marcos ágiles durante años, facilitando "daily standups" y gestionando el backlog para optimizar los sprints de desarrollo.',
        translation: 'Տարիներ շարունակ աշխատել եմ ճկուն շրջանակներում՝ վարելով ամենօրյա հանդիպումները (daily standups) և կառավարելով backlog-ը՝ զարգացման սպրինտներն օպտիմալացնելու համար։',
        points: 10,
        explanation: 'Գերազանց է։ Օգտագործված են ճիշտ ՏՏ/բիզնես տերմիններ՝ «backlog», «sprints» և «daily standups»։'
      },
      {
        id: 'i15_b',
        text: 'No sé qué es eso. Yo solo trabajo rápido y espero que el trabajo se haga.',
        translation: 'Չգիտեմ դա ինչ է։ Ես ուղղակի արագ եմ աշխատում և սպասում, որ աշխատանքն արվի։',
        points: 4,
        explanation: 'Ցույց է տալիս ժամանակակից նախագծերի կառավարման մեթոդաբանություններից անտեղյակություն։'
      },
      {
        id: 'i15_c',
        text: 'He oído hablar de Scrum, pero considero que esas metodologías son una pérdida de tiempo comercial.',
        translation: 'Լսել եմ Scrum-ի մասին, բայց կարծում եմ, որ այդ մեթոդաբանությունները առևտրային ժամանակի կորուստ են։',
        points: 5,
        explanation: 'Շատ կոպիտ մերժում է այն մեթոդների, որոնք այսօր կիրառվում են գրեթե բոլոր խոշոր ընկերություններում։'
      }
    ]
  },
  {
    id: 'i16',
    interlocutorText: '¿Cómo se mantiene usted actualizado sobre las tendencias y regulaciones de nuestro sector?',
    interlocutorTranslation: 'Ինչպե՞ս եք դուք տեղեկացված լինում մեր ոլորտի միտումների և կանոնակարգերի մասին։',
    options: [
      {
        id: 'i16_a',
        text: 'Sigo de cerca publicaciones académicas del sector, asisto a seminarios web especializados y participo activamente en asociaciones profesionales.',
        translation: 'Ես ուշադիր հետևում եմ ոլորտի ակադեմիական հրապարակումներին, մասնակցում եմ մասնագիտացված վեբինարների և ակտիվորեն ներգրավված եմ մասնագիտական ասոցիացիաներում։',
        points: 10,
        explanation: 'Իդեալական պատասխան է, որը ցույց է տալիս ինքնակրթության բարձր ձգտում։'
      },
      {
        id: 'i16_b',
        text: 'A veces leo noticias en Facebook o Twitter cuando tengo tiempo libre.',
        translation: 'Երբեմն կարդում եմ նորություններ Facebook-ում կամ Twitter-ում, երբ ազատ ժամանակ եմ ունենում։',
        points: 4,
        explanation: 'Սոցիալական ցանցերը մասնագիտական տեղեկատվության հավաստի աղբյուր չեն հանդիսանում։'
      },
      {
        id: 'i16_c',
        text: 'No necesito actualizarme, ya lo sé todo gracias a mis estudios universitarios.',
        translation: 'Կարիք չունեմ թարմացվելու, ես արդեն ամեն ինչ գիտեմ համալսարանական ուսմանս շնորհիվ։',
        points: 3,
        explanation: 'Չափազանց ինքնավստահ և վտանգավոր պատասխան է։ Բիզնես աշխարհը շատ արագ է փոխվում։'
      }
    ]
  },
  {
    id: 'i17',
    interlocutorText: 'Si tuviera que tomar una decisión difícil sin contar con toda la información necesaria, ¿cómo actuaría?',
    interlocutorTranslation: 'Եթե ստիպված լինեիք ընդունել դժվար որոշում՝ առանց անհրաժեշտ ամբողջական տեղեկատվությունն ունենալու, ինչպե՞ս կգործեիք։',
    options: [
      {
        id: 'i17_a',
        text: 'Analizaría los datos disponibles, evaluaría los riesgos potenciales mediante un análisis de escenarios y tomaría la opción más prudente.',
        translation: 'Կվերլուծեի հասանելի տվյալները, կգնահատեի պոտենցիալ ռիսկերը սցենարային վերլուծության միջոցով և կընտրեի ամենաողջամիտ տարբերակը։',
        points: 10,
        explanation: 'Հրաշալի է։ «Análisis de escenarios» (սցենարային վերլուծություն) և «opción más prudente» (ամենաողջամիտ տարբերակ) արտահայտությունները շատ բարձրարժեք են։'
      },
      {
        id: 'i17_b',
        text: 'Yo tiraría una moneda al aire para decidir rápido, porque el tiempo es oro.',
        translation: 'Ես մետաղադրամ կնետեի արագ որոշելու համար, որովհետև ժամանակը ոսկի է։',
        points: 3,
        explanation: 'Անպատասխանատու պատասխան է, որը վնասում է պրոֆեսիոնալ տպավորությանը։'
      },
      {
        id: 'i17_c',
        text: 'Esperaría de brazos cruzados hasta que alguien me dé toda la información completa.',
        translation: 'Ձեռքերս ծալած կսպասեի, մինչև ինչ-որ մեկը ինձ տրամադրեր ամբողջական տեղեկատվությունը։',
        points: 4,
        explanation: 'Ցույց է տալիս նախաձեռնության բացակայություն և պասիվ սպասողական կեցվածք։'
      }
    ]
  },
  {
    id: 'i18',
    interlocutorText: '¿Por qué quiere dejar su empleo actual para unirse a nuestra organización?',
    interlocutorTranslation: 'Ինչո՞ւ եք ցանկանում թողնել ձեր ներկայիս աշխատանքը մեր կազմակերպությանը միանալու համար։',
    options: [
      {
        id: 'i18_a',
        text: 'Busco nuevos desafíos profesionales. Su empresa ofrece una escala internacional donde considero que mis competencias pueden generar un impacto real.',
        translation: 'Ես փնտրում եմ նոր մասնագիտական մարտահրավերներ։ Ձեր ընկերությունն առաջարկում է միջազգային մասշտաբներ, որտեղ կարծում եմ, որ իմ կարողությունները կարող են իրական ազդեցություն ունենալ։',
        points: 10,
        explanation: 'Իդեալական պատասխան։ Դրական է, հավակնոտ և չի քննադատում նախորդ գործատուին։'
      },
      {
        id: 'i18_b',
        text: 'Mi jefe actual es una persona horrible y no me pagan bien por mi trabajo.',
        translation: 'Իմ ներկայիս ղեկավարը սարսափելի անձնավորություն է և ինձ լավ չեն վճարում իմ աշխատանքի համար։',
        points: 3,
        explanation: 'Կոպիտ սխալ։ Երբեք չի կարելի հարցազրույցի ժամանակ վատաբանել նախորդ գործատուին կամ ղեկավարին։'
      },
      {
        id: 'i18_c',
        text: 'Porque me aburro mucho en mi oficina actual y aquí parece más divertido.',
        translation: 'Որովհետև ես շատ եմ ձանձրանում իմ ներկայիս գրասենյակում, իսկ այստեղ ավելի զվարճալի է թվում։',
        points: 5,
        explanation: 'Չափազանց թեթևամիտ պատասխան է, որը զուրկ է մասնագիտական հասունությունից։'
      }
    ]
  },
  {
    id: 'i19',
    interlocutorText: 'En caso de ser seleccionado, ¿cuál sería su prioridad durante los primeros treinta días?',
    interlocutorTranslation: 'Ընտրվելու դեպքում որո՞նք կլինեին ձեր առաջնահերթությունները առաջին երեսուն օրվա ընթացքում։',
    options: [
      {
        id: 'i19_a',
        text: 'Mi prioridad absoluta sería comprender a fondo la cultura del equipo, analizar los procesos internos e identificar posibles cuellos de botella.',
        translation: 'Իմ բացարձակ առաջնահերթությունը կլինի թիմի մշակույթը խորապես հասկանալը, ներքին գործընթացների վերլուծությունը և հնարավոր նեղ կետերի (cuellos de botella) հայտնաբերումը։',
        points: 10,
        explanation: 'Հոյակապ պատասխան։ «Cuello de botella» (նեղ կետ/խցանում) շատ տարածված բիզնես եզրույթ է իսպաներենում։'
      },
      {
        id: 'i19_b',
        text: 'Mi prioridad sería cambiar todas las reglas de la oficina porque yo sé cómo trabajar mejor.',
        translation: 'Իմ առաջնահերթությունը կլինի գրասենյակի բոլոր կանոնները փոխելը, որովհետև ես գիտեմ, թե ինչպես աշխատել ավելի լավ։',
        points: 4,
        explanation: 'Չափազանց ամբարտավան մոտեցում է, որը կառաջացնի թիմի անմիջական դիմադրությունը։'
      },
      {
        id: 'i19_c',
        text: 'No lo sé, yo esperaría a que mi supervisor me diga qué hacer cada mañana.',
        translation: 'Չգիտեմ, ես կսպասեի, որ վերադասս ինձ ասեր, թե ինչ անեմ ամեն առավոտ։',
        points: 5,
        explanation: 'Ցույց է տալիս ինքնուրույնության և ռազմավարական մտածողության լիակատար բացակայություն։'
      }
    ]
  },
  {
    id: 'i20',
    interlocutorText: 'Excelente. Hemos concluido la parte técnica. ¿Tiene usted alguna pregunta para mí sobre la empresa o el puesto?',
    interlocutorTranslation: 'Գերազանց է։ Մենք ավարտեցինք տեխնիկական մասը։ Դուք ունե՞ք ինձ հարցեր ընկերության կամ հաստիքի վերաբերյալ։',
    options: [
      {
        id: 'i20_a',
        text: 'Sí, me gustaría saber cuáles son los mayores retos que enfrenta este departamento actualmente y cómo evalúan el éxito a largo plazo.',
        translation: 'Այո, ես կցանկանայի իմանալ, թե որոնք են այս բաժնի առջև ծառացած մեծագույն մարտահրավերները ներկայումս և ինչպես եք գնահատում հաջողությունը երկարաժամկետ կտրվածքով։',
        points: 10,
        explanation: 'Կատարյալ հարցեր։ Ցույց է տալիս, որ դուք իսկապես հետաքրքրված եք ռազմավարական նշանակության հարցերով։'
      },
      {
        id: 'i20_b',
        text: 'Sí, ¿cuántos días de vacaciones voy a tener y si hay café gratis en la cocina?',
        translation: 'Այո, քանի՞ օր արձակուրդ եմ ունենալու և արդյո՞ք խոհանոցում անվճար սուրճ կա։',
        points: 4,
        explanation: 'Նման հարցերը առաջին հարցազրույցի ժամանակ տալը տպավորություն է ստեղծում, որ ձեզ հետաքրքրում են միայն անձնական հարմարությունները։'
      },
      {
        id: 'i20_c',
        text: 'No, no tengo ninguna pregunta, todo me da igual.',
        translation: 'Ոչ, ոչ մի հարց չունեմ, ինձ համար ամեն ինչ մեկ է։',
        points: 3,
        explanation: 'Հարցերի լիակատար բացակայությունը դիտվում է որպես անտարբերություն կամ նախապատրաստվածության պակաս։'
      }
    ]
  }
];
