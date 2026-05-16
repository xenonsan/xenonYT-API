import express from 'express';

export const router = express.Router();

// ダウンロード情報取得
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        error: 'ビデオIDが必要です'
      });
    }

    const downloadInfo = await getDownloadInfo(id);

    res.json(downloadInfo);
  } catch (error) {
    console.error('ダウンロード情報取得エラー:', error);
    res.status(500).json({
      error: 'ダウンロード情報取得エラー',
      details: error.message
    });
  }
});

// 利用可能な形式の一覧取得
router.get('/:id/formats', async (req, res) => {
  try {
    const { id } = req.params;

    const formats = await getAvailableFormats(id);

    res.json({
      videoId: id,
      formats: formats
    });
  } catch (error) {
    console.error('形式取得エラー:', error);
    res.status(500).json({
      error: '形式取得エラー',
      details: error.message
    });
  }
});

// 音声のみの取得
router.get('/:id/audio', async (req, res) => {
  try {
    const { id } = req.params;

    const audioInfo = await getAudioInfo(id);

    res.json(audioInfo);
  } catch (error) {
    console.error('音声情報取得エラー:', error);
    res.status(500).json({
      error: '音声情報取得エラー',
      details: error.message
    });
  }
});

// 字幕のダウンロード情報
router.get('/:id/subtitles', async (req, res) => {
  try {
    const { id } = req.params;

    const subtitles = await getSubtitleInfo(id);

    res.json({
      videoId: id,
      subtitles: subtitles
    });
  } catch (error) {
    console.error('字幕取得エラー:', error);
    res.status(500).json({
      error: '字幕取得エラー',
      details: error.message
    });
  }
});

// ダウンロード情報を取得（内部実装）
async function getDownloadInfo(videoId) {
  return {
    videoId: videoId,
    title: `Sample Video - ${videoId}`,
    duration: '630s',
    formats: [
      {
        format_id: '18',
        ext: 'mp4',
        format: '360p - Video & Audio',
        width: 640,
        height: 360,
        vcodec: 'h264',
        acodec: 'aac',
        abr: 128,
        tbr: 234,
        filesize: '23KB',
        url: `https://example.com/download/${videoId}?f=18`
      },
      {
        format_id: '22',
        ext: 'mp4',
        format: '720p - Video & Audio',
        width: 1280,
        height: 720,
        vcodec: 'h264',
        acodec: 'aac',
        abr: 192,
        tbr: 678,
        filesize: '85KB',
        url: `https://example.com/download/${videoId}?f=22`
      },
      {
        format_id: '137',
        ext: 'mp4',
        format: '1080p - Video Only',
        width: 1920,
        height: 1080,
        vcodec: 'h264',
        acodec: 'none',
        tbr: 2500,
        filesize: '200KB',
        url: `https://example.com/download/${videoId}?f=137`
      },
      {
        format_id: '251',
        ext: 'webm',
        format: 'Audio Only - High Quality',
        acodec: 'opus',
        abr: 160,
        filesize: '15KB',
        url: `https://example.com/download/${videoId}?f=251`
      }
    ],
    estimated_total_size: '350KB',
    can_download: true,
    is_age_restricted: Math.random() > 0.9,
    available_subtitles: {
      ja: 'Japanese',
      en: 'English',
      es: 'Spanish'
    }
  };
}

// 利用可能な形式を取得（内部実装）
async function getAvailableFormats(videoId) {
  return [
    {
      format_id: '18',
      format_name: '360p MP4',
      ext: 'mp4',
      quality: 'medium',
      resolution: '640x360',
      fps: 30,
      vcodec: 'h.264',
      acodec: 'AAC',
      audio_bitrate: '128 kbps',
      file_size_estimate: '23 MB',
      download_url: `https://example.com/download/${videoId}?f=18`
    },
    {
      format_id: '22',
      format_name: '720p MP4',
      ext: 'mp4',
      quality: 'high',
      resolution: '1280x720',
      fps: 30,
      vcodec: 'h.264',
      acodec: 'AAC',
      audio_bitrate: '192 kbps',
      file_size_estimate: '85 MB',
      download_url: `https://example.com/download/${videoId}?f=22`
    },
    {
      format_id: '137',
      format_name: '1080p MP4 (Video Only)',
      ext: 'mp4',
      quality: 'very high',
      resolution: '1920x1080',
      fps: 30,
      vcodec: 'h.264',
      acodec: 'none',
      file_size_estimate: '200 MB',
      download_url: `https://example.com/download/${videoId}?f=137`
    },
    {
      format_id: '251',
      format_name: 'Audio Only (WebM Opus)',
      ext: 'webm',
      quality: 'audio',
      acodec: 'Opus',
      audio_bitrate: '160 kbps',
      file_size_estimate: '15 MB',
      download_url: `https://example.com/download/${videoId}?f=251`
    },
    {
      format_id: '140',
      format_name: 'Audio Only (M4A AAC)',
      ext: 'm4a',
      quality: 'audio',
      acodec: 'AAC',
      audio_bitrate: '128 kbps',
      file_size_estimate: '12 MB',
      download_url: `https://example.com/download/${videoId}?f=140`
    }
  ];
}

// 音声情報を取得（内部実装）
async function getAudioInfo(videoId) {
  return {
    videoId: videoId,
    title: `Sample Video Audio - ${videoId}`,
    audio_formats: [
      {
        format_id: '251',
        codec: 'Opus',
        bitrate: '160 kbps',
        sample_rate: '48000 Hz',
        channels: 2,
        container: 'WebM',
        file_size_estimate: '15 MB',
        download_url: `https://example.com/download/${videoId}?f=251`
      },
      {
        format_id: '140',
        codec: 'AAC',
        bitrate: '128 kbps',
        sample_rate: '44100 Hz',
        channels: 2,
        container: 'M4A',
        file_size_estimate: '12 MB',
        download_url: `https://example.com/download/${videoId}?f=140`
      },
      {
        format_id: '141',
        codec: 'AAC',
        bitrate: '256 kbps',
        sample_rate: '44100 Hz',
        channels: 2,
        container: 'M4A',
        file_size_estimate: '24 MB',
        download_url: `https://example.com/download/${videoId}?f=141`
      }
    ]
  };
}

// 字幕情報を取得（内部実装）
async function getSubtitleInfo(videoId) {
  return {
    videoId: videoId,
    available_languages: [
      {
        language: 'Japanese',
        code: 'ja',
        type: 'regular',
        is_auto_generated: false,
        ext: 'vtt',
        download_url: `https://example.com/download/${videoId}?subtitle=ja`
      },
      {
        language: 'English',
        code: 'en',
        type: 'regular',
        is_auto_generated: false,
        ext: 'vtt',
        download_url: `https://example.com/download/${videoId}?subtitle=en`
      },
      {
        language: 'Spanish',
        code: 'es',
        type: 'auto_generated',
        is_auto_generated: true,
        ext: 'vtt',
        download_url: `https://example.com/download/${videoId}?subtitle=es`
      },
      {
        language: 'French',
        code: 'fr',
        type: 'auto_generated',
        is_auto_generated: true,
        ext: 'vtt',
        download_url: `https://example.com/download/${videoId}?subtitle=fr`
      },
      {
        language: 'German',
        code: 'de',
        type: 'auto_generated',
        is_auto_generated: true,
        ext: 'vtt',
        download_url: `https://example.com/download/${videoId}?subtitle=de`
      }
    ],
    subtitle_formats: ['vtt', 'srt', 'json3'],
    note: '字幕のダウンロードには著作権に関する注意が必要です'
  };
}
