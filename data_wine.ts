import { InteractiveGameStep } from './data_interactive_games';

export const WINE_STEPS: InteractiveGameStep[] = [
  {
    id: 'w1',
    interlocutorText: 'Sirva usted este tinto Reserva de nuestra cosecha privada. Observe detenidamente el color contra la luz y dígame, ¿qué destaca de su fase visual?',
    interlocutorTranslation: 'Լցրե՛ք մեր մասնավոր բերքի այս կարմիր Reserva գինին։ Ուշադիր դիտեք գույնը լույսի տակ և ասացեք ինձ, ի՞նչն է առանձնանում դրա տեսողական փուլում։',
    options: [
      {
        id: 'w1_a',
        text: 'Presenta un color rubí profundo con reflejos teja, y se aprecia una lágrima densa que denota una excelente estructura y graduación.',
        translation: 'Այն ունի խորը սուտակագույն (rubí) երանգ՝ կղմինդրագույն արտացոլումներով, և նկատվում է խիտ «արցունք» (գինու կաթիլները բաժակի պատերին), ինչը վկայում է գերազանց կառուցվածքի և թնդության մասին։',
        points: 10,
        explanation: 'Հրաշալի է։ Դուք խոսում եք ինչպես իսկական սոմելյե։ Գինու ոլորտի տերմինները (lágrima densa, reflejos teja) օգտագործված են բացարձակապես տեղին։'
      },
      {
        id: 'w1_b',
        text: 'El color es muy hermosa y roja. Me gusta mirar la copa porque brilla.',
        translation: 'Գույնը շատ գեղեցիկ է և կարմիր։ Ինձ դուր է գալիս նայել բաժակին, որովհետև այն փայլում է։',
        points: 3,
        explanation: '«Color» բառը իսպաներենում արական սեռի է («el color»)։ Ուստի պետք է լինի «muy hermoso y rojo» (այլ ոչ թե hermosa, roja)։'
      },
      {
        id: 'w1_c',
        text: 'Es un vino tinto normal, de color bastante oscuro.',
        translation: 'Սա սովորական կարմիր գինի է, բավականին մուգ գույնով։',
        points: 5,
        explanation: 'Շատ պարզունակ է և զուրկ էսթետիկայից։ Գինու համտեսի ժամանակ նման արտահայտությունը ցույց է տալիս հետաքրքրության բացակայություն։'
      }
    ]
  },
  {
    id: 'w2',
    interlocutorText: 'Excelente observación. Ahora, acerquemos la copa a la nariz sin agitarla, y luego déle un suave giro. ¿Qué matices aromáticos percibe en su nariz?',
    interlocutorTranslation: 'Գերազանց դիտարկում։ Այժմ բաժակը մոտեցրեք քթին առանց պտտելու, իսկ հետո թեթևակի պտտեք։ Ի՞նչ բուրմունքային նրբերանգներ եք զգում։',
    options: [
      {
        id: 'w2_a',
        text: 'En copa parada destaca la fruta negra madura. Al oxigenarlo, surgen notas especiadas de vainilla, cacao y un sutil fondo de cuero y roble tostado.',
        translation: 'Հանգիստ բաժակում առանձնանում է հասած սև մրգի բույրը։ Թթվածնով հարստացնելիս (պտտելիս) ի հայտ են գալիս վանիլի, կակաոյի համեմունքային նոտաներ և կաշվի ու տապակած կաղնու նուրբ ենթատոն։',
        points: 10,
        explanation: 'Ֆանտաստիկ պատասխան։ «Copa parada» (անշարժ բաժակ) և «oxigenar» (թթվածնով հարստացնել) տերմինների ճիշտ կիրառումը ցույց է տալիս ձեր բարձր որակավորումը։'
      },
      {
        id: 'w2_b',
        text: 'Huele muy fuerte a madera de roble y también un poco a chocolate de cocina.',
        translation: 'Այն շատ ուժեղ հոտ ունի կաղնու փայտի և նաև մի փոքր խոհանոցային շոկոլադի։',
        points: 4,
        explanation: 'Թեև հասկանալի է, բայց ձևակերպումները շատ կենցաղային են և չեն համապատասխանում համտեսի բարձր մշակույթին։'
      },
      {
        id: 'w2_c',
        text: 'Tiene un olor muy bueno, creo que es dulce y frutal.',
        translation: 'Այն շատ լավ հոտ ունի, կարծում եմ՝ քաղցր է և մրգային։',
        points: 5,
        explanation: 'Չափազանց ընդհանրական պատասխան։ Գինեգործության մեջ «olor» բառի փոխարեն գրեթե միշտ օգտագործվում է «aroma» բառը։'
      }
    ]
  },
  {
    id: 'w3',
    interlocutorText: 'Impresionante olfato. Finalmente, dé un pequeño sorbo, retenga el vino unos segundos en la boca y trague. ¿Cómo definiría su ataque, paso por boca y retrogusto?',
    interlocutorTranslation: 'Տպավորիչ հոտառություն է։ Ի վերջո, արեք մի փոքր կում, գինին մի քանի վայրկյան պահեք բերանում և կլանեք։ Ինչպե՞ս կբնութագրեք դրա սկզբնական զգացողությունը, ընթացքը բերանում և հետհամը։',
    options: [
      {
        id: 'w3_a',
        text: 'Tiene un ataque aterciopelado y sedoso, con taninos maduros y bien pulidos. Su paso por boca es amplio y equilibrado, dejando un retrogusto largo e inolvidable con notas tostadas.',
        translation: 'Այն ունի թավշյա և մետաքսյա սկզբնական զգացողություն՝ հասուն և լավ հղկված տանիններով։ Դրա ընթացքը բերանում լայն է և հավասարակշռված՝ թողնելով երկարատև և անմոռանալի հետհամ (retrogusto)՝ տապակած երանգներով։',
        points: 10,
        explanation: 'Կատարյալ։ «Ataque aterciopelado» (թավշյա սկիզբ) և «retrogusto largo» (երկար հետհամ) արտահայտությունները բնորոշ են բարձրակարգ սոմելյեներին։'
      },
      {
        id: 'w3_b',
        text: 'Es un vino muy fuerte y seca, pero entra muy suave y me calienta todo el cuerpo.',
        translation: 'Սա շատ ուժեղ և չոր գինի է, բայց շատ մեղմ է ներս մտնում և տաքացնում է ամբողջ մարմինս։',
        points: 3,
        explanation: '«Vino» բառը արական սեռի է, ուստի պետք է լինի «muy fuerte y seco» (այլ ոչ թե seca)։'
      },
      {
        id: 'w3_c',
        text: 'Está muy rico, tiene bastante alcohol pero es sabroso.',
        translation: 'Շատ համեղ է, բավականին ալկոհոլ ունի, բայց հաճելի է։',
        points: 5,
        explanation: 'Չափազանց պարզունակ և սիրողական գնահատական է, որը չի բացահայտում գինու իրական նրբությունը։'
      }
    ]
  },
  {
    id: 'w4',
    interlocutorText: 'Este Reserva ha pasado 18 meses en barricas de roble americano y francés. ¿Percibe usted la influencia de la madera?',
    interlocutorTranslation: 'Այս Reserva-ն անցկացրել է 18 ամիս ամերիկյան և ֆրանսիական կաղնու տակառներում։ Զգո՞ւմ եք փայտի ազդեցությունը։',
    options: [
      {
        id: 'w4_a',
        text: 'Sin duda. El roble aporta una redondez exquisita y esas notas sutiles de vainilla, coco y un toque balsámico muy elegante.',
        translation: 'Անկասկած։ Կաղնին հաղորդում է նուրբ կլորություն և վանիլի, կոկոսի ու շատ էլեգանտ բալզամիկ երանգի նուրբ նոտաներ։',
        points: 10,
        explanation: 'Հիանալի է։ «Aportar redondez» (կլորություն հաղորդել) և «toque balsámico» (բալզամիկ երանգ) արտահայտությունները շատ բնորոշ են մասնագիտական համտեսին։'
      },
      {
        id: 'w4_b',
        text: 'Sí, sabe mucho a madera y me parece que el árbol era muy viejo.',
        translation: 'Այո, փայտի համ շատ ունի և ինձ թվում է, որ ծառը շատ ծեր էր։',
        points: 4,
        explanation: '«Sabe a madera» կոպիտ և չափազանց պարզունակ ձևակերպում է գինու համի համար։'
      },
      {
        id: 'w4_c',
        text: 'La madera es mala para el vino, prefiero los vinos que están en plástico.',
        translation: 'Փայտը վատ է գինու համար, ես նախընտրում եմ այն գինիները, որոնք պլաստիկի մեջ են։',
        points: 3,
        explanation: 'Սխալ և ոչ կոմպետենտ կարծիք։ Կաղնու տակառներում հնեցումը բարձրորակ կարմիր գինիների պատրաստման հիմքն է։'
      }
    ]
  },
  {
    id: 'w5',
    interlocutorText: 'Hablemos de la uva. Este vino está elaborado principalmente con uva Tempranillo. ¿Qué opina de esta variedad?',
    interlocutorTranslation: 'Խոսենք խաղողի մասին։ Այս գինին հիմնականում պատրաստված է Տեմպրանիլյո խաղողից։ Ի՞նչ կարծիքի եք այս սորտի մասին։',
    options: [
      {
        id: 'w5_a',
        text: 'La Tempranillo es la reina indiscutible de Rioja. Aporta ese equilibrio perfecto entre acidez, fruta roja y capacidad de envejecimiento.',
        translation: 'Տեմպրանիլյոն Ռիոխայի անվիճելի թագուհին է։ Այն ապահովում է կատարյալ հավասարակշռություն թթվայնության, կարմիր մրգի և հնեցման կարողության միջև։',
        points: 10,
        explanation: 'Կատարյալ։ «Tempranillo»-ն իրոք համարվում է Ռիոխայի գլխավոր խաղողի սորտը, և պատասխանը ցույց է տալիս գինեգործության խորը իմացություն։'
      },
      {
        id: 'w5_b',
        text: 'La Tempranillo es una uva muy pequeño y dulce que se come por las mañanas.',
        translation: 'Տեմպրանիլյոն շատ փոքր և քաղցր խաղող է, որն ուտում են առավոտյան։',
        points: 4,
        explanation: '«Uva» բառը իգական է, ուստի պետք է լինի «uva muy pequeña y dulce»։ Բացի այդ, սա գինու խաղող է, ոչ թե սեղանի։'
      },
      {
        id: 'w5_c',
        text: 'No me importa la uva, solo me importa el porcentaje de alcohol que tiene.',
        translation: 'Ինձ խաղողը չի հետաքրքրում, ինձ միայն հետաքրքրում է ալկոհոլի տոկոսը, որն այն ունի։',
        points: 3,
        explanation: 'Չափազանց սիրողական և անտարբեր մոտեցում, որը կարող է վիրավորել սոմելյեին։'
      }
    ]
  },
  {
    id: 'w6',
    interlocutorText: 'Excelente conocimiento. Para aportar más frescura y acidez, hemos añadido un 10% de uva Graciano. ¿Nota usted ese toque floral en nariz?',
    interlocutorTranslation: 'Գերազանց գիտելիքներ։ Ավելի թարմություն և թթվայնություն հաղորդելու համար մենք ավելացրել ենք 10% Գրասիանո խաղող։ Զգո՞ւմ եք այդ ծաղկային նոտան քթում։',
    options: [
      {
        id: 'w6_a',
        text: 'Efectivamente. Se percibe un sutil aroma a violetas y frutos silvestres que complementa de manera soberbia la madurez del Tempranillo.',
        translation: 'Այո, իրոք։ Զգացվում է մանուշակի և վայրի հատապտուղների նուրբ բուրմունք, որը հիանալի կերպով լրացնում է Տեմպրանիլյոյի հասունությունը։',
        points: 10,
        explanation: 'Հոյակապ պատասխան։ «Soberbia» (հիասքանչ/վեհաշուք) բառի կիրառումը շատ գեղեցիկ է գրական իսպաներենում։'
      },
      {
        id: 'w6_b',
        text: 'Sí, huele un poco a flores del campo y a perfume barato de mujer.',
        translation: 'Այո, մի փոքր դաշտային ծաղիկների և կանացի էժան օծանելիքի հոտ ունի։',
        points: 4,
        explanation: 'Գինին «էժան օծանելիքի» հետ համեմատելը կոպիտ սխալ է և կարող է վիրավորել արտադրողին։'
      },
      {
        id: 'w6_c',
        text: 'No noto nada, para mí huele simplemente a alcohol y ya está.',
        translation: 'Ոչինչ չեմ զգում, ինձ համար այն պարզապես ալկոհոլի հոտ ունի և վերջ։',
        points: 3,
        explanation: 'Ցույց է տալիս հոտառության և համտեսի հմտությունների լիակատար բացակայություն։'
      }
    ]
  },
  {
    id: 'w7',
    interlocutorText: 'Pasemos al maridaje. Con esta estructura y acidez, ¿con qué plato de nuestra gastronomía recomendaría usted este Reserva?',
    interlocutorTranslation: 'Անցնենք սննդի հետ համադրմանը (maridaje)։ Այս կառուցվածքով և թթվայնությամբ՝ մեր խոհանոցի ո՞ր ուտեստի հետ խորհուրդ կտաք այս Reserva-ն։',
    options: [
      {
        id: 'w7_a',
        text: 'Armonizaría a la perfección con un lechazo asado o un buen chuletón a la brasa. Sus taninos pulidos equilibran perfectamente la grasa de la carne.',
        translation: 'Այն կատարելապես կհամապատասխաներ տապակած գառան մսի (lechazo) կամ ածխի վրա պատրաստված լավ չուլետոնի (chuletón) հետ։ Դրա հղկված տանինները հիանալի կերպով հավասարակշռում են մսի յուղայնությունը։',
        points: 10,
        explanation: 'Փայլուն պատասխան։ «Armonizar a la perfección» (կատարելապես համադրվել) գինեգործական տերմինը և իսպանական մսային ուտեստների նշումը կատարյալ են։'
      },
      {
        id: 'w7_b',
        text: 'Es bueno para comer con pescado blanco hervido o con ensalada de frutas.',
        translation: 'Այն լավ է ուտել խաշած սպիտակ ձկան կամ մրգային աղցանի հետ։',
        points: 4,
        explanation: 'Թունդ, հնեցված կարմիր գինին չի համադրվում սպիտակ ձկան կամ մրգային աղցանների հետ. այն ամբողջությամբ կճնշի դրանց համը։'
      },
      {
        id: 'w7_c',
        text: 'Yo prefiero tomarlo con patatas fritas y kétchup mientras veo la televisión.',
        translation: 'Ես նախընտրում եմ այն խմել տապակած կարտոֆիլով և կետչուպով՝ հեռուստացույց նայելիս։',
        points: 3,
        explanation: 'Չափազանց հեռու է գինու մշակույթից և էսթետիկայից։'
      }
    ]
  },
  {
    id: 'w8',
    interlocutorText: 'Impresionante criterio. Ahora probemos un vino diferente: nuestro blanco fermentado en barrica. ¿Qué destaca de su aspecto visual?',
    interlocutorTranslation: 'Տպավորիչ ճաշակ է։ Այժմ փորձենք մեկ այլ գինի՝ տակառում խմորված մեր սպիտակ գինին։ Ի՞նչն է առանձնանում դրա տեսողական տեսքից։',
    options: [
      {
        id: 'w8_a',
        text: 'Muestra un precioso color amarillo dorado con destellos verdosos, muy limpio brillante, lo que sugiere una crianza sobre lías muy bien cuidada.',
        translation: 'Այն ունի գեղեցիկ դեղնա-ոսկեգույն երանգ՝ կանաչավուն կայծերով, շատ մաքուր և փայլուն է, ինչը հուշում է դրոժների վրա շատ լավ խնամված հնեցման (crianza sobre lías) մասին։',
        points: 10,
        explanation: 'Հիանալի է։ «Crianza sobre lías» (հնեցում դրոժների վրա) տերմինը բնորոշ է բարձրակարգ սպիտակ գինիներին։'
      },
      {
        id: 'w8_b',
        text: 'El color es muy blanca y parece agua pura de la montaña.',
        translation: 'Գույնը շատ սպիտակ է և նման է լեռան մաքուր ջրին։',
        points: 4,
        explanation: 'Սպիտակ գինին իրականում սպիտակ չէ, այլ դեղնավուն է։ Բացի այդ, «color» բառը արական է, ուստի պետք է լինի «muy blanco» (այլ ոչ թե blanca)։'
      },
      {
        id: 'w8_c',
        text: 'Es amarillo como el zumo de limón y brilla un poco.',
        translation: 'Դեղին է՝ կիտրոնի հյութի պես, և մի քիչ փայլում է։',
        points: 5,
        explanation: 'Չափազանց պարզունակ նկարագրություն է համտեսի համար։'
      }
    ]
  },
  {
    id: 'w9',
    interlocutorText: '¡Perfecto! En nariz, este blanco es sumamente complejo. ¿Percibe usted los aromas de la madera y de la levadura?',
    interlocutorTranslation: 'Կատարյալ է։ Քթում այս սպիտակ գինին չափազանց բարդ է։ Զգո՞ւմ եք փայտի և խմորիչի բուրմունքները։',
    options: [
      {
        id: 'w9_a',
        text: 'Sí, destacan notas tostadas, panadería, mantequilla fresca y un delicado fondo de fruta de hueso como el melocotón.',
        translation: 'Այո, առանձնանում են տապակած նոտաներ, հացաբուլկեղենի, թարմ կարագի և կորիզավոր մրգերի (ինչպես դեղձի) նուրբ ենթատոնը։',
        points: 10,
        explanation: 'Բացառիկ հոտառություն։ «Fruta de hueso» (կորիզավոր մրգեր) և «notas de panadería» (հացաբուլկեղենի նոտաներ) տերմինները կատարելապես բնութագրում են տակառում հնեցված սպիտակ գինին։'
      },
      {
        id: 'w9_b',
        text: 'Huele a pan caliente con mantequilla y a frutas dulces de verano.',
        translation: 'Հոտը նման է կարագով տաք հացի և ամառային քաղցր մրգերի։',
        points: 5,
        explanation: 'Թեև նկարագրությունը ճիշտ է, ձևակերպումը ավելի շատ խոհանոցային է, քան գինեգործական։'
      },
      {
        id: 'w9_c',
        text: 'No huele a nada, el vino blanco nunca tiene olor porque es frío.',
        translation: 'Ոչ մի հոտ չունի, սպիտակ գինին երբեք հոտ չի ունենում, որովհետև սառն է։',
        points: 3,
        explanation: 'Սխալ կարծիք։ Սպիտակ գինիները կարող են ունենալ չափազանց հարուստ և բարդ բուրմունքային պրոֆիլ։'
      }
    ]
  },
  {
    id: 'w10',
    interlocutorText: 'Excelente nariz. Probemos ahora en boca. ¿Cómo definiría su textura y acidez?',
    interlocutorTranslation: 'Գերազանց հոտառություն է։ Փորձենք այժմ բերանում։ Ինչպե՞ս կբնութագրեք դրա տեքստուրան և թթվայնությունը։',
    options: [
      {
        id: 'w10_a',
        text: 'Es un vino untuoso y glicérico, con una acidez vibrante que aporta frescura y un final largo e increíblemente persistente.',
        translation: 'Այն յուղոտ (untuoso) և գլիցերինային գինի է՝ թրթռացող թթվայնությամբ, որը հաղորդում է թարմություն և երկարատև ու անհավանականորեն կայուն վերջնամաս։',
        points: 10,
        explanation: 'Կատարյալ։ «Untuoso» (յուղոտ/թավշյա) և «glicérico» (գլիցերինային)` բարձրորակ սպիտակ գինիների կարևորագույն բնութագրիչներն են։'
      },
      {
        id: 'w10_b',
        text: 'Es muy grasosa y me parece que tiene mucho azúcar porque es dulce.',
        translation: 'Այն շատ յուղոտ է և ինձ թվում է, որ շատ շաքար ունի, որովհետև քաղցր է։',
        points: 4,
        explanation: '«Vino» բառը արական է, ուստի «grasosa» սխալ է (պետք է լինի «graso» կամ «untuoso»)։ Բացի այդ, այս գինին չոր է, ոչ թե քաղցր։'
      },
      {
        id: 'w10_c',
        text: 'Es como agua con limón, raspa un poco la garganta pero está rico.',
        translation: 'Կիտրոնով ջրի պես է, կոկորդը մի քիչ քերում է, բայց համեղ է։',
        points: 3,
        explanation: 'Չափազանց պարզունակ և ոչ էսթետիկ նկարագրություն է համտեսի համար։'
      }
    ]
  },
  {
    id: 'w11',
    interlocutorText: '¡Soberbio paladar! Volvamos a los tintos. Aquí tiene nuestro Gran Reserva. Ha pasado 24 meses en barrica y 36 meses en botella. ¿Cómo describiría su bouquet?',
    interlocutorTranslation: 'Վեհաշուք քիմք է։ Վերադառնանք կարմիրներին։ Ահա մեր Gran Reserva-ն։ Այն անցկացրել է 24 ամիս տակառում և 36 ամիս շշում։ Ինչպե՞ս կնկարագրեք դրա բույրը (bouquet)։',
    options: [
      {
        id: 'w11_a',
        text: 'Es de una complejidad extraordinaria. Destacan los aromas terciarios: hoja de tabaco, trufa, cuero fino y un sutil fondo de compota de ciruela.',
        translation: 'Այն արտակարգ բարդության է։ Առանձնանում են երրորդային բույրերը (aromas terciarios)՝ ծխախոտի տերև, տրյուֆել, նուրբ կաշի և սալորի կոմպոտի նուրբ ենթատոն։',
        points: 10,
        explanation: 'Հիասքանչ է։ «Aromas terciarios» (երրորդային բույրեր, որոնք առաջանում են շշում երկարատև հնեցումից) և «bouquet» հասկացությունները կիրառված են կատարելապես։'
      },
      {
        id: 'w11_b',
        text: 'Huele a cosas viejas y húmedas, como un sótano antiguo pero con uvas.',
        translation: 'Հոտը նման է հին ու խոնավ բաների, ինչպես հին նկուղի, բայց խաղողով։',
        points: 4,
        explanation: 'Հնեցված գինու նուրբ բույրերը «խոնավ նկուղի» հետ համեմատելը քերականորեն ճիշտ է, բայց էսթետիկորեն թույլ է։'
      },
      {
        id: 'w11_c',
        text: 'No huele muy bien, me parece que este vino ya se ha estropeado por ser tan viejo.',
        translation: 'Այնքան էլ լավ հոտ չունի, ինձ թվում է՝ այս գինին արդեն փչացել է այդքան հին լինելու պատճառով։',
        points: 3,
        explanation: 'Գրան Ռեզերվան իսպանական գինեգործության գագաթնակետն է, և նման գնահատականը ցույց է տալիս գինու մշակույթի չիմացություն։'
      }
    ]
  },
  {
    id: 'w12',
    interlocutorText: 'Efectivamente, los aromas terciarios son fascinantes. ¿Considera que el vino está en su momento óptimo de consumo o debería guardarse más tiempo?',
    interlocutorTranslation: 'Իրոք, երրորդային բույրերը հիասքանչ են։ Կարծում եք՝ գինին սպառման համար օպտիմալ փուլո՞ւմ է, թե՞ պետք է ավելի երկար պահվի։',
    options: [
      {
        id: 'w12_a',
        text: 'Está en un momento de plenitud fantástico, pero su gran acidez y estructura auguran una longevidad excelente en botella por los próximos diez años.',
        translation: 'Այն գտնվում է լիակատար հասունության ֆանտաստիկ փուլում, բայց դրա բարձր թթվայնությունը և կառուցվածքը խոստանում են գերազանց երկարակեցություն շշում առաջիկա տասը տարիների ընթացքում։',
        points: 10,
        explanation: 'Գերազանց է։ «Momento de plenitud» (լիակատարության/ծաղկման փուլ) և «longevidad» (երկարակեցություն) բառերը շատ տեղին են։'
      },
      {
        id: 'w12_b',
        text: 'Hay que tomarlo hoy mismo porque mañana ya va a estar muy vieja y mala.',
        translation: 'Պետք է խմել հենց այսօր, որովհետև վաղը այն արդեն շատ հին ու վատը կլինի։',
        points: 4,
        explanation: '«Vino»-ն արական է, ուստի «vieja y mala» սխալ է (պետք է լինի «viejo y malo»)։ Բացի այդ, Գրան Ռեզերվաները շշում կարող են ապրել տասնամյակներ։'
      },
      {
        id: 'w12_c',
        text: 'No lo sé, yo no guardo vinos en mi casa porque me los tomo todos rápido.',
        translation: 'Չգիտեմ, ես տանը գինիներ չեմ պահում, որովհետև բոլորն արագ խմում եմ։',
        points: 5,
        explanation: 'Քերականորեն անթերի է, բայց չափազանց կենցաղային է և զուրկ սոմելյեին հարիր վերլուծականությունից։'
      }
    ]
  },
  {
    id: 'w13',
    interlocutorText: 'Una predicción muy acertada. ¿Qué opina usted de la temperatura de servicio? ¿A qué temperatura serviría este Gran Reserva?',
    interlocutorTranslation: 'Շատ դիպուկ կանխատեսում էր։ Ի՞նչ կարծիքի եք մատուցման ջերմաստիճանի մասին։ Ի՞նչ ջերմաստիճանում կմատուցեիք այս Gran Reserva-ն։',
    options: [
      {
        id: 'w13_a',
        text: 'Lo ideal sería servirlo entre 16 y 18 grados centígrados para permitir que sus complejos aromas se expresen sin que el alcohol resulte excesivo.',
        translation: 'Իդեալական կլիներ այն մատուցել 16-ից 18 աստիճան տաքության պայմաններում, որպեսզի դրա բարդ բույրերը արտահայտվեին՝ առանց ալկոհոլի չափազանցության զգացման։',
        points: 10,
        explanation: 'Կատարյալ պատասխան։ Կարմիր հնեցված գինիների համար 16-18 աստիճանը համարվում է միջազգային ստանդարտ։'
      },
      {
        id: 'w13_b',
        text: 'Me gusta muy frío, a cero grados, con muchos hielos dentro de la copa.',
        translation: 'Ինձ դուր է գալիս շատ սառը, զրո աստիճանում, բաժակի մեջ շատ սառույցներով։',
        points: 3,
        explanation: 'Գրան Ռեզերվա գինու մեջ սառույց գցելը կամ այն զրո աստիճան դարձնելը կոպտագույն սխալ է, որն ամբողջությամբ սպանում է գինու համն ու բույրը։'
      },
      {
        id: 'w13_c',
        text: 'A temperatura ambiente de verano en Sevilla, que suele ser de cuarenta grados.',
        translation: 'Սևիլյայի ամառային սենյակային ջերմաստիճանում, որը սովորաբար քառասուն աստիճան է։',
        points: 4,
        explanation: '40 աստիճան տաքության պայմաններում գինու ալկոհոլը կդառնա չափազանց ագրեսիվ և կփչացնի համտեսը։'
      }
    ]
  },
  {
    id: 'w14',
    interlocutorText: 'Excelente. Hablemos de la decantación. ¿Cree que este vino se beneficiaría de ser decantado previamente?',
    interlocutorTranslation: 'Գերազանց է։ Խոսենք դեկանտացիայի (նստվածքազատման) մասին։ Կարծո՞ւմ եք, որ այս գինին կշահեր նախապես դեկանտացվելուց (դեկանտերում օդափոխվելուց)։',
    options: [
      {
        id: 'w14_a',
        text: 'Definitivamente sí. La decantación ayudará a oxigenarlo, abriendo su bouquet y eliminando posibles sedimentos naturales debido al tiempo en botella.',
        translation: 'Միանշանակ այո։ Դեկանտացիան կօգնի հարստացնել այն թթվածնով՝ բացելով դրա բույրը և վերացնելով շշում անցկացրած ժամանակից առաջացած հնարավոր բնական նստվածքները։',
        points: 10,
        explanation: 'Հրաշալի պատասխան։ Ճիշտ կերպով նշված են դեկանտացիայի երկու հիմնական նպատակները՝ օդափոխումը (oxigenar) և նստվածքների հեռացումը (eliminar sedimentos)։'
      },
      {
        id: 'w14_b',
        text: 'No, porque la decantación es una mentira comercial para vender jarras caras de vidrio.',
        translation: 'Ոչ, որովհետև դեկանտացիան առևտրային սուտ է՝ ապակե թանկարժեք սափորներ վաճառելու համար։',
        points: 3,
        explanation: 'Չափազանց թերահավատ և սխալ կարծիք է, որը հակասում է գիտական գինեգործությանը։'
      },
      {
        id: 'w14_c',
        text: 'Da igual, si tengo prisa me lo tomo directamente desde la botella.',
        translation: 'Մեկ է, եթե շտապում եմ, այն խմում եմ անմիջապես շշից։',
        points: 5,
        explanation: 'Քերականորեն ճիշտ է, բայց բացարձակապես զուրկ է գինու համտեսի էթիկետից։'
      }
    ]
  },
  {
    id: 'w15',
    interlocutorText: 'Se nota que conoce el oficio. ¿Qué opina sobre el corcho de nuestra botella? Es de alcornoque local.',
    interlocutorTranslation: 'Երևում է, որ տիրապետում եք արհեստին։ Ի՞նչ կասեք մեր շշի խցանի մասին։ Այն տեղական կաղնուց է (alcornoque)։',
    options: [
      {
        id: 'w15_a',
        text: 'El corcho natural de alta densidad es fundamental. Permite una microoxigenación constante y homogénea, clave para la evolución del vino en botella.',
        translation: 'Բարձր խտության բնական խցանը հիմնարար նշանակություն ունի։ Այն թույլ է տալիս հաստատուն և համասեռ միկրոթթվածնացում (microoxigenación), ինչն առանցքային է շշում գինու զարգացման համար։',
        points: 10,
        explanation: 'Փայլուն պատասխան։ «Microoxigenación» (միկրոթթվածնացում) տերմինը բնորոշ է գիտական բարձր գիտելիքներ ունեցող սոմելյեներին։'
      },
      {
        id: 'w15_b',
        text: 'El corcho es bueno para hacer ruidos divertidos cuando abrimos la botella.',
        translation: 'Խցանը լավ է շիշը բացելիս զվարճալի ձայներ հանելու համար։',
        points: 4,
        explanation: 'Չափազանց մանկական և անլուրջ պատասխան է գինու մասնագիտական համտեսի համար։'
      },
      {
        id: 'w15_c',
        text: 'Prefiero los tapones de plástico porque son más fáciles de quitar y poner.',
        translation: 'Ես նախընտրում եմ պլաստիկ խցանները, որովհետև դրանք ավելի հեշտ է հանել և դնել։',
        points: 5,
        explanation: 'Պլաստիկ խցանները թույլ չեն տալիս գինուն շնչել, ինչն անթույլատրելի է բարձրակարգ հնեցվող գինիների դեպքում։'
      }
    ]
  },
  {
    id: 'w16',
    interlocutorText: 'Hablemos de la geografía. ¿Qué opina sobre la diferencia entre Rioja Alta, Rioja Alavesa y Rioja Oriental?',
    interlocutorTranslation: 'Խոսենք աշխարհագրության մասին։ Ի՞նչ կարծիքի եք Rioja Alta, Rioja Alavesa և Rioja Oriental շրջանների տարբերությունների մասին։',
    options: [
      {
        id: 'w16_a',
        text: 'Rioja Alavesa aporta frescura por su clima atlántico; Rioja Alta da estructura y Rioja Oriental, con influencia mediterránea, ofrece vinos más cálidos.',
        translation: 'Rioja Alavesa-ն հաղորդում է թարմություն իր ատլանտյան կլիմայի շնորհիվ, Rioja Alta-ն ապահովում է կառուցվածք, իսկ Rioja Oriental-ը՝ միջերկրածովյան ազդեցությամբ, առաջարկում է ավելի տաք գինիներ։',
        points: 10,
        explanation: 'Հրաշալի է։ Դուք հիանալի կերպով տիրապետում եք Ռիոխայի գինեգործական շրջանների տեղագրությանը և կլիմայական առանձնահատկություններին։'
      },
      {
        id: 'w16_b',
        text: 'Son todos iguales porque están en la misma provincia de España y no hay diferencias.',
        translation: 'Դրանք բոլորը նույնն են, որովհետև գտնվում են Իսպանիայի նույն նահանգում և տարբերություններ չկան։',
        points: 4,
        explanation: 'Սխալ կարծիք։ Հողի և կլիմայի տարբերությունները (terroir) հիմնարար ազդեցություն ունեն գինու բնավորության վրա։'
      },
      {
        id: 'w16_c',
        text: 'La única diferencia es que unas botellas son más caras que otras.',
        translation: 'Միակ տարբերությունն այն է, որ որոշ շշեր ավելի թանկ են, քան մյուսները։',
        points: 5,
        explanation: 'Չափազանց պարզունակ և սպառողական պատասխան է։'
      }
    ]
  },
  {
    id: 'w17',
    interlocutorText: '¡Excelente! Ahora pruebe este tinto joven elaborado por maceración carbónica. ¿Qué sensaciones le produce en comparación con el Gran Reserva?',
    interlocutorTranslation: 'Գերազանց է։ Այժմ փորձեք ածխաթթվային մացերացիայի (maceración carbónica) մեթոդով պատրաստված այս երիտասարդ կարմիր գինին։ Ի՞նչ զգացողություններ է այն առաջացնում Gran Reserva-ի համեմատ։',
    options: [
      {
        id: 'w17_a',
        text: 'Es una explosión de fruta fresca, muy jovial y expresivo en boca. Carece de la complejidad del Gran Reserva, pero su frescura lo hace sumamente apetecible.',
        translation: 'Այն թարմ մրգերի պայթյուն է, շատ կենսախինդ և արտահայտիչ բերանում։ Այն չունի Gran Reserva-ի բարդությունը, բայց դրա թարմությունը այն դարձնում է չափազանց հաճելի։',
        points: 10,
        explanation: 'Կատարյալ։ «Explosión de fruta fresca» (թարմ մրգերի պայթյուն) և «maceración carbónica» մեթոդի արդյունքների բնութագրումը շատ ճիշտ է։'
      },
      {
        id: 'w17_b',
        text: 'Es un vino muy malo porque no tiene madera y parece zumo de uva con alcohol.',
        translation: 'Այն շատ վատ գինի է, որովհետև փայտի համ չունի և ալկոհոլով խաղողի հյութի է նման։',
        points: 4,
        explanation: 'Երիտասարդ գինիները (vinos jóvenes) ունեն իրենց սեփական արժեքը և թարմությունը։ Դրանք «վատ» անվանելը սխալ է։'
      },
      {
        id: 'w17_c',
        text: 'Me gusta más este porque emborracha igual pero es más barato que el viejo.',
        translation: 'Ինձ սա ավելի է դուր գալիս, որովհետև նույն ձևով հարբեցնում է, բայց ավելի էժան է, քան հինը։',
        points: 3,
        explanation: 'Գինու օգտագործումը միայն հարբելու նպատակով հակասում է համտեսի բարձր մշակույթին։'
      }
    ]
  },
  {
    id: 'w18',
    interlocutorText: 'Muy bien. Para concluir la cata, hablemos del concepto de "terruño" (terroir). ¿Qué importancia le atribuye usted en Rioja?',
    interlocutorTranslation: 'Շատ լավ։ Համտեսն ավարտելու համար խոսենք «տերուար» (terruño) հասկացության մասին։ Ի՞նչ կարևորություն եք դրան տալիս Ռիոխայում։',
    options: [
      {
        id: 'w18_a',
        text: 'Lo es todo. El suelo arcillo-calcáreo, el microclima y la tradición vitivinícola configuran la identidad irrepetible de cada botella.',
        translation: 'Այն ամեն ինչ է։ Կավա-կրային հողը, միկրոկլիման և խաղողագործական ավանդույթները ձևավորում են յուրաքանչյուր շշի չկրկնվող ինքնությունը։',
        points: 10,
        explanation: 'Փայլուն պատասխան։ «Suelo arcillo-calcáreo» (կավա-կրային հող) տերմինի կիրառումը ցույց է տալիս խորը մասնագիտական գիտելիքներ։'
      },
      {
        id: 'w18_b',
        text: 'El terruño es solo tierra sucia donde crecen las plantas y no influye en el sabor.',
        translation: 'Տերուարը ուղղակի կեղտոտ հող է, որտեղ աճում են բույսերը, և այն չի ազդում համի վրա։',
        points: 3,
        explanation: 'Կոպիտ սխալ։ Հողի բաղադրությունը խաղողի համի և որակի ամենաազդեցիկ գործոններից մեկն է։'
      },
      {
        id: 'w18_c',
        text: 'Es un concepto de marketing que inventaron los franceses para cobrar más.',
        translation: 'Դա մարքեթինգային հասկացություն է, որը հորինել են ֆրանսիացիները՝ ավելի շատ գումար պահանջելու համար։',
        points: 5,
        explanation: 'Թեև այս կարծիքը երբեմն հանդիպում է սիրողական շրջանակներում, այն չի արտահայտում սոմելյեի մասնագիտական մոտեցումը։'
      }
    ]
  },
  {
    id: 'w19',
    interlocutorText: 'Ha demostrado usted un paladar digno de un maestro sumiller. ¿Le gustaría adquirir algunas de nuestras botellas exclusivas de cosecha privada para su colección?',
    interlocutorTranslation: 'Դուք ցուցադրեցիք վարպետ սոմելյեին արժանի քիմք։ Կցանկանայի՞ք ձեռք բերել մեր մասնավոր բերքի բացառիկ շշերից ձեր հավաքածուի համար։',
    options: [
      {
        id: 'w19_a',
        text: 'Sería un verdadero privilegio contar con algunas botellas de esta excelente añada en mi bodega personal. Procedamos con la selección.',
        translation: 'Իսկական արտոնություն կլիներ իմ անձնական նկուղում ունենալ այս հրաշալի տարեթվի (añada) մի քանի շշեր։ Անցնենք ընտրությանը։',
        points: 10,
        explanation: 'Գերազանց պատասխան։ «Añada» (բերքի տարեթիվ) բառի էլեգանտ կիրառումը շատ բարձրարժեք է։'
      },
      {
        id: 'w19_b',
        text: 'Sí, quiero comprar la botella más grande y más cara para presumir con mis amigos.',
        translation: 'Այո, ուզում եմ գնել ամենամեծ և ամենաթանկ շիշը, որպեսզի պարծենամ ընկերներիս մոտ։',
        points: 4,
        explanation: '«Շշով պարծենալու» նպատակը հակասում է համտեսի իրական էսթետիկային և հնչում է մի փոքր ամբարտավան։'
      },
      {
        id: 'w19_c',
        text: 'No, gracias, prefiero comprar los vinos en el supermercado que son mucho más baratos.',
        translation: 'Ոչ, շնորհակալություն, ես նախընտրում եմ գինիները գնել սուպերմարկետից, որտեղ դրանք շատ ավելի էժան են։',
        points: 5,
        explanation: 'Թեև տնտեսող մոտեցում է, բայց բացառիկ համտեսից հետո նման կտրուկ մերժումը ցույց է տալիս հետաքրքրության պակաս։'
      }
    ]
  },
  {
    id: 'w20',
    interlocutorText: 'Ha sido un honor guiarle en esta cata. Esperamos verle de nuevo muy pronto entre nuestros viñedos de La Rioja. ¡Salud!',
    interlocutorTranslation: 'Պատիվ էր ձեզ ուղեկցել այս համտեսի ընթացքում։ Հուսով ենք շատ շուտով ձեզ նորից տեսնել Լա Ռիոխայի մեր խաղողի այգիներում։ Կենա՛ց։',
    options: [
      {
        id: 'w20_a',
        text: 'El honor ha sido mío. Les agradezco sinceramente su hospitalidad y su inigualable pasión por el arte de hacer vino. ¡Hasta pronto!',
        translation: 'Պատիվն իմն էր։ Անկեղծորեն շնորհակալ եմ ձեր հյուրընկալության և գինեգործության արվեստի հանդեպ ձեր անզուգական կրքի համար։ Մինչ հանդիպում։',
        points: 10,
        explanation: 'Կատարյալ ավարտ։ «Inigualable pasión» (անզուգական կիրք) և «el arte de hacer vino» (գինի պատրաստելու արվեստը) արտահայտությունները էլեգանտ կերպով եզրափակում են խաղը։'
      },
      {
        id: 'w20_b',
        text: 'Adiós, muchas gracias por todo el alcohol gratis, me duele un poco la cabeza.',
        translation: 'Հաջողություն, շատ շնորհակալություն ամբողջ անվճար ալկոհոլի համար, գլուխս մի քիչ ցավում է։',
        points: 4,
        explanation: 'Չափազանց կենցաղային և մի փոքր անտաշ հրաժեշտի պատասխան է, որը փչացնում է նախկինում թողած լավ տպավորությունը։'
      },
      {
        id: 'w20_c',
        text: 'Vale, adiós. Que os vaya bien con la venta de vuestros vinos.',
        translation: 'Լավ, հաջողություն։ Թող ձեր գինիների վաճառքը լավ ընթանա։',
        points: 5,
        explanation: 'Քերականորեն ճիշտ է, բայց հնչում է շատ չոր և սովորական՝ զուրկ համտեսի ընթացքում ստեղծված ջերմ մթնոլորտից։'
      }
    ]
  }
];
