# سَكِينَة — أذكار وأدعية

موقع ثابت (Next.js — Static Export) لأذكار وأدعية موثّقة من القرآن الكريم والسنة النبوية.

- المحتوى كله في `lib/adhkar.ts`، ولإضافة ذكر جديد يكفي إضافة عنصر إلى القسم المناسب.
- التشغيل محليًا: `pnpm install` ثم `pnpm dev`.

## النشر مجانًا على GitHub Pages

1. أنشئ مستودعًا جديدًا على GitHub وارفع إليه المشروع على الفرع `main`.
2. من إعدادات المستودع: **Settings → Pages → Source** واختر **GitHub Actions**.
3. سيعمل ملف `.github/workflows/deploy.yml` تلقائيًا عند كل دفع إلى `main` وينشر الموقع.

مسار الموقع يُضبط تلقائيًا من اسم المستودع، فلا حاجة لكتابته يدويًا:

- مستودع باسم `my-adhkar` ← `https://<username>.github.io/my-adhkar/`
- مستودع باسم `<username>.github.io` ← `https://<username>.github.io/`

لاستخدام نطاق خاص (Custom Domain) أضف متغيّر المستودع `BASE_PATH` بالقيمة `/` من
**Settings → Secrets and variables → Actions → Variables**.
