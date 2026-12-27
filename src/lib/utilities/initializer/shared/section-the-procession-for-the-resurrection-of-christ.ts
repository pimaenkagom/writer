import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheProcessionForTheResurrectionOfChrist = await makeMultilingualTextWithId(
	'426B9334-000E-494E-935D-279671F0008D',
	'BF073072-C201-4681-A852-6865C834A384',
	'Ἡ Περιφορὰ διὰ τὴν Ἀνάστασιν τοῦ Χριστοῦ',
	'2B8F436F-4DB7-4E39-BC21-9F094328AA9A',
	'Ⲡⲓⲕⲱϯ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
	'D051FA29-728A-4998-BD58-A099B5F8641E',
	'دَوْرَةُ قِيَامَةِ الْمَسِيحِ',
	'C2ADBBF6-A034-4395-AF59-708C147F72D3',
	'The Procession for the Resurrection of Christ',
	'F392CC8C-709F-446D-ADD5-8D969C795D85',
	'Der Festzug für die Auferstehung Christi'
);

export const sectionTheProcessionForTheResurrectionOfChrist = registerNode<Basenode>({
	id: 'F6554A90-CCFC-4D29-BB48-BD1501B87BFC',
	users: [],
	type: NodeType.Section,
	value: textTheProcessionForTheResurrectionOfChrist.id,
	valueType: ContentType.MultilingualText,
	children: []
});
