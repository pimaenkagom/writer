import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheWordsOfInstitution = await makeMultilingualTextWithId(
	'3B95CFDC-0F3D-46AF-87F6-3EA6FAD6D65D',
	'E0DDD0C5-B0B5-4FF8-8859-B33991E7A562',
	'Οἱ Λόγοι τῆς Ἱδρύσεως',
	'FC5E0ADE-A584-4873-B52F-1A6D58264B2B',
	'Ⲛⲓⲥⲁϫⲓ ⲛ̀ⲧⲉ ϯⲕⲁⲑⲓⲇⲣⲩⲥⲓⲥ',
	'6CA14608-05AC-4FA9-B6B3-2BD09C2E954B',
	'كَلِمَاتُ التَّأْسِيسِ',
	'89B64140-F5AD-4242-8CB7-5800FD5EF35D',
	'The Words of Institution',
	'3C2C93F4-B5B7-460E-B01D-0045FA6DD3A0',
	'Die Einsetzungsworte'
);

export const chapterTheWordsOfInstitution = registerNode<Basenode>({
	id: '22CC0614-854F-4DF1-9FA1-FF7D388936DE',
	users: [],
	type: NodeType.Chapter,
	value: textTheWordsOfInstitution.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheIntroductionToTheWordsOfInstitution = await makeMultilingualTextWithId(
	'1F589439-924F-41F3-A569-29F364D7220B',
	'B11C7D26-B15A-490B-AA77-9BC281DBD261',
	'Ἡ Εἰσαγωγὴ τῶν Λόγων τῆς Ἱδρύσεως',
	'F26BAB81-D1C5-4163-850E-89A146E5C255',
	'Ⲡⲓϣⲟⲣⲡ ⲛ̀ⲧⲉ ⲛⲓⲥⲁϫⲓ ⲛ̀ⲧⲉ ϯⲕⲁⲑⲓⲇⲣⲩⲥⲓⲥ',
	'5AB89FD0-2DA2-45E8-AAB3-D659C1032183',
	'مُقَدِّمَةُ كَلِمَاتِ التَّأْسِيسِ',
	'72CE460B-B152-46DB-9150-3835C5B79332',
	'The Introduction to the Words of Institution',
	'888E0C3E-BA1D-4044-81FA-198D06E96F9B',
	'Die Einleitung der Einsetzungsworte'
);

export const sectionTheIntroductionToTheWordsOfInstitution = registerNode<Basenode>({
	id: 'DAA0FDCE-1DD1-4E11-9D38-584ECB57CE06',
	users: [],
	type: NodeType.Section,
	value: textTheIntroductionToTheWordsOfInstitution.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheWordsOfInstitutionOverTheBread = await makeMultilingualTextWithId(
	'7BA2D47A-89AB-4C42-A209-6BA267C6F10A',
	'4EA0534B-20C4-4F6B-A97B-CA5CA60CD2CD',
	'Οἱ Λόγοι τῆς Ἱδρύσεως ἐπὶ τοῦ Ἄρτου',
	'BA2F24E0-2926-46DA-85E3-91AFD9D62F5F',
	'Ⲛⲓⲥⲁϫⲓ ⲛ̀ⲧⲉ ϯⲕⲁⲑⲓⲇⲣⲩⲥⲓⲥ ⲉ̀ϫⲉⲛ ⲡⲓⲱⲓⲕ',
	'E3DA96F5-B7CF-4B1D-81E2-1C7CA316B1DB',
	'كَلِمَاتُ التَّأْسِيسِ عَلَى الْخُبْزِ',
	'DE2798D9-1260-4F22-830F-1DF74AA839C9',
	'The Words of Institution over the Bread',
	'CF3C2FE7-D933-4F1E-9DF2-F6AEAD95CB97',
	'Die Einsetzungsworte über dem Brot'
);

export const sectionTheWordsOfInstitutionOverTheBread = registerNode<Basenode>({
	id: 'E8563164-3DB5-40A1-8D03-D10B24896141',
	users: [],
	type: NodeType.Section,
	value: textTheWordsOfInstitutionOverTheBread.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheWordsOfInstitutionOverTheWine = await makeMultilingualTextWithId(
	'5F8AF667-05AF-4201-A7B0-FE341D307B4A',
	'9BD8E451-1B3D-42C3-9295-71F00623C68C',
	'Οἱ Λόγοι τῆς Ἱδρύσεως ἐπὶ τοῦ Οἴνου',
	'465F6E5F-A1F0-427B-94E2-6E35B99CA064',
	'Ⲛⲓⲥⲁϫⲓ ⲛ̀ⲧⲉ ϯⲕⲁⲑⲓⲇⲣⲩⲥⲓⲥ ⲉ̀ϫⲉⲛ ⲡⲓⲏⲣⲡ',
	'40904F3B-6D85-44B5-B3AF-28137CA70D1A',
	'كَلِمَاتُ التَّأْسِيسِ عَلَى الْخَمْرِ',
	'B5EA31F9-C571-4F00-8ABC-80248F61A296',
	'The Words of Institution over the Wine',
	'E14313AE-9F3B-4594-9765-373299BA3DA5',
	'Die Einsetzungsworte über dem Wein'
);

export const sectionTheWordsOfInstitutionOverTheWine = registerNode<Basenode>({
	id: '8F362BAB-7996-4738-973E-46496463A58E',
	users: [],
	type: NodeType.Section,
	value: textTheWordsOfInstitutionOverTheWine.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheSolemnRemembrance = await makeMultilingualTextWithId(
	'C13481F6-F6DF-4FE0-9AD3-95EC39667B5B',
	'FC6D34A1-238A-4D44-81D7-1B734DD02FE6',
	'Ἡ Σεμνὴ Ἀνάμνησις',
	'2F733412-5186-4BC0-9F71-8C0DA41D57C3',
	'Ϯⲁ̀ⲛⲁⲙⲛⲏⲥⲓⲥ ⲉⲧⲧⲁⲓⲏⲟⲩⲧ',
	'92FA99A2-760A-4894-B884-1E32A4F1C236',
	'التَّذْكَارُ الْمَهِيبُ',
	'6A5AE036-834D-41DD-892C-F36060532CC1',
	'The Solemn Remembrance',
	'A30BC2AE-E7AB-4AE8-891F-86F012B677DE',
	'Das feierliche Gedächtnis'
);

export const sectionTheSolemnRemembrance = registerNode<Basenode>({
	id: '8C328250-BFF6-4F81-84CF-F1DCD5F0625C',
	users: [],
	type: NodeType.Section,
	value: textTheSolemnRemembrance.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheInvocationOfTheHolySpirit = await makeMultilingualTextWithId(
	'0EA4BFAE-2E2C-4AF8-B3F2-AC06252AEDBC',
	'BD3AA9F3-AD6E-4E68-A304-FCE531A90B77',
	'Ἡ Ἐπίκλησις τοῦ Ἁγίου Πνεύματος',
	'A4F0D71B-1934-4875-AD9C-F8F5B3E82FDF',
	'Ϯⲉⲡⲓⲕⲗⲏⲥⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲡ̀ⲛⲉⲩⲙⲁ Ⲉⲑⲟⲩⲁⲃ',
	'FA0258E6-C919-440D-8C9D-8627031101A4',
	'حُلُولُ الرُّوحِ الْقُدُسِ',
	'F5F9DC9E-C4A0-465D-8AE7-BBF7957FDD0F',
	'The Invocation of the Holy Spirit',
	'4D87B7DE-913C-4CB1-919D-9ABF5D76FD70',
	'Das Herabrufen des Heiligen Geistes'
);

export const sectionTheInvocationOfTheHolySpirit = registerNode<Basenode>({
	id: '67EA30B4-8EB4-40CD-803D-C67C3A49418D',
	users: [],
	type: NodeType.Section,
	value: textTheInvocationOfTheHolySpirit.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheWordsOfInstitution, [
	[sectionTheIntroductionToTheWordsOfInstitution],
	[sectionTheWordsOfInstitutionOverTheBread],
	[sectionTheWordsOfInstitutionOverTheWine],
	[sectionTheSolemnRemembrance],
	[sectionTheInvocationOfTheHolySpirit]
]);
