/* Feste Lerndaten: Surennamen, deutsche Wort-für-Wort-Bedeutungen, Tajweed-Lektionen, Wortschatz */

const SURA_DE=['Die Eröffnung','Die Kuh','Die Sippe Imrans','Die Frauen','Der Tisch','Das Vieh','Die Höhen','Die Beute','Die Reue','Yunus','Hud','Yusuf','Der Donner','Ibrahim','Al-Hidschr','Die Bienen','Die Nachtreise','Die Höhle','Maryam','Ta-Ha','Die Propheten','Die Pilgerfahrt','Die Gläubigen','Das Licht','Die Unterscheidung','Die Dichter','Die Ameisen','Die Geschichte','Die Spinne','Die Römer','Luqman','Die Niederwerfung','Die Gruppierungen','Saba','Der Erschaffer','Ya-Sin','Die sich Reihenden','Sad','Die Scharen','Der Vergebende','Ausführlich dargelegt','Die Beratung','Der Goldschmuck','Der Rauch','Die Kniende','Die Sanddünen','Muhammad','Der Sieg','Die Gemächer','Qaf','Die Aufwirbelnden','Der Berg','Der Stern','Der Mond','Der Allerbarmer','Das eintreffende Ereignis','Das Eisen','Die Streitende','Die Versammlung','Die Geprüfte','Die Reihe','Der Freitag','Die Heuchler','Die gegenseitige Übervorteilung','Die Scheidung','Das Verbot','Die Herrschaft','Das Schreibrohr','Die unausweichliche Wahrheit','Die Aufstiegswege','Nuh','Die Dschinn','Der Eingehüllte','Der Zugedeckte','Die Auferstehung','Der Mensch','Die Entsandten','Die Kunde','Die Entreißenden','Er runzelte die Stirn','Das Einrollen','Das Zerbrechen','Die das Maß Verkürzenden','Das Zerreißen','Die Türme','Der Nachtstern','Der Höchste','Die Bedeckende','Die Morgendämmerung','Die Stadt','Die Sonne','Die Nacht','Der Vormittag','Das Weiten','Die Feige','Das Anhängsel','Die Bestimmung','Der klare Beweis','Das Beben','Die Rennenden','Die Pochende','Die Vermehrung','Die Zeit','Der Stichler','Der Elefant','Quraisch','Die Hilfeleistung','Die Fülle','Die Ungläubigen','Die Hilfe','Die Palmfasern','Die Aufrichtigkeit','Der Tagesanbruch','Die Menschen'];

/* Deutsche Bedeutung pro Wort, in der Reihenfolge der Wörter auf quran.com.
   Passt die Wortzahl nicht, zeigt die App für diesen Vers keine Wort-Bedeutungen. */
const DE_WBW={
'1:1':['im Namen','Allahs','des Allerbarmers','des Barmherzigen'],
'1:2':['(alles) Lob','gehört Allah','dem Herrn','der Welten'],
'1:3':['dem Allerbarmer','dem Barmherzigen'],
'1:4':['dem Herrscher','des Tages','des Gerichts'],
'1:5':['Dir allein','dienen wir','und Dich allein','bitten wir um Hilfe'],
'1:6':['leite uns','den Weg','den geraden'],
'1:7':['den Weg','derer, die','Du begnadet hast','über sie / ihnen','nicht (derer)','die Zorn erregt haben','über sie / ihnen','und nicht','der Irregehenden'],
'2:156':['die(jenigen)','wenn','sie trifft','ein Unglück','sagen','wahrlich, wir','gehören Allah','und wahrlich, wir','zu Ihm','kehren zurück'],
'2:255':['Allah','(es gibt) keinen','Gott','außer','Ihm','dem Lebendigen','dem Beständigen','nicht','überkommt Ihn','Schlummer','und nicht','Schlaf','Ihm gehört','was','in','den Himmeln','und was','in / auf','der Erde','wer','ist es','der','Fürsprache einlegt','bei Ihm','außer','mit Seiner Erlaubnis','Er weiß','was','zwischen','ihren Händen (vor ihnen)','und was','hinter ihnen','und nicht','umfassen sie','etwas','von','Seinem Wissen','außer','was','Er will','umfasst','Sein Kursī (Fußschemel)','die Himmel','und die Erde','und nicht','ermüdet Ihn','ihre Bewahrung','und Er ist','der Erhabene','der Gewaltige'],
'103:1':['bei der Zeit'],
'103:2':['wahrlich','der Mensch','ist gewiss in','Verlust'],
'103:3':['außer','denjenigen, die','glauben','und tun','gute Werke','und einander ans Herz legen','die Wahrheit','und einander ans Herz legen','die Geduld'],
'108:1':['wahrlich, Wir','haben dir gegeben','al-Kauthar (die Fülle)'],
'108:2':['so bete','zu deinem Herrn','und opfere'],
'108:3':['wahrlich','dein Hasser','er (ist)','der Abgeschnittene'],
'109:1':['sag','o ihr','Ungläubigen'],
'109:2':['nicht','diene ich','dem, was','ihr dient'],
'109:3':['und nicht','ihr','seid Dienende','dessen, was','ich diene'],
'109:4':['und nicht','ich','bin Dienender','dessen, was','ihr gedient habt'],
'109:5':['und nicht','ihr','seid Dienende','dessen, was','ich diene'],
'109:6':['euch','eure Religion','und mir','meine Religion'],
'110:1':['wenn','kommt','die Hilfe','Allahs','und der Sieg'],
'110:2':['und du siehst','die Menschen','eintreten','in','die Religion','Allahs','in Scharen'],
'110:3':['dann preise','mit dem Lob','deines Herrn','und bitte Ihn um Vergebung','wahrlich, Er','ist (stets)','der Reue Annehmende'],
'112:1':['sag','Er (ist)','Allah','der Eine'],
'112:2':['Allah','der Unabhängige (alle brauchen Ihn)'],
'112:3':['nicht','hat Er gezeugt','und nicht','wurde Er gezeugt'],
'112:4':['und nicht','ist','Ihm','gleich','irgendeiner'],
'113:1':['sag','ich nehme Zuflucht','beim Herrn','des Tagesanbruchs'],
'113:2':['vor','dem Übel','dessen, was','Er erschaffen hat'],
'113:3':['und vor','dem Übel','der Finsternis','wenn','sie hereinbricht'],
'113:4':['und vor','dem Übel','der Bläserinnen','auf','die Knoten'],
'113:5':['und vor','dem Übel','eines Neiders','wenn','er neidet'],
'114:1':['sag','ich nehme Zuflucht','beim Herrn','der Menschen'],
'114:2':['dem König','der Menschen'],
'114:3':['dem Gott','der Menschen'],
'114:4':['vor','dem Übel','des Einflüsterers','des Sich-Zurückziehenden'],
'114:5':['der','einflüstert','in','die Brüste','der Menschen'],
'114:6':['von / unter','den Dschinn','und den Menschen']
};

/* Lern-Suren für das Quiz: hier gibt es deutsche Wort-Bedeutungen */
const LERN=[{n:1},{n:103},{n:108},{n:109},{n:110},{n:112},{n:113},{n:114},{n:2,keys:['2:156','2:255']}];

const TJ=[
{id:'zeichen',t:'Grundzeichen',ar:'الحركات',intro:'Die kleinen Zeichen über und unter den Buchstaben bestimmen die Vokale. Wer sie sicher erkennt, kann jedes Wort lautieren.',r:[
 {n:'Fatḥa',ar:'فَتْحَة',d:'Schräger Strich über dem Buchstaben: kurzes „a“.',x:[['[نَ]عْبُدُ','1:5']]},
 {n:'Kasra',ar:'كَسْرَة',d:'Schräger Strich unter dem Buchstaben: kurzes „i“.',x:[['[بِ]سْمِ','1:1']]},
 {n:'Ḍamma',ar:'ضَمَّة',d:'Kleines Wāw über dem Buchstaben: kurzes „u“.',x:[['[قُ]لْ','112:1']]},
 {n:'Sukūn',ar:'سُكُون',d:'Kleiner Kreis: Der Buchstabe hat keinen Vokal.',x:[['قُ[لْ]','112:1']]},
 {n:'Shadda',ar:'شَدَّة',d:'Kleines „w“: Der Buchstabe wird verdoppelt.',x:[['رَ[بِّ]','1:2']]},
 {n:'Tanwīn',ar:'تَنْوِين',d:'Doppelter Vokal am Wortende: „an“, „in“ oder „un“.',x:[['أَحَ[دٌ]','112:1']]},
 {n:'Madda',ar:'مَدَّة',d:'Welle über dem Alif: langes „ā“, meist mit Hamza davor.',x:[['[آ]مَنُوا','103:3']]}
]},
{id:'nun',t:'Nūn sākin und Tanwīn',ar:'النون الساكنة والتنوين',intro:'Steht ein Nūn ohne Vokal (نْ) oder ein Tanwīn, hängt die Aussprache vom nächsten Buchstaben ab. Es gibt vier Regeln.',note:'Idghām gibt es nur über zwei Wörter hinweg. Innerhalb eines Wortes, zum Beispiel in دُنْيَا, wird das Nūn klar gesprochen.',r:[
 {n:'Iẓhār',ar:'إظهار',l:'ء ه ع ح غ خ',d:'Vor den sechs Kehlbuchstaben wird das Nūn klar und ohne Ghunna gesprochen.',x:[['أَ[نْعَ]مْتَ','1:7'],['حَاسِ[دٍ إِ]ذَا','113:5'],['كُفُ[وًا أَ]حَدٌ','112:4']]},
 {n:'Idghām mit Ghunna',ar:'إدغام بغنة',l:'ي ن م و',d:'Das Nūn verschmilzt mit dem nächsten Buchstaben. Dabei klingt eine Ghunna (Nasal) zwei Harakat lang.',x:[['سِنَ[ةٌ وَ]لَا','2:255'],['[مَنْ يَ]قُولُ','2:8']]},
 {n:'Idghām ohne Ghunna',ar:'إدغام بغير غنة',l:'ل ر',d:'Das Nūn verschwindet ganz im Lām oder Rāʾ, ohne Ghunna.',x:[['هُ[دًى لِ]لْمُتَّقِينَ','2:2'],['[مِنْ رَ]بِّهِمْ','2:5']]},
 {n:'Iqlāb',ar:'إقلاب',l:'ب',d:'Vor Bāʾ wird das Nūn zu einem versteckten Mīm, mit Ghunna. Im Mushaf steht dann ein kleines Mīm darüber.',x:[['لَيُ[نْبَ]ذَنَّ','104:4'],['[مِنْ بَ]عْدِ','2:27']]},
 {n:'Ikhfāʾ',ar:'إخفاء',l:'ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك',d:'Vor den übrigen 15 Buchstaben wird das Nūn versteckt: halb klar, halb verschmolzen, mit Ghunna.',x:[['[مِنْ شَ]رِّ','113:2'],['الْإِ[نْسَ]انَ','103:2'],['أَ[نْتُ]مْ','109:3']]}
]},
{id:'mim',t:'Mīm sākin',ar:'الميم الساكنة',intro:'Für ein Mīm ohne Vokal (مْ) gibt es drei Regeln, je nach folgendem Buchstaben.',r:[
 {n:'Ikhfāʾ shafawī',ar:'إخفاء شفوي',l:'ب',d:'Vor Bāʾ wird das Mīm mit leicht geschlossenen Lippen und Ghunna versteckt.',x:[['تَرْمِي[هِمْ بِ]حِجَارَةٍ','105:4']]},
 {n:'Idghām shafawī',ar:'إدغام شفوي',l:'م',d:'Mīm vor Mīm: Beide verschmelzen zu einem doppelten Mīm mit Ghunna.',x:[['[كَمْ مِ]نْ فِئَةٍ','2:249']]},
 {n:'Iẓhār shafawī',ar:'إظهار شفوي',l:'alle anderen Buchstaben',d:'Vor allen anderen Buchstaben wird das Mīm klar gesprochen, besonders sorgfältig vor و und ف.',x:[['عَلَيْ[هِمْ غَ]يْرِ','1:7'],['لَ[كُمْ دِ]ينُكُمْ','109:6']]}
]},
{id:'gq',t:'Ghunna und Qalqala',ar:'الغنة والقلقلة',intro:'Zwei Klangregeln, die du im ganzen Koran ständig hörst.',r:[
 {n:'Ghunna',ar:'غنة',l:'نّ مّ',d:'Nūn und Mīm mit Shadda werden mit Nasalklang zwei Harakat lang gehalten.',x:[['إِ[نَّ] الْإِنْسَانَ','103:2'],['ال[نَّ]اسِ','114:1'],['الْجِ[نَّ]ةِ','114:6']]},
 {n:'Qalqala',ar:'قلقلة',l:'ق ط ب ج د',d:'Diese fünf Buchstaben (Merkwort قُطْبُ جَدٍّ) prallen hörbar nach, wenn sie Sukūn haben. Am stärksten beim Anhalten am Versende.',x:[['لَمْ يَلِ[دْ]','112:3'],['الْفَلَ[قْ]','113:1'],['إِذَا وَقَ[بْ]','113:3']]}
]},
{id:'madd',t:'Madd (Dehnung)',ar:'المد',intro:'Die Langvokale ا و ي werden gedehnt. Gezählt wird in Harakat, etwa ein Fingerbeugen pro Haraka.',r:[
 {n:'Madd ṭabīʿī',ar:'مد طبيعي',l:'ا و ي',d:'Natürliche Dehnung: zwei Harakat, wenn weder Hamza noch Sukūn folgt.',x:[['مَ[ا]لِكِ','1:4'],['صُ[دُو]رِ','114:5']]},
 {n:'Madd muttaṣil',ar:'مد متصل',l:'Langvokal und Hamza im selben Wort',d:'Das Hamza steht im selben Wort. Die Dehnung ist Pflicht: vier bis fünf Harakat.',x:[['جَ[اءَ]','110:1'],['بِمَا شَ[اءَ]','2:255']]},
 {n:'Madd munfaṣil',ar:'مد منفصل',l:'Langvokal am Wortende, Hamza am nächsten Wortanfang',d:'Das Hamza steht im nächsten Wort: vier bis fünf Harakat in der verbreiteten Lesart Ḥafṣ über Shāṭibiyya.',x:[['إِنَّ[ا أَ]عْطَيْنَاكَ','108:1'],['قَالُو[ا إِ]نَّا','2:156'],['يَ[ا أَ]يُّهَا','109:1']]},
 {n:'Madd ʿāriḍ li-s-sukūn',ar:'مد عارض للسكون',l:'Langvokal beim Anhalten',d:'Hältst du am Versende an, steht nach dem Langvokal ein Sukūn: zwei, vier oder sechs Harakat, aber immer gleich lang.',x:[['الرَّحِ[ي]مْ','1:3'],['نَسْتَعِ[ي]نْ','1:5']]},
 {n:'Madd lāzim',ar:'مد لازم',l:'Langvokal vor fester Shadda oder festem Sukūn',d:'Folgt eine feste Shadda oder ein festes Sukūn, dehnst du immer sechs Harakat.',x:[['الضَّ[ا]لِّينَ','1:7'],['الْحَ[ا]قَّةُ','69:1']]},
 {n:'Madd ṣila',ar:'مد الصلة',l:'هُ oder هِ zwischen zwei Vokalen',d:'Das Pronomen „hu“ oder „hi“ zwischen zwei vokalisierten Buchstaben wird verlängert: zwei Harakat, vor Hamza vier bis fünf.',x:[['إِنَّ[هُ] كَانَ','110:3'],['عِنْدَ[هُ] إِلَّا','2:255']]},
 {n:'Madd līn',ar:'مد اللين',l:'وْ oder يْ nach Fatḥa',d:'Wāw oder Yāʾ mit Sukūn nach Fatḥa, beim Anhalten: zwei, vier oder sechs Harakat.',x:[['الْبَ[يْ]تْ','106:3'],['خَ[وْ]فْ','106:4']]}
]},
{id:'lam',t:'Lām-Regeln',ar:'أحكام اللام',intro:'Beim Artikel „al“ und im Wort Allah gelten feste Regeln für das Lām.',r:[
 {n:'Lām qamariyya',ar:'لام قمرية',l:'أ ب غ ح ج ك و خ ف ع ق ي م ه',d:'Vor den Mondbuchstaben sprichst du das Lām des Artikels klar.',x:[['[الْ]حَمْدُ','1:2'],['[الْ]فَلَقِ','113:1']]},
 {n:'Lām shamsiyya',ar:'لام شمسية',l:'ت ث د ذ ر ز س ش ص ض ط ظ ل ن',d:'Vor den Sonnenbuchstaben fällt das Lām weg und der folgende Buchstabe wird verdoppelt.',x:[['[الرَّ]حِيمِ','1:1'],['[النَّ]اسِ','114:1'],['[الصِّ]رَاطَ','1:6']]},
 {n:'Allah schwer (Tafkhīm)',ar:'تفخيم لفظ الجلالة',l:'nach Fatḥa oder Ḍamma',d:'Nach „a“ oder „u“ sprichst du das Lām im Wort Allah voll und dunkel.',x:[['هُوَ [اللَّهُ]','112:1'],['نَصْرُ [اللَّهِ]','110:1']]},
 {n:'Allah leicht (Tarqīq)',ar:'ترقيق لفظ الجلالة',l:'nach Kasra',d:'Nach „i“ sprichst du das Lām im Wort Allah hell und dünn.',x:[['بِسْمِ [اللَّهِ]','1:1'],['[لِلَّهِ]','1:2']]}
]},
{id:'ra',t:'Rāʾ und schwere Buchstaben',ar:'التفخيم والترقيق',intro:'Manche Buchstaben klingen voll (dunkel, Zungenwurzel gehoben), andere dünn.',r:[
 {n:'Rāʾ schwer',ar:'راء مفخمة',l:'رَ رُ, oder رْ nach a oder u',d:'Rāʾ mit Fatḥa oder Ḍamma, oder mit Sukūn nach Fatḥa oder Ḍamma, klingt voll.',x:[['[رَ]بِّ','1:2'],['وَانْحَ[رْ]','108:2']]},
 {n:'Rāʾ leicht',ar:'راء مرققة',l:'رِ, oder رْ nach i',d:'Rāʾ mit Kasra, oder mit Sukūn nach Kasra (wenn kein schwerer Buchstabe folgt), klingt dünn.',x:[['صُدُو[رِ]','114:5'],['فِ[رْ]عَوْنَ','2:49']]},
 {n:'Schwere Buchstaben',ar:'حروف الاستعلاء',l:'خ ص ض غ ط ق ظ',d:'Diese sieben Buchstaben (Merkwort خُصَّ ضَغْطٍ قِظْ) klingen immer voll, auch mit Kasra.',x:[['الْمَ[غْضُ]وبِ','1:7'],['[خَ]لَ[قَ]','113:2'],['ال[صِّ]رَا[طَ]','1:6']]}
]},
{id:'waqf',t:'Waqf-Zeichen',ar:'علامات الوقف',intro:'Kleine Zeichen über dem Text zeigen, wo du anhalten musst, darfst oder besser weiterliest.',r:[
 {n:'Waqf lāzim',ar:'مـ',d:'Hier musst du anhalten, sonst kann sich der Sinn verändern.',x:[['[مـ]','']]},
 {n:'Nicht anhalten',ar:'لا',d:'Hier nicht anhalten. Steht das Zeichen am Versende, darfst du trotzdem anhalten.',x:[['[لا]','']]},
 {n:'Freie Wahl',ar:'ج',d:'Anhalten und Weiterlesen sind gleich gut.',x:[['[ج]','']]},
 {n:'Weiterlesen besser',ar:'صلى',d:'Anhalten ist erlaubt, Weiterlesen ist besser.',x:[['[صلى]','']]},
 {n:'Anhalten besser',ar:'قلى',d:'Weiterlesen ist erlaubt, Anhalten ist besser.',x:[['[قلى]','']]},
 {n:'Muʿānaqa',ar:'∴ ∴',d:'Zwei Punktgruppen: An einer der beiden Stellen anhalten, nicht an beiden.',x:[['[∴ ∴]','']]}
]}
];

/* Farben der Tajweed-Markierung von quran.com */
const TJ_COLORS=[
 ['ham_wasl','Hamzat al-Waṣl (beim Weiterlesen stumm)'],
 ['slnt','Stummer Buchstabe'],
 ['laam_shamsiyah','Lām shamsiyya'],
 ['madda_normal','Madd ṭabīʿī, 2 Harakat'],
 ['madda_permissible','Madd mit Wahl, 2, 4 oder 6'],
 ['madda_obligatory','Madd Pflicht, 4 bis 5'],
 ['madda_necessary','Madd lāzim, 6 Harakat'],
 ['ghunnah','Ghunna, 2 Harakat'],
 ['qalaqah','Qalqala'],
 ['ikhafa','Ikhfāʾ'],
 ['ikhafa_shafawi','Ikhfāʾ shafawī'],
 ['iqlab','Iqlāb'],
 ['idgham_ghunnah','Idghām mit Ghunna'],
 ['idgham_wo_ghunnah','Idghām ohne Ghunna'],
 ['idgham_shafawi','Idghām shafawī'],
 ['idgham_mutajanisayn','Idghām mutajānisain'],
 ['idgham_mutaqaribayn','Idghām mutaqāribain']
];

/* Wortschatz: häufige Koranwörter nach Gruppen.
   f = Schreibformen ohne Vokalzeichen, nach denen die App im ganzen Koran sucht. */
const VOCAB=[
{k:'allah',t:'Allah und Seine Namen',d:'Diese Wörter begegnen dir in fast jeder Sure, oft am Versende.',w:[
 ['اللَّه','Allah',['الله']],
 ['رَبّ','Herr',['رب','ربك','ربكم','ربهم','ربنا','ربي','ربه']],
 ['إِلَٰه','Gott, Gottheit',['اله','الهكم','الها','الهه']],
 ['الرَّحْمَٰن','der Allerbarmer',['الرحمن']],
 ['رَحِيم','barmherzig',['الرحيم','رحيم','رحيما']],
 ['عَلِيم','allwissend',['عليم','العليم','عليما']],
 ['حَكِيم','allweise',['حكيم','الحكيم','حكيما']],
 ['غَفُور','vergebend',['غفور','الغفور','غفورا']],
 ['قَدِير','allmächtig',['قدير']],
 ['سَمِيع','allhörend',['سميع','السميع']],
 ['بَصِير','allsehend',['بصير','البصير','بصيرا']],
 ['عَزِيز','mächtig, erhaben',['عزيز','العزيز']]
]},
{k:'klein',t:'Kleine Wörter',d:'Präpositionen und Bindewörter. Sie machen einen großen Teil jedes Verses aus.',w:[
 ['مِنْ / مَنْ','von, aus / wer',['من']],
 ['فِي','in',['في']],
 ['عَلَى','auf, über',['علي','عليهم','عليكم','عليه','عليها','علينا']],
 ['إِلَى','zu, nach',['الي','اليه','اليهم','اليك','اليكم']],
 ['مَا','was; nicht',['ما']],
 ['لَا','nicht, kein',['لا']],
 ['إِنَّ / أَنْ','wahrlich / dass',['ان']],
 ['إِذَا','wenn',['اذا']],
 ['إِذْ','als',['اذ']],
 ['إِلَّا','außer',['الا']],
 ['قَدْ','schon, bereits',['قد']],
 ['ثُمَّ','dann, danach',['ثم']],
 ['لَمْ','nicht (Vergangenheit)',['لم']],
 ['يَا','o',['يا']],
 ['بَلْ','vielmehr, nein',['بل']],
 ['لَوْ','wenn (doch)',['لو']],
 ['أَوْ','oder',['او']],
 ['عَنْ','von, über',['عن','عنه','عنهم','عنكم']],
 ['مَعَ','mit',['مع','معه','معكم']],
 ['عِنْدَ','bei',['عند','عنده']],
 ['كُلّ','jeder, alle',['كل']],
 ['حَتَّى','bis',['حتي']],
 ['لَعَلَّ','damit, vielleicht',['لعل','لعلكم','لعلهم']]
]},
{k:'pron',t:'Fürwörter und Hinweiswörter',d:'Wer ist gemeint? Diese Wörter verweisen auf Personen und Dinge.',w:[
 ['هُوَ','er',['هو']],
 ['هُمْ','sie (Mehrzahl)',['هم']],
 ['أَنْتَ','du',['انت']],
 ['أَنْتُمْ','ihr',['انتم']],
 ['أَنَا','ich',['انا']],
 ['نَحْنُ','wir',['نحن']],
 ['هَٰذَا','dies, dieser',['هذا','هذه']],
 ['ذَٰلِكَ','jenes, das',['ذلك','ذلكم']],
 ['الَّذِي','der, welcher',['الذي']],
 ['الَّذِينَ','diejenigen, die',['الذين']],
 ['أُولَٰئِكَ','jene',['اوليك']],
 ['كَيْفَ','wie',['كيف']]
]},
{k:'verb',t:'Häufige Verben',d:'Die Grundform steht vorne. Gezählt werden die häufigsten Formen des Verbs.',w:[
 ['قَالَ','sagen',['قال','قالوا','قالت','يقول','يقولون','قل','نقول']],
 ['كَانَ','sein, war',['كان','كانوا','كنتم','يكون','تكون','كنت']],
 ['آمَنَ','glauben',['امن','امنوا','يومنون','تومنون','يومن']],
 ['عَلِمَ','wissen',['يعلم','يعلمون','تعلمون','اعلم','اعلموا']],
 ['جَعَلَ','machen, setzen',['جعل','جعلنا','جعلوا','يجعل']],
 ['كَفَرَ','leugnen, ungläubig sein',['كفر','كفروا','يكفرون','تكفرون']],
 ['خَلَقَ','erschaffen',['خلق','خلقنا','خلقكم','يخلق']],
 ['أَنْزَلَ','herabsenden',['انزل','انزلنا','انزلناه','نزل']],
 ['جَاءَ','kommen',['جاء','جاءهم','جاءكم','جاءت','جاءتهم']],
 ['آتَى','geben',['اتينا','اتي','اتاهم','اتيناهم','اتوا']],
 ['عَمِلَ','tun, handeln',['عمل','عملوا','يعملون','تعملون']],
 ['شَاءَ','wollen',['شاء','يشاء','نشاء']],
 ['رَأَى','sehen',['تري','يرون','راي','راوا']],
 ['اتَّقَى','Allah fürchten',['اتقوا','يتقون','تتقون','اتقي']],
 ['دَعَا','rufen, bitten',['ادعوا','يدعون','تدعون','دعا']],
 ['أَطَاعَ','gehorchen',['اطيعوا','اطاع','يطع']],
 ['ذَكَرَ','gedenken',['اذكروا','يذكرون','تذكرون','ذكر']],
 ['رَجَعَ','zurückkehren',['ترجعون','يرجعون','راجعون']],
 ['أَرْسَلَ','senden',['ارسلنا','ارسل','ارسلناك']],
 ['ظَلَمَ','Unrecht tun',['ظلم','ظلموا','يظلمون']]
]},
{k:'nomen',t:'Häufige Nomen',d:'Dinge und Begriffe, die der Koran immer wieder nennt.',w:[
 ['يَوْم','Tag',['يوم','اليوم','يوميذ']],
 ['أَرْض','Erde',['الارض','ارض']],
 ['سَمَاء','Himmel',['السماء','السماوات','سماء']],
 ['نَاس','Menschen',['الناس']],
 ['قَوْم','Volk, Leute',['قوم','قومه','القوم']],
 ['شَيْء','Ding, etwas',['شيء']],
 ['آيَة','Zeichen, Vers',['ايه','ايات','اياتنا','الايات','اياته']],
 ['كِتَاب','Buch, Schrift',['الكتاب','كتاب']],
 ['عَذَاب','Strafe',['عذاب','العذاب']],
 ['رَسُول','Gesandter',['رسول','الرسول','رسوله','رسل','الرسل','رسلنا']],
 ['قَلْب','Herz',['قلب','قلبه','قلوب','قلوبهم','قلوبكم']],
 ['نَفْس','Seele, selbst',['نفس','النفس','انفسهم','انفسكم']],
 ['حَقّ','Wahrheit, Recht',['الحق','حق']],
 ['دُنْيَا','diesseitiges Leben',['الدنيا']],
 ['آخِرَة','Jenseits',['الاخره']],
 ['جَنَّة','Garten, Paradies',['جنات','الجنه','جنه']],
 ['نَار','Feuer',['النار','نار']],
 ['عَبْد','Diener',['عبد','عبده','عباد','عبادي','عبادنا']],
 ['سَبِيل','Weg',['سبيل','السبيل']],
 ['خَيْر','Gutes, besser',['خير','الخير','خيرا']],
 ['أَجْر','Lohn',['اجر','اجرا','اجرهم']],
 ['رَحْمَة','Barmherzigkeit',['رحمه','رحمته','رحمتنا']],
 ['عِلْم','Wissen',['العلم','علما']],
 ['أَمْر','Sache, Befehl',['امر','الامر','امره']],
 ['مَال','Besitz, Vermögen',['مال','اموال','اموالهم','اموالكم']],
 ['أَهْل','Leute, Familie',['اهل','اهله']]
]},
{k:'glaube',t:'Glaube und Gottesdienst',d:'Begriffe rund um Glauben, Gebet und Verhalten.',w:[
 ['مُؤْمِن','Gläubiger',['المومنين','المومنون','مومن','مومنين','المومنات']],
 ['كَافِر','Ungläubiger',['الكافرين','الكافرون','كافرين']],
 ['ظَالِم','Ungerechter',['الظالمين','الظالمون']],
 ['مُتَّقِين','die Gottesfürchtigen',['المتقين','المتقون']],
 ['هُدًى / هَدَى','Rechtleitung / leiten',['هدي','الهدي','يهدي','هدينا']],
 ['صَلَاة','Gebet',['الصلاه']],
 ['زَكَاة','Zakat, Pflichtabgabe',['الزكاه']],
 ['صَبْر','Geduld',['الصبر','صبروا','اصبر','الصابرين']],
 ['دِين','Religion, Gericht',['الدين','دين','دينكم']],
 ['تَقْوَى','Gottesfurcht',['التقوي','تقوي']],
 ['ذِكْر','Gedenken, Ermahnung',['الذكر','ذكرا']],
 ['تَوْبَة','Reue, Umkehr',['توبه','تاب','يتوب','توبوا']],
 ['شُكْر','Dank',['يشكرون','تشكرون','الشاكرين','شكر']],
 ['مَغْفِرَة','Vergebung',['مغفره','استغفروا','يغفر','اغفر']],
 ['سُجُود','Niederwerfung',['اسجدوا','سجدا','يسجد','ساجدين']]
]}
];

/* Arabisch lernen: die Buchstaben.
   c = verbindet sich nach links (false bei ا د ذ ر ز و), m = Aussprachestelle,
   x = Beispielwort aus dem Koran [Wort, Umschrift, Bedeutung, Vers, Audio] */
const ABC=[
{l:'ا',n:'Alif',t:'ā',c:false,m:'Mund und Kehle',d:'Langes „a“ nach einem Fatḥa. Trägt oft ein Hamza (أ إ), dann klingt es wie ein kurzer Stimmabsatz.',x:['أَحَدٌ','aḥadun','einer, der Eine','112:1','wbw/112_001_004.mp3']},
{l:'ب',n:'Bāʾ',t:'b',c:true,m:'Lippen',d:'Wie das deutsche b in „Ball“. Ein Punkt unten.',x:['بِسْمِ','bismi','im Namen','1:1','wbw/001_001_001.mp3']},
{l:'ت',n:'Tāʾ',t:'t',c:true,m:'Zungenspitze',d:'Wie das deutsche t, aber ohne Hauch. Zwei Punkte oben.',x:['تَبَّتْ','tabbat','zugrunde gehen','111:1','wbw/111_001_001.mp3']},
{l:'ث',n:'Thāʾ',t:'th',c:true,m:'Zungenspitze',d:'Wie das englische th in „think“: Die Zungenspitze liegt leicht zwischen den Zähnen. Drei Punkte oben.',x:['ثُمَّ','thumma','dann','102:7','wbw/102_007_001.mp3']},
{l:'ج',n:'Ǧīm',t:'dsch',c:true,m:'Zungenmitte',d:'Wie „dsch“ in „Dschungel“. Ein Punkt in der Mitte.',x:['جَآءَ','dschāʾa','kommen','110:1','wbw/110_001_002.mp3']},
{l:'ح',n:'Ḥāʾ',t:'ḥ',c:true,m:'Kehle, Mitte',d:'Ein scharf gehauchtes h aus der Mitte der Kehle, so als würdest du eine Brille anhauchen. Kein Punkt.',x:['ٱلْحَمْدُ','al-ḥamdu','das Lob','1:2','wbw/001_002_001.mp3']},
{l:'خ',n:'Chāʾ',t:'ch',c:true,m:'Kehle, oben',d:'Wie „ch“ in „Bach“. Ein Punkt oben.',x:['خَلَقَ','chalaqa','erschaffen','113:2','wbw/113_002_004.mp3']},
{l:'د',n:'Dāl',t:'d',c:false,m:'Zungenspitze',d:'Wie das deutsche d. Verbindet sich nicht mit dem nächsten Buchstaben.',x:['دِينُكُمْ','dīnukum','eure Religion','109:6','wbw/109_006_002.mp3']},
{l:'ذ',n:'Dhāl',t:'dh',c:false,m:'Zungenspitze',d:'Wie das englische th in „this“, also stimmhaft. Ein Punkt oben.',x:['ذَٰلِكَ','dhālika','dies, jenes','2:2','wbw/002_002_001.mp3']},
{l:'ر',n:'Rāʾ',t:'r',c:false,m:'Zungenspitze',d:'Ein gerolltes Zungen-r, wie im Italienischen. Nicht im Hals sprechen.',x:['رَبِّ','rabbi','Herr','1:2','wbw/001_002_003.mp3']},
{l:'ز',n:'Zāy',t:'z',c:false,m:'Zungenspitze',d:'Ein weiches, summendes s wie in „Sonne“. Ein Punkt oben.',x:['زُرْتُمُ','zurtumu','ihr besucht','102:2','wbw/102_002_002.mp3']},
{l:'س',n:'Sīn',t:'s',c:true,m:'Zungenspitze',d:'Ein scharfes s wie in „Bus“. Drei kleine Zacken, keine Punkte.',x:['سَبِّحِ','sabbiḥ','preise','87:1','wbw/087_001_001.mp3']},
{l:'ش',n:'Schīn',t:'sch',c:true,m:'Zungenmitte',d:'Wie „sch“ in „Schule“. Drei Punkte oben.',x:['شَرِّ','scharri','das Übel','113:2','wbw/113_002_002.mp3']},
{l:'ص',n:'Ṣād',t:'ṣ',c:true,m:'Zungenspitze, schwer',d:'Ein schweres, dunkles s. Die Zungenwurzel hebt sich, der Mund wird runder. Danach klingt das a eher wie „o“.',x:['صِرَٰطَ','ṣirāṭa','Weg','1:7','wbw/001_007_001.mp3']},
{l:'ض',n:'Ḍād',t:'ḍ',c:true,m:'Zungenrand, schwer',d:'Ein schweres d. Der Zungenrand drückt an die oberen Backenzähne. Diesen Laut gibt es fast nur im Arabischen.',x:['ٱلضَّآلِّينَ','aḍ-ḍāllīn','die Irregehenden','1:7','wbw/001_007_009.mp3']},
{l:'ط',n:'Ṭāʾ',t:'ṭ',c:true,m:'Zungenspitze, schwer',d:'Ein schweres, dunkles t mit gehobener Zungenwurzel.',x:['ٱلطَّارِقُ','aṭ-ṭāriq','der Nachtstern','86:2','wbw/086_002_004.mp3']},
{l:'ظ',n:'Ẓāʾ',t:'ẓ',c:true,m:'Zungenspitze, schwer',d:'Ein schweres dh, wie ذ, aber mit gehobener Zungenwurzel. Ein Punkt oben.',x:['ظَهْرَكَ','ẓahraka','deinen Rücken','94:3','wbw/094_003_003.mp3']},
{l:'ع',n:'ʿAin',t:'ʿ',c:true,m:'Kehle, Mitte',d:'Ein gepresster Laut aus der Mitte der Kehle. Im Deutschen gibt es ihn nicht. Übe ihn mit dem Qari: Er klingt wie ein kurzes, enges „a“ aus dem Hals.',x:['ٱلْعَٰلَمِينَ','al-ʿālamīn','die Welten','1:2','wbw/001_002_004.mp3']},
{l:'غ',n:'Ghain',t:'gh',c:true,m:'Kehle, oben',d:'Wie ein Gurgeln, ähnlich dem französischen r. Ein Punkt oben.',x:['غَيْرِ','ghairi','nicht','1:7','wbw/001_007_005.mp3']},
{l:'ف',n:'Fāʾ',t:'f',c:true,m:'Lippe und Zähne',d:'Wie das deutsche f. Ein Punkt oben.',x:['ٱلْفَلَقِ','al-falaq','der Tagesanbruch','113:1','wbw/113_001_004.mp3']},
{l:'ق',n:'Qāf',t:'q',c:true,m:'Zungenwurzel',d:'Ein k ganz hinten im Rachen, tiefer als das deutsche k. Zwei Punkte oben.',x:['قُلْ','qul','sag','112:1','wbw/112_001_001.mp3']},
{l:'ك',n:'Kāf',t:'k',c:true,m:'Zunge hinten',d:'Wie das deutsche k in „Kind“.',x:['كُفُوًا','kufuwan','gleich, ebenbürtig','112:4','wbw/112_004_004.mp3']},
{l:'ل',n:'Lām',t:'l',c:true,m:'Zungenrand',d:'Wie das deutsche l. Im Wort Allah klingt es nach a und u voll und dunkel.',x:['لَمْ','lam','nicht','112:3','wbw/112_003_001.mp3']},
{l:'م',n:'Mīm',t:'m',c:true,m:'Lippen',d:'Wie das deutsche m.',x:['مَٰلِكِ','māliki','Herrscher','1:4','wbw/001_004_001.mp3']},
{l:'ن',n:'Nūn',t:'n',c:true,m:'Zungenspitze',d:'Wie das deutsche n. Ein Punkt oben.',x:['نَعْبُدُ','naʿbudu','wir dienen','1:5','wbw/001_005_002.mp3']},
{l:'ه',n:'Hāʾ',t:'h',c:true,m:'Kehle, unten',d:'Ein leichtes h wie in „Haus“. Auch am Wortende hörbar.',x:['هُوَ','huwa','er','112:1','wbw/112_001_002.mp3']},
{l:'و',n:'Wāw',t:'w / ū',c:false,m:'Lippen',d:'Wie das englische w in „water“. Nach einem Ḍamma ist es ein langes „ū“.',x:['وَٱلْعَصْرِ','wal-ʿaṣr','bei der Zeit','103:1','wbw/103_001_001.mp3']},
{l:'ي',n:'Yāʾ',t:'y / ī',c:true,m:'Zungenmitte',d:'Wie das deutsche j in „ja“. Nach einem Kasra ist es ein langes „ī“. Zwei Punkte unten.',x:['يَوْمِ','yaumi','Tag','1:4','wbw/001_004_002.mp3']}
];
const HAMZA={l:'ء',n:'Hamza',t:'ʾ',d:'Ein kurzer Stimmabsatz wie in „be-achten“. Es steht allein (ء) oder auf einem Träger: أ إ ؤ ئ.',x:['سَوَآءٌ','sawāʾun','gleich','2:6','wbw/002_006_004.mp3']};

/* Buchstaben, die sich nur durch Punkte unterscheiden */
const ABC_GROUPS=[
 ['ب ت ث','Gleiche Form, nur die Punkte sind anders: einer unten, zwei oben, drei oben.'],
 ['ج ح خ','Punkt in der Mitte, kein Punkt, Punkt oben.'],
 ['د ذ','Ohne Punkt d, mit Punkt dh.'],
 ['ر ز','Ohne Punkt r, mit Punkt z.'],
 ['س ش','Ohne Punkte s, mit drei Punkten sch.'],
 ['ص ض','Ohne Punkt ṣ, mit Punkt ḍ.'],
 ['ط ظ','Ohne Punkt ṭ, mit Punkt ẓ.'],
 ['ع غ','Ohne Punkt ʿ, mit Punkt gh.'],
 ['ف ق','Ein Punkt f, zwei Punkte q. Das ق reicht unten tiefer.'],
 ['ن ي','Am Wortanfang sehen ن und ي fast gleich aus wie ب: einer oben ist n, zwei unten ist y.']
];

/* Wörter zum Zerlegen im Teil „Verbinden“ */
const ABC_WORDS=[['بِسْمِ','bismi','im Namen'],['ٱللَّهِ','allāhi','Allahs'],['ٱلرَّحْمَٰنِ','ar-raḥmāni','des Allerbarmers'],['ٱلْحَمْدُ','al-ḥamdu','das Lob'],['رَبِّ','rabbi','Herr'],['قُلْ','qul','sag'],['هُوَ','huwa','er'],['أَحَدٌ','aḥadun','einer'],['ٱلنَّاسِ','an-nās','die Menschen'],['خَلَقَ','chalaqa','er erschuf'],['نَعْبُدُ','naʿbudu','wir dienen'],['دِينُكُمْ','dīnukum','eure Religion'],['ٱلصَّمَدُ','aṣ-ṣamad','der Unabhängige'],['يَوْمِ','yaumi','Tag'],['كَوْثَرَ','kauthar','Fülle']];

/* Arabische Buchstabennamen (für die Computerstimme) und Anfangswörter fürs Hörquiz.
   Das Hörquiz fragt: Mit welchem Buchstaben fängt das Wort an? Darum muss das Wort mit dem Buchstaben beginnen. */
const ABC_AR={'ا':'أَلِف','ب':'باء','ت':'تاء','ث':'ثاء','ج':'جيم','ح':'حاء','خ':'خاء','د':'دال','ذ':'ذال','ر':'راء','ز':'زاي','س':'سين','ش':'شين','ص':'صاد','ض':'ضاد','ط':'طاء','ظ':'ظاء','ع':'عين','غ':'غين','ف':'فاء','ق':'قاف','ك':'كاف','ل':'لام','م':'ميم','ن':'نون','ه':'هاء','و':'واو','ي':'ياء'};
const ABC_START={
 'ح':['حَاسِدٍ','wbw/113_005_003.mp3'],'ض':['ضَرَبَ','wbw/014_024_004.mp3'],'ط':['طه','wbw/020_001_001.mp3'],
 'ع':['عَبَسَ','wbw/080_001_001.mp3'],'ف':['فَصَلِّ','wbw/108_002_001.mp3'],
 'ص':['صٓ','wbw/038_001_001.mp3'],'ق':['قٓ','wbw/050_001_001.mp3'],'ن':['نٓ','wbw/068_001_001.mp3']
};
