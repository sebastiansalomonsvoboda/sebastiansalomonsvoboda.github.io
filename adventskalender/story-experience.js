/* Original bilingual story extensions and offline illustrated cards. */
(function () {
'use strict';
const chapters = [
  [
    "Unter den Schuhen knirschte der frische Schnee. Mara blieb vor der Krippe stehen und wischte mit dem Handschuh vorsichtig eine Schneeflocke vom goldenen Papier. In einem Fenster gegenüber stellte jemand eine Kerze auf die Fensterbank. Bald leuchtete auch im nächsten Haus ein kleines Licht. Sie steckte den Umschlag behutsam in ihre Manteltasche. Vielleicht, dachte sie, musste man für dieses Geheimnis gar nicht besonders mutig sein. Vielleicht genügte es, die kleinen Dinge zu bemerken, an denen andere hastig vorbeigingen. Zu Hause legte sie den Stern neben ihre Tasse und lauschte noch lange dem leisen Wind.",
    "Fresh snow crunched beneath her boots. Mara stopped before the nativity scene and gently brushed a snowflake from the golden paper. Across the street, someone placed a candle in a window. Soon another little light appeared in the next house. She tucked the envelope carefully into her coat pocket. Perhaps solving this mystery did not require extraordinary courage. Perhaps it simply meant noticing the small things that others hurried past. At home, she placed the star beside her cup and listened to the quiet wind.",
    "✉️",
    "🕯️",
    "Goldener Umschlag",
    "Kerzen im Dorf",
    "Golden envelope",
    "Village candles"
  ],
  [
    "Der Duft von Gebäck zog aus dem Bahnhofskiosk, und auf der Uhr wanderte der Minutenzeiger weiter. Mara nahm sich Zeit, die Anzeigen zu vergleichen. Eine Familie wartete mit einem kleinen Tannenbaum, ein Reisender hielt einen dampfenden Becher in den Händen. Zwischen ihnen fühlte sich der Bahnsteig freundlich und übersichtlich an. Mara dachte an den geheimnisvollen Satz auf der Karte und musste lächeln. Auch eine Reise durch ein verschneites Dorf konnte voller Abenteuer sein, ohne dass man sich unnötig in Gefahr brachte. Sie faltete die Karte zusammen und blickte auf die erleuchteten Fenster des Zuges.",
    "The scent of pastries drifted from the station kiosk as the minute hand moved steadily around the clock. Mara took her time comparing the departure boards. A family waited with a little fir tree, and a traveller held a steaming cup. Among them, the platform felt welcoming and easy to navigate. Remembering the mysterious words on her card, Mara smiled. Even a journey through a snowy village could be an adventure without unnecessary risks. She folded the card and looked at the illuminated train windows.",
    "🚉",
    "🚆",
    "Bahnhof im Schnee",
    "Der Weihnachtszug",
    "Snowy station",
    "Christmas train"
  ],
  [
    "Draußen zogen verschneite Dächer und dunkle Tannen vorbei. Der ältere Herr erzählte von den vielen Wintern, die er schon in Winterhain erlebt hatte. Früher, sagte er, habe man die Lichterketten am Marktplatz noch von Hand aufgehängt. Mara hörte gerne zu. Sie musste nicht unhöflich sein, um selbst nachzusehen, ob eine Auskunft stimmte. Als der Zug langsamer wurde, faltete der Herr seine Zeitung und wünschte ihr einen schönen Advent. Sein roter Schal erinnerte sie an das winzige Glöckchen aus der ersten Nacht. Die Suche nach den Sternen wurde immer rätselhafter.",
    "Snow-covered rooftops and dark fir trees slipped past the window. The elderly man told her about the many winters he had spent in Winterhaven. Years ago, he said, people had hung the market lights by hand. Mara enjoyed listening. There was no need to be rude simply because she wanted to verify a direction herself. As the train slowed, he folded his newspaper and wished her a lovely Advent. His red scarf reminded her of the tiny bell from the first night. The mystery of the stars was growing.",
    "🧣",
    "🗺️",
    "Der rote Schal",
    "Ein Blick auf den Plan",
    "The red scarf",
    "Checking the map"
  ],
  [
    "Auf dem Markt drehte sich ein kleines Karussell, und aus einer Holzhütte erklang eine vertraute Weihnachtsmelodie. Mara wollte sich von der freundlichen Einladung nicht hetzen lassen. Sie ging an den hellen Schaufenstern entlang, betrachtete geschnitzte Engel und blieb bei einem Stand mit duftendem Tee stehen. Dort war Zeit für eine ruhige Entscheidung. Sie dachte daran, dass man eine Einladung ablehnen kann, ohne jemanden zu verurteilen. Hinter dem warmen Licht der Marktstände wirkte das Dorf plötzlich wieder vertraut. Der vierte Stern fühlte sich wie eine kleine Erinnerung an das Vertrauen in die eigene Entscheidung an.",
    "A little carousel turned in the market, and a familiar Christmas melody floated from a wooden stall. Mara did not want the friendly invitation to rush her. She followed the illuminated shop windows, admired carved angels and stopped beside a stall selling fragrant tea. There was time to make a calm decision. She remembered that declining an invitation did not mean judging the person who offered it. Among the warm market lights, the village felt familiar again. The fourth star seemed like a quiet reminder to trust her own judgement.",
    "🎪",
    "🏮",
    "Weihnachtsmarkt",
    "Warme Lichter",
    "Christmas market",
    "Warm lanterns"
  ],
  [
    "Die Wirtin brachte ihr eine kleine Tasse Kräutertee. Hinter dem Sternfenster tanzten Schneeflocken, und unten im Hof lag ein dicker Teppich aus Weiß. Mara stellte ihre Schuhe ordentlich neben die Tür und nahm sich einen Moment, um sich im Zimmer umzusehen. Danach konnte sie den Abend wirklich genießen. Sie schrieb einen Satz in ihr Notizbuch: Vorbereitung schafft Platz für schöne Gedanken. Ein leises Knacken im Holz ließ sie aufhorchen, doch es war nur das alte Gebälk. Schließlich setzte sie sich ans Fenster und sah den Schneeflocken nach.",
    "The innkeeper brought her a little cup of herbal tea. Snowflakes danced beyond the star-shaped window, and a white blanket covered the courtyard. Mara placed her shoes neatly beside the door and took a moment to become familiar with the room. Then she could truly enjoy the evening. In her notebook she wrote: preparation makes room for beautiful thoughts. A faint creak in the wood made her listen, but it was only the old beams. She sat beside the window and watched the snowflakes fall.",
    "🏨",
    "⭐",
    "Das kleine Gasthaus",
    "Das Sternfenster",
    "The little inn",
    "The star window"
  ],
  [
    "Die Wirtin zeigte Mara einen trockenen Platz, an dem sie den Schnee von den Rollen entfernen konnte. Gemeinsam lachten sie über die kleine Panne. Mara bemerkte, wie leicht der Koffer plötzlich wieder über die Pflastersteine glitt. Auf ihrem Weg begegnete sie einem Mann, der einen schweren Korb trug. Sie hielt ihm die Tür auf und erhielt ein dankbares Lächeln. Nicht jedes Geschenk musste in einen Koffer passen, dachte sie. Manche Geschenke bestanden aus wenigen Sekunden Aufmerksamkeit. Der Stern in ihrer Tasche fühlte sich dabei beinahe warm an.",
    "The innkeeper showed Mara a dry spot where she could brush the snow from the wheels. They laughed together at the little mishap. Mara noticed how easily the suitcase rolled over the cobblestones afterwards. On her way, she met a man carrying a heavy basket and held the door open for him. He smiled gratefully. Not every gift had to fit into a suitcase, she thought. Some gifts consisted of a few seconds of attention. The star in her pocket almost seemed to feel warm.",
    "🧳",
    "🎀",
    "Der kleine Reisekoffer",
    "Ein Band im Schnee",
    "The little suitcase",
    "A ribbon in the snow"
  ],
  [
    "An der Fensterscheibe des Cafés bildeten sich winzige Eisblumen. Mara stellte ihr Telefon beiseite und genoss einen Schluck Kakao. Sie beobachtete, wie die Bedienung einem älteren Gast freundlich half, und hörte das Klirren der Tassen. Wie viel einfacher manches wurde, wenn man kurz nachfragte, statt vorschnell etwas anzuklicken. Als sie später das warme Café verließ, fiel ihr die beleuchtete Kapelle auf. Sie blieb eine Weile vor dem Fenster stehen und bewunderte die freiwilligen Helferinnen und Helfer. Auch ohne digitale Weihnachtsgeschenke gab es hier Grund zur Freude.",
    "Tiny frost flowers formed on the café window. Mara put her phone aside and enjoyed a sip of cocoa. She watched a member of staff kindly help an elderly guest and listened to the clinking cups. How much simpler things could be when you asked a quick question instead of clicking in haste. Later, as she left the warm café, she noticed the illuminated chapel. She paused outside its window and admired the volunteers. Even without digital Christmas gifts, there was plenty to celebrate here.",
    "☕",
    "📶",
    "Eine Tasse Kakao",
    "Das WLAN-Rätsel",
    "A cup of cocoa",
    "The Wi-Fi mystery"
  ],
  [
    "Der Schnee wurde dichter und wirbelte in kleinen Spiralen über das Pflaster. Mara zog die Mütze tiefer und orientierte sich an den beleuchteten Häusern. In einem Schaufenster stand ein hölzerner Schneemann, dessen runde Nase sie zum Lachen brachte. Ein paar Schritte weiter öffnete sich die Tür eines Geschäfts, und warmer Lichtschein fiel auf den Gehweg. Sie blieb dort einen Moment stehen, bis die stärkste Böe vorüber war. Der Abend zeigte ihr, dass man nicht jede Strecke um jeden Preis fortsetzen musste. Manchmal war ein kurzer Aufenthalt im Warmen das schönste Stück einer Reise.",
    "The snow thickened, swirling in little spirals above the pavement. Mara pulled her hat lower and used the illuminated houses to orient herself. A wooden snowman in a shop window made her laugh with its round nose. A few steps further on, a shop door opened and warm light spilled onto the pavement. She paused there until the strongest gust passed. The evening showed her that not every journey had to continue at all costs. Sometimes a short stop in a warm place was the loveliest part of a trip.",
    "🔦",
    "🏮",
    "Eine kleine Taschenlampe",
    "Licht im Schneesturm",
    "A little torch",
    "Light in the snowstorm"
  ],
  [
    "Im Geschäft roch es nach frischem Brot. Während Mara auf ihre Fahrt wartete, beschrieb sie Leo den neuen Stern und die seltsamen Hinweise. Leo hörte aufmerksam zu und erzählte von ihrem eigenen verschneiten Heimweg. Das Gespräch tat beiden gut. Später zog draußen der Lichterglanz der Häuser an Maras Fenster vorbei. Sie sah einen Schneemann mit einem schiefen Hut und einen Tannenbaum, dessen Zweige mit goldenen Kugeln geschmückt waren. Die Welt konnte gleichzeitig aufregend und friedlich sein. Mara war froh, dass sie sich Zeit genommen hatte, ihre Fahrtinformationen zu prüfen.",
    "The shop smelled of fresh bread. While waiting for her ride, Mara told Leo about the new star and the strange clues. Leo listened carefully and described her own snowy journey home. The conversation cheered them both. Later, the lights of the houses drifted past Mara's window. She saw a snowman with a crooked hat and a fir tree decorated with golden baubles. The world could be exciting and peaceful at the same time. Mara was glad she had taken a moment to check her journey details.",
    "🚕",
    "🏘️",
    "Ein Taxi im Winter",
    "Lichter am Heimweg",
    "A winter taxi",
    "Lights on the way home"
  ],
  [
    "Die Bibliothek war warm und still. Zwischen den Regalen standen kleine Papiersterne, die Kinder gebastelt hatten. Eine alte Karte an der Wand zeigte Winterhain, wie es viele Jahre zuvor ausgesehen hatte. Mara entdeckte darauf vertraute Dächer und eine Brücke, die sie schon besucht hatte. Sie stellte sich vor, wie Menschen früher ohne Telefon ihren Weg fanden. Leo und Mara verglichen ihre Hinweise, bis die Zeichen immer vertrauter wurden. Gemeinsam nachzudenken machte ihnen mehr Spaß, als allein auf eine schnelle Lösung zu hoffen. Sie freuten sich über jedes neu entdeckte Detail.",
    "The library was warm and quiet. Little paper stars made by children stood between the bookshelves. An old map on the wall showed Winterhaven as it had looked many years earlier. Mara recognised familiar rooftops and a bridge she had already visited. She imagined how people used to find their way without phones. Leo and Mara compared their clues until the symbols began to look familiar. Thinking together was much more fun than hoping for a quick solution alone. Every newly discovered detail delighted them.",
    "🗺️",
    "📚",
    "Die geheimnisvolle Karte",
    "Die Winterbibliothek",
    "The mysterious map",
    "The winter library"
  ],
  [
    "Das Gespräch im Zug war nur kurz, aber Mara dachte noch lange darüber nach. Die Reisende hatte selbst gesagt, welche Unterstützung sie brauchte. Es war gut gewesen, zuzuhören, statt sofort über ihren Kopf hinweg zu entscheiden. Als die Zugbegleiterin kam, trat Mara zurück und ließ ihr Platz. Danach blickte sie hinaus auf eine Reihe verschneiter Laternen. Eine davon blinkte im Wind. Mara stellte sich vor, wie viele kleine hilfreiche Handlungen jeden Tag unbemerkt blieben. Vielleicht waren auch sie Sterne, die man nicht mit den Augen sehen konnte.",
    "The conversation on the train was brief, but Mara thought about it for a long time. The traveller had explained what kind of support she needed. Listening had been better than deciding for her. When the train attendant arrived, Mara stepped back to give her room. Afterwards, she looked out at a row of snowy streetlights, one flickering in the wind. She wondered how many small acts of helpfulness went unnoticed every day. Perhaps they were stars too, even if they could not be seen.",
    "🤝",
    "🚆",
    "Eine helfende Geste",
    "Im Weihnachtszug",
    "A helping gesture",
    "On the Christmas train"
  ],
  [
    "Die Kinder in der Kapelle sangen noch nicht ganz im gleichen Takt, doch gerade das machte ihre Stimmen so liebenswert. Mara hörte von draußen zu, während eine Familie vor dem Eingang aufeinander wartete. Über dem Marktplatz hingen zwölf goldene Sterne aus Papier. Sie zählte sie langsam und dachte an die zwölf Lichter ihrer Reise. Was würde sie in den verbleibenden Tagen entdecken? Eine ältere Dame schenkte ihr ein freundliches Lächeln. Mara erwiderte es und ging mit einem warmen Gefühl weiter. Der halbe Advent war vergangen, aber es gab noch viel zu erleben.",
    "The children in the chapel were not quite singing in time, which made their voices all the more endearing. Mara listened from outside while a family waited for one another at the entrance. Twelve golden paper stars hung above the market square. She counted them slowly and thought of the twelve lights from her journey. What would the remaining days bring? An elderly lady gave her a friendly smile. Mara smiled back and walked on with a warm feeling. Half of Advent had passed, but there was still so much to discover.",
    "🎄",
    "🔔",
    "Der geschmückte Markt",
    "Glocken der Kapelle",
    "The decorated market",
    "Chapel bells"
  ],
  [
    "Mara setzte sich auf eine Bank nahe den Lichterketten und betrachtete den Brief. Die drei Herzen waren mit auffallend sorgfältigen Linien gezeichnet. Sie dachte an Menschen, die sich an einem kalten Dezemberabend vielleicht einsam fühlten, und an die Freude über eine unerwartete Nachricht. In ihrer Tasche fand sie einen Stift und ein kleines Stück Papier. Sie schrieb ein paar freundliche Worte für jemanden, der sie lesen könnte. Nicht jeder Brief musste ein Geheimnis enthalten. Manchmal war die schönste Botschaft einfach, dass jemand an einen dachte.",
    "Mara sat on a bench near the fairy lights and studied the letter. The three hearts had been drawn with remarkable care. She thought of people who might feel lonely on a cold December evening and the happiness an unexpected message could bring. In her pocket she found a pen and a small piece of paper. She wrote a few kind words for someone who might read them. Not every letter had to contain a mystery. Sometimes the loveliest message was simply knowing someone was thinking of you.",
    "💌",
    "❤️",
    "Der besondere Brief",
    "Drei Weihnachtsherzen",
    "The special letter",
    "Three Christmas hearts"
  ],
  [
    "Am Fenster schwebten Wolken über den weißen Hügeln. Mara breitete die Liste auf dem Tisch aus und überlegte, was sie auf ihrer Reise wirklich brauchen würde. Sie erinnerte sich an eine frühere Fahrt, bei der sie lange nach einer Kleinigkeit im Gepäck gesucht hatte. Diesmal wollte sie es sich leichter machen. Nachdem alles seinen Platz gefunden hatte, gönnte sie sich eine Pause mit einem Stück Schokolade. Ein sorgfältig gepackter Koffer war vielleicht kein aufregendes Abenteuer, dachte sie, aber er konnte den Beginn eines schönen Abenteuers erleichtern.",
    "Clouds drifted over the white hills beyond the window. Mara spread the list across the table and considered what she would really need on her journey. She remembered a previous trip when she had spent a long time searching through her luggage for something small. This time she wanted to make things easier. Once everything had found its place, she took a break with a piece of chocolate. A carefully packed suitcase might not be an exciting adventure in itself, she thought, but it could make a lovely adventure easier to begin.",
    "🎁",
    "✈️",
    "Das Wolkenpäckchen",
    "Die nächste Reise",
    "The cloud-wrapped parcel",
    "The next journey"
  ],
  [
    "Die kleinen Lichter warfen weiche Schatten an die Wand. Aus dem Gemeinschaftsraum hörte Mara ein leises Klavierspiel, und jemand summte dazu. Sie blieb im Flur stehen und betrachtete die geschmückte Tannengirlande. Danach kehrte sie in ihr Zimmer zurück, legte das Notizbuch neben ihr Bett und öffnete kurz den Vorhang. Über dem Hof glänzte der Schnee wie ein Teppich aus winzigen Kristallen. Mit jedem gefundenen Stern verstand sie ein wenig besser, warum Vorbereitung und Ruhe zusammengehörten. Sie konnte sich ganz auf den friedlichen Abend freuen.",
    "The little lights cast soft shadows across the walls. From the common room Mara heard a piano playing quietly, with someone humming along. She paused in the hallway to admire the decorated fir garland. Back in her room, she placed her notebook beside the bed and briefly opened the curtain. Snow glittered across the courtyard like a carpet of tiny crystals. With each star she understood a little better why preparation and peace belonged together. She could simply enjoy the quiet evening.",
    "🕯️",
    "🎹",
    "Der warme Kerzenschein",
    "Musik am Abend",
    "Warm candlelight",
    "Evening music"
  ],
  [
    "Der Sturm hatte über Nacht kleine Schneeberge vor die Haustür geweht. Die Wirtin stellte einen Besen bereit und lud die Gäste zunächst zu einem warmen Frühstück ein. Mara blickte auf ihre ursprünglichen Pläne und ließ sie ohne Bedauern beiseite. Draußen konnte man den Kirchturm kaum erkennen. Drinnen erzählte jemand eine lustige Weihnachtsgeschichte, und bald lachten alle am Tisch. Ein unerwarteter Aufenthalt musste keineswegs verlorene Zeit sein. Als der Wind später nachließ, war Mara froh über ihre Entscheidung. Der Tag hatte anders begonnen als geplant und war trotzdem schön geworden.",
    "Overnight, the storm had piled little drifts of snow against the front door. The innkeeper set out a broom and invited the guests to enjoy a warm breakfast first. Mara looked at her original plans and set them aside without regret. Outside, the church tower was barely visible. Indoors, someone told a funny Christmas story and soon everyone at the table was laughing. An unexpected delay did not have to be wasted time. When the wind eased later, Mara was glad of her decision. The day had begun differently from her plans and had still turned out beautifully.",
    "❄️",
    "🏔️",
    "Der Schneesturm",
    "Winterberge",
    "The snowstorm",
    "Winter mountains"
  ],
  [
    "An der Kreuzung hing eine Lichterkette zwischen zwei alten Häusern. Mara blieb unter ihr stehen und atmete die klare Winterluft ein. Sie dachte daran, wie verlockend eine Abkürzung sein konnte, besonders wenn man müde war. Doch der längere Weg führte an einer Bäckerei vorbei, vor deren Fenster ein kleines Dorf aus Lebkuchen aufgebaut war. Das hätte sie auf dem anderen Weg nie gesehen. Sie betrachtete die winzigen Zuckertüren und die Schokoladendächer und lächelte. Manchmal hielt gerade der verlässliche Weg eine unerwartete Überraschung bereit.",
    "Fairy lights hung between two old houses at the crossroads. Mara stopped beneath them and breathed in the clear winter air. She thought about how tempting a shortcut could be, particularly when one was tired. But the longer route passed a bakery whose window held a tiny gingerbread village. She would never have seen it along the other path. She admired the miniature sugar doors and chocolate roofs and smiled. Sometimes the dependable route held an unexpected surprise of its own.",
    "🧭",
    "🏠",
    "Der Wegweiser",
    "Ein beleuchteter Heimweg",
    "The signpost",
    "An illuminated way home"
  ],
  [
    "Mara erinnerte sich daran, wie überzeugend ein hübsches Bild und ein freundlicher Weihnachtsgruß wirken konnten. Gerade deshalb nahm sie sich einen Augenblick, um die Nachricht in Ruhe anzusehen. Danach legte sie das Telefon weg. Statt auf ein vermeintliches Geschenk zu warten, freute sie sich auf das angekündigte Singen. Am Abend standen vor der Kirche kleine Gruppen von Menschen zusammen. Ihre Stimmen klangen durch den winterlichen Platz. Mara sang leise mit und dachte: Die schönsten Einladungen brauchen keinen Druck. Sie lassen einem Zeit, selbst zu entscheiden.",
    "Mara remembered how convincing a pretty picture and a friendly Christmas greeting could seem. That was exactly why she took a moment to look at the message calmly. Then she put her phone away. Instead of waiting for a supposed gift, she looked forward to the announced carol singing. In the evening, little groups gathered outside the church, their voices carrying across the winter square. Mara sang softly along and thought: the loveliest invitations do not create pressure. They give you time to decide for yourself.",
    "📱",
    "🎶",
    "Die verdächtige Nachricht",
    "Echtes Adventssingen",
    "The suspicious message",
    "Real carol singing"
  ],
  [
    "Unter der Brücke floss das Wasser langsam zwischen den vereisten Ufern hindurch. Mara betrachtete die Zahlen auf den Schildern und dachte an die vielen Länder, in denen Menschen Weihnachten auf unterschiedliche Weise feierten. Überall gab es Menschen, die halfen, wenn Hilfe gebraucht wurde. Am Geländer hing eine kleine goldene Schleife, die sich im Wind bewegte. Mara blieb dort einen Moment stehen, bevor sie weiterging. Sie freute sich, etwas Nützliches für ihre Reisen gelernt zu haben. Auch Wissen konnte ein Geschenk sein, das man mit anderen teilte.",
    "Beneath the bridge, water flowed slowly between icy banks. Mara studied the numbers on the signs and thought of the many countries where people celebrated Christmas in different ways. Everywhere there were people who helped when help was needed. A little golden ribbon fluttered on the railing. Mara paused for a moment before continuing. She was glad to have learned something useful for her travels. Knowledge, too, could be a gift to share with others.",
    "☎️",
    "🌉",
    "Wichtige Zahlen",
    "Die verschneite Brücke",
    "Important numbers",
    "The snowy bridge"
  ],
  [
    "Vor der Apotheke sammelten sich ein paar besorgte Menschen. Mara achtete darauf, dass der Weg frei blieb und niemand sich selbst in Gefahr brachte. Die helfenden Menschen sprachen ruhig miteinander, und jemand übernahm die Aufgabe, auf die Hilfe zu warten. Als Mara später weiterging, dachte sie an die Wärme der mitgebrachten Decke. Kleine Gesten konnten in schwierigen Momenten eine große Bedeutung haben. Es ging nicht darum, eine Heldin zu sein, sondern aufmerksam zu bleiben und die richtige Unterstützung zu ermöglichen. Der Stern erinnerte sie daran.",
    "A few concerned people gathered outside the pharmacy. Mara made sure the path stayed clear and nobody put themselves in danger. The people helping spoke calmly to one another, and someone took responsibility for waiting for assistance. As Mara walked on later, she thought of the warmth of the blanket someone had brought. Small gestures could mean a great deal in difficult moments. It was not about being a hero, but about staying attentive and making the right support possible. The star reminded her of that.",
    "🩹",
    "🧣",
    "Eine helfende Hand",
    "Wärme im Winter",
    "A helping hand",
    "Warmth in winter"
  ],
  [
    "Die kleine Glocke hatte einen hellen, freundlichen Klang. Während das Zugpersonal half, erinnerte Mara sich daran, wie verwirrend ein großer Bahnhof für ein Kind sein konnte. Sie blieb in der Nähe des belebten Bereichs und wartete geduldig. Als die Familie wieder zusammen war, breitete sich ein erleichtertes Lächeln auf den Gesichtern aus. Mara freute sich mit ihnen, ohne sich in den Mittelpunkt zu stellen. Später sah sie eine Gruppe Kinder, die Papiersterne für einen Weihnachtsbaum trug. Das helle Glöckchen schien noch einmal im Rhythmus ihrer Schritte zu klingen.",
    "The little bell had a bright, friendly sound. While the train staff helped, Mara remembered how confusing a large station could be for a child. She stayed near the busy area and waited patiently. When the family was together again, relieved smiles spread across their faces. Mara shared their happiness without making herself the centre of attention. Later, she saw a group of children carrying paper stars for a Christmas tree. The bright little bell seemed to ring once more in time with their footsteps.",
    "🔔",
    "🚋",
    "Das kleine Glöckchen",
    "Eine Reise im Advent",
    "The little bell",
    "An Advent journey"
  ],
  [
    "Im Warmen konnte Mara endlich die Handschuhe ausziehen. Sie beobachtete, wie langsam die Schneeflocken hinter der Fensterscheibe vorbeizogen. Die Suche hatte sie müde gemacht, und sie merkte, dass eine Pause ihr guttat. Sie trank etwas Warmes und dachte nicht mehr daran, sofort eine Lösung finden zu müssen. Erst als sie sich wieder gesammelt hatte, schaute sie in Ruhe auf den Platz. Dort standen Menschen mit Einkaufstaschen, Tannenzweigen und kleinen Geschenken. Der Advent hatte seinen eigenen Rhythmus. Mara musste nicht schneller sein als er.",
    "In the warmth, Mara could finally take off her gloves. She watched snowflakes drift slowly past the window. The search had tired her, and she realised how good a pause felt. She drank something warm and stopped thinking she had to find an answer immediately. Only once she felt settled again did she calmly look out over the square. People carried shopping bags, fir branches and little gifts. Advent had its own rhythm. Mara did not need to move faster than it.",
    "🌟",
    "🕰️",
    "Der leuchtende Stern",
    "Die Turmuhr",
    "The shining star",
    "The tower clock"
  ],
  [
    "Der Weihnachtsmann hatte Schnee auf seinen Schultern und eine freundliche Stimme. Mara betrachtete den goldenen Stern in seiner Hand, dann die Lichter, die bereits an den Häusern glänzten. Sie erinnerte sich an die vielen Begegnungen der letzten Wochen: an Leo, die Wirtin, die Reisenden und die Menschen auf dem Markt. Alle hatten auf ihre eigene Weise etwas zu ihrer Geschichte beigetragen. Der Weihnachtsmann lächelte, als hätte er ihre Gedanken erraten. Über ihnen raschelten Tannenzweige im Wind. Noch ein Licht fehlte, und Mara spürte, dass das Geheimnis am nächsten Abend eine besondere Bedeutung bekommen würde.",
    "Father Christmas had snow on his shoulders and a friendly voice. Mara looked at the golden star in his hand, then at the lights already shining on the houses. She remembered the encounters of the past weeks: Leo, the innkeeper, the travellers and the people at the market. Each had contributed to her story in their own way. Father Christmas smiled as if he had guessed her thoughts. Fir branches rustled above them in the wind. One light was still missing, and Mara sensed the mystery would take on a special meaning the next evening.",
    "🎅",
    "🛷",
    "Der Weihnachtsmann",
    "Ein roter Schlitten",
    "Father Christmas",
    "A red sleigh"
  ],
  [
    "Später erklangen auf dem Dorfplatz die Glocken, und aus den Häusern kamen Menschen mit Kerzen, Gebäck und warmen Grüßen. Mara sah die vielen Gesichter im goldenen Licht und dachte daran, wie sehr ihr die kleinen Begegnungen ans Herz gewachsen waren. Sie nahm ihr Notizbuch hervor und schrieb für Leo einen Weihnachtsgruß. Dann wünschte sie auch den Menschen neben sich einen friedlichen Abend. Über Winterhain schwebten die Sterne, und zwischen ihnen funkelte das Herz. Mara wusste, dass die Suche hier endete, aber die kleinen guten Entscheidungen weitergehen konnten. Das war ihr schönstes Weihnachtsgeschenk.",
    "Later, bells rang across the village square, and people came out of their houses with candles, pastries and warm greetings. Mara looked at the many faces in the golden light and thought of how dear those small encounters had become. She took out her notebook and wrote a Christmas greeting for Leo. Then she wished the people beside her a peaceful evening too. The stars floated above Winterhaven, with the heart shining between them. Mara knew the search ended here, but the small good decisions could continue. That was her loveliest Christmas gift.",
    "🎄",
    "❤️",
    "Weihnachten in Winterhain",
    "Das letzte Licht",
    "Christmas in Winterhaven",
    "The final light"
  ]
];

const style = document.createElement('style');
style.textContent = '.advent-scene-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:14px 0 18px}.advent-scene{margin:0;overflow:hidden;border:1px solid #dfc598;border-radius:17px;background:#fff9ec;box-shadow:0 5px 15px #142a4515}.advent-scene svg{display:block;width:100%;height:auto}.advent-scene figcaption{padding:10px 8px;text-align:center;color:#6d522b;font-size:13px;font-weight:750;line-height:1.35}.advent-scene{animation:adventSceneReveal .6s both}.advent-scene:nth-child(2){animation-delay:.12s}@keyframes adventSceneReveal{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}.advent-narration{margin:12px 0 18px;padding:13px;background:#f8efdd;border:1px solid #dfc598;border-radius:15px}.advent-narration-controls{display:flex;flex-wrap:wrap;gap:8px}.advent-narration button{border:1px solid #cba76b;border-radius:12px;background:#fffaf0;color:#243950;padding:10px 14px;min-height:44px;font-weight:750;box-shadow:none}.advent-narration button[data-action="play"]{background:#eacb88;color:#142941}.advent-narration button:disabled{opacity:.5;cursor:default}.advent-narration-status{margin:8px 0 0;color:#596778;font-size:13px}.advent-extended-story{margin-top:15px!important;line-height:1.85!important;white-space:normal}.advent-scene-star{transform-box:fill-box;transform-origin:center;animation:adventSceneTwinkle 3.6s ease-in-out infinite alternate}@keyframes adventSceneTwinkle{from{opacity:.55;transform:scale(.8)}to{opacity:1;transform:scale(1.07)}}@media(max-width:420px){.advent-scene-gallery{gap:8px}.advent-scene figcaption{font-size:12px;padding:8px 4px}.advent-narration button{padding:9px 11px;font-size:14px}}@media(prefers-reduced-motion:reduce){.advent-scene,.advent-scene-star{animation:none!important}}';
document.head.append(style);

const palettes=[['#192e4b','#52788d','#ffe1a0'],['#21464f','#779c9c','#ffddaa'],['#4b304c','#956575','#ffdda3'],['#24334f','#747daf','#ffe7b4'],['#493b52','#b1867d','#ffdf9b']];
const NS='http://www.w3.org/2000/svg';
function make(tag,attrs,parent) {
  const n=document.createElementNS(NS,tag);
  Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));
  if(parent)parent.append(n);
  return n;
}
function illustration(day,index,symbol,caption) {
  const figure=document.createElement('figure');figure.className='advent-scene';
  const svg=make('svg',{viewBox:'0 0 320 180','aria-hidden':'true',focusable:'false'},figure);
  const p=palettes[(day+index*2)%palettes.length],id='advent-sky-'+day+'-'+index;
  const defs=make('defs',{},svg);
  const grad=make('linearGradient',{id,x1:0,y1:0,x2:0,y2:1},defs);
  make('stop',{offset:'0%','stop-color':p[0]},grad);make('stop',{offset:'100%','stop-color':p[1]},grad);
  make('rect',{width:320,height:180,fill:'url(#'+id+')'},svg);
  make('circle',{cx:index?55:260,cy:39,r:19,fill:p[2],opacity:'.84'},svg);
  for(let i=0;i<19;i++) {
    const x=(day*31+i*47+index*17)%306+7,y=(day*11+i*23)%84+6;
    make('circle',{cx:x,cy:y,r:i%4===0?2:1,fill:'#fff4d7',opacity:'.75',class:i%4===0?'advent-scene-star':''},svg);
  }
  make('path',{d:'M0 125 Q46 83 93 122 T191 120 T320 111 V180 H0Z',fill:'#a3bac9'},svg);
  make('path',{d:'M0 145 Q75 113 145 145 T320 136 V180 H0Z',fill:'#e7edf1'},svg);
  for(const x of [24,68,250,291]) {
    const h=26+(x+day*7)%18;
    make('path',{d:'M'+x+' '+(142-h)+' l-15 '+h+' h30 Z',fill:'#264c55'},svg);
    make('path',{d:'M'+x+' '+(141-h)+' l-8 15 h16 Z',fill:'#eef5f5'},svg);
    make('rect',{x:x-2,y:142,width:4,height:8,fill:'#644b47'},svg);
  }
  make('circle',{cx:160,cy:87,r:48,fill:'#101e37',opacity:'.45',stroke:p[2],'stroke-width':2},svg);
  const icon=make('text',{x:160,y:110,'text-anchor':'middle','font-size':60,'font-family':'Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif'},svg);
  icon.textContent=symbol;
  const star=make('text',{x:213,y:55,fill:p[2],'font-size':23,class:'advent-scene-star'},svg);star.textContent='✦';
  make('path',{d:'M0 166 Q80 151 160 166 T320 163 V180 H0Z',fill:'#fffaf1'},svg);
  const label=document.createElement('figcaption');label.textContent=caption;figure.append(label);
  return figure;
}
const strings={
de:{play:'▶ Vorlesen',pause:'Ⅱ Pause',resume:'▶ Weiterhören',stop:'■ Stoppen',ready:'Höre dir die Geschichte in Ruhe an.',playing:'Die Geschichte wird vorgelesen …',paused:'Vorlesen pausiert.',done:'Die Geschichte ist zu Ende.',unavailable:'Die Vorlesefunktion wird von diesem Browser nicht unterstützt.',error:'Die Stimme konnte nicht abgespielt werden. Bitte prüfe die Sprachausgabe deines Geräts.'},
en:{play:'▶ Read aloud',pause:'Ⅱ Pause',resume:'▶ Resume',stop:'■ Stop',ready:'Listen to the story at your own pace.',playing:'Reading the story aloud …',paused:'Reading paused.',done:'The story has ended.',unavailable:'This browser does not support read-aloud.',error:'The voice could not play. Please check your device speech settings.'}
};
let active=null,sequence=0;
function stop(){
  sequence++;
  if(active){
    const a=active;active=null;
    if('speechSynthesis' in window)window.speechSynthesis.cancel();
    a.reset();
  }
}
function addNarration(parent,title,text,lang) {
  const tr=strings[lang]||strings.de;
  const panel=document.createElement('div');panel.className='advent-narration';
  const row=document.createElement('div');row.className='advent-narration-controls';panel.append(row);
  const status=document.createElement('p');status.className='advent-narration-status';status.setAttribute('role','status');panel.append(status);
  const button=(action,label)=>{const b=document.createElement('button');b.type='button';b.dataset.action=action;b.textContent=label;row.append(b);return b;};
  const play=button('play',tr.play),pause=button('pause',tr.pause),end=button('stop',tr.stop);
  const supported='speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const reset=(message=tr.ready)=>{play.disabled=!supported;pause.disabled=true;pause.textContent=tr.pause;end.disabled=true;status.textContent=message;};
  reset(supported?tr.ready:tr.unavailable);
  parent.append(panel);
  if(!supported)return;
  const synth=window.speechSynthesis;
  let paused=false;
  const chunks=[title,...text.match(/[^.!?…]+[.!?…]+[”"»’']*|[^.!?…]+$/g)||[text]].map(s=>s.trim()).filter(Boolean);
  play.addEventListener('click',()=>{
    stop();paused=false;
    const id=++sequence;
    const locale=lang==='en'?'en-GB':'de-DE';
    const prefix=locale.slice(0,2);
    const voices=synth.getVoices().filter(v=>v.lang.toLowerCase().startsWith(prefix));
    const voice=voices.find(v=>v.localService&&v.lang.toLowerCase()===locale.toLowerCase())||voices.find(v=>v.localService)||voices.find(v=>v.lang.toLowerCase()===locale.toLowerCase())||voices[0];
    active={reset};
    play.disabled=true;pause.disabled=false;end.disabled=false;status.textContent=tr.playing;
    let i=0;
    const next=()=>{
      if(id!==sequence||!active)return;
      if(i>=chunks.length){active=null;reset(tr.done);return;}
      const utterance=new SpeechSynthesisUtterance(chunks[i++]);utterance.lang=locale;utterance.rate=.92;utterance.pitch=1;
      if(voice)utterance.voice=voice;
      active.utterance=utterance;
      utterance.onend=()=>{if(id===sequence){if(paused){active.pending=next;}else next();}};
      utterance.onerror=()=>{if(id===sequence){active=null;reset(tr.error);}};
      try{synth.speak(utterance);}catch(e){active=null;reset(tr.error);}
    };
    next();
  });
  pause.addEventListener('click',()=>{
    if(!active)return;
    if(paused){paused=false;const pending=active.pending;active.pending=null;synth.resume();if(pending)pending();pause.textContent=tr.pause;status.textContent=tr.playing;}
    else{paused=true;synth.pause();pause.textContent=tr.resume;status.textContent=tr.paused;}
  });
  end.addEventListener('click',stop);
}
function render(root,day,lang,chapter) {
  stop();
  const data=chapters[day-1],paragraph=root.querySelector('.story-text');
  if(!data||!paragraph)return;
  const en=lang==='en',extension=data[en?1:0],section=paragraph.parentElement;
  const gallery=document.createElement('div');gallery.className='advent-scene-gallery';
  gallery.append(illustration(day,0,data[2],data[en?6:4]),illustration(day,1,data[3],data[en?7:5]));
  paragraph.before(gallery);
  const narration=document.createElement('div');
  gallery.after(narration);
  addNarration(narration,chapter.title,chapter.story+' '+extension,lang);
  const extra=document.createElement('p');extra.className='story-text advent-extended-story';extra.textContent=extension;paragraph.after(extra);
}
window.AdventStory=Object.freeze({render,stop});
window.addEventListener('pagehide',stop);
})();
