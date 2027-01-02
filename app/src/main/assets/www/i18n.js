/* Tigrinya and Amharic for everything that explains: grammar reasons, notes, examples, buttons, conversations.
   One set of terms is used everywhere. German grammar names (Dativ, Akkusativ …) stay German on purpose.
   Terms:  verb ግሲ / ግስ · noun ስም / ስም · adjective ቅጽል / ቅጽል · ending መወዳእታ / መድረሻ · plural ብዙሕ / ብዙ ቁጥር · position ቦታ / ቦታ */
const CASES = { nominative:'Nominativ', accusative:'Akkusativ', dative:'Dativ', genitive:'Genitiv' };
const GEN = { masculine:['ተባዕታይ (der)','ተባዕታይ (der)'], feminine:['ኣንስታይ (die)','አንስታይ (die)'], neuter:['das ዝወስድ ስም','das የሚወስድ ስም'] };
/* Reasons that follow a pattern */
const WHYP = [
  [/^(.+) takes the (nominative|accusative|dative|genitive)\.$/, m => [`ምስ „${m[1]}“ ኩሉ ግዜ ${CASES[m[2]]} ንጥቀም።`, `ከ„${m[1]}“ ጋር ሁልጊዜ ${CASES[m[2]]} እንጠቀማለን።`]],
  [/^(.+) \+ (accusative|dative|genitive)\.$/, m => [`„${m[1]}“ ኩሉ ግዜ ምስ ${CASES[m[2]]} ይኸይድ።`, `„${m[1]}“ ሁልጊዜ ከ${CASES[m[2]]} ጋር ይሄዳል።`]],
  [/^(\S+) is (masculine|feminine|neuter): (.+)\.$/, m => [`„${m[1]}“ ${GEN[m[2]][0]} እዩ፣ ስለዚ „${m[3]}“ ንብል።`, `„${m[1]}“ ${GEN[m[2]][1]} ነው፣ ስለዚህ „${m[3]}“ እንላለን።`]],
  [/^(\S+) uses haben\.$/, m => [`„${m[1]}“ ኣብ Perfekt ምስ haben ይኸይድ።`, `„${m[1]}“ በPerfekt ከhaben ጋር ይሄዳል።`]],
  [/^(\S+) = to .+\.$/, m => { const v = VERBS.find(v => v.inf === m[1]); return v ? [`${m[1]} = ${v.ti}`, `${m[1]} = ${v.am}`] : null; }],
  [/^(ich|du|er|wir|ihr|sie|mir|si|der|die|das) (\S+(?: … auf)?)\.$/, m => [`ቅኑዕ ቅርጺ፦ „${m[1]} ${m[2]}“።`, `ትክክለኛው ቅርጽ፦ „${m[1]} ${m[2]}“።`]],
  [/^(ich|er|du|wir|ihr|mir)(?: (?:always )?ends in|:) (-\w+)\.$/, m => [`ምስ „${m[1]}“ እቲ ግሲ ብ${m[2]} ይውዳእ።`, `ከ„${m[1]}“ ጋር ግሱ በ${m[2]} ያበቃል።`]],
  [/^Participle: (\S+)\.$/, m => [`Partizip፦ „${m[1]}“።`, `Partizip፦ „${m[1]}“።`]],
  [/^(?:The )?(der|die) (\S+) becomes (\S+)\.$/, m => [`„${m[1]} ${m[2]}“ ኣብ Akkusativ „${m[3]}“ ይኸውን።`, `„${m[1]} ${m[2]}“ በAkkusativ „${m[3]}“ ይሆናል።`]],
  [/^(der|die) (\S+): (\S+)\.$/, m => [`„${m[1]} ${m[2]}“ ስለ ዝኾነ „${m[3]}“ ንብል።`, `„${m[1]} ${m[2]}“ ስለሆነ „${m[3]}“ እንላለን።`]]
];
/* All other reasons: start of the English line | Tigrinya | Amharic */
const WHYT = `The man is the subject|እቲ ሰብኣይ ፈጻሚ እዩ፣ ስለዚ der።|ሰውየው ባለቤት ነው፣ ስለዚህ der።
Buch is neuter, and|Buch „das“ እዩ፣ ምስ sein ድማ Nominativ ንጥቀም።|Buch „das“ ነው፣ ከsein ጋር ደግሞ Nominativ እንጠቀማለን።
Plural nominative is|ኣብ Nominativ ንብዙሕ ኩሉ ግዜ „die“ እዩ።|በNominativ ለብዙ ቁጥር ሁልጊዜ „die“ ነው።
Kaffee is masculine: ein becomes|Kaffee „der“ እዩ፣ ኣብ Akkusativ „ein“ „einen“ ይኸውን።|Kaffee „der“ ነው፣ በAkkusativ „ein“ „einen“ ይሆናል።
Feminine does not change|ኣንስታይ (die) ኣብ Akkusativ ኣይቅየርን።|አንስታይ (die) በAkkusativ አይለወጥም።
er becomes ihn|ኣብ Akkusativ „er“ „ihn“ ይኸውን።|በAkkusativ „er“ „ihn“ ይሆናል።
helfen takes the dative; fem|ምስ helfen ኩሉ ግዜ Dativ፣ „die“ ድማ „der“ ይኸውን።|ከhelfen ጋር ሁልጊዜ Dativ፤ „die“ ደግሞ „der“ ይሆናል።
Dative plural adds|ኣብ Dativ ብዙሕ ኣብ መወዳእታ ስም -n ንውስኽ።|በDativ ብዙ ቁጥር ስሙ መጨረሻ ላይ -n እንጨምራለን።
The receiver is dative|እቲ ዝቕበል ሰብ (ንመን?) ብDativ ይኸውን።|ተቀባዩ ሰው (ለማን?) በDativ ይሆናል።
Masculine genitive|Genitiv ናይ „der“ „des … -s“ እዩ።|የ„der“ Genitiv „des … -s“ ነው።
Feminine genitive: der.|Genitiv ናይ „die“ „der“ እዩ።|የ„die“ Genitiv „der“ ነው።
Masculine nouns add|ኣብ Genitiv ተባዕታይ (der) ስም -s ይውስኽ።|በGenitiv ተባዕታይ (der) ስም -s ይጨምራል።
Plural genitive ends|Genitiv ናይ ብዙሕ ብ-er ይውዳእ።|የብዙ ቁጥር Genitiv በ-er ያበቃል።
-ung is always|ብ-ung ዝውዳእ ስም ኩሉ ግዜ „die“ እዩ።|በ-ung የሚያበቃ ስም ሁልጊዜ „die“ ነው።
-chen is always|ብ-chen ዝውዳእ ስም ኩሉ ግዜ „das“ እዩ።|በ-chen የሚያበቃ ስም ሁልጊዜ „das“ ነው።
-schaft is|ብ-schaft ዝውዳእ ስም „die“ እዩ።|በ-schaft የሚያበቃ ስም „die“ ነው።
Days are|መዓልታት ሰሙን ኩሎም „der“ እዮም።|የሳምንቱ ቀናት ሁሉም „der“ ናቸው።
Tür is feminine, so|እታ ናይ መወዳእታ ቃል ትውስን፦ „die Tür“፣ ስለዚ „die Haustür“።|የመጨረሻው ቃል ይወስናል፦ „die Tür“፣ ስለዚህ „die Haustür“።
ein does not show|„ein“ ጾታ ኣየርእን፣ ስለዚ እቲ ቅጽል ብ-er የርእዮ።|„ein“ ጾታን አያሳይም፣ ስለዚህ ቅጽሉ በ-er ያሳያል።
Masculine accusative: -en|ተባዕታይ (der) ኣብ Akkusativ፦ እቲ ቅጽል -en ይወስድ።|ተባዕታይ (der) በAkkusativ፦ ቅጽሉ -en ይወስዳል።
Dative after an article|ኣብ Dativ ድሕሪ ኣርቲክል እቲ ቅጽል ኩሉ ግዜ -en ይወስድ።|በDativ ከአርቲክል በኋላ ቅጽሉ ሁልጊዜ -en ይወስዳል።
das shows the gender|„das“ ንጾታ ስለ ዘርኢ፣ እቲ ቅጽል -e ጥራይ ይወስድ።|„das“ ጾታን ስለሚያሳይ ቅጽሉ -e ብቻ ይወስዳል።
No article, masculine|ኣርቲክል የለን፣ ስለዚ እቲ ቅጽል ንAkkusativ ብ-en የርእዮ።|አርቲክል የለም፣ ስለዚህ ቅጽሉ Akkusativ ን በ-en ያሳያል።
gehen is movement|„gehen“ ምንቅስቓስ እዩ፣ ስለዚ ምስ sein ይኸይድ።|„gehen“ እንቅስቃሴ ነው፣ ስለዚህ ከsein ጋር ይሄዳል።
The participle of essen|Partizip ናይ essen „gegessen“ እዩ።|የessen Partizip „gegessen“ ነው።
Präteritum of sein|Präteritum ናይ sein „war“ እዩ።|የsein Präteritum „war“ ነው።
Futur I: werden|መጻኢ ግዜ (Futur I)፦ werden + ዘይተቐየረ ግሲ።|የወደፊት ጊዜ (Futur I)፦ werden + ያልተለወጠ ግስ።
The earlier past event|ቅድሚ ካልእ ሕሉፍ ፍጻመ ንዘጋጠመ Plusquamperfekt ንጥቀም።|ከሌላ ያለፈ ድርጊት በፊት ለሆነ Plusquamperfekt እንጠቀማለን።
e becomes i for du|ምስ du ን er ን „e“ ናብ „i“ ይቕየር።|ከdu እና er ጋር „e“ ወደ „i“ ይለወጣል።
e becomes i for er|ምስ er/sie/es „e“ ናብ „i“ ይቕየር።|ከer/sie/es ጋር „e“ ወደ „i“ ይለወጣል።
Stem in -t|ሱር ናይቲ ግሲ ብ-t ስለ ዝውዳእ „e“ ንውስኽ።|የግሱ ሥር በ-t ስለሚያበቃ „e“ እንጨምራለን።
ihr never changes|ምስ „ihr“ እታ ድምጺ (a፣ e) ኣይትቕየርን።|ከ„ihr“ ጋር አናባቢው (a፣ e) አይለወጥም።
After ß add|ድሕሪ ß -t ጥራይ ንውስኽ።|ከß በኋላ -t ብቻ እንጨምራለን።
ich kann, no|„ich kann“፦ ሞዳል ግሲ ምስ ich መወዳእታ የብሉን።|„ich kann“፦ ሞዳል ግስ ከich ጋር መድረሻ የለውም።
nicht müssen|„nicht müssen“ = ግዴታ ኣይኮነን (ክትገብሮ ኣየድልየካን)።|„nicht müssen“ = ግዴታ አይደለም (ማድረግ አያስፈልግህም)።
er will, no|„er will“፦ ሞዳል ግሲ ምስ er መወዳእታ የብሉን።|„er will“፦ ሞዳል ግስ ከer ጋር መድረሻ የለውም።
Not allowed|ዘይፍቀድ = „darf nicht“።|የማይፈቀድ = „darf nicht“።
Infinitive without zu|ድሕሪ ሞዳል ግሲ እቲ ካልኣይ ግሲ ብዘይ „zu“ ይመጽእ።|ከሞዳል ግስ በኋላ ሁለተኛው ግስ ያለ „zu“ ይመጣል።
ge goes between|„ge“ ኣብ መንጎ ቅድመ-ጥብቆን ሱርን ይኣቱ።|„ge“ በቅድመ ቅጥያውና በሥሩ መካከል ይገባል።
The prefix zu stands|እታ ቅድመ-ጥብቆ „zu“ ኣብ መወዳእታ ትኸውን።|ቅድመ ቅጥያው „zu“ መጨረሻ ላይ ይሆናል።
ver- never|„ver-“ ካብ ግሲ ፈጺሙ ኣይፍለን።|„ver-“ ከግሱ ፈጽሞ አይለይም።
zu goes between|„zu“ ኣብ መንጎ ቅድመ-ጥብቆን ግስን ይኣቱ።|„zu“ በቅድመ ቅጥያውና በግሱ መካከል ይገባል።
er uses sich|ምስ „er“ ኩሉ ግዜ „sich“ ንጥቀም።|ከ„er“ ጋር ሁልጊዜ „sich“ እንጠቀማለን።
die Hände is the object|„die Hände“ Akkusativ ስለ ዝኾነ፣ እቲ ሰብ ብDativ ይኸውን፦ mir።|„die Hände“ Akkusativ ስለሆነ፣ ሰውየው በDativ ይሆናል፦ mir።
wir uses uns|ምስ „wir“ „uns“ ንጥቀም።|ከ„wir“ ጋር „uns“ እንጠቀማለን።
sich anmelden|„sich anmelden“ ምስ Akkusativ፦ dich።|„sich anmelden“ ከAkkusativ ጋር፦ dich።
Things: woran|ብዛዕባ ነገር ክንሓትት ከለና „woran“ ንብል።|ስለ ነገር ስንጠይቅ „woran“ እንላለን።
Wohin? Accusative|ናበይ? (Wohin?) = Akkusativ።|ወዴት? (Wohin?) = Akkusativ።
Wo? Dative.|ኣበይ? (Wo?) = Dativ።|የት? (Wo?) = Dativ።
Movement: accusative|ምንቅስቓስ ናብ ቦታ = Akkusativ።|ወደ ቦታ የሚደረግ እንቅስቃሴ = Akkusativ።
Position: dative.|ሓደ ነገር ኣብ ቦታኡ እንተሎ = Dativ።|አንድ ነገር ባለበት ቦታ ካለ = Dativ።
an das = ans|ናበይ? = Akkusativ። „an das“ „ans“ ይኸውን።|ወዴት? = Akkusativ። „an das“ „ans“ ይሆናል።
Past passive: wurde +|Passiv ንሕሉፍ፦ wurde + Partizip።|Passiv ላለፈው፦ wurde + Partizip።
werden + participle|Passiv = werden + Partizip።|Passiv = werden + Partizip።
Modal + participle|ምስ ሞዳል ግሲ፦ Partizip + werden ኣብ መወዳእታ።|ከሞዳል ግስ ጋር፦ Partizip + werden መጨረሻ ላይ።
Passive Perfekt|ኣብ Passiv Perfekt „worden“ እዩ፣ „geworden“ ኣይኮነን።|በPassiv Perfekt „worden“ ነው፣ „geworden“ አይደለም።
The doer: von|እቲ ዝገብሮ ሰብ ብ„von“ + Dativ ይግለጽ።|ድርጊቱን የሚፈጽመው በ„von“ + Dativ ይገለጻል።
Unreal condition: hätte|ሓቂ ዘይኮነ ኩነት („እንተ ዝህልወኒ“)፦ hätte።|እውን ያልሆነ ሁኔታ („ቢኖረኝ“)፦ hätte።
würde + infinitive|„ምገበርኩ“ = würde + ዘይተቐየረ ግሲ።|„አደርግ ነበር“ = würde + ያልተለወጠ ግስ።
Polite: könnten|ብትሕትና ንምሕታት „könnten“፣ ምስ ö።|በትህትና ለመጠየቅ „könnten“፣ ከö ጋር።
Reported speech: sei|ዘረባ ካልእ ሰብ ከነመሓላልፍ ከለና፦ sei።|የሌላን ሰው ንግግር ስናስተላልፍ፦ sei።
kommen uses sein|„kommen“ ምስ sein ይኸይድ፦ wäre gekommen።|„kommen“ ከsein ጋር ይሄዳል፦ wäre gekommen።
Object of sehen|ንመን/እንታይ ርእየ? = Akkusativ፦ den።|ማንን/ምን አየሁ? = Akkusativ፦ den።
Plural subject: die|„die Leute“ ብዙሕን ፈጻሚን እዩ፦ die።|„die Leute“ ብዙ ቁጥርና ባለቤት ነው፦ die።
in + position: dative feminine|„in“ + ኣበይ? = Dativ፣ „die“ „der“ ይኸውን።|„in“ + የት? = Dativ፤ „die“ „der“ ይሆናል።
Dative plural: denen|Dativ ብዙሕ ኣብ Relativsatz፦ denen።|Dativ ብዙ ቁጥር በRelativsatz፦ denen።
The verb is at the end|ድሕሪ „weil“ ግሲ ኣብ መወዳእታ ይኸውን፦ habe።|ከ„weil“ በኋላ ግሱ መጨረሻ ላይ ይሆናል፦ habe።
whether = ob|„ዶ ኣይፋል“ (ዘይርግጸኛ) = ob።|„ይሁን አይሁን“ (እርግጠኛ አለመሆን) = ob።
One period in the past|ኣብ ሕሉፍ ንሓደ እዋን፦ als።|ላለፈ አንድ ወቅት፦ als።
The main clause starts|ድሕሪ „wenn“ ሓረግ፣ እቲ ቀንዲ ሓሳብ ብግሲ ይጅምር።|ከ„wenn“ ሐረግ በኋላ ዋናው ዓረፍተ ነገር በግስ ይጀምራል።
Verb in position 2: denn|ግሲ ኣብ ካልኣይ ቦታ ስለ ዘሎ „denn“ እዩ።|ግሱ ሁለተኛ ቦታ ላይ ስለሆነ „denn“ ነው።
Verb in position 2.|ግሲ ኩሉ ግዜ ኣብ ካልኣይ ቦታ ይኸውን።|ግሱ ሁልጊዜ ሁለተኛ ቦታ ላይ ይሆናል።
Yes/no question|„እወ/ኣይፋል“ ዘድልዮ ሕቶ ብግሲ ይጅምር።|„አዎ/አይ“ የሚፈልግ ጥያቄ በግስ ይጀምራል።
Time before manner|ስርዓት፦ መዓስ → ብኸመይ → ናበይ።|ቅደም ተከተል፦ መቼ → እንዴት → ወዴት።
Only one element|ቅድሚ ግሲ ሓደ ክፋል ጥራይ ይመጽእ።|ከግሱ በፊት አንድ ክፍል ብቻ ይመጣል።
Question word, then|መጀመርታ ናይ ሕቶ ቃል፣ ቀጺሉ ግሲ።|መጀመሪያ የጥያቄ ቃል፣ ከዚያ ግስ።
Formal Sie takes|ምስ ናይ ኽብሪ „Sie“ ግሲ ብ-en ይውዳእ።|ከአክብሮት „Sie“ ጋር ግሱ በ-en ያበቃል።
Plural: unsere|„Eltern“ ብዙሕ እዩ፦ unsere።|„Eltern“ ብዙ ቁጥር ነው፦ unsere።
His = sein-|„ናቱ“ = sein-፣ „die Frau“ ስለ ዝኾነ „seine“።|„የእሱ“ = sein-፤ „die Frau“ ስለሆነ „seine“።
The verb comes before|ካልእ ቃል እንተ ቐዲሙ፣ ግሲ ቅድሚ ፈጻሚ ይመጽእ።|ሌላ ቃል ከቀደመ ግሱ ከባለቤቱ በፊት ይመጣል።
am = an dem|„am“ = „an dem“፣ ስለዚ እቲ ስም „der“ ወይ „das“ ክኸውን ኣለዎ።|„am“ = „an dem“፣ ስለዚህ ስሙ „der“ ወይም „das“ መሆን አለበት።
Wo? Dative: im|ኣበይ? = Dativ። „in dem“ „im“ ይኸውን።|የት? = Dativ። „in dem“ „im“ ይሆናል።
Wohin? in das|ናበይ? = Akkusativ። „in das“ „ins“ ይኸውን።|ወዴት? = Akkusativ። „in das“ „ins“ ይሆናል።
Feminine stays|ኣንስታይ (die) ኣይቅየርን፦ eine።|አንስታይ (die) አይለወጥም፦ eine።
The infinitive goes|ምስ ሞዳል ግሲ እቲ ካልኣይ ግሲ ኣብ መወዳእታ ይኸውን።|ከሞዳል ግስ ጋር ሁለተኛው ግስ መጨረሻ ላይ ይሆናል።
Formal Sie: müssen|ምስ ናይ ኽብሪ „Sie“፦ müssen።|ከአክብሮት „Sie“ ጋር፦ müssen።
ich soll, no|„ich soll“፦ ሞዳል ግሲ ምስ ich መወዳእታ የብሉን።|„ich soll“፦ ሞዳል ግስ ከich ጋር መድረሻ የለውም።
The verb goes to the end|ኣብዚ ሓረግ ግሲ ናብ መወዳእታ ይኸይድ።|በዚህ ሐረግ ግሱ ወደ መጨረሻ ይሄዳል።
that = dass|„ከም“ ንዝብል መተሓሓዚ „dass“ ብኽልተ s ይጽሓፍ።|„እንደ“ ለሚለው አያያዥ „dass“ በሁለት s ይጻፋል።
Repeated situations|ንዝደጋገም ኩነታት „wenn“ ንጥቀም።|ለሚደጋገም ሁኔታ „wenn“ እንጠቀማለን።
A yes/no question becomes|„እወ/ኣይፋል“ ሕቶ ኣብ ውሽጢ ሓሳብ „ob“ ይኸውን።|„አዎ/አይ“ ጥያቄ በዓረፍተ ነገር ውስጥ „ob“ ይሆናል።
Wohin? Plural|ናበይ? = Akkusativ፣ ብዙሕ፦ die።|ወዴት? = Akkusativ፣ ብዙ ቁጥር፦ die።
Präteritum of es gibt|Präteritum ናይ „es gibt“ „es gab“ እዩ።|የ„es gibt“ Präteritum „es gab“ ነው።
ziehen, zog|ሰለስተ ቅርጺ፦ ziehen, zog, gezogen።|ሦስቱ ቅርጾች፦ ziehen, zog, gezogen።
ge stands after|„ge“ ድሕሪ ቅድመ-ጥብቆ ይመጽእ፦ aus-ge-füllt።|„ge“ ከቅድመ ቅጥያው በኋላ ይመጣል፦ aus-ge-füllt።
With a modal verb it stays|ምስ ሞዳል ግሲ ቅድመ-ጥብቆ ኣይፍለን።|ከሞዳል ግስ ጋር ቅድመ ቅጥያው አይለይም።
aufmachen = |aufmachen = ምኽፋት|aufmachen = መክፈት
sich ausruhen|„sich ausruhen“ ምስ Akkusativ፦ mich።|„sich ausruhen“ ከAkkusativ ጋር፦ mich።
mit + dative plural|„mit“ ምስ Dativ፣ ብዙሕ፦ den።|„mit“ ከDativ ጋር፣ ብዙ ቁጥር፦ den።
sich interessieren für|„sich interessieren“ ኩሉ ግዜ ምስ „für“ ይኸይድ።|„sich interessieren“ ሁልጊዜ ከ„für“ ጋር ይሄዳል።
denken an →|„denken an“፦ ንነገር „daran“ ንብል።|„denken an“፦ ለነገር „daran“ እንላለን።
Verb at the end: weil|ግሲ ኣብ መወዳእታ ስለ ዘሎ „weil“ እዩ።|ግሱ መጨረሻ ላይ ስለሆነ „weil“ ነው።
deshalb is followed|ድሕሪ „deshalb“ ብቐጥታ ግሲ ይመጽእ።|ከ„deshalb“ በኋላ በቀጥታ ግስ ይመጣል።
Two subjects: damit|ክልተ ዝተፈላለዩ ፈጸምቲ እንተሃልዮም „damit“ ንጥቀም።|ሁለት የተለያዩ ባለቤቶች ካሉ „damit“ እንጠቀማለን።
Subject of helfen|መን ይሕግዝ? = ፈጻሚ፦ der።|ማን ይረዳል? = ባለቤት፦ der።
Object: den|እንታይ ክፍርም? = Akkusativ፦ den።|ምን ልፈርም? = Akkusativ፦ den።
in + position: dative neuter|„in“ + ኣበይ? = Dativ፣ „das“ „dem“ ይኸውን።|„in“ + የት? = Dativ፤ „das“ „dem“ ይሆናል።
mit + dative feminine|„mit“ ምስ Dativ፣ „die“ „der“ ይኸውን።|„mit“ ከDativ ጋር፣ „die“ „der“ ይሆናል።
Unreal condition: würde|ሓቂ ዘይኮነ ኩነት፦ würde + ግሲ።|እውን ያልሆነ ሁኔታ፦ würde + ግስ።
To be, as a wish|„ምዃን“ ከም ትምኒት፦ wäre።|„መሆን“ እንደ ምኞት፦ wäre።
Polite request|ብትሕትና ምሕታት ንዓርኪ፦ könntest።|ጓደኛን በትህትና መጠየቅ፦ könntest።
sich gewöhnen: acc|„sich gewöhnen“ ምስ Akkusativ ይኸይድ፦ mich።|„sich gewöhnen“ ከAkkusativ ጋር ይሄዳል፦ mich።
There is an object (das)|„das“ Akkusativ ስለ ዝኾነ፣ እቲ ሰብ ብDativ ይኸውን፦ dir።|„das“ Akkusativ ስለሆነ ሰውየው በDativ ይሆናል፦ dir።
Plural passive|„die Steuern“ ብዙሕ እዩ፦ werden።|„die Steuern“ ብዙ ቁጥር ነው፦ werden።
Passive without|Passiv ብዘይ ፈጻሚ ክኸውን ይኽእል፦ wird።|Passiv ያለ ባለቤት ሊሆን ይችላል፦ wird።
Feminine nouns add nothing|ኣንስታይ (die) ስም ኣብ Genitiv ዋላ ሓንቲ ኣይውስኽን።|አንስታይ (die) ስም በGenitiv ምንም አይጨምርም።
Past passive: wurde.|Passiv ንሕሉፍ ኣብ ነጸላ፦ wurde።|Passiv ላለፈው በነጠላ፦ wurde።
sein + zu + infinitive has|„sein + zu + ግሲ“ ትርጉም Passiv ኣለዎ፦ „ክፍታሕ ይከኣል“።|„sein + zu + ግስ“ የPassiv ትርጉም አለው፦ „ሊፈታ ይችላል“።
-bar = can|„-bar“ = ክግበር ዝከኣል፦ lesbar = ክንበብ ዝከኣል።|„-bar“ = ሊደረግ የሚችል፦ lesbar = ሊነበብ የሚችል።
aufgrund + gen|„aufgrund“ ምስ Genitiv ይኸይድ፣ „diese“ „dieser“ ይኸውን።|„aufgrund“ ከGenitiv ጋር ይሄዳል፤ „diese“ „dieser“ ይሆናል።
Genitive plural: aller|Genitiv ብዙሕ፦ aller።|Genitiv ብዙ ቁጥር፦ aller።
Genitive plural: der|Genitiv ብዙሕ፦ der።|Genitiv ብዙ ቁጥር፦ der።
Reported speech, past|ዘረባ ካልእ ብዛዕባ ሕሉፍ፦ habe + Partizip።|የሌላ ሰው ንግግር ስላለፈው፦ habe + Partizip።
Konjunktiv I of sein|Konjunktiv I ናይ sein „sei“ እዩ።|የsein Konjunktiv I „sei“ ነው።
Konjunktiv I of können|Konjunktiv I ናይ können „könne“ እዩ።|የkönnen Konjunktiv I „könne“ ነው።
Plural, with sein|ብዙሕ ምስ sein፦ seien።|ብዙ ቁጥር ከsein ጋር፦ seien።
No article, feminine|ብዘይ ኣርቲክል፣ ኣንስታይ (die) ኣብ Akkusativ፦ -e።|ያለ አርቲክል፣ አንስታይ (die) በAkkusativ፦ -e።
Genitive neuter|ብዘይ ኣርቲክል፣ „das“ ኣብ Genitiv፦ -en።|ያለ አርቲክል፣ „das“ በGenitiv፦ -en።
Genitive plural without|ብዘይ ኣርቲክል፣ ብዙሕ ኣብ Genitiv፦ -er።|ያለ አርቲክል፣ ብዙ ቁጥር በGenitiv፦ -er።
ein + neuter|ድሕሪ „ein“ ምስ das-ስም፦ እቲ ቅጽል -es ይወስድ።|ከ„ein“ በኋላ ከdas-ስም ጋር፦ ቅጽሉ -es ይወስዳል።
After alles, nichts|ድሕሪ alles, nichts, etwas ኩሉ ግዜ „was“ ይመጽእ።|ከalles, nichts, etwas በኋላ ሁልጊዜ „was“ ይመጣል።
Feminine genitive: deren|„ናታ“ ንdie-ስም ኣብ Relativsatz፦ deren።|„የእሷ“ ለdie-ስም በRelativsatz፦ deren።
Refers to the whole|ንምሉእ እቲ ሓሳብ ይምልከት፦ was።|ሙሉውን ሐሳብ ያመለክታል፦ was።
Place: wo|ብዛዕባ ቦታ፦ wo።|ስለ ቦታ፦ wo።
so …, dass|„ክሳብ … ዝገብር“ = so …, dass።|„እስከ … ድረስ“ = so …, dass።
Condition: wenn|„እንተ …“ = wenn።|„ከ… / ቢ…“ = wenn።
auch wenn|auch wenn = ዋላ'ኳ እንተ …|auch wenn = ምንም እንኳ …
while = während|„ክ… እንከሎ“ = während።|„እያለ / ሳለ“ = während።
sein + zu + infinitive =|„sein + zu + ግሲ“ = ክግበር ኣለዎ።|„sein + zu + ግስ“ = መደረግ አለበት።
Impersonal passive|Passiv ብዘይ ፍሉጥ ሰብ፦ es wird።|ሰው ሳይጠቀስ Passiv፦ es wird።
Participle I|Partizip I ከም ቅጽል፦ -ende።|Partizip I እንደ ቅጽል፦ -ende።
die + singular|ድሕሪ „die“ ኣብ ነጸላ፦ -e።|ከ„die“ በኋላ በነጠላ፦ -e።
Dative plural: -en|Dativ ብዙሕ፦ -en።|Dativ ብዙ ቁጥር፦ -en።
The object is in|ኣብ ቀዳማይ ቦታ እቲ Akkusativ ኣሎ፣ ስለዚ ግሲ ኣብ ካልኣይ።|አንደኛ ቦታ ላይ Akkusativ ስላለ ግሱ ሁለተኛ ነው።
nie zuvor fills|„nie zuvor“ ንቀዳማይ ቦታ ሒዝዎ፣ ቀጺሉ ግሲ ይመጽእ።|„nie zuvor“ አንደኛውን ቦታ ይዟል፣ ቀጥሎ ግስ ይመጣል።
An insertion|ኣብ መንጎ ክልተ ኮማ ዝኣቱ ሓረግ።|በሁለት ነጠላ ሰረዞች መካከል የሚገባ ሐረግ።
kaum fills|„kaum“ ንቀዳማይ ቦታ ሒዝዎ፣ ቀጺሉ ግሲ ይመጽእ።|„kaum“ አንደኛውን ቦታ ይዟል፣ ቀጥሎ ግስ ይመጣል።
Unreal wish|ዘይተፈጸመ ትምኒት ብዛዕባ ሕሉፍ፦ hätte።|ስላለፈው ያልተፈጸመ ምኞት፦ hätte።
als + Konjunktiv|„ከም ዝ…“ = als + Konjunktiv II፦ wüsste።|„እንደሚ… ሆኖ“ = als + Konjunktiv II፦ wüsste።
Instruction in|መምርሒ (ንኣብነት ኣከሻሽና) ብKonjunktiv I፦ man nehme።|መመሪያ (ለምሳሌ የምግብ አሠራር) በKonjunktiv I፦ man nehme።
Fixed phrase|ቀዋሚ ኣበሃህላ፦ „es sei denn“ = ብዘይካ እንተ…|ቋሚ አባባል፦ „es sei denn“ = ካል… በስተቀር።
Whoever = wer|„… ዝበለ ሰብ“ = wer።|„የሚ… ሁሉ“ = wer።
Dative: wem|ንመን? = Dativ፦ wem።|ለማን? = Dativ፦ wem።
After alles: was|ድሕሪ „alles“ ኩሉ ግዜ „was“ ይመጽእ።|ከ„alles“ በኋላ ሁልጊዜ „was“ ይመጣል።
Neuter genitive|„ናቱ“ ንdas-ስም ኣብ Relativsatz፦ dessen።|„የእሱ“ ለdas-ስም በRelativsatz፦ dessen።
er: chunnt|ምስ „er“፦ „chunnt“።|ከ„er“ ጋር፦ „chunnt“።
To be uses sii|„sii“ (ምዃን) ምስ sii ይኸይድ፦ mir sind gsi።|„sii“ (መሆን) ከsii ጋር ይሄዳል፦ mir sind gsi።
To buy uses ha|„chaufe“ (ምዕዳግ) ምስ ha ይኸይድ፦ er hät።|„chaufe“ (መግዛት) ከha ጋር ይሄዳል፦ er hät።`.split('\n').map(l => l.split('|'));
const whyIn = (en, lang) => { if (!en || lang === 'en') return en; const k = lang === 'ti' ? 0 : 1, t = WHYT.find(w => en.startsWith(w[0])); if (t) return t[k + 1]; for (const [re, f] of WHYP) { const m = en.match(re), r = m && f(m); if (r) return r[k]; } return en; };

/* Grammar pages: two notes, then two example meanings, Tigrinya / Amharic */
const GNOTE = {
nominativ:`ድሕሪ sein, werden, bleiben ክልቲኦም ወገናት Nominativ እዮም።|ከsein, werden, bleiben በኋላ ሁለቱም ወገኖች Nominativ ናቸው።
ጌጋ፦ Das ist einen Tisch. ቅኑዕ፦ Das ist ein Tisch.|ስህተት፦ Das ist einen Tisch. ትክክል፦ Das ist ein Tisch.
እቲ ሰብኣይ ይሰርሕ።|ሰውየው ይሠራል።
እዚ ላምፓዲና እዩ።|ይህ መብራት ነው።`,
akkusativ:`durch, für, gegen, ohne, um ኩሉ ግዜ ምስ Akkusativ ይኸዱ።|durch, für, gegen, ohne, um ሁልጊዜ ከAkkusativ ጋር ይሄዳሉ።
ክንዲ-ስም፦ mich, dich, ihn, sie, es, uns, euch, sie.|ተውላጠ ስም፦ mich, dich, ihn, sie, es, uns, euch, sie.
ነቲ ቱፋሕ እዕድጎ።|ፖሙን እገዛለሁ።
ንሳ ሓደ ወዲ ኣለዋ።|እሷ አንድ ወንድ ልጅ አላት።`,
dativ:`aus, bei, mit, nach, seit, von, zu ኩሉ ግዜ ምስ Dativ ይኸዱ።|aus, bei, mit, nach, seit, von, zu ሁልጊዜ ከDativ ጋር ይሄዳሉ።
helfen, danken, gefallen, gehören, antworten ምስ Dativ ይኸዱ።|helfen, danken, gefallen, gehören, antworten ከDativ ጋር ይሄዳሉ።
ነቲ ቆልዓ ቱፋሕ እህቦ።|ለልጁ ፖም እሰጠዋለሁ።
ንጎረባብትና ንሕግዝ።|ጎረቤቶቻችንን እንረዳለን።`,
genitiv:`während, wegen, trotz, statt ምስ Genitiv ይኸዱ።|während, wegen, trotz, statt ከGenitiv ጋር ይሄዳሉ።
ኣብ ዘረባ መብዛሕትኡ ግዜ von + Dativ ንብል፦ das Auto von meinem Bruder.|በንግግር ብዙ ጊዜ von + Dativ እንላለን፦ das Auto von meinem Bruder.
መኪና ሓወይ ቀይሕ እያ።|የወንድሜ መኪና ቀይ ናት።
ኣብ ግዜ ዕረፍቲ እበልዕ።|በእረፍት ጊዜ እበላለሁ።`,
artikel:`መዓልታት፣ ኣዋርሕን ወቕትታትን „der“ እዮም፦ der Montag, der Mai, der Sommer.|ቀናት፣ ወራትና ወቅቶች „der“ ናቸው፦ der Montag, der Mai, der Sommer.
ኣብ ድርብ ቃል እታ ናይ መወዳእታ ቃል ትውስን፦ das Haus + die Tür = die Haustür.|በጥምር ቃል የመጨረሻው ቃል ይወስናል፦ das Haus + die Tür = die Haustür.
እቲ ኣባይቲ (ኣፓርታማ)|መኖሪያ ቤቱ (አፓርታማ)
እታ ንእሽቶ ባኒ|ትንሹ ዳቦ`,
adjektivdeklination:`ድሕሪ sein መወዳእታ የለን፦ Der Mantel ist rot.|ከsein በኋላ መድረሻ የለም፦ Der Mantel ist rot.
ኣብ Dativን Genitivን ምስ ኣርቲክል ኩሉ ግዜ -en እዩ።|በDativና በGenitiv ከአርቲክል ጋር ሁልጊዜ -en ነው።
ቀይሕ ካፖት ለቢሰ ኣለኹ።|ቀይ ካፖርት ለብሻለሁ።
ዝሑል ማይ ጥዑም እዩ።|ቀዝቃዛ ውሃ ይጥማል።`,
tempus:`ምንቅስቓስ (gehen, fahren) ወይ ለውጢ ኩነታት (aufwachen) ምስ sein ይኸይድ። bleibenን seinን እውን ከምኡ።|እንቅስቃሴ (gehen, fahren) ወይም የሁኔታ ለውጥ (aufwachen) ከsein ጋር ይሄዳል። bleiben እና sein እንዲሁ።
ህሉው ግዜ ንመጻኢ እውን ንጥቀመሉ፦ Morgen fahre ich nach Bern.|የአሁን ጊዜን ለወደፊትም እንጠቀማለን፦ Morgen fahre ich nach Bern.
ትማሊ ኣብ ገዛ ጸኒሐ።|ትናንት ቤት ቆየሁ።
ጽባሕ ክድውል እየ።|ነገ እደውላለሁ።`,
verben:`ሱር ብ-d ወይ -t እንተ ተወዲኡ „e“ ንውስኽ፦ du arbeitest, er arbeitet.|ሥሩ በ-d ወይም -t ካበቃ „e“ እንጨምራለን፦ du arbeitest, er arbeitet.
ሱር ብ-s, -ß, -z እንተ ተወዲኡ ምስ du -t ጥራይ፦ du heißt.|ሥሩ በ-s, -ß, -z ካበቃ ከdu ጋር -t ብቻ፦ du heißt.
ጽቡቕ ጀርመን ትዛረብ።|ጥሩ ጀርመንኛ ትናገራለህ።
ንሱ ብዙሕ ይሰርሕ።|እሱ ብዙ ይሠራል።`,
modalverben:`ichን erን መወዳእታ የብሎምን፦ ich kann, er kann.|ich እና er መድረሻ የላቸውም፦ ich kann, er kann.
nicht müssen = ግዴታ ኣይኮነን። nicht dürfen = ኣይፍቀድን።|nicht müssen = ግዴታ አይደለም። nicht dürfen = አይፈቀድም።
ሎሚ ክሰርሕ ኣለኒ።|ዛሬ መሥራት አለብኝ።
ኣብዚ መኪና ምዕሻግ ኣይፍቀድን።|እዚህ መኪና ማቆም አይፈቀድም።`,
'trennbare-verben':`ዝፍለዩ፦ ab, an, auf, aus, ein, mit, vor, zu, zurück.|የሚለዩ፦ ab, an, auf, aus, ein, mit, vor, zu, zurück.
ፈጺሞም ዘይፍለዩ፦ be, emp, ent, er, ge, miss, ver, zer.|ፈጽሞ የማይለዩ፦ be, emp, ent, er, ge, miss, ver, zer.
እቲ ፊልም ሰዓት ሸሞንተ ይጅምር።|ፊልሙ በስምንት ሰዓት ይጀምራል።
በጃኻ መብራህቲ ኣጥፍእ!|እባክህ መብራቱን አጥፋ!`,
'reflexive-verben':`ካልእ Akkusativ እንተሃልዩ እቲ ክንዲ-ስም ብDativ ይኸውን፦ Ich putze mir die Zähne.|ሌላ Akkusativ ካለ ተውላጠ ስሙ በDativ ይሆናል፦ Ich putze mir die Zähne.
ኣብ Perfekt ኩሉ ግዜ ምስ haben ይኸዱ።|በPerfekt ሁልጊዜ ከhaben ጋር ይሄዳሉ።
ሕጉስ ኣለኹ።|ደስ ብሎኛል።
ኢደይ እሕጸብ።|እጄን እታጠባለሁ።`,
'verben-mit-praepositionen':`ንነገር ክንሓትት wo(r)- + ፕረፖዚሽን፦ Woran denkst du?|ስለ ነገር ስንጠይቅ wo(r)- + መስተዋድድ፦ Woran denkst du?
ንሰብ ክንሓትት ፕረፖዚሽን + wen ወይ wem፦ An wen denkst du?|ስለ ሰው ስንጠይቅ መስተዋድድ + wen ወይም wem፦ An wen denkst du?
ብዙሕ ግዜ ብዛዕባ ስድራይ እሓስብ።|ብዙ ጊዜ ስለ ቤተሰቤ አስባለሁ።
እንታይ ትጽበ ኣለኻ?|ምን እየጠበቅክ ነው?`,
wechselpraepositionen:`ሓጺር ቅርጺ፦ in das = ins, in dem = im, an das = ans, an dem = am.|አጭር ቅርጽ፦ in das = ins, in dem = im, an das = ans, an dem = am.
stellen, legen, setzen = Akkusativ። stehen, liegen, sitzen = Dativ።|stellen, legen, setzen = Akkusativ። stehen, liegen, sitzen = Dativ።
እቲ ስእሊ ኣብ መንደቕ ተሰቒሉ ኣሎ።|ሥዕሉ ግድግዳው ላይ ተሰቅሏል።
ንሱ ኣብ ጎድነይ ኮፍ ይብል።|እሱ አጠገቤ ይቀመጣል።`,
passiv:`እቲ ዝገብሮ ሰብ ብvon + Dativ ይውሰኽ።|ድርጊቱን የሚፈጽመው በvon + Dativ ይጨመራል።
ኣብ Perfekt „worden“ እዩ፣ „geworden“ ኣይኮነን።|በPerfekt „worden“ ነው፣ „geworden“ አይደለም።
ኣብዚ ጀርመን ይዝረብ።|እዚህ ጀርመንኛ ይነገራል።
እቲ ደብዳበ ብኣና ተጻሒፉ።|ደብዳቤው በአና ተጻፈ።`,
konjunktiv:`ንሕሉፍ፦ hätte ወይ wäre + Partizip፦ Ich hätte angerufen.|ላለፈው፦ hätte ወይም wäre + Partizip፦ Ich hätte angerufen.
würde haben ወይ würde sein ኣይንብልን፤ hätteን wäreን ይሓይሽ።|würde haben ወይም würde sein አንልም፤ hätte እና wäre ይሻላሉ።
ሃብታም እንተ ዝኸውን ምገሽኩ።|ሀብታም ብሆን እጓዝ ነበር።
ክትሕግዙኒ ትኽእሉ ዶ?|ሊረዱኝ ይችላሉ?`,
relativsaetze:`ኩሉ ግዜ ኮማ ኣሎ።|ሁልጊዜ ነጠላ ሰረዝ (ኮማ) አለ።
ፕረፖዚሽን ቅድሚ እቲ ክንዲ-ስም ይመጽእ፦ die Stadt, in der ich wohne.|መስተዋድዱ ከተውላጠ ስሙ በፊት ይመጣል፦ die Stadt, in der ich wohne.
እቲ ኣብኡ ደው ኢሉ ዘሎ ሰብኣይ ሓላፊየይ እዩ።|እዚያ የቆመው ሰው አለቃዬ ነው።
እታ ምስኣ ዝዛረብ ዘለኹ ሰበይቲ ካብ ኣስመራ እያ።|የማነጋግራት ሴት ከአስመራ ናት።`,
nebensaetze:`እቲ ሓረግ እንተ ቐዲሙ፣ እቲ ቀንዲ ሓሳብ ብግሲ ይጅምር።|ሐረጉ ከቀደመ ዋናው ዓረፍተ ነገር በግስ ይጀምራል።
denn ንስርዓት ቃላት ኣይቅይሮን፦ …, denn ich bin krank.|denn የቃላቱን ቅደም ተከተል አይለውጥም፦ …, denn ich bin krank.
ስለ ዝሓመምኩ ኣብ ገዛ እጸንሕ።|ስለታመምኩ ቤት እቆያለሁ።
እንተ ዘኒቡ ኣውቶቡስ እወስድ።|ከዘነበ አውቶቡስ እይዛለሁ።`,
wortstellung:`„እወ/ኣይፋል“ ዘድልዮም ሕቶታት ብግሲ ይጅምሩ።|„አዎ/አይ“ የሚፈልጉ ጥያቄዎች በግስ ይጀምራሉ።
ስርዓት፦ መዓስ → ብኸመይ → ናበይ።|ቅደም ተከተል፦ መቼ → እንዴት → ወዴት።
ሎሚ ምሸት ክኽሽን እየ።|ዛሬ ማታ አበስላለሁ።
ምሳይ ክትመጽእ ዲኻ?|አብረኸኝ ትመጣለህ?`
};
const SWISS = { 'ch-1':['መወዳእታ ንich -e እዩ፣ ንdu -sch፣ ንerን siን -t። wir, ihr, sie ሓደ መወዳእታ ጥራይ ኣለዎም፦ -ed።','ለich መድረሻው -e ነው፣ ለdu -sch፣ ለer እና si -t። wir, ihr, sie አንድ መድረሻ ብቻ አላቸው፦ -ed።'], 'ch-2':['„ምህላው“፦ ich ha, du häsch, er hät, mir händ። ብትሕትና ንምሕታት፦ ich hätt gern።','„መኖር (አለኝ)“፦ ich ha, du häsch, er hät, mir händ። በትህትና ለመጠየቅ፦ ich hätt gern።'], 'ch-3':['„ምኻድ“፦ ich gang, du gahsch, er gaht, mir gönd። „ንኺድ“ = gömmer።','„መሄድ“፦ ich gang, du gahsch, er gaht, mir gönd። „እንሂድ“ = gömmer።'], 'ch-4':['ስዊስ ጀርመን Präteritum የብሉን። ንኹሉ ሕሉፍ ha ወይ sii ምስ Partizip ንጥቀም።','የስዊስ ጀርመንኛ Präteritum የለውም። ላለፈ ነገር ሁሉ ha ወይም sii ከPartizip ጋር እንጠቀማለን።'] };

/* Conversations: what the other person says, then your reply (A1 replies are already in course2.js) */
const TALKT = {
'a1-1':`ከመይ ውዒልኩም!|ጤና ይስጥልኝ!
ጽቡቕ የቐንየለይ። ንስኹምከ?|ደህና፣ አመሰግናለሁ። እርስዎስ?
ስምኩም መን እዩ?|ስምዎ ማን ነው?
ደሓን ኩኑ!|ደህና ሁኑ!`,
'a1-2':`ካበይ ኢኹም?|ከየት ነዎት?
ኣበይ ትነብሩ?|የት ይኖራሉ?
እንታይ ቋንቋታት ትዛረቡ?|ምን ቋንቋዎች ይናገራሉ?
ብምልላይና ተሓጒሰ!|ስለተዋወቅን ደስ ብሎኛል!`,
'a1-3':`ቆልዑ ኣለዉኹም ዶ?|ልጆች አሉዎት?
ጓልኩም ክንደይ ዓመታ እዩ?|ሴት ልጅዎ ዕድሜዋ ስንት ነው?
ምርዑው ዲኹም?|አግብተዋል?
ኣብቲ ስእሊ ዘላ መን እያ?|ፎቶው ላይ ያለችው ማን ናት?`,
'a1-4':`ሰዓት ክንደይ ኣሎ?|ስንት ሰዓት ነው?
ጽባሕ ግዜ ኣለኩም ዶ?|ነገ ጊዜ አለዎት?
እቲ ትምህርቲ መዓስ ይጅምር?|ትምህርቱ መቼ ይጀምራል?
ክሳብ ሰሉስ!|እስከ ማክሰኞ!`,
'a1-5':`እንታይ ትደልዩ?|ምን ይፈልጋሉ?
ምስ ጸባ?|ከወተት ጋር?
ዝብላዕ ትደልዩ ዶ?|የሚበላ ይፈልጋሉ?
ጥዑም ድዩ?|ይጣፍጣል?`,
'a1-6':`እቲ ገዛ ክንደይ ይኸውን?|አፓርታማው ምን ያህል ነው?
ባንዮ ኣበይ ኣሎ?|መታጠቢያ ቤቱ የት ነው?
በረንዳ ኣለኩም ዶ?|በረንዳ አለዎት?
እቶ እንዶ!|ግባ እንጂ!`,
'a1-7':`ክሕግዘኩም ዶ?|ልርዳዎት?
ካብዚ ቀጥታ ኪዱ።|ከዚህ ቀጥታ ይሂዱ።
ዓሰርተ ደቒቕ ብእግሪ።|በእግር አሥር ደቂቃ።
እወ ኣውቶቡስ ቁጽሪ ሓሙሽተ።|አዎ፣ አውቶቡስ ቁጥር አምስት።`,
'a1-8':`ሰዓት ክንደይ ትትንስእ?|በስንት ሰዓት ትነሳለህ?
ሎሚ ምሸት እንታይ ክትገብር ኢኻ?|ዛሬ ማታ ምን ታደርጋለህ?
ጽባሕ ምሳና ክትመጽእ ዲኻ?|ነገ አብረኸን ትመጣለህ?
ሰዓት ሰለስተ ኣብቲ ቀላይ።|በሦስት ሰዓት ሐይቁ ጋ።`,
'a1-9':`ዝደለኹምዎ ኣሎ ዶ?|የሚፈልጉት ነገር አለ?
ቁጽርኹም ክንደይ እዩ?|ቁጥርዎ ስንት ነው?
እንሆ በጃኹም።|ይኸው እባክዎ።
እቲ ጃኬት ይኾነኩም ዶ?|ጃኬቱ ይሆንዎታል?`,
'a1-10':`ኣባኹም ኩነታት ኣየር ከመይ ኣሎ?|እናንተ ጋ የአየሩ ሁኔታ እንዴት ነው?
ኣባና ጸሓይ ኣላ።|እኛ ጋ ፀሐይ ነው።
ጽባሕ ክንዛወር ዶ?|ነገ በእግር እንንሸራሸር?
ምዉቕ ጃኬት ሒዝካ ምጻእ!|ሞቃት ጃኬት ይዘህ ና!`
};
/* partner Tigrinya | partner Amharic | reply Tigrinya | reply Amharic */
Object.assign(TALKT, {
'a2-1':`እንታይ ኮንኩም?|ምን ሆኑ?|ካብ ትማሊ ጀሚሩ ጎሮሮይ የሕምመኒ ኣሎ።|ከትናንት ጀምሮ ጉሮሮዬን ያመኛል።
ረስኒ እውን ኣለኩም ዶ?|ትኩሳትም አለዎት?|እወ 38,5 ዲግሪ።|አዎ፣ 38,5 ዲግሪ።
ነዘን ከኒና ኣብ መዓልቲ ክልተ ግዜ ውሰድወን።|እነዚህን ክኒኖች በቀን ሁለት ጊዜ ይውሰዱ።|ቅድሚ ምግቢ ድዩ ድሕሪ ምግቢ?|ከምግብ በፊት ነው ወይስ በኋላ?
ድሕሪ ምግቢ። ምሕረት ይውረደልኩም!|ከምግብ በኋላ። እግዚአብሔር ይማርዎት!|የቐንየለይ ደሓን ኩኑ።|አመሰግናለሁ፣ ደህና ሁኑ።`,
'a2-2':`ከመይ ውዒልኩም ክሕግዘኩም ዶ?|ጤና ይስጥልኝ፣ ልርዳዎት?|እወ ንሓፍተይ ህያብ እደሊ ኣለኹ።|አዎ፣ ለእህቴ ስጦታ እየፈለግኩ ነው።
ክንደይ ከተውጽኡ ትደልዩ?|ምን ያህል ማውጣት ይፈልጋሉ?|እንተ በዝሐ ሓምሳ ፍራንክ።|ቢበዛ ሃምሳ ፍራንክ።
እዚ ሻርባ ኣዝዩ ተፈታዊ እዩ።|ይህ ሻርፕ በጣም ተወዳጅ ነው።|ብቀይሕ ሕብሪ እውን ኣለኩም ዶ?|በቀይ ቀለምም አለዎት?
ብጥረ ገንዘብ ዲኹም ትኸፍሉ ብካርድ?|በጥሬ ገንዘብ ነው የሚከፍሉት ወይስ በካርድ?|ብካርድ በጃኹም።|በካርድ እባክዎ።`,
'a2-3':`ስራሕ ከመይ ይኸይድ ኣሎ?|ሥራ እንዴት እየሄደ ነው?|ጽቡቕ ግን ኣብዚ እዋን ብዙሕ ስራሕ ኣሎ።|ጥሩ ነው፣ ግን አሁን ብዙ ሥራ አለ።
ጽባሕ ኣብ ክንዳይ ክትሰርሕ ትኽእል ዶ?|ነገ ፈረቃዬን ልትሸፍንልኝ ትችላለህ?|ኣይክእልን ቆጸራ ሓኪም ኣለኒ።|አልችልም፣ የሐኪም ቀጠሮ አለኝ።
ሕሰም። ሓሙስከ?|ያሳዝናል። ሐሙስስ?|እወ ሓሙስ ይከኣል።|አዎ፣ ሐሙስ ይቻላል።
የቐንየለይ ሕድሪ ኣለኒ!|አመሰግናለሁ፣ ውለታህ አለብኝ!|ጸገም የለን ገንዘብካ።|ችግር የለም፣ ምንም አይደል።`,
'a2-4':`ናበይ ክትከዱ ትደልዩ?|ወዴት መሄድ ይፈልጋሉ?|ሓደ ቲኬት ናብ ጀነቭ በጃኹም።|አንድ ትኬት ወደ ጄኔቭ እባክዎ።
ንምኻድ ጥራይ ድዩ ወይስ ምስ ምምላስ?|መሄጃ ብቻ ነው ወይስ ደርሶ መልስ?|ንምኻድን ንምምላስን በጃኹም።|ደርሶ መልስ እባክዎ።
መቐመጢ ቦታ ከተትሕዙ ትደልዩ ዶ?|መቀመጫ ማስያዝ ይፈልጋሉ?|እወ እንተ ተኻኢሉ ኣብ ጥቓ መስኮት።|አዎ፣ ከተቻለ መስኮት አጠገብ።
ባቡርኩም ሰዓት 9.32 ይብገስ።|ባቡርዎ በ9.32 ይነሳል።|ካበየናይ መስመር?|ከየትኛው መስመር?`,
'a2-5':`ኣበይ ዓቢኻ?|የት አደግክ?|ኣብ ጥቓ ከረን ኣብ ሓንቲ ዓዲ።|ከረን አቅራቢያ በምትገኝ መንደር።
ህይወት ኣብኡ ከመይ ነበረ?|እዚያ ሕይወት እንዴት ነበር?|ቀሊል ግን ጽቡቕ። ብዙሕ ኣብ ደገ ንጻወት ነይርና።|ቀላል ግን ቆንጆ። ውጪ ብዙ እንጫወት ነበር።
ዓድኻ ይናፍቐካ ዶ?|አገርህ ይናፍቅሃል?|እወ ሓድሓደ ግዜ ብጣዕሚ።|አዎ፣ አንዳንዴ በጣም።
ንመወዳእታ ግዜ መዓስ ኣብኡ ነይርካ?|ለመጨረሻ ጊዜ እዚያ የነበርከው መቼ ነው?|ቅድሚ ሰለስተ ዓመት።|ከሦስት ዓመት በፊት።`,
'a2-6':`ከመይ ውዒልኩም እንታይ ክገብረልኩም?|ጤና ይስጥልኝ፣ ምን ላድርግልዎ?|ሓድሽ ኣድራሻይ ከመዝግብ ምደለኹ።|አዲሱን አድራሻዬን ማስመዝገብ እፈልጋለሁ።
መንነት ወረቐትኩም ሒዝኩም ዶ ኣለኹም?|መታወቂያዎን ይዘዋል?|እወ እንሆ።|አዎ፣ ይኸው።
በጃኹም ኣብዚ ፈርሙ።|እባክዎ እዚህ ይፈርሙ።|ይቕሬታ እዚ ከተብርሁለይ ትኽእሉ ዶ?|ይቅርታ፣ ይህንን ሊያብራሩልኝ ይችላሉ?
ድሕሪ ክልተ ሰሙን ደብዳበ ክመጸኩም እዩ።|ከሁለት ሳምንት በኋላ ደብዳቤ ይደርስዎታል።|ጽቡቕ። ካልእ ክገብሮ ዘለኒ ኣሎ ዶ?|ጥሩ። ሌላ ማድረግ ያለብኝ ነገር አለ?`,
'a2-7':`ኣብ ናጻ ግዜኻ እንታይ ምግባር ትፈቱ?|በትርፍ ጊዜህ ምን ማድረግ ትወዳለህ?|ኩዕሶ እግሪ ምጽዋትን ምስ ኣዕሩኽ ምርኻብን እፈቱ።|እግር ኳስ መጫወትና ከጓደኞች ጋር መገናኘት እወዳለሁ።
ንቀዳም መደብ ኣለካ ዶ?|ለቅዳሜ ዕቅድ አለህ?|ገና የብለይን። ስለምንታይ ትሓትት ኣለኻ?|ገና የለኝም። ለምን ትጠይቃለህ?
ናብ ቀላይ ክንከይድ ኢና። ምሳና ክትመጽእ ዲኻ?|ወደ ሐይቁ እንሄዳለን። አብረኸን ትመጣለህ?|እወ ዝብላዕ ከምጽእ እየ!|አዎ፣ የሚበላ አመጣለሁ!
ሰዓት ክልተ ክንራኸብ ዶ?|በሁለት ሰዓት እንገናኝ?|ቁሩብ ጸኒሑ እውን ይከኣል ዶ?|ትንሽ ቆየት ብሎም ይቻላል?`,
'a2-8':`ንዕለተ ልደተይ ክዕድመካ እደሊ ኣለኹ።|ለልደቴ ልጋብዝህ እፈልጋለሁ።|ኦ ክጽብቕ! መዓስ ተብዕል?|ኦ፣ እንዴት ደስ ይላል! መቼ ታከብራለህ?
ቀዳም ሰዓት ሸውዓተ ኣብ ገዛይ።|ቅዳሜ በሰባት ሰዓት እኔ ቤት።|ብሓጎስ ክመጽእ እየ! እንታይ ከምጽእ?|በደስታ እመጣለሁ! ምን ላምጣ?
ምናልባት ሰላጣ።|ምናልባት ሰላጣ።|ሕራይ! ሓወይ እውን ክመጽእ ይኽእል ዶ?|እሺ! ወንድሜም መምጣት ይችላል?
ብርግጽ ኣምጽኣዮ!|በእርግጥ፣ አምጣው!|የቐንየለይ ብሃንቀውታ ንጽበ!|አመሰግናለሁ፣ በጉጉት እንጠብቃለን!`,
'b1-1':`ስለምንታይ ናባና ኣመልኪትኩም?|ለምን ወደ እኛ አመለከቱ?|ምስ ሰባት ምስራሕ ስለ ዝስሕበኒ።|ከሰዎች ጋር መሥራት ስለሚስበኝ።
ጥንካረታትኩም እንታይ እዩ?|ጠንካራ ጎኖችዎ ምንድን ናቸው?|እሙን እየ ቀልጢፈ ድማ እመሃር።|ታማኝ ነኝ፣ በፍጥነትም እማራለሁ።
ድኽመትከ?|ድክመትስ?|ሓድሓደ ግዜ ትዕግስቲ ይጎድለኒ ግን እሰርሓሉ ኣለኹ።|አንዳንዴ ትዕግሥት ይጎድለኛል፣ ግን እየሠራሁበት ነው።
ሕቶ ኣለኩም ዶ?|ጥያቄ አለዎት?|እወ ልሙድ መዓልቲ ስራሕ እንታይ ይመስል?|አዎ፣ የተለመደ የሥራ ቀን ምን ይመስላል?`,
'b1-2':`ኩሉ ሰብ ዝወሓደ ስጋ ክበልዕ ኣለዎ ዝብል ርእይቶ ኣለኒ።|ሁሉም ሰው ሥጋ መቀነስ አለበት ብዬ አስባለሁ።|ኣብዚ ምሳኻ እሰማማዕ።|በዚህ ከአንተ ጋር እስማማለሁ።
ኣብ ከተማ መካይን ክኽልከላ ይግባእ።|በከተማ መኪናዎች መከልከል አለባቸው።|ኣነ ካልእ ርእይቶ ኣለኒ። ገሊኦም መኪናኦም የድልዮም።|እኔ ሌላ አስተያየት አለኝ። አንዳንዶች መኪናቸው ያስፈልጋቸዋል።
ኣየር ግን ምሓሸ።|አየሩ ግን ይሻል ነበር።|ሓቂ እዩ ግን ካልእ ፍታሕ እውን ኣሎ።|እውነት ነው፣ ግን ሌሎች መፍትሔዎችም አሉ።
ንኣብነት?|ለምሳሌ?|ንኣብነት ኣውቶቡሳት ክሓስራ ይኽእላ።|ለምሳሌ አውቶቡሶች ርካሽ ሊሆኑ ይችላሉ።`,
'b1-3':`ሃለው ሙለር እየ።|ሃሎ፣ ሙለር ነኝ።|ከመይ ውዒልኩም ብዛዕባ እቲ ገዛ እድውል ኣለኹ። ክሳብ ሕጂ ናጻ ድዩ?|ጤና ይስጥልኝ፣ ስለ አፓርታማው ነው የምደውለው። አሁንም ክፍት ነው?
እወ ክሳብ ሕጂ ናጻ እዩ።|አዎ፣ አሁንም ክፍት ነው።|ክርእዮ ይኽእል ዶ?|ላየው እችላለሁ?
ሕራይ ረቡዕ ሰዓት ሓሙሽተ?|እሺ፣ ረቡዕ በአምስት ሰዓት?|ይጥዕመኒ። ልክዕ ኣድራሻ እንታይ እዩ?|ይመቸኛል። ትክክለኛው አድራሻ ምንድን ነው?
ዘሽትራሰ 12 ሳልሳይ ደርቢ።|ዜሽትራሰ 12፣ ሦስተኛ ፎቅ።|ኣዝየ የመስግን ክሳብ ረቡዕ!|በጣም አመሰግናለሁ፣ እስከ ረቡዕ!`,
'b1-4':`እቲ ስልጠና ከመይ ይኸይድ ኣሎ?|ሥልጠናው እንዴት እየሄደ ነው?|ጽቡቕ እዩ ግን ቤት ትምህርቲ ኣድካሚ እዩ።|ጥሩ ነው፣ ግን ትምህርት ቤቱ አድካሚ ነው።
እንታይ ይኸብደካ?|ምን ይከብድሃል?|ብፍላይ ሞያዊ ቃላት።|በተለይ የሙያ ቃላት።
ብሓባር ክንመሃር ዶ?|አብረን እንማር?|ብጣዕሚ ጽቡቕ! ጽባሕ ግዜ ኣለካ ዶ?|በጣም ጥሩ! ነገ ጊዜ አለህ?
እወ ሰዓት ኣርባዕተ ኣብ ቤተ መጻሕፍቲ።|አዎ፣ በአራት ሰዓት ቤተ መጻሕፍት ውስጥ።|ጽቡቕ መዘክረይ ከምጽእ እየ።|ጥሩ፣ ማስታወሻዬን አመጣለሁ።`,
'b1-5':`ይቕሬታ እቲ ሙዚቃ ኣዝዩ ዓው ኢሉ ኣሎ።|ይቅርታ፣ ሙዚቃው በጣም ይጮኻል።|ኦ ይቕሬታ። ከትሕቶ እየ።|ኦ፣ ይቅርታ። ዝቅ አደርገዋለሁ።
የቐንየለይ ለውሃት እዩ።|አመሰግናለሁ፣ ደግ ነህ።|እንተ ረቢሽኩም ንገሩኒ ጥራይ።|ከረበሸዎት ንገሩኝ ብቻ።
ብነገርና ዓርቢ ናይ ህንጻ በዓል ኣሎ።|በነገራችን ላይ ዓርብ የሕንፃው በዓል አለ።|ክጽብቕ! ኣብ ምድላው ክሕግዝ ዶ?|እንዴት ደስ ይላል! በዝግጅቱ ልርዳ?
ብጣዕሚ ምተሓጐስኩ!|በጣም ደስ ይለኛል!|ጽቡቕ ሰዓት ኣርባዕተ ክመጽእ እየ።|ጥሩ፣ በአራት ሰዓት እመጣለሁ።`,
'b1-6':`ከመይ ውዒልኩም ብዛዕባ እንታይ እዩ?|ጤና ይስጥልኝ፣ ስለ ምንድን ነው?|ኣብ ሕሳበይ ጌጋ ኣሎ።|በሂሳቤ ላይ ስህተት አለ።
እንታይ እዩ ጌጋ?|ስህተቱ ምንድን ነው?|ሓደ መጠን ክልተ ግዜ ተሓሲቡኒ።|አንድ መጠን ሁለት ጊዜ ተቆጥሮብኛል።
ክርእዮ። ቁጽሪ ዓሚል ኣለኩም ዶ?|ላጣራው። የደንበኛ ቁጥር አለዎት?|እወ ሓንሳብ በጃኹም።|አዎ፣ አንድ ጊዜ እባክዎ።
ሓቅኹም ኢኹም። ገንዘብኩም ክንመልሰልኩም ኢና።|ልክ ነዎት። ገንዘቡን እንመልስልዎታለን።|የቐንየለይ። ክንደይ ግዜ ይወስድ?|አመሰግናለሁ። ምን ያህል ጊዜ ይወስዳል?`,
'b1-7':`ደኺምካ ትመስል።|የደከመህ ትመስላለህ።|እወ ኣብዚ እዋን ጽቡቕ ኣይድቅስን እየ ዘለኹ።|አዎ፣ ሰሞኑን በደንብ አልተኛም።
ምናልባት ምሸት ሞባይል ክትጥቀም የብልካን።|ምናልባት ማታ ሞባይል ባትጠቀም ይሻላል።|ክፍትኖ ይኽእል እየ።|ልሞክረው እችላለሁ።
ንዓይ ብእግሪ ምዝዋር እውን ይሕግዘኒ።|እኔን በእግር መንሸራሸርም ይረዳኛል።|ሎሚ ምሸት ብሓባር ክንከይድ ዶ?|ዛሬ ማታ አብረን እንሂድ?
ሕራይ ሰዓት ሸሞንተ ኣብ ቅድሚ ገዛ?|እሺ፣ በስምንት ሰዓት ከቤቱ ፊት ለፊት?|ተሰማሚዕና!|ተስማምተናል!`,
'ch-1':`ሰላም!|ሰላም!|ሰላም ንኹልኹም!|ሰላም ለሁላችሁም!
ከመይ ኣለኹም?|እንደምን ነዎት?|ጽቡቕ የቐንየለይ። ንስኹምከ?|ደህና፣ አመሰግናለሁ። እርስዎስ?
ካብዚ ዲኹም?|ከዚህ ነዎት?|ኣይፋል ካብ ኤርትራ እየ።|አይ፣ ከኤርትራ ነኝ።
ጽቡቕ መዓልቲ!|መልካም ቀን!|የቐንየለይ ንዓኹም እውን!|አመሰግናለሁ፣ ለእርስዎም!`,
'ch-2':`እንታይ ክህበኩም?|ምን ልስጥዎ?|ሓደ ክሮሳን ምደለኹ።|አንድ ክሩሳን እፈልጋለሁ።
ካልእከ?|ሌላስ?|እወ ሓደ ቡን እውን በጃኹም።|አዎ፣ አንድ ቡናም እባክዎ።
ሸውዓተ ፍራንክ ይኸውን።|ሰባት ፍራንክ ነው።|እንሆ በጃኹም።|ይኸው እባክዎ።
ጥዑም ምግቢ!|መልካም ምግብ!|ኣዝየ የመስግን!|በጣም አመሰግናለሁ!`,
'ch-3':`ይቕሬታ እዚ ናጻ ድዩ?|ይቅርታ፣ ይህ ቦታ ክፍት ነው?|እወ ኮፍ በሉ።|አዎ፣ ይቀመጡ።
እዚ ትራም ናብ መደበር ባቡር ይኸይድ ዶ?|ይህ ትራም ወደ ባቡር ጣቢያ ይሄዳል?|እወ ሰለስተ ፌርማታ ተሪፉ።|አዎ፣ ሦስት ፌርማታ ቀርቷል።
ቲኬት ኣበይ ክገዝእ ይኽእል?|ትኬት የት መግዛት እችላለሁ?|ኣብቲ ማሽን።|እዚያ ማሽኑ ላይ።
ስለ ሓገዝኩም የቐንየለይ!|ስለ እርዳታዎ አመሰግናለሁ!|ገንዘብኩም!|ምንም አይደል!`,
'ch-4':`ሎሚ ትሰርሕ ዲኻ?|ዛሬ ትሠራለህ?|ኣይፋል ሎሚ ዕረፍቲ እየ።|አይ፣ ዛሬ እረፍት ነኝ።
ክንሽምት ምሳይ ትመጽእ ዶ?|ልንገበያይ አብረኸኝ ትመጣለህ?|እወ ንዓይ እውን ገለ የድልየኒ።|አዎ፣ እኔም የሆነ ነገር ያስፈልገኛል።
ተረዲእካኒ ዶ?|ገባህ?|ምሉእ ብምሉእ ኣይኮነን። ክትደግሞ ትኽእል ዶ?|ሙሉ በሙሉ አይደለም። ልትደግመው ትችላለህ?
ሕራይ ቀስ ኢለ ክዛረብ እየ።|እሺ፣ ቀስ ብዬ እናገራለሁ።|የቐንየለይ ይሕግዘኒ።|አመሰግናለሁ፣ ይረዳኛል።`
});
/* B1 sentences */
const SENTT = {
'b1-1':`ነታ ቦታ ስራሕ የመልክት ኣለኹ።|ለሥራ ቦታው እያመለከትኩ ነው።
ኣብ ክንክን ሕሙማት ሓሙሽተ ዓመት ተመክሮ ኣለኒ።|በእንክብካቤ ሥራ የአምስት ዓመት ልምድ አለኝ።
ኣብ ጉጅለኹም ክሰርሕ ምፈተኹ።|በቡድናችሁ ውስጥ መሥራት እፈልጋለሁ።
እታ ቦታ ስራሕ መዓስ ናጻ ከም እትኸውን ክትነግሩኒ ትኽእሉ ዶ?|የሥራ ቦታው መቼ ክፍት እንደሚሆን ሊነግሩኝ ይችላሉ?
መልስኹም ብሃንቀውታ እጽበ።|መልስዎን በጉጉት እጠብቃለሁ።`,
'b1-2':`ብርእይቶይ እዚ ጌጋ እዩ።|በእኔ አስተያየት ይህ ስህተት ነው።
ሓቁ ከም ዝኾነ እኣምን።|እሱ ትክክል እንደሆነ አምናለሁ።
ይዘንብ ኣሎ። ምስናይዚ ክንዛወር ንኸይድ።|እየዘነበ ነው። ቢሆንም እንንሸራሸራለን።
ዋላ'ኳ ክቡር እንተኾነ እገዝኦ።|ምንም እንኳ ውድ ቢሆን እገዛዋለሁ።
ኣብዚ ካልእ ርእይቶ ኣለኒ።|በዚህ ሌላ አስተያየት አለኝ።`,
'b1-3':`እቲ እንደልዮ ገዛ ህዱእ ክኸውን ኣለዎ።|የምንፈልገው አፓርታማ ጸጥ ያለ መሆን አለበት።
ክራይ ክንደይ እዩ?|ኪራዩ ስንት ነው?
መሙቒ ኣብ ክራይ ተሓሲቡ ድዩ?|ማሞቂያው በኪራዩ ውስጥ ተካቷል?
እቲ መሙቒ ጽባሕ ክዕረ እዩ።|ማሞቂያው ነገ ይጠገናል።
ኣብ ዝመጽእ ወርሒ ገዛ ክንቅይር ኢና።|በሚቀጥለው ወር ቤት እንቀይራለን።`,
'b1-4':`ነቲ ፈተና እዳሎ ኣለኹ።|ለፈተናው እየተዘጋጀሁ ነው።
ንሳ ነቲ ፈተና ሓሊፋቶ።|እሷ ፈተናውን አልፋለች።
ስልጠና ንምግባር ጀርመን እመሃር ኣለኹ።|ሥልጠና ለመውሰድ ጀርመንኛ እማራለሁ።
ዝያዳ ግዜ እንተ ዝህልወኒ ዝያዳ ምንበብኩ።|ተጨማሪ ጊዜ ቢኖረኝ የበለጠ አነብ ነበር።
ነቲ መጽሓፍ ምምጻእ ረሲዑዎ።|መጽሐፉን ማምጣት ረሳ።`,
'b1-5':`በጃኻ ክትሕግዘኒ ትኽእል ዶ?|እባክህ ልትረዳኝ ትችላለህ?
ሙዚቃ ይግደሰኒ።|ሙዚቃ ይስበኛል።
ንጎረባብትና ዓዲምናዮም።|ጎረቤቶቻችንን ጋብዘናል።
ኣብዚ ሽጋራ ምትካኽ ኣይፍቀድን።|እዚህ ማጨስ አይፈቀድም።
ነቲ ኩነታት ኣየር ቀልጢፈ ለሚደዮ።|የአየሩን ሁኔታ በፍጥነት ለመድኩት።`,
'b1-6':`እቲ ሕሳብ ክሳብ ዓርቢ ክኽፈል ኣለዎ።|ሂሳቡ እስከ ዓርብ መከፈል አለበት።
ሕሳብ ባንክ ክኸፍት ምደለኹ።|የባንክ ሂሳብ መክፈት እፈልጋለሁ።
ክሳብ ጽባሕ ገንዘብ ከተለቅሓኒ ትኽእል ዶ?|እስከ ነገ ገንዘብ ልታበድረኝ ትችላለህ?
ንሓዳስ መኪና ንቑጥብ ኣለና።|ለአዲስ መኪና እየቆጠብን ነው።
እቲ ገንዘብ ትማሊ ተሰጋጊሩ።|ገንዘቡ ትናንት ተላልፏል።`,
'b1-7':`ዝያዳ ማይ ክትሰቲ ይግባእ።|ተጨማሪ ውሃ መጠጣት አለብህ።
ብሰንኪ ጸቕጢ ጽቡቕ ኣይድቅስን እዩ።|በጭንቀት ምክንያት በደንብ አይተኛም።
ስፖርት ካብ ዝጅምር ንደሓር ዝሓሸ ይስምዓኒ።|ስፖርት ከጀመርኩ ወዲህ የተሻለ ይሰማኛል።
ንሱ ሽጋራ ምትካኽ ኣቋሪጹ።|እሱ ማጨስ አቁሟል።
ቀዳመ ሰንበት ጽቡቕ ገይረ ዓሪፈ።|ቅዳሜና እሁድ በደንብ አረፍኩ።`
};
const WPROMPT = {
w1:['4–5 ምሉእ ሓሳባት ጽሓፍ፦ ስምካ መን እዩ? ካበይ መጺእካ? ኣበይ ትነብር? እንታይ ትፈቱ?','4–5 ዓረፍተ ነገር ጻፍ፦ ስምህ ማን ነው? ከየት መጣህ? የት ትኖራለህ? ምን ማድረግ ትወዳለህ?'],
w2:['ንሓደ ዓርክኻ ንዕለተ ልደትካ ዓድሞ። ጽሓፍ፦ መዓስ? ኣበይ? እንታይ ሒዙ ክመጽእ?','አንድ ጓደኛህን ለልደትህ ጋብዝ። ጻፍ፦ መቼ? የት? ምን ይዞ ይምጣ?'],
w3:['ኣብ ገዛኻ መሙቒ ተበላሽዩ። ንኣካራዪ ብትሕትና ኢመይል ጽሓፍ፣ ክዕረ ድማ ሕተት።','በቤትህ ያለው ማሞቂያ ተበላሽቷል። ለአከራዩ በትህትና ኢሜይል ጻፍና እንዲጠገን ጠይቅ።'],
w4:['ንሓደ ስራሕ ኣመልክት። ብዛዕባ ተመክሮኻ፣ ጥንካረኻን ስለምንታይ ነቲ ስራሕ ከም እትደልዮን ጽሓፍ።','ለአንድ ሥራ አመልክት። ስለ ልምድህ፣ ስለ ጥንካሬህና ሥራውን ለምን እንደምትፈልግ ጻፍ።'],
w5:['ቆልዑ ኣብ መባእታ ቤት ትምህርቲ ናይ ገዛእ ርእሶም ሞባይል ክህልዎም ይግባእ ዶ? ደገፍን ተቓውሞን ከምኡ'+"'"+'ውን ርእይቶኻ ጽሓፍ።','ልጆች በአንደኛ ደረጃ ትምህርት ቤት የራሳቸው ሞባይል ሊኖራቸው ይገባል? የድጋፍና የተቃውሞ ነጥቦችን እንዲሁም አስተያየትህን ጻፍ።'],
w6:['በረራኻ ሃንደበት ተሰሪዙ። ናብቲ ኩባንያ ነፈርቲ ወግዓዊ ናይ ጥርዓን ደብዳበ ጽሓፍ፣ ካሕሳ ድማ ሕተት።','በረራህ በድንገት ተሰርዟል። ለአየር መንገዱ መደበኛ የቅሬታ ደብዳቤ ጻፍና ካሳ ጠይቅ።']
};

/* Buttons and labels: English | Tigrinya | Amharic */
const UIT = Object.fromEntries(`Examples|ኣብነታት|ምሳሌዎች
Watch out|ተጠንቀቕ|ልብ በል
Your mistakes|ጌጋታትካ|ስህተቶችህ
Corrected text|ዝተኣረመ ጽሑፍ|የታረመ ጽሑፍ
Correct my text|ጽሑፈይ ኣርመለይ|ጽሑፌን አርምልኝ
Reading your text…|ጽሑፍካ ይንበብ ኣሎ…|ጽሑፍህ እየተነበበ ነው…
words|ቃላት|ቃላት
Mistakes from your lessons will collect here.|ካብ ትምህርቲ ዝገበርካዮም ጌጋታት ኣብዚ ይእከቡ።|በትምህርቱ የሠራሃቸው ስህተቶች እዚህ ይሰበሰባሉ።
ready now|ሕጂ ድሉዋት|አሁን ዝግጁ
saved, none due today|ተዓቂቦም፣ ንሎሚ ዝግባእ የለን|ተቀምጠዋል፣ ለዛሬ የሚከለስ የለም
Listen to each line first. Use the clock button to hear it slowly.|መጀመርታ ንነፍሲ ወከፍ መስመር ስምዓያ። ቀስ ኢልካ ንምስማዕ ነታ ሰዓት ጠውቕ።|መጀመሪያ እያንዳንዱን መስመር አዳምጥ። ቀስ ብሎ ለመስማት የሰዓቱን ምልክት ንካ።
Answer questions|ሕቶታት መልስ|ጥያቄዎችን መልስ
Show text|ጽሑፍ ኣርኢ|ጽሑፉን አሳይ
Hide text|ጽሑፍ ሕባእ|ጽሑፉን ደብቅ
Ask about German, or paste a sentence to have it taken apart. Answers come from AI and can contain mistakes.|ብዛዕባ ጀርመን ሕተት፣ ወይ ሓደ ምሉእ ሓሳብ ጽሓፍ እሞ ክትንተነልካ። መልስታት ካብ AI እዮም፣ ጌጋ ክህልዎም ይኽእል።|ስለ ጀርመንኛ ጠይቅ፣ ወይም አንድ ዓረፍተ ነገር ጻፍና ይተነተንልህ። መልሶቹ ከAI ናቸው፣ ስህተት ሊኖራቸው ይችላል።
The AI teacher is not available in this view. Open the app while signed in to Claude to use it.|እቲ AI መምህር ኣብዚ ኣይሰርሕን። ናብ Claude ኣቲኻ ነቲ ኣፕ ክፈቶ።|AI መምህሩ እዚህ አይሠራም። ወደ Claude ገብተህ መተግበሪያውን ክፈት።
Explain deeper|ኣዕሚቕካ ግለጽ|በጥልቀት አብራራ
More examples|ተወሳኺ ኣብነታት|ተጨማሪ ምሳሌዎች
Explain my mistakes|ጌጋታተይ ግለጸለይ|ስህተቶቼን አብራራልኝ
Test my knowledge|ፍልጠተይ ፈትን|እውቀቴን ፈትን
Tigrinya|ትግርኛ|ትግርኛ
Amharic|ኣምሓርኛ|አማርኛ
English|እንግሊዝኛ|እንግሊዝኛ
Ask|ሕተት|ጠይቅ
Thinking…|ይሓስብ ኣሎ…|እያሰበ ነው…
Take this sentence apart|ነዚ ምሉእ ሓሳብ ተንትኖ|ይህን ዓረፍተ ነገር ተንትን
Level|ደረጃ|ደረጃ
day streak|ተኸታታሊ መዓልታት|ተከታታይ ቀናት
lessons|ትምህርትታት|ትምህርቶች
Last 7 days|ዝሓለፋ 7 መዓልታት|ያለፉት 7 ቀናት
Today's missions|ናይ ሎሚ ተልእኾታት|የዛሬ ተልዕኮዎች
Finish 2 lessons|2 ትምህርቲ ወድእ|2 ትምህርት ጨርስ
Get a lesson 100% right|ሓደ ትምህርቲ 100% ቅኑዕ ግበር|አንድ ትምህርት 100% ትክክል ሥራ
Review your mistakes|ጌጋታትካ ድገም|ስህተቶችህን ከልስ
Badges|መዳልያታት|ሜዳሊያዎች
Earned|ተዓዊትካ|አግኝተሃል
Not yet|ገና|ገና
Explanations in|መግለጺ ብ|ማብራሪያ በ
Daily goal|መዓልታዊ ዕላማ|የዕለት ግብ
Start at|ጀምር ካብ|ከዚህ ጀምር
German, explained in your language.|ጀርመን ብቋንቋኻ ተማሃር።|ጀርመንኛን በቋንቋህ ተማር።
You need 70% to pass this test.|ነዚ ፈተና ንምሕላፍ 70% የድልየካ።|ይህን ፈተና ለማለፍ 70% ያስፈልግሃል።
You reached today's goal.|ናይ ሎሚ ዕላማኻ ወቒዕካ!|የዛሬውን ግብህን አሳካህ!
New badge|ሓድሽ መዳልያ|አዲስ ሜዳሊያ
70% to pass|ንምሕላፍ 70%|ለማለፍ 70%
Check the spelling:|ኣጸሓሕፋ ርአ፦|አጻጻፉን ተመልከት፦
Tap a German word first.|መጀመርታ ናይ ጀርመን ቃል ጠውቕ።|መጀመሪያ የጀርመንኛ ቃል ንካ።
Search verbs|ግስታት ድለ|ግሶችን ፈልግ
All types and cases|ኩሎም ዓይነታት|ሁሉም ዓይነቶች
All levels|ኩሎም ደረጃታት|ሁሉም ደረጃዎች
Case or preposition|ኬዝ ወይ ፕረፖዚሽን|ኬዝ ወይም መስተዋድድ
First lesson|ቀዳማይ ትምህርቲ|የመጀመሪያ ትምህርት
Ten lessons|ዓሰርተ ትምህርቲ|አሥር ትምህርት
Fifty lessons|ሓምሳ ትምህርቲ|ሃምሳ ትምህርት
3-day streak|3 መዓልቲ ብተኸታታሊ|3 ቀን በተከታታይ
7-day streak|7 መዓልቲ ብተኸታታሊ|7 ቀን በተከታታይ
30-day streak|30 መዓልቲ ብተኸታታሊ|30 ቀን በተከታታይ
Perfect lesson|ፍጹም ትምህርቲ|ፍጹም ትምህርት
A1 complete|A1 ተወዲኡ|A1 ተጠናቋል
Swiss path complete|መንገዲ ስዊዘርላንድ ተወዲኡ|የስዊዘርላንድ መንገድ ተጠናቋል
All grammar topics|ኩሉ ሰዋስው|ሁሉም ሰዋስው
100 verb forms|100 ቅርጺ ግስታት|100 የግስ ቅርጾች
First text corrected|ቀዳማይ ዝተኣረመ ጽሑፍ|የመጀመሪያ የታረመ ጽሑፍ
Coffee beans|ፍረ ቡን|የቡና ፍሬ
My player|ተጻዋታየይ|የእኔ ተጫዋች
Boy|ወዲ|ወንድ ልጅ
Girl|ጓል|ሴት ልጅ
Clothes|ክዳን|ልብስ
Companion|መጓዕዝቲ|የጉዞ ጓደኛ
Habesha dress|ክዳን ሓበሻ|የሐበሻ ልብስ
School clothes|ክዳን ቤት ትምህርቲ|የትምህርት ቤት ልብስ
Cyclist|ቀዳዳሚ ብሽክለታ|ብስክሌት ጋላቢ
Highland gabi|ጋቢ ከበሳ|የደጋ ጋቢ
Goat|ጤል|ፍየል
Donkey|ኣድጊ|አህያ
Little camel|ግመል|ግመል
None|ዋላ ሓንቲ|ምንም
Bicycle race|ቅድድም ብሽክለታ|የብስክሌት ውድድር
Ride through the right gate.|በቲ ቅኑዕ ኣፍደገ ሕለፍ።|በትክክለኛው በር እለፍ።
der, die, das|der, die, das|der, die, das
Word meanings|ትርጉም ቃላት|የቃላት ትርጉም
Best|ዝበለጸ|ምርጥ
points|ነጥቢ|ነጥብ
Race over|ቅድድም ተወዲኡ|ውድድሩ አለቀ
Words to remember|ክትዝክሮም ዘለካ ቃላት|ማስታወስ ያለብህ ቃላት
You need more beans. Every right answer gives you one.|ዝያዳ ፍረ ቡን የድልየካ። ነፍሲ ወከፍ ቅኑዕ መልሲ ሓንቲ ይህበካ።|ተጨማሪ የቡና ፍሬ ያስፈልግሃል። እያንዳንዱ ትክክለኛ መልስ አንድ ይሰጥሃል።
Coffee ceremony|ስነ-ስርዓት ቡን|የቡና ሥነ ሥርዓት
Sound|ድምጺ|ድምፅ
On|ክፉት|በርቷል
Off|ዕጹው|ጠፍቷል
Level complete! Next level|ደረጃ ተወዲኡ! ቀጻሊ ደረጃ|ደረጃው አልቋል! ቀጣይ ደረጃ
in a row|ብተኸታታሊ|በተከታታይ
Write at least five words first.|መጀመርታ ብውሑዱ ሓሙሽተ ቃላት ጽሓፍ።|መጀመሪያ ቢያንስ አምስት ቃላት ጻፍ።
No mistakes saved yet. Do a lesson first.|ገና ዝተዓቀበ ጌጋ የለን። መጀመርታ ትምህርቲ ግበር።|ገና የተቀመጠ ስህተት የለም። መጀመሪያ ትምህርት ሥራ።
Write a German sentence in the box first.|መጀመርታ ናይ ጀርመን ምሉእ ሓሳብ ኣብቲ ሳንዱቕ ጽሓፍ።|መጀመሪያ በሳጥኑ ውስጥ የጀርመንኛ ዓረፍተ ነገር ጻፍ።
Tap or swipe left and right|ንጸጋምን ንየማንን ጠውቕ|ወደ ግራና ቀኝ ንካ
Try|ፈትን|ሞክር
One more time|ሓደ ግዜ እንደገና|አንድ ጊዜ እንደገና
Welcome!|እንቋዕ ብደሓን መጻእካ!|እንኳን ደህና መጣህ!
Tap Start. Every right answer makes your player jump.|ጀምር ጠውቕ። ነፍሲ ወከፍ ቅኑዕ መልሲ ንተጻዋታይካ የዝልሎ።|ጀምርን ንካ። እያንዳንዱ ትክክለኛ መልስ ተጫዋችህን ያዘልለዋል።
More time|ዝያዳ ግዜ|ተጨማሪ ጊዜ
Next question|ቀጻሊ ሕቶ|ቀጣይ ጥያቄ
Automatic|ባዕሉ ይቕጽል|በራሱ ይቀጥላል
With a button|ብመልጎም|በአዝራር
About Winlingo|ብዛዕባ Winlingo|ስለ Winlingo
Senior software engineer|ላዕለዋይ መሃንድስ ሶፍትዌር|ከፍተኛ የሶፍትዌር መሐንዲስ
Founder of Winbaga|መስራቲ Winbaga|የWinbaga መሥራች
Powered by|ብ … ዝተሰርሐ|የተሠራው በ
Office|ቤት ጽሕፈት|ቢሮ
Switzerland|ስዊዘርላንድ|ስዊዘርላንድ
App|ኣፕ|መተግበሪያ
Email|ኢመይል|ኢሜይል
Credits|ምስጋና|ምስጋና
Horse|ፈረስ|ፈረስ
Loading your progress…|ምዕባለኻ ይጽዓን ኣሎ…|እድገትህ እየተጫነ ነው…
Welcome back! Carry on where you stopped.|እንቋዕ ደሓን መጻእካ! ካብ ዝገደፍካዮ ቀጽል።|እንኳን ደህና ተመለስክ! ካቆምክበት ቀጥል።
Press back again to leave the lesson.|ካብ ትምህርቲ ንምውጻእ እንደገና ንድሕሪት ጠውቕ።|ከትምህርቱ ለመውጣት እንደገና ተመለስን ንካ።`.split('\n').map(l => { const [en, ti, am] = l.split('|'); return [en, [ti, am]]; }));

/* Put the translations where the lessons look for them */
GRAMMAR.forEach(g => { const n = GNOTE[g.id].split('\n').map(l => l.split('|')); g.noT = n.slice(0, 2); g.exT = n.slice(2); });

/* Formulas and table words on the grammar pages */
const CELL = Object.fromEntries(`Subject + verb|ፈጻሚ + ግሲ|ባለቤት + ግስ
Subject + verb + accusative object|ፈጻሚ + ግሲ + Akkusativ|ባለቤት + ግስ + Akkusativ
Subject + verb + dative (person) + accusative (thing)|ፈጻሚ + ግሲ + Dativ (ሰብ) + Akkusativ (ነገር)|ባለቤት + ግስ + Dativ (ሰው) + Akkusativ (ነገር)
Noun + genitive article + noun(-s/-es)|ስም + ኣርቲክል ኣብ Genitiv + ስም (-s/-es)|ስም + አርቲክል በGenitiv + ስም (-s/-es)
der / die / das + noun|der / die / das + ስም|der / die / das + ስም
Article + adjective(ending) + noun|ኣርቲክል + ቅጽል (መወዳእታ) + ስም|አርቲክል + ቅጽል (መድረሻ) + ስም
haben / sein … participle (at the end)|haben / sein … Partizip (ኣብ መወዳእታ)|haben / sein … Partizip (መጨረሻ ላይ)
Stem + ending|ሱር + መወዳእታ|ሥር + መድረሻ
Subject + modal verb + … + infinitive|ፈጻሚ + ሞዳል ግሲ + … + ዘይተቐየረ ግሲ|ባለቤት + ሞዳል ግስ + … + ያልተለወጠ ግስ
Verb (position 2) + … + prefix (end)|ግሲ (ካልኣይ ቦታ) + … + ቅድመ-ጥብቆ (መወዳእታ)|ግስ (ሁለተኛ ቦታ) + … + ቅድመ ቅጥያ (መጨረሻ)
Subject + verb + reflexive pronoun|ፈጻሚ + ግሲ + mich / dich / sich …|ባለቤት + ግስ + mich / dich / sich …
Verb + preposition + case|ግሲ + ፕረፖዚሽን + ኬዝ|ግስ + መስተዋድድ + ኬዝ
werden + … + participle|werden + … + Partizip|werden + … + Partizip
Noun, + relative pronoun + … + verb|ስም, + der / die / das + … + ግሲ|ስም, + der / die / das + … + ግስ
Main clause, + connector + subject + … + verb|ቀንዲ ሓሳብ, + መተሓሓዚ + ፈጻሚ + … + ግሲ|ዋና ዓረፍተ ነገር, + አያያዥ + ባለቤት + … + ግስ
Position 1 + VERB + subject + time + manner + place|1ይ ቦታ + ግሲ + ፈጻሚ + መዓስ + ብኸመይ + ናበይ|1ኛ ቦታ + ግስ + ባለቤት + መቼ + እንዴት + ወዴት
plural|ብዙሕ|ብዙ ቁጥር
the|እቲ / እታ|-ው / -ዋ
a|ሓደ / ሓንቲ|አንድ / አንዲት
no|ዋላ ሓደ|ምንም
Article|ኣርቲክል|አርቲክል
Typical endings|ልሙድ መወዳእታ|የተለመደ መድረሻ
Example|ኣብነት|ምሳሌ
-er (people), -ling, -ismus|-er (ሰብ), -ling, -ismus|-er (ሰው), -ling, -ismus
Tense|ግዜ|ጊዜ
Use|መዓስ ንጥቀመሉ|መቼ እንጠቀምበታለን
now, often, planned|ሕጂ፣ ብዙሕ ግዜ፣ መደብ|አሁን፣ ብዙ ጊዜ፣ ዕቅድ
past in speech|ሕሉፍ ኣብ ዘረባ|ያለፈ በንግግር
past in writing|ሕሉፍ ኣብ ጽሑፍ|ያለፈ በጽሑፍ
before another past event|ቅድሚ ካልእ ሕሉፍ|ከሌላ ያለፈ ድርጊት በፊት
future, prediction|መጻኢ፣ ግምት|ወደፊት፣ ግምት
Form|ቅርጺ|ቅርጽ
Present|ህሉው ግዜ|የአሁን ጊዜ
With modal|ምስ ሞዳል ግሲ|ከሞዳል ግስ ጋር
With zu|ምስ zu|ከzu ጋር
weil-clause|ሓረግ ምስ weil|ሐረግ ከweil ጋር
Verb|ግሲ|ግስ
Case|ኬዝ|ኬዝ
Meaning|ትርጉም|ትርጉም
wait for|ምጽባይ|መጠበቅ
think of|ምሕሳብ ብዛዕባ|ስለ … ማሰብ
be pleased about|ብዛዕባ … ምሕጓስ|በ… መደሰት
look forward to|ብሃንቀውታ ምጽባይ|በጉጉት መጠበቅ
dream of|ምሕላም|ማለም
take part in|ምስታፍ|መሳተፍ
Question|ሕቶ|ጥያቄ
Passive|Passiv|Passiv
Result|ውጽኢት|ውጤት
Infinitive|ዘይተቐየረ ግሲ|ያልተለወጠ ግስ
Connector|መተሓሓዚ|አያያዥ
because|ስለ ዝ…|ስለ…
that|ከም ዝ…|እንደ…
if, whenever|እንተ … / … ከሎ|ከ… / … ጊዜ ሁሉ
when (once, in the past)|… ከሎ (ሓደ ግዜ ኣብ ሕሉፍ)|… ሳለ (አንድ ጊዜ፣ ያለፈ)
whether|… ዶ ኣይፋል|… እንደሆነ
although|ዋላ'ኳ|ምንም እንኳ
so that|ምእንቲ ክ…|እንዲ…
before / after|ቅድሚ / ድሕሪ|ከ… በፊት / በኋላ
2 (verb)|2 (ግሲ)|2 (ግስ)
Rest|ዝተረፈ|የቀረው`.split('\n').map(l => { const [e, t, a] = l.split('|'); return [e, [t, a]]; }));
const cellIn = (t, lang) => lang === 'en' ? t : CELL[t]?.[lang === 'ti' ? 0 : 1] || t;
const WEEK = { ti:['ሰንበት','ሰኑይ','ሰሉስ','ረቡዕ','ሓሙስ','ዓርቢ','ቀዳም'], am:['እሑድ','ሰኞ','ማክሰ','ረቡዕ','ሐሙስ','ዓርብ','ቅዳሜ'] };
