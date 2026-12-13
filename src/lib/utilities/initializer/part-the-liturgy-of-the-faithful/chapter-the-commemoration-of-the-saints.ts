import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheShortBlessingForTheOrdinaryDays } from '$lib/utilities/initializer/shared/section-the-short-blessing-for-the-ordinary-days';

export const textTheCommemorationOfTheSaints = await makeMultilingualTextWithId(
	'C78013DA-8C0E-4CF8-BE39-870612E2E429',
	'BC486E32-5B4E-426C-BE24-4CA7FB1214A2',
	'Ἡ Μνήμη τῶν Ἁγίων',
	'4FC64A56-B622-4999-AE7C-AFA9245B9645',
	'Ⲡⲓⲉⲣⲫⲙⲉⲩⲓ ⲛ̀ⲧⲉ ⲛⲏ ⲉⲑⲟⲩⲁⲃ',
	'15BE6169-3984-4D4A-848D-F801E8D6AF2E',
	'تَذْكَارُ الْقِدِّيسِينَ',
	'BF5861B3-D0E6-4583-9DF5-16D05FFD0450',
	'The Commemoration of the Saints',
	'EA656F10-48B6-4023-A955-A4A315A4C672',
	'Das Gedächtnis der Heiligen'
);

export const chapterTheCommemorationOfTheSaints = registerNode<Basenode>({
	id: 'A8799636-F33A-46A3-8F83-757BF9AEF332',
	users: [],
	type: NodeType.Chapter,
	value: textTheCommemorationOfTheSaints.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheCommemorationOfTheSaintsSection = await makeMultilingualTextWithId(
	'6D10026E-2AF2-4BDE-A19F-DC8623F49A48',
	'48C90D48-2193-4D77-AF63-3B28C183BADA',
	'Ἡ Μνήμη τῶν Ἁγίων',
	'986549D7-5B79-4C0A-9C2D-536FDF1B14DB',
	'Ⲡⲓⲉⲣⲫⲙⲉⲩⲓ ⲛ̀ⲧⲉ ⲛⲏ ⲉⲑⲟⲩⲁⲃ',
	'FA611D7B-D058-4B88-90AC-CA7FCC8BF40F',
	'تَذْكَارُ الْقِدِّيسِينَ',
	'FFF0093E-F0F4-4C8B-AE74-AF7CD43B7180',
	'The Commemoration of the Saints',
	'066405D5-712A-4FD9-8F13-F57765CF2A6B',
	'Das Gedächtnis der Heiligen'
);

export const sectionTheCommemorationOfTheSaints = registerNode<Basenode>({
	id: '07984306-54BA-4D47-91D1-92DBCD2C9D93',
	users: [],
	type: NodeType.Section,
	value: textTheCommemorationOfTheSaintsSection.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheCommemorationOfThePatriarchs = await makeMultilingualTextWithId(
	'E22F0BA8-28E2-4BD9-A12A-E7E2E7D947CC',
	'3730D558-1E26-44A1-B75A-C04AD9392ABA',
	'Ἡ Μνήμη τῶν Πατριαρχῶν',
	'9909A8FD-B68C-4416-B609-ACE4E59E22A8',
	'Ⲡⲓⲉⲣⲫⲙⲉⲩⲓ ⲛ̀ⲧⲉ ⲛⲓⲡⲁⲧⲣⲓⲁⲣⲭⲏⲥ',
	'85E35529-52EA-41D4-840B-5BB02C71887F',
	'تَذْكَارُ الْبَطَارِكَةِ',
	'9136ABE3-B07B-42FD-AFE4-0A677823EE6E',
	'The Commemoration of the Patriarchs',
	'928C9E3A-B4F7-4005-8FA1-6F2833A6A796',
	'Das Gedächtnis der Patriarchen'
);

export const sectionTheCommemorationOfThePatriarchs = registerNode<Basenode>({
	id: 'B189854B-F856-4E3C-AB25-7D94516130AA',
	users: [],
	type: NodeType.Section,
	value: textTheCommemorationOfThePatriarchs.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheCommemorationOfTheDesertFathers = await makeMultilingualTextWithId(
	'D515C36F-C8DC-425A-8236-01C4E55397A6',
	'C4053212-0CDD-4CBF-8BEE-7DA89E763B95',
	'Ἡ Μνήμη τῶν Πατέρων τῆς Ἐρήμου',
	'EC3CE844-2072-4CC2-A535-82B149D56CF7',
	'Ⲡⲓⲉⲣⲫⲙⲉⲩⲓ ⲛ̀ⲧⲉ ⲛⲓⲓⲟϯ ⲛ̀ⲧⲉ ϯⲉⲣⲏⲙⲟⲥ',
	'30E6F71B-5DE8-4852-88C9-9845FA48D2A0',
	'تَذْكَارُ آبَاءِ الْبَرِّيَّةِ',
	'76CE7CD5-231B-46E7-A006-68996D39B9C9',
	'The Commemoration of the Desert Fathers',
	'3C1DCD8F-BA70-4FE5-8C2A-EE23E5A72608',
	'Das Gedächtnis der Wüstenväter'
);

export const sectionTheCommemorationOfTheDesertFathers = registerNode<Basenode>({
	id: 'B24F108D-8734-4329-ACE1-84239FA7B5D1',
	users: [],
	type: NodeType.Section,
	value: textTheCommemorationOfTheDesertFathers.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheConclusionOfTheCommemorationOfThePatriarchsAndDesertFathers =
	await makeMultilingualTextWithId(
		'64910746-D6F0-4F59-9DB0-9F8998D33DB6',
		'AAE3BF81-8EBC-45C9-99DA-3ECE1534770E',
		'Ἡ Λῆξις τῆς Μνήμης τῶν Πατριαρχῶν καὶ τῶν Πατέρων τῆς Ἐρήμου',
		'0E2A1AE2-235D-4174-978A-D8AB2C225966',
		'Ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲡⲓⲉⲣⲫⲙⲉⲩⲓ ⲛ̀ⲧⲉ ⲛⲓⲡⲁⲧⲣⲓⲁⲣⲭⲏⲥ ⲛⲉⲙ ⲛⲓⲓⲟϯ ⲛ̀ⲧⲉ ϯⲉⲣⲏⲙⲟⲥ',
		'A7B7A971-9B81-4E88-92AA-73D5C378FF1F',
		'خِتَامُ تَذْكَارِ الْبَطَارِكَةِ وَآبَاءِ الْبَرِّيَّةِ',
		'1D90BB16-3E8A-4EDD-9608-3778203C649F',
		'The Conclusion of the Commemoration of the Patriarchs and Desert Fathers',
		'A8442EF7-A6AF-40AA-99CA-701BC7E6BA1C',
		'Der Abschluss des Gedächtnisses der Patriarchen und der Wüstenväter'
	);

export const sectionTheConclusionOfTheCommemorationOfThePatriarchsAndDesertFathers =
	registerNode<Basenode>({
		id: '092D0B50-793F-4347-A869-1B5443175934',
		users: [],
		type: NodeType.Section,
		value: textTheConclusionOfTheCommemorationOfThePatriarchsAndDesertFathers.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheCommemorationOfTheDepartedPriestsAndLaypeople =
	await makeMultilingualTextWithId(
		'48C64269-CBF9-4981-9621-6CB1732C800B',
		'B18A6D87-3975-4126-9605-6BED72678F72',
		'Ἡ Μνήμη τῶν Κεκοιμημένων Ἱερέων καὶ Λαϊκῶν',
		'D440B938-0BAA-4879-B9C1-C4DABC5336EF',
		'Ⲡⲓⲉⲣⲫⲙⲉⲩⲓ ⲛ̀ⲧⲉ ⲛⲓⲟⲩⲏⲃ ⲛⲉⲙ ⲛⲓⲗⲁⲟⲥ ⲉ̀ⲁⲩⲉⲛⲕⲟⲧ',
		'F6DD5F76-2287-4CB0-AB08-6302A73E5722',
		'تَذْكَارُ الْكَهَنَةِ وَالْعَلْمَانِيِّينَ الْمُتَنَيِّحِينَ',
		'F09A72BB-3862-4126-A14F-97D280FF14AD',
		'The Commemoration of the Departed Priests and Laypeople',
		'637485D1-E9CD-4B47-8AEB-975DB252328E',
		'Das Gedächtnis der entschlafenen Priester und Laien'
	);

export const sectionTheCommemorationOfTheDepartedPriestsAndLaypeople = registerNode<Basenode>({
	id: '1ADEAB1C-5DAF-4FFE-B89F-02048C948663',
	users: [],
	type: NodeType.Section,
	value: textTheCommemorationOfTheDepartedPriestsAndLaypeople.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheCommemorationOfADepartedPatriarchMetropolitanOrBishop =
	await makeMultilingualTextWithId(
		'03866866-A6DB-43C2-976F-5FA738537054',
		'CF16750C-4F0C-4548-8DE5-6CD680BDBE7E',
		'Ἡ Μνήμη Πατριάρχου, Μητροπολίτου ἢ Ἐπισκόπου Κεκοιμημένου',
		'667A8A55-4D65-46BA-B642-E17E01DB1DC2',
		'Ⲡⲓⲉⲣⲫⲙⲉⲩⲓ ⲛ̀ⲟⲩⲡⲁⲧⲣⲓⲁⲣⲭⲏⲥ ⲓⲉ ⲟⲩⲙⲏⲧⲣⲟⲡⲟⲗⲓⲧⲏⲥ ⲓⲉ ⲟⲩⲉ̀ⲡⲓⲥⲕⲟⲡⲟⲥ ⲉ̀ⲁϥⲉⲛⲕⲟⲧ',
		'F148F7DA-CEA1-4311-9EB9-797FC5C40EE7',
		'تَذْكَارُ بَطْرِيَرْكٍ أَوْ مُطْرَانٍ أَوْ أُسْقُفٍ مُتَنَيِّحٍ',
		'F3A87CA9-5A42-4D39-9067-D46432F91DA3',
		'The Commemoration of a Departed Patriarch, Metropolitan, or Bishop',
		'9762B498-428B-4B0A-BB6A-B9193F4D5440',
		'Das Gedächtnis eines entschlafenen Patriarchen, Metropoliten oder Bischofs'
	);

export const sectionTheCommemorationOfADepartedPatriarchMetropolitanOrBishop =
	registerNode<Basenode>({
		id: '00D5905B-6B6E-4EE9-8469-AE79C1446AB9',
		users: [],
		type: NodeType.Section,
		value: textTheCommemorationOfADepartedPatriarchMetropolitanOrBishop.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheCommemorationOfTheDeparted = await makeMultilingualTextWithId(
	'F163B59D-1367-48CF-8746-105635ABFE71',
	'29F3FE7A-3C3D-4A34-820E-83106755A061',
	'Ἡ Μνήμη τῶν Κεκοιμημένων',
	'3707AB6B-3A08-4A86-A246-15C98DFD2E8A',
	'Ⲡⲓⲉⲣⲫⲙⲉⲩⲓ ⲛ̀ⲧⲉ ⲛⲏ ⲉ̀ⲧⲁⲩⲉⲛⲕⲟⲧ',
	'63EDCAA9-F27E-418A-B97B-FCB60D3A8798',
	'تَذْكَارُ الرَّاقِدِينَ',
	'2258E64C-40C1-4D06-9B96-518AFF48DE2D',
	'The Commemoration of the Departed',
	'FED0F09E-86CC-4EA4-B99B-EE277A6ACB7E',
	'Das Gedächtnis der Entschlafenen'
);

export const sectionTheCommemorationOfTheDeparted = registerNode<Basenode>({
	id: 'A4B27C15-B177-41EC-B24D-82F13915C3CB',
	users: [],
	type: NodeType.Section,
	value: textTheCommemorationOfTheDeparted.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerForTheForgivenessOfSinsAndForTheRestOfTheDeparted =
	await makeMultilingualTextWithId(
		'71110E3A-1E68-485F-8A7F-3838AE269A52',
		'A793AB36-EE68-43E4-85A3-9D91A6A24B87',
		'Ἡ Εὐχὴ ὑπὲρ τῆς Ἀφέσεως τῶν Ἁμαρτιῶν καὶ ὑπὲρ τῆς Ἀναπαύσεως τῶν Κεκοιμημένων',
		'5CDB6BEF-3677-4262-81B6-0CCBE16A36FB',
		'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ ⲡⲓⲭⲱ ⲉ̀ⲃⲟⲗ ⲛ̀ⲧⲉ ⲛⲓⲛⲟⲃⲓ ⲛⲉⲙ ⲡⲓⲙ̀ⲧⲟⲛ ⲛ̀ⲧⲉ ⲛⲏ ⲉ̀ⲧⲁⲩⲉⲛⲕⲟⲧ',
		'739C62F8-1AF4-4993-A20F-E098B4FDB2E3',
		'صَلاَةُ غُفْرَانِ الْخَطَايَا وَنِيَاحَةِ الرَّاقِدِينَ',
		'03C3A0B7-7985-4F67-A1A5-B66FEBBFB35C',
		'The Prayer for the Forgiveness of Sins and for the Rest of the Departed',
		'1A27B1A4-4138-4F3F-AA30-F094D49276ED',
		'Das Gebet für die Vergebung der Sünden und für die Ruhe der Entschlafenen'
	);

export const sectionThePrayerForTheForgivenessOfSinsAndForTheRestOfTheDeparted =
	registerNode<Basenode>({
		id: 'F7A9B4E1-3753-4BAF-A3C5-A2A9FAB8CDE3',
		users: [],
		type: NodeType.Section,
		value: textThePrayerForTheForgivenessOfSinsAndForTheRestOfTheDeparted.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheResponseOfTheCommemoration = await makeMultilingualTextWithId(
	'D7F7466E-B9A5-4D6B-A250-81F20B99CB7E',
	'0109428A-4501-4520-AE3B-6E92177348C5',
	'Ἡ Ἀπόκρισις τῆς Μνήμης',
	'128C0150-9307-4E9F-BD27-151F72B77FA9',
	'Ϯⲉⲣⲟⲩⲱ ⲛ̀ⲧⲉ ⲡⲓⲉⲣⲫⲙⲉⲩⲓ',
	'F355BB6A-469B-467A-9FA7-F31312865F10',
	'مَرَدُّ التَّذْكَارِ',
	'4070A819-452A-4C04-B68F-7B5BAB8BC976',
	'The Response of the Commemoration',
	'B08BBE72-F014-49CD-9449-AF83C9E832DB',
	'Die Erwiderung des Gedächtnisses'
);

export const sectionTheResponseOfTheCommemoration = registerNode<Basenode>({
	id: '06CFDA61-247F-49BB-90DE-45A7EFA41A6F',
	users: [],
	type: NodeType.Section,
	value: textTheResponseOfTheCommemoration.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerForTheLiving = await makeMultilingualTextWithId(
	'DCD7DA70-AC3A-4404-B3E4-86A6C1D03026',
	'720AB6AF-86FC-4390-B4FB-55BD5ADA2164',
	'Ἡ Εὐχὴ ὑπὲρ τῶν Ζώντων',
	'14C25A05-B353-4E07-87FC-3E4968024A06',
	'Ⲡⲓⲧⲱⲃϩ ⲛ̀ⲧⲉ ⲛⲏ ⲉⲧⲟⲛϧ',
	'EEEFB3BE-38B5-4904-9AB2-69A6BE6403CD',
	'طَلْبَةٌ لِلْأَحْيَاءِ',
	'2F063BB6-6E7A-4D5A-809B-FAE643F4877B',
	'The Prayer for the Living',
	'B3004765-8381-49A8-9284-7C4490499D33',
	'Das Gebet für die noch Lebenden'
);

export const sectionThePrayerForTheLiving = registerNode<Basenode>({
	id: 'C3C55C54-715F-475B-BB6E-6344F07C2575',
	users: [],
	type: NodeType.Section,
	value: textThePrayerForTheLiving.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheCommemorationOfTheSaints, [
	[sectionTheCommemorationOfTheSaints],
	[sectionTheCommemorationOfThePatriarchs],
	[sectionTheCommemorationOfTheDesertFathers],
	[sectionTheConclusionOfTheCommemorationOfThePatriarchsAndDesertFathers],
	[sectionTheCommemorationOfTheDepartedPriestsAndLaypeople],
	[sectionTheCommemorationOfADepartedPatriarchMetropolitanOrBishop],
	[sectionTheCommemorationOfTheDeparted],
	[sectionTheShortBlessingForTheOrdinaryDays],
	[sectionThePrayerForTheForgivenessOfSinsAndForTheRestOfTheDeparted],
	[sectionTheResponseOfTheCommemoration],
	[sectionThePrayerForTheLiving]
]);
