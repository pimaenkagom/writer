import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textThePsalmsOfTheEleventhHour = await makeMultilingualTextWithId(
	'84AC7371-AD7D-417A-8202-F479F632523C',
	'32B2F467-6990-43D9-B2EB-D5BBB6990C5D',
	'Οἱ Ψαλμοὶ τῆς Ἑνδεκάτης Ὥρας',
	'E2427A38-9EC1-4667-B804-A518C757A708',
	'Ⲛⲓⲯⲁⲗⲙⲟⲥ ⲛ̀ⲧⲉ Ϯⲁϫⲡ ⲙ̀ⲙⲁϩⲓ̅ⲁ̅',
	'2FE188A4-1B26-4142-8844-E820C62BD0B7',
	'مَزَامِيرُ السَّاعَةِ الْحَادِيَةَ عَشْرَةَ',
	'BC4D5245-46C1-499C-8A66-A8FCA948AF19',
	'The Psalms of the Eleventh Hour',
	'8622B9A5-49AB-49C6-BE75-D6F83FD08326',
	'Die Psalmen der Elften Stunde'
);

export const chapterThePsalmsOfTheEleventhHour = registerNode<Basenode>({
	id: 'F409BA49-0E59-4904-8E5D-8D0439F57FB7',
	users: [],
	type: NodeType.Chapter,
	value: textThePsalmsOfTheEleventhHour.id,
	valueType: ContentType.MultilingualText,
	children: []
});
