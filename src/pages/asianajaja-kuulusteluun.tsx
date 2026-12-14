import SEO from '@/components/SEO';
import JsonLd from '@/components/JsonLd';
import {
  organizationSchema,
  serviceSchema,
  breadcrumbSchema,
  faqPageSchemaFrom,
  SITE_URL,
} from '@/data/schema';
import { KUULUSTELU_BLOCKS, KUULUSTELU_FAQ } from '@/data/kuulustelu';
import heroGround from '@images/rikosasianajaja-ukk.jpg';
import kuulusteluhuone from '@images/yksityishenkilot.jpg';
import ukkGround from '@images/pakkokeinot-ukk.jpg';
import Nav from '@/components/Nav';
import SiteFooter from '@/components/SiteFooter';
import CookieConsent from '@/components/CookieConsent';
import EmergencyFab from '@/components/EmergencyFab';
import ServiceHero from '@/sections/ServiceHero';
import AnswerBlocks from '@/sections/AnswerBlocks';
import EmergencyBand from '@/sections/EmergencyBand';
import FaqBand from '@/sections/FaqBand';
import Contact from '@/sections/Contact';

/**
 * "Asianajaja kuulusteluun": for someone who has just been called in, as a
 * suspect or as an asianomistaja.
 *
 * The päivystys band comes right after the hero, before the answers: this
 * visitor may have hours, not days, and on desktop the hero itself carries no
 * call button. The page supports /rikosasianajaja/ and links to it; it is not
 * a fifth practice area, so it stays out of the "Muut palvelut" menu and the
 * front page's service lists.
 */
export default function AsianajajaKuulusteluun() {
  const url = `${SITE_URL}/asianajaja-kuulusteluun/`;

  return (
    <>
      <SEO
        title="Asianajaja kuulusteluun: päivystys 24/7 | Adam Huhtamäki"
        description="Saitko kutsun poliisikuulusteluun? Avustan epäiltyjä ja asianomistajia, myös öisin ja viikonloppuisin. Ensimmäinen arvio puhelimessa 0 €."
        url={url}
      >
        <JsonLd data={organizationSchema} />
        <JsonLd
          data={serviceSchema({
            name: 'Asianajaja kuulusteluun',
            serviceType: 'Avustaminen poliisikuulustelussa',
            description:
              'Asianajaja avustaa rikoksesta epäiltyjä ja asianomistajia poliisikuulustelussa: valmistautuminen ennen kuulustelua, läsnäolo kuulustelussa ja kuulustelupöytäkirjan tarkistaminen.',
            url,
          })}
        />
        <JsonLd
          data={breadcrumbSchema([
            { name: 'Etusivu', path: '/' },
            {
              name: 'Asianajaja kuulusteluun',
              path: '/asianajaja-kuulusteluun',
            },
          ])}
        />
        {/* Built from KUULUSTELU_FAQ, the same array the accordion renders. */}
        <JsonLd data={faqPageSchemaFrom(KUULUSTELU_FAQ)} />
      </SEO>
      <Nav />
      <main>
        <ServiceHero
          kicker="Päivystys 24/7, vastaan itse"
          title="Asianajaja kuulusteluun: soita ennen ensimmäistä kysymystä"
          titleClass="text-balance text-[52px] leading-[1.08] max-md:text-[33px] max-md:leading-[1.12]"
          lede={[
            'Voit ottaa valitsemasi asianajajan mukaan poliisikuulusteluun, olitpa epäilty tai asianomistaja. Soita minulle heti, kun saat kutsun tai poliisi ottaa yhteyttä. Vastaan puhelimeen itse 24/7, ja ensimmäinen arvio puhelimessa on 0 €.',
            'Kutsussa on kerrottava, mitä rikosta tutkitaan ja missä asemassa sinua kuullaan. Ne kaksi tietoa riittävät ensimmäiseen puheluun. Toimin pääasiassa pääkaupunkiseudulla ja tarvittaessa koko Suomessa.',
          ]}
          ground={heroGround}
          portrait={kuulusteluhuone}
          portraitAlt="Kuulusteluhuoneessa yksin pöydän ääressä istuva henkilö selin kameraan"
          /* A 16:9 frame covering the 4:5 box is drawn 1.79 times the box's
             height, about 1160px at the widest. */
          portraitSizes="(max-width: 900px) 0px, 1160px"
          portraitTint={0.2}
          mobileGround={kuulusteluhuone}
        />
        {/* The component's own paragraph is about kuulustelu and no other
            page renders it, so this is its one use. */}
        <EmergencyBand title="Soita ennen kuulustelua, älä vasta sen jälkeen" />
        <AnswerBlocks section="kuulustelu" blocks={KUULUSTELU_BLOCKS} />
        <FaqBand
          title="Usein kysytyt kysymykset kuulustelusta"
          items={KUULUSTELU_FAQ}
          photo={ukkGround}
        />
        <Contact />
      </main>
      <SiteFooter />
      <EmergencyFab />
      <CookieConsent />
    </>
  );
}
