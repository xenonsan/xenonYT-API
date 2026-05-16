# xenonYT API

非公式のYouTube APIサーバー。動画検索、情報取得、ダウンロード情報などを提供します。

## 機能

✅ **動画検索** - キーワードで動画を検索
✅ **動画情報取得** - 詳細な動画情報（再生数、高評価数、説明など）
✅ **コメント取得** - 動画のコメントを取得
✅ **関連動画** - 関連する動画を取得
✅ **字幕取得** - 利用可能な字幕言語を取得
✅ **プレイリスト情報** - プレイリストと含まれる動画を取得
✅ **チャンネル情報** - チャンネル詳細、動画、プレイリスト、統計を取得
✅ **トレンド動画** - トレンド中の動画を取得
✅ **ダウンロード情報** - 利用可能なフォーマット、音声、字幕情報

## インストール

```bash
npm install
```

## 使用開始

### 開発モード（自動リロード）
```bash
npm run dev
```

### 本番モード
```bash
npm start
```

サーバーは `http://localhost:3000` で起動します。

## API エンドポイント

### ホームページ
```
GET /
```
APIの概要とエンドポイント一覧を取得

### ヘルスチェック
```
GET /api/health
```
サーバーのステータスを確認

### 検索

#### 動画検索
```
GET /api/search?q=<検索キーワード>&limit=20
```

**クエリパラメータ:**
- `q` (必須): 検索キーワード
- `limit` (オプション): 結果数（デフォルト: 20）

**レスポンス例:**
```json
{
  "query": "JavaScript",
  "resultCount": 20,
  "results": [
    {
      "id": "video_id",
      "title": "動画タイトル",
      "channel": "チャンネル名",
      "views": 1000000,
      "duration": "10:30",
      "uploadDate": "2024-05-16T00:00:00.000Z",
      "thumbnail": "https://...",
      "description": "動画の説明",
      "isLive": false,
      "channelUrl": "https://...",
      "videoUrl": "https://..."
    }
  ]
}
```

#### トレンド動画取得
```
GET /api/search/trending?limit=20
```

### 動画

#### 動画情報取得
```
GET /api/video/:id
```

**パラメータ:**
- `id`: YouTubeビデオID

**レスポンス例:**
```json
{
  "id": "video_id",
  "title": "動画タイトル",
  "channel": {
    "name": "チャンネル名",
    "id": "channel_id",
    "url": "https://...",
    "subscriberCount": 1000000,
    "verified": true
  },
  "description": "詳細な説明",
  "duration": "10:30",
  "publishedAt": "2024-05-16T00:00:00.000Z",
  "views": 5000000,
  "likes": 250000,
  "commentCount": 50000,
  "thumbnail": {...},
  "keywords": ["keyword1", "keyword2"],
  "category": "Entertainment"
}
```

#### コメント取得
```
GET /api/video/:id/comments?limit=20
```

#### 関連動画取得
```
GET /api/video/:id/related?limit=20
```

#### 字幕取得
```
GET /api/video/:id/captions
```

### プレイリスト

#### プレイリスト情報取得
```
GET /api/playlist/:id
```

**レスポンス例:**
```json
{
  "id": "playlist_id",
  "title": "プレイリストタイトル",
  "description": "説明",
  "channel": {...},
  "videoCount": 50,
  "viewCount": 100000,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "isPublic": true,
  "videos": [...]
}
```

#### プレイリスト内の動画取得
```
GET /api/playlist/:id/videos?limit=50
```

### チャンネル

#### チャンネル情報取得
```
GET /api/channel/:id
```

**レスポンス例:**
```json
{
  "id": "channel_id",
  "name": "チャンネル名",
  "description": "説明",
  "thumbnail": {...},
  "subscriberCount": 1000000,
  "videoCount": 500,
  "viewCount": 50000000,
  "isVerified": true,
  "url": "https://www.youtube.com/channel/..."
}
```

#### チャンネル動画取得
```
GET /api/channel/:id/videos?limit=50&order=upload_date
```

**オプション:**
- `order`: `upload_date` または `views`

#### チャンネルプレイリスト取得
```
GET /api/channel/:id/playlists?limit=50
```

#### チャンネル統計取得
```
GET /api/channel/:id/stats
```

### ダウンロード情報

#### ダウンロード情報取得
```
GET /api/download/:id
```

**レスポンス例:**
```json
{
  "videoId": "video_id",
  "title": "動画タイトル",
  "duration": "630s",
  "formats": [
    {
      "format_id": "18",
      "ext": "mp4",
      "format": "360p - Video & Audio",
      "width": 640,
      "height": 360,
      "vcodec": "h264",
      "acodec": "aac",
      "filesize": "23KB"
    }
  ],
  "can_download": true,
  "available_subtitles": {...}
}
```

#### 利用可能な形式取得
```
GET /api/download/:id/formats
```

#### 音声のみ取得
```
GET /api/download/:id/audio
```

#### 字幕ダウンロード情報
```
GET /api/download/:id/subtitles
```

## 使用例

### cURL

```bash
# 動画を検索
curl "http://localhost:3000/api/search?q=JavaScript&limit=10"

# 動画情報を取得
curl "http://localhost:3000/api/video/dQw4w9WgXcQ"

# チャンネル情報を取得
curl "http://localhost:3000/api/channel/UC_x5XG1OV2P6uZZ5FSM9Ttw"

# トレンド動画を取得
curl "http://localhost:3000/api/search/trending?limit=10"
```

### JavaScript/Node.js

```javascript
// 動画検索
const response = await fetch('http://localhost:3000/api/search?q=JavaScript&limit=10');
const data = await response.json();
console.log(data.results);

// 動画情報取得
const videoResponse = await fetch('http://localhost:3000/api/video/dQw4w9WgXcQ');
const videoData = await videoResponse.json();
console.log(videoData.title, videoData.views);
```

### Python

```python
import requests

# 動画検索
response = requests.get('http://localhost:3000/api/search', params={
    'q': 'JavaScript',
    'limit': 10
})
results = response.json()['results']

# チャンネル情報
channel_response = requests.get('http://localhost:3000/api/channel/UC_x5XG1OV2P6uZZ5FSM9Ttw')
channel_data = channel_response.json()
print(f"チャンネル: {channel_data['name']}, 登録者: {channel_data['subscriberCount']}")
```

## プロジェクト構造

```
xenonYT-API/
├── index.js              # メインサーバーファイル
├── package.json          # 依存パッケージ
├── .env                  # 環境変数設定
├── .env.example          # 環境変数テンプレート
├── README.md             # このファイル
└── routes/
    ├── search.js         # 検索エンドポイント
    ├── video.js          # 動画情報エンドポイント
    ├── playlist.js       # プレイリストエンドポイント
    ├── channel.js        # チャンネル情報エンドポイント
    └── download.js       # ダウンロード情報エンドポイント
```

## 使用技術

- **Express.js** - Webサーバーフレームワーク
- **Node.js** - JavaScriptランタイム
- **axios** - HTTPクライアント
- **CORS** - クロスオリジンリソース共有
- **dotenv** - 環境変数管理

## 注意事項

⚠️ このAPIは**非公式**です。YouTube利用規約に従ってください。
⚠️ 大量のリクエストはIPブロックの原因となる可能性があります。
⚠️ 著作権コンテンツの無断ダウンロードは違法です。
⚠️ 商用利用には適切なライセンスが必要です。

## ライセンス

MIT

## 貢献

改善提案やバグ報告は、GitHubのIssuesで受け付けています。

## サポート

問題が発生した場合は、以下をご確認ください：
1. ノードバージョンが16.0.0以上であることを確認
2. すべての依存パッケージが正しくインストールされていることを確認
3. ポート3000が使用可能であることを確認
4. YouTubeが利用可能であることを確認