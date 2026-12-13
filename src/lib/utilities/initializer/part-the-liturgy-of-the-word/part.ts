import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { chapterTheHymnsBeforeTheReadingOfTheActsOfTheApostles } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-hymns-before-the-reading-of-the-acts-of-the-apostles';
import { chapterTheHymnsBeforeTheReadingOfTheCatholicEpistle } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-hymns-before-the-reading-of-the-catholic-epistle';
import { chapterTheHymnsBeforeTheReadingOfThePaulineEpistle } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-hymns-before-the-reading-of-the-pauline-epistle';
import { chapterTheOfferingOfIncenseBeforeAndDuringTheReadingOfTheActsOfTheApostles } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-offering-of-incense-before-and-during-the-reading-of-the-acts-of-the-apostles';
import { chapterTheOfferingOfIncenseBeforeAndDuringTheReadingOfThePaulineEpistle } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-offering-of-incense-before-and-during-the-reading-of-the-pauline-epistle';
import { chapterThePrayerBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-prayer-before-the-reading-of-the-psalm-and-the-gospel';
import { chapterTheReadingOfTheActsOfTheApostles } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-reading-of-the-acts-of-the-apostles';
import { chapterTheReadingOfTheCatholicEpistle } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-reading-of-the-catholic-epistle';
import { chapterTheReadingOfTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-reading-of-the-gospel';
import { chapterTheReadingOfThePaulineEpistle } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-reading-of-the-pauline-epistle';
import { chapterTheReadingOfThePsalm } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-reading-of-the-psalm';
import { chapterTheReadingOfTheSynaxarium } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-reading-of-the-synaxarium';
import { chapterTheThreeLitanies } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/chapter-the-three-litanies';
import { chapterTheHymnsForMaundyThursdayBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-maundy-thursday';
import { chapterTheHymnsForTheAnnunciationOfChristBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-annunciation-of-christ';
import { chapterTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-ascension-of-christ';
import { chapterTheHymnsForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChristBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-blessing-of-the-wedding-at-cana-of-galilee-by-jesus-christ';
import { chapterTheHymnsForTheCircumcisionOfChristBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-circumcision-of-christ';
import { chapterTheHymnsForTheCrossBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-cross';
import { chapterTheHymnsForTheCrownOfTheYearBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-crown-of-the-year';
import { chapterTheHymnsForTheDescentOfTheHolySpiritBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-descent-of-the-holy-spirit';
import { chapterTheHymnsForTheEntryOfChristIntoEgyptBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-entry-of-christ-into-egypt';
import { chapterTheHymnsForTheEntryOfChristIntoJerusalemBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-entry-of-christ-into-jerusalem';
import { chapterTheHymnsForTheFastAndThePaschaOfJonahBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-fast-and-the-pascha-of-jonah';
import { chapterTheHymnsForTheFastBeforeTheFeastOfTheNativityOfChristBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-fast-before-the-feast-of-the-nativity-of-christ';
import { chapterTheHymnsForTheFastOfTheApostlesBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-fast-of-the-apostles';
import { chapterTheHymnsForTheGreatFastBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-great-fast';
import { chapterTheHymnsForTheMonthOfKoiakBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-month-of-koiak';
import { chapterTheHymnsForTheNativityOfChristBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-nativity-of-christ';
import { chapterTheHymnsOnTheOrdinaryDaysBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-ordinary-days';
import { chapterTheHymnsForTheParamounOfTheNativityOfChristBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-paramoun-of-the-nativity-of-christ';
import { chapterTheHymnsForTheParamounOfTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-paramoun-of-the-theophany';
import { chapterTheHymnsForThePresentationOfChristInTheTempleBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-presentation-of-christ-in-the-temple';
import { chapterTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-resurrection-of-christ';
import { chapterTheHymnsForTheSaturdayOfLazarusBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-saturday-of-lazarus';
import { chapterTheHymnsForTheSaturdayOfTheApocalypseBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-saturday-of-the-apocalypse';
import { chapterTheHymnsForTheSundayOfThomasBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-sunday-of-thomas';
import { chapterTheHymnsForTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-theophany';
import { chapterTheHymnsForTheTransfigurationOfChristBeforeTheReadingOfThePsalmAndTheGospel } from '$lib/utilities/initializer/part-the-liturgy-of-the-word/occasions/occasion-the-transfiguration-of-christ';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheLiturgyOfTheWord = await makeMultilingualTextWithId(
	'944E89D6-5748-4FC0-BB72-9DD9E8E1F884',
	'15474E37-166F-4FC7-9E70-B995D315AAAD',
	'Ἡ Λειτουργία τοῦ Λόγου',
	'1DA4A0F9-2A86-421C-9873-6E9EFC1AF113',
	'Ϯⲗⲓⲧⲟⲩⲣⲅⲓⲁ ⲛ̀ⲧⲉ ⲡⲓⲥⲁϫⲓ',
	'10FF39B4-56D7-4D54-9EB7-F7EB920ED060',
	'قُدَّاسُ الْكَلِمَةِ',
	'49068977-B352-473C-999E-1DF8213D204A',
	'The Liturgy of the Word',
	'50BFE5FE-C69C-4A76-85A4-7846722161D9',
	'Die Liturgie des Wortes'
);

export const partTheLiturgyOfTheWord = registerNode<Basenode>({
	id: 'CB4D723B-ACB1-4AFB-8C27-AB545C5E7B69',
	users: [],
	type: NodeType.Part,
	value: textTheLiturgyOfTheWord.id,
	valueType: ContentType.MultilingualText,
	children: [[]]
});

setChildren(partTheLiturgyOfTheWord, [
	[chapterTheOfferingOfIncenseBeforeAndDuringTheReadingOfThePaulineEpistle],
	[chapterTheHymnsBeforeTheReadingOfThePaulineEpistle],
	[chapterTheReadingOfThePaulineEpistle],
	[chapterTheHymnsBeforeTheReadingOfTheCatholicEpistle],
	[chapterTheReadingOfTheCatholicEpistle],
	[chapterTheOfferingOfIncenseBeforeAndDuringTheReadingOfTheActsOfTheApostles],
	[chapterTheHymnsBeforeTheReadingOfTheActsOfTheApostles],
	[chapterTheReadingOfTheActsOfTheApostles],
	[chapterTheReadingOfTheSynaxarium],
	[chapterTheHymnsForTheAnnunciationOfChristBeforeTheReadingOfThePsalmAndTheGospel],
	[
		chapterTheHymnsForTheFastBeforeTheFeastOfTheNativityOfChristBeforeTheReadingOfThePsalmAndTheGospel
	],
	[chapterTheHymnsForTheMonthOfKoiakBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheParamounOfTheNativityOfChristBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheNativityOfChristBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheCircumcisionOfChristBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForThePresentationOfChristInTheTempleBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheEntryOfChristIntoEgyptBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheParamounOfTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheTheophanyBeforeTheReadingOfThePsalmAndTheGospel],
	[
		chapterTheHymnsForTheBlessingOfTheWeddingAtCanaOfGalileeByJesusChristBeforeTheReadingOfThePsalmAndTheGospel
	],
	[chapterTheHymnsForTheTransfigurationOfChristBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheFastAndThePaschaOfJonahBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheGreatFastBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheSaturdayOfLazarusBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheEntryOfChristIntoJerusalemBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForMaundyThursdayBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheSaturdayOfTheApocalypseBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheResurrectionOfChristBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheSundayOfThomasBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheAscensionOfChristBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheDescentOfTheHolySpiritBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheFastOfTheApostlesBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheCrossBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsForTheCrownOfTheYearBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheHymnsOnTheOrdinaryDaysBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterThePrayerBeforeTheReadingOfThePsalmAndTheGospel],
	[chapterTheReadingOfThePsalm],
	[chapterTheReadingOfTheGospel],
	[chapterTheThreeLitanies]
]);
