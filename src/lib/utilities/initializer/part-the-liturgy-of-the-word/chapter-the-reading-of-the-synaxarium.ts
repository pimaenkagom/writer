import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import { sectionTheTranslationOfTheReading } from '$lib/utilities/initializer/shared/section-the-translation-of-the-reading';

export const textTheReadingOfTheSynaxarium = await makeMultilingualTextWithId(
	'697AB302-39F5-44DF-8E1E-C81ED90A853B',
	'94CD28E7-E934-41D0-83F4-445B6017ED8C',
	'Ἡ Ἀνάγνωσις τοῦ Συναξαρίου',
	'33A4C749-C9D9-4CC8-BD0E-ED109D91E900',
	'Ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲥⲩⲛⲁⲝⲁⲣⲓⲟⲛ',
	'31DDA160-8E90-4ACE-96E2-4D58DA5B1670',
	'قِرَاءَةُ السِّنْكِسَارِ',
	'51898C8E-80A6-44AA-B204-E5596D8FD9F1',
	'The Reading of the Synaxarium',
	'EF2B29FE-6DEC-47FC-AC38-A3417DF1611B',
	'Die Lesung des Synaxariums'
);

export const chapterTheReadingOfTheSynaxarium = registerNode<Basenode>({
	id: 'B20376F1-8F53-4B8B-847B-4EFFF45545FF',
	users: [],
	type: NodeType.Chapter,
	value: textTheReadingOfTheSynaxarium.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheIntroductionToTheSynaxarium = await makeMultilingualTextWithId(
	'2C1F93F7-32ED-4856-BC0E-7647FB5BB7FB',
	'9E44329B-7EBE-4937-8C0D-96ED5DDDB130',
	'Ἡ Εἰσαγωγὴ τοῦ Συναξαρίου',
	'5755C152-443B-4173-A061-75F8127A34A2',
	'Ⲡⲓϣⲟⲣⲡ ⲛ̀ⲧⲉ ⲡⲓⲥⲩⲛⲁⲝⲁⲣⲓⲟⲛ',
	'46F57372-2F4E-4FC9-B5D8-8AC886091418',
	'مُقَدِّمَةُ السِّنْكِسَارِ',
	'E3D05470-DD93-47F5-A0D4-2DC83956BCF1',
	'The Introduction to the Synaxarium',
	'6A1493E1-CD8F-4DF8-AD63-899C0E43BE52',
	'Die Einleitung des Synaxariums'
);

export const sectionTheIntroductionToTheSynaxarium = registerNode<Basenode>({
	id: 'E814F182-D89C-4F21-85D8-1C2C7735D917',
	users: [],
	type: NodeType.Section,
	value: textTheIntroductionToTheSynaxarium.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheSynaxarium = await makeMultilingualTextWithId(
	'483F3DAE-1C07-4083-8874-1D6DB1E46AD2',
	'98C79C82-C97A-4E01-9CEE-DB19B94E26F5',
	'Τὸ Συναξάριον',
	'5AA0F19A-0198-4A60-90F6-0DFAC7CE0FCC',
	'Ⲡⲓⲥⲩⲛⲁⲝⲁⲣⲓⲟⲛ',
	'641271DF-43DB-4D1C-BD23-EB7AF1D0E28D',
	'السِّنْكِسَارُ',
	'96766181-571B-420A-AE74-7403566C3542',
	'The Synaxarium',
	'716809D5-2D02-42C5-9AC4-3C63D26040B1',
	'Das Synaxarium'
);

textTheSynaxarium.texts.ancient_greek.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheSynaxarium.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheSynaxarium.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheSynaxarium.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

textTheSynaxarium.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheSynaxarium = registerNode<Basenode>({
	id: '8F789384-97C2-4D69-9206-96F6ED980BA3',
	users: [],
	type: NodeType.Section,
	value: textTheSynaxarium.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheReadingOfTheSynaxarium, [
	[sectionTheIntroductionToTheSynaxarium],
	[sectionTheSynaxarium],
	[sectionTheTranslationOfTheReading]
]);
