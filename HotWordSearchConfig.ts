export class HotWordSearchConfig {
    // 要搜索的关键词列表 a-z,0-9
    public static readonly HotWordList: string[] = [
        "a",
        "b",
        "c",
        "d",
        "e",
        "f",
        "g",
        "h",
        "i",
        "j",
        "k",
        "l",
        "m",
        "n",
        "o",
        "p",
        "q",
        "r",
        "s",
        "t",
        "u",
        "v",
        "w",
        "x",
        "y",
        "z",
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
    ];

    // 构造的搜索关键词模板
    public static readonly constructedKeywords = [
        `{keyword} meme meaning`,
        `what does {keyword}`,
        `what does {keyword} mean`
    ]

    //规则：如果前面是 what does 后面必须包含 mean

    public static readonly SearchIntervalMinutes: number = 60; // 分钟
    public static readonly GoogleSuggestUrl: string = 'http://suggestqueries.google.com/complete/search';
    public static readonly OutputFilePath: string = './hot_words.json';
}