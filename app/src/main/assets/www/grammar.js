/* Grammar Academy. drills: question with ___ | right, wrong, wrong | why */
const GRAMMAR = [
{ id:'nominativ', lv:'A1', t:'Nominativ', en:'The nominative is the subject: the person or thing that does the action. Ask "wer?" or "was?" (who? what?).', ti:'ኖሚናቲቭ እቲ ፈጻሚ (በዓል ቤት) እዩ፦ እቲ ተግባር ዝገብር ሰብ ወይ ነገር። "wer?" (መን?) ኢልካ ሕተት።', am:'ኖሚናቲቭ ባለቤቱን ያሳያል፦ ድርጊቱን የሚፈጽመው ሰው ወይም ነገር። "wer?" (ማን?) ብለህ ጠይቅ።',
 f:'Subject + verb', tb:[['','der','die','das','plural'],['the','der','die','das','die'],['a','ein','eine','ein','–'],['no','kein','keine','kein','keine']],
 ex:[['Der Mann arbeitet.','The man works.'],['Das ist eine Lampe.','That is a lamp.']], no:['After sein, werden and bleiben both sides are nominative.','Wrong: Das ist einen Tisch. Right: Das ist ein Tisch.'],
 d:`___ Mann ist mein Vater.|Der,Den,Dem|The man is the subject, so der.
Das ist ___ Buch.|ein,einen,eine|Buch is neuter, and sein takes the nominative.
___ Kinder spielen.|Die,Der,Den|Plural nominative is always die.
Er bleibt ___ guter Freund.|ein,einen,einem|bleiben takes the nominative.
Das ist ___ Problem.|kein,keinen,keine|Problem is neuter: kein.` },
{ id:'akkusativ', lv:'A1', t:'Akkusativ', en:'The accusative is the direct object: what the action happens to. Only masculine changes: der becomes den.', ti:'ኣኩዛቲቭ እቲ ተግባር ዝወርዶ ነገር እዩ። ተባዕታይ ጥራይ ይቕየር፦ der ናብ den።', am:'አኩዛቲቭ ድርጊቱ የሚያርፍበትን ነገር ያሳያል። የሚለወጠው ተባዕታይ ብቻ ነው፦ der ወደ den።',
 f:'Subject + verb + accusative object', tb:[['','der','die','das','plural'],['the','den','die','das','die'],['a','einen','eine','ein','–'],['no','keinen','keine','kein','keine']],
 ex:[['Ich kaufe den Apfel.','I buy the apple.'],['Sie hat einen Sohn.','She has a son.']], no:['durch, für, gegen, ohne and um always take the accusative.','Pronouns: mich, dich, ihn, sie, es, uns, euch, sie.'],
 d:`Ich trinke ___ Kaffee.|einen,ein,einem|Kaffee is masculine: ein becomes einen.
Das Geschenk ist für ___ Vater.|den,der,dem|für takes the accusative.
Siehst du ___ Frau?|die,der,den|Feminine does not change in the accusative.
Ich kenne ___ nicht. (er)|ihn,er,ihm|er becomes ihn.
Wir gehen ohne ___ Hund.|den,dem,der|ohne takes the accusative.` },
{ id:'dativ', lv:'A2', t:'Dativ', en:'The dative is the person who receives something or benefits. Ask "wem?" (to whom?). Nouns in the dative plural usually add -n.', ti:'ዳቲቭ ነቲ ዝቕበል ሰብ የመልክት። "wem?" (ንመን?) ኢልካ ሕተት። ኣብ ብዙሕ መብዛሕትኡ ግዜ -n ይውሰኽ።', am:'ዳቲቭ ተቀባዩን ሰው ያሳያል። "wem?" (ለማን?) ብለህ ጠይቅ። በብዙ ቁጥር አብዛኛውን ጊዜ -n ይጨመራል።',
 f:'Subject + verb + dative (person) + accusative (thing)', tb:[['','der','die','das','plural'],['the','dem','der','dem','den + n'],['a','einem','einer','einem','–'],['no','keinem','keiner','keinem','keinen + n']],
 ex:[['Ich gebe dem Kind einen Apfel.','I give the child an apple.'],['Wir helfen den Nachbarn.','We help the neighbours.']], no:['aus, bei, mit, nach, seit, von and zu always take the dative.','helfen, danken, gefallen, gehören and antworten take the dative.'],
 d:`Ich helfe ___ Frau.|der,die,den|helfen takes the dative; feminine is der.
Er fährt mit ___ Auto.|dem,das,den|mit takes the dative.
Das Hemd gefällt ___.|mir,mich,ich|gefallen takes the dative.
Ich spiele mit den ___.|Kindern,Kinder,Kind|Dative plural adds -n.
Sie schenkt ___ Bruder ein Buch.|ihrem,ihren,ihr|The receiver is dative.` },
{ id:'genitiv', lv:'B1', t:'Genitiv', en:'The genitive shows who something belongs to. Masculine and neuter nouns add -s or -es.', ti:'ጀኒቲቭ ዋንነት የርኢ። ተባዕታይን ገለ-ኣልቦን ስማት -s ወይ -es ይውስኹ።', am:'ጀኒቲቭ ባለቤትነትን ያሳያል። ተባዕታይና ገለልተኛ ስሞች -s ወይም -es ይጨምራሉ።',
 f:'Noun + genitive article + noun(-s/-es)', tb:[['','der','die','das','plural'],['the','des + s','der','des + s','der'],['a','eines + s','einer','eines + s','–']],
 ex:[['Das Auto meines Bruders ist rot.','My brother\'s car is red.'],['Während der Pause esse ich.','I eat during the break.']], no:['während, wegen, trotz and statt take the genitive in standard German.','In speech, von + dative is common: das Auto von meinem Bruder.'],
 d:`Das ist das Büro ___ Chefs.|des,dem,der|Masculine genitive: des … -s.
Trotz ___ Regens gehen wir.|des,dem,den|trotz takes the genitive.
Die Farbe ___ Tür ist blau.|der,die,den|Feminine genitive: der.
Am Ende des ___ bekomme ich Geld.|Monats,Monat,Monaten|Masculine nouns add -s.
Das Haus ___ Eltern ist groß.|meiner,meine,meinen|Plural genitive ends in -er.` },
{ id:'artikel', lv:'A1', t:'Artikel', en:'Every noun has a gender: der (masculine), die (feminine) or das (neuter). Learn each noun together with its article.', ti:'ነፍሲ ወከፍ ስም ጾታ ኣለዎ፦ der, die ወይ das። ስም ምስ ኣርቲክሉ ተማሃር።', am:'እያንዳንዱ ስም ጾታ አለው፦ der፣ die ወይም das። ስሙን ከአርቲክሉ ጋር ተማር።',
 f:'der / die / das + noun', tb:[['Article','Typical endings','Example'],['der','-er (people), -ling, -ismus','der Lehrer'],['die','-ung, -heit, -keit, -schaft, -ion','die Zeitung'],['das','-chen, -lein, -ment','das Mädchen']],
 ex:[['die Wohnung','the flat'],['das Brötchen','the bread roll']], no:['Days, months and seasons are masculine: der Montag, der Mai, der Sommer.','In a compound the last word decides: das Haus + die Tür = die Haustür.'],
 d:`___ Zeitung liegt hier.|Die,Der,Das|-ung is always feminine.
___ Mädchen lacht.|Das,Die,Der|-chen is always neuter.
___ Freundschaft ist wichtig.|Die,Das,Der|-schaft is feminine.
___ Montag war lang.|Der,Das,Die|Days are masculine.
___ Haustür ist offen.|Die,Das,Der|Tür is feminine, so Haustür is too.` },
{ id:'adjektivdeklination', lv:'B1', t:'Adjektivdeklination', en:'An adjective before a noun gets an ending. If the article already shows the case, the ending is -e or -en. If not, the adjective shows it.', ti:'ቅጽል ቅድሚ ስም መወዳእታ ይውስኽ። ኣርቲክል ነቲ ኬዝ እንተ ኣርእዩ -e ወይ -en፣ እንተዘይኮነ እቲ ቅጽል የርእዮ።', am:'ከስም በፊት ያለ ቅጽል መድረሻ ይወስዳል። አርቲክሉ ኬዙን ካሳየ -e ወይም -en፤ ካልሆነ ቅጽሉ ያሳየዋል።',
 f:'Article + adjective(ending) + noun', tb:[['','der','die','das','plural'],['Nom. (der)','der gute','die gute','das gute','die guten'],['Nom. (ein)','ein guter','eine gute','ein gutes','keine guten'],['Akk. (der)','den guten','die gute','das gute','die guten'],['Dat. (der)','dem guten','der guten','dem guten','den guten']],
 ex:[['Ich trage einen roten Mantel.','I am wearing a red coat.'],['Kaltes Wasser schmeckt gut.','Cold water tastes good.']], no:['After sein there is no ending: Der Mantel ist rot.','In the dative and genitive with an article the ending is always -en.'],
 d:`Das ist ein ___ Hund.|großer,große,großen|ein does not show the gender, so the adjective does: -er.
Ich kaufe den ___ Tisch.|kleinen,kleine,kleiner|Masculine accusative: -en.
Sie wohnt in einer ___ Wohnung.|schönen,schöne,schöner|Dative after an article: -en.
Das ___ Kind schläft.|kleine,kleines,kleinen|das shows the gender: -e.
Ich trinke ___ Kaffee.|schwarzen,schwarzer,schwarze|No article, masculine accusative: -en.` },
{ id:'tempus', lv:'A2', t:'Tempus', en:'German speaks about the past with Perfekt (speech) and Präteritum (writing, and with sein, haben and modal verbs). Futur I uses werden.', ti:'ብዛዕባ ሕሉፍ ክንዛረብ ከለና ፐርፌክት፣ ክንጽሕፍ ከለና ፕረተሪቱም ንጥቀም። ንመጻኢ werden።', am:'ስላለፈው ስንናገር ፐርፌክት፣ ስንጽፍ ፕሬተሪቱም እንጠቀማለን። ለወደፊት werden።',
 f:'haben / sein … participle (at the end)', tb:[['Tense','ich','Use'],['Präsens','ich lerne','now, often, planned'],['Perfekt','ich habe gelernt','past in speech'],['Präteritum','ich lernte','past in writing'],['Plusquamperfekt','ich hatte gelernt','before another past event'],['Futur I','ich werde lernen','future, prediction']],
 ex:[['Gestern bin ich zu Hause geblieben.','Yesterday I stayed at home.'],['Morgen werde ich anrufen.','Tomorrow I will call.']], no:['Movement (gehen, fahren) and change of state (aufwachen) use sein. So do bleiben and sein.','The present often covers the future: Morgen fahre ich nach Bern.'],
 d:`Ich ___ nach Hause gegangen.|bin,habe,werde|gehen is movement: sein.
Wir haben Pizza ___.|gegessen,geesst,essen|The participle of essen is gegessen.
Er ___ gestern krank.|war,ist,hat|Präteritum of sein is war.
Sie ___ morgen kommen.|wird,ist,hat|Futur I: werden + infinitive.
Nachdem er gegessen ___, ging er.|hatte,hat,war|The earlier past event uses Plusquamperfekt.` },
{ id:'verben', lv:'A1', t:'Verben im Präsens', en:'The verb ending changes with the person: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. Some strong verbs change their vowel for du and er.', ti:'መወዳእታ ግሲ ምስ ሰብ ይቕየር፦ ich -e, du -st, er -t, wir -en, ihr -t, sie -en። ገለ ግስታት ኣብ du ን er ን ድምጺ ይቕይሩ።', am:'የግስ መድረሻ ከሰው ጋር ይለወጣል፦ ich -e, du -st, er -t, wir -en, ihr -t, sie -en። አንዳንድ ግሶች በ du እና er አናባቢ ይለውጣሉ።',
 f:'Stem + ending', tb:[['','lernen','sprechen','fahren'],['ich','lerne','spreche','fahre'],['du','lernst','sprichst','fährst'],['er/sie/es','lernt','spricht','fährt'],['wir','lernen','sprechen','fahren'],['ihr','lernt','sprecht','fahrt'],['sie/Sie','lernen','sprechen','fahren']],
 ex:[['Du sprichst gut Deutsch.','You speak good German.'],['Er arbeitet viel.','He works a lot.']], no:['Stems ending in -d or -t add an e: du arbeitest, er arbeitet.','Stems in -s, -ß, -z add only -t for du: du heißt.'],
 d:`Du ___ sehr schnell. (sprechen)|sprichst,sprechst,spricht|e becomes i for du and er.
Er ___ in Basel. (arbeiten)|arbeitet,arbeitt,arbeitst|Stem in -t: add an e.
Ihr ___ nach Bern. (fahren)|fahrt,fährt,fahren|ihr never changes the vowel.
Wie ___ du? (heißen)|heißt,heißst,heiße|After ß add only -t.
Wir ___ Deutsch. (lernen)|lernen,lernt,lerne|wir ends in -en.` },
{ id:'modalverben', lv:'A2', t:'Modalverben', en:'Modal verbs show ability, duty or wish. The second verb goes to the end as an infinitive.', ti:'ሞዳል ግስታት ክእለት፣ ግዴታ ወይ ድሌት የርእዩ። እቲ ካልኣይ ግሲ ኣብ መወዳእታ ይኸውን።', am:'ሞዳል ግሶች ችሎታን፣ ግዴታን ወይም ፍላጎትን ያሳያሉ። ሁለተኛው ግስ መጨረሻ ላይ ይሆናል።',
 f:'Subject + modal verb + … + infinitive', tb:[['','können','müssen','dürfen','wollen','sollen'],['ich / er','kann','muss','darf','will','soll'],['du','kannst','musst','darfst','willst','sollst'],['wir / sie','können','müssen','dürfen','wollen','sollen'],['ihr','könnt','müsst','dürft','wollt','sollt']],
 ex:[['Ich muss heute arbeiten.','I have to work today.'],['Hier darf man nicht parken.','You may not park here.']], no:['ich and er have no ending: ich kann, er kann.','nicht müssen = not have to. nicht dürfen = not be allowed to.'],
 d:`Ich ___ gut kochen.|kann,kannt,könne|ich kann, no ending.
Du ___ nicht kommen, wenn du müde bist.|musst,darf,musstest nicht|nicht müssen = not have to.
Er ___ Arzt werden.|will,wollt,willt|er will, no ending.
Hier ___ man nicht rauchen.|darf,muss,dürfen|Not allowed: darf nicht.
Wir müssen jetzt ___.|gehen,zu gehen,gegangen|Infinitive without zu.` },
{ id:'trennbare-verben', lv:'A2', t:'Trennbare Verben', en:'Some verbs have a prefix that breaks off and goes to the end: aufstehen → Ich stehe auf. The stress is on the prefix.', ti:'ገለ ግስታት ቅድመ-ጥብቆኦም ተፈልዩ ናብ መወዳእታ ይኸይድ፦ aufstehen → Ich stehe auf።', am:'አንዳንድ ግሶች ቅድመ ቅጥያቸው ተለይቶ ወደ መጨረሻ ይሄዳል፦ aufstehen → Ich stehe auf።',
 f:'Verb (position 2) + … + prefix (end)', tb:[['Form','Example'],['Present','Ich rufe dich an.'],['With modal','Ich will dich anrufen.'],['Perfekt','Ich habe dich angerufen.'],['With zu','Ich versuche, dich anzurufen.'],['weil-clause','…, weil ich dich anrufe.']],
 ex:[['Der Film fängt um acht an.','The film starts at eight.'],['Mach bitte das Licht aus!','Please turn off the light!']], no:['Separable: ab, an, auf, aus, ein, mit, vor, zu, zurück.','Never separable: be, emp, ent, er, ge, miss, ver, zer.'],
 d:`Ich stehe um sieben ___.|auf,an,aus|aufstehen = to get up.
Sie hat mich gestern ___.|angerufen,geanrufen,anrufen|ge goes between prefix and stem.
Er ___ das Fenster zu.|macht,zumacht,gemacht|The prefix zu stands at the end.
Wir ___ die Prüfung.|verstehen,stehen ver,verstanden|ver- never separates.
Ich vergesse oft, das Licht ___.|auszumachen,zu ausmachen,ausmachen zu|zu goes between prefix and verb.` },
{ id:'reflexive-verben', lv:'A2', t:'Reflexive Verben', en:'With reflexive verbs the action comes back to the subject. The pronoun changes: mich, dich, sich, uns, euch, sich.', ti:'ኣብ ረፍለክሲቭ ግስታት እቲ ተግባር ናብቲ ፈጻሚ ይምለስ። እቲ ክንዲ-ስም ይቕየር፦ mich, dich, sich, uns, euch, sich።', am:'በሪፍሌክሲቭ ግሶች ድርጊቱ ወደ ባለቤቱ ይመለሳል። ተውላጠ ስሙ ይለወጣል፦ mich, dich, sich, uns, euch, sich።',
 f:'Subject + verb + reflexive pronoun', tb:[['','Akkusativ','Dativ'],['ich','mich','mir'],['du','dich','dir'],['er/sie/es','sich','sich'],['wir','uns','uns'],['ihr','euch','euch'],['sie/Sie','sich','sich']],
 ex:[['Ich freue mich.','I am happy.'],['Ich wasche mir die Hände.','I wash my hands.']], no:['If there is another object, the pronoun is dative: Ich putze mir die Zähne.','They always use haben in the Perfekt.'],
 d:`Ich freue ___ auf Sonntag.|mich,mir,sich|sich freuen takes the accusative.
Er interessiert ___ für Sport.|sich,ihn,ihm|er uses sich.
Ich wasche ___ die Hände.|mir,mich,sich|die Hände is the object, so dative.
Wir treffen ___ um acht.|uns,sich,euch|wir uses uns.
Hast du ___ schon angemeldet?|dich,dir,sich|sich anmelden: accusative dich.` },
{ id:'verben-mit-praepositionen', lv:'B1', t:'Verben mit Präpositionen', en:'Many verbs need a fixed preposition and case. Learn them as one unit: warten auf + accusative.', ti:'ብዙሓት ግስታት ቀዋሚ ፕረፖዚሽንን ኬዝን የድልዮም። ከም ሓደ ኣሃዱ ተማሃሮም፦ warten auf።', am:'ብዙ ግሶች ቋሚ መስተዋድድና ኬዝ ይፈልጋሉ። እንደ አንድ አሃድ ተማራቸው፦ warten auf።',
 f:'Verb + preposition + case', tb:[['Verb','Case','Meaning'],['warten auf','Akk.','wait for'],['denken an','Akk.','think of'],['sich freuen über','Akk.','be pleased about'],['sich freuen auf','Akk.','look forward to'],['träumen von','Dat.','dream of'],['teilnehmen an','Dat.','take part in']],
 ex:[['Ich denke oft an meine Familie.','I often think of my family.'],['Worauf wartest du?','What are you waiting for?']], no:['For things ask wo(r)- + preposition: Woran denkst du?','For people use the preposition + wen or wem: An wen denkst du?'],
 d:`Ich warte ___ den Bus.|auf,für,an|warten auf + accusative.
Sie träumt ___ einem Haus.|von,über,an|träumen von + dative.
Wir nehmen ___ dem Kurs teil.|an,in,bei|teilnehmen an + dative.
___ denkst du? – An den Urlaub.|Woran,An was für,Wofür|Things: woran.
Er kümmert sich ___ die Kinder.|um,für,über|sich kümmern um + accusative.` },
{ id:'wechselpraepositionen', lv:'A2', t:'Wechselpräpositionen', en:'Nine prepositions take two cases. Movement to a place (wohin?) = accusative. Position (wo?) = dative.', ti:'ትሽዓተ ፕረፖዚሽናት ክልተ ኬዝ ይወስዱ። ናበይ? (wohin) = ኣኩዛቲቭ። ኣበይ? (wo) = ዳቲቭ።', am:'ዘጠኝ መስተዋድዶች ሁለት ኬዝ ይወስዳሉ። ወዴት? (wohin) = አኩዛቲቭ። የት? (wo) = ዳቲቭ።',
 f:'in, an, auf, über, unter, vor, hinter, neben, zwischen', tb:[['Question','Case','Example'],['Wohin?','Akkusativ','Ich gehe in die Küche.'],['Wo?','Dativ','Ich bin in der Küche.'],['Wohin?','Akkusativ','Ich lege das Buch auf den Tisch.'],['Wo?','Dativ','Das Buch liegt auf dem Tisch.']],
 ex:[['Das Bild hängt an der Wand.','The picture is hanging on the wall.'],['Er setzt sich neben mich.','He sits down next to me.']], no:['Short forms: in das = ins, in dem = im, an das = ans, an dem = am.','stellen, legen, setzen = accusative; stehen, liegen, sitzen = dative.'],
 d:`Ich gehe in ___ Schule.|die,der,dem|Wohin? Accusative.
Das Kind schläft in ___ Bett.|dem,das,den|Wo? Dative.
Stell die Flasche auf ___ Tisch!|den,dem,der|Movement: accusative.
Die Lampe hängt über ___ Tisch.|dem,den,der|Position: dative.
Wir fahren ___ Meer.|ans,am,im|an das = ans, movement.` },
{ id:'passiv', lv:'B1', t:'Passiv', en:'The passive puts the action first, not the person. Use werden + participle for a process, sein + participle for a result.', ti:'ፓሲቭ ነቲ ተግባር እምበር ነቲ ሰብ ኣየቐድምን። werden + ፓርቲሲፕ ንመስርሕ፣ sein + ፓርቲሲፕ ንውጽኢት።', am:'ተገብሮ ድርጊቱን እንጂ ሰውየውን አያስቀድምም። werden + ፓርቲሲፕ ለሂደት፣ sein + ፓርቲሲፕ ለውጤት።',
 f:'werden + … + participle', tb:[['Tense','Passive'],['Präsens','Das Auto wird repariert.'],['Präteritum','Das Auto wurde repariert.'],['Perfekt','Das Auto ist repariert worden.'],['With modal','Das Auto muss repariert werden.'],['Result','Das Auto ist repariert.']],
 ex:[['Hier wird Deutsch gesprochen.','German is spoken here.'],['Der Brief wurde von Anna geschrieben.','The letter was written by Anna.']], no:['The doer is added with von + dative.','In the Perfekt it is worden, not geworden.'],
 d:`Das Haus ___ 1990 gebaut.|wurde,hat,war geworden|Past passive: wurde + participle.
Die Tür wird ___.|geöffnet,öffnen,öffnet|werden + participle.
Das Formular muss ausgefüllt ___.|werden,worden,sein geworden|Modal + participle + werden.
Der Kuchen ist gegessen ___.|worden,geworden,werden|Passive Perfekt: worden.
Das Bild wurde ___ einem Kind gemalt.|von,bei,mit|The doer: von + dative.` },
{ id:'konjunktiv', lv:'B1', t:'Konjunktiv', en:'Konjunktiv II is for wishes, unreal conditions and politeness: hätte, wäre, könnte, würde + infinitive. Konjunktiv I reports what others say.', ti:'ኮንዩንክቲቭ II ንትምኒት፣ ዘይክውን ኩነትን ትሕትናን እዩ። ኮንዩንክቲቭ I ዘረባ ካልኦት የመሓላልፍ።', am:'ኮንዩንክቲቭ II ለምኞት፣ እውን ላልሆነ ሁኔታና ለትህትና ነው። ኮንዩንክቲቭ I የሌሎችን ንግግር ያስተላልፋል።',
 f:'Wenn ich … hätte / wäre, würde ich …', tb:[['Infinitive','Konj. II (ich)','Konj. I (er)'],['sein','wäre','sei'],['haben','hätte','habe'],['können','könnte','könne'],['müssen','müsste','müsse'],['machen','würde machen','mache']],
 ex:[['Wenn ich reich wäre, würde ich reisen.','If I were rich, I would travel.'],['Könnten Sie mir helfen?','Could you help me?']], no:['Past: hätte or wäre + participle: Ich hätte angerufen.','Do not say würde haben or würde sein; hätte and wäre are better.'],
 d:`Wenn ich Zeit ___, käme ich mit.|hätte,habe,würde|Unreal condition: hätte.
An deiner Stelle ___ ich zum Arzt gehen.|würde,werde,wäre|würde + infinitive.
___ Sie mir bitte helfen?|Könnten,Konnten,Kannten|Polite: könnten, with umlaut.
Er sagte, er ___ krank.|sei,sein,bin|Reported speech: sei.
Ich ___ gestern gekommen, aber ich war krank.|wäre,hätte,würde|kommen uses sein: wäre gekommen.` },
{ id:'relativsaetze', lv:'B1', t:'Relativsätze', en:'A relative clause describes a noun. The pronoun takes its gender from that noun and its case from its own clause. The verb goes to the end.', ti:'ረላቲቭ ሓረግ ንስም ይገልጽ። እቲ ክንዲ-ስም ጾታኡ ካብቲ ስም፣ ኬዙ ካብቲ ሓረጉ ይወስድ። ግሲ ኣብ መወዳእታ።', am:'አንጻራዊ ሐረግ ስምን ይገልጻል። ተውላጠ ስሙ ጾታውን ከስሙ፣ ኬዙን ከራሱ ሐረግ ይወስዳል። ግሱ መጨረሻ ላይ።',
 f:'Noun, + relative pronoun + … + verb', tb:[['','der','die','das','plural'],['Nom.','der','die','das','die'],['Akk.','den','die','das','die'],['Dat.','dem','der','dem','denen'],['Gen.','dessen','deren','dessen','deren']],
 ex:[['Der Mann, der dort steht, ist mein Chef.','The man who is standing there is my boss.'],['Die Frau, mit der ich spreche, kommt aus Asmara.','The woman I am talking to comes from Asmara.']], no:['There is always a comma.','A preposition comes before the pronoun: die Stadt, in der ich wohne.'],
 d:`Der Film, ___ ich gesehen habe, war gut.|den,der,dem|Object of sehen: accusative den.
Die Leute, ___ hier wohnen, sind nett.|die,den,denen|Plural subject: die.
Das Kind, ___ ich helfe, heißt Noah.|dem,das,den|helfen takes the dative.
Die Stadt, in ___ ich wohne, ist klein.|der,die,dem|in + position: dative feminine der.
Die Freunde, mit ___ ich reise, sind lustig.|denen,den,die|Dative plural: denen.` },
{ id:'nebensaetze', lv:'A2', t:'Nebensätze', en:'After weil, dass, wenn, ob, obwohl, als, bevor and damit the verb goes to the end of the clause.', ti:'ድሕሪ weil, dass, wenn, ob, obwohl, als, bevor, damit እቲ ግሲ ናብ መወዳእታ ናይቲ ሓረግ ይኸይድ።', am:'ከ weil, dass, wenn, ob, obwohl, als, bevor, damit በኋላ ግሱ ወደ ሐረጉ መጨረሻ ይሄዳል።',
 f:'Main clause, + connector + subject + … + verb', tb:[['Connector','Meaning'],['weil','because'],['dass','that'],['wenn','if, whenever'],['als','when (once, in the past)'],['ob','whether'],['obwohl','although'],['damit','so that'],['bevor / nachdem','before / after']],
 ex:[['Ich bleibe zu Hause, weil ich krank bin.','I am staying at home because I am ill.'],['Wenn es regnet, nehme ich den Bus.','If it rains, I take the bus.']], no:['If the subordinate clause is first, the main clause starts with its verb.','denn does not change the order: …, denn ich bin krank.'],
 d:`Ich lerne, weil ich eine Prüfung ___.|habe,haben,hast|The verb is at the end: habe.
Ich weiß nicht, ___ er kommt.|ob,wenn,als|whether = ob.
___ ich klein war, lebte ich in Keren.|Als,Wenn,Wann|One period in the past: als.
Wenn ich Zeit habe, ___ dich.|besuche ich,ich besuche,ich besuchen|The main clause starts with the verb.
Er kommt nicht, ___ er ist müde.|denn,weil,dass|Verb in position 2: denn.` },
{ id:'wortstellung', lv:'A1', t:'Wortstellung', en:'In a statement the verb is always in position 2. If something else comes first, the subject moves behind the verb.', ti:'ኣብ ሓደ ምሉእ ሓሳብ ግሲ ኩሉ ግዜ ኣብ ካልኣይ ቦታ እዩ። ካልእ ነገር እንተ ቐዲሙ ፈጻሚ ድሕሪ ግሲ ይመጽእ።', am:'በዓረፍተ ነገር ግሱ ሁልጊዜ ሁለተኛ ቦታ ላይ ነው። ሌላ ነገር ከቀደመ ባለቤቱ ከግሱ በኋላ ይመጣል።',
 f:'Position 1 + VERB + subject + time + manner + place', tb:[['1','2 (verb)','Rest'],['Ich','fahre','morgen mit dem Zug nach Bern.'],['Morgen','fahre','ich mit dem Zug nach Bern.'],['Wann','fährst','du nach Bern?'],['–','Fährst','du morgen nach Bern?']],
 ex:[['Heute Abend koche ich.','This evening I am cooking.'],['Kommst du mit?','Are you coming along?']], no:['Yes/no questions start with the verb.','Order inside the sentence: time before manner before place.'],
 d:`Heute ___ ins Kino.|gehen wir,wir gehen,wir gehst|Verb in position 2.
___ du Deutsch?|Lernst,Du lernst,Lernen|Yes/no question: verb first.
Ich fahre ___ nach Zürich.|morgen mit dem Bus,mit dem Bus morgen,nach morgen Bus|Time before manner before place.
Am Montag ___ ich lange.|arbeite,ich arbeite,arbeiten|Only one element before the verb.
Wo ___?|wohnst du,du wohnst,wohnen du|Question word, then verb.` }
];
GRAMMAR.forEach(g => g.d = g.d.split('\n').map(l => { const [q, o, why] = l.split('|'); return { q, o: o.split(','), why }; }));
