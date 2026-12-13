import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheBreakingOfTheBread = await makeMultilingualTextWithId(
	'927F50F7-D3DF-40AC-85FF-1AC6296E8498',
	'B5F0F86E-7A9E-4AE9-A901-448C6213AD05',
	'Ὁ Κλασμὸς τοῦ Ἄρτου',
	'7B397A7A-5B5D-42D2-A42D-A95507A6CD4A',
	'Ⲡⲓⲫⲱϣ ⲛ̀ⲧⲉ ⲡⲓⲱⲓⲕ',
	'143C9642-4643-45BB-9A0D-565C0BF31CFF',
	'الْقَسْمَةُ',
	'FB99046B-2D9B-44C9-AEC4-ECEEBC65FEE8',
	'The Breaking of the Bread',
	'44236651-A47F-4C50-93EB-86A12288A5C5',
	'Das Brechen des Brotes'
);

export const chapterTheBreakingOfTheBread = registerNode<Basenode>({
	id: '546D237B-152E-4696-86BA-FFDC2401B8B2',
	users: [],
	type: NodeType.Chapter,
	value: textTheBreakingOfTheBread.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheIntroductionToTheBreakingOfTheBread = await makeMultilingualTextWithId(
	'61EB4709-1F42-4582-9A0E-2CEC4DCAC152',
	'1A7DD67E-3A31-4305-849F-142535F78AA5',
	'Ἡ Εἰσαγωγὴ τοῦ Κλασμοῦ τοῦ Ἄρτου',
	'C95A0327-0E19-4D23-A390-0206FB622F47',
	'Ⲡⲓϣⲟⲣⲡ ⲛ̀ⲧⲉ ⲡⲓⲫⲱϣ ⲛ̀ⲧⲉ ⲡⲓⲱⲓⲕ',
	'36D6A194-59BD-4221-8380-EAE14C0C7670',
	'مُقَدِّمَةُ الْقَسْمَةِ',
	'0D4DEEFE-C059-4D9E-BBB1-ED6F01AF7B97',
	'The Introduction to the Breaking of the Bread',
	'007662D4-44CD-47A4-B2E9-A7D91C8723D6',
	'Die Einleitung zum Brechen des Brotes'
);

export const sectionTheIntroductionToTheBreakingOfTheBread = registerNode<Basenode>({
	id: '9C43D121-5D8E-4AA9-AE9F-55A594884CB9',
	users: [],
	type: NodeType.Section,
	value: textTheIntroductionToTheBreakingOfTheBread.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerOfTheFraction = await makeMultilingualTextWithId(
	'2EF3101B-E018-4129-9F70-2F3F47C4E876',
	'94DFF2AF-3FB6-4B67-B6F5-1A1BD15FF761',
	'Ἡ Εὐχὴ τοῦ Κλασμοῦ',
	'419EC3C2-065C-42CB-BA9B-E78DC8DD25F9',
	'Ⲡⲓϣ̀ⲗⲏⲗ ⲛ̀ⲧⲉ ⲡⲓⲫⲱϣ',
	'A2D68465-A397-4278-9BD7-2FD728DF9171',
	'صَلاَةُ الْقَسْمَةِ',
	'DA252BCE-1988-4E36-9FC7-81815707D44A',
	'The Prayer of the Fraction',
	'3F3E4C70-B5D9-49FF-8619-F0D1CECD31DE',
	'Das Gebet zum Brechen des Brotes'
);

export const sectionThePrayerOfTheFraction = registerNode<Basenode>({
	id: '3D64E6D6-B8F5-4CF2-A4CA-D06320654658',
	users: [],
	type: NodeType.Section,
	value: textThePrayerOfTheFraction.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheBreakingOfTheBread, [
	[sectionTheIntroductionToTheBreakingOfTheBread],
	[sectionThePrayerOfTheFraction]
]);
