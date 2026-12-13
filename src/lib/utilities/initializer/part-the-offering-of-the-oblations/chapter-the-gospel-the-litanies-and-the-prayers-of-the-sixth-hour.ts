import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheGospelTheLitaniesAndThePrayersOfTheSixthHour = await makeMultilingualTextWithId(
	'6D7FA48D-BB01-42D3-8447-78E1056DBD5B',
	'B85F8A27-1ECC-4A91-9863-1AAF658CF475',
	'Τὸ Εὐαγγέλιον, αἱ Αἰτήσεις καὶ αἱ Εὐχαὶ τῆς Ἕκτης Ὥρας',
	'77D98D2E-A04F-4EFF-B6A9-EB20F4279B46',
	'Ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ ⲛⲉⲙ ⲛⲓⲧⲱⲃϩ ⲛⲉⲙ ⲛⲓϣ̀ⲗⲏⲗ ⲛ̀ⲧⲉ Ϯⲁϫⲡ ⲙ̀ⲙⲁϩⲋ̅',
	'446F60F2-F9E9-4B83-BEB8-5E2FE898AB88',
	'الْإِنْجِيلُ وَطَلَبَاتُ وَصَلَوَاتُ السَّاعَةِ السَّادِسَةِ',
	'783CDF72-01C2-4D82-9960-5D49434B6F0A',
	'The Gospel, the Litanies and the Prayers of the Sixth Hour',
	'0CF83214-EB82-4CC4-890B-37D29D62347B',
	'Das Evangelium, die Bitten und Gebete der Sechsten Stunde'
);

textTheGospelTheLitaniesAndThePrayersOfTheSixthHour.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheSixthHour.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheSixthHour.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheSixthHour.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheGospelTheLitaniesAndThePrayersOfTheSixthHour.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheGospelTheLitaniesAndThePrayersOfTheSixthHour = registerNode<Basenode>({
	id: '913FF446-4613-4527-ABC3-1F54CA97C104',
	users: [],
	type: NodeType.Chapter,
	value: textTheGospelTheLitaniesAndThePrayersOfTheSixthHour.id,
	valueType: ContentType.MultilingualText,
	children: []
});
