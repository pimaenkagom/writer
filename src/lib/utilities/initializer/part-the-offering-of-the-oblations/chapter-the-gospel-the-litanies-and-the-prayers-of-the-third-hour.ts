import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheGospelTheLitaniesAndThePrayersOfTheThirdHour = await makeMultilingualTextWithId(
	'6F4A52F2-F8B8-49DB-B6A5-345017F9FCEB',
	'1838758C-4E6E-4A0D-B7BA-66F1ABE4C75F',
	'Τὸ Εὐαγγέλιον, αἱ Αἰτήσεις καὶ αἱ Εὐχαὶ τῆς Τρίτης Ὥρας',
	'35263FC9-C21B-4950-B15D-0EFD341530DC',
	'Ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ ⲛⲉⲙ ⲛⲓⲧⲱⲃϩ ⲛⲉⲙ ⲛⲓϣ̀ⲗⲏⲗ ⲛ̀ⲧⲉ Ϯⲁϫⲡ ⲙ̀ⲙⲁϩⲅ̅',
	'4110ADD8-CC92-4556-8845-E257BAD1B9D1',
	'الْإِنْجِيلُ وَطِلْبَاتُ وَصَلَوَاتُ السَّاعَةِ الثَّالِثَةِ',
	'7510B9E1-25E2-459D-A117-4BDED64434DC',
	'The Gospel, the Litanies and the Prayers of the Third Hour',
	'4DE1EBDD-31EE-493D-9949-90EB3918D0CF',
	'Das Evangelium, die Bitten und Gebete der Dritten Stunde'
);

textTheGospelTheLitaniesAndThePrayersOfTheThirdHour.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheThirdHour.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheThirdHour.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheThirdHour.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheThirdHour.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheGospelTheLitaniesAndThePrayersOfTheThirdHour = registerNode<Basenode>({
	id: '617B9FE6-B27F-4D08-9A15-105E806CD47B',
	users: [],
	type: NodeType.Chapter,
	value: textTheGospelTheLitaniesAndThePrayersOfTheThirdHour.id,
	valueType: ContentType.MultilingualText,
	children: []
});
