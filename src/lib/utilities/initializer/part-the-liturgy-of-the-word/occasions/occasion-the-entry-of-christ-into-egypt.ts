import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import {
	makeMultilingualTextWithId,
	makeMultilingualTextWithIdWithoutGreek,
	setChildren
} from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsForTheEntryOfChristIntoEgyptBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'4D6B52E2-FCF2-442C-8F64-C8AC032E6241',
		'FEE64FC5-A20C-47D4-967A-6AC2C37F157F',
		'Οἱ Ὕμνοι διὰ τὴν Εἴσοδον τοῦ Χριστοῦ εἰς Αἴγυπτον πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'BE62FB95-EB79-4E66-89B6-44BEDC79FB07',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ⲡⲓⲓ̀ ⲉ̀ϧⲟⲩⲛ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ ⲉ̀Ⲭⲏⲙⲓ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'00C534B8-DAC8-4E04-BBC7-3CA667E316BD',
		'أَلْحَانُ دُخُولِ الْمَسِيحِ أَرْضَ مِصْرَ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'363691F2-1D0E-4D7D-82D7-BDF012CC8491',
		'The Hymns for the Entry of Christ into Egypt before the Reading of the Psalm and the Gospel',
		'7E127337-142C-4499-94ED-9C7CC8422EA1',
		'Die Lieder für den Einzug Christi in Ägypten vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheEntryOfChristIntoEgyptBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheEntryOfChristIntoEgyptBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheEntryOfChristIntoEgyptBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheEntryOfChristIntoEgyptBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheEntryOfChristIntoEgyptBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheEntryOfChristIntoEgyptBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: '66E2A0C7-35FC-4C2D-A629-3D5CA5BFDBA9',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheEntryOfChristIntoEgyptBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnGodWhoIsGlorified = await makeMultilingualTextWithIdWithoutGreek(
	'60912CB2-40C2-4360-B552-2480CA1EC9EB',
	'401C3887-37F4-4628-ACE9-9C82F397017B',
	'Ⲡⲓϫⲱ ϫⲉ Ⲫ̀ⲛⲟⲩϯ ⲫⲏⲉ̀ⲧⲟⲩϯⲱⲟⲩ ⲛⲁϥ',
	'3B8744FB-C45E-4D26-B911-8320935F6F9F',
	'اللَّحْنُ اللَّهُ الْمُمَجَّدُ',
	'6F842117-E374-4B2C-AFE4-2BC1B4AC39AE',
	'The Hymn God, Who Is Glorified',
	'68DB3D58-8C7F-4E46-8DF4-E1DCD91C9F86',
	'Das Lied Gott, der verherrlicht wird'
);

export const sectionTheHymnGodWhoIsGlorified = registerNode<Basenode>({
	id: '3853BFE7-447E-4895-833C-5DF5944054D5',
	users: [],
	type: NodeType.Section,
	value: textTheHymnGodWhoIsGlorified.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheParalexForTheEntryOfChristIntoEgypt = await makeMultilingualTextWithId(
	'2D7FF2C9-A6A6-4C72-9986-769E3B8FCA5B',
	'86F15313-6D34-4459-B49B-3E53B1E20AD0',
	'Ἡ Παράλεξις διὰ τὴν Εἴσοδον τοῦ Χριστοῦ εἰς Αἴγυπτον',
	'A4E01974-5F85-4279-BD1A-195CBA33E2AC',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ⲡⲓⲓ̀ ⲉ̀ϧⲟⲩⲛ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ ⲉ̀Ⲭⲏⲙⲓ',
	'47290D32-07D2-4DC1-AB54-03FF9CB7D9AC',
	'الْبَرْلُكْسُ لِدُخُولِ الْمَسِيحِ أَرْضَ مِصْرَ',
	'E79891C9-5D10-4951-AA8D-A18C4725EECB',
	'The Paralex for the Entry of Christ into Egypt',
	'E89B9BFB-F920-46A4-9309-FBAC05767DE5',
	'Der Paralex für den Einzug Christi in Ägypten'
);

textTheParalexForTheEntryOfChristIntoEgypt.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheEntryOfChristIntoEgypt.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheEntryOfChristIntoEgypt.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheEntryOfChristIntoEgypt.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheEntryOfChristIntoEgypt.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheEntryOfChristIntoEgypt = registerNode<Basenode>({
	id: '6AFA2326-C09F-4EDD-B367-17AF067C9D2E',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForTheEntryOfChristIntoEgypt.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheEntryOfChristIntoEgyptBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnGodWhoIsGlorified],
	[sectionTheParalexForTheEntryOfChristIntoEgypt]
]);
