import { useState } from 'react';
import { Brain, Sprout, Bug, Droplets, Package, TrendingUp, Download, ChevronRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Progress } from '@/app/components/ui/progress';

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
  const [selectedFarm, setSelectedFarm] = useState('all');
  const [selectedCrop, setSelectedCrop] = useState('all');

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
