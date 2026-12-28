/* More stations, plus a grammar step and a communication step for every station.
   Grammar: first line = topic id from grammar.js (or "-title-rule" for Swiss German), then: question | right,wrong,wrong | why
   Communication: other person ~ English ~ your reply ~ English ~ wrong reply ~ wrong reply [~ your reply in Tigrinya ~ in Amharic] */
const MORE = {
a1:[
{ id:'a1-9', t:'KLEIDUNG', sub:{en:'Clothes and colours',ti:'ክዳንን ሕብርን',am:'ልብስና ቀለም'}, w:`die Hose|trousers|ስረ|ሱሪ
das Kleid|dress|ቀሚሽ|ቀሚስ
die Jacke|jacket|ጃኬት|ጃኬት
der Hut|hat|ባርኔጣ|ኮፍያ
rot|red|ቀይሕ|ቀይ
blau|blue|ሰማያዊ|ሰማያዊ
weiß|white|ጻዕዳ|ነጭ
schwarz|black|ጸሊም|ጥቁር`, s:`Die Jacke *ist* blau.~sind,hat~The jacket is blue.~እቲ ጃኬት ሰማያዊ እዩ።~ጃኬቱ ሰማያዊ ነው።
Ich *trage* eine schwarze Hose.~trägt,trägst~I am wearing black trousers.~ጸሊም ስረ ለቢሰ ኣለኹ።~ጥቁር ሱሪ ለብሻለሁ።
Sie *trägt* ein weißes Kleid.~trage,tragen~She is wearing a white dress.~ንሳ ጻዕዳ ቀሚሽ ለቢሳ ኣላ።~እሷ ነጭ ቀሚስ ለብሳለች።
Welche *Farbe* hat der Hut?~Größe,Preis~What colour is the hat?~እቲ ባርኔጣ እንታይ ሕብሪ ኣለዎ?~ኮፍያው ምን ዓይነት ቀለም ነው?
Die Schuhe *sind* rot.~ist,hat~The shoes are red.~እቶም ኣሳእን ቀያሕቲ እዮም።~ጫማዎቹ ቀይ ናቸው።` },
{ id:'a1-10', t:'WETTER', sub:{en:'Weather',ti:'ኩነታት ኣየር',am:'የአየር ሁኔታ'}, w:`die Sonne|sun|ጸሓይ|ፀሐይ
der Regen|rain|ዝናብ|ዝናብ
der Schnee|snow|በረድ|በረዶ
der Wind|wind|ንፋስ|ነፋስ
der Himmel|sky|ሰማይ|ሰማይ
warm|warm|ምዉቕ|ሞቃት
kalt|cold|ዝሑል|ቀዝቃዛ
schön|beautiful, nice|ጽቡቕ|ቆንጆ`, s:`Heute *scheint* die Sonne.~scheinen,scheinst~The sun is shining today.~ሎሚ ጸሓይ ኣላ።~ዛሬ ፀሐይ ወጥታለች።
Es *regnet* seit gestern.~regnen,Regen~It has been raining since yesterday.~ካብ ትማሊ ጀሚሩ ይዘንብ ኣሎ።~ከትናንት ጀምሮ እየዘነበ ነው።
Im Winter *ist* es kalt.~sind,hat~In winter it is cold.~ኣብ ክረምቲ ኣውሮጳ ዝሑል እዩ።~በክረምት ቀዝቃዛ ነው።
Mir ist *kalt*.~Kälte,kalte~I am cold.~ቆሪሩኒ።~በርዶኛል።
Wie *wird* das Wetter morgen?~werden,wirst~What will the weather be like tomorrow?~ጽባሕ ኩነታት ኣየር ከመይ ክኸውን እዩ?~ነገ የአየሩ ሁኔታ እንዴት ይሆናል?` }],
a2:[
{ id:'a2-7', t:'FREIZEIT', sub:{en:'Free time',ti:'ናጻ ግዜ',am:'የትርፍ ጊዜ'}, w:`das Hobby|hobby|ሆቢ|የትርፍ ጊዜ ማሳለፊያ
der Sport|sport|ስፖርት|ስፖርት
die Musik|music|ሙዚቃ|ሙዚቃ
der Film|film|ፊልም|ፊልም
der Ausflug|outing, trip|ዙረት|ሽርሽር
wandern|to hike|ብእግሪ ምጉዓዝ ኣብ በረኻ|በእግር መጓዝ
tanzen|to dance|ምስዕሳዕ|መደነስ
sich treffen|to meet up|ምርኻብ|መገናኘት`, s:`Ich treffe *mich* heute mit Freunden.~sich,mir~I am meeting friends today.~ሎሚ ምስ ኣዕሩኽተይ ክራኸብ እየ።~ዛሬ ከጓደኞቼ ጋር እገናኛለሁ።
Am Wochenende gehen wir *wandern*.~gewandert,wandert~At the weekend we go hiking.~ቀዳመ ሰንበት ብእግሪ ንጉዓዝ።~ቅዳሜና እሁድ በእግር እንጓዛለን።
Er spielt *gern* Fußball.~gut,lieb~He likes playing football.~ንሱ ኩዕሶ እግሪ ምጽዋት ይፈቱ።~እሱ እግር ኳስ መጫወት ይወዳል።
Hast du *Lust* auf einen Film?~Spaß,Hobby~Do you feel like a film?~ፊልም ክትርኢ ትደሊ ዶ?~ፊልም ማየት ትፈልጋለህ?
Ich höre *lieber* Musik als Radio.~gern,liebsten~I prefer listening to music to the radio.~ካብ ሬድዮ ሙዚቃ ምስማዕ ይመርጽ።~ከሬዲዮ ይልቅ ሙዚቃ መስማት እመርጣለሁ።` },
{ id:'a2-8', t:'FESTE', sub:{en:'Celebrations and invitations',ti:'በዓላትን ዕድመን',am:'በዓላትና ግብዣ'}, w:`die Einladung|invitation|ዕድመ|ግብዣ
das Geschenk|present|ህያብ|ስጦታ
der Gast|guest|ጋሻ|እንግዳ
das Weihnachten|Christmas|ልደት|ገና
das Ostern|Easter|ፋሲካ|ፋሲካ
feiern|to celebrate|ምጽንባል|ማክበር
schenken|to give as a present|ህያብ ምሃብ|ስጦታ መስጠት
wünschen|to wish|ምምናይ|መመኘት`, s:`Ich schenke *meiner* Mutter Blumen.~meine,meinen~I am giving my mother flowers.~ንኣደይ ዕምባባ ክህባ እየ።~ለእናቴ አበባ እሰጣለሁ።
Wir *feiern* am Samstag seinen Geburtstag.~feiert,gefeiert~We are celebrating his birthday on Saturday.~ቀዳም ዕለተ ልደቱ ከነብዕል ኢና።~ቅዳሜ ልደቱን እናከብራለን።
Vielen Dank *für* die Einladung!~auf,zu~Thank you very much for the invitation!~ስለቲ ዕድመ ኣዝየ የመስግን!~ስለ ግብዣው በጣም አመሰግናለሁ!
Ich wünsche *dir* alles Gute!~dich,du~I wish you all the best!~ኩሉ ጽቡቕ ይምነየልካ!~መልካሙን ሁሉ እመኝልሃለሁ!
Was *hast* du zum Geburtstag bekommen?~bist,wirst~What did you get for your birthday?~ንዕለተ ልደትካ እንታይ ተቐቢልካ?~ለልደትህ ምን አገኘህ?` }],
b1:[
{ id:'b1-6', t:'GELD UND BANK', sub:{en:'Money and banking',ti:'ገንዘብን ባንክን',am:'ገንዘብና ባንክ'}, w:`das Konto|bank account|ሕሳብ ባንክ|የባንክ ሂሳብ
die Rechnung|bill, invoice|ሕሳብ (ክፍሊት)|ደረሰኝ
die Steuer|tax|ግብሪ|ግብር
die Überweisung|bank transfer|ምስግጋር ገንዘብ|የገንዘብ ዝውውር
das Einkommen|income|ኣታዊ|ገቢ
sparen|to save|ምቑጣብ|መቆጠብ
leihen|to lend, borrow|ምልቃሕ|መበደር
überweisen|to transfer money|ገንዘብ ምስግጋር|ገንዘብ ማስተላለፍ`, s:`Die Rechnung muss bis Freitag *bezahlt* werden.~bezahlen,zahlt~The bill has to be paid by Friday.
Ich möchte ein Konto *eröffnen*.~öffnet,eröffnet~I would like to open an account.
Kannst du mir bis morgen Geld *leihen*?~geliehen,leihst~Can you lend me money until tomorrow?
Wir sparen *für* ein neues Auto.~um,zu~We are saving for a new car.
Der Betrag *wurde* gestern überwiesen.~hat,ist~The amount was transferred yesterday.` },
{ id:'b1-7', t:'GESUND LEBEN', sub:{en:'Healthy living',ti:'ጥዑይ ናብራ',am:'ጤናማ አኗኗር'}, w:`die Ernährung|diet, nutrition|ኣመጋግባ|አመጋገብ
die Bewegung|exercise, movement|ምንቅስቓስ|እንቅስቃሴ
die Gewohnheit|habit|ልምዲ|ልማድ
der Rat|advice|ምኽሪ|ምክር
der Stress|stress|ጸቕጢ|ጭንቀት
vermeiden|to avoid|ምውጋድ|ማስወገድ
sich erholen|to recover, rest|ምዕራፍ|ማገገም
regelmäßig|regular, regularly|ብስሩዕ|በመደበኛነት`, s:`Du *solltest* mehr Wasser trinken.~solltet,sollst du~You should drink more water.
Wegen *des* Stresses schläft er schlecht.~dem,den~He sleeps badly because of the stress.
Seitdem ich Sport *mache*, fühle ich mich besser.~machen,gemacht~Since I have been doing sport, I feel better.
Er hat *aufgehört* zu rauchen.~aufhören,gehört auf~He has stopped smoking.
Am Wochenende habe ich mich gut *erholt*.~erholen,geerholt~I had a good rest at the weekend.` }],
b2:[
{ id:'b2-4', t:'UMWELT', sub:{en:'Environment',ti:'ከባቢ',am:'አካባቢ'}, w:`die Umwelt|environment|ከባቢ|አካባቢ
der Klimawandel|climate change|ለውጢ ክሊማ|የአየር ንብረት ለውጥ
der Abfall|waste|ጎሓፍ|ቆሻሻ
die Energie|energy|ጸዓት|ኃይል
der Verbrauch|consumption|ሃልኪ|ፍጆታ
schützen|to protect|ምክልኻል|መጠበቅ
verschwenden|to waste|ምብኻን|ማባከን
nachhaltig|sustainable|ቀጻልነት ዘለዎ|ዘላቂ`, s:`Wir müssen die Umwelt besser *schützen*.~geschützt,schützt~We have to protect the environment better.
Statt *zu* fliegen, nehmen wir den Zug.~um,für~Instead of flying we take the train.
Der Verbrauch ist *um* zehn Prozent gesunken.~auf zu,an~Consumption has fallen by ten per cent.
Es ist wichtig, weniger Energie zu *verbrauchen*.~verbraucht,Verbrauch~It is important to use less energy.
Dieses Problem lässt *sich* nicht schnell lösen.~es,uns~This problem cannot be solved quickly.` },
{ id:'b2-5', t:'TECHNIK', sub:{en:'Technology',ti:'ቴክኖሎጂ',am:'ቴክኖሎጂ'}, w:`das Gerät|device|መሳርሒ|መሣሪያ
die Daten|data (plural)|ዳታ|መረጃ
die Sicherheit|security, safety|ድሕነት|ደህንነት
der Fortschritt|progress|ዕብየት|እድገት
die Störung|fault, disruption|ጸገም (ቴክኒክ)|ብልሽት
herunterladen|to download|ምውራድ (ፋይል)|ማውረድ
speichern|to save (data)|ምዕቃብ|ማስቀመጥ
zuverlässig|reliable|እሙን|አስተማማኝ`, s:`Das Gerät, *mit* dem ich arbeite, ist alt.~auf,für~The device I work with is old.
Die Daten *werden* automatisch gespeichert.~haben,wird~The data are saved automatically.
Falls eine Störung *auftritt*, rufen Sie uns an.~tritt auf,auftreten~If a fault occurs, call us.
Er hat die Datei schon *heruntergeladen*.~herunterladen,geherunterladen~He has already downloaded the file.
Ohne Internet wäre das nicht möglich *gewesen*.~sein,geworden~Without the internet that would not have been possible.` }],
c1:[
{ id:'c1-3', t:'WISSENSCHAFT', sub:{en:'Science and research',ti:'ስነ-ፍልጠት',am:'ሳይንስ'}, w:`die Forschung|research|ምርምር|ምርምር
die Untersuchung|study, investigation|መጽናዕቲ|ጥናት
das Ergebnis|result|ውጽኢት|ውጤት
die Erkenntnis|finding, insight|ግንዛበ|ግንዛቤ
der Zweifel|doubt|ጥርጣረ|ጥርጣሬ
nachweisen|to prove, demonstrate|ብመርትዖ ምርኣይ|ማረጋገጥ
auswerten|to analyse (data)|ምትንታን|መተንተን
aussagekräftig|meaningful, conclusive|ትርጉም ዘለዎ|ትርጉም ያለው`, s:`Die Studie *weist* auf ein Problem hin.~hinweist,zeigt~The study points to a problem.
Die Ergebnisse sind mit Vorsicht zu *genießen*.~essen,genossen~The results should be treated with caution.
Es besteht kein *Zweifel* an der Methode.~Frage,Ergebnis~There is no doubt about the method.
Die Daten wurden sorgfältig *ausgewertet*.~auswerten,geauswertet~The data were carefully analysed.
Daraus lässt sich *schließen*, dass die These stimmt.~geschlossen,zu schließen~From this it can be concluded that the thesis is right.` },
{ id:'c1-4', t:'WIRTSCHAFT', sub:{en:'Business and economy',ti:'ቁጠባ',am:'ኢኮኖሚ'}, w:`das Unternehmen|company, enterprise|ትካል|ድርጅት
der Umsatz|turnover|ኣታዊ ሽያጥ|የሽያጭ ገቢ
die Nachfrage|demand|ጠለብ|ፍላጎት
das Angebot|supply, offer|ቀረብ|አቅርቦት
der Wettbewerb|competition|ውድድር|ውድድር
investieren|to invest|ምውፋር|ኢንቨስት ማድረግ
wirtschaftlich|economic|ቁጠባዊ|ኢኮኖሚያዊ
erheblich|considerable|ዓቢ|ከፍተኛ`, s:`Die Nachfrage *nach* Fachkräften steigt.~für,auf~The demand for skilled workers is rising.
Das Unternehmen hat *erheblich* investiert.~erhebliche,erheblicher~The company has invested considerably.
Die *geplante* Investition wurde verschoben.~planende,geplanten~The planned investment was postponed.
Der Umsatz ist im *Vergleich* zum Vorjahr gestiegen.~Unterschied,Gegenteil~Turnover has risen compared with last year.
Sofern keine Einwände *bestehen*, beginnen wir im Mai.~bestanden,besteht~Provided there are no objections, we will start in May.` }],
c2:[
{ id:'c2-3', t:'SPRICHWÖRTER', sub:{en:'Proverbs',ti:'ምሳሌታት',am:'ምሳሌያዊ አነጋገሮች'}, w:`die Weisheit|wisdom|ጥበብ|ጥበብ
das Sprichwort|proverb|ምሳሌ|ምሳሌያዊ አነጋገር
der Ursprung|origin|ምንጪ|መነሻ
die Bedeutung|meaning|ትርጉም|ትርጉም
sinnbildlich|figurative, symbolic|ምሳልያዊ|ምሳሌያዊ
überliefern|to hand down|ካብ ወለዶ ናብ ወለዶ ምሕላፍ|ከትውልድ ወደ ትውልድ ማስተላለፍ
treffend|apt|ብቑዕ (ኣበሃህላ)|ተስማሚ
geflügelt|winged (of sayings: well known)|ፍሉጥ (ኣበሃህላ)|ታዋቂ (አባባል)`, s:`Übung macht den *Meister*.~Lehrer,Schüler~Practice makes perfect.
Morgenstund hat *Gold* im Mund.~Silber,Brot~The early bird catches the worm.
Wer *A* sagt, muss auch B sagen.~C,Ja~In for a penny, in for a pound.
Der Apfel fällt nicht weit vom *Stamm*.~Baum,Ast~The apple does not fall far from the tree.
Aller *Anfang* ist schwer.~Ende,Weg~Every beginning is hard.` },
{ id:'c2-4', t:'RHETORIK', sub:{en:'Rhetoric and style',ti:'ስነ-ዘረባ',am:'የንግግር ጥበብ'}, w:`die Rede|speech|መደረ|ንግግር
die Überzeugungskraft|persuasiveness|ሓይሊ ምእማን|የማሳመን ኃይል
die Ironie|irony|ምጸት|ምፀት
der Einwand|objection|ተቓውሞ|ተቃውሞ
die Zuhörerschaft|audience|ሰማዕቲ|አድማጮች
betonen|to emphasise|ኣትሪርካ ምዝራብ|አጽንዖት መስጠት
entkräften|to invalidate (an argument)|ምድኻም (ምጉት)|ማዳከም (ክርክር)
schlüssig|coherent, conclusive|ርትዓዊ|አሳማኝ`, s:`Lassen Sie mich das an einem Beispiel *verdeutlichen*.~verdeutlicht,zu verdeutlichen~Let me illustrate that with an example.
Dem ist nichts *hinzuzufügen*.~hinzufügen,hinzugefügt~There is nothing to add to that.
So überzeugend das klingen *mag*, es ist falsch.~muss,kann sein~Convincing as that may sound, it is wrong.
Es sei denn, jemand *hätte* einen Einwand.~habe gehabt,wäre~Unless someone had an objection.
Nicht zuletzt *deshalb* sind wir heute hier.~trotzdem,obwohl~That is not least why we are here today.` }]
};
for (const c in MORE) COURSES.find(x => x.id === c).units.push(...MORE[c]);

const GSTEP = {
'a1-1':`verben
Ich ___ Daniel. (heißen)|heiße,heißt,heißen|ich ends in -e.
Wie ___ Sie? (heißen)|heißen,heißt,heiße|Formal Sie takes -en.
Er ___ Yonas. (heißen)|heißt,heiße,heißen|er ends in -t.
Woher ___ Sie? (kommen)|kommen,kommt,komme|Formal Sie takes -en.`,
'a1-2':`verben
Du ___ mein Freund. (sein)|bist,bin,ist|du bist.
Wir ___ aus Eritrea. (sein)|sind,seid,ist|wir sind.
Das Kind ___ drei Sprachen. (sprechen)|spricht,sprecht,sprechen|e becomes i for er/sie/es.
Ihr ___ in Genf. (wohnen)|wohnt,wohnen,wohnst|ihr ends in -t.`,
'a1-3':`nominativ
Das ist ___ Bruder. (ich)|mein,meine,meinen|Bruder is masculine: mein.
___ Schwester heißt Ruth. (du)|Deine,Dein,Deinen|Schwester is feminine: deine.
Das sind ___ Eltern. (wir)|unsere,unser,unseren|Plural: unsere.
Er kommt mit. ___ Frau heißt Marta.|Seine,Ihre,Sein|His = sein-, and Frau is feminine: seine.`,
'a1-4':`wortstellung
Um acht Uhr ___ der Kurs.|beginnt,beginnen,der beginnt|Verb in position 2.
Morgen ___ keine Zeit.|habe ich,ich habe,haben ich|The verb comes before the subject here.
Wann ___ nach Hause?|gehst du,du gehst,gehen du|Question word, then verb.
___ du am Montag Zeit?|Hast,Du hast,Haben|Yes/no question: verb first.`,
'a1-5':`akkusativ
Ich esse ___ Apfel.|einen,ein,eine|Apfel is masculine: einen.
Wir haben ___ Milch mehr.|keine,keinen,kein|Milch is feminine: keine.
Sie trinkt ___ Tee ohne Zucker.|den,der,dem|Tee is masculine: den.
Möchtest du ___ Ei?|ein,einen,eine|Ei is neuter: ein.`,
'a1-6':`artikel
___ Bett ist neu.|Das,Der,Die|das Bett.
___ Küche ist hell.|Die,Der,Das|die Küche.
___ Stuhl ist alt.|Der,Das,Die|der Stuhl.
Hier ist ___ Lampe.|eine,ein,einen|die Lampe: eine.`,
'a1-7':`wechselpraepositionen
Ich warte am ___.|Bahnhof,Straße,Kirche|am = an dem, so the noun must be der or das.
Das Kind geht ___ Schule.|in die,in der,im|Wohin? Accusative.
Sie arbeitet ___ Krankenhaus.|im,ins,in den|Wo? Dative: im.
Wir gehen ___ Kino.|ins,im,in dem|Wohin? in das = ins.`,
'a1-8':`trennbare-verben
Ich kaufe heute ___.|ein,auf,an|einkaufen = to do the shopping.
Wann ___ du auf?|stehst,aufstehst,stehen|du stehst … auf.
Abends sehen wir ___.|fern,ein,mit|fernsehen = to watch TV.
Er ruft seine Mutter ___.|an,aus,um|anrufen = to phone.`,
'a1-9':`akkusativ
Ich kaufe ___ Hut.|den,der,dem|der Hut becomes den.
Sie trägt ___ Jacke.|eine,einen,ein|Feminine stays eine.
Er hat ___ Hose.|keine,keinen,kein|die Hose: keine.
Wir suchen ___ Mantel für Papa.|einen,ein,eine|der Mantel: einen.`,
'a1-10':`modalverben
Bei Regen ___ wir nicht draußen spielen.|können,kannst,kann|wir können.
Du ___ eine Jacke anziehen.|musst,muss,müssen|du musst.
Ich ___ heute schwimmen.|möchte,möchten,möchtest|ich möchte.
Sie will in die Sonne ___.|gehen,geht,gegangen|The infinitive goes to the end.`,
'a2-1':`modalverben
Sie ___ das Medikament dreimal am Tag nehmen.|müssen,muss,musst|Formal Sie: müssen.
Mit Fieber ___ du nicht arbeiten.|sollst,sollen,soll|du sollst.
___ ich hier warten?|Darf,Darfst,Dürfen|ich darf.
Der Arzt sagt, ich ___ viel trinken.|soll,sollst,sollt|ich soll, no ending.`,
'a2-2':`dativ
Die Jacke passt ___ gut. (du)|dir,dich,du|passen takes the dative.
Diese Schuhe gehören ___ Bruder.|meinem,meinen,mein|gehören takes the dative.
Wir kaufen in ___ Geschäft an der Ecke ein.|dem,das,den|Wo? Dative.
Der Verkäufer hilft ___ Kundin.|der,die,den|helfen takes the dative.`,
'a2-3':`nebensaetze
Ich bin müde, weil ich viel gearbeitet ___.|habe,bin,haben|The verb goes to the end.
Er sagt, ___ er später kommt.|dass,das,weil dass|that = dass with double s.
___ ich Pause habe, trinke ich Kaffee.|Wenn,Als,Ob|Repeated situations: wenn.
Ich frage den Chef, ___ ich früher gehen kann.|ob,dass,wenn|A yes/no question becomes ob.`,
'a2-4':`wechselpraepositionen
Stell den Koffer unter ___ Sitz!|den,dem,der|Movement: accusative.
Der Koffer steht unter ___ Sitz.|dem,den,das|Position: dative.
Wir fahren in ___ Berge.|die,den,der|Wohin? Plural accusative: die.
Ich sitze an ___ Fenster.|dem,das,den|Position: dative.`,
'a2-5':`tempus
Wir ___ viel gelacht.|haben,sind,werden|lachen uses haben.
Meine Oma ___ immer gekocht.|hat,ist,wird|kochen uses haben.
Früher ___ es hier keinen Bus.|gab,gibt,gegeben|Präteritum of es gibt: es gab.
Er ist mit zehn Jahren nach Asmara ___.|gezogen,ziehen,gezieht|ziehen, zog, gezogen.`,
'a2-6':`trennbare-verben
Bitte bringen Sie Ihren Ausweis ___.|mit,an,vor|mitbringen = to bring along.
Ich habe das Formular ___.|ausgefüllt,geausfüllt,ausfüllen|ge stands after the prefix.
Sie müssen sich morgen ___.|anmelden,melden an,angemeldet|With a modal verb it stays together.
Das Büro macht um neun ___.|auf,an,ein|aufmachen = to open.`,
'a2-7':`reflexive-verben
Wir freuen ___ auf das Konzert.|uns,sich,euch|wir uns.
Triffst du ___ mit Sara?|dich,dir,sich|du dich.
Sie zieht ___ die Schuhe an.|sich,ihr,sie|sie sich.
Ich ruhe ___ am Sonntag aus.|mich,mir,sich|sich ausruhen: accusative mich.`,
'a2-8':`dativ
Ich gebe ___ Gast einen Kaffee.|dem,den,der|The receiver is dative.
Wir gratulieren ___ zum Geburtstag. (er)|ihm,ihn,er|gratulieren takes the dative.
Sie kommt mit ___ Kindern.|den,die,der|mit + dative plural: den.
Das ist ein Geschenk von ___ Tante.|meiner,meine,meinen|von takes the dative.`,
'b1-1':`verben-mit-praepositionen
Ich interessiere mich ___ die Stelle.|für,an,um|sich interessieren für.
Wir sprechen ___ den Vertrag.|über,für,an|sprechen über + accusative.
Es kommt ___ die Erfahrung an.|auf,für,an|ankommen auf + accusative.
Ich habe schon oft ___ gedacht.|daran,darauf,dafür|denken an → daran.`,
'b1-2':`nebensaetze
Ich bin dafür, ___ es allen hilft.|weil,denn,deshalb|Verb at the end: weil.
Er ist dagegen, ___ es ist zu teuer.|denn,weil,dass|Verb in position 2: denn.
Es ist spät, ___ gehe ich nach Hause.|deshalb,weil,obwohl|deshalb is followed directly by the verb.
Sie spricht langsam, ___ alle sie verstehen.|damit,um,denn|Two subjects: damit.`,
'b1-3':`relativsaetze
Das ist der Nachbar, ___ immer hilft.|der,den,dem|Subject of helfen: der.
Wo ist der Vertrag, ___ ich unterschreiben soll?|den,der,dem|Object: den.
Das Haus, in ___ wir wohnen, ist alt.|dem,das,den|in + position: dative neuter.
Die Vermieterin, mit ___ ich telefoniert habe, war nett.|der,die,dem|mit + dative feminine.`,
'b1-4':`konjunktiv
Wenn ich die Prüfung bestehen ___, würde ich feiern.|würde,werde,wäre|Unreal condition: würde.
Ich ___ gern Lehrer.|wäre,wärst,würde|To be, as a wish: wäre.
___ du mir das erklären?|Könntest,Konntest,Könnten|Polite request: könntest.
An deiner Stelle ___ ich mehr lernen.|würde,wurde,werde|würde + infinitive.`,
'b1-5':`reflexive-verben
Ich habe ___ an das Essen gewöhnt.|mich,mir,sich|sich gewöhnen: accusative.
Kannst du ___ das vorstellen?|dir,dich,sich|There is an object (das), so dative.
Wir kümmern ___ um die Gäste.|uns,sich,euch|wir uns.
Habt ihr ___ schon kennengelernt?|euch,sich,uns|ihr euch.`,
'b1-6':`passiv
Die Steuern ___ jedes Jahr erhöht.|werden,haben,wird|Plural passive: werden.
Das Konto ist gestern eröffnet ___.|worden,geworden,werden|Passive Perfekt: worden.
Hier ___ nur bar bezahlt.|wird,ist,hat|Passive without a subject: wird.
Der Fehler kann leicht korrigiert ___.|werden,worden,sein geworden|Modal + participle + werden.`,
'b1-7':`genitiv
Während ___ Urlaubs mache ich Sport.|des,dem,den|während + genitive.
Das ist der Rat ___ Ärztin.|der,die,den|Feminine genitive: der.
Trotz ___ Wetters gehen wir laufen.|des,dem,das|trotz + genitive.
Die Folgen dieser ___ sind bekannt.|Gewohnheit,Gewohnheits,Gewohnheiten|Feminine nouns add nothing in the genitive.`,
'b2-1':`passiv
Der Vorschlag ___ gestern besprochen.|wurde,hat,war worden|Past passive: wurde.
Das Problem ist leicht zu ___.|lösen,gelöst,lösend|sein + zu + infinitive has a passive meaning.
Die Entscheidung ist schon getroffen ___.|worden,geworden,werden|Passive Perfekt: worden.
Dieser Text ist gut ___.|lesbar,gelesen worden,lesend|-bar = can be done.`,
'b2-2':`genitiv
Aufgrund ___ Entwicklung steigen die Preise.|dieser,diese,diesem|aufgrund + genitive feminine.
Die Rechte ___ Menschen sind wichtig.|aller,alle,allen|Genitive plural: aller.
Innerhalb ___ Jahres änderte sich viel.|eines,einem,einen|innerhalb + genitive.
Der Einfluss ___ Medien wächst.|der,die,den|Genitive plural: der.`,
'b2-3':`konjunktiv
Der Autor schreibt, er ___ keine Zeit gehabt.|habe,hat gehabt,sei|Reported speech, past: habe + participle.
Sie erklärte, der Bericht ___ falsch.|sei,seien,wären|Konjunktiv I of sein: sei.
Er behauptet, man ___ der Quelle vertrauen.|könne,könnten,konnten|Konjunktiv I of können: könne.
Sie sagten, sie ___ gestern angekommen.|seien,sei,habe|Plural, with sein: seien.`,
'b2-4':`adjektivdeklination
Wir brauchen ___ Energie.|saubere,sauberen,sauberer|No article, feminine accusative: -e.
Der Verbrauch ___ Wassers sinkt.|sauberen,sauberes,saubere|Genitive neuter without article: -en.
Trotz ___ Regeln gibt es viel Abfall.|strenger,strenge,strengen|Genitive plural without article: -er.
Das ist ein ___ Produkt.|nachhaltiges,nachhaltige,nachhaltiger|ein + neuter: -es.`,
'b2-5':`relativsaetze
Alles, ___ ich brauche, ist hier gespeichert.|was,das,welches|After alles, nichts and etwas: was.
Das ist die Firma, ___ Software wir nutzen.|deren,dessen,der|Feminine genitive: deren.
Er half mir sofort, ___ mich sehr freute.|was,das,dass|Refers to the whole sentence: was.
Dort, ___ die Störung auftritt, blinkt ein Licht.|wo,was,welcher|Place: wo.`,
'c1-1':`nebensaetze
Er argumentiert so gut, ___ alle zustimmen.|dass,damit,weil|so …, dass = so … that.
___ man die Kosten betrachtet, zeigt sich ein anderes Bild.|Wenn,Ob,Dass|Condition: wenn.
Die Annahme ist falsch, ___ der Schluss logisch wirkt.|auch wenn,als ob,damit|auch wenn = even if.
___ er widersprach, blieb er höflich.|Während,Damit,Ob|while = während.`,
'c1-2':`passiv
Die Unterlagen sind bis Montag ___.|einzureichen,eingereicht,einreichen|sein + zu + infinitive = must be done.
Der Antrag ___ geprüft werden.|muss,ist,hat|Modal + participle + werden.
Es ___ darauf hingewiesen, dass die Frist abläuft.|wird,ist geworden,hat|Impersonal passive: es wird.
Die ___ Frist beträgt zehn Tage.|geltende,gegolten,geltend|Participle I as an adjective: -ende.`,
'c1-3':`adjektivdeklination
Die 2020 ___ Studie ist umstritten.|veröffentlichte,veröffentlichten,veröffentlicht|die + singular: -e.
Trotz ___ Zweifel wurde weitergeforscht.|erheblicher,erhebliche,erheblichen|Genitive plural without article: -er.
Ein neu ___ Verfahren hilft dabei.|entwickeltes,entwickelte,entwickelter|ein + neuter: -es.
Mit ___ Daten geht es schneller.|aussagekräftigen,aussagekräftige,aussagekräftiger|Dative plural: -en.`,
'c1-4':`verben-mit-praepositionen
Das hängt ___ der Nachfrage ab.|von,an,auf|abhängen von + dative.
Die Firma verzichtet ___ den Gewinn.|auf,von,um|verzichten auf + accusative.
Der Erfolg beruht ___ guter Planung.|auf,an,von|beruhen auf + dative.
Das führt ___ höheren Preisen.|zu,in,auf|führen zu + dative.`,
'c2-1':`wortstellung
Den Nagel auf den Kopf ___ damit getroffen.|hat er,er hat,er habe|The object is in position 1, the verb in 2.
Nie zuvor ___ so auf dem Schlauch gestanden.|habe ich,ich habe,hatte|nie zuvor fills position 1.
Er ist, ___, ins Fettnäpfchen getreten.|wie immer,immer wie,so immer|An insertion between commas.
Kaum ___ angekommen, ging es los.|war sie,sie war,sie ist|kaum fills position 1.`,
'c2-2':`konjunktiv
___ er doch auf mich gehört!|Hätte,Habe,Wäre|Unreal wish about the past: hätte.
Er tut so, als ___ er alles.|wüsste,weiß,gewusst|als + Konjunktiv II: wüsste.
Man ___ drei Eier und etwas Mehl.|nehme,nehmet,nähmen|Instruction in Konjunktiv I: man nehme.
Es ___ denn, du kommst mit.|sei,ist,wäre|Fixed phrase: es sei denn.`,
'c2-3':`relativsaetze
___ zuletzt lacht, lacht am besten.|Wer,Der wer,Wen|Whoever = wer.
___ das Herz voll ist, dem geht der Mund über.|Wem,Wer,Wen|Dative: wem.
Es ist nicht alles Gold, ___ glänzt.|was,das,welches|After alles: was.
Das Sprichwort, ___ Ursprung unklar ist, gefällt mir.|dessen,deren,das|Neuter genitive: dessen.`,
'c2-4':`genitiv
Er bedient sich ___ Metapher.|einer,eine,einen|sich bedienen takes the genitive.
Sie ist sich ___ Wirkung bewusst.|ihrer,ihre,ihren|bewusst takes the genitive.
Kraft ___ Amtes darf er entscheiden.|seines,seinem,seinen|kraft + genitive.
Das bedarf ___ Erklärung.|keiner,keine,keinen|bedürfen takes the genitive.`,
'ch-1':`-Verbs in Zurich German-The ending for ich is -e, for du -sch, for er and si -t. Wir, ihr and sie all share one ending: -ed.
Ich ___ Sara.|heisse,heissisch,heissed|ich: -e.
Du ___ guet Dütsch.|redsch,rede,redt|du: -sch.
Er ___ us Basel.|chunnt,chume,chunsch|er: chunnt.
Mir ___ z Bern.|wohned,wohne,wohnsch|mir: -ed.`,
'ch-2':`-Having and wanting-To have is: ich ha, du häsch, er hät, mir händ. For polite wishes say: ich hätt gern.
Ich ___ Hunger.|ha,hät,händ|ich ha.
___ du Durst?|Häsch,Ha,Händ|du häsch.
Si ___ es Poulet.|hät,ha,häsch|si hät.
Mir ___ kei Ziit.|händ,hät,ha|mir händ.`,
'ch-3':`-Going places-To go is: ich gang, du gahsch, er gaht, mir gönd. Let us go is gömmer.
Ich ___ jetzt hei.|gang,gaht,gönd|ich gang.
Wo ___ du hi?|gahsch,gang,gaht|du gahsch.
Mir ___ an See.|gönd,gang,gahsch|mir gönd.
Si ___ i d Schuel.|gaht,gang,gönd|si gaht.`,
'ch-4':`-Only one past-Swiss German has no Präteritum. For everything in the past, use ha or sii with the participle.
Ich ha geschter ___.|gschafft,schaffe,schafft|Participle: gschafft.
Mir ___ im Kino gsi.|sind,händ,isch|To be uses sii: mir sind gsi.
Er ___ öppis gchauft.|hät,isch,händ|To buy uses ha: er hät.
Was häsch du ___?|gmacht,mache,machsch|Participle: gmacht.`
};
const CSTEP = {
'a1-1':`Guten Tag!~Good day!~Guten Tag! Wie geht es Ihnen?~Good day! How are you?~Tschüss, bis morgen!~Gute Nacht!~ሰላም! ከመይ ኣለኹም?~ሰላም! እንደምን ነዎት?
Danke, gut. Und Ihnen?~Fine, thanks. And you?~Auch gut, danke.~Fine too, thank you.~Ja, bitte.~Ich heiße Sara.~ጽቡቕ የቐንየለይ።~እኔም ደህና ነኝ፣ አመሰግናለሁ።
Wie heißen Sie?~What is your name?~Ich heiße Daniel.~My name is Daniel.~Mir geht es gut.~Sie heißt Daniel.~ስመይ ዳንኤል እዩ።~ስሜ ዳንኤል ነው።
Auf Wiedersehen!~Goodbye!~Auf Wiedersehen, bis bald!~Goodbye, see you soon!~Guten Morgen!~Hallo, wie geht's?~ደሓን ኩኑ ክሳብ ንራኸብ!~ደህና ሁኑ፣ በቅርቡ እንገናኝ!`,
'a1-2':`Woher kommen Sie?~Where do you come from?~Ich komme aus Eritrea.~I come from Eritrea.~Ich wohne in Bern.~Ich spreche Deutsch.~ካብ ኤርትራ እየ።~ከኤርትራ ነኝ።
Und wo wohnen Sie?~And where do you live?~Ich wohne in Zürich.~I live in Zurich.~Ich komme aus Zürich.~Ich bin 30.~ኣብ ዙሪክ እነብር።~ዙሪክ እኖራለሁ።
Welche Sprachen sprechen Sie?~Which languages do you speak?~Tigrinya und ein bisschen Deutsch.~Tigrinya and a little German.~Aus Eritrea.~Zwei Kinder.~ትግርኛን ቁሩብ ጀርመንን።~ትግርኛና ትንሽ ጀርመንኛ።
Freut mich!~Pleased to meet you!~Freut mich auch!~Pleased to meet you too!~Nein, danke.~Das macht nichts.~ኣነ'ውን ተሓጒሰ!~እኔም ደስ ብሎኛል!`,
'a1-3':`Haben Sie Kinder?~Do you have children?~Ja, eine Tochter und einen Sohn.~Yes, a daughter and a son.~Ja, einen Bruder.~Nein, ich bin Lehrer.~እወ ሓንቲ ጓልን ሓደ ወድን።~አዎ፣ አንድ ሴት ልጅና አንድ ወንድ ልጅ።
Wie alt ist Ihre Tochter?~How old is your daughter?~Sie ist sieben Jahre alt.~She is seven years old.~Er ist sieben Jahre alt.~Ich bin sieben.~ጓል ሸውዓተ ዓመት እያ።~ሰባት ዓመቷ ነው።
Sind Sie verheiratet?~Are you married?~Ja, mein Mann heißt Samuel.~Yes, my husband's name is Samuel.~Ja, meine Tochter ist hier.~Ja, zwei Brüder.~እወ ሰብኣየይ ሳሙኤል ይበሃል።~አዎ፣ ባሌ ሳሙኤል ይባላል።
Wer ist das auf dem Foto?~Who is that in the photo?~Das ist meine Großmutter.~That is my grandmother.~Das ist ein Foto.~Das ist mein Haus.~ንሳ ዓባየይ እያ።~እሷ አያቴ ናት።`,
'a1-4':`Wie spät ist es?~What time is it?~Es ist halb vier.~It is half past three.~Um halb vier Stunden.~Es ist Montag.~ሰዓት ሰለስተን ፈረቓን እዩ።~ሦስት ሰዓት ተኩል ነው።
Haben Sie morgen Zeit?~Are you free tomorrow?~Nein, morgen muss ich arbeiten.~No, I have to work tomorrow.~Nein, gestern war Montag.~Ja, es ist neun Uhr.~ኣይፋል ጽባሕ ክሰርሕ ኣለኒ።~አይ፣ ነገ መሥራት አለብኝ።
Wann beginnt der Kurs?~When does the course start?~Um neun Uhr.~At nine o'clock.~Neun Stunden.~Am neun Uhr.~ሰዓት ትሽዓተ።~በዘጠኝ ሰዓት።
Dann bis Dienstag!~See you on Tuesday then!~Ja, bis Dienstag!~Yes, see you on Tuesday!~Ja, seit Dienstag!~Nein, heute ist Montag.~እወ ክሳብ ሰሉስ!~አዎ፣ እስከ ማክሰኞ!`,
'a1-5':`Was möchten Sie?~What would you like?~Ich möchte einen Kaffee, bitte.~I would like a coffee, please.~Ich bin ein Kaffee.~Danke, gut.~ቡን ምደለኹ በጃኹም።~ቡና እፈልጋለሁ እባክዎ።
Mit Milch?~With milk?~Nein, schwarz, bitte.~No, black, please.~Nein, ich heiße Milch.~Ja, ohne Brot.~ኣይፋል ብዘይ ጸባ በጃኹም።~አይ፣ ያለ ወተት እባክዎ።
Möchten Sie etwas essen?~Would you like something to eat?~Ja, ein Stück Kuchen.~Yes, a piece of cake.~Ja, ein Glas Wasser trinken.~Nein, ich esse hier.~እወ ቁራስ ኬክ።~አዎ፣ አንድ ቁራጭ ኬክ።
Schmeckt es Ihnen?~Do you like it?~Ja, es ist sehr lecker!~Yes, it is delicious!~Ja, ich bin lecker!~Ja, es kostet viel.~እወ ኣዝዩ ጥዑም እዩ!~አዎ፣ በጣም ጣፋጭ ነው!`,
'a1-6':`Wie groß ist die Wohnung?~How big is the flat?~Sie hat drei Zimmer.~It has three rooms.~Sie ist drei Jahre alt.~Sie kostet viel.~ሰለስተ ክፍሊ ኣለዋ።~ሦስት ክፍሎች አሉት።
Wo ist das Bad?~Where is the bathroom?~Hier links, neben der Küche.~Here on the left, next to the kitchen.~Das Bad ist klein.~Um acht Uhr.~ኣብዚ ብጸጋም ኣብ ጎድኒ ክሽነ።~እዚህ በግራ፣ ከወጥ ቤቱ አጠገብ።
Haben Sie einen Balkon?~Do you have a balcony?~Leider nein, aber einen Garten.~Unfortunately not, but we have a garden.~Leider ja, keinen Balkon.~Ja, einen Tisch.~ኣይፋል ግን ጀርዲን ኣለና።~በሚያሳዝን ሁኔታ የለንም፣ ግን የአትክልት ቦታ አለን።
Komm doch rein!~Do come in!~Danke! Es ist schön hier.~Thank you! It is lovely here.~Danke, ich komme aus Bern.~Nein, die Tür ist braun.~የቐንየለይ! ኣብዚ ጽቡቕ እዩ።~አመሰግናለሁ! እዚህ ያምራል።`,
'a1-7':`Kann ich Ihnen helfen?~Can I help you?~Ja, ich suche den Bahnhof.~Yes, I am looking for the station.~Ja, ich helfe Ihnen.~Nein, der Bahnhof.~እወ መደበር ባቡር እደሊ ኣለኹ።~አዎ፣ ባቡር ጣቢያውን እየፈለግኩ ነው።
Gehen Sie hier geradeaus.~Go straight on here.~Ist es weit von hier?~Is it far from here?~Bin ich weit?~Wie alt ist es?~ካብዚ ርሑቕ ድዩ?~ከዚህ ሩቅ ነው?
Zehn Minuten zu Fuß.~Ten minutes on foot.~Fährt auch ein Bus?~Is there a bus too?~Fahre ich zu Fuß?~Hat der Bus Füße?~ኣውቶቡስ'ውን ኣሎ ዶ?~አውቶቡስም አለ?
Ja, der Bus Nummer fünf.~Yes, bus number five.~Vielen Dank für Ihre Hilfe!~Thank you very much for your help!~Bitte sehr, fünf!~Ich bin Nummer fünf.~ስለ ሓገዝኩም ኣዝየ የመስግን!~ስለ እርዳታዎ በጣም አመሰግናለሁ!`,
'a1-8':`Wann stehst du auf?~When do you get up?~Um halb sieben.~At half past six.~Sieben Tage.~Im Bett.~ሰዓት ሽዱሽተን ፈረቓን።~በስድስት ሰዓት ተኩል።
Was machst du heute Abend?~What are you doing this evening?~Ich koche mit meiner Schwester.~I am cooking with my sister.~Ich habe gestern gekocht.~Ich bin Köchin von Beruf.~ምስ ሓፍተይ ክኽሽን እየ።~ከእህቴ ጋር አበስላለሁ።
Kommst du morgen mit?~Are you coming along tomorrow?~Ja, gern! Um wie viel Uhr?~Yes, I'd love to! At what time?~Ja, ich bin gekommen.~Nein, ich heiße Mit.~እወ ብሓጎስ! ሰዓት ክንደይ?~አዎ፣ በደስታ! በስንት ሰዓት?
Um drei am See.~At three by the lake.~Super, bis morgen!~Great, see you tomorrow!~Super, bis gestern!~Der See ist drei.~ጽቡቕ ክሳብ ጽባሕ!~በጣም ጥሩ፣ እስከ ነገ!`,
'a1-9':`Suchen Sie etwas?~Are you looking for something?~Ja, eine blaue Jacke.~Yes, a blue jacket.~Ja, ich bin blau.~Nein, die Jacke sucht.~እወ ሰማያዊ ጃኬት።~አዎ፣ ሰማያዊ ጃኬት።
Welche Größe haben Sie?~What size are you?~Größe 40.~Size 40.~Ich bin 40 Jahre alt.~40 Franken.~ቁጽሪ 40።~ቁጥር 40።
Hier, bitte.~Here you are.~Kann ich sie anprobieren?~Can I try it on?~Kann ich sie essen?~Kann ich sie anrufen?~ክልብሶ ይኽእል ዶ?~ልሞክረው እችላለሁ?
Passt die Jacke?~Does the jacket fit?~Ja, sie passt gut. Ich nehme sie.~Yes, it fits well. I'll take it.~Ja, ich passe auf.~Nein, sie ist blau.~እወ ጽቡቕ ገይሩ ይኾነኒ። ክወስዶ እየ።~አዎ፣ በደንብ ይሆነኛል። እወስደዋለሁ።`,
'a1-10':`Wie ist das Wetter bei euch?~What is the weather like where you are?~Es regnet den ganzen Tag.~It has been raining all day.~Mir geht es gut.~Es ist halb neun.~ምሉእ መዓልቲ ይዘንብ ኣሎ።~ቀኑን ሙሉ እየዘነበ ነው።
Bei uns scheint die Sonne.~It is sunny here.~Oh, da habt ihr Glück!~Oh, you are lucky!~Oh, da bin ich krank!~Oh, die Sonne heißt Anna!~ኦ ዕድለኛታት ኢኹም!~ኦ፣ ዕድለኞች ናችሁ!
Gehen wir morgen spazieren?~Shall we go for a walk tomorrow?~Ja, wenn es nicht regnet.~Yes, if it doesn't rain.~Ja, weil Regen.~Nein, ich war spazieren morgen.~እወ እንተዘይዘኒቡ።~አዎ፣ ካልዘነበ።
Nimm eine warme Jacke mit!~Bring a warm jacket!~Gute Idee, danke.~Good idea, thanks.~Gute Nacht, Jacke.~Mir ist eine Idee kalt.~ጽቡቕ ሓሳብ የቐንየለይ።~ጥሩ ሐሳብ፣ አመሰግናለሁ።`,
'a2-1':`Was fehlt Ihnen?~What seems to be the trouble?~Ich habe seit gestern Halsschmerzen.~I have had a sore throat since yesterday.~Mir fehlt ein Stuhl.~Ich habe morgen Schmerzen gehabt.
Haben Sie auch Fieber?~Do you have a fever too?~Ja, 38,5 Grad.~Yes, 38.5 degrees.~Ja, 38 Jahre.~Nein, ich habe einen Hund.
Nehmen Sie diese Tabletten zweimal am Tag.~Take these tablets twice a day.~Vor oder nach dem Essen?~Before or after meals?~Wie heißen die Tabletten alt?~Ich esse zwei Tage.
Nach dem Essen. Gute Besserung!~After meals. Get well soon!~Danke, auf Wiedersehen.~Thank you, goodbye.~Gute Besserung auch!~Danke, ich bin satt.`,
'a2-2':`Guten Tag, kann ich Ihnen helfen?~Hello, can I help you?~Ja, ich suche ein Geschenk für meine Schwester.~Yes, I am looking for a present for my sister.~Ja, ich helfe meiner Schwester.~Nein, ich bin kein Geschenk.
Wie viel möchten Sie ausgeben?~How much would you like to spend?~Höchstens fünfzig Franken.~Fifty francs at most.~Mindestens fünfzig Jahre.~Ich gebe Ihnen das.
Dieser Schal ist sehr beliebt.~This scarf is very popular.~Haben Sie ihn auch in Rot?~Do you have it in red too?~Haben Sie es auch in rot Schal?~Bin ich auch beliebt?
Zahlen Sie bar oder mit Karte?~Are you paying cash or by card?~Mit Karte, bitte.~By card, please.~Mit dem Bus, bitte.~Ja, ich zahle.`,
'a2-3':`Wie läuft es bei der Arbeit?~How is work going?~Gut, aber im Moment ist viel los.~Good, but it is very busy at the moment.~Gut, ich laufe jeden Tag.~Schlecht, die Arbeit geht zu Fuß.
Kannst du morgen meine Schicht übernehmen?~Can you take my shift tomorrow?~Leider nicht, ich habe einen Arzttermin.~Unfortunately not, I have a doctor's appointment.~Leider ja, ich kann nicht.~Gern, ich war gestern da.
Schade. Und am Donnerstag?~Pity. And on Thursday?~Ja, am Donnerstag geht es.~Yes, Thursday works.~Ja, am Donnerstag geht er.~Nein, heute ist Freitag.
Danke, du hast etwas gut bei mir!~Thanks, I owe you one!~Kein Problem, gern geschehen.~No problem, you're welcome.~Bitte, was hast du?~Kein Problem, ich danke nicht.`,
'a2-4':`Wohin möchten Sie fahren?~Where would you like to go?~Einmal nach Genf, bitte.~One ticket to Geneva, please.~Einmal in Genf, bitte.~Ich fahre seit Genf.
Einfach oder hin und zurück?~Single or return?~Hin und zurück, bitte.~Return, please.~Einfach ist schwer.~Her und hin gestern.
Möchten Sie einen Sitzplatz reservieren?~Would you like to reserve a seat?~Ja, am Fenster, wenn möglich.~Yes, by the window if possible.~Ja, ich sitze möglich.~Nein, ich stehe auf.
Ihr Zug fährt um 9.32 Uhr.~Your train leaves at 9:32.~Von welchem Gleis?~From which platform?~Von welchem Jahr?~Auf welche Uhr?`,
'a2-5':`Wo bist du aufgewachsen?~Where did you grow up?~In einem Dorf bei Keren.~In a village near Keren.~Ich wache um sieben auf.~Seit einem Dorf.
Wie war das Leben dort?~What was life like there?~Einfach, aber schön. Wir haben viel draußen gespielt.~Simple but lovely. We played outside a lot.~Es wird morgen schön.~Ich lebe hier.
Vermisst du deine Heimat?~Do you miss your home country?~Ja, manchmal sehr.~Yes, sometimes very much.~Ja, ich habe es gefunden.~Nein, sie ist groß.
Wann warst du zuletzt dort?~When were you last there?~Vor drei Jahren.~Three years ago.~Seit drei Jahren gehen.~In drei Jahren.`,
'a2-6':`Guten Tag, was kann ich für Sie tun?~Hello, what can I do for you?~Ich möchte meine neue Adresse melden.~I would like to register my new address.~Ich möchte neu sein.~Ich tue Ihnen leid.
Haben Sie Ihren Ausweis dabei?~Do you have your ID with you?~Ja, hier ist er.~Yes, here it is.~Ja, hier ist sie.~Ja, ich bin dabei.
Bitte unterschreiben Sie hier.~Please sign here.~Entschuldigung, können Sie mir das erklären?~Excuse me, can you explain this to me?~Entschuldigung, ich habe geschrieben gestern.~Bitte schreiben Sie langsam.
Sie bekommen in zwei Wochen einen Brief.~You will receive a letter in two weeks.~Gut. Muss ich noch etwas tun?~Good. Do I have to do anything else?~Gut. Ich schreibe Ihnen vor zwei Wochen.~Gut. Der Brief ist zwei Wochen alt.`,
'a2-7':`Was machst du gern in deiner Freizeit?~What do you like doing in your free time?~Ich spiele gern Fußball und treffe Freunde.~I like playing football and meeting friends.~Ich arbeite von acht bis fünf.~Ich habe keine Farbe.
Hast du am Samstag schon etwas vor?~Do you have plans for Saturday?~Noch nicht. Warum fragst du?~Not yet. Why do you ask?~Ja, vor dem Haus.~Nein, am Samstag war schön.
Wir gehen an den See. Kommst du mit?~We're going to the lake. Are you coming?~Klar, ich bringe etwas zu essen mit!~Sure, I'll bring something to eat!~Klar, der See kommt mit!~Nein, ich bin gekommen.
Treffen wir uns um zwei?~Shall we meet at two?~Geht es auch etwas später?~Would a little later work too?~Geht er auch später?~Zwei ist eine Zahl.`,
'a2-8':`Ich möchte dich zu meinem Geburtstag einladen.~I would like to invite you to my birthday.~Oh, wie schön! Wann feierst du?~Oh, how lovely! When are you celebrating?~Oh, wie alt! Wo bin ich?~Ich lade dich aus.
Am Samstag um sieben bei mir.~On Saturday at seven at my place.~Ich komme gern! Was kann ich mitbringen?~I'd love to come! What can I bring?~Ich gehe gern weg!~Was hast du mir gebracht?
Vielleicht einen Salat.~Maybe a salad.~Mache ich! Kann mein Bruder auch kommen?~Will do! Can my brother come too?~Ich bin ein Salat!~Vielleicht regnet es gestern.
Natürlich, bring ihn mit!~Of course, bring him along!~Danke, wir freuen uns!~Thanks, we are looking forward to it!~Danke, er freut mir!~Alles Gute zur Hochzeit!`,
'b1-1':`Warum haben Sie sich bei uns beworben?~Why did you apply to us?~Weil mich die Arbeit mit Menschen interessiert.~Because I am interested in working with people.~Weil ich habe die Stelle gesehen.~Obwohl ich arbeiten möchte.
Was sind Ihre Stärken?~What are your strengths?~Ich bin zuverlässig und lerne schnell.~I am reliable and learn quickly.~Ich bin stark krank.~Meine Stärken sind bei Ihnen.
Und eine Schwäche?~And a weakness?~Manchmal bin ich etwas ungeduldig, aber ich arbeite daran.~I am sometimes a little impatient, but I am working on it.~Ich habe nie Fehler gemacht.~Ich arbeite schwach.
Haben Sie noch Fragen?~Do you have any questions?~Ja, wie sieht ein typischer Arbeitstag aus?~Yes, what does a typical working day look like?~Ja, wie viel Uhr sind Sie?~Nein, ich frage Ihnen.`,
'b1-2':`Ich finde, alle sollten weniger Fleisch essen.~I think everyone should eat less meat.~Da stimme ich dir zu.~I agree with you there.~Ich stimme dich.~Da bin ich deine Meinung.
Autos sollten in der Stadt verboten werden.~Cars should be banned in the city.~Das sehe ich anders. Manche brauchen ihr Auto.~I see that differently. Some people need their car.~Das sehe ich gut, danke.~Ich bin kein Auto.
Aber die Luft wäre besser.~But the air would be better.~Das stimmt zwar, aber es gibt auch andere Lösungen.~That is true, but there are other solutions too.~Das stimmt, obwohl aber.~Die Luft ist nicht meine.
Zum Beispiel?~For example?~Zum Beispiel könnten Busse billiger sein.~For example, buses could be cheaper.~Zum Beispiel ja.~Das Beispiel ist teuer gewesen.`,
'b1-3':`Hier Müller, guten Tag.~Müller speaking, hello.~Guten Tag, ich rufe wegen der Wohnung an. Ist sie noch frei?~Hello, I am calling about the flat. Is it still available?~Guten Tag, ich bin die Wohnung.~Hallo, haben Sie frei?
Ja, sie ist noch frei.~Yes, it is still available.~Könnte ich sie besichtigen?~Could I view it?~Könnte sie mich besuchen?~Dann bin ich auch frei.
Gern, am Mittwoch um fünf?~Gladly, Wednesday at five?~Das passt mir gut. Wie lautet die genaue Adresse?~That suits me. What is the exact address?~Das passt mich. Wie laut ist es?~Mittwoch gefällt mich.
Seestraße 12, dritter Stock.~Seestrasse 12, third floor.~Vielen Dank, bis Mittwoch!~Thank you, see you on Wednesday!~Danke, ich nehme den Stock.~Bis zwölf Straßen!`,
'b1-4':`Wie läuft die Ausbildung?~How is the training going?~Ganz gut, aber die Schule ist anstrengend.~Quite well, but school is demanding.~Ich laufe zur Schule gern gut.~Ganz gut, ich bin fertig geboren.
Was fällt dir schwer?~What do you find hard?~Vor allem die Fachbegriffe.~Above all the technical terms.~Der Stein fällt schwer.~Ich falle oft.
Wollen wir zusammen lernen?~Shall we study together?~Das wäre super! Hast du morgen Zeit?~That would be great! Do you have time tomorrow?~Das war super morgen!~Ich habe gelernt dich.
Ja, um vier in der Bibliothek.~Yes, at four in the library.~Perfekt, ich bringe meine Notizen mit.~Perfect, I'll bring my notes.~Perfekt, ich bringe die Bibliothek mit.~Ich war um vier Jahre dort.`,
'b1-5':`Entschuldigen Sie, die Musik ist sehr laut.~Excuse me, the music is very loud.~Oh, das tut mir leid. Ich mache sie leiser.~Oh, I am sorry. I'll turn it down.~Oh, das tut weh. Ich höre auf Sie.~Die Musik ist ein Lied.
Danke, das ist nett.~Thank you, that is kind.~Sagen Sie einfach Bescheid, wenn es stört.~Just let me know if it is a bother.~Sagen Sie einfach nichts Bescheid.~Ich bin auch ein Netz.
Übrigens, am Freitag ist Hausfest.~By the way, there is a house party on Friday.~Wie schön! Soll ich beim Aufbau helfen?~How nice! Shall I help set up?~Wie alt ist das Hausfest gebaut?~Ich bin fest im Haus.
Das wäre toll!~That would be great!~Gut, dann komme ich um vier.~Good, I'll come at four then.~Gut, dann kam ich um vier.~Toll ist ein Wort.`,
'b1-6':`Guten Tag, worum geht es?~Hello, what is it about?~Auf meiner Rechnung ist ein Fehler.~There is a mistake on my bill.~Es geht mir gut.~Ich gehe um die Bank.
Was stimmt denn nicht?~What is wrong with it?~Mir wurde ein Betrag doppelt berechnet.~I was charged an amount twice.~Ich stimme nicht zu zweit.~Mir wurde doppelt alt.
Ich prüfe das. Haben Sie die Kundennummer?~I'll check. Do you have the customer number?~Ja, einen Moment, bitte.~Yes, one moment, please.~Ja, ich bin die Nummer eins.~Nein, ich habe keinen Moment.
Sie haben recht. Wir überweisen das Geld zurück.~You are right. We will transfer the money back.~Vielen Dank. Wie lange dauert das?~Thank you. How long will that take?~Danke, ich habe rechts.~Wie lang ist das Geld?`,
'b1-7':`Du siehst müde aus.~You look tired.~Ja, ich schlafe in letzter Zeit schlecht.~Yes, I have been sleeping badly lately.~Ja, ich sehe aus dem Fenster.~Nein, ich bin Müde von Beruf.
Vielleicht solltest du abends kein Handy benutzen.~Maybe you should not use your phone in the evening.~Das könnte ich mal ausprobieren.~I could give that a try.~Das könnte mich mal anrufen.~Ich habe kein Abend.
Mir hilft auch ein Spaziergang.~A walk helps me too.~Gehen wir heute Abend zusammen?~Shall we go together this evening?~Hilft dir der Spaziergang mich?~Gingen wir morgen?
Gern, um acht vor dem Haus?~Gladly, at eight in front of the house?~Abgemacht!~Agreed!~Abgenommen!~Ausgemacht das Licht!`,
'b2-1':`Wir liegen hinter dem Zeitplan. Was schlagen Sie vor?~We are behind schedule. What do you suggest?~Wir könnten die Aufgaben neu verteilen.~We could redistribute the tasks.~Ich schlage Sie vor.~Wir liegen besser vorne.
Und wer übernimmt die Koordination?~And who will take over the coordination?~Das würde ich gern übernehmen.~I would be glad to take that on.~Das hat mich übernommen.~Die Koordination übernimmt sich.
Bis wann schaffen Sie das?~By when can you manage it?~Voraussichtlich bis Ende der Woche.~Probably by the end of the week.~Seit Ende der Woche.~Ich schaffe seit Jahren.
Gut, halten Sie mich auf dem Laufenden.~Good, keep me up to date.~Selbstverständlich, ich melde mich am Mittwoch.~Of course, I'll be in touch on Wednesday.~Natürlich, ich laufe mit Ihnen.~Gern, ich halte Sie fest.`,
'b2-2':`Sollte Bildung überall kostenlos sein?~Should education be free everywhere?~Grundsätzlich ja, denn alle verdienen die gleichen Chancen.~In principle yes, because everyone deserves the same chances.~Kostenlos ist sie teuer.~Ja, obwohl ich zustimme.
Und wer soll das bezahlen?~And who should pay for it?~Ein Teil könnte über Steuern finanziert werden.~Part of it could be financed through taxes.~Das soll bezahlt sein worden.~Ich habe schon bezahlt, danke.
Das ist nicht so einfach.~It is not that simple.~Da haben Sie recht, trotzdem lohnt es sich.~You are right, but it is still worth it.~Da haben Sie recht, trotzdem weil.~Dann ist es doppelt.
Worin sehen Sie den größten Vorteil?~Where do you see the biggest advantage?~Darin, dass mehr Menschen gefördert werden.~In the fact that more people are supported.~Darauf, weil es groß ist.~Ich sehe darin nichts mit Brille.`,
'b2-3':`Hast du den Artikel über das neue Gesetz gelesen?~Did you read the article about the new law?~Ja, aber ich bin nicht sicher, ob er stimmt.~Yes, but I am not sure whether it is right.~Ja, ich bin sicher ein Gesetz.~Nein, er hat mich gelesen.
Warum nicht?~Why not?~Es wird keine einzige Quelle genannt.~Not a single source is named.~Weil es wird keine Quelle.~Die Quelle ist trocken.
Dann sollten wir woanders nachsehen.~Then we should check elsewhere.~Genau, am besten auf der offiziellen Webseite.~Exactly, ideally on the official website.~Genau, am besten woanders gewesen.~Nein, ich sehe dich nach.
Gute Idee. Schickst du mir den Link?~Good idea. Will you send me the link?~Klar, ich schicke ihn dir gleich.~Sure, I'll send it to you right away.~Klar, ich schicke dich ihm.~Links oder rechts?`,
'b2-4':`Was tun Sie persönlich für die Umwelt?~What do you personally do for the environment?~Ich fahre möglichst oft mit dem Velo.~I cycle as often as possible.~Ich bin persönlich eine Umwelt.~Die Umwelt tut mir weh.
Bringt das überhaupt etwas?~Does that make any difference at all?~Allein wenig, aber gemeinsam sehr viel.~Little on my own, but a great deal together.~Es bringt mir Kaffee.~Überhaupt habe ich etwas gebracht.
Viele sagen, die Industrie sei schuld.~Many say industry is to blame.~Das mag sein, dennoch trägt jeder Verantwortung.~That may be, yet everyone bears responsibility.~Das mag ich, dennoch esse ich.~Die Industrie sagt viele.
Was müsste sich ändern?~What would have to change?~Der öffentliche Verkehr müsste ausgebaut werden.~Public transport would have to be expanded.~Ich müsste mich umziehen.~Der Verkehr hat sich geändert müssen.`,
'b2-5':`Technischer Dienst, wie kann ich helfen?~Technical support, how can I help?~Mein Computer lässt sich nicht mehr starten.~My computer won't start any more.~Mein Computer lässt mich nicht gern.~Ich starte morgen um acht.
Haben Sie ihn schon neu gestartet?~Have you restarted it yet?~Ja, mehrmals, leider ohne Erfolg.~Yes, several times, unfortunately without success.~Ja, er ist neu gekauft.~Nein, ich bin alt.
Erscheint eine Fehlermeldung?~Is there an error message?~Nein, der Bildschirm bleibt einfach schwarz.~No, the screen just stays black.~Ja, ich melde mich falsch.~Der Fehler bin ich.
Dann schicke ich Ihnen jemanden vorbei.~Then I'll send someone round.~Danke. Gehen dabei meine Daten verloren?~Thank you. Will my data be lost?~Danke. Haben Sie mich verloren?~Gehen Sie dabei vorbei an mir?`,
'c1-1':`Ihre These überzeugt mich nicht ganz.~Your thesis does not quite convince me.~Darf ich fragen, an welcher Stelle Sie zweifeln?~May I ask at which point you have doubts?~Dann zweifle ich Sie an.~Meine These überzeugt Ihnen.
Die Zahlen sind doch veraltet.~The figures are outdated, though.~Das ist ein berechtigter Einwand; der Trend bleibt jedoch derselbe.~That is a fair objection; the trend, however, remains the same.~Das ist eine alte Zahl von mir jedoch.~Die Zahlen sind eben jung.
Woraus schließen Sie das?~What do you conclude that from?~Aus drei unabhängigen Untersuchungen.~From three independent studies.~Ich schließe um sechs.~Woraus die Tür ist.
Dann bin ich auf Ihre Belege gespannt.~Then I am curious to see your evidence.~Ich lasse sie Ihnen gern zukommen.~I will gladly send it to you.~Ich lasse Sie gern kommen zu.~Die Belege sind auf dem Brot.`,
'c1-2':`Ihre Unterlagen sind leider unvollständig.~Unfortunately your documents are incomplete.~Welche Dokumente müsste ich noch nachreichen?~Which documents would I still have to submit?~Welche Dokumente fehlt mich?~Dann bin ich vollständig.
Der Arbeitsvertrag fehlt.~The employment contract is missing.~Den sende ich Ihnen umgehend zu.~I will send it to you immediately.~Der sende ich Ihnen um den Gang.~Ich vertrage die Arbeit nicht.
Beachten Sie bitte die Frist.~Please note the deadline.~Ließe sich die Frist um eine Woche verlängern?~Could the deadline be extended by a week?~Lässt die Frist mich eine Woche lang?~Die Frist ist mir zu kurz geschnitten.
In begründeten Fällen, ja.~In justified cases, yes.~Dann stelle ich dazu einen schriftlichen Antrag.~Then I will submit a written request.~Dann stelle ich mich auf den Antrag.~Ich falle gründlich.`,
'c1-3':`Wie aussagekräftig sind Ihre Ergebnisse?~How meaningful are your results?~Angesichts der kleinen Stichprobe nur bedingt.~Given the small sample, only to a limited extent.~Sie haben viel Kraft im Arm.~Angesichts klein sind sie aus.
Warum haben Sie nicht mehr Personen befragt?~Why did you not survey more people?~Dafür fehlten uns die finanziellen Mittel.~We lacked the funding for that.~Weil Personen haben nicht gefragt.~Dafür fehlten wir den Mitteln.
Planen Sie eine weitere Untersuchung?~Are you planning another study?~Ja, sofern die Förderung bewilligt wird.~Yes, provided the funding is approved.~Ja, sofort der Förderung.~Ja, ich lasse mich untersuchen.
Was erhoffen Sie sich davon?~What do you hope to gain from it?~Eine Bestätigung unserer ersten Erkenntnisse.~Confirmation of our initial findings.~Ich hoffe auf Sie davon.~Dass davon nichts erhofft.`,
'c1-4':`Ihr Preis liegt über unserem Budget.~Your price is above our budget.~Bei einer größeren Menge kämen wir Ihnen entgegen.~For a larger quantity we could meet you halfway.~Dann legen Sie den Preis unter den Tisch.~Unser Budget liegt im Schrank.
Um wie viel Prozent?~By how much per cent?~Denkbar wäre ein Rabatt von fünf Prozent.~A discount of five per cent would be conceivable.~Ich denke fünf Personen.~Um fünf Uhr Prozent.
Wir hatten eher an acht gedacht.~We were thinking more of eight.~Einigen wir uns doch auf sechs.~Let us agree on six.~Wir einigen uns an acht vorbei gedacht.~Acht war ich auch.
Einverstanden. Schicken Sie uns ein Angebot.~Agreed. Send us an offer.~Sie erhalten es bis morgen Mittag.~You will have it by noon tomorrow.~Sie halten es morgen mittags fest.~Ich biete mich Ihnen an.`,
'c2-1':`Er redet seit zehn Minuten und sagt nichts.~He has been talking for ten minutes and saying nothing.~Stimmt, er redet um den heißen Brei herum.~True, he is beating about the bush.~Stimmt, er hat den Nagel getroffen.~Stimmt, ihm drückt der Daumen.
Morgen habe ich die Prüfung.~I have the exam tomorrow.~Ich drücke dir die Daumen!~I'll keep my fingers crossed for you!~Ich stehe dir auf dem Schlauch!~Ich schiebe dich auf die Bank!
Ich habe seinen Chef mit dem Hausmeister verwechselt.~I mistook his boss for the caretaker.~Da bist du ja schön ins Fettnäpfchen getreten.~You really put your foot in it there.~Da hast du das A und O getreten.~Da warst du unter vier Augen.
Die Steuererklärung mache ich nächsten Monat.~I'll do my tax return next month.~Schieb es nicht wieder auf die lange Bank!~Don't put it off again!~Rede nicht um den Monat herum!~Triff den Brei auf den Kopf!`,
'c2-2':`Er sagt, er habe den Vertrag nie gesehen.~He says he never saw the contract.~Er will ihn nie gesehen haben? Das glaube ich kaum.~He claims never to have seen it? I hardly believe that.~Er soll ihn sehen? Das glaube ich mir.~Er muss ihn nie sehen dürfen.
Die Lösung ist angeblich ganz einfach.~The solution is allegedly quite simple.~Angeblich, ja. In der Praxis sieht es anders aus.~Allegedly, yes. In practice it looks different.~Angeblich bin ich einfach.~Ja, angeberisch einfach.
Kannst du meine Entscheidung verstehen?~Can you understand my decision?~Ich kann sie nachvollziehen, teile sie aber nicht.~I can follow it, but I don't share it.~Ich kann sie nachziehen und teilen.~Ich vollziehe sie nach dir.
Geben Sie zu, dass es ein Fehler war?~Do you admit it was a mistake?~Ich räume ein, dass wir zu spät reagiert haben.~I concede that we reacted too late.~Ich räume auf, dass wir spät sind.~Ich gebe zu Ihnen.`,
'c2-3':`Ich habe es schon fünfmal versucht!~I have already tried five times!~Übung macht den Meister. Bleib dran!~Practice makes perfect. Keep at it!~Der Apfel fällt nicht weit.~Morgenstund hat fünf Gold.
Mein Sohn ist genauso stur wie ich.~My son is just as stubborn as I am.~Der Apfel fällt eben nicht weit vom Stamm.~The apple doesn't fall far from the tree.~Aller Anfang ist stur.~Wer A sagt, ist dein Sohn.
Am ersten Tag habe ich gar nichts verstanden.~On the first day I understood nothing at all.~Aller Anfang ist schwer.~Every beginning is hard.~Ende gut, alles schwer.~Übung macht den ersten Tag.
Ich habe zugesagt, aber jetzt will ich nicht mehr.~I agreed, but now I don't want to any more.~Wer A sagt, muss auch B sagen.~You started it, now you have to see it through.~Wer A sagt, darf gehen.~Morgenstund sagt B.`,
'c2-4':`Ihre Argumentation hat eine Lücke.~There is a gap in your argument.~Darauf komme ich gleich zu sprechen.~I will come to that in a moment.~Ich spreche gleich in die Lücke.~Darauf bin ich gekommen zu Fuß.
Ist das nicht reine Theorie?~Isn't that pure theory?~Lassen Sie es mich an einem Beispiel verdeutlichen.~Let me illustrate it with an example.~Lassen Sie mich an einem Beispiel.~Rein ist sie, aber deutlich raus.
Ihre Gegner sehen das völlig anders.~Your opponents see it quite differently.~So nachvollziehbar der Einwand ist, er greift zu kurz.~Understandable as the objection is, it falls short.~So kurz meine Gegner sind, sie greifen.~Meine Gegner sehen anders aus.
Was möchten Sie dem Publikum mitgeben?~What would you like to leave the audience with?~Dass Zuhören der Anfang jeder Verständigung ist.~That listening is where all understanding begins.~Bitte je ein Butterbrot zuhören.~Dass das Publikum mitgibt.`,
'ch-1':`Grüezi!~Hello!~Grüezi mitenand!~Hello everyone!~Uf Widerluege!~En Guete!
Wie gaht's Ihne?~How are you?~Danke, guet. Und Ihne?~Fine, thanks. And you?~Danke, ich gang.~Ich heisse Guet.
Sind Sie vo da?~Are you from here?~Nei, ich chume us Eritrea.~No, I come from Eritrea.~Ja, ich bin en Tram.~Nei, ich gang hei.
Schöne Tag no!~Have a nice day!~Merci, glichfalls!~Thanks, same to you!~Exgüsi, nei!~Guete Morge, tschüss!`,
'ch-2':`Was dörf's sii?~What can I get you?~Ich hätt gern es Gipfeli.~I would like a croissant.~Ich bin es Gipfeli.~Es isch Mittag.
Suscht no öppis?~Anything else?~Ja, no en Kafi, bitte.~Yes, a coffee too, please.~Nei, no nöd gester.~Ja, ich ha gsuecht.
Das macht sibe Franke.~That is seven francs.~Da, bitte schön.~Here you are.~Sibe Uhr isch guet.~Ich mach's sälber.
En Guete!~Enjoy your meal!~Merci vilmal!~Thank you very much!~Uf d Post!~Grüezi, Hunger!`,
'ch-3':`Exgüsi, isch da no frei?~Excuse me, is this seat free?~Ja klar, sitzed Sie ab.~Yes of course, have a seat.~Nei, ich bin nöd frei ha.~Ja, s Tram isch blau.
Fahrt das Tram an Bahnhof?~Does this tram go to the station?~Ja, na drei Statione.~Yes, three more stops.~Ja, drei Franke lang.~Nei, de Bahnhof fahrt.
Wo chan ich es Billett chaufe?~Where can I buy a ticket?~Det bim Automat.~Over there at the machine.~Bim Coiffeur, hüt.~Es Billett isch chli.
Merci für d Hilf!~Thanks for the help!~Gern gscheh!~You're welcome!~Gern ggässe!~Bitte nöd hälfe!`,
'ch-4':`Schaffsch hüt?~Are you working today?~Nei, hüt han ich frei.~No, I am off today.~Ja, geschter gang ich.~Nei, ich lueg guet uus.
Chunsch mit go poschte?~Are you coming shopping?~Ja, ich bruuche au öppis.~Yes, I need something too.~Ja, d Poscht isch zue gsi.~Nei, ich bin poschtet.
Häsch mich verstande?~Did you understand me?~Nöd ganz. Chasch es nomal säge?~Not quite. Can you say it again?~Ja, ich stahn da.~Nöd, ich bin ganz.
Klar, ich red langsamer.~Sure, I'll speak more slowly.~Merci, das hilft mir.~Thanks, that helps me.~Merci, ich red dich.~Langsam isch er choo.`
};
