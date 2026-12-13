import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textThePsalmsOfTheNinthHour = await makeMultilingualTextWithId(
	'2194818E-2653-4ABD-B89F-EA81A4647735',
	'A41FE595-32F8-417E-BC02-E3025C6D4587',
	'Οἱ Ψαλμοὶ τῆς Ἐνάτης Ὥρας',
	'5A966F31-0CAC-4B4A-90FA-D374E6E8F676',
	'Ⲛⲓⲯⲁⲗⲙⲟⲥ ⲛ̀ⲧⲉ Ϯⲁϫⲡ ⲙ̀ⲙⲁϩⲑ̅',
	'6A3C8620-E156-4EEE-8B2B-91E6AB7F85C4',
	'مَزَامِيرُ السَّاعَةِ التَّاسِعَةِ',
	'C95439DE-4CBF-4113-8E6C-AC0C008EE75F',
	'The Psalms of the Ninth Hour',
	'EB8871B5-F5AC-454E-AAC9-A242F5926CB0',
	'Die Psalmen der Neunten Stunde'
);

export const chapterThePsalmsOfTheNinthHour = registerNode<Basenode>({
	id: '75035897-7DEE-47A1-B731-2FC9CF8C4A6E',
	users: [],
	type: NodeType.Chapter,
	value: textThePsalmsOfTheNinthHour.id,
	valueType: ContentType.MultilingualText,
	children: []
});
