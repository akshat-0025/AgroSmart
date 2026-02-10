import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, MapPin, Droplets, Thermometer, Wind, 
  Leaf, Maximize,
  Shield, AlertTriangle, CheckCircle, TrendingUp
} from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { useState } from 'react';
import AddFarmModal from './AddFarmModal';
import type { Farm } from './FarmCard';
import { 
  Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { Separator } from '@/app/components/ui/separator';

// Mock data retrieval based on ID (In a real app, this would be an API call)
const FARMS_DATA = {
  '1': {
    name: 'Awadh Sona Farm',
    location: 'Lucknow, UP',
    fields: [
      { fieldName: 'North Zone', cropType: 'Wheat', fieldArea: 3.5, soilType: 'Alluvial' },
      { fieldName: 'East Zone', cropType: 'Rice', fieldArea: 1.5, soilType: 'Alluvial' },
    ],
    health: 'healthy',
    soilMoisture: 68,
    temperature: 24,
    humidity: 65,
    area: '5 acres',
    soilType: 'Alluvial',
    plantingDate: 'Oct 15, 2025',
    expectedHarvest: 'Mar 20, 2026',
    lastUpdated: '2 hours ago',
    coordinates: [26.8467, 80.9462] as [number, number],
  },
  '2': {
    name: 'Gomti Organic Fields',
    location: 'Sitapur, UP',
    fields: [
      { fieldName: 'Block A', cropType: 'Sugarcane', fieldArea: 2, soilType: 'Loamy' },
      { fieldName: 'Block B', cropType: 'Barley', fieldArea: 1, soilType: 'Loamy' },
    ],
    health: 'warning',
    soilMoisture: 45,
    temperature: 28,
    humidity: 58,
    area: '3 acres',
    soilType: 'Loamy',
    plantingDate: 'Nov 2, 2025',
    expectedHarvest: 'May 10, 2026',
    lastUpdated: '5 hours ago',
    coordinates: [27.5614, 80.6778] as [number, number],
  },
  '3': {
    name: 'Sitapur Harvest',
    location: 'Kanpur, UP',
    fields: [
      { fieldName: 'Main Plot', cropType: 'Wheat', fieldArea: 2.5, soilType: 'Clay' },
      { fieldName: 'Side Plot', cropType: 'Potato', fieldArea: 1.5, soilType: 'Clay' },
    ],
    health: 'critical',
    soilMoisture: 32,
    temperature: 31,
    humidity: 45,
    area: '4 acres',
    soilType: 'Clay',
    plantingDate: 'Oct 20, 2025',
    expectedHarvest: 'Feb 15, 2026',
    lastUpdated: '1 hour ago',
    coordinates: [26.4499, 80.3319] as [number, number],
  },
  '4': {
    name: 'Lakhnawi Field',
    location: 'Barabanki, UP',
    fields: [
      { fieldName: 'Sector 1', cropType: 'Rice', fieldArea: 4, soilType: 'Black' },
      { fieldName: 'Sector 2', cropType: 'Mentha', fieldArea: 2, soilType: 'Black' },
    ],
    health: 'healthy',
    soilMoisture: 72,
    temperature: 22,
    humidity: 70,
    area: '6 acres',
    soilType: 'Black',
    plantingDate: 'Dec 1, 2025',
    expectedHarvest: 'Jun 30, 2026',
  }
};

const SENSOR_HISTORY = [
  { time: '00:00', moisture: 65, temp: 24, humidity: 70 },
  { time: '04:00', moisture: 62, temp: 22, humidity: 75 },
  { time: '08:00', moisture: 58, temp: 26, humidity: 68 },
  { time: '12:00', moisture: 54, temp: 32, humidity: 55 },
  { time: '16:00', moisture: 52, temp: 30, humidity: 58 },
  { time: '20:00', moisture: 56, temp: 26, humidity: 65 },
  { time: '24:00', moisture: 60, temp: 24, humidity: 72 },
];

export default function FarmDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentFarmData, setCurrentFarmData] = useState(() => 
    id ? FARMS_DATA[id as keyof typeof FARMS_DATA] : null
  );
  
  const farm = currentFarmData;

  const handleUpdateFarm = (farmData: Omit<Farm, 'id' | 'lastUpdated'>) => {
    setCurrentFarmData({
      ...farmData,
      lastUpdated: 'Just now'
    } as any);
    setIsEditModalOpen(false);
  };

  if (!farm) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
        <AlertTriangle className="w-16 h-16 text-yellow-500 mb-4 opacity-20" />
        <h2 className="text-2xl font-bold text-white mb-2">Farm Not Found</h2>
        <p className="text-gray-400 mb-6">The farm you are looking for doesn't exist or has been removed.</p>
        <Button onClick={() => navigate('/farms')} className="bg-[#48D87D] text-black">
          Back to My Farms
        </Button>
      </div>
    );
  }

  const getHealthBadge = (health: string) => {
    switch (health) {
      case 'healthy':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/50">🟢 Healthy</Badge>;
      case 'warning':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50">🟡 Attention</Badge>;
      case 'critical':
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/50">🔴 Critical</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-4 lg:p-8 pt-6">
      {/* Header with Back Button */}
      <div className="mb-8">
        <button 
          onClick={() => navigate('/farms')}
          className="flex items-center gap-2 text-gray-400 hover:text-[#48D87D] transition-colors mb-4 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Farms
        </button>
        
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl font-bold text-white">{farm.name}</h1>
              {getHealthBadge(farm.health)}
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <MapPin className="w-4 h-4 text-[#48D87D]" />
              {farm.location}
              <Separator orientation="vertical" className="h-4 bg-gray-800 hidden sm:block" />
              <span className="hidden sm:inline">{farm.area}</span>
              <Separator orientation="vertical" className="h-4 bg-gray-800 hidden sm:block" />
              <span className="hidden sm:inline">Soil: {farm.soilType}</span>
            </div>
          </div>
           <div className="flex gap-3">
              <Button variant="outline" className="border-gray-800  hover:bg-gray-900 hover:text-white">
                Export Data
              </Button>
              <Button 
                onClick={() => setIsEditModalOpen(true)}
                className="bg-[#48D87D] hover:bg-[#3bc56d] text-white font-semibold"
              >
                Edit Farm Details
              </Button>
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Main Charts and Status */}
        <div className="lg:col-span-2 space-y-8">
          {/* Current Status Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-[#111] border-gray-800 shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Droplets className="w-12 h-12 text-blue-400" />
              </div>
              <CardHeader className="pb-2">
                <CardDescription className="text-blue-400 font-medium">Soil Moisture</CardDescription>
                <CardTitle className="text-4xl text-white">{farm.soilMoisture}%</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-1 w-full bg-gray-900 rounded-full mt-2">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${farm.soilMoisture}%` }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">Target: 60-75%</p>
              </CardContent>
            </Card>

            <Card className="bg-[#111] border-gray-800 shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Thermometer className="w-12 h-12 text-orange-400" />
              </div>
              <CardHeader className="pb-2">
                <CardDescription className="text-orange-400 font-medium">Temperature</CardDescription>
                <CardTitle className="text-4xl text-white">{farm.temperature}°C</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                   <TrendingUp className="w-3 h-3 text-green-400" />
                   <span>2°C higher than yesterday</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#111] border-gray-800 shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Wind className="w-12 h-12 text-cyan-400" />
              </div>
              <CardHeader className="pb-2">
                <CardDescription className="text-cyan-400 font-medium">Humidity</CardDescription>
                <CardTitle className="text-4xl text-white">{farm.humidity}%</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-gray-500 mt-2">Optimal conditions for {farm.fields[0]?.cropType || 'crops'}</p>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Analytics Chart */}
          <Card className="bg-[#111] border-gray-800 shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl text-white">Sensor Analytics</CardTitle>
                <CardDescription className="text-gray-400">Historical data trends over time</CardDescription>
              </div>
              <div className="flex gap-2">
                 <Badge variant="outline" className="cursor-pointer hover:bg-gray-800 text-white transition-colors border-gray-700">Moisture</Badge>
                 <Badge variant="outline" className="cursor-pointer hover:bg-gray-800 text-white transition-colors border-gray-700">Temp</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[350px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SENSOR_HISTORY}>
                    <defs>
                      <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                    <XAxis dataKey="time" stroke="#444" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#444" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#000', border: '1px solid #333', borderRadius: '8px', color: '#fff' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="moisture" stroke="#3B82F6" fillOpacity={1} fill="url(#colorMoisture)" strokeWidth={3} />
                    <Line type="monotone" dataKey="temp" stroke="#F59E0B" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Added Margin for the Column */}
        <div className="lg:col-span-1 space-y-8">
            <Card className="bg-[#111] border-gray-800 border-l-4 border-l-[#48D87D] shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-[#48D87D]" />
                  Crop Fields
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {farm.fields.map((field, idx) => (
                    <div key={idx} className="bg-gray-900/50 p-4 rounded-lg border border-gray-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-bold">{field.fieldName}</span>
                        <Badge className="bg-[#48D87D]/10 text-[#48D87D] border-none">
                          {field.cropType}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
                        <div className="flex items-center gap-1">
                          <Maximize className="w-3 h-3" />
                          {field.fieldArea} acres
                        </div>
                        <div className="flex items-center gap-1">
                          <Shield className="w-3 h-3" />
                          {field.soilType} Soil
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-400 leading-relaxed italic mt-4">
                  "Rotate {farm.fields[0]?.cropType || 'crops'} with legumes in the next cycle to restore soil nitrogen naturally."
                </p>
                <button className="w-full mt-6 py-3 border border-gray-800 rounded-lg text-sm text-gray-300 hover:bg-gray-900 transition-all font-medium">
                  View Crop Guide
                </button>
              </CardContent>
            </Card>

           {/* Quick Actions / Checklist */}
           <Card className="bg-[#111] border-gray-800 shadow-xl">
              <CardHeader>
                <CardTitle className="text-lg text-white">Maintenance Task</CardTitle>
                <CardDescription className="text-gray-400">Active tasks for this farm</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { task: 'Check irrigation valves', done: true },
                  { task: 'Apply organic fertilizer', done: false },
                  { task: 'Inspect for pests (south zone)', done: false },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded border ${item.done ? 'bg-[#48D87D] border-[#48D87D]' : 'border-gray-700'} flex items-center justify-center`}>
                      {item.done && <CheckCircle className="w-4 h-4 text-black" />}
                    </div>
                    <span className={`text-sm ${item.done ? 'text-gray-500 line-through' : 'text-gray-300'}`}>{item.task}</span>
                  </div>
                ))}
              </CardContent>
           </Card>

           {/* Help / Expert Section */}
           <Card className="bg-gradient-to-br from-[#111] to-gray-950 border-gray-800 shadow-xl p-6">
              <div className="bg-[#48D87D]/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-[#48D87D]" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Need Help?</h3>
              <p className="text-sm text-gray-400 mb-6">Connect with a certified agronomist for personalized advice for {farm.name}.</p>
              <Button className="w-full bg-white/5 border border-gray-800 text-white hover:bg-white/10">
                Contact Expert
              </Button>
           </Card>
        </div>
      </div>

      {/* Edit Farm Modal */}
      {farm && (
        <AddFarmModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleUpdateFarm}
          editingFarm={farm as unknown as Farm}
        />
      )}
    </div>
  );
}
