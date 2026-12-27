import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheHymnAllTheChoirs } from '$lib/utilities/initializer/shared/section-the-hymn-all-the-choirs';
import { sectionTheHymnAllYouHeavenlyOrders } from '$lib/utilities/initializer/shared/section-the-hymn-all-you-heavenly-orders';
import { sectionTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning } from '$lib/utilities/initializer/shared/section-the-hymn-the-logos-who-like-the-father-and-the-spirit-is-without-beginning';
import { sectionTheHymnWhenTheStoneWasSealedByTheJews } from '$lib/utilities/initializer/shared/section-the-hymn-when-the-stone-was-sealed-by-the-jews';
import { sectionTheHymnYourResurrectionChristSavior } from '$lib/utilities/initializer/shared/section-the-hymn-your-resurrection-christ-savior';
import { sectionTheHymnLetWhatIsInHeavenRejoice } from '$lib/utilities/initializer/shared/section-the-hymn-let-what-is-in-heaven-rejoice';
import { sectionTheProcessionForTheResurrectionOfChrist } from '$lib/utilities/initializer/shared/section-the-procession-for-the-resurrection-of-christ';
import { sectionTheConclusionOfTheProcessionForTheResurrectionOfChrist } from '$lib/utilities/initializer/shared/section-the-conclusion-of-the-procession-for-the-resurrection-of-christ';
import { sectionTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist } from '$lib/utilities/initializer/shared/section-the-concluding-hymn-of-the-procession-for-the-resurrection-of-christ';
import { sectionTheParalexForTheResurrectionOfChrist } from '$lib/utilities/initializer/shared/section-the-paralex-for-the-resurrection-of-christ';
import { sectionTheHymnChristIsRisen } from '$lib/utilities/initializer/shared/section-the-hymn-christ-is-risen';

export const textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'E8B0129D-7A63-45E0-9BF7-99689ACB6FF3',
		'75125ED6-42C5-4A8C-ACC6-7F194D0F4BAD',
		'Οἱ Ὕμνοι διὰ τὴν Ἀνάστασιν τοῦ Χριστοῦ πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'CDEA0EA8-C2FF-47E5-A935-285C6DEB064D',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'87A45C45-C143-42D6-A06C-C9F496E91044',
		'أَلْحَانُ قِيَامَةِ الْمَسِيحِ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'9A344AD1-C259-42C3-8961-5B32AB10666E',
		'The Hymns for the Resurrection of Christ before the Reading of the Psalm and the Gospel',
		'969885A0-578E-4C5A-A306-F2773A533BA5',
		'Die Lieder für die Auferstehung Christi vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: '612D7EAE-0554-4797-919A-A29F3A169CEC',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheResurrectionEnactment = await makeMultilingualTextWithId(
	'E1DDE443-B80B-4403-8472-8065ED842679',
	'D097940E-960D-4CD8-9E6F-30AC08988952',
	'Ὁ Τύπος τῆς Ἀναστάσεως',
	'8C37B225-519D-4E71-B90C-C8891B48E23C',
	'Ⲡⲓⲧⲩⲡⲟⲥ ⲛ̀ⲧⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ',
	'AC97850E-C830-4AE6-9EA9-BC0912A89346',
	'تَمْثِيلِيَّةُ الْقِيَامَةِ',
	'8C382154-47F9-4616-B120-86376EBCC522',
	'The Resurrection Enactment',
	'DA5E779F-E03A-4B98-A553-D974B78D243A',
	'Das Auferstehungsspiel'
);

textTheResurrectionEnactment.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheResurrectionEnactment.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheResurrectionEnactment.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheResurrectionEnactment.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheResurrectionEnactment.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheResurrectionEnactment = registerNode<Basenode>({
	id: '9CDED68A-9B23-4931-83D4-26438BB90AFD',
	users: [],
	type: NodeType.Section,
	value: textTheResurrectionEnactment.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnAllTheChoirs],
	[sectionTheHymnAllYouHeavenlyOrders],
	[sectionTheResurrectionEnactment],
	[sectionTheProcessionForTheResurrectionOfChrist],
	[sectionTheHymnChristIsRisen],
	[sectionTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning],
	[sectionTheHymnWhenTheStoneWasSealedByTheJews],
	[sectionTheHymnYourResurrectionChristSavior],
	[sectionTheHymnLetWhatIsInHeavenRejoice],
	[sectionTheConclusionOfTheProcessionForTheResurrectionOfChrist],
	[sectionTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist],
	[sectionTheParalexForTheResurrectionOfChrist]
]);
