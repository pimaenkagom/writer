import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textThePsalmsOfTheThirdHour = await makeMultilingualTextWithId(
	'08FB4B66-93B3-4625-AD17-E12B5D5480D3',
	'6BB3BC56-933E-4708-8032-0BF679646FB3',
	'Οἱ Ψαλμοὶ τῆς Τρίτης Ὥρας',
	'F7D5131F-2490-4DBE-AB20-26301D70AC80',
	'Ⲛⲓⲯⲁⲗⲙⲟⲥ ⲛ̀ⲧⲉ Ϯⲁϫⲡ ⲙ̀ⲙⲁϩⲅ̅',
	'46F4DF4C-0D10-417B-87B1-C10278C738DA',
	'مَزَامِيرُ السَّاعَةِ الثَّالِثَةِ',
	'C59E9A3F-E90A-411E-9869-0E388AC98B50',
	'The Psalms of the Third Hour',
	'5B56AAE0-42FB-4771-A758-54FEB580337E',
	'Die Psalmen der Dritten Stunde'
);

export const chapterThePsalmsOfTheThirdHour = registerNode<Basenode>({
	id: 'E916BEAA-58E5-4684-89A0-A09CF09F4BBF',
	users: [],
	type: NodeType.Chapter,
	value: textThePsalmsOfTheThirdHour.id,
	valueType: ContentType.MultilingualText,
	children: []
});
