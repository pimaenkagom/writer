import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheTranslationOfTheReading } from '$lib/utilities/initializer/shared/section-the-translation-of-the-reading';

export const textTheReadingOfTheCatholicEpistle = await makeMultilingualTextWithId(
	'051B09E7-688D-46E4-812D-CBBF19309DD0',
	'2513697F-A603-47B0-8676-05E0351730A4',
	'Ἡ Ἀνάγνωσις τῆς Καθολικῆς Ἐπιστολῆς',
	'E5ABBB98-D513-4FE9-9DD1-4C51888B549E',
	'Ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲕⲁⲑⲟⲗⲓⲕⲟⲛ',
	'68FF8B66-1D57-410F-83F1-640973CFBA2D',
	'قِرَاءَةُ الرِّسَالَةِ الْجَامِعَةِ',
	'E53CE360-74C0-451C-A888-6ED6B8E5E553',
	'The Reading of the Catholic Epistle',
	'A6C534A8-9648-4310-9633-CE5DF9647524',
	'Die Lesung des Katholischen Briefes'
);

export const chapterTheReadingOfTheCatholicEpistle = registerNode<Basenode>({
	id: '3C7F3577-DDB5-4542-81FE-3FF6E0903399',
	users: [],
	type: NodeType.Chapter,
	value: textTheReadingOfTheCatholicEpistle.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerDuringTheReadingOfTheCatholicEpistle = await makeMultilingualTextWithId(
	'74937E4F-7DA3-443F-AC6A-49FF6ED7C8B9',
	'A430B5BF-4EBE-4FC7-9144-9EE48AF110B0',
	'Ἡ Εὐχὴ κατὰ τὴν Ἀνάγνωσιν τῆς Καθολικῆς Ἐπιστολῆς',
	'DC1E728B-B73E-4B1F-9EDD-5199F3F57A16',
	'Ⲡⲓϣⲗⲏⲗ ϧⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲕⲁⲑⲟⲗⲓⲕⲟⲛ',
	'B25E7267-7A67-45CC-A98B-9A10CEBBF645',
	'الصَّلاَةُ أَثْنَاءَ قِرَاءَةِ الرِّسَالَةِ الْجَامِعَةِ',
	'67EE3C2F-B960-4855-AA5F-81BDB8F40EBA',
	'The Prayer during the Reading of the Catholic Epistle',
	'C6E4EEF4-5509-4F09-B4DB-82CE87852113',
	'Das Gebet während der Lesung des Katholischen Briefes'
);

export const sectionThePrayerDuringTheReadingOfTheCatholicEpistle = registerNode<Basenode>({
	id: '3B30EDD9-ABEF-4A2D-B4D1-EDC2C8F2F2EC',
	users: [],
	type: NodeType.Section,
	value: textThePrayerDuringTheReadingOfTheCatholicEpistle.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheLitanyForTheOblationsSilent = await makeMultilingualTextWithId(
	'C59AA8BD-1CC3-4B47-A11B-A195058EB66A',
	'546A8CD0-61BB-4F02-BB1D-3563C263DC7C',
	'Ἡ Εὐχὴ ὑπὲρ τῶν Προσφορῶν (μυστικῶς)',
	'1ED8EC5B-18E8-4897-8300-04C648FB235E',
	'Ϯⲉⲩⲭⲏ ⲉⲑⲃⲉ ⲛⲓⲇⲱⲣⲟⲛ (ϧⲉⲛ ⲟⲩⲕⲁⲣⲱϥ)',
	'458ED38E-105E-4D79-B197-C2C78D284F2B',
	'أُوشِيَةُ الْقَرَابِينِ (سِرًّا)',
	'7174965E-9D42-4787-8CC7-0DA3309C3021',
	'The Litany for the Oblations (silent)',
	'77F95A5A-458E-4C90-B7B3-12D5B0B5C7CB',
	'Das Gebet für die Opfergaben (still)'
);

export const sectionTheLitanyForTheOblationsSilent = registerNode<Basenode>({
	id: 'CED39BE2-BDC0-4D07-8033-D274AD4C7D6C',
	users: [],
	type: NodeType.Section,
	value: textTheLitanyForTheOblationsSilent.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheIntroductionToTheCatholicEpistle = await makeMultilingualTextWithId(
	'050A4313-7B30-4017-A7EF-6724A6810EB5',
	'7BFFAB18-C9D0-43E0-A310-BF2BD0CCFC25',
	'Ἡ Εἰσαγωγὴ τῆς Καθολικῆς Ἐπιστολῆς',
	'6565BE4E-2D3A-4828-A361-EFAD5C405465',
	'Ⲡⲓϣⲟⲣⲡ ⲛ̀ⲧⲉ ⲡⲓⲕⲁⲑⲟⲗⲓⲕⲟⲛ',
	'0312EED3-97CB-478D-A0F0-D197D695A82E',
	'مُقَدِّمَةُ الرِّسَالَةِ الْجَامِعَةِ',
	'DED5304C-D330-431C-AA96-865205EB1504',
	'The Introduction to the Catholic Epistle',
	'2EA479A5-AF8E-453C-98AA-A798A265677A',
	'Die Einleitung des Katholischen Briefes'
);

export const sectionTheIntroductionToTheCatholicEpistle = registerNode<Basenode>({
	id: '94B09D98-F0C7-40AB-99B0-7F9F4C1D85F6',
	users: [],
	type: NodeType.Section,
	value: textTheIntroductionToTheCatholicEpistle.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheCatholicEpistle = await makeMultilingualTextWithId(
	'7D40341B-733A-42B6-B74A-80626A18ECA8',
	'5C1528C2-1B84-4B35-9D4F-1017506137B2',
	'Ἡ Καθολικὴ Ἐπιστολή',
	'5CA58AF8-8D06-4630-8BAB-EAFA64AABBED',
	'Ⲡⲓⲕⲁⲑⲟⲗⲓⲕⲟⲛ',
	'CFF54BCE-BFDC-484C-86D7-696F77FC81AE',
	'الرِّسَالَةُ الْجَامِعَةُ',
	'5F6DDA1F-8E54-45D7-870B-EC018E8A0548',
	'The Catholic Epistle',
	'7FA5A604-0143-49AF-93B4-0209B25984DC',
	'Der Katholische Brief'
);

textTheCatholicEpistle.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCatholicEpistle.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCatholicEpistle.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCatholicEpistle.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCatholicEpistle.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheCatholicEpistle = registerNode<Basenode>({
	id: 'BC026463-CEB8-4F88-82BC-27BFFD1118CE',
	users: [],
	type: NodeType.Section,
	value: textTheCatholicEpistle.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheConclusionOfTheCatholicEpistle = await makeMultilingualTextWithId(
	'23F67C91-17E0-4CC4-BE97-3284901AC357',
	'42B53648-B40E-4F1D-9B13-C5C9A083B586',
	'Ἡ Λῆξις τῆς Καθολικῆς Ἐπιστολῆς',
	'3A5777D5-295B-45B1-9843-7B3EB7A2DB55',
	'Ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲡⲓⲕⲁⲑⲟⲗⲓⲕⲟⲛ',
	'BB0B8081-76D7-4FDF-858F-DA8BE19308E0',
	'خِتَامُ الرِّسَالَةِ الْجَامِعَةِ',
	'DBC0C18A-5292-47A6-8681-54A2C7E9B608',
	'The Conclusion of the Catholic Epistle',
	'504445ED-861E-4C09-8974-A9A9D44E11FA',
	'Der Abschluss des Katholischen Briefes'
);

export const sectionTheConclusionOfTheCatholicEpistle = registerNode<Basenode>({
	id: '18EDA3E1-C635-42EA-AF22-7D148E4F12F2',
	users: [],
	type: NodeType.Section,
	value: textTheConclusionOfTheCatholicEpistle.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheReadingOfTheCatholicEpistle, [
	[sectionThePrayerDuringTheReadingOfTheCatholicEpistle],
	[sectionTheLitanyForTheOblationsSilent],
	[sectionTheIntroductionToTheCatholicEpistle],
	[sectionTheCatholicEpistle],
	[sectionTheConclusionOfTheCatholicEpistle],
	[sectionTheTranslationOfTheReading]
]);
