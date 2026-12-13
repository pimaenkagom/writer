import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheTranslationOfTheReading } from '$lib/utilities/initializer/shared/section-the-translation-of-the-reading';

export const textTheReadingOfTheGospel = await makeMultilingualTextWithId(
	'D9DC3BC2-72DF-4384-814C-5AF64389595D',
	'2015C1B7-46A3-4DCF-882F-69A445784043',
	'Ἡ Ἀνάγνωσις τοῦ Εὐαγγελίου',
	'B993E979-145C-4415-A9F3-49D37BB58950',
	'Ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
	'FE8294DC-078C-4B0B-AC61-1E704831AD9B',
	'قِرَاءَةُ الْإِنْجِيلِ',
	'4D936E81-BDAC-41FC-8775-0A8F72CF2649',
	'The Reading of the Gospel',
	'2B42EBF4-A1A4-4EED-A184-9DC26958BD1A',
	'Die Lesung des Evangeliums'
);

export const chapterTheReadingOfTheGospel = registerNode<Basenode>({
	id: '98E6CE08-CEA0-4203-9119-40F6EF53EFB6',
	users: [],
	type: NodeType.Chapter,
	value: textTheReadingOfTheGospel.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheIntroductionToTheGospel = await makeMultilingualTextWithId(
	'F67499C0-29DD-4EB7-834E-41A45CA28926',
	'18418B03-C808-45B7-B7D6-7D8AC85C00AB',
	'Ἡ Εἰσαγωγὴ τοῦ Εὐαγγελίου',
	'2B0E81EC-73EC-4D45-AC91-4E61FBC7CDB5',
	'Ⲡⲓϣⲟⲣⲡ ⲛ̀ⲧⲉ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
	'3E7232EB-CB5C-4FAD-9700-5F869DED1A10',
	'مُقَدِّمَةُ الْإِنْجِيلِ',
	'4F373F54-DCED-43F4-890B-59A108269584',
	'The Introduction to the Gospel',
	'A6A039D5-4E0A-4B8E-8749-7D1E4AD29AEA',
	'Die Einleitung des Evangeliums'
);

export const sectionTheIntroductionToTheGospel = registerNode<Basenode>({
	id: '2D8D7B6C-D88F-4E9F-B7EF-868CC7C66E43',
	users: [],
	type: NodeType.Section,
	value: textTheIntroductionToTheGospel.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheGospel = await makeMultilingualTextWithId(
	'DFFAA9A9-CE07-4D47-8981-A35625692EB5',
	'C51A1D5F-F2C0-4448-8059-01C2AC4F4D75',
	'Τὸ Εὐαγγέλιον',
	'49D0F963-02C2-48EA-9C0D-ADB6520AB158',
	'Ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
	'5A04EF87-2712-478D-9047-918216865604',
	'الْإِنْجِيلُ',
	'50B3F986-0AC4-4410-9BBB-BB46B88FC1B5',
	'The Gospel',
	'B1036233-17AD-40AE-B4BF-834339762731',
	'Das Evangelium'
);

export const sectionTheGospel = registerNode<Basenode>({
	id: '9F015FAF-C04C-49D9-BC9C-E96CFB8B840A',
	users: [],
	type: NodeType.Section,
	value: textTheGospel.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheConclusionOfTheGospel = await makeMultilingualTextWithId(
	'1540C000-85D7-42DF-BE64-E40EC93C720E',
	'6D139EED-2893-4EBB-A40D-F8769175D438',
	'Ἡ Λῆξις τοῦ Εὐαγγελίου',
	'3ACE95F5-12F8-4389-A060-9D1832B6EDAA',
	'Ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
	'23197D5E-BC01-4C62-830F-9D5B4BC15E33',
	'خِتَامُ الْإِنْجِيلِ',
	'57DF3586-936C-434D-90CE-B129021D2922',
	'The Conclusion of the Gospel',
	'5A814C0F-A507-421A-8A26-A2BE84E9BCD1',
	'Der Abschluss des Evangeliums'
);

export const sectionTheConclusionOfTheGospel = registerNode<Basenode>({
	id: '4DA02236-B0C6-4E0C-9C4A-1E7C82688A2D',
	users: [],
	type: NodeType.Section,
	value: textTheConclusionOfTheGospel.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerAfterTheGospel = await makeMultilingualTextWithId(
	'B6E222D2-7F64-417A-A361-B9F178BBA263',
	'47C213CF-1453-494D-8D84-90452D26B6E4',
	'Ἡ Εὐχὴ μετὰ τὸ Εὐαγγέλιον',
	'D31F9EA8-52F0-4C1E-A957-0509E5B00E4E',
	'Ⲡⲓϣⲗⲏⲗ ⲙⲉⲛⲉⲛⲥⲁ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
	'232616BC-50D3-4EEA-AB91-4796001C38DB',
	'الصَّلاَةُ بَعْدَ الْإِنْجِيلِ',
	'E9D5DD1D-3ED9-42D8-9BFB-7A912B92E593',
	'The Prayer after the Gospel',
	'74EE5CB9-C840-4C18-970B-8F26207A4332',
	'Das Gebet nach dem Evangelium'
);

export const sectionThePrayerAfterTheGospel = registerNode<Basenode>({
	id: '0122E32E-97F9-4E2D-9965-2E34A5E4E0B2',
	users: [],
	type: NodeType.Section,
	value: textThePrayerAfterTheGospel.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheProcessionForThePresentationOfChristInTheTemple =
	await makeMultilingualTextWithId(
		'B194F7A6-5448-4B56-B9D9-47E3C5DA95EC',
		'2E59A64F-A2A0-4E1D-A0AC-30D4C3625B25',
		'Ἡ Περιφορὰ διὰ τὴν Παράστασιν τοῦ Χριστοῦ ἐν τῷ Ἱερῷ',
		'BD286A7E-7163-48BF-B63F-2DEE0CA45A93',
		'Ⲡⲓⲕⲱϯ ⲉⲑⲃⲉ ⲡⲓⲓ̀ ⲉ̀ϧⲟⲩⲛ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ ⲉ̀ⲡⲓⲉⲣⲫⲉⲓ',
		'73E9E81A-A5EF-4A5B-A577-A1D08A857935',
		'دَوْرَةُ دُخُولِ الْمَسِيحِ الْهَيْكَلَ',
		'9999BCFA-FC7C-4AC9-85E2-F155C201A3CA',
		'The Procession for the Presentation of Christ in the Temple',
		'635522D0-6612-44CF-A28B-F40AC0444042',
		'Der Festzug für die Vorstellung Christi im Tempel'
	);

export const sectionTheProcessionForThePresentationOfChristInTheTemple = registerNode<Basenode>({
	id: '80F1364A-415F-4AAD-9EB0-B5615D58EC49',
	users: [],
	type: NodeType.Section,
	value: textTheProcessionForThePresentationOfChristInTheTemple.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheSermon = await makeMultilingualTextWithId(
	'1F24893B-E2BA-4986-80B2-1C81457D1132',
	'F1DD2298-4EAF-42B7-BDCA-649087BB4AE0',
	'Ἡ Ὁμιλία',
	'92DBD234-D3F5-487C-8D37-4CEF602D8156',
	'Ϯⲟⲙⲓⲗⲓⲁ',
	'87574EEE-3586-4C23-86C4-79E6B0883757',
	'الْعِظَةُ',
	'2C54931E-6890-4A7D-AE17-93A388D67A28',
	'The Sermon',
	'9ADBA3A0-6666-4CFE-BFFB-60E3EEBE2930',
	'Die Predigt'
);

export const sectionTheSermon = registerNode<Basenode>({
	id: '98131F7A-B802-42DF-9976-0D1B39D4F3C6',
	users: [],
	type: NodeType.Section,
	value: textTheSermon.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerOfTheVeil = await makeMultilingualTextWithId(
	'ACE0959D-FECC-46E1-BA37-9C3F2C914D65',
	'4BC3EF0C-C503-4670-A197-8460DC2FECAF',
	'Ἡ Εὐχὴ τοῦ Καταπετάσματος',
	'3A4FC635-6D84-4669-AC12-51C0594A76EC',
	'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ ⲡⲓⲕⲁⲧⲁⲡⲉⲧⲁⲥⲙⲁ',
	'B818481A-E348-42FE-A871-C103B3A49352',
	'صَلاَةُ الْحِجَابِ',
	'E71481C8-55B8-4342-92E9-614FD8E0226B',
	'The Prayer of the Veil',
	'C3EBE67F-2186-425C-9035-28B86019834F',
	'Das Gebet des Schleiers'
);

export const sectionThePrayerOfTheVeil = registerNode<Basenode>({
	id: '07878A41-A3AE-44FF-8AB0-FA6F82CEF74E',
	users: [],
	type: NodeType.Section,
	value: textThePrayerOfTheVeil.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheResponseOfTheGospel = await makeMultilingualTextWithId(
	'5F20399C-F9A3-4AF9-925F-BFE9AC5AA675',
	'12AA21C7-F35B-47DA-96BE-B672A8B28CE6',
	'Ἡ Ἀπόκρισις τοῦ Εὐαγγελίου',
	'7C65C5D2-C4C3-4594-832D-E7C8B36976AB',
	'Ϯⲉⲣⲟⲩⲱ ⲛ̀ⲧⲉ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
	'0ABFE0D2-BB5C-4203-85F7-2C777D0DBED1',
	'مَرَدُّ الْإِنْجِيلِ',
	'36B1BC6A-BC1E-4BD6-A6ED-1DE64FF3077A',
	'The Response of the Gospel',
	'902ABF6F-15C0-40DC-874C-7B3F3FC5BC6B',
	'Die Erwiderung des Evangeliums'
);

export const sectionTheResponseOfTheGospel = registerNode<Basenode>({
	id: '8ED11F0A-D324-4BE3-9CED-6AED37D8D093',
	users: [],
	type: NodeType.Section,
	value: textTheResponseOfTheGospel.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheReadingOfTheGospel, [
	[sectionTheIntroductionToTheGospel],
	[sectionTheGospel],
	[sectionTheConclusionOfTheGospel],
	[sectionThePrayerAfterTheGospel],
	[sectionTheTranslationOfTheReading],
	[sectionTheProcessionForThePresentationOfChristInTheTemple],
	[sectionTheSermon],
	[sectionThePrayerOfTheVeil],
	[sectionTheResponseOfTheGospel]
]);
