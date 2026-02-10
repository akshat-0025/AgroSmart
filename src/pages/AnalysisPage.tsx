import { useState, useEffect, useMemo } from 'react';
import { 
  Brain, Sprout, Bug, Droplets, Package, TrendingUp, Download, ChevronRight,
  Calculator, DollarSign, BarChart3, CloudRain, Thermometer, Ruler, FlaskConical 
} from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Progress } from '@/app/components/ui/progress';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';
import { WEATHER_CONFIG } from '@/config/weatherConfig';

// Mock data (sync with FarmsPage.tsx)
const FARMS_DATA = [
  {
    id: '1',
    name: 'Awadh Sona Farm',
    location: 'Lucknow, UP',
    fields: [
      { fieldName: 'North Zone', cropType: 'Wheat', fieldArea: 3.5, soilType: 'Alluvial' },
      { fieldName: 'East Zone', cropType: 'Rice', fieldArea: 1.5, soilType: 'Alluvial' },
    ],
    health: 'healthy',
    coordinates: [26.8467, 80.9462],
  },
  {
    id: '2',
    name: 'Gomti Organic Fields',
    location: 'Sitapur, UP',
    fields: [
      { fieldName: 'Block A', cropType: 'Sugarcane', fieldArea: 2, soilType: 'Loamy' },
      { fieldName: 'Block B', cropType: 'Barley', fieldArea: 1, soilType: 'Loamy' },
    ],
    health: 'warning',
    coordinates: [27.5614, 80.6778],
  },
  {
    id: '3',
    name: 'Sitapur Harvest',
    location: 'Kanpur, UP',
    fields: [
      { fieldName: 'Main Plot', cropType: 'Wheat', fieldArea: 2.5, soilType: 'Clay' },
      { fieldName: 'Side Plot', cropType: 'Potato', fieldArea: 1.5, soilType: 'Clay' },
    ],
    health: 'critical',
    coordinates: [26.4499, 80.3319],
  },
  {
    id: '4',
    name: 'Lakhnawi Field',
    location: 'Barabanki, UP',
    fields: [
      { fieldName: 'Sector 1', cropType: 'Rice', fieldArea: 4, soilType: 'Black' },
      { fieldName: 'Sector 2', cropType: 'Mentha', fieldArea: 2, soilType: 'Black' },
    ],
    health: 'healthy',
    coordinates: [26.9189, 81.1895],
  },
];

interface RecommendationCardProps {
  title: string;
  description: string;
  confidence: number;
  icon: React.ReactNode;
  severity?: 'success' | 'warning' | 'critical';
  details: string[];
  action?: string;
}

function RecommendationCard({
  title,
  description,
  confidence,
  icon,
  severity = 'success',
  details,
  action,
}: RecommendationCardProps) {
  const [expanded, setExpanded] = useState(false);

  const getSeverityColor = () => {
    switch (severity) {
      case 'success':
        return 'border-green-500/20 bg-green-500/5';
      case 'warning':
        return 'border-yellow-500/20 bg-yellow-500/5';
      case 'critical':
        return 'border-red-500/20 bg-red-500/5';
    }
  };

  const getConfidenceColor = () => {
    if (confidence >= 80) return 'bg-green-500';
    if (confidence >= 60) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  return (
    <div className={`${getSeverityColor()} border rounded-xl p-6`}>
      <div className="flex items-start gap-4 mb-4">
        <div className="bg-[#1a1a1a] p-3 rounded-lg">{icon}</div>
        <div className="flex-1">
          <h3 className="text-xl text-white mb-2">{title}</h3>
          <p className="text-gray-400 text-sm mb-3">{description}</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Confidence Score</span>
              <span className="text-white">{confidence}%</span>
            </div>
            <Progress value={confidence} className={`h-2 ${getConfidenceColor()}`} />
          </div>
        </div>
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-gray-800">
          <h4 className="text-white text-sm mb-3">Details:</h4>
          <ul className="space-y-2 mb-4">
            {details.map((detail, index) => (
              <li key={index} className="text-gray-400 text-sm flex items-start gap-2">
                <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#48D87D]" />
                {detail}
              </li>
            ))}
          </ul>
          {action && (
            <Button className="bg-[#48D87D] hover:bg-[#3bc56d] text-black w-full">
              {action}
            </Button>
          )}
        </div>
      )}

      <Button
        onClick={() => setExpanded(!expanded)}
        variant="ghost"
        className="w-full mt-4 text-[#48D87D] hover:text-[#3bc56d] hover:bg-[#48D87D]/10"
      >
        {expanded ? 'Show Less' : 'View Details'}
      </Button>
    </div>
  );
}

export default function AnalysisPage() {
  const [selectedFarm, setSelectedFarm] = useState('1'); // Default to first farm
  const [selectedCrop, setSelectedCrop] = useState('all');

  // Predictive Report State
  const [inputs, setInputs] = useState({
    area: '5',
    rainfall: '0',
    temperature: '0',
    currentCost: '50000',
    fertilizer: '200',
    lastPrice: '450',
  });

  const [isLoadingWeather, setIsLoadingWeather] = useState(false);

  // Sync data whenever selectedFarm changes
  useEffect(() => {
    const farm = FARMS_DATA.find(f => f.id === selectedFarm);
    if (farm) {
      // Calculate Area
      const totalArea = farm.fields.reduce((acc, field) => acc + field.fieldArea, 0);
      
      // Fetch Weather for automation
      const fetchWeather = async () => {
        setIsLoadingWeather(true);
        try {
          const query = `${farm.coordinates[0]},${farm.coordinates[1]}`;
          const url = `${WEATHER_CONFIG.API_URL}?key=${WEATHER_CONFIG.API_KEY}&q=${query}&days=1&aqi=no&alerts=no`;
          const response = await fetch(url);
          if (response.ok) {
            const data = await response.json();
            setInputs(prev => ({
              ...prev,
              area: totalArea.toString(),
              temperature: Math.round(data.current.temp_c).toString(),
              rainfall: (data.current.precip_mm || 0).toString(),
            }));
          }
        } catch (err) {
          console.error("Analysis weather fetch error:", err);
          // Fallback if weather fails
          setInputs(prev => ({ ...prev, area: totalArea.toString() }));
        } finally {
          setIsLoadingWeather(false);
        }
      };

      fetchWeather();
    }
  }, [selectedFarm]);

  const [prediction, setPrediction] = useState<{
    yield: number;
    profit: number;
    marketPrice: number;
  } | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateReport = () => {
    setIsGenerating(true);
    
    // Simulate complex AI calculation
    setTimeout(() => {
      const area = parseFloat(inputs.area) || 0;
      const rainfall = parseFloat(inputs.rainfall) || 0;
      const temp = parseFloat(inputs.temperature) || 0;
      const fertilizer = parseFloat(inputs.fertilizer) || 0;
      const cost = parseFloat(inputs.currentCost) || 0;
      const lastPrice = parseFloat(inputs.lastPrice) || 0;

      // Mock Predictive Logic
      const yieldPerAcre = 20 + (fertilizer * 0.5) + (rainfall * 0.1) - (Math.abs(temp - 25) * 0.5);
      const predictedYield = area * yieldPerAcre;
      const predictedMarketPrice = lastPrice * (1 + (Math.random() * 0.1)); // Random slight increase/decrease
      const predictedProfit = (predictedYield * predictedMarketPrice) - cost;

      setPrediction({
        yield: Math.round(predictedYield * 100) / 100,
        profit: Math.round(predictedProfit * 100) / 100,
        marketPrice: Math.round(predictedMarketPrice * 100) / 100,
      });
      setIsGenerating(false);
    }, 1500);
  };

  const recommendations = {
    crops: [
      {
        title: 'Plant Maize This Season',
        description: 'Based on soil conditions and weather patterns, maize is highly recommended for North Field Farm.',
        confidence: 92,
        details: [
          'Soil pH level (6.5) is optimal for maize cultivation',
          'Current moisture levels support healthy germination',
          'Weather forecast shows ideal rainfall distribution',
          'Expected yield: 8-10 tons per hectare',
          'Best planting window: Next 2 weeks',
        ],
        action: 'View Planting Guide',
      },
      {
        title: 'Consider Rotation with Legumes',
        description: 'Soil nutrient analysis suggests rotating with soybeans or beans to restore nitrogen.',
        confidence: 85,
        details: [
          'Nitrogen levels are below optimal range',
          'Legumes will naturally restore soil fertility',
          'Reduces need for synthetic fertilizers',
          'Improves soil structure and health',
          'Recommended rotation period: 1 season',
        ],
        action: 'Learn More',
      },
    ],
    diseases: [
      {
        title: 'Early Blight Risk Detected',
        description: 'Environmental conditions in East Valley Ranch indicate increased risk of early blight.',
        confidence: 78,
        severity: 'warning' as const,
        details: [
          'High humidity levels (75%) favor fungal growth',
          'Temperature range (24-28°C) supports pathogen development',
          'Previous crop history shows susceptibility',
          'Recommended action: Apply preventive fungicide',
          'Monitor leaves for brown spots with concentric rings',
        ],
        action: 'View Treatment Options',
      },
    ],
    irrigation: [
      {
        title: 'Increase Irrigation for Zone A',
        description: 'Soil moisture sensors indicate water stress in the northern zone.',
        confidence: 88,
        severity: 'warning' as const,
        details: [
          'Current moisture level: 32% (Critical)',
          'Recommended target: 50-60%',
          'Suggested irrigation: 25mm over next 3 days',
          'Best timing: Early morning (6-8 AM)',
          'Expected improvement: 2-3 days',
        ],
        action: 'Schedule Irrigation',
      },
      {
        title: 'Reduce Watering in Zone C',
        description: 'Moisture levels are above optimal range, risking root diseases.',
        confidence: 82,
        details: [
          'Current moisture level: 82% (Too High)',
          'Recommended target: 60-70%',
          'Risk: Root rot and fungal diseases',
          'Action: Pause irrigation for 4-5 days',
          'Improve drainage in affected areas',
        ],
        action: 'Adjust Schedule',
      },
    ],
    fertilizer: [
      {
        title: 'Apply Nitrogen-Rich Fertilizer',
        description: 'Soil analysis reveals nitrogen deficiency affecting crop growth.',
        confidence: 90,
        details: [
          'Current nitrogen level: Low (15 ppm)',
          'Recommended application: Urea (46-0-0)',
          'Application rate: 200 kg per hectare',
          'Timing: Apply 2 weeks after planting',
          'Expected yield increase: 15-20%',
        ],
        action: 'Buy Fertilizer',
      },
    ],
  };

  const handleExportReport = () => {
    alert('Exporting analysis report as PDF...');
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl text-white mb-2 font-bold leading-tight">Analysis & Recommendations</h1>
            <p className="text-gray-400">
              AI-driven insights to optimize your farms and crops
            </p>
          </div>
          <Button
            onClick={handleExportReport}
            variant="outline"
            className="border-gray-700 text-black hover:bg-[#1a1a1a] hover:text-[#48D87D] sm:w-auto"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select value={selectedFarm} onValueChange={setSelectedFarm}>
            <SelectTrigger className="bg-[#1a1a1a] border-gray-800 text-white">
              <SelectValue placeholder="Select Farm" />
            </SelectTrigger>
            <SelectContent className="bg-[#1a1a1a] border-gray-800">
              {FARMS_DATA.map(farm => (
                <SelectItem key={farm.id} value={farm.id} className="text-white focus:bg-[#2a2a2a]">
                  {farm.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedCrop} onValueChange={setSelectedCrop}>
            <SelectTrigger className="bg-[#1a1a1a] border-gray-800 text-white">
              <SelectValue placeholder="Select Crop" />
            </SelectTrigger>
            <SelectContent className="bg-[#1a1a1a] border-gray-800">
              <SelectItem value="all" className="text-white focus:bg-[#2a2a2a]">
                All Crops
              </SelectItem>
              <SelectItem value="corn" className="text-white focus:bg-[#2a2a2a]">
                Corn
              </SelectItem>
              <SelectItem value="wheat" className="text-white focus:bg-[#2a2a2a]">
                Wheat
              </SelectItem>
              <SelectItem value="soybean" className="text-white focus:bg-[#2a2a2a]">
                Soybean
              </SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="30d">
            <SelectTrigger className="bg-[#1a1a1a] border-gray-800 text-white">
              <SelectValue placeholder="Data Period" />
            </SelectTrigger>
            <SelectContent className="bg-[#1a1a1a] border-gray-800">
              <SelectItem value="7d" className="text-white focus:bg-[#2a2a2a]">
                Last 7 Days
              </SelectItem>
              <SelectItem value="30d" className="text-white focus:bg-[#2a2a2a]">
                Last 30 Days
              </SelectItem>
              <SelectItem value="90d" className="text-white focus:bg-[#2a2a2a]">
                Last 90 Days
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Predictive Analysis Section */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-green-500/20 rounded-lg">
            <Calculator className="h-6 w-6 text-green-400" />
          </div>
          <h2 className="text-2xl text-white font-bold">Predictive Yield & Profit Report</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Form */}
          <Card className="lg:col-span-5 bg-gray-900/50 border-gray-800 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg text-white font-bold">Parameters</CardTitle>
              <CardDescription>Enter your farm data for precise AI forecasting</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-400 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2"><Ruler className="w-3 h-3" /> Field Area (Acres)</span>
                    <Badge variant="outline" className="text-[9px] uppercase border-green-500/30 text-green-400 py-0 h-4">Live Farm Data</Badge>
                  </Label>
                  <Input 
                    type="number" 
                    placeholder="e.g. 5"
                    className="bg-black/30 border-gray-800 text-gray-400 focus:border-green-500 cursor-not-allowed"
                    value={inputs.area}
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-400 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2"><CloudRain className="w-3 h-3" /> Rainfall (mm)</span>
                    <Badge variant="outline" className="text-[9px] uppercase border-blue-500/30 text-blue-400 py-0 h-4">Live Weather</Badge>
                  </Label>
                  <Input 
                    type="text" 
                    placeholder="e.g. 150"
                    className="bg-black/30 border-gray-800 text-gray-400 focus:border-green-500 cursor-not-allowed"
                    value={isLoadingWeather ? '...' : inputs.rainfall}
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-400 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2"><Thermometer className="w-3 h-3" /> Temp (°C)</span>
                    <Badge variant="outline" className="text-[9px] uppercase border-blue-500/30 text-blue-400 py-0 h-4">Live Weather</Badge>
                  </Label>
                  <Input 
                    type="text" 
                    placeholder="e.g. 28"
                    className="bg-black/30 border-gray-800 text-gray-400 focus:border-green-500 cursor-not-allowed"
                    value={isLoadingWeather ? '...' : inputs.temperature}
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-400 flex items-center gap-2">
                    <FlaskConical className="w-3 h-3" /> Fertilizer (kg)
                  </Label>
                  <Input 
                    type="number" 
                    placeholder="e.g. 200"
                    className="bg-black/50 border-gray-800 text-white focus:border-green-500"
                    value={inputs.fertilizer}
                    onChange={(e) => setInputs({...inputs, fertilizer: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-400 flex items-center gap-2">
                    <DollarSign className="w-3 h-3" /> Current Cost (₹)
                  </Label>
                  <Input 
                    type="number" 
                    placeholder="e.g. 50000"
                    className="bg-black/50 border-gray-800 text-white focus:border-green-500"
                    value={inputs.currentCost}
                    onChange={(e) => setInputs({...inputs, currentCost: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-400 flex items-center gap-2">
                    <BarChart3 className="w-3 h-3" /> Last Price (₹)
                  </Label>
                  <Input 
                    type="number" 
                    placeholder="e.g. 450"
                    className="bg-black/50 border-gray-800 text-white focus:border-green-500"
                    value={inputs.lastPrice}
                    onChange={(e) => setInputs({...inputs, lastPrice: e.target.value})}
                  />
                </div>
              </div>
              <Button 
                onClick={handleGenerateReport}
                disabled={isGenerating}
                className="w-full bg-green-500 hover:bg-green-600 text-black font-bold h-11"
              >
                {isGenerating ? (
                   <motion.div
                     animate={{ rotate: 360 }}
                     transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                     className="mr-2"
                   >
                     <Brain className="w-4 h-4" />
                   </motion.div>
                ) : <Brain className="w-4 h-4 mr-2" />}
                {isGenerating ? 'Analyzing Patterns...' : 'Generate Predictive Report'}
              </Button>
            </CardContent>
          </Card>

          {/* Results Display */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {prediction ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="grid grid-cols-1 gap-6"
                >
                  <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-2xl p-8 backdrop-blur-md relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                      <TrendingUp className="w-32 h-32 text-green-400" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
                      <BarChart3 className="text-green-400" /> Forecast Analysis
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="space-y-2">
                        <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Predicted Yield</p>
                        <p className="text-3xl font-black text-white">{prediction.yield}<span className="text-lg font-normal text-gray-500 ml-1">tons</span></p>
                        <div className="flex items-center gap-1 text-green-400 text-xs font-bold">
                          <TrendingUp className="w-3 h-3" /> +12% from avg
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Market Price</p>
                        <p className="text-3xl font-black text-white">₹{prediction.marketPrice}</p>
                        <p className="text-xs text-blue-400 font-bold">Estimated trend</p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Predicted Profit</p>
                        <p className="text-3xl font-black text-green-400">₹{prediction.profit.toLocaleString()}</p>
                        <p className="text-xs text-gray-500 font-medium">Net after expenses</p>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-green-500/20 flex flex-wrap gap-4">
                      <Badge className="bg-green-500/30 text-green-400 border-0 px-3 py-1">High Confidence</Badge>
                      <Badge className="bg-blue-500/30 text-blue-400 border-0 px-3 py-1">Weather Optimized</Badge>
                      <Badge className="bg-purple-500/30 text-purple-400 border-0 px-3 py-1">AI Verified</Badge>
                    </div>
                  </div>
                  
                  <Card className="bg-gray-950 border-gray-800">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3">
                        <Brain className="w-5 h-5 text-purple-400 mt-1" />
                        <div>
                          <h4 className="text-white font-bold mb-1">AI Recommendation</h4>
                          <p className="text-sm text-gray-400 italic">
                            "The predictive model suggests that with current rainfall levels, increasing nitrogen-based fertilizer by 15% could yield an additional ₹{Math.round(prediction.profit * 0.08).toLocaleString()} in revenue."
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full min-h-[300px] border-2 border-dashed border-gray-800 rounded-2xl flex flex-col items-center justify-center text-center p-8 bg-black/20"
                >
                  <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mb-4">
                    <BarChart3 className="w-8 h-8 text-gray-600" />
                  </div>
                  <h3 className="text-xl text-white font-bold mb-2">Ready to Analyze</h3>
                  <p className="text-gray-500 max-w-sm">
                    Fill in the parameters on the left and click "Generate Report" to see your predicted farm performance.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* AI Insights Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Brain className="h-5 w-5 text-purple-400" />
            <span className="text-gray-400 text-sm">AI Analysis</span>
          </div>
          <p className="text-3xl text-white mb-1">12</p>
          <p className="text-gray-500 text-xs">Active Recommendations</p>
        </div>
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="h-5 w-5 text-green-400" />
            <span className="text-gray-400 text-sm">Avg Confidence</span>
          </div>
          <p className="text-3xl text-white mb-1">86%</p>
          <p className="text-gray-500 text-xs">High Reliability</p>
        </div>
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Bug className="h-5 w-5 text-red-400" />
            <span className="text-gray-400 text-sm">Alerts</span>
          </div>
          <p className="text-3xl text-white mb-1">3</p>
          <p className="text-gray-500 text-xs">Require Attention</p>
        </div>
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Sprout className="h-5 w-5 text-[#48D87D]" />
            <span className="text-gray-400 text-sm">Crops Analyzed</span>
          </div>
          <p className="text-3xl text-white mb-1">6</p>
          <p className="text-gray-500 text-xs">Across All Farms</p>
        </div>
      </div>

      {/* Crop Recommendations */}
      <div className="mb-8">
        <h2 className="text-2xl text-white mb-4 flex items-center gap-2 font-semibold">
          <Sprout className="h-6 w-6 text-[#48D87D]" />
          Crop Recommendations
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {recommendations.crops.map((rec, index) => (
            <RecommendationCard
              key={index}
              title={rec.title}
              description={rec.description}
              confidence={rec.confidence}
              icon={<Sprout className="h-6 w-6 text-[#48D87D]" />}
              details={rec.details}
              action={rec.action}
            />
          ))}
        </div>
      </div>

      {/* Disease Predictions */}
      <div className="mb-8">
        <h2 className="text-2xl text-white mb-4 flex items-center gap-2 font-semibold">
          <Bug className="h-6 w-6 text-red-400" />
          Disease Predictions
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {recommendations.diseases.map((rec, index) => (
            <RecommendationCard
              key={index}
              title={rec.title}
              description={rec.description}
              confidence={rec.confidence}
              severity={rec.severity}
              icon={<Bug className="h-6 w-6 text-red-400" />}
              details={rec.details}
              action={rec.action}
            />
          ))}
        </div>
      </div>

      {/* Irrigation Suggestions */}
      <div className="mb-8">
        <h2 className="text-2xl text-white mb-4 flex items-center gap-2 font-semibold">
          <Droplets className="h-6 w-6 text-blue-400" />
          Irrigation Suggestions
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {recommendations.irrigation.map((rec, index) => (
            <RecommendationCard
              key={index}
              title={rec.title}
              description={rec.description}
              confidence={rec.confidence}
              severity={rec.severity}
              icon={<Droplets className="h-6 w-6 text-blue-400" />}
              details={rec.details}
              action={rec.action}
            />
          ))}
        </div>
      </div>

      {/* Fertilizer Advice */}
      <div className="mb-8">
        <h2 className="text-2xl text-white mb-4 flex items-center gap-2 font-semibold">
          <Package className="h-6 w-6 text-green-400" />
          Fertilizer Advice
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {recommendations.fertilizer.map((rec, index) => (
            <RecommendationCard
              key={index}
              title={rec.title}
              description={rec.description}
              confidence={rec.confidence}
              icon={<Package className="h-6 w-6 text-green-400" />}
              details={rec.details}
              action={rec.action}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
