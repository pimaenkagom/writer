import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import {
	makeMultilingualTextWithId,
	makeMultilingualTextWithIdWithoutGreek,
	setChildren
} from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheCallToPrayer } from '$lib/utilities/initializer/shared/section-the-call-to-prayer';
import { sectionTheWashingOfTheHands } from '$lib/utilities/initializer/shared/section-the-washing-of-the-hands';

export const textTheOfferingOfTheLamb = await makeMultilingualTextWithId(
	'B7DA0AD1-3E81-45A0-94D4-5921F1C9BEDF',
	'3F45C09A-E105-4CF2-8DF7-AD2CE468FCF8',
	'Ἡ Πρόθεσις τοῦ Ἀμνοῦ',
	'DB083384-5FF1-4850-9937-724814DD6C91',
	'Ϯⲡⲣⲟⲑⲉⲥⲓⲥ ⲛ̀ⲧⲉ ⲡⲓϩⲓⲏⲃ',
	'E2E0B846-648E-4820-9A77-BD85C127A30C',
	'تَقْدِيمُ الْحَمَلِ',
	'C5B935A5-54B4-4933-A4E2-8DEF9ECF1A13',
	'The Offering of the Lamb',
	'14728418-90C6-4EA8-920A-58878FFD2269',
	'Die Darbringung des Lammes'
);

textTheOfferingOfTheLamb.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheOfferingOfTheLamb.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheOfferingOfTheLamb.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheOfferingOfTheLamb.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheOfferingOfTheLamb.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheOfferingOfTheLamb = registerNode<Basenode>({
	id: '375F2ABE-D728-4F1F-A64C-46821A40D3DB',
	users: [],
	type: NodeType.Chapter,
	value: textTheOfferingOfTheLamb.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheSelectionOfTheLamb = await makeMultilingualTextWithId(
	'604EC490-67C5-42CF-8F89-A2B97F364ADF',
	'3FBF1581-AB01-4C51-BE08-23163DB20E28',
	'Ἡ Ἐκλογὴ τοῦ Ἀμνοῦ',
	'323C4FF2-7797-45C0-9277-B2BE2BA6CD80',
	'Ⲡⲓⲥⲱⲧⲡ ⲛ̀ⲧⲉ ⲡⲓϩⲓⲏⲃ',
	'B8459138-BA19-4E14-A57A-D6D7E46479AD',
	'اِخْتِيَارُ الْحَمَلِ',
	'CA91A0E1-7734-4678-91DA-82475249C976',
	'The Selection of the Lamb',
	'36660056-BDB9-4C9E-BCAF-25E2D135A034',
	'Die Auswahl des Lammes'
);

export const sectionTheSelectionOfTheLamb = registerNode<Basenode>({
	id: 'E036D876-BB47-4B96-B148-7003EFE96532',
	users: [],
	type: NodeType.Section,
	value: textTheSelectionOfTheLamb.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnForTheSelectionOfTheLambOnTheOrdinaryAndJoyfulDays =
	await makeMultilingualTextWithId(
		'B2606DB6-1D88-42E9-8EFA-3F277B12C41C',
		'C1A56C7C-0CAD-425C-88FC-2F025ADE0012',
		'Ὁ Ὕμνος τῆς Ἐκλογῆς τοῦ Ἀμνοῦ κατὰ τὰς κοινὰς καὶ χαρμοσύνους ἡμέρας',
		'C3E370FD-1B13-4D6C-A08A-68CFA5F77B07',
		'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲧⲡ ⲛ̀ⲧⲉ ⲡⲓϩⲓⲏⲃ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ ⲛⲉⲙ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲧⲉ ⲡⲓⲣⲁϣⲓ',
		'FCD438C3-708B-4810-A3C9-2FC9FAC7C897',
		'لَحْنُ اِخْتِيَارِ الْحَمَلِ فِي الْأَيَّامِ السَّنَوِيَّةِ وَأَيَّامِ الْفَرَحِ',
		'F300B2F8-F947-4AF2-A952-72F2571741CC',
		'The Hymn for the Selection of the Lamb on the Ordinary and Joyful Days',
		'D229D083-CCFA-41AD-8DAB-B7963851A476',
		'Das Lied zur Auswahl des Lammes an gewöhnlichen und freudigen Tagen'
	);

textTheHymnForTheSelectionOfTheLambOnTheOrdinaryAndJoyfulDays.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnForTheSelectionOfTheLambOnTheOrdinaryAndJoyfulDays.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnForTheSelectionOfTheLambOnTheOrdinaryAndJoyfulDays.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnForTheSelectionOfTheLambOnTheOrdinaryAndJoyfulDays.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnForTheSelectionOfTheLambOnTheOrdinaryAndJoyfulDays.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnForTheSelectionOfTheLambOnTheOrdinaryAndJoyfulDays =
	registerNode<Basenode>({
		id: 'F58C9D4D-0E07-4DF2-976D-E79C431FA473',
		users: [],
		type: NodeType.Section,
		value: textTheHymnForTheSelectionOfTheLambOnTheOrdinaryAndJoyfulDays.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnForTheSelectionOfTheLambDuringAFast = await makeMultilingualTextWithId(
	'FAC19393-B827-4F5A-8A72-161983C37361',
	'86E006B6-079C-477C-B759-A529D053313C',
	'Ὁ Ὕμνος τῆς Ἐκλογῆς τοῦ Ἀμνοῦ ἐν καιρῷ νηστείας',
	'6CC534BF-04BD-4C59-A0EC-BDD74C33BE21',
	'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓⲥⲱⲧⲡ ⲛ̀ⲧⲉ ⲡⲓϩⲓⲏⲃ ϧⲉⲛ ⲟⲩⲛⲏⲥⲧⲓⲁ',
	'61BD4C3E-4528-4AFD-9152-56F1DFEA75FF',
	'لَحْنُ اِخْتِيَارِ الْحَمَلِ فِي زَمَنِ صَوْمٍ',
	'790D3BE4-D0D4-4888-8439-6CEBA1DEFFA7',
	'The Hymn for the Selection of the Lamb during a Fast',
	'7E33B361-0F80-4A76-B17C-9F78801B9502',
	'Das Lied zur Auswahl des Lammes während einer Fastenzeit'
);

export const sectionTheHymnForTheSelectionOfTheLambDuringAFast = registerNode<Basenode>({
	id: 'E328DE13-C4FB-402E-A684-52307B23F795',
	users: [],
	type: NodeType.Section,
	value: textTheHymnForTheSelectionOfTheLambDuringAFast.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheProcessionOfTheLamb = await makeMultilingualTextWithId(
	'8E4F71BD-6DE5-4196-97E3-FB83EB52E917',
	'5367FF9B-7BBB-4459-B188-C778B07BEBB0',
	'Ἡ Περιφορὰ τοῦ Ἀμνοῦ',
	'833B7096-B214-4987-AB79-E3099CA682E1',
	'Ⲡⲓⲕⲱϯ ⲛ̀ⲧⲉ ⲡⲓϩⲓⲏⲃ',
	'C7A00419-2532-4227-B1A3-869FB90C12E7',
	'دَوْرَةُ الْحَمَلِ',
	'6B431BC2-B46D-4CAE-9304-C1FB3A4023E6',
	'The Procession of the Lamb',
	'4A33E741-F809-4F87-AC3B-72BFA7C33B3A',
	'Der Lammumgang'
);

export const sectionTheProcessionOfTheLamb = registerNode<Basenode>({
	id: '977451C5-4400-404B-BB96-B67DF4257830',
	users: [],
	type: NodeType.Section,
	value: textTheProcessionOfTheLamb.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePsalmDuringTheProcessionOfTheLambOnTheOrdinaryAndJoyfulDays =
	await makeMultilingualTextWithId(
		'BEEEF526-0CA1-44BC-B9E1-80585972AC14',
		'880D13A2-7CD1-45D1-B000-1C23533116F0',
		'Ὁ Ψαλμὸς κατὰ τὴν Περιφορὰν τοῦ Ἀμνοῦ διὰ τὰς κοινὰς καὶ χαρμοσύνους ἡμέρας',
		'CD53BCC5-83BF-41FA-B29C-F2F4B6A961DA',
		'Ⲡⲓⲯⲁⲗⲙⲟⲥ ⲕⲁⲧⲁ ⲡⲓⲕⲱϯ ⲛ̀ⲧⲉ ⲡⲓϩⲓⲏⲃ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ ⲛⲉⲙ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲧⲉ ⲡⲓⲣⲁϣⲓ',
		'AABE133E-9C05-47CF-A911-E2F4F72A4776',
		'الْمَزْمُورُ أَثْنَاءَ دَوْرَةِ الْحَمَلِ فِي الْأَيَّامِ السَّنَوِيَّةِ وَأَيَّامِ الْفَرَحِ',
		'E7D002A7-7F36-4B4D-BD33-61CAE584F2E6',
		'The Psalm during the Procession of the Lamb on the Ordinary and Joyful Days',
		'95049B1E-08F9-4CDA-B83B-9EFC1550054E',
		'Der Psalm während des Lammumgangs an gewöhnlichen und freudigen Tagen'
	);

textThePsalmDuringTheProcessionOfTheLambOnTheOrdinaryAndJoyfulDays.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnTheOrdinaryAndJoyfulDays.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnTheOrdinaryAndJoyfulDays.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnTheOrdinaryAndJoyfulDays.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnTheOrdinaryAndJoyfulDays.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionThePsalmDuringTheProcessionOfTheLambOnTheOrdinaryAndJoyfulDays =
	registerNode<Basenode>({
		id: '3C46F54E-E8E6-40D7-90A4-16F805078561',
		users: [],
		type: NodeType.Section,
		value: textThePsalmDuringTheProcessionOfTheLambOnTheOrdinaryAndJoyfulDays.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textThePsalmDuringTheProcessionOfTheLambOnFastingDays =
	await makeMultilingualTextWithId(
		'E9C7D96C-CAD1-411D-8162-57730D3357C0',
		'A6BDF374-3126-42C5-AA83-BF68CEE38F9A',
		'Ὁ Ψαλμὸς κατὰ τὴν Περιφορὰν τοῦ Ἀμνοῦ ἐν ἡμέραις νηστείας',
		'D471FD09-F04C-420D-B5C0-71F0E4665E86',
		'Ⲡⲓⲯⲁⲗⲙⲟⲥ ⲕⲁⲧⲁ ⲡⲓⲕⲱϯ ⲛ̀ⲧⲉ ⲡⲓϩⲓⲏⲃ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲧⲉ ϯⲛⲏⲥⲧⲓⲁ',
		'A9F297B9-08B9-4F2F-B764-8D4BDCFD72D4',
		'الْمَزْمُورُ أَثْنَاءَ دَوْرَةِ الْحَمَلِ فِي أَيَّامِ الصَّوْمِ',
		'03178870-5B35-40ED-9E85-EA2AF5730542',
		'The Psalm during the Procession of the Lamb on Fasting Days',
		'2D57F4A0-05E4-4F9F-ADB8-508100B41A5B',
		'Der Psalm während des Lammumgangs an Fastentagen'
	);

textThePsalmDuringTheProcessionOfTheLambOnFastingDays.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnFastingDays.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnFastingDays.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnFastingDays.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnFastingDays.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionThePsalmDuringTheProcessionOfTheLambOnFastingDays = registerNode<Basenode>({
	id: '58C45D94-1403-44FD-8A4D-E981EA473F88',
	users: [],
	type: NodeType.Section,
	value: textThePsalmDuringTheProcessionOfTheLambOnFastingDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast =
	await makeMultilingualTextWithId(
		'A37629C0-638F-4991-B469-35F6F9E9020C',
		'47A0934C-8041-42EC-96F4-1A8CB7C4A7FE',
		'Ὁ Ψαλμὸς κατὰ τὴν Περιφορὰν τοῦ Ἀμνοῦ ἐν ταῖς καθημεριναῖς ἡμέραις τῆς Νηστείας τοῦ Ἰωνᾶ καὶ τῆς Μεγάλης Τεσσαρακοστῆς',
		'D58DC0C1-78A4-4E2E-9117-ECF98E135741',
		'Ⲡⲓⲯⲁⲗⲙⲟⲥ ⲕⲁⲧⲁ ⲡⲓⲕⲱϯ ⲛ̀ⲧⲉ ⲡⲓϩⲓⲏⲃ ϧⲉⲛ ⲛⲓⲉϩⲟⲟⲩ ⲙ̀ⲡⲓϩⲱⲃ ⲛ̀ⲧⲉ ϯⲛⲏⲥⲧⲓⲁ ⲛ̀ⲧⲉ Ⲓⲱⲛⲁ ⲛⲉⲙ ϯⲛⲓϣϯ ⲛ̀ⲛⲏⲥⲧⲓⲁ',
		'703E63C9-4DE5-4142-B9B4-1BD518C1D029',
		'الْمَزْمُورُ أَثْنَاءَ دَوْرَةِ الْحَمَلِ فِي أَيَّامِ الْأُسْبُوعِ مِنْ صَوْمِ يُونَانَ وَالصَّوْمِ الْكَبِيرِ',
		'07A2506A-340C-49FA-AD58-3B4268B315C5',
		'The Psalm during the Procession of the Lamb on the Weekdays of the Fast of Jonah and the Great Fast',
		'556D04BF-E48D-47D8-8E1C-758E783F3FCD',
		'Der Psalm während des Lammumgangs an den Werktagen des Jona- und großen Fastens'
	);

textThePsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionThePsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast =
	registerNode<Basenode>({
		id: '0679478D-6679-48F2-A9A0-5D5433F297B1',
		users: [],
		type: NodeType.Section,
		value: textThePsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textAnotherPsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast =
	await makeMultilingualTextWithId(
		'EB82CA9D-1CA6-4322-B346-02989F1003C8',
		'FF07EF24-0FD4-48BC-8B99-4A6757A8137A',
		'Ἄλλος Ψαλμὸς κατὰ τὴν Περιφορὰν τοῦ Ἀμνοῦ ἐν ταῖς καθημεριναῖς ἡμέραις τῆς Νηστείας τοῦ Ἰωνᾶ καὶ τῆς Μεγάλης Τεσσαρακοστῆς',
		'0FD48A45-009F-4D52-8D67-A7D7E3E0C3B6',
		'Ⲕⲉⲯⲁⲗⲙⲟⲥ ⲕⲁⲧⲁ ⲡⲓⲕⲱϯ ⲛ̀ⲧⲉ ⲡⲓϩⲓⲏⲃ ϧⲉⲛ ⲛⲓⲉϩⲟⲟⲩ ⲙ̀ⲡⲓϩⲱⲃ ⲛ̀ⲧⲉ ϯⲛⲏⲥⲧⲓⲁ ⲛ̀ⲧⲉ Ⲓⲱⲛⲁ ⲛⲉⲙ ϯⲛⲓϣϯ ⲛ̀ⲛⲏⲥⲧⲓⲁ',
		'0A79CDE3-9CBA-4EC1-AEC5-AA0A19176FA6',
		'مَزْمُورٌ آخَرُ أَثْنَاءَ دَوْرَةِ الْحَمَلِ فِي أَيَّامِ الْأُسْبُوعِ مِنْ صَوْمِ يُونَانَ وَالصَّوْمِ الْكَبِيرِ',
		'B2F5A99E-51A0-4A27-8DD3-45230D03BBC9',
		'Another Psalm during the Procession of the Lamb on the Weekdays of the Fast of Jonah and the Great Fast',
		'254ADBC0-453F-4706-9332-357266AEEA33',
		'Ein anderer Psalm während des Lammumgangs an den Werktagen des Jona- und großen Fastens'
	);

textAnotherPsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textAnotherPsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textAnotherPsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textAnotherPsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textAnotherPsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionAnotherPsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast =
	registerNode<Basenode>({
		id: 'CA325870-297B-4B48-B022-DA17C3060AF2',
		users: [],
		type: NodeType.Section,
		value:
			textAnotherPsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheBlessingOfTheGifts = await makeMultilingualTextWithId(
	'DC5C7FC0-5F5F-4094-B80D-F4C6ABADB224',
	'34927929-1037-4797-8DAD-2013A185241D',
	'Ἡ Εὐλογία τῶν Δώρων',
	'2119011F-45F6-4075-8BA2-2DC127DDAFA1',
	'Ⲡⲓⲥⲙⲟⲩ ⲛ̀ⲧⲉ ⲛⲓⲇⲱⲣⲟⲛ',
	'760F6CDB-6EEC-42EF-9D90-D97DD72601EE',
	'مُبَارَكَةُ الْقَرَابِينِ',
	'B4957F6F-7465-4A21-92E8-6E1BE3293665',
	'The Blessing of the Gifts',
	'226EE747-A563-4C38-AD48-CEE148CA5002',
	'Die Segnung der Gaben'
);

export const sectionTheBlessingOfTheGifts = registerNode<Basenode>({
	id: '59858B6B-C5DD-40B2-892E-EB6B7FD1DFB9',
	users: [],
	type: NodeType.Section,
	value: textTheBlessingOfTheGifts.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerOfThanksgiving = await makeMultilingualTextWithId(
	'1D0E76D3-DFA8-48C5-A352-F8E24F6F6F38',
	'5B6AA2D4-36DB-4E0B-A9B1-C06B568D92E2',
	'Ἡ Εὐχὴ τῆς Εὐχαριστίας',
	'ACB24E54-693E-4F5B-B196-845246D046BB',
	'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ Ⲡⲓϣⲉⲡϩⲙⲟⲧ',
	'8CDB642D-FBB7-4F7A-9D33-446C48DBC497',
	'صَلاَةُ الشُّكْرِ',
	'84E2FA02-BD8B-41A7-AF3B-770DB3C2DCF3',
	'The Prayer of Thanksgiving',
	'4D759C3F-A698-4E06-B44F-869C1E0E8A41',
	'Das Gebet der Danksagung'
);

textThePrayerOfThanksgiving.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePrayerOfThanksgiving.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePrayerOfThanksgiving.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePrayerOfThanksgiving.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePrayerOfThanksgiving.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionThePrayerOfThanksgiving = registerNode<Basenode>({
	id: '8493664C-AF95-4319-BF8D-58835268C63E',
	users: [],
	type: NodeType.Section,
	value: textThePrayerOfThanksgiving.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheVeilingOfTheOfferings = await makeMultilingualTextWithId(
	'D8EFF3B8-5B7A-4B85-8DDF-C4DC17CC59F5',
	'5495CBAB-A79C-43CE-9AA4-7E95BD47B8BD',
	'Ἡ Κάλυψις τῶν Δώρων',
	'8A78BFDC-B297-454B-A99D-9DA39B3447FD',
	'Ⲡⲓϩⲱⲃⲥ ⲛ̀ⲛⲓⲇⲱⲣⲟⲛ',
	'D374902B-C305-4FDF-9812-ECC243B47670',
	'سَتْرُ الْقَرَابِينِ',
	'51FD5BFA-1610-4872-9F47-996232FEA173',
	'The Veiling of the Offerings',
	'306FEC7D-75AE-4DB5-AD33-E420D9D2FD4D',
	'Die Verhüllung der Opfergaben'
);

export const sectionTheVeilingOfTheOfferings = registerNode<Basenode>({
	id: 'AF51E07F-6557-4666-9099-8EFA7ED5DC57',
	users: [],
	type: NodeType.Section,
	value: textTheVeilingOfTheOfferings.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerOfAbsolutionToTheSon = await makeMultilingualTextWithId(
	'D9AD0948-4CD3-4908-AF97-A9BDEC7629D0',
	'395C02B6-65DF-45FC-93BD-20A1E226A5DE',
	'Ἡ Εὐχὴ τῆς Ἀπολύσεως πρὸς τὸν Υἱόν',
	'CD1CFD94-ED12-4FEE-97D8-A9036901F2E3',
	'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ ⲡⲓⲭⲱ ⲉ̀ⲃⲟⲗ ⲉ̀Ⲡ̀ϣⲏⲣⲓ',
	'FDBE058B-8C43-40F9-831E-E18E7C490D5A',
	'صَلاَةُ الْحَلِّ لِلاِبْنِ',
	'DA88F3A1-89FC-4B6A-8CFE-03FE42ED869E',
	'The Prayer of Absolution to the Son',
	'F84312F6-BF75-42A3-84C6-40FC437B28BA',
	'Das Gebet des Losspruches an den Sohn'
);

textThePrayerOfAbsolutionToTheSon.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePrayerOfAbsolutionToTheSon.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePrayerOfAbsolutionToTheSon.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePrayerOfAbsolutionToTheSon.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textThePrayerOfAbsolutionToTheSon.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionThePrayerOfAbsolutionToTheSon = registerNode<Basenode>({
	id: '6194AFF5-889B-4965-93C8-72AB05D71384',
	users: [],
	type: NodeType.Section,
	value: textThePrayerOfAbsolutionToTheSon.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheDescentFromTheHolyOfHolies = await makeMultilingualTextWithId(
	'30563E4B-1332-45D2-AACC-043AB7862D5B',
	'527E5343-C895-458A-8F6A-4BF0D8F4BB44',
	'Ἡ Κατάβασις ἀπὸ τῶν Ἁγίων τῶν Ἁγίων',
	'BBA5E4A1-9330-467A-8D64-7524EB3368DF',
	'Ⲡⲓⲉⲓ ⲉ̀ⲡⲉⲥⲏⲧ ⲉ̀ⲃⲟⲗϩⲁ ⲡⲓⲙⲁ ⲉⲑⲟⲩⲁⲃ ⲛ̀ⲧⲉ ⲛⲓⲉⲑⲟⲩⲁⲃ',
	'DC21DE26-AF99-415C-A072-27E24055CEEE',
	'النُّزُولُ مِنْ قُدْسِ الأَقْدَاسِ',
	'A5B4AB61-96DD-4F6C-AA78-15D85C8D2EDF',
	'The Descent from the Holy of Holies',
	'31B255E8-012A-439A-8DD6-DC34FA70F376',
	'Der Abstieg vom Allerheiligsten'
);

export const sectionTheDescentFromTheHolyOfHolies = registerNode<Basenode>({
	id: 'FD1A7CF2-75FE-4B46-9926-AC5B9D424A54',
	users: [],
	type: NodeType.Section,
	value: textTheDescentFromTheHolyOfHolies.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePsalmBeforeTheProstrationDuringTheFastOfJonahAndTheWeekdaysOfTheGreatFast =
	await makeMultilingualTextWithId(
		'D6788489-B360-49BD-8FE3-75A98353D69F',
		'26348360-AAD4-4DED-97FA-B013729761D4',
		'Ὁ Ψαλμὸς πρὸ τῆς Προσκυνήσεως ἐν τῇ Νηστείᾳ τοῦ Ἰωνᾶ καὶ ἐν ταῖς καθημεριναῖς ἡμέραις τῆς Μεγάλης Τεσσαρακοστῆς',
		'02D1463D-9E1D-41ED-9903-AE6A172CA855',
		'Ⲡⲓⲯⲁⲗⲙⲟⲥ ϧⲁϫⲉⲛ ϯⲙⲉⲧⲁⲛⲟⲓⲁ ϧⲉⲛ ϯⲛⲏⲥⲧⲓⲁ ⲛ̀ⲧⲉ Ⲓⲱⲛⲁ ⲛⲉⲙ ⲛⲓⲉϩⲟⲟⲩ ⲙ̀ⲡⲓϩⲱⲃ ⲛ̀ⲧⲉ ϯⲛⲓϣϯ ⲛ̀ⲛⲏⲥⲧⲓⲁ',
		'4B9CADD5-D35A-41C3-B744-A4C53A32E492',
		'الْمَزْمُورُ قَبْلَ السُّجُودِ فِي صَوْمِ يُونَانَ وَأَيَّامِ الْأُسْبُوعِ مِنَ الصَّوْمِ الْكَبِيرِ',
		'CA827AB7-0338-4C8B-AC58-7FCB6649C49E',
		'The Psalm before the Prostration during the Fast of Jonah and the Weekdays of the Great Fast',
		'AA95D6B3-8FF1-407A-8E7B-7DB1F5EEB0D3',
		'Der Psalm vor der Niederwerfung während des Jonafastens und der Werktage des Großen Fastens'
	);

export const sectionThePsalmBeforeTheProstrationDuringTheFastOfJonahAndTheWeekdaysOfTheGreatFast =
	registerNode<Basenode>({
		id: 'D3F09D6E-B0CD-4527-BC36-F92312F2E423',
		users: [],
		type: NodeType.Section,
		value: textThePsalmBeforeTheProstrationDuringTheFastOfJonahAndTheWeekdaysOfTheGreatFast.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheProstration = await makeMultilingualTextWithId(
	'21210635-20E8-4FC8-82DA-CE04837ABA63',
	'828A2E2D-4979-4855-9E77-93A340D92DCD',
	'Ἡ Προσκύνησις',
	'C6A7E3D1-D71D-4365-B128-232923C301D1',
	'Ϯⲙⲉⲧⲁⲛⲟⲓⲁ',
	'37C7E331-51BD-44FC-881D-4887FB6A0EA5',
	'السُّجُودُ',
	'A566C053-26E0-4133-8311-180E3504BE85',
	'The Prostration',
	'39AA4D73-E46F-4FC2-BB95-83492C79AB94',
	'Die Niederwerfung'
);

export const sectionTheProstration = registerNode<Basenode>({
	id: '830F7B0B-AEEC-4AF2-A232-89C3A2535285',
	users: [],
	type: NodeType.Section,
	value: textTheProstration.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheResponseLordHaveMercy = await makeMultilingualTextWithId(
	'62D5F8F5-80D8-48D3-BE23-001D2E29D6E2',
	'032347BF-AF1A-4435-84A2-2061DCA94FC2',
	'Ἡ Ἀπόκρισις Κύριε, ἐλέησον',
	'264517F5-BE0D-4BE4-9201-DB56DDE8F644',
	'Ϯⲉⲣⲟⲩⲱ ϫⲉ Ⲕⲩⲣⲓⲉ ⲉ̀ⲗⲉⲏ̀ⲥⲟⲛ',
	'448919DB-F4D2-42D1-8638-B17AB10A0E3D',
	'مَرَدُّ يَا رَبُّ ارْحَمْ',
	'B9473E4B-6A16-4ADC-8945-E6C4A5E18D97',
	'The Response Lord, Have Mercy',
	'ED2548EB-7411-45AC-94FF-3A2D0157BA08',
	'Die Erwiderung Herr, erbarme dich'
);

textTheResponseLordHaveMercy.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheResponseLordHaveMercy.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheResponseLordHaveMercy.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheResponseLordHaveMercy.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheResponseLordHaveMercy.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheResponseLordHaveMercy = registerNode<Basenode>({
	id: '07501DF5-0B1E-41F5-906A-8D73185ABD34',
	users: [],
	type: NodeType.Section,
	value: textTheResponseLordHaveMercy.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnAllTheWiseMenOfIsrael = await makeMultilingualTextWithIdWithoutGreek(
	'0447A5C4-4A34-4391-BBF3-0242DB353B84',
	'C1D045B3-9AA1-4C89-AD80-5EE9DEC2092A',
	'Ⲡⲓϫⲱ ϫⲉ Ⲛⲓⲥⲁⲃⲉⲩ ⲧⲏⲣⲟⲩ ⲛ̀ⲧⲉ Ⲡⲓⲥⲣⲁⲏⲗ',
	'3AC14675-B1D8-4601-AFCE-BAA5D6E31458',
	'اللَّحْنُ كُلُّ حُكَمَاءِ إِسْرَائِيلَ',
	'6F54179B-F76C-4912-9589-F621D5226B8C',
	'The Hymn All the Wise Men of Israel',
	'275CCC18-830E-471F-82AD-B7B114D46F01',
	'Das Lied All die Weisen Israels'
);

export const sectionTheHymnAllTheWiseMenOfIsrael = registerNode<Basenode>({
	id: '8F9DFDDB-4361-4B81-B7D7-96D31425060C',
	users: [],
	type: NodeType.Section,
	value: textTheHymnAllTheWiseMenOfIsrael.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheAbsolutionOfTheServants = await makeMultilingualTextWithId(
	'C01023CF-AF64-4DF9-BEAB-3ADF0511857A',
	'E2FBC520-B3FC-4477-85E7-51CE265D642C',
	'Ἡ Ἀπόλυσις τῶν Διακόνων',
	'BE6E1503-BC7A-47DB-ACC4-DD21C7EB0345',
	'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ ⲡⲓⲭⲱ ⲉ̀ⲃⲟⲗ ⲛ̀ⲧⲉ ⲛⲓⲣⲉϥϣⲉⲙϣⲓ',
	'F458A901-F0E9-40AB-AE35-8DFEB1B3A723',
	'صَلاَةُ الْحَلِّ لِلْخُدَّامِ',
	'5104B135-6C10-4DD7-8CAA-84B73892EAEF',
	'The Absolution of the Servants',
	'FDFB4FC7-A226-4C7E-A1A5-F78B0A61C11C',
	'Der Losspruch der Diener'
);

export const sectionTheAbsolutionOfTheServants = registerNode<Basenode>({
	id: '60AA4D01-AB80-42C8-B7AA-258014D34662',
	users: [],
	type: NodeType.Section,
	value: textTheAbsolutionOfTheServants.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheOfferingOfTheLamb, [
	[sectionTheWashingOfTheHands],
	[sectionTheSelectionOfTheLamb],
	[sectionTheHymnForTheSelectionOfTheLambOnTheOrdinaryAndJoyfulDays],
	[sectionTheHymnForTheSelectionOfTheLambDuringAFast],
	[sectionTheProcessionOfTheLamb],
	[sectionThePsalmDuringTheProcessionOfTheLambOnTheOrdinaryAndJoyfulDays],
	[sectionThePsalmDuringTheProcessionOfTheLambOnFastingDays],
	[sectionThePsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast],
	[sectionAnotherPsalmDuringTheProcessionOfTheLambOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast],
	[sectionTheBlessingOfTheGifts],
	[sectionTheCallToPrayer],
	[sectionThePrayerOfThanksgiving],
	[sectionTheVeilingOfTheOfferings],
	[sectionThePrayerOfAbsolutionToTheSon],
	[sectionTheDescentFromTheHolyOfHolies],
	[sectionThePsalmBeforeTheProstrationDuringTheFastOfJonahAndTheWeekdaysOfTheGreatFast],
	[sectionTheProstration],
	[sectionTheResponseLordHaveMercy],
	[sectionTheHymnAllTheWiseMenOfIsrael],
	[sectionTheAbsolutionOfTheServants]
]);
