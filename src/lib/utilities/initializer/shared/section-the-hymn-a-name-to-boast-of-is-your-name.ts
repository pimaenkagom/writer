import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithIdWithoutGreek } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnANameToBoastOfIsYourName = await makeMultilingualTextWithIdWithoutGreek(
	'10A55F86-1CB3-4330-A045-50A2EED4CF00',
	'B0D7D298-22A5-4B13-B9AD-5A12CDE3E27C',
	'Ⲡⲓϫⲱ ϫⲉ Ⲟⲩⲣⲁⲛ ⲛ̀ϣⲟⲩϣⲟⲩ ⲡⲉ ⲡⲉⲕⲣⲁⲛ',
	'6D42BAA5-92FF-4456-A84E-8ECDE85BD577',
	'اللَّحْنُ اسْمُ فَخْرٍ هُوَ اسْمُكَ',
	'218FEC2C-17B5-400E-BFDC-CE2D5C9C26A7',
	'The Hymn A Name to Boast Of Is Your Name',
	'EE792ACD-CA0C-4AC5-A1BA-1290BF677BAD',
	'Das Lied Ein ruhmvoller Name ist dein Name'
);

textTheHymnANameToBoastOfIsYourName.texts.coptic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnANameToBoastOfIsYourName.texts.arabic.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnANameToBoastOfIsYourName.texts.english.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnANameToBoastOfIsYourName.texts.german.status = '4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheHymnANameToBoastOfIsYourName = registerNode<Basenode>({
	id: '57F7E2AF-C29F-4AEB-9775-4B22326863B5',
	users: [],
	type: NodeType.Section,
	value: textTheHymnANameToBoastOfIsYourName.id,
	valueType: ContentType.MultilingualText,
	children: []
});
