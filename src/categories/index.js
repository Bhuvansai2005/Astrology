// Combined Books Catalogue by Category
import { puranasBooks } from './puranas.js';
import { adhyatmaBooks } from './adhyatma.js';
import { vedavyasacharyaBooks } from './vedavyasacharya.js';
import { uttaradiMathaBooks } from './uttaradi-matha.js';
import { sahityaPrakashanaBooks } from './sahitya-prakashana.js';
import { vidyaGanapathiPrakashanaBooks } from './vidya-ganapathi-prakashana.js';
import { ramakrishnaAshramaBooks } from './ramakrishna-ashrama.js';
import { omkaraPrakashanaBooks } from './omkara-prakashana.js';
import { srinidhiBooks } from './srinidhi-books.js';
import { prachetaBookHouseBooks } from './pracheta-book-house.js';
import { ayodhyaPrakashanaBooks } from './ayodhya-prakashana.js';
import { sanatanaDharmaBooks } from './sanatana-dharma.js';
import { madhwaGranthaPrakashanaBooks } from './madhwa-grantha-prakashana.js';
import { nirantaraPrakashanaBooks } from './nirantara-prakashana.js';
import { astrologyBooks } from './astrology.js';
import { samajaPustakalayaBooks } from './samaja-pustakalaya.js';
import { santhoshkumarMehendaleBooks } from './santhoshkumar-mehendale.js';
import { gitaPressBooks } from './gita-press.js';
import { sarvajnacharyaTrustBooks } from './sarvajnacharya-trust.js';
import { ashtangaYogaBooks } from './ashtanga-yoga.js';
import { ankithaPrakashanaBooks } from './ankitha-prakashana.js';
import { anantaPrakashanaBooks } from './ananta-prakashana.js';
import { chinmayaPrakashanaBooks } from './chinmaya-prakashana.js';
import { sriPustakamBooks } from './sri-pustakam.js';
import { ramayanaMahabharataBooks } from './ramayana-mahabharata.js';
import { janapadaUniversityBooks } from './janapada-university.js';
import { hbhBooks } from './hbh-books.js';
import { vedasBooks } from './vedas.js';
import { sakshiTrustBooks } from './sakshi-trust.js';
import { sahanaPublicationBooks } from './sahana-publication.js';
import { templeInscriptionsBooks } from './temple-inscriptions.js';
import { shadjaBooks } from './shadja.js';
import { tukaramJadhavBooks } from './tukaram-jadhav.js';
import { rishisBooks } from './rishis.js';
import { yajiPrakashanaBooks } from './yaji-prakashana.js';
import { chhatrapatiShivajiBooks } from './chhatrapati-shivaji.js';
import { iskconBooks } from './iskcon.js';
import { sapnaBookHouseBooks } from './sapna-book-house.js';
import { childrensSpiritualBooks } from './childrens-spiritual.js';
import { bhagavadGitaBooks } from './bhagavad-gita.js';
import { sriKrishnaBooks } from './sri-krishna.js';
import { oshoBooks } from './osho.js';
import { vyasanakerePrabhanjanacharyaBooks } from './vyasanakere-prabhanjanacharya.js';
import { vasanthaPrakashanaBooks } from './vasantha-prakashana.js';
import { panditAradhyaBooks } from './pandit-aradhya.js';
import { omMallBooks } from './om-mall.js';
import { sondaMathaBooks } from './sonda-matha.js';
import { upasanaPrakashanaBooks } from './upasana-prakashana.js';
import { kamadhenuPrakashanaBooks } from './kamadhenu-prakashana.js';
import { deviBooks } from './devi-books.js';
import { bhagavataBooks } from './bhagavata.js';
import { siddheshwaraSwamiBooks } from './siddheshwara-swami.js';
import { bharataSamskrutiBooks } from './bharata-samskruti.js';
import { vishnuSahasranamaBooks } from './vishnu-sahasranama.js';
import { vidyapeethaBooks } from './vidyapeetha.js';
import { kaustubhaBooks } from './kaustubha.js';
import { saraswatiRatnakaraBooks } from './saraswati-ratnakara.js';
import { bannanjeGovindacharyaBooks } from './bannanje-govindacharya.js';
import { sahityalokaBooks } from './sahityaloka.js';
import { tantraMantraBooks } from './tantra-mantra.js';
import { otherBooks } from './other-books.js';
import { sacredArticlesBooks } from './sacred-articles.js';

export {
  puranasBooks,
  adhyatmaBooks,
  vedavyasacharyaBooks,
  uttaradiMathaBooks,
  sahityaPrakashanaBooks,
  vidyaGanapathiPrakashanaBooks,
  ramakrishnaAshramaBooks,
  omkaraPrakashanaBooks,
  srinidhiBooks,
  prachetaBookHouseBooks,
  ayodhyaPrakashanaBooks,
  sanatanaDharmaBooks,
  madhwaGranthaPrakashanaBooks,
  nirantaraPrakashanaBooks,
  astrologyBooks,
  samajaPustakalayaBooks,
  santhoshkumarMehendaleBooks,
  gitaPressBooks,
  sarvajnacharyaTrustBooks,
  ashtangaYogaBooks,
  ankithaPrakashanaBooks,
  anantaPrakashanaBooks,
  chinmayaPrakashanaBooks,
  sriPustakamBooks,
  ramayanaMahabharataBooks,
  janapadaUniversityBooks,
  hbhBooks,
  vedasBooks,
  sakshiTrustBooks,
  sahanaPublicationBooks,
  templeInscriptionsBooks,
  shadjaBooks,
  tukaramJadhavBooks,
  rishisBooks,
  yajiPrakashanaBooks,
  chhatrapatiShivajiBooks,
  iskconBooks,
  sapnaBookHouseBooks,
  childrensSpiritualBooks,
  bhagavadGitaBooks,
  sriKrishnaBooks,
  oshoBooks,
  vyasanakerePrabhanjanacharyaBooks,
  vasanthaPrakashanaBooks,
  panditAradhyaBooks,
  omMallBooks,
  sondaMathaBooks,
  upasanaPrakashanaBooks,
  kamadhenuPrakashanaBooks,
  deviBooks,
  bhagavataBooks,
  siddheshwaraSwamiBooks,
  bharataSamskrutiBooks,
  vishnuSahasranamaBooks,
  vidyapeethaBooks,
  kaustubhaBooks,
  saraswatiRatnakaraBooks,
  bannanjeGovindacharyaBooks,
  sahityalokaBooks,
  tantraMantraBooks,
  otherBooks,
  sacredArticlesBooks,
};

export const BOOKS_BY_CATEGORY = {
  'puranas': puranasBooks,
  'adhyatma': adhyatmaBooks,
  'vedavyasacharya': vedavyasacharyaBooks,
  'uttaradi-matha': uttaradiMathaBooks,
  'sahitya-prakashana': sahityaPrakashanaBooks,
  'vidya-ganapathi-prakashana': vidyaGanapathiPrakashanaBooks,
  'ramakrishna-ashrama': ramakrishnaAshramaBooks,
  'omkara-prakashana': omkaraPrakashanaBooks,
  'srinidhi-books': srinidhiBooks,
  'pracheta-book-house': prachetaBookHouseBooks,
  'ayodhya-prakashana': ayodhyaPrakashanaBooks,
  'sanatana-dharma': sanatanaDharmaBooks,
  'madhwa-grantha-prakashana': madhwaGranthaPrakashanaBooks,
  'nirantara-prakashana': nirantaraPrakashanaBooks,
  'astrology': astrologyBooks,
  'samaja-pustakalaya': samajaPustakalayaBooks,
  'santhoshkumar-mehendale': santhoshkumarMehendaleBooks,
  'gita-press': gitaPressBooks,
  'sarvajnacharya-trust': sarvajnacharyaTrustBooks,
  'ashtanga-yoga': ashtangaYogaBooks,
  'ankitha-prakashana': ankithaPrakashanaBooks,
  'ananta-prakashana': anantaPrakashanaBooks,
  'chinmaya-prakashana': chinmayaPrakashanaBooks,
  'sri-pustakam': sriPustakamBooks,
  'ramayana-mahabharata': ramayanaMahabharataBooks,
  'janapada-university': janapadaUniversityBooks,
  'hbh-books': hbhBooks,
  'vedas': vedasBooks,
  'sakshi-trust': sakshiTrustBooks,
  'sahana-publication': sahanaPublicationBooks,
  'temple-inscriptions': templeInscriptionsBooks,
  'shadja': shadjaBooks,
  'tukaram-jadhav': tukaramJadhavBooks,
  'rishis': rishisBooks,
  'yaji-prakashana': yajiPrakashanaBooks,
  'chhatrapati-shivaji': chhatrapatiShivajiBooks,
  'iskcon': iskconBooks,
  'sapna-book-house': sapnaBookHouseBooks,
  'childrens-spiritual': childrensSpiritualBooks,
  'bhagavad-gita': bhagavadGitaBooks,
  'sri-krishna': sriKrishnaBooks,
  'osho': oshoBooks,
  'vyasanakere-prabhanjanacharya': vyasanakerePrabhanjanacharyaBooks,
  'vasantha-prakashana': vasanthaPrakashanaBooks,
  'pandit-aradhya': panditAradhyaBooks,
  'om-mall': omMallBooks,
  'sonda-matha': sondaMathaBooks,
  'upasana-prakashana': upasanaPrakashanaBooks,
  'kamadhenu-prakashana': kamadhenuPrakashanaBooks,
  'devi-books': deviBooks,
  'bhagavata': bhagavataBooks,
  'siddheshwara-swami': siddheshwaraSwamiBooks,
  'bharata-samskruti': bharataSamskrutiBooks,
  'vishnu-sahasranama': vishnuSahasranamaBooks,
  'vidyapeetha': vidyapeethaBooks,
  'kaustubha': kaustubhaBooks,
  'saraswati-ratnakara': saraswatiRatnakaraBooks,
  'bannanje-govindacharya': bannanjeGovindacharyaBooks,
  'sahityaloka': sahityalokaBooks,
  'tantra-mantra': tantraMantraBooks,
  'other-books': otherBooks,
  'sacred-articles': sacredArticlesBooks,
};

export const CATALOG_ITEMS = [
  ...puranasBooks,
  ...adhyatmaBooks,
  ...vedavyasacharyaBooks,
  ...uttaradiMathaBooks,
  ...sahityaPrakashanaBooks,
  ...vidyaGanapathiPrakashanaBooks,
  ...ramakrishnaAshramaBooks,
  ...omkaraPrakashanaBooks,
  ...srinidhiBooks,
  ...prachetaBookHouseBooks,
  ...ayodhyaPrakashanaBooks,
  ...sanatanaDharmaBooks,
  ...madhwaGranthaPrakashanaBooks,
  ...nirantaraPrakashanaBooks,
  ...astrologyBooks,
  ...samajaPustakalayaBooks,
  ...santhoshkumarMehendaleBooks,
  ...gitaPressBooks,
  ...sarvajnacharyaTrustBooks,
  ...ashtangaYogaBooks,
  ...ankithaPrakashanaBooks,
  ...anantaPrakashanaBooks,
  ...chinmayaPrakashanaBooks,
  ...sriPustakamBooks,
  ...ramayanaMahabharataBooks,
  ...janapadaUniversityBooks,
  ...hbhBooks,
  ...vedasBooks,
  ...sakshiTrustBooks,
  ...sahanaPublicationBooks,
  ...templeInscriptionsBooks,
  ...shadjaBooks,
  ...tukaramJadhavBooks,
  ...rishisBooks,
  ...yajiPrakashanaBooks,
  ...chhatrapatiShivajiBooks,
  ...iskconBooks,
  ...sapnaBookHouseBooks,
  ...childrensSpiritualBooks,
  ...bhagavadGitaBooks,
  ...sriKrishnaBooks,
  ...oshoBooks,
  ...vyasanakerePrabhanjanacharyaBooks,
  ...vasanthaPrakashanaBooks,
  ...panditAradhyaBooks,
  ...omMallBooks,
  ...sondaMathaBooks,
  ...upasanaPrakashanaBooks,
  ...kamadhenuPrakashanaBooks,
  ...deviBooks,
  ...bhagavataBooks,
  ...siddheshwaraSwamiBooks,
  ...bharataSamskrutiBooks,
  ...vishnuSahasranamaBooks,
  ...vidyapeethaBooks,
  ...kaustubhaBooks,
  ...saraswatiRatnakaraBooks,
  ...bannanjeGovindacharyaBooks,
  ...sahityalokaBooks,
  ...tantraMantraBooks,
  ...otherBooks,
  ...sacredArticlesBooks,
];

export default CATALOG_ITEMS;
