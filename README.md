# VeinCare HMS

صفحة تعريفية ثنائية اللغة مبنية باستخدام Angular 21 وBootstrap 5.3 Grid وExpress. تعمل الصفحات العربية والإنجليزية على الخادم مع تفعيل Hydration في المتصفح. جميع الخطوط والأيقونات والصور محلية.

## التشغيل

جرّبت المشروع على Node.js 24 وnpm 11. شغّل الأوامر التالية من مجلد المشروع.

```sh
npm ci
npm start
```

افتح http://localhost:4200/ar أو http://localhost:4200/en أثناء التطوير.

## بناء نسخة الإنتاج واختبارها

```sh
npm run build
npm test
npm run serve:ssr:veincare
```

يفحص الاختبار HTML الناتج من الخادم دون تشغيل JavaScript، وروابط اللغات والـSEO والتحويلات وصفحة 404. افتح http://localhost:4000/ar بعد تشغيل الخادم. يمكن تغيير المنفذ بمتغير PORT.

## النشر

- يحتوي الأرشيف على نسخة مبنية مسبقًا في dist/veincare. لتشغيلها مباشرة استخدم node dist/veincare/server/server.mjs. حافظ على مجلدي browser وserver معًا.
- شغّل Node كخدمة خلف IIS مع ARR وURL Rewrite أو خلف Nginx. مرّر المسارات إلى خادم Node واحتفظ بعنوان المضيف الأصلي. رفع browser وحده لا يفعّل SSR.
- اربط HTTPS بشهادة صالحة ووجّه www إلى المضيف الأساسي hmssys.com. راجع أي صفحات قائمة على النطاق قبل تغيير التوجيه. يحوّل الخادم / إلى /ar ويدعم /ar/home و/en/home كروابط قديمة. المسارات الأخرى غير المعروفة ترجع 404.
- عند تغيير النطاق عدّل angular.json ضمن allowedHosts وsrc/app/app.ts وpublic/robots.txt وpublic/sitemap.xml ثم أعد البناء والاختبار. بعد النشر أرسل https://hmssys.com/sitemap.xml في Google Search Console وافحص /ar و/en.
- راجع أرقام الاتصال وتفعيل واتساب على الرقم الأول قبل الإطلاق. الأزرار تفتح قنوات اتصال خارجية ولا تحفظ بيانات أو تؤكد موعدًا تلقائيًا.

## التعديل

- src/app/app.ts يحتوي على النصوص والوحدات والأسئلة وبيانات SEO وJSON-LD.
- src/app/app.html يحتوي على القالب ووسائل التواصل. صورة المستشفى وصورة الفريق توضيحيتان مولدتان لهذا التصميم، وتعرض الجولة ثلاث شاشات من المشروع.
- src/styles.css يحتوي على التصميم المتجاوب. public يحتوي على الشعار ولقطات النظام وصورة المشاركة وتراخيص IBM Plex Sans Arabic وPlus Jakarta Sans وLucide.

## الصفحات

استخدم بادئة /ar أو /en لكل مسار. الصفحة الرئيسية عند البادئة نفسها، وبقية الصفحات هي /modules و/integrations و/tour و/faq و/demo. لكل منها عنوان ووصف وروابط لغات مستقلة. التنقل بين الصفحات يستخدم طلبات الخادم لتسليم HTML كامل لكل لغة. تعرض صفحة الوحدات 18 وحدة قابلة للبحث. تنتقل الوحدة المختارة إلى نموذج طلب العرض عبر معامل focus. يعمل النموذج عبر mailto مع تطبيق البريد المتوفر على الجهاز، ولا يوجد تخزين للنماذج أو ربط بنظام مواعيد خارجي.

## Design references

- https://devxpe.com/ — Arabic navigation and solution discovery
- https://www.nabla.com/ — product messaging and healthcare workflows
- https://www.athenahealth.com/ — clinical and operational use cases
- https://silicon.createx.studio/landing-saas-v1.html — interactive feature switching
- https://www.framer.com/marketplace/templates/avnera-healthcare/ — healthcare SaaS product tour
