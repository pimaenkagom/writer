import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheGospelTheLitaniesAndThePrayersOfTheVeil = await makeMultilingualTextWithId(
	'CFCF5AC4-6F73-4675-8F23-E5EF2AEAB392',
	'32370D6C-BF3E-470D-BADE-45D7A8089183',
	'Τὸ Εὐαγγέλιον, αἱ Αἰτήσεις καὶ αἱ Εὐχαὶ τοῦ Καταπετάσματος',
	'3EEC1933-1BA0-4894-BD99-E4528E7445DE',
	'Ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ ⲛⲉⲙ ⲛⲓⲧⲱⲃϩ ⲛⲉⲙ ⲛⲓϣ̀ⲗⲏⲗ ⲛ̀ⲧⲉ ⲡⲓⲕⲁⲧⲁⲡⲉⲧⲁⲥⲙⲁ',
	'EDF54F95-E671-4F44-BF70-061A06B7EE85',
	'الْإِنْجِيلُ وَطِلْبَاتُ وَصَلَوَاتُ السِّتَارِ',
	'BFFCF48B-9CC2-4BF0-9CC8-279FF681A972',
	'The Gospel, the Litanies and the Prayers of the Veil',
	'22395B84-7CC1-4562-9907-2C2DBFE1AFB4',
	'Das Evangelium, die Bitten und Gebete des Schleiers'
);

textTheGospelTheLitaniesAndThePrayersOfTheVeil.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheVeil.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheVeil.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheVeil.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheVeil.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheGospelTheLitaniesAndThePrayersOfTheVeil = registerNode<Basenode>({
	id: '42F5EF31-6F83-4318-B96F-15B9BE115A95',
	users: [],
	type: NodeType.Chapter,
	value: textTheGospelTheLitaniesAndThePrayersOfTheVeil.id,
	valueType: ContentType.MultilingualText,
	children: []
});
