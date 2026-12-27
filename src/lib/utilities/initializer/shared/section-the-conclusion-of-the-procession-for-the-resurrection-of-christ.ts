import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheConclusionOfTheProcessionForTheResurrectionOfChrist =
	await makeMultilingualTextWithId(
		'31BA1ECB-35C8-4ABC-8D1E-851A048CF452',
		'E2547303-E3C3-44D6-BEC4-28C2D2443A18',
		'Ἡ Λῆξις τῆς Περιφορᾶς διὰ τὴν Ἀνάστασιν τοῦ Χριστοῦ',
		'1BEC2BB9-EF3D-4289-A423-A470FC9FC893',
		'Ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲡⲓⲕⲱϯ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
		'53C27991-FC4C-43FD-BA67-F9A69093DD95',
		'خِتَامُ دَوْرَةِ قِيَامَةِ الْمَسِيحِ',
		'CCDE6A4E-A70C-48F0-B04F-69C369FD9087',
		'The Conclusion of the Procession for the Resurrection of Christ',
		'6D3157FD-88A5-4CA5-9FD2-6DD6E5F93EDE',
		'Der Abschluss des Festzugs für die Auferstehung Christi'
	);

textTheConclusionOfTheProcessionForTheResurrectionOfChrist.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheResurrectionOfChrist.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheResurrectionOfChrist.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheResurrectionOfChrist.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConclusionOfTheProcessionForTheResurrectionOfChrist.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheConclusionOfTheProcessionForTheResurrectionOfChrist = registerNode<Basenode>(
	{
		id: '479627B3-110F-416F-BB01-A68F15C5139D',
		users: [],
		type: NodeType.Section,
		value: textTheConclusionOfTheProcessionForTheResurrectionOfChrist.id,
		valueType: ContentType.MultilingualText,
		children: []
	}
);
