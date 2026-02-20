# 🚀 دليل النشر الآمن - VardMD Backend

## المشكلة
عند دفع تغييرات إلى السيرفر، ملف `.env` يُفقد أو يُستبدل، مما يؤدي لفشل المكالمات وفقدان إعدادات TURN و DigitalOcean Spaces.

## الحل: استخدام `safe-deploy.sh`

### الخطوات:

#### 1. رفع السكريبت للسيرفر (مرة واحدة فقط):
```bash
scp d:\2\VardMD-Backend\safe-deploy.sh root@167.71.131.231:/root/VardMD-Backend/
```

#### 2. جعل السكريبت قابل للتنفيذ:
```bash
ssh root@167.71.131.231
cd /root/VardMD-Backend
chmod +x safe-deploy.sh
```

#### 3. عند دفع تغييرات جديدة:

**على جهازك المحلي:**
```bash
git add .
git commit -m "وصف التغييرات"
git push origin main
```

**على السيرفر:**
```bash
ssh root@167.71.131.231
cd /root/VardMD-Backend
./safe-deploy.sh
```

## ماذا يفعل `safe-deploy.sh`؟

✅ **يحفظ نسخة احتياطية من `.env`** قبل أي عملية  
✅ **يسحب آخر التحديثات** من Git  
✅ **يستعيد `.env`** بعد السحب (في حالة استبداله)  
✅ **يعيد بناء الـ Docker image** بالكود الجديد  
✅ **يتحقق من إعدادات TURN و DigitalOcean Spaces** بعد النشر  
✅ **يعرض تقرير** عن حالة الخدمات  

## التحقق من نجاح النشر:

بعد تشغيل `safe-deploy.sh`، يجب أن ترى:
```
✅ TURN servers are configured
✅ DigitalOcean Spaces is configured
✅ Deployment completed!
```

## في حالة المشاكل:

### إذا فُقدت إعدادات TURN:
```bash
# استعادة من النسخة الاحتياطية
cp .env.backup .env

# إعادة تشغيل
docker-compose restart
```

### التحقق من الإعدادات يدوياً:
```bash
# عرض متغيرات البيئة
docker exec vardmd-backend-api-1 printenv | grep TURN
docker exec vardmd-backend-api-1 printenv | grep DO_SPACES
```

## ملاحظات مهمة:

⚠️ **لا تستخدم `deploy.sh` القديم** - يحذف `.env`  
⚠️ **استخدم دائماً `safe-deploy.sh`** للحفاظ على الإعدادات  
⚠️ **احتفظ بنسخة من `.env`** في مكان آمن خارج Git  

## الملفات المهمة:

- `.env` - إعدادات البيئة (TURN, DO Spaces, Database, إلخ)
- `.env.backup` - نسخة احتياطية تلقائية
- `safe-deploy.sh` - سكريبت النشر الآمن
- `docker-compose.yml` - إعدادات Docker

## إعدادات TURN الحالية:

```env
TURN_URL=turn:relay1.expressturn.com:80,turn:relay1.expressturn.com:443,...
TURN_USERNAME=000000002078756740
TURN_PASSWORD=tO0xwI7gPy1/tE0ygdsbXErZ9x8=
```

## إعدادات DigitalOcean Spaces:

```env
DO_SPACES_ENDPOINT=https://sfo3.digitaloceanspaces.com
DO_SPACES_REGION=sfo3
DO_SPACES_BUCKET=main-vardmd-storage
DO_SPACES_KEY=DO00UQLAGAJKY4Q224J8
DO_SPACES_SECRET=EHPTLsNS609zDShY1JxMhHJ5i+3eUYOARFd+gbkTULc
```

---

**تم إنشاء هذا الدليل لحل مشكلة فشل المكالمات بعد النشر** 🎯
