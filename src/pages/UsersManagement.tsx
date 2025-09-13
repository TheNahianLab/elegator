import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  UserCheck, 
  UserX, 
  Wallet,
  Activity,
  Shield,
  Ban,
  CheckCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  balance: number;
  status: "active" | "suspended" | "banned";
  joinDate: string;
  lastLogin: string;
  totalDeposits: number;
  totalWithdrawals: number;
  gamesPlayed: number;
  isVIP: boolean;
}

const mockUsers: User[] = [
  {
    id: "1",
    username: "CrashMaster",
    email: "crash@example.com",
    phone: "01700000001",
    balance: 1250.50,
    status: "active",
    joinDate: "2024-01-15",
    lastLogin: "2024-03-10",
    totalDeposits: 5000,
    totalWithdrawals: 3500,
    gamesPlayed: 128,
    isVIP: true
  },
  {
    id: "2", 
    username: "LudoKing123",
    email: "ludo@example.com",
    phone: "01700000002",
    balance: 350.25,
    status: "active",
    joinDate: "2024-02-20",
    lastLogin: "2024-03-09",
    totalDeposits: 2000,
    totalWithdrawals: 1500,
    gamesPlayed: 89,
    isVIP: false
  },
  {
    id: "3",
    username: "BettingPro",
    email: "pro@example.com", 
    phone: "01700000003",
    balance: 0.00,
    status: "suspended",
    joinDate: "2024-01-05",
    lastLogin: "2024-03-01",
    totalDeposits: 10000,
    totalWithdrawals: 9800,
    gamesPlayed: 256,
    isVIP: true
  },
  {
    id: "4",
    username: "NewPlayer",
    email: "new@example.com",
    phone: "01700000004", 
    balance: 100.00,
    status: "active",
    joinDate: "2024-03-08",
    lastLogin: "2024-03-10",
    totalDeposits: 100,
    totalWithdrawals: 0,
    gamesPlayed: 5,
    isVIP: false
  }
];

export default function UsersManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | User["status"]>("all");
  const { toast } = useToast();

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.phone.includes(searchTerm);
    const matchesFilter = filterStatus === "all" || user.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleStatusChange = (userId: string, newStatus: User["status"]) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ));
    
    toast({
      title: "User Status Updated",
      description: `User status changed to ${newStatus}`,
    });
  };

  const getStatusColor = (status: User["status"]) => {
    switch (status) {
      case "active": return "bg-betting-green text-white";
      case "suspended": return "bg-yellow-500 text-white"; 
      case "banned": return "bg-betting-red text-white";
    }
  };

  const getStatusIcon = (status: User["status"]) => {
    switch (status) {
      case "active": return <CheckCircle className="w-4 h-4" />;
      case "suspended": return <UserX className="w-4 h-4" />;
      case "banned": return <Ban className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-betting-primary to-betting-secondary bg-clip-text text-transparent">
            Users & Players
          </h1>
          <p className="text-muted-foreground mt-2">
            Manage player accounts and monitor activity
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="btn-gradient">
            <Users className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold">{users.length}</p>
              </div>
              <Users className="w-8 h-8 text-betting-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <p className="text-2xl font-bold">{users.filter(u => u.status === 'active').length}</p>
              </div>
              <UserCheck className="w-8 h-8 text-betting-green" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">VIP Players</p>
                <p className="text-2xl font-bold">{users.filter(u => u.isVIP).length}</p>
              </div>
              <Shield className="w-8 h-8 text-betting-secondary" />
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Balance</p>
                <p className="text-2xl font-bold">৳{users.reduce((sum, u) => sum + u.balance, 0).toFixed(2)}</p>
              </div>
              <Wallet className="w-8 h-8 text-betting-green" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Users List */}
        <div className="lg:col-span-2">
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>All Users</CardTitle>
                  <CardDescription>Manage player accounts</CardDescription>
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filterStatus === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterStatus("all")}
                >
                  All
                </Button>
                <Button
                  variant={filterStatus === "active" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterStatus("active")}
                >
                  Active
                </Button>
                <Button
                  variant={filterStatus === "suspended" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterStatus("suspended")}
                >
                  Suspended
                </Button>
                <Button
                  variant={filterStatus === "banned" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterStatus("banned")}
                >
                  Banned
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredUsers.map((user) => (
                  <div
                    key={user.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all hover-lift ${
                      selectedUser?.id === user.id ? 'border-primary bg-primary/5' : 'border-border hover:border-accent'
                    }`}
                    onClick={() => setSelectedUser(user)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-betting-primary to-betting-secondary flex items-center justify-center text-white font-bold">
                          {user.username.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{user.username}</h3>
                            {user.isVIP && <Badge className="text-xs bg-betting-secondary">VIP</Badge>}
                          </div>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <p className="text-xs text-muted-foreground">{user.phone}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-betting-green">৳{user.balance.toFixed(2)}</p>
                        <Badge className={`text-xs ${getStatusColor(user.status)}`}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(user.status)}
                            {user.status}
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

        {/* User Details */}
        <div className="lg:col-span-1">
          {selectedUser ? (
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-betting-primary to-betting-secondary flex items-center justify-center text-white font-bold text-lg">
                    {selectedUser.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{selectedUser.username}</CardTitle>
                    <CardDescription>{selectedUser.email}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Status Actions */}
                <div className="space-y-3">
                  <h4 className="font-medium">Account Status</h4>
                  <div className="flex gap-2">
                    <Button
                      variant={selectedUser.status === 'active' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleStatusChange(selectedUser.id, 'active')}
                      className="flex-1"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Active
                    </Button>
                    <Button
                      variant={selectedUser.status === 'suspended' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleStatusChange(selectedUser.id, 'suspended')}
                      className="flex-1"
                    >
                      <UserX className="w-4 h-4 mr-2" />
                      Suspend
                    </Button>
                  </div>
                  <Button
                    variant={selectedUser.status === 'banned' ? 'destructive' : 'outline'}
                    size="sm"
                    onClick={() => handleStatusChange(selectedUser.id, 'banned')}
                    className="w-full"
                  >
                    <Ban className="w-4 h-4 mr-2" />
                    Ban User
                  </Button>
                </div>

                {/* User Info */}
                <div className="space-y-3">
                  <h4 className="font-medium">Account Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone:</span>
                      <span>{selectedUser.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Balance:</span>
                      <span className="font-semibold text-betting-green">৳{selectedUser.balance.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Joined:</span>
                      <span>{selectedUser.joinDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Login:</span>
                      <span>{selectedUser.lastLogin}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Games Played:</span>
                      <span>{selectedUser.gamesPlayed}</span>
                    </div>
                  </div>
                </div>

                {/* Financial Info */}
                <div className="space-y-3">
                  <h4 className="font-medium">Financial Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Deposits:</span>
                      <span className="text-betting-green">৳{selectedUser.totalDeposits.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Withdrawals:</span>
                      <span className="text-betting-red">৳{selectedUser.totalWithdrawals.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span>Net Profit/Loss:</span>
                      <span className={selectedUser.totalDeposits - selectedUser.totalWithdrawals >= 0 ? 'text-betting-green' : 'text-betting-red'}>
                        ৳{(selectedUser.totalDeposits - selectedUser.totalWithdrawals).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <Button variant="outline" className="w-full">
                    <Activity className="w-4 h-4 mr-2" />
                    View Activity Log
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Wallet className="w-4 h-4 mr-2" />
                    Manage Wallet
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="glass-card">
              <CardContent className="p-8 text-center">
                <Users className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No User Selected</h3>
                <p className="text-muted-foreground">
                  Select a user from the list to view details and manage their account
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}