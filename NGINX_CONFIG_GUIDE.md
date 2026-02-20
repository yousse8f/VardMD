# Nginx Configuration Guide for VardMD Recording Uploads

## Problem
You're experiencing two issues:
1. **CORS Error**: `Access-Control-Allow-Origin` header missing
2. **413 Request Entity Too Large**: File uploads exceeding server limits

## Solution

### 1. Update Nginx Configuration

Add the following to your Nginx configuration file (usually `/etc/nginx/sites-available/vardmd` or `/etc/nginx/nginx.conf`):

```nginx
server {
    listen 443 ssl http2;
    server_name api-vardmd.quantumbytesolution.site;

    # SSL configuration (your existing SSL settings)
    # ...

    # ✅ CRITICAL: Increase client body size for recording uploads
    client_max_body_size 100M;  # Allow up to 100MB uploads
    client_body_timeout 300s;    # 5 minutes timeout for slow uploads
    client_body_buffer_size 128k;

    # ✅ CRITICAL: Proxy settings for large uploads
    proxy_connect_timeout 300s;
    proxy_send_timeout 300s;
    proxy_read_timeout 300s;
    send_timeout 300s;

    # ✅ CRITICAL: Add CORS headers for all responses
    add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
    add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
    add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With' always;
    add_header 'Access-Control-Allow-Credentials' 'true' always;
    add_header 'Access-Control-Max-Age' '3600' always;

    # ✅ Handle preflight OPTIONS requests
    if ($request_method = 'OPTIONS') {
        add_header 'Access-Control-Allow-Origin' 'https://vardmd.com' always;
        add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, PATCH, DELETE, OPTIONS' always;
        add_header 'Access-Control-Allow-Headers' 'Content-Type, Authorization, X-Requested-With' always;
        add_header 'Access-Control-Allow-Credentials' 'true' always;
        add_header 'Access-Control-Max-Age' '3600' always;
        add_header 'Content-Length' '0' always;
        add_header 'Content-Type' 'text/plain' always;
        return 204;
    }

    location / {
        proxy_pass http://localhost:5000;  # Your Node.js backend port
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        # ✅ Disable buffering for large uploads
        proxy_request_buffering off;
        proxy_buffering off;
    }

    # ✅ Special handling for recording upload endpoints
    location ~ ^/api/v1/super-admin/(upload-recording|upload-recording-chunk|finalize-recording-upload) {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        
        # ✅ Increased limits for recording uploads
        client_max_body_size 100M;
        client_body_timeout 600s;  # 10 minutes for very large files
        
        proxy_connect_timeout 600s;
        proxy_send_timeout 600s;
        proxy_read_timeout 600s;
        
        # ✅ Disable buffering for streaming uploads
        proxy_request_buffering off;
        proxy_buffering off;
        
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### 2. Test Nginx Configuration

```bash
# Test configuration syntax
sudo nginx -t

# If successful, reload Nginx
sudo systemctl reload nginx

# Or restart if reload doesn't work
sudo systemctl restart nginx
```

### 3. Verify Changes

```bash
# Check Nginx status
sudo systemctl status nginx

# Check Nginx error logs if issues persist
sudo tail -f /var/log/nginx/error.log
```

## Alternative: If Using Apache

If you're using Apache instead of Nginx, add this to your `.htaccess` or VirtualHost configuration:

```apache
# Increase upload limits
LimitRequestBody 104857600  # 100MB in bytes
Timeout 300

# Enable CORS
Header always set Access-Control-Allow-Origin "https://vardmd.com"
Header always set Access-Control-Allow-Methods "GET, POST, PUT, PATCH, DELETE, OPTIONS"
Header always set Access-Control-Allow-Headers "Content-Type, Authorization, X-Requested-With"
Header always set Access-Control-Allow-Credentials "true"

# Handle preflight requests
RewriteEngine On
RewriteCond %{REQUEST_METHOD} OPTIONS
RewriteRule ^(.*)$ $1 [R=204,L]
```

## Expected Results

After applying these changes:
- ✅ CORS errors should disappear
- ✅ 413 errors should be resolved
- ✅ Recordings up to 100MB should upload successfully
- ✅ Chunked uploads should work smoothly

## Troubleshooting

### If CORS errors persist:
1. Clear browser cache
2. Check that `https://vardmd.com` matches your exact frontend domain
3. Verify Nginx is actually reloaded: `sudo systemctl status nginx`

### If 413 errors persist:
1. Check if there's a load balancer with its own limits
2. Verify Node.js backend is receiving requests: check backend logs
3. Increase `client_max_body_size` to 500M if needed

### If uploads are still slow:
1. Check network bandwidth
2. Verify DigitalOcean Spaces connectivity
3. Monitor backend CPU/memory usage during uploads

## Backend Changes Already Applied

The following changes have been made to the backend code:
- ✅ CORS preflight handlers for all upload endpoints
- ✅ Multer configured for 500MB full uploads
- ✅ Multer configured for 50MB chunk uploads
- ✅ 5-minute upload timeout on frontend
- ✅ 10-second chunk intervals (balanced size)

## Contact

If issues persist after applying these changes, check:
1. Backend logs: `pm2 logs` or check your process manager
2. Frontend console for detailed error messages
3. Network tab in browser DevTools to see exact request/response
