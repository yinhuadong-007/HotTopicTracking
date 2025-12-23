# Google Hot Words Tracker

这是一个 Node.js + TypeScript 应用程序，用于定期获取 Google 搜索建议中的热门词汇。

## 功能

- 每小时根据预设关键词获取 Google 搜索自动提示
- 去重并记录所有获取到的搜索建议
- 将结果保存到本地 JSON 文件

## 安装

1. 确保已安装 Node.js 和 npm
2. 运行以下命令安装依赖：

```bash
npm install
```

## 使用

### 开发模式运行

```bash
npm run dev
```

### 构建并运行

```bash
npm run build
npm start
```

## 配置

在 `HotWordSearchConfig.ts` 文件中可以修改以下配置：

- `HotWordList`: 要搜索的关键词列表
- `SearchIntervalMinutes`: 搜索间隔（分钟）
- `OutputFilePath`: 输出文件路径

## 项目结构

- `src/index.ts`: 应用入口
- `src/HotWordSearchService.ts`: 主要业务逻辑
- `src/GoogleSuggestService.ts`: Google 搜索建议获取服务
- `src/HotWordManager.ts`: 热门词汇管理服务
- `HotWordSearchConfig.ts`: 配置文件