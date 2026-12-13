import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textThePsalmsOfTheSixthHour = await makeMultilingualTextWithId(
	'994C2A3B-2FF3-4579-9377-970C8BC1612C',
	'0778E6A2-22F9-48B1-BB1E-8C5BA5C87D65',
	'Οἱ Ψαλμοὶ τῆς Ἕκτης Ὥρας',
	'33871D97-0722-486B-BEDB-F90223E6B603',
	'Ⲛⲓⲯⲁⲗⲙⲟⲥ ⲛ̀ⲧⲉ Ϯⲁϫⲡ ⲙ̀ⲙⲁϩⲋ̅',
	'456EA6BF-EE44-470C-9132-73901281AFE8',
	'مَزَامِيرُ السَّاعَةِ السَّادِسَةِ',
	'0EAB198E-0D25-49DD-B441-D693D858BD41',
	'The Psalms of the Sixth Hour',
	'3A52364D-C38D-4F4C-ADAC-E8E7FDF744A2',
	'Die Psalmen der Sechsten Stunde'
);

export const chapterThePsalmsOfTheSixthHour = registerNode<Basenode>({
	id: 'CB063C83-D2F1-4BD4-B7F7-817D8BCD901A',
	users: [],
	type: NodeType.Chapter,
	value: textThePsalmsOfTheSixthHour.id,
	valueType: ContentType.MultilingualText,
	children: []
});
