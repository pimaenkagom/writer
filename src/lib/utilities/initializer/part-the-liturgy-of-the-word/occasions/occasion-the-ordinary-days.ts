import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsOnTheOrdinaryDaysBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'2C6B2F93-CBD0-497D-B75B-66224B0CB54B',
		'3695D00C-1399-470E-97C8-C07567103080',
		'Οἱ Ὕμνοι κατὰ τὰς κοινὰς ἡμέρας πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'9283622E-13C2-4098-9B91-F5E23BAA8703',
		'Ⲛⲓϫⲱ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'C00C5005-8F4B-458E-AD74-D382A54676D5',
		'أَلْحَانُ الْأَيَّامِ السَّنَوِيَّةِ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'F563C907-80AA-418A-99E8-BB51EAEF2637',
		'The Hymns on the Ordinary Days before the Reading of the Psalm and the Gospel',
		'19F4A62D-97F0-47F3-8D1B-B1B9721A7CDE',
		'Die Lieder an gewöhnlichen Tagen vor der Lesung des Psalms und des Evangeliums'
	);

export const chapterTheHymnsOnTheOrdinaryDaysBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: '698F6CD1-4DFB-4632-9EAF-11D0FB8746E3',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsOnTheOrdinaryDaysBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheParalexForTheOrdinaryDays = await makeMultilingualTextWithId(
	'03327214-00DF-48B7-A2BF-CCE79E211CDD',
	'D73BC9A7-F843-4F85-891D-86A56875BE7F',
	'Ἡ Παράλεξις κατὰ τὰς κοινὰς ἡμέρας',
	'2474C2DB-20E7-4336-B523-07884AECA735',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ',
	'D903EF2A-98EE-4B45-84F9-A21132B71E6F',
	'الْبَرْلُكْسُ لِلْأَيَّامِ السَّنَوِيَّةِ',
	'29AAAC04-0C1C-4195-9E61-F43AF9983015',
	'The Paralex for the Ordinary Days',
	'CFEE6BA8-96C7-4BE4-8732-2E3C4F5E7BAB',
	'Der Paralex an gewöhnlichen Tagen'
);

textTheParalexForTheOrdinaryDays.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheOrdinaryDays.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheOrdinaryDays.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheOrdinaryDays.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheOrdinaryDays.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheOrdinaryDays = registerNode<Basenode>({
	id: 'EC57554D-B853-4FE7-B6EC-02927066395B',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForTheOrdinaryDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsOnTheOrdinaryDaysBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheParalexForTheOrdinaryDays]
]);
