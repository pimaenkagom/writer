import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnBlessedIsHeWhoComesInTheNameOfTheLord = await makeMultilingualTextWithId(
	'F0F767C4-6D47-4137-B7B2-DB123D57755C',
	'2DB7E242-191A-4AF3-99A4-7BA3365F0E0C',
	'Ὁ Ὕμνος Εὐλογημένος ὁ ἐρχόμενος ἐν ὀνόματι Κυρίου',
	'7DA68FD0-5957-4F81-9C38-B4C1406BFC7D',
	'Ⲡⲓϫⲱ ϫⲉ Ⲉⲩⲗⲟⲅⲏⲙⲉⲛⲟⲥ ⲟ̀ ⲉⲣⲭⲟⲙⲉⲛⲟⲥ ⲉⲛ ⲟ̀ⲛⲟⲙⲁⲧⲓ Ⲕⲩⲣⲓⲟⲩ',
	'71F5C20D-698F-41E2-8706-F6F3238F9CA4',
	'اللَّحْنُ مُبَارَكٌ الآتِي بِاسْمِ الرَّبِّ',
	'B2D7D844-1BB6-4C1E-9C73-8E7BD6D492A0',
	'The Hymn Blessed Is He Who Comes in the Name of the Lord',
	'8A554695-81F0-49C1-9528-3F1F9C4C824A',
	'Das Lied Gesegnet sei er, der kommt im Namen des Herrn'
);

export const sectionTheHymnBlessedIsHeWhoComesInTheNameOfTheLord = registerNode<Basenode>({
	id: 'CD218E32-811B-4E80-9E23-4DA2EFB56588',
	users: [],
	type: NodeType.Section,
	value: textTheHymnBlessedIsHeWhoComesInTheNameOfTheLord.id,
	valueType: ContentType.MultilingualText,
	children: []
});
