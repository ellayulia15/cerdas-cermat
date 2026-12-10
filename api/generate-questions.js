module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Method not allowed'
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: 'GEMINI_API_KEY belum dikonfigurasi'
    });
  }

  try {
    const { payload } = req.body || {};

    if (
      !payload ||
      !Array.isArray(payload.contents) ||
      !payload.contents.length
    ) {
      return res.status(400).json({
        error: 'Payload permintaan tidak valid'
      });
    }

    const apiUrl =
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key='
      + encodeURIComponent(apiKey);

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: result.error?.message || 'Gemini API gagal'
      });
    }

    return res.status(200).json(result);

  } catch (error) {
    console.error('Gemini backend error:', error);

    return res.status(500).json({
      error: 'Terjadi kesalahan pada server'
    });
  }
};