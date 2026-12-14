import { FEE_ANSWER, type FaqItem } from '@/data/faq';
import { CONTACT } from '@/data/site';

/**
 * Content for /asianajaja-kuulusteluun/ and the shape shared with the answer
 * sections on /vahingonkorvaus/.
 *
 * The legal statements were checked against Finlex on 14.12.2026:
 * esitutkintalaki 4:3, 4:10, 4:16, 6:1, 6:2, 7:5, 7:6, 7:12, 7:17 and 9:2, and
 * laki oikeudenkäynnistä rikosasioissa 2:1, 2:1 a, 2:10 and 2:11. Do not
 * reword one without checking it against the section again.
 *
 * Not here on purpose: how long a police interview takes. CLAUDE.md lists that
 * query under "who we are NOT for".
 */

export interface AnswerBlock {
  /** Rendered as an <h2>: one question per section. */
  question: string;
  /** The first sentence answers the question. */
  intro: string[];
  items?: { lead?: string; text: string }[];
  /** A sequence rather than a set. */
  ordered?: boolean;
  outro?: string[];
  link?: { lead: string; label: string; href: string };
}

export const KUULUSTELU_BLOCKS: AnswerBlock[] = [
  {
    question: 'Mitä oikeuksia sinulla on epäiltynä?',
    intro: [
      'Epäiltynä sinulla on oikeus vaieta ja oikeus avustajaan. Poliisin on kerrottava nämä oikeudet viimeistään ennen kuulustelua. Samalla sinulle on kerrottava:',
    ],
    items: [
      { text: 'mistä rikoksesta sinua epäillään' },
      {
        text: 'millä ehdoilla voit saada puolustajan tai maksuttoman oikeusavun',
      },
      {
        text: 'että sinulla on oikeus tulkkaukseen ja olennaisten asiakirjojen käännöksiin.',
      },
    ],
    outro: [
      'Vaikenemisoikeus koskee sitä rikosta, josta sinua epäillään. Se, kannattaako siihen vedota kokonaan, osittain vai ei lainkaan, riippuu asiasta. Käyn sen läpi kanssasi ennen kuulustelua.',
    ],
  },
  {
    question: 'Mitä asianajaja tekee kuulustelussa?',
    intro: ['Olen läsnä kuulustelussa ja valvon, että oikeutesi toteutuvat.'],
    ordered: true,
    items: [
      {
        lead: 'Ennen kuulustelua',
        text: 'selvitän, mistä asiassa on kyse, ja käyn kanssasi läpi, mitä kuulustelussa tapahtuu.',
      },
      {
        lead: 'Kuulustelun aikana',
        text: 'puutun tilanteeseen, jos oikeuksiasi ei noudateta. Tutkijan luvalla voin myös esittää kysymyksiä.',
      },
      {
        lead: 'Kuulustelun jälkeen',
        text: 'tarkistan pöytäkirjan kanssasi ja pyydän korjaukset heti. Kun pöytäkirja on tarkastettu ja korjattu, sitä ei saa enää muuttaa.',
      },
    ],
    outro: [
      'Poliisi voi kieltää epäillyn avustajan läsnäolon vain, jos se on välttämätöntä rikoksen selvittämisen merkittävän vaarantumisen estämiseksi.',
    ],
    link: {
      lead: 'Lue lisää:',
      label: 'rikosasianajaja Helsingissä',
      href: '/rikosasianajaja/',
    },
  },
  {
    question: 'Miten valmistaudut kuulusteluun?',
    intro: [
      'Soita asianajajalle ennen kuulustelua, älä vasta sen jälkeen. Lisäksi:',
    ],
    items: [
      {
        text: 'Katso kutsusta, mitä rikosta tutkitaan ja oletko epäilty, asianomistaja vai todistaja.',
      },
      {
        text: 'Säilytä viestit, kuvat ja asiakirjat. Älä poista tai muokkaa mitään.',
      },
      {
        text: 'Älä sovi muiden osallisten kanssa siitä, mitä kuulustelussa kerrotaan.',
      },
      {
        text: 'Noudata kutsua. Jos aika ei sovi, sovi uusi poliisin kanssa etukäteen.',
      },
    ],
  },
  {
    question: 'Voiko rikoksen uhri ottaa asianajajan kuulusteluun?',
    intro: [
      'Kyllä. Asianomistajalla on oikeus valita itselleen avustaja jo esitutkintaan. Vakavissa rikoksissa tuomioistuin voi määrätä sinulle oikeudenkäyntiavustajan esitutkintaa varten, jolloin palkkio maksetaan valtion varoista.',
      'Asianomistajan on pysyttävä kuulustelussa totuudessa. Vahingonkorvausta kannattaa vaatia jo tässä vaiheessa, koska silloin syyttäjä voi ajaa vaatimustasi oikeudessa.',
    ],
    link: {
      lead: 'Lue lisää:',
      label: 'vahingonkorvaus rikoksesta',
      href: '/vahingonkorvaus/',
    },
  },
  {
    question: 'Mitä asianajaja kuulusteluun maksaa?',
    intro: [
      FEE_ANSWER,
      'Epäillylle on hänen pyynnöstään määrättävä puolustaja, jos rikoksen vähimmäisrangaistus on vähintään neljä kuukautta vankeutta tai jos hän on pidätettynä tai vangittuna. Palkkio maksetaan ensin valtion varoista. Jos sinut tuomitaan, joudut korvaamaan sen valtiolle. Jos täytät oikeusavun tuloehdot, korvaat enintään oikeusavun mukaisen määrän.',
    ],
  },
];

/** Feeds both the accordion and this page's FAQPage. */
export const KUULUSTELU_FAQ: FaqItem[] = [
  {
    q: 'Voinko kieltäytyä vastaamasta poliisin kysymyksiin?',
    a: 'Epäiltynä voit. Sinulla on oikeus vaieta ja olla muutenkin myötävaikuttamatta sen rikoksen selvittämiseen, josta sinua epäillään. Soita ennen kuulustelua, niin arvioin kanssasi, mitä kannattaa kertoa ja milloin.',
  },
  {
    q: 'Onko poliisikuulusteluun pakko mennä?',
    a: 'Kyllä, jos poliisi kutsuu sinut. Jos jäät pois ilman hyväksyttävää syytä, sinut voidaan noutaa. Oikeus vaieta ei siis vapauta saapumasta paikalle.',
  },
  {
    q: 'Voiko kuulustelupöytäkirjaa korjata?',
    a: 'Kyllä, heti kuulustelun päätyttyä. Pöytäkirja annetaan sinulle tarkastettavaksi, ja siihen on merkittävä pyytämäsi asiaankuuluvat korjaukset ja lisäykset. Sen jälkeen pöytäkirjaa ei saa enää muuttaa.',
  },
  {
    q: 'Läheiseni vietiin kuulusteluun. Mitä voin tehdä?',
    a: `Soita päivystysnumerooni ${CONTACT.phoneDisplay}. Kerro läheisesi nimi ja mitä tiedät tilanteesta. Epäilty valitsee avustajansa itse, joten varmistan häneltä, että hän haluaa minut avustajakseen. Jos poliisi vaatii vangitsemista, lue myös vangitsemisvaatimuksesta.`,
    link: { text: 'vangitsemisvaatimuksesta', href: '/pakkokeinot/' },
  },
  {
    q: 'Voinko saada asianajajan kuulusteluun yöllä tai viikonloppuna?',
    a: 'Soita, niin sovin läsnäolosta kanssasi heti puhelussa. Vastaan itse 24/7. Kuulustelu pidetään kello 22:n ja 7:n välillä vain poikkeustapauksissa, esimerkiksi omasta pyynnöstäsi tai jos sitä ei voi lykätä.',
  },
];
