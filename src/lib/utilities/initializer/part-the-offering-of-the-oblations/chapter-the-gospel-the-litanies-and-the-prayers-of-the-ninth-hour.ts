import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheGospelTheLitaniesAndThePrayersOfTheNinthHour = await makeMultilingualTextWithId(
	'E97A240C-26A8-4477-830F-4CE7276FAB10',
	'AC9760FF-8A35-4D9B-8B61-E58143BAE46E',
	'Τὸ Εὐαγγέλιον, αἱ Αἰτήσεις καὶ αἱ Εὐχαὶ τῆς Ἐνάτης Ὥρας',
	'D1B39195-956F-41B1-92BE-1C2854B3567D',
	'Ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ ⲛⲉⲙ ⲛⲓⲧⲱⲃϩ ⲛⲉⲙ ⲛⲓϣ̀ⲗⲏⲗ ⲛ̀ⲧⲉ Ϯⲁϫⲡ ⲙ̀ⲙⲁϩⲑ̅',
	'0BD19676-04D2-4FA4-8670-8C602456B06A',
	'الْإِنْجِيلُ وَطِلْبَاتُ وَصَلَوَاتُ السَّاعَةِ التَّاسِعَةِ',
	'81C0D85A-C964-47AB-B486-83F74AEE1D09',
	'The Gospel, the Litanies and the Prayers of the Ninth Hour',
	'ED0E9E01-C8A5-4F88-869B-0E353DF14309',
	'Das Evangelium, die Bitten und Gebete der Neunten Stunde'
);

textTheGospelTheLitaniesAndThePrayersOfTheNinthHour.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheNinthHour.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheNinthHour.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheNinthHour.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheNinthHour.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheGospelTheLitaniesAndThePrayersOfTheNinthHour = registerNode<Basenode>({
	id: '310A8D40-29C4-41AC-8EB8-B4BE8C699545',
	users: [],
	type: NodeType.Chapter,
	value: textTheGospelTheLitaniesAndThePrayersOfTheNinthHour.id,
	valueType: ContentType.MultilingualText,
	children: []
});
