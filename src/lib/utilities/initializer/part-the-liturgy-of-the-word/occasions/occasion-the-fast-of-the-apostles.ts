import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import {
	makeMultilingualTextWithId,
	makeMultilingualTextWithIdWithoutGreek,
	setChildren
} from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsForTheFastOfTheApostlesBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'8C2C2593-2186-4EBE-8F19-ACB20CFCA7A2',
		'B808DED4-4541-4088-BE34-A32D5AF73BB5',
		'Οἱ Ὕμνοι διὰ τὴν Νηστείαν τῶν Ἀποστόλων πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'23F58337-4DA0-4FC8-AF72-335E971A0F53',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ϯⲛⲏⲥⲧⲓⲁ ⲛ̀ⲧⲉ ⲛⲓⲁ̀ⲡⲟⲥⲧⲟⲗⲟⲥ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'AEDB089D-45DE-4687-A16C-2EACAA7C2BC9',
		'أَلْحَانُ صَوْمِ الرُّسُلِ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'DF33AC88-3654-4F65-A886-19239B65D1F5',
		'The Hymns for the Fast of the Apostles before the Reading of the Psalm and the Gospel',
		'8E1297AC-759D-4421-AEB9-507583A2BC38',
		'Die Lieder für das Fasten der Apostel vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheFastOfTheApostlesBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheFastOfTheApostlesBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheFastOfTheApostlesBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheFastOfTheApostlesBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheFastOfTheApostlesBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheFastOfTheApostlesBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: '923AAE30-0A58-412B-8DCA-931DD9464DAB',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheFastOfTheApostlesBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnTheMenAboardTheShips = await makeMultilingualTextWithIdWithoutGreek(
	'E2306D5A-8E63-49BD-A8A3-3FE13E457BAE',
	'B4EB0675-4DFB-44FB-803E-88F990A62B88',
	'Ⲡⲓϫⲱ ϫⲉ Ⲛⲓⲣⲱⲙⲓ ⲉⲧⲧⲁⲗⲏⲟⲩⲧ ⲉ̀ⲛⲓⲉ̀ϫⲏⲟⲩ',
	'28A0EED9-AB3F-47C8-BCD1-875CB187B4DF',
	'اللَّحْنُ أَيُّهَا الرِّجَالُ الرَّاكِبُونَ السُّفُنَ',
	'E5DBF94E-6612-4B4F-A4AB-F437AC6D815C',
	'The Hymn The Men Aboard the Ships',
	'FF3EC706-A7ED-4051-B3F3-B6D30262A5BD',
	'Das Lied Ihr Männer, die ihr die Schiffe besteigt'
);

textTheHymnTheMenAboardTheShips.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheMenAboardTheShips.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheMenAboardTheShips.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheMenAboardTheShips.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnTheMenAboardTheShips = registerNode<Basenode>({
	id: 'BBFFACD0-0239-463A-ADA1-488B4055708B',
	users: [],
	type: NodeType.Section,
	value: textTheHymnTheMenAboardTheShips.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnButYouWhoStoodWithMe = await makeMultilingualTextWithIdWithoutGreek(
	'7B200C3E-9DFE-4C44-B6D3-7C66F725404E',
	'2C230271-E18B-423C-9329-BE6F47483C9A',
	'Ⲡⲓϫⲱ ϫⲉ Ⲛ̀ⲑⲱⲧⲉⲛ ⲇⲉ ϧⲁ ⲛⲏⲉ̀ⲧⲁⲩⲟϩⲓ ⲛⲉⲙⲏⲓ',
	'35A03B1E-A3C7-4B0F-B0C5-80AD5E164068',
	'اللَّحْنُ وَأَنْتُمُ الَّذِينَ ثَبَتُّمْ مَعِي',
	'59272A7D-BEC8-4883-98E9-30BB21C4E877',
	'The Hymn But You Who Stood with Me',
	'BA56CB03-4050-44F9-AB2E-5663F6A9ED12',
	'Das Lied Ihr aber habt bei mir ausgeharrt'
);

textTheHymnButYouWhoStoodWithMe.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnButYouWhoStoodWithMe.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnButYouWhoStoodWithMe.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnButYouWhoStoodWithMe.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnButYouWhoStoodWithMe = registerNode<Basenode>({
	id: '3BF9D8F8-0E03-468F-B27F-85098870145F',
	users: [],
	type: NodeType.Section,
	value: textTheHymnButYouWhoStoodWithMe.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheFastOfTheApostlesBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnTheMenAboardTheShips],
	[sectionTheHymnButYouWhoStoodWithMe]
]);
