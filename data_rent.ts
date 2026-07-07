import { InteractiveGameStep } from './data_interactive_games';

export const RENT_STEPS: InteractiveGameStep[] = [
  {
    id: 'r1',
    interlocutorText: 'El piso está en una zona inmejorable y totalmente reformado. Pido 900 euros mensuales y la verdad es que tengo a tres personas interesadas que vienen a verlo esta tarde.',
    interlocutorTranslation: 'Բնակարանը գտնվում է անգերազանցելի թաղամասում և ամբողջությամբ վերանորոգված է։ Պահանջում եմ ամսական 900 եվրո, և ճիշտն ասած՝ երեք հոգի արդեն հետաքրքրված են և գալու են այսօր երեկոյան այն տեսնելու։',
    options: [
      {
        id: 'r1_a',
        text: 'El piso es realmente magnífico. No obstante, dado que busco un alquiler a largo plazo y soy una persona muy solvente y cuidadosa, ¿habría alguna posibilidad de ajustar la mensualidad a 800 euros?',
        translation: 'Բնակարանն իսկապես հիասքանչ է։ Այնուամենայնիվ, քանի որ ես փնտրում եմ երկարաժամկետ վարձակալություն և ֆինանսապես կայուն ու խնամքով անձնավորություն եմ, արդյո՞ք հնարավոր կլիներ ամսավճարը հարմարեցնել 800 եվրոյի։',
        points: 10,
        explanation: 'Իդեալական մոտեցում։ Օգտագործված է քաղաքավարի դիվանագիտական կառույց՝ «No obstante» (Այնուամենայնիվ), և պայմանական «¿habría?» (կլինե՞ր) եղանակը, որը մեղմացնում է պահանջը։'
      },
      {
        id: 'r1_b',
        text: 'Es extremadamente caro, señor. En esta zona los pisos no valen tanto. Le doy 750 euros y firmamos ya mismo.',
        translation: 'Սա չափազանց թանկ է, պարո՛ն։ Այս թաղամասում բնակարաններն այդքան չարժեն։ Ես ձեզ տալիս եմ 750 եվրո և հենց հիմա ստորագրում ենք։',
        points: 3,
        explanation: 'Չափազանց կոպիտ, ճնշող և ագրեսիվ ոճ է։ Իսպանական մշակույթում նման կտրուկ բանակցությունը սովորաբար հանգեցնում է մերժման, քանի որ վիրավորում է տանտիրոջը։'
      },
      {
        id: 'r1_c',
        text: 'Me gusta mucho el piso, pero la verdad es que no tengo suficiente dinero para pagar tanto.',
        translation: 'Ինձ շատ է դուր գալիս բնակարանը, բայց ճիշտն ասած՝ ես բավարար գումար չունեմ այդքան վճարելու համար։',
        points: 5,
        explanation: 'Ցույց է տալիս ֆինանսական թուլություն և անվստահություն։ Տանտերը կարող է վախենալ, որ դուք չեք կարողանա վճարել, և կհրաժարվի ձեզնից։'
      }
    ]
  },
  {
    id: 'r2',
    interlocutorText: 'Hombre, 800 euros es una rebaja considerable. Pierdo dinero. ¿Qué garantías o ventajas adicionales me ofrece usted si acepto esa cantidad?',
    interlocutorTranslation: 'Օ՜, 800 եվրոն զգալի զեղչ է։ Ես գումար եմ կորցնում։ Ի՞նչ երաշխիքներ կամ լրացուցիչ առավելություններ եք առաջարկում ինձ, եթե ես համաձայնեմ այդ գումարին։',
    options: [
      {
        id: 'r2_a',
        text: 'Para su tranquilidad, puedo ofrecerle el pago de tres mensualidades por adelantado y un aval bancario. Además, me comprometo a asumir los pequeños gastos de mantenimiento diario.',
        translation: 'Ձեր հանգստության համար ես կարող եմ առաջարկել երեք ամսվա կանխավճար և բանկային երաշխիք։ Բացի այդ, ես պարտավորվում եմ հոգալ ամենօրյա սպասարկման փոքր ծախսերը։',
        points: 10,
        explanation: 'Փայլուն առաջարկ։ Իսպանիայում կանխավճարը (pago por adelantado) և բանկային երաշխիքը (aval bancario) լավագույն երաշխիքներն են տանտիրոջ համար, ինչը լիովին արդարացնում է գնի նվազեցումը։'
      },
      {
        id: 'r2_b',
        text: 'Yo pagaré todos los meses a tiempo, se lo juro, porque soy una persona serio.',
        translation: 'Ես ամեն ամիս ժամանակին կվճարեմ, երդվում եմ ձեզ, որովհետև ես լուրջ անձնավորություն եմ։',
        points: 3,
        explanation: '«Persona» բառը իգական սեռի է, ուստի պետք է լինի «persona seria» (այլ ոչ թե serio)։ Սեռի սխալը և երդումներ ուտելը (se lo juro) գործնականում անլուրջ տպավորություն են թողնում։'
      },
      {
        id: 'r2_c',
        text: 'No voy a hacer fiestas ruidosas y voy a limpiar el piso cada semana.',
        translation: 'Ես աղմկոտ խնջույքներ չեմ անի և ամեն շաբաթ կմաքրեմ բնակարանը։',
        points: 5,
        explanation: 'Թեև լավ խոստումներ են, բայց դրանք իրավական կամ ֆինանսական երաշխիքներ չեն, որոնք կստիպեին տանտիրոջը նվազեցնել գինը։'
      }
    ]
  },
  {
    id: 'r3',
    interlocutorText: 'Me parece una propuesta muy seria y formal. Si redactamos un contrato por un mínimo de dos años con estas condiciones, podríamos cerrar el trato hoy mismo. ¿Qué le parece?',
    interlocutorTranslation: 'Ինձ թվում է՝ դա շատ լուրջ և պաշտոնական առաջարկ է։ Եթե այս պայմաններով նվազագույնը երկու տարվա պայմանագիր կազմենք, կարող ենք այսօր ևեթ գործարքն ավարտել։ Ի՞նչ կասեք։',
    options: [
      {
        id: 'r3_a',
        text: 'Me parece excelente, señor Martínez. Si le viene bien, redactemos el borrador del acuerdo y procedamos a su firma esta misma tarde.',
        translation: 'Հիանալի է, պարոն Մարտինես։ Եթե ձեզ հարմար է, կազմենք համաձայնագրի նախագիծը (borrador) և անցնենք դրա ստորագրմանը հենց այսօր երեկոյան։',
        points: 10,
        explanation: 'Գերազանց ավարտ։ «Borrador del acuerdo» (համաձայնագրի նախագիծ) տերմինը և գործնական պատրաստակամությունը ցույց են տալիս ձեր բարձր պրոֆեսիոնալիզմը։'
      },
      {
        id: 'r3_b',
        text: 'Muy bien. Hagamos el contrato mañana por el mañana en su casa.',
        translation: 'Շատ լավ։ Կազմենք պայմանագիրը վաղը առավոտյան ձեր տանը։',
        points: 4,
        explanation: '«Առավոտյան» արտահայտությունը իսպաներենում «por la mañana» է (իգական սեռ)` այլ ոչ թե «por el mañana»։'
      },
      {
        id: 'r3_c',
        text: 'Vale, envíame un mensaje de WhatsApp cuando tengas el papel hecho y yo voy.',
        translation: 'Լավ, ինձ WhatsApp-ով հաղորդագրություն ուղարկիր, երբ թուղթը պատրաստ կլինի, և ես կգամ։',
        points: 5,
        explanation: '«Papel hecho» (արված թուղթ) արտահայտությունը չափազանց սիրողական է պայմանագրի համար, իսկ դիմելաձևի կտրուկ անցումը «tú»-ի (envíame) խախտում է նախկինում հաստատված պաշտոնական էթիկետը։'
      }
    ]
  },
  {
    id: 'r4',
    interlocutorText: 'Estupendo. Respecto a la fianza, la ley exige un mes de depósito, pero dada la rebaja, yo desearía solicitar dos meses de fianza adicional. ¿Qué opina?',
    interlocutorTranslation: 'Հիանալի է։ Ինչ վերաբերում է երաշխիքային ավանդին (fianza), օրենքը պահանջում է մեկ ամսվա վճար, բայց հաշվի առնելով զեղչը՝ ես կցանկանայի խնդրել երկու ամսվա հավելյալ ավանդ։ Ի՞նչ կասեք։',
    options: [
      {
        id: 'r4_a',
        text: 'Entiendo su postura, pero la Ley de Arrendamientos Urbanos limita la fianza a un mes para viviendas. Podríamos acordar un depósito en garantía de un mes extra, pero no dos.',
        translation: 'Հասկանում եմ ձեր դիրքորոշումը, բայց Քաղաքային վարձակալության օրենքը (LAU) սահմանափակում է ավանդը մեկ ամսով բնակելի տների համար։ Մենք կարող ենք համաձայնվել մեկ ամսվա հավելյալ երաշխիքային դեպոզիտի շուրջ, բայց ոչ երկու։',
        points: 10,
        explanation: 'Փայլուն պատասխան։ Ցույց է տալիս, որ դուք լավ գիտեք իսպանական օրենսդրությունը (LAU-ն թույլ է տալիս միայն 1 ամսվա պարտադիր fianza, բայց կողմերը կարող են պայմանավորվել հավելյալ depósito en garantía-ի շուրջ)։'
      },
      {
        id: 'r4_b',
        text: 'No voy a pagar nada de fianza porque el fianza es un robo de los propietarios.',
        translation: 'Ես ոչ մի ավանդ չեմ վճարելու, որովհետև ավանդը տանտերերի կողմից իրականացվող թալան է։',
        points: 3,
        explanation: '«Fianza» բառը իգական է («la fianza»), ուստի «el fianza» սխալ է։ Բացի այդ, նման կտրուկ և մեղադրական հայտարարությունը կխափանի բանակցությունները։'
      },
      {
        id: 'r4_c',
        text: 'Bueno, acepto todo lo que usted pida porque no quiero perder este piso.',
        translation: 'Դե լավ, ես համաձայն եմ այն ամենին, ինչ դուք կխնդրեք, որովհետև չեմ ուզում կորցնել այս բնակարանը։',
        points: 5,
        explanation: 'Ցույց է տալիս բանակցային դիրքերի լիակատար հանձնում և թուլություն, ինչի պատճառով ստիպված կլինեք ավելորդ ծախսեր անել։'
      }
    ]
  },
  {
    id: 'r5',
    interlocutorText: 'De acuerdo, un mes de fianza legal y un mes de garantía adicional me parece aceptable. En cuanto a los electrodomésticos, ¿está conforme con el estado actual de la cocina?',
    interlocutorTranslation: 'Լավ, մեկ ամսվա օրինական ավանդը և մեկ ամսվա հավելյալ երաշխիքը ինձ համար ընդունելի են։ Ինչ վերաբերում է կենցաղային տեխնիկային, համաձա՞յն եք խոհանոցի ներկայիս վիճակի հետ։',
    options: [
      {
        id: 'r5_a',
        text: 'La cocina está bien equipada, pero he notado que la lavadora es algo antigua. ¿Estaría dispuesto a sustituirla si presentara problemas de funcionamiento en el futuro?',
        translation: 'Խոհանոցը լավ կահավորված է, բայց նկատեցի, որ լվացքի մեքենան մի քիչ հին է։ Արդյո՞ք պատրաստ կլինեք փոխարինել այն, եթե ապագայում աշխատանքի հետ կապված խնդիրներ առաջանան։',
        points: 10,
        explanation: 'Շատ քաղաքավարի և կառուցողական։ Օգտագործված է «¿Estaría dispuesto a...?» (Պատրաստ կլինե՞ք արդյոք) պայմանական կառույցը և Subjuntivo («si presentara»)` անթերի քերականությամբ։'
      },
      {
        id: 'r5_b',
        text: 'No, todo la cocina es una basura vieja. Usted tiene que comprar aparatos nuevos ya.',
        translation: 'Ոչ, ամբողջ խոհանոցը հին աղբ է։ Դուք պետք է հենց հիմա նոր սարքեր գնեք։',
        points: 3,
        explanation: '«Cocina»-ն իգական է, ուստի «todo la cocina» սխալ է (պետք է լինի «toda la cocina»)։ Տոնը չափազանց կոպիտ է և վիրավորական։'
      },
      {
        id: 'r5_c',
        text: 'Sí, todo está perfecto, no necesito nada más.',
        translation: 'Այո, ամեն ինչ կատարյալ է, ինձ ուրիշ ոչինչ պետք չէ։',
        points: 5,
        explanation: 'Քերականորեն ճիշտ է, բայց եթե հին տեխնիկան փչանա, դուք կզրկվեք այն տանտիրոջ հաշվին փոխելու իրավունքից, եթե նախօրոք չպայմանավորվեք։'
      }
    ]
  },
  {
    id: 'r6',
    interlocutorText: 'Es justo. Si la lavadora se rompe por el uso normal, yo me haré cargo de su reparación o sustitución. Por cierto, ¿tiene pensado tener mascotas en el piso?',
    interlocutorTranslation: 'Արդարացի է։ Եթե լվացքի մեքենան փչանա նորմալ օգտագործման պատճառով, ես կհոգամ դրա վերանորոգման կամ փոխարինման ծախսերը։ Ի դեպ, մտադիր ե՞ք բնակարանում ընտանի կենդանիներ պահել։',
    options: [
      {
        id: 'r6_a',
        text: 'Tengo un gato muy tranquilo y educado. Me comprometo por contrato a reparar cualquier daño que pudiera ocasionar, ¿habría algún inconveniente?',
        translation: 'Ես շատ հանգիստ և դաստիարակված կատու ունեմ։ Պայմանագրով պարտավորվում եմ վերականգնել ցանկացած վնաս, որ նա կարող է պատճառել, արդյո՞ք դա խնդիր կլինի։',
        points: 10,
        explanation: 'Գերազանց բանակցային քայլ։ Պատասխանատվությունը պայմանագրով ստանձնելը (me comprometo por contrato) հանգստացնում է տանտիրոջը։'
      },
      {
        id: 'r6_b',
        text: 'Tengo tres perros grandes pero ellos nunca hacen nada malo porque son muy buenos.',
        translation: 'Ես երեք մեծ շուն ունեմ, բայց նրանք երբեք վատ բան չեն անում, որովհետև շատ բարի են։',
        points: 4,
        explanation: 'Երեք մեծ շուն ունենալը վարձով բնակարանում գրեթե միշտ մերժման պատճառ է հանդիսանում Իսպանիայում։'
      },
      {
        id: 'r6_c',
        text: 'No es asunto suyo si tengo animales o no, yo pago mi alquiler y ya está.',
        translation: 'Ձեր գործը չէ՝ ես կենդանիներ ունեմ թե ոչ, ես վճարում եմ վարձս և վերջ։',
        points: 3,
        explanation: 'Չափազանց կոպիտ պատասխան։ Իսպանիայում տանտերն իրավունք ունի պայմանագրով արգելել ընտանի կենդանիների առկայությունը։'
      }
    ]
  },
  {
    id: 'r7',
    interlocutorText: 'Bueno, si es solo un gato y se incluye esa cláusula de responsabilidad en el contrato, puedo aceptarlo. Hablemos de los suministros (agua, luz, gas). Deben estar a su nombre.',
    interlocutorTranslation: 'Դե լավ, եթե միայն կատու է և այդ պատասխանատվության կետը ներառվի պայմանագրում, ես կարող եմ համաձայնվել։ Խոսենք կոմունալ վճարումների մասին (ջուր, լույս, գազ)։ Դրանք պետք է լինեն ձեր անունով։',
    options: [
      {
        id: 'r7_a',
        text: 'De acuerdo. Realizaremos el cambio de titularidad de los suministros al firmar el contrato. ¿Podría facilitarme las últimas facturas para hacer la gestión?',
        translation: 'Համաձայն եմ։ Պայմանագիրը ստորագրելիս կկատարենք կոմունալների անվանափոխությունը։ Կարո՞ղ եք տրամադրել վերջին հաշիվները՝ գործընթացն իրականացնելու համար։',
        points: 10,
        explanation: 'Իդեալական է։ «Cambio de titularidad» (անվանափոխություն/սեփականատիրոջ փոփոխություն) և «gestión» (գործընթաց) ճիշտ տերմիններն են կոմունալների համար։'
      },
      {
        id: 'r7_b',
        text: 'No quiero poner los papeles a mi nombre porque es muy difícil y no hablo bien español.',
        translation: 'Չեմ ուզում թղթերը իմ անունով դնել, որովհետև դա շատ դժվար է և ես լավ իսպաներեն չեմ խոսում։',
        points: 4,
        explanation: 'Ցույց է տալիս անօգնականություն և դժվարություններից խուսափելու միտում, ինչը տանտիրոջ մոտ անվստահություն կառաջացնի։'
      },
      {
        id: 'r7_c',
        text: 'Pague usted las facturas y luego yo le doy el dinero en mano cada mes.',
        translation: 'Դուք վճարեք հաշիվները, իսկ հետո ես ամեն ամիս ձեզ կանխիկ կտամ գումարը ձեռքով։',
        points: 5,
        explanation: 'Քերականորեն ճիշտ է, բայց տանտերերը սովորաբար խուսափում են նման տարբերակից, քանի որ այն հավելյալ հոգսեր է ստեղծում իրենց համար։'
      }
    ]
  },
  {
    id: 'r8',
    interlocutorText: 'Por supuesto, le enviaré las facturas por correo electrónico esta tarde. En Valencia hace mucho calor en verano. El piso no tiene aire acondicionado, ¿piensa instalar uno?',
    interlocutorTranslation: 'Իհարկե, ես այսօր կեսօրից հետո հաշիվները կուղարկեմ ձեզ էլեկտրոնային փոստով։ Վալենսիայում ամռանը շատ շոգ է լինում։ Բնակարանը չունի օդորակիչ, մտադիր ե՞ք տեղադրել։',
    options: [
      {
        id: 'r8_a',
        text: 'Dado el clima de Valencia, considero que el aire acondicionado es indispensable. ¿Estaría dispuesto a asumir la mitad del coste de instalación si yo compro el aparato?',
        translation: 'Հաշվի առնելով Վալենսիայի կլիման՝ կարծում եմ, որ օդորակիչն անփոխարինելի է։ Պատրա՞ստ կլինեք ստանձնել տեղադրման ծախսերի կեսը, եթե սարքը ես գնեմ։',
        points: 10,
        explanation: 'Գերազանց առաջարկ։ Ծախսերի կիսումը (asumir la mitad del coste) շատ տարածված և արդարացի բանակցային լուծում է Իսպանիայում բնակարանի բարելավման համար։'
      },
      {
        id: 'r8_b',
        text: 'Usted tiene que instalar el aire gratis porque yo no puedo vivir en un horno caliente.',
        translation: 'Դուք պետք է օդորակիչը անվճար տեղադրեք, որովհետև ես չեմ կարող ապրել տաք վառարանի մեջ։',
        points: 3,
        explanation: '«Horno caliente» (տաք վառարան) համեմատությունը և հրամայական տոնը («tiene que») չափազանց կոպիտ են և կարող են վանել տանտիրոջը։'
      },
      {
        id: 'r8_c',
        text: 'No me importa el calor, yo puedo abrir las ventanas por la noche y ya está.',
        translation: 'Ինձ շոգը չի հետաքրքրում, ես կարող եմ գիշերը պատուհանները բացել և վերջ։',
        points: 5,
        explanation: 'Վալենսիայի օգոստոսյան շոգին պատուհաններ բացելը չի փրկի խոնավությունից և շոգից։ Պատասխանը քերականորեն ճիշտ է, բայց պրակտիկ չէ։'
      }
    ]
  },
  {
    id: 'r9',
    interlocutorText: 'Me parece una propuesta muy justa. Si usted compra el aparato, yo pagaré la instalación por el técnico autorizado. ¿Qué opina sobre los gastos de comunidad y el IBI?',
    interlocutorTranslation: 'Ինձ թվում է՝ շատ արդար առաջարկ է։ Եթե դուք գնեք սարքը, ես կվճարեմ լիցենզավորված տեխնիկի կողմից տեղադրման համար։ Ի՞նչ կասեք համատիրության ծախսերի (gastos de comunidad) և գույքահարկի (IBI) մասին։',
    options: [
      {
        id: 'r9_a',
        text: 'Lo habitual es que el propietario asuma los gastos de comunidad y el IBI, y que estos queden reflejados como incluidos en la renta mensual del contrato.',
        translation: 'Սովորաբար սեփականատերն է ստանձնում համատիրության ծախսերը և գույքահարկը (IBI), և դրանք պետք է արտացոլվեն որպես ներառված պայմանագրի ամսական վարձավճարի մեջ։',
        points: 10,
        explanation: 'Կատարյալ։ Իսպանիայում ստանդարտ պրակտիկա է, որ տանտերը վճարում է համատիրության ծախսերը (comunidad) և գույքահարկը (IBI)։ Դուք ճիշտ կերպով պաշտպանում եք ձեր շահերը։'
      },
      {
        id: 'r9_b',
        text: 'Yo no sé qué es el IBI, pero yo no voy a pagar ningún impuesto de su casa de usted.',
        translation: 'Ես չգիտեմ ինչ է IBI-ն, բայց ես չեմ պատրաստվում վճարել ձեր տան ոչ մի հարկ։',
        points: 4,
        explanation: '«Su casa de usted» արտահայտությունը չափազանց ծանրաբեռնված է և քերականորեն տգեղ (բավական է ասել «su casa»): Տոնը նույնպես ագրեսիվ է։'
      },
      {
        id: 'r9_c',
        text: 'Si usted quiere, yo puedo pagarlos todos para que usted no tenga problemas de dinero.',
        translation: 'Եթե ցանկանում եք, ես կարող եմ բոլորը վճարել, որպեսզի դուք փողի հետ կապված խնդիրներ չունենաք։',
        points: 4,
        explanation: 'Անհարկի մեծահոգություն, որը ձեզ վրա տարեկան հարյուրավոր եվրոների լրացուցիչ ծախս կբերի առանց որևէ պատճառի։'
      }
    ]
  },
  {
    id: 'r10',
    interlocutorText: 'De acuerdo, yo asumiré la comunidad y el IBI, tal como marca la costumbre. ¿Desea realizar alguna modificación estética en la vivienda, como pintar?',
    interlocutorTranslation: 'Լավ, ես կստանձնեմ համատիրության և գույքահարկի (IBI) ծախսերը, ինչպես ընդունված է։ Ցանկանո՞ւմ եք բնակարանում որևէ էսթետիկ փոփոխություն կատարել, օրինակ՝ ներկել։',
    options: [
      {
        id: 'r10_a',
        text: 'Me gustaría pintar el salón de un tono neutro más claro. Me comprometo a devolver las paredes a su color blanco original al finalizar el arrendamiento si así lo prefiere.',
        translation: 'Կցանկանայի հյուրասենյակը ներկել ավելի բաց չեզոք երանգով։ Պարտավորվում եմ վարձակալության ավարտին պատերը վերադարձնել իրենց սկզբնական սպիտակ գույնին, եթե այդպես նախընտրեք։',
        points: 10,
        explanation: 'Իդեալական պատասխան։ «Devolver las paredes a su color original» (պատերը վերադարձնել իրենց սկզբնական գույնին) պարտավորությունը հանգստացնում է տանտիրոջը և իրավական երաշխիք է հանդիսանում։'
      },
      {
        id: 'r10_b',
        text: 'Sí, las paredes son muy feas y oscuras. Yo voy a pintar todo de color rojo y negro porque me gusta.',
        translation: 'Այո, պատերը շատ տգեղ են ու մուգ։ Ես պատրաստվում եմ ամեն ինչ ներկել կարմիր ու սև գույնով, որովհետև ինձ դուր է գալիս։',
        points: 3,
        explanation: '«Paredes» բառը իգական է, ուստի «feas y oscuras» համաձայնեցումը ճիշտ է, բայց բնակարանը կարմիր ու սև ներկելու միակողմանի որոշումը սարսափելի տպավորություն կթողնի տանտիրոջ վրա։'
      },
      {
        id: 'r10_c',
        text: 'No, no me importa el color, yo puedo vivir así aunque las paredes estén sucias.',
        translation: 'Ոչ, ինձ գույնը չի հետաքրքրում, ես կարող եմ ապրել այսպես, նույնիսկ եթե պատերը կեղտոտ լինեն։',
        points: 5,
        explanation: 'Քերականորեն ճիշտ է, բայց ցույց է տալիս խնամքի և հիգիենայի նկատմամբ անտարբերություն, ինչը տանտիրոջը կարող է մտահոգել։'
      }
    ]
  },
  {
    id: 'r11',
    interlocutorText: 'Bien, acepto que pinte el salón siempre que al salir lo deje en blanco. Respecto al seguro de hogar, ¿cómo procederemos con la póliza?',
    interlocutorTranslation: 'Լավ, համաձայն եմ, որ ներկեք հյուրասենյակը, պայմանով, որ հեռանալիս այն սպիտակ թողնեք։ Ինչ վերաբերում է տան ապահովագրությանը (seguro de hogar), ինչպե՞ս կվարվենք ապահովագրության հետ։',
    options: [
      {
        id: 'r11_a',
        text: 'Yo contrataré un seguro de responsabilidad civil para el inquilino que cubra el contenido, mientras que usted, como propietario, mantendrá el seguro del continente.',
        translation: 'Ես կձևակերպեմ վարձակալի քաղաքացիական պատասխանատվության ապահովագրություն, որը կծածկի տան պարունակությունը (contenido), իսկ դուք, որպես սեփականատեր, կպահպանեք բնակարանի կառուցվածքի (continente) ապահովագրությունը։',
        points: 10,
        explanation: 'Հիանալի է։ Իսպաներենում «continente» (կառուցվածք/շենք) և «contenido» (ներքին գույք/պարունակություն) ապահովագրության հստակ տարանջատումը ցույց է տալիս բարձր իրավագիտություն։'
      },
      {
        id: 'r11_b',
        text: 'Yo no voy a pagar ningún seguro porque los seguros son una estafa de los bancos.',
        translation: 'Ես ոչ մի ապահովագրություն չեմ վճարելու, որովհետև ապահովագրությունները բանկերի կողմից իրականացվող խաբեություն են։',
        points: 3,
        explanation: 'Չափազանց կոպիտ և կասկածամիտ պատասխան է, որը վնասում է ձեր՝ որպես լուրջ վարձակալի իմիջին։'
      },
      {
        id: 'r11_c',
        text: 'Pague usted el seguro completo y yo le doy diez euros más cada mes para compensar.',
        translation: 'Դուք վճարեք ամբողջ ապահովագրությունը, իսկ ես ամեն ամիս ձեզ տասը եվրո ավելի կտամ փոխհատուցելու համար։',
        points: 5,
        explanation: 'Քերականորեն ճիշտ է, բայց ոչ պրակտիկ։ Վարձակալի պատասխանատվության ապահովագրությունը (responsabilidad civil) պետք է լինի հենց վարձակալի անունով։'
      }
    ]
  },
  {
    id: 'r12',
    interlocutorText: 'Me parece una división muy correcta del seguro. Hablemos de la duración del contrato. Deseo un compromiso mínimo de un año. ¿Está de acuerdo?',
    interlocutorTranslation: 'Ինձ թվում է ապահովագրության շատ ճիշտ բաժանում է։ Խոսենք պայմանագրի ժամկետի մասին։ Ես ցանկանում եմ նվազագույնը մեկ տարվա պարտավորություն։ Համաձա՞յն եք։',
    options: [
      {
        id: 'r12_a',
        text: 'De acuerdo. La ley LAU establece que tras los primeros seis meses el inquilino puede desistir del contrato, pero mi intención es permanecer al menos un año o más.',
        translation: 'Համաձայն եմ։ Օրենքը (LAU) սահմանում է, որ առաջին վեց ամսից հետո վարձակալը կարող է հրաժարվել պայմանագրից, բայց իմ մտադրությունն է մնալ առնվազն մեկ տարի կամ ավելի։',
        points: 10,
        explanation: 'Փայլուն պատասխան։ Դուք ցույց եք տալիս, որ գիտեք ձեր իրավունքները (վարձակալը իրավունք ունի հեռանալ 6 ամիս անց` «desistir del contrato»), բայց միևնույն ժամանակ հանգստացնում եք տանտիրոջը ձեր երկարաժամկետ պլաններով։'
      },
      {
        id: 'r12_b',
        text: 'No sé cuánto tiempo voy a estar, quizás me vaya el próximo mes si me aburro de Valencia.',
        translation: 'Չգիտեմ որքան ժամանակ կմնամ, գուցե հաջորդ ամիս հեռանամ, եթե Վալենսիայից ձանձրանամ։',
        points: 4,
        explanation: '«Semana» կամ «mes» բառերի դեպքում «próximo» սխալ է (պետք է լինի «el próximo mes» - սա ճիշտ է, բայց անկայունության մասին հայտարարությունը կվախեցնի տանտիրոջը)։'
      },
      {
        id: 'r12_c',
        text: 'Acepto firmar por diez años sin poder salir nunca de la casa para su tranquilidad.',
        translation: 'Համաձայն եմ ստորագրել տասը տարով՝ առանց երբևէ տանից դուրս գալու իրավունքի՝ ձեր հանգստության համար։',
        points: 3,
        explanation: 'Չափազանց ծայրահեղական և անիրականանալի խոստում է, որը գործնականում անլուրջ տպավորություն է թողնում։'
      }
    ]
  },
  {
    id: 'r13',
    interlocutorText: 'Bien, redactaremos el contrato acorde a la LAU. Respecto al inventario de muebles y enseres, ¿cuándo le vendría bien realizar la revisión conjunta?',
    interlocutorTranslation: 'Լավ, պայմանագիրը կկազմենք LAU օրենքի համաձայն։ Ինչ վերաբերում է կահույքի և պարագաների գույքագրմանը, ե՞րբ ձեզ հարմար կլինի կատարել համատեղ ստուգումը։',
    options: [
      {
        id: 'r13_a',
        text: 'Podríamos hacerlo mañana por la tarde. Adjuntaremos fotografías del estado actual como anexo al contrato para evitar malentendidos en el futuro.',
        translation: 'Մենք կարող ենք դա անել վաղը կեսօրից հետո։ Որպես պայմանագրի հավելված (anexo) կկցենք ներկայիս վիճակի լուսանկարները՝ ապագայում թյուրիմացություններից խուսափելու համար։',
        points: 10,
        explanation: 'Իդեալական մոտեցում։ Լուսանկարները որպես հավելված կցելը (anexo al contrato) լավագույն պրակտիկան է Իսպանիայում ավանդը (fianza) ամբողջությամբ հետ ստանալու համար։'
      },
      {
        id: 'r13_b',
        text: 'No hace falta revisar nada, yo confío en usted y usted tiene que confiar en mí también.',
        translation: 'Կարիք չկա ոչինչ ստուգելու, ես վստահում եմ ձեզ, և դուք նույնպես պետք է վստահեք ինձ։',
        points: 4,
        explanation: 'Վարձակալության մեջ միայն բանավոր վստահության վրա հիմնվելը հաճախ հանգեցնում է լուրջ դատական կամ ֆինանսական կոնֆլիկտների։'
      },
      {
        id: 'r13_c',
        text: 'Hagamos la revisión el domingo a las doce de la noche porque estoy muy ocupado.',
        translation: 'Ստուգումն անենք կիրակի կեսգիշերին, որովհետև ես շատ զբաղված եմ։',
        points: 3,
        explanation: 'Կիրակի կեսգիշերին (doce de la noche) հանդիպում նշանակելը խախտում է գործնական էթիկետի բոլոր սահմանները։'
      }
    ]
  },
  {
    id: 'r14',
    interlocutorText: 'Me parece una idea excelente adjuntar fotos para evitar problemas. En cuanto al pago mensual, prefiero que se realice por transferencia bancaria directa entre el 1 y el 5 de cada mes. ¿Hay algún problema?',
    interlocutorTranslation: 'Լուսանկարներ կցելու գաղափարը հրաշալի է խնդիրներից խուսափելու համար։ Ինչ վերաբերում է ամսական վճարմանը, ես նախընտրում եմ, որ այն կատարվի ուղղակի բանկային փոխանցմամբ յուրաքանչյուր ամսվա 1-ից 5-ն ընկած ժամանակահատվածում։ Խնդիր կա՞։',
    options: [
      {
        id: 'r14_a',
        text: 'Ninguno. Es el método más seguro y transparente para ambas partes. Configuraré una transferencia periódica automática para su comodidad.',
        translation: 'Ոչ մի։ Դա ամենաապահով և թափանցիկ մեթոդն է երկու կողմերի համար էլ։ Ձեր հարմարության համար ես կկարգավորեմ ավտոմատ պարբերական փոխանցում։',
        points: 10,
        explanation: 'Կատարյալ է։ «Transferencia periódica automática» (ավտոմատ պարբերական փոխանցում) արտահայտությունը ցույց է տալիս, որ դուք ֆինանսապես կայուն և կազմակերպված վարձակալ եք։'
      },
      {
        id: 'r14_b',
        text: 'Prefiero pagar en efectivo con billetes grandes en mano para que no haya registros del banco.',
        translation: 'Ես նախընտրում եմ վճարել կանխիկ՝ ձեռքով խոշոր թղթադրամներով, որպեսզի բանկային հետքեր չմնան։',
        points: 3,
        explanation: 'Իսպանիայում կանխիկով վճարելը և բանկային գրանցումներից խուսափելը հաճախ կապվում է հարկային խարդախությունների հետ և անլուրջ տպավորություն է թողնում։'
      },
      {
        id: 'r14_c',
        text: 'Yo pagaré cuando tenga dinero, a veces el día diez y a veces el día veinte.',
        translation: 'Ես կվճարեմ, երբ փող ունենամ, երբեմն՝ տասին, երբեմն՝ քսանին։',
        points: 4,
        explanation: 'Վճարման անկայուն ժամանակացույց առաջարկելը գրեթե միշտ հանգեցնում է վարձակալության մերժմանը։'
      }
    ]
  },
  {
    id: 'r15',
    interlocutorText: 'Estupendo, la transferencia periódica es perfecta. El edificio dispone de una terraza comunitaria en la azotea que se puede usar para tender la ropa. ¿Tiene alguna duda al respecto?',
    interlocutorTranslation: 'Հիանալի է, պարբերական փոխանցումը կատարյալ է։ Շենքն ունի ընդհանուր տանիք-պատշգամբ (azotea), որը կարող է օգտագործվել լվացքը չորացնելու համար։ Այս առնչությամբ հարցեր ունե՞ք։',
    options: [
      {
        id: 'r15_a',
        text: '¿Existe algún horario específico establecido por la comunidad de vecinos para el uso de la azotea?',
        translation: 'Արդյո՞ք հարևանների համատիրության կողմից սահմանված որևէ հատուկ ժամանակացույց կա տանիքի օգտագործման համար։',
        points: 10,
        explanation: 'Շատ տեղին հարց է։ Իսպանական համատիրություններում (comunidad de vecinos) կան խիստ ներքին կանոններ (normas de convivencia)։'
      },
      {
        id: 'r15_b',
        text: '¿Puedo hacer barbacoas con música muy fuerte con mis amigos en el azotea cada sábado?',
        translation: 'Կարո՞ղ եմ ամեն շաբաթ ընկերներիս հետ տանիքում բարբեքյու անել և շատ բարձր երաժշտություն միացնել։',
        points: 3,
        explanation: '«Azotea»-ն իգական է («la azotea»), ուստի «en el azotea» սխալ է։ Բացի այդ, ընդհանուր տանիքում աղմկոտ հավաքույթներ անելու մտադրությունը անմիջապես կվախեցնի տանտիրոջը։'
      },
      {
        id: 'r15_c',
        text: 'No me importa la terraza, yo seco mi ropa húmeda dentro de las habitaciones.',
        translation: 'Ինձ տանիքը չի հետաքրքրում, ես թաց լվացքս չորացնում եմ սենյակների ներսում։',
        points: 5,
        explanation: 'Սենյակների ներսում լվացք չորացնելը Վալենսիայի բարձր խոնավության պայմաններում կարող է բերել պատերի բորբոսի (moho) առաջացմանը, ինչից տանտերերը շատ են վախենում։'
      }
    ]
  },
  {
    id: 'r16',
    interlocutorText: 'Sí, hay normas de silencio a partir de las diez de la noche. Me alegra que pregunte. Otra cosa: ¿desea usted que dejemos contratado el servicio de internet o prefiere buscar su propio proveedor?',
    interlocutorTranslation: 'Այո, երեկոյան ժամը տասից հետո լռության կանոններ կան։ Ուրախ եմ, որ հարցնում եք։ Մեկ այլ հարց. ցանկանո՞ւմ եք, որ մենք թողնենք ակտիվ ինտերնետային ծառայությունը, թե՞ նախընտրում եք գտնել ձեր սեփական մատակարարին։',
    options: [
      {
        id: 'r16_a',
        text: 'Dado que trabajo en remoto, requiero una conexión de fibra óptica de alta velocidad y muy estable. Si el proveedor actual ofrece una buena tarifa, mantendría la línea.',
        translation: 'Քանի որ ես հեռավար եմ աշխատում, ինձ անհրաժեշտ է բարձր արագության և շատ կայուն օպտիկամանրաթելային (fibra óptica) կապ։ Եթե ներկայիս մատակարարն առաջարկում է լավ սակագին, ես կպահպանեի գիծը։',
        points: 10,
        explanation: 'Գերազանց պատասխան։ «Fibra óptica de alta velocidad» (բարձր արագության օպտիկամանրաթելային կապ) ճիշտ տեխնիկական արտահայտությունն է Իսպանիայում։'
      },
      {
        id: 'r16_b',
        text: 'No quiero internet porque yo no usa computadoras y me parece una pérdida de dinero.',
        translation: 'Ինտերնետ չեմ ուզում, որովհետև ես համակարգիչներ չեմ օգտագործում և դա ինձ թվում է փողի կորուստ։',
        points: 4,
        explanation: '«Usa» սխալ է (պետք է լինի «no uso» - առաջին դեմք)։ Ժամանակակից աշխարհում առանց ինտերնետի ապրելու հայտարարությունը մի փոքր տարօրինակ է հնչում։'
      },
      {
        id: 'r16_c',
        text: 'Deje usted el internet gratis para mí, por favor, ya que pago una renta muy alta.',
        translation: 'Խնդրում եմ, ինձ համար անվճար թողեք ինտերնետը, քանի որ ես շատ բարձր վարձ եմ վճարում։',
        points: 5,
        explanation: 'Քերականորեն ճիշտ է, բայց տանտիրոջից անվճար ինտերնետ պահանջելը զեղչված վարձավճարի պայմաններում չափազանցություն է։'
      }
    ]
  },
  {
    id: 'r17',
    interlocutorText: 'El proveedor actual es Movistar y ofrece 600 megas de fibra óptica por 30 euros al mes. Si le parece bien, podemos mantener la línea y yo le pasaré el cargo mensual de la factura.',
    interlocutorTranslation: 'Ներկայիս մատակարարը Movistar-ն է և առաջարկում է 600 մեգաբիթ օպտիկամանրաթելային կապ ամսական 30 եվրոյով։ Եթե ձեզ հարմար է, կարող ենք պահպանել գիծը, և ես ամեն ամիս ձեզ կփոխանցեմ հաշվի վճարը։',
    options: [
      {
        id: 'r17_a',
        text: 'Me parece una tarifa muy competitiva y adecuada. Acepto mantener la línea bajo esas condiciones y realizar el reembolso mensual junto con la renta.',
        translation: 'Ինձ թվում է շատ մրցունակ և համապատասխան սակագին է։ Համաձայն եմ պահպանել գիծը այդ պայմաններով և ամսական փոխհատուցումը կատարել վարձավճարի հետ միասին։',
        points: 10,
        explanation: 'Կատարյալ է։ «Tarifa competitiva» (մրցունակ սակագին) և «reembolso mensual» (ամսական փոխհատուցում/վերադարձ) բառերը շատ գրագետ են։'
      },
      {
        id: 'r17_b',
        text: 'Es una tarifa muy caro, Movistar es un estafador. Quiero buscar una línea de diez euros.',
        translation: 'Շատ թանկ սակագին է, Movistar-ը խաբեբա է։ Ուզում եմ տասը եվրոյանոց գիծ գտնել։',
        points: 4,
        explanation: '«Tarifa» բառը իգական է, ուստի պետք է լինի «muy cara» (այլ ոչ թե caro)։ Մովիստարին «խաբեբա» անվանելը չափազանց ոչ պրոֆեսիոնալ է հնչում։'
      },
      {
        id: 'r17_c',
        text: 'Vale, haga lo que quiera con el internet, yo solo quiero usarlo gratis.',
        translation: 'Լավ, ինչ ուզում եք արեք ինտերնետի հետ, ես ուղղակի ուզում եմ այն անվճար օգտագործել։',
        points: 5,
        explanation: 'Անվճար ստանալու համառ պահանջը կարող է ձանձրացնել տանտիրոջը և փչացնել հարաբերությունները։'
      }
    ]
  },
  {
    id: 'r18',
    interlocutorText: 'Perfecto, entonces se mantendrá la línea y se sumará a la transferencia mensual. Otra pregunta importante: ¿quién se encargará de realizar las pequeñas reparaciones cotidianas en el piso?',
    interlocutorTranslation: 'Հիանալի է, ուրեմն գիծը կպահպանվի և կավելանա ամսական փոխանցմանը։ Մեկ այլ կարևոր հարց. ո՞վ է զբաղվելու բնակարանի ամենօրյա փոքր վերանորոգումներով։',
    options: [
      {
        id: 'r18_a',
        text: 'Según la LAU, las pequeñas reparaciones por el desgaste diario corren a cargo del inquilino, mientras que las reparaciones estructurales y de habitabilidad corresponden al propietario.',
        translation: 'Ըստ LAU օրենքի՝ ամենօրյա մաշվածությունից առաջացած փոքր վերանորոգումները կատարվում են վարձակալի հաշվին, իսկ կառուցվածքային և բնակելիության պահպանման վերանորոգումները պատկանում են սեփականատիրոջը։',
        points: 10,
        explanation: 'Բացարձակապես կատարյալ պատասխան, որը հստակ արտահայտում է իսպանական օրենսդրության սահմանները (desgaste diario vs habitabilidad)։'
      },
      {
        id: 'r18_b',
        text: 'Usted tiene que venir a mi casa a cambiar cada bombilla que se rompe porque yo pago mucho.',
        translation: 'Դուք պետք է գաք իմ տուն՝ փոխելու ամեն փչացած լամպ, որովհետև ես շատ եմ վճարում։',
        points: 3,
        explanation: 'Լամպերը փոխելու համար տանտիրոջը կանչելը վարձակալի կողմից անհեթեթ պահանջ է և ցույց է տալիս կենցաղային անօգնականություն։'
      },
      {
        id: 'r18_c',
        text: 'Yo voy a reparar todo, incluso si se rompe la pared o el techo de la casa.',
        translation: 'Ես ամեն ինչ կվերանորոգեմ, նույնիսկ եթե տան պատը կամ առաստաղը փլվի։',
        points: 5,
        explanation: 'Ստանձնել կառուցվածքային խոշոր վերանորոգումների ծախսերը ֆինանսապես անխոհեմ քայլ է վարձակալի համար։'
      }
    ]
  },
  {
    id: 'r19',
    interlocutorText: 'Excelente matiz legal. Me alegra tratar con un inquilino tan bien informado y responsable. Creo que tenemos todos los puntos claros. ¿Le parece bien si nos vemos mañana para la firma?',
    interlocutorTranslation: 'Գերազանց իրավական նրբություն էր։ Ուրախ եմ գործ ունենալ այսքան լավ տեղեկացված և պատասխանատու վարձակալի հետ։ Կարծում եմ՝ բոլոր կետերը պարզ են։ Ձեզ հարմար կլինի՞ հանդիպել վաղը ստորագրման համար։',
    options: [
      {
        id: 'r19_a',
        text: 'Me parece perfecto, señor Martínez. Si le viene bien, quedamos a las cinco de la tarde en el piso para revisar el inventario, firmar el contrato y recibir las llaves.',
        translation: 'Ինձ թվում է կատարյալ է, պարոն Մարտինես։ Եթե ձեզ հարմար է, հանդիպենք երեկոյան ժամը հնգին բնակարանում՝ գույքացուցակը ստուգելու, պայմանագիրը ստորագրելու և բանալիները ստանալու համար։',
        points: 10,
        explanation: 'Կատարյալ պատասխան։ Հստակ է, կազմակերպված, պահպանում է պաշտոնական և հարգալից դիմելաձևը («señor Martínez», «quedamos a las cinco»)։'
      },
      {
        id: 'r19_b',
        text: 'Sí, nos vemos mañana por el tarde a cualquier hora que tú quieras, me da igual.',
        translation: 'Այո, կհանդիպենք վաղը կեսօրից հետո ցանկացած ժամի, որ դու ուզում ես, ինձ համար մեկ է։',
        points: 4,
        explanation: '«Առավոտյան/կեսօրից հետո» արտահայտությունը իսպաներենում «por la tarde» է (իգական)` այլ ոչ թե «por el tarde»։ Բացի այդ, «tú»-ի անցնելը խախտում է հարգալից ոճը։'
      },
      {
        id: 'r19_c',
        text: 'No puedo mañana, estoy muy cansado. Mejor firmamos la próxima semana o el próximo mes.',
        translation: 'Վաղը չեմ կարող, շատ հոգնած եմ։ Ավելի լավ է ստորագրենք հաջորդ շաբաթ կամ հաջորդ ամիս։',
        points: 5,
        explanation: 'Գործարքի ստորագրումը այդքան երկար հետաձգելը կարող է ստիպել տանտիրոջը բնակարանը հանձնել այլ հետաքրքրված անձանց։'
      }
    ]
  },
  {
    id: 'r20',
    interlocutorText: 'Estupendo. Ya he redactado el borrador con nuestras condiciones. Aquí tiene las llaves de su nuevo hogar en Valencia. Espero que disfrute mucho de su estancia aquí.',
    interlocutorTranslation: 'Հիանալի է։ Ես արդեն կազմել եմ նախագիծը մեր պայմաններով։ Ահա ձեր նոր տան բանալիները Վալենսիայում։ Հուսով եմ, որ մեծ հաճույքով կանցկացնեք ձեր ժամանակն այստեղ։',
    options: [
      {
        id: 'r20_a',
        text: 'Le agradezco sinceramente su confianza y su excelente disposición durante toda la negociación. Estoy seguro de que seré un inquilino ejemplar. ¡Muchísimas gracias!',
        translation: 'Անկեղծորեն շնորհակալ եմ ձեր վստահության և ողջ բանակցությունների ընթացքում ցուցաբերած գերազանց վերաբերմունքի համար։ Վստահ եմ, որ կլինեմ օրինակելի վարձակալ։ Շատ շնորհակալություն։',
        points: 10,
        explanation: 'Կատարյալ ավարտ։ «Inquilino ejemplar» (օրինակելի վարձակալ) և «excelente disposición» (գերազանց վերաբերմունք/տրամադրվածություն) արտահայտությունները լավագույն տպավորությունն են թողնում տանտիրոջ վրա։'
      },
      {
        id: 'r20_b',
        text: 'Gracias por las llaves. Espero que este casa no tenga fantasmas ni ratas.',
        translation: 'Շնորհակալություն բանալիների համար։ Հուսով եմ՝ այս տանը ուրվականներ ու առնետներ չկան։',
        points: 3,
        explanation: '«Casa» բառը իգական սեռի է, ուստի պետք է լինի «esta casa» (այլ ոչ թե este)։ Հրաժեշտի պահին ուրվականների ու առնետների մասին խոսելը չափազանց տարօրինակ է և տհաճ։'
      },
      {
        id: 'r20_c',
        text: 'Vale, adiós. Si hay algún problema le llamaré a cualquier hora del día y de la noche.',
        translation: 'Լավ, հաջողություն։ Եթե որևէ խնդիր լինի, ձեզ կզանգահարեմ օրվա և գիշերվա ցանկացած ժամի։',
        points: 5,
        explanation: 'Գիշերները զանգելու սպառնալիքը կարող է անմիջապես փչացնել տանտիրոջ հանգստությունը։ Պետք է հարգել անձնական սահմանները։'
      }
    ]
  }
];
