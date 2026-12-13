import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { chapterAgios } from '$lib/utilities/initializer/part-the-liturgy-of-the-faithful/chapter-agios';
import { chapterTheAnaphora } from '$lib/utilities/initializer/part-the-liturgy-of-the-faithful/chapter-the-anaphora';
import { chapterTheBreakingOfTheBread } from '$lib/utilities/initializer/part-the-liturgy-of-the-faithful/chapter-the-breaking-of-the-bread';
import { chapterTheCommemorationOfTheSaints } from '$lib/utilities/initializer/part-the-liturgy-of-the-faithful/chapter-the-commemoration-of-the-saints';
import { chapterTheConfession } from '$lib/utilities/initializer/part-the-liturgy-of-the-faithful/chapter-the-confession';
import { chapterTheDistributionOfTheMysteries } from '$lib/utilities/initializer/part-the-liturgy-of-the-faithful/chapter-the-distribution-of-the-mysteries';
import { chapterTheFaith } from '$lib/utilities/initializer/part-the-liturgy-of-the-faithful/chapter-the-faith';
import { chapterTheLitanies } from '$lib/utilities/initializer/part-the-liturgy-of-the-faithful/chapter-the-litanies';
import { chapterTheReconciliation } from '$lib/utilities/initializer/part-the-liturgy-of-the-faithful/chapter-the-reconciliation';
import { chapterTheWordsOfInstitution } from '$lib/utilities/initializer/part-the-liturgy-of-the-faithful/chapter-the-words-of-institution';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheLiturgyOfTheFaithful = await makeMultilingualTextWithId(
	'3D13ECE5-662E-4052-8C72-0847F405A541',
	'7C6E2990-DA5D-4D96-8CD9-AB9381F98096',
	'Ἡ Λειτουργία τῶν Πιστῶν',
	'0E9F1139-2E53-4981-ABEA-A7D850D36143',
	'Ϯⲗⲓⲧⲟⲩⲣⲅⲓⲁ ⲛ̀ⲧⲉ ⲛⲓⲡⲓⲥⲧⲟⲥ',
	'55C0286A-70C3-4B14-951E-0DDA1E2A7FAE',
	'قُدَّاسُ الْمُؤْمِنِينَ',
	'F06D6CEE-4CA8-471C-8298-7FBDAF3C4283',
	'The Liturgy of the Faithful',
	'98462255-4C72-4D6C-857F-766ABCFF9C29',
	'Die Liturgie der Gläubigen'
);

export const partTheLiturgyOfTheFaithful = registerNode<Basenode>({
	id: 'A02E3E6F-B76F-4A8F-A299-04E538E7476A',
	users: [],
	type: NodeType.Part,
	value: textTheLiturgyOfTheFaithful.id,
	valueType: ContentType.MultilingualText,
	children: [[]]
});

setChildren(partTheLiturgyOfTheFaithful, [
	[chapterTheFaith],
	[chapterTheReconciliation],
	[chapterTheAnaphora],
	[chapterAgios],
	[chapterTheWordsOfInstitution],
	[chapterTheLitanies],
	[chapterTheCommemorationOfTheSaints],
	[chapterTheBreakingOfTheBread],
	[chapterTheConfession],
	[chapterTheDistributionOfTheMysteries]
]);
