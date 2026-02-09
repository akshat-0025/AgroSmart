import { useState } from 'react';
import { 
  Mail, Phone, MapPin, Calendar, Edit, Save, X, Lock, 
  Bell, Moon, Shield, Sprout, CheckCircle, Settings
} from 'lucide-react';
import { Link } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Avatar, AvatarFallback } from '@/app/components/ui/avatar';
import { Separator } from '@/app/components/ui/separator';
import { Switch } from '@/app/components/ui/switch';
import { Label } from '@/app/components/ui/label';
import { Input } from '@/app/components/ui/input';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Ramesh Kumar Singh',
    email: 'ramesh.agriculture@up-farmers.in',
    phone: '+91 99887 76655',
    location: 'Lucknow, Uttar Pradesh',
    farmerSince: 'Kharif 2021'
  });

  const [settings, setSettings] = useState({
    aiAlerts: true,
    weatherAlerts: true,
    communityMessages: false,
    twoFactor: false,
    darkMode: true
  });

  const farms = [
    { 
      id: 1, 
      name: 'Awadh Sona Farm', 
      crops: 3,
      health: 'healthy',
      color: 'from-green-500 to-emerald-600'
    },
    { 
      id: 2, 
      name: 'Gomti Organic Fields', 
      crops: 2,
      health: 'attention',
      color: 'from-yellow-500 to-orange-600'
    },
    { 
      id: 3, 
      name: 'Sitapur Harvest', 
      crops: 1,
      health: 'healthy',
      color: 'from-cyan-500 to-blue-600'
    },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Save logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Link to="/" className="text-gray-400 hover:text-green-400 transition-colors">
              Dashboard
            </Link>
            <span className="text-gray-600">/</span>
            <span className="text-green-400">Profile</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">My Profile</h1>
          <p className="text-gray-400 text-lg">Manage your account and personal settings</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Overview */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardContent className="p-6 text-center">
                <div className="relative inline-block mb-4">
                  <Avatar className="w-32 h-32 border-4 border-green-500">
                    <AvatarFallback className="bg-gradient-to-br from-green-400 to-emerald-600 text-white text-4xl">
                      RK
                    </AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-0 right-0 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center border-4 border-gray-900 hover:bg-green-600 transition-colors">
                    <Edit className="w-5 h-5 text-white" />
                  </button>
                </div>
                
                {isEditing ? (
                  <div className="space-y-4">
                    <Input
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-white mb-1">{profileData.name}</h2>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/50 mb-4">
                      Verified Farmer
                    </Badge>
                  </>
                )}

                <Separator className="my-4 bg-gray-800" />

                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-3 text-gray-400">
                    <Mail className="w-5 h-5 text-green-400" />
                    {isEditing ? (
                      <Input
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        className="bg-gray-800 border-gray-700 text-white flex-1"
                      />
                    ) : (
                      <span>{profileData.email}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <Phone className="w-5 h-5 text-green-400" />
                    {isEditing ? (
                      <Input
                        value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        className="bg-gray-800 border-gray-700 text-white flex-1"
                      />
                    ) : (
                      <span>{profileData.phone}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <MapPin className="w-5 h-5 text-green-400" />
                    {isEditing ? (
                      <Input
                        value={profileData.location}
                        onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                        className="bg-gray-800 border-gray-700 text-white flex-1"
                      />
                    ) : (
                      <span>{profileData.location}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <Calendar className="w-5 h-5 text-green-400" />
                    <span>Farmer since {profileData.farmerSince}</span>
                  </div>
                </div>

                <Separator className="my-4 bg-gray-800" />

                {isEditing ? (
                  <div className="flex gap-3">
                    <button
                      onClick={handleSave}
                      className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all flex items-center justify-center gap-2"
                    >
                      <Save className="w-5 h-5" />
                      Save Changes
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-3 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700 transition-all"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="w-full px-4 py-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 text-green-400 rounded-lg hover:bg-green-500/30 transition-all flex items-center justify-center gap-2"
                  >
                    <Edit className="w-5 h-5" />
                    Edit Profile
                  </button>
                )}

                <button className="w-full px-4 py-3 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700 transition-all flex items-center justify-center gap-2 mt-3">
                  <Lock className="w-5 h-5" />
                  Change Password
                </button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Settings & Farm Summary */}
          <div className="lg:col-span-2 space-y-6">
            {/* Account Settings */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Settings className="w-6 h-6 text-green-400" />
                  <CardTitle className="text-2xl text-white">Account Settings</CardTitle>
                </div>
                <CardDescription>Manage your account preferences and security</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Notification Preferences */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Bell className="w-5 h-5 text-purple-400" />
                    Notification Preferences
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div>
                        <Label htmlFor="ai-alerts" className="text-white font-medium">AI Alerts</Label>
                        <p className="text-sm text-gray-400">Receive AI-powered crop and soil insights</p>
                      </div>
                      <Switch
                        id="ai-alerts"
                        checked={settings.aiAlerts}
                        onCheckedChange={(checked) => setSettings({ ...settings, aiAlerts: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div>
                        <Label htmlFor="weather-alerts" className="text-white font-medium">Weather Alerts</Label>
                        <p className="text-sm text-gray-400">Get notified about weather changes</p>
                      </div>
                      <Switch
                        id="weather-alerts"
                        checked={settings.weatherAlerts}
                        onCheckedChange={(checked) => setSettings({ ...settings, weatherAlerts: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div>
                        <Label htmlFor="community-messages" className="text-white font-medium">Community Messages</Label>
                        <p className="text-sm text-gray-400">Notifications from community discussions</p>
                      </div>
                      <Switch
                        id="community-messages"
                        checked={settings.communityMessages}
                        onCheckedChange={(checked) => setSettings({ ...settings, communityMessages: checked })}
                      />
                    </div>
                  </div>
                </div>

                <Separator className="bg-gray-800" />

                {/* Security Settings */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-cyan-400" />
                    Security
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div>
                        <Label htmlFor="two-factor" className="text-white font-medium">Two-Factor Authentication</Label>
                        <p className="text-sm text-gray-400">Add an extra layer of security</p>
                      </div>
                      <Switch
                        id="two-factor"
                        checked={settings.twoFactor}
                        onCheckedChange={(checked) => setSettings({ ...settings, twoFactor: checked })}
                      />
                    </div>
                  </div>
                </div>

                <Separator className="bg-gray-800" />

                {/* Theme Settings */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Moon className="w-5 h-5 text-indigo-400" />
                    Appearance
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div>
                        <Label htmlFor="dark-mode" className="text-white font-medium">Dark Mode</Label>
                        <p className="text-sm text-gray-400">Use dark theme throughout the app</p>
                      </div>
                      <Switch
                        id="dark-mode"
                        checked={settings.darkMode}
                        onCheckedChange={(checked) => setSettings({ ...settings, darkMode: checked })}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Farm Summary */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sprout className="w-6 h-6 text-green-400" />
                  <CardTitle className="text-2xl text-white">Farm Summary</CardTitle>
                </div>
                <CardDescription>Quick overview of your farms</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {farms.map((farm) => (
                    <Card 
                      key={farm.id}
                      className="bg-gray-800/50 border-gray-700 hover:border-green-500/50 transition-all cursor-pointer hover:scale-105"
                    >
                      <CardContent className="p-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${farm.color} rounded-lg flex items-center justify-center mb-3`}>
                          <Sprout className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="text-white font-semibold mb-1">{farm.name}</h4>
                        <p className="text-gray-400 text-sm mb-3">{farm.crops} crops growing</p>
                        
                        <div className="flex items-center gap-2">
                          {farm.health === 'healthy' ? (
                            <>
                              <CheckCircle className="w-4 h-4 text-green-400" />
                              <span className="text-green-400 text-sm">Healthy</span>
                            </>
                          ) : (
                            <>
                              <span className="text-yellow-400 text-sm">⚠️ Attention</span>
                            </>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Link to="/farms">
                  <button className="w-full mt-6 px-4 py-3 bg-green-500/20 border border-green-500/50 text-green-400 rounded-lg hover:bg-green-500/30 transition-all">
                    View All Farms
                  </button>
                </Link>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="bg-red-900/10 border-red-500/30">
              <CardHeader>
                <CardTitle className="text-xl text-red-400">Danger Zone</CardTitle>
                <CardDescription>Irreversible account actions</CardDescription>
              </CardHeader>
              <CardContent>
                <button className="px-4 py-2 bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg hover:bg-red-500/30 transition-all">
                  Delete Account
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
