import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnWhenTheStoneWasSealedByTheJews = await makeMultilingualTextWithId(
	'8A580037-448C-4001-ABEE-B761FB676CE5',
	'528B8B64-9DF1-4AFE-BF52-3FE22A6406D1',
	'Ὁ Ὕμνος Τοῦ λίθου σφραγισθέντος ὑπὸ τῶν Ἰουδαίων',
	'2DC050E9-29B6-4206-ADA1-BADBD88A43B2',
	'Ⲡⲓϫⲱ ϫⲉ Ⲧⲟⲩ ⲗⲓⲑⲟⲩ ⲥ̀ⲫⲣⲁⲅⲓⲥⲑⲉⲛⲧⲟⲥ ⲩ̀ⲡⲟ ⲧⲱⲛ Ⲓⲟⲩⲇⲉⲱⲛ',
	'1097802B-1D12-44A2-96C0-044D8922DB47',
	'اللَّحْنُ لَمَّا خُتِمَ الْحَجَرُ مِنَ الْيَهُودِ',
	'FF585B70-6F17-4857-8025-64BE611AFC53',
	'The Hymn When the Stone Was Sealed by the Jews',
	'0B71B142-1348-4CCD-8527-C80BB68E7C23',
	'Das Lied Als der Stein von den Juden versiegelt war'
);

export const sectionTheHymnWhenTheStoneWasSealedByTheJews = registerNode<Basenode>({
	id: '42BB251A-A3A4-44B4-8980-48B8312F32BB',
	users: [],
	type: NodeType.Section,
	value: textTheHymnWhenTheStoneWasSealedByTheJews.id,
	valueType: ContentType.MultilingualText,
	children: []
});
