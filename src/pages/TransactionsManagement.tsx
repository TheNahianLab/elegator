import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  Clock,
  DollarSign,
  TrendingUp,
  AlertTriangle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Transaction {
  id: string;
  userId: string;
  username: string;
  type: "DEPOSIT" | "WITHDRAW" | "BET_WIN" | "BET_LOSS" | "REFUND";
  amount: number;
  status: "PENDING" | "APPROVED" | "REJECTED" | "PROCESSING";
  method: string;
  description: string;
  createdAt: string;
  processedAt?: string;
  adminNotes?: string;
}

const mockTransactions: Transaction[] = [
  {
    id: "TXN-001",
    userId: "1",
    username: "CrashMaster",
    type: "DEPOSIT",
    amount: 1000,
    status: "PENDING",
    method: "bKash",
    description: "Deposit via bKash Mobile Banking",
    createdAt: "2024-03-10T10:30:00Z",
  },
  {
    id: "TXN-002", 
    userId: "2",
    username: "LudoKing123",
    type: "WITHDRAW",
    amount: 500,
    status: "APPROVED",
    method: "Nagad",
    description: "Withdrawal to Nagad account",
    createdAt: "2024-03-10T09:15:00Z",
    processedAt: "2024-03-10T09:45:00Z",
  },
  {
    id: "TXN-003",
    userId: "1", 
    username: "CrashMaster",
    type: "BET_WIN",
    amount: 150,
    status: "APPROVED",
    method: "Game",
    description: "Crash game win - 2.5x multiplier",
    createdAt: "2024-03-10T08:20:00Z",
    processedAt: "2024-03-10T08:20:00Z",
  },
  {
    id: "TXN-004",
    userId: "3",
    username: "BettingPro",
    type: "WITHDRAW", 
    amount: 2000,
    status: "REJECTED",
    method: "Rocket",
    description: "Withdrawal request",
    createdAt: "2024-03-10T07:00:00Z",
    processedAt: "2024-03-10T08:30:00Z",
    adminNotes: "Insufficient verification documents"
  },
  {
    id: "TXN-005",
    userId: "4",
    username: "NewPlayer",
    type: "DEPOSIT",
    amount: 100,
    status: "PROCESSING",
    method: "bKash", 
    description: "First-time deposit",
    createdAt: "2024-03-10T06:45:00Z",
  }
];

export default function TransactionsManagement() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [filterType, setFilterType] = useState<"all" | Transaction["type"]>("all");
  const [filterStatus, setFilterStatus] = useState<"all" | Transaction["status"]>("all");
  const { toast } = useToast();

  const filteredTransactions = transactions.filter(txn => {
    const matchesSearch = txn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         txn.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         txn.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || txn.type === filterType;
    const matchesStatus = filterStatus === "all" || txn.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleStatusChange = (txnId: string, newStatus: Transaction["status"], notes?: string) => {
    setTransactions(prev => prev.map(txn => 
      txn.id === txnId ? { 
        ...txn, 
        status: newStatus, 
        processedAt: new Date().toISOString(),
        adminNotes: notes || txn.adminNotes
      } : txn
    ));
    
    const statusMessages = {
      PENDING: "Transaction is now pending review",
      APPROVED: "Transaction has been approved",
      REJECTED: "Transaction has been rejected",
      PROCESSING: "Transaction is being processed"
    };
    
    toast({
      title: "Transaction Updated",
      description: statusMessages[newStatus],
    });

    setSelectedTransaction(null);
  };

  const getStatusColor = (status: Transaction["status"]) => {
    switch (status) {
      case "APPROVED": return "bg-betting-green text-white";
      case "REJECTED": return "bg-betting-red text-white";
      case "PROCESSING": return "bg-betting-primary text-white";
      case "PENDING": return "bg-yellow-500 text-white";
    }
  };

  const getStatusIcon = (status: Transaction["status"]) => {
    switch (status) {
      case "APPROVED": return <CheckCircle className="w-4 h-4" />;
      case "REJECTED": return <XCircle className="w-4 h-4" />;
      case "PROCESSING": return <TrendingUp className="w-4 h-4" />;
      case "PENDING": return <Clock className="w-4 h-4" />;
    }
  };

  const getTypeIcon = (type: Transaction["type"]) => {
    switch (type) {
      case "DEPOSIT": return <ArrowDownCircle className="w-5 h-5 text-betting-green" />;
      case "WITHDRAW": return <ArrowUpCircle className="w-5 h-5 text-betting-red" />;
      default: return <DollarSign className="w-5 h-5 text-betting-primary" />;
    }
  };

  const pendingCount = transactions.filter(t => t.status === "PENDING").length;
  const totalVolume = transactions.reduce((sum, t) => sum + t.amount, 0);
  const depositVolume = transactions.filter(t => t.type === "DEPOSIT" && t.status === "APPROVED").reduce((sum, t) => sum + t.amount, 0);
  const withdrawVolume = transactions.filter(t => t.type === "WITHDRAW" && t.status === "APPROVED").reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-betting-primary to-betting-secondary bg-clip-text text-transparent">
            Transactions Management
          </h1>
          <p className="text-muted-foreground mt-2">
            Monitor and manage all platform transactions
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          {pendingCount > 0 && (
            <Badge className="bg-yellow-500 text-white px-3 py-1">
              {pendingCount} Pending
            </Badge>
          )}
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Reviews</p>
                <p className="text-2xl font-bold text-yellow-500">{pendingCount}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Volume</p>
                <p className="text-2xl font-bold">৳{totalVolume.toLocaleString()}</p>
              </div>
              <DollarSign className="w-8 h-8 text-betting-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Deposits</p>
                <p className="text-2xl font-bold text-betting-green">৳{depositVolume.toLocaleString()}</p>
              </div>
              <ArrowDownCircle className="w-8 h-8 text-betting-green" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Withdrawals</p>
                <p className="text-2xl font-bold text-betting-red">৳{withdrawVolume.toLocaleString()}</p>
              </div>
              <ArrowUpCircle className="w-8 h-8 text-betting-red" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transactions List */}
        <div className="lg:col-span-2">
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>All Transactions</CardTitle>
                  <CardDescription>Review and manage financial transactions</CardDescription>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
              </div>

              {/* Filters */}
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="grid w-full grid-cols-6">
                  <TabsTrigger value="all" onClick={() => {setFilterType("all"); setFilterStatus("all")}}>All</TabsTrigger>
                  <TabsTrigger value="pending" onClick={() => setFilterStatus("PENDING")}>Pending</TabsTrigger>
                  <TabsTrigger value="deposits" onClick={() => {setFilterType("DEPOSIT"); setFilterStatus("all")}}>Deposits</TabsTrigger>
                  <TabsTrigger value="withdrawals" onClick={() => {setFilterType("WITHDRAW"); setFilterStatus("all")}}>Withdrawals</TabsTrigger>
                  <TabsTrigger value="bets" onClick={() => {setFilterType("BET_WIN"); setFilterStatus("all")}}>Bets</TabsTrigger>
                  <TabsTrigger value="approved" onClick={() => setFilterStatus("APPROVED")}>Approved</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all hover-lift ${
                      selectedTransaction?.id === transaction.id ? 'border-primary bg-primary/5' : 'border-border hover:border-accent'
                    }`}
                    onClick={() => setSelectedTransaction(transaction)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getTypeIcon(transaction.type)}
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{transaction.id}</h3>
                            <Badge variant="outline" className="text-xs">
                              {transaction.type.replace('_', ' ')}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {transaction.username} • {transaction.method}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(transaction.createdAt).toLocaleDateString()} at {new Date(transaction.createdAt).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${transaction.amount > 0 ? 'text-betting-green' : 'text-betting-red'}`}>
                          ৳{Math.abs(transaction.amount).toLocaleString()}
                        </p>
                        <Badge className={`text-xs ${getStatusColor(transaction.status)}`}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(transaction.status)}
                            {transaction.status}
                          </span>
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Transaction Details */}
        <div className="lg:col-span-1">
          {selectedTransaction ? (
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  {getTypeIcon(selectedTransaction.type)}
                  <div>
                    <CardTitle className="text-lg">{selectedTransaction.id}</CardTitle>
                    <CardDescription>{selectedTransaction.type.replace('_', ' ')}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Transaction Details */}
                <div className="space-y-3">
                  <h4 className="font-medium">Transaction Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">User:</span>
                      <span>{selectedTransaction.username}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Amount:</span>
                      <span className={`font-semibold ${selectedTransaction.amount > 0 ? 'text-betting-green' : 'text-betting-red'}`}>
                        ৳{Math.abs(selectedTransaction.amount).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Method:</span>
                      <span>{selectedTransaction.method}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Created:</span>
                      <span>{new Date(selectedTransaction.createdAt).toLocaleDateString()}</span>
                    </div>
                    {selectedTransaction.processedAt && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Processed:</span>
                        <span>{new Date(selectedTransaction.processedAt).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <h4 className="font-medium">Description</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedTransaction.description}
                  </p>
                </div>

                {/* Admin Notes */}
                {selectedTransaction.adminNotes && (
                  <div className="space-y-2">
                    <h4 className="font-medium">Admin Notes</h4>
                    <p className="text-sm bg-muted/30 p-3 rounded-lg">
                      {selectedTransaction.adminNotes}
                    </p>
                  </div>
                )}

                {/* Actions */}
                {selectedTransaction.status === "PENDING" && (
                  <div className="space-y-3">
                    <h4 className="font-medium">Actions</h4>
                    <div className="flex gap-2">
                      <Button
                        variant="success"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleStatusChange(selectedTransaction.id, "APPROVED")}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleStatusChange(selectedTransaction.id, "REJECTED", "Rejected by admin")}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => handleStatusChange(selectedTransaction.id, "PROCESSING")}
                    >
                      <Clock className="w-4 h-4 mr-2" />
                      Mark Processing
                    </Button>
                  </div>
                )}

                <div className="space-y-2">
                  <Button variant="outline" className="w-full">
                    View User Profile
                  </Button>
                  <Button variant="outline" className="w-full">
                    Transaction History
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="glass-card">
              <CardContent className="p-8 text-center">
                <DollarSign className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No Transaction Selected</h3>
                <p className="text-muted-foreground">
                  Select a transaction from the list to view details and take actions
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}