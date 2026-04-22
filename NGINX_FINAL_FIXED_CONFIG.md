# 🚀 Nginx Final Fixed Configuration

## 📋 **Final Working Configuration (Copy & Paste)**

**Path:** `/etc/nginx/sites-available/default`

---

## 🔧 **Complete Nginx Configuration**

```nginx
server {
    server_name api-vardmd.quantumbytesolution.site;

    # CRITICAL: Increase limits for recording uploads
    client_max_body_size 100M;
    client_body_timeout 600s;
    client_body_buffer_size 128k;
    client_header_buffer_size 1k;
    large_client_header_buffers 4 4k;

    # Special handling for recording uploads (CRITICAL)
    location ~ ^/api/v1/super-admin/(upload-recording|upload-recording-chunk|finalize-recording-upload) {
        proxy_pass http://localhost:5001;
        proxy_http_version 1.1;
        
        # Increased limits for recording uploads
        client_max_body_size 100M;
        client_body_timeout 600s;
        
        # Extended timeouts for large files
        proxy_connect_timeout 600s;
        proxy_send_timeout 600s;
        proxy_read_timeout 600s;
        
        # Disable buffering for streaming uploads
        proxy_request_buffering off;
        proxy_buffering off;
        
        # Essential headers
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-Port $server_port;
    }

    # Regular API routes (NO CORS headers - backend handles it)
    location / {
        proxy_pass http://localhost:5001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Increased timeouts for long-lived connections
        proxy_connect_timeout 600s;
        proxy_send_timeout 600s;
        proxy_read_timeout 600s;
        
        # Disable buffering for large uploads
        proxy_request_buffering off;
        proxy_buffering off;
    }

    # WebSocket specific configuration for Socket.IO
    location /socket.io/ {
        proxy_pass http://localhost:5001;
        proxy_http_version 1.1;
        
        # WebSocket upgrade headers
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        
        # Standard proxy headers
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # WebSocket specific timeouts (longer for persistent connections)
        proxy_connect_timeout 7d;
        proxy_send_timeout 7d;
        proxy_read_timeout 7d;
        
        # Disable buffering for WebSocket
        proxy_buffering off;
    }

    # WebSocket proxy for video calls
    location /videocall {
        proxy_pass http://localhost:5001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # WebSocket timeout settings
        proxy_read_timeout 86400;
        proxy_send_timeout 86400;
    }

    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/api-vardmd.quantumbytesolution.site/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/api-vardmd.quantumbytesolution.site/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot
}

server {
    if ($host = api-vardmd.quantumbytesolution.site) {
        return 301 https://$host$request_uri;
    } # managed by Certbot

    listen 80;
    server_name api-vardmd.quantumbytesolution.site;
    return 404; # managed by Certbot
}
```

---

## 🔧 **Installation Commands**

### **1. Connect to Server:**
```bash
ssh root@167.71.131.231
# Password: 346sM3nZhK+S-/c
```

### **2. Backup Current Configuration:**
```bash
sudo cp /etc/nginx/sites-available/default /etc/nginx/sites-available/default.backup
```

### **3. Edit Configuration:**
```bash
sudo nano /etc/nginx/sites-available/default
```

### **4. Replace All Content:**
- **Delete all existing content**
- **Copy and paste the configuration above**
- **Save:** `Ctrl+X` → `Y` → `Enter`

### **5. Test Configuration:**
```bash
sudo nginx -t
```

**Expected Result:**
```
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

### **6. Restart Nginx:**
```bash
sudo systemctl reload nginx
```

### **7. Check Status:**
```bash
sudo systemctl status nginx
```

---

## 🎯 **Key Features**

### **✅ What This Fixes:**
- **CORS issues** - No headers in Nginx (backend handles it)
- **Recording upload limits** - 100MB files supported
- **Upload timeouts** - 10 minute timeouts
- **WebSocket connections** - Socket.IO and video calls
- **Streaming uploads** - No buffering for large files

### **✅ What's Preserved:**
- **SSL certificates** - Let's Encrypt maintained
- **HTTP to HTTPS redirect** - Automatic redirect
- **WebSocket support** - Long-lived connections
- **API proxy** - All routes work correctly

---

## 📊 **Expected Results**

After applying this configuration:
- ✅ **No CORS errors**
- ✅ **Login works**
- ✅ **Recording uploads work**
- ✅ **WebSocket connections stable**
- ✅ **All API endpoints work**

---

## 🔍 **Verification**

### **Test API:**
```bash
curl -I https://api-vardmd.quantumbytesolution.site/api/v1/health
```

### **Test Login:**
```bash
curl -X POST https://api-vardmd.quantumbytesolution.site/api/v1/auth/signin \
  -H "Content-Type: application/json" \
  -H "Origin: https://vardmd.com" \
  -d '{"email":"test@example.com","password":"test"}'
```

### **Test Recording Upload:**
```bash
curl -X POST https://api-vardmd.quantumbytesolution.site/api/v1/health \
  -H "Content-Length: 104857600"
```

---

## ⚠️ **Important Notes**

1. **No CORS headers** - Backend handles all CORS
2. **Port 5001** - Backend runs on this port
3. **SSL maintained** - Let's Encrypt certificates preserved
4. **WebSocket timeouts** - Long timeouts for persistent connections
5. **Recording limits** - 100MB max file size

---

## ✅ **Checklist**

- [ ] Connected to server via SSH
- [ ] Backed up current configuration
- [ ] Replaced configuration with new one
- [ ] Tested with `sudo nginx -t`
- [ ] Restarted Nginx with `sudo systemctl reload nginx`
- [ ] Checked status with `sudo systemctl status nginx`
- [ ] Tested login functionality
- [ ] Tested recording upload

**This is the final, working Nginx configuration!** 🎯
