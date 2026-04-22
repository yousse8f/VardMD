import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import {
  Camera,
  Upload,
  X,
  CheckCircle2,
  Image as ImageIcon,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Crop
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface PhotoUploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPhotoUploaded: (photoUrl: string) => void;
  currentPhoto?: string;
  patientName?: string;
}

export function PhotoUploadModal({
  open,
  onOpenChange,
  onPhotoUploaded,
  currentPhoto,
  patientName
}: PhotoUploadModalProps) {
  const [uploadMode, setUploadMode] = useState<'select' | 'camera' | 'file'>('select');
  const [previewUrl, setPreviewUrl] = useState<string>(currentPhoto || '');
  const [isCapturing, setIsCapturing] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = async () => {
    try {
      setIsCapturing(true);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 }
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      
      setCameraStream(stream);
      setUploadMode('camera');
      toast.success("Camera activated successfully");
    } catch (error) {
      console.error("Camera error:", error);
      toast.error("Could not access camera. Please check permissions.");
      setIsCapturing(false);
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setIsCapturing(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      if (context) {
        // Set canvas dimensions to match video
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        // Draw the video frame to the canvas
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Convert to blob and create URL
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setPreviewUrl(url);
            stopCamera();
            toast.success("Photo captured successfully!");
          }
        }, 'image/jpeg', 0.95);
      }
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error("Please select a valid image file");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        return;
      }

      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setUploadMode('file');
      toast.success("Photo uploaded successfully!");
    }
  };

  const handleSave = () => {
    if (previewUrl) {
      onPhotoUploaded(previewUrl);
      toast.success(
        <div>
          <p className="font-medium">Patient photo updated!</p>
          <p className="text-sm text-muted-foreground">Photo saved successfully</p>
        </div>
      );
      handleClose();
    } else {
      toast.error("Please capture or upload a photo first");
    }
  };

  const handleClose = () => {
    stopCamera();
    setUploadMode('select');
    setPreviewUrl(currentPhoto || '');
    onOpenChange(false);
  };

  const handleRetake = () => {
    setPreviewUrl('');
    if (uploadMode === 'camera') {
      startCamera();
    } else {
      setUploadMode('select');
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-primary" />
            Upload Patient Photo
          </DialogTitle>
          <DialogDescription>
            {patientName ? `Upload photo for ${patientName}` : 'Capture or upload a patient photo for identification'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Mode Selection */}
          {uploadMode === 'select' && !previewUrl && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="border-2 border-dashed border-primary/30 rounded-lg p-8 hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group"
                onClick={startCamera}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                    <Camera className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Use Camera</h3>
                    <p className="text-sm text-muted-foreground">
                      Capture photo using your device camera
                    </p>
                  </div>
                  <Button className="w-full">
                    <Camera className="h-4 w-4 mr-2" />
                    Open Camera
                  </Button>
                </div>
              </div>

              <div
                className="border-2 border-dashed border-secondary/30 rounded-lg p-8 hover:border-secondary hover:bg-secondary/5 transition-all cursor-pointer group"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-16 w-16 rounded-full bg-secondary/10 group-hover:bg-secondary/20 flex items-center justify-center transition-colors">
                    <Upload className="h-8 w-8 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Upload File</h3>
                    <p className="text-sm text-muted-foreground">
                      Choose an existing photo from your device
                    </p>
                  </div>
                  <Button variant="secondary" className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Browse Files
                  </Button>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          )}

          {/* Camera Capture View */}
          {uploadMode === 'camera' && isCapturing && !previewUrl && (
            <div className="space-y-4">
              <div className="relative bg-black rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-auto"
                  style={{ maxHeight: '400px' }}
                />
                <canvas ref={canvasRef} className="hidden" />
                
                {/* Camera Overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-0 border-4 border-primary/20 rounded-lg" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-64 h-80 border-2 border-primary/40 rounded-lg" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <Button variant="outline" onClick={stopCamera}>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button onClick={capturePhoto} size="lg" className="px-8">
                  <Camera className="h-5 w-5 mr-2" />
                  Capture Photo
                </Button>
              </div>

              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span>Camera is active</span>
              </div>
            </div>
          )}

          {/* Preview and Edit View */}
          {previewUrl && (
            <div className="space-y-4">
              <div className="relative bg-muted/30 rounded-lg overflow-hidden">
                <img
                  src={previewUrl}
                  alt="Patient photo preview"
                  className="w-full h-auto object-contain"
                  style={{ maxHeight: '400px' }}
                />
                
                {/* Success Badge */}
                <div className="absolute top-4 right-4">
                  <Badge variant="default" className="bg-success">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Ready to Save
                  </Badge>
                </div>
              </div>

              {/* Photo Info */}
              <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/20">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <ImageIcon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Photo Preview</p>
                    <p className="text-xs text-muted-foreground">
                      {uploadMode === 'camera' ? 'Captured from camera' : 'Uploaded from device'}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={handleRetake}>
                  <RotateCw className="h-4 w-4 mr-2" />
                  Retake
                </Button>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button variant="outline" onClick={handleClose} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleSave} className="flex-1">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Save Photo
                </Button>
              </div>
            </div>
          )}

          {/* Current Photo Display (if exists and no preview) */}
          {currentPhoto && !previewUrl && uploadMode === 'select' && (
            <div className="border-t pt-4">
              <Label className="text-sm text-muted-foreground mb-2 block">Current Photo:</Label>
              <div className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
                <img
                  src={currentPhoto}
                  alt="Current patient photo"
                  className="h-16 w-16 rounded-full object-cover border-2 border-primary/20"
                />
                <div className="flex-1">
                  <p className="font-medium text-sm">Existing patient photo</p>
                  <p className="text-xs text-muted-foreground">
                    Upload a new photo to replace this image
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Guidelines */}
          {uploadMode === 'select' && !previewUrl && (
            <div className="bg-info/10 border border-info/20 rounded-lg p-4">
              <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-info" />
                Photo Guidelines
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Use a clear, front-facing photo with good lighting</li>
                <li>• Ensure the patient's face is clearly visible</li>
                <li>• Avoid photos with sunglasses or face coverings</li>
                <li>• Maximum file size: 5MB</li>
                <li>• Supported formats: JPG, PNG, WEBP</li>
              </ul>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
