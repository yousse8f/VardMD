import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Camera,
  CreditCard,
  FileText,
  Clock,
  User,
  DollarSign,
  Info,
  RefreshCw,
  Eye,
  Upload
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface KYCData {
  nin: string;
  ninVerified: boolean;
  ninVerificationDate?: Date;
  livenessTestCompleted: boolean;
  livenessTestDate?: Date;
  livenessTestScore?: number;
  overallVerificationStatus: 'not-started' | 'pending' | 'in-review' | 'verified' | 'rejected';
  verificationDate?: Date;
  rejectionReason?: string;
  paymentEligible: boolean;
  documents: {
    ninSlip?: {
      uploaded: boolean;
      uploadDate?: Date;
      url?: string;
    };
    selfie?: {
      uploaded: boolean;
      uploadDate?: Date;
      url?: string;
    };
  };
}

export function ProviderKYC() {
  const [kycData, setKycData] = useState<KYCData>({
    nin: '12345678901', // Mock NIN
    ninVerified: true,
    ninVerificationDate: new Date('2025-10-15'),
    livenessTestCompleted: false,
    overallVerificationStatus: 'pending',
    paymentEligible: false,
    documents: {
      ninSlip: {
        uploaded: true,
        uploadDate: new Date('2025-10-15')
      },
      selfie: {
        uploaded: false
      }
    }
  });

  const [ninInput, setNinInput] = useState('');
  const [isVerifyingNin, setIsVerifyingNin] = useState(false);
  const [isStartingLiveness, setIsStartingLiveness] = useState(false);
  const [showLivenessModal, setShowLivenessModal] = useState(false);

  const handleVerifyNin = async () => {
    if (ninInput.length !== 11) {
      toast.error('Please enter a valid 11-digit NIN');
      return;
    }

    setIsVerifyingNin(true);
    
    // Simulate API call
    setTimeout(() => {
      setKycData({
        ...kycData,
        nin: ninInput,
        ninVerified: true,
        ninVerificationDate: new Date(),
        overallVerificationStatus: 'pending'
      });
      setIsVerifyingNin(false);
      toast.success('NIN verified successfully!');
    }, 2000);
  };

  const handleStartLivenessTest = () => {
    setIsStartingLiveness(true);
    setShowLivenessModal(true);
    
    // Simulate liveness test
    setTimeout(() => {
      setKycData({
        ...kycData,
        livenessTestCompleted: true,
        livenessTestDate: new Date(),
        livenessTestScore: 98,
        overallVerificationStatus: 'in-review'
      });
      setIsStartingLiveness(false);
      setShowLivenessModal(false);
      toast.success('Liveness test completed successfully!');
    }, 3000);
  };

  const handleUploadDocument = (docType: 'ninSlip' | 'selfie') => {
    // Simulate file upload
    toast.success(`${docType === 'ninSlip' ? 'NIN slip' : 'Selfie'} uploaded successfully`);
    setKycData({
      ...kycData,
      documents: {
        ...kycData.documents,
        [docType]: {
          uploaded: true,
          uploadDate: new Date()
        }
      }
    });
  };

  const getVerificationStatusBadge = () => {
    switch (kycData.overallVerificationStatus) {
      case 'not-started':
        return <Badge variant="secondary"><AlertTriangle className="h-3 w-3 mr-1" />Not Started</Badge>;
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case 'in-review':
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400"><RefreshCw className="h-3 w-3 mr-1" />In Review</Badge>;
      case 'verified':
        return <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400"><CheckCircle className="h-3 w-3 mr-1" />Verified</Badge>;
      case 'rejected':
        return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />Rejected</Badge>;
    }
  };

  const getCompletionPercentage = () => {
    let completed = 0;
    const total = 3;

    if (kycData.ninVerified) completed++;
    if (kycData.livenessTestCompleted) completed++;
    if (kycData.overallVerificationStatus === 'verified') completed++;

    return (completed / total) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Payment Eligibility Alert */}
      {!kycData.paymentEligible && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Payment Access Restricted</AlertTitle>
          <AlertDescription>
            You must complete KYC verification before you can receive payments from VardMD. 
            Please complete all verification steps below.
          </AlertDescription>
        </Alert>
      )}

      {/* KYC Status Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                KYC Verification Status
              </CardTitle>
              <CardDescription>
                Complete your identity verification to receive payments
              </CardDescription>
            </div>
            {getVerificationStatusBadge()}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Verification Progress</span>
              <span className="font-medium">{Math.round(getCompletionPercentage())}%</span>
            </div>
            <Progress value={getCompletionPercentage()} className="h-2" />
          </div>

          {/* Verification Checklist */}
          <div className="grid gap-4">
            {/* NIN Verification */}
            <div className="flex items-start gap-4 p-4 rounded-lg border bg-card">
              <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                kycData.ninVerified 
                  ? 'bg-green-100 dark:bg-green-950' 
                  : 'bg-muted'
              }`}>
                {kycData.ninVerified ? (
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">National Identification Number (NIN)</h4>
                  {kycData.ninVerified && (
                    <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400">
                      Verified
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  Verify your Nigerian National Identification Number
                </p>
                {kycData.ninVerified && kycData.ninVerificationDate && (
                  <p className="text-xs text-muted-foreground">
                    Verified on {kycData.ninVerificationDate.toLocaleDateString('en-NG', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                )}
              </div>
            </div>

            {/* Liveness Test */}
            <div className="flex items-start gap-4 p-4 rounded-lg border bg-card">
              <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                kycData.livenessTestCompleted 
                  ? 'bg-green-100 dark:bg-green-950' 
                  : 'bg-muted'
              }`}>
                {kycData.livenessTestCompleted ? (
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <Camera className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Liveness Test</h4>
                  {kycData.livenessTestCompleted && (
                    <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400">
                      Completed
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  Take a live photo to verify your identity
                </p>
                {kycData.livenessTestCompleted && kycData.livenessTestScore && (
                  <p className="text-xs text-muted-foreground">
                    Score: {kycData.livenessTestScore}% • Completed on {kycData.livenessTestDate?.toLocaleDateString('en-NG', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                )}
              </div>
            </div>

            {/* Payment Eligibility */}
            <div className="flex items-start gap-4 p-4 rounded-lg border bg-card">
              <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                kycData.paymentEligible 
                  ? 'bg-green-100 dark:bg-green-950' 
                  : 'bg-muted'
              }`}>
                {kycData.paymentEligible ? (
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <DollarSign className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Payment Eligibility</h4>
                  {kycData.paymentEligible ? (
                    <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400">
                      Eligible
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Not Eligible</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {kycData.paymentEligible 
                    ? 'You are eligible to receive payments from VardMD'
                    : 'Complete all verification steps to receive payments'
                  }
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* NIN Verification Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            NIN Verification
          </CardTitle>
          <CardDescription>
            Verify your National Identification Number issued by NIMC
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {kycData.ninVerified ? (
            <div className="space-y-4">
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>NIN Verified</AlertTitle>
                <AlertDescription>
                  Your NIN ({kycData.nin}) has been successfully verified.
                </AlertDescription>
              </Alert>
              
              <div className="flex items-center justify-between p-4 rounded-lg border bg-muted/50">
                <div className="space-y-1">
                  <p className="text-sm font-medium">Verified NIN</p>
                  <p className="font-mono">{kycData.nin}</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => setKycData({...kycData, ninVerified: false})}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Re-verify
                </Button>
              </div>

              {/* NIN Slip Upload */}
              <div className="space-y-2">
                <Label>NIN Slip (Optional)</Label>
                <div className="flex items-center gap-2">
                  {kycData.documents.ninSlip?.uploaded ? (
                    <div className="flex-1 p-3 rounded-lg border bg-muted/50 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-sm">NIN slip uploaded</span>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <Button variant="outline" className="w-full" onClick={() => handleUploadDocument('ninSlip')}>
                      <Upload className="h-4 w-4 mr-2" />
                      Upload NIN Slip
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>NIN Required</AlertTitle>
                <AlertDescription>
                  Enter your 11-digit National Identification Number to continue with verification.
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <Label htmlFor="nin">National Identification Number (NIN)</Label>
                <div className="flex gap-2">
                  <Input
                    id="nin"
                    placeholder="Enter 11-digit NIN"
                    maxLength={11}
                    value={ninInput}
                    onChange={(e) => setNinInput(e.target.value.replace(/\D/g, ''))}
                  />
                  <Button 
                    onClick={handleVerifyNin}
                    disabled={isVerifyingNin || ninInput.length !== 11}
                  >
                    {isVerifyingNin ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        <Shield className="h-4 w-4 mr-2" />
                        Verify NIN
                      </>
                    )}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Your NIN will be verified against NIMC database
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Liveness Test Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Liveness Test
          </CardTitle>
          <CardDescription>
            Complete facial recognition to verify your identity
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!kycData.ninVerified ? (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>NIN Verification Required</AlertTitle>
              <AlertDescription>
                Please verify your NIN before proceeding with the liveness test.
              </AlertDescription>
            </Alert>
          ) : kycData.livenessTestCompleted ? (
            <div className="space-y-4">
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Liveness Test Completed</AlertTitle>
                <AlertDescription>
                  Your facial recognition test was successfully completed with a score of {kycData.livenessTestScore}%.
                </AlertDescription>
              </Alert>

              <div className="flex items-center justify-between p-4 rounded-lg border bg-muted/50">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-8 w-8 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Identity Verified</p>
                    <p className="text-xs text-muted-foreground">
                      Completed on {kycData.livenessTestDate?.toLocaleDateString('en-NG', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400">
                      Score: {kycData.livenessTestScore}%
                    </Badge>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => setKycData({...kycData, livenessTestCompleted: false})}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retake
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Liveness Test Instructions</AlertTitle>
                <AlertDescription>
                  <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                    <li>Ensure you are in a well-lit area</li>
                    <li>Remove glasses or headwear if possible</li>
                    <li>Follow the on-screen instructions carefully</li>
                    <li>Keep your face centered in the frame</li>
                  </ul>
                </AlertDescription>
              </Alert>

              <div className="p-8 rounded-lg border-2 border-dashed border-border bg-muted/30 flex flex-col items-center justify-center text-center space-y-4">
                <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
                  <Camera className="h-12 w-12 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium mb-1">Ready to start?</h4>
                  <p className="text-sm text-muted-foreground">
                    The test will take approximately 30 seconds
                  </p>
                </div>
                <Button onClick={handleStartLivenessTest} disabled={isStartingLiveness}>
                  {isStartingLiveness ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Starting Test...
                    </>
                  ) : (
                    <>
                      <Camera className="h-4 w-4 mr-2" />
                      Start Liveness Test
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Verification Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Verification Status
          </CardTitle>
          <CardDescription>
            Current status of your KYC verification
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {kycData.overallVerificationStatus === 'verified' ? (
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Verification Complete</AlertTitle>
                <AlertDescription>
                  Your identity has been verified. You are now eligible to receive payments from VardMD.
                </AlertDescription>
              </Alert>
            ) : kycData.overallVerificationStatus === 'in-review' ? (
              <Alert>
                <RefreshCw className="h-4 w-4" />
                <AlertTitle>Under Review</AlertTitle>
                <AlertDescription>
                  Your KYC documents are being reviewed by our team. This typically takes 1-2 business days.
                </AlertDescription>
              </Alert>
            ) : kycData.overallVerificationStatus === 'rejected' ? (
              <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertTitle>Verification Rejected</AlertTitle>
                <AlertDescription>
                  {kycData.rejectionReason || 'Your verification was rejected. Please contact support for more information.'}
                </AlertDescription>
              </Alert>
            ) : (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Verification Incomplete</AlertTitle>
                <AlertDescription>
                  Complete all verification steps above to become eligible for payments.
                </AlertDescription>
              </Alert>
            )}

            <div className="grid gap-3 pt-4">
              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${
                    kycData.ninVerified ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                  <span className="text-sm">NIN Verification</span>
                </div>
                {kycData.ninVerified ? (
                  <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                ) : (
                  <XCircle className="h-4 w-4 text-gray-400" />
                )}
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${
                    kycData.livenessTestCompleted ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                  <span className="text-sm">Liveness Test</span>
                </div>
                {kycData.livenessTestCompleted ? (
                  <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                ) : (
                  <XCircle className="h-4 w-4 text-gray-400" />
                )}
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${
                    kycData.paymentEligible ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                  <span className="text-sm">Payment Eligibility</span>
                </div>
                {kycData.paymentEligible ? (
                  <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                ) : (
                  <XCircle className="h-4 w-4 text-gray-400" />
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liveness Test Modal Simulation */}
      {showLivenessModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Liveness Test in Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="h-32 w-32 mx-auto rounded-full border-4 border-primary border-dashed animate-pulse flex items-center justify-center">
                    <User className="h-16 w-16 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Analyzing your face...
                  </p>
                  <Progress value={66} className="w-48 mx-auto" />
                </div>
              </div>
              <p className="text-center text-sm text-muted-foreground">
                Please keep your face centered in the frame
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
