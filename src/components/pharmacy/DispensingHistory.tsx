import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  Search,
  Calendar,
  User,
  FileText,
  Download,
  Eye,
  Filter
} from "lucide-react";

interface DispensingRecord {
  id: string;
  receiptNumber: string;
  prescriptionId: string;
  rxNumber: string;
  patientName: string;
  patientMrn: string;
  providerName: string;
  dispensedDate: string;
  dispensedBy: string;
  items: {
    drugName: string;
    quantity: number;
    instructions: string;
  }[];
  paymentMethod: string;
  totalCost: number;
  insuranceCoverage?: number;
}

export function DispensingHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('all');

  const dispensingRecords: DispensingRecord[] = [
    {
      id: "DISP-001",
      receiptNumber: "RCP-2024-1234",
      prescriptionId: "RX-001",
      rxNumber: "RX-2024-5678",
      patientName: "Adebayo Ogundimu",
      patientMrn: "MRN-001234",
      providerName: "Dr. Fatima Hassan",
      dispensedDate: "2024-10-23 10:30",
      dispensedBy: "Chinedu Okafor",
      items: [
        {
          drugName: "Amoxicillin 250mg Capsules",
          quantity: 15,
          instructions: "Take 1 capsule 3 times daily for 5 days"
        },
        {
          drugName: "Paracetamol 500mg Tablets",
          quantity: 10,
          instructions: "Take 1-2 tablets when needed for pain"
        }
      ],
      paymentMethod: "Insurance",
      totalCost: 1875,
      insuranceCoverage: 1500
    },
    {
      id: "DISP-002",
      receiptNumber: "RCP-2024-1235",
      prescriptionId: "RX-002",
      rxNumber: "RX-2024-5679",
      patientName: "Ngozi Eze",
      patientMrn: "MRN-001235",
      providerName: "Dr. Chukwudi Nnoli",
      dispensedDate: "2024-10-23 11:15",
      dispensedBy: "Chinedu Okafor",
      items: [
        {
          drugName: "Ibuprofen 400mg Tablets",
          quantity: 20,
          instructions: "Take 1 tablet 3 times daily after meals"
        }
      ],
      paymentMethod: "Cash",
      totalCost: 1200
    }
  ];

  const filteredRecords = dispensingRecords.filter(record =>
    record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.rxNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.patientMrn.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Dispensing History</h2>
          <p className="text-sm text-muted-foreground">EMR prescription dispensing records and history</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-blue">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
            <FileText className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs mt-1">Prescriptions dispensed</p>
          </CardContent>
        </Card>

        <Card className="card-green">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">256</div>
            <p className="text-xs mt-1">Total dispensed</p>
          </CardContent>
        </Card>

        <Card className="card-purple">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Time</CardTitle>
            <User className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8 min</div>
            <p className="text-xs mt-1">Per prescription</p>
          </CardContent>
        </Card>

        <Card className="card-orange">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Insurance</CardTitle>
            <FileText className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">68%</div>
            <p className="text-xs mt-1">Coverage rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Dispensing Records</CardTitle>
          <CardDescription>Search and filter prescription dispensing history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by patient name, MRN, or Rx number..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>

          {/* Records List */}
          <div className="space-y-4">
            {filteredRecords.map((record) => (
              <Card key={record.id} className="hover:bg-muted/50 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-3">
                        <p className="font-semibold">{record.receiptNumber}</p>
                        <Badge variant="outline">{record.rxNumber}</Badge>
                        <Badge variant={record.paymentMethod === 'Insurance' ? 'default' : 'secondary'}>
                          {record.paymentMethod}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Patient</p>
                          <p className="font-medium">{record.patientName}</p>
                          <p className="text-xs text-muted-foreground">{record.patientMrn}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Provider</p>
                          <p className="font-medium">{record.providerName}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Dispensed</p>
                          <p className="font-medium">{new Date(record.dispensedDate).toLocaleString('en-NG')}</p>
                          <p className="text-xs text-muted-foreground">By {record.dispensedBy}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Total Cost</p>
                          <p className="font-bold">₦{record.totalCost.toLocaleString('en-NG')}</p>
                          {record.insuranceCoverage && (
                            <p className="text-xs text-green-600">
                              Insurance: ₦{record.insuranceCoverage.toLocaleString('en-NG')}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="bg-muted/30 rounded-lg p-3">
                        <p className="text-xs font-medium mb-2">Dispensed Items:</p>
                        <div className="space-y-1">
                          {record.items.map((item, index) => (
                            <div key={index} className="text-xs">
                              <span className="font-medium">{item.drugName}</span> - Qty: {item.quantity}
                              <p className="text-muted-foreground italic">{item.instructions}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button variant="ghost" size="sm" className="ml-4">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
