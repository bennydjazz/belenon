// The five factions of Belenon: Roots, for factions.html and the homepage's Factions tab (rewritten 2026-11-28).
// Creed and character only (user, 2026-11-28): who each faction is, what it believes, its look and people, its home and
// its rare legend's art. No play style, mechanics, signature cards, rivalries or real-genre history here; play style is on
// mechanics-article.html (How Roots Plays) and the songs are on songbook.html.
// Sources: roots-remix/art-bible.md (peoples, looks, places, light, who's in the background, signature peoples from canon),
// side-a-side-b-plan.md (Side A's conflict: who counts as music), mtg-set-reference/lore/planes/belenon.md (Windriddle
// Palaces, Royal Knights, Sacred Winds, Edge of Malacol), and the card rows and flavor text in roots-remix/roots/*.md.
// Order follows the color ring W-U-R-G-B: Cadenza (WU), Improvisari (UR), Hearthsong (RG), Deltari (BG), Jubilee (WB).
// Images are plain files listed in art-factions.json; nothing here is rendered live from the gallery.

// The Winds as the cards name them (Dawnwind's Judgment, Highwind's Clearing, Duskwind's Requiem, Stormwind's Fury,
// Groundwind's Stampede); the story page uses the same names.
const WINDS = { W: "the Dawnwind", U: "the Highwind", B: "the Duskwind", R: "the Stormwind", G: "the Groundwind" };
const COLOR_NAMES = { W: "white", U: "blue", B: "black", R: "red", G: "green" };

// quote / quoteBy: a line of current card flavor text, attributed to its card.
// teaser: one or two sentences for the homepage's Factions tab.
// hero: the faction's rare or mythic Belenon legend: [card code, name, alt]; the painting is site-art/factions/<id>.jpg.
// art: two more card paintings of the faction's people and places: [file name in site-art/factions/, caption, alt].
const FACTIONS = [
  { id: "cadenza", name: "Cadenza Conservatory", genre: "Classical", colors: "WU", colorName: "White-Blue",
    quote: "Again. From the top. Exactly as written.", quoteBy: "Maestro Averre",
    teaser: "The Conservatory's Royal Knights and Aven keep music exactly as it was written, in the wind-combed Windriddle Palaces. For generations they have decided what counts as music on Belenon.",
    who: "The establishment. The Cadenza Conservatory keeps Belenon's written music: every piece is set down on paper, rehearsed until it is correct, and only then performed, exactly as written. Its Royal Knights, as practiced in courtesy as in combat, guard the halls and lead the orchestra, and its Aven sing from the high galleries. For as long as anyone remembers, the Conservatory has decided what counts as music on Belenon, which makes it the wall every other sound is singing at. Not every pupil agrees with the wall. The best of them learn every rule so they will know which ones are worth breaking.",
    look: "Tailored and courtly: fitted coats, lace cuffs and laurel embroidery in white with blue and gilt, and a formal posture to match. The knights wear real plate, steel and gold, with crimson at the edges. The Aven come in every feather, swan, crane, lark and robin, their wings spread wide when they sing.",
    place: "The Windriddle Palaces: not stone but great pale blades and splinters of gold and white, all swept one way as if combed by the wind, with needle spires rising over green grassland. The palaces are instruments. Whatever you play in them, they play back. Inside, daylight pours through tall windows into arched halls, and at night the chandeliers burn with candles. Swans and herons keep the palace waters, and griffins and sphinxes keep the spires.",
    people: "Royal Knights (human and Aven), Aven musicians, a few Leonin courtiers", home: "The Windriddle Palaces",
    hero: ["MZG42", "Isolde Silverbaton, Knight-Conductor", "A gray-haired knight in a gold cuirass and white lace skirts raises a sword like a baton on a palace terrace, a ghostly armored knight forming from wind and sheets of music beside her."],
    emblemAlt: "A white feather curled into a treble clef, flanked by two white songbirds on swirling winds.",
    sheet: "Concept sheet: the Royal Knights",
    sheetAlt: "Concept sheet: the Royal Knights of Belenon: a Loxodon and a Rhox in steel plate, a white-winged Aven in gold armor with a spear, a human knight in white, crimson and gold, and a Leonin examiner in a court coat holding a score.",
    art: [["CW14", "Skylark Soprano", "An Aven soprano in a white lace gown with blue ribbons sings in flight high above the Windriddle Palaces' spires."],
          ["RL24", "Windriddle Palaces", "Pale, wind-swept palace blades and spires curve over green fields, waterfalls and garden terraces under a pink and blue sky."]] },

  { id: "improvisari", name: "The Improvisari", genre: "Jazz", colors: "UR", colorName: "Blue-Red",
    quote: "Dig it, cat: the Lantern Quarter never closes. It just changes keys.", quoteBy: "Leonin Hepcat",
    teaser: "Night Aven in midnight-blue suits who play the Lantern Quarter of Bellmouth after midnight. No tune goes the same way twice, and the best note is the one nobody saw coming.",
    who: "The Improvisari come alive after midnight. They are night Aven, nightjars, owls, crows, herons and nighthawks, and they play the way the night moves: no tune the same way twice, every solo an answer to the last one, and the best note the one nobody saw coming. They listen for the gap in the band and step into it. The Conservatory calls it noise. Some of its students sneak out to hear it anyway, and a few Improvisari sneak into its practice rooms to borrow chords and leave better ones behind.",
    look: "Bebop dress of the 1940s and 50s: suits of midnight blue and deep navy with crimson ties, pocket squares, linings and hatbands, and now and then a whole crimson suit. Their wings slip out through slits in their jackets, folded on the bandstand and wide open over the rooftops. Berets, hats and round spectacles, and an instrument for every bird: piano, upright bass, drums, saxophone, vibraphone and voice.",
    place: "The Lantern Quarter of Bellmouth, after midnight: narrow brick streets slick with rain and low cellar clubs where candles burn in red glass on every table. The best room in the Quarter is The Nightjar Club, with no sign, no menu and no closing time, just a nightjar painted on the door. The music starts after the last streetcar and stops before the first milk wagon. Alley cats, foxes and moths keep the late hours with them.",
    people: "Aven (night birds), a few Leonin", home: "The Lantern Quarter, Bellmouth",
    hero: ["MZG32", "Zuri Nightkey, Last Call", "A crow Aven in a midnight-blue suit, red tie and red hat flies over moonlit rooftops playing a trumpet, red and gold ribbons of notes trailing behind him."],
    emblemAlt: "A trumpet with a crescent moon in its bell, two black cats and distant lanterns in swirling winds.",
    sheet: "Concept sheet: the Improvisari",
    sheetAlt: "Concept sheet: four night Aven in bebop suits of navy and crimson: a nightjar on saxophone, an owl on upright bass, a crow at the vibraphone and a heron on snare drum, with costume and instrument studies.",
    art: [["UU08", "Upright Bassist", "A heron Aven in a dark suit and red tie plays a red upright bass in mid-air beside a stairwell lamp, blue ribbons of notes circling him."],
          ["RL23", "The Nightjar Club", "A red door with a nightjar painted on it glows on a rain-slick brick street by the water at night, nightjars perched on a wire above."]] },

  { id: "hearthsong", name: "Hearthsong Circle", genre: "Folk", colors: "RG", colorName: "Red-Green",
    quote: "Sing it loud enough and the walls start listening.", quoteBy: "Protest Song",
    teaser: "Loxodon travelers on the red dirt roads who sing, around every campfire, about what happened and what ought to change. Their stories grow with every telling, and anyone may walk along.",
    who: "The Hearthsong Circle has no hall. It walks. Loxodon elders lead the caravan down the red dirt roads, and anyone who falls in beside them becomes part of the song. Their songs say what happened and what ought to change, and they grow a verse with every mile, because a Hearthsong story gets a little bigger every time it is told. By now, they say, their oldest guitar takes two Loxodons to carry. One voice can be talked over. A whole road singing cannot.",
    look: "Layered traveling gear: quilted and patchwork coats, bedrolls, kerchiefs, straw hats and long skirts in forest green, russet and brick red, all dusty from the road. Their hide is warm tan and clay, browned by the sun of a thousand miles. They play fiddle, banjo, guitar, mandolin, harmonica and jug, and carry handmade cloth banners painted with a hearth and a leaf.",
    place: "The open road: red dirt roads through golden harvest fields, long lines of wooden wagons behind the oxen, and a campfire circle every night under a rose sky. At Wagonwheel Hollow every wagon stops for one night, one fire and one song nobody has heard yet. Past the last fence post lies the Edge of Malacol, a misty country of giant shelving growths, sky serpents and tall-tale beasts, where the stories stop being stories.",
    people: "Loxodons, with the odd Leonin", home: "The open road",
    hero: ["MZG12", "Perpetua, Mother of the Grove", "A Loxodon elder in green and cream shawls embroidered with leaves holds out a glowing woven cloth, while a cat made of moss and leaves steps toward her under an old oak."],
    emblemAlt: "A campfire whose flames turn into oak leaves, with two swallows above a road through golden fields at sunset.",
    sheet: "Concept sheet: the Hearthsong Circle",
    sheetAlt: "Concept sheet: a Loxodon elder with a walking stick, a Loxodon woman with a guitar, a Leonin traveler with a banjo and harmonica, and a young Loxodon fiddler carrying a hearth-and-leaf banner, all in patchwork traveling clothes.",
    art: [["CR13", "Caravan Songleader", "A Loxodon in a patchwork coat dances through a harvested wheat field waving a mandolin, a line of covered wagons and oxen behind him."],
          ["RL11", "Wagonwheel Hollow", "A rutted red dirt road winds out of a redwood forest toward a green valley, ribbons of music drifting along it."]] },

  { id: "deltari", name: "Deltari Wanderers", genre: "Blues", colors: "BG", colorName: "Black-Green",
    quote: "You learn the blues the same way I did. One loss at a time.", quoteBy: "Mother Sorrel",
    teaser: "Frogfolk of the Long Delta who play the blues by firelight over black water. Every hard night becomes a song, and in their songs nothing lost is ever quite gone.",
    who: "The Deltari Wanderers are Frogfolk of the river country, and they turn every hard night into a song. They play for whoever will listen and sing for the ones who are gone, because on the Long Delta nothing lost stays lost for long: when the river rises, it carries off the porches and brings back what the town buried. A Deltari never stays anywhere long enough to get sad. And at the crossroads, after midnight, a stranger waits: a tall wind spirit in a long dark coat and wide-brimmed hat, holding out an open hand.",
    look: "Worn town clothes of the 1930s: dark vests, braces, rolled shirt sleeves, bowler and flat caps, in black, charcoal, bottle and moss green and faded olive. Their skin is the color of the river at night, mud brown, slate and near-black, marked with rust and ochre. Slide and resonator guitars, harmonicas, washboards, and a voice that carries over the water.",
    place: "The Long Delta at night: slow black water, cypress hung with moss, and stilt houses lit by porch fires and pot-bellied stoves. At Cypress Stillwater you can hear a guitar a mile off, and the water is too dark to see what is listening. At midnight there is Hollow Mile Crossroads: two dirt roads, one signpost and nobody around for a mile. Gators, turtles, catfish and fireflies keep the Wanderers company, and something with red eyes walks the road behind them.",
    people: "Frogfolk", home: "The Long Delta",
    hero: ["MZG22", "Magnolia, Queen of the Low Road", "A Frogfolk singer in a wide black hat with a magnolia, pearls and a dark green coat wades through a moonlit cypress swamp, a resonator guitar on her back and a ghostly band of Frogfolk playing behind her."],
    emblemAlt: "A road signpost against a full moon over Delta water, with two crows and dark winds.",
    sheet: "Concept sheet: the Deltari Wanderers",
    sheetAlt: "Concept sheet: four Frogfolk blues players in 1930s dress of black and moss green, a slide guitarist, a harmonica player, a singer and a washboard player, and beside them a tall shadowy wind spirit in a long coat and wide hat.",
    art: [["CG15", "Deltari Busker", "A Frogfolk in a flat cap and green kerchief leaps along a riverboat's rail at dusk, a banjo on his back, catching a glowing note."],
          ["RL12", "Cypress Stillwater", "Stilt houses with lit windows stand among moss-hung cypress over still black water at night, fireflies drifting between them."]] },

  { id: "jubilee", name: "Jubilee Revival", genre: "Gospel", colors: "WB", colorName: "White-Black",
    quote: "Sing it back to me, and bring a friend.", quoteBy: "Hosanna Broadhorn, Jubilee Matriarch",
    teaser: "A Rhox congregation in white robes under the meadow tents. One voice calls, the whole tent answers, and there is always room on the bench for one more.",
    who: "The Jubilee Revival is a congregation, and it believes no voice should sing alone. One voice calls out, the whole tent answers, and everyone leaves stronger than they came. Most of the congregation are Rhoxes, broad and gentle, with Loxodons, Aven and Frogfolk on the same benches. They raise the tent on Friday, sing through Sunday and leave nothing behind but a circle of flattened grass. They remember the ones who have gone before, and when the old voices go quiet, the young ones grow bigger. There is always room on the bench for one more.",
    look: "Loose and plain: white choir robes with black stoles, simple Sunday dresses, big flowered hats, white gloves, paper fans and rolled sleeves, all in white, cream, black and charcoal. The music is piano, tambourines, hand claps, a choir of every voice, and an old pump organ that takes two to work the bellows.",
    place: "The revival meadow: white canvas tents with their sides rolled up, rows of wooden folding chairs, and midday sun glowing through the canvas. At the bottom of the meadow stands Sweet Hollow Chapel, its door propped open all summer so the singing can get out, and below it a slow clear river where people wade in dressed in white. Doves and songbirds sit on the tent ropes, and sheep graze between the services.",
    people: "Rhoxes, with Loxodons, Aven and Frogfolk", home: "The revival meadow",
    hero: ["MZG52", "Hosanna Broadhorn, Jubilee Matriarch", "A Rhox matriarch in a cream head wrap and white robe with a black stole points to the sunrise, a hymnal under her arm, as glowing Rhox singers rise behind her on ribbons of song."],
    emblemAlt: "A sun rising behind a striped revival tent, with two meadowlarks over a wildflower meadow.",
    sheet: "Concept sheet: the Jubilee Revival",
    sheetAlt: "Concept sheet: a congregation in white robes and black-and-white Sunday best: a Loxodon choir director, an Aven soprano, a Rhox deacon with a tambourine, a Frogfolk church mother with a fan, a young Leonin with a hymnal and a Loxodon in a cream suit.",
    art: [["RW12", "Jubilee Choirmother", "A Rhox choirmother in a white dress and black shawl opens her arms in a flowering meadow as two young Rhoxes run to her on ribbons of song."],
          ["RL25", "Sweet Hollow Chapel", "A small white chapel with its doors open sits under oaks in a wildflower meadow above a winding river, music drifting out."]] },
];
