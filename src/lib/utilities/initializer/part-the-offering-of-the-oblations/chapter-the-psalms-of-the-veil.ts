import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textThePsalmsOfTheVeil = await makeMultilingualTextWithId(
	'EAE4695C-9C96-40CE-992F-4FDFDBD0797A',
	'C21DB8CF-1965-4D7D-95D2-80FBF571EEEA',
	'Οἱ Ψαλμοὶ τοῦ Καταπετάσματος',
	'1B86C6DF-963C-4B68-9A9A-26E17B21EB7C',
	'Ⲛⲓⲯⲁⲗⲙⲟⲥ ⲛ̀ⲧⲉ ⲡⲓⲕⲁⲧⲁⲡⲉⲧⲁⲥⲙⲁ',
	'72556E05-E9A3-4BD2-AFDD-2EA6DCBD8B1A',
	'مَزَامِيرُ السِّتَارِ',
	'BEB1C57D-CABA-41FA-B2B4-31FE1F114FF0',
	'The Psalms of the Veil',
	'87916308-DAF0-4227-AA4F-48D58CBEDF63',
	'Die Psalmen des Schleiers'
);

export const chapterThePsalmsOfTheVeil = registerNode<Basenode>({
	id: '345DD999-C135-48BA-821B-3B89299C8091',
	users: [],
	type: NodeType.Chapter,
	value: textThePsalmsOfTheVeil.id,
	valueType: ContentType.MultilingualText,
	children: []
});
