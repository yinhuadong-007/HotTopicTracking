import axios from 'axios';
import { HotWordSearchConfig } from '../HotWordSearchConfig';

export class GoogleSuggestService {
    /**
     * 获取 Google 搜索建议
     * @param keyword 搜索关键词
     */
    public static async getSuggestions(keyword: string): Promise<string[]> {
        try {
            const params = {
                client: 'firefox',
                q: keyword
            };

            const response = await axios.get(HotWordSearchConfig.GoogleSuggestUrl, {
                params,
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:91.0) Gecko/20100101 Firefox/91.0'
                },
                timeout: 10000
            });

            // Google 返回的是 JSONP 格式，需要解析
            if (response.data && Array.isArray(response.data) && response.data.length > 1) {
                return response.data[1] as string[];
            }
            
            return [];
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error(`获取 "${keyword}" 的搜索建议时出错:`, error.message);
            } else {
                console.error(`获取 "${keyword}" 的搜索建议时出错:`, String(error));
            }
            return [];
        }
    }
}