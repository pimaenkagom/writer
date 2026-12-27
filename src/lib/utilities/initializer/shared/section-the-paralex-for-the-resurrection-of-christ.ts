import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheParalexForTheResurrectionOfChrist = await makeMultilingualTextWithId(
	'BE4AC3B1-50AC-4C6E-A0E6-30E2A5C2EB82',
	'6E3104DE-86EF-4227-8815-9701407FCE65',
	'Ἡ Παράλεξις διὰ τὴν Ἀνάστασιν τοῦ Χριστοῦ',
	'E4BFD113-F103-41F5-B8D4-8EA41758DF67',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ϯⲁ̀ⲛⲁⲥⲧⲁⲥⲓⲥ ⲛ̀ⲧⲉ Ⲡⲓⲭ̀ⲣⲓⲥⲧⲟⲥ',
	'A2828ACF-5A55-4160-8B9E-F11767DE49A5',
	'الْبَرْلُكْسُ لِقِيَامَةِ الْمَسِيحِ',
	'63ECB690-3D03-422F-A6DA-D1806BB7EAD7',
	'The Paralex for the Resurrection of Christ',
	'441CE47B-9E2B-461E-ACC9-A812E0757707',
	'Der Paralex für die Auferstehung Christi'
);

textTheParalexForTheResurrectionOfChrist.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheResurrectionOfChrist.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheResurrectionOfChrist.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheResurrectionOfChrist.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheResurrectionOfChrist.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheResurrectionOfChrist = registerNode<Basenode>({
	id: '9A040447-DEAB-4F5E-A303-C67CFDD3C30B',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForTheResurrectionOfChrist.id,
	valueType: ContentType.MultilingualText,
	children: []
});
