import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnChristIsRisen = await makeMultilingualTextWithId(
	'6A561924-5D81-4220-A611-F322C1D0A59C',
	'52255CEC-1792-456A-8B9D-F0DC18275522',
	'Ὁ Ὕμνος Χριστὸς Ἀνέστη',
	'4A91B258-3B59-47F9-A725-34A944E7896D',
	'Ⲡⲓϫⲱ ϫⲉ Ⲭ̀ⲣⲓⲥⲧⲟⲥ ⲁ̀ⲛⲉⲥⲧⲏ',
	'41FC44BF-1D8B-47F4-9068-044142EC3EA1',
	'اللَّحْنُ الْمَسِيحُ قَامَ',
	'BA7B8609-4847-4804-80E7-4E04795C8721',
	'The Hymn Christ Is Risen',
	'8626B8A1-9EC7-423F-B65C-9D693DDF8201',
	'Das Lied Christus ist auferstanden'
);

export const sectionTheHymnChristIsRisen = registerNode<Basenode>({
	id: 'C5127270-E3EB-4447-9665-1841A870B6EB',
	users: [],
	type: NodeType.Section,
	value: textTheHymnChristIsRisen.id,
	valueType: ContentType.MultilingualText,
	children: []
});
