# 🚨 CORS Duplicate Headers Fix

## ❌ **The Problem**

```
Access to fetch at 'https://api-vardmd.quantumbytesolution.site/api/v1/auth/signin' from origin 'https://vardmd.com' has been blocked by CORS policy: Response to preflight request doesn't pass access control check: The 'Access-Control-Allow-Origin' header contains multiple values 'https://vardmd.com, https://vardmd.com', but only one is allowed.
```

**Issue:** Multiple CORS headers are being sent, causing duplication.

---

## 🔧 **The Solution**

### **Remove Duplicate CORS Headers**

The problem is that CORS headers are being added in multiple places, creating duplicates. We need to add them only ONCE per location.

---

## 📋 **Fixed Configuration**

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

    # Regular API routes (NO CORS headers here - let backend handle it)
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

## 🔧 **Alternative: Backend CORS Only**

If the above doesn't work, let the backend handle ALL CORS:

```nginx
server {
    server_name api-vardmd.quantumbytesolution.site;

    # CRITICAL: Increase limits for recording uploads
    client_max_body_size 100M;
    client_body_timeout 600s;
    client_body_buffer_size 128k;
    client_header_buffer_size 1k;
    large_client_header_buffers 4 4k;

    # Special handling for recording uploads (NO CORS headers - backend handles it)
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

## 🔍 **What's Causing the Duplication**

The error shows:
```
'Access-Control-Allow-Origin' header contains multiple values 'https://vardmd.com, https://vardmd.com'
```

This means:
1. **Backend is sending CORS headers**
2. **Nginx is also adding CORS headers**
3. **Result: Duplicate headers**

---

## 🎯 **Recommended Solution**

**Use the "Backend CORS Only" configuration (second option above)**

This removes all CORS headers from Nginx and lets the backend handle them completely.

---

## 🔧 **Apply the Fix**

### **1. Update Nginx:**
```bash
sudo nano /etc/nginx/sites-available/default
```

### **2. Replace with "Backend CORS Only" configuration**

### **3. Test:**
```bash
sudo nginx -t
sudo systemctl reload nginx
```

### **4. Check Backend CORS:**
Make sure your backend CORS is properly configured in `app.ts`:

```typescript
app.use(cors({
  origin: 'https://vardmd.com',
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
}));
```

---

## 🔍 **Verify the Fix**

### **Test CORS:**
```bash
curl -I -X OPTIONS https://api-vardmd.quantumbytesolution.site/api/v1/auth/signin \
  -H "Origin: https://vardmd.com" \
  -H "Access-Control-Request-Method: POST"
```

**Should show only ONE Access-Control-Allow-Origin header:**
```
Access-Control-Allow-Origin: https://vardmd.com
```

---

## ✅ **Expected Results**

After applying the fix:
- ✅ **No duplicate CORS headers**
- ✅ **Login works properly**
- ✅ **Recording uploads work**
- ✅ **All API calls work**

**The key is to let either Nginx OR backend handle CORS, not both!** 🎯
