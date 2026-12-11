import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import {
	makeMultilingualTextWithId,
	makeMultilingualTextWithIdWithoutGreek,
	setChildren
} from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheHymnChristHasAscended } from '$lib/utilities/initializer/shared/section-the-hymn-christ-has-ascended';

export const textTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'BBE940DE-9D25-453C-AD1A-12D5F38B0729',
		'A2DE8BA2-A3FE-4C2E-94B6-66CA181881F3',
		'Οἱ Ὕμνοι διὰ τὴν Ἀνάληψιν τοῦ Χριστοῦ πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'52AAB7FE-711B-43DA-9DEC-7B5D1C543DB3',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲗⲏⲙⲯⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'5F76721D-3C02-4EB6-B2E0-ED1CDA00C1FA',
		'أَلْحَانُ صُعُودِ الْمَسِيحِ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'F116B26C-2E91-44D6-B163-08CD791F2321',
		'The Hymns for the Ascension of Christ before the Reading of the Psalm and the Gospel',
		'98109B9E-E560-4F5B-B2DD-C815D136C769',
		'Die Lieder für die Himmelfahrt Christi vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: '3034C081-FA59-4DAD-96C4-03933AEC32C1',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnHeBowedTheHeavenAndCameDown = await makeMultilingualTextWithIdWithoutGreek(
	'EA8E5FF0-7F54-412D-932F-F2D5FDB267D6',
	'D9F950ED-BB33-473B-8B60-D5555D355399',
	'Ⲡⲓϫⲱ ϫⲉ Ⲁϥⲣⲉⲕ ⲧ̀ⲫⲉ ⲁϥⲓ̀ ⲉ̀ⲡⲉⲥⲏⲧ',
	'4A9C7392-988C-487B-90BE-F583977216B2',
	'اللَّحْنُ طَأْطَأَ السَّمَاءَ وَنَزَلَ',
	'84BB68D4-6686-496D-8783-D5C5AFEF94FD',
	'The Hymn He Bowed the Heaven and Came Down',
	'96786562-D5DE-4A91-AE68-F10EE8B24C59',
	'Das Lied Er neigte den Himmel und kam herab'
);

textTheHymnHeBowedTheHeavenAndCameDown.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnHeBowedTheHeavenAndCameDown.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnHeBowedTheHeavenAndCameDown.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnHeBowedTheHeavenAndCameDown.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnHeBowedTheHeavenAndCameDown = registerNode<Basenode>({
	id: '45F5B9DE-96CC-467E-A6B6-488B42FC3BF3',
	users: [],
	type: NodeType.Section,
	value: textTheHymnHeBowedTheHeavenAndCameDown.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheProcessionForTheAscensionOfChrist = await makeMultilingualTextWithId(
	'125DA559-F1BF-4CA6-90EE-FEDC80A75FB8',
	'2FB50480-4F4A-4FE4-8EA4-FFD9A10C4A5C',
	'Ἡ Περιφορὰ διὰ τὴν Ἀνάληψιν τοῦ Χριστοῦ',
	'87BE6A83-F60B-4E56-8F54-96E2E165AC60',
	'Ⲡⲓⲕⲱϯ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲗⲏⲙⲯⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
	'80304B72-31B9-4122-8E0A-F716E0C5F053',
	'دَوْرَةُ صُعُودِ الْمَسِيحِ',
	'56FBB2FE-AC3A-49E7-8B1B-51E6B1954ED4',
	'The Procession for the Ascension of Christ',
	'295C1C4B-5F83-48AC-8E52-31D42C6D2DD6',
	'Der Festzug für die Himmelfahrt Christi'
);

export const sectionTheProcessionForTheAscensionOfChrist = registerNode<Basenode>({
	id: 'FF194766-5F1A-460B-865F-1E2EF17A582B',
	users: [],
	type: NodeType.Section,
	value: textTheProcessionForTheAscensionOfChrist.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnHeBowedTheHeavenAndCameDown],
	[sectionTheProcessionForTheAscensionOfChrist],
	[sectionTheHymnChristHasAscended]
]);
