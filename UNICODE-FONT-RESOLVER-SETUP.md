# راهنمای نصب دادهٔ محلی unicode-font-resolver

برای رفع خطای بارگذاری `0-ff.json` از CDN، داده‌های unicode-font-resolver را به‌صورت محلی قرار دهید.

## مراحل (انجام توسط شما)

### ۱. دانلود مخزن با نسخهٔ v1.0.2

یکی از این دو روش را انجام دهید:

**روش الف – دانلود مستقیم ZIP:**

- لینک دانلود:  
  **https://github.com/lojjic/unicode-font-resolver/archive/refs/tags/v1.0.2.zip**
- فایل ZIP را دانلود و از حالت فشرده خارج کنید.

**روش ب – با Git:**

```bash
git clone --depth 1 --branch v1.0.2 https://github.com/lojjic/unicode-font-resolver.git
cd unicode-font-resolver
```

### ۲. کپی محتویات پوشهٔ `data` به پروژه

بعد از خارج کردن ZIP یا کلون، مسیر زیر را پیدا کنید:

- در حالت ZIP: داخل پوشهٔ بازشده به مسیر **`unicode-font-resolver-xxx/packages/data/`** بروید.
- در حالت Git: مسیر **`packages/data/`** است.

**محتویات داخل این پوشهٔ `data`** (همهٔ فایل‌ها و پوشه‌ها مثل `codepoint-index`، `font-files`، `font-meta` و در صورت وجود `schema-version.json`) را کپی کنید و داخل پوشهٔ زیر در پروژه بچسبانید:

```text
public/unicode-font-resolver-data/
```

یعنی ساختار نهایی باید این‌طور باشد:

```text
public/
  unicode-font-resolver-data/
    codepoint-index/
      plane0/
        0-ff.json
        ...
    font-meta/
      ...
    font-files/
      ...
```

نه اینکه خود پوشهٔ `data` داخل `unicode-font-resolver-data` باشد؛ فقط **محتویات** آن باید مستقیم داخل `public/unicode-font-resolver-data/` قرار بگیرند.

### ۳. بررسی

بعد از کپی، آدرس زیر در مرورگر باید یک فایل JSON برگرداند (با سرور در حال اجرا):

- آدرس:  
  **http://localhost:3000/unicode-font-resolver-data/codepoint-index/plane0/0-ff.json**

اگر این آدرس بدون خطا لود شود، اپ از دادهٔ محلی استفاده می‌کند و خطای CDN برطرف شده است.

---

**توجه:** پوشهٔ `public/unicode-font-resolver-data/` از قبل با یک فایل `.gitkeep` ساخته شده تا در Git ثبت شود. بعد از کپی کردن داده‌ها، می‌توانید `.gitkeep` را حذف کنید یا نگه دارید؛ روی کارکرد تأثیری ندارد.
