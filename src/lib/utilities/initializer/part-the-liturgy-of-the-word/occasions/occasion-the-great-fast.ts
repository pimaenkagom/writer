import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsForTheGreatFastBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'0AC492CB-A864-460B-BFAE-D0F1B248AED6',
		'12212400-36DF-4D10-A80B-3804744D4626',
		'Οἱ Ὕμνοι διὰ τὴν Μεγάλην Τεσσαρακοστήν πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'920B5BAE-9C95-4B1D-AE4F-2F5894F1BCBD',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ϯⲛⲓϣϯ ⲛ̀ⲛⲏⲥⲧⲓⲁ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'4CB2E96E-AC83-4658-A4BD-A315F64C6875',
		'أَلْحَانُ الصَّوْمِ الْكَبِيرِ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'C9F58874-1A37-4DEA-BF1A-D05CAF94E1F1',
		'The Hymns for the Great Fast before the Reading of the Psalm and the Gospel',
		'C3134D2E-8CE1-4119-AF49-664207E1BBA4',
		'Die Lieder für das Große Fasten vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheGreatFastBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheGreatFastBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheGreatFastBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheGreatFastBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheGreatFastBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheGreatFastBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: '5CC32F53-3A2F-4A9C-A1E6-B3A10529AEFC',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheGreatFastBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnTheGreatHighPriest = await makeMultilingualTextWithId(
	'673FA76A-7493-4E80-BB7A-F032F5026907',
	'9B32E647-E907-4B89-8144-5EC894044197',
	'Ὁ Ὕμνος Μέγας ἀρχιερεύς',
	'0C47CFE9-4E3E-4CBF-B76B-E43BC9377F62',
	'Ⲡⲓϫⲱ ϫⲉ Ⲙⲉⲅⲁⲗⲟⲩ ⲁⲣⲭⲓⲉ̀ⲣⲉⲩⲥ',
	'5DBEDF42-688D-40B5-94CA-B883F14DFA3C',
	'اللَّحْنُ رَئِيسُ الْكَهَنَةِ الْأَعْظَمُ',
	'2201020D-152A-4D91-A709-73F7E3E6625A',
	'The Hymn The Great High Priest',
	'54A90648-F6B3-4D76-9CB7-E976AF3CA062',
	'Das Lied Großer Hoherpriester'
);

textTheHymnTheGreatHighPriest.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheGreatHighPriest.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheGreatHighPriest.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheGreatHighPriest.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheGreatHighPriest.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnTheGreatHighPriest = registerNode<Basenode>({
	id: 'F2EA7018-4629-436D-B44C-13DEA2F2D652',
	users: [],
	type: NodeType.Section,
	value: textTheHymnTheGreatHighPriest.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheParalexForTheGreatFast = await makeMultilingualTextWithId(
	'A4EAAE32-FAA5-4C2F-8666-2A13485DEEF8',
	'D18D7670-BD54-4816-A92B-37C01CD01E0E',
	'Ἡ Παράλεξις διὰ τὴν Μεγάλην Τεσσαρακοστήν',
	'2B6AB5AA-0CEA-4839-AEE5-F0387FEEE75C',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ϯⲛⲓϣϯ ⲛ̀ⲛⲏⲥⲧⲓⲁ',
	'0A715138-AFC5-43C1-A7DE-0F9EF4C21BA1',
	'الْبَرْلُكْسُ لِلصَّوْمِ الْكَبِيرِ',
	'6A17E930-2954-4827-8C85-0F6AC6D66951',
	'The Paralex for the Great Fast',
	'9DA255EE-0E7D-44B1-9B2B-0C7D7D48E5DB',
	'Der Paralex für das Große Fasten'
);

textTheParalexForTheGreatFast.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheGreatFast.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheGreatFast.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheGreatFast.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheGreatFast.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheGreatFast = registerNode<Basenode>({
	id: '68E9FB9D-D187-4457-A0EE-77D50529C267',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForTheGreatFast.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheParalexForSaintMaryDuringTheGreatFast = await makeMultilingualTextWithId(
	'61546AE6-8B93-41C9-BF71-D433D3E4096B',
	'B3803469-5CE7-4C3D-9FBE-DEBB7AD2966F',
	'Ἡ Παράλεξις διὰ τὴν Ἁγίαν Μαρίαν κατὰ τὴν Μεγάλην Τεσσαρακοστήν',
	'E41199FF-1B35-4F86-B8F9-61673127A54F',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ϯⲁ̀ⲅⲓⲁ Ⲙⲁⲣⲓⲁ ϧⲉⲛ ϯⲛⲓϣϯ ⲛ̀ⲛⲏⲥⲧⲓⲁ',
	'1B170179-559B-4C3E-BC8C-FCA7F0371E0A',
	'الْبَرْلُكْسُ لِلْقِدِّيسَةِ مَرْيَمَ فِي الصَّوْمِ الْكَبِيرِ',
	'06255E46-6DD1-4CBB-92FD-51BAD8F300FF',
	'The Paralex for Saint Mary during the Great Fast',
	'97E89063-2197-41EF-9EE8-03EBAC00AA95',
	'Der Paralex für die Heilige Maria während des Großen Fastens'
);

textTheParalexForSaintMaryDuringTheGreatFast.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForSaintMaryDuringTheGreatFast.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForSaintMaryDuringTheGreatFast.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForSaintMaryDuringTheGreatFast.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForSaintMaryDuringTheGreatFast.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForSaintMaryDuringTheGreatFast = registerNode<Basenode>({
	id: 'F3492B39-CD89-45DB-B0E0-A29229E4484A',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForSaintMaryDuringTheGreatFast.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheGreatFastBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnTheGreatHighPriest],
	[sectionTheParalexForTheGreatFast],
	[sectionTheParalexForSaintMaryDuringTheGreatFast]
]);
