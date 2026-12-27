import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithIdWithoutGreek } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnAllYouHeavenlyOrders = await makeMultilingualTextWithIdWithoutGreek(
	'6AED5FF5-4225-4129-8068-A12558228F8F',
	'499D29BC-21AF-4106-BA59-1A7BF548FFEA',
	'Ⲡⲓϫⲱ ϫⲉ Ⲛⲓⲭⲟⲣⲟⲥ ⲧⲏⲣⲟⲩ ⲛ̀ⲛⲁⲛⲓⲫⲏⲟⲩⲓ',
	'DF981BF7-775D-4790-891F-F59B431D79DF',
	'اللَّحْنُ يَا كُلَّ الصُّفُوفِ السَّمَائِيِّينَ',
	'016CCEB1-C660-4FE7-9092-7528C4D297DC',
	'The Hymn All You Heavenly Orders',
	'49119587-8CDE-454C-9390-15211CD90CE0',
	'Das Lied All ihr himmlischen Scharen'
);

textTheHymnAllYouHeavenlyOrders.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnAllYouHeavenlyOrders.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnAllYouHeavenlyOrders.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnAllYouHeavenlyOrders.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnAllYouHeavenlyOrders = registerNode<Basenode>({
	id: 'FB9DD02F-F3F2-4AF7-8B37-7DC410F7BB98',
	users: [],
	type: NodeType.Section,
	value: textTheHymnAllYouHeavenlyOrders.id,
	valueType: ContentType.MultilingualText,
	children: []
});
