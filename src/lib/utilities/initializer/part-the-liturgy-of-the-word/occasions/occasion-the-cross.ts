import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsForTheCrossBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'4900D22D-1F39-44C0-ABD2-1FEE92A997BF',
		'8328AE66-7E9D-4C50-B0AF-3980D2FD33EB',
		'Οἱ Ὕμνοι διὰ τὸν Σταυρὸν πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'6DE500F0-00CD-4738-A1B1-C6397A4E9362',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ⲡⲓⲥ̀ⲧⲁⲩⲣⲟⲥ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'380D7FDA-919C-44D4-B50D-BFDA8126A375',
		'أَلْحَانُ الصَّلِيبِ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'C99A8D24-62B9-424F-9681-1CDBD8CBC0FF',
		'The Hymns for the Cross before the Reading of the Psalm and the Gospel',
		'A6112BEB-8DB3-43F4-80EE-C5145711F14F',
		'Die Lieder für das Kreuz vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheCrossBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheCrossBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheCrossBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheCrossBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheCrossBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheCrossBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: 'BEBB69AC-2CA5-4AC0-97C6-9935505CEFF4',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheCrossBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnOfConstantine = await makeMultilingualTextWithId(
	'D7468019-3AFB-489B-9D0C-A346F5765757',
	'2515DFFC-C8C1-4D23-9709-97007CBF6C39',
	'Ὁ Ὕμνος περὶ Κωνσταντίνου',
	'585748CB-C4A9-4615-8AA9-0DDD28A592E7',
	'Ⲡⲓϫⲱ ⲉⲑⲃⲉ Ⲕⲱⲥⲧⲁⲛⲧⲓⲛⲟⲥ',
	'ACE14B85-232D-4451-9FE2-10B567B63F66',
	'لَحْنُ قُسْطَنْطِينَ',
	'070D360D-6964-4F2B-9DFB-D6AAE11C6D39',
	'The Hymn of Constantine',
	'AC9AD7F3-B536-443A-A05B-1AA2C7F50437',
	'Das Lied von Konstantin'
);

textTheHymnOfConstantine.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnOfConstantine.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnOfConstantine.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnOfConstantine.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnOfConstantine.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnOfConstantine = registerNode<Basenode>({
	id: '73B5370D-DA54-4955-BCDD-7E4D9D4AFF87',
	users: [],
	type: NodeType.Section,
	value: textTheHymnOfConstantine.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheParalexForTheCross = await makeMultilingualTextWithId(
	'9513D6D8-938D-48F2-8DF1-BD90A751EABF',
	'9EEFA70F-55C8-4FD7-AC43-A24BC9154D3B',
	'Ἡ Παράλεξις διὰ τὸν Σταυρόν',
	'86824278-C8AC-490D-9B3E-47EC67D7BA73',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ⲡⲓⲥ̀ⲧⲁⲩⲣⲟⲥ',
	'4AC930B0-A255-43F5-8963-E473A533C82F',
	'الْبَرْلُكْسُ لِلصَّلِيبِ',
	'9BB91179-2174-455F-9C74-9645CBCB536E',
	'The Paralex for the Cross',
	'9938CEC6-D27F-4A34-97F0-F019EC7C8904',
	'Der Paralex für das Kreuz'
);

textTheParalexForTheCross.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheCross.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheCross.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheCross.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheCross.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheCross = registerNode<Basenode>({
	id: '8585867A-4D48-4689-B37D-93BD5339147A',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForTheCross.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheCrossBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnOfConstantine],
	[sectionTheParalexForTheCross]
]);
