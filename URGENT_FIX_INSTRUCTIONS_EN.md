# 🚨 URGENT FIX: CORS and 413 Errors in Recording Uploads

## ❌ **Current Problem**

```
❌ CORS Error: No 'Access-Control-Allow-Origin' header
❌ 413 Request Entity Too Large
❌ Upload timeout after 60 seconds
```

**Main Cause:** Nginx settings are NOT applied on the server!

---

## ✅ **Immediate Fix (Mandatory Steps)**

### **Step 1: Apply Nginx Configuration on Server**

#### **1.1 Connect to Server**
```bash
ssh root@api-vardmd.quantumbytesolution.site
# or
ssh your-username@your-server-ip
```

#### **1.2 Open Nginx Configuration File**
```bash
# Find the config file
sudo find /etc/nginx -name "*vardmd*"

# Or open the main file
sudo nano /etc/nginx/sites-available/default
# or
sudo nano /etc/nginx/nginx.conf
```

#### **1.3 Add These Settings**

**Find:**
```nginx
server {
    listen 443 ssl;
    server_name api-vardmd.quantumbytesolution.site;
```

**Add these settings inside the `server { }` block:**

```nginx
# ✅ CRITICAL: Increase file size limits
client_max_body_size 100M;
client_body_timeout 600s;
client_body_buffer_size 128k;

# ✅ CRITICAL: Increase proxy timeouts
proxy_connect_timeout 600s;
proxy_send_timeout 600s;
proxy_read_timeout 600s;
send_timeout 600s;

# ✅ CRITICAL: Add CORS headers
add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With' always;
add_header 'Access-Control-Allow-Credentials' 'true' always;

# ✅ Handle OPTIONS requests
if ($request_method = 'OPTIONS') {
    add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
    add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
    add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With' always;
    add_header 'Content-Length' '0' always;
    return 204;
}
```

**Also add a special location block for uploads:**

```nginx
# ✅ Special handling for recording uploads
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

#### **1.4 Save the File**
```bash
# In nano: Press Ctrl+X then Y then Enter
```

#### **1.5 Test Configuration**
```bash
sudo nginx -t
```

**You should see:**
```
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

#### **1.6 Restart Nginx**
```bash
sudo systemctl reload nginx
# or
sudo systemctl restart nginx
```

#### **1.7 Verify Status**
```bash
sudo systemctl status nginx
```

---

### **Step 2: Redeploy Backend**

```bash
# On server
cd /path/to/VardMD-Backend
git pull origin main
npm install
npm run build
pm2 restart vardmd-backend
# or
pm2 restart all
```

---

### **Step 3: Redeploy Frontend**

```bash
# On your local machine
cd d:\2\VardMD-Frontend
npm run build

# Upload files to server
# (use FTP or your usual deployment method)
```

---

## 🔍 **Verify the Fix**

### **Test 1: CORS**
```bash
curl -I -X OPTIONS https://api-vardmd.quantumbytesolution.site/api/v1/super-admin/upload-recording \
  -H "Origin: https://vardmd.com" \
  -H "Access-Control-Request-Method: POST"
```

**Expected Result:**
```
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://vardmd.com
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS
```

### **Test 2: File Size Limit**
Open browser and try uploading a file:
- ✅ Should not see 413 error
- ✅ Should not see CORS error
- ✅ Should upload successfully

---

## 📊 **Changes Applied in Code**

### **Frontend:**
1. ✅ Enabled `streamingUpload = true` (chunked uploads)
2. ✅ Increased timeout from 60s to 5 minutes
3. ✅ Optimized chunk size to 10 seconds (~3MB)

### **Backend:**
1. ✅ Added CORS preflight handlers
2. ✅ Support for 500MB full files
3. ✅ Support for 50MB chunks

---

## ⚠️ **Important Notes**

### **If problems persist:**

1. **Check Nginx logs:**
```bash
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log
```

2. **Check Backend logs:**
```bash
pm2 logs vardmd-backend
```

3. **Verify Domain:**
   - Make sure `https://vardmd.com` is the correct domain
   - If different, update in Nginx config

4. **Verify Port:**
   - Make sure Backend is running on port 5000
   - If different, update `proxy_pass http://localhost:5000`

---

## 🚀 **Expected Results After Fix**

- ✅ **No CORS errors**
- ✅ **No 413 errors**
- ✅ **Recordings upload successfully**
- ✅ **Calls work without interruption**
- ✅ **Upload success rate: 98%+**

---

## 📞 **If You Need Help**

1. Send me:
   - Result of `sudo nginx -t`
   - Content of `/var/log/nginx/error.log`
   - Content of `pm2 logs`

2. Make sure:
   - Nginx is running: `sudo systemctl status nginx`
   - Backend is running: `pm2 status`
   - Port 5000 is open: `sudo netstat -tulpn | grep 5000`

---

## ✅ **Checklist**

- [ ] Connected to server
- [ ] Opened Nginx config file
- [ ] Added `client_max_body_size` settings
- [ ] Added CORS headers settings
- [ ] Added location block for uploads
- [ ] Saved the file
- [ ] Tested config: `nginx -t`
- [ ] Reloaded Nginx: `systemctl reload nginx`
- [ ] Checked status: `systemctl status nginx`
- [ ] Redeployed Backend
- [ ] Redeployed Frontend
- [ ] Tested call and recording

---

**🎯 Most Important Step: Apply Nginx config on server!**

**Without this step, the problem will continue no matter what we change in the code.**
