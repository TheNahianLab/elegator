import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { 
  FileEdit, 
  Globe, 
  Image, 
  Type, 
  Save, 
  Eye,
  Palette,
  Settings,
  Languages
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ContentSection {
  id: string;
  title: string;
  content: string;
  isActive: boolean;
  lastModified: string;
}

interface SiteSettings {
  siteName: string;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  maintenanceMode: boolean;
  languages: { code: string; name: string; enabled: boolean }[];
}

const mockContent: ContentSection[] = [
  {
    id: "hero-title",
    title: "Hero Section - Main Title",
    content: "Game Portal",
    isActive: true,
    lastModified: "2024-03-10T10:30:00Z"
  },
  {
    id: "hero-subtitle", 
    title: "Hero Section - Subtitle",
    content: "The ultimate destination for exciting betting games",
    isActive: true,
    lastModified: "2024-03-10T10:30:00Z"
  },
  {
    id: "crash-game-desc",
    title: "Crash Game - Description",
    content: "Cash out before the rocket crashes! High risk, high reward multiplier game.",
    isActive: true,
    lastModified: "2024-03-09T15:20:00Z"
  },
  {
    id: "ludo-game-desc",
    title: "Ludo Game - Description", 
    content: "The classic board game reimagined for competitive betting. 2-4 players.",
    isActive: true,
    lastModified: "2024-03-09T15:20:00Z"
  },
  {
    id: "footer-text",
    title: "Footer - Terms Text",
    content: "By playing, you agree to our terms and conditions. Must be 18+ to participate.",
    isActive: true,
    lastModified: "2024-03-08T12:00:00Z"
  }
];

const mockSettings: SiteSettings = {
  siteName: "Game Portal",
  logoUrl: "https://placehold.co/200x80/818CF8/FFFFFF?text=LOGO",
  primaryColor: "#818CF8",
  secondaryColor: "#F472B6", 
  maintenanceMode: false,
  languages: [
    { code: "en", name: "English", enabled: true },
    { code: "bn", name: "বাংলা", enabled: true },
    { code: "hi", name: "हिन्दी", enabled: false }
  ]
};

export default function ContentEditor() {
  const [content, setContent] = useState<ContentSection[]>(mockContent);
  const [settings, setSettings] = useState<SiteSettings>(mockSettings);
  const [selectedContent, setSelectedContent] = useState<ContentSection | null>(content[0]);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const { toast } = useToast();

  const handleContentUpdate = (id: string, newContent: string) => {
    setContent(prev => prev.map(item => 
      item.id === id ? { ...item, content: newContent, lastModified: new Date().toISOString() } : item
    ));
    if (selectedContent?.id === id) {
      setSelectedContent(prev => prev ? { ...prev, content: newContent } : null);
    }
    setHasUnsavedChanges(true);
  };

  const handleSettingsUpdate = (key: keyof SiteSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setHasUnsavedChanges(true);
  };

  const handleSaveChanges = () => {
    // In a real implementation, this would sync with the static HTML website
    toast({
      title: "Changes Saved",
      description: "Content has been updated on the live website",
    });
    setHasUnsavedChanges(false);
  };

  const handlePreview = () => {
    // This would open a preview of the website with changes
    window.open("/preview", "_blank");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-betting-primary to-betting-secondary bg-clip-text text-transparent">
            Content Editor
          </h1>
          <p className="text-muted-foreground mt-2">
            Edit website content and manage site settings
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePreview}>
            <Eye className="w-4 h-4 mr-2" />
            Preview Changes
          </Button>
          <Button 
            className="btn-gradient" 
            onClick={handleSaveChanges}
            disabled={!hasUnsavedChanges}
          >
            <Save className="w-4 h-4 mr-2" />
            {hasUnsavedChanges ? "Save Changes" : "All Saved"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="content" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="languages">Languages</TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Content List */}
            <div className="lg:col-span-1">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileEdit className="w-5 h-5" />
                    Content Sections
                  </CardTitle>
                  <CardDescription>Select a section to edit</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {content.map((item) => (
                    <div
                      key={item.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-all hover-lift ${
                        selectedContent?.id === item.id ? 'border-primary bg-primary/5' : 'border-border hover:border-accent'
                      }`}
                      onClick={() => setSelectedContent(item)}
                    >
                      <h4 className="font-medium text-sm">{item.title}</h4>
                      <p className="text-xs text-muted-foreground truncate mt-1">
                        {item.content}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className={`w-2 h-2 rounded-full ${item.isActive ? 'bg-betting-green' : 'bg-gray-400'}`} />
                        <span className="text-xs text-muted-foreground">
                          {new Date(item.lastModified).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Content Editor */}
            <div className="lg:col-span-2">
              {selectedContent ? (
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>{selectedContent.title}</CardTitle>
                    <CardDescription>
                      Edit the content for this section of the website
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="content">Content</Label>
                      <Textarea
                        id="content"
                        value={selectedContent.content}
                        onChange={(e) => handleContentUpdate(selectedContent.id, e.target.value)}
                        rows={6}
                        className="resize-none"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-lg bg-background/50 border">
                      <div>
                        <Label htmlFor={`active-${selectedContent.id}`}>Section Active</Label>
                        <p className="text-sm text-muted-foreground">
                          Show this content on the website
                        </p>
                      </div>
                      <Switch 
                        id={`active-${selectedContent.id}`}
                        checked={selectedContent.isActive}
                        onCheckedChange={(checked) => {
                          setContent(prev => prev.map(item => 
                            item.id === selectedContent.id ? { ...item, isActive: checked } : item
                          ));
                          setSelectedContent(prev => prev ? { ...prev, isActive: checked } : null);
                          setHasUnsavedChanges(true);
                        }}
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1">
                        <Type className="w-4 h-4 mr-2" />
                        Text Formatting
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Image className="w-4 h-4 mr-2" />
                        Add Image
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="glass-card">
                  <CardContent className="p-8 text-center">
                    <FileEdit className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium mb-2">No Section Selected</h3>
                    <p className="text-muted-foreground">
                      Choose a content section from the list to start editing
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Website Appearance
              </CardTitle>
              <CardDescription>Customize the look and feel of your website</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Branding</h4>
                  <div className="space-y-2">
                    <Label htmlFor="siteName">Site Name</Label>
                    <Input
                      id="siteName"
                      value={settings.siteName}
                      onChange={(e) => handleSettingsUpdate('siteName', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="logoUrl">Logo URL</Label>
                    <Input
                      id="logoUrl"
                      value={settings.logoUrl}
                      onChange={(e) => handleSettingsUpdate('logoUrl', e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Color Scheme</h4>
                  <div className="space-y-2">
                    <Label htmlFor="primaryColor">Primary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="primaryColor"
                        type="color"
                        value={settings.primaryColor}
                        onChange={(e) => handleSettingsUpdate('primaryColor', e.target.value)}
                        className="w-16 h-10 p-1 border-2"
                      />
                      <Input
                        value={settings.primaryColor}
                        onChange={(e) => handleSettingsUpdate('primaryColor', e.target.value)}
                        className="flex-1"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="secondaryColor">Secondary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="secondaryColor"
                        type="color"
                        value={settings.secondaryColor}
                        onChange={(e) => handleSettingsUpdate('secondaryColor', e.target.value)}
                        className="w-16 h-10 p-1 border-2"
                      />
                      <Input
                        value={settings.secondaryColor}
                        onChange={(e) => handleSettingsUpdate('secondaryColor', e.target.value)}
                        className="flex-1"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-background/50 border">
                <h4 className="font-medium mb-4">Preview</h4>
                <div className="space-y-2">
                  <div 
                    className="h-12 rounded-lg flex items-center justify-center text-white font-semibold"
                    style={{ background: `linear-gradient(135deg, ${settings.primaryColor}, ${settings.secondaryColor})` }}
                  >
                    {settings.siteName}
                  </div>
                  <p className="text-sm text-muted-foreground text-center">
                    Preview of your site branding
                  </p>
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
                Site Settings
              </CardTitle>
              <CardDescription>General website configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                  <Label htmlFor="maintenance">Maintenance Mode</Label>
                  <p className="text-sm text-muted-foreground">
                    Put the website in maintenance mode to prevent user access
                  </p>
                </div>
                <Switch
                  id="maintenance"
                  checked={settings.maintenanceMode}
                  onCheckedChange={(checked) => handleSettingsUpdate('maintenanceMode', checked)}
                />
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Integration Settings</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4 flex-col items-start">
                    <Globe className="w-6 h-6 mb-2" />
                    <span className="font-medium">Sync with Static Site</span>
                    <span className="text-xs text-muted-foreground">
                      Deploy changes to the live HTML website
                    </span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex-col items-start">
                    <Settings className="w-6 h-6 mb-2" />
                    <span className="font-medium">API Configuration</span>
                    <span className="text-xs text-muted-foreground">
                      Configure external integrations
                    </span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="languages" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Languages className="w-5 h-5" />
                Language Settings
              </CardTitle>
              <CardDescription>Manage multi-language support for your website</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {settings.languages.map((lang) => (
                <div key={lang.code} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold uppercase">{lang.code}</span>
                    </div>
                    <div>
                      <p className="font-medium">{lang.name}</p>
                      <p className="text-sm text-muted-foreground">Language: {lang.code}</p>
                    </div>
                  </div>
                  <Switch
                    checked={lang.enabled}
                    onCheckedChange={(checked) => {
                      const updatedLanguages = settings.languages.map(l => 
                        l.code === lang.code ? { ...l, enabled: checked } : l
                      );
                      handleSettingsUpdate('languages', updatedLanguages);
                    }}
                  />
                </div>
              ))}
              
              <Button variant="outline" className="w-full">
                <Languages className="w-4 h-4 mr-2" />
                Add New Language
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}