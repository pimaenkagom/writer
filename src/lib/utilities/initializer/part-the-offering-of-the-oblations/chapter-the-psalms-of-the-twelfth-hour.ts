import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textThePsalmsOfTheTwelfthHour = await makeMultilingualTextWithId(
	'E7417CCA-D889-4D7C-B78F-0F233F446F16',
	'4303CAFD-9AD1-4619-9CC7-0A5FBDD52228',
	'Οἱ Ψαλμοὶ τῆς Δωδεκάτης Ὥρας',
	'FF34B80F-E081-45DF-AAFC-E5D6DC2AEBBA',
	'Ⲛⲓⲯⲁⲗⲙⲟⲥ ⲛ̀ⲧⲉ Ϯⲁϫⲡ ⲙ̀ⲙⲁϩⲓ̅ⲃ̅',
	'84CA3AA1-CC2D-49C4-A7DF-8349F2F6E435',
	'مَزَامِيرُ السَّاعَةِ الثَّانِيَةَ عَشْرَةَ',
	'FD99CB2D-A705-4961-BF26-B0BBE7DD6129',
	'The Psalms of the Twelfth Hour',
	'41180334-15C9-4F06-BD42-52FE63C08FE6',
	'Die Psalmen der Zwölften Stunde'
);

export const chapterThePsalmsOfTheTwelfthHour = registerNode<Basenode>({
	id: '8834A5DD-F385-4C0F-8A1F-205F3C6D8F93',
	users: [],
	type: NodeType.Chapter,
	value: textThePsalmsOfTheTwelfthHour.id,
	valueType: ContentType.MultilingualText,
	children: []
});
