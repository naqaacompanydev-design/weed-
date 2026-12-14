الأخصائي للعلاج الطبيعي المنزلي - ملفات الموقع
=========================================

index.html          الصفحة الرئيسية
404.html            صفحة "غير موجودة"
assets/style.css    التصميم والألوان
assets/main.js      زر نسخ الرقم ورسمة المقياس
favicon.svg         أيقونة التاب
apple-touch-icon.png أيقونة الآيفون
og-image.jpg        الصورة اللي تظهر لما الرابط يتشارك (1200x630)
robots.txt          للسماح لجوجل بأرشفة الموقع
vercel.json         إعدادات Vercel

الرفع على Vercel: ارفع محتوى الفولدر ده (مش الفولدر نفسه) في مستودع GitHub
ثم من vercel.com: Add New > Project > اختار المستودع > Deploy.
أو من الكمبيوتر داخل الفولدر: npx vercel --prod

بعد ربط الدومين: غيّر "/og-image.jpg" في index.html لرابط كامل
(مثال: https://your-domain.com/og-image.jpg) عشان الصورة تظهر في واتساب.
