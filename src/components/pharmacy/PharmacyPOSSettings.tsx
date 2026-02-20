import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Separator } from "../ui/separator";
import { 
  Printer,
  Barcode,
  Tag,
  Settings,
  Save,
  TestTube2,
  AlertCircle,
  CheckCircle2,
  Receipt
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function PharmacyPOSSettings() {
  const [thermalPrinterEnabled, setThermalPrinterEnabled] = useState(true);
  const [barcodePrinterEnabled, setBarcodePrinterEnabled] = useState(true);
  const [labelPrinterEnabled, setLabelPrinterEnabled] = useState(true);
  const [autoReceiptPrint, setAutoReceiptPrint] = useState(true);
  const [taxEnabled, setTaxEnabled] = useState(true);

  const testThermalPrinter = () => {
    toast.info('🖨️ Testing thermal receipt printer...');
    setTimeout(() => {
      toast.success('✅ Thermal printer test successful! Receipt printed.');
    }, 2000);
  };

  const testBarcodePrinter = () => {
    toast.info('🖨️ Testing barcode printer...');
    setTimeout(() => {
      toast.success('✅ Barcode printer test successful! Label printed.');
    }, 2000);
  };

  const testLabelPrinter = () => {
    toast.info('🏷️ Testing drug label printer...');
    setTimeout(() => {
      toast.success('✅ Label printer test successful! Drug label printed.');
    }, 2000);
  };

  const saveSettings = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">POS & System Settings</h2>
          <p className="text-sm text-muted-foreground">Configure POS hardware, printers, and system preferences</p>
        </div>
        <Button onClick={saveSettings}>
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="printers" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="printers">Printers</TabsTrigger>
          <TabsTrigger value="pos">POS Settings</TabsTrigger>
          <TabsTrigger value="receipts">Receipts</TabsTrigger>
          <TabsTrigger value="general">General</TabsTrigger>
        </TabsList>

        <TabsContent value="printers" className="space-y-4">
          {/* Thermal Receipt Printer */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <Receipt className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <CardTitle>Thermal Receipt Printer</CardTitle>
                    <CardDescription>Configure thermal printer for sales receipts</CardDescription>
                  </div>
                </div>
                <Switch checked={thermalPrinterEnabled} onCheckedChange={setThermalPrinterEnabled} />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="thermal-port">Printer Port</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select port" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usb">USB001</SelectItem>
                      <SelectItem value="com1">COM1</SelectItem>
                      <SelectItem value="network">Network Printer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="thermal-model">Printer Model</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="epson-tm-t88">Epson TM-T88</SelectItem>
                      <SelectItem value="star-tsp100">Star TSP100</SelectItem>
                      <SelectItem value="xprinter-80">XPrinter 80mm</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="paper-width">Paper Width</Label>
                  <Select defaultValue="80mm">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="58mm">58mm</SelectItem>
                      <SelectItem value="80mm">80mm</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="print-speed">Print Speed</Label>
                  <Select defaultValue="normal">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="slow">Slow</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="fast">Fast</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="auto-cut" defaultChecked />
                <Label htmlFor="auto-cut">Auto-cut after print</Label>
              </div>
              <Button variant="outline" onClick={testThermalPrinter} disabled={!thermalPrinterEnabled}>
                <TestTube2 className="mr-2 h-4 w-4" />
                Test Thermal Printer
              </Button>
            </CardContent>
          </Card>

          {/* Barcode Printer */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <Barcode className="h-5 w-5 text-purple-500" />
                  </div>
                  <div>
                    <CardTitle>Barcode Label Printer</CardTitle>
                    <CardDescription>Configure barcode printer for product labels</CardDescription>
                  </div>
                </div>
                <Switch checked={barcodePrinterEnabled} onCheckedChange={setBarcodePrinterEnabled} />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="barcode-port">Printer Port</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select port" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usb2">USB002</SelectItem>
                      <SelectItem value="com2">COM2</SelectItem>
                      <SelectItem value="network">Network Printer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="barcode-model">Printer Model</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="zebra-zd410">Zebra ZD410</SelectItem>
                      <SelectItem value="brother-ql800">Brother QL-800</SelectItem>
                      <SelectItem value="dymo-4xl">DYMO 4XL</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="barcode-format">Barcode Format</Label>
                  <Select defaultValue="code128">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="code128">Code 128</SelectItem>
                      <SelectItem value="ean13">EAN-13</SelectItem>
                      <SelectItem value="qr">QR Code</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="label-size">Label Size</Label>
                  <Select defaultValue="50x30">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="50x30">50mm x 30mm</SelectItem>
                      <SelectItem value="60x40">60mm x 40mm</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="include-price" defaultChecked />
                <Label htmlFor="include-price">Include price on barcode label</Label>
              </div>
              <Button variant="outline" onClick={testBarcodePrinter} disabled={!barcodePrinterEnabled}>
                <TestTube2 className="mr-2 h-4 w-4" />
                Test Barcode Printer
              </Button>
            </CardContent>
          </Card>

          {/* Drug Label Printer */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <Tag className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <CardTitle>Drug Label Printer</CardTitle>
                    <CardDescription>Configure printer for prescription drug labels</CardDescription>
                  </div>
                </div>
                <Switch checked={labelPrinterEnabled} onCheckedChange={setLabelPrinterEnabled} />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="label-port">Printer Port</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select port" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usb3">USB003</SelectItem>
                      <SelectItem value="com3">COM3</SelectItem>
                      <SelectItem value="network">Network Printer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="label-printer-model">Printer Model</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="zebra-gk420d">Zebra GK420d</SelectItem>
                      <SelectItem value="dymo-labelwriter">DYMO LabelWriter</SelectItem>
                      <SelectItem value="brother-pt">Brother P-touch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="label-template">Label Template</Label>
                  <Select defaultValue="standard">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard</SelectItem>
                      <SelectItem value="detailed">Detailed</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="font-size">Font Size</Label>
                  <Select defaultValue="medium">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch id="show-patient" defaultChecked />
                  <Label htmlFor="show-patient">Show patient name</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="show-dosage" defaultChecked />
                  <Label htmlFor="show-dosage">Show dosage instructions</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="show-warnings" defaultChecked />
                  <Label htmlFor="show-warnings">Show warnings</Label>
                </div>
              </div>
              <Button variant="outline" onClick={testLabelPrinter} disabled={!labelPrinterEnabled}>
                <TestTube2 className="mr-2 h-4 w-4" />
                Test Drug Label Printer
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Point of Sale Configuration</CardTitle>
              <CardDescription>Configure POS behavior and preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-receipt">Auto-print receipts</Label>
                    <p className="text-sm text-muted-foreground">Automatically print receipt after each sale</p>
                  </div>
                  <Switch id="auto-receipt" checked={autoReceiptPrint} onCheckedChange={setAutoReceiptPrint} />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="tax-enabled">Enable VAT/Tax</Label>
                    <p className="text-sm text-muted-foreground">Apply tax to sales transactions</p>
                  </div>
                  <Switch id="tax-enabled" checked={taxEnabled} onCheckedChange={setTaxEnabled} />
                </div>
                {taxEnabled && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="tax-rate">Tax Rate (%)</Label>
                      <Input id="tax-rate" type="number" defaultValue="5" />
                    </div>
                    <div>
                      <Label htmlFor="tax-number">Tax ID Number</Label>
                      <Input id="tax-number" placeholder="e.g., TIN-123456789" />
                    </div>
                  </div>
                )}
                <Separator />
                <div>
                  <Label htmlFor="currency">Default Currency</Label>
                  <Select defaultValue="ngn">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ngn">Nigerian Naira (₦)</SelectItem>
                      <SelectItem value="usd">US Dollar ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="receipt-footer">Receipt Footer Message</Label>
                  <Input id="receipt-footer" placeholder="Thank you for your patronage" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
              <CardDescription>Configure accepted payment methods</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2">
                <Switch id="cash" defaultChecked />
                <Label htmlFor="cash">Cash</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="card" defaultChecked />
                <Label htmlFor="card">Card (POS Terminal)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="transfer" defaultChecked />
                <Label htmlFor="transfer">Bank Transfer</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="mobile" defaultChecked />
                <Label htmlFor="mobile">Mobile Money</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="insurance" defaultChecked />
                <Label htmlFor="insurance">Insurance/HMO</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="receipts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Receipt Customization</CardTitle>
              <CardDescription>Customize receipt header and footer information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="pharmacy-name">Pharmacy Name</Label>
                <Input id="pharmacy-name" defaultValue="MedPlus Pharmacy" />
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Input id="address" defaultValue="Victoria Island, Lagos" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" defaultValue="0801 234 5678" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="info@medplus.ng" />
                </div>
              </div>
              <Separator />
              <div>
                <Label htmlFor="header-message">Header Message</Label>
                <Input id="header-message" placeholder="Welcome to MedPlus Pharmacy" />
              </div>
              <div>
                <Label htmlFor="footer-message">Footer Message</Label>
                <Input id="footer-message" placeholder="Thank you for your patronage!" />
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="show-logo" defaultChecked />
                <Label htmlFor="show-logo">Show logo on receipt</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="show-qr" />
                <Label htmlFor="show-qr">Include QR code for digital receipt</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>System-wide pharmacy settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="pharmacy-license">Pharmacy License Number</Label>
                <Input id="pharmacy-license" placeholder="PCN-XXXX-XXXX" />
              </div>
              <div>
                <Label htmlFor="pharmacist-in-charge">Pharmacist-in-Charge</Label>
                <Input id="pharmacist-in-charge" placeholder="Superintendent Pharmacist name" />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="low-stock-alerts">Low Stock Alerts</Label>
                  <p className="text-sm text-muted-foreground">Send notifications when stock is low</p>
                </div>
                <Switch id="low-stock-alerts" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="expiry-alerts">Expiry Alerts</Label>
                  <p className="text-sm text-muted-foreground">Notify when drugs are expiring soon</p>
                </div>
                <Switch id="expiry-alerts" defaultChecked />
              </div>
              <div>
                <Label htmlFor="expiry-threshold">Expiry Alert Threshold (days)</Label>
                <Input id="expiry-threshold" type="number" defaultValue="90" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
