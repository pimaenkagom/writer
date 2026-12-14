import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheGospelTheLitaniesAndThePrayersOfTheEleventhHour =
	await makeMultilingualTextWithId(
		'0343A099-5771-4DBA-A361-1165476D5097',
		'A1812F9B-219A-4DE0-AEE9-83F2612BBCC5',
		'Τὸ Εὐαγγέλιον, αἱ Αἰτήσεις καὶ αἱ Εὐχαὶ τῆς Ἑνδεκάτης Ὥρας',
		'4367FE07-D130-4C9F-AE17-6691484C8914',
		'Ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ ⲛⲉⲙ ⲛⲓⲧⲱⲃϩ ⲛⲉⲙ ⲛⲓϣ̀ⲗⲏⲗ ⲛ̀ⲧⲉ Ϯⲁϫⲡ ⲙ̀ⲙⲁϩⲓ̅ⲁ̅',
		'30EC407D-427F-4CF0-9CD7-ECC22E11613E',
		'الْإِنْجِيلُ وَطِلْبَاتُ وَصَلَوَاتُ السَّاعَةِ الْحَادِيَةَ عَشْرَةَ',
		'F2D1DB9A-B3ED-4904-A6D4-1E0D46370B65',
		'The Gospel, the Litanies and the Prayers of the Eleventh Hour',
		'6622043E-BECA-4437-A74C-49E5CA57676B',
		'Das Evangelium, die Bitten und Gebete der Elften Stunde'
	);

textTheGospelTheLitaniesAndThePrayersOfTheEleventhHour.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheEleventhHour.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheEleventhHour.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheEleventhHour.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheEleventhHour.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheGospelTheLitaniesAndThePrayersOfTheEleventhHour = registerNode<Basenode>({
	id: 'C809A449-DFB5-434A-ABA9-63434B99DF4C',
	users: [],
	type: NodeType.Chapter,
	value: textTheGospelTheLitaniesAndThePrayersOfTheEleventhHour.id,
	valueType: ContentType.MultilingualText,
	children: []
});
