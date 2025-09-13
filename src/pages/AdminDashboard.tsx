import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Gamepad, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  Activity,
  Eye,
  Settings
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const stats = [
  {
    title: "Total Players",
    value: "1,247",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    color: "betting-primary"
  },
  {
    title: "Active Games",
    value: "23",
    change: "+8 new",
    trend: "up", 
    icon: Gamepad,
    color: "betting-secondary"
  },
  {
    title: "Revenue Today",
    value: "৳45,230",
    change: "+18.2%",
    trend: "up",
    icon: DollarSign,
    color: "betting-green"
  },
  {
    title: "Pending Withdrawals",
    value: "12",
    change: "Need review",
    trend: "neutral",
    icon: AlertTriangle,
    color: "betting-red"
  }
];

const recentActivity = [
  { type: "New Player", description: "Player 'CrashMaster' registered", time: "2 min ago", status: "success" },
  { type: "Big Win", description: "Player won ৳5,000 on Crash game", time: "5 min ago", status: "info" },
  { type: "Withdrawal", description: "Withdrawal request for ৳2,500", time: "8 min ago", status: "warning" },
  { type: "Game Update", description: "Ludo game updated to v2.1", time: "15 min ago", status: "success" },
];

const gamePerformance = [
  { name: "Rocket Crash", players: 156, revenue: "৳28,450", status: "live" },
  { name: "Ludo King", players: 89, revenue: "৳12,780", status: "live" },
  { name: "Coming Soon", players: 0, revenue: "৳0", status: "dev" },
];

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-betting-primary to-betting-secondary bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">
            Manage your betting platform from here
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate("/live-stats")}>
            <Activity className="w-4 h-4 mr-2" />
            Live Monitor
          </Button>
          <Button className="btn-gradient" onClick={() => window.open("/betting-site.html", "_blank")}>
            <Eye className="w-4 h-4 mr-2" />
            View Site
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <Card key={stat.title} className="glass-card hover-lift">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <IconComponent className={`h-4 w-4 text-${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className={`text-xs ${stat.trend === 'up' ? 'text-betting-green' : stat.trend === 'neutral' ? 'text-yellow-500' : 'text-betting-red'}`}>
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Game Performance */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gamepad className="w-5 h-5 text-betting-primary" />
              Game Performance
            </CardTitle>
            <CardDescription>Live games and their performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {gamePerformance.map((game) => (
                <div key={game.name} className="flex items-center justify-between p-3 rounded-lg bg-background/50 hover:bg-accent/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-betting-green animate-pulse" />
                    <div>
                      <p className="font-medium">{game.name}</p>
                      <p className="text-sm text-muted-foreground">{game.players} active players</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-betting-green">{game.revenue}</p>
                    <Badge variant={game.status === 'live' ? 'default' : 'secondary'}>
                      {game.status === 'live' ? 'Live' : 'Development'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4" onClick={() => navigate("/games")}>
              Manage Games
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-betting-secondary" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest platform activities and events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'success' ? 'bg-betting-green' : 
                    activity.status === 'warning' ? 'bg-yellow-500' : 
                    'bg-betting-primary'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.type}</p>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4" onClick={() => navigate("/analytics")}>
              View All Activity
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-betting-primary" />
            Quick Actions
          </CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => navigate("/users")}>
              <Users className="w-6 h-6" />
              <span className="text-sm">Manage Users</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => navigate("/transactions")}>
              <DollarSign className="w-6 h-6" />
              <span className="text-sm">Transactions</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => navigate("/content")}>
              <Settings className="w-6 h-6" />
              <span className="text-sm">Edit Content</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => navigate("/security")}>
              <AlertTriangle className="w-6 h-6" />
              <span className="text-sm">Security</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}