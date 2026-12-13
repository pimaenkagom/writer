import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import {
	sectionTheBlessingOfTheIncenseAtAnotherOffering,
	sectionTheConclusionOfTheOfferingOfIncense,
	sectionTheOfferingOfIncenseDuringTheCirclingOfTheAltar,
	sectionTheOfferingOfIncenseForAllTheHegumensAndPriestsDuringTheLiturgyAtTheThresholdOfTheHolyOfHolies,
	sectionTheOfferingOfIncenseForTheBishop,
	sectionTheOfferingOfIncenseForTheConfessionOfThePeopleDuringTheReadingOfTheActsOfTheApostles,
	sectionTheOfferingOfIncenseForTheCrucifiedLord,
	sectionTheOfferingOfIncenseForTheGospel,
	sectionTheOfferingOfIncenseForTheHegumenDuringTheLiturgy,
	sectionTheOfferingOfIncenseForTheMetropolitan,
	sectionTheOfferingOfIncenseForThePatriarch,
	sectionTheOfferingOfIncenseForThePeopleDuringTheReadingOfTheActsOfTheApostles,
	sectionTheOfferingOfIncenseForThePriestDuringTheLiturgy,
	sectionTheOfferingOfIncenseForTheRelicsOfTheSaints,
	sectionTheOfferingOfIncenseInAllFourDirections,
	sectionTheOfferingOfIncenseInTheHolyOfHolies,
	sectionThePrayerOfTheOfferingOfIncenseDuringTheReadingOfTheActsOfTheApostles
} from '$lib/utilities/initializer/shared/sections-the-offering-of-incense';

export const textTheOfferingOfIncenseBeforeAndDuringTheReadingOfTheActsOfTheApostles =
	await makeMultilingualTextWithId(
		'0A330B70-345C-42A8-B4B3-F5D0E30D7B63',
		'69A7FB89-22F9-4192-B41B-AB319410CE52',
		'Ἡ Προσφορὰ τοῦ Θυμιάματος πρὸ καὶ κατὰ τὴν Ἀνάγνωσιν τῶν Πράξεων τῶν Ἀποστόλων',
		'1A4B1A8B-8E88-4F87-B6D6-69475EF1AB82',
		'Ⲡⲓⲧⲁϩⲟ ⲛ̀ⲧⲉ ⲡⲓⲥ̀ⲑⲟⲓⲛⲟⲩϥⲓ ϧⲁϫⲉⲛ ⲛⲉⲙ ϧⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲡ̀ⲣⲁⲝⲓⲥ',
		'B3BBD21A-F251-4F6C-BF0E-4D250C37938E',
		'رَفْعُ الْبَخُورِ قَبْلَ وَأَثْنَاءَ قِرَاءَةِ الْإِبْرَكْسِيسِ',
		'327E572F-0ECA-4A58-B8D9-6A29E158F4DD',
		'The Offering of Incense before and during the Reading of the Acts of the Apostles',
		'84BAB30A-4D03-4E81-84B8-42555B05843B',
		'Die Darbringung des Weihrauchs vor und während der Lesung der Apostelgeschichte'
	);

export const chapterTheOfferingOfIncenseBeforeAndDuringTheReadingOfTheActsOfTheApostles =
	registerNode<Basenode>({
		id: '4783EE40-F229-46D0-B4F2-11897530FAB1',
		users: [],
		type: NodeType.Chapter,
		value: textTheOfferingOfIncenseBeforeAndDuringTheReadingOfTheActsOfTheApostles.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

setChildren(chapterTheOfferingOfIncenseBeforeAndDuringTheReadingOfTheActsOfTheApostles, [
	[sectionTheBlessingOfTheIncenseAtAnotherOffering],
	[sectionThePrayerOfTheOfferingOfIncenseDuringTheReadingOfTheActsOfTheApostles],
	[sectionTheOfferingOfIncenseDuringTheCirclingOfTheAltar],
	[sectionTheOfferingOfIncenseInTheHolyOfHolies],
	[sectionTheOfferingOfIncenseInAllFourDirections],
	[sectionTheOfferingOfIncenseForTheGospel],
	[sectionTheOfferingOfIncenseForTheRelicsOfTheSaints],
	[sectionTheOfferingOfIncenseForThePatriarch],
	[sectionTheOfferingOfIncenseForTheMetropolitan],
	[sectionTheOfferingOfIncenseForTheBishop],
	[sectionTheOfferingOfIncenseForTheHegumenDuringTheLiturgy],
	[sectionTheOfferingOfIncenseForThePriestDuringTheLiturgy],
	[sectionTheOfferingOfIncenseForThePeopleDuringTheReadingOfTheActsOfTheApostles],
	[sectionTheOfferingOfIncenseForTheCrucifiedLord],
	[sectionTheOfferingOfIncenseForTheConfessionOfThePeopleDuringTheReadingOfTheActsOfTheApostles],
	[sectionTheOfferingOfIncenseInAllFourDirections],
	[sectionTheOfferingOfIncenseForTheGospel],
	[sectionTheOfferingOfIncenseForTheRelicsOfTheSaints],
	[sectionTheOfferingOfIncenseForThePatriarch],
	[sectionTheOfferingOfIncenseForTheMetropolitan],
	[sectionTheOfferingOfIncenseForTheBishop],
	[
		sectionTheOfferingOfIncenseForAllTheHegumensAndPriestsDuringTheLiturgyAtTheThresholdOfTheHolyOfHolies
	],
	[sectionTheOfferingOfIncenseForTheHegumenDuringTheLiturgy],
	[sectionTheOfferingOfIncenseForThePriestDuringTheLiturgy],
	[sectionTheConclusionOfTheOfferingOfIncense]
]);
