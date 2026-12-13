import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textAgios = await makeMultilingualTextWithId(
	'8DC989C2-AAB5-4AAC-98F9-F258C5833A21',
	'743E835F-1FDE-4621-B847-01D4743693B7',
	'Ἅγιος',
	'74F1F1A3-D223-4361-B28E-BABAD425F2AA',
	'Ⲁ̀ⲅⲓⲟⲥ',
	'D1A775D2-21BC-47E0-8AD8-DC365D1AB090',
	'أَجِيوسْ',
	'51A3B9C7-1DC1-4FBD-91BE-D7AD1F063C8D',
	'Agios',
	'BAD8F82E-EE7E-4C33-AF5F-F8BF3AB80F75',
	'Agios'
);

export const chapterAgios = registerNode<Basenode>({
	id: '4FF5FC67-300E-48AF-8D4D-250100F6C056',
	users: [],
	type: NodeType.Chapter,
	value: textAgios.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAgiosAgiosAgios = await makeMultilingualTextWithId(
	'52CF95A7-63D0-45FA-B7DA-301F238E6CAD',
	'5326BC6D-209F-4F5E-A37E-D8C4DE0D63F3',
	'Ἅγιος, ἅγιος, ἅγιος',
	'9A00D773-F594-4A12-9B4B-20004E0A3DE4',
	'Ⲁ̀ⲅⲓⲟⲥ, ⲁ̀ⲅⲓⲟⲥ, ⲁ̀ⲅⲓⲟⲥ',
	'1A0E19B3-B395-447D-98CD-2AACE1CBDB1D',
	'أَجِيوسْ، أَجِيوسْ، أَجِيوسْ',
	'E9506687-5EBB-4A80-ABE4-6E25CB93C843',
	'Agios, agios, agios',
	'3665006F-E29A-460C-A93D-D95BB7D0B2F4',
	'Agios, agios, agios'
);

export const sectionAgiosAgiosAgios = registerNode<Basenode>({
	id: '39650C4F-9120-4E61-B1BD-7D9D267C149E',
	users: [],
	type: NodeType.Section,
	value: textAgiosAgiosAgios.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHistoryOfSalvation = await makeMultilingualTextWithId(
	'30FEACE3-293A-4060-A960-8F14299585A3',
	'6527BCCB-DF4B-47A5-850F-6721CACA0771',
	'Ἡ Οἰκονομία τῆς Σωτηρίας',
	'C3008B7C-AA3A-4F71-953F-B6CF5915FEC0',
	'Ϯⲟⲓⲕⲟⲛⲟⲙⲓⲁ ⲛ̀ⲧⲉ ⲡⲓⲟⲩϫⲁⲓ',
	'5C192E68-6B5D-4653-8105-DC90D5CAB610',
	'تَدْبِيرُ الْخَلاَصِ',
	'3423D18B-252C-4538-B072-72D7EAC7F5C3',
	'The History of Salvation',
	'347E1A17-79CF-4480-9158-AEAE674CD945',
	'Die Heilsgeschichte'
);

export const sectionTheHistoryOfSalvation = registerNode<Basenode>({
	id: '3B6F11DF-0B7C-4917-8D77-058D45A6B1A2',
	users: [],
	type: NodeType.Section,
	value: textTheHistoryOfSalvation.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheHistoryOfSalvationOnMaundyThursdayAndTheSaturdayOfLight =
	await makeMultilingualTextWithId(
		'BC24B3B2-5392-44CA-85B5-56253BBB121D',
		'69558DB3-4CE7-4F1D-9371-EE2A66EA1441',
		'Ἡ Οἰκονομία τῆς Σωτηρίας ἐν τῇ Πέμπτῃ τῆς Διαθήκης καὶ τῷ Σαββάτῳ τοῦ Φωτός',
		'765EA145-879C-4AB1-BB28-68D6BCC82BC5',
		'Ϯⲟⲓⲕⲟⲛⲟⲙⲓⲁ ⲛ̀ⲧⲉ ⲡⲓⲟⲩϫⲁⲓ ϧⲉⲛ ⲡⲓⲉϩⲟⲟⲩ ⲙ̀ⲡⲓⲉϩⲟⲟⲩ ⲇ̀ ⲛ̀ⲧⲉ ϯⲇⲓⲁ̀ⲑⲏⲕⲏ ⲛⲉⲙ ⲡⲓⲥⲁⲃⲃⲁⲧⲟⲛ ⲛ̀ⲧⲉ ⲡⲓⲟⲩⲱⲓⲛⲓ',
		'87EDFDEF-1A4E-450D-A831-9D4861158139',
		'تَدْبِيرُ الْخَلاَصِ فِي خَمِيسِ الْعَهْدِ وَسَبْتِ النُّورِ',
		'2F2B22DA-067D-47C2-A2F8-E7E988286976',
		'The History of Salvation on Maundy Thursday and the Saturday of Light',
		'D6150AE8-135A-472D-A217-16CB89AF1477',
		'Die Heilsgeschichte an Gründonnerstag und Lichtsamstag'
	);

export const sectionTheHistoryOfSalvationOnMaundyThursdayAndTheSaturdayOfLight =
	registerNode<Basenode>({
		id: '63E597C0-E246-48E7-97F5-DE1A3AEDBEC3',
		users: [],
		type: NodeType.Section,
		value: textTheHistoryOfSalvationOnMaundyThursdayAndTheSaturdayOfLight.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

setChildren(chapterAgios, [
	[sectionAgiosAgiosAgios],
	[sectionTheHistoryOfSalvation, sectionTheHistoryOfSalvationOnMaundyThursdayAndTheSaturdayOfLight]
]);
