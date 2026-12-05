/* =====================================================================
   MANDU : LE CONTENU
   Tout ce que Mandu dit, tout le lore et tous les réglages sont ici.
   C'est le seul fichier à ouvrir pour changer un texte.

   Chaque texte existe en 4 langues : fr, nl, en, tr.
   {n} est remplacé par un petit nom tiré au hasard dans NICKS.
   {t} est remplacé par la température.
   ATTENTION : le turc (tr) n'a pas été relu par quelqu'un qui le parle.
   Pour l'ours, toujours « ayıcık », jamais « ayı » seul.

   RÈGLE : aucune promesse au nom de l'ours s'il ne l'a pas dite lui-même (« il viendra », « on ira »,
   « il t'offrira »…). Le reste s'écrit au présent, ou comme un vœu.
   Ses promesses à lui, les seules permises (dites le 2026-12-05) : il l'aime ; il est là ; si elle a
   besoin de lui, il fera tout ; si elle veut retourner à l'école, il fera tout pour l'aider.
   Trois phrases qu'il a validées telles quelles : « il te garde une place » (la Corée),
   « ton ours s'en occupe », « ce lieu ouvre bientôt ».

   Pour tester sans attendre : ajouter à l'adresse ?time=day (ou morning,
   evening, night) et ?wx=rain (ou clear, cloud, snow, storm, fog).
   ===================================================================== */

/* ----- réglages ----- */
const TOPIC='mandu-ay92gdat16lzeio5l9433h';   // canal ntfy secret : celui auquel le téléphone de l'ours est abonné
const RELAY='';                               // adresse du relais (dossier relay/). Remplie : tout passe par lui, TOPIC ne sert plus et Mandu répond avec l'IA. Vide : envoi direct, comme avant.
const START='2026-08-14';                     // premier jour ensemble : sert au compteur de jours
const BDAYS={bear:[1,4],her:[8,4]};           // anniversaires : [mois, jour], jamais l'année
const CITY={name:'',lat:null,lon:null};       // météo : ville et coordonnées. Vide = pas de météo. Visible dans le code public.
const UNLOCK=[10,30,60,100,150];              // cœurs nécessaires pour chaque accessoire de Mandu
const PLATEAU_GOAL=3;                         // plateaux à réussir pour découvrir la Panigale
const WATCHES=6, CANS=6;                      // taille de la collection. Les cachettes sont décrites dans HINTS, plus bas.

const K=(ko,fr,nl,en,tr)=>[ko,{fr,nl,en,tr}]; // phrase coréenne + sa traduction dans chaque langue

/* ----- petits noms, toutes langues mélangées ----- */
const NICKS=['자기야','내 사랑','내 천사','my love','my sunshine','baby','chérie','bébé','mon amour','schatje','liefje','bebeğim','aşkım','canım'];

/* ----- ce que Mandu dit quand on le touche. Sert aussi au mot du jour, dans l'ordre de la liste. ----- */
const MESSAGES={
 fr:[['Coucou {n}. Tu m’as manqué depuis tout à l’heure.'],['{n}, tu es la plus belle chose de ma journée.'],['Respire, {n}. Tu fais déjà de ton mieux, et c’est beaucoup.'],
  ['Ton ours est fier de toi. 화이팅 !'],['Tu as bu de l’eau, {n} ? Mandu trinque avec toi.'],['Avec toi, tout est plus doux, {n}.'],['Ton ours pense à toi, {n}. Oui, là, maintenant.'],
  ['Tu vois l’île là-bas ? C’est celle de ton ours.'],['En coréen, ours se dit 곰. Devine qui c’est.'],['Petit rappel, {n} : tu es très, très aimée.'],
  ['Prends ton temps, {n}. Ici, rien ne presse.'],['Besoin d’être tranquille ? Mandu garde la colline. Reviens quand tu veux.'],['Tu n’as rien à prouver, {n}. Tu es déjà toi, et c’est parfait.'],
  ['Mandu est timide. C’est pour ça qu’il vit dans un panier. Avec toi, il en sort.'],['Ton ours ne compte pas les jours. Enfin si, mais seulement les beaux.'],['À ton rythme, {n}. Les bonnes choses se cuisent à la vapeur : doucement.'],
  ['Tu comptes pour ton ours, {n}. Même quand tu ne dis rien.'],['Aujourd’hui, fais un truc rien que pour toi. Mandu valide.'],['Ton ours est là, {n}. Si tu as besoin de lui, il fera tout.']],
 nl:[['Hé {n}. Ik heb je gemist sinds daarnet.'],['{n}, jij bent het mooiste van mijn dag.'],['Adem even, {n}. Je doet al je best, en dat is veel.'],
  ['Je beer is trots op je. 화이팅!'],['Heb je al water gedronken, {n}? Mandu proost mee.'],['Met jou is alles zachter, {n}.'],['Je beer denkt aan je, {n}. Ja, nu.'],
  ['Zie je dat eiland daar? Daar woont je beer.'],['In het Koreaans is beer 곰. Raad eens wie dat is.'],['Kleine herinnering, {n}: er wordt heel veel van je gehouden.'],
  ['Neem je tijd, {n}. Hier heeft niets haast.'],['Even rust nodig? Mandu past op de heuvel. Kom terug wanneer je wilt.'],['Je hoeft niets te bewijzen, {n}. Je bent al jezelf, en dat is perfect.'],
  ['Mandu is verlegen. Daarom woont hij in een mandje. Bij jou komt hij eruit.'],['Je beer telt de dagen niet. Nou ja, wel, maar alleen de mooie.'],['Op jouw tempo, {n}. Goede dingen worden gestoomd: rustig aan.'],
  ['Je bent belangrijk voor je beer, {n}. Ook als je niets zegt.'],['Doe vandaag iets alleen voor jezelf. Mandu keurt het goed.'],['Je beer is er voor je, {n}. Als je hem nodig hebt, doet hij alles.']],
 en:[['Hi {n}. I’ve missed you since a minute ago.'],['{n}, you are the best part of my day.'],['Breathe, {n}. You’re already doing your best, and that’s a lot.'],
  ['Your bear is proud of you. 화이팅!'],['Did you drink water, {n}? Cheers from Mandu.'],['Everything is softer with you, {n}.'],['Your bear is thinking of you, {n}. Yes, right now.'],
  ['See that island over there? That’s where your bear lives.'],['In Korean, bear is 곰. Guess who that is.'],['Soft reminder, {n}: you are very, very loved.'],
  ['Take your time, {n}. Nothing is in a hurry here.'],['Need some quiet? Mandu will mind the hill. Come back whenever you like.'],['You have nothing to prove, {n}. You are already you, and that’s perfect.'],
  ['Mandu is shy. That’s why he lives in a basket. With you, he comes out.'],['Your bear doesn’t count the days. Well, he does, but only the good ones.'],['At your own pace, {n}. Good things are steamed: slowly.'],
  ['You matter to your bear, {n}. Even when you say nothing.'],['Today, do one thing just for you. Mandu approves.'],['Your bear is here for you, {n}. If you need him, he’ll do anything.']],
 tr:[['Selam {n}. Seni özledim.'],['{n}, günümün en güzel yanı sensin.'],['Derin bir nefes al, {n}. Elinden geleni yapıyorsun, bu çok şey.'],
  ['Ayıcığın seninle gurur duyuyor. 화이팅!'],['Su içtin mi, {n}? Mandu da seninle içiyor.'],['Seninle her şey daha güzel, {n}.'],['Ayıcığın seni düşünüyor, {n}. Evet, şu an.'],
  ['Şuradaki adayı görüyor musun? Ayıcığın orada yaşıyor.'],['Korecede ayıcık 곰 demek. Bil bakalım kim?'],['Küçük bir hatırlatma, {n}: çok ama çok seviliyorsun.'],
  ['Acele etme, {n}. Burada hiçbir şeyin acelesi yok.'],['Biraz sessizlik mi lazım? Tepeye Mandu bakar. İstediğin zaman dön.'],['Kanıtlaman gereken hiçbir şey yok, {n}. Sen zaten sensin, bu da mükemmel.'],
  ['Mandu utangaçtır. O yüzden sepette yaşıyor. Senin yanında dışarı çıkıyor.'],['Ayıcığın günleri saymıyor. Aslında sayıyor, ama sadece güzel olanları.'],['Kendi hızında, {n}. Güzel şeyler buharda pişer: yavaş yavaş.'],
  ['Ayıcığın için çok değerlisin, {n}. Hiçbir şey söylemesen bile.'],['Bugün sadece kendin için bir şey yap. Mandu onaylıyor.'],['Ayıcığın senin için burada, {n}. Ona ihtiyacın olursa her şeyi yapar.']],
 ko:[K('자기야, 사랑해','mon amour, je t’aime','schat, ik hou van je','honey, I love you','aşkım, seni seviyorum'),K('보고 싶어','tu me manques','ik mis je','I miss you','seni özledim'),
  K('오늘도 수고했어','aujourd’hui aussi, tu as bien travaillé','je hebt het vandaag weer goed gedaan','you did so well today too','bugün de çok iyiydin'),
  K('밥 먹었어?','tu as mangé ?','heb je al gegeten?','have you eaten?','yemek yedin mi?'),K('화이팅!','courage, tu vas y arriver !','zet ’m op!','you’ve got this!','başaracaksın!'),
  K('너는 내 전부야','tu es tout pour moi','jij bent mijn alles','you are my everything','sen benim her şeyimsin'),K('내 천사, 예뻐','mon ange, tu es belle','mijn engel, je bent mooi','my angel, you’re pretty','meleğim, çok güzelsin'),
  K('곰은 너를 사랑해','l’ours t’aime','de beer houdt van je','the bear loves you','ayıcık seni seviyor')]};

/* ----- petits mots qui s'envolent quand on touche l'écran ----- */
const STICKERS={fr:['amour','bisou','câlin','곰','자기야'],nl:['liefde','kusje','knuffel','곰','자기야'],en:['love','kiss','hug','곰','자기야'],tr:['aşk','öpücük','sarıl','곰','자기야']};

/* ----- bonjour selon l'heure ----- */
const GREET={
 morning:{fr:[['Bonjour {n}. Bien dormi ?']],nl:[['Goedemorgen {n}. Lekker geslapen?']],en:[['Good morning, {n}.']],tr:[['Günaydın {n}. İyi uyudun mu?']],ko:[K('좋은 아침, 자기야','bonjour, mon amour','goedemorgen, schat','good morning, honey','günaydın aşkım')]},
 day:{fr:[['Coucou {n}. Je t’attendais.']],nl:[['Hé {n}. Ik zat al op je te wachten.']],en:[['Oh, it’s you, {n}. Best part of my day.']],tr:[['Selam {n}. Seni bekliyordum.']],ko:[K('안녕, 내 사랑','coucou, mon amour','hoi, mijn liefste','hi, my love','selam aşkım')]},
 evening:{fr:[['Bonsoir {n}. Raconte-moi ta journée.']],nl:[['Goedenavond {n}. Hoe was je dag?']],en:[['Evening, {n}. Come sit with me.']],tr:[['İyi akşamlar {n}. Günün nasıl geçti?']],ko:[K('오늘도 수고했어','aujourd’hui aussi, tu as bien travaillé','je hebt het vandaag weer goed gedaan','you did so well today too','bugün de çok iyiydin')]},
 night:{fr:[['Regarde là-haut : la Grande Ourse. Ton ours veille sur toi.']],nl:[['Kijk omhoog: de Grote Beer. Je beer waakt over je.']],en:[['Look up: the Great Bear. Your bear is watching over you.']],tr:[['Yukarı bak: Büyük Ayı takımyıldızı. Ayıcığın seni düşünüyor.']],ko:[K('잘 자, 좋은 꿈 꿔','dors bien, fais de beaux rêves','slaap lekker, droom zacht','sleep well, sweet dreams','iyi geceler, tatlı rüyalar')]}};

/* ----- la vraie météo, dite par Mandu ----- */
const WEATHER={
 clear:{fr:'Ciel tout dégagé chez toi, {n}. {t}°.',nl:'Helemaal helder bij jou, {n}. {t}°.',en:'Clear skies over you, {n}. {t}°.',tr:'Gökyüzü açık, {n}. {t}°.'},
 cloud:{fr:'C’est gris dehors, {n}. Ici, il fait doux.',nl:'Het is grijs buiten, {n}. Hier is het zacht.',en:'Grey outside, {n}. It’s cosy in here.',tr:'Dışarısı gri, {n}. Burası sıcacık.'},
 rain:{fr:'Il pleut chez toi, {n}. Viens sous mon parapluie.',nl:'Het regent bij jou, {n}. Kom onder mijn paraplu.',en:'It’s raining on you, {n}. Come under my umbrella.',tr:'Orada yağmur yağıyor, {n}. Şemsiyemin altına gel.'},
 snow:{fr:'Il neige, {n} ! Mets ton écharpe.',nl:'Het sneeuwt, {n}! Doe je sjaal om.',en:'It’s snowing, {n}! Wear your scarf.',tr:'Kar yağıyor, {n}! Atkını tak.'},
 storm:{fr:'Ça gronde dehors. Reste avec moi, {n}.',nl:'Het onweert buiten. Blijf bij mij, {n}.',en:'Thunder outside. Stay with me, {n}.',tr:'Dışarıda gök gürlüyor. Benimle kal, {n}.'},
 fog:{fr:'Du brouillard partout. Même le phare plisse les yeux.',nl:'Overal mist. Zelfs de vuurtoren knijpt zijn ogen dicht.',en:'Fog everywhere. Even the lighthouse is squinting.',tr:'Her yer sis. Deniz feneri bile gözlerini kısıyor.'},
 cold:{fr:'{t}° dehors, {n}. Couvre-toi bien.',nl:'{t}° buiten, {n}. Kleed je warm aan.',en:'{t}° out there, {n}. Wrap up warm.',tr:'Dışarısı {t}°, {n}. Sıkı giyin.'},
 hot:{fr:'{t}° ! Bois de l’eau, {n}. Mandu trinque avec toi.',nl:'{t}°! Drink water, {n}. Mandu proost mee.',en:'{t}°! Drink water, {n}. Cheers from Mandu.',tr:'{t}°! Su iç, {n}. Mandu da seninle içiyor.'}};

/* ----- câlin, journée nulle, fais-moi rire ----- */
const HUG={fr:[['Câlin d’ours, {n}. Je te serre fort, fort, fort.'],['Viens là, {n}. On ne bouge plus.'],['Câlin livré. Signé ton ours.'],['Je te garde au chaud, {n}. Spécialité de la maison.']],
 nl:[['Berenknuffel, {n}. Dikke, dikke knuffel.'],['Kom hier, {n}. Even niet bewegen.'],['Knuffel bezorgd. Getekend: je beer.'],['Ik hou je warm, {n}. Specialiteit van het huis.']],
 en:[['Bear hug, {n}. Biggest squeeze.'],['Come here, {n}. Nobody move.'],['Hug delivered. Signed, your bear.'],['Keeping you warm, {n}. House speciality.']],
 tr:[['Ayıcık kucaklaması, {n}. Sımsıkı sarılıyorum.'],['Gel buraya, {n}. Kıpırdamak yok.'],['Kucak teslim edildi. İmza: ayıcığın.'],['Seni sıcak tutuyorum, {n}. Evin spesiyali.']],
 ko:[K('안아줄게','je te prends dans mes bras','ik knuffel je','I’ll hug you','sana sarılacağım')]};
const RAIN={fr:['Journée pourrie, {n} ? Viens sous mon parapluie.','Ça va passer. Tu n’as pas à être forte tout le temps.','Et ton ours t’aime, même les jours gris.'],
 nl:['Rotdag gehad, {n}? Kom onder mijn paraplu.','Het gaat voorbij. Je hoeft niet altijd sterk te zijn.','En je beer houdt van je, ook op grijze dagen.'],
 en:['Rough day, {n}? Come under my umbrella.','It will pass. You don’t have to be strong all the time.','And your bear loves you, on grey days too.'],
 tr:['Kötü bir gün mü, {n}? Şemsiyemin altına gel.','Geçecek. Her zaman güçlü olmak zorunda değilsin.','Ve ayıcığın seni gri günlerde de seviyor.']};
/* « Journée nulle » : elle dit laquelle. RAIN, au-dessus, sert pour « juste nulle ». Même forme : trois phrases. */
const BAD={
 tired:{fr:['Fatiguée, {n} ? Pose ton sac. Ici, personne ne te demande rien.','Tu as assez donné pour aujourd’hui. Le reste attendra demain.','Et ton ours est fier de toi, même les jours à plat.'],
  nl:['Moe, {n}? Zet je tas neer. Hier vraagt niemand iets van je.','Je hebt genoeg gegeven voor vandaag. De rest wacht tot morgen.','En je beer is trots op je, ook op lege dagen.'],
  en:['Tired, {n}? Put your bag down. Nobody asks anything of you here.','You gave enough for today. The rest can wait until tomorrow.','And your bear is proud of you, even on empty days.'],
  tr:['Yorgun musun, {n}? Çantanı bırak. Burada kimse senden bir şey istemiyor.','Bugün için yeterince verdin. Gerisi yarına kalsın.','Ve ayıcığın seninle gurur duyuyor, böyle günlerde bile.']},
 sad:{fr:['Triste, {n} ? Viens sous mon parapluie. Pas besoin d’expliquer.','Tu as le droit de pleurer. Je ne fonds pas, je suis déjà cuit.','Et ton ours t’aime, surtout les jours comme ça.'],
  nl:['Verdrietig, {n}? Kom onder mijn paraplu. Je hoeft niets uit te leggen.','Je mag huilen. Ik smelt niet, ik ben al gestoomd.','En je beer houdt van je, juist op dagen als deze.'],
  en:['Sad, {n}? Come under my umbrella. No need to explain.','You’re allowed to cry. I won’t melt, I’m already steamed.','And your bear loves you, especially on days like this.'],
  tr:['Üzgün müsün, {n}? Şemsiyemin altına gel. Anlatmana gerek yok.','Ağlayabilirsin. Ben erimem, zaten buharda piştim.','Ve ayıcığın seni seviyor, özellikle böyle günlerde.']},
 angry:{fr:['Énervée, {n} ? Râle un bon coup. Mandu encaisse.','Souffle un grand coup. Ce qui t’a énervée ne mérite pas ta soirée.','Et ton ours est de ton côté.'],
  nl:['Boos, {n}? Mopper maar. Mandu kan ertegen.','Blaas het er even uit. Wat je boos maakte, verdient je avond niet.','En je beer staat aan jouw kant.'],
  en:['Angry, {n}? Go on, rant. Mandu can take it.','Let it all out. What annoyed you doesn’t deserve your evening.','And your bear is on your side.'],
  tr:['Sinirli misin, {n}? Hadi, söylen. Mandu dayanır.','Derin bir nefes ver. Seni kızdıran şey akşamını hak etmiyor.','Ve ayıcığın senin tarafında.']},
 stress:{fr:['Stressée, {n} ? On ralentit. Une chose à la fois.','Inspire avec moi… et souffle. Encore une fois.','Tu vas y arriver. Ton ours n’en doute pas une seconde.'],
  nl:['Gestrest, {n}? We doen rustig aan. Eén ding tegelijk.','Adem met me in… en blaas uit. Nog een keer.','Het gaat je lukken. Je beer twijfelt er geen seconde aan.'],
  en:['Stressed, {n}? We slow down. One thing at a time.','Breathe in with me… and out. Once more.','You’ll make it. Your bear doesn’t doubt it for a second.'],
  tr:['Stresli misin, {n}? Yavaşlıyoruz. Her şey sırayla.','Benimle nefes al… ve ver. Bir kez daha.','Başaracaksın. Ayıcığının bundan hiç şüphesi yok.']}};
const OKAY=K('괜찮아','ça va aller','het komt goed','it’s okay','her şey yoluna girecek');
/* « Fais-moi rire » : [la phrase, la chute]. Dites dans l'ordre, une par appui. La première fait tomber Mandu ; la quatrième sert aussi à la salle. */
const JOKES={fr:[['Je suis tombé pour toi.','Littéralement. Regarde.'],['On dit que je suis farci de bêtises.','Faux : je suis farci d’amour.'],['Un ours et un ravioli entrent dans un bar.','Le ravioli rentre à la maison dans la poche de l’ours.'],['Ton ours est allé à la salle.','Puis au McDo. L’équilibre.'],
  ['Ton ours a six montres.','Il est quand même en retard.'],['Pourquoi ton ours passe le permis moto ?','Parce qu’en barque, il ne dépasse personne.'],['L’inspecteur Hibou m’a fait passer le plateau.','Recalé : je ne roule que dans mon panier.'],
  ['J’avoue : j’ai goûté ta Red Bull.','Pas d’ailes. Juste un peu plus de vapeur.'],['Ton ours dit qu’il n’a jamais froid.','Il le dit en claquant des dents.'],['J’ai fait la sieste dans ton rice cooker.','Cinq étoiles. Un peu chaud vers midi.'],
  ['J’ai appris la choré de ta chanson préférée.','Sans jambes. Respecte l’effort.'],['Ta chicha : double pomme, menthe, Red Bull dans l’eau.','Ma recette : de l’eau chaude et un panier.'],
  ['Que dit un citron qui braque une banque ?','Plus un zeste !'],['Quel fruit les poissons détestent ?','La pêche.'],['Pourquoi les canards sont toujours à l’heure ?','Ils sont dans l’étang.'],
  ['Que dit une noisette qui tombe à l’eau ?','Je me noix !'],['Qu’est-ce qui est jaune et qui attend ?','Jonathan.'],['Que dit une tasse dans un ascenseur ?','Je veux mon thé.'],
  ['Quel est le comble pour un électricien ?','Ne pas être au courant.'],['Un chat tombe dans un pot de peinture, le jour de Noël.','Ça fait un chat-peint de Noël.'],
  ['Comment une moto dit bonjour à une autre ?','Salut, mon pot.'],['Mandu a un secret pour rester calme.','Jamais sous pression. Toujours à la vapeur.'],
  ['Que fait une vache quand elle ferme les yeux ?','Du lait concentré.'],['Pourquoi les poissons vivent dans l’eau salée ?','Parce que l’eau poivrée les fait éternuer.'],
  ['Que dit un escargot sur le dos d’une tortue ?','Youhou, ça décoiffe !'],['Pourquoi les plongeurs plongent-ils en arrière ?','En avant, ils tombent dans le bateau.'],
  ['Comment appelle-t-on un chien sans pattes ?','On ne l’appelle pas. On va le chercher.'],['Que se disent deux chats amoureux ?','On est félins pour l’autre.'],
  ['Que dit un zéro à un huit ?','Sympa, ta ceinture.'],['C’est quoi, un canif ?','Un petit fien.']],
 nl:[['Ik ben voor je gevallen.','Letterlijk. Kijk maar.'],['Ze zeggen dat ik vol onzin zit.','Fout. Ik zit vol liefde. En een beetje ui.'],['Een beer en een dumpling lopen een café in.','De dumpling gaat naar huis in de zak van de beer.'],['Je beer ging naar de sportschool.','En daarna naar de McDonald’s. Balans.'],
  ['Je beer heeft zes horloges.','En toch is hij te laat.'],['Waarom haalt je beer zijn motorrijbewijs?','Omdat hij in een roeiboot niemand inhaalt.'],['Inspecteur Uil liet mij het examen doen.','Gezakt. Ik rol alleen in mijn mandje.'],
  ['Bekentenis: ik heb van je Red Bull geproefd.','Geen vleugels. Alleen wat meer stoom.'],['Je beer zegt dat hij het nooit koud heeft.','Hij zegt het klappertandend.'],['Ik heb een dutje gedaan in je rijstkoker.','Vijf sterren. Rond het middaguur wel wat warm.'],
  ['Ik heb de dans van je lievelingsliedje geleerd.','Zonder benen. Respecteer de inzet.'],['Jouw shisha: dubbele appel, munt, Red Bull in het water.','Mijn recept: heet water en een mandje.'],
  ['Hoe noem je een beer op een brommer?','Een brombeer.'],['Wat is wit en ontploft?','Een boemkool.'],['Wat is groen en glijdt van de berg?','Een skiwi.'],
  ['Wat is geel en weegt niets?','Lichtgeel.'],['Wat is oranje en wandelt door het bos?','Een wandarijn.'],['Twee tomaten steken over. Eentje wordt geplet.','Zegt de ander: kom op, ketchup!'],
  ['Wat eet een spook het liefst?','Spookhetti.'],['Hoe laat is het als er een olifant op je hek zit?','Tijd voor een nieuw hek.'],
  ['Wat zegt de ene muur tegen de andere?','Ik zie je op de hoek.'],['Waarom is Mandu nooit gestrest?','Hij blaast gewoon stoom af.'],
  ['Waarom zwemmen vissen in zout water?','Van peper moeten ze niezen.'],['Wat is rood en gaat op en neer?','Een tomaat in de lift.'],
  ['Hoe noem je een hond die kan goochelen?','Een labracadabrador.'],['Wat zegt een nul tegen een acht?','Mooie riem!'],
  ['Hoe noem je een boemerang die niet terugkomt?','Een stok.'],['Het is zwart-wit en maakt veel lawaai.','Een zebra met een drumstel.'],
  ['Wat zei de ene kaars tegen de andere?','Zullen we vanavond uitgaan?'],['Waarom heeft een giraf zo’n lange nek?','Omdat zijn hoofd zo ver van zijn lijf zit.']],
 en:[['I fell for you.','Literally. Look.'],['People say I’m full of nonsense.','Wrong. I’m stuffed with love. And a little garlic.'],['A bear and a dumpling walk into a bar.','The dumpling goes home in the bear’s pocket.'],['Your bear went to the gym.','Then to McDonald’s. Balance.'],
  ['Your bear owns six watches.','He is still late.'],['Why is your bear getting a bike licence?','Because in a rowing boat, he overtakes no one.'],['Inspector Owl made me take the test.','Failed. I only roll inside my basket.'],
  ['Confession: I tried your Red Bull.','No wings. Just a bit more steam.'],['Your bear says he never gets cold.','He says it with his teeth chattering.'],['I took a nap in your rice cooker.','Five stars. A bit warm around noon.'],
  ['I learned the dance to your favourite song.','Without legs. Respect the effort.'],['Your shisha: double apple, mint, Red Bull in the water.','My recipe: hot water and a basket.'],
  ['What do you call a bear with no teeth?','A gummy bear.'],['What do you call a fake noodle?','An impasta.'],['Why did the scarecrow win a prize?','He was outstanding in his field.'],
  ['What do you call cheese that isn’t yours?','Nacho cheese.'],['Why can’t a bike stand up on its own?','It’s two-tired.'],['What did the ocean say to the shore?','Nothing. It just waved.'],
  ['I’m reading a book about anti-gravity.','I can’t put it down.'],['Why don’t eggs tell jokes?','They’d crack each other up.'],
  ['What’s a dumpling’s favourite music?','Wrap.'],['How do you organise a party in space?','You planet.'],
  ['Why did the tomato turn red?','It saw the salad dressing.'],['Why don’t skeletons fight each other?','They don’t have the guts.'],
  ['What’s orange and sounds like a parrot?','A carrot.'],['What do you call a fish in a bow tie?','Sofishticated.'],
  ['Why are lift jokes so good?','They work on many levels.'],['How does a penguin build its house?','Igloos it together.'],
  ['What do you call a pile of cats?','A meowntain.'],['I only know 25 letters of the alphabet.','I don’t know y.']],
 tr:[['Sana vuruldum.','Hem de yere serildim. Bak.'],['İçim saçmalık dolu diyorlar.','Yanlış. İçim sevgi dolu. Bir de biraz soğan.'],['Bir ayıcık ile bir mantı bir kafeye girer.','Mantı eve ayıcığın cebinde döner.'],['Ayıcığın spor salonuna gitti.','Sonra da McDonald’s’a. Denge.'],
  ['Ayıcığının altı saati var.','Yine de geç kalıyor.'],['Ayıcığın neden motosiklet ehliyeti alıyor?','Çünkü kayıkla kimseyi sollayamıyor.'],['Müfettiş Baykuş beni de sınava soktu.','Kaldım. Ben sadece sepetimde yuvarlanıyorum.'],
  ['İtiraf: Red Bull’undan bir yudum aldım.','Kanat çıkmadı. Sadece biraz daha buhar.'],['Ayıcığın hiç üşümediğini söylüyor.','Bunu dişleri takırdarken söylüyor.'],['Pilav makinende biraz kestirdim.','Beş yıldız. Öğlene doğru biraz sıcak.'],
  ['En sevdiğin şarkının dansını öğrendim.','Bacaklarım yok. Emeğe saygı.'],['Senin nargilen: çift elma, nane, suda Red Bull.','Benim tarifim: sıcak su ve bir sepet.'],
  ['Adamın biri gülmüş.','Bahçeye dikmişler.'],['Geçen gün taksi çevirdim.','Hâlâ dönüyor.'],['Röntgen filmi çektirdim.','Yarın vizyona giriyor.'],
  ['Karda yürüyen adama ne denir?','Karabasan.'],['Seven unutmaz.','Eight unutur.'],['Çiçeğin biri solmuş.','Öbürü de sağ.'],
  ['Türkiye’nin en yeni şehri hangisi?','Nevşehir.'],['Çok terlemişsin.','Dur, sana terlik getireyim.'],
  ['Tebrikler, kazandınız!','Şimdi de tencere oldunuz.'],['Kalbinin sesini dinle.','Güzel şarkıysa bana da gönder.'],
  ['Yılanlardan korkma.','Yılmayanlardan kork.'],['Kaba kuvvet uygulama.','Kap kırılabilir.'],
  ['Baraj dendi mi…','Akan sular durur.'],['Ayakkabıcı “sıkıyorsa almayın” dedi.','Ben de korktum, aldım.'],
  ['Top ağlarda.','Ben ağlamaklı.'],['Elektrikler kesildi.','Yara bandı getirin.'],
  ['Padişah tahta çıkınca ne yapmış?','Tahtayı yerine takmış.'],['Matematik kitabı neden üzgün?','Çünkü çok problemi var.']]};

/* 아재개그 : les jeux de mots coréens, les mêmes dans toutes les langues. La phrase, puis la chute avec son explication.
   Mandu en glisse une toutes les trois blagues. Douze pour l'instant ; en ajouter ici suffit (le carnet compte tout seul). */
const AJAE=[
 [K('곰은 사과를 어떻게 먹을까?','Comment un ours mange-t-il une pomme ?','Hoe eet een beer een appel?','How does a bear eat an apple?','Bir ayıcık elmayı nasıl yer?'),
  K('베어 먹지!','« Be-eo meokji » : en croquant dedans. Et « be-eo » se dit comme bear.','“Be-eo meokji”: met een flinke hap. En “be-eo” klinkt als bear.','“Be-eo meokji”: by biting into it. And “be-eo” sounds like bear.','“Be-eo meokji”: ısırarak. “Be-eo” da bear gibi okunur.')],
 [K('물고기의 반대말은?','Le contraire de « mulgogi », le poisson ?','Het tegenovergestelde van “mulgogi”, vis?','The opposite of “mulgogi”, fish?','“Mulgogi”nin, yani balığın tersi ne?'),
  K('불고기!','Bulgogi ! « Mul », c’est l’eau. « Bul », c’est le feu.','Bulgogi! “Mul” is water. “Bul” is vuur.','Bulgogi! “Mul” is water. “Bul” is fire.','Bulgogi! “Mul” su demek, “bul” ateş.')],
 [K('소금의 유통기한은?','La date limite du sel ?','De houdbaarheidsdatum van zout?','The use-by date of salt?','Tuzun son kullanma tarihi ne?'),
  K('천일염!','« Cheonil-yeom », le sel de mer. À l’oreille : le sel de mille jours.','“Cheonil-yeom”, zeezout. Het klinkt als: zout van duizend dagen.','“Cheonil-yeom”, sea salt. It sounds like: thousand-day salt.','“Cheonil-yeom”, deniz tuzu. Kulağa “bin günlük tuz” gibi gelir.')],
 [K('오리가 얼면?','Un canard qui gèle, ça donne quoi ?','Wat krijg je als een eend bevriest?','What do you get when a duck freezes?','Bir ördek donarsa ne olur?'),
  K('언덕!','« Eon », gelé. « Deok », duck. Et « eondeok », c’est une colline. Comme la mienne.','“Eon” is bevroren, “deok” is duck. En “eondeok” is een heuvel. Zoals de mijne.','“Eon” means frozen, “deok” is duck. And “eondeok” is a hill. Like mine.','“Eon” donmuş, “deok” duck. “Eondeok” ise tepe demek. Benimki gibi.')],
 [K('세상에서 제일 뜨거운 과일은?','Le fruit le plus chaud du monde ?','Het heetste fruit ter wereld?','The hottest fruit in the world?','Dünyanın en sıcak meyvesi ne?'),
  K('천도복숭아!','« Cheondo-boksunga », la nectarine. À l’oreille : la pêche à mille degrés.','“Cheondo-boksunga”, de nectarine. Het klinkt als: perzik van duizend graden.','“Cheondo-boksunga”, the nectarine. It sounds like: thousand-degree peach.','“Cheondo-boksunga”, nektarin. Kulağa “bin derecelik şeftali” gibi gelir.')],
 [K('우유가 넘어지면?','Du lait qui tombe, ça dit quoi ?','Wat zegt melk als het omvalt?','What does milk say when it falls over?','Süt düşünce ne der?'),
  K('아야!','Couche 우유 sur le côté : ça donne 아야. Et « aya », c’est « aïe ».','Leg 우유 op zijn kant en je krijgt 아야. En “aya” betekent “au”.','Tip 우유 on its side and you get 아야. And “aya” means “ouch”.','우유’yu yan yatır: 아야 olur. “Aya” da “ay!” demek.')],
 [K('차가 놀라면?','Une voiture qui sursaute, ça donne quoi ?','Wat krijg je als een auto schrikt?','What do you get when a car gets startled?','Bir araba irkilirse ne olur?'),
  K('카놀라유!','« Ka-nolla-yu », l’huile de colza. À l’oreille : « car » + « nolla », surpris.','“Ka-nolla-yu”, koolzaadolie. Het klinkt als: car + “nolla”, geschrokken.','“Ka-nolla-yu”, canola oil. It sounds like: car + “nolla”, startled.','“Ka-nolla-yu”, kanola yağı. Kulağa “car” + “nolla” (irkilmiş) gibi gelir.')],
 [K('소는 어떻게 웃을까?','Comment rit une vache ?','Hoe lacht een koe?','How does a cow laugh?','Bir inek nasıl güler?'),
  K('우하하!','« U-haha ! » Le « u » de « uyu », le lait, veut dire vache.','“U-haha!” De “u” van “uyu”, melk, betekent koe.','“U-haha!” The “u” in “uyu”, milk, means cow.','“U-haha!” “Uyu”daki, yani sütteki “u” inek demek.')],
 [K('오리를 생으로 먹으면?','Un canard mangé cru, ça donne quoi ?','Wat krijg je als je eend rauw eet?','What do you get if you eat duck raw?','Ördeği çiğ yersen ne olur?'),
  K('회오리!','« Hoe-ori », une tornade. « Hoe », c’est le poisson cru. « Ori », le canard.','“Hoe-ori”, een wervelwind. “Hoe” is rauwe vis, “ori” is eend.','“Hoe-ori”, a whirlwind. “Hoe” is raw fish, “ori” is duck.','“Hoe-ori”, hortum. “Hoe” çiğ balık, “ori” ördek.')],
 [K('고기 먹을 때마다 따라오는 개는?','Quel chien te suit chaque fois que tu manges de la viande ?','Welke hond komt mee telkens als je vlees eet?','Which dog follows you every time you eat meat?','Her et yediğinde peşinden gelen köpek hangisi?'),
  K('이쑤시개!','« I-ssusi-gae », le cure-dent. « Gae » veut dire chien.','“I-ssusi-gae”, de tandenstoker. “Gae” betekent hond.','“I-ssusi-gae”, the toothpick. “Gae” means dog.','“I-ssusi-gae”, kürdan. “Gae” köpek demek.')],
 [K('세상에서 가장 쉬운 숫자는?','Le nombre le plus facile du monde ?','Het makkelijkste getal ter wereld?','The easiest number in the world?','Dünyanın en kolay sayısı ne?'),
  K('십구만!','« Sip-gu-man », 190 000. À l’oreille : « swipguman », trop facile.','“Sip-gu-man”, 190.000. Het klinkt als “swipguman”: makkie.','“Sip-gu-man”, 190,000. It sounds like “swipguman”: easy.','“Sip-gu-man”, 190.000. Kulağa “swipguman” gibi gelir: çok kolay.')],
 [K('사과가 웃으면?','Une pomme qui rit, ça donne quoi ?','Wat krijg je als een appel lacht?','What do you get when an apple laughs?','Bir elma gülerse ne olur?'),
  K('풋사과!','« Put-sagwa », la pomme verte. « Put ! », c’est un petit rire étouffé.','“Put-sagwa”, een groene appel. “Put!” is een ingehouden lachje.','“Put-sagwa”, a green apple. “Put!” is a little snort of laughter.','“Put-sagwa”, yeşil elma. “Put!” bıyık altından gülme sesi.')]];

/* ----- rêves et projets : étoile filante sur la colline, et lieux pas encore ouverts sur la carte -----
   ordre : 0 Panigale, 1 permis et R7, 2 Lamborghini, 3 son école, 4 la Corée, 5 Paris à Noël, 6 les macarons en Maybach, 7 son vrai rêve, dit par lui le 2026-12-05 (toujours ajouter à la fin : le garage et la carte comptent sur les numéros) */
const DREAMS={fr:[['Vœu n° 1 : une Panigale V4S rouge. Toi devant, ton ours derrière. Ou l’inverse.'],['Ton ours passe son permis moto. D’abord une R7. Son rêve : rouler à deux.'],
  ['Ton ours rêve de plusieurs Lamborghini. Moi je rêve d’y monter dans ta poche.'],['Ton école, {n}. Si tu veux y retourner, ton ours fera tout pour t’aider. Promis. 화이팅 !'],
  ['La Corée, l’an prochain. Il te garde une place, et tu as tout le temps d’y réfléchir.'],['Paris à Noël, les lumières, et des macarons à goûter un par un.'],['Vœu de ton ours : des macarons Ladurée, à l’arrière d’une Maybach.'],
  ['Le rêve de ton ours : plusieurs Lamborghini, une belle maison, plein de montres, sa famille qui va bien. Et surtout, vivre tout ça avec toi.']],
 nl:[['Wens 1: een rode Panigale V4S. Jij voorop, je beer achterop. Of andersom.'],['Je beer haalt zijn motorrijbewijs. Eerst een R7. Zijn droom: samen rijden.'],
  ['Je beer droomt van meerdere Lamborghini’s. Ik droom ervan mee te rijden in jouw zak.'],['Jouw school, {n}. Als je terug wilt, doet je beer er alles aan om je te helpen. Beloofd. 화이팅!'],
  ['Korea, volgend jaar. Hij houdt een plekje voor je vrij, en je hebt alle tijd om erover na te denken.'],['Parijs met kerst, de lichtjes, en macarons om één voor één te proeven.'],['Wens van je beer: macarons van Ladurée, achter in een Maybach.'],
  ['De droom van je beer: meerdere Lamborghini’s, een mooi huis, veel horloges, een gezonde familie. En vooral: dit alles samen met jou.']],
 en:[['Wish no. 1: a red Panigale V4S. You in front, your bear behind. Or the other way round.'],['Your bear is getting his bike licence. First an R7. His dream: riding together.'],
  ['Your bear dreams of several Lamborghinis. I dream of riding along in your pocket.'],['Your school, {n}. If you want to go back, your bear will do everything to help you. Promise. 화이팅!'],
  ['Korea, next year. He’s saving you a seat, and you have all the time you need to think about it.'],['Paris at Christmas, the lights, and macarons to taste one by one.'],['Your bear’s wish: Ladurée macarons, in the back of a Maybach.'],
  ['Your bear’s dream: several Lamborghinis, a beautiful house, lots of watches, his family doing well. And above all, living all of it with you.']],
 tr:[['Dilek 1: kırmızı bir Panigale V4S. Sen önde, ayıcığın arkada. Ya da tam tersi.'],['Ayıcığın motosiklet ehliyeti alıyor. Önce bir R7. Hayali: birlikte sürmek.'],
  ['Ayıcığın birkaç Lamborghini hayal ediyor. Ben de senin cebinde gelmeyi.'],['Okulun, {n}. Dönmek istersen ayıcığın sana yardım etmek için her şeyi yapacak. Söz. 화이팅!'],
  ['Seneye Kore. Sana bir yer ayırıyor, düşünmek için de bolca vaktin var.'],['Noel’de Paris, ışıklar ve tek tek tadılacak makaronlar.'],['Ayıcığının dileği: bir Maybach’ın arka koltuğunda Ladurée makaronları.'],
  ['Ayıcığının hayali: birkaç Lamborghini, güzel bir ev, bir sürü saat, ailesinin iyi olması. Ve en çok da bunların hepsini seninle yaşamak.']]};

/* ----- lieux de la carte qui n'ont pas de rêve associé ----- */
const TEASE={
 light:{fr:'Le phare de ton ours. La nuit, il éclaire jusqu’ici.',nl:'De vuurtoren van je beer. ’s Nachts schijnt hij tot hier.',en:'Your bear’s lighthouse. At night it shines all the way here.',tr:'Ayıcığının deniz feneri. Geceleri buraya kadar aydınlatıyor.'}};

/* ----- l'ours dans sa barque, la canette ----- */
const BEAR={fr:[['C’est ton ours. Il te fait coucou, {n}.'],['Il rame vers toi. Tout doucement : c’est toi qui donnes le rythme.']],nl:[['Dat is je beer. Hij zwaait naar je, {n}.'],['Hij roeit naar je toe. Heel rustig: jij bepaalt het tempo.']],
 en:[['That’s your bear. He’s waving at you, {n}.'],['He’s rowing towards you. Gently: you set the pace.']],tr:[['Bu senin ayıcığın. Sana el sallıyor, {n}.'],['Sana doğru kürek çekiyor. Yavaş yavaş: tempoyu sen belirliyorsun.']]};
const CAN={fr:[['Une Red Bull pour {n}. Mandu n’y touche pas, promis.']],nl:[['Een Red Bull voor {n}. Mandu blijft eraf, beloofd.']],en:[['A Red Bull for {n}. Mandu won’t touch it, promise.']],tr:[['{n} için bir Red Bull. Mandu dokunmaz, söz.']]};

/* ----- blagues cachées dans le décor : on touche l'objet, Mandu commente ----- */
const GAGS={
 clock:{fr:'Ton ours aime tellement les montres qu’il en a accroché une au mur.',nl:'Je beer houdt zo van horloges dat hij er één aan de muur heeft gehangen.',en:'Your bear loves watches so much he hung one on the wall.',tr:'Ayıcığın saatleri o kadar seviyor ki duvara bir tane asmış.'},
 helmet:{fr:'Son casque a des oreilles. Évidemment.',nl:'Zijn helm heeft oortjes. Uiteraard.',en:'His helmet has ears. Obviously.',tr:'Kaskının kulakları var. Tabii ki.'},
 coke:{fr:'Ça, c’est le coca de ton ours. La moitié est pour toi. La plus grosse.',nl:'Dat is de cola van je beer. De helft is voor jou. De grootste helft.',en:'That’s your bear’s Coke. Half of it is yours. The bigger half.',tr:'Bu ayıcığının kolası. Yarısı senin. Büyük yarısı.'},
 oil:{fr:'Même la tache d’huile a pris la forme d’un cœur.',nl:'Zelfs de olievlek heeft de vorm van een hartje.',en:'Even the oil stain is heart-shaped.',tr:'Yağ lekesi bile kalp şeklinde.'},
 poster:{fr:'La devise de ton ours. Il l’a corrigée lui-même.',nl:'Het motto van je beer. Hij heeft het zelf verbeterd.',en:'Your bear’s motto. He corrected it himself.',tr:'Ayıcığının sloganı. Kendi düzeltti.'},
 exit:{fr:'La sortie de secours donne sur le McDo. Coïncidence.',nl:'De nooduitgang komt uit bij de McDo. Toeval.',en:'The emergency exit leads to McDonald’s. Coincidence.',tr:'Acil çıkış McDonald’s’a açılıyor. Tesadüf.'},
 menu:{fr:'Menu 곰 : tout en double.',nl:'Menu 곰: alles dubbel.',en:'The 곰 menu: double everything.',tr:'곰 menüsü: her şey çift.'},
 steam:{fr:'Moi je ne fume pas. Je suis cuit à la vapeur, c’est différent.',nl:'Ik rook niet. Ik ben gestoomd, dat is iets anders.',en:'I don’t smoke. I’m steamed, that’s different.',tr:'Ben içmiyorum. Ben buharda piştim, o başka.'},
 tea:{fr:'Un çay pour toi. Mandu a soufflé dessus.',nl:'Een çay voor jou. Mandu heeft erop geblazen.',en:'A çay for you. Mandu blew on it.',tr:'Sana bir çay. Mandu üfledi.'},
 moon:{fr:'La même lune que chez ton ours.',nl:'Dezelfde maan als bij je beer.',en:'The same moon your bear sees.',tr:'Ayıcığının gördüğü ay da bu.'},
 cabin:{fr:'Sa cabane. Il a rangé avant que tu viennes. Enfin, il a tout poussé sous le lit.',nl:'Zijn hut. Hij heeft opgeruimd voor je kwam. Nou ja, alles onder het bed geschoven.',en:'His cabin. He tidied up before you came. Well, he pushed everything under the bed.',tr:'Kulübesi. Sen gelmeden toplamış. Yani, her şeyi yatağın altına itmiş.'},
 jar:{fr:'Son bocal à cœurs. Ceux que tu donnes à Mandu arrivent ici : {h}.',nl:'Zijn hartjespot. Wat jij aan Mandu geeft, komt hier terecht: {h}.',en:'His jar of hearts. The ones you give Mandu end up here: {h}.',tr:'Kalp kavanozu. Mandu’ya verdiklerin buraya geliyor: {h}.'},
 moor:{fr:'Sa barque. Elle connaît le chemin de notre colline par cœur.',nl:'Zijn bootje. Het kent de weg naar onze heuvel uit zijn hoofd.',en:'His boat. It knows the way to our hill by heart.',tr:'Kayığı. Bizim tepeye giden yolu ezbere biliyor.'},
 view:{fr:'Là-bas, c’est notre colline. Sa vue préférée.',nl:'Daarginds ligt onze heuvel. Zijn mooiste uitzicht.',en:'Over there, that’s our hill. His favourite view.',tr:'Şurası bizim tepemiz. En sevdiği manzara.'},
 bob:{fr:'Son bob de pêche. Il a fait deux trous pour les oreilles.',nl:'Zijn vissershoedje. Hij heeft er twee gaten in gemaakt voor zijn oren.',en:'His fishing hat. He cut two holes for his ears.',tr:'Balıkçı şapkası. Kulakları için iki delik açmış.'},
 sign:{fr:'Le panneau dit : « Île de 곰. Entrée libre pour {n}. »',nl:'Op het bord staat: “Eiland van 곰. Vrije toegang voor {n}.”',en:'The sign says: “곰 Island. Free entry for {n}.”',tr:'Tabelada şöyle yazıyor: “곰 Adası. {n} için giriş serbest.”'},
 tank:{fr:'Ton ours, en débardeur sous la neige. Il dit qu’il n’a pas froid.',nl:'Je beer, in een hemdje in de sneeuw. Hij zegt dat hij het niet koud heeft.',en:'Your bear, in a tank top in the snow. He says he isn’t cold.',tr:'Ayıcığın, karın altında atletle. Üşümediğini söylüyor.'},
 paws:{fr:'Des traces de pattes. Il est arrivé en avance.',nl:'Pootafdrukken. Hij was er te vroeg.',en:'Paw prints. He got here early.',tr:'Pati izleri. Erken gelmiş.'}};

/* ----- le coin chicha. mix : ce que Mandu dit du mélange des goûts (0 menthe, 1 double pomme, 2 pastèque).
   water : le Red Bull, lui, va dans l’eau. house : sa recette à elle, double pomme-menthe et Red Bull dans l’eau.
   small, ok, cough : selon la force du souffle. shape : les formes réussies, dans l'ordre (rond, cœur, étoile, ours). ----- */
const CHICHA={
 hello:{fr:'Le coin chicha. Mandu te garde la meilleure place, {n}.',nl:'De shishahoek. Mandu houdt het beste plekje voor je vrij, {n}.',en:'The shisha corner. Mandu is saving you the best seat, {n}.',tr:'Nargile köşesi. Mandu en güzel yeri sana ayırıyor, {n}.'},
 mix:{
  '00':{fr:'Double menthe. Haleine irréprochable, au moins.',nl:'Dubbele munt. Frisse adem, dat sowieso.',en:'Double mint. Fresh breath, at least.',tr:'Çift nane. En azından nefesin mis gibi.'},
  '11':{fr:'Double pomme. Le classique, tu connais tes bases.',nl:'Dubbele appel. De klassieker, jij kent de basis.',en:'Double apple. The classic. You know your basics.',tr:'Çift elma. Klasik. İşini biliyorsun.'},
  '22':{fr:'Double pastèque. L’été, même en décembre.',nl:'Dubbele watermeloen. Zomer, zelfs in december.',en:'Double watermelon. Summer, even in December.',tr:'Çift karpuz. Aralıkta bile yaz.'},
  '01':{fr:'Double pomme-menthe. Ta recette, {n}. Mandu ne discute pas.',nl:'Dubbele appel met munt. Jouw recept, {n}. Mandu spreekt je niet tegen.',en:'Double apple and mint. Your recipe, {n}. Mandu won’t argue.',tr:'Çift elma-nane. Senin tarifin, {n}. Mandu itiraz etmez.'},
  '02':{fr:'Pastèque-menthe. Frais comme un plongeon.',nl:'Watermeloen-munt. Fris als een duik.',en:'Watermelon and mint. Fresh as a dive.',tr:'Karpuz-nane. Denize atlamak kadar ferah.'},
  '12':{fr:'Pomme-pastèque. Une salade de fruits qui fait des nuages.',nl:'Appel-watermeloen. Een fruitsalade die wolkjes maakt.',en:'Apple and watermelon. A fruit salad that makes clouds.',tr:'Elma-karpuz. Bulut yapan bir meyve salatası.'}},
 water:{on:{fr:'Un peu de Red Bull dans l’eau, pour que ça ne crame pas. Technique.',nl:'Een scheutje Red Bull in het water, zodat het niet aanbrandt. Vakwerk.',en:'A splash of Red Bull in the water, so it doesn’t burn. Technical.',tr:'Suya biraz Red Bull, yanmasın diye. İşin ustası.'},
  off:{fr:'De l’eau claire. Classique.',nl:'Gewoon water. Klassiek.',en:'Plain water. Classic.',tr:'Sade su. Klasik.'}},
 house:{fr:'Double pomme-menthe, Red Bull dans l’eau. La recette de la maison, {n}.',nl:'Dubbele appel met munt, Red Bull in het water. Het recept van het huis, {n}.',en:'Double apple and mint, Red Bull in the water. The house recipe, {n}.',tr:'Çift elma-nane, suda Red Bull. Evin tarifi, {n}.'},
 none:{fr:'Choisis d’abord tes goûts sur l’étagère.',nl:'Kies eerst je smaken op de plank.',en:'Pick your flavours on the shelf first.',tr:'Önce raftan tatlarını seç.'},
 sent:{fr:'Commande envoyée à ton ours. Il connaît ta recette, maintenant.',nl:'Bestelling verstuurd naar je beer. Nu kent hij jouw recept.',en:'Order sent to your bear. Now he knows your recipe.',tr:'Sipariş ayıcığına gönderildi. Artık tarifini biliyor.'},
 small:{fr:'Trop timide. Garde le doigt appuyé plus longtemps.',nl:'Te voorzichtig. Hou je vinger langer ingedrukt.',en:'Too shy. Hold your finger down longer.',tr:'Çok çekingen. Parmağını daha uzun basılı tut.'},
 ok:{fr:'Joli rond. Relâche dans la zone dorée pour une surprise.',nl:'Mooi kringetje. Laat los in de gouden zone voor een verrassing.',en:'Nice ring. Let go in the golden zone for a surprise.',tr:'Güzel halka. Sürpriz için altın bölgede bırak.'},
 cough:{fr:'Trop fort. Même Mandu tousse, et Mandu est cuit à la vapeur.',nl:'Te hard. Zelfs Mandu hoest, en Mandu is gestoomd.',en:'Too strong. Even Mandu is coughing, and Mandu is steamed.',tr:'Çok sert. Mandu bile öksürüyor, üstelik Mandu buharda pişti.'},
 shape:[{fr:'Un rond parfait.',nl:'Een perfecte kring.',en:'A perfect ring.',tr:'Kusursuz bir halka.'},
  {fr:'Un cœur. Ton ours l’a senti d’ici, {n}.',nl:'Een hartje. Je beer voelde het tot daar, {n}.',en:'A heart. Your bear felt that one from here, {n}.',tr:'Bir kalp. Ayıcığın ta oradan hissetti, {n}.'},
  {fr:'Une étoile. Fais un vœu.',nl:'Een ster. Doe een wens.',en:'A star. Make a wish.',tr:'Bir yıldız. Bir dilek tut.'},
  {fr:'Un ours. Lui aussi pense à toi partout.',nl:'Een beer. Hij denkt ook overal aan jou.',en:'A bear. He thinks of you everywhere too.',tr:'Bir ayıcık. O da her yerde seni düşünüyor.'}]};

/* ----- « Tiens, écoute ça » : la liste à écouter, sur la colline (Chanson) et au coin chicha (l'enceinte).
   t : titre, a : artiste, u : lien YouTube. Les deux premières sont ses préférées ; le reste est choisi par défaut, à remplacer par les vôtres. ----- */
const SONGS=[
 {t:'SPAGHETTI (feat. j-hope)',a:'LE SSERAFIM',u:'https://www.youtube.com/watch?v=TvVtYaqCni8'},
 {t:'Fine',a:'TAEYEON',u:'https://www.youtube.com/watch?v=NHXUM-6a3dU'},
 {t:'APT.',a:'ROSÉ & Bruno Mars',u:'https://www.youtube.com/watch?v=ekr2nIex040'},
 {t:'Golden',a:'HUNTR/X',u:'https://www.youtube.com/watch?v=yebNIHKAC4A'},
 {t:'밤편지 (Through the Night)',a:'IU',u:'https://www.youtube.com/watch?v=BzYnNdJhZQw'},
 {t:'Şımarık',a:'Tarkan',u:'https://www.youtube.com/watch?v=cpp69ghR1IM'},
 {t:'Ele Güne Karşı',a:'MFÖ',u:'https://www.youtube.com/watch?v=4DZbURvoDEc'},
 {t:'Smoorverliefd',a:'Snelle',u:'https://www.youtube.com/watch?v=LDDy4m_TiVk'},
 {t:'Als Het Avond Is',a:'Suzan & Freek',u:'https://www.youtube.com/watch?v=nBmhCIW7KCA'},
 {t:'La Vie en rose',a:'Édith Piaf',u:'https://www.youtube.com/watch?v=sDS5-gMj8hw'},
 {t:'Just the Two of Us',a:'Grover Washington Jr. & Bill Withers',u:'https://www.youtube.com/watch?v=6IO74QV6wHY'}];

/* ----- Paris à Noël ----- */
const PARIS={
 hello:{fr:'Paris à Noël, {n}. Touche les lumières pour les allumer.',nl:'Parijs met kerst, {n}. Tik op de lichtjes om ze aan te doen.',en:'Paris at Christmas, {n}. Tap the lights to switch them on.',tr:'Noel’de Paris, {n}. Işıkları yakmak için dokun.'},
 all:{fr:'Paris est allumé. C’est pour toi, {n}.',nl:'Parijs brandt. Voor jou, {n}.',en:'Paris is lit. It’s for you, {n}.',tr:'Paris ışıl ışıl. Senin için, {n}.'},
 each:{fr:'Un de chaque. La bonne méthode pour goûter un par un.',nl:'Van elk één. Zo proef je ze één voor één.',en:'One of each. The right way to taste them one by one.',tr:'Her birinden bir tane. Tek tek tatmanın doğru yolu.'},
 mixed:{fr:'Jolie boîte. Elle ne passera pas la soirée.',nl:'Mooi doosje. Het haalt de avond niet.',en:'Lovely box. It won’t survive the evening.',tr:'Güzel kutu. Akşamı çıkarmaz.'},
 shared:{fr:'Commande envoyée à ton ours. Il connaît ta boîte idéale, maintenant.',nl:'Bestelling verstuurd naar je beer. Nu kent hij jouw ideale doos.',en:'Order sent to your bear. Now he knows your perfect box.',tr:'Sipariş ayıcığına gönderildi. Artık ideal kutunu biliyor.'},
 kept:{fr:'Tout pour toi. Mandu n’a rien vu.',nl:'Allemaal voor jou. Mandu heeft niets gezien.',en:'All for you. Mandu saw nothing.',tr:'Hepsi senin. Mandu hiçbir şey görmedi.'}};

/* ----- l'île de l'ours : la pêche. CATCH : les prises, dans l'ordre où elles sortent le plus volontiers (le poisson doré en dernier).
   got : ce que Mandu dit de chaque prise. Les dessins sont dans js/scenes/island.js, les noms courts dans UI (fishN). ----- */
const CATCH=['fish','boot','can','crab','star','watch','jelly','bottle','gold'];
const ISLAND={
 hello:{fr:'L’île de ton ours, {n}. Il pêche au bout du ponton. Enfin, il essaie.',nl:'Het eiland van je beer, {n}. Hij vist aan het eind van de steiger. Nou ja, hij probeert het.',en:'Your bear’s island, {n}. He’s fishing at the end of the pier. Well, trying.',tr:'Ayıcığının adası, {n}. İskelenin ucunda balık tutuyor. Yani, deniyor.'},
 cast:{fr:'C’est lancé. Attends que le bouchon plonge.',nl:'Uitgegooid. Wacht tot de dobber onder gaat.',en:'Line’s out. Wait for the float to dip.',tr:'Olta atıldı. Şamandıra batana kadar bekle.'},
 bite:{fr:'Ça mord ! Tire !',nl:'Beet! Trekken!',en:'A bite! Pull!',tr:'Vurdu! Çek!'},
 early:{fr:'Trop tôt. Rien n’avait encore mordu.',nl:'Te vroeg. Er had nog niets gebeten.',en:'Too soon. Nothing had bitten yet.',tr:'Çok erken. Henüz bir şey vurmamıştı.'},
 late:{fr:'Trop tard. Il est reparti avec l’appât.',nl:'Te laat. Hij is ervandoor met het aas.',en:'Too late. It left with the bait.',tr:'Çok geç. Yemi alıp gitti.'},
 all:{fr:'Tu as tout sorti de l’eau, {n}. Ton ours demande des cours.',nl:'Je hebt alles uit het water gehaald, {n}. Je beer vraagt om les.',en:'You’ve pulled everything out of the water, {n}. Your bear wants lessons.',tr:'Sudan her şeyi çıkardın, {n}. Ayıcığın senden ders istiyor.'},
 got:{
  fish:{fr:'Un poisson ! Ton ours dit que le sien était plus gros. Il dit toujours ça.',nl:'Een vis! Je beer zegt dat die van hem groter was. Dat zegt hij altijd.',en:'A fish! Your bear says his was bigger. He always says that.',tr:'Bir balık! Ayıcığın kendi tuttuğunun daha büyük olduğunu söylüyor. Hep öyle der.'},
  boot:{fr:'Une botte. Pointure ours. Il la cherchait depuis l’été.',nl:'Een laars. Maat beer. Hij zocht hem al sinds de zomer.',en:'A boot. Bear-sized. He’s been looking for it since summer.',tr:'Bir çizme. Ayıcık numarası. Yazdan beri arıyordu.'},
  can:{fr:'Une Red Bull, encore fraîche. La mer te gâte, {n}.',nl:'Een Red Bull, nog koud. De zee verwent je, {n}.',en:'A Red Bull, still cold. The sea spoils you, {n}.',tr:'Bir Red Bull, hâlâ soğuk. Deniz seni şımartıyor, {n}.'},
  crab:{fr:'Un crabe. Il marche de travers, comme ton ours au réveil.',nl:'Een krab. Hij loopt scheef, net als je beer als hij wakker wordt.',en:'A crab. It walks sideways, like your bear when he wakes up.',tr:'Bir yengeç. Yan yan yürüyor, tıpkı uyanınca ayıcığın gibi.'},
  star:{fr:'Une étoile de mer. Fais un vœu, on la remet à l’eau.',nl:'Een zeester. Doe een wens, dan zetten we hem terug.',en:'A starfish. Make a wish, then we put it back.',tr:'Bir deniz yıldızı. Bir dilek tut, sonra suya geri bırakalım.'},
  watch:{fr:'Sa septième montre ! Elle était restée au fond. D’où le retard.',nl:'Zijn zevende horloge! Het lag op de bodem. Vandaar dat hij te laat is.',en:'His seventh watch! It was at the bottom. That explains the lateness.',tr:'Yedinci saati! Dipte kalmış. Geç kalması bundan.'},
  jelly:{fr:'Une méduse. Mandu a cru voir une cousine.',nl:'Een kwal. Mandu dacht even dat het familie was.',en:'A jellyfish. Mandu thought it was a cousin.',tr:'Bir denizanası. Mandu bir an kuzeni sandı.'},
  bottle:{fr:'Une bouteille à la mer. Dedans, un mot : « Je pense à toi. Signé 곰. »',nl:'Flessenpost. Erin zit een briefje: “Ik denk aan je. Getekend, 곰.”',en:'A message in a bottle. The note says: “Thinking of you. Signed, 곰.”',tr:'Şişede bir mesaj. Notta şöyle yazıyor: “Seni düşünüyorum. İmza: 곰.”'},
  gold:{fr:'Le poisson doré ! Ton ours ne l’a jamais attrapé. Toi, si.',nl:'De gouden vis! Je beer heeft hem nooit gevangen. Jij wel.',en:'The golden fish! Your bear never caught it. You did.',tr:'Altın balık! Ayıcığın onu hiç tutamadı. Sen tuttun.'}}};
/* ----- stickers de fou furieux : Mandu en sort un nouveau de temps en temps quand elle demande à rire (dans cet ordre), et elle peut l'envoyer à l'ours.
   t : le titre que reçoit l'ours, en français. Dessins : ART.fou dans art.js. Images pour son téléphone : stickers/<id>.png. En ajouter un ici suffit. ----- */
const FOU=[
 {id:'legs',t:'Mandu a des jambes',fr:'Il a des jambes. Ne pose pas de questions.',nl:'Hij heeft benen. Stel geen vragen.',en:'He has legs. Don’t ask.',tr:'Bacakları var. Soru sorma.'},
 {id:'wig',t:'l’ours en perruque blonde',fr:'Nouvelle photo de profil.',nl:'Nieuwe profielfoto.',en:'New profile picture.',tr:'Yeni profil fotoğrafı.'},
 {id:'pigeon',t:'l’ours-pigeon',fr:'Il roucoule. Laisse-le.',nl:'Hij koert. Laat hem maar.',en:'He’s cooing. Let him.',tr:'Guruldayıp duruyor. Bırak, takılsın.'},
 {id:'spa',t:'l’ours au spa',fr:'Ne pas déranger. Il s’hydrate.',nl:'Niet storen. Hij hydrateert.',en:'Do not disturb. He’s hydrating.',tr:'Rahatsız etmeyin. Nemleniyor.'},
 {id:'scoot',t:'l’ours en trottinette rose',fr:'Deux cents chevaux. Dans sa tête.',nl:'Tweehonderd pk. In zijn hoofd.',en:'Two hundred horsepower. In his head.',tr:'İki yüz beygir. Kafasının içinde.'},
 {id:'biceps',t:'l’ours embrasse son biceps',fr:'Séance bras. Avec les sentiments.',nl:'Armdag. Met gevoel.',en:'Arm day. With feelings.',tr:'Kol günü. Hem de duygusal.'},
 {id:'scream',t:'Mandu hurle',fr:'QUOI ?!',nl:'WAT?!',en:'WHAT?!',tr:'NE?!'},
 {id:'moto',t:'l’ours-moto',fr:'Mi-ours. Mi-moto. Très sérieux.',nl:'Half beer. Half motor. Bloedserieus.',en:'Half bear. Half bike. Dead serious.',tr:'Yarı ayıcık. Yarı motor. Çok ciddi.'}];   // toujours ajouter à la fin : le carnet retient les stickers par leur rang

/* ----- où sont cachées les montres (w) et les Red Bull (c) : l'indice que Mandu donne dans la collection ----- */
/* ----- leurs photos, les vraies : les fichiers sont dans photos/. La première est posée contre le panier de Mandu, en polaroïd ;
   touchée, elle s'ouvre en grand, et on passe de l'une à l'autre. Pour en ajouter une : le fichier dans photos/, une ligne ici (légende facultative). ----- */
const PHOTOS=[{src:'photos/1.jpg',fr:'Ton ours a cette photo en fond d’écran.',nl:'Je beer heeft deze foto als achtergrond.',en:'This photo is your bear’s wallpaper.',tr:'Bu fotoğraf ayıcığının duvar kâğıdı.'}];

const HINTS={
 w1:{fr:'Sur l’établi du garage.',nl:'Op de werkbank in de garage.',en:'On the workbench in the garage.',tr:'Garajdaki tezgâhın üstünde.'},
 w2:{fr:'Elle se gagne à la salle : finis la séance.',nl:'Die verdien je in de sportschool: maak de training af.',en:'You earn it at the gym: finish the session.',tr:'Spor salonunda kazanılıyor: antrenmanı bitir.'},
 w3:{fr:'Sur la plage, sur la carte.',nl:'Op het strand, op de kaart.',en:'On the beach, on the map.',tr:'Haritada, kumsalda.'},
 w4:{fr:'Au coin chicha, sur un coussin.',nl:'In de shishahoek, op een kussen.',en:'In the shisha corner, on a cushion.',tr:'Nargile köşesinde, bir yastığın üstünde.'},
 w5:{fr:'À Paris, accrochée dans le sapin.',nl:'In Parijs, in de kerstboom.',en:'In Paris, hanging in the tree.',tr:'Paris’te, ağaca asılı.'},
 w6:{fr:'Ton ours la porte. Va le voir sur sa barque, et insiste.',nl:'Je beer draagt het. Ga naar zijn bootje en hou vol.',en:'Your bear is wearing it. Go see him in his boat, and insist.',tr:'Ayıcığının kolunda. Kayığına git ve ısrar et.'},
 c1:{fr:'Sur la colline, à côté du panier de Mandu.',nl:'Op de heuvel, naast het mandje van Mandu.',en:'On the hill, next to Mandu’s basket.',tr:'Tepede, Mandu’nun sepetinin yanında.'},
 c2:{fr:'Sur l’étagère du garage, près des casques.',nl:'Op de plank in de garage, bij de helmen.',en:'On the garage shelf, by the helmets.',tr:'Garajdaki rafta, kaskların yanında.'},
 c3:{fr:'Sur la carte, à côté du coin chicha.',nl:'Op de kaart, naast de shishahoek.',en:'On the map, next to the shisha corner.',tr:'Haritada, nargile köşesinin yanında.'},
 c4:{fr:'Au coin chicha, sur la table basse.',nl:'In de shishahoek, op het lage tafeltje.',en:'In the shisha corner, on the low table.',tr:'Nargile köşesinde, sehpanın üstünde.'},
 c5:{fr:'À Paris, dans la neige au pied d’un réverbère.',nl:'In Parijs, in de sneeuw bij een lantaarnpaal.',en:'In Paris, in the snow by a lamp post.',tr:'Paris’te, karın içinde, sokak lambasının dibinde.'},
 c6:{fr:'À la salle, posée à côté du kettlebell.',nl:'In de sportschool, naast de kettlebell.',en:'At the gym, next to the kettlebell.',tr:'Spor salonunda, kettlebell’in yanında.'}};
const WATCH_GIFT={fr:'Ton ours t’a lancé une de ses montres. Tu as insisté, il a cédé.',nl:'Je beer gooit je een van zijn horloges toe. Jij hield vol, hij gaf toe.',en:'Your bear tossed you one of his watches. You insisted, he gave in.',tr:'Ayıcığın sana saatlerinden birini attı. Sen ısrar ettin, o pes etti.'};

/* ----- la chanson de la boîte à musique ----- */
const LYRIC={fr:'Je pense à toi',nl:'Ik denk aan jou',en:'I think of you',tr:'Aklımdasın'}, LYRIC_KO=K('보고 싶어, 사랑해','tu me manques, je t’aime','ik mis je, ik hou van je','I miss you, I love you','seni özledim, seni seviyorum');

/* les trois mélodies de Mandu : ce qu'il chante pendant chacune. Même ordre que « tunes » plus bas. */
const LYRICS=[{...LYRIC,ko:LYRIC_KO},
 {fr:'Dors, {n}. Ton ours veille.',nl:'Slaap maar, {n}. Je beer waakt.',en:'Sleep, {n}. Your bear keeps watch.',tr:'Uyu, {n}. Ayıcığın nöbette.',ko:K('잘 자, 내 사랑','dors bien, mon amour','slaap lekker, mijn liefste','sleep well, my love','iyi uykular, aşkım')},
 {fr:'Tu vas tout déchirer, {n}.',nl:'Je gaat knallen, {n}.',en:'You will smash it, {n}.',tr:'Harika olacaksın, {n}.',ko:K('화이팅!','courage, tu vas y arriver !','zet ’m op!','you’ve got this!','başaracaksın!')}];

/* ----- ce que reçoit le téléphone de l'ours (même ordre que « why » plus bas) ----- */
/* Ce que l'ours reçoit d'autre, toujours en français. Rien ne part en cachette : chaque envoi s'affiche à l'écran (« told »).
   Écran principal (journée nulle, câlin record) : l'envoi part sans question, c'est voulu par l'ours ; la feuille le dit avant (« tellBad »).
   Ailleurs : elle appuie sur « Envoyer à mon ours », ou c'est une étape du jeu, qui ne part que si elle a dit oui à Mandu (« followAsk », case dans la collection).
   Chaque envoi s'affiche à l'écran (« told »). Ne jamais en faire un suivi caché.
   BAD_TEXT : le genre de journée nulle, même ordre que « badWhy ». CH_FR : les goûts de chicha, même ordre que « flav ». */
const BAD_TEXT=['Elle est fatiguée','Elle est triste','Elle est énervée','Elle est stressée','Sans raison précise'];
const CH_FR=['menthe','double pomme','pastèque'];
const NEWS={bad:x=>`Journée nulle. ${x}.`,song:x=>`Elle te fait écouter : « ${x} »`,box:x=>`Sa boîte de macarons : ${x}`,chicha:x=>`Sa chicha : ${x}`,
 hug:n=>`Câlin record : ${n} secondes avec Mandu`,watch:(n,m)=>`Elle a trouvé une de tes montres (${n}/${m})`,can:(n,m)=>`Elle a trouvé une Red Bull (${n}/${m})`,
 plateau:(n,m)=>`Plateau validé (${n}/${m})`,pani:'Elle a débloqué la Panigale',lambo:'Elle a débloqué la Lamborghini',gym:'Séance à la salle terminée. Puis McDo.',paris:'Elle a allumé tout Paris',fish:(x,n,m)=>`Sur ton île, elle a pêché : ${x} (${n}/${m})`,fishAll:'Elle a tout pêché sur ton île, même le poisson doré',fou:(t,c)=>`Elle t’envoie un sticker : ${t}. « ${c} »`,tally:(a,b)=>`Son carnet : ${a} découvertes sur ${b}`,diary:x=>`Une page de son journal, pour toi : « ${x} »`,dream:x=>`Un de ses rêves, pour toi : « ${x} »`};
/* sa phrase à elle, une blague entre eux : telle quelle, en tête de « Appeler mon ours » */
const SAVE_ME='오빠아아 !!! Save me !!!! 곰 !!! 채리이!!!';
const PING_TEXT=['Elle a besoin d’un câlin','Elle veut que tu l’appelles','Tu lui manques','Elle a besoin de toi maintenant','Elle a un problème','Elle a besoin d’une Red Bull',`Elle crie : « ${SAVE_ME} »`,'Elle pense trop, là. Elle voulait que tu le saches.'];   // 7 : le bouton « Je pense trop »

/* ----- quand elle écrit son propre message à l'ours : Mandu cherche un mot connu et répond en conséquence.
   Ce n'est pas une IA, juste des mots-clés. Avec le relais (RELAY), c'est l'IA qui répond et ces phrases servent de secours.
   k : débuts de mots reconnus, toutes langues. urgent : notification prioritaire.
   La dernière ligne, sans k, sert quand aucun mot n'est reconnu. ----- */
const OWN_MESSAGE=true;   // false = retire le champ « écris-lui ton message »
const REPLIES=[
 {k:['peur','aide','urgent','urgence','problème','probleme','help','scared','afraid','bang','hulp','dringend','kork','yardım','yardim','acil'],urgent:true,
  fr:'C’est parti en priorité. Respire, {n}. Ton ours s’en occupe.',nl:'Met voorrang verstuurd. Adem even, {n}. Je beer regelt het.',en:'Sent as urgent. Breathe, {n}. Your bear is on it.',tr:'Öncelikli gönderildi. Nefes al, {n}. Ayıcığın ilgileniyor.'},
 {k:['triste','pleur','déprim','deprim','seule','sad','cry','lonely','verdriet','huil','alleen','üzgün','uzgun','ağl','agl','yalnız','yalniz'],
  fr:'Envoyé. Viens là, {n}. Ça va aller, ton ours s’en occupe.',nl:'Verstuurd. Kom hier, {n}. Het komt goed, je beer regelt het.',en:'Sent. Come here, {n}. It’s going to be okay, your bear is on it.',tr:'Gönderildi. Gel buraya, {n}. Her şey yoluna girecek, ayıcığın ilgileniyor.'},
 {k:['fatigu','épuis','epuis','crev','stress','tired','exhaust','moe','kapot','yorgun','stres'],
  fr:'Envoyé. Pose tout deux minutes, {n}. Ton ours est là pour toi.',nl:'Verstuurd. Leg alles even neer, {n}. Je beer is er voor je.',en:'Sent. Put everything down for a minute, {n}. Your bear is here for you.',tr:'Gönderildi. Her şeyi iki dakika bırak, {n}. Ayıcığın senin için burada.'},
 {k:['faim','manger','mcdo','hungry','food','honger','eten','acıktım','aciktim','yemek','red bull','redbull'],
  fr:'Commande transmise à ton ours, {n}.',nl:'Bestelling doorgegeven aan je beer, {n}.',en:'Order passed on to your bear, {n}.',tr:'Sipariş ayıcığına iletildi, {n}.'},
 {k:['manque','aime','miss','love','mis je','hou van','özle','ozle','seviyor'],
  fr:'Envoyé, mot pour mot. Ton ours va fondre, {n}.',nl:'Verstuurd, woord voor woord. Je beer gaat smelten, {n}.',en:'Sent, word for word. Your bear is going to melt, {n}.',tr:'Kelimesi kelimesine gönderildi. Ayıcığın eriyecek, {n}.'},
 {fr:'C’est envoyé, mot pour mot. Ne t’en fais pas, {n}, ton ours s’en occupe.',nl:'Verstuurd, woord voor woord. Maak je geen zorgen, {n}, je beer regelt het.',en:'Sent, word for word. Don’t worry, {n}, your bear is on it.',tr:'Kelimesi kelimesine gönderildi. Merak etme, {n}, ayıcığın ilgileniyor.'}];

/* ----- boutons, lieux, mini-jeux ----- */
const UI={
 fr:{tour:{skip:'Passer',next:'Suivant',go:'Commencer',done:'C’est parti',tap:'Touche Mandu pour continuer',
   hi:['Coucou. Moi, c’est Mandu.','Je vis dans ta poche. C’est ton ours qui m’y a mis.'],
   home:['Garde-moi sur ton écran d’accueil',['Dans Safari, touche ≡ en bas, puis Partager','Touche la flèche, au bout de la rangée','Choisis « Sur l’écran d’accueil »','Touche « Ajouter »'],'Ensuite, ouvre Mandu depuis son icône. Tu ne trouves pas Partager ? Ouvre d’abord ce lien dans Safari.'],
   pet:['Touche-moi','Chaque caresse me donne un cœur. Avec les cœurs, je change de look.'],
   hug:'Garde le doigt appuyé. Plus tu restes, plus le câlin dure.',
   bad:'Dis-moi ce qui ne va pas. Je m’occupe de toi, et ton ours est prévenu.',
   fun:['Rire et musique','Des blagues, des stickers de fou, des chansons.'],
   ping:'Un mot ou un vocal, et ton ours reçoit une vraie notification sur son téléphone.',
   think:'Quand ta tête tourne trop : dis-le à ton ours, parle-lui, ou écris-le dans ton journal.',
   top:['Tout en haut','Tes cœurs, vos jours ensemble, la langue et le son.'],
   sky:['Le ciel','Touche le ciel : une étoile file, et je te dis un vœu. Ensuite, tu peux écrire ton rêve à toi.'],
   diary:'Il reste sur ton téléphone. Si tu en as envie, tu peux envoyer une page à ton ours.',
   more:['Et le reste','La carte t’emmène ailleurs. Et chaque jour, un mot pour toi.']},tourAgain:'Revoir le tuto',think:'Je pense trop',thinkT:'Ta tête tourne trop ?',thinkAsk:'On la vide un peu. Choisis comment.',thinkTell:'Le dire à mon ours',thinkTalk:'Lui en parler',thinkDiary:'L’écrire dans mon journal',thinkNote:'Les deux premiers préviennent ton ours. Ton journal reste sur ton téléphone.',thinkPh:'Écris ce qui tourne dans ta tête…',thinkSent:'C’est dit. Ton ours est là, {n}.',voice:'Message vocal',voiceStop:'Arrêter',voiceSend:'Envoyer le vocal',voiceRedo:'Refaire',voiceSent:'Ton vocal est parti. Ton ours est prévenu.',voiceNo:'Je n’ai pas accès au micro. Autorise-le, puis réessaie.',photoNext:'La suivante',
   hug:'Câlin',rain:'Journée nulle',lol:'Fais-moi rire',song:'Chanson',ping:'Appeler mon ours',ask:'Qu’est-ce que je dis à ton ours ?',
   why:['J’ai besoin d’un câlin','Appelle-moi','Tu me manques','Viens vite','J’ai un problème','J’ai besoin d’une Red Bull'],x:'Annuler',ok:'Fermer',sending:'J’envoie à ton ours…',sent:'C’est parti. Ton ours est prévenu.',fail:'Ça n’est pas parti. Réessaie dans un instant.',wait:'Ton ours vient d’être prévenu. Laisse-lui une minute.',look:'Mandu a un nouveau look !',hearts:'cœurs donnés à Mandu',days:'jours',
   d:[n=>`${n} jours ensemble.`,(n,d)=>`Nos ${n} jours, dans ${d} jours.`,d=>`L’anniversaire de ton ours, dans ${d} jours.`,d=>`Ton anniversaire, dans ${d} jours.`],
   someday:'Un jour',own:'Ou écris-lui ton message…',send:'Envoyer',map:'Carte',where:'Où va-t-on, {n} ?',word:'Mot du jour',bag:'Collection',watches:'Les montres de ton ours',cans:'Tes Red Bull',soon:'Ce lieu ouvre bientôt.',
   place:{hill:'La colline de Mandu',island:'L’île de l’ours',light:'Le phare',garage:'Le garage',gym:'La salle et le McDo',school:'Ton école',chicha:'Le coin chicha',airport:'L’aéroport',paris:'Paris à Noël',korea:'La Corée'},
   found:'Une montre pour la collection de ton ours !',allw:'Toutes ses montres ! Le garage a une surprise pour toi, {n}.',allc:'Les six Red Bull ! Mandu n’en a bu aucune, promis.',missing:'Touche une case vide : Mandu te dit où chercher.',
   plateau:'Passer le plateau',level:n=>`Niveau ${n}`,how:'Glisse le doigt pour passer entre les cônes. Trois fautes, et l’inspecteur Hibou te recale.',go:'C’est parti',again:'Rejouer',
   win:'Plateau validé ! L’inspecteur Hibou a hoché la tête.',lose:'Trois fautes. L’inspecteur Hibou note quelque chose. On recommence ?',
   cover1:n=>`Sous la bâche : un rêve rouge. Encore ${n} plateau${n>1?'x':''} à valider.`,open1:'La Panigale V4S est débloquée !',
   cover2:(n,m)=>`Sous celle-là, le rêve de ton ours. Il faut toutes ses montres : ${n} sur ${m}.`,
   gym1:'Étape 1 : la salle. Tape vite pour soulever.',gym2:'Étape 2 : le McDo, juste à côté. Attrape tout.',lift:'Soulever',gymEnd:'Bilan du jour : 0 kcal.',balance:'L’équilibre',
   hugTip:'Garde le doigt appuyé : le câlin dure.',hugLong:n=>`Câlin de ${n} secondes. Mandu a compté.`,hugBest:n=>`Nouveau record : ${n} secondes de câlin.`,
   bad:'Quel genre de journée nulle ?',badWhy:['Fatiguée','Triste','Énervée','Stressée','Juste nulle'],shoo:'Chasse le nuage : tape dessus.',
   sing:'Qu’est-ce que je te chante ?',tunes:['Je pense à toi','La berceuse de l’ours','Courage, 화이팅 !'],
   open2:'La Lamborghini est débloquée !',blow:'Souffler',flav:['Menthe','Pomme','Pastèque','Red Bull'],listen:'Tiens, écoute ça',tube:'Chaque morceau s’ouvre dans YouTube.',
   lights:'Lumières',left:n=>`Encore ${n} à allumer.`,boxBtn:'Composer ma boîte',boxHow:'Choisis six macarons.',mac:['framboise','pistache','citron','chocolat','violette','caramel'],
   many:x=>`Beaucoup de ${x}. Tu sais ce que tu veux.`,share:'Envoyer à mon ours',copy:'Copier la blague',copied:'Copié !',saved:'Mandu crie avec toi : 곰 !!! C’est parti.',fouTease:'Attends. J’ai fait un sticker.',fouKeep:'Garder pour moi',fouSent:'Parti. Ton ours ne va pas s’en remettre.',fouNote:'Mandu en sort un nouveau de temps en temps, quand tu lui demandes de te faire rire.',told:'Ton ours est au courant.',tellBad:'Ton ours sera prévenu.',songOwn:'Une chanson pour ton ours : titre ou lien…',songSent:'Envoyé à ton ours. Bon choix.',mixFor:'Ta chicha, pour ton ours',
   tally:'Découvertes',cat:{joke:'Blagues',gag:'Secrets du décor',shape:'Formes de fumée',fish:'Pêche',fou:'Stickers',tune:'Mélodies',bad:'Jours de pluie',wish:'Vœux',place:'Lieux',extra:'Exploits',look:'Looks de Mandu',ride:'Garage'},
   followT:'Une petite question',followAsk:'Ton ours aimerait suivre tes aventures ici : tes trouvailles, tes étapes. C’est toi qui décides.',followYes:'Oui, raconte-lui',followNo:'Non, ça reste entre nous',
   followNote:'Tu peux changer d’avis dans la collection.',followTick:'Raconter mes aventures à mon ours',followOk:'D’accord. Ton ours aura de tes nouvelles.',followKo:'D’accord. Ça reste entre toi et Mandu.',fishCast:'Lancer la ligne',fishWait:'Attends…',fishPull:'Tire !',fishT:'Ta pêche',fishNote:'Les ombres : ce qu’il reste à sortir de l’eau.',
  fishN:{fish:'Poisson',boot:'Botte',can:'Red Bull',crab:'Crabe',star:'Étoile de mer',watch:'Montre',jelly:'Méduse',bottle:'Bouteille',gold:'Poisson doré'},diary:'Journal',diaryT:'Mon journal',diaryPh:'Écris ce que tu veux. Personne ne lit.',diaryKeep:'Garder',diaryKept:'C’est gardé. Mandu ne lit pas par-dessus ton épaule.',diaryNote:'Ton journal reste sur cet appareil. Ton ours ne lit que ce que tu lui envoies.',
  diaryPart:'Garde seulement ce que tu veux lui dire. Ta page, elle, ne change pas.',diaryDel:'Supprimer',diarySure:'Supprimer pour de bon ?',diarySent:'Envoyé à ton ours. Le reste du journal reste à toi.',diaryMark:'envoyé',dreamAsk:'Et ton rêve à toi ?',dreamT:'Mon rêve',dreamPh:'Un rêve, petit ou grand. Personne ne lit.',dreamKept:'Gardé dans ton journal. Ce rêve est à toi.',back:'Retour',keep:'Tout garder'},
 nl:{tour:{skip:'Overslaan',next:'Volgende',go:'Beginnen',done:'Daar gaan we',tap:'Tik op Mandu om verder te gaan',
   hi:['Hoi. Ik ben Mandu.','Ik woon in je zak. Je beer heeft me daar gestopt.'],
   home:['Zet me op je beginscherm',['Tik in Safari onderaan op ≡ en dan op Deel','Tik op het pijltje, aan het eind van de rij','Kies ‘Zet op beginscherm’','Tik op ‘Voeg toe’'],'Open Mandu daarna via het icoontje. Zie je Deel niet? Open deze link dan eerst in Safari.'],
   pet:['Tik op mij','Elke aai geeft me een hartje. Met hartjes krijg ik een nieuwe look.'],
   hug:'Houd je vinger erop. Hoe langer je blijft, hoe langer de knuffel.',
   bad:'Vertel me wat er mis is. Ik zorg voor je, en je beer krijgt een seintje.',
   fun:['Lachen en muziek','Grappen, gekke stickers en liedjes.'],
   ping:'Eén woord of een spraakbericht, en je beer krijgt een echte melding op zijn telefoon.',
   think:'Als je hoofd te veel maalt: zeg het tegen je beer, praat met hem, of schrijf het in je dagboek.',
   top:['Helemaal bovenaan','Je hartjes, jullie dagen samen, de taal en het geluid.'],
   sky:['De lucht','Tik op de lucht: er valt een ster, en ik vertel je een wens. Daarna kun je jouw droom opschrijven.'],
   diary:'Het blijft op je telefoon. Als je wilt, kun je een bladzijde naar je beer sturen.',
   more:['En de rest','De kaart neemt je mee naar andere plekken. En elke dag een woord voor jou.']},tourAgain:'Uitleg opnieuw bekijken',think:'Ik pieker',thinkT:'Maalt je hoofd te veel?',thinkAsk:'We maken het even leeg. Kies hoe.',thinkTell:'Zeg het tegen mijn beer',thinkTalk:'Er met hem over praten',thinkDiary:'In mijn dagboek schrijven',thinkNote:'Bij de eerste twee krijgt je beer een bericht. Je dagboek blijft op je telefoon.',thinkPh:'Schrijf wat er in je hoofd rondgaat…',thinkSent:'Gezegd. Je beer is er, {n}.',voice:'Spraakbericht',voiceStop:'Stop',voiceSend:'Stuur spraakbericht',voiceRedo:'Opnieuw',voiceSent:'Je spraakbericht is verstuurd. Je beer weet het.',voiceNo:'Ik mag de microfoon niet gebruiken. Sta het toe en probeer opnieuw.',photoNext:'Volgende',
   hug:'Knuffel',rain:'Rotdag',lol:'Laat me lachen',song:'Liedje',ping:'Roep mijn beer',ask:'Wat zeg ik tegen je beer?',
   why:['Ik wil een knuffel','Bel me','Ik mis je','Kom snel','Ik heb een probleem','Ik heb een Red Bull nodig'],x:'Annuleren',ok:'Sluiten',sending:'Ik stuur het naar je beer…',sent:'Verstuurd. Je beer weet het.',fail:'Niet gelukt. Probeer het zo nog eens.',wait:'Je beer weet het net. Geef hem een minuutje.',look:'Mandu heeft een nieuwe look!',hearts:'hartjes voor Mandu',days:'dagen',
   d:[n=>`${n} dagen samen.`,(n,d)=>`Onze ${n} dagen, over ${d} dagen.`,d=>`Je beer is jarig over ${d} dagen.`,d=>`Jij bent jarig over ${d} dagen.`],
   someday:'Ooit',own:'Of schrijf hem zelf iets…',send:'Versturen',map:'Kaart',where:'Waar gaan we heen, {n}?',word:'Woord van de dag',bag:'Verzameling',watches:'De horloges van je beer',cans:'Jouw Red Bulls',soon:'Deze plek gaat binnenkort open.',
   place:{hill:'De heuvel van Mandu',island:'Het bereneiland',light:'De vuurtoren',garage:'De garage',gym:'Sportschool en McDo',school:'Jouw school',chicha:'De shishahoek',airport:'De luchthaven',paris:'Parijs met kerst',korea:'Korea'},
   found:'Een horloge voor de verzameling van je beer!',allw:'Al zijn horloges! De garage heeft een verrassing voor je, {n}.',allc:'Alle zes de Red Bulls! Mandu heeft er geen één opgedronken, beloofd.',missing:'Tik op een leeg vakje: Mandu zegt waar je moet zoeken.',
   plateau:'Examen doen',level:n=>`Niveau ${n}`,how:'Sleep met je vinger om tussen de kegels door te rijden. Drie fouten en inspecteur Uil laat je zakken.',go:'Start',again:'Opnieuw',
   win:'Geslaagd! Inspecteur Uil knikte.',lose:'Drie fouten. Inspecteur Uil schrijft iets op. Nog een keer?',
   cover1:n=>`Onder het doek: een rode droom. Nog ${n} keer slagen.`,open1:'De Panigale V4S is vrijgespeeld!',
   cover2:(n,m)=>`Onder dit doek: de droom van je beer. Je hebt al zijn horloges nodig: ${n} van de ${m}.`,
   gym1:'Stap 1: de sportschool. Tik snel om te tillen.',gym2:'Stap 2: de McDo, vlak ernaast. Vang alles.',lift:'Tillen',gymEnd:'Balans van de dag: 0 kcal.',balance:'Balans',
   hugTip:'Hou ingedrukt: de knuffel blijft.',hugLong:n=>`Een knuffel van ${n} seconden. Mandu heeft geteld.`,hugBest:n=>`Nieuw record: ${n} seconden knuffelen.`,
   bad:'Wat voor rotdag is het?',badWhy:['Moe','Verdrietig','Boos','Gestrest','Gewoon rot'],shoo:'Jaag de wolk weg: tik erop.',
   sing:'Wat zal ik voor je zingen?',tunes:['Ik denk aan jou','Het slaapliedje van de beer','Zet ’m op, 화이팅!'],
   open2:'De Lamborghini is vrijgespeeld!',blow:'Blazen',flav:['Munt','Appel','Meloen','Red Bull'],listen:'Hé, luister eens',tube:'Elk nummer opent in YouTube.',
   lights:'Lichtjes',left:n=>`Nog ${n} te gaan.`,boxBtn:'Mijn doosje vullen',boxHow:'Kies zes macarons.',mac:['framboos','pistache','citroen','chocolade','viooltje','karamel'],
   many:x=>`Veel ${x}. Jij weet wat je wilt.`,share:'Stuur naar mijn beer',copy:'Kopieer de grap',copied:'Gekopieerd!',saved:'Mandu schreeuwt mee: 곰 !!! Verstuurd.',fouTease:'Wacht. Ik heb een sticker gemaakt.',fouKeep:'Zelf houden',fouSent:'Verstuurd. Hier komt je beer nooit meer overheen.',fouNote:'Mandu maakt er af en toe een nieuwe bij, als je vraagt om je aan het lachen te maken.',told:'Je beer weet het.',tellBad:'Je beer krijgt een seintje.',songOwn:'Een liedje voor je beer: titel of link…',songSent:'Verstuurd naar je beer. Goede keuze.',mixFor:'Jouw shisha, voor je beer',
   tally:'Ontdekt',cat:{joke:'Grappen',gag:'Geheimen in het decor',shape:'Rookfiguren',fish:'Vangst',fou:'Stickers',tune:'Melodieën',bad:'Regendagen',wish:'Wensen',place:'Plekken',extra:'Stunts',look:'Looks van Mandu',ride:'Garage'},
   followT:'Een vraagje',followAsk:'Je beer zou je avonturen hier graag volgen: wat je vindt, wat je haalt. Jij beslist.',followYes:'Ja, vertel het hem',followNo:'Nee, dit blijft tussen ons',
   followNote:'Je kunt dit altijd aanpassen in de verzameling.',followTick:'Mijn avonturen aan mijn beer vertellen',followOk:'Oké. Je beer hoort van je avonturen.',followKo:'Oké. Dit blijft tussen jou en Mandu.',fishCast:'Hengel uitgooien',fishWait:'Wachten…',fishPull:'Trekken!',fishT:'Jouw vangst',fishNote:'De schaduwen: wat er nog in het water zit.',
  fishN:{fish:'Vis',boot:'Laars',can:'Red Bull',crab:'Krab',star:'Zeester',watch:'Horloge',jelly:'Kwal',bottle:'Flessenpost',gold:'Gouden vis'},diary:'Dagboek',diaryT:'Mijn dagboek',diaryPh:'Schrijf wat je wilt. Niemand leest mee.',diaryKeep:'Bewaren',diaryKept:'Bewaard. Mandu kijkt niet mee over je schouder.',diaryNote:'Je dagboek blijft op dit toestel. Je beer leest alleen wat jij hem stuurt.',
  diaryPart:'Laat alleen staan wat je hem wilt vertellen. Je bladzijde zelf verandert niet.',diaryDel:'Verwijderen',diarySure:'Echt verwijderen?',diarySent:'Naar je beer gestuurd. De rest van je dagboek blijft van jou.',diaryMark:'verstuurd',dreamAsk:'En jouw droom?',dreamT:'Mijn droom',dreamPh:'Een droom, klein of groot. Niemand leest mee.',dreamKept:'Bewaard in je dagboek. Deze droom is van jou.',back:'Terug',keep:'Alles houden'},
 en:{tour:{skip:'Skip',next:'Next',go:'Start',done:'Let’s go',tap:'Tap Mandu to continue',
   hi:['Hi. I’m Mandu.','I live in your pocket. Your bear put me there.'],
   home:['Keep me on your Home Screen',['In Safari, tap ≡ at the bottom, then Share','Tap the arrow at the end of the row','Choose “Add to Home Screen”','Tap “Add”'],'Then open Mandu from its icon. Can’t find Share? Open this link in Safari first.'],
   pet:['Tap me','Every pat gives me a heart. With hearts, I get a new look.'],
   hug:'Keep your finger down. The longer you stay, the longer the hug.',
   bad:'Tell me what’s wrong. I look after you, and your bear is told.',
   fun:['Laughs and music','Jokes, unhinged stickers, and songs.'],
   ping:'One word or a voice message, and your bear gets a real notification on his phone.',
   think:'When your head spins too much: tell your bear, talk to him, or write it in your diary.',
   top:['At the very top','Your hearts, your days together, the language and the sound.'],
   sky:['The sky','Tap the sky: a star shoots by, and I tell you a wish. Then you can write your own dream.'],
   diary:'It stays on your phone. If you feel like it, you can send a page to your bear.',
   more:['And the rest','The map takes you elsewhere. And every day, a note for you.']},tourAgain:'Replay the tour',think:'Over­thinking',thinkT:'Head spinning too much?',thinkAsk:'Let’s empty it a little. Pick how.',thinkTell:'Tell my bear',thinkTalk:'Talk to him about it',thinkDiary:'Write it in my diary',thinkNote:'The first two let your bear know. Your diary stays on your phone.',thinkPh:'Write what’s going round in your head…',thinkSent:'Said. Your bear is here, {n}.',voice:'Voice message',voiceStop:'Stop',voiceSend:'Send voice message',voiceRedo:'Redo',voiceSent:'Your voice message is on its way. Your bear knows.',voiceNo:'I can’t use the microphone. Allow it, then try again.',photoNext:'Next one',
   hug:'Hug',rain:'Bad day',lol:'Make me laugh',song:'Song',ping:'Call my bear',ask:'What do I tell your bear?',
   why:['I need a hug','Call me','I miss you','Come quick','I have a problem','I need a Red Bull'],x:'Cancel',ok:'Close',sending:'Sending it to your bear…',sent:'Sent. Your bear knows.',fail:'It didn’t go through. Try again in a moment.',wait:'Your bear was just told. Give him a minute.',look:'Mandu has a new look!',hearts:'hearts given to Mandu',days:'days',
   d:[n=>`${n} days together.`,(n,d)=>`Our ${n} days, in ${d} days.`,d=>`Your bear’s birthday, in ${d} days.`,d=>`Your birthday, in ${d} days.`],
   someday:'One day',own:'Or write him your own message…',send:'Send',map:'Map',where:'Where to, {n}?',word:'Today’s note',bag:'Collection',watches:'Your bear’s watches',cans:'Your Red Bulls',soon:'This place opens soon.',
   place:{hill:'Mandu’s hill',island:'Bear island',light:'The lighthouse',garage:'The garage',gym:'Gym & McDonald’s',school:'Your school',chicha:'Shisha corner',airport:'The airport',paris:'Paris at Christmas',korea:'Korea'},
   found:'A watch for your bear’s collection!',allw:'All his watches! The garage has a surprise for you, {n}.',allc:'All six Red Bulls! Mandu didn’t drink a single one, promise.',missing:'Tap an empty slot: Mandu tells you where to look.',
   plateau:'Take the test',level:n=>`Level ${n}`,how:'Slide your finger to ride between the cones. Three faults and Inspector Owl fails you.',go:'Go',again:'Play again',
   win:'Passed! Inspector Owl nodded.',lose:'Three faults. Inspector Owl is writing something down. Again?',
   cover1:n=>`Under the cover: a red dream. ${n} more test${n>1?'s':''} to pass.`,open1:'The Panigale V4S is unlocked!',
   cover2:(n,m)=>`Under this one: your bear’s dream. It takes all his watches: ${n} of ${m}.`,
   gym1:'Step 1: the gym. Tap fast to lift.',gym2:'Step 2: McDonald’s, right next door. Catch everything.',lift:'Lift',gymEnd:'Balance of the day: 0 kcal.',balance:'Balance',
   hugTip:'Keep holding: the hug lasts.',hugLong:n=>`A hug of ${n} seconds. Mandu counted.`,hugBest:n=>`New record: a hug of ${n} seconds.`,
   bad:'What kind of bad day?',badWhy:['Tired','Sad','Angry','Stressed','Just bad'],shoo:'Chase the cloud away: tap it.',
   sing:'What shall I sing you?',tunes:['I think of you','The bear’s lullaby','You’ve got this, 화이팅!'],
   open2:'The Lamborghini is unlocked!',blow:'Blow',flav:['Mint','Apple','Melon','Red Bull'],listen:'Here, listen to this',tube:'Each track opens in YouTube.',
   lights:'Lights',left:n=>`${n} more to light.`,boxBtn:'Fill my box',boxHow:'Pick six macarons.',mac:['raspberry','pistachio','lemon','chocolate','violet','caramel'],
   many:x=>`A lot of ${x}. You know what you want.`,share:'Send to my bear',copy:'Copy the joke',copied:'Copied!',saved:'Mandu screams with you: 곰 !!! Sent.',fouTease:'Wait. I made a sticker.',fouKeep:'Keep it to myself',fouSent:'Sent. Your bear will never recover.',fouNote:'Mandu makes a new one now and then, when you ask him to make you laugh.',told:'Your bear knows.',tellBad:'Your bear will be told.',songOwn:'A song for your bear: title or link…',songSent:'Sent to your bear. Good pick.',mixFor:'Your shisha, for your bear',
   tally:'Discoveries',cat:{joke:'Jokes',gag:'Hidden details',shape:'Smoke shapes',fish:'Catch',fou:'Stickers',tune:'Melodies',bad:'Rainy days',wish:'Wishes',place:'Places',extra:'Feats',look:'Mandu’s looks',ride:'Garage'},
   followT:'A quick question',followAsk:'Your bear would love to follow your adventures here: what you find, what you unlock. You decide.',followYes:'Yes, tell him',followNo:'No, this stays between us',
   followNote:'You can change your mind in the collection.',followTick:'Tell my bear about my adventures',followOk:'Okay. Your bear will hear about your adventures.',followKo:'Okay. It stays between you and Mandu.',fishCast:'Cast the line',fishWait:'Wait…',fishPull:'Pull!',fishT:'Your catch',fishNote:'The shadows: what’s still in the water.',
  fishN:{fish:'Fish',boot:'Boot',can:'Red Bull',crab:'Crab',star:'Starfish',watch:'Watch',jelly:'Jellyfish',bottle:'Bottle',gold:'Golden fish'},diary:'Diary',diaryT:'My diary',diaryPh:'Write whatever you like. Nobody reads it.',diaryKeep:'Keep',diaryKept:'Kept. Mandu doesn’t read over your shoulder.',diaryNote:'Your diary stays on this device. Your bear only reads what you send him.',
  diaryPart:'Keep only what you want to tell him. Your page itself doesn’t change.',diaryDel:'Delete',diarySure:'Delete for good?',diarySent:'Sent to your bear. The rest of your diary stays yours.',diaryMark:'sent',dreamAsk:'And your dream?',dreamT:'My dream',dreamPh:'A dream, small or big. Nobody reads it.',dreamKept:'Kept in your diary. This dream is yours.',back:'Back',keep:'Keep them all'},
 tr:{tour:{skip:'Geç',next:'İleri',go:'Başla',done:'Hadi başlayalım',tap:'Devam etmek için Mandu’ya dokun',
   hi:['Selam. Ben Mandu.','Cebinde yaşıyorum. Beni oraya ayıcığın koydu.'],
   home:['Beni ana ekranına ekle',['Safari’de alttaki ≡ simgesine, sonra Paylaş’a dokun','Satırın sonundaki oka dokun','“Ana Ekrana Ekle”yi seç','“Ekle”ye dokun'],'Sonra Mandu’yu simgesinden aç. Paylaş’ı bulamıyor musun? Önce bu bağlantıyı Safari’de aç.'],
   pet:['Bana dokun','Her dokunuş bana bir kalp verir. Kalplerle yeni bir görünüm kazanırım.'],
   hug:'Parmağını basılı tut. Ne kadar kalırsan sarılma o kadar uzun sürer.',
   bad:'Neyin ters gittiğini söyle. Ben seninle ilgilenirim, ayıcığına da haber gider.',
   fun:['Kahkaha ve müzik','Şakalar, çılgın stickerlar ve şarkılar.'],
   ping:'Tek bir söz ya da sesli mesaj, ayıcığının telefonuna gerçek bir bildirim gider.',
   think:'Kafan çok dolduğunda: ayıcığına söyle, onunla konuş ya da günlüğüne yaz.',
   top:['En üstte','Kalplerin, birlikte geçen günleriniz, dil ve ses.'],
   sky:['Gökyüzü','Gökyüzüne dokun: bir yıldız kayar, ben de sana bir dilek söylerim. Sonra kendi hayalini yazabilirsin.'],
   diary:'Telefonunda kalır. İstersen bir sayfayı ayıcığına gönderebilirsin.',
   more:['Ve gerisi','Harita seni başka yerlere götürür. Ve her gün sana bir not.']},tourAgain:'Turu tekrar izle',think:'Kafam dolu',thinkT:'Kafan çok mu dolu?',thinkAsk:'Biraz boşaltalım. Nasıl istersen.',thinkTell:'Ayıcığıma söyle',thinkTalk:'Onunla konuş',thinkDiary:'Günlüğüme yaz',thinkNote:'İlk ikisi ayıcığına haber verir. Günlüğün telefonunda kalır.',thinkPh:'Kafanda dönenleri yaz…',thinkSent:'Söylendi. Ayıcığın burada, {n}.',voice:'Sesli mesaj',voiceStop:'Durdur',voiceSend:'Sesli mesajı gönder',voiceRedo:'Yeniden',voiceSent:'Sesli mesajın gitti. Ayıcığın haberdar.',voiceNo:'Mikrofona erişemiyorum. İzin ver, sonra tekrar dene.',photoNext:'Sonraki',
   hug:'Sarıl',rain:'Kötü gün',lol:'Güldür beni',song:'Şarkı',ping:'Ayıcığımı çağır',ask:'Ayıcığına ne diyeyim?',
   why:['Sarılmak istiyorum','Beni ara','Seni özledim','Çabuk gel','Bir sorunum var','Bir Red Bull lazım'],x:'Vazgeç',ok:'Kapat',sending:'Ayıcığına gönderiyorum…',sent:'Gönderildi. Ayıcığın haberdar.',fail:'Gönderilemedi. Biraz sonra tekrar dene.',wait:'Ayıcığına az önce haber verildi. Bir dakika bekle.',look:'Mandu’nun yeni bir görünüşü var!',hearts:'kalp Mandu’ya verildi',days:'gün',
   d:[n=>`${n} gündür birlikteyiz.`,(n,d)=>`${n}. günümüze ${d} gün kaldı.`,d=>`Ayıcığının doğum gününe ${d} gün kaldı.`,d=>`Doğum gününe ${d} gün kaldı.`],
   someday:'Bir gün',own:'Ya da ona kendi mesajını yaz…',send:'Gönder',map:'Harita',where:'Nereye gidiyoruz, {n}?',word:'Günün notu',bag:'Koleksiyon',watches:'Ayıcığının saatleri',cans:'Senin Red Bull’ların',soon:'Burası yakında açılıyor.',
   place:{hill:'Mandu’nun tepesi',island:'Ayıcık adası',light:'Deniz feneri',garage:'Garaj',gym:'Spor salonu ve McDonald’s',school:'Okulun',chicha:'Nargile köşesi',airport:'Havalimanı',paris:'Noel’de Paris',korea:'Kore'},
   found:'Ayıcığının koleksiyonu için bir saat!',allw:'Bütün saatleri! Garajda sana bir sürpriz var, {n}.',allc:'Altı Red Bull’un hepsi! Mandu hiçbirini içmedi, söz.',missing:'Boş bir kutuya dokun: Mandu nereye bakacağını söyler.',
   plateau:'Sınava gir',level:n=>`Seviye ${n}`,how:'Konilerin arasından geçmek için parmağını kaydır. Üç hata olursa Müfettiş Baykuş seni bırakır.',go:'Başla',again:'Tekrar oyna',
   win:'Geçtin! Müfettiş Baykuş başını salladı.',lose:'Üç hata. Müfettiş Baykuş bir şeyler not ediyor. Tekrar?',
   cover1:n=>`Örtünün altında kırmızı bir hayal var. ${n} sınav daha.`,open1:'Panigale V4S açıldı!',
   cover2:(n,m)=>`Bunun altında ayıcığının hayali var. Bütün saatleri gerekiyor: ${n}/${m}.`,
   gym1:'1. adım: spor salonu. Kaldırmak için hızlı hızlı dokun.',gym2:'2. adım: hemen yandaki McDonald’s. Hepsini yakala.',lift:'Kaldır',gymEnd:'Günün sonucu: 0 kcal.',balance:'Denge',
   hugTip:'Basılı tut: kucak sürer.',hugLong:n=>`${n} saniyelik bir kucak. Mandu saydı.`,hugBest:n=>`Yeni rekor: ${n} saniyelik kucak.`,
   bad:'Nasıl bir kötü gün?',badWhy:['Yorgun','Üzgün','Sinirli','Stresli','Sadece kötü'],shoo:'Bulutu kov: üstüne dokun.',
   sing:'Sana ne söyleyeyim?',tunes:['Aklımdasın','Ayıcığın ninnisi','Başaracaksın, 화이팅!'],
   open2:'Lamborghini açıldı!',blow:'Üfle',flav:['Nane','Elma','Karpuz','Red Bull'],listen:'Al, şunu dinle',tube:'Her şarkı YouTube’da açılır.',
   lights:'Işıklar',left:n=>`${n} tane kaldı.`,boxBtn:'Kutumu doldur',boxHow:'Altı makaron seç.',mac:['ahududu','fıstık','limon','çikolata','menekşe','karamel'],
   many:x=>`Bol bol ${x}. Ne istediğini biliyorsun.`,share:'Ayıcığıma gönder',copy:'Şakayı kopyala',copied:'Kopyalandı!',saved:'Mandu da seninle bağırıyor: 곰 !!! Gitti.',fouTease:'Dur. Bir sticker yaptım.',fouKeep:'Bende kalsın',fouSent:'Gitti. Ayıcığın bunu atlatamayacak.',fouNote:'Mandu ara sıra yenisini yapıyor, ondan seni güldürmesini istediğinde.',told:'Ayıcığının haberi var.',tellBad:'Ayıcığına haber gidecek.',songOwn:'Ayıcığın için bir şarkı: adı ya da linki…',songSent:'Ayıcığına gönderildi. İyi seçim.',mixFor:'Senin nargilen, ayıcığın için',
   tally:'Keşifler',cat:{joke:'Şakalar',gag:'Gizli ayrıntılar',shape:'Duman şekilleri',fish:'Oltaya gelenler',fou:'Stickerlar',tune:'Melodiler',bad:'Yağmurlu günler',wish:'Dilekler',place:'Yerler',extra:'Başarılar',look:'Mandu’nun görünüşleri',ride:'Garaj'},
   followT:'Küçük bir soru',followAsk:'Ayıcığın buradaki maceralarını takip etmek isterdi: bulduklarını, açtıklarını. Karar senin.',followYes:'Evet, anlat ona',followNo:'Hayır, aramızda kalsın',
   followNote:'Fikrini koleksiyondan değiştirebilirsin.',followTick:'Maceralarımı ayıcığıma anlat',followOk:'Tamam. Ayıcığın maceralarından haberdar olacak.',followKo:'Tamam. Bu seninle Mandu arasında kalıyor.',fishCast:'Oltayı at',fishWait:'Bekle…',fishPull:'Çek!',fishT:'Tuttukların',fishNote:'Gölgeler: hâlâ suda olanlar.',
  fishN:{fish:'Balık',boot:'Çizme',can:'Red Bull',crab:'Yengeç',star:'Deniz yıldızı',watch:'Saat',jelly:'Denizanası',bottle:'Şişe',gold:'Altın balık'},diary:'Günlük',diaryT:'Günlüğüm',diaryPh:'İstediğini yaz. Kimse okumuyor.',diaryKeep:'Sakla',diaryKept:'Saklandı. Mandu omzunun üstünden bakmıyor.',diaryNote:'Günlüğün bu cihazda kalır. Ayıcığın yalnızca senin gönderdiğini okur.',
  diaryPart:'Yalnızca ona söylemek istediğini bırak. Sayfan değişmez.',diaryDel:'Sil',diarySure:'Gerçekten silinsin mi?',diarySent:'Ayıcığına gönderildi. Günlüğünün gerisi sende kalır.',diaryMark:'gönderildi',dreamAsk:'Ya senin hayalin?',dreamT:'Hayalim',dreamPh:'Küçük ya da büyük bir hayal. Kimse okumuyor.',dreamKept:'Günlüğüne saklandı. Bu hayal senin.',back:'Geri',keep:'Hepsini sakla'}};
