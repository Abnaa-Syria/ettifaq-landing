# نشر صفحة الهبوط ولوحة التحكم على سيرفر العميل

- `ettifaq-kw.com` و`www.ettifaq-kw.com`: صفحة الهبوط (هذا المشروع).
- `admin.ettifaq-kw.com`: لوحة التحكم (`etifaq-dashboard`).

الاتنين مواقع ثابتة (Vite build)، وnginx هو اللي بيقدّمهم.
السيرفر: `192.250.230.34`. الأوامر كلها تتنفّذ على السيرفر كـ root.

## 1. مرة واحدة: تجهيز السيرفر

```bash
# الأدوات
apt update
apt install -y nginx git rsync certbot python3-certbot-nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs

# مكان الكود ومكان الملفات المنشورة
mkdir -p /opt/ettifaq /var/www/ettifaq-kw.com/html /var/www/admin.ettifaq-kw.com/html
cd /opt/ettifaq
git clone https://github.com/Abnaa-Syria/ettifaq-landing.git etifaq-landing
git clone https://github.com/Abnaa-Syria/ettifaq-dashboard.git etifaq-dashboard
```

لو nginx مش مثبّت وعلى السيرفر Apache بدله، قول قبل ما تكمل.

لازم البورتات 80 و443 تكون مفتوحة. يوم 2026-12-16 السيرفر مكانش بيرد على بورت 80 خالص.

```bash
ufw allow 'Nginx Full'   # لو ufw شغال
```

ولو الاستضافة عندها firewall في لوحة التحكم بتاعتها، افتح البورتين من هناك كمان.

## 2. مرة واحدة: عنوان الـ API للوحة التحكم

لوحة التحكم بتاخد عنوان الـ API وقت البناء من `.env.production`:

```bash
cat > /opt/ettifaq/etifaq-dashboard/.env.production <<'ENV'
VITE_API_BASE_URL=https://ettifaq-api.nodeteam.site/api/v1
ENV
```

لو الـ API اتنقل لسيرفر العميل (مثلاً `api.ettifaq-kw.com`)، غيّر العنوان هنا.

وعلى سيرفر الـ API لازم الدومين الجديد يتضاف للدومينات المسموحة.
في ملف `.env` بتاع الباك إند زوّد `https://admin.ettifaq-kw.com` على `CORS_ORIGINS`، والقيم مفصولة بفاصلة. وبعدين:

```bash
pm2 reload ettifaq-api --update-env
```

## 3. مرة واحدة: nginx

```bash
cp /opt/ettifaq/etifaq-landing/deploy/nginx-ettifaq-static.conf /etc/nginx/snippets/ettifaq-static.conf
cp /opt/ettifaq/etifaq-landing/deploy/nginx-ettifaq-kw.conf /etc/nginx/sites-available/ettifaq-kw.conf
ln -sf /etc/nginx/sites-available/ettifaq-kw.conf /etc/nginx/sites-enabled/ettifaq-kw.conf
nginx -t && systemctl reload nginx
```

## 4. النشر (أول مرة، وبعد أي تعديل)

```bash
bash /opt/ettifaq/etifaq-landing/deploy/deploy-static.sh /opt/ettifaq/etifaq-landing   /var/www/ettifaq-kw.com/html
bash /opt/ettifaq/etifaq-landing/deploy/deploy-static.sh /opt/ettifaq/etifaq-dashboard /var/www/admin.ettifaq-kw.com/html
```

## 5. مرة واحدة: شهادة HTTPS

الدومينات لازم تكون بتشاور على السيرفر الأول. اتأكد بـ `dig +short ettifaq-kw.com`، ولازم يطلع `192.250.230.34`.

```bash
certbot --nginx -d ettifaq-kw.com -d www.ettifaq-kw.com -d admin.ettifaq-kw.com --redirect -m <إيميل التنبيهات> --agree-tos -n
```

certbot بيجدد الشهادة لوحده.

## 6. التأكد

- افتح `https://ettifaq-kw.com` و`https://admin.ettifaq-kw.com`.
- معاينة الواتساب: ابعت اللينك في أي شات. واتساب بيحفظ المعاينة، فلو اتغيّرت جرّب بعد شوية، أو ابعت `https://ettifaq-kw.com/?v=2`.
- فحص المعاينة لكل المنصات: <https://www.opengraph.xyz/url/https%3A%2F%2Fettifaq-kw.com>
