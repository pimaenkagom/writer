import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnLetWhatIsInHeavenRejoice = await makeMultilingualTextWithId(
	'C7E546C5-F363-423C-8438-F13D333AC37C',
	'8613BB1F-CE00-4B41-88F6-3998A6EBDE53',
	'Ὁ Ὕμνος Εὐφραινέσθω τὰ οὐράνια',
	'B9EF197D-74EF-4EB4-8F0F-CBFA25314EC1',
	'Ⲡⲓϫⲱ ϫⲉ Ⲉⲩⲫⲣⲉⲛⲉⲥⲑⲱ ⲧⲁ ⲟⲩⲣⲁⲛⲓⲁ',
	'B96921B2-4C46-48E5-A76E-9AACCB6FF0C5',
	'اللَّحْنُ لِتَفْرَحِ السَّمَاوِيَّاتُ',
	'A2747C51-0806-4D9D-8B60-A635EC877C50',
	'The Hymn Let What Is in Heaven Rejoice',
	'01BD0A15-2B3F-4C19-95DC-16479DB60168',
	'Das Lied Es freue sich, was im Himmel ist'
);

export const sectionTheHymnLetWhatIsInHeavenRejoice = registerNode<Basenode>({
	id: '66DA84FF-73B1-4F8C-B4FE-946AE30B0C20',
	users: [],
	type: NodeType.Section,
	value: textTheHymnLetWhatIsInHeavenRejoice.id,
	valueType: ContentType.MultilingualText,
	children: []
});
