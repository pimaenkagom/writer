import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import {
	makeMultilingualTextWithId,
	makeMultilingualTextWithIdWithoutGreek,
	setChildren
} from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheTranslationOfTheReading } from '$lib/utilities/initializer/shared/section-the-translation-of-the-reading';

export const textTheReadingOfTheActsOfTheApostles = await makeMultilingualTextWithId(
	'27E82086-53D1-4E19-9DBA-0B1384A17C82',
	'D9263B77-3580-49CF-87AD-FE4FEB69489B',
	'Ἡ Ἀνάγνωσις τῶν Πράξεων τῶν Ἀποστόλων',
	'2B51DCE2-66DF-4C4F-B8C3-33BA99507173',
	'Ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲡ̀ⲣⲁⲝⲓⲥ',
	'85DDF87B-F5DE-411A-B2DD-822B6E3C73D8',
	'قِرَاءَةُ الْإِبْرَكْسِيسِ',
	'4986E060-CB99-4C1A-83F8-BE64771EB0FC',
	'The Reading of the Acts of the Apostles',
	'7F2C7142-8C1D-40DF-B40A-1A25DD1ADF8E',
	'Die Lesung der Apostelgeschichte'
);

export const chapterTheReadingOfTheActsOfTheApostles = registerNode<Basenode>({
	id: '28EB6F10-A98A-4A5F-A7AB-CAEAF82DB4F9',
	users: [],
	type: NodeType.Chapter,
	value: textTheReadingOfTheActsOfTheApostles.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheResponseOfThePeopleBlessedAreYouIndeed =
	await makeMultilingualTextWithIdWithoutGreek(
		'562014B6-0F37-4F1B-B0F4-1605CA33A027',
		'D5AC3713-E7E0-463C-8BF8-589161B54C5B',
		'Ϯⲉⲣⲟⲩⲱ ⲛ̀ⲧⲉ ⲡⲓⲗⲁⲟⲥ ϫⲉ Ⲕ̀ⲥⲙⲁⲣⲱⲟⲩⲧ ⲁ̀ⲗⲏⲑⲱⲥ',
		'2F95C876-D2AA-4DED-83F1-B8D8E1B0E5C5',
		'مَرَدُّ الشَّعْبِ مُبَارَكٌ أَنْتَ بِالْحَقِيقَةِ',
		'D143255C-9827-4FF0-BE4A-D0E6A4030693',
		'The Response of the People Blessed Are You Indeed',
		'E24FFF9A-DDE2-493A-B8AD-C609B626FE44',
		'Die Erwiderung des Volkes Wahrlich gesegnet bist du'
	);

export const sectionTheResponseOfThePeopleBlessedAreYouIndeed = registerNode<Basenode>({
	id: '358D212F-22A1-4911-BDBD-30DD3FE8B306',
	users: [],
	type: NodeType.Section,
	value: textTheResponseOfThePeopleBlessedAreYouIndeed.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerDuringTheReadingOfTheActsOfTheApostles = await makeMultilingualTextWithId(
	'7584CFF2-9C3C-4BDE-A4AD-D2AE330D54A1',
	'1C587D77-74A8-4656-9E06-182E96EF0878',
	'Ἡ Εὐχὴ κατὰ τὴν Ἀνάγνωσιν τῶν Πράξεων τῶν Ἀποστόλων',
	'2C079FBC-BF75-476E-A5EC-846E96A2D3A2',
	'Ⲡⲓϣⲗⲏⲗ ϧⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲡ̀ⲣⲁⲝⲓⲥ',
	'0E37D7E9-E6B3-4003-85A4-333AC3AB00FC',
	'الصَّلاَةُ أَثْنَاءَ قِرَاءَةِ الْإِبْرَكْسِيسِ',
	'4D5D2D79-84D2-4CFA-BD75-736EBE01269A',
	'The Prayer during the Reading of the Acts of the Apostles',
	'7FEEFA15-19E9-457C-81E3-297459B9C990',
	'Das Gebet während der Lesung der Apostelgeschichte'
);

export const sectionThePrayerDuringTheReadingOfTheActsOfTheApostles = registerNode<Basenode>({
	id: '38007AD2-9E59-40CD-B630-92E74A8C9ED0',
	users: [],
	type: NodeType.Section,
	value: textThePrayerDuringTheReadingOfTheActsOfTheApostles.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheIntroductionToTheActsOfTheApostles = await makeMultilingualTextWithId(
	'D8F9C39C-82EA-410B-A028-F6D4A5438FAA',
	'3545249B-9CEE-4B58-B504-168D26B16CD7',
	'Ἡ Εἰσαγωγὴ τῶν Πράξεων τῶν Ἀποστόλων',
	'D53C7E01-6669-4051-AEF8-40A2915ACE28',
	'Ⲡⲓϣⲟⲣⲡ ⲛ̀ⲧⲉ ⲡⲓⲡ̀ⲣⲁⲝⲓⲥ',
	'3DD22EF5-A340-431C-8059-90B68C8A23E8',
	'مُقَدِّمَةُ الْإِبْرَكْسِيسِ',
	'BA7C7369-B5FE-4374-97F1-60A357C03ED2',
	'The Introduction to the Acts of the Apostles',
	'D4D99F26-89B5-42EE-A1AC-9D77E520CB88',
	'Die Einleitung der Apostelgeschichte'
);

export const sectionTheIntroductionToTheActsOfTheApostles = registerNode<Basenode>({
	id: 'BE1048EC-F31E-4DFC-824A-5D3FCD9A9430',
	users: [],
	type: NodeType.Section,
	value: textTheIntroductionToTheActsOfTheApostles.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheActsOfTheApostles = await makeMultilingualTextWithId(
	'DA8FF496-2729-41CB-B8F7-A04110E90B3A',
	'AEC11BEA-1FB5-4F76-A210-BDC045BA304F',
	'Αἱ Πράξεις τῶν Ἀποστόλων',
	'F23466B0-6D8A-4283-8BEE-A03C4C7D37B1',
	'Ⲡⲓⲡ̀ⲣⲁⲝⲓⲥ',
	'B9E83AD5-E8FB-4AA8-BFB2-5B2AFA1E1729',
	'الْإِبْرَكْسِيسُ',
	'F1882D82-450B-48A2-9A4B-AE8B2D14E257',
	'The Acts of the Apostles',
	'AEC6180A-50E6-451A-B3EC-BF6603E98745',
	'Die Apostelgeschichte'
);

textTheActsOfTheApostles.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheActsOfTheApostles.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheActsOfTheApostles.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheActsOfTheApostles.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheActsOfTheApostles.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheActsOfTheApostles = registerNode<Basenode>({
	id: '597DDB9B-A34D-476A-B1B5-FD9D6856779C',
	users: [],
	type: NodeType.Section,
	value: textTheActsOfTheApostles.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheConclusionOfTheActsOfTheApostles = await makeMultilingualTextWithId(
	'F4CFA325-FB55-48BB-8218-2806B424AFF2',
	'96A06A1F-E59C-4710-9BE1-13B14304A2B1',
	'Ἡ Λῆξις τῶν Πράξεων τῶν Ἀποστόλων',
	'A59B8F8C-F1C1-458D-8057-275B93A57FBB',
	'Ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲡⲓⲡ̀ⲣⲁⲝⲓⲥ',
	'C2A651CC-4D0A-44F2-B0D3-8DE1D39EBD8F',
	'خِتَامُ الْإِبْرَكْسِيسِ',
	'232E29EE-5FEF-4FA4-9B32-C6762722C131',
	'The Conclusion of the Acts of the Apostles',
	'93E3594D-57FD-41F8-AF00-045F0E477B89',
	'Der Abschluss der Apostelgeschichte'
);

export const sectionTheConclusionOfTheActsOfTheApostles = registerNode<Basenode>({
	id: '58DBA3B6-28FB-4255-A42F-5EEB18BC4E67',
	users: [],
	type: NodeType.Section,
	value: textTheConclusionOfTheActsOfTheApostles.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheReadingOfTheActsOfTheApostles, [
	[sectionTheResponseOfThePeopleBlessedAreYouIndeed],
	[sectionThePrayerDuringTheReadingOfTheActsOfTheApostles],
	[sectionTheIntroductionToTheActsOfTheApostles],
	[sectionTheActsOfTheApostles],
	[sectionTheConclusionOfTheActsOfTheApostles],
	[sectionTheTranslationOfTheReading]
]);
