const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// کاربران نمونه
const users = [
    { id: 1, username: 'ali', password: '123', name: 'علی' },
    { id: 2, username: 'sara', password: '123', name: 'سارا' },
    { id: 3, username: 'reza', password: '123', name: 'رضا' },
];

let messages = {};

// لاگین
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    res.json(user || null);
});

// لیست کاربران
app.post('/users', (req, res) => {
    const { userId } = req.body;
    res.json(users.filter(u => u.id !== userId));
});

// دریافت پیام‌ها
app.post('/messages', (req, res) => {
    const { user1, user2 } = req.body;
    const key = [user1, user2].sort().join('_');
    res.json(messages[key] || []);
});

// ارسال پیام
app.post('/send', (req, res) => {
    const { from, to, text } = req.body;
    const key = [from, to].sort().join('_');
    if (!messages[key]) messages[key] = [];
    messages[key].push({ from, text, time: Date.now() });
    res.json({ ok: true });
});

app.listen(PORT, () => console.log(`✅ سرور سلام روی پورت ${PORT} اجرا شد`));