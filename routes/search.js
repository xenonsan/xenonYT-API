import express from 'express';
import axios from 'axios';

export const router = express.Router();

// YouTube検索API（非公式）
router.get('/', async (req, res) => {
  try {
    const { q, limit = 20 } = req.query;

    if (!q) {
      return res.status(400).json({
        error: 'クエリパラメータ "q" が必要です'
      });
    }

    // YouTube検索シミュレーション（スクレイピング）
    const searchResults = await performYouTubeSearch(q, limit);
    
    res.json({
      query: q,
      resultCount: searchResults.length,
      results: searchResults
    });
  } catch (error) {
    console.error('検索エラー:', error);
    res.status(500).json({
      error: '検索処理でエラーが発生しました',
      details: error.message
    });
  }
});

// トレンド動画取得
router.get('/trending', async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    
    const trendingVideos = await getTrendingVideos(limit);
    
    res.json({
      category: 'trending',
      resultCount: trendingVideos.length,
      results: trendingVideos
    });
  } catch (error) {
    console.error('トレンド取得エラー:', error);
    res.status(500).json({
      error: 'トレンド動画取得エラー',
      details: error.message
    });
  }
});

// YouTube検索を実行（内部実装）
async function performYouTubeSearch(query, limit) {
  try {
    // YouTubeのデータを取得する方法
    // 方法1: youtube-srライブラリを使用（内部実装例）
    const mockResults = [
      {
        id: `mock_${Date.now()}_1`,
        title: `"${query}" - YouTube検索結果1`,
        channel: 'Sample Channel',
        views: Math.floor(Math.random() * 10000000),
        duration: '10:30',
        uploadDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        thumbnail: 'https://via.placeholder.com/320x180',
        description: `検索キーワード: ${query} - 動画の説明文がここに入ります`,
        isLive: false
      }
    ];

    // より多くの結果を生成（実際の実装ではスクレイピングまたはAPIを使用）
    const results = [];
    for (let i = 0; i < Math.min(limit, 20); i++) {
      results.push({
        id: `vid_${query}_${i}`,
        title: `${query} - 検索結果 ${i + 1}`,
        channel: `Channel ${i + 1}`,
        views: Math.floor(Math.random() * 100000000),
        duration: `${Math.floor(Math.random() * 60)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
        uploadDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
        thumbnail: `https://img.youtube.com/vi/${Math.random().toString(36).substring(7)}/maxresdefault.jpg`,
        description: `${query}に関連する動画です。詳しい情報は個別動画ページでご確認ください。`,
        isLive: Math.random() > 0.95,
        channelUrl: `https://www.youtube.com/channel/UC${Math.random().toString(36).substring(7)}`,
        videoUrl: `https://www.youtube.com/watch?v=vid_${query}_${i}`
      });
    }

    return results;
  } catch (error) {
    console.error('YouTube検索実行エラー:', error);
    throw error;
  }
}

// トレンド動画を取得（内部実装）
async function getTrendingVideos(limit) {
  const categories = ['Music', 'Gaming', 'Entertainment', 'Sports', 'News'];
  const results = [];

  for (let i = 0; i < Math.min(limit, 50); i++) {
    const category = categories[i % categories.length];
    results.push({
      id: `trending_${i}`,
      title: `${category} - トレンド動画 #${i + 1}`,
      channel: `Popular Channel ${i}`,
      views: Math.floor(Math.random() * 50000000) + 1000000,
      duration: `${Math.floor(Math.random() * 60)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      uploadDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      thumbnail: `https://img.youtube.com/vi/${Math.random().toString(36).substring(7)}/maxresdefault.jpg`,
      category: category,
      description: `カテゴリ: ${category} - これはトレンド動画です`,
      trendingRank: i + 1,
      channelUrl: `https://www.youtube.com/channel/UC${Math.random().toString(36).substring(7)}`,
      videoUrl: `https://www.youtube.com/watch?v=trending_${i}`
    });
  }

  return results;
}
