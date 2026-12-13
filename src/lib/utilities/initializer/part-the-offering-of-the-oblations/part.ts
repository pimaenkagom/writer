import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { chapterTheGospelTheLitaniesAndThePrayersOfTheEleventhHour } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-gospel-the-litanies-and-the-prayers-of-the-eleventh-hour';
import { chapterTheGospelTheLitaniesAndThePrayersOfTheNinthHour } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-gospel-the-litanies-and-the-prayers-of-the-ninth-hour';
import { chapterTheGospelTheLitaniesAndThePrayersOfTheSixthHour } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-gospel-the-litanies-and-the-prayers-of-the-sixth-hour';
import { chapterTheGospelTheLitaniesAndThePrayersOfTheThirdHour } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-gospel-the-litanies-and-the-prayers-of-the-third-hour';
import { chapterTheGospelTheLitaniesAndThePrayersOfTheTwelfthHour } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-gospel-the-litanies-and-the-prayers-of-the-twelfth-hour';
import { chapterTheGospelTheLitaniesAndThePrayersOfTheVeil } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-gospel-the-litanies-and-the-prayers-of-the-veil';
import { chapterTheOfferingOfTheLamb } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-offering-of-the-lamb';
import { chapterThePreparationForTheEucharisticService } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-preparation-for-the-eucharistic-service';
import { chapterThePsalmsOfTheEleventhHour } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-psalms-of-the-eleventh-hour';
import { chapterThePsalmsOfTheNinthHour } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-psalms-of-the-ninth-hour';
import { chapterThePsalmsOfTheSixthHour } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-psalms-of-the-sixth-hour';
import { chapterThePsalmsOfTheThirdHour } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-psalms-of-the-third-hour';
import { chapterThePsalmsOfTheTwelfthHour } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-psalms-of-the-twelfth-hour';
import { chapterThePsalmsOfTheVeil } from '$lib/utilities/initializer/part-the-offering-of-the-oblations/chapter-the-psalms-of-the-veil';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheOfferingOfTheOblations = await makeMultilingualTextWithId(
	'566FC8F1-FE7E-4C52-8896-83B616F2832D',
	'ADCD683A-10CD-4C5F-8EED-E9C1A9078E0E',
	'Ἡ Πρόθεσις τῶν Δώρων',
	'8F5AA269-B6A5-4CDF-B1D7-EDC5CDEB8EB6',
	'Ϯⲡⲣⲟⲑⲉⲥⲓⲥ ⲛ̀ⲛⲓⲇⲱⲣⲟⲛ',
	'F6837CC3-93D1-4E51-85DA-BA46E37A90DC',
	'تَقْدِيمُ الْقَرَابِينِ',
	'B92268E0-CBC4-4075-A662-41EC2E47045D',
	'The Offering of the Oblations',
	'2E54F240-F870-4476-9BA5-C87F62CE3245',
	'Die Darbringung der Opfergaben'
);

export const partTheOfferingOfTheOblations = registerNode<Basenode>({
	id: '6B18A8DD-2142-4FE6-9874-3DCD942A22BF',
	users: [],
	type: NodeType.Part,
	value: textTheOfferingOfTheOblations.id,
	valueType: ContentType.MultilingualText,
	children: [[]]
});

setChildren(partTheOfferingOfTheOblations, [
	[chapterThePreparationForTheEucharisticService],
	[chapterThePsalmsOfTheThirdHour],
	[chapterThePsalmsOfTheSixthHour],
	[chapterThePsalmsOfTheNinthHour],
	[chapterThePsalmsOfTheEleventhHour],
	[chapterThePsalmsOfTheTwelfthHour],
	[chapterThePsalmsOfTheVeil],
	[chapterTheGospelTheLitaniesAndThePrayersOfTheThirdHour],
	[chapterTheGospelTheLitaniesAndThePrayersOfTheSixthHour],
	[chapterTheGospelTheLitaniesAndThePrayersOfTheNinthHour],
	[chapterTheGospelTheLitaniesAndThePrayersOfTheEleventhHour],
	[chapterTheGospelTheLitaniesAndThePrayersOfTheTwelfthHour],
	[chapterTheGospelTheLitaniesAndThePrayersOfTheVeil],
	[chapterTheOfferingOfTheLamb]
]);
