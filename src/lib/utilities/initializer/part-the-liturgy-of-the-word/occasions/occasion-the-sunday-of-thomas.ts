import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import {
	makeMultilingualTextWithId,
	makeMultilingualTextWithIdWithoutGreek,
	setChildren
} from '$lib/utilities/initializer/constructors';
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

export const textTheHymnsForTheSundayOfThomasBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'042138DD-89CC-4ECC-8271-04654A536D0D',
		'A2342B06-08FF-4658-928D-4DAD0E0E7D2F',
		'Οἱ Ὕμνοι διὰ τὴν Κυριακὴν τοῦ Θωμᾶ πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'EF7CA08E-A1FD-405A-8C9D-28B781AD2AFB',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ϯⲕⲩⲣⲓⲁ̀ⲕⲏ ⲛ̀ⲧⲉ Ⲑⲱⲙⲁⲥ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'2852793B-2493-48A3-8F66-B13A4FFE679C',
		'أَلْحَانُ أَحَدِ تُومَا قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'F49700A6-2A71-4311-958A-403BAFB18D94',
		'The Hymns for the Sunday of Thomas before the Reading of the Psalm and the Gospel',
		'3CFC0FFB-74EE-4869-B0A1-424CD47F9525',
		'Die Lieder für den Sonntag des Thomas vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheSundayOfThomasBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheSundayOfThomasBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheSundayOfThomasBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheSundayOfThomasBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheSundayOfThomasBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheSundayOfThomasBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: '461B50CB-8D16-42A6-8D1A-CCDB88763B4F',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheSundayOfThomasBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnThomasMyChosenOneComeToMe = await makeMultilingualTextWithIdWithoutGreek(
	'42EE2AC7-ABFD-4EF0-A687-18826501D0E4',
	'1A11D0E4-730D-49E0-88C4-807F2F711F4E',
	'Ⲡⲓϫⲱ ϫⲉ Ⲑⲱⲙⲁⲥ ⲡⲁⲥⲱⲧⲡ ⲁ̀ⲙⲟⲩ ϣⲁⲣⲟⲓ',
	'FB876496-2264-4400-AF40-E5DF8B68C36F',
	'اللَّحْنُ يَا تُومَا مُخْتَارِي هَلُمَّ إِلَيَّ',
	'FF438E2C-B5DB-4738-A031-CDB2B3060C06',
	'The Hymn Thomas, My Chosen One, Come to Me',
	'BEEB1509-1880-4222-9F8F-D2F444E8D959',
	'Das Lied Thomas, mein Auserwählter, komm zu mir'
);

export const sectionTheHymnThomasMyChosenOneComeToMe = registerNode<Basenode>({
	id: '818B52D2-4352-435B-9DB8-B86B3B592B10',
	users: [],
	type: NodeType.Section,
	value: textTheHymnThomasMyChosenOneComeToMe.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheSundayOfThomasBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnThomasMyChosenOneComeToMe],
	[sectionTheHymnAllTheChoirs],
	[sectionTheHymnAllYouHeavenlyOrders],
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
