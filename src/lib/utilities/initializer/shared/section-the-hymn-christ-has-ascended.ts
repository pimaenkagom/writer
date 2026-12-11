import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnChristHasAscended = await makeMultilingualTextWithId(
	'8C59D05F-B09F-4DE1-A1F3-A6811B4ABC43',
	'0F554AE0-AE5F-469A-AA45-F2016296E632',
	'Ὁ Ὕμνος Χριστὸς Ἀνελήφθη',
	'8A576AC4-E64C-4961-9571-D87F92977437',
	'Ⲡⲓϫⲱ ϫⲉ Ⲭ̀ⲣⲓⲥⲧⲟⲥ ⲁ̀ⲛⲁⲗⲏⲯⲓⲛ',
	'9778D508-21C9-4300-BEA0-E8C349164E6E',
	'اللَّحْنُ الْمَسِيحُ صَعِدَ',
	'3C193BD3-ED4A-432E-920A-9FAC0A40BCAB',
	'The Hymn Christ Has Ascended',
	'0A18CF0E-C241-4793-AE7F-56B36178D26A',
	'Das Lied Christus ist aufgefahren'
);

export const sectionTheHymnChristHasAscended = registerNode<Basenode>({
	id: 'B6D44DC2-500F-45E3-8233-5C34FCFEAF43',
	users: [],
	type: NodeType.Section,
	value: textTheHymnChristHasAscended.id,
	valueType: ContentType.MultilingualText,
	children: []
});
