import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsForTheDescentOfTheHolySpiritBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'0507007C-74BC-4D88-A636-37DF7573908E',
		'6193DC2F-2969-4A76-BE78-5E1A8A30B58F',
		'Οἱ Ὕμνοι διὰ τὴν Κάθοδον τοῦ Ἁγίου Πνεύματος πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'9DA6C236-C050-4796-8E5B-D445118CCC38',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ⲡⲓⲓ̀ ⲉ̀ⲡⲉⲥⲏⲧ ⲛ̀ⲧⲉ Ⲡⲓⲡ̀ⲛⲉⲩⲙⲁ ⲉⲑⲟⲩⲁⲃ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'22F763FA-F4FB-4702-8128-66E9CDBDC894',
		'أَلْحَانُ حُلُولِ الرُّوحِ الْقُدُسِ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'766304DE-8184-4131-A53E-8EDCDD2D82B1',
		'The Hymns for the Descent of the Holy Spirit before the Reading of the Psalm and the Gospel',
		'1736769C-FE5F-4502-B511-CA075372B200',
		'Die Lieder für die Herabsendung des Heiligen Geistes vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheDescentOfTheHolySpiritBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheDescentOfTheHolySpiritBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheDescentOfTheHolySpiritBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheDescentOfTheHolySpiritBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheDescentOfTheHolySpiritBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheDescentOfTheHolySpiritBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: 'DEA6F4A0-7927-4F61-BD5C-6126674B5FDD',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheDescentOfTheHolySpiritBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheLitaniesOfTheThirdHour = await makeMultilingualTextWithId(
	'71A12978-E288-4863-AFA8-DEC118F1B7B5',
	'ACDBD32F-ECFA-4B4A-BA45-20216D851C20',
	'Αἱ Αἰτήσεις τῆς Τρίτης Ὥρας',
	'374B0DB1-BD08-4558-9661-1ECE98FAD0E1',
	'Ⲛⲓⲧⲱⲃϩ ⲛ̀ⲧⲉ Ϯⲁϫⲡ ⲙ̀ⲙⲁϩⲅ̅',
	'E91925D6-D3CD-4709-958B-9A6A256A6917',
	'طِلْبَاتُ السَّاعَةِ الثَّالِثَةِ',
	'E6938148-7541-4BE7-8D6A-1FB3F4C3CDF6',
	'The Litanies of the Third Hour',
	'8DC296BD-08C3-4465-B421-E5809B00E6F4',
	'Die Bitten der Dritten Stunde'
);

export const sectionTheLitaniesOfTheThirdHour = registerNode<Basenode>({
	id: '38DD6441-1CC9-495C-B1C6-429E2004C65C',
	users: [],
	type: NodeType.Section,
	value: textTheLitaniesOfTheThirdHour.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnOfTheHolySpirit = await makeMultilingualTextWithId(
	'8282BE95-E7CB-4857-B9B5-C9459D5FC72D',
	'4813F837-7F7F-4180-8535-520C57FB43F9',
	'Ὁ Ὕμνος τοῦ Ἁγίου Πνεύματος',
	'E068B531-F8C8-487F-80E8-CC940F2C03D5',
	'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ Ⲡⲓⲡ̀ⲛⲉⲩⲙⲁ ⲉⲑⲟⲩⲁⲃ',
	'1F863E1C-4581-41FC-BE47-D5CC297B4989',
	'لَحْنُ الرُّوحِ الْقُدُسِ',
	'AE93154C-C1B1-4A63-85EF-24A57C403940',
	'The Hymn of the Holy Spirit',
	'49395943-87DF-47A2-A232-A7680E8FE821',
	'Das Lied des Heiligen Geistes'
);

export const sectionTheHymnOfTheHolySpirit = registerNode<Basenode>({
	id: '8B9B6922-AC09-461A-AA7C-B663027A0865',
	users: [],
	type: NodeType.Section,
	value: textTheHymnOfTheHolySpirit.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheParalexForTheDescentOfTheHolySpirit = await makeMultilingualTextWithId(
	'92D5B269-B6CB-42A1-9841-FB58885D8613',
	'147D24C5-3A79-4420-BEAF-B46BCE2D444E',
	'Ἡ Παράλεξις διὰ τὴν Κάθοδον τοῦ Ἁγίου Πνεύματος',
	'2C475311-2305-45A2-8D9F-21CC50225473',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ⲡⲓⲓ̀ ⲉ̀ⲡⲉⲥⲏⲧ ⲛ̀ⲧⲉ Ⲡⲓⲡ̀ⲛⲉⲩⲙⲁ ⲉⲑⲟⲩⲁⲃ',
	'12667ED0-3DAE-402D-B29E-715613D5CDF1',
	'الْبَرْلُكْسُ لِحُلُولِ الرُّوحِ الْقُدُسِ',
	'D0386FEB-59F1-4747-8829-3007DDA4AFEC',
	'The Paralex for the Descent of the Holy Spirit',
	'22DDF846-75EA-4A9D-9D00-C65FEF1270F2',
	'Der Paralex für die Herabsendung des Heiligen Geistes'
);

textTheParalexForTheDescentOfTheHolySpirit.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheDescentOfTheHolySpirit.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheDescentOfTheHolySpirit.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheDescentOfTheHolySpirit.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheDescentOfTheHolySpirit.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheDescentOfTheHolySpirit = registerNode<Basenode>({
	id: '33E4850B-02C4-4BBE-ABCE-ED52BD2BF952',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForTheDescentOfTheHolySpirit.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheDescentOfTheHolySpiritBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheLitaniesOfTheThirdHour],
	[sectionTheHymnOfTheHolySpirit],
	[sectionTheParalexForTheDescentOfTheHolySpirit]
]);
