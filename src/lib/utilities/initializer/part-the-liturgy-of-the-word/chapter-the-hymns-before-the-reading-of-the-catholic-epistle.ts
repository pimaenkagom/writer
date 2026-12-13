import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import {
	makeMultilingualTextWithId,
	makeMultilingualTextWithIdWithoutGreek,
	setChildren
} from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsBeforeTheReadingOfTheCatholicEpistle = await makeMultilingualTextWithId(
	'1CF2A816-478F-4B1C-8803-2104E6949563',
	'D8F8F81B-9CB2-4078-B293-4A7C08FA16A1',
	'Οἱ Ὕμνοι πρὸ τῆς Ἀναγνώσεως τῆς Καθολικῆς Ἐπιστολῆς',
	'7F522347-6102-4703-B001-7A02D5E8C89E',
	'Ⲛⲓϫⲱ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲕⲁⲑⲟⲗⲓⲕⲟⲛ',
	'BB62103F-F60A-4633-9908-1A17B23A84B0',
	'أَلْحَانُ قَبْلَ قِرَاءَةِ الرِّسَالَةِ الْجَامِعَةِ',
	'FE61CEDB-EEA2-4EEA-9C75-79147D0FCE12',
	'The Hymns before the Reading of the Catholic Epistle',
	'1B7F2DE3-5EAE-4D8A-B66B-D63C6A155941',
	'Die Lieder vor der Lesung des Katholischen Briefes'
);

export const chapterTheHymnsBeforeTheReadingOfTheCatholicEpistle = registerNode<Basenode>({
	id: '10864F1C-E864-4716-90AE-D3F0839ABD4B',
	users: [],
	type: NodeType.Chapter,
	value: textTheHymnsBeforeTheReadingOfTheCatholicEpistle.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnTrulyTrulyYourNamesAreGlorifiedOnEarth = await makeMultilingualTextWithId(
	'2C5EE4D1-4D2F-4943-8611-850E3568A513',
	'876730AC-5F72-46C2-82B4-22892B51366F',
	'Ὁ Ὕμνος Ὄντως ἀληθῶς γὰρ ἐξῆλθεν πᾶσι τὴν γῆν',
	'4AD9543E-87F3-47FE-8B2F-44B51317B14B',
	'Ⲡⲓϫⲱ ϫⲉ Ⲟⲛⲧⲱⲥ ⲁ̀ⲗⲏⲑⲱⲥ ⲅⲁⲣ ⲉ̀ⲝⲏⲗⲑⲓⲛ ⲡⲁⲥⲓ ⲧⲏⲛ ⲅⲏⲛ',
	'15FCF3AA-32FA-4CA8-8617-0EDBD124F500',
	'اللَّحْنُ بِالْحَقِيقَةِ وَالْحَقِّ تَتَمَجَّدُ أَسْمَاؤُكَ عَلَى الْأَرْضِ',
	'6576CEFE-3AC5-4010-A129-1AA65D319567',
	'The Hymn Truly, Truly Your Names Are Glorified on Earth',
	'CB54D81A-5F0A-4788-AE15-5DED44DF8CC2',
	'Das Lied Wahrlich, wahrhaftig werden deine Namen auf der Erde verherrlicht'
);

textTheHymnTrulyTrulyYourNamesAreGlorifiedOnEarth.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnTrulyTrulyYourNamesAreGlorifiedOnEarth.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnTrulyTrulyYourNamesAreGlorifiedOnEarth.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnTrulyTrulyYourNamesAreGlorifiedOnEarth.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnTrulyTrulyYourNamesAreGlorifiedOnEarth.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnTrulyTrulyYourNamesAreGlorifiedOnEarth = registerNode<Basenode>({
	id: 'F3A9F6C1-DA76-40C7-89BC-C7B1A61EB8B2',
	users: [],
	type: NodeType.Section,
	value: textTheHymnTrulyTrulyYourNamesAreGlorifiedOnEarth.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnPerfectIsTheBlessing = await makeMultilingualTextWithIdWithoutGreek(
	'64CAF24F-45E2-4478-9AC2-D953E066AAEE',
	'1B7AAF75-D775-42C5-AE7F-3DA7714A5420',
	'Ⲡⲓϫⲱ ϫⲉ Ⲁ̀ ⲡⲉⲧϫⲏⲕ ⲉ̀ⲃⲟⲗ ⲛ̀ϫⲉ ⲡⲓⲥⲙⲟⲩ',
	'58E63B11-CF34-46E6-B60B-6AEFFB55A4F0',
	'اللَّحْنُ كَامِلَةٌ هِيَ الْبَرَكَةُ',
	'B51675C4-95B4-4ACB-86AF-45C9A6438D38',
	'The Hymn Perfect Is the Blessing',
	'A2083DD6-DA93-4E59-A12D-ABD7CDB000E1',
	'Das Lied Vollkommen ist der Segen'
);

export const sectionTheHymnPerfectIsTheBlessing = registerNode<Basenode>({
	id: 'D3E730EC-2FB0-4B37-9E53-5B668A6992BA',
	users: [],
	type: NodeType.Section,
	value: textTheHymnPerfectIsTheBlessing.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsBeforeTheReadingOfTheCatholicEpistle, [
	[sectionTheHymnTrulyTrulyYourNamesAreGlorifiedOnEarth],
	[sectionTheHymnPerfectIsTheBlessing]
]);
