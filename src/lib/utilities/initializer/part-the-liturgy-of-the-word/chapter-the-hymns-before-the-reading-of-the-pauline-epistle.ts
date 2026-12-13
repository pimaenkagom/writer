import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsBeforeTheReadingOfThePaulineEpistle = await makeMultilingualTextWithId(
	'88658A1C-C251-42A6-AAAC-4C687F78AC3C',
	'7F122B44-F27F-4DF1-BB07-FE178EDE1A28',
	'Οἱ Ὕμνοι πρὸ τῆς Ἀναγνώσεως τῆς Ἐπιστολῆς τοῦ Παύλου',
	'390F78F2-85E3-46CA-B2A7-250017816E40',
	'Ⲛⲓϫⲱ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲛ̀ϯⲉ̀ⲡⲓⲥⲧⲟⲗⲏ ⲛ̀ⲧⲉ Ⲡⲁⲩⲗⲟⲥ',
	'04049C8D-08A4-4212-A093-EBE9E0451098',
	'أَلْحَانُ قَبْلَ قِرَاءَةِ الرِّسَالَةِ الْبُولُسِيَّةِ',
	'3D7B5A2C-4B07-4E33-B719-480FB7C7254C',
	'The Hymns before the Reading of the Pauline Epistle',
	'21CB6626-9FEB-4B43-9200-F88C43CE1E56',
	'Die Lieder vor der Lesung des Paulinischen Briefes'
);

export const chapterTheHymnsBeforeTheReadingOfThePaulineEpistle = registerNode<Basenode>({
	id: '9260246D-CC8F-4472-9952-68F6F6AED38E',
	users: [],
	type: NodeType.Chapter,
	value: textTheHymnsBeforeTheReadingOfThePaulineEpistle.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnOfTheCenserOnTheOrdinaryAndJoyfulDays = await makeMultilingualTextWithId(
	'CCEBC9F8-975B-44BC-BDD2-AE523222548E',
	'EFF07BC3-3B2C-40FD-9317-32E4609B5B59',
	'Ὁ Ὕμνος τοῦ Θυμιατηρίου κατὰ τὰς κοινὰς καὶ χαρμοσύνους ἡμέρας',
	'1EBD46DD-5993-4E7F-AFA8-82A6EF3E0443',
	'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓϣⲟⲩⲣⲏϣ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲁⲧϣⲁⲓ ⲛⲉⲙ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲧⲉ ⲡⲓⲣⲁϣⲓ',
	'0A49E46C-90D2-49AC-8365-2BCB5CF72CF5',
	'لَحْنُ الْمِجْمَرَةِ فِي الْأَيَّامِ السَّنَوِيَّةِ وَأَيَّامِ الْفَرَحِ',
	'92171063-08CE-4FA6-985F-9D2A8FE2D49F',
	'The Hymn of the Censer on the Ordinary and Joyful Days',
	'7C48AF36-C49F-47C2-9D3B-374D16E9F6F2',
	'Das Lied des Weihrauchfasses an gewöhnlichen und freudigen Tagen'
);

textTheHymnOfTheCenserOnTheOrdinaryAndJoyfulDays.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnTheOrdinaryAndJoyfulDays.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnTheOrdinaryAndJoyfulDays.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnTheOrdinaryAndJoyfulDays.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnTheOrdinaryAndJoyfulDays.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnOfTheCenserOnTheOrdinaryAndJoyfulDays = registerNode<Basenode>({
	id: '2D6A4A45-6F00-42AF-80B6-05FC57CA2FC0',
	users: [],
	type: NodeType.Section,
	value: textTheHymnOfTheCenserOnTheOrdinaryAndJoyfulDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnOfTheCenserOnFastingDays = await makeMultilingualTextWithId(
	'ABD58BCF-DEEC-47E3-9BA1-3F186CA00467',
	'07FB2FE5-14AD-420A-B12B-EB77B8BD93AC',
	'Ὁ Ὕμνος τοῦ Θυμιατηρίου ἐν ἡμέραις νηστείας',
	'00F4CE97-DB94-43BB-B038-22F4D2C45394',
	'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓϣⲟⲩⲣⲏϣ ⲛ̀ⲧⲉ ⲛⲓⲉϩⲟⲟⲩ ⲛ̀ⲧⲉ ϯⲛⲏⲥⲧⲓⲁ',
	'70129D11-87FA-45E3-8064-1724C2ED1899',
	'لَحْنُ الْمِجْمَرَةِ فِي أَيَّامِ الصَّوْمِ',
	'50F90DB5-6E3B-4EFF-A928-0E19E7984247',
	'The Hymn of the Censer on Fasting Days',
	'5F91FD21-A34E-416A-AB8A-841D3C20CCAF',
	'Das Lied des Weihrauchfasses an Fastentagen'
);

textTheHymnOfTheCenserOnFastingDays.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnFastingDays.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnFastingDays.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnFastingDays.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnFastingDays.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnOfTheCenserOnFastingDays = registerNode<Basenode>({
	id: 'AE1B682C-F8F6-4BC3-9C29-4C90FB794816',
	users: [],
	type: NodeType.Section,
	value: textTheHymnOfTheCenserOnFastingDays.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHymnOfTheCenserOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast =
	await makeMultilingualTextWithId(
		'02670D72-63A0-4912-8A32-9856C9A2BE4D',
		'0828F67A-8595-42A9-A56A-FDEC2B7D6898',
		'Ὁ Ὕμνος τοῦ Θυμιατηρίου ἐν ταῖς καθημεριναῖς ἡμέραις τῆς Νηστείας τοῦ Ἰωνᾶ καὶ τῆς Μεγάλης Τεσσαρακοστῆς',
		'8AD4865A-5543-4FAE-BC8B-F3458504D7D4',
		'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓϣⲟⲩⲣⲏϣ ϧⲉⲛ ⲛⲓⲉϩⲟⲟⲩ ⲙ̀ⲡⲓϩⲱⲃ ⲛ̀ⲧⲉ ϯⲛⲏⲥⲧⲓⲁ ⲛ̀ⲧⲉ Ⲓⲱⲛⲁ ⲛⲉⲙ ϯⲛⲓϣϯ ⲛ̀ⲛⲏⲥⲧⲓⲁ',
		'AB2ED0F4-3DD6-455D-B4D7-9DDC9FFAC534',
		'لَحْنُ الْمِجْمَرَةِ فِي أَيَّامِ الْأُسْبُوعِ مِنْ صَوْمِ يُونَانَ وَالصَّوْمِ الْكَبِيرِ',
		'0EA25250-A608-45F5-8168-502D534D8498',
		'The Hymn of the Censer on the Weekdays of the Fast of Jonah and the Great Fast',
		'5DE6F903-68C1-4AB9-8F04-794AA97ABBCE',
		'Das Lied des Weihrauchfasses an den Werktagen des Jona- und großen Fastens'
	);

textTheHymnOfTheCenserOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheHymnOfTheCenserOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnOfTheCenserOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast =
	registerNode<Basenode>({
		id: '2D788E3C-156F-4C52-AB39-D089DEEC0E73',
		users: [],
		type: NodeType.Section,
		value: textTheHymnOfTheCenserOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnOfTheCross = await makeMultilingualTextWithId(
	'6B5657DA-6ADA-425D-BE93-753E3027D76B',
	'7B4DB35D-C35A-462F-A502-F513E5D1B01F',
	'Ὁ Ὕμνος τοῦ Σταυροῦ',
	'1B9ADA99-BE10-4297-B26A-33F9FCFF5927',
	'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓⲥ̀ⲧⲁⲩⲣⲟⲥ',
	'7CA93C96-B981-406D-A9FF-3C88C7AAF3F7',
	'لَحْنُ الصَّلِيبِ',
	'72F5C6BE-9243-4D92-BD8C-6905AEA81B7B',
	'The Hymn of the Cross',
	'EF3C8110-0DA2-4D71-B90F-0270AEDC2A81',
	'Das Lied des Kreuzes'
);

export const sectionTheHymnOfTheCross = registerNode<Basenode>({
	id: '198F5502-738D-4951-B887-E2629C377662',
	users: [],
	type: NodeType.Section,
	value: textTheHymnOfTheCross.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheIntercessions = await makeMultilingualTextWithId(
	'072612EE-FA51-49BF-8036-4E091B393888',
	'F36DAD68-6941-48B5-9DDF-AA711B5DD4CF',
	'Αἱ Πρεσβεῖαι',
	'9C752A26-2164-4AF3-8ECA-64B8FCA1AF57',
	'Ⲛⲓⲡ̀ⲣⲉⲥⲃⲓⲁ',
	'F4D55B45-0547-4816-8539-7A2451447686',
	'الشَّفَاعَاتُ',
	'355080DF-D67B-49C0-BA1A-539154E5B8A3',
	'The Intercessions',
	'59947448-E5B0-4A44-8426-7D302832FFBF',
	'Die Fürbitten'
);

export const sectionTheIntercessions = registerNode<Basenode>({
	id: '2F98E34A-ECE9-40FD-B494-58AF5997EB59',
	users: [],
	type: NodeType.Section,
	value: textTheIntercessions.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsBeforeTheReadingOfThePaulineEpistle, [
	[sectionTheHymnOfTheCenserOnTheOrdinaryAndJoyfulDays],
	[sectionTheHymnOfTheCenserOnFastingDays],
	[sectionTheHymnOfTheCenserOnTheWeekdaysOfTheFastOfJonahAndTheGreatFast],
	[sectionTheHymnOfTheCross],
	[sectionTheIntercessions]
]);
