/* Winbaga Lingo course content.
   Words:     German|English|Tigrinya|Amharic
   Sentences: German with *gap*~wrong options~English~Tigrinya~Amharic  (Tigrinya/Amharic may be missing: the app then shows English) */
const COURSES = [
{ id:'a1', name:'A1', title:{en:'First steps',ti:'መጀመርታ',am:'መጀመሪያ'}, units:[
{ id:'a1-1', t:'HALLO', sub:{en:'Greetings',ti:'ሰላምታ',am:'ሰላምታ'}, w:`Hallo|hello|ሰላም|ሰላም
Guten Morgen|good morning|ደሓንዶ ሓዲርካ|እንደምን አደርክ
Guten Abend|good evening|ደሓንዶ ኣምሲኻ|እንደምን አመሸህ
Tschüss|bye|ቻው|ቻው
danke|thank you|የቐንየለይ|አመሰግናለሁ
bitte|please|በጃኻ|እባክህ
ja|yes|እወ|አዎ
nein|no|ኣይኮነን|አይደለም`, s:`Guten *Morgen*, Frau Keller!~Nacht,Tschüss~Good morning, Ms Keller!~ደሓንዶ ሓዲርክን ወይዘሮ ከለር!~እንደምን አደሩ ወይዘሮ ከለር!
Wie *geht* es dir?~gehst,gehen~How are you?~ከመይ ኣለኻ?~እንዴት ነህ?
Mir geht *es* gut.~er,ich~I am well.~ጽቡቕ ኣለኹ።~ደህና ነኝ።
Ich *heiße* Sara.~heißt,heißen~My name is Sara.~ስመይ ሳራ እዩ።~ስሜ ሳራ ነው።
Wie *heißt* du?~heiße,heißen~What is your name?~ስምካ መን እዩ?~ስምህ ማን ነው?` },
{ id:'a1-2', t:'ICH BIN', sub:{en:'About me',ti:'ብዛዕባይ',am:'ስለ እኔ'}, w:`der Name|name|ስም|ስም
das Land|country|ሃገር|አገር
die Sprache|language|ቋንቋ|ቋንቋ
die Stadt|city|ከተማ|ከተማ
der Mann|man|ሰብኣይ|ወንድ
die Frau|woman|ሰበይቲ|ሴት
das Kind|child|ቆልዓ|ልጅ
der Freund|friend|ዓርኪ|ጓደኛ`, s:`Ich *bin* neu hier.~bist,ist~I am new here.~ኣብዚ ሓድሽ እየ።~እዚህ አዲስ ነኝ።
Ich *komme* aus Eritrea.~kommt,kommst~I come from Eritrea.~ካብ ኤርትራ እየ።~ከኤርትራ ነኝ።
Ich *wohne* in Zürich.~wohnt,wohnen~I live in Zurich.~ኣብ ዙሪክ እነብር።~ዙሪክ እኖራለሁ።
Sie *spricht* Tigrinya und Deutsch.~sprechen,spreche~She speaks Tigrinya and German.~ንሳ ትግርኛን ጀርመንን ትዛረብ።~እሷ ትግርኛና ጀርመንኛ ትናገራለች።
Woher *kommst* du?~komme,kommt~Where do you come from?~ካበይ ኢኻ?~ከየት ነህ?` },
{ id:'a1-3', t:'FAMILIE', sub:{en:'Family',ti:'ስድራቤት',am:'ቤተሰብ'}, w:`die Mutter|mother|ኣደ|እናት
der Vater|father|ኣቦ|አባት
der Bruder|brother|ሓው|ወንድም
die Schwester|sister|ሓፍቲ|እህት
der Sohn|son|ወዲ|ወንድ ልጅ
die Tochter|daughter|ጓል|ሴት ልጅ
die Großmutter|grandmother|ዓባይ|ሴት አያት
der Großvater|grandfather|ኣቦሓጎ|ወንድ አያት`, s:`Das ist *meine* Mutter.~mein,meinen~This is my mother.~እዚኣ ኣደይ እያ።~ይህች እናቴ ናት።
Ich habe *einen* Bruder.~ein,eine~I have a brother.~ሓደ ሓው ኣለኒ።~አንድ ወንድም አለኝ።
Meine Schwester *ist* zehn Jahre alt.~hat,bin~My sister is ten years old.~ሓፍተይ ጓል ዓሰርተ ዓመት እያ።~እህቴ አሥር ዓመቷ ነው።
Wir *haben* zwei Kinder.~hat,habt~We have two children.~ክልተ ቆልዑ ኣለዉና።~ሁለት ልጆች አሉን።
Wie *alt* ist dein Vater?~viel,lange~How old is your father?~ኣቦኻ ክንደይ ዓመቱ እዩ?~የአባትህ ዕድሜ ስንት ነው?` },
{ id:'a1-4', t:'ZEIT', sub:{en:'Numbers and time',ti:'ቁጽርን ግዜን',am:'ቁጥርና ጊዜ'}, w:`der Tag|day|መዓልቲ|ቀን
die Woche|week|ሰሙን|ሳምንት
der Monat|month|ወርሒ|ወር
das Jahr|year|ዓመት|ዓመት
die Uhr|clock|ሰዓት|ሰዓት
heute|today|ሎሚ|ዛሬ
morgen|tomorrow|ጽባሕ|ነገ
gestern|yesterday|ትማሊ|ትናንት`, s:`Wie *spät* ist es?~alt,viel~What time is it?~ሰዓት ክንደይ ኣሎ?~ስንት ሰዓት ነው?
Der Kurs beginnt *um* neun Uhr.~am,im~The course begins at nine o'clock.~ትምህርቲ ሰዓት ትሽዓተ ይጅምር።~ትምህርቱ በዘጠኝ ሰዓት ይጀምራል።
*Am* Montag habe ich Zeit.~Im,Um~On Monday I have time.~ሰኑይ ግዜ ኣለኒ።~ሰኞ ጊዜ አለኝ።
*Im* Sommer ist es warm.~Am,Um~In summer it is warm.~ኣብ ሓጋይ ምዉቕ እዩ።~በበጋ ሞቃት ነው።
Heute *ist* Freitag.~hat,sind~Today is Friday.~ሎሚ ዓርቢ እዩ።~ዛሬ ዓርብ ነው።` },
{ id:'a1-5', t:'ESSEN', sub:{en:'Food and drink',ti:'መግብን መስተን',am:'ምግብና መጠጥ'}, w:`das Brot|bread|ባኒ|ዳቦ
das Wasser|water|ማይ|ውሃ
der Kaffee|coffee|ቡን|ቡና
die Milch|milk|ጸባ|ወተት
das Fleisch|meat|ስጋ|ሥጋ
das Gemüse|vegetables|ኣሕምልቲ|አትክልት
der Apfel|apple|ቱፋሕ|ፖም
das Ei|egg|እንቋቑሖ|እንቁላል`, s:`Ich *trinke* einen Kaffee.~trinkt,trinkst~I am drinking a coffee.~ቡን እሰቲ ኣለኹ።~ቡና እየጠጣሁ ነው።
Ich möchte *ein* Wasser, bitte.~eine,einen~I would like a water, please.~ማይ ምደለኹ በጃኻ።~ውሃ እፈልጋለሁ እባክህ።
Er *isst* kein Fleisch.~esse,essen~He does not eat meat.~ንሱ ስጋ ኣይበልዕን እዩ።~እሱ ሥጋ አይበላም።
Das Brot *kostet* drei Franken.~kosten,koste~The bread costs three francs.~እቲ ባኒ ሰለስተ ፍራንክ ዋጋኡ።~ዳቦው ሦስት ፍራንክ ነው።
Ich habe *Hunger*.~hungrig,Essen~I am hungry.~ጠምየ ኣለኹ።~ርቦኛል።` },
{ id:'a1-6', t:'WOHNEN', sub:{en:'At home',ti:'ኣብ ገዛ',am:'በቤት ውስጥ'}, w:`das Haus|house|ገዛ|ቤት
das Zimmer|room|ክፍሊ|ክፍል
die Küche|kitchen|ክሽነ|ወጥ ቤት
das Bett|bed|ዓራት|አልጋ
der Tisch|table|ጣውላ|ጠረጴዛ
der Stuhl|chair|መንበር|ወንበር
die Tür|door|ማዕጾ|በር
das Fenster|window|መስኮት|መስኮት`, s:`Die Wohnung *hat* drei Zimmer.~haben,habe~The flat has three rooms.~እቲ ኣፓርታማ ሰለስተ ክፍሊ ኣለዎ።~አፓርታማው ሦስት ክፍሎች አሉት።
*Der* Tisch ist groß.~Die,Das~The table is big.~እቲ ጣውላ ዓቢ እዩ።~ጠረጴዛው ትልቅ ነው።
Die Küche ist *klein*, aber schön.~kleine,kleinen~The kitchen is small but nice.~እቲ ክሽነ ንእሽቶ እዩ ግን ጽቡቕ እዩ።~ወጥ ቤቱ ትንሽ ነው ግን ቆንጆ ነው።
Das Fenster ist *offen*.~öffnen,öffnet~The window is open.~እቲ መስኮት ክፉት እዩ።~መስኮቱ ክፍት ነው።
Ich brauche *einen* Stuhl.~ein,eine~I need a chair.~መንበር የድልየኒ።~ወንበር ያስፈልገኛል።` },
{ id:'a1-7', t:'STADT', sub:{en:'In town',ti:'ኣብ ከተማ',am:'በከተማ'}, w:`die Straße|street|ጎደና|መንገድ
der Bahnhof|train station|መደበር ባቡር|ባቡር ጣቢያ
der Bus|bus|ኣውቶቡስ|አውቶቡስ
die Schule|school|ቤት ትምህርቲ|ትምህርት ቤት
das Krankenhaus|hospital|ሆስፒታል|ሆስፒታል
die Kirche|church|ቤተ ክርስትያን|ቤተ ክርስቲያን
links|left|ጸጋም|ግራ
rechts|right|የማን|ቀኝ`, s:`Wo *ist* der Bahnhof?~sind,bist~Where is the train station?~እቲ መደበር ባቡር ኣበይ ኣሎ?~ባቡር ጣቢያው የት ነው?
Gehen Sie *geradeaus* und dann links.~hinten,gestern~Go straight ahead and then left.~ቀጥታ ኪዱ ድሕሪኡ ንጸጋም።~ቀጥታ ይሂዱ ከዚያ ወደ ግራ።
Ich fahre *mit* dem Bus.~auf,aus~I go by bus.~ብኣውቶቡስ እኸይድ።~በአውቶቡስ እሄዳለሁ።
Die Schule ist nicht *weit*.~breit,viel~The school is not far.~እታ ቤት ትምህርቲ ርሕቕቲ ኣይኮነትን።~ትምህርት ቤቱ ሩቅ አይደለም።
Ich gehe *zur* Schule.~zum,nach~I go to school.~ናብ ቤት ትምህርቲ እኸይድ።~ወደ ትምህርት ቤት እሄዳለሁ።` },
{ id:'a1-8', t:'ALLTAG', sub:{en:'Everyday life',ti:'መዓልታዊ ህይወት',am:'የዕለት ተዕለት ሕይወት'}, w:`arbeiten|to work|ምስራሕ|መሥራት
schlafen|to sleep|ምድቃስ|መተኛት
lernen|to learn|ምምሃር|መማር
kochen|to cook|ምኽሻን|ማብሰል
kaufen|to buy|ምዕዳግ|መግዛት
lesen|to read|ምንባብ|ማንበብ
schreiben|to write|ምጽሓፍ|መጻፍ
spielen|to play|ምጽዋት|መጫወት`, s:`Ich *stehe* um sechs Uhr auf.~steht,stehen~I get up at six o'clock.~ሰዓት ሽዱሽተ እትንስእ።~በስድስት ሰዓት እነሳለሁ።
Er *arbeitet* am Samstag nicht.~arbeite,arbeiten~He does not work on Saturday.~ንሱ ቀዳም ኣይሰርሕን እዩ።~እሱ ቅዳሜ አይሠራም።
Wir *kochen* heute Abend zusammen.~kocht,koche~We are cooking together this evening.~ሎሚ ምሸት ብሓባር ክንከሽን ኢና።~ዛሬ ማታ አብረን እናበስላለን።
Ich kann *gut* schwimmen.~gute,guter~I can swim well.~ጽቡቕ ገይረ ክሕምብስ ይኽእል እየ።~በደንብ መዋኘት እችላለሁ።
Ich *lerne* jeden Tag Deutsch.~lernt,lernst~I learn German every day.~መዓልታዊ ጀርመን እመሃር።~በየቀኑ ጀርመንኛ እማራለሁ።` } ]},

{ id:'a2', name:'A2', title:{en:'Daily life',ti:'ናብራ መዓልታዊ',am:'የዕለት ኑሮ'}, units:[
{ id:'a2-1', t:'BEIM ARZT', sub:{en:'Health',ti:'ጥዕና',am:'ጤና'}, w:`der Kopf|head|ርእሲ|ራስ
der Bauch|belly|ከብዲ|ሆድ
der Zahn|tooth|ስኒ|ጥርስ
die Hand|hand|ኢድ|እጅ
der Schmerz|pain|ቃንዛ|ህመም
das Fieber|fever|ረስኒ|ትኩሳት
das Medikament|medicine|መድሃኒት|መድኃኒት
gesund|healthy|ጥዑይ|ጤናማ`, s:`Mein Kopf *tut* weh.~tun,macht~My head hurts.~ርእሰይ የሕምመኒ ኣሎ።~ራሴን ያመኛል።
Ich *habe* seit gestern Fieber.~bin,werde~I have had a fever since yesterday.~ካብ ትማሊ ጀሚሩ ረስኒ ኣለኒ።~ከትናንት ጀምሮ ትኩሳት አለኝ።
Ich brauche einen *Termin*.~Zeit,Uhr~I need an appointment.~ቆጸራ የድልየኒ።~ቀጠሮ ያስፈልገኛል።
Sie *müssen* im Bett bleiben.~muss,musst~You must stay in bed.~ኣብ ዓራት ክትጸንሑ ኣለኩም።~አልጋ ላይ መቆየት አለብዎት።
Gute *Besserung*!~besser,beste~Get well soon!~ምሕረት ይውረደልካ!~እግዚአብሔር ይማርህ!` },
{ id:'a2-2', t:'EINKAUFEN', sub:{en:'Shopping',ti:'ዕዳጋ',am:'ግብይት'}, w:`das Geschäft|shop|ድኳን|ሱቅ
der Preis|price|ዋጋ|ዋጋ
das Geld|money|ገንዘብ|ገንዘብ
das Hemd|shirt|ካምቻ|ሸሚዝ
der Schuh|shoe|ሳእኒ|ጫማ
teuer|expensive|ክቡር|ውድ
billig|cheap|ሕሳር|ርካሽ
bezahlen|to pay|ምኽፋል|መክፈል`, s:`Das Hemd *gefällt* mir.~gefalle,gefallen~I like the shirt.~እቲ ካምቻ ፈትየዮ።~ሸሚዙን ወድጄዋለሁ።
Diese Schuhe *sind* zu klein.~ist,seid~These shoes are too small.~እዞም ኣሳእን ኣዝዮም ኣናእሽቱ እዮም።~እነዚህ ጫማዎች በጣም ትንሽ ናቸው።
Kann ich *mit* Karte bezahlen?~bei,von~Can I pay by card?~ብካርድ ክኸፍል ይኽእል ዶ?~በካርድ መክፈል እችላለሁ?
Der Mantel ist billiger *als* die Jacke.~wie,dass~The coat is cheaper than the jacket.~እቲ ካፖት ካብቲ ጃኬት ይሓስር።~ካፖርቱ ከጃኬቱ ይረክሳል።
Haben Sie das eine Nummer *größer*?~groß,am größten~Do you have it one size bigger?~ብሓደ ቁጽሪ ዝዓበየ ኣለኩም ዶ?~በአንድ ቁጥር የሚበልጥ አለዎት?` },
{ id:'a2-3', t:'ARBEIT', sub:{en:'Work',ti:'ስራሕ',am:'ሥራ'}, w:`der Beruf|profession|ሞያ|ሙያ
die Firma|company|ኩባንያ|ድርጅት
der Chef|boss|ሓላፊ|አለቃ
der Kollege|colleague|መሳርሕቲ|የሥራ ባልደረባ
die Pause|break|ዕረፍቲ|እረፍት
das Gehalt|salary|ደሞዝ|ደመወዝ
pünktlich|punctual|ኣብ ሰዓቱ|በሰዓቱ
müde|tired|ድኹም|የደከመ`, s:`Ich arbeite *als* Köchin.~wie,für~I work as a cook.~ከም ከሻኒት እሰርሕ።~እንደ ምግብ አብሳይ እሠራለሁ።
Er *hat* gestern lange gearbeitet.~ist,wird~He worked for a long time yesterday.~ንሱ ትማሊ ንነዊሕ ሰሪሑ።~እሱ ትናንት ለረጅም ጊዜ ሠራ።
Wann *fängt* die Arbeit an?~fangen,fange~When does work start?~ስራሕ መዓስ ይጅምር?~ሥራ መቼ ይጀምራል?
Ich kann heute nicht kommen, *weil* ich krank bin.~denn,dass~I cannot come today because I am ill.~ስለ ዝሓመምኩ ሎሚ ክመጽእ ኣይክእልን እየ።~ስለታመምኩ ዛሬ መምጣት አልችልም።
Die Arbeit macht *mir* Spaß.~mich,ich~I enjoy the work.~እቲ ስራሕ የሐጉሰኒ።~ሥራው ያስደስተኛል።` },
{ id:'a2-4', t:'UNTERWEGS', sub:{en:'Travel',ti:'ጉዕዞ',am:'ጉዞ'}, w:`der Zug|train|ባቡር|ባቡር
das Flugzeug|aeroplane|ነፋሪት|አውሮፕላን
die Fahrkarte|ticket|ቲኬት|ትኬት
der Koffer|suitcase|ባልጃ|ሻንጣ
die Reise|journey|ጉዕዞ|ጉዞ
das Meer|sea|ባሕሪ|ባሕር
der Berg|mountain|እምባ|ተራራ
schnell|fast|ቅልጡፍ|ፈጣን`, s:`Der Zug *fährt* um acht Uhr ab.~fahren,fahrt~The train leaves at eight o'clock.~እቲ ባቡር ሰዓት ሸሞንተ ይብገስ።~ባቡሩ በስምንት ሰዓት ይነሳል።
Wir *sind* nach Asmara geflogen.~haben,werden~We flew to Asmara.~ናብ ኣስመራ ነፊርና።~ወደ አስመራ በረርን።
Ich möchte *ans* Meer fahren.~am,im~I would like to go to the sea.~ናብ ባሕሪ ክኸይድ ምደለኹ።~ወደ ባሕር መሄድ እፈልጋለሁ።
Muss ich in Bern *umsteigen*?~umgestiegen,steige um~Do I have to change in Bern?~ኣብ በርን ክቕይር ኣለኒ ዶ?~በርን ላይ መቀየር አለብኝ?
Der Zug hat zehn Minuten *Verspätung*.~spät,später~The train is ten minutes late.~እቲ ባቡር ዓሰርተ ደቒቕ ደንጉዩ።~ባቡሩ አሥር ደቂቃ ዘግይቷል።` },
{ id:'a2-5', t:'FRÜHER', sub:{en:'Talking about the past',ti:'ብዛዕባ ሕሉፍ',am:'ስላለፈው'}, w:`die Kindheit|childhood|ቁልዕነት|ልጅነት
die Hochzeit|wedding|መርዓ|ሠርግ
der Geburtstag|birthday|ዕለተ ልደት|ልደት
das Fest|celebration|በዓል|በዓል
früher|in the past|ቀደም|ድሮ
geboren|born|ዝተወልደ|የተወለደ
glücklich|happy|ሕጉስ|ደስተኛ
traurig|sad|ሕዙን|ያዘነ`, s:`Ich *bin* in Keren geboren.~habe,war~I was born in Keren.~ኣብ ከረን ተወሊደ።~ከረን ውስጥ ተወለድኩ።
Als Kind *war* ich oft am Meer.~bin,hatte~As a child I was often by the sea.~ቆልዓ ከለኹ ብዙሕ ግዜ ኣብ ባሕሪ ነይረ።~ልጅ ሳለሁ ብዙ ጊዜ ባሕር ዳር ነበርኩ።
Wir *hatten* ein großes Haus.~waren,haben~We had a big house.~ዓቢ ገዛ ነይሩና።~ትልቅ ቤት ነበረን።
Sie *hat* einen Brief geschrieben.~ist,wird~She has written a letter.~ንሳ ደብዳበ ጽሒፋ።~እሷ ደብዳቤ ጽፋለች።
*Als* ich zehn war, sind wir umgezogen.~Wenn,Wann~When I was ten, we moved house.~ወዲ ዓሰርተ ዓመት ከለኹ ገዛ ቀይርና።~አሥር ዓመቴ ሳለ ቤት ቀየርን።` },
{ id:'a2-6', t:'AUF DEM AMT', sub:{en:'Offices and forms',ti:'ቤት ጽሕፈት',am:'መሥሪያ ቤት'}, w:`das Formular|form|ቅጥዒ|ቅጽ
die Unterschrift|signature|ፌርማ|ፊርማ
der Ausweis|ID card|መንነት ወረቐት|መታወቂያ
die Adresse|address|ኣድራሻ|አድራሻ
der Brief|letter|ደብዳበ|ደብዳቤ
die Versicherung|insurance|መድሕን|ኢንሹራንስ
ausfüllen|to fill in|ምምላእ|መሙላት
wichtig|important|ኣገዳሲ|አስፈላጊ`, s:`Bitte füllen Sie das Formular *aus*.~an,ein~Please fill in the form.~በጃኹም ነቲ ቅጥዒ ምልእዎ።~እባክዎ ቅጹን ይሙሉ።
Könnten Sie das bitte *wiederholen*?~wiederholt,wiederholen Sie~Could you repeat that, please?~በጃኹም ክትደግምዎ ትኽእሉ ዶ?~እባክዎ ሊደግሙት ይችላሉ?
Ich warte *auf* einen Brief.~für,an~I am waiting for a letter.~ደብዳበ እጽበ ኣለኹ።~ደብዳቤ እየጠበቅኩ ነው።
Hier *fehlt* Ihre Unterschrift.~fehlen,fehlst~Your signature is missing here.~ኣብዚ ፌርማኹም ጎዲሉ ኣሎ።~እዚህ ፊርማዎ ይጎድላል።
Ich habe eine Frage *zu* diesem Brief.~auf,bei~I have a question about this letter.~ብዛዕባ እዚ ደብዳበ ሕቶ ኣለኒ።~ስለዚህ ደብዳቤ ጥያቄ አለኝ።` } ]},

{ id:'b1', name:'B1', title:{en:'Standing on your own',ti:'ርእስኻ ምኽኣል',am:'ራስን መቻል'}, units:[
{ id:'b1-1', t:'BEWERBUNG', sub:{en:'Applying for a job',ti:'ምልከታ ስራሕ',am:'የሥራ ማመልከቻ'}, w:`die Bewerbung|job application|ምልከታ|ማመልከቻ
der Lebenslauf|CV|ታሪኽ ህይወት|የሕይወት ታሪክ
die Erfahrung|experience|ተመክሮ|ልምድ
die Stelle|position|ቦታ ስራሕ|የሥራ ቦታ
der Vertrag|contract|ውዕል|ውል
die Fähigkeit|skill|ክእለት|ችሎታ
zuverlässig|reliable|እሙን|ታማኝ
sich bewerben|to apply|ምምልካት|ማመልከት`, s:`Ich bewerbe mich *um* die Stelle.~für,zu~I am applying for the position.
Ich habe fünf Jahre *Erfahrung* in der Pflege.~Vertrag,Bewerbung~I have five years of experience in care work.
Ich würde *gern* in Ihrem Team arbeiten.~lieb,gut~I would like to work in your team.
Können Sie mir sagen, wann die Stelle frei *ist*?~sein,sind~Can you tell me when the position is available?
Ich freue mich *auf* Ihre Antwort.~für,an~I look forward to your answer.` },
{ id:'b1-2', t:'MEINUNG', sub:{en:'Giving your opinion',ti:'ርእይቶ ምሃብ',am:'አስተያየት መስጠት'}, w:`die Meinung|opinion|ርእይቶ|አስተያየት
der Grund|reason|ምኽንያት|ምክንያት
der Vorteil|advantage|ረብሓ|ጥቅም
der Nachteil|disadvantage|ጉድኣት|ጉዳት
das Beispiel|example|ኣብነት|ምሳሌ
glauben|to believe|ምእማን|ማመን
zustimmen|to agree|ምስምማዕ|መስማማት
trotzdem|nevertheless|ምስናይዚ|ቢሆንም`, s:`Meiner Meinung *nach* ist das falsch.~zu,von~In my opinion that is wrong.
Ich glaube, *dass* er recht hat.~das,ob~I believe that he is right.
Es regnet. *Trotzdem* gehen wir spazieren.~Deshalb,Obwohl~It is raining. We are going for a walk anyway.
*Obwohl* es teuer ist, kaufe ich es.~Weil,Trotzdem~Although it is expensive, I am buying it.
Da bin ich anderer *Meinung*.~Grund,Beispiel~I have a different opinion on that.` },
{ id:'b1-3', t:'WOHNUNGSSUCHE', sub:{en:'Finding a flat',ti:'ምድላይ ገዛ',am:'ቤት ፍለጋ'}, w:`die Miete|rent|ክራይ|ኪራይ
der Vermieter|landlord|ኣካራዪ|አከራይ
der Mieter|tenant|ተኻራዪ|ተከራይ
die Kaution|deposit|ትሕጃ|ማስያዣ
der Nachbar|neighbour|ጎረቤት|ጎረቤት
die Heizung|heating|መሙቒ|ማሞቂያ
umziehen|to move house|ገዛ ምቕያር|ቤት መቀየር
ruhig|quiet|ህዱእ|ጸጥ ያለ`, s:`Die Wohnung, *die* wir suchen, soll ruhig sein.~der,das~The flat we are looking for should be quiet.
Wie *hoch* ist die Miete?~groß,viel~How high is the rent?
Ist die Heizung in der Miete *inbegriffen*?~begriffen,eingegriffen~Is heating included in the rent?
Die Heizung *wird* morgen repariert.~hat,wurde~The heating will be repaired tomorrow.
Wir *ziehen* nächsten Monat um.~zieht,gezogen~We are moving next month.` },
{ id:'b1-4', t:'AUSBILDUNG', sub:{en:'Training and school',ti:'ስልጠናን ትምህርትን',am:'ሥልጠናና ትምህርት'}, w:`die Ausbildung|vocational training|ስልጠና|ሥልጠና
die Prüfung|exam|ፈተና|ፈተና
das Zeugnis|school report|ምስክር ወረቐት|የምስክር ወረቀት
der Lehrer|teacher|መምህር|መምህር
das Ziel|goal|ዕላማ|ግብ
bestehen|to pass (an exam)|ምሕላፍ|ማለፍ
sich vorbereiten|to prepare oneself|ምድላው|መዘጋጀት
schwierig|difficult|ኣጸጋሚ|አስቸጋሪ`, s:`Ich bereite mich *auf* die Prüfung vor.~für,zu~I am preparing for the exam.
Sie hat die Prüfung *bestanden*.~bestehen,gestanden~She passed the exam.
Ich lerne Deutsch, *um* eine Ausbildung zu machen.~damit,für~I am learning German in order to do vocational training.
Wenn ich mehr Zeit *hätte*, würde ich mehr lesen.~habe,wäre~If I had more time, I would read more.
Er hat *vergessen*, das Buch mitzubringen.~vergisst,vergaß~He forgot to bring the book.` },
{ id:'b1-5', t:'ZUSAMMENLEBEN', sub:{en:'Living together',ti:'ብሓባር ምንባር',am:'አብሮ መኖር'}, w:`die Hilfe|help|ሓገዝ|እርዳታ
die Regel|rule|ሕጊ|ደንብ
der Verein|club, association|ማሕበር|ማህበር
die Heimat|homeland|ዓዲ|የትውልድ አገር
die Zukunft|future|መጻኢ|የወደፊት ጊዜ
helfen|to help|ምሕጋዝ|መርዳት
einladen|to invite|ምዕዳም|መጋበዝ
gemeinsam|together, joint|ብሓባር|በጋራ`, s:`Kannst du *mir* bitte helfen?~mich,ich~Can you please help me?
Ich interessiere mich *für* Musik.~an,auf~I am interested in music.
Wir haben unsere Nachbarn *eingeladen*.~einladen,geladen ein~We invited our neighbours.
Man *darf* hier nicht rauchen.~muss,dürfen~You are not allowed to smoke here.
Ich habe mich schnell *an* das Wetter gewöhnt.~auf,für~I quickly got used to the weather.` } ]},

{ id:'b2', name:'B2', title:{en:'Speaking freely',ti:'ብናጽነት ምዝራብ',am:'በነፃነት መናገር'}, units:[
{ id:'b2-1', t:'ARBEITSWELT', sub:{en:'The world of work',ti:'ዓለም ስራሕ',am:'የሥራ ዓለም'}, w:`die Verantwortung|responsibility|ሓላፍነት|ኃላፊነት
die Besprechung|meeting|ኣኼባ|ስብሰባ
der Vorschlag|suggestion|ሓሳብ|ሐሳብ
die Entscheidung|decision|ውሳነ|ውሳኔ
die Lösung|solution|ፍታሕ|መፍትሔ
kündigen|to give notice|ስራሕ ምግዳፍ|ሥራ መልቀቅ
verhandeln|to negotiate|ምድርዳር|መደራደር
selbstständig|independent|ርእሱ ዝኸኣለ|ራሱን የቻለ`, s:`Wir müssen eine Entscheidung *treffen*.~machen,nehmen~We have to make a decision.
Die Besprechung *wurde* auf Montag verschoben.~hat,war geworden~The meeting was postponed to Monday.
*Je* länger ich warte, desto schwieriger wird es.~So,Als~The longer I wait, the harder it gets.
Er übernimmt die Verantwortung *für* das Projekt.~auf,über~He takes responsibility for the project.
Ich schlage vor, das Problem gemeinsam zu *lösen*.~löst,gelöst~I suggest solving the problem together.` },
{ id:'b2-2', t:'GESELLSCHAFT', sub:{en:'Society',ti:'ሕብረተሰብ',am:'ማኅበረሰብ'}, w:`die Gesellschaft|society|ሕብረተሰብ|ማኅበረሰብ
die Entwicklung|development|ምዕባለ|ልማት
das Recht|right, law|መሰል|መብት
die Freiheit|freedom|ሓርነት|ነፃነት
der Einfluss|influence|ጽልዋ|ተጽዕኖ
die Bildung|education|ትምህርቲ|ትምህርት
fordern|to demand|ምጥላብ|መጠየቅ
ermöglichen|to make possible|ከም ዝከኣል ምግባር|ማስቻል`, s:`Bildung spielt eine wichtige *Rolle*.~Teil,Spiel~Education plays an important role.
Die Zahl der Studierenden ist *gestiegen*.~gestiegt,steigen~The number of students has risen.
Einerseits ist es praktisch, *andererseits* ist es teuer.~außerdem,einerseits~On the one hand it is practical, on the other hand it is expensive.
Es hängt *davon* ab, wie viel Zeit wir haben.~daran,dafür~It depends on how much time we have.
*Wegen* des Wetters fiel das Fest aus.~Trotz,Während~Because of the weather the party was cancelled.` },
{ id:'b2-3', t:'MEDIEN', sub:{en:'Media',ti:'ማዕከናት ዜና',am:'መገናኛ ብዙኃን'}, w:`die Nachricht|message, news item|ዜና|ዜና
die Quelle|source|ምንጪ|ምንጭ
der Artikel|article|ዓንቀጽ|ጽሑፍ
die Werbung|advertising|መወዓውዒ|ማስታወቂያ
die Behauptung|claim|በሃላይነት|አባባል
überprüfen|to check|ምጽራይ|ማጣራት
veröffentlichen|to publish|ምሕታም|ማሳተም
glaubwürdig|credible|ተኣማኒ|ተዓማኒ`, s:`Im Bericht heißt es, die Preise *seien* gesunken.~sein,seid~The report says that prices have fallen.
Man sollte jede Quelle *überprüfen*.~überprüft,überzuprüfen~One should check every source.
Der Artikel, *dessen* Autor ich kenne, ist sehr gut.~deren,den~The article whose author I know is very good.
Es *handelt* sich um eine Werbung.~geht,spricht~It is an advertisement.
Nachdem ich den Artikel gelesen *hatte*, rief ich ihn an.~habe,war~After I had read the article, I called him.` } ]},

{ id:'c1', name:'C1', title:{en:'Precise and fluent',ti:'ጽሩይን ዘይዕንቀፍን',am:'ትክክለኛና አቀላጥፎ'}, units:[
{ id:'c1-1', t:'ARGUMENTIEREN', sub:{en:'Building an argument',ti:'ምጉት',am:'መከራከር'}, w:`die Voraussetzung|precondition|ቅድመ ኩነት|ቅድመ ሁኔታ
die Auswirkung|effect, impact|ሳዕቤን|ተጽዕኖ
der Zusammenhang|connection, context|ምትእስሳር|ግንኙነት
der Widerspruch|contradiction|ግርጭት|ተቃርኖ
die Annahme|assumption|ግምት|ግምት
begründen|to justify|ምኽንያት ምሃብ|ምክንያት መስጠት
widerlegen|to refute|ምፍራስ|ማፍረስ
umstritten|controversial|ኣከራኻሪ|አከራካሪ`, s:`Es lässt sich nicht *leugnen*, dass die Lage schwierig ist.~geleugnet,zu leugnen~It cannot be denied that the situation is difficult.
Die These steht *im* Widerspruch zu den Daten.~am,zum~The thesis contradicts the data.
Dies ist *insofern* wichtig, als es alle betrifft.~sofern,insoweit dass~This is important in that it affects everyone.
Die Annahme beruht *auf* falschen Zahlen.~an,aus~The assumption is based on wrong figures.
*Angesichts* der hohen Kosten wurde das Projekt gestoppt.~Trotz,Gegenüber~In view of the high costs, the project was stopped.` },
{ id:'c1-2', t:'FORMELL', sub:{en:'Formal style',ti:'ወግዓዊ ኣጸሓሕፋ',am:'መደበኛ አጻጻፍ'}, w:`die Maßnahme|measure, step|ስጉምቲ|እርምጃ
die Anforderung|requirement|ጠለብ|መስፈርት
das Verfahren|procedure|ኣገባብ|ሥነ ሥርዓት
die Berücksichtigung|consideration|ኣብ ግምት ምእታው|ከግምት ማስገባት
gewährleisten|to ensure|ምውሓስ|ማረጋገጥ
beantragen|to apply for officially|ብወግዒ ምሕታት|በይፋ ማመልከት
gemäß|in accordance with|ብመሰረት|በ...መሠረት
hinsichtlich|with regard to|ብዛዕባ|በተመለከተ`, s:`Der Antrag muss schriftlich *gestellt* werden.~gemacht,stellen~The application must be submitted in writing.
Die Maßnahmen *treten* am ersten Mai in Kraft.~kommen,gehen~The measures come into force on the first of May.
Wir bitten Sie, die Unterlagen *einzureichen*.~einreichen,eingereicht~We ask you to submit the documents.
Die *steigenden* Kosten belasten viele Familien.~gestiegen,steigend~The rising costs are a burden on many families.
Zur *Verfügung* stehen drei Räume.~Verfügbarkeit,Anordnung~Three rooms are available.` } ]},

{ id:'c2', name:'C2', title:{en:'Mastery',ti:'ምልከት',am:'ሙሉ ብቃት'}, units:[
{ id:'c2-1', t:'REDEWENDUNGEN', sub:{en:'Idioms',ti:'ኣበሃህላታት',am:'ፈሊጣዊ አነጋገር'}, w:`jemandem die Daumen drücken|to keep your fingers crossed for someone|ዕድል ምምናይ|መልካም ዕድል መመኘት
ins Fettnäpfchen treten|to put your foot in it|ብዘይፍላጥ ምስሓት|ሳያውቁ መሳሳት
den Nagel auf den Kopf treffen|to hit the nail on the head|ልክዕ ነጥቢ ምሃብ|ነጥቡን መምታት
auf dem Schlauch stehen|to be slow to understand|ንግዚኡ ዘይምርዳእ|ለጊዜው አለመረዳት
etwas auf die lange Bank schieben|to put something off|ምድንጓይ|ማዘግየት
um den heißen Brei herumreden|to beat about the bush|ኣብ ዙርያ ነገር ምዝራብ|ዙሪያ ጥምጥም መናገር
unter vier Augen|in private, one to one|ብሕት ኢልካ|በግል
das A und O|the essential thing|እቲ ቀንዲ ነገር|ዋናው ነገር`, s:`Ich drücke dir die *Daumen*!~Finger,Hände~I'll keep my fingers crossed for you!
Können wir das unter vier *Augen* besprechen?~Ohren,Händen~Can we discuss that in private?
Pünktlichkeit ist das A und *O*.~Z,B~Punctuality is the be-all and end-all.
Hör auf, um den heißen *Brei* herumzureden!~Tee,Ofen~Stop beating about the bush!
Mit dieser Bemerkung ist er ins *Fettnäpfchen* getreten.~Wasser,Töpfchen~He put his foot in it with that remark.` },
{ id:'c2-2', t:'NUANCEN', sub:{en:'Fine shades of meaning',ti:'ረቂቕ ፍልልይ',am:'ረቂቅ ልዩነት'}, w:`vermeintlich|supposed (but wrongly)|ዝመስል ግን ዘይኮነ|የሚመስል ግን ያልሆነ
angeblich|alleged|ከም ዝበሃል|እንደሚባለው
scheinbar|seeming|ዝመስል|የሚመስል
gleichwohl|nonetheless|ምስናይዚ ኩሉ|ሆኖም
nachvollziehen|to comprehend, follow|ምርዳእ|መረዳት
einräumen|to concede|ምእማን ጌጋ|መቀበል
beiläufig|casual, in passing|ብመንገዲ|እግረ መንገድ
unabdingbar|indispensable|ዘይተርፍ|የማይቀር`, s:`Er *soll* sehr reich sein, heißt es.~will,muss~He is said to be very rich.
Sie *will* davon nichts gewusst haben.~soll,kann~She claims to have known nothing about it.
Hätte ich das *gewusst*, wäre ich geblieben.~wissen,gekannt~Had I known that, I would have stayed.
Er tat so, als *wäre* nichts geschehen.~sei gewesen,hätte~He acted as if nothing had happened.
Sei es *drum*, wir fangen neu an.~darum,um~So be it, we'll start again.` } ]},

{ id:'ch', name:'CH', title:{en:'Swiss path',ti:'መንገዲ ስዊዘርላንድ',am:'የስዊዘርላንድ መንገድ'}, swiss:true, units:[
{ id:'ch-1', t:'GRÜEZI', sub:{en:'Swiss greetings (Zurich)',ti:'ሰላምታ ስዊዘርላንድ',am:'የስዊስ ሰላምታ'}, w:`Grüezi|hello (formal)|ሰላም (ብኽብሪ)|ሰላም (በአክብሮት)
Hoi|hi (to a friend)|ሰላም (ንዓርኪ)|ሰላም (ለጓደኛ)
Merci vilmal|thank you very much|ኣዝየ የመስግን|በጣም አመሰግናለሁ
Uf Widerluege|goodbye (formal)|ደሓን ኩኑ|ደህና ሁኑ
Exgüsi|excuse me|ይቕሬታ|ይቅርታ
En Guete|enjoy your meal|ጥዑም ምግቢ|መልካም ምግብ
Guete Morge|good morning|ደሓንዶ ሓዲርካ|እንደምን አደርክ
Schöne Tag|have a nice day|ጽቡቕ መዓልቲ|መልካም ቀን`, s:`Wie *gaht's* dir?~goht er,gömmer~How are you?~ከመይ ኣለኻ?~እንዴት ነህ?
Ich *chume* us Eritrea.~chunsch,chunnt~I come from Eritrea.~ካብ ኤርትራ እየ።~ከኤርትራ ነኝ።
Ich *wohne* z Züri.~wohnsch,wohnt~I live in Zurich.~ኣብ ዙሪክ እነብር።~ዙሪክ እኖራለሁ።
Wie *heissisch* du?~heisse,heissed~What is your name?~ስምካ መን እዩ?~ስምህ ማን ነው?
Merci *vilmal*!~vilicht,öppe~Thank you very much!~ኣዝየ የመስግን!~በጣም አመሰግናለሁ!` },
{ id:'ch-2', t:'ZNÜNI', sub:{en:'Swiss food words',ti:'ቃላት መግቢ ስዊዘርላንድ',am:'የስዊስ ምግብ ቃላት'}, w:`der Znüni|morning snack|ቁርሲ ሰዓት ትሽዓተ|የጠዋት መክሰስ
der Zmittag|lunch|ምሳሕ|ምሳ
der Znacht|dinner|ድራር|እራት
das Rüebli|carrot|ካሮቲ|ካሮት
das Poulet|chicken (meat)|ስጋ ደርሆ|የዶሮ ሥጋ
das Gipfeli|croissant|ክሮሳን|ክሩሳን
der Rahm|cream|ላህመት|ክሬም
die Glace|ice cream|ጀላቶ|አይስክሬም`, s:`Ich *hätt* gern es Gipfeli.~hät,händ~I would like a croissant.~ክሮሳን ምደለኹ።~ክሩሳን እፈልጋለሁ።
*Was* git's zum Zmittag?~Wer,Wo~What is there for lunch?~ንምሳሕ እንታይ ኣሎ?~ለምሳ ምን አለ?
Mir *händ* Hunger.~hät,hesch~We are hungry.~ጠሚና ኣለና።~ርቦናል።
Das isch *fein*!~finde,fange~That is tasty!~ጥዑም እዩ!~ጣፋጭ ነው!
Chan ich *zahle*, bitte?~zahlt,zahlsch~Can I pay, please?~ክኸፍል ይኽእል ዶ በጃኹም?~መክፈል እችላለሁ እባክዎ?` },
{ id:'ch-3', t:'MIT EM TRAM', sub:{en:'Getting around in Switzerland',ti:'መጓዓዝያ ስዊዘርላንድ',am:'በስዊዘርላንድ መጓጓዣ'}, w:`das Velo|bicycle|ብሽክለታ|ብስክሌት
das Tram|tram|ትራም|ትራም
das Billett|ticket|ቲኬት|ትኬት
das Trottoir|pavement|መገዲ ኣጋር|የእግረኛ መንገድ
der Coiffeur|hairdresser|ቀምቃማይ|ፀጉር አስተካካይ
parkieren|to park|መኪና ምዕሻግ|መኪና ማቆም
das Natel|mobile phone|ሞባይል|ሞባይል
das Spital|hospital|ሆስፒታል|ሆስፒታል`, s:`Wo *isch* de Bahnhof?~sind,bisch~Where is the train station?~እቲ መደበር ባቡር ኣበይ ኣሎ?~ባቡር ጣቢያው የት ነው?
Ich *gang* mit em Tram.~gahsch,gönd~I am going by tram.~ብትራም እኸይድ።~በትራም እሄዳለሁ።
Das Tram *chunnt* i zwei Minute.~chume,chömed~The tram is coming in two minutes.~እቲ ትራም ኣብ ክልተ ደቒቕ ክመጽእ እዩ።~ትራሙ በሁለት ደቂቃ ውስጥ ይመጣል።
*Gömmer* zäme?~Gang,Gaht~Shall we go together?~ብሓባር ዶ ክንከይድ?~አብረን እንሂድ?
Ich *bruuche* es Billett.~bruuchsch,bruucht~I need a ticket.~ቲኬት የድልየኒ።~ትኬት ያስፈልገኛል።` },
{ id:'ch-4', t:'ALLTAG CH', sub:{en:'Everyday Swiss German',ti:'መዓልታዊ ስዊስ ጀርመን',am:'የዕለት ስዊስ ጀርመንኛ'}, w:`schaffe|to work|ምስራሕ|መሥራት
luege|to look|ምርኣይ|ማየት
lose|to listen|ምስማዕ|ማዳመጥ
poschte|to do the shopping|ምሽማት|መገበያየት
chli|a little|ቁሩብ|ትንሽ
öppis|something|ገለ ነገር|የሆነ ነገር
nüt|nothing|ዋላ ሓንቲ|ምንም
hüt|today|ሎሚ|ዛሬ`, s:`Ich *verstahn* nur chli Schwiizerdütsch.~verstahsch,verstaht~I only understand a little Swiss German.~ቁሩብ ስዊስ ጀርመን ጥራይ ይርድኣኒ።~ትንሽ ስዊስ ጀርመንኛ ብቻ ይገባኛል።
*Chasch* bitte Hochdütsch rede?~Chan,Chönd~Can you please speak High German?~በጃኻ ልሙድ ጀርመን ክትዛረብ ትኽእል ዶ?~እባክህ መደበኛ ጀርመንኛ መናገር ትችላለህ?
Hüt *mues* ich schaffe.~muesch,müend~Today I have to work.~ሎሚ ክሰርሕ ኣለኒ።~ዛሬ መሥራት አለብኝ።
Ich ha *nüt* verstande.~nöd öppis,nie~I did not understand anything.~ዋላ ሓንቲ ኣይተረድኣንን።~ምንም አልገባኝም።
*Lueg* emal!~Luege,Lueget er~Look!~ርአ እንዶ!~እስቲ እይ!` } ]}
];

/* Listening clips: de lines, English, and comprehension questions (first option is right) */
const CLIPS = [
{ id:'l1', level:'A1', t:'Im Café', lines:[['Kellner','Guten Tag! Was möchten Sie trinken?','Hello! What would you like to drink?'],['Sara','Einen Kaffee mit Milch, bitte.','A coffee with milk, please.'],['Kellner','Möchten Sie auch etwas essen?','Would you like something to eat too?'],['Sara','Ja, ein Stück Apfelkuchen.','Yes, a piece of apple cake.'],['Kellner','Das macht neun Franken fünfzig.','That is nine francs fifty.']],
 q:[['What does Sara drink?','Coffee with milk','Black coffee','Tea with milk'],['What does she eat?','Apple cake','A sandwich','Nothing'],['How much does it cost?','9.50 francs','5.90 francs','19.50 francs']], d:'Einen Kaffee mit Milch, bitte.' },
{ id:'l2', level:'A1', t:'Nach dem Weg fragen', lines:[['Yonas','Entschuldigung, wo ist der Bahnhof?','Excuse me, where is the station?'],['Frau','Gehen Sie geradeaus und dann rechts.','Go straight on and then right.'],['Yonas','Ist es weit?','Is it far?'],['Frau','Nein, nur fünf Minuten zu Fuß.','No, only five minutes on foot.'],['Yonas','Vielen Dank!','Thank you very much!']],
 q:[['What is Yonas looking for?','The train station','The bus stop','The hospital'],['Which way does he turn?','Right','Left','He does not turn'],['How long does it take?','Five minutes on foot','Five minutes by bus','Fifteen minutes on foot']], d:'Gehen Sie geradeaus und dann rechts.' },
{ id:'l3', level:'A2', t:'Anruf in der Praxis', lines:[['Praxis','Praxis Doktor Meier, guten Morgen.','Doctor Meier\'s practice, good morning.'],['Selam','Guten Morgen. Ich brauche einen Termin. Ich habe seit drei Tagen Husten.','Good morning. I need an appointment. I have had a cough for three days.'],['Praxis','Können Sie heute um vierzehn Uhr kommen?','Can you come today at two p.m.?'],['Selam','Heute geht es leider nicht, weil ich arbeite.','Today is not possible, unfortunately, because I am working.'],['Praxis','Dann morgen um halb neun?','Then tomorrow at half past eight?'],['Selam','Ja, das passt gut.','Yes, that suits me.']],
 q:[['What is wrong with Selam?','She has a cough','She has a headache','She has a toothache'],['Why can she not come today?','She is working','She is on holiday','The practice is closed'],['When is the appointment?','Tomorrow at 8:30','Tomorrow at 9:30','Today at 14:00']], d:'Ich brauche einen Termin.' },
{ id:'l4', level:'A2', t:'Durchsage am Bahnhof', lines:[['Durchsage','Information zum Intercity nach Bern, Abfahrt acht Uhr zwei.','Information about the Intercity to Bern, departure 8:02.'],['Durchsage','Dieser Zug hat etwa zehn Minuten Verspätung.','This train is about ten minutes late.'],['Durchsage','Er fährt heute von Gleis sieben statt von Gleis vier.','Today it leaves from platform seven instead of platform four.'],['Durchsage','Wir bitten um Entschuldigung.','We apologise.']],
 q:[['Where is the train going?','Bern','Basel','Zurich'],['How late is it?','About 10 minutes','About 7 minutes','About 20 minutes'],['Which platform does it leave from today?','7','4','8']], d:'Dieser Zug hat etwa zehn Minuten Verspätung.' },
{ id:'l5', level:'B1', t:'Das Vorstellungsgespräch', lines:[['Frau Huber','Erzählen Sie mir bitte etwas über Ihre Erfahrung.','Please tell me something about your experience.'],['Daniel','Ich habe drei Jahre in einem Restaurant gearbeitet, zuerst als Küchenhilfe und später als Koch.','I worked in a restaurant for three years, first as a kitchen assistant and later as a cook.'],['Frau Huber','Warum möchten Sie die Stelle wechseln?','Why would you like to change jobs?'],['Daniel','Weil ich mich weiterbilden möchte. Ihr Betrieb bietet Kurse an.','Because I would like further training. Your business offers courses.'],['Frau Huber','Könnten Sie auch am Wochenende arbeiten?','Could you work weekends too?'],['Daniel','Ja, wenn ich dafür einen Tag unter der Woche frei habe.','Yes, if I get a weekday off in return.']],
 q:[['What was Daniel\'s last role?','Cook','Kitchen assistant','Waiter'],['Why does he want to change jobs?','To train further','To earn more','To work less'],['Will he work weekends?','Yes, with a weekday off','No, never','Yes, without conditions']], d:'Ich habe drei Jahre in einem Restaurant gearbeitet.' },
{ id:'l6', level:'B2', t:'Stadt oder Land?', lines:[['Moderatorin','Immer mehr Menschen ziehen aus der Stadt aufs Land. Woran liegt das?','More and more people are moving from the city to the country. What is the reason?'],['Experte','Vor allem an den hohen Mieten. Außerdem können viele inzwischen von zu Hause aus arbeiten.','Above all the high rents. Besides, many can now work from home.'],['Moderatorin','Hat das auch Nachteile?','Does that have disadvantages too?'],['Experte','Durchaus. Je weiter man draußen wohnt, desto stärker ist man auf ein Auto angewiesen.','Certainly. The further out you live, the more you depend on a car.']],
 q:[['What is the main reason for moving?','High rents','Noise','Better schools'],['What else makes it possible?','Working from home','New trains','Cheaper cars'],['Which disadvantage is named?','Depending on a car','Loneliness','Slow internet']], d:'Außerdem können viele von zu Hause aus arbeiten.' }
];

const WRITING = [
{ id:'w1', level:'A1', t:{en:'Introduce yourself',ti:'ርእስኻ ኣላልይ',am:'ራስህን አስተዋውቅ'}, p:'Schreiben Sie 4–5 Sätze: Wie heißen Sie? Woher kommen Sie? Wo wohnen Sie? Was machen Sie gern?', min:20 },
{ id:'w2', level:'A2', t:{en:'Message to a friend',ti:'መልእኽቲ ንዓርኪ',am:'መልእክት ለጓደኛ'}, p:'Laden Sie einen Freund zum Geburtstag ein. Schreiben Sie: Wann? Wo? Was soll er mitbringen?', min:30 },
{ id:'w3', level:'A2', t:{en:'Email to the landlord',ti:'ኢመይል ናብ ኣካራዪ',am:'ኢሜይል ለአከራይ'}, p:'Die Heizung in Ihrer Wohnung ist kaputt. Schreiben Sie dem Vermieter eine höfliche E-Mail und bitten Sie um eine Reparatur.', min:40 },
{ id:'w4', level:'B1', t:{en:'Job application',ti:'ምልከታ ስራሕ',am:'የሥራ ማመልከቻ'}, p:'Bewerben Sie sich um eine Stelle. Schreiben Sie über Ihre Erfahrung, Ihre Stärken und warum Sie die Stelle möchten.', min:80 },
{ id:'w5', level:'B2', t:{en:'Your opinion',ti:'ርእይቶኻ',am:'አስተያየትህ'}, p:'Sollten Kinder schon in der Grundschule ein eigenes Handy haben? Nennen Sie Argumente dafür und dagegen und Ihre eigene Meinung.', min:120 },
{ id:'w6', level:'C1', t:{en:'Formal complaint',ti:'ወግዓዊ ጥርዓን',am:'መደበኛ ቅሬታ'}, p:'Ihr Flug wurde kurzfristig gestrichen. Verfassen Sie ein förmliches Beschwerdeschreiben an die Fluggesellschaft und fordern Sie eine Entschädigung.', min:150 }
];
