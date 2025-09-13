import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Rocket, 
  Crown, 
  Plus, 
  Settings, 
  Users, 
  DollarSign, 
  TrendingUp,
  Play,
  Pause,
  RotateCcw
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface GameConfig {
  id: string;
  name: string;
  type: "crash" | "ludo" | "other";
  status: "live" | "maintenance" | "disabled";
  minBet: number;
  maxBet: number;
  activePlayers: number;
  totalRevenue: number;
  settings: Record<string, any>;
}

const initialGames: GameConfig[] = [
  {
    id: "crash",
    name: "Rocket Crash", 
    type: "crash",
    status: "live",
    minBet: 10,
    maxBet: 1000,
    activePlayers: 156,
    totalRevenue: 28450,
    settings: {
      crashMultiplierRange: { min: 1.01, max: 10.0 },
      roundDuration: 30,
      bettingWindow: 15,
      houseEdge: 3
    }
  },
  {
    id: "ludo",
    name: "Ludo King Arena",
    type: "ludo", 
    status: "live",
    minBet: 10,
    maxBet: 500,
    activePlayers: 89,
    totalRevenue: 12780,
    settings: {
      roomTypes: ["2-player", "4-player"],
      matchDuration: 900,
      entryFees: [10, 50, 100],
      winnerTakeAll: false
    }
  }
];

export default function GamesManagement() {
  const [games, setGames] = useState<GameConfig[]>(initialGames);
  const [selectedGame, setSelectedGame] = useState<GameConfig | null>(games[0]);
  const { toast } = useToast();

  const handleGameStatusChange = (gameId: string, newStatus: GameConfig["status"]) => {
    setGames(prev => prev.map(game => 
      game.id === gameId ? { ...game, status: newStatus } : game
    ));
    
    const statusMessages = {
      live: "Game is now live and accepting players",
      maintenance: "Game is in maintenance mode",
      disabled: "Game has been disabled"
    };
    
    toast({
      title: "Game Status Updated",
      description: statusMessages[newStatus],
    });
  };

  const handleSettingUpdate = (setting: string, value: any) => {
    if (!selectedGame) return;
    
    const updatedGame = {
      ...selectedGame,
      settings: { ...selectedGame.settings, [setting]: value }
    };
    
    setSelectedGame(updatedGame);
    setGames(prev => prev.map(game => 
      game.id === selectedGame.id ? updatedGame : game
    ));
    
    toast({
      title: "Setting Updated",
      description: `${setting} has been updated successfully`,
    });
  };

  const getStatusColor = (status: GameConfig["status"]) => {
    switch (status) {
      case "live": return "bg-betting-green";
      case "maintenance": return "bg-yellow-500";
      case "disabled": return "bg-betting-red";
    }
  };

  const getGameIcon = (type: GameConfig["type"]) => {
    switch (type) {
      case "crash": return Rocket;
      case "ludo": return Crown;
      default: return Play;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-betting-primary to-betting-secondary bg-clip-text text-transparent">
            Games Management
          </h1>
          <p className="text-muted-foreground mt-2">
            Configure and monitor your betting games
          </p>
        </div>
        <Button className="btn-gradient">
          <Plus className="w-4 h-4 mr-2" />
          Add New Game
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Games List */}
        <div className="lg:col-span-1">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">Active Games</CardTitle>
              <CardDescription>Manage your betting games</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {games.map((game) => {
                const GameIcon = getGameIcon(game.type);
                return (
                  <div
                    key={game.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all hover-lift ${
                      selectedGame?.id === game.id ? 'border-primary bg-primary/5' : 'border-border hover:border-accent'
                    }`}
                    onClick={() => setSelectedGame(game)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <GameIcon className="w-5 h-5 text-primary" />
                        <h3 className="font-medium">{game.name}</h3>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(game.status)}`} />
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{game.activePlayers} players</span>
                      <span>৳{game.totalRevenue.toLocaleString()}</span>
                    </div>
                    <div className="mt-2">
                      <Badge variant={game.status === 'live' ? 'default' : 'secondary'} className="text-xs">
                        {game.status}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Game Configuration */}
        <div className="lg:col-span-2">
          {selectedGame && (
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
                <TabsTrigger value="players">Players</TabsTrigger>
                <TabsTrigger value="stats">Statistics</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <Card className="glass-card">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {(() => {
                          const GameIcon = getGameIcon(selectedGame.type);
                          return <GameIcon className="w-8 h-8 text-primary" />;
                        })()}
                        <div>
                          <CardTitle>{selectedGame.name}</CardTitle>
                          <CardDescription>Game configuration and status</CardDescription>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleGameStatusChange(selectedGame.id, selectedGame.status === 'live' ? 'maintenance' : 'live')}
                        >
                          {selectedGame.status === 'live' ? (
                            <>
                              <Pause className="w-4 h-4 mr-2" />
                              Pause
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Go Live
                            </>
                          )}
                        </Button>
                        <Button variant="outline" size="sm">
                          <RotateCcw className="w-4 h-4 mr-2" />
                          Restart
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Status Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-4 rounded-lg bg-background/50 border">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-4 h-4 text-betting-primary" />
                          <span className="text-sm font-medium">Active Players</span>
                        </div>
                        <p className="text-2xl font-bold">{selectedGame.activePlayers}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-background/50 border">
                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className="w-4 h-4 text-betting-green" />
                          <span className="text-sm font-medium">Revenue</span>
                        </div>
                        <p className="text-2xl font-bold">৳{selectedGame.totalRevenue.toLocaleString()}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-background/50 border">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-betting-secondary" />
                          <span className="text-sm font-medium">Min Bet</span>
                        </div>
                        <p className="text-2xl font-bold">৳{selectedGame.minBet}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-background/50 border">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-betting-secondary" />
                          <span className="text-sm font-medium">Max Bet</span>
                        </div>
                        <p className="text-2xl font-bold">৳{selectedGame.maxBet}</p>
                      </div>
                    </div>

                    {/* Status Control */}
                    <div className="p-4 rounded-lg border">
                      <h4 className="font-medium mb-3">Game Status</h4>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(selectedGame.status)}`} />
                          <span className="capitalize">{selectedGame.status}</span>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant={selectedGame.status === 'live' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => handleGameStatusChange(selectedGame.id, 'live')}
                          >
                            Live
                          </Button>
                          <Button
                            variant={selectedGame.status === 'maintenance' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => handleGameStatusChange(selectedGame.id, 'maintenance')}
                          >
                            Maintenance
                          </Button>
                          <Button
                            variant={selectedGame.status === 'disabled' ? 'destructive' : 'outline'}
                            size="sm"
                            onClick={() => handleGameStatusChange(selectedGame.id, 'disabled')}
                          >
                            Disabled
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings" className="space-y-4">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5" />
                      Game Settings
                    </CardTitle>
                    <CardDescription>Configure game parameters and rules</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Basic Settings */}
                    <div className="space-y-4">
                      <h4 className="font-medium">Basic Configuration</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="minBet">Minimum Bet</Label>
                          <Input
                            id="minBet"
                            type="number"
                            value={selectedGame.minBet}
                            onChange={(e) => {
                              const updatedGame = { ...selectedGame, minBet: parseInt(e.target.value) };
                              setSelectedGame(updatedGame);
                              setGames(prev => prev.map(game => 
                                game.id === selectedGame.id ? updatedGame : game
                              ));
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="maxBet">Maximum Bet</Label>
                          <Input
                            id="maxBet"
                            type="number"
                            value={selectedGame.maxBet}
                            onChange={(e) => {
                              const updatedGame = { ...selectedGame, maxBet: parseInt(e.target.value) };
                              setSelectedGame(updatedGame);
                              setGames(prev => prev.map(game => 
                                game.id === selectedGame.id ? updatedGame : game
                              ));
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Game-Specific Settings */}
                    {selectedGame.type === 'crash' && (
                      <div className="space-y-4">
                        <h4 className="font-medium">Crash Game Settings</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Min Crash Multiplier</Label>
                            <Input
                              type="number"
                              step="0.01"
                              value={selectedGame.settings.crashMultiplierRange.min}
                              onChange={(e) => handleSettingUpdate('crashMultiplierRange', {
                                ...selectedGame.settings.crashMultiplierRange,
                                min: parseFloat(e.target.value)
                              })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Max Crash Multiplier</Label>
                            <Input
                              type="number"
                              step="0.01"
                              value={selectedGame.settings.crashMultiplierRange.max}
                              onChange={(e) => handleSettingUpdate('crashMultiplierRange', {
                                ...selectedGame.settings.crashMultiplierRange,
                                max: parseFloat(e.target.value)
                              })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Round Duration (seconds)</Label>
                            <Input
                              type="number"
                              value={selectedGame.settings.roundDuration}
                              onChange={(e) => handleSettingUpdate('roundDuration', parseInt(e.target.value))}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>House Edge (%)</Label>
                            <Input
                              type="number"
                              step="0.1"
                              value={selectedGame.settings.houseEdge}
                              onChange={(e) => handleSettingUpdate('houseEdge', parseFloat(e.target.value))}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedGame.type === 'ludo' && (
                      <div className="space-y-4">
                        <h4 className="font-medium">Ludo Game Settings</h4>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label>Match Duration (seconds)</Label>
                            <Input
                              type="number"
                              value={selectedGame.settings.matchDuration}
                              onChange={(e) => handleSettingUpdate('matchDuration', parseInt(e.target.value))}
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label htmlFor="winner-take-all">Winner Takes All</Label>
                            <Switch
                              id="winner-take-all"
                              checked={selectedGame.settings.winnerTakeAll}
                              onCheckedChange={(checked) => handleSettingUpdate('winnerTakeAll', checked)}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end gap-2 pt-4 border-t">
                      <Button variant="outline">Reset to Defaults</Button>
                      <Button className="btn-gradient">Save Settings</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="players">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Active Players</CardTitle>
                    <CardDescription>Players currently in {selectedGame.name}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8 text-muted-foreground">
                      Player management interface would be implemented here
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="stats">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Game Statistics</CardTitle>
                    <CardDescription>Performance metrics for {selectedGame.name}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8 text-muted-foreground">
                      Detailed statistics and charts would be implemented here
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}
        </div>
      </div>
    </div>
  );
}