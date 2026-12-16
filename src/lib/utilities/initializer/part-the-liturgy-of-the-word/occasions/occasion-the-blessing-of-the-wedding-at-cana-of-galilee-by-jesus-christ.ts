import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import {
	makeMultilingualTextWithId,
	makeMultilingualTextWithIdWithoutGreek,
	setChildren
} from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChristBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'CF117502-BE61-4C66-BE48-1010D835AAF8',
		'2621B25C-B7BC-4809-9D49-9FFD3857AA70',
		'Οἱ Ὕμνοι διὰ τὴν Εὐλογίαν τοῦ Γάμου ἐν Κανᾷ τῆς Γαλιλαίας ὑπὸ Ἰησοῦ Χριστοῦ πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'DC102C64-56EE-4125-8F3B-125FC5A8781B',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ⲡⲓⲥⲙⲟⲩ ⲛ̀ⲧⲉ ⲡⲓϩⲱⲡ ϧⲉⲛ Ⲕⲁⲛⲁ ⲛ̀ⲧⲉ Ϯⲅⲁⲗⲓⲗⲉⲁ ⲉ̀ⲃⲟⲗϩⲓⲧⲉⲛ Ⲓⲏⲥⲟⲩⲥ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'1907C17D-4650-4EDA-8FD4-6575828EAE38',
		'أَلْحَانُ مُبَارَكَةِ يَسُوعَ الْمَسِيحِ عُرْسَ قَانَا الْجَلِيلِ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'00A16D7C-4071-4003-9329-E0A0A6681564',
		'The Hymns for the Blessing of the Wedding at Cana of Galilee by Jesus Christ before the Reading of the Psalm and the Gospel',
		'6839D1CB-B1DC-4D16-A94C-66EFDB2F43B1',
		'Die Lieder für die Segnung der Hochzeit zu Kana in Galiläa durch Jesus Christus vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChristBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChristBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChristBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChristBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChristBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChristBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: 'DE8BBBCD-A3C6-4761-A1A9-C75B7936BE6C',
		users: [],
		type: NodeType.Chapter,
		value:
			textTheHymnsForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChristBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHymnAllThePlacesOfJericho = await makeMultilingualTextWithIdWithoutGreek(
	'B2155CCB-A995-4A18-AFA4-864DC2454966',
	'AFA8922D-89A2-45A6-B683-7155ABB21D8F',
	'Ⲡⲓϫⲱ ϫⲉ Ⲛⲓⲭⲱⲣⲁ ⲧⲏⲣⲟⲩ ⲛ̀ⲧⲉ Ⲓⲉⲣⲓⲭⲱ',
	'5AB6543E-2D18-4332-83C0-4B6CB09A7FC2',
	'اللَّحْنُ يَا كُلَّ أَرِيحَا',
	'9289EE30-8558-46E1-89F3-CD7BE40D28E3',
	'The Hymn All the Places of Jericho',
	'284A754A-B52E-4E46-9F86-C0F0251EEB63',
	'Das Lied All die Orte von Jericho'
);

export const sectionTheHymnAllThePlacesOfJericho = registerNode<Basenode>({
	id: '99ACF113-84AC-43EB-8921-6566976F830D',
	users: [],
	type: NodeType.Section,
	value: textTheHymnAllThePlacesOfJericho.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheParalexForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChrist =
	await makeMultilingualTextWithId(
		'27F8EC61-8F5B-4264-9FFD-F2936916FDFB',
		'12F65DC2-F701-4E9D-9D4C-11C152E404AE',
		'Ἡ Παράλεξις διὰ τὴν Εὐλογίαν τοῦ Γάμου ἐν Κανᾷ τῆς Γαλιλαίας ὑπὸ Ἰησοῦ Χριστοῦ',
		'94050B1E-BCA5-41D5-B07F-AB2D97795B19',
		'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ⲡⲓⲥⲙⲟⲩ ⲛ̀ⲧⲉ ⲡⲓϩⲱⲡ ϧⲉⲛ Ⲕⲁⲛⲁ ⲛ̀ⲧⲉ Ϯⲅⲁⲗⲓⲗⲉⲁ ⲉ̀ⲃⲟⲗϩⲓⲧⲉⲛ Ⲓⲏⲥⲟⲩⲥ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
		'8E74C382-33ED-4724-80BF-A53C968DBC0F',
		'الْبَرْلُكْسُ لِمُبَارَكَةِ يَسُوعَ الْمَسِيحِ عُرْسَ قَانَا الْجَلِيلِ',
		'933B3EF4-C168-4861-A4BA-E15AC76D473B',
		'The Paralex for the Blessing of the Wedding at Cana of Galilee by Jesus Christ',
		'078E9534-F2C2-4EDC-92D4-5672C92F7C98',
		'Der Paralex für die Segnung der Hochzeit zu Kana in Galiläa durch Jesus Christus'
	);

textTheParalexForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChrist.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChrist.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChrist.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChrist.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChrist.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChrist =
	registerNode<Basenode>({
		id: '5A05B0E2-4E45-4891-B532-47219915FD75',
		users: [],
		type: NodeType.Section,
		value: textTheParalexForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChrist.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

setChildren(
	chapterTheHymnsForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChristBeforeTheReadingOfThePsalmAndTheGospel,
	[
		[sectionTheHymnAllThePlacesOfJericho],
		[sectionTheParalexForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChrist]
	]
);
