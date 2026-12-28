# دعوة زفاف مصطفى وعلياء

## إضافة موقع القاعة
افتح `public/config.js` وضع رابط جوجل ماب في `mapsUrl`، ثم:

    git add . && git commit -m "إضافة موقع القاعة" && git push

## الرفع على GitHub
أنشئ مستودعاً فارغاً (الأفضل Private)، ثم من داخل المجلد:

    git init
    git add .
    git commit -m "دعوة الزفاف"
    git branch -M main
    git remote add origin <رابط المستودع>
    git push -u origin main

## الرفع على Vercel
Add New > Project > اختر المستودع > Deploy. الإعدادات جاهزة في `vercel.json`.

## معاينة على الجهاز

    npm run dev
