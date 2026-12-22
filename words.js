// A line starting with # begins a topic, and every word below it belongs to that topic. Add a new # line to make a new topic.
// One word per line: Irish | English | say it | example | example in English | say the example | teanglann headword (if different)
// Put / between English meanings and notes in (brackets): either meaning is accepted as a typed answer, and notes are ignored.
// A word's saved progress is keyed on its Irish spelling, so edit the other columns or move it to another topic freely.
{let topic='';
window.WORDS = `
# People and family
duine|person|DIN-eh|Is duine deas é.|He is a nice person.|iss DIN-eh jass ay
fear|man|far|Tá an fear ag obair.|The man is working.|taw un far egg UB-er
bean|woman|ban|Tá an bhean ag canadh.|The woman is singing.|taw un van egg KAN-uh
páiste|child|PAWSH-cheh|Tá an páiste ina chodladh.|The child is asleep.|taw un PAWSH-cheh in-uh KHUL-uh
buachaill|boy|BOO-uh-khil|Tá an buachaill ag rith.|The boy is running.|taw un BOO-uh-khil egg rih
cailín|girl|KAL-yeen|Tá an cailín ag gáire.|The girl is laughing.|taw un KAL-yeen egg GAW-ryeh
cara|friend|KAR-uh|Is cara liom í.|She is a friend of mine.|iss KAR-uh lyum ee
teaghlach|family / household|CHY-lukh|Tá teaghlach mór agam.|I have a big family.|taw CHY-lukh more AH-gum
máthair|mother|MAW-hir|Is múinteoir í mo mháthair.|My mother is a teacher.|iss MOON-chore ee muh WAW-hir
athair|father|AH-hir|Tá m'athair sa bhaile.|My father is at home.|taw MAH-hir suh WAL-yeh
mac|son|mok|Tá mac amháin agam.|I have one son.|taw mok uh-WAWN AH-gum
iníon|daughter|in-EEN|Tá iníon amháin aici.|She has one daughter.|taw in-EEN uh-WAWN EK-ee
deartháir|brother|drih-HAWR|An bhfuil deartháir agat?|Do you have a brother?|un will drih-HAWR AH-gut
deirfiúr|sister|drih-FOOR|Tá deirfiúr agam.|I have a sister.|taw drih-FOOR AH-gum
múinteoir|teacher|MOON-chore|Is múinteoir mé.|I am a teacher.|iss MOON-chore may
dochtúir|doctor|DOKH-toor|Tá dochtúir ag teastáil uaim.|I need a doctor.|taw DOKH-toor egg CHASS-taw-il WOO-im
# Home
teach|house|chakh|Tá an teach mór.|The house is big.|taw un chakh more
seomra|room|SHOHM-ruh|Tá an seomra beag.|The room is small.|taw un SHOHM-ruh byug
cistin|kitchen|KISH-chin|Tá sí sa chistin.|She is in the kitchen.|taw shee suh KHISH-chin
doras|door|DUR-us|Dún an doras.|Close the door.|doon un DUR-us
fuinneog|window|fwin-YOHG|Oscail an fhuinneog.|Open the window.|USS-kil un in-YOHG
bord|table|bord|Tá an leabhar ar an mbord.|The book is on the table.|taw un LYOW-er er un mord
cathaoir|chair|KAH-heer|Faigh cathaoir.|Get a chair.|fy KAH-heer
leaba|bed|LYAB-uh|Tá an leaba bog.|The bed is soft.|taw un LYAB-uh bug
eochair|key|UH-khir|Cá bhfuil an eochair?|Where is the key?|kaw will un UH-khir
tine|fire|CHIN-eh|Tá an tine lasta.|The fire is lit.|taw un CHIN-eh LOSS-tuh
solas|light|SUL-us|Cuir as an solas.|Turn off the light.|kwir ass un SUL-us
leithreas|toilet|LEH-rus|Cá bhfuil an leithreas?|Where is the toilet?|kaw will un LEH-rus
fón|phone|fohn|Cá bhfuil m'fhón?|Where is my phone?|kaw will mohn
# Food and drink
bia|food|BEE-uh|Tá an bia blasta.|The food is tasty.|taw un BEE-uh BLOSS-tuh
uisce|water|ISH-keh|Ba mhaith liom uisce.|I would like water.|buh wah lyum ISH-keh
tae|tea|tay|Ar mhaith leat cupán tae?|Would you like a cup of tea?|er wah lyat KUP-awn tay
caife|coffee|KAF-eh|Tae nó caife?|Tea or coffee?|tay noh KAF-eh
bainne|milk|BAN-yeh|Níl aon bhainne fágtha.|There is no milk left.|neel ayn WAN-yeh FAW-kuh
arán|bread|uh-RAWN|Ceannaigh arán, le do thoil.|Buy bread, please.|KYAN-ee uh-RAWN, leh duh hull
im|butter|im|Arán agus im.|Bread and butter.|uh-RAWN AH-guss im
ubh|egg|uv|Ba mhaith liom ubh.|I would like an egg.|buh wah lyum uv
feoil|meat|fyohl|Ní ithim feoil.|I don't eat meat.|nee IH-im fyohl
iasc|fish|EE-usk|Is maith liom iasc.|I like fish.|iss mah lyum EE-usk
práta|potato|PRAW-tuh|Tá na prátaí te.|The potatoes are hot.|taw nuh PRAW-tee cheh
úll|apple|ool|Ith an t-úll.|Eat the apple.|ih un tool
siúcra|sugar|SHOO-kruh|Tá siúcra sa tae.|There is sugar in the tea.|taw SHOO-kruh suh tay
salann|salt|SAL-un|Cuir salann air.|Put salt on it.|kwir SAL-un er
beoir|beer|byohr|Beoir amháin, le do thoil.|One beer, please.|byohr uh-WAWN, leh duh hull
bricfeasta|breakfast|BRIK-fass-tuh|Ith do bhricfeasta.|Eat your breakfast.|ih duh VRIK-fass-tuh
dinnéar|dinner|JIN-yair|Tá an dinnéar réidh.|The dinner is ready.|taw un JIN-yair ray
cupán|cup|KUP-awn|Tá an cupán folamh.|The cup is empty.|taw un KUP-awn FUL-uv
# Places and travel
áit|place|awtch|Is áit álainn í.|It is a beautiful place.|iss awtch AW-lin ee
baile|town / home|BAL-yeh|Is baile beag é.|It is a small town.|iss BAL-yeh byug ay
bóthar|road|BOH-her|Tá an bóthar fada.|The road is long.|taw un BOH-her FAH-duh
bialann|restaurant|BEE-uh-lun|Tá an bhialann lán.|The restaurant is full.|taw un VEE-uh-lun lawn
siopa|shop|SHUP-uh|Tá an siopa dúnta.|The shop is closed.|taw un SHUP-uh DOON-tuh
scoil|school|skull|Tá na páistí ar scoil.|The children are at school.|taw nuh PAWSH-chee er skull
oifig|office|IF-ig|Tá mé san oifig.|I am in the office.|taw may sun IF-ig
ospidéal|hospital|USS-pih-jayl|Tá sé san ospidéal.|He is in the hospital.|taw shay sun USS-pih-jayl
cathair|city|KAH-hir|Is cathair mhór í.|It is a big city.|iss KAH-hir wore ee
tír|country|cheer|Is tír álainn í.|It is a beautiful country.|iss cheer AW-lin ee
Éire|Ireland|AY-reh|Is tír bheag í Éire.|Ireland is a small country.|iss cheer vyug ee AY-reh
páirc|park / field|pawrk|Tá na páistí sa pháirc.|The children are in the park.|taw nuh PAWSH-chee suh fawrk
carr|car|kar|Tá an carr sean.|The car is old.|taw un kar shan
bus|bus|buss|Tá an bus déanach.|The bus is late.|taw un buss JAY-nukh
# Nature and weather
farraige|sea|FAR-ig-eh|Feicim an fharraige.|I see the sea.|FEK-im un AR-ig-eh
trá|beach|traw|Tá an trá go hálainn.|The beach is beautiful.|taw un traw guh HAW-lin
abhainn|river|OW-in|Tá an abhainn domhain.|The river is deep.|taw un OW-in DOW-in
sliabh|mountain|SHLEE-uv|Tá sneachta ar an sliabh.|There is snow on the mountain.|taw SHNYAKH-tuh er un SHLEE-uv
aimsir|weather|AM-shir|Tá an aimsir go maith.|The weather is good.|taw un AM-shir guh mah
grian|sun|GREE-un|Tá an ghrian ag taitneamh.|The sun is shining.|taw un YREE-un egg TAT-nyuv
báisteach|rain|BAWSH-chukh|Tá báisteach ag teacht.|Rain is coming.|taw BAWSH-chukh egg chakht
gaoth|wind|gwee|Tá an ghaoth láidir.|The wind is strong.|taw un ghwee LAW-jir
crann|tree|krawn|Tá an crann ard.|The tree is tall.|taw un krawn ard
bláth|flower|blaw|Is bláth deas é.|It is a nice flower.|iss blaw jass ay
# Animals
madra|dog|MAH-druh|Tá madra mór acu.|They have a big dog.|taw MAH-druh more AH-kuh
cat|cat|kot|Tá cat beag agam.|I have a small cat.|taw kot byug AH-gum
éan|bird|ayn|Tá éan sa chrann.|There is a bird in the tree.|taw ayn suh khrawn
bó|cow|boh|Tá an bhó sa pháirc.|The cow is in the field.|taw un woh suh fawrk
capall|horse|KOP-ul|Tá an capall bán.|The horse is white.|taw un KOP-ul bawn
# Time
am|time|awm|Cén t-am é?|What time is it?|kayn tawm ay
lá|day|law|Lá breá atá ann.|It is a fine day.|law braw uh-TAW awn
oíche|night|EE-heh|Oíche mhaith.|Good night.|EE-heh wah
maidin|morning|MAH-jin|Maidin mhaith.|Good morning.|MAH-jin wah
seachtain|week|SHAKH-tin|Seachtain fhada a bhí ann.|It was a long week.|SHAKH-tin AH-duh uh vee awn
mí|month|mee|Tá mí fágtha.|There is a month left.|taw mee FAW-kuh
bliain|year|BLEE-in|Chaith mé bliain in Éirinn.|I spent a year in Ireland.|khah may BLEE-in in AY-rin
# Body and clothes
ceann|head|kyawn|Tá mo cheann tinn.|My head is sore.|taw muh hyawn cheen
súil|eye|SOO-il|Dún do shúile.|Close your eyes.|doon duh HOO-il-eh
béal|mouth|bayl|Oscail do bhéal.|Open your mouth.|USS-kil duh vayl
lámh|hand|lawv|Nigh do lámha.|Wash your hands.|nih duh LAW-vuh
cos|foot / leg|kuss|Tá mo chos tinn.|My foot is sore.|taw muh khuss cheen
croí|heart|kree|Tá croí maith aige.|He has a good heart.|taw kree mah EG-eh
cóta|coat|KOH-tuh|Cuir ort do chóta.|Put on your coat.|kwir urt duh KHOH-tuh
bróg|shoe|brohg|Cá bhfuil mo bhróga?|Where are my shoes?|kaw will muh WROH-guh
# Everyday things
rud|thing|rud|Is rud maith é.|It is a good thing.|iss rud mah ay
ainm|name|AN-im|Cad is ainm duit?|What is your name?|kod iss AN-im ditch
focal|word|FOK-ul|Cad is brí leis an bhfocal seo?|What does this word mean?|kod iss bree lesh un WOK-ul shuh
leabhar|book|LYOW-er|Tá leabhar maith agam.|I have a good book.|taw LYOW-er mah AH-gum
scéal|story|shkayl|Léigh an scéal seo.|Read this story.|lay un shkayl shuh
airgead|money|AR-ig-ud|Níl airgead agam.|I have no money.|neel AR-ig-ud AH-gum
obair|work (noun)|UB-er|Tá obair le déanamh.|There is work to do.|taw UB-er leh JAY-nuv
ceol|music|kyohl|Is breá liom ceol.|I love music.|iss braw lyum kyohl
Gaeilge|Irish (the language)|GAYL-geh|Tá Gaeilge agam.|I speak Irish.|taw GAYL-geh AH-gum
`.trim().split('\n').flatMap(l=>{if(l[0]==='#'){topic=l.slice(1).trim();return []}
  const [ir,en,say,ex,exEn,exSay,look]=l.split('|');
  return [{id:ir.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s/g,'-'),topic,ir,en,say,ex,exEn,exSay,look:look||ir}]})}
