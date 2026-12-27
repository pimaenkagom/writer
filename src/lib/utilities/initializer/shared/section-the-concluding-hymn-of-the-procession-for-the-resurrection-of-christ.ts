import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist =
	await makeMultilingualTextWithId(
		'6230C9A4-A732-40CE-9FFB-44F7488553FA',
		'3FC19819-B1AF-41D3-A60B-22565C629F64',
		'Ὁ Ὕμνος τῆς Λήξεως τῆς Περιφορᾶς διὰ τὴν Ἀνάστασιν τοῦ Χριστοῦ',
		'A6DA16EE-CEED-4105-A1EB-13222C855D37',
		'Ⲡⲓϫⲱ ⲛ̀ⲧⲉ ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ⲡⲓⲕⲱϯ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
		'41444E5B-EE03-4F03-9ED5-829D9CB4DC3A',
		'لَحْنُ خِتَامِ دَوْرَةِ قِيَامَةِ الْمَسِيحِ',
		'6D3DF2C6-FEBC-4F5B-B60B-C9865B9AF147',
		'The Concluding Hymn of the Procession for the Resurrection of Christ',
		'4104AD93-CCE1-486D-AEE5-B13064108C12',
		'Das Lied zum Abschluss des Festzugs für die Auferstehung Christi'
	);

textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist =
	registerNode<Basenode>({
		id: 'C58AACA5-C185-429A-B28B-E1F6FD2AD121',
		users: [],
		type: NodeType.Section,
		value: textTheConcludingHymnOfTheProcessionForTheResurrectionOfChrist.id,
		valueType: ContentType.MultilingualText,
		children: []
	});
