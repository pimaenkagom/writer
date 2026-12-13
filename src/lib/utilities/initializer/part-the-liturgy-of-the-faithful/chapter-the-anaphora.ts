import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheAnaphora = await makeMultilingualTextWithId(
	'48DF6057-7637-4270-9F68-D43DF30AFE58',
	'B7B9AA73-CA9B-4F2E-B53B-A27665562BB2',
	'Ἡ Ἀναφορά',
	'4471D6AE-18F6-4957-9D6B-7699A3F9BBC2',
	'Ϯⲁⲛⲁⲫⲟⲣⲁ',
	'C55AB494-0859-474D-9571-890303B92C03',
	'اَلْأَنَافُورَا',
	'20293044-6B73-402C-822F-18F3F40834B4',
	'The Anaphora',
	'96271433-5527-4830-9BC7-7017A1C5634E',
	'Das Hochgebet'
);

export const chapterTheAnaphora = registerNode<Basenode>({
	id: '681220C0-4848-4288-9142-F183BAF1CE15',
	users: [],
	type: NodeType.Chapter,
	value: textTheAnaphora.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheAnaphoraSection = await makeMultilingualTextWithId(
	'48CF1B7B-99F1-4F7F-81D2-3342D0EA2D96',
	'B1CF16DF-E5E0-4EFF-80D2-455242A686E7',
	'Ἡ Ἀναφορά',
	'B36FE7EF-AB8A-442C-B7E5-71BE93151CEB',
	'Ϯⲁⲛⲁⲫⲟⲣⲁ',
	'9AEB41A0-4588-42C9-A01B-E37D34AC529F',
	'اَلْأَنَافُورَا',
	'3C4A1140-DCA5-4CAA-A04D-E6C9F0D45DA3',
	'The Anaphora',
	'05F49A6B-A918-457A-818E-71165AB23575',
	'Die Anaphora'
);

export const sectionTheAnaphora = registerNode<Basenode>({
	id: 'F76C8477-C0FA-471A-A166-522ABF35EE9A',
	users: [],
	type: NodeType.Section,
	value: textTheAnaphoraSection.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAnAspasmosWatosForTheOrdinaryDays = await makeMultilingualTextWithId(
	'37C5FA3C-0B0A-4AD7-BEF8-7810842C0D32',
	'A7F9E452-800C-4E2B-814E-C2C56B123606',
	'Ἀσπασμὸς Βάτος διὰ τὰς κοινὰς ἡμέρας',
	'843B3995-8154-45C3-A785-B58264614004',
	'Ⲟⲩⲁⲥⲡⲁⲥⲙⲟⲥ ⲃⲁⲧⲟⲥ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ',
	'47886FD8-B671-4A42-B2BD-BAD32AFCAA62',
	'أَسْبَاسْمُوسْ وَاطُسْ لِلْأَيَّامِ السَّنَوِيَّةِ',
	'B4482BF3-0395-4945-A8FC-F583F6BA12A1',
	'An Aspasmos Watos for the Ordinary Days',
	'4F888B16-0882-4A5B-BC6A-1F0F15F970EB',
	'Ein Aspasmos Watos an gewöhnlichen Tagen'
);

export const sectionAnAspasmosWatosForTheOrdinaryDays = registerNode<Basenode>({
	id: '01933292-9F6E-4BB1-9D36-5FB44C74A253',
	users: [],
	type: NodeType.Section,
	value: textAnAspasmosWatosForTheOrdinaryDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textASecondAspasmosWatosForTheOrdinaryDays = await makeMultilingualTextWithId(
	'2ADEF37E-6B6E-4326-B185-C7FBB9D19667',
	'20C7C9FA-F156-47FF-A4D3-C852E22F2420',
	'Δεύτερος Ἀσπασμὸς Βάτος διὰ τὰς κοινὰς ἡμέρας',
	'63D96F5A-BD81-4F50-B91F-A16480C1DBB2',
	'Ⲡⲓⲙⲁϩⲥ̀ⲛⲟⲩϯ ⲛ̀ⲁⲥⲡⲁⲥⲙⲟⲥ ⲃⲁⲧⲟⲥ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ',
	'2FEA01CE-01E2-416B-A057-74CD468CA482',
	'أَسْبَاسْمُوسْ وَاطُسْ ثَانِي لِلْأَيَّامِ السَّنَوِيَّةِ',
	'E4E66F89-D655-4E55-B901-F4C9C99FD1AC',
	'A Second Aspasmos Watos for the Ordinary Days',
	'E2F54626-83B1-41B4-B6CE-05E04F607B9B',
	'Ein zweiter Aspasmos Watos an gewöhnlichen Tagen'
);

export const sectionASecondAspasmosWatosForTheOrdinaryDays = registerNode<Basenode>({
	id: 'EBA4EB85-36E8-45B9-B80A-2231AEA18238',
	users: [],
	type: NodeType.Section,
	value: textASecondAspasmosWatosForTheOrdinaryDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAThirdAspasmosWatosForTheOrdinaryDays = await makeMultilingualTextWithId(
	'D3BA0C1A-BAA6-4616-9535-2E80E532F637',
	'8BBFBECE-6FC8-4541-BD6D-633E6619B9C7',
	'Τρίτος Ἀσπασμὸς Βάτος διὰ τὰς κοινὰς ἡμέρας',
	'406BF128-2CFC-4C5A-A46D-B3BF8B285BDB',
	'Ⲡⲓⲙⲁϩϣⲟⲙⲧ ⲛ̀ⲁⲥⲡⲁⲥⲙⲟⲥ ⲃⲁⲧⲟⲥ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ',
	'845001A1-3560-4C56-854D-8B0B0DD3E662',
	'أَسْبَاسْمُوسْ وَاطُسْ ثَالِثْ لِلْأَيَّامِ السَّنَوِيَّةِ',
	'E855F4D0-8C22-496D-89EE-4A59196CDF77',
	'A Third Aspasmos Watos for the Ordinary Days',
	'C78065C4-6CDA-48BC-86C0-7A2C05D64E9D',
	'Ein dritter Aspasmos Watos an gewöhnlichen Tagen'
);

export const sectionAThirdAspasmosWatosForTheOrdinaryDays = registerNode<Basenode>({
	id: '6CA0CCA4-7831-41D8-9AF2-9CAA8195DB8C',
	users: [],
	type: NodeType.Section,
	value: textAThirdAspasmosWatosForTheOrdinaryDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAFourthAspasmosWatosForTheOrdinaryDays = await makeMultilingualTextWithId(
	'8540AD14-10C7-42C6-ACAA-4AD68F15D190',
	'738D0BB5-177F-4A4D-A7E5-40A0D4529FBD',
	'Τέταρτος Ἀσπασμὸς Βάτος διὰ τὰς κοινὰς ἡμέρας',
	'6835667B-9CA0-41D9-9F05-98810C4F1866',
	'Ⲡⲓⲙⲁϩϥⲧⲟⲟⲩ ⲛ̀ⲁⲥⲡⲁⲥⲙⲟⲥ ⲃⲁⲧⲟⲥ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ',
	'1F88EDA2-6924-4148-A731-88C93FFC81F8',
	'أَسْبَاسْمُوسْ وَاطُسْ رَابِعْ لِلْأَيَّامِ السَّنَوِيَّةِ',
	'E00F003A-9CF1-4688-ABD5-2C055F4AB6CA',
	'A Fourth Aspasmos Watos for the Ordinary Days',
	'FB548CBE-5936-4056-9EA0-E6417A86B107',
	'Ein vierter Aspasmos Watos an gewöhnlichen Tagen'
);

export const sectionAFourthAspasmosWatosForTheOrdinaryDays = registerNode<Basenode>({
	id: '236B070B-53B5-47BE-B391-394C6DEFBB9D',
	users: [],
	type: NodeType.Section,
	value: textAFourthAspasmosWatosForTheOrdinaryDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAFifthAspasmosWatosForTheOrdinaryDays = await makeMultilingualTextWithId(
	'C98CA373-E270-4B18-BF8D-269E9B658982',
	'B17A61D8-0714-46A9-AFD6-47C61160B973',
	'Πέμπτος Ἀσπασμὸς Βάτος διὰ τὰς κοινὰς ἡμέρας',
	'46CBA503-1988-459D-9B8F-9D9A4C6D5FA7',
	'Ⲡⲓⲙⲁϩϯⲟⲩ ⲛ̀ⲁⲥⲡⲁⲥⲙⲟⲥ ⲃⲁⲧⲟⲥ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ',
	'9BAAC4A1-7512-4BAE-B9D0-2863F6578DC7',
	'أَسْبَاسْمُوسْ وَاطُسْ خَامِسْ لِلْأَيَّامِ السَّنَوِيَّةِ',
	'FA4CB70D-3751-4CEE-8A6C-914DE87B74C2',
	'A Fifth Aspasmos Watos for the Ordinary Days',
	'BF97C8C4-387C-47A2-A5F6-2A5BB41A44CD',
	'Ein fünfter Aspasmos Watos an gewöhnlichen Tagen'
);

export const sectionAFifthAspasmosWatosForTheOrdinaryDays = registerNode<Basenode>({
	id: '96381733-7473-494A-9F61-39B777E85055',
	users: [],
	type: NodeType.Section,
	value: textAFifthAspasmosWatosForTheOrdinaryDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textASixthAspasmosWatosForTheOrdinaryDays = await makeMultilingualTextWithId(
	'1BB952B1-883E-44E6-B8F9-9C16CD90A23B',
	'DE2EA3D4-A6ED-4AA3-A426-355FAF3AAAF5',
	'Ἕκτος Ἀσπασμὸς Βάτος διὰ τὰς κοινὰς ἡμέρας',
	'5603A2C8-2BC0-430B-A179-1A3757DF17C1',
	'Ⲡⲓⲙⲁϩⲥⲟⲟⲩ ⲛ̀ⲁⲥⲡⲁⲥⲙⲟⲥ ⲃⲁⲧⲟⲥ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ',
	'285554E5-C049-44BD-83A9-DE63DBFF8D2B',
	'أَسْبَاسْمُوسْ وَاطُسْ سَادِسْ لِلْأَيَّامِ السَّنَوِيَّةِ',
	'02F3A349-D76F-4EB8-82FC-A31E90A26913',
	'A Sixth Aspasmos Watos for the Ordinary Days',
	'C967D884-C50F-4A06-A796-DEA84D239916',
	'Ein sechster Aspasmos Watos an gewöhnlichen Tagen'
);

export const sectionASixthAspasmosWatosForTheOrdinaryDays = registerNode<Basenode>({
	id: 'A99663F7-3161-4F55-A66B-508E50E81946',
	users: [],
	type: NodeType.Section,
	value: textASixthAspasmosWatosForTheOrdinaryDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textASeventhAspasmosWatosForTheOrdinaryDays = await makeMultilingualTextWithId(
	'EE739B6F-4D5F-486F-A2E8-1DDE128E7AF7',
	'FE8CE5CF-6EE0-48CE-9CB3-2B98F3232BD8',
	'Ἕβδομος Ἀσπασμὸς Βάτος διὰ τὰς κοινὰς ἡμέρας',
	'45B27D9A-5FB3-4A5D-896F-395A3048A546',
	'Ⲡⲓⲙⲁϩϣⲁϣϥ ⲛ̀ⲁⲥⲡⲁⲥⲙⲟⲥ ⲃⲁⲧⲟⲥ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ',
	'A593A435-68E1-4D52-A1C7-560060219C51',
	'أَسْبَاسْمُوسْ وَاطُسْ سَابِعْ لِلْأَيَّامِ السَّنَوِيَّةِ',
	'B6C234F8-AD56-4ECC-8D44-86F63717896E',
	'A Seventh Aspasmos Watos for the Ordinary Days',
	'D6B4A2A4-0A8D-4DC8-AE57-A269611DAB9A',
	'Ein siebter Aspasmos Watos an gewöhnlichen Tagen'
);

export const sectionASeventhAspasmosWatosForTheOrdinaryDays = registerNode<Basenode>({
	id: '03B4D091-10A9-4E44-A041-90B15BD51405',
	users: [],
	type: NodeType.Section,
	value: textASeventhAspasmosWatosForTheOrdinaryDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAnEighthAspasmosWatosForTheOrdinaryDaysFromTheLiturgyAccordingToGregory =
	await makeMultilingualTextWithId(
		'F201D10A-39D1-4F2C-BA10-9FCA02481068',
		'9685C54F-753D-4E6B-A2B0-0E6F77E0EA63',
		'Ὄγδοος Ἀσπασμὸς Βάτος διὰ τὰς κοινὰς ἡμέρας ἐκ τῆς Λειτουργίας κατὰ Γρηγόριον',
		'1266E65B-014A-4790-A26F-4B1D83EF1355',
		'Ⲡⲓⲙⲁϩϣⲙⲏⲛ ⲛ̀ⲁⲥⲡⲁⲥⲙⲟⲥ ⲃⲁⲧⲟⲥ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ ⲉ̀ⲃⲟⲗ ϧⲉⲛ Ϯⲗⲓⲧⲟⲩⲣⲅⲓⲁ ⲕⲁⲧⲁ Ⲅⲣⲏⲅⲟⲣⲓⲟⲥ',
		'6D80C1CB-7D0F-4F0C-8E6D-F132402E336C',
		'أَسْبَاسْمُوسْ وَاطُسْ ثَامِنْ لِلْأَيَّامِ السَّنَوِيَّةِ مِنَ الْقُدَّاسِ الْغْرِيغُورِيِّ',
		'140D6EC9-E0A7-44FD-94BB-C5F1009560C9',
		'An Eighth Aspasmos Watos for the Ordinary Days from the Liturgy according to Gregory',
		'A2C9AC65-F014-4682-AAC1-1279633C4292',
		'Ein achter Aspasmos Watos an gewöhnlichen Tagen aus der Liturgie nach Gregorius'
	);

export const sectionAnEighthAspasmosWatosForTheOrdinaryDaysFromTheLiturgyAccordingToGregory =
	registerNode<Basenode>({
		id: 'E147C3F4-A56C-4593-AE93-01C3C84EFD24',
		users: [],
		type: NodeType.Section,
		value: textAnEighthAspasmosWatosForTheOrdinaryDaysFromTheLiturgyAccordingToGregory.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

setChildren(chapterTheAnaphora, [
	[sectionTheAnaphora],
	[
		sectionAnAspasmosWatosForTheOrdinaryDays,
		sectionASecondAspasmosWatosForTheOrdinaryDays,
		sectionAThirdAspasmosWatosForTheOrdinaryDays,
		sectionAFourthAspasmosWatosForTheOrdinaryDays,
		sectionAFifthAspasmosWatosForTheOrdinaryDays,
		sectionASixthAspasmosWatosForTheOrdinaryDays,
		sectionASeventhAspasmosWatosForTheOrdinaryDays,
		sectionAnEighthAspasmosWatosForTheOrdinaryDaysFromTheLiturgyAccordingToGregory
	]
]);
