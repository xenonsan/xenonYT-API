import express from 'express';

export const router = express.Router();

// 動画情報取得
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        error: 'ビデオIDが必要です'
      });
    }

    const videoInfo = await getVideoInfo(id);
    
    if (!videoInfo) {
      return res.status(404).json({
        error: '動画が見つかりません'
      });
    }

    res.json(videoInfo);
  } catch (error) {
    console.error('動画情報取得エラー:', error);
    res.status(500).json({
      error: '動画情報取得エラー',
      details: error.message
    });
  }
});

// 動画コメント取得
router.get('/:id/comments', async (req, res) => {
  try {
    const { id } = req.params;
    const { limit = 20 } = req.query;

    const comments = await getVideoComments(id, limit);

    res.json({
      videoId: id,
      commentCount: comments.length,
      comments: comments
    });
  } catch (error) {
    console.error('コメント取得エラー:', error);
    res.status(500).json({
      error: 'コメント取得エラー',
      details: error.message
    });
  }
});

// 関連動画取得
router.get('/:id/related', async (req, res) => {
  try {
    const { id } = req.params;
    const { limit = 20 } = req.query;

    const relatedVideos = await getRelatedVideos(id, limit);

    res.json({
      videoId: id,
      relatedCount: relatedVideos.length,
      relatedVideos: relatedVideos
    });
  } catch (error) {
    console.error('関連動画取得エラー:', error);
    res.status(500).json({
      error: '関連動画取得エラー',
      details: error.message
    });
  }
});

// 動画の字幕取得
router.get('/:id/captions', async (req, res) => {
  try {
    const { id } = req.params;

    const captions = await getVideoCaptions(id);

    res.json({
      videoId: id,
      captions: captions
    });
  } catch (error) {
    console.error('字幕取得エラー:', error);
    res.status(500).json({
      error: '字幕取得エラー',
      details: error.message
    });
  }
});

// 動画情報を取得（内部実装）
async function getVideoInfo(videoId) {
  return {
    id: videoId,
    title: `Sample Video - ${videoId}`,
    channel: {
      name: 'Sample Channel',
      id: 'UCsampleid',
      url: 'https://www.youtube.com/channel/UCsampleid',
      subscriberCount: Math.floor(Math.random() * 10000000),
      verified: Math.random() > 0.7,
      profileUrl: 'https://yt3.ggpht.com/sample'
    },
    description: 'これはサンプル動画の説明です。実際のYouTubeからの情報に置き換えられます。\n\nタイムスタンプ:\n0:00 - イントロ\n2:30 - メイン内容\n5:45 - まとめ',
    duration: '10:30',
    publishedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    views: Math.floor(Math.random() * 100000000),
    likes: Math.floor(Math.random() * 5000000),
    commentCount: Math.floor(Math.random() * 1000000),
    thumbnail: {
      url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      width: 1280,
      height: 720
    },
    preview: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,
    keywords: ['sample', 'video', 'youtube', 'api'],
    category: 'Entertainment',
    isLive: false,
    isLiveContent: false,
    isUpcoming: false,
    viewCount: Math.floor(Math.random() * 100000000),
    likeCount: Math.floor(Math.random() * 5000000),
    commentEnabled: true,
    ratings: {
      likes: Math.floor(Math.random() * 5000000),
      dislikes: Math.floor(Math.random() * 100000), // YouTubeは非表示になりました
      rating: (Math.random() * 5 + 3).toFixed(2)
    },
    subtitles: [
      { language: 'ja', code: 'ja' },
      { language: 'en', code: 'en' }
    ],
    length: '630s',
    averageRating: (Math.random() * 5 + 3).toFixed(2),
    video_url: `https://www.youtube.com/watch?v=${videoId}`,
    channel_url: 'https://www.youtube.com/channel/UCsampleid'
  };
}

// コメントを取得（内部実装）
async function getVideoComments(videoId, limit) {
  const comments = [];
  const authors = ['User1', 'User2', 'User3', 'User4', 'User5'];

  for (let i = 0; i < Math.min(limit, 100); i++) {
    const author = authors[i % authors.length];
    comments.push({
      id: `comment_${i}`,
      author: author,
      authorId: `UCauthor${i}`,
      authorUrl: `https://www.youtube.com/channel/UCauthor${i}`,
      authorProfileUrl: `https://yt3.ggpht.com/author${i}`,
      text: `これはコメント番号 ${i + 1} です。このコメントは動画に対する視聴者の反応を示しています。`,
      likes: Math.floor(Math.random() * 10000),
      replies: Math.floor(Math.random() * 100),
      publishedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      isAuthorChannelOwner: i === 0,
      isPinned: i === 0
    });
  }

  return comments;
}

// 関連動画を取得（内部実装）
async function getRelatedVideos(videoId, limit) {
  const videos = [];

  for (let i = 0; i < Math.min(limit, 50); i++) {
    videos.push({
      id: `related_${i}`,
      title: `関連動画 #${i + 1}`,
      channel: `Channel ${i}`,
      views: Math.floor(Math.random() * 100000000),
      duration: `${Math.floor(Math.random() * 60)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      thumbnail: `https://img.youtube.com/vi/related_${i}/maxresdefault.jpg`,
      publishedAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
      description: `このビデオは元のビデオに関連しています。`,
      url: `https://www.youtube.com/watch?v=related_${i}`
    });
  }

  return videos;
}

// 字幕を取得（内部実装）
async function getVideoCaptions(videoId) {
  return [
    {
      language: 'Japanese',
      code: 'ja',
      url: `https://www.youtube.com/api/timedtext?v=${videoId}&lang=ja`,
      type: 'asr',
      isAutoGenerated: false
    },
    {
      language: 'English',
      code: 'en',
      url: `https://www.youtube.com/api/timedtext?v=${videoId}&lang=en`,
      type: 'asr',
      isAutoGenerated: false
    },
    {
      language: 'Spanish',
      code: 'es',
      url: `https://www.youtube.com/api/timedtext?v=${videoId}&lang=es`,
      type: 'asr',
      isAutoGenerated: true
    }
  ];
}
