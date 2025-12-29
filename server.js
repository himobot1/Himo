const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// بيانات الحسابات
const accounts = [
    { uid: 4371716626, password: "lonelyLSMGQNPA4lonely", account_id: 14266295781, name: "HIMO-IO5TMR9" },
    { uid: 4371716796, password: "lonelyNDOETDZ0Flonely", account_id: 14266296719, name: "HIMO-BC4D91C" },
    { uid: 4371716934, password: "lonelyEHJK5KBMJlonely", account_id: 14266297566, name: "HIMO-Q4B1TQ9" },
    { uid: 4371717400, password: "lonelyJ9DKKOJ3Jlonely", account_id: 14266300303, name: "HIMO-AZO4I82" },
    { uid: 4371717589, password: "lonelyZ3B7OUWPWlonely", account_id: 14266301219, name: "HIMO-055N9ZF" },
    { uid: 4371717777, password: "lonelyFCY2NCHWLlonely", account_id: 14266302056, name: "HIMO-6Q47OZ6" },
    { uid: 4371717959, password: "lonelyNYMKN7FPIlonely", account_id: 14266302856, name: "HIMO-VDSSNLZ" },
    { uid: 4371718119, password: "lonelyQVFARD4EQlonely", account_id: 14266303687, name: "HIMO-YENL8YN" },
    { uid: 4371718277, password: "lonely3YJ0NIHFLlonely", account_id: 14266304551, name: "HIMO-VQHCFLO" },
    { uid: 4371718432, password: "lonely0AVTGEZH5lonely", account_id: 14266305375, name: "HIMO-GI4RWLW" },
    // ... أضف بقية الحسابات هنا
];

// API الرئيسي
app.get('/spam', (req, res) => {
    const userId = req.query.user_id;
    
    if (!userId) {
        return res.json({
            success: false,
            error: "يجب إدخال user_id"
        });
    }
    
    // البحث عن الحساب
    const account = accounts.find(acc => acc.uid == userId || acc.account_id == userId);
    
    if (account) {
        res.json({
            success: true,
            account: {
                account_id: account.account_id,
                password: account.password,
                name: account.name,
                uid: account.uid,
                timestamp: new Date().toISOString(),
                region: "ME",
                verified_me: true
            }
        });
    } else {
        res.json({
            success: false,
            error: "الحساب غير موجود"
        });
    }
});

// صفحة الرئيسية
app.get('/', (req, res) => {
    res.send(`
        <h1>Spam API</h1>
        <p>استخدم الرابط التالي:</p>
        <code>/spam?user_id=4371716626</code>
        <br><br>
        <p>إجمالي الحسابات: ${accounts.length}</p>
    `);
});

app.listen(port, () => {
    console.log(`✅ API يعمل على http://localhost:${port}`);
});