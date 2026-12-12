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

export const textTheConclusionOfTheProcessionForTheAscensionOfChrist =
	await makeMultilingualTextWithId(
		'F3A77307-3D65-40BE-9BAE-EF0C39C3421B',
		'5F40ECB4-9EA1-4866-B8EA-B3F659FF147C',
		'Ἡ Λῆξις τῆς Περιφορᾶς διὰ τὴν Ἀνάληψιν τοῦ Χριστοῦ',
		'F61A9276-B225-48D7-A3CB-934A42873F51',
		'Ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲡⲓⲕⲱϯ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲗⲏⲙⲯⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
		'772D0F5D-8BE5-4405-8385-793439635B23',
		'خِتَامُ دَوْرَةِ صُعُودِ الْمَسِيحِ',
		'4EACA94C-E2C0-467D-BD20-BA66019B04A9',
		'The Conclusion of the Procession for the Ascension of Christ',
		'7AFB9D1F-81D3-41B1-900A-34B67BFBC4EB',
		'Der Abschluss des Festzugs für die Himmelfahrt Christi'
	);

textTheConclusionOfTheProcessionForTheAscensionOfChrist.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheAscensionOfChrist.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheAscensionOfChrist.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheAscensionOfChrist.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheAscensionOfChrist.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheConclusionOfTheProcessionForTheAscensionOfChrist = registerNode<Basenode>({
	id: 'D3A344A7-AF87-4497-A0B5-5DCA9F8755E9',
	users: [],
	type: NodeType.Section,
	value: textTheConclusionOfTheProcessionForTheAscensionOfChrist.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheConcludingHymnOfTheProcessionForTheAscensionOfChrist =
	await makeMultilingualTextWithId(
		'25FEC58F-0EA6-45C3-811F-07A57BFF764F',
		'B7662D22-F87E-44BB-97DE-34B29F3E3115',
		'Ὁ Ὕμνος τῆς Λήξεως τῆς Περιφορᾶς διὰ τὴν Ἀνάληψιν τοῦ Χριστοῦ',
		'3A0A74DD-1526-436F-848E-49DBE754CD4C',
		'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲡⲓⲕⲱϯ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲗⲏⲙⲯⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
		'6ADFBD72-766F-4D9C-B7EB-5D2BA87E269E',
		'لَحْنُ خِتَامِ دَوْرَةِ صُعُودِ الْمَسِيحِ',
		'96DFE383-4FD3-4061-BBE6-D801339BA8AA',
		'The Concluding Hymn of the Procession for the Ascension of Christ',
		'D134583B-091F-4E70-AA83-B361896785E0',
		'Das Lied zum Abschluss des Festzugs für die Himmelfahrt Christi'
	);

textTheConcludingHymnOfTheProcessionForTheAscensionOfChrist.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheAscensionOfChrist.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheAscensionOfChrist.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheAscensionOfChrist.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheAscensionOfChrist.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheConcludingHymnOfTheProcessionForTheAscensionOfChrist =
	registerNode<Basenode>({
		id: '8DFE3DE2-7AF1-415D-8A5C-85ECCBE0ED81',
		users: [],
		type: NodeType.Section,
		value: textTheConcludingHymnOfTheProcessionForTheAscensionOfChrist.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheParalexForTheAscensionOfChrist = await makeMultilingualTextWithId(
	'069BD47F-4E4F-4F2A-A3A1-FEDDAED6FCAF',
	'3A9DC040-7F11-4A08-8D63-3ED5C512D979',
	'Ἡ Παράλεξις διὰ τὴν Ἀνάληψιν τοῦ Χριστοῦ',
	'22EB6B8F-B249-45D9-BA9C-BC4F4BE69E40',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲗⲏⲙⲯⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
	'279DFCE5-ACED-4CDB-A390-D59470322F0F',
	'الْبَرْلُكْسُ لِصُعُودِ الْمَسِيحِ',
	'94BA4BBB-D222-4282-BF45-067CE386914F',
	'The Paralex for the Ascension of Christ',
	'4ACF3E05-7DFC-45F7-9F07-D11552B067D2',
	'Der Paralex für die Himmelfahrt Christi'
);

textTheParalexForTheAscensionOfChrist.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheAscensionOfChrist.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheAscensionOfChrist.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheAscensionOfChrist.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheAscensionOfChrist.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheAscensionOfChrist = registerNode<Basenode>({
	id: '330BA6F4-6EF3-4855-82ED-F0B5BF44ED97',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForTheAscensionOfChrist.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnHeBowedTheHeavenAndCameDown],
	[sectionTheProcessionForTheAscensionOfChrist],
	[sectionTheHymnChristHasAscended],
	[sectionTheConclusionOfTheProcessionForTheAscensionOfChrist],
	[sectionTheConcludingHymnOfTheProcessionForTheAscensionOfChrist],
	[sectionTheParalexForTheAscensionOfChrist]
]);
