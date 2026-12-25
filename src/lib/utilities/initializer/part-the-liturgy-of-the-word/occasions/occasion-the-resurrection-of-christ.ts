import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import {
	makeMultilingualTextWithId,
	makeMultilingualTextWithIdWithoutGreek,
	setChildren
} from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheHymnChristIsRisen } from '$lib/utilities/initializer/shared/section-the-hymn-christ-is-risen';

export const textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'E8B0129D-7A63-45E0-9BF7-99689ACB6FF3',
		'75125ED6-42C5-4A8C-ACC6-7F194D0F4BAD',
		'Οἱ Ὕμνοι διὰ τὴν Ἀνάστασιν τοῦ Χριστοῦ πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'CDEA0EA8-C2FF-47E5-A935-285C6DEB064D',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'87A45C45-C143-42D6-A06C-C9F496E91044',
		'أَلْحَانُ قِيَامَةِ الْمَسِيحِ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'9A344AD1-C259-42C3-8961-5B32AB10666E',
		'The Hymns for the Resurrection of Christ before the Reading of the Psalm and the Gospel',
		'969885A0-578E-4C5A-A306-F2773A533BA5',
		'Die Lieder für die Auferstehung Christi vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: '612D7EAE-0554-4797-919A-A29F3A169CEC',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnAllTheChoirs = await makeMultilingualTextWithIdWithoutGreek(
	'A1E1CA80-FC51-42C1-86A8-1E3ADD5EBB9D',
	'0BAE0AC0-2BEA-4857-9D98-2F761CA1F855',
	'Ⲡⲓϫⲱ ϫⲉ Ⲕⲁⲧⲁ ⲛⲓⲭⲟⲣⲟⲥ',
	'7174A6CB-62F1-4BBD-902E-261928B23F78',
	'اللَّحْنُ كُلُّ الصُّفُوفِ',
	'97BF595A-D730-44F3-825E-6F534135870B',
	'The Hymn All the Choirs',
	'6257C024-C641-4E7C-B9B1-CB2EEF042C5E',
	'Das Lied All die Chöre'
);

export const sectionTheHymnAllTheChoirs = registerNode<Basenode>({
	id: 'D8062EA9-637F-4F65-9B54-BC3F8C1FD653',
	users: [],
	type: NodeType.Section,
	value: textTheHymnAllTheChoirs.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnAllYouHeavenlyOrders = await makeMultilingualTextWithIdWithoutGreek(
	'6AED5FF5-4225-4129-8068-A12558228F8F',
	'499D29BC-21AF-4106-BA59-1A7BF548FFEA',
	'Ⲡⲓϫⲱ ϫⲉ Ⲛⲓⲭⲟⲣⲟⲥ ⲧⲏⲣⲟⲩ ⲛ̀ⲛⲁⲛⲓⲫⲏⲟⲩⲓ',
	'DF981BF7-775D-4790-891F-F59B431D79DF',
	'اللَّحْنُ يَا كُلَّ الصُّفُوفِ السَّمَائِيِّينَ',
	'016CCEB1-C660-4FE7-9092-7528C4D297DC',
	'The Hymn All You Heavenly Orders',
	'49119587-8CDE-454C-9390-15211CD90CE0',
	'Das Lied All ihr himmlischen Scharen'
);

textTheHymnAllYouHeavenlyOrders.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnAllYouHeavenlyOrders.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnAllYouHeavenlyOrders.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnAllYouHeavenlyOrders.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnAllYouHeavenlyOrders = registerNode<Basenode>({
	id: 'FB9DD02F-F3F2-4AF7-8B37-7DC410F7BB98',
	users: [],
	type: NodeType.Section,
	value: textTheHymnAllYouHeavenlyOrders.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheResurrectionEnactment = await makeMultilingualTextWithId(
	'E1DDE443-B80B-4403-8472-8065ED842679',
	'D097940E-960D-4CD8-9E6F-30AC08988952',
	'Ὁ Τύπος τῆς Ἀναστάσεως',
	'8C37B225-519D-4E71-B90C-C8891B48E23C',
	'Ⲡⲓⲧⲩⲡⲟⲥ ⲛ̀ⲧⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ',
	'AC97850E-C830-4AE6-9EA9-BC0912A89346',
	'تَمْثِيلِيَّةُ الْقِيَامَةِ',
	'8C382154-47F9-4616-B120-86376EBCC522',
	'The Resurrection Enactment',
	'DA5E779F-E03A-4B98-A553-D974B78D243A',
	'Das Auferstehungsspiel'
);

textTheResurrectionEnactment.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheResurrectionEnactment.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheResurrectionEnactment.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheResurrectionEnactment.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheResurrectionEnactment.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheResurrectionEnactment = registerNode<Basenode>({
	id: '9CDED68A-9B23-4931-83D4-26438BB90AFD',
	users: [],
	type: NodeType.Section,
	value: textTheResurrectionEnactment.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheProcessionForTheResurrectionOfChrist = await makeMultilingualTextWithId(
	'426B9334-000E-494E-935D-279671F0008D',
	'BF073072-C201-4681-A852-6865C834A384',
	'Ἡ Περιφορὰ διὰ τὴν Ἀνάστασιν τοῦ Χριστοῦ',
	'2B8F436F-4DB7-4E39-BC21-9F094328AA9A',
	'Ⲡⲓⲕⲱϯ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
	'D051FA29-728A-4998-BD58-A099B5F8641E',
	'دَوْرَةُ قِيَامَةِ الْمَسِيحِ',
	'C2ADBBF6-A034-4395-AF59-708C147F72D3',
	'The Procession for the Resurrection of Christ',
	'F392CC8C-709F-446D-ADD5-8D969C795D85',
	'Der Festzug für die Auferstehung Christi'
);

export const sectionTheProcessionForTheResurrectionOfChrist = registerNode<Basenode>({
	id: 'F6554A90-CCFC-4D29-BB48-BD1501B87BFC',
	users: [],
	type: NodeType.Section,
	value: textTheProcessionForTheResurrectionOfChrist.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning =
	await makeMultilingualTextWithId(
		'F1DD7241-3907-45C1-AA0A-072D39274D36',
		'7FBBEC38-FEF2-4F0F-92D6-B1FCCF9957E4',
		'Ὁ Ὕμνος Τὸν συνάναρχον Λόγον Πατρὶ καὶ Πνεύματι',
		'529AABDA-216C-46F2-B38A-26724DBF7145',
		'Ⲡⲓϫⲱ ϫⲉ Ⲧⲟⲛ ⲥⲩⲛⲁ̀ⲛⲁⲣⲭⲟⲛ Ⲗⲟⲅⲟⲛ Ⲡⲁⲧⲣⲓ ⲕⲉ Ⲡ̀ⲛⲉⲩⲙⲁⲧⲓ',
		'40BF2DFA-310A-4472-9B70-1D9A44DAB242',
		'اللَّحْنُ الْكَلِمَةُ الْمُسَاوِي لِلْآبِ وَالرُّوحِ فِي الْأَزَلِيَّةِ',
		'274DF8BF-303F-4C95-8805-6EF2936B5BF5',
		'The Hymn The Logos, Who like the Father and the Spirit Is without Beginning',
		'861FA87F-4F64-4D86-85D9-F6F5C2DCC384',
		'Das Lied Den Logos, der wie der Vater und der Geist ohne Anfang ist'
	);
textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning =
	registerNode<Basenode>({
		id: '41A282AC-CA0F-4F66-B6A5-76ED834D1AF9',
		users: [],
		type: NodeType.Section,
		value: textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnWhenTheStoneWasSealedByTheJews = await makeMultilingualTextWithId(
	'8A580037-448C-4001-ABEE-B761FB676CE5',
	'528B8B64-9DF1-4AFE-BF52-3FE22A6406D1',
	'Ὁ Ὕμνος Τοῦ λίθου σφραγισθέντος ὑπὸ τῶν Ἰουδαίων',
	'2DC050E9-29B6-4206-ADA1-BADBD88A43B2',
	'Ⲡⲓϫⲱ ϫⲉ Ⲧⲟⲩ ⲗⲓⲑⲟⲩ ⲥ̀ⲫⲣⲁⲅⲓⲥⲑⲉⲛⲧⲟⲥ ⲩ̀ⲡⲟ ⲧⲱⲛ Ⲓⲟⲩⲇⲉⲱⲛ',
	'1097802B-1D12-44A2-96C0-044D8922DB47',
	'اللَّحْنُ لَمَّا خُتِمَ الْحَجَرُ مِنَ الْيَهُودِ',
	'FF585B70-6F17-4857-8025-64BE611AFC53',
	'The Hymn When the Stone Was Sealed by the Jews',
	'0B71B142-1348-4CCD-8527-C80BB68E7C23',
	'Das Lied Als der Stein von den Juden versiegelt war'
);

export const sectionTheHymnWhenTheStoneWasSealedByTheJews = registerNode<Basenode>({
	id: '42BB251A-A3A4-44B4-8980-48B8312F32BB',
	users: [],
	type: NodeType.Section,
	value: textTheHymnWhenTheStoneWasSealedByTheJews.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnYourResurrectionChristSavior = await makeMultilingualTextWithId(
	'73CE4272-8313-42C8-BB21-DF115D3BA60A',
	'C69D8B5C-F483-46F8-B826-796CFCCE51B3',
	'Ὁ Ὕμνος Τὴν ἀνάστασίν σου, Χριστὲ Σωτήρ',
	'2FA1C03E-D4C4-46C2-98F5-59EE94270595',
	'Ⲡⲓϫⲱ ϫⲉ Ⲧⲏⲛ ⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲛ ⲥⲟⲩ Ⲭ̀ⲣⲓⲥⲧⲉ Ⲥⲱⲧⲏⲣ',
	'12A2B3DB-1847-40A6-A8E1-6DB9265D54BC',
	'اللَّحْنُ قِيَامَتَكَ أَيُّهَا الْمَسِيحُ الْمُخَلِّصُ',
	'64247B45-D9E9-4B3B-933A-E6B47DC6839C',
	'The Hymn Your Resurrection, Christ, Savior',
	'B29B383A-0CC6-42A2-8F62-81635E4885B5',
	'Das Lied Deine Auferstehung, Christus, Erlöser'
);
textTheHymnYourResurrectionChristSavior.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnYourResurrectionChristSavior.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnYourResurrectionChristSavior.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnYourResurrectionChristSavior.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnYourResurrectionChristSavior.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnYourResurrectionChristSavior = registerNode<Basenode>({
	id: 'C28EB3E7-88F2-4157-82BD-DE8700633474',
	users: [],
	type: NodeType.Section,
	value: textTheHymnYourResurrectionChristSavior.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnLetWhatIsInHeavenRejoice = await makeMultilingualTextWithId(
	'C7E546C5-F363-423C-8438-F13D333AC37C',
	'8613BB1F-CE00-4B41-88F6-3998A6EBDE53',
	'Ὁ Ὕμνος Εὐφραινέσθω τὰ οὐράνια',
	'B9EF197D-74EF-4EB4-8F0F-CBFA25314EC1',
	'Ⲡⲓϫⲱ ϫⲉ Ⲉⲩⲫⲣⲉⲛⲉⲥⲑⲱ ⲧⲁ ⲟⲩⲣⲁⲛⲓⲁ',
	'B96921B2-4C46-48E5-A76E-9AACCB6FF0C5',
	'اللَّحْنُ لِتَفْرَحِ السَّمَاوِيَّاتُ',
	'A2747C51-0806-4D9D-8B60-A635EC877C50',
	'The Hymn Let What Is in Heaven Rejoice',
	'01BD0A15-2B3F-4C19-95DC-16479DB60168',
	'Das Lied Es freue sich, was im Himmel ist'
);

export const sectionTheHymnLetWhatIsInHeavenRejoice = registerNode<Basenode>({
	id: '66DA84FF-73B1-4F8C-B4FE-946AE30B0C20',
	users: [],
	type: NodeType.Section,
	value: textTheHymnLetWhatIsInHeavenRejoice.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheConclusionOfTheProcessionForTheResurrectionOfChrist =
	await makeMultilingualTextWithId(
		'31BA1ECB-35C8-4ABC-8D1E-851A048CF452',
		'E2547303-E3C3-44D6-BEC4-28C2D2443A18',
		'Ἡ Λῆξις τῆς Περιφορᾶς διὰ τὴν Ἀνάστασιν τοῦ Χριστοῦ',
		'1BEC2BB9-EF3D-4289-A423-A470FC9FC893',
		'Ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲡⲓⲕⲱϯ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
		'53C27991-FC4C-43FD-BA67-F9A69093DD95',
		'خِتَامُ دَوْرَةِ قِيَامَةِ الْمَسِيحِ',
		'CCDE6A4E-A70C-48F0-B04F-69C369FD9087',
		'The Conclusion of the Procession for the Resurrection of Christ',
		'6D3157FD-88A5-4CA5-9FD2-6DD6E5F93EDE',
		'Der Abschluss des Festzugs für die Auferstehung Christi'
	);

textTheConclusionOfTheProcessionForTheResurrectionOfChrist.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheResurrectionOfChrist.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheResurrectionOfChrist.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheResurrectionOfChrist.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheResurrectionOfChrist.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheConclusionOfTheProcessionForTheResurrectionOfChrist = registerNode<Basenode>(
	{
		id: '479627B3-110F-416F-BB01-A68F15C5139D',
		users: [],
		type: NodeType.Section,
		value: textTheConclusionOfTheProcessionForTheResurrectionOfChrist.id,
		valueType: ContentType.MultilingualText,
		children: []
	}
);

export const textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist =
	await makeMultilingualTextWithId(
		'6230C9A4-A732-40CE-9FFB-44F7488553FA',
		'3FC19819-B1AF-41D3-A60B-22565C629F64',
		'Ὁ Ὕμνος τῆς Λήξεως τῆς Περιφορᾶς διὰ τὴν Ἀνάστασιν τοῦ Χριστοῦ',
		'A6DA16EE-CEED-4105-A1EB-13222C855D37',
		'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲡⲓⲕⲱϯ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
		'41444E5B-EE03-4F03-9ED5-829D9CB4DC3A',
		'لَحْنُ خِتَامِ دَوْرَةِ قِيَامَةِ الْمَسِيحِ',
		'6D3DF2C6-FEBC-4F5B-B60B-C9865B9AF147',
		'The Concluding Hymn of the Procession for the Resurrection of Christ',
		'4104AD93-CCE1-486D-AEE5-B13064108C12',
		'Das Lied zum Abschluss des Festzugs für die Auferstehung Christi'
	);

textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist =
	registerNode<Basenode>({
		id: 'C58AACA5-C185-429A-B28B-E1F6FD2AD121',
		users: [],
		type: NodeType.Section,
		value: textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheParalexForTheResurrectionOfChrist = await makeMultilingualTextWithId(
	'BE4AC3B1-50AC-4C6E-A0E6-30E2A5C2EB82',
	'6E3104DE-86EF-4227-8815-9701407FCE65',
	'Ἡ Παράλεξις διὰ τὴν Ἀνάστασιν τοῦ Χριστοῦ',
	'E4BFD113-F103-41F5-B8D4-8EA41758DF67',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
	'A2828ACF-5A55-4160-8B9E-F11767DE49A5',
	'الْبَرْلُكْسُ لِقِيَامَةِ الْمَسِيحِ',
	'63ECB690-3D03-422F-A6DA-D1806BB7EAD7',
	'The Paralex for the Resurrection of Christ',
	'441CE47B-9E2B-461E-ACC9-A812E0757707',
	'Der Paralex für die Auferstehung Christi'
);

textTheParalexForTheResurrectionOfChrist.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheResurrectionOfChrist.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheResurrectionOfChrist.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheResurrectionOfChrist.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheResurrectionOfChrist.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheResurrectionOfChrist = registerNode<Basenode>({
	id: '9A040447-DEAB-4F5E-A303-C67CFDD3C30B',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForTheResurrectionOfChrist.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheHymnAllTheChoirs],
	[sectionTheHymnAllYouHeavenlyOrders],
	[sectionTheResurrectionEnactment],
	[sectionTheProcessionForTheResurrectionOfChrist],
	[sectionTheHymnChristIsRisen],
	[sectionTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning],
	[sectionTheHymnWhenTheStoneWasSealedByTheJews],
	[sectionTheHymnYourResurrectionChristSavior],
	[sectionTheHymnLetWhatIsInHeavenRejoice],
	[sectionTheConclusionOfTheProcessionForTheResurrectionOfChrist],
	[sectionTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist],
	[sectionTheParalexForTheResurrectionOfChrist]
]);
