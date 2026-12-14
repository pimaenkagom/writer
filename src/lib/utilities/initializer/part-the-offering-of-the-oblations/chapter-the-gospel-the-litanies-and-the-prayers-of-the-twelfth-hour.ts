import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheGospelTheLitaniesAndThePrayersOfTheTwelfthHour =
	await makeMultilingualTextWithId(
		'9F0F8800-736C-41D2-BC3B-58E69B4C38D1',
		'A5A5C08A-F237-4407-B883-2B978A0BA3AD',
		'Τὸ Εὐαγγέλιον, αἱ Αἰτήσεις καὶ αἱ Εὐχαὶ τῆς Δωδεκάτης Ὥρας',
		'05E0C22C-5C88-48EE-A68C-8C3FD3EDE3BE',
		'Ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ ⲛⲉⲙ ⲛⲓⲧⲱⲃϩ ⲛⲉⲙ ⲛⲓϣ̀ⲗⲏⲗ ⲛ̀ⲧⲉ Ϯⲁϫⲡ ⲙ̀ⲙⲁϩⲓ̅ⲃ̅',
		'138CED05-ABF7-4519-B6B8-1AFBE974880E',
		'الْإِنْجِيلُ وَطِلْبَاتُ وَصَلَوَاتُ السَّاعَةِ الثَّانِيَةَ عَشْرَةَ',
		'966F46EB-8A6C-4B93-ABE6-DD1DEF7D65BD',
		'The Gospel, the Litanies and the Prayers of the Twelfth Hour',
		'ACA47273-B8A3-46D2-A05A-57FACD5469C7',
		'Das Evangelium, die Bitten und Gebete der Zwölften Stunde'
	);

textTheGospelTheLitaniesAndThePrayersOfTheTwelfthHour.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheTwelfthHour.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheTwelfthHour.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheTwelfthHour.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheTwelfthHour.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheGospelTheLitaniesAndThePrayersOfTheTwelfthHour = registerNode<Basenode>({
	id: '02FE91C9-1F11-410B-9A6C-76391AE781A8',
	users: [],
	type: NodeType.Chapter,
	value: textTheGospelTheLitaniesAndThePrayersOfTheTwelfthHour.id,
	valueType: ContentType.MultilingualText,
	children: []
});
