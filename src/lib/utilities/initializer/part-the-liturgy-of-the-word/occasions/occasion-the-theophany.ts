import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheHymnANameToBoastOfIsYourName } from '$lib/utilities/initializer/shared/section-the-hymn-a-name-to-boast-of-is-your-name';

export const textTheHymnsForTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'FA2D77E9-5D63-4903-988E-033499004729',
		'A0A7D4EA-5CB0-4B7F-B40B-8638AD7C595E',
		'Οἱ Ὕμνοι διὰ τὴν Θεοφάνειαν πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'DA60A4BB-4C23-46BB-8580-5EA997D0E255',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ϯⲑⲉⲟ̀ⲫⲁⲛⲓⲁ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'F72C263F-8ABF-4035-9F0B-F22EEFE8B203',
		'أَلْحَانُ الظُّهُورِ الْإِلَهِيِّ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'33C9BB4E-615C-4675-BC6D-182D8C998345',
		'The Hymns for the Theophany before the Reading of the Psalm and the Gospel',
		'07E12E95-F876-4D3D-BDE9-BEF4B584E16E',
		'Die Lieder für die Erscheinung Gottes vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: 'E89F3825-3526-4789-A938-2C582AF7EAE7',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnWhenYouLordWereBaptizedInTheJordan = await makeMultilingualTextWithId(
	'320C4A94-AFF3-48C1-BA93-D874752C525A',
	'DECDB299-92BE-4FD9-96C3-D39C710B6512',
	'Ὁ Ὕμνος Ἐν Ἰορδάνῃ βαπτιζομένου σου, Κύριε',
	'E903E675-6CEB-4544-A08D-13DB5B8EB1F3',
	'Ⲡⲓϫⲱ ϫⲉ Ⲉⲛ Ⲓⲟⲣⲇⲁⲛⲏ ⲃⲁⲡⲧⲓⲍⲟⲙⲉⲛⲟⲩ ⲥⲟⲩ Ⲕⲩⲣⲓⲉ',
	'82F86955-B6E8-43A1-B559-3D9060733679',
	'اللَّحْنُ بِاعْتِمَادِكَ يَا رَبُّ فِي الْأُرْدُنِّ',
	'669215D1-9D63-4993-A47D-3157498280D7',
	'The Hymn When You, Lord, Were Baptized in the Jordan',
	'44BCAE64-02CB-400E-AF9F-3D8E88315B1B',
	'Das Lied Als du, Herr, im Jordan getauft wurdest'
);

export const sectionTheHymnWhenYouLordWereBaptizedInTheJordan = registerNode<Basenode>({
	id: '07156A08-2030-4877-8A1E-7DF6A9328FC8',
	users: [],
	type: NodeType.Section,
	value: textTheHymnWhenYouLordWereBaptizedInTheJordan.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheParalexForTheTheophany = await makeMultilingualTextWithId(
	'44C3A527-7A96-4A51-87F6-57EFB0B9BEAE',
	'17C68501-EE0D-425C-9DC4-0A326238434A',
	'Ἡ Παράλεξις διὰ τὴν Θεοφάνειαν',
	'583F2DC9-F687-4DC0-9FB0-DF37D7C6B3B4',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ϯⲑⲉⲟ̀ⲫⲁⲛⲓⲁ',
	'4C933AFB-E495-47ED-BD24-6695AB94F6FB',
	'الْبَرْلُكْسُ لِلظُّهُورِ الْإِلَهِيِّ',
	'0CAAC373-22B2-4A43-89DC-6AA2B5B0D6A3',
	'The Paralex for the Theophany',
	'982627F4-9F38-4C27-9703-9042B058E3F9',
	'Der Paralex für die Erscheinung Gottes'
);

textTheParalexForTheTheophany.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheTheophany.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheTheophany.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheTheophany.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheTheophany.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheTheophany = registerNode<Basenode>({
	id: '2382796F-41D3-4A89-8894-E2A508DE320F',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForTheTheophany.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnWhenYouLordWereBaptizedInTheJordan],
	[sectionTheHymnANameToBoastOfIsYourName],
	[sectionTheParalexForTheTheophany]
]);
