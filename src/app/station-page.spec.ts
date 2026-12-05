import { byText, click, press, visit } from './testing/visit';

/**
 * The short part of every Station page: what a visitor standing at the Stele sees first.
 * Expected texts are the approved German short texts and the Italian and English drafts.
 */
const stations = [
  {
    url: '/1',
    de: {
      keyword: 'künstlerisch',
      title: 'Die Musikmeile als Kunstwerk',
      fact: 'Die sechs Stelen hat der Künstler Luis Seiwald aus Pichl in Gsies gestaltet.',
      question: 'Was ergeben die sechs Stelen zusammen?',
    },
    it: {
      keyword: 'arte',
      title: 'Il Miglio della musica come opera d’arte',
      fact: 'Le sei stele sono opera dell’artista Luis Seiwald di Colle in Casies.',
      question: 'Che cosa formano insieme le sei stele?',
    },
    en: {
      keyword: 'artistic',
      title: 'The Music Mile as a work of art',
      fact: 'The six stelae were designed by the artist Luis Seiwald from Pichl in Gsies.',
      question: 'What do the six stelae form together?',
    },
  },
  {
    url: '/2',
    de: {
      keyword: 'geschichtlich',
      title: '200 Jahre Geschichte',
      fact: 'Sechs Chronikbücher erzählen die Geschichte – südtirolweit wohl einzigartig.',
      question: 'Wie alt war Sebastian Baur, als er die Musikkapelle gründete?',
    },
    it: {
      keyword: 'storia',
      title: '200 anni di storia',
      fact: 'Sei volumi di cronaca raccontano la storia – probabilmente un caso unico in Alto Adige.',
      question: 'Quanti anni aveva Sebastian Baur quando fondò la banda?',
    },
    en: {
      keyword: 'historical',
      title: '200 years of history',
      fact: 'Six chronicle books tell its story – probably unique in all of South Tyrol.',
      question: 'How old was Sebastian Baur when he founded the band?',
    },
  },
  {
    url: '/3',
    de: {
      keyword: 'organisatorisch',
      title: 'Verein & Dorf',
      fact: 'Vom Kassier bis zur Chronistin: 14 Ämter halten die Kapelle am Laufen.',
      question: 'Wann spielte die erste Frau in der Musikkapelle Toblach mit?',
    },
    it: {
      keyword: 'organizzazione',
      title: 'Associazione & paese',
      fact: 'Dal tesoriere alla cronista: 14 incarichi fanno funzionare la banda.',
      question: 'Quando suonò per la prima volta una donna nella Banda Musicale di Dobbiaco?',
    },
    en: {
      keyword: 'organisational',
      title: 'Club & village',
      fact: 'From treasurer to chronicler: 14 offices keep the band going.',
      question: 'When did the first woman play in the Musikkapelle Toblach?',
    },
  },
  {
    url: '/4',
    de: {
      keyword: 'klanglich',
      title: 'Klang & Konzerte',
      fact: 'Seit 2007 spielt die Kapelle in der Kunststufe – der höchsten Kategorie.',
      question: 'Wie viele Musikant*innen spielen heute ungefähr in der Kapelle?',
    },
    it: {
      keyword: 'sonorità',
      title: 'Suono & concerti',
      fact: 'Dal 2007 la banda suona nella categoria più alta.',
      question: 'Quanti musicanti suonano oggi all’incirca nella banda?',
    },
    en: {
      keyword: 'sonorous',
      title: 'Sound & concerts',
      fact: 'Since 2007 the band has played in the art grade – the highest category.',
      question: 'Roughly how many musicians play in the band today?',
    },
  },
  {
    url: '/5',
    de: {
      keyword: 'modisch',
      title: 'Tracht & Uniform',
      fact: 'Toblach hat zwei Gewänder: die Festtagstracht und die Uniform, „Montur“ genannt.',
      question: 'Warum bekam die Kapelle nach 1886 wieder eine neue Tracht?',
    },
    it: {
      keyword: 'moda',
      title: 'Costume & uniforme',
      fact: 'Dobbiaco ha due abiti: il costume tradizionale delle feste e l’uniforme, detta “Montur”.',
      question: 'Perché dopo il 1886 la banda ebbe di nuovo un costume nuovo?',
    },
    en: {
      keyword: 'fashionable',
      title: 'Costume & uniform',
      fact: 'Toblach has two outfits: the festive traditional costume and the uniform, called the “Montur”.',
      question: 'Why did the band get a new costume again after 1886?',
    },
  },
  {
    url: '/6',
    de: {
      keyword: 'ausgebildet',
      title: 'Jugend & Musik',
      fact: 'Seit 2014 lernen Kinder der 4. und 5. Klasse in der Bläserklasse ein Instrument.',
      question: 'Seit wann gibt es die Bläserklasse an der Grundschule Toblach?',
    },
    it: {
      keyword: 'formazione',
      title: 'Giovani & musica',
      fact: 'Dal 2014 i bambini di quarta e quinta elementare imparano uno strumento nella Classe Musicale.',
      question: 'Da quando esiste la Classe Musicale alla scuola elementare di Dobbiaco?',
    },
    en: {
      keyword: 'trained',
      title: 'Youth & music',
      fact: 'Since 2014, children in the 4th and 5th years have learned an instrument in the Bläserklasse, the wind class.',
      question: 'Since when has Toblach Primary School had its Bläserklasse?',
    },
  },
];

const glance = { de: 'Auf einen Blick', it: 'In breve', en: 'At a glance' };

describe('Station page', () => {
  for (const station of stations) {
    for (const lang of ['de', 'it', 'en'] as const) {
      const t = station[lang];

      it(`${station.url} opens with keyword, title, three facts and the quiz question (${lang})`, async () => {
        const page = await visit(station.url, lang);
        const h1 = page.el.querySelector('h1');
        const facts = page.el.querySelectorAll(`ul[aria-label="${glance[lang]}"] li`);

        expect(h1?.textContent?.trim()).toBe(t.title);
        expect(h1?.closest('section')?.textContent).toContain(t.keyword);
        expect(facts.length).toBe(3);
        expect([...facts].map((f) => f.textContent?.trim())).toContain(t.fact);
        expect(page.text()).toContain(t.question);
      });
    }
  }

  describe('"Raten Sie mal" card', () => {
    const answer = {
      de: 'Das Logo der Musikkapelle',
      it: 'Il logo della banda musicale',
      en: 'The band’s logo',
    };
    const reveal = {
      de: 'Erst alle sechs zusammen ergeben das Ganze',
      it: 'Solo tutte e sei insieme formano l’intero',
      en: 'Only all six together make up the whole',
    };

    for (const lang of ['de', 'it', 'en'] as const) {
      it(`shows answer and explanation once the card is clicked (${lang})`, async () => {
        const page = await visit('/1', lang);
        expect(page.text()).not.toContain(answer[lang]);
        expect(page.text()).not.toContain(reveal[lang]);

        await click(page, byText(page.el, stations[0][lang].question)?.closest('[role="button"]'));

        expect(page.text()).toContain(answer[lang]);
        expect(page.text()).toContain(reveal[lang]);
      });
    }

    it('flips with the Enter key', async () => {
      const page = await visit('/1', 'de');
      const card = byText(page.el, stations[0].de.question)?.closest('[role="button"]');

      await press(page, card, 'Enter');

      expect(page.text()).toContain(answer.de);
    });
  });

  describe('next-Station teaser', () => {
    const teaser = (el: HTMLElement, label: string) =>
      [...el.querySelectorAll('a')].find((a) => a.textContent?.includes(label));

    for (const nr of [1, 2, 3, 4, 5]) {
      it(`/${nr} leads on to /${nr + 1}`, async () => {
        const page = await visit(`/${nr}`, 'de');
        const link = teaser(page.el, 'Nächstes Kapitel');

        expect(link?.getAttribute('href')).toBe(`/${nr + 1}`);
        expect(link?.textContent).toContain(stations[nr].de.title);
      });
    }

    it('/6 is the end of the Musikmeile and has no teaser', async () => {
      const page = await visit('/6', 'de');
      expect(teaser(page.el, 'Nächstes Kapitel')).toBeUndefined();
    });

    it('reads in Italian', async () => {
      const page = await visit('/1', 'it');
      expect(teaser(page.el, 'Prossimo capitolo')?.textContent).toContain(stations[1].it.title);
    });

    it('reads in English', async () => {
      const page = await visit('/1', 'en');
      expect(teaser(page.el, 'Next chapter')?.textContent).toContain(stations[1].en.title);
    });
  });
});
