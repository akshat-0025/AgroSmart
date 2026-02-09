import { useState } from 'react';
import { Droplets, Thermometer, Wind, Leaf, TrendingUp, Download, AlertTriangle } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/app/components/ui/tabs';

// Mock sensor data
const generateTimeSeriesData = (days: number) => {
  const data = [];
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setHours(date.getHours() - i);
    data.push({
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      moisture: Math.floor(Math.random() * 30) + 50,
      temperature: Math.floor(Math.random() * 10) + 20,
      humidity: Math.floor(Math.random() * 20) + 60,
      ph: (Math.random() * 2 + 5.5).toFixed(1),
    });
  }
  return data;
};

const historicalData = generateTimeSeriesData(24);

interface SensorCardProps {
  title: string;
  value: string | number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  icon: React.ReactNode;
  change?: string;
  onClick?: () => void;
}

function SensorCard({ title, value, unit, status, icon, change, onClick }: SensorCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'normal':
        return 'border-green-500/20 bg-green-500/5';
      case 'warning':
        return 'border-yellow-500/20 bg-yellow-500/5';
      case 'critical':
        return 'border-red-500/20 bg-red-500/5';
    }
  };

  const getStatusIndicator = () => {
    switch (status) {
      case 'normal':
        return <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />;
      case 'warning':
        return <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />;
      case 'critical':
        return <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'normal':
        return <span className="text-green-400 text-xs">Normal</span>;
      case 'warning':
        return <span className="text-yellow-400 text-xs">Low</span>;
      case 'critical':
        return <span className="text-red-400 text-xs">Critical</span>;
    }
  };

  return (
    <div
      onClick={onClick}
      className={`${getStatusColor()} border rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="bg-[#1a1a1a] p-3 rounded-lg">{icon}</div>
        {getStatusIndicator()}
      </div>
      <h3 className="text-gray-400 text-sm mb-2">{title}</h3>
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl text-white">
          {value}
          <span className="text-lg text-gray-400">{unit}</span>
        </span>
      </div>
      <div className="flex items-center justify-between">
        {getStatusText()}
        {change && <span className="text-xs text-gray-500">{change}</span>}
      </div>
    </div>
  );
}

export default function SensorsPage() {
  const [selectedFarm, setSelectedFarm] = useState('all');
  const [timeRange, setTimeRange] = useState('24h');
  const [activeChart, setActiveChart] = useState('moisture');

  const liveData = {
    moisture: { value: 45, status: 'warning' as const, change: '-5% from yesterday' },
    temperature: { value: 28, status: 'normal' as const, change: '+2°C from yesterday' },
    humidity: { value: 75, status: 'normal' as const, change: '+3% from yesterday' },
    ph: { value: 6.5, status: 'normal' as const, change: 'Stable' },
  };

  const alerts = [
    {
      id: 1,
      farm: 'North Field Farm',
      sensor: 'Soil Moisture',
      value: '32%',
      status: 'critical' as const,
      timestamp: '10 minutes ago',
    },
    {
      id: 2,
      farm: 'East Valley Ranch',
      sensor: 'Temperature',
      value: '35°C',
      status: 'warning' as const,
      timestamp: '1 hour ago',
    },
    {
      id: 3,
      farm: 'Sunset Acres',
      sensor: 'Soil pH',
      value: '8.2',
      status: 'warning' as const,
      timestamp: '2 hours ago',
    },
  ];

  const handleExport = () => {
    alert('Exporting sensor data as CSV...');
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl text-white mb-2 font-bold">Sensor Data</h1>
            <p className="text-gray-400">
              Monitor soil, temperature, humidity, and crop conditions in real-time
            </p>
          </div>
          <Button
            onClick={handleExport}
            variant="outline"
            className="border-gray-700 text-black hover:bg-[#1a1a1a] hover:text-[#48D87D] sm:w-auto"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select value={selectedFarm} onValueChange={setSelectedFarm}>
            <SelectTrigger className="bg-[#1a1a1a] border-gray-800 text-white">
              <SelectValue placeholder="Select Farm" />
            </SelectTrigger>
            <SelectContent className="bg-[#1a1a1a] border-gray-800">
              <SelectItem value="all" className="text-white focus:bg-[#2a2a2a]">
                All Farms
              </SelectItem>
              <SelectItem value="north" className="text-white focus:bg-[#2a2a2a]">
                North Field Farm
              </SelectItem>
              <SelectItem value="east" className="text-white focus:bg-[#2a2a2a]">
                East Valley Ranch
              </SelectItem>
              <SelectItem value="sunset" className="text-white focus:bg-[#2a2a2a]">
                Sunset Acres
              </SelectItem>
            </SelectContent>
          </Select>

          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="bg-[#1a1a1a] border-gray-800 text-white">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent className="bg-[#1a1a1a] border-gray-800">
              <SelectItem value="24h" className="text-white focus:bg-[#2a2a2a]">
                Last 24 Hours
              </SelectItem>
              <SelectItem value="7d" className="text-white focus:bg-[#2a2a2a]">
                Last 7 Days
              </SelectItem>
              <SelectItem value="30d" className="text-white focus:bg-[#2a2a2a]">
                Last 30 Days
              </SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger className="bg-[#1a1a1a] border-gray-800 text-white">
              <SelectValue placeholder="All Sensor Types" />
            </SelectTrigger>
            <SelectContent className="bg-[#1a1a1a] text-white border-gray-800">
              <SelectItem value="all" className="text-white focus:bg-[#2a2a2a]">
                All Sensors
              </SelectItem>
              <SelectItem value="moisture" className="text-white focus:bg-[#2a2a2a]">
                Soil Moisture
              </SelectItem>
              <SelectItem value="temp" className="text-white focus:bg-[#2a2a2a]">
                Temperature
              </SelectItem>
              <SelectItem value="humidity" className="text-white focus:bg-[#2a2a2a]">
                Humidity
              </SelectItem>
              <SelectItem value="ph" className="text-white focus:bg-[#2a2a2a]">
                Soil pH
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Live Sensor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <SensorCard
          title="Soil Moisture"
          value={liveData.moisture.value}
          unit="%"
          status={liveData.moisture.status}
          icon={<Droplets className="h-6 w-6 text-blue-400" />}
          change={liveData.moisture.change}
          onClick={() => setActiveChart('moisture')}
        />
        <SensorCard
          title="Temperature"
          value={liveData.temperature.value}
          unit="°C"
          status={liveData.temperature.status}
          icon={<Thermometer className="h-6 w-6 text-orange-400" />}
          change={liveData.temperature.change}
          onClick={() => setActiveChart('temperature')}
        />
        <SensorCard
          title="Humidity"
          value={liveData.humidity.value}
          unit="%"
          status={liveData.humidity.status}
          icon={<Wind className="h-6 w-6 text-cyan-400" />}
          change={liveData.humidity.change}
          onClick={() => setActiveChart('humidity')}
        />
        <SensorCard
          title="Soil pH"
          value={liveData.ph.value}
          unit=""
          status={liveData.ph.status}
          icon={<Leaf className="h-6 w-6 text-green-400" />}
          change={liveData.ph.change}
          onClick={() => setActiveChart('ph')}
        />
      </div>

      {/* Historical Charts */}
      <div className="bg-[#1a1a1a] border border-gray-800 rounded-xl p-6 mb-8">
        <h2 className="text-xl text-white mb-6 font-semibold">Historical Data</h2>
        <Tabs value={activeChart} onValueChange={setActiveChart}>
          <TabsList className="bg-[#0a0a0a] border-gray-800 mb-6">
            <TabsTrigger value="moisture" className="data-[state=active]:bg-[#48D87D] text-white data-[state=active]:text-black">
              Soil Moisture
            </TabsTrigger>
            <TabsTrigger value="temperature" className="data-[state=active]:bg-[#48D87D] text-white data-[state=active]:text-black">
              Temperature
            </TabsTrigger>
            <TabsTrigger value="humidity" className="data-[state=active]:bg-[#48D87D] text-white data-[state=active]:text-black">
              Humidity
            </TabsTrigger>
            <TabsTrigger value="ph" className="data-[state=active]:bg-[#48D87D] text-white data-[state=active]:text-black">
              Soil pH
            </TabsTrigger>
          </TabsList>

          <TabsContent value="moisture">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={historicalData}>
                <defs>
                  <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="time" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #333',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="moisture"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#moistureGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </TabsContent>

          {/* Other TabsContent omitted for brevity in mock, but I should probably keep them if they were there */}
          <TabsContent value="temperature">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="time" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #333',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="#f97316"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>
          <TabsContent value="humidity">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={historicalData}>
                <defs>
                  <linearGradient id="humidityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="time" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #333',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="humidity"
                  stroke="#06b6d4"
                  fillOpacity={1}
                  fill="url(#humidityGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </TabsContent>
          <TabsContent value="ph">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="time" stroke="#888" />
                <YAxis stroke="#888" domain={[4, 9]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #333',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="ph"
                  stroke="#48D87D"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>
        </Tabs>
      </div>

      {/* Alerts Section */}
      <div className="bg-[#1a1a1a] border border-gray-800 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <AlertTriangle className="h-5 w-5 text-yellow-500" />
          <h2 className="text-xl text-white font-semibold">Active Alerts</h2>
        </div>
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border cursor-pointer hover:bg-[#0a0a0a] transition-colors ${
                alert.status === 'critical'
                  ? 'border-red-500/20 bg-red-500/5'
                  : 'border-yellow-500/20 bg-yellow-500/5'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        alert.status === 'critical' ? 'bg-red-500' : 'bg-yellow-500'
                      }`}
                    />
                    <h3 className="text-white font-medium">{alert.farm}</h3>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        alert.status === 'critical'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}
                    >
                      {alert.status === 'critical' ? 'Critical' : 'Warning'}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-1">
                    {alert.sensor}: <span className="text-white">{alert.value}</span>
                  </p>
                  <p className="text-gray-500 text-xs">{alert.timestamp}</p>
                </div>
                <TrendingUp className="h-5 w-5 text-gray-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}