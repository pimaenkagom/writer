import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheHymnsForTheSaturdayOfTheApocalypseBeforeTheReadingOfThePsalmAndTheGospel =
	await makeMultilingualTextWithId(
		'AC28E52F-E95E-4685-A746-8A0251C04BBB',
		'85061848-5C58-4DB6-AAB3-99574F78EBBA',
		'Οἱ Ὕμνοι διὰ τὸ Σάββατον τῆς Ἀποκαλύψεως πρὸ τῆς Ἀναγνώσεως τοῦ Ψαλμοῦ καὶ τοῦ Εὐαγγελίου',
		'0A757BD4-C27C-423B-BFA9-822451343B07',
		'Ⲛⲓϫⲱ ⲉⲑⲃⲉ ⲡⲓⲥⲁⲃⲃⲁⲧⲟⲛ ⲛ̀ⲧⲉ ϯⲁ̀ⲡⲟⲕⲁⲗⲩⲯⲓⲥ ϧⲁϫⲉⲛ ⲡ̀ⲱϣ ⲙ̀ⲡⲓⲯⲁⲗⲙⲟⲥ ⲛⲉⲙ ⲡⲓⲉⲩⲁⲅⲅⲉⲗⲓⲟⲛ',
		'C9C34475-5E28-474B-96E1-F9B10EC72ED4',
		'أَلْحَانُ سَبْتِ النُّورِ قَبْلَ قِرَاءَةِ الْمَزْمُورِ وَالْإِنْجِيلِ',
		'04876938-8C31-4A8D-9784-5412FC99ECA2',
		'The Hymns for the Saturday of the Apocalypse before the Reading of the Psalm and the Gospel',
		'9BF4C04E-8C13-4D84-8B74-6F3804C20A90',
		'Die Lieder für den Samstag der Offenbarung vor der Lesung des Psalms und des Evangeliums'
	);

textTheHymnsForTheSaturdayOfTheApocalypseBeforeTheReadingOfThePsalmAndTheGospel.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheSaturdayOfTheApocalypseBeforeTheReadingOfThePsalmAndTheGospel.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheSaturdayOfTheApocalypseBeforeTheReadingOfThePsalmAndTheGospel.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheSaturdayOfTheApocalypseBeforeTheReadingOfThePsalmAndTheGospel.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheHymnsForTheSaturdayOfTheApocalypseBeforeTheReadingOfThePsalmAndTheGospel.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const chapterTheHymnsForTheSaturdayOfTheApocalypseBeforeTheReadingOfThePsalmAndTheGospel =
	registerNode<Basenode>({
		id: '1EDD20AA-20DD-4545-956E-BD070F17951E',
		users: [],
		type: NodeType.Chapter,
		value: textTheHymnsForTheSaturdayOfTheApocalypseBeforeTheReadingOfThePsalmAndTheGospel.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheParalexForTheSaturdayOfTheApocalypse = await makeMultilingualTextWithId(
	'7CD4BC52-A40C-45F9-9AE9-0F410B0C9ECD',
	'EB7577FA-4523-480D-8E16-B02187DB4861',
	'Ἡ Παράλεξις διὰ τὸ Σάββατον τῆς Ἀποκαλύψεως',
	'DA748480-31DB-4072-8E14-10C2E4D6908F',
	'Ϯⲡⲁⲣⲁⲗⲉⲝⲓⲥ ⲉⲑⲃⲉ ⲡⲓⲥⲁⲃⲃⲁⲧⲟⲛ ⲛ̀ⲧⲉ ϯⲁ̀ⲡⲟⲕⲁⲗⲩⲯⲓⲥ',
	'0B3656AD-4999-417D-83A7-03E98CC2863A',
	'الْبَرْلُكْسُ لِسَبْتِ النُّورِ',
	'068E0B89-56AB-4822-BD66-3D3439D9C939',
	'The Paralex for the Saturday of the Apocalypse',
	'781443BA-3F92-437D-A203-2DE0E016BC7F',
	'Der Paralex für den Samstag der Offenbarung'
);

textTheParalexForTheSaturdayOfTheApocalypse.texts.ancient_greek.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheSaturdayOfTheApocalypse.texts.coptic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheSaturdayOfTheApocalypse.texts.arabic.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheSaturdayOfTheApocalypse.texts.english.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';
textTheParalexForTheSaturdayOfTheApocalypse.texts.german.status =
	'4ACF926E-370D-4D90-B642-530FA1A81E24';

export const sectionTheParalexForTheSaturdayOfTheApocalypse = registerNode<Basenode>({
	id: 'C122A757-F5D0-4188-BCC3-ECE3E9A52A96',
	users: [],
	type: NodeType.Section,
	value: textTheParalexForTheSaturdayOfTheApocalypse.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheHymnsForTheSaturdayOfTheApocalypseBeforeTheReadingOfThePsalmAndTheGospel, [
	[sectionTheParalexForTheSaturdayOfTheApocalypse]
]);
