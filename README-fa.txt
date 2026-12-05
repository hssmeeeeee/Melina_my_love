راهنمای راه‌اندازی سایت خصوصی ملینا

۱) فایل‌های این پوشه را در یک مخزن GitHub جدید آپلود کن.
۲) در Cloudflare Pages یک پروژه‌ی جدید بساز و به مخزن جدید وصلش کن.
۳) نام پیشنهادی پروژه: melina-secret
   آدرس احتمالی: https://melina-secret.pages.dev
۴) در تنظیمات پروژه، بخش Settings > Variables and Secrets، یک متغیر رمزنگاری‌شده بساز:
   Name: ACCESS_KEY
   Value: REdOzXLzKkXe1xo9s5yg12_7Oky0sBdn
۵) پروژه را دوباره Deploy کن.

لینک خصوصی پس از انتشار:
https://melina-secret.pages.dev/?key=REdOzXLzKkXe1xo9s5yg12_7Oky0sBdn

اگر نام پروژه‌ی Cloudflare آزاد نبود، نامی که انتخاب کردی را جایگزین melina-secret کن.
برای صفحه‌های دیگر، مسیر را به انتهای لینک اضافه کن؛ مثل:
message.html
more-messages.html
gallery.html

مهم: کلید فقط در تنظیمات Cloudflare ذخیره می‌شود و داخل کدهای مخزن نیست.
لینک کامل را محرمانه نگه دار؛ هر کسی آن را داشته باشد می‌تواند وارد سایت شود.
