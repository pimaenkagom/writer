import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import {
	makeMultilingualTextWithId,
	makeMultilingualTextWithIdWithoutGreek,
	setChildren
} from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsForTheTransfigurationOfChristBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'65C300CA-1C2C-43D5-9F6D-774C81DD4DA3',
		'4819AFFB-2614-4FAD-9AEB-2984C384FFB9',
		'Οἱ Ὕμνοι διὰ τὴν Μεταμόρφωσιν τοῦ Χριστοῦ πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'BF7B00CD-DAC1-480D-8D2D-7D9E45F9F0AA',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ⲡⲓϣⲟⲃϯ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'9DA66350-4EE8-49D5-A4A3-2762543129F2',
		'أَلْحَانُ تَجَلِّي الْمَسِيحِ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'FE8DD6A0-6A23-446A-9367-BC43D128FD7D',
		'The Hymns for the Transfiguration of Christ before the Reading of the Psalm and the Gospel',
		'186D0E89-5490-439B-9B9F-E487AEE384C8',
		'Die Lieder für die Verklärung Christi vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheTransfigurationOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheTransfigurationOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheTransfigurationOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheTransfigurationOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheTransfigurationOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheTransfigurationOfChristBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: 'F1FEEB83-F2AA-4A97-8910-80F4C98D2DC6',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheTransfigurationOfChristBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnLetUsPraiseChristOurGod = await makeMultilingualTextWithIdWithoutGreek(
	'0603C307-A80F-4900-B2EA-49A453B99095',
	'FAFB0A7E-96CE-4F1B-971A-5F6F73449BCD',
	'Ⲡⲓϫⲱ ϫⲉ Ⲙⲁⲣⲉⲛϩⲱⲥ ⲉ̀Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ Ⲡⲉⲛⲛⲟⲩϯ',
	'9EDE8ADB-7EE5-4203-A719-EDEE51BB2D3C',
	'اللَّحْنُ فَلْنُسَبِّحِ الْمَسِيحَ إِلَهَنَا',
	'434AE642-80F7-4ED3-9B21-468E959EBD46',
	'The Hymn Let Us Praise Christ, Our God',
	'2FF84526-D600-4FA8-A8F4-6916931F4CF4',
	'Das Lied Preisen wir Christus, unseren Gott'
);

textTheHymnLetUsPraiseChristOurGod.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnLetUsPraiseChristOurGod.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnLetUsPraiseChristOurGod = registerNode<Basenode>({
	id: '0AB15F1D-AAB3-4C70-8C04-F3A3E8E2010F',
	users: [],
	type: NodeType.Section,
	value: textTheHymnLetUsPraiseChristOurGod.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheTransfigurationOfChristBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnLetUsPraiseChristOurGod]
]);
