import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';
import {
	sectionTheBlessingOfTheIncenseAtTheFirstOffering,
	sectionTheConclusionOfTheOfferingOfIncense,
	sectionTheOfferingOfIncenseDuringTheCirclingOfTheAltar,
	sectionTheOfferingOfIncenseForAllTheHegumensAndPriestsDuringTheLiturgyAtTheThresholdOfTheHolyOfHolies,
	sectionTheOfferingOfIncenseForTheBishop,
	sectionTheOfferingOfIncenseForTheConfessionOfThePeople,
	sectionTheOfferingOfIncenseForTheCrucifiedLord,
	sectionTheOfferingOfIncenseForTheGospel,
	sectionTheOfferingOfIncenseForTheHegumenDuringTheLiturgy,
	sectionTheOfferingOfIncenseForTheMetropolitan,
	sectionTheOfferingOfIncenseForThePatriarch,
	sectionTheOfferingOfIncenseForThePeopleDuringTheReadingOfThePaulineEpistle,
	sectionTheOfferingOfIncenseForThePriestDuringTheLiturgy,
	sectionTheOfferingOfIncenseForTheRelicsOfTheSaints,
	sectionTheOfferingOfIncenseInAllFourDirections,
	sectionTheOfferingOfIncenseInTheHolyOfHolies,
	sectionThePrayerOfTheOfferingOfIncenseDuringTheReadingOfThePaulineEpistle
} from '$lib/utilities/initializer/shared/sections-the-offering-of-incense';

export const textTheOfferingOfIncenseBeforeAndDuringTheReadingOfThePaulineEpistle =
	await makeMultilingualTextWithId(
		'DABDA687-85BB-4138-88BB-C27C1F902D3A',
		'AB28A3A3-8EC6-49F2-9919-61D7410143BA',
		'Ἡ Προσφορὰ τοῦ Θυμιάματος πρὸ καὶ κατὰ τὴν Ἀνάγνωσιν τῆς Ἐπιστολῆς τοῦ Παύλου',
		'F9F3FC1B-DE43-46B1-BD38-CF1C8F47D63A',
		'Ⲡⲓⲧⲁϩⲟ ⲛ̀ⲧⲉ ⲡⲓⲥ̀ⲑⲟⲓⲛⲟⲩϥⲓ ϧⲁϫⲉⲛ ⲛⲉⲙ ϧⲉⲛ ⲡ̀ⲱϣ ⲛ̀ϯⲉ̀ⲡⲓⲥⲧⲟⲗⲏ ⲛ̀ⲧⲉ Ⲡⲁⲩⲗⲟⲥ',
		'AA616F7C-72BE-4F33-A2B1-2F2403471D69',
		'رَفْعُ الْبَخُورِ قَبْلَ وَأَثْنَاءَ قِرَاءَةِ الرِّسَالَةِ الْبُولُسِيَّةِ',
		'ECA1498D-A045-4268-986F-A10EC0FDDB99',
		'The Offering of Incense before and during the Reading of the Pauline Epistle',
		'DAA0FC9E-F5A9-4B7B-B133-F60420A2CCBE',
		'Die Darbringung des Weihrauchs vor und während der Lesung des Paulinischen Briefes'
	);

export const chapterTheOfferingOfIncenseBeforeAndDuringTheReadingOfThePaulineEpistle =
	registerNode<Basenode>({
		id: '88392033-583A-4D33-85D9-E14FA390B632',
		users: [],
		type: NodeType.Chapter,
		value: textTheOfferingOfIncenseBeforeAndDuringTheReadingOfThePaulineEpistle.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

setChildren(chapterTheOfferingOfIncenseBeforeAndDuringTheReadingOfThePaulineEpistle, [
	[sectionTheBlessingOfTheIncenseAtTheFirstOffering],
	[sectionThePrayerOfTheOfferingOfIncenseDuringTheReadingOfThePaulineEpistle],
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
	[sectionTheOfferingOfIncenseForThePeopleDuringTheReadingOfThePaulineEpistle],
	[sectionTheOfferingOfIncenseForTheCrucifiedLord],
	[sectionTheOfferingOfIncenseForTheConfessionOfThePeople],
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
