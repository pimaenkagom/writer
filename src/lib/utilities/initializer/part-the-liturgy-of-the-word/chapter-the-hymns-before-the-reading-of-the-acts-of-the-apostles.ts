import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsBeforeTheReadingOfTheActsOfTheApostles = await makeMultilingualTextWithId(
	'D44921B0-A6A6-4833-9B43-5C2D7C169F41',
	'5E7352E2-8518-43DD-851C-B709937962A0',
	'Οἱ Ὕμνοι πρὸ τῆς Ἀναγνώσεως τῶν Πράξεων τῶν Ἀποστόλων',
	'5695FA7F-AC59-4E07-A47F-6A6FA88AA77C',
	'Ⲛⲓϫⲱ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲡ̀ⲣⲁⲝⲓⲥ',
	'0C888B0C-2E81-4DAF-A85C-4A48A434D502',
	'أَلْحَانُ قَبْلَ قِرَاءَةِ الْإِبْرَكْسِيسِ',
	'527B12F3-8C36-4268-AD78-3E36E23A25FA',
	'The Hymns before the Reading of the Acts of the Apostles',
	'CAF2A064-66D4-46CE-92AD-E12A0D1202E4',
	'Die Lieder vor der Lesung der Apostelgeschichte'
);

export const chapterTheHymnsBeforeTheReadingOfTheActsOfTheApostles = registerNode<Basenode>({
	id: '214059F7-F8B5-4925-8721-A083D90ADD8F',
	users: [],
	type: NodeType.Chapter,
	value: textTheHymnsBeforeTheReadingOfTheActsOfTheApostles.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAHymnForTheActsOfTheApostles = await makeMultilingualTextWithId(
	'83B5BFE4-90E3-49AD-85DA-486500A95243',
	'CEB1E4D0-DEEA-47CB-82D1-A1BCAC1544BF',
	'Ὕμνος διὰ τὰς Πράξεις τῶν Ἀποστόλων',
	'890394E1-DD6C-425E-B034-AD3E815739B1',
	'Ⲟⲩϫⲱ ⲛ̀ⲧⲉ ⲡⲓⲡ̀ⲣⲁⲝⲓⲥ',
	'1464315E-7D72-4197-A348-04BD5845C138',
	'لَحْنٌ لِلْإِبْرَكْسِيسِ',
	'51733AA8-F779-476D-994E-8B70603AE368',
	'A Hymn for the Acts of the Apostles',
	'9EC7B161-5716-4B3E-A2F3-71139FA00D11',
	'Ein Lied zur Apostelgeschichte'
);

export const sectionAHymnForTheActsOfTheApostles = registerNode<Basenode>({
	id: 'AD2E054F-09FE-43B8-9ED4-8D78C59247A0',
	users: [],
	type: NodeType.Section,
	value: textAHymnForTheActsOfTheApostles.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textASecondHymnForTheActsOfTheApostles = await makeMultilingualTextWithId(
	'4F6B5171-B85A-4AF3-B13B-04AFC0C04C87',
	'FDFA337F-A828-43BB-8B9B-2140E892BBC1',
	'Δεύτερος Ὕμνος διὰ τὰς Πράξεις τῶν Ἀποστόλων',
	'7F4394B1-C72A-49A0-AC5C-F17E19B42A55',
	'Ⲡⲓⲙⲁϩⲥ̀ⲛⲟⲩϯ ⲛ̀ϫⲱ ⲛ̀ⲧⲉ ⲡⲓⲡ̀ⲣⲁⲝⲓⲥ',
	'1180E1C0-69C1-411A-9BEC-F04C0AFA9130',
	'لَحْنٌ ثَانٍ لِلْإِبْرَكْسِيسِ',
	'95EFB6DC-BCFF-4DA9-805A-329FAA9BDDC2',
	'A Second Hymn for the Acts of the Apostles',
	'92345F06-DB27-479A-9747-B79B28D0DA6B',
	'Ein zweites Lied zur Apostelgeschichte'
);

export const sectionASecondHymnForTheActsOfTheApostles = registerNode<Basenode>({
	id: '44F8B168-3F68-402E-A724-06B3938067E7',
	users: [],
	type: NodeType.Section,
	value: textASecondHymnForTheActsOfTheApostles.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAThirdHymnForTheActsOfTheApostles = await makeMultilingualTextWithId(
	'DC253FE6-814C-418D-B287-9F7E323C7362',
	'039A9EB4-1D8D-4102-A034-52BCBF81C6EF',
	'Τρίτος Ὕμνος διὰ τὰς Πράξεις τῶν Ἀποστόλων',
	'7FF75E74-DDE6-4B19-A14D-1881F6B8C551',
	'Ⲡⲓⲙⲁϩϣⲟⲙⲧ ⲛ̀ϫⲱ ⲛ̀ⲧⲉ ⲡⲓⲡ̀ⲣⲁⲝⲓⲥ',
	'5230FFA5-BE76-4B87-A40F-8AB4B75EB8BD',
	'لَحْنٌ ثَالِثٌ لِلْإِبْرَكْسِيسِ',
	'FE5AEAE5-393F-4E15-9D80-4FC9C406EF80',
	'A Third Hymn for the Acts of the Apostles',
	'4BE8E261-A92C-4E28-9BB6-4014AA092A66',
	'Ein drittes Lied zur Apostelgeschichte'
);

export const sectionAThirdHymnForTheActsOfTheApostles = registerNode<Basenode>({
	id: '03FBBAA3-AB1F-4683-A5DA-3FAF462763F1',
	users: [],
	type: NodeType.Section,
	value: textAThirdHymnForTheActsOfTheApostles.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsBeforeTheReadingOfTheActsOfTheApostles, [
	[
		sectionAHymnForTheActsOfTheApostles,
		sectionASecondHymnForTheActsOfTheApostles,
		sectionAThirdHymnForTheActsOfTheApostles
	]
]);
