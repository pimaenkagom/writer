import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { chapterTheReceptionOfAPatriarchMetropolitanOrBishop } from '$lib/utilities/initializer/part-the-reception-of-a-patriarch-metropolitan-or-bishop/chapter-the-reception-of-a-patriarch-metropolitan-or-bishop';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheReceptionOfAPatriarchMetropolitanOrBishop = await makeMultilingualTextWithId(
	'3584475F-391D-4E1E-9782-216AAB172CDA',
	'5B2C231E-6432-40CE-8323-E9939AE3E933',
	'Ἡ Ὑποδοχὴ Πατριάρχου, Μητροπολίτου ἢ Ἐπισκόπου',
	'B7CB326E-EA15-4C48-93DC-34F114328B09',
	'Ⲡⲓϣⲱⲡ ⲉ̀ⲣⲟϥ ⲛ̀ⲟⲩⲡⲁⲧⲣⲓⲁⲣⲭⲏⲥ ⲓⲉ ⲟⲩⲙⲏⲧⲣⲟⲡⲟⲗⲓⲧⲏⲥ ⲓⲉ ⲟⲩⲉ̀ⲡⲓⲥⲕⲟⲡⲟⲥ',
	'2B1843E0-AFC4-48AB-9E86-F4D309BFBDF9',
	'اِسْتِقْبَالُ بَطْرِيَرْكٍ أَوْ مُطْرَانٍ أَوْ أُسْقُفٍ',
	'CCC4C56F-D15E-44A9-83E4-54BF1047389C',
	'The Reception of a Patriarch, Metropolitan or Bishop',
	'255C6742-5CC4-4365-AE59-8DFCCAB103DD',
	'Der Empfang eines Patriarchen, Metropoliten oder Bischofs'
);

export const partTheReceptionOfAPatriarchMetropolitanOrBishop = registerNode<Basenode>({
	id: 'F5A6BE5C-A420-4B8B-A601-C9040F169736',
	users: [],
	type: NodeType.Part,
	value: textTheReceptionOfAPatriarchMetropolitanOrBishop.id,
	valueType: ContentType.MultilingualText,
	children: [[]]
});

setChildren(partTheReceptionOfAPatriarchMetropolitanOrBishop, [
	[chapterTheReceptionOfAPatriarchMetropolitanOrBishop]
]);
