import { INTERVIEW_STEPS } from './data_interview';
import { WINE_STEPS } from './data_wine';
import { RENT_STEPS } from './data_rent';

export interface InteractiveGameStep {
  id: string;
  interlocutorText: string;
  interlocutorTranslation: string;
  options: {
    id: string;
    text: string;
    translation: string;
    points: number;
    explanation: string;
  }[];
}

export interface InteractiveGame {
  id: string;
  title: string;
  spanishTitle: string;
  description: string;
  scenario: string;
  scenarioSpanish: string;
  badge: string;
  steps: InteractiveGameStep[];
}

export const INTERACTIVE_GAMES: InteractiveGame[] = [
  {
    id: 'interview',
    title: '1. Աշխատանքային հարցազրույց',
    spanishTitle: 'Entrevista de Negocios en Madrid',
    description: 'Անցեք լուրջ աշխատանքային հարցազրույց Մադրիդում։ Օգտագործեք պաշտոնական հարգալից դիմելաձևը (usted), սուբյունկտիվի (subjuntivo) ճիշտ ձևերը և բարձրարժեք գործարար բառապաշար։',
    scenario: 'Դուք Մադրիդի ֆինանսական կենտրոնում գտնվող միջազգային ընկերության գրասենյակում եք։ Ձեզ դիմաց նստած է HR տնօրենը, ով նայում է ձեր ինքնակենսագրականը (CV)։',
    scenarioSpanish: 'Estás en la oficina de una multinacional en Madrid. El director de Recursos Humanos te observa con seriedad y revisa cuidadosamente tu currículum antes de hablar.',
    badge: 'Profesional Excelente',
    steps: INTERVIEW_STEPS
  },
  {
    id: 'wine',
    title: '2. Գինու համտես',
    spanishTitle: 'Cata de Vinos en La Rioja',
    description: 'Զգացեք ձեզ որպես պրոֆեսիոնալ սոմելյե։ Նկարագրեք տեղական հանրահայտ Ռիոխա գինու տեսողական, հոտառական և համային նրբությունները՝ օգտագործելով մասնագիտական բառապաշար։',
    scenario: 'Դուք գտնվում եք Լա Ռիոխայի հինավուրց գինեգործարանում (Bodega)։ Փորձառու սոմելյեն ձեզ համար լցնում է տարեց Reserva դասի կարմիր գինին և սպասում ձեր գնահատականին։',
    scenarioSpanish: 'Te encuentras en una bodega histórica en La Rioja. El sumiller te sirve una copa de un tinto Reserva maduro, te invita a examinarlo y espera tus sabios comentarios.',
    badge: 'Sumiller Experto/a',
    steps: WINE_STEPS
  },
  {
    id: 'rent',
    title: '3. Բնակարանի բանակցություններ',
    spanishTitle: 'Negociando el Alquiler en Valencia',
    description: 'Բանակցեք Վալենսիայի բնակարանի սեփականատիրոջ հետ՝ վարձավճարի գինը նվազեցնելու կամ լրացուցիչ պայմաններ ստանալու համար։ Օգտագործեք դիվանագիտական կառույցներ և պայմանական եղանակ (condicional)։',
    scenario: 'Դուք կանգնած եք Վալենսիայի կենտրոնում գտնվող գեղեցիկ բնակարանի պատշգամբում։ Տանտերը՝ սենյոր Մարտինեսը, պահանջում է ամսական 900 եվրո, ինչը մի փոքր բարձր է ձեր բյուջեից։',
    scenarioSpanish: 'Estás en el balcón de un piso luminoso en Valencia. El propietario, el señor Martínez, te pide 900 euros al mes y argumenta que hay muchos interesados esperando.',
    badge: 'Negociador/a Implacable',
    steps: RENT_STEPS
  }
];
