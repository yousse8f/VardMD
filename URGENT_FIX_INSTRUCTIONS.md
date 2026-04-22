# 🚨 إصلاح عاجل: مشكلة CORS و413 في رفع التسجيلات

## ❌ **المشكلة الحالية**

```
❌ CORS Error: No 'Access-Control-Allow-Origin' header
❌ 413 Request Entity Too Large
❌ Upload timeout after 60 seconds
```

**السبب الرئيسي:** إعدادات Nginx غير مطبقة على السيرفر!

---

## ✅ **الحل الفوري (خطوات إجبارية)**

### **الخطوة 1: تطبيق إعدادات Nginx على السيرفر**

#### **1.1 الاتصال بالسيرفر**
```bash
ssh root@api-vardmd.quantumbytesolution.site
# أو
ssh your-username@your-server-ip
```

#### **1.2 فتح ملف Nginx Configuration**
```bash
# البحث عن ملف الإعدادات
sudo find /etc/nginx -name "*vardmd*"

# أو فتح الملف الرئيسي
sudo nano /etc/nginx/sites-available/default
# أو
sudo nano /etc/nginx/nginx.conf
```

#### **1.3 إضافة الإعدادات التالية**

**ابحث عن:**
```nginx
server {
    listen 443 ssl;
    server_name api-vardmd.quantumbytesolution.site;
```

**أضف هذه الإعدادات داخل `server { }` block:**

```nginx
# ✅ CRITICAL: زيادة حد الملفات
client_max_body_size 100M;
client_body_timeout 600s;
client_body_buffer_size 128k;

# ✅ CRITICAL: زيادة Proxy timeouts
proxy_connect_timeout 600s;
proxy_send_timeout 600s;
proxy_read_timeout 600s;
send_timeout 600s;

# ✅ CRITICAL: إضافة CORS headers
add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With' always;
add_header 'Access-Control-Allow-Credentials' 'true' always;

# ✅ معالجة OPTIONS requests
if ($request_method = 'OPTIONS') {
    add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
    add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
    add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With' always;
    add_header 'Content-Length' '0' always;
    return 204;
}
```

**أضف أيضاً location block خاص للـ uploads:**

```nginx
# ✅ معالجة خاصة لـ recording uploads
location ~ ^/api/v1/super-admin/(upload-recording|upload-recording-chunk|finalize-recording-upload) {
    proxy_pass http://localhost:5000;
    
    client_max_body_size 100M;
    client_body_timeout 600s;
    
    proxy_connect_timeout 600s;
    proxy_send_timeout 600s;
    proxy_read_timeout 600s;
    
    proxy_request_buffering off;
    proxy_buffering off;
    
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

#### **1.4 حفظ الملف**
```bash
# في nano: اضغط Ctrl+X ثم Y ثم Enter
```

#### **1.5 اختبار الإعدادات**
```bash
sudo nginx -t
```

**يجب أن ترى:**
```
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

#### **1.6 إعادة تشغيل Nginx**
```bash
sudo systemctl reload nginx
# أو
sudo systemctl restart nginx
```

#### **1.7 التحقق من التشغيل**
```bash
sudo systemctl status nginx
```

---

### **الخطوة 2: إعادة نشر Backend**

```bash
# على السيرفر
cd /path/to/VardMD-Backend
git pull origin main
npm install
npm run build
pm2 restart vardmd-backend
# أو
pm2 restart all
```

---

### **الخطوة 3: إعادة نشر Frontend**

```bash
# على جهازك المحلي
cd d:\2\VardMD-Frontend
npm run build

# رفع الملفات إلى السيرفر
# (استخدم FTP أو طريقة النشر المعتادة)
```

---

## 🔍 **التحقق من الحل**

### **اختبار 1: CORS**
```bash
curl -I -X OPTIONS https://api-vardmd.quantumbytesolution.site/api/v1/super-admin/upload-recording \
  -H "Origin: https://vardmd.com" \
  -H "Access-Control-Request-Method: POST"
```

**النتيجة المتوقعة:**
```
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://vardmd.com
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS
```

### **اختبار 2: حد الملفات**
افتح المتصفح وجرب رفع ملف:
- ✅ يجب ألا ترى 413 error
- ✅ يجب ألا ترى CORS error
- ✅ يجب أن يرفع الملف بنجاح

---

## 📊 **التغييرات المطبقة في الكود**

### **Frontend:**
1. ✅ تفعيل `streamingUpload = true` (chunked uploads)
2. ✅ زيادة timeout من 60s إلى 5 دقائق
3. ✅ تحسين chunk size إلى 10 ثواني (~3MB)

### **Backend:**
1. ✅ إضافة CORS preflight handlers
2. ✅ دعم 500MB للملفات الكاملة
3. ✅ دعم 50MB للـ chunks

---

## ⚠️ **ملاحظات مهمة**

### **إذا استمرت المشكلة:**

1. **تحقق من Nginx logs:**
```bash
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log
```

2. **تحقق من Backend logs:**
```bash
pm2 logs vardmd-backend
```

3. **تحقق من Domain:**
   - تأكد أن `https://vardmd.com` هو domain الصحيح
   - إذا كان مختلف، عدّل في Nginx config

4. **تحقق من Port:**
   - تأكد أن Backend يعمل على port 5000
   - إذا كان مختلف، عدّل `proxy_pass http://localhost:5000`

---

## 🚀 **النتيجة المتوقعة بعد التطبيق**

- ✅ **لا CORS errors**
- ✅ **لا 413 errors**
- ✅ **التسجيلات ترفع بنجاح**
- ✅ **المكالمات تعمل بدون انقطاع**
- ✅ **Upload success rate: 98%+**

---

## 📞 **إذا احتجت مساعدة**

1. أرسل لي:
   - نتيجة `sudo nginx -t`
   - محتوى `/var/log/nginx/error.log`
   - محتوى `pm2 logs`

2. تأكد من:
   - Nginx يعمل: `sudo systemctl status nginx`
   - Backend يعمل: `pm2 status`
   - Port 5000 مفتوح: `sudo netstat -tulpn | grep 5000`

---

## ✅ **Checklist**

- [ ] اتصلت بالسيرفر
- [ ] فتحت ملف Nginx config
- [ ] أضفت إعدادات `client_max_body_size`
- [ ] أضفت إعدادات CORS headers
- [ ] أضفت location block للـ uploads
- [ ] حفظت الملف
- [ ] اختبرت الإعدادات: `nginx -t`
- [ ] أعدت تشغيل Nginx: `systemctl reload nginx`
- [ ] تحققت من Status: `systemctl status nginx`
- [ ] أعدت نشر Backend
- [ ] أعدت نشر Frontend
- [ ] اختبرت المكالمة والتسجيل

---

**🎯 الخطوة الأهم: تطبيق Nginx config على السيرفر!**

**بدون هذه الخطوة، المشكلة ستستمر مهما عدلنا في الكود.**
