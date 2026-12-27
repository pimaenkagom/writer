import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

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
