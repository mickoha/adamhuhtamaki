import type { FaqItem } from '@/data/faq';
import type { AnswerBlock } from '@/data/kuulustelu';
import type { DisputeBlock } from '@/data/riidanratkaisu';

/**
 * Content for the vahingonkorvaus page (.claude/design/vahingonkorvaus/).
 *
 * Blocks and the first three FAQ answers are client-supplied and final: they
 * ship verbatim, first person singular
 * ("hoidan", "laadin", "torjun", "varmistan").
 *
 * The page's signature is block 01's paired roles: the office works both sides
 * of the table, so those two cards must stay visually equal.
 */
export const KORVAUS_BLOCKS: DisputeBlock[] = [
  {
    number: '01',
    title: 'Vahingonkorvaukset rikosasioissa',
    body: 'Rikosasiassa vahingonkorvausten käsittely on usein yhtä merkittävässä roolissa kuin itse rangaistusvaatimus. Toimin rikosprosesseissa molemmilla puolella pöytää:',
    rule: 'border-site-accent-700',
    cardMin: 'minmax(290px,1fr)',
    cards: [
      {
        label: 'Asianomistaja',
        title: 'Asianomistajan (uhrin) avustaminen',
        body: 'Kun olet joutunut rikoksen uhriksi, laadin puolestasi yksilöidyn vahingonkorvausvaatimuksen ja ajan sitä käräjäoikeudessa. Varmistan, että saat täyden korvauksen aiheutuneista kuluista, kivusta ja särystä sekä henkisestä kärsimyksestä.',
      },
      {
        label: 'Vastaaja',
        title: 'Vastaajan (epäillyn) avustaminen',
        body: 'Rikoksesta syytetylle esitetään usein rangaistuksen lisäksi mittavia korvausvaatimuksia. Pyrin aktiivisella vastanäytöllä torjumaan nämä vaatimukset joko kokonaan perusteettomina tai vaikuttamaan korvaussummien tuntuvaan alentamiseen.',
      },
    ],
  },
  {
    number: '02',
    title: 'Yrityssalaisuusrikokset ja taloudelliset vahingot',
    body: 'Kun yrityksen liikesalaisuuksia on loukattu tai väärinkäytetty, seurauksena on poikkeuksetta huomattavia taloudellisia menetyksiä. Yrityssalaisuusjutuissa avainasemassa on nopeus.',
    /* The page's one emphasised passage. No cards in this block. */
    emphasis:
      'Kun yhtiö on joutunut rikoksen uhriksi, näytön kerääminen aiheutuneista vahingoista on aloitettava välittömästi. Varmistan heti toimeksiannon aluksi, että digitaalinen ja asiakirjanäyttö turvataan oikeaoppisesti, jotta täysimääräinen vahingonkorvaus voidaan myöhemmin menestyksekkäästi vaatia tuomioistuimessa.',
    rule: 'border-site-accent-800',
    cards: [],
  },
];

/**
 * Claiming damages in a criminal case, one question per section.
 *
 * Checked on 14.12.2026 against Finlex (laki oikeudenkäynnistä rikosasioissa
 * 3:1, 3:9 and 3:10, vahingonkorvauslaki 5:2, 5:2 c and 5:6, laki velan
 * vanhentumisesta 4 and 7 §, ulosottokaari 2:24, rikosvahinkolaki 23 and 25 §)
 * and Valtiokonttori's page.
 *
 * CHECK IN JANUARY 2027: Valtiokonttori resets the maximum amounts and the
 * 260 € deduction every three years, last at the start of 2024.
 */
export const KORVAUS_ANSWERS: AnswerBlock[] = [
  {
    question: 'Miten vahingonkorvausta vaaditaan rikosasiassa?',
    intro: [
      'Esitä korvausvaatimus jo esitutkinnassa tai syyttäjälle. Syyttäjän on pyynnöstäsi ajettava vaatimustasi syytteen yhteydessä, jos se onnistuu ilman olennaista haittaa eikä vaatimus ole ilmeisen perusteeton.',
      'Jos syyttäjä ei aja vaatimusta tai haluat esittää sen itse, tuomioistuin antaa sinulle määräajan. Myöhästynyt vaatimus voidaan jättää tutkimatta rikosasian yhteydessä, ja silloin sitä on ajettava erillisessä riita-asiassa. Laadin vaatimuksen perusteluineen ja ajan sitä käräjäoikeudessa.',
    ],
    link: {
      lead: 'Lue lisää:',
      label: 'asianajaja kuulusteluun',
      href: '/asianajaja-kuulusteluun/',
    },
  },
  {
    question: 'Mitä korvauksia pahoinpitelyn uhri voi saada?',
    intro: [
      'Pahoinpitelyn uhri voi vaatia korvausta hoitokuluista, ansionmenetyksestä, kivusta ja särystä sekä pysyvästä haitasta. Jos henkilökohtaista koskemattomuutta on loukattu vakavasti, korvausta voi saada myös kärsimyksestä.',
      'Kivun ja säryn korvaus riippuu vamman laadusta ja vaikeusasteesta, hoidosta ja siitä, kuinka kauan haitta kestää.',
      'Säilytä lääkärinlausunnot, kuitit ja selvitys poissaolosta töistä. Niillä vahinko näytetään toteen.',
    ],
  },
  {
    question: 'Milloin rikosperusteinen vahingonkorvaus vanhenee?',
    intro: [
      'Rikoksesta johtuva korvausvelka ei vanhene niin kauan kuin rikoksesta voidaan nostaa syyte tai asia on vireillä tuomioistuimessa. Muuten vaatimus vanhenee yleensä kolmessa vuodessa siitä, kun sait tietää tai sinun olisi pitänyt tietää vahingosta ja siitä vastuussa olevasta.',
      'Kun yksityishenkilölle on tuomittu korvaus, sen voi periä ulosotossa 20 vuoden ajan.',
    ],
  },
  {
    question: 'Mitä jos rikoksen tekijä ei maksa korvauksia?',
    intro: [
      'Voit hakea tuomittuja korvauksia Valtiokonttorilta tai periä ne ulosoton kautta. Sinun ei tarvitse yrittää periä korvausta ensin tekijältä.',
    ],
    items: [
      {
        lead: 'Hakuaika:',
        text: 'kolme vuotta lainvoimaisesta tuomiosta. Jos asiaa ei ole käsitelty tuomioistuimessa, kymmenen vuotta rikoksesta.',
      },
      {
        lead: 'Edellytykset:',
        text: 'rikos on yleensä ilmoitettava poliisille, ja jos asia käsitellään oikeudessa, korvausta on vaadittava siellä.',
      },
      {
        lead: 'Enimmäismäärät:',
        text: 'kivusta ja särystä enintään 14 500 € ja kärsimyksestä yleensä enintään 4 300 €, kun rikos on tapahtunut 1.1.2024 tai myöhemmin. Seksuaalirikoksissa kärsimyksen enimmäismäärä on suurempi.',
      },
      {
        lead: 'Vähennykset:',
        text: 'korvauksista vähennetään 260 € sekä muualta, esimerkiksi vakuutuksesta, saadut korvaukset.',
      },
    ],
    outro: [
      'Valtiokonttori korvaa pääasiassa henkilövahinkoja. Esinevahingoista se maksaa vain erityisin edellytyksin.',
    ],
    link: {
      lead: 'Lähde:',
      label: 'Valtiokonttorin rikosvahinkokorvaukset',
      href: 'https://www.valtiokonttori.fi/palvelut/korvaus-ja-vahinkopalvelut/rikosvahinkokorvaukset/',
    },
  },
];

/** Shared answers for the visible FAQ and this page's FAQPage schema. */
export const KORVAUS_FAQ: FaqItem[] = [
  {
    q: 'Miten vaadin vahingonkorvausta rikoksesta?',
    a: 'Kun olet joutunut rikoksen uhriksi, laadin puolestasi yksilöidyn vahingonkorvausvaatimuksen ja ajan sitä käräjäoikeudessa. Vakavissa rikoksissa tuomioistuin voi määrätä asianomistajalle oikeudenkäyntiavustajan, jolloin palkkio maksetaan valtion varoista. Tarkistan tilanteesi puhelimessa ennen laskutusta. Ensimmäinen arvio puhelimessa on 0 €.',
  },
  {
    q: 'Mitä kuluja rikoksen uhri voi vaatia korvattavaksi?',
    a: 'Rikosasiassa asianomistaja voi vaatia korvausta suorista esine- ja omaisuusvahingoista, sairaanhoito- ja terapiakuluista, ansionmenetyksestä sekä kivusta, särystä ja kärsimyksestä oikeuskäytännön mukaisten taulukoiden mukaisesti.',
  },
  {
    q: 'Miten toimin, jos yritykseni liikesalaisuuksia on viety?',
    a: 'Ota välittömästi yhteyttä asianajajaan. Älä tee omia tutkintatoimenpiteitä, jotka voisivat vaarantaa todistusaineiston eheyden. Asianajaja huolehtii näytön turvaamisesta, tarvittavista poliisitoimista ja vahingonkorvausprosessin käynnistämisestä.',
  },
  {
    q: 'Milloin vahingonkorvausvaatimus pitää esittää?',
    a: 'Esitä vaatimus mieluiten jo poliisin esitutkinnassa. Viimeistään se on toimitettava tuomioistuimelle sen antamassa määräajassa. Muuten vaatimus voidaan jättää tutkimatta rikosasian yhteydessä.',
  },
];

export const KORVAUS_MATTER_TYPES = [
  'Korvausvaatimus rikosasiassa',
  'Korvausvaatimuksen torjunta',
  'Yrityssalaisuus tai taloudellinen vahinko',
  'Muu vahingonkorvausasia',
];

/** Mirrors block 01's premise: the visitor may be on either side. */
export const KORVAUS_ROLES = [
  'Vahinkoa kärsinyt',
  'Vaatimuksen kohde',
  'Yritys',
];
