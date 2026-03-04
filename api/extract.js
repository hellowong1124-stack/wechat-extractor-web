const { extract } = require('../scripts/extract.js');

module.exports = async function handler(req, res) {
  // 设置 CORS 头
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // 处理预检请求
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // 只允许 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed'
    });
  }

  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      success: false,
      message: '请提供微信公众号文章链接'
    });
  }

  try {
    const result = await extract(url);

    if (result.done) {
      res.json({
        success: true,
        data: result.data
      });
    } else {
      res.status(400).json({
        success: false,
        message: result.msg || '提取失败',
        code: result.code
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '服务器错误: ' + error.message
    });
  }
};
