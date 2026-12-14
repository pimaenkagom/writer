import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import {
	makeMultilingualTextWithId,
	makeMultilingualTextWithIdWithoutGreek,
	setChildren
} from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheHymnBlessedAreYouIndeed } from '$lib/utilities/initializer/shared/section-the-hymn-blessed-are-you-indeed';
import { sectionTheShortBlessingForTheOrdinaryDays } from '$lib/utilities/initializer/shared/section-the-short-blessing-for-the-ordinary-days';

export const textTheDistributionOfTheMysteries = await makeMultilingualTextWithId(
	'C25D3795-674C-4A3B-8E65-9A5DD743611B',
	'827FFE28-1B78-43AB-A90B-776ABBBF8F35',
	'Ἡ Μετάδοσις τῶν Μυστηρίων',
	'8F100ACF-9DFE-4734-A668-FE4F8F70318C',
	'Ϯⲙⲉⲧⲁⲇⲟⲥⲓⲥ ⲛ̀ⲧⲉ ⲛⲓⲙⲩⲥⲧⲏⲣⲓⲟⲛ',
	'4FE8C1EC-7926-4C82-948A-0C60422F1132',
	'تَوْزِيعُ الْأَسْرَارِ',
	'19E72272-250F-40AE-B1F2-2F91EDC2E3F0',
	'The Distribution of the Mysteries',
	'EDC66E57-12DE-4204-8117-1F60AD8AF987',
	'Die Spendung der Mysterien'
);

export const chapterTheDistributionOfTheMysteries = registerNode<Basenode>({
	id: '898F0FB0-EB61-4772-8EC7-784F79338D97',
	users: [],
	type: NodeType.Chapter,
	value: textTheDistributionOfTheMysteries.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAPrayerBeforeReceivingTheBodyAndTheBlood = await makeMultilingualTextWithId(
	'61B24ADA-2424-484A-A7FC-81E5A4DAAF26',
	'EE6DD82C-DE7E-4FD9-A059-F2D028B770B5',
	'Εὐχὴ πρὸ τῆς μεταλήψεως τοῦ Σώματος καὶ τοῦ Αἵματος',
	'F0E0437A-8CCB-46EE-918D-0EF8ABCC2091',
	'Ⲟⲩϣⲗⲏⲗ ϧⲁϫⲉⲛ ⲡⲓϭⲓ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲙⲁ ⲛⲉⲙ ⲡⲓⲥⲛⲟϥ',
	'535E56A1-E05C-4ACC-BFEF-C3DC31BD5A30',
	'صَلاَةٌ قَبْلَ تَنَاوُلِ الْجَسَدِ وَالدَّمِ',
	'D086FD2D-5E17-4E0A-A076-636FCA64D573',
	'A Prayer before Receiving the Body and the Blood',
	'CFE99ABB-2793-4943-A21F-EE712B917FE0',
	'Ein Gebet vor dem Empfangen des Leibes und des Blutes'
);

export const sectionAPrayerBeforeReceivingTheBodyAndTheBlood = registerNode<Basenode>({
	id: '63369897-513A-43C0-A551-BDFEBAD2099E',
	users: [],
	type: NodeType.Section,
	value: textAPrayerBeforeReceivingTheBodyAndTheBlood.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textASecondPrayerBeforeReceivingTheBodyAndTheBlood = await makeMultilingualTextWithId(
	'35437039-E51D-46AB-BFBD-7CFF1591E0E3',
	'F1400FCE-A19A-4262-AC1D-F777BEED1B8B',
	'Δευτέρα Εὐχὴ πρὸ τῆς μεταλήψεως τοῦ Σώματος καὶ τοῦ Αἵματος',
	'15C8A97D-7404-412A-BC29-A9304FCFC19F',
	'Ⲡⲓⲙⲁϩⲥ̀ⲛⲟⲩϯ ⲛ̀ϣⲗⲏⲗ ϧⲁϫⲉⲛ ⲡⲓϭⲓ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲙⲁ ⲛⲉⲙ ⲡⲓⲥⲛⲟϥ',
	'D721133F-3751-4EBD-9E41-7246733EBFF6',
	'صَلاَةٌ ثَانِيَةٌ قَبْلَ تَنَاوُلِ الْجَسَدِ وَالدَّمِ',
	'7B7D6C00-2521-4071-B537-EA7FDD5894C1',
	'A Second Prayer before Receiving the Body and the Blood',
	'8E5352AC-6FE7-4A22-86F0-6B39ECFD1B85',
	'Ein zweites Gebet vor dem Empfangen des Leibes und des Blutes'
);

export const sectionASecondPrayerBeforeReceivingTheBodyAndTheBlood = registerNode<Basenode>({
	id: 'CFA49F5A-F3DD-45E4-B6B9-F88799C48B9D',
	users: [],
	type: NodeType.Section,
	value: textASecondPrayerBeforeReceivingTheBodyAndTheBlood.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAThirdPrayerBeforeReceivingTheBodyAndTheBlood = await makeMultilingualTextWithId(
	'AA89C4F2-6B73-49E0-9CB4-0F5AE26FFD90',
	'A3979C88-5585-4AE6-8866-7C5C5EEBC7F6',
	'Τρίτη Εὐχὴ πρὸ τῆς μεταλήψεως τοῦ Σώματος καὶ τοῦ Αἵματος',
	'64F72047-7C3C-4B1A-ACF3-DCD22D0FB0C0',
	'Ⲡⲓⲙⲁϩϣⲟⲙⲧ ⲛ̀ϣⲗⲏⲗ ϧⲁϫⲉⲛ ⲡⲓϭⲓ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲙⲁ ⲛⲉⲙ ⲡⲓⲥⲛⲟϥ',
	'1EB2C14D-37F8-4F76-B592-200B2A3290A7',
	'صَلاَةٌ ثَالِثَةٌ قَبْلَ تَنَاوُلِ الْجَسَدِ وَالدَّمِ',
	'C3CA2460-9A86-4BE5-B8CF-F9AEBD33CC99',
	'A Third Prayer before Receiving the Body and the Blood',
	'643DA9E8-F5AE-4D06-9357-49AE2584354E',
	'Ein drittes Gebet vor dem Empfangen des Leibes und des Blutes'
);

export const sectionAThirdPrayerBeforeReceivingTheBodyAndTheBlood = registerNode<Basenode>({
	id: '7C76DD29-8DB4-4391-86D7-F94004CFA710',
	users: [],
	type: NodeType.Section,
	value: textAThirdPrayerBeforeReceivingTheBodyAndTheBlood.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAFourthPrayerBeforeReceivingTheBodyAndTheBlood = await makeMultilingualTextWithId(
	'350FC79C-84B9-4D43-BC98-AC4B0E890B1A',
	'210CF6D2-9160-45B4-B133-461692C224A4',
	'Τετάρτη Εὐχὴ πρὸ τῆς μεταλήψεως τοῦ Σώματος καὶ τοῦ Αἵματος',
	'FAE0BC84-FE9A-4F75-9587-37FF78EF4670',
	'Ⲡⲓⲙⲁϩϥⲧⲟⲟⲩ ⲛ̀ϣⲗⲏⲗ ϧⲁϫⲉⲛ ⲡⲓϭⲓ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲙⲁ ⲛⲉⲙ ⲡⲓⲥⲛⲟϥ',
	'B9869BED-E55B-4697-9423-C5B8D4ADE332',
	'صَلاَةٌ رَابِعَةٌ قَبْلَ تَنَاوُلِ الْجَسَدِ وَالدَّمِ',
	'2EC9D656-4889-486C-87B8-C98F46EAFB57',
	'A Fourth Prayer before Receiving the Body and the Blood',
	'98938DEB-A10D-4B0B-9EF4-2CF10D1FFF72',
	'Ein viertes Gebet vor dem Empfangen des Leibes und des Blutes'
);

export const sectionAFourthPrayerBeforeReceivingTheBodyAndTheBlood = registerNode<Basenode>({
	id: '246E7751-B9E2-4E7F-AB73-FFFF9259D8FC',
	users: [],
	type: NodeType.Section,
	value: textAFourthPrayerBeforeReceivingTheBodyAndTheBlood.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheDistributionOfTheBodyAndTheBlood = await makeMultilingualTextWithId(
	'A4B7E960-38A1-41F0-91FB-83EB0CA5EC83',
	'33CB8F78-1E54-439C-868A-BD00C3417B3C',
	'Ἡ Μετάδοσις τοῦ Σώματος καὶ τοῦ Αἵματος',
	'8E0989A8-2C6D-4983-8D0E-5D2CB55A0A1E',
	'Ϯⲙⲉⲧⲁⲇⲟⲥⲓⲥ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲙⲁ ⲛⲉⲙ ⲡⲓⲥⲛⲟϥ',
	'70D487B7-E128-4863-BCAC-D344F04F3FB6',
	'تَوْزِيعُ الْجَسَدِ وَالدَّمِ',
	'FE0E2D29-7165-4DF5-AB3B-5B31183C18F9',
	'The Distribution of the Body and the Blood',
	'692417A3-CBA0-44B0-9F6E-EA0373D1D1EE',
	'Die Spendung des Leibes und des Blutes'
);

export const sectionTheDistributionOfTheBodyAndTheBlood = registerNode<Basenode>({
	id: '971F5871-BCE1-4CC9-9ECE-40B69E672CF1',
	users: [],
	type: NodeType.Section,
	value: textTheDistributionOfTheBodyAndTheBlood.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAPrayerAfterReceivingTheBodyAndTheBlood = await makeMultilingualTextWithId(
	'5CE9AD92-A80F-4CB1-91B0-A3405DDBB13D',
	'46D4810D-151D-4D11-8201-A92462FEA46E',
	'Εὐχὴ μετὰ τὴν μετάληψιν τοῦ Σώματος καὶ τοῦ Αἵματος',
	'B6BA2EDC-9AAF-4F5B-B7D8-BD5B91372865',
	'Ⲟⲩϣⲗⲏⲗ ⲙⲉⲛⲉⲛⲥⲁ ⲡⲓϭⲓ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲙⲁ ⲛⲉⲙ ⲡⲓⲥⲛⲟϥ',
	'1F5386AC-2C93-463B-A69F-38765CA3C479',
	'صَلاَةٌ بَعْدَ تَنَاوُلِ الْجَسَدِ وَالدَّمِ',
	'AC81217A-7B6D-484B-8BC1-82A30F79C23F',
	'A Prayer after Receiving the Body and the Blood',
	'1B5A414A-474B-405A-82B8-B7CE214F1338',
	'Ein Gebet nach dem Empfangen des Leibes und des Blutes'
);

export const sectionAPrayerAfterReceivingTheBodyAndTheBlood = registerNode<Basenode>({
	id: '464CA3B3-946B-4CDC-BF76-84957822C9C2',
	users: [],
	type: NodeType.Section,
	value: textAPrayerAfterReceivingTheBodyAndTheBlood.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textASecondPrayerAfterReceivingTheBodyAndTheBlood = await makeMultilingualTextWithId(
	'D32F01D3-18F4-42B2-BA3E-5E22AF8147C2',
	'3BA0F321-69E0-4FD5-8AE1-816710822D02',
	'Δευτέρα Εὐχὴ μετὰ τὴν μετάληψιν τοῦ Σώματος καὶ τοῦ Αἵματος',
	'6B1E1229-B7D7-41AD-9356-A7E70C6C1C93',
	'Ⲡⲓⲙⲁϩⲥ̀ⲛⲟⲩϯ ⲛ̀ϣⲗⲏⲗ ⲙⲉⲛⲉⲛⲥⲁ ⲡⲓϭⲓ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲙⲁ ⲛⲉⲙ ⲡⲓⲥⲛⲟϥ',
	'93658BD8-60DA-42B1-BA65-AD9FCD14F094',
	'صَلاَةٌ ثَانِيَةٌ بَعْدَ تَنَاوُلِ الْجَسَدِ وَالدَّمِ',
	'7F8B8298-B668-4320-8A51-C07D87EE7F35',
	'A Second Prayer after Receiving the Body and the Blood',
	'568D9BD4-132D-4DD6-A742-B5E16CCA39B1',
	'Ein zweites Gebet nach dem Empfangen des Leibes und des Blutes'
);

export const sectionASecondPrayerAfterReceivingTheBodyAndTheBlood = registerNode<Basenode>({
	id: '0B2DF8FC-83AE-4317-A38C-E5553A1BC07C',
	users: [],
	type: NodeType.Section,
	value: textASecondPrayerAfterReceivingTheBodyAndTheBlood.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAThirdPrayerAfterReceivingTheBodyAndTheBlood = await makeMultilingualTextWithId(
	'5B6FBB43-055B-4CE2-ADFE-9CF8C3008480',
	'75F6BA0D-D468-468B-A09B-516D6C074920',
	'Τρίτη Εὐχὴ μετὰ τὴν μετάληψιν τοῦ Σώματος καὶ τοῦ Αἵματος',
	'068A6B07-00EA-4BD5-899B-5F13F9217E19',
	'Ⲡⲓⲙⲁϩϣⲟⲙⲧ ⲛ̀ϣⲗⲏⲗ ⲙⲉⲛⲉⲛⲥⲁ ⲡⲓϭⲓ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲙⲁ ⲛⲉⲙ ⲡⲓⲥⲛⲟϥ',
	'2521302F-4484-4CF9-880F-27EBD80C8891',
	'صَلاَةٌ ثَالِثَةٌ بَعْدَ تَنَاوُلِ الْجَسَدِ وَالدَّمِ',
	'9353A373-AC64-49B6-86A9-233741B9E6A6',
	'A Third Prayer after Receiving the Body and the Blood',
	'94A11CDD-F050-449D-8C47-FABA07640D71',
	'Ein drittes Gebet nach dem Empfangen des Leibes und des Blutes'
);

export const sectionAThirdPrayerAfterReceivingTheBodyAndTheBlood = registerNode<Basenode>({
	id: 'D5CE5D95-42E4-4380-BDE1-151C21B441DE',
	users: [],
	type: NodeType.Section,
	value: textAThirdPrayerAfterReceivingTheBodyAndTheBlood.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheCleaningOfTheHolyVessels = await makeMultilingualTextWithId(
	'FF9255D1-B527-4FE8-BC40-96900D7707E6',
	'72C0CF31-88E0-44C7-A634-87572D53462A',
	'Ἡ Ἀπόπλυσις τῶν Ἁγίων Σκευῶν',
	'45730A60-C65F-416C-8B1E-56B227382AC1',
	'Ⲡⲓⲧⲟⲩⲃⲟ ⲛ̀ⲧⲉ ⲛⲓⲥⲕⲉⲩⲟⲥ ⲉⲑⲟⲩⲁⲃ',
	'288E166E-20F8-41EB-9447-5123C3D2314B',
	'تَنْظِيفُ الآنِيَةِ الْمُقَدَّسَةِ',
	'DC119EEC-39A4-440A-B95D-994201700130',
	'The Cleaning of the Holy Vessels',
	'1F05E1F1-CB11-4DEE-A689-242D924D3F15',
	'Die Reinigung der heiligen Gefäße'
);

export const sectionTheCleaningOfTheHolyVessels = registerNode<Basenode>({
	id: 'D670CBA1-5FE3-4257-8D16-802738BC7991',
	users: [],
	type: NodeType.Section,
	value: textTheCleaningOfTheHolyVessels.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePsalm150ForTheOrdinaryDays = await makeMultilingualTextWithId(
	'2FF519C4-DE64-4051-A362-CE195DC9E06D',
	'0381F9E3-BE60-47FE-85E2-0AA5B10F1948',
	'Ὁ Ψαλμὸς ΡΝʹ διὰ τὰς κοινὰς ἡμέρας',
	'7867BB5C-352D-4C69-BA3D-35B566DDB298',
	'Ⲡⲓⲯⲁⲗⲙⲟⲥ ⲣ̅ⲛ̅ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ',
	'C981DD22-7EEA-4288-8AF0-30C07D323E43',
	'الْمَزْمُورُ ١٥٠ لِلْأَيَّامِ السَّنَوِيَّةِ',
	'4EB6F466-BC53-4D21-A7DC-DBB5A9F5A536',
	'The Psalm 150 for the Ordinary Days',
	'8B02DE57-813C-48C1-8829-86EF4A78272D',
	'Der Psalm 150 an gewöhnlichen Tagen'
);

export const sectionThePsalm150ForTheOrdinaryDays = registerNode<Basenode>({
	id: '94144328-B7A6-41DB-8C51-421A1B83228D',
	users: [],
	type: NodeType.Section,
	value: textThePsalm150ForTheOrdinaryDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnTheBreadOfLife = await makeMultilingualTextWithIdWithoutGreek(
	'428736B5-4162-40FD-8287-67BC0339E785',
	'C54FA541-11F4-4F1F-B151-F09186820695',
	'Ⲡⲓϫⲱ ϫⲉ Ⲡⲓⲱⲓⲕ ⲛ̀ⲧⲉ ⲡ̀ⲱⲛϧ',
	'8016C022-A954-49B7-9CD7-6F04341DFBD7',
	'اللَّحْنُ خُبْزُ الْحَيَاةِ',
	'89AC8BDB-03E8-4869-B0D9-C8FAF12B69E7',
	'The Hymn "The Bread of Life"',
	'033182C8-B46F-4C92-87C3-73A27658BC0F',
	'Das Lied Das Brot des Lebens'
);

export const sectionTheHymnTheBreadOfLife = registerNode<Basenode>({
	id: '8A764415-15B5-4609-ACEC-3C64C68B8A4D',
	users: [],
	type: NodeType.Section,
	value: textTheHymnTheBreadOfLife.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnBlessedBeTheFatherAndTheSonAndTheHolySpirit =
	await makeMultilingualTextWithIdWithoutGreek(
		'B0CC91FA-3DCB-4415-A95D-BFEFC19C6CDE',
		'9521D4A5-B510-4BD2-AD6E-7481A087DF3E',
		'Ⲡⲓϫⲱ ϫⲉ Ϥ̀ⲥ̀ⲙⲁⲣⲱⲟⲩⲧ ⲛ̀ϫⲉ Ⲫ̀ⲓⲱⲧ ⲛⲉⲙ Ⲡ̀ϣⲏⲣⲓ ⲛⲉⲙ Ⲡⲓⲡ̀ⲛⲉⲩⲙⲁ ⲉⲑⲟⲩⲁⲃ',
		'1775D468-F978-478B-8B8C-4F37DAD2DC9F',
		'اللَّحْنُ مُبَارَكٌ الآبُ وَالاِبْنُ وَالرُّوحُ الْقُدُسُ',
		'419319F5-615C-4357-989E-650BF5A94199',
		'The Hymn "Blessed Be the Father and the Son and the Holy Spirit"',
		'827370DB-CC97-46E4-B885-3A82185FD9A8',
		'Das Lied Gesegnet sei der Vater und der Sohn und der Heilige Geist'
	);

export const sectionTheHymnBlessedBeTheFatherAndTheSonAndTheHolySpirit = registerNode<Basenode>({
	id: '796B59A5-B8F5-4AA1-B66B-EB485671C093',
	users: [],
	type: NodeType.Section,
	value: textTheHymnBlessedBeTheFatherAndTheSonAndTheHolySpirit.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnMyStrengthAndMyPraise = await makeMultilingualTextWithIdWithoutGreek(
	'A6146CA4-8CEF-49CE-A565-9046AC410FDB',
	'AA95DCFE-1BF4-404E-A8A7-6E0070A50635',
	'Ⲡⲓϫⲱ ϫⲉ Ⲧⲁϫⲟⲙ ⲛⲉⲙ ⲡⲁⲥ̀ⲙⲟⲩ',
	'49DCA9F1-0707-45FF-B0E0-68D58A265D0F',
	'التَّرْتِيلَةُ قُوَّتِي وَتَسْبِحَتِي',
	'08269A0C-3F06-45CD-A55E-8DCB1B6E4F46',
	'The Hymn "My Strength and My Praise"',
	'2D8E091C-77C5-4281-9CB8-D35DEA73D8F8',
	'Das Lied Meine Stärke und mein Lied'
);

export const sectionTheHymnMyStrengthAndMyPraise = registerNode<Basenode>({
	id: '6A52BBC5-6E58-429A-83ED-3BA4F754529D',
	users: [],
	type: NodeType.Section,
	value: textTheHymnMyStrengthAndMyPraise.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerOfThanksgivingAfterTheDistributionOfTheBodyAndTheBloodOnMaundyThursday =
	await makeMultilingualTextWithId(
		'94EF2E7A-0304-4D8E-BDE1-7FFB10A9D714',
		'F3689E98-AAE8-4079-AC3E-E058F0715073',
		'Ἡ Εὐχὴ τῆς Εὐχαριστίας μετὰ τὴν Μετάδοσιν τοῦ Σώματος καὶ τοῦ Αἵματος ἐν τῇ Μεγάλῃ Πέμπτῃ',
		'798427AE-E18C-455B-A53E-9BDF66987D2F',
		'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ Ⲡⲓϣⲉⲡϩⲙⲟⲧ ⲙⲉⲛⲉⲛⲥⲁ ϯⲙⲉⲧⲁⲇⲟⲥⲓⲥ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲙⲁ ⲛⲉⲙ ⲡⲓⲥⲛⲟϥ ϧⲉⲛ ⲡⲓⲡⲉⲙⲯⲓ ⲛ̀ⲧⲉ ϯⲇⲓⲁ̀ⲑⲏⲕⲏ',
		'980D476B-581A-4603-80D7-C0E988AC0BD7',
		'صَلاَةُ الشُّكْرِ بَعْدَ تَوْزِيعِ الْجَسَدِ وَالدَّمِ فِي خَمِيسِ الْعَهْدِ',
		'FF4BC851-7BF3-49E7-A3C9-F3C843B08279',
		'The Prayer of Thanksgiving after the Distribution of the Body and the Blood on Maundy Thursday',
		'CCED7D88-81F0-45E5-92A8-E5D5D28D84A3',
		'Das Gebet der Danksagung nach der Spendung des Leibes und des Blutes an Gründonnerstag'
	);

export const sectionThePrayerOfThanksgivingAfterTheDistributionOfTheBodyAndTheBloodOnMaundyThursday =
	registerNode<Basenode>({
		id: '216F9A0C-2562-413B-A4A0-F9D5F8F2345F',
		users: [],
		type: NodeType.Section,
		value: textThePrayerOfThanksgivingAfterTheDistributionOfTheBodyAndTheBloodOnMaundyThursday.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textThePrayerOfThanksgivingAfterTheDistributionOfTheBodyAndTheBlood =
	await makeMultilingualTextWithId(
		'734129D7-B2E3-4C99-AB4A-748E4A385B18',
		'85D32047-EFCE-4464-A9EA-32D863D43197',
		'Ἡ Εὐχὴ τῆς Εὐχαριστίας μετὰ τὴν Μετάδοσιν τοῦ Σώματος καὶ τοῦ Αἵματος',
		'F0B0E947-9D05-4BEF-A80B-E6030BEE954D',
		'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ Ⲡⲓϣⲉⲡϩⲙⲟⲧ ⲙⲉⲛⲉⲛⲥⲁ ϯⲙⲉⲧⲁⲇⲟⲥⲓⲥ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲙⲁ ⲛⲉⲙ ⲡⲓⲥⲛⲟϥ',
		'707ABA69-0EAC-44FF-922A-8D5377904BA6',
		'صَلاَةُ الشُّكْرِ بَعْدَ تَوْزِيعِ الْجَسَدِ وَالدَّمِ',
		'6957A01B-81AE-4942-BAAB-D6BEB8BB7BFF',
		'The Prayer of Thanksgiving after the Distribution of the Body and the Blood',
		'991F7F19-0CD3-4CCA-95D1-1C6858D74E70',
		'Das Gebet der Danksagung nach der Spendung des Leibes und des Blutes'
	);

export const sectionThePrayerOfThanksgivingAfterTheDistributionOfTheBodyAndTheBlood =
	registerNode<Basenode>({
		id: 'C2808149-8C37-4A97-A1C1-1446B728C56B',
		users: [],
		type: NodeType.Section,
		value: textThePrayerOfThanksgivingAfterTheDistributionOfTheBodyAndTheBlood.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textThePrayerOfSubmissionAfterTheDistributionOfTheBodyAndTheBloodAndBeforeTheLayingOnOfHands =
	await makeMultilingualTextWithId(
		'44A144CA-CBAF-4F09-ABF2-DB9A7E5412D9',
		'F5A2C33E-D490-4157-91F7-F1D17388FF65',
		'Ἡ Εὐχὴ τῆς Ὑποταγῆς μετὰ τὴν Μετάδοσιν τοῦ Σώματος καὶ τοῦ Αἵματος καὶ πρὸ τῆς Χειροθεσίας',
		'CE99BFFF-8A32-4C03-8235-6BC66744C823',
		'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ ⲡⲓϩⲱⲟⲩⲧ ⲙⲉⲛⲉⲛⲥⲁ ϯⲙⲉⲧⲁⲇⲟⲥⲓⲥ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲙⲁ ⲛⲉⲙ ⲡⲓⲥⲛⲟϥ ⲟⲩⲟϩ ϧⲁϫⲉⲛ ϯⲭⲓⲣⲟⲑⲉⲥⲓⲁ',
		'AB1AB60A-C2A6-400F-B136-05B41B73ABBB',
		'صَلاَةُ الْخُضُوعِ بَعْدَ تَوْزِيعِ الْجَسَدِ وَالدَّمِ وَقَبْلَ وَضْعِ الأَيَادِي',
		'729C3DE5-8FFB-469D-A924-AEA5A9710F16',
		'The Prayer of Submission after the Distribution of the Body and the Blood and before the Laying on of Hands',
		'F75CD162-DFB1-409B-8E53-9FDE6B09E429',
		'Das Gebet der Unterwerfung nach der Spendung des Leibes und des Blutes und vor der Handauflegung'
	);

export const sectionThePrayerOfSubmissionAfterTheDistributionOfTheBodyAndTheBloodAndBeforeTheLayingOnOfHands =
	registerNode<Basenode>({
		id: 'EEB03F5B-1217-4C8D-B88E-C5BAAB2B4E99',
		users: [],
		type: NodeType.Section,
		value:
			textThePrayerOfSubmissionAfterTheDistributionOfTheBodyAndTheBloodAndBeforeTheLayingOnOfHands.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheDismissal = await makeMultilingualTextWithId(
	'B5FFF6C4-1E8B-43D6-BCE7-872E2BAF4C65',
	'694F0B2E-9185-49F4-B377-87AA56D1FD68',
	'Ἡ Ἀπόλυσις',
	'D2958190-9CA6-460F-8444-8E4F110EC833',
	'Ⲡⲓⲭⲱ ⲉ̀ⲃⲟⲗ',
	'69B7F093-9FE0-4184-B1CD-AB79B7B551FF',
	'الْإِطْلاَقُ',
	'42551D81-3086-4DE7-B688-BC74EF9D5C5E',
	'The Dismissal',
	'586CE7B9-8C28-4FD6-ABEA-43120210CF59',
	'Die Entlassung'
);

export const sectionTheDismissal = registerNode<Basenode>({
	id: '56968D95-8209-42C2-A299-1EADFF8B5C93',
	users: [],
	type: NodeType.Section,
	value: textTheDismissal.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheConcludingHymnForTheOrdinaryDaysFromThe11thOfPaoniToThe9thOfPaopi =
	await makeMultilingualTextWithId(
		'6FE9121C-1B50-4AB1-99B3-D636305885CF',
		'D897F573-9796-4C04-887A-35C75354C06C',
		'Ὁ Ὕμνος τῆς Λήξεως διὰ τὰς κοινὰς ἡμέρας ἀπὸ ια΄ Παωνὶ ἕως θ΄ Παωπί',
		'D704864C-52B5-478E-9BF0-2D1BAC11156C',
		'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ ⲓⲥϫⲉⲛ ⲡⲓⲓ̅ⲁ̅ ⲙ̀Ⲡⲁⲱ̀ⲛⲓ ϣⲁ ⲡⲓⲑ̅ ⲙ̀Ⲡⲁⲟ̀ⲡⲓ',
		'47AF9723-0A18-4B62-90F7-FED96335E485',
		'قَانُونُ الْخِتَامِ لِلْأَيَّامِ السَّنَوِيَّةِ مِنَ ١١ بُؤُونَةَ إِلَى ٩ بَابَةَ',
		'45FB5C94-1E92-4854-AE98-F2F2AB3FFA05',
		'The Concluding Hymn for the Ordinary Days from the 11th of Paoni to the 9th of Paopi',
		'C5B9DBCB-C72F-4E3D-B149-94C44461F8AC',
		'Das Lied zum Abschluss an gewöhnlichen Tagen vom 11. Paoni bis zum 9. Paopi'
	);

export const sectionTheConcludingHymnForTheOrdinaryDaysFromThe11thOfPaoniToThe9thOfPaopi =
	registerNode<Basenode>({
		id: 'F5ECFC4C-4C94-4983-B477-16364085154B',
		users: [],
		type: NodeType.Section,
		value: textTheConcludingHymnForTheOrdinaryDaysFromThe11thOfPaoniToThe9thOfPaopi.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheConcludingHymnForTheOrdinaryDaysFromThe10thOfPaopiToThe10thOfTobi =
	await makeMultilingualTextWithId(
		'B1792B1A-2225-4F92-AB51-3BAECDA964C3',
		'FA24E670-DCBC-4C8B-9936-782B3D0B925E',
		'Ὁ Ὕμνος τῆς Λήξεως διὰ τὰς κοινὰς ἡμέρας ἀπὸ ι΄ Παωπὶ ἕως ι΄ Τωβί',
		'CE64CDB5-88CD-42B5-B63C-8A40F0132736',
		'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ ⲓⲥϫⲉⲛ ⲡⲓⲓ̅ ⲙ̀Ⲡⲁⲟ̀ⲡⲓ ϣⲁ ⲡⲓⲓ̅ ⲙ̀Ⲧⲱⲃⲓ',
		'1E9209A5-3FA6-4648-A31F-7811A6ACE8B2',
		'قَانُونُ الْخِتَامِ لِلْأَيَّامِ السَّنَوِيَّةِ مِنَ ١٠ بَابَةَ إِلَى ١٠ طُوبَةَ',
		'3A05EDEA-0B3A-4261-BC2B-4B228D6616C9',
		'The Concluding Hymn for the Ordinary Days from the 10th of Paopi to the 10th of Tobi',
		'C987B302-A1BE-400D-9D19-8E3B7F946096',
		'Das Lied zum Abschluss an gewöhnlichen Tagen vom 10. Paopi bis zum 10. Tobi'
	);

export const sectionTheConcludingHymnForTheOrdinaryDaysFromThe10thOfPaopiToThe10thOfTobi =
	registerNode<Basenode>({
		id: '6E30EC44-4DD1-4281-886C-D45B98A41A0A',
		users: [],
		type: NodeType.Section,
		value: textTheConcludingHymnForTheOrdinaryDaysFromThe10thOfPaopiToThe10thOfTobi.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheConcludingHymnForTheOrdinaryDaysFromThe11thOfTobiToThe10thOfPaoni =
	await makeMultilingualTextWithId(
		'333D5B7C-371A-4B9B-B756-076DAD6655DA',
		'F97EC60F-056B-42FD-B6B3-9FC50933FF95',
		'Ὁ Ὕμνος τῆς Λήξεως διὰ τὰς κοινὰς ἡμέρας ἀπὸ ια΄ Τωβὶ ἕως ι΄ Παωνί',
		'8BB4A798-3C22-45DA-AD82-EFA0DD423CEB',
		'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ ⲓⲥϫⲉⲛ ⲡⲓⲓ̅ⲁ̅ ⲙ̀Ⲧⲱⲃⲓ ϣⲁ ⲡⲓⲓ̅ ⲙ̀Ⲡⲁⲱ̀ⲛⲓ',
		'27BFDF62-3FD0-40F5-9C9B-CD3324185A13',
		'قَانُونُ الْخِتَامِ لِلْأَيَّامِ السَّنَوِيَّةِ مِنَ ١١ طُوبَةَ إِلَى ١٠ بُؤُونَةَ',
		'22E54F02-4E72-48C6-9673-7211390E4F7A',
		'The Concluding Hymn for the Ordinary Days from the 11th of Tobi to the 10th of Paoni',
		'60A16D8A-957D-4492-B222-023A642AA4B6',
		'Das Lied zum Abschluss an gewöhnlichen Tagen vom 11. Tobi bis zum 10. Paoni'
	);

export const sectionTheConcludingHymnForTheOrdinaryDaysFromThe11thOfTobiToThe10thOfPaoni =
	registerNode<Basenode>({
		id: '8D02380B-EC17-4464-A241-E7D4DA8CEB46',
		users: [],
		type: NodeType.Section,
		value: textTheConcludingHymnForTheOrdinaryDaysFromThe11thOfTobiToThe10thOfPaoni.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheConcludingHymnForTheOrdinaryDaysOfTheWholeYear =
	await makeMultilingualTextWithId(
		'9F4565C7-7DBC-40A7-819D-47BBF7ADA6EF',
		'4206F9DA-2528-416B-9242-0CF202366DE7',
		'Ὁ Ὕμνος τῆς Λήξεως διὰ τὰς κοινὰς ἡμέρας τοῦ ὅλου ἐνιαυτοῦ',
		'BDF16016-2D6E-4CC7-A436-F11FE3877534',
		'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ ⲛ̀ⲧⲉ ϯⲣⲟⲙⲡⲓ ⲧⲏⲣⲥ',
		'BD1DE8AC-5DC0-4446-AAE9-45A7606ECCCE',
		'قَانُونُ الْخِتَامِ لِلْأَيَّامِ السَّنَوِيَّةِ طَوَالَ السَّنَةِ',
		'9C3811B8-92D9-46FE-8D81-D6153EE3F744',
		'The Concluding Hymn for the Ordinary Days of the Whole Year',
		'9ECE75B1-A955-4649-AC3F-FFE751C3CB98',
		'Das Lied zum Abschluss an gewöhnlichen Tagen des ganzen Jahres'
	);

export const sectionTheConcludingHymnForTheOrdinaryDaysOfTheWholeYear = registerNode<Basenode>({
	id: 'EB12A861-C693-4D9D-8F01-0DCC5895ED3A',
	users: [],
	type: NodeType.Section,
	value: textTheConcludingHymnForTheOrdinaryDaysOfTheWholeYear.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheLordsPrayerWithTheConcludingDoxology = await makeMultilingualTextWithId(
	'32034035-672E-4360-812C-443C3C839AA9',
	'49B78EFE-E496-4EF7-8413-5E3BF25C4B67',
	'Ἡ Κυριακὴ Προσευχὴ μετὰ τῆς Δοξολογίας',
	'574810BE-10C4-43BA-9680-B062D21369F7',
	'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ Ⲡ̀ϭⲟⲓⲥ ⲛⲉⲙ ϯⲇⲟⲝⲟⲗⲟⲅⲓⲁ',
	'27B38BE0-6C74-47B1-BED1-E45847984C8F',
	'صَلاَةُ الرَّبِّ مَعَ التَّمْجِيدِ الْخِتَامِيِّ',
	'1F24FCDE-773F-4C20-BE70-4A43513EE6A0',
	"The Lord's Prayer with the Concluding Doxology",
	'6619A61B-1201-40DA-962C-151FD043BE61',
	'Das Gebet des Herrn mit Schlusslob'
);

export const sectionTheLordsPrayerWithTheConcludingDoxology = registerNode<Basenode>({
	id: '7C2EF024-4337-47BE-B09B-AFD6B0C21AB0',
	users: [],
	type: NodeType.Section,
	value: textTheLordsPrayerWithTheConcludingDoxology.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textABlessingAtParting = await makeMultilingualTextWithId(
	'A232FAF8-69BA-460E-8559-07F85718DA48',
	'FA6302B6-371F-4DD8-B877-5D113DE9E7E9',
	'Εὐλογία εἰς Ἀποχαιρετισμόν',
	'FC55DCD5-2810-4607-A4D3-E4CE08BE8D6A',
	'Ⲟⲩⲥⲙⲟⲩ ⲉⲑⲃⲉ ⲡⲓϫⲓⲛϣⲉ',
	'D159B6A5-4AB0-49F8-B581-7EF83294E373',
	'بَرَكَةٌ لِلْوَدَاعِ',
	'FB3AD0A6-0216-452F-99AF-0D3DE3CE3E99',
	'A Blessing at Parting',
	'F0056F71-E002-494B-AF1F-02679F7DC719',
	'Ein Segen zum Abschied'
);

export const sectionABlessingAtParting = registerNode<Basenode>({
	id: '616BF531-BCB9-4765-ADEE-A93431687461',
	users: [],
	type: NodeType.Section,
	value: textABlessingAtParting.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAnotherBlessingAtParting = await makeMultilingualTextWithId(
	'631E9A9B-E63E-46A9-9510-4289C66E752A',
	'DC776E3C-D1B2-447B-9B60-491FD3F69469',
	'Ἄλλη Εὐλογία εἰς Ἀποχαιρετισμόν',
	'D05C216E-5123-4F04-93A3-5762A6A32E92',
	'Ⲕⲉⲥⲙⲟⲩ ⲉⲑⲃⲉ ⲡⲓϫⲓⲛϣⲉ',
	'DED00D48-4C44-48E9-A059-560867992613',
	'بَرَكَةٌ أُخْرَى لِلْوَدَاعِ',
	'C8067EDD-8AB9-4BBB-B924-9F5A89E54BD7',
	'Another Blessing at Parting',
	'4E99A279-38CF-4038-AC5A-AF7A236B0487',
	'Ein weiterer Segen zum Abschied'
);

export const sectionAnotherBlessingAtParting = registerNode<Basenode>({
	id: 'DBC113DF-730A-4CB0-A7CE-436F005C5E4F',
	users: [],
	type: NodeType.Section,
	value: textAnotherBlessingAtParting.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheVeilingOfTheHolyOfHolies = await makeMultilingualTextWithId(
	'CF66634D-4370-4F49-9E2C-09797B1F1BA3',
	'2285D40D-50A1-4196-90C8-C9724BBBDA42',
	'Ἡ Κάλυψις τῶν Ἁγίων τῶν Ἁγίων',
	'A3E76CC4-39C7-4C8D-B0D5-2A69506B437E',
	'Ⲡⲓϩⲱⲃⲥ ⲛ̀ⲧⲉ ⲡⲓⲙⲁ ⲉⲑⲟⲩⲁⲃ ⲛ̀ⲧⲉ ⲛⲓⲉⲑⲟⲩⲁⲃ',
	'C4E577DA-109A-4EB7-8503-341E9DE75CA2',
	'تَغْطِيَةُ قُدْسِ الأَقْدَاسِ',
	'D4119F58-C3C7-4A4B-B0A0-5F69CDF41CF2',
	'The Veiling of the Holy of Holies',
	'6CB51155-623F-4535-9736-0B96BC24B179',
	'Die Verhüllung des Allerheiligsten'
);

export const sectionTheVeilingOfTheHolyOfHolies = registerNode<Basenode>({
	id: '6028811F-56AB-4AF2-80F5-4CEF22517610',
	users: [],
	type: NodeType.Section,
	value: textTheVeilingOfTheHolyOfHolies.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheDistributionOfTheBlessedBread = await makeMultilingualTextWithId(
	'CEE98AB1-C0A3-4C6A-A58B-F300A412F163',
	'8F66DF85-4208-4BFD-9D4B-FD42730B7A7A',
	'Ἡ Διανομὴ τοῦ Εὐλογημένου Ἄρτου',
	'01253341-1CA6-4D9B-BB80-4C73576B959E',
	'Ⲡⲓⲫⲱϣ ⲛ̀ⲧⲉ ⲡⲓⲱⲓⲕ ⲉⲧⲥ̀ⲙⲁⲣⲱⲟⲩⲧ',
	'4B0DC10B-F2C4-43A7-9B1A-3D238E325E4A',
	'تَوْزِيعُ الْقُرْبَانِ',
	'2B75A906-4EBC-427B-A9C1-CF099B97CD7D',
	'The Distribution of the Blessed Bread',
	'E0A7FE2F-FA7F-4F41-9924-753FF7E03F89',
	'Die Austeilung des gesegneten Brotes'
);

export const sectionTheDistributionOfTheBlessedBread = registerNode<Basenode>({
	id: '77E852CA-6CB3-4DEB-90ED-7BE798B4FBA9',
	users: [],
	type: NodeType.Section,
	value: textTheDistributionOfTheBlessedBread.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheDistributionOfTheMysteries, [
	[
		sectionAPrayerBeforeReceivingTheBodyAndTheBlood,
		sectionASecondPrayerBeforeReceivingTheBodyAndTheBlood,
		sectionAThirdPrayerBeforeReceivingTheBodyAndTheBlood,
		sectionAFourthPrayerBeforeReceivingTheBodyAndTheBlood
	],
	[sectionTheDistributionOfTheBodyAndTheBlood],
	[
		sectionAPrayerAfterReceivingTheBodyAndTheBlood,
		sectionASecondPrayerAfterReceivingTheBodyAndTheBlood,
		sectionAThirdPrayerAfterReceivingTheBodyAndTheBlood
	],
	[sectionTheCleaningOfTheHolyVessels],
	[sectionThePsalm150ForTheOrdinaryDays],
	[sectionTheHymnBlessedAreYouIndeed],
	[sectionTheHymnTheBreadOfLife],
	[sectionTheHymnBlessedBeTheFatherAndTheSonAndTheHolySpirit],
	[sectionTheHymnMyStrengthAndMyPraise],
	[sectionThePrayerOfThanksgivingAfterTheDistributionOfTheBodyAndTheBloodOnMaundyThursday],
	[sectionThePrayerOfThanksgivingAfterTheDistributionOfTheBodyAndTheBlood],
	[sectionThePrayerOfSubmissionAfterTheDistributionOfTheBodyAndTheBloodAndBeforeTheLayingOnOfHands],
	[sectionTheDismissal],
	[
		sectionTheConcludingHymnForTheOrdinaryDaysFromThe11thOfPaoniToThe9thOfPaopi,
		sectionTheConcludingHymnForTheOrdinaryDaysFromThe10thOfPaopiToThe10thOfTobi,
		sectionTheConcludingHymnForTheOrdinaryDaysFromThe11thOfTobiToThe10thOfPaoni,
		sectionTheConcludingHymnForTheOrdinaryDaysOfTheWholeYear,
		sectionTheShortBlessingForTheOrdinaryDays
	],
	[sectionTheLordsPrayerWithTheConcludingDoxology],
	[sectionABlessingAtParting],
	[sectionAnotherBlessingAtParting],
	[sectionTheVeilingOfTheHolyOfHolies],
	[sectionTheDistributionOfTheBlessedBread]
]);
