import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import * as searchRoutes from './routes/search.js';
import * as videoRoutes from './routes/video.js';
import * as playlistRoutes from './routes/playlist.js';
import * as channelRoutes from './routes/channel.js';
import * as downloadRoutes from './routes/download.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ミドルウェア
app.use(cors());
app.use(express.json());

// ルート登録
app.use('/api/search', searchRoutes.router);
app.use('/api/video', videoRoutes.router);
app.use('/api/playlist', playlistRoutes.router);
app.use('/api/channel', channelRoutes.router);
app.use('/api/download', downloadRoutes.router);

// ヘルスチェック
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ルートエンドポイント
app.get('/', (req, res) => {
  res.json({
    name: 'xenonYT API',
    version: '1.0.0',
    description: '非公式YouTube APIサーバー',
    endpoints: {
      search: '/api/search',
      video: '/api/video/:id',
      playlist: '/api/playlist/:id',
      channel: '/api/channel/:id',
      download: '/api/download/:id',
      health: '/api/health'
    }
  });
});

// エラーハンドリング
app.use((err, req, res, next) => {
  console.error('エラー:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message,
    status: 500
  });
});

// 404ハンドラ
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'リクエストされたエンドポイントが見つかりません',
    status: 404
  });
});

app.listen(PORT, () => {
  console.log(`✓ xenonYT API サーバーが起動しました: http://localhost:${PORT}`);
  console.log(`✓ ホームページ: http://localhost:${PORT}/`);
});
