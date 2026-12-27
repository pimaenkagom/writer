import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning =
	await makeMultilingualTextWithId(
		'F1DD7241-3907-45C1-AA0A-072D39274D36',
		'7FBBEC38-FEF2-4F0F-92D6-B1FCCF9957E4',
		'Ὁ Ὕμνος Τὸν συνάναρχον Λόγον Πατρὶ καὶ Πνεύματι',
		'529AABDA-216C-46F2-B38A-26724DBF7145',
		'Ⲡⲓϫⲱ ϫⲉ Ⲧⲟⲛ ⲥⲩⲛⲁ̀ⲛⲁⲣⲭⲟⲛ Ⲗⲟⲅⲟⲛ Ⲡⲁⲧⲣⲓ ⲕⲉ Ⲡ̀ⲛⲉⲩⲙⲁⲧⲓ',
		'40BF2DFA-310A-4472-9B70-1D9A44DAB242',
		'اللَّحْنُ الْكَلِمَةُ الْمُسَاوِي لِلْآبِ وَالرُّوحِ فِي الْأَزَلِيَّةِ',
		'274DF8BF-303F-4C95-8805-6EF2936B5BF5',
		'The Hymn The Logos, Who like the Father and the Spirit Is without Beginning',
		'861FA87F-4F64-4D86-85D9-F6F5C2DCC384',
		'Das Lied Den Logos, der wie der Vater und der Geist ohne Anfang ist'
	);
textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning =
	registerNode<Basenode>({
		id: '41A282AC-CA0F-4F66-B6A5-76ED834D1AF9',
		users: [],
		type: NodeType.Section,
		value: textTheHymnTheLogosWhoLikeTheFatherAndTheSpiritIsWithoutBeginning.id,
		valueType: ContentType.MultilingualText,
		children: []
	});
