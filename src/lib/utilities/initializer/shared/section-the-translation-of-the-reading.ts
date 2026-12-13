import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheTranslationOfTheReading = await makeMultilingualTextWithId(
	'AD3A7D9A-C1C8-4803-909F-A095675CA1EA',
	'0725351B-2266-48CD-B9D6-B6CA564EE35C',
	'Ἡ Ἑρμηνεία τῆς Ἀναγνώσεως',
	'6EB3EF38-F8C2-4B46-B760-7F5AC713CEDB',
	'Ϯⲁⲣⲙⲏⲛⲓⲁ ⲛ̀ⲧⲉ ⲡ̀ⲱϣ',
	'EE205DC6-8FE3-4CFD-B5D4-4D73D20C3C84',
	'تَرْجَمَةُ الْقِرَاءَةِ',
	'0E94377A-1052-4C92-9331-C779F871B23B',
	'The Translation of the Reading',
	'C8BB3F8C-7E47-4E63-BC71-9056D39B266E',
	'Die Übersetzung der Lesung'
);

export const sectionTheTranslationOfTheReading = registerNode<Basenode>({
	id: '2331943B-C5FD-4BED-A544-6C5E52777E33',
	users: [],
	type: NodeType.Section,
	value: textTheTranslationOfTheReading.id,
	valueType: ContentType.MultilingualText,
	children: []
});
