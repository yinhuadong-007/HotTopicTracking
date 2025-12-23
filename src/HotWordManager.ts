import * as fs from 'fs';
import { HotWordSearchConfig } from '../HotWordSearchConfig';

export class HotWordManager {
    private hotWords: Set<string> = new Set<string>();

    constructor() {
        this.loadExistingHotWords();
    }

    /**
     * 从文件加载现有的热门词汇
     */
    private loadExistingHotWords(): void {
        try {
            if (fs.existsSync(HotWordSearchConfig.OutputFilePath)) {
                const data = fs.readFileSync(HotWordSearchConfig.OutputFilePath, 'utf8');
                const existingWords = JSON.parse(data) as string[];
                existingWords.forEach(word => this.hotWords.add(word));
            }
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error('加载现有热门词汇时出错:', error.message);
            } else {
                console.error('加载现有热门词汇时出错:', String(error));
            }
        }
    }

    /**
     * 添加新词汇到列表
     * @param newWords 新的词汇数组
     */
    public addWords(newWords: string[]): void {
        newWords.forEach(word => {
            //规则：如果前面是 what does 后面必须包含 mean
            if ((!word.toLowerCase().includes("what does") || word.toLowerCase().includes("mean") ) && !this.hotWords.has(word)) {
                this.hotWords.add(word);
            }
        });
    }

    /**
     * 保存热门词汇到文件
     */
    public saveHotWords(): void {
        try {
            const wordsArray = Array.from(this.hotWords);
            fs.writeFileSync(HotWordSearchConfig.OutputFilePath, JSON.stringify(wordsArray, null, 2), 'utf8');
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error('保存热门词汇时出错:', error.message);
            } else {
                console.error('保存热门词汇时出错:', String(error));
            }
        }
    }

    /**
     * 获取所有热门词汇
     */
    public getAllHotWords(): string[] {
        return Array.from(this.hotWords);
    }
}