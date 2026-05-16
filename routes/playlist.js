import express from 'express';

export const router = express.Router();

// プレイリスト情報取得
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { limit = 50 } = req.query;

    if (!id) {
      return res.status(400).json({
        error: 'プレイリストIDが必要です'
      });
    }

    const playlistInfo = await getPlaylistInfo(id, limit);

    res.json(playlistInfo);
  } catch (error) {
    console.error('プレイリスト取得エラー:', error);
    res.status(500).json({
      error: 'プレイリスト取得エラー',
      details: error.message
    });
  }
});

// プレイリスト内の動画取得
router.get('/:id/videos', async (req, res) => {
  try {
    const { id } = req.params;
    const { limit = 50 } = req.query;

    const videos = await getPlaylistVideos(id, limit);

    res.json({
      playlistId: id,
      videoCount: videos.length,
      videos: videos
    });
  } catch (error) {
    console.error('プレイリスト動画取得エラー:', error);
    res.status(500).json({
      error: 'プレイリスト動画取得エラー',
      details: error.message
    });
  }
});

// プレイリスト情報を取得（内部実装）
async function getPlaylistInfo(playlistId, limit) {
  const videos = [];

  for (let i = 0; i < Math.min(limit, 100); i++) {
    videos.push({
      id: `plyVid_${i}`,
      title: `プレイリスト内動画 #${i + 1}`,
      channel: `Channel ${i}`,
      duration: `${Math.floor(Math.random() * 60)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      thumbnail: `https://img.youtube.com/vi/plyVid_${i}/maxresdefault.jpg`,
      url: `https://www.youtube.com/watch?v=plyVid_${i}`
    });
  }

  return {
    id: playlistId,
    title: `Sample Playlist - ${playlistId}`,
    description: 'これはサンプルプレイリストです。',
    channel: {
      name: 'Sample Channel',
      id: 'UCsampleid',
      url: 'https://www.youtube.com/channel/UCsampleid'
    },
    thumbnail: {
      url: `https://img.youtube.com/vi/plyVid_0/hqdefault.jpg`,
      width: 480,
      height: 360
    },
    videoCount: videos.length,
    viewCount: Math.floor(Math.random() * 10000000),
    createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    isPublic: true,
    videos: videos.slice(0, Math.min(10, limit)), // 最初の10個を表示
    url: `https://www.youtube.com/playlist?list=${playlistId}`
  };
}

// プレイリスト内の動画を取得（内部実装）
async function getPlaylistVideos(playlistId, limit) {
  const videos = [];

  for (let i = 0; i < Math.min(limit, 500); i++) {
    videos.push({
      index: i + 1,
      id: `plyVid_${i}`,
      title: `プレイリスト内の動画 #${i + 1}`,
      channel: `Channel ${i % 10}`,
      views: Math.floor(Math.random() * 100000000),
      duration: `${Math.floor(Math.random() * 60)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      thumbnail: `https://img.youtube.com/vi/plyVid_${i}/maxresdefault.jpg`,
      publishedAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
      description: `プレイリスト内の動画です。`,
      url: `https://www.youtube.com/watch?v=plyVid_${i}&list=${playlistId}`
    });
  }

  return videos;
}
