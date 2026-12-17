import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheHymnBlessedIsHeWhoComesInTheNameOfTheLord } from '$lib/utilities/initializer/shared/section-the-hymn-blessed-is-he-who-comes-in-the-name-of-the-lord';

export const textTheHymnsForTheEntryOfChristIntoJerusalemBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'D0C91AB4-E8C9-4DF3-9D5D-84FB9A2BB7E0',
		'8DEACE16-A4EE-45F4-A964-CA421403CC29',
		'Οἱ Ὕμνοι διὰ τὴν Εἴσοδον τοῦ Χριστοῦ εἰς Ἱεροσόλυμα πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'3AA9A1ED-1B9E-43F3-A988-DE616C0F0311',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ⲡⲓⲓ̀ ⲉ̀ϧⲟⲩⲛ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ ⲉ̀Ⲓⲉⲣⲟⲩⲥⲁⲗⲏⲙ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'CC57D362-4FF7-4C5C-AF50-E4CB57B9E1EF',
		'أَلْحَانُ دُخُولِ الْمَسِيحِ أُورُشَلِيمَ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'578816BB-AFEC-415A-95AC-D26CBC36F6BE',
		'The Hymns for the Entry of Christ into Jerusalem before the Reading of the Psalm and the Gospel',
		'E8F5E531-8F78-45F6-8EE9-14034A68389B',
		'Die Lieder für den Einzug Christi in Jerusalem vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheEntryOfChristIntoJerusalemBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheEntryOfChristIntoJerusalemBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheEntryOfChristIntoJerusalemBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheEntryOfChristIntoJerusalemBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheEntryOfChristIntoJerusalemBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheEntryOfChristIntoJerusalemBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: 'AC191194-4C0C-4D4B-A23A-7AF5695310FD',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheEntryOfChristIntoJerusalemBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheParalexForTheEntryOfChristIntoJerusalem = await makeMultilingualTextWithId(
	'EDA173D5-9137-415C-9DCA-C350C7749814',
	'18D933C3-36D4-4943-842D-32770401EFAC',
	'Ἡ Παράλεξις διὰ τὴν Εἴσοδον τοῦ Χριστοῦ εἰς Ἱεροσόλυμα',
	'99241132-0917-48C0-8D51-20792413D56B',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ⲡⲓⲓ̀ ⲉ̀ϧⲟⲩⲛ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ ⲉ̀Ⲓⲉⲣⲟⲩⲥⲁⲗⲏⲙ',
	'C0C8A907-05F5-49F8-B3EB-E2824A42D59F',
	'الْبَرْلُكْسُ لِدُخُولِ الْمَسِيحِ أُورُشَلِيمَ',
	'4834BB10-A1B1-40FB-9C58-B9762F1EAC0C',
	'The Paralex for the Entry of Christ into Jerusalem',
	'D99CA4CE-C427-43EB-958E-9D0FD7D9ACFC',
	'Der Paralex für den Einzug Christi in Jerusalem'
);

textTheParalexForTheEntryOfChristIntoJerusalem.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheEntryOfChristIntoJerusalem.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheEntryOfChristIntoJerusalem.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheEntryOfChristIntoJerusalem.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheEntryOfChristIntoJerusalem.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheEntryOfChristIntoJerusalem = registerNode<Basenode>({
	id: '97A92B5C-8E4D-4D87-B003-E626A30558DC',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForTheEntryOfChristIntoJerusalem.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheEntryOfChristIntoJerusalemBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnBlessedIsHeWhoComesInTheNameOfTheLord],
	[sectionTheParalexForTheEntryOfChristIntoJerusalem]
]);
