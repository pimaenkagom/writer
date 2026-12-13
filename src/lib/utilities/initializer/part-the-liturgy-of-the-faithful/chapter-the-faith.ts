import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheWashingOfTheHands } from '$lib/utilities/initializer/shared/section-the-washing-of-the-hands';

export const textTheFaith = await makeMultilingualTextWithId(
	'823A9459-A0BD-4E4A-BC47-98884E3804D7',
	'FCAA5842-63BA-48A4-A0E8-4981DDF06BF0',
	'Ἡ Πίστις',
	'C44E0A3F-AD65-4CB1-99DD-29BD89C36C45',
	'Ⲡⲓⲛⲁϩϯ',
	'EF236ED8-9F44-4C6A-B56B-BD15249E3169',
	'اَلْإِيمَانُ',
	'2D72360F-4C69-42EC-B1FE-B7423BF4DF65',
	'The Faith',
	'C0649FF9-FF78-458D-88F3-4A5030E5F698',
	'Der Glaube'
);

textTheFaith.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheFaith.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheFaith.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheFaith.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheFaith.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheFaith = registerNode<Basenode>({
	id: 'E3E9AC26-3CCD-44A9-9622-1BDA53658566',
	users: [],
	type: NodeType.Chapter,
	value: textTheFaith.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheCallToAttention = await makeMultilingualTextWithId(
	'BB8C01CA-76B5-4CF4-AC37-E57D30CCD09E',
	'B2FEDD55-8AE9-42EA-90C0-4F987E6ECD22',
	'Ἡ Πρόσκλησις εἰς Προσοχήν',
	'54C9F94F-20C4-4B70-8E79-BE66208CCD17',
	'Ⲡⲓⲑⲱϩⲉⲙ ⲉ̀ⲥⲱⲧⲉⲙ',
	'03E18E2C-8E5E-442A-834B-5A09BAD7E27E',
	'اَلدَّعْوَةُ إِلَى الْإِنْصَاتِ',
	'34AF2E60-A1C4-464D-80F3-8B674F5CD00E',
	'The Call to Attention',
	'1CA86C36-77DF-45C3-8D23-909ADBFDC537',
	'Der Aufruf zur Aufmerksamkeit'
);

textTheCallToAttention.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCallToAttention.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCallToAttention.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCallToAttention.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCallToAttention.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheCallToAttention = registerNode<Basenode>({
	id: '004FBC44-F367-4EA2-9AD7-F1E3D0FA7C96',
	users: [],
	type: NodeType.Section,
	value: textTheCallToAttention.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheShakingOffOfTheWater = await makeMultilingualTextWithId(
	'9354890A-812C-4228-BE32-6BDA87C7DEC4',
	'17335CF2-D1BA-410E-803A-97DC4BA95F5A',
	'Ἡ Ἐκτίναξις τοῦ Ὕδατος',
	'2A63C626-7D2F-4209-B716-E00A283FCB3E',
	'Ⲡⲓⲛⲟⲩϩⲓ ⲙ̀ⲡⲓⲙⲱⲟⲩ',
	'9AE2E0B9-6BA3-4BDA-ABFA-DE057235FF70',
	'نَفْضُ الْمَاءِ',
	'7EEFF790-C41A-4FA9-9F1E-04E5A68B812F',
	'The Shaking Off of the Water',
	'BF686DAB-EBE3-4209-8995-4CA93C92B4DF',
	'Das Abschütteln des Wassers'
);

export const sectionTheShakingOffOfTheWater = registerNode<Basenode>({
	id: 'FE1CB1A1-5CA9-4C8E-957B-3D78161847E3',
	users: [],
	type: NodeType.Section,
	value: textTheShakingOffOfTheWater.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheCreed = await makeMultilingualTextWithId(
	'9AEF45BD-35B5-4F47-A714-7A85CD4923F2',
	'F5C0FB71-7E97-471A-9DFA-D4F53C4C56C6',
	'Τὸ Σύμβολον τῆς Πίστεως',
	'E8CA30F0-67D2-4C50-BBC5-020403C5C983',
	'Ⲡⲓⲥⲩⲙⲃⲟⲗⲟⲛ ⲛ̀ⲧⲉ ⲡⲓⲛⲁϩϯ',
	'18BF807C-BEDE-412D-A2C1-121F6A5BB331',
	'قَانُونُ الْإِيمَانِ',
	'D94EBCBD-F6DA-408E-BDFD-D00BF46F9C33',
	'The Creed',
	'D2BA420D-2B66-4A7E-A201-D18441529BB6',
	'Das Glaubensbekenntnis'
);

textTheCreed.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCreed.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCreed.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCreed.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheCreed.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheCreed = registerNode<Basenode>({
	id: '0623B256-7D80-4DE0-A426-E5890EBA59D8',
	users: [],
	type: NodeType.Section,
	value: textTheCreed.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheFaith, [
	[sectionTheCallToAttention],
	[sectionTheWashingOfTheHands],
	[sectionTheShakingOffOfTheWater],
	[sectionTheCreed]
]);
