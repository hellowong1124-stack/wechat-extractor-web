const express = require('express');
const path = require('path');
const { extract } = require('./scripts/extract.js');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API 路由 - 提取文章
app.post('/api/extract', async (req, res) => {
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
});

// 主页
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`微信公众号文章提取器已启动: http://localhost:${PORT}`);
});
