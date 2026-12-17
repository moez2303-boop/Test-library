/** Content for the quick exercises (gate and Quick drill). Original, hand-written. */

// ---------------------------------------------------------------------------
// Picture words: an emoji that clearly shows one word
// ---------------------------------------------------------------------------

export interface PictureWord {
  emoji: string;
  word: string;
  reading: string;
  en: string;
}

export const PICTURE_WORDS: PictureWord[] = [
  { emoji: "🌋", word: "噴火", reading: "ふんか", en: "eruption" },
  { emoji: "🌪️", word: "竜巻", reading: "たつまき", en: "tornado" },
  { emoji: "⚡", word: "雷", reading: "かみなり", en: "thunder, lightning" },
  { emoji: "🌈", word: "虹", reading: "にじ", en: "rainbow" },
  { emoji: "🌊", word: "波", reading: "なみ", en: "wave" },
  { emoji: "🚑", word: "救急車", reading: "きゅうきゅうしゃ", en: "ambulance" },
  { emoji: "🚒", word: "消防車", reading: "しょうぼうしゃ", en: "fire engine" },
  { emoji: "🏥", word: "病院", reading: "びょういん", en: "hospital" },
  { emoji: "💊", word: "薬", reading: "くすり", en: "medicine" },
  { emoji: "🩹", word: "絆創膏", reading: "ばんそうこう", en: "adhesive bandage" },
  { emoji: "🌡️", word: "体温計", reading: "たいおんけい", en: "thermometer" },
  { emoji: "🤧", word: "くしゃみ", reading: "くしゃみ", en: "sneeze" },
  { emoji: "🥱", word: "欠伸", reading: "あくび", en: "yawn" },
  { emoji: "😴", word: "居眠り", reading: "いねむり", en: "dozing off" },
  { emoji: "🤝", word: "握手", reading: "あくしゅ", en: "handshake" },
  { emoji: "👏", word: "拍手", reading: "はくしゅ", en: "applause" },
  { emoji: "🙇", word: "お辞儀", reading: "おじぎ", en: "bow" },
  { emoji: "💍", word: "婚約", reading: "こんやく", en: "engagement" },
  { emoji: "🎂", word: "誕生日", reading: "たんじょうび", en: "birthday" },
  { emoji: "🎓", word: "卒業", reading: "そつぎょう", en: "graduation" },
  { emoji: "✈️", word: "飛行機", reading: "ひこうき", en: "airplane" },
  { emoji: "🚢", word: "船", reading: "ふね", en: "ship" },
  { emoji: "🚲", word: "自転車", reading: "じてんしゃ", en: "bicycle" },
  { emoji: "🚇", word: "地下鉄", reading: "ちかてつ", en: "subway" },
  { emoji: "🎫", word: "切符", reading: "きっぷ", en: "ticket" },
  { emoji: "🧳", word: "荷物", reading: "にもつ", en: "luggage" },
  { emoji: "🗺️", word: "地図", reading: "ちず", en: "map" },
  { emoji: "🔑", word: "鍵", reading: "かぎ", en: "key" },
  { emoji: "💡", word: "電球", reading: "でんきゅう", en: "light bulb" },
  { emoji: "🕯️", word: "蝋燭", reading: "ろうそく", en: "candle" },
  { emoji: "🧯", word: "消火器", reading: "しょうかき", en: "fire extinguisher" },
  { emoji: "🪜", word: "梯子", reading: "はしご", en: "ladder" },
  { emoji: "🧹", word: "箒", reading: "ほうき", en: "broom" },
  { emoji: "🛁", word: "風呂", reading: "ふろ", en: "bath" },
  { emoji: "✂️", word: "鋏", reading: "はさみ", en: "scissors" },
  { emoji: "✉️", word: "封筒", reading: "ふうとう", en: "envelope" },
  { emoji: "📦", word: "小包", reading: "こづつみ", en: "parcel" },
  { emoji: "🪙", word: "硬貨", reading: "こうか", en: "coin" },
  { emoji: "📰", word: "新聞", reading: "しんぶん", en: "newspaper" },
  { emoji: "📖", word: "読書", reading: "どくしょ", en: "reading (books)" },
  { emoji: "✏️", word: "鉛筆", reading: "えんぴつ", en: "pencil" },
  { emoji: "🖌️", word: "筆", reading: "ふで", en: "brush" },
  { emoji: "🎨", word: "絵の具", reading: "えのぐ", en: "paints" },
  { emoji: "🥁", word: "太鼓", reading: "たいこ", en: "drum" },
  { emoji: "🎣", word: "釣り", reading: "つり", en: "fishing" },
  { emoji: "🌾", word: "稲", reading: "いね", en: "rice plant" },
  { emoji: "🌻", word: "向日葵", reading: "ひまわり", en: "sunflower" },
  { emoji: "🌸", word: "桜", reading: "さくら", en: "cherry blossom" },
  { emoji: "🐝", word: "蜂", reading: "はち", en: "bee" },
  { emoji: "🦋", word: "蝶", reading: "ちょう", en: "butterfly" },
  { emoji: "🐜", word: "蟻", reading: "あり", en: "ant" },
  { emoji: "🐍", word: "蛇", reading: "へび", en: "snake" },
  { emoji: "🐢", word: "亀", reading: "かめ", en: "turtle" },
  { emoji: "🦉", word: "梟", reading: "ふくろう", en: "owl" },
  { emoji: "🐺", word: "狼", reading: "おおかみ", en: "wolf" },
  { emoji: "🦊", word: "狐", reading: "きつね", en: "fox" },
  { emoji: "🐒", word: "猿", reading: "さる", en: "monkey" },
  { emoji: "🐘", word: "象", reading: "ぞう", en: "elephant" },
  { emoji: "🍣", word: "寿司", reading: "すし", en: "sushi" },
  { emoji: "🍵", word: "お茶", reading: "おちゃ", en: "tea" },
  { emoji: "🥢", word: "箸", reading: "はし", en: "chopsticks" },
  { emoji: "🥚", word: "卵", reading: "たまご", en: "egg" },
  { emoji: "⏰", word: "目覚まし時計", reading: "めざましどけい", en: "alarm clock" },
  { emoji: "⌛", word: "砂時計", reading: "すなどけい", en: "hourglass" },
  { emoji: "☂️", word: "傘", reading: "かさ", en: "umbrella" },
  { emoji: "🧤", word: "手袋", reading: "てぶくろ", en: "gloves" },
  { emoji: "👘", word: "着物", reading: "きもの", en: "kimono" },
  { emoji: "👓", word: "眼鏡", reading: "めがね", en: "glasses" },
  { emoji: "🎁", word: "贈り物", reading: "おくりもの", en: "present, gift" },
  { emoji: "🏆", word: "優勝", reading: "ゆうしょう", en: "winning the championship" },
];

// ---------------------------------------------------------------------------
// Particle pop: one blank, four options, exactly one of which fits
// ---------------------------------------------------------------------------

export interface ParticleItem {
  /** Sentence with ＿ where the particle goes; readings as {漢字|かんじ}. */
  sentence: string;
  en: string;
  /** Correct option first; all four are checked not to fit except the first. */
  options: [string, string, string, string];
  note: string;
}

export const PARTICLE_ITEMS: ParticleItem[] = [
  { sentence: "{毎朝|まいあさ}、{駅|えき}＿{電車|でんしゃ}に{乗|の}ります。", en: "Every morning I get on the train at the station.", options: ["で", "を", "が", "へ"], note: "で marks where an action happens." },
  { sentence: "{東京|とうきょう}＿{住|す}んでいます。", en: "I live in Tokyo.", options: ["に", "で", "を", "が"], note: "住む takes に for the place you live." },
  { sentence: "{公園|こうえん}＿{散歩|さんぽ}しました。", en: "I took a walk through the park.", options: ["を", "に", "が", "と"], note: "を marks the space you move through (散歩する, 歩く, 渡る)." },
  { sentence: "{友達|ともだち}＿{映画|えいが}を{見|み}に{行|い}った。", en: "I went to see a movie with a friend.", options: ["と", "を", "に", "へ"], note: "と = together with someone." },
  { sentence: "{誰|だれ}＿この{窓|まど}を{割|わ}ったの？", en: "Who broke this window?", options: ["が", "は", "を", "で"], note: "A question word as subject takes が, never は." },
  { sentence: "{机|つくえ}の{上|うえ}に{本|ほん}＿あります。", en: "There's a book on the desk.", options: ["が", "を", "で", "へ"], note: "With ある/いる, the thing that exists takes が." },
  { sentence: "{京都|きょうと}＿{大阪|おおさか}まで{新幹線|しんかんせん}で{行|い}った。", en: "I went from Kyoto to Osaka by bullet train.", options: ["から", "に", "で", "を"], note: "から〜まで = from ... to ..." },
  { sentence: "{先生|せんせい}＿{日本語|にほんご}を{教|おし}えてもらった。", en: "I had my teacher teach me Japanese.", options: ["に", "を", "が", "で"], note: "〜てもらう marks the helper with に." },
  { sentence: "このペン＿{名前|なまえ}を{書|か}いてください。", en: "Please write your name with this pen.", options: ["で", "を", "に", "が"], note: "で marks a tool or means." },
  { sentence: "{私|わたし}は{犬|いぬ}＿{好|す}きです。", en: "I like dogs.", options: ["が", "を", "に", "で"], note: "好き, 嫌い, 上手, わかる take が for their object." },
  { sentence: "{試験|しけん}＿{合格|ごうかく}した。", en: "I passed the exam.", options: ["に", "を", "で", "が"], note: "合格する takes に." },
  { sentence: "{部屋|へや}＿{出|で}る。", en: "I leave the room.", options: ["を", "に", "で", "へ"], note: "を marks the place you leave (出る, 卒業する, 降りる)." },
  { sentence: "{雨|あめ}＿{降|ふ}っている。", en: "It's raining.", options: ["が", "を", "で", "に"], note: "Weather events are subjects: 雨が降る." },
  { sentence: "{友達|ともだち}＿{電話|でんわ}をかけた。", en: "I called a friend.", options: ["に", "を", "で", "が"], note: "に marks the person on the receiving end." },
  { sentence: "{駅|えき}の{前|まえ}＿{待|ま}っています。", en: "I'm waiting in front of the station.", options: ["で", "に", "を", "が"], note: "待つ is an action, so the place takes で." },
  { sentence: "{日曜日|にちようび}＿{会|あ}いましょう。", en: "Let's meet on Sunday.", options: ["に", "で", "を", "が"], note: "Days, dates and clock times take に." },
  { sentence: "{鳥|とり}が{空|そら}＿{飛|と}んでいる。", en: "A bird is flying through the sky.", options: ["を", "で", "に", "が"], note: "を marks the space moved through: 空を飛ぶ." },
  { sentence: "{風邪|かぜ}＿{学校|がっこう}を{休|やす}んだ。", en: "I stayed home from school because of a cold.", options: ["で", "に", "を", "が"], note: "で can mark a cause." },
  { sentence: "{紙|かみ}＿{飛行機|ひこうき}を{作|つく}った。", en: "I made a plane out of paper.", options: ["で", "を", "に", "が"], note: "で marks the material something is made from." },
  { sentence: "{窓|まど}＿{開|あ}いている。", en: "The window is open.", options: ["が", "を", "で", "に"], note: "開く is intransitive, so the window is the subject: が." },
  { sentence: "{窓|まど}＿{開|あ}けてください。", en: "Please open the window.", options: ["を", "が", "で", "に"], note: "開ける is transitive: you open something, を." },
  { sentence: "{兄|あに}は{医者|いしゃ}＿なった。", en: "My older brother became a doctor.", options: ["に", "を", "で", "が"], note: "〜になる = to become." },
  { sentence: "{日本|にほん}＿{来|き}て、もう{三年|さんねん}になる。", en: "It's been three years since I came to Japan.", options: ["に", "を", "で", "が"], note: "The destination of 来る takes に." },
  { sentence: "{宿題|しゅくだい}＿{忘|わす}れた。", en: "I forgot my homework.", options: ["を", "が", "に", "で"], note: "忘れる takes a direct object: を." },
  { sentence: "{彼女|かのじょ}＿プレゼントをあげた。", en: "I gave her a present.", options: ["に", "を", "で", "が"], note: "The receiver of あげる takes に." },
  { sentence: "{自転車|じてんしゃ}＿{学校|がっこう}へ{行|い}く。", en: "I go to school by bike.", options: ["で", "を", "に", "が"], note: "Means of transport takes で." },
  { sentence: "{机|つくえ}＿{上|うえ}に{猫|ねこ}がいる。", en: "There's a cat on the desk.", options: ["の", "を", "に", "で"], note: "の links nouns: 机の上 = the top of the desk." },
  { sentence: "{会社|かいしゃ}＿{辞|や}めた。", en: "I quit the company.", options: ["を", "に", "で", "が"], note: "辞める takes を." },
  { sentence: "{電車|でんしゃ}の{中|なか}＿{財布|さいふ}をなくした。", en: "I lost my wallet on the train.", options: ["で", "に", "を", "が"], note: "Where something happened takes で." },
  { sentence: "{子供|こども}たちは{庭|にわ}＿{遊|あそ}んでいる。", en: "The children are playing in the garden.", options: ["で", "を", "に", "が"], note: "Place of an action: で." },
  { sentence: "この{本|ほん}は{子供|こども}＿は{難|むずか}しい。", en: "This book is hard for children.", options: ["に", "を", "で", "が"], note: "〜には = for (someone), when judging difficulty." },
  { sentence: "{彼|かれ}は{歌|うた}＿{上手|じょうず}だ。", en: "He's good at singing.", options: ["が", "を", "で", "に"], note: "上手 and 下手 take が." },
  { sentence: "{毎日|まいにち}、{日記|にっき}＿{書|か}いている。", en: "I write in my diary every day.", options: ["を", "が", "に", "で"], note: "Direct object: を." },
  { sentence: "{八時|はちじ}＿{家|いえ}を{出|で}る。", en: "I leave home at eight.", options: ["に", "で", "を", "が"], note: "Clock times take に." },
  { sentence: "ここ＿タバコを{吸|す}わないでください。", en: "Please don't smoke here.", options: ["で", "に", "を", "が"], note: "Place of an action: で." },
  { sentence: "{彼|かれ}の{意見|いけん}＿{賛成|さんせい}です。", en: "I agree with his opinion.", options: ["に", "を", "で", "が"], note: "賛成する and 反対する take に." },
  { sentence: "{来年|らいねん}、{大学|だいがく}＿{卒業|そつぎょう}する。", en: "I'll graduate from university next year.", options: ["を", "に", "で", "が"], note: "卒業する takes を for the school you leave." },
  { sentence: "{赤|あか}ちゃん＿{泣|な}いている。", en: "A baby is crying.", options: ["が", "を", "で", "に"], note: "New information as subject: が." },
  { sentence: "{母|はは}＿{手紙|てがみ}を{書|か}いた。", en: "I wrote a letter to my mother.", options: ["に", "を", "で", "から"], note: "The person a letter goes to takes に." },
  { sentence: "{冬|ふゆ}は{寒|さむ}い＿、{夏|なつ}は{暑|あつ}い。", en: "Winter is cold, but summer is hot.", options: ["が", "を", "に", "で"], note: "Here が joins two clauses: \"but\"." },
  { sentence: "{兄|あに}＿{一緒|いっしょ}に{買|か}い{物|もの}に{行|い}った。", en: "I went shopping with my brother.", options: ["と", "を", "で", "に"], note: "〜と一緒に = together with." },
  { sentence: "{九時|くじ}＿{五時|ごじ}まで{働|はたら}きます。", en: "I work from nine to five.", options: ["から", "に", "で", "を"], note: "から〜まで = from ... until ..." },
  { sentence: "バス＿{降|お}りる。", en: "I get off the bus.", options: ["を", "に", "で", "が"], note: "降りる takes を for what you get off." },
  { sentence: "ケーキ＿{三|みっ}つ{買|か}った。", en: "I bought three pieces of cake.", options: ["を", "が", "に", "で"], note: "Object + を, with the number after it." },
  { sentence: "この{料理|りょうり}は{塩|しお}＿{入|い}れすぎだ。", en: "This dish has too much salt in it.", options: ["を", "が", "に", "で"], note: "入れる takes a direct object: を." },
];

// ---------------------------------------------------------------------------
// Verbs for the conjugation sprint
// ---------------------------------------------------------------------------

export type VerbClass = "godan" | "ichidan" | "suru" | "kuru";

export interface Verb {
  /** Dictionary form, e.g. 書く, 勉強する. */
  word: string;
  reading: string;
  en: string;
  cls: VerbClass;
}

const g = (word: string, reading: string, en: string): Verb => ({ word, reading, en, cls: "godan" });
const i = (word: string, reading: string, en: string): Verb => ({ word, reading, en, cls: "ichidan" });

export const VERBS: Verb[] = [
  g("書く", "かく", "to write"),
  g("話す", "はなす", "to speak"),
  g("待つ", "まつ", "to wait"),
  g("死ぬ", "しぬ", "to die"),
  g("遊ぶ", "あそぶ", "to play"),
  g("読む", "よむ", "to read"),
  g("帰る", "かえる", "to go home"),
  g("走る", "はしる", "to run"),
  g("入る", "はいる", "to enter"),
  g("切る", "きる", "to cut"),
  g("知る", "しる", "to know"),
  g("泳ぐ", "およぐ", "to swim"),
  g("急ぐ", "いそぐ", "to hurry"),
  g("会う", "あう", "to meet"),
  g("買う", "かう", "to buy"),
  g("使う", "つかう", "to use"),
  g("行く", "いく", "to go"),
  g("歌う", "うたう", "to sing"),
  g("働く", "はたらく", "to work"),
  g("押す", "おす", "to push"),
  g("持つ", "もつ", "to hold"),
  g("呼ぶ", "よぶ", "to call"),
  g("休む", "やすむ", "to rest"),
  g("頼む", "たのむ", "to ask a favor"),
  g("選ぶ", "えらぶ", "to choose"),
  g("送る", "おくる", "to send"),
  g("怒る", "おこる", "to get angry"),
  g("笑う", "わらう", "to laugh"),
  g("驚く", "おどろく", "to be surprised"),
  g("運ぶ", "はこぶ", "to carry"),
  g("守る", "まもる", "to protect"),
  g("迷う", "まよう", "to get lost"),
  g("悩む", "なやむ", "to worry"),
  g("稼ぐ", "かせぐ", "to earn"),
  g("断る", "ことわる", "to refuse"),
  g("隠す", "かくす", "to hide"),
  g("許す", "ゆるす", "to forgive"),
  i("食べる", "たべる", "to eat"),
  i("見る", "みる", "to see"),
  i("起きる", "おきる", "to get up"),
  i("寝る", "ねる", "to sleep"),
  i("教える", "おしえる", "to teach"),
  i("覚える", "おぼえる", "to memorize"),
  i("忘れる", "わすれる", "to forget"),
  i("決める", "きめる", "to decide"),
  i("始める", "はじめる", "to begin"),
  i("調べる", "しらべる", "to look up"),
  i("比べる", "くらべる", "to compare"),
  i("着る", "きる", "to wear"),
  i("借りる", "かりる", "to borrow"),
  i("降りる", "おりる", "to get off"),
  i("信じる", "しんじる", "to believe"),
  i("集める", "あつめる", "to collect"),
  i("続ける", "つづける", "to continue"),
  i("伝える", "つたえる", "to convey"),
  i("逃げる", "にげる", "to run away"),
  { word: "する", reading: "する", en: "to do", cls: "suru" },
  { word: "勉強する", reading: "べんきょうする", en: "to study", cls: "suru" },
  { word: "運転する", reading: "うんてんする", en: "to drive", cls: "suru" },
  { word: "説明する", reading: "せつめいする", en: "to explain", cls: "suru" },
  { word: "来る", reading: "くる", en: "to come", cls: "kuru" },
];
