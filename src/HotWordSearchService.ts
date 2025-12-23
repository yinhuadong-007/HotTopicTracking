import { GoogleSuggestService } from './GoogleSuggestService';
import { HotWordManager } from './HotWordManager';
import { HotWordSearchConfig } from '../HotWordSearchConfig';

export class HotWordSearchService {
    private hotWordManager: HotWordManager;
    private isRunning: boolean = false;

    constructor() {
        this.hotWordManager = new HotWordManager();
    }

    /**
     * 执行一次搜索建议获取
     */
    public async performSearch(): Promise<void> {
        console.log(`开始获取搜索建议... ${new Date().toISOString()}`);
        
        for (const keyword of HotWordSearchConfig.HotWordList) {
            console.log(`正在获取 "${keyword}" 的搜索建议...`);
            //构造句式 a meme meaning 和 what does a mean 等
            const constructedKeywords = HotWordSearchConfig.constructedKeywords.map(template => template.replace('{keyword}', keyword));
            for (const constructedKeyword of constructedKeywords) {
                console.log(`------------子句 "${constructedKeyword}" 的搜索建议...`);
                try {
                    const suggestions = await GoogleSuggestService.getSuggestions(constructedKeyword);
                    if (suggestions.length > 0) {
                        console.log(`"${keyword}" 获取到 ${suggestions.length} 个建议:`, suggestions.slice(0, 5)); // 只打印前5个
                        this.hotWordManager.addWords(suggestions);
                    } else {
                        console.log(`"${keyword}" 未获取到任何建议`);
                    }
                } catch (error: unknown) {
                    if (error instanceof Error) {
                        console.error(`处理 "${keyword}" 时出错:`, error.message);
                    } else {
                        console.error(`处理 "${keyword}" 时出错:`, String(error));
                    }
                }
            }
        }

        // 保存更新后的热门词汇
        this.hotWordManager.saveHotWords();
        console.log(`搜索完成，当前共有 ${this.hotWordManager.getAllHotWords().length} 个不重复的热门词汇`);
    }

    /**
     * 启动定时搜索服务
     */
    public start(): void {
        if (this.isRunning) {
            console.log('定时搜索服务已在运行中');
            return;
        }

        this.isRunning = true;
        console.log(`启动定时搜索服务，每 ${HotWordSearchConfig.SearchIntervalMinutes} 分钟执行一次`);
        
        // 立即执行一次
        this.performSearch().then(() => {
            // 然后设置定时器
            setInterval(async () => {
                await this.performSearch();
            }, HotWordSearchConfig.SearchIntervalMinutes * 60 * 1000);
        }).catch(error => {
            if (error instanceof Error) {
                console.error('执行搜索时出错:', error);
            } else {
                console.error('执行搜索时出错:', String(error));
            }
            this.isRunning = false;
        });
    }
}