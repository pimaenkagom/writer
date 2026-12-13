import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheReadingOfThePsalm = await makeMultilingualTextWithId(
	'B70ECBE8-7A2A-4516-B0BE-2DEAF0B891FD',
	'2C1A0131-C46C-4D31-AD6A-E3548C8B879A',
	'Ἡ Ἀνάγνωσις τοῦ Ψαλμοῦ',
	'D72BC231-7269-48E1-BDDD-195EED3CC846',
	'Ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ',
	'5C6FC634-E29D-42C0-BDAE-79425AD833DE',
	'قِرَاءَةُ الْمَزْمُورِ',
	'5F4F8E99-E7CB-483E-8AC9-0BF7DBBCABD4',
	'The Reading of the Psalm',
	'06D7131F-4258-40DC-80B0-978963B11B6F',
	'Die Lesung des Psalms'
);

export const chapterTheReadingOfThePsalm = registerNode<Basenode>({
	id: '661054FA-6F50-4F43-A987-4A742695F2BF',
	users: [],
	type: NodeType.Chapter,
	value: textTheReadingOfThePsalm.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheIntroductionToThePsalm = await makeMultilingualTextWithId(
	'15C57512-2486-4A0F-8E21-F5FA7AF4101E',
	'3A165EDE-98D9-4CB8-B835-AED610A891AE',
	'Ἡ Εἰσαγωγὴ τοῦ Ψαλμοῦ',
	'3B57C472-E60B-497F-ACAC-1CA6A2A68A66',
	'Ⲡⲓϣⲟⲣⲡ ⲛ̀ⲧⲉ ⲡⲓⲯⲁⲗⲙⲟⲥ',
	'66523863-B698-49C3-8342-A8FE690A5A06',
	'مُقَدِّمَةُ الْمَزْمُورِ',
	'A4CCB3E8-1768-493C-9F61-48EEE2B0C84E',
	'The Introduction to the Psalm',
	'7D8928D8-6289-422E-8D42-268E41493DAC',
	'Die Einleitung des Psalms'
);

export const sectionTheIntroductionToThePsalm = registerNode<Basenode>({
	id: 'FBE90A41-B392-4D78-8D85-776003A33AFA',
	users: [],
	type: NodeType.Section,
	value: textTheIntroductionToThePsalm.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePsalm = await makeMultilingualTextWithId(
	'CC7C0A89-BC23-4900-93E2-B7EA0281C790',
	'B8F5970F-6786-4E49-A948-F713C934205A',
	'Ὁ Ψαλμός',
	'E78FED9B-69D9-4630-9C1D-3D655392558C',
	'Ⲡⲓⲯⲁⲗⲙⲟⲥ',
	'0C9A2B03-2175-4799-ABDB-39C3170D6E77',
	'الْمَزْمُورُ',
	'1344453A-F5D7-456F-A864-A834499494D2',
	'The Psalm',
	'F8500E73-75AC-46DD-85F6-D70B5F0B4D6F',
	'Der Psalm'
);

export const sectionThePsalm = registerNode<Basenode>({
	id: '66920905-5BEF-4579-B9FF-A1C9411D9A57',
	users: [],
	type: NodeType.Section,
	value: textThePsalm.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePsalmTrailerInThePresenceOfAPatriarchMetropolitanOrBishop =
	await makeMultilingualTextWithId(
		'53225660-5D82-42B7-86EB-224351A11EC1',
		'4644DB12-2320-4C6F-A56A-07BC3E2761E1',
		'Ὁ Ἐπίλογος τοῦ Ψαλμοῦ ἐν παρουσίᾳ Πατριάρχου, Μητροπολίτου ἢ Ἐπισκόπου',
		'1D3C97A0-DE53-4D8B-8BCC-44EF27E2B1DE',
		'Ⲡⲓⲉ̀ⲡⲓⲗⲟⲅⲟⲥ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲁϩⲣⲉⲛ ⲟⲩⲡⲁⲧⲣⲓⲁⲣⲭⲏⲥ ⲓⲉ ⲟⲩⲙⲏⲧⲣⲟⲡⲟⲗⲓⲧⲏⲥ ⲓⲉ ⲟⲩⲉ̀ⲡⲓⲥⲕⲟⲡⲟⲥ',
		'911FD32D-8D82-4307-A988-3E58D3011DBE',
		'طَوَافُ الْمَزْمُورِ بِحُضُورِ بَطْرِيَرْكٍ أَوْ مُطْرَانٍ أَوْ أُسْقُفٍ',
		'EE5EBB47-55EA-44CD-9162-D3C3B1FAFFBD',
		'The Psalm Trailer in the Presence of a Patriarch, Metropolitan or Bishop',
		'0B5A99BD-8340-43D0-8DDC-E3D8D7BB7132',
		'Der Psalmnachsatz bei Anwesenheit eines Patriarchen, Metropoliten oder Bischofs'
	);

export const sectionThePsalmTrailerInThePresenceOfAPatriarchMetropolitanOrBishop =
	registerNode<Basenode>({
		id: '0D4CEF87-9EE7-4884-AAFF-281D5D097A1E',
		users: [],
		type: NodeType.Section,
		value: textThePsalmTrailerInThePresenceOfAPatriarchMetropolitanOrBishop.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheResponseOfThePsalm = await makeMultilingualTextWithId(
	'AA5FCB47-0867-4516-B73E-D76FA3762B85',
	'79FD320F-687F-426A-8CC9-A3B3AFE4E10B',
	'Ἡ Ἀπόκρισις τοῦ Ψαλμοῦ',
	'24A11AC4-AAE6-45DB-97D1-C2600B51D6D1',
	'Ϯⲉⲣⲟⲩⲱ ⲛ̀ⲧⲉ ⲡⲓⲯⲁⲗⲙⲟⲥ',
	'ED5578F1-D55F-4708-B5D8-37F42C01142D',
	'مَرَدُّ الْمَزْمُورِ',
	'6B43B0C8-FBE3-41A5-9F64-4F768A1D5740',
	'The Response of the Psalm',
	'032989AF-F7E3-48A3-8D54-E40F575520F4',
	'Die Erwiderung des Psalms'
);

export const sectionTheResponseOfThePsalm = registerNode<Basenode>({
	id: 'ED3F2806-5252-4A5D-8AEB-9846EB4927B4',
	users: [],
	type: NodeType.Section,
	value: textTheResponseOfThePsalm.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheReadingOfThePsalm, [
	[sectionTheIntroductionToThePsalm],
	[sectionThePsalm],
	[sectionThePsalmTrailerInThePresenceOfAPatriarchMetropolitanOrBishop],
	[sectionTheResponseOfThePsalm]
]);
