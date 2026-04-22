# 🚀 Nginx Fixed Configuration for VardMD

## 📋 **Fixed Configuration (No More Errors)**

### **Corrected File (Replace Current File with This)**

**Path:** `/etc/nginx/sites-available/default`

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
        
        # Handle CORS for this specific location
        add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
        add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
        add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With, X-Forwarded-For, X-Forwarded-Proto' always;
        add_header 'Access-Control-Allow-Credentials' 'true' always;
        
        # Handle OPTIONS for this location
        if ($request_method = 'OPTIONS') {
            add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
            add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
            add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With, X-Forwarded-For, X-Forwarded-Proto' always;
            add_header 'Access-Control-Allow-Credentials' 'true' always;
            add_header 'Content-Length' '0' always;
            add_header 'Content-Type' 'text/plain' always;
            return 204;
        }
    }

    # Regular API routes (updated with increased timeouts)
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
        
        # CORS headers for main location
        add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
        add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
        add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With, X-Forwarded-For, X-Forwarded-Proto' always;
        add_header 'Access-Control-Allow-Credentials' 'true' always;
    }

    # WebSocket specific configuration for Socket.IO (unchanged)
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

    # WebSocket proxy for video calls (unchanged)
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

## 🔧 **What Was Fixed**

### **❌ The Problem:**
```bash
"add_header" directive is not allowed here in /etc/nginx/sites-enabled/api-vardmd.quantumbytesolution.site:20
```

**Reason:** `add_header` directives cannot be placed directly in the `server` block before any `location` blocks.

### **✅ The Solution:**
1. **Moved all `add_header` directives inside `location` blocks**
2. **Removed global CORS headers from server block**
3. **Added CORS headers to each specific location**
4. **Maintained all recording upload functionality**

---

## 🎯 **Key Changes Made**

### **1. Removed Global Headers:**
```nginx
# ❌ REMOVED (caused error):
server {
    add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
    # ... other global headers
}
```

### **2. Added Headers to Locations:**
```nginx
# ✅ ADDED (correct way):
location / {
    add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
    add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
    add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With, X-Forwarded-For, X-Forwarded-Proto' always;
    add_header 'Access-Control-Allow-Credentials' 'true' always;
}

location ~ ^/api/v1/super-admin/(upload-recording|upload-recording-chunk|finalize-recording-upload) {
    # ... recording specific settings
    add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
    add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
    add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With, X-Forwarded-For, X-Forwarded-Proto' always;
    add_header 'Access-Control-Allow-Credentials' 'true' always;
}
```

---

## 🔧 **Update Steps**

### **1. Replace Current File:**
```bash
sudo nano /etc/nginx/sites-available/default
```

### **2. Delete All Content & Paste New Configuration**

### **3. Test Configuration:**
```bash
sudo nginx -t
```

**Expected Result:**
```
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

### **4. Restart Nginx:**
```bash
sudo systemctl reload nginx
```

### **5. Check Status:**
```bash
sudo systemctl status nginx
```

---

## 📊 **Functionality Preserved**

### **✅ Recording Upload Features:**
- `client_max_body_size 100M` - Allows 100MB files
- `client_body_timeout 600s` - 10 minute timeout
- `proxy_connect_timeout 600s` - Extended proxy timeouts
- `proxy_request_buffering off` - Streaming uploads
- `proxy_buffering off` - No buffering

### **✅ CORS Support:**
- Headers added to all relevant locations
- OPTIONS requests handled properly
- Supports `https://vardmd.com` origin

### **✅ WebSocket Support:**
- `/socket.io/` location unchanged
- `/videocall` location unchanged
- All WebSocket timeouts preserved

### **✅ SSL & Security:**
- Let's Encrypt certificates preserved
- HTTP to HTTPS redirect preserved
- All security settings maintained

---

## 🔍 **Verification Commands**

### **Test CORS:**
```bash
curl -I -X OPTIONS https://api-vardmd.quantumbytesolution.site/api/v1/super-admin/upload-recording \
  -H "Origin: https://vardmd.com" \
  -H "Access-Control-Request-Method: POST"
```

### **Test File Size:**
```bash
curl -X POST https://api-vardmd.quantumbytesolution.site/health \
  -H "Content-Length: 104857600"
```

### **Test WebSocket:**
```bash
curl -i -N -H "Connection: Upgrade" \
     -H "Upgrade: websocket" \
     -H "Sec-WebSocket-Key: test" \
     -H "Sec-WebSocket-Version: 13" \
     https://api-vardmd.quantumbytesolution.site/socket.io/
```

---

## ✅ **Checklist**

- [ ] Replaced current file with fixed configuration
- [ ] Tested with `sudo nginx -t` - should pass
- [ ] Restarted Nginx with `sudo systemctl reload nginx`
- [ ] Checked status with `sudo systemctl status nginx`
- [ ] Tested CORS endpoint
- [ ] Tested upload endpoint
- [ ] Tested WebSocket connection

**This configuration fixes the nginx error while maintaining all recording upload functionality!** 🎯
