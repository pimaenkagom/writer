import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithIdWithoutGreek } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnAllTheChoirs = await makeMultilingualTextWithIdWithoutGreek(
	'A1E1CA80-FC51-42C1-86A8-1E3ADD5EBB9D',
	'0BAE0AC0-2BEA-4857-9D98-2F761CA1F855',
	'Ⲡⲓϫⲱ ϫⲉ Ⲕⲁⲧⲁ ⲛⲓⲭⲟⲣⲟⲥ',
	'7174A6CB-62F1-4BBD-902E-261928B23F78',
	'اللَّحْنُ كُلُّ الصُّفُوفِ',
	'97BF595A-D730-44F3-825E-6F534135870B',
	'The Hymn All the Choirs',
	'6257C024-C641-4E7C-B9B1-CB2EEF042C5E',
	'Das Lied All die Chöre'
);

export const sectionTheHymnAllTheChoirs = registerNode<Basenode>({
	id: 'D8062EA9-637F-4F65-9B54-BC3F8C1FD653',
	users: [],
	type: NodeType.Section,
	value: textTheHymnAllTheChoirs.id,
	valueType: ContentType.MultilingualText,
	children: []
});
