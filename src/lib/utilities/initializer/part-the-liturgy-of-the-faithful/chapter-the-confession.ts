import type { Basenode } from '$lib/models/basenode.model';
import { ContentType } from '$lib/models/content-type.model';
import { NodeType } from '$lib/models/node-type.model';
import { makeMultilingualTextWithId, setChildren } from '$lib/utilities/initializer/constructors';
import { registerNode } from '$lib/utilities/initializer/registry';

export const textTheConfession = await makeMultilingualTextWithId(
	'28D372FD-E8BB-4E0A-8C59-F53942109B81',
	'F28B3BF0-2992-4FF0-AEA5-6DBCB73B9DD5',
	'Ἡ Ὁμολογία',
	'61381B50-1B21-4538-9AD9-EF12FA4B0F46',
	'Ϯⲟⲙⲟⲗⲟⲅⲓⲁ',
	'4AC0A231-1DC7-45B3-849C-1F3DF0A2771B',
	'الاِعْتِرَافُ',
	'46879386-7BBE-4D80-B212-0F4913E98DF2',
	'The Confession',
	'E17EC9FA-3619-48E1-A3C8-37D1E0F44080',
	'Das Bekenntnis'
);

export const chapterTheConfession = registerNode<Basenode>({
	id: 'D8F0BAAD-6760-4B29-9088-832CC7EB706F',
	users: [],
	type: NodeType.Chapter,
	value: textTheConfession.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheLordsPrayer = await makeMultilingualTextWithId(
	'E1FEC3CB-62A5-478C-A796-C19A72A174C3',
	'610B4427-AB79-4CEA-830F-789159EC0D94',
	'Ἡ Κυριακὴ Προσευχή',
	'2B06E038-BFB5-4B10-86C3-9ECF46979FB0',
	'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ Ⲡ̀ϭⲟⲓⲥ',
	'4A978666-794A-4826-9A9F-85B47673522E',
	'صَلاَةُ الرَّبِّ',
	'F0A6698F-03D9-4A8F-9AFC-46DE6547C3EB',
	"The Lord's Prayer",
	'3BBF2349-6313-4FF6-9A0E-506DC6F2952E',
	'Das Gebet des Herrn'
);

export const sectionTheLordsPrayer = registerNode<Basenode>({
	id: '3F369F36-CC76-4D30-BABA-96F64A85D7EF',
	users: [],
	type: NodeType.Section,
	value: textTheLordsPrayer.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerForPreservationFromSinAndTemptation = await makeMultilingualTextWithId(
	'B73F70F1-06FB-4E54-9EE5-01030138EC97',
	'8B5F9B77-BF78-4065-8656-3D47D2BA13B7',
	'Ἡ Εὐχὴ τῆς φυλακῆς ἀπὸ τῆς ἁμαρτίας καὶ τοῦ πειρασμοῦ',
	'34E2A482-5592-4551-932F-E4BB7C5769E0',
	'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ ⲡⲓⲁ̀ⲣⲉϩ ⲉ̀ⲃⲟⲗϩⲁ ⲫ̀ⲛⲟⲃⲓ ⲛⲉⲙ ⲡⲓⲡⲓⲣⲁⲥⲙⲟⲥ',
	'AEDFF534-BEAF-4A1D-9E34-D10CEBA3E2F0',
	'صَلاَةُ الْحِفْظِ مِنَ الْخَطِيَّةِ وَالتَّجْرِبَةِ',
	'F78A0FC4-90A3-43CF-B12B-32830BB18A8A',
	'The Prayer for Preservation from Sin and Temptation',
	'CD84D08A-B781-4A0E-98AA-554A3F2C351B',
	'Das Gebet für die Bewahrung vor der Sünde und der Versuchung'
);

export const sectionThePrayerForPreservationFromSinAndTemptation = registerNode<Basenode>({
	id: '27A9A6AE-21AA-423A-BF29-F74CC447FB4F',
	users: [],
	type: NodeType.Section,
	value: textThePrayerForPreservationFromSinAndTemptation.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerOfSubmission = await makeMultilingualTextWithId(
	'F690C327-3114-4C7E-8A37-CE7DE22EED40',
	'E50766AA-7068-4C2C-9E00-4B8CC8AB96D4',
	'Ἡ Εὐχὴ τῆς Ὑποταγῆς',
	'2C6E0664-3E40-41E5-B2B4-40E8D61A64AC',
	'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ ⲡⲓϩⲱⲟⲩⲧ',
	'C1D46ED5-E1B0-4508-B86B-6CEB44BEF28D',
	'صَلاَةُ الْخُضُوعِ',
	'3DC41379-D306-479B-8796-B16A5C212148',
	'The Prayer of Submission',
	'09F73440-0537-40C7-A1B8-6EE787A4B121',
	'Das Gebet der Hingabe'
);

export const sectionThePrayerOfSubmission = registerNode<Basenode>({
	id: 'DF28B664-8D12-48E7-A5E2-6C8998777A5C',
	users: [],
	type: NodeType.Section,
	value: textThePrayerOfSubmission.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textThePrayerOfAbsolution = await makeMultilingualTextWithId(
	'BAF86F1E-E3C7-4BC8-B2A4-87EE3F5C622A',
	'B3A233D6-5BCB-461B-B93D-E42C9A8E91EC',
	'Ἡ Εὐχὴ τῆς Ἀπολύσεως',
	'C329C594-ECB5-4280-BE23-321E4CBB5854',
	'Ⲡⲓϣⲗⲏⲗ ⲛ̀ⲧⲉ ⲡⲓⲭⲱ ⲉ̀ⲃⲟⲗ',
	'6D1622BD-265D-483D-BAD1-D1DECEDA8F66',
	'صَلاَةُ الْحَلِّ',
	'FA0CD121-5951-492A-8A71-B0FBDD66CB89',
	'The Prayer of Absolution',
	'B641809D-542E-4305-9946-B01980767BD8',
	'Das Gebet des Losspruches'
);

export const sectionThePrayerOfAbsolution = registerNode<Basenode>({
	id: 'B2D943B8-163F-4081-AA45-C1365A7DC2B4',
	users: [],
	type: NodeType.Section,
	value: textThePrayerOfAbsolution.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheShortLitanyForThePeaceOfTheChurchThePatriarchTheMetropolitanOrBishopAndTheAssemblies =
	await makeMultilingualTextWithId(
		'7F630295-26C9-4F0C-A381-D4ED10FE1104',
		'6BF3C9BE-D056-4FF4-A2F7-1F8ADE6401A7',
		'Ἡ Σύντομος Εὐχὴ ὑπὲρ τῆς εἰρήνης τῆς Ἐκκλησίας, τοῦ Πατριάρχου, τοῦ Μητροπολίτου ἢ τοῦ Ἐπισκόπου, καὶ τῶν Συνάξεων',
		'42E63DB2-1902-4588-B7E1-5684618B69AC',
		'Ϯⲉⲩⲭⲏ ⲛ̀ⲕⲟⲩϫⲓ ⲛ̀ⲧⲉ ϯϩⲓⲣⲏⲛⲏ ⲛ̀ⲧⲉ ϯⲉⲕⲕⲗⲏⲥⲓⲁ ⲛⲉⲙ ⲡⲓⲡⲁⲧⲣⲓⲁⲣⲭⲏⲥ ⲛⲉⲙ ⲡⲓⲙⲏⲧⲣⲟⲡⲟⲗⲓⲧⲏⲥ ⲓⲉ ⲡⲓⲉ̀ⲡⲓⲥⲕⲟⲡⲟⲥ ⲛⲉⲙ ⲛⲓⲑⲱⲟⲩϯ',
		'F6CC379B-1B05-4EA8-ABAF-F2D725DBA97C',
		'أُوشِيَةُ سَلاَمِ الْكَنِيسَةِ وَالْبَطْرِيَرْكِ وَالْمُطْرَانِ أَوِ الْأُسْقُفِ وَالاِجْتِمَاعَاتِ الْقَصِيرَةُ',
		'BF3CDD64-D9A7-466B-B5D1-50935969C555',
		'The Short Litany for the Peace of the Church, the Patriarch, the Metropolitan or Bishop and the Assemblies',
		'E316F60D-ABA2-4C91-ABBE-F2A345BD6FBD',
		'Das kurze Gebet für den Frieden der Kirche, für den Patriarchen sowie den Metropoliten oder Bischof und für die Versammlungen'
	);

export const sectionTheShortLitanyForThePeaceOfTheChurchThePatriarchTheMetropolitanOrBishopAndTheAssemblies =
	registerNode<Basenode>({
		id: '1B13A9F5-100B-45BE-8B78-4AC2854D1EBE',
		users: [],
		type: NodeType.Section,
		value:
			textTheShortLitanyForThePeaceOfTheChurchThePatriarchTheMetropolitanOrBishopAndTheAssemblies.id,
		valueType: ContentType.MultilingualText,
		children: []
	});

export const textTheHolyThingsForTheHoly = await makeMultilingualTextWithId(
	'DB3FC96D-CD39-45D1-A5EC-4D64D4DDD7D5',
	'54C62C48-CBAB-4B19-979D-E035A1BD75CB',
	'Τὰ Ἅγια τοῖς Ἁγίοις',
	'AEFD42A1-FBD8-40A6-8355-80A551CAF18E',
	'Ⲛⲏ ⲉⲑⲟⲩⲁⲃ ⲛ̀ⲛⲏ ⲉⲑⲟⲩⲁⲃ',
	'8111396E-A3B7-4982-A820-D51BAFC9CE69',
	'الْقُدْسَاتُ لِلْقِدِّيسِينَ',
	'CB603533-E7F2-4A6A-83EA-AC521094A7F4',
	'The Holy Things for the Holy',
	'877065C5-A678-4B15-9698-E4F463659354',
	'Das Heilige den Heiligen'
);

export const sectionTheHolyThingsForTheHoly = registerNode<Basenode>({
	id: 'AA0902E6-4C34-4B35-B844-9626EEC779D7',
	users: [],
	type: NodeType.Section,
	value: textTheHolyThingsForTheHoly.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheConfessionSection = await makeMultilingualTextWithId(
	'E09219FE-9ACE-463B-A44E-4B7A089B79BF',
	'ED1EA9EA-9837-4347-967A-E692F6FB6CAF',
	'Ἡ Ὁμολογία',
	'0D076200-3F78-4F95-9DD5-81A16513F14D',
	'Ϯⲟⲙⲟⲗⲟⲅⲓⲁ',
	'DA12381B-8CF3-4BFB-A6EA-E6BB8BA7DDAC',
	'الاِعْتِرَافُ',
	'521F58CD-AD37-4D5F-A3A3-801E270A0208',
	'The Confession',
	'F5846A0A-2119-4EB5-BE6A-D080092172EE',
	'Das Bekenntnis'
);

export const sectionTheConfession = registerNode<Basenode>({
	id: '04172A7E-6E3F-4C1B-9358-AE3EC51CF5C9',
	users: [],
	type: NodeType.Section,
	value: textTheConfessionSection.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAResponseToTheConfession = await makeMultilingualTextWithId(
	'AD39DBFA-90F2-4D06-A879-74758D77C469',
	'0570714E-8464-4C4D-8912-D5627E7CE751',
	'Ἀπόκρισις τῆς Ὁμολογίας',
	'71954216-A0BB-4C19-A8FA-703CCE4EBFDC',
	'Ⲟⲩⲉⲣⲟⲩⲱ ⲛ̀ⲧⲉ ϯⲟⲙⲟⲗⲟⲅⲓⲁ',
	'5B45BC35-5374-4160-894B-A13057E9E587',
	'مَرَدٌّ عَلَى الاِعْتِرَافِ',
	'2678F803-6B33-4D14-B0B6-6763E5B76A9B',
	'A Response to the Confession',
	'F2A92237-CCF9-48C4-981D-48684DC176ED',
	'Eine Erwiderung des Bekenntnisses'
);

export const sectionAResponseToTheConfession = registerNode<Basenode>({
	id: '38F967A3-77E3-4576-8431-4E47B87C189F',
	users: [],
	type: NodeType.Section,
	value: textAResponseToTheConfession.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAnotherResponseToTheConfession = await makeMultilingualTextWithId(
	'707B38CB-EAD3-40B1-AB71-D3B499265AAA',
	'26B84134-4C1E-44F7-A454-8E4E0EB9F257',
	'Ἄλλη Ἀπόκρισις τῆς Ὁμολογίας',
	'5CDCE310-6B2D-40AE-9A21-8E98A1421226',
	'Ⲕⲉⲉ̀ⲣⲟⲩⲱ ⲛ̀ⲧⲉ ϯⲟⲙⲟⲗⲟⲅⲓⲁ',
	'2CBFC7B9-9B49-473F-8B10-5907ABC4FE01',
	'مَرَدٌّ آخَرُ عَلَى الاِعْتِرَافِ',
	'3F6475BF-41FA-459E-9C95-70CE780C8CCF',
	'Another Response to the Confession',
	'1B3CF4E2-B701-4170-9754-DC1D01890F8D',
	'Eine andere Erwiderung des Bekenntnisses'
);

export const sectionAnotherResponseToTheConfession = registerNode<Basenode>({
	id: 'EC8B19CC-7435-49F9-8984-D59025412C44',
	users: [],
	type: NodeType.Section,
	value: textAnotherResponseToTheConfession.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAPrayerForParticipationInTheEucharist = await makeMultilingualTextWithId(
	'B449D021-5D97-48D7-87B5-50391DB01EEE',
	'029B2B39-635C-40E9-8C3D-B3F8FB14AEF9',
	'Εὐχὴ διὰ τὴν μετάληψιν τῆς Εὐχαριστίας',
	'78ACF7CD-F3B9-4817-A2D0-5E4B7A2C93F8',
	'Ⲟⲩϣⲗⲏⲗ ⲉⲑⲃⲉ ⲡⲓϭⲓ ⲛ̀ⲧⲉ ϯⲉⲩⲭⲁⲣⲓⲥⲧⲓⲁ',
	'48D68604-95E8-45DB-9595-540F42AC12FF',
	'صَلاَةٌ لِلتَّنَاوُلِ مِنَ الإِفْخَارِسْتِيَّا',
	'AB23FD94-649C-444C-88C5-FC7A145057B5',
	'A Prayer for Participation in the Eucharist',
	'05B3B348-7C1B-48D0-BFE8-CB20C4218BCF',
	'Ein Gebet zur Teilnahme an der Eucharistie'
);

export const sectionAPrayerForParticipationInTheEucharist = registerNode<Basenode>({
	id: 'C95193E6-3AF3-4A06-8691-ECD382F395EA',
	users: [],
	type: NodeType.Section,
	value: textAPrayerForParticipationInTheEucharist.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textASecondPrayerForParticipationInTheEucharist = await makeMultilingualTextWithId(
	'0AA5B2F9-C73B-4612-828B-F76029121F5E',
	'E225162B-FD92-4A82-8B61-E8B78DAC8FBC',
	'Δευτέρα Εὐχὴ διὰ τὴν μετάληψιν τῆς Εὐχαριστίας',
	'00A4F17D-A0D3-4BB0-9791-F1BBB8AE4BC5',
	'Ⲡⲓⲙⲁϩⲥ̀ⲛⲟⲩϯ ⲛ̀ϣⲗⲏⲗ ⲉⲑⲃⲉ ⲡⲓϭⲓ ⲛ̀ⲧⲉ ϯⲉⲩⲭⲁⲣⲓⲥⲧⲓⲁ',
	'7E8B2E2B-46E9-451C-A80B-5D0463DD84E2',
	'صَلاَةٌ ثَانِيَةٌ لِلتَّنَاوُلِ مِنَ الإِفْخَارِسْتِيَّا',
	'B06A91C7-E64B-41E8-AA4C-CF9BA7D65FBA',
	'A Second Prayer for Participation in the Eucharist',
	'AE535AD1-2D91-4132-B13E-6266BBD0E1DD',
	'Ein zweites Gebet zur Teilnahme an der Eucharistie'
);

export const sectionASecondPrayerForParticipationInTheEucharist = registerNode<Basenode>({
	id: 'BADFDF06-1C6D-4E76-A6AD-17C80839F067',
	users: [],
	type: NodeType.Section,
	value: textASecondPrayerForParticipationInTheEucharist.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAThirdPrayerForParticipationInTheEucharist = await makeMultilingualTextWithId(
	'0B6E7C7B-1409-4674-8C31-BB5231DAC17C',
	'69898F80-79F0-4870-A1C5-BB2A0599410A',
	'Τρίτη Εὐχὴ διὰ τὴν μετάληψιν τῆς Εὐχαριστίας',
	'A3153B10-5CD2-436B-87E6-473A3E3F0B04',
	'Ⲡⲓⲙⲁϩϣⲟⲙⲧ ⲛ̀ϣⲗⲏⲗ ⲉⲑⲃⲉ ⲡⲓϭⲓ ⲛ̀ⲧⲉ ϯⲉⲩⲭⲁⲣⲓⲥⲧⲓⲁ',
	'420692CA-676E-44DF-B31F-1B9CD7F16FF7',
	'صَلاَةٌ ثَالِثَةٌ لِلتَّنَاوُلِ مِنَ الإِفْخَارِسْتِيَّا',
	'20FEF235-0130-4F57-95BB-4C1DF97767C1',
	'A Third Prayer for Participation in the Eucharist',
	'5948E1A4-F0DB-42A2-BA48-DA6742570408',
	'Ein drittes Gebet zur Teilnahme an der Eucharistie'
);

export const sectionAThirdPrayerForParticipationInTheEucharist = registerNode<Basenode>({
	id: '2C3AE5B3-F8A2-4545-83E1-C1A2F6133AA9',
	users: [],
	type: NodeType.Section,
	value: textAThirdPrayerForParticipationInTheEucharist.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textAFourthPrayerForParticipationInTheEucharist = await makeMultilingualTextWithId(
	'A024BF71-F8C0-4DAF-AE80-4BDBA39358A0',
	'3451E866-7BA1-4341-8871-F7B5A91507D8',
	'Τετάρτη Εὐχὴ διὰ τὴν μετάληψιν τῆς Εὐχαριστίας',
	'CDB11DC8-6FDA-4B6B-BFA8-7E7414EADA66',
	'Ⲡⲓⲙⲁϩϥⲧⲟⲟⲩ ⲛ̀ϣⲗⲏⲗ ⲉⲑⲃⲉ ⲡⲓϭⲓ ⲛ̀ⲧⲉ ϯⲉⲩⲭⲁⲣⲓⲥⲧⲓⲁ',
	'F639FCF5-6B1F-4E74-BEA2-2B969102D7C2',
	'صَلاَةٌ رَابِعَةٌ لِلتَّنَاوُلِ مِنَ الإِفْخَارِسْتِيَّا',
	'0E416279-7539-420B-AD6B-576744B508E0',
	'A Fourth Prayer for Participation in the Eucharist',
	'A96EC154-0DF2-4978-B53E-D93647CF008C',
	'Ein viertes Gebet zur Teilnahme an der Eucharistie'
);

export const sectionAFourthPrayerForParticipationInTheEucharist = registerNode<Basenode>({
	id: 'F0187AF3-6B7F-42C7-A8FB-BE0C94136B7D',
	users: [],
	type: NodeType.Section,
	value: textAFourthPrayerForParticipationInTheEucharist.id,
	valueType: ContentType.MultilingualText,
	children: []
});

export const textTheConclusionOfTheConfession = await makeMultilingualTextWithId(
	'E6D048DF-CE9B-40EC-80DE-426954876C3C',
	'88F4C64A-99F5-447D-97E7-3C338CE831BD',
	'Ἡ Λῆξις τῆς Ὁμολογίας',
	'7A410CF0-CC67-43E6-B4E0-DBBF086A77C5',
	'Ⲡⲓϫⲱⲕ ⲛ̀ⲧⲉ ϯⲟⲙⲟⲗⲟⲅⲓⲁ',
	'914C3789-0EC9-4615-B431-B85E943B659C',
	'خِتَامُ الاِعْتِرَافِ',
	'9888C5D2-3E41-4F51-BAA9-5FB73A99352F',
	'The Conclusion of the Confession',
	'5EB074FB-A4DB-4B8E-93D5-2EE3CC3B2FF1',
	'Der Abschluss des Bekenntnisses'
);

export const sectionTheConclusionOfTheConfession = registerNode<Basenode>({
	id: 'F97FEA57-539B-4A32-BF59-132BD09079A9',
	users: [],
	type: NodeType.Section,
	value: textTheConclusionOfTheConfession.id,
	valueType: ContentType.MultilingualText,
	children: []
});

setChildren(chapterTheConfession, [
	[sectionTheLordsPrayer],
	[sectionThePrayerForPreservationFromSinAndTemptation],
	[sectionThePrayerOfSubmission],
	[sectionThePrayerOfAbsolution],
	[sectionTheShortLitanyForThePeaceOfTheChurchThePatriarchTheMetropolitanOrBishopAndTheAssemblies],
	[sectionTheHolyThingsForTheHoly],
	[sectionTheConfession],
	[sectionAResponseToTheConfession],
	[sectionAnotherResponseToTheConfession],
	[
		sectionAPrayerForParticipationInTheEucharist,
		sectionASecondPrayerForParticipationInTheEucharist,
		sectionAThirdPrayerForParticipationInTheEucharist,
		sectionAFourthPrayerForParticipationInTheEucharist
	],
	[sectionTheConclusionOfTheConfession]
]);
