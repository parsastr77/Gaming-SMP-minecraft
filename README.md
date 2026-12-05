# Gaming SMP | گیمینگ اس ام پی

وب‌سایت فارسی سرور Minecraft SMP با Flask، HTML، CSS و JavaScript.

## اجرا در ویندوز

1. Python 3 را نصب کن.
2. این پوشه را در VS Code باز کن.
3. ترمینال VS Code را باز کن و دستورهای زیر را اجرا کن:

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

4. در مرورگر وارد این آدرس شو:
   http://127.0.0.1:5000

## ساختار پروژه

- `app.py`: بک‌اند Python و مسیرهای Flask
- `templates/index.html`: ساختار صفحه
- `static/css/style.css`: ظاهر و طراحی واکنش‌گرا
- `static/js/main.js`: کپی آدرس، منوی موبایل و درخواست API
- `static/images/gaming-logo.jpg`: لوگوی آپلودشده

## API

با باز کردن `/api/server` اطلاعات پایه سرور به صورت JSON برمی‌گردد.

نکته: این نسخه وضعیت آنلاین بودن Minecraft server را بررسی نمی‌کند؛ آدرس سرور و لینک روبیکا همان مقادیری هستند که در درخواست داده شد.
