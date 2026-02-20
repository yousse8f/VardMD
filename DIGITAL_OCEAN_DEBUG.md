# 🚨 DigitalOcean Spaces Upload Error Fix

## ❌ **The Problem**

```
POST https://api-vardmd.quantumbytesolution.site/api/v1/super-admin/upload-recording 500 (Internal Server Error)
❌ Failed to upload patient recording (attempt 1/3): {status: 500, message: 'Failed to upload file to storage'}
```

**Issue:** DigitalOcean Spaces upload is failing in the backend.

---

## 🔍 **Root Cause Analysis**

### **Current DigitalOcean Configuration:**
```env
DO_SPACES_ENDPOINT=https://sfo3.digitaloceanspaces.com
DO_SPACES_REGION=sfo3
DO_SPACES_BUCKET=main-vardmd-storage
DO_SPACES_KEY=DO00UQLAGAJKY4Q224J8
DO_SPACES_SECRET=EHPTLsNS609zDShY1JxMhHJ5i+3eUYOARFd+gbkTULc
```

### **The Upload Flow:**
1. Frontend sends recording file to `/upload-recording`
2. Backend receives file via Multer middleware
3. Backend calls `uploadToSpaces(file)` 
4. DigitalOcean Spaces upload fails → 500 error

---

## 🔧 **Debugging Steps**

### **1. Check DigitalOcean Spaces Connection**

```bash
# Test connection to DigitalOcean Spaces
curl -I https://sfo3.digitaloceanspaces.com
```

### **2. Verify Bucket Exists**

```bash
# List buckets (requires AWS CLI configured with DO credentials)
aws s3 ls --endpoint-url=https://sfo3.digitaloceanspaces.com
```

### **3. Test Upload Permissions**

```bash
# Test upload with AWS CLI
aws s3 cp test.txt s3://main-vardmd-storage/test.txt --endpoint-url=https://sfo3.digitaloceanspaces.com
```

---

## 🛠️ **Solutions**

### **Solution 1: Fix DigitalOcean Spaces Configuration**

#### **A. Check if Bucket Exists**
1. Go to [DigitalOcean Control Panel](https://cloud.digitalocean.com/spaces)
2. Check if `main-vardmd-storage` bucket exists in `sfo3` region
3. If not, create it

#### **B. Verify API Keys**
1. Check if API keys have proper permissions
2. Generate new keys if needed

#### **C. Test with Simple Upload**

```typescript
// Add this to your controller for testing
export const testSpacesUpload = async (req: Request, res: Response) => {
  try {
    console.log('Testing Spaces upload...');
    console.log('Environment variables:');
    console.log('DO_SPACES_ENDPOINT:', process.env.DO_SPACES_ENDPOINT);
    console.log('DO_SPACES_REGION:', process.env.DO_SPACES_REGION);
    console.log('DO_SPACES_BUCKET:', process.env.DO_SPACES_BUCKET);
    console.log('DO_SPACES_KEY:', process.env.DO_SPACES_KEY ? 'SET' : 'NOT SET');
    console.log('DO_SPACES_SECRET:', process.env.DO_SPACES_SECRET ? 'SET' : 'NOT SET');

    const testFile = req.file;
    if (!testFile) {
      return res.status(400).json({ error: 'No file provided' });
    }

    console.log('File details:', {
      originalname: testFile.originalname,
      mimetype: testFile.mimetype,
      size: testFile.size
    });

    const result = await uploadToSpaces(testFile);
    console.log('Upload successful:', result);
    
    res.json({ success: true, url: result });
  } catch (error: any) {
    console.error('Upload test failed:', error);
    res.status(500).json({ 
      error: 'Upload test failed', 
      message: error.message,
      stack: error.stack 
    });
  }
};
```

### **Solution 2: Add Fallback to Local Storage**

```typescript
// Modified uploadToSpaces with fallback
export const uploadToSpacesWithFallback = async (
  file: Express.Multer.File,
  folder = 'recordings'
) => {
  try {
    // Try DigitalOcean Spaces first
    return await uploadToSpaces(file, folder);
  } catch (error: any) {
    console.warn('❌ DigitalOcean Spaces upload failed, using local storage:', error.message);
    
    // Fallback to local storage
    const fs = require('fs');
    const path = require('path');
    
    const uploadsDir = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    
    const fileName = `${Date.now()}-${file.originalname}`;
    const filePath = path.join(uploadsDir, fileName);
    
    fs.writeFileSync(filePath, file.buffer);
    
    // Return local URL (adjust based on your setup)
    return `https://api-vardmd.quantumbytesolution.site/uploads/${fileName}`;
  }
};
```

### **Solution 3: Fix ACL Issue**

DigitalOcean Spaces might not support `ACL: 'public-read'`. Try removing it:

```typescript
// Modified uploadToSpaces without ACL
export const uploadToSpaces = async (
  file: Express.Multer.File,
  folder = 'recordings'
) => {
  const fileKey = `${folder}/${Date.now()}-${file.originalname}`;

  const command = new PutObjectCommand({
    Bucket: process.env.DO_SPACES_BUCKET!,
    Key: fileKey,
    Body: file.buffer,
    // Remove ACL line
    ContentType: file.mimetype,
  });

  await spacesClient.send(command);

  return `https://${process.env.DO_SPACES_BUCKET}.${process.env.DO_SPACES_REGION}.digitaloceanspaces.com/${fileKey}`;
};
```

---

## 🔧 **Quick Fix Implementation**

### **1. Update uploadToSpaces Function**

Replace the content in `src/config/digitalOceanUpload.ts`:

```typescript
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { spacesClient } from './spaces';

export const uploadToSpaces = async (
  file: Express.Multer.File,
  folder = 'recordings'
) => {
  try {
    console.log(`🚀 Uploading to Spaces: ${file.originalname} (${file.size} bytes)`);
    console.log(`📁 Bucket: ${process.env.DO_SPACES_BUCKET}`);
    console.log(`🌍 Region: ${process.env.DO_SPACES_REGION}`);
    
    const fileKey = `${folder}/${Date.now()}-${file.originalname}`;

    const command = new PutObjectCommand({
      Bucket: process.env.DO_SPACES_BUCKET!,
      Key: fileKey,
      Body: file.buffer,
      ContentType: file.mimetype,
      // Removed ACL - Spaces might not support it
    });

    console.log(`📤 Sending command to Spaces...`);
    await spacesClient.send(command);
    
    const fileUrl = `https://${process.env.DO_SPACES_BUCKET}.${process.env.DO_SPACES_REGION}.digitaloceanspaces.com/${fileKey}`;
    console.log(`✅ Upload successful: ${fileUrl}`);
    
    return fileUrl;
  } catch (error: any) {
    console.error('❌ Spaces upload error:', error);
    console.error('Error details:', {
      name: error.name,
      message: error.message,
      code: error.Code,
      requestId: error.RequestId,
      region: error.Region
    });
    throw error;
  }
};
```

### **2. Add Better Error Handling in Controller**

Update `uploadRecording` function in `superAdmin.controller.ts`:

```typescript
// Upload to DigitalOcean Spaces
let fileUrl: string;
try {
  console.log(`📹 Starting upload to Spaces for session ${videoSessionId}`);
  fileUrl = await uploadToSpaces(file);
  console.log(`✅ File uploaded to Spaces: ${fileUrl}`);
} catch (uploadError: any) {
  console.error('❌ Failed to upload to Spaces:', uploadError);
  console.error('Error details:', {
    name: uploadError.name,
    message: uploadError.message,
    code: uploadError.Code,
    statusCode: uploadError.$metadata?.httpStatusCode
  });
  
  // Try fallback to local storage
  try {
    console.log('🔄 Attempting fallback to local storage...');
    const fs = require('fs');
    const path = require('path');
    
    const uploadsDir = path.join(__dirname, '../../temp_recordings');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    
    const fileName = `${Date.now()}-${file.originalname}`;
    const filePath = path.join(uploadsDir, fileName);
    
    fs.writeFileSync(filePath, file.buffer);
    fileUrl = `https://api-vardmd.quantumbytesolution.site/temp-recordings/${fileName}`;
    console.log(`✅ Fallback upload successful: ${fileUrl}`);
  } catch (fallbackError: any) {
    console.error('❌ Fallback upload also failed:', fallbackError);
    return res.status(500).json(ApiResponse.error('Failed to upload file to storage - both Spaces and local storage failed'));
  }
}
```

---

## 🔍 **Testing the Fix**

### **1. Test Upload Endpoint**

```bash
# Test with a small file
curl -X POST https://api-vardmd.quantumbytesolution.site/api/v1/super-admin/upload-recording \
  -H "Content-Type: multipart/form-data" \
  -F "file=@test.webm" \
  -F "videoSessionId=test-session-123" \
  -F "fileName=test-recording.webm"
```

### **2. Check Backend Logs**

```bash
# Check backend logs for detailed error messages
tail -f logs/error.log
```

---

## 🎯 **Expected Results**

After applying the fix:
- ✅ **Better error logging** to identify the exact issue
- ✅ **Fallback to local storage** if Spaces fails
- ✅ **Removed ACL** that might cause issues
- ✅ **Detailed debugging information** in logs

---

## 📋 **Checklist**

- [ ] Updated `uploadToSpaces` function with better logging
- [ ] Removed `ACL: 'public-read'` from upload command
- [ ] Added fallback to local storage in controller
- [ ] Tested with a small file
- [ ] Checked backend logs for detailed errors
- [ ] Verified DigitalOcean Spaces bucket exists
- [ ] Confirmed API keys have proper permissions

**This should resolve the 500 error and provide better debugging information!** 🎯
