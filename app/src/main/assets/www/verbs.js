/* Verb database. Line: infinitive (prefix+verb if separable; "sich " if reflexive) | level | classes | er-form | Präteritum ich | participle | h=haben s=sein | case or preposition | English | Tigrinya | Amharic | example | example in English
   Classes: w weak(regular) s strong x mixed m modal i irregular n inseparable. Separable and reflexive are read from the infinitive. */
const VRAW = `sein|A1|i|ist|war|gewesen|s|nom|to be|ምዃን|መሆን|Ich bin müde.|I am tired.
haben|A1|i|hat|hatte|gehabt|h|akk|to have|ምህላው|መኖር (አለኝ)|Wir haben Zeit.|We have time.
werden|A1|i,s|wird|wurde|geworden|s|nom|to become|ምዃን (ምቕያር)|መሆን (መለወጥ)|Sie wird Ärztin.|She is becoming a doctor.
können|A1|m|kann|konnte|gekonnt|h|akk|to be able to|ምኽኣል|መቻል|Er kann gut singen.|He can sing well.
müssen|A1|m|muss|musste|gemusst|h|akk|to have to|ክገብር ምግዳድ|መገደድ|Ich muss gehen.|I have to go.
dürfen|A2|m|darf|durfte|gedurft|h|akk|to be allowed to|ምፍቃድ|መፈቀድ|Darf ich fragen?|May I ask?
sollen|A2|m|soll|sollte|gesollt|h|akk|to be supposed to|ክገብር ዝግባእ|የሚገባ|Du sollst schlafen.|You are supposed to sleep.
wollen|A1|m|will|wollte|gewollt|h|akk|to want|ምድላይ|መፈለግ|Sie will lernen.|She wants to learn.
mögen|A1|m|mag|mochte|gemocht|h|akk|to like|ምፍታው|መውደድ|Ich mag Kaffee.|I like coffee.
wissen|A2|x|weiß|wusste|gewusst|h|akk|to know (a fact)|ምፍላጥ|ማወቅ|Ich weiß es nicht.|I don't know.
machen|A1|w|macht|machte|gemacht|h|akk|to do, make|ምግባር|ማድረግ|Was machst du?|What are you doing?
lernen|A1|w|lernt|lernte|gelernt|h|akk|to learn|ምምሃር|መማር|Ich lerne Deutsch.|I am learning German.
arbeiten|A1|w|arbeitet|arbeitete|gearbeitet|h|–|to work|ምስራሕ|መሥራት|Er arbeitet heute.|He is working today.
wohnen|A1|w|wohnt|wohnte|gewohnt|h|–|to live (somewhere)|ምንባር|መኖር|Wir wohnen in Bern.|We live in Bern.
kaufen|A1|w|kauft|kaufte|gekauft|h|akk|to buy|ምዕዳግ|መግዛት|Ich kaufe Brot.|I am buying bread.
fragen|A1|w|fragt|fragte|gefragt|h|akk|to ask|ምሕታት|መጠየቅ|Frag den Lehrer!|Ask the teacher!
sagen|A1|w|sagt|sagte|gesagt|h|akk|to say|ምባል|ማለት|Was sagst du?|What are you saying?
hören|A1|w|hört|hörte|gehört|h|akk|to hear|ምስማዕ|መስማት|Ich höre Musik.|I am listening to music.
spielen|A1|w|spielt|spielte|gespielt|h|akk|to play|ምጽዋት|መጫወት|Die Kinder spielen.|The children are playing.
kochen|A1|w|kocht|kochte|gekocht|h|akk|to cook|ምኽሻን|ማብሰል|Mein Vater kocht.|My father is cooking.
brauchen|A1|w|braucht|brauchte|gebraucht|h|akk|to need|ምድላይ (የድሊ)|ማስፈለግ|Ich brauche Hilfe.|I need help.
suchen|A1|w|sucht|suchte|gesucht|h|akk|to look for|ምንዳይ|መፈለግ|Sie sucht eine Wohnung.|She is looking for a flat.
leben|A1|w|lebt|lebte|gelebt|h|–|to live|ምንባር ብህይወት|በሕይወት መኖር|Er lebt in Asmara.|He lives in Asmara.
lieben|A1|w|liebt|liebte|geliebt|h|akk|to love|ምፍቃር|ማፍቀር|Ich liebe meine Familie.|I love my family.
glauben|A2|w|glaubt|glaubte|geglaubt|h|akk|to believe|ምእማን|ማመን|Ich glaube dir.|I believe you.
zahlen|A2|w|zahlt|zahlte|gezahlt|h|akk|to pay|ምኽፋል|መክፈል|Wir möchten zahlen.|We would like to pay.
kosten|A1|w|kostet|kostete|gekostet|h|akk|to cost|ዋጋ ምህላው|ዋጋ ማውጣት|Das kostet zwei Euro.|That costs two euros.
öffnen|A2|w|öffnet|öffnete|geöffnet|h|akk|to open|ምኽፋት|መክፈት|Öffnen Sie bitte die Tür.|Please open the door.
reisen|A2|w|reist|reiste|gereist|s|–|to travel|ምጉዓዝ|መጓዝ|Wir reisen im Sommer.|We travel in summer.
warten|A1|w|wartet|wartete|gewartet|h|auf + akk|to wait|ምጽባይ|መጠበቅ|Ich warte auf dich.|I am waiting for you.
danken|A2|w|dankt|dankte|gedankt|h|dat|to thank|ምምስጋን|ማመስገን|Ich danke Ihnen.|I thank you.
antworten|A1|w|antwortet|antwortete|geantwortet|h|dat|to answer|ምምላስ|መመለስ|Antworte mir bitte!|Please answer me!
gratulieren|A2|w|gratuliert|gratulierte|gratuliert|h|dat|to congratulate|እንቋዕ ምባል|እንኳን ደስ ያለህ ማለት|Wir gratulieren dir.|We congratulate you.
telefonieren|A1|w|telefoniert|telefonierte|telefoniert|h|mit + dat|to phone|ምድዋል|ስልክ ማውራት|Sie telefoniert mit ihrer Mutter.|She is on the phone to her mother.
studieren|A2|w|studiert|studierte|studiert|h|akk|to study at university|ኣብ ዩኒቨርሲቲ ምምሃር|ዩኒቨርሲቲ መማር|Er studiert Medizin.|He studies medicine.
reparieren|A2|w|repariert|reparierte|repariert|h|akk|to repair|ምዕራይ|መጠገን|Er repariert das Auto.|He is repairing the car.
träumen|B1|w|träumt|träumte|geträumt|h|von + dat|to dream|ምሕላም|ማለም|Ich träume vom Meer.|I dream of the sea.
hoffen|B1|w|hofft|hoffte|gehofft|h|auf + akk|to hope|ተስፋ ምግባር|ተስፋ ማድረግ|Wir hoffen auf gutes Wetter.|We are hoping for good weather.
achten|B1|w|achtet|achtete|geachtet|h|auf + akk|to pay attention|ምጥንቃቕ|ማስተዋል|Achte auf den Verkehr!|Watch the traffic!
fühlen|A2|w|fühlt|fühlte|gefühlt|h|akk|to feel|ምስማዕ (ስምዒት)|መሰማት|Ich fühle den Wind.|I feel the wind.
sammeln|B1|w|sammelt|sammelte|gesammelt|h|akk|to collect|ምእካብ|መሰብሰብ|Er sammelt Bücher.|He collects books.
putzen|A2|w|putzt|putzte|geputzt|h|akk|to clean|ምጽራይ|ማጽዳት|Ich putze die Küche.|I am cleaning the kitchen.
zeigen|A2|w|zeigt|zeigte|gezeigt|h|dat + akk|to show|ምርኣይ|ማሳየት|Zeig mir das Foto!|Show me the photo!
schenken|A2|w|schenkt|schenkte|geschenkt|h|dat + akk|to give as a present|ህያብ ምሃብ|ስጦታ መስጠት|Ich schenke ihr Blumen.|I am giving her flowers.
legen|A2|w|legt|legte|gelegt|h|akk|to lay, put|ምንባር (ነገር)|ማስቀመጥ|Leg das Buch auf den Tisch!|Put the book on the table!
stellen|A2|w|stellt|stellte|gestellt|h|akk|to place (upright)|ምቛም (ነገር)|ማቆም|Stell die Flasche hierhin!|Put the bottle here!
sprechen|A1|s|spricht|sprach|gesprochen|h|mit + dat|to speak|ምዝራብ|መናገር|Sie spricht drei Sprachen.|She speaks three languages.
essen|A1|s|isst|aß|gegessen|h|akk|to eat|ምብላዕ|መብላት|Wir essen Injera.|We are eating injera.
trinken|A1|s|trinkt|trank|getrunken|h|akk|to drink|ምስታይ|መጠጣት|Er trinkt Tee.|He is drinking tea.
gehen|A1|s|geht|ging|gegangen|s|–|to go|ምኻድ|መሄድ|Ich gehe nach Hause.|I am going home.
kommen|A1|s|kommt|kam|gekommen|s|aus + dat|to come|ምምጻእ|መምጣት|Woher kommst du?|Where do you come from?
fahren|A1|s|fährt|fuhr|gefahren|s|–|to drive, travel|ብመኪና ምኻድ|መንዳት|Der Bus fährt um neun.|The bus leaves at nine.
sehen|A1|s|sieht|sah|gesehen|h|akk|to see|ምርኣይ|ማየት|Siehst du das Haus?|Do you see the house?
lesen|A1|s|liest|las|gelesen|h|akk|to read|ምንባብ|ማንበብ|Sie liest ein Buch.|She is reading a book.
schreiben|A1|s|schreibt|schrieb|geschrieben|h|akk|to write|ምጽሓፍ|መጻፍ|Ich schreibe eine E-Mail.|I am writing an email.
schlafen|A1|s|schläft|schlief|geschlafen|h|–|to sleep|ምድቃስ|መተኛት|Das Baby schläft.|The baby is sleeping.
nehmen|A1|s|nimmt|nahm|genommen|h|akk|to take|ምውሳድ|መውሰድ|Ich nehme den Bus.|I take the bus.
geben|A1|s|gibt|gab|gegeben|h|dat + akk|to give|ምሃብ|መስጠት|Er gibt mir das Buch.|He gives me the book.
helfen|A2|s|hilft|half|geholfen|h|dat|to help|ምሕጋዝ|መርዳት|Kannst du mir helfen?|Can you help me?
finden|A1|s|findet|fand|gefunden|h|akk|to find|ምርካብ|ማግኘት|Ich finde den Schlüssel nicht.|I can't find the key.
bleiben|A2|s|bleibt|blieb|geblieben|s|–|to stay|ምጽናሕ|መቆየት|Wir bleiben zu Hause.|We are staying at home.
heißen|A1|s|heißt|hieß|geheißen|h|nom|to be called|ምስማይ|መባል|Ich heiße Samuel.|My name is Samuel.
laufen|A2|s|läuft|lief|gelaufen|s|–|to run, walk|ምጉያይ|መሮጥ|Er läuft schnell.|He runs fast.
tragen|A2|s|trägt|trug|getragen|h|akk|to carry, wear|ምስካም|መሸከም|Sie trägt ein weißes Kleid.|She is wearing a white dress.
waschen|A2|s|wäscht|wusch|gewaschen|h|akk|to wash|ምሕጻብ|ማጠብ|Ich wasche das Auto.|I am washing the car.
treffen|A2|s|trifft|traf|getroffen|h|akk|to meet|ምርኻብ (ሰብ)|መገናኘት|Ich treffe meine Freunde.|I am meeting my friends.
sitzen|A2|s|sitzt|saß|gesessen|h|–|to sit|ኮፍ ምባል|መቀመጥ|Er sitzt am Tisch.|He is sitting at the table.
stehen|A2|s|steht|stand|gestanden|h|–|to stand|ደው ምባል|መቆም|Sie steht an der Tür.|She is standing at the door.
liegen|A2|s|liegt|lag|gelegen|h|–|to lie|ምግምሳስ|መጋደም|Das Buch liegt hier.|The book is lying here.
fliegen|A2|s|fliegt|flog|geflogen|s|–|to fly|ምንፋር|መብረር|Wir fliegen nach Asmara.|We are flying to Asmara.
schwimmen|A2|s|schwimmt|schwamm|geschwommen|s|–|to swim|ምሕምባስ|መዋኘት|Sie schwimmt gern.|She likes swimming.
singen|A1|s|singt|sang|gesungen|h|akk|to sing|ምዝማር|መዝፈን|Wir singen ein Lied.|We are singing a song.
schließen|A2|s|schließt|schloss|geschlossen|h|akk|to close|ምዕጻው|መዝጋት|Schließ bitte das Fenster!|Please close the window!
bieten|B1|s|bietet|bot|geboten|h|dat + akk|to offer|ምቕራብ|ማቅረብ|Die Firma bietet Kurse.|The company offers courses.
bitten|A2|s|bittet|bat|gebeten|h|um + akk|to ask for, request|ምልማን|መለመን|Ich bitte um Hilfe.|I am asking for help.
halten|A2|s|hält|hielt|gehalten|h|akk|to hold, stop|ምሓዝ|መያዝ|Der Zug hält in Olten.|The train stops in Olten.
lassen|B1|s|lässt|ließ|gelassen|h|akk|to let, leave|ምግዳፍ|መተው|Lass mich schlafen!|Let me sleep!
rufen|A2|s|ruft|rief|gerufen|h|akk|to call|ምጽዋዕ|መጥራት|Ruf die Polizei!|Call the police!
sterben|B1|s|stirbt|starb|gestorben|s|an + dat|to die|ምሟት|መሞት|Die Blume stirbt ohne Wasser.|The flower dies without water.
wachsen|B1|s|wächst|wuchs|gewachsen|s|–|to grow|ምዕባይ|ማደግ|Kinder wachsen schnell.|Children grow quickly.
ziehen|B1|s|zieht|zog|gezogen|h|akk|to pull|ምስሓብ|መሳብ|Zieh die Tür!|Pull the door!
steigen|B1|s|steigt|stieg|gestiegen|s|–|to rise, climb|ምድያብ|መውጣት|Die Preise steigen.|Prices are rising.
tun|A2|i,s|tut|tat|getan|h|akk|to do|ምግባር|ማድረግ|Es tut mir leid.|I am sorry.
bringen|A2|x|bringt|brachte|gebracht|h|dat + akk|to bring|ምምጻእ (ነገር)|ማምጣት|Bring mir bitte Wasser!|Please bring me water!
denken|A2|x|denkt|dachte|gedacht|h|an + akk|to think|ምሕሳብ|ማሰብ|Ich denke an dich.|I am thinking of you.
kennen|A2|x|kennt|kannte|gekannt|h|akk|to know (a person, place)|ምፍላጥ (ሰብ)|ማወቅ (ሰው)|Kennst du Daniel?|Do you know Daniel?
nennen|B1|x|nennt|nannte|genannt|h|akk|to name|ምስማይ|መሰየም|Nennen Sie ein Beispiel!|Name an example!
brennen|B1|x|brennt|brannte|gebrannt|h|–|to burn|ምንዳድ|መቃጠል|Das Feuer brennt.|The fire is burning.
rennen|B1|x|rennt|rannte|gerannt|s|–|to run|ምጉያይ|መሮጥ|Er rennt zum Bus.|He is running to the bus.
auf+stehen|A1|s|steht|stand|gestanden|s|–|to get up|ምትንሳእ|መነሳት|Ich stehe früh auf.|I get up early.
an+rufen|A2|s|ruft|rief|gerufen|h|akk|to phone (someone)|ምድዋል|መደወል|Ruf mich an!|Call me!
ein+kaufen|A1|w|kauft|kaufte|gekauft|h|akk|to do the shopping|ምሽማት|መገበያየት|Wir kaufen heute ein.|We are going shopping today.
an+fangen|A2|s|fängt|fing|gefangen|h|mit + dat|to begin|ምጅማር|መጀመር|Der Film fängt an.|The film is starting.
mit+bringen|A2|x|bringt|brachte|gebracht|h|akk|to bring along|ሒዝካ ምምጻእ|ይዞ መምጣት|Ich bringe Brot mit.|I'll bring bread.
aus+füllen|A2|w|füllt|füllte|gefüllt|h|akk|to fill in|ምምላእ|መሙላት|Sie füllt das Formular aus.|She is filling in the form.
ab+fahren|A2|s|fährt|fuhr|gefahren|s|–|to depart|ምብጋስ|መነሳት (ጉዞ)|Der Zug fährt ab.|The train is departing.
ein+laden|A2|s|lädt|lud|geladen|h|akk|to invite|ምዕዳም|መጋበዝ|Sie lädt uns ein.|She is inviting us.
zu+hören|A2|w|hört|hörte|gehört|h|dat|to listen to|ጽን ኢልካ ምስማዕ|ማዳመጥ|Hör mir zu!|Listen to me!
teil+nehmen|B1|s|nimmt|nahm|genommen|h|an + dat|to take part|ምስታፍ|መሳተፍ|Ich nehme am Kurs teil.|I am taking part in the course.
um+ziehen|B1|s|zieht|zog|gezogen|s|–|to move house|ገዛ ምቕያር|ቤት መቀየር|Wir ziehen im Mai um.|We are moving in May.
fern+sehen|A1|s|sieht|sah|gesehen|h|–|to watch TV|ተለቪዥን ምርኣይ|ቴሌቪዥን ማየት|Abends sehe ich fern.|I watch TV in the evening.
verstehen|A1|s,n|versteht|verstand|verstanden|h|akk|to understand|ምርዳእ|መረዳት|Ich verstehe das nicht.|I don't understand that.
beginnen|A1|s,n|beginnt|begann|begonnen|h|mit + dat|to begin|ምጅማር|መጀመር|Der Kurs beginnt heute.|The course begins today.
bekommen|A2|s,n|bekommt|bekam|bekommen|h|akk|to get, receive|ምቕባል|መቀበል|Ich bekomme einen Brief.|I am getting a letter.
vergessen|A2|s,n|vergisst|vergaß|vergessen|h|akk|to forget|ምርሳዕ|መርሳት|Vergiss das nicht!|Don't forget that!
verlieren|A2|s,n|verliert|verlor|verloren|h|akk|to lose|ምጥፋእ|ማጣት|Er verliert oft seinen Schlüssel.|He often loses his key.
gefallen|A2|s,n|gefällt|gefiel|gefallen|h|dat|to please (be liked)|ምፍታው|ማስደሰት|Das gefällt mir.|I like that.
gehören|A2|w,n|gehört|gehörte|gehört|h|dat|to belong to|ናይ ... ምዃን|የ... መሆን|Das Buch gehört ihm.|The book belongs to him.
erklären|A2|w,n|erklärt|erklärte|erklärt|h|dat + akk|to explain|ምግላጽ|ማብራራት|Sie erklärt mir die Regel.|She explains the rule to me.
besuchen|A2|w,n|besucht|besuchte|besucht|h|akk|to visit|ምብጻሕ|መጎብኘት|Wir besuchen Oma.|We are visiting Grandma.
bezahlen|A2|w,n|bezahlt|bezahlte|bezahlt|h|akk|to pay for|ምኽፋል|መክፈል|Ich bezahle die Rechnung.|I am paying the bill.
erzählen|A2|w,n|erzählt|erzählte|erzählt|h|dat + akk|to tell|ምዝንታው|መተረክ|Erzähl mir alles!|Tell me everything!
empfehlen|B1|s,n|empfiehlt|empfahl|empfohlen|h|dat + akk|to recommend|ምምኻር|መምከር|Was empfehlen Sie?|What do you recommend?
entscheiden|B1|s,n|entscheidet|entschied|entschieden|h|akk|to decide|ምውሳን|መወሰን|Du entscheidest.|You decide.
verschwinden|B2|s,n|verschwindet|verschwand|verschwunden|s|–|to disappear|ምጥፋእ|መጥፋት|Die Sonne verschwindet.|The sun is disappearing.
bedürfen|C1|i,n|bedarf|bedurfte|bedurft|h|gen|to require (formal)|ምድላይ (ወግዓዊ)|ማስፈለግ (መደበኛ)|Das bedarf einer Erklärung.|That requires an explanation.
gedenken|C1|x,n|gedenkt|gedachte|gedacht|h|gen|to commemorate|ምዝካር|መዘከር|Wir gedenken der Opfer.|We commemorate the victims.
sich freuen|A2|w|freut|freute|gefreut|h|über / auf + akk|to be glad, look forward|ምሕጓስ|መደሰት|Ich freue mich auf dich.|I am looking forward to seeing you.
sich treffen|A2|s|trifft|traf|getroffen|h|mit + dat|to meet up|ምርኻብ|መገናኘት|Wir treffen uns um acht.|We are meeting at eight.
sich beeilen|A2|w,n|beeilt|beeilte|beeilt|h|–|to hurry|ምቅልጣፍ|መቸኮል|Beeil dich!|Hurry up!
sich interessieren|A2|w|interessiert|interessierte|interessiert|h|für + akk|to be interested|ምግዳስ|ፍላጎት ማሳየት|Er interessiert sich für Kunst.|He is interested in art.
sich erinnern|B1|w,n|erinnert|erinnerte|erinnert|h|an + akk|to remember|ምዝካር|ማስታወስ|Ich erinnere mich an ihn.|I remember him.
sich kümmern|B1|w|kümmert|kümmerte|gekümmert|h|um + akk|to take care of|ምክንኻን|መንከባከብ|Sie kümmert sich um die Kinder.|She takes care of the children.
sich bewerben|B1|s,n|bewirbt|bewarb|beworben|h|um + akk|to apply (for a job)|ምምልካት|ማመልከት|Ich bewerbe mich um die Stelle.|I am applying for the position.
sich gewöhnen|B1|w,n|gewöhnt|gewöhnte|gewöhnt|h|an + akk|to get used to|ምልማድ|መልመድ|Man gewöhnt sich an alles.|You get used to everything.`;

const PERS = ['ich','du','er/sie/es','wir','ihr','sie/Sie'];
const PRES_FIX = {
  sein:['bin','bist','ist','sind','seid','sind'], haben:['habe','hast','hat','haben','habt','haben'], werden:['werde','wirst','wird','werden','werdet','werden'],
  können:['kann','kannst','kann','können','könnt','können'], müssen:['muss','musst','muss','müssen','müsst','müssen'], dürfen:['darf','darfst','darf','dürfen','dürft','dürfen'],
  sollen:['soll','sollst','soll','sollen','sollt','sollen'], wollen:['will','willst','will','wollen','wollt','wollen'], mögen:['mag','magst','mag','mögen','mögt','mögen'],
  wissen:['weiß','weißt','weiß','wissen','wisst','wissen'], tun:['tue','tust','tut','tun','tut','tun'], bedürfen:['bedarf','bedarfst','bedarf','bedürfen','bedürft','bedürfen'],
  halten:['halte','hältst','hält','halten','haltet','halten'], einladen:['lade','lädst','lädt','laden','ladet','laden'], sammeln:['sammle','sammelst','sammelt','sammeln','sammelt','sammeln']
};
const REFL = ['mich','dich','sich','uns','euch','sich'];
const VERBS = VRAW.split('\n').map(line => {
  const f = line.split('|'), refl = f[0].startsWith('sich '), raw = f[0].replace('sich ',''), [pre, base] = raw.includes('+') ? raw.split('+') : ['', raw];
  const inf = pre + base, er = f[3], prat = f[4];
  let pres = PRES_FIX[inf];
  if (!pres) {
    const stem = /e[rl]n$/.test(base) ? base.slice(0,-1) : base.slice(0,-2);
    const e = /[dt]$|[^lrhaeiouäöümn][mn]$/.test(stem), changed = er !== stem + (e ? 'et' : 't') && er !== stem;
    const root = er.replace(/t$/, '');
    const du = !changed && e ? stem + 'est' : /[sßzx]$/.test(root) ? root + 't' : root + 'st';
    pres = [stem + 'e', du, er, base, stem + (e ? 'et' : 't'), base];
  }
  const te = /e$/.test(prat), q = /[dt]$/.test(prat), z = /[sßz]$/.test(prat);
  const past = te ? [prat, prat+'st', prat, prat+'n', prat+'t', prat+'n'] : [prat, prat+(q||z?'est':'st'), prat, prat+'en', prat+(q?'et':'t'), prat+'en'];
  const tail = i => (refl ? ' ' + REFL[i] : '') + (pre ? ' ' + pre : '');
  const cls = f[2].split(',').map(c => ({w:'regular',s:'strong',x:'mixed',m:'modal',i:'irregular',n:'inseparable'})[c]);
  if (pre) cls.push('separable'); if (refl) cls.push('reflexive');
  const part = pre + f[5];
  return { id:(refl?'sich-':'')+inf, inf:(refl?'sich ':'')+inf, lv:f[1], cls, pres:pres.map((v,i)=>v+tail(i)), past:past.map((v,i)=>v+tail(i)), part, aux:f[6]==='s'?'sein':'haben',
    perf:'er ' + (f[6]==='s'?'ist':'hat') + (refl?' sich':'') + ' ' + part, gov:f[7], en:f[8], ti:f[9], am:f[10], ex:f[11], exEn:f[12] };
});
