import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import {
	sectionTheLitanyForADepartedBishop,
	sectionTheLitanyForADepartedMetropolitan,
	sectionTheLitanyForADepartedPatriarch
} from '$lib/utilities/initializer/shared/sections-the-litanies-for-departed-hierarchs';

export const textTheLitanies = await makeMultilingualTextWithId(
	'E703B171-3021-48D4-A904-BB22AFEC3E7B',
	'81E4087E-D4B7-4104-9D82-6F0DA8A9966C',
	'Αἱ Εὐχαί',
	'D5BEF648-0B0A-4D78-884D-9BF342E2AA2C',
	'Ⲛⲓⲉⲩⲭⲏ',
	'27B670EE-05E2-40E5-AB66-77540D932EA0',
	'الْأَوَاشِي',
	'F2455B53-2232-4688-8D6E-77DE0C53EA7D',
	'The Litanies',
	'7B85D32F-D773-4693-954C-052BC697FE71',
	'Die Bittgebete'
);

export const chapterTheLitanies = registerNode<Basenode>({
	id: 'E9DAE59D-1FC2-4A2C-B0A9-2E1ACDA30745',
	users: [],
	type: NodeType.Chapter,
	value: textTheLitanies.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheShortLitanyForThePeaceOfTheChurch = await makeMultilingualTextWithId(
	'E1A0C2EF-45FA-4516-9DD5-793BCD304EBF',
	'D811DA57-29BE-4E70-8C3B-CEA0B946BED8',
	'Ἡ Σύντομος Εὐχὴ τῆς Εἰρήνης τῆς Ἐκκλησίας',
	'233DE55B-F8FB-4677-8E35-1A29A7CBD66F',
	'Ϯⲉⲩⲭⲏ ⲛ̀ⲕⲟⲩϫⲓ ⲛ̀ⲧⲉ ϯϩⲓⲣⲏⲛⲏ ⲛ̀ⲧⲉ ϯⲉⲕⲕⲗⲏⲥⲓⲁ',
	'EF7E2D2C-4DAE-4360-AA7B-94F9CFDD98F4',
	'أُوشِيَةُ سَلاَمِ الْكَنِيسَةِ الْقَصِيرَةُ',
	'8425BCA9-99D5-49FC-A780-1AFBE171E806',
	'The Short Litany for the Peace of the Church',
	'857EFA5F-3C5D-41BC-97CC-E7787D1B1595',
	'Das kurze Gebet für den Frieden der Kirche'
);

export const sectionTheShortLitanyForThePeaceOfTheChurch = registerNode<Basenode>({
	id: 'B86E8578-0B19-4D03-BC31-42B90EB9F2A8',
	users: [],
	type: NodeType.Section,
	value: textTheShortLitanyForThePeaceOfTheChurch.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheShortLitanyForThePatriarchMetropolitanAndBishop =
	await makeMultilingualTextWithId(
		'E4D3AA67-DBA0-4856-A0DB-48E1CF018BF2',
		'77795BAE-F04E-4418-A4C2-9FFB8C4AA9D2',
		'Ἡ Σύντομος Εὐχὴ ὑπὲρ τοῦ Πατριάρχου, τοῦ Μητροπολίτου καὶ τοῦ Ἐπισκόπου',
		'4946AA8C-6FB7-4D55-B383-4BAD5E30EE69',
		'Ϯⲉⲩⲭⲏ ⲛ̀ⲕⲟⲩϫⲓ ⲛ̀ⲧⲉ ⲡⲓⲡⲁⲧⲣⲓⲁⲣⲭⲏⲥ ⲛⲉⲙ ⲡⲓⲙⲏⲧⲣⲟⲡⲟⲗⲓⲧⲏⲥ ⲛⲉⲙ ⲡⲓⲉ̀ⲡⲓⲥⲕⲟⲡⲟⲥ',
		'ED15E0DA-34AB-4385-8BF9-EAD7A9A05D3C',
		'أُوشِيَةُ الْبَطْرِيَرْكِ وَالْمُطْرَانِ وَالْأُسْقُفِ الْقَصِيرَةُ',
		'20C51A47-02D4-4D15-954E-760FF303611B',
		'The Short Litany for the Patriarch, Metropolitan and Bishop',
		'5BF744C8-BDDB-4178-BF16-6A51E9113522',
		'Das kurze Gebet für den Patriarchen, Metropoliten und Bischof'
	);

export const sectionTheShortLitanyForThePatriarchMetropolitanAndBishop = registerNode<Basenode>({
	id: 'DC5B6414-57D4-4C02-8580-8C7CB8961038',
	users: [],
	type: NodeType.Section,
	value: textTheShortLitanyForThePatriarchMetropolitanAndBishop.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheLitanyForTheServants = await makeMultilingualTextWithId(
	'517608CE-53DC-415A-A002-6039ADFFF0F1',
	'3DC624E1-5F12-434C-837F-1CD126C7E0E2',
	'Ἡ Εὐχὴ ὑπὲρ τῶν Ὑπηρετούντων',
	'CFF234DC-078E-4563-908E-5782F3544199',
	'Ϯⲉⲩⲭⲏ ⲛ̀ⲧⲉ ⲛⲓⲣⲉϥϣⲉⲙϣⲓ',
	'D56EEE98-9818-4CE4-B9D3-4440FC7F3087',
	'أُوشِيَةُ الْخُدَّامِ',
	'F12CBCDC-A1B2-4AC7-9A1E-1A6432166B96',
	'The Litany for the Servants',
	'5608AF60-6F5E-4FFA-8385-82D2EB55E9EF',
	'Das Gebet für die Diener'
);

export const sectionTheLitanyForTheServants = registerNode<Basenode>({
	id: '24045B0A-BA98-45B9-88B1-65C466DAE83E',
	users: [],
	type: NodeType.Section,
	value: textTheLitanyForTheServants.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheLitanyForTheMercyUponUsAll = await makeMultilingualTextWithId(
	'0EDBAFAC-0F81-4279-832A-BF5BA7B1D5CB',
	'4F2D77E9-95E2-49DB-B52A-34A44EB13D36',
	'Ἡ Εὐχὴ ὑπὲρ τοῦ Ἐλέους πάντων ἡμῶν',
	'50D544A4-FBC8-47F0-B271-A80F77BEF346',
	'Ϯⲉⲩⲭⲏ ⲛ̀ⲧⲉ ⲡⲓⲛⲁⲓ ⲉ̀ϫⲱⲛ ⲧⲏⲣⲟⲩ',
	'EB7125E9-B688-43FA-98C2-26E9CACF1FB0',
	'أُوشِيَةُ الرَّحْمَةِ عَلَيْنَا كُلِّنَا',
	'9233BDCE-9241-46DE-871E-3552688303F4',
	'The Litany for the Mercy upon Us All',
	'9535A82D-41BA-42CC-93D2-5E426FB68417',
	'Das Gebet für das Erbarmen unser aller'
);

export const sectionTheLitanyForTheMercyUponUsAll = registerNode<Basenode>({
	id: '28B79594-810C-49B0-9C00-6FCDB2D5B20F',
	users: [],
	type: NodeType.Section,
	value: textTheLitanyForTheMercyUponUsAll.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheLitanyForTheSalvationOfThisPlace = await makeMultilingualTextWithId(
	'1C5EDE37-D726-4F0B-ACAF-4B170A740F3F',
	'1736E826-8DC8-4348-8E0D-8AB6B5224D2E',
	'Ἡ Εὐχὴ ὑπὲρ τῆς Σωτηρίας τοῦ Τόπου τούτου',
	'FFD1D68F-0218-44D4-8CAC-0F1BA124B131',
	'Ϯⲉⲩⲭⲏ ⲛ̀ⲧⲉ ⲡⲓⲟⲩϫⲁⲓ ⲛ̀ⲧⲉ ⲡⲁⲓⲙⲁ',
	'FF84545E-1A11-4AF0-9BDD-FAA8FED39436',
	'أُوشِيَةُ خَلاَصِ هَذَا الْمَوْضِعِ',
	'B82EE78A-FF1A-45BA-801B-67B1007522E8',
	'The Litany for the Salvation of This Place',
	'CB462957-070A-4FC0-8305-0307EC72B6E3',
	'Das Gebet für das Heil dieses Ortes'
);

export const sectionTheLitanyForTheSalvationOfThisPlace = registerNode<Basenode>({
	id: '7267A3D6-5715-432B-A732-BEB5C63278AD',
	users: [],
	type: NodeType.Section,
	value: textTheLitanyForTheSalvationOfThisPlace.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheLitanyForNatureFromThe11thOfPaoniToThe9thOfPaopi =
	await makeMultilingualTextWithId(
		'7F0A2ECF-D30D-4862-9FBE-346745C0600E',
		'1FE32FEA-BB12-49ED-B0A4-E71E6E8FFC5B',
		'Ἡ Εὐχὴ ὑπὲρ τῆς Φύσεως ἀπὸ ἑνδεκάτης Παῦνι ἕως ἐνάτης Παῶφι',
		'AEE4B9A6-FF3D-4E39-97AB-F6B406F59E00',
		'Ϯⲉⲩⲭⲏ ⲛ̀ⲧⲉ ϯⲫⲩⲥⲓⲥ ⲓⲥϫⲉⲛ ⲡⲓⲓ̅ⲁ̅ ⲙ̀Ⲡⲁⲱ̀ⲛⲓ ϣⲁ ⲡⲓⲑ̅ ⲙ̀Ⲡⲁⲱ̀ⲡⲓ',
		'64D5E78D-F982-44CB-A171-A5C2631F222D',
		'أُوشِيَةُ الطَّبِيعَةِ مِنَ الْحَادِي عَشَرَ مِنْ بَؤُونَةَ إِلَى التَّاسِعِ مِنْ بَابَةَ',
		'BD07DF49-ACC2-4D4B-8E7D-0A15A4DC7BFC',
		'The Litany for Nature from the 11th of Paoni to the 9th of Paopi',
		'A83087E0-F87E-4C5A-B092-DA3652B0190C',
		'Das Gebet für die Natur vom 11. Paoni bis zum 9. Paopi'
	);

export const sectionTheLitanyForNatureFromThe11thOfPaoniToThe9thOfPaopi = registerNode<Basenode>({
	id: '88CE88DD-1020-412A-8F5A-0E6D244BD3BC',
	users: [],
	type: NodeType.Section,
	value: textTheLitanyForNatureFromThe11thOfPaoniToThe9thOfPaopi.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheLitanyForNatureFromThe10thOfPaopiToThe10thOfTobi =
	await makeMultilingualTextWithId(
		'4DC0BBE6-8ADA-47E8-B6C4-72A9617CAA03',
		'FDA55855-448B-4531-9426-D1D1F796D774',
		'Ἡ Εὐχὴ ὑπὲρ τῆς Φύσεως ἀπὸ δεκάτης Παῶφι ἕως δεκάτης Τωβί',
		'09DC7EE3-4CB4-41AA-8C97-B3DE8C25931D',
		'Ϯⲉⲩⲭⲏ ⲛ̀ⲧⲉ ϯⲫⲩⲥⲓⲥ ⲓⲥϫⲉⲛ ⲡⲓⲓ̅ ⲙ̀Ⲡⲁⲱ̀ⲡⲓ ϣⲁ ⲡⲓⲓ̅ ⲙ̀Ⲧⲱⲃⲓ',
		'B49A8722-6BB4-48C1-B88F-E4919D63E8FF',
		'أُوشِيَةُ الطَّبِيعَةِ مِنَ الْعَاشِرِ مِنْ بَابَةَ إِلَى الْعَاشِرِ مِنْ طُوبَةَ',
		'60584FE8-A1A3-4AB1-A2E3-D03828F16F5A',
		'The Litany for Nature from the 10th of Paopi to the 10th of Tobi',
		'57D57CB7-4B87-4D5D-A630-561CB88E0147',
		'Das Gebet für die Natur vom 10. Paopi bis zum 10. Tobi'
	);

export const sectionTheLitanyForNatureFromThe10thOfPaopiToThe10thOfTobi = registerNode<Basenode>({
	id: '35C5BF7D-95E0-49BE-A25A-044CDDDBC6C8',
	users: [],
	type: NodeType.Section,
	value: textTheLitanyForNatureFromThe10thOfPaopiToThe10thOfTobi.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheLitanyForNatureFromThe11thOfTobiToThe10thOfPaoni =
	await makeMultilingualTextWithId(
		'ED32B204-81CC-4F45-A04B-6E687F6B3A61',
		'5403C56A-0589-41D5-8B0C-E3AC7D592C46',
		'Ἡ Εὐχὴ ὑπὲρ τῆς Φύσεως ἀπὸ ἑνδεκάτης Τωβὶ ἕως δεκάτης Παῦνι',
		'72A3FF1D-F30B-40E3-9849-7AD0D2939A77',
		'Ϯⲉⲩⲭⲏ ⲛ̀ⲧⲉ ϯⲫⲩⲥⲓⲥ ⲓⲥϫⲉⲛ ⲡⲓⲓ̅ⲁ̅ ⲙ̀Ⲧⲱⲃⲓ ϣⲁ ⲡⲓⲓ̅ ⲙ̀Ⲡⲁⲱ̀ⲛⲓ',
		'F18A8CE8-6422-4B48-B402-92A73A530C27',
		'أُوشِيَةُ الطَّبِيعَةِ مِنَ الْحَادِي عَشَرَ مِنْ طُوبَةَ إِلَى الْعَاشِرِ مِنْ بَؤُونَةَ',
		'7BA33435-860C-46D5-A5BB-640A0D0BD46D',
		'The Litany for Nature from the 11th of Tobi to the 10th of Paoni',
		'868F3D3E-37C4-4279-9E6E-E08F2ED53B81',
		'Das Gebet für die Natur vom 11. Tobi bis zum 10. Paoni'
	);

export const sectionTheLitanyForNatureFromThe11thOfTobiToThe10thOfPaoni = registerNode<Basenode>({
	id: '0BA19326-530F-45C6-AA56-CCC1E817EB9E',
	users: [],
	type: NodeType.Section,
	value: textTheLitanyForNatureFromThe11thOfTobiToThe10thOfPaoni.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheYearRoundLitanyForNature = await makeMultilingualTextWithId(
	'78430D94-5E26-412F-BA2B-9641D900721C',
	'7CABB1E8-499C-448C-81DF-04E4AD1D65C7',
	"Ἡ Εὐχὴ ὑπὲρ τῆς Φύσεως δι' ὅλου τοῦ ἔτους",
	'6E45762D-EA17-44BC-8A06-707435E59871',
	'Ϯⲉⲩⲭⲏ ⲛ̀ⲧⲉ ϯⲫⲩⲥⲓⲥ ⲕⲁⲧⲁ ⲣⲟⲙⲡⲓ',
	'5706C981-C060-488E-BECC-F70DB388FB54',
	'أُوشِيَةُ الطَّبِيعَةِ طُولَ السَّنَةِ',
	'6F0BD318-F77E-4E71-8107-7732F002B37E',
	'The Year-Round Litany for Nature',
	'B8E21806-5505-4142-98DC-2E0648C0C949',
	'Das ganzjährige Gebet für die Natur'
);

export const sectionTheYearRoundLitanyForNature = registerNode<Basenode>({
	id: '39A32ED8-9DAF-4C8F-9FCC-BC90097167F3',
	users: [],
	type: NodeType.Section,
	value: textTheYearRoundLitanyForNature.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheLitanyForTheOfferings = await makeMultilingualTextWithId(
	'CD02EAB8-570E-4912-A5C6-59A04946EC94',
	'76BED07F-E59E-4E02-9D31-AB82952DCC3F',
	'Ἡ Εὐχὴ ὑπὲρ τῶν Προσφορῶν',
	'22864825-FD53-4417-AA48-F14E793B4FF4',
	'Ϯⲉⲩⲭⲏ ⲛ̀ⲧⲉ ⲛⲓⲇⲱⲣⲟⲛ',
	'153839BD-F937-4D4B-AC1C-819B0EB19BBA',
	'أُوشِيَةُ الْقَرَابِينِ',
	'207673A0-5BB1-4AC2-8F3D-4004BCD05F75',
	'The Litany for the Offerings',
	'9D1D08C6-7C6B-455A-A28E-6B0D2722DBC0',
	'Das Gebet für die Opfergaben'
);

export const sectionTheLitanyForTheOfferings = registerNode<Basenode>({
	id: '18334C4E-C66F-4B42-9317-02FFD50B091D',
	users: [],
	type: NodeType.Section,
	value: textTheLitanyForTheOfferings.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheLitanies, [
	[sectionTheShortLitanyForThePeaceOfTheChurch],
	[sectionTheShortLitanyForThePatriarchMetropolitanAndBishop],
	[sectionTheLitanyForADepartedPatriarch],
	[sectionTheLitanyForADepartedMetropolitan],
	[sectionTheLitanyForADepartedBishop],
	[sectionTheLitanyForTheServants],
	[sectionTheLitanyForTheMercyUponUsAll],
	[sectionTheLitanyForTheSalvationOfThisPlace],
	[
		sectionTheLitanyForNatureFromThe11thOfPaoniToThe9thOfPaopi,
		sectionTheLitanyForNatureFromThe10thOfPaopiToThe10thOfTobi,
		sectionTheLitanyForNatureFromThe11thOfTobiToThe10thOfPaoni,
		sectionTheYearRoundLitanyForNature
	],
	[sectionTheLitanyForTheOfferings]
]);
