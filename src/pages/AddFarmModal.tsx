import { useState } from 'react';
import { X, MapPin, Sprout, Maximize } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/app/components/ui/dialog';
import type { Farm } from './FarmCard';

interface AddFarmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (farm: Omit<Farm, 'id' | 'lastUpdated'>) => void;
  editingFarm?: Farm | null;
}

export default function AddFarmModal({
  isOpen,
  onClose,
  onSave,
  editingFarm,
}: AddFarmModalProps) {
  const [formData, setFormData] = useState({
    name: editingFarm?.name || '',
    location: editingFarm?.location || '',
    size: '',
    primaryCrop: editingFarm?.crops[0] || '',
    additionalCrops: editingFarm?.crops.slice(1).join(', ') || '',
    latitude: editingFarm?.coordinates[0].toString() || '',
    longitude: editingFarm?.coordinates[1].toString() || '',
  });

  const [errors, setErrors] = useState({
    name: '',
    location: '',
    size: '',
    primaryCrop: '',
    latitude: '',
    longitude: '',
  });

  const handleReset = () => {
    setFormData({
      name: editingFarm?.name || '',
      location: editingFarm?.location || '',
      size: '',
      primaryCrop: editingFarm?.crops[0] || '',
      additionalCrops: editingFarm?.crops.slice(1).join(', ') || '',
      latitude: editingFarm?.coordinates[0].toString() || '',
      longitude: editingFarm?.coordinates[1].toString() || '',
    });
    setErrors({
      name: '',
      location: '',
      size: '',
      primaryCrop: '',
      latitude: '',
      longitude: '',
    });
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const validateForm = () => {
    const newErrors = {
      name: '',
      location: '',
      size: '',
      primaryCrop: '',
      latitude: '',
      longitude: '',
    };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Farm name is required';
      isValid = false;
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
      isValid = false;
    }

    if (!formData.size || parseFloat(formData.size) <= 0) {
      newErrors.size = 'Please enter a valid size';
      isValid = false;
    }

    if (!formData.primaryCrop.trim()) {
      newErrors.primaryCrop = 'Primary crop is required';
      isValid = false;
    }

    if (!formData.latitude || isNaN(parseFloat(formData.latitude))) {
      newErrors.latitude = 'Valid latitude required';
      isValid = false;
    }

    if (!formData.longitude || isNaN(parseFloat(formData.longitude))) {
      newErrors.longitude = 'Valid longitude required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Combine crops
    const crops = [formData.primaryCrop.trim()];
    if (formData.additionalCrops.trim()) {
      const additional = formData.additionalCrops
        .split(',')
        .map((c) => c.trim())
        .filter((c) => c);
      crops.push(...additional);
    }

    const farmData: Omit<Farm, 'id' | 'lastUpdated'> = {
      name: formData.name.trim(),
      location: formData.location.trim(),
      crops,
      health: 'healthy',
      soilMoisture: Math.floor(Math.random() * 30) + 50, // 50-80%
      temperature: Math.floor(Math.random() * 10) + 20, // 20-30°C
      humidity: Math.floor(Math.random() * 20) + 60, // 60-80%
      coordinates: [parseFloat(formData.latitude), parseFloat(formData.longitude)],
    };

    onSave(farmData);
    handleClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-[#1a1a1a] border-gray-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {editingFarm ? 'Edit Farm' : 'Add New Farm'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Farm Name */}
          <div className="space-y-2">
            <Label htmlFor="farmName" className="text-white">
              Farm Name *
            </Label>
            <div className="relative">
              <Sprout className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                id="farmName"
                placeholder="e.g., North Field Farm"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`pl-10 bg-[#0a0a0a] border-gray-800 text-white placeholder:text-gray-500 focus:border-[#48D87D] ${
                  errors.name ? 'border-red-500' : ''
                }`}
              />
            </div>
            {errors.name && <p className="text-sm text-red-400">{errors.name}</p>}
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location" className="text-white">
              Location / Address *
            </Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                id="location"
                placeholder="e.g., Springfield, IL"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className={`pl-10 bg-[#0a0a0a] border-gray-800 text-white placeholder:text-gray-500 focus:border-[#48D87D] ${
                  errors.location ? 'border-red-500' : ''
                }`}
              />
            </div>
            {errors.location && <p className="text-sm text-red-400">{errors.location}</p>}
          </div>

          {/* GPS Coordinates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="latitude" className="text-white">
                Latitude *
              </Label>
              <Input
                id="latitude"
                type="number"
                step="any"
                placeholder="e.g., 40.7128"
                value={formData.latitude}
                onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                className={`bg-[#0a0a0a] border-gray-800 text-white placeholder:text-gray-500 focus:border-[#48D87D] ${
                  errors.latitude ? 'border-red-500' : ''
                }`}
              />
              {errors.latitude && (
                <p className="text-sm text-red-400">{errors.latitude}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitude" className="text-white">
                Longitude *
              </Label>
              <Input
                id="longitude"
                type="number"
                step="any"
                placeholder="e.g., -74.0060"
                value={formData.longitude}
                onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                className={`bg-[#0a0a0a] border-gray-800 text-white placeholder:text-gray-500 focus:border-[#48D87D] ${
                  errors.longitude ? 'border-red-500' : ''
                }`}
              />
              {errors.longitude && (
                <p className="text-sm text-red-400">{errors.longitude}</p>
              )}
            </div>
          </div>

          {/* Farm Size */}
          <div className="space-y-2">
            <Label htmlFor="size" className="text-white">
              Farm Size (acres) *
            </Label>
            <div className="relative">
              <Maximize className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                id="size"
                type="number"
                step="0.1"
                placeholder="e.g., 50"
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                className={`pl-10 bg-[#0a0a0a] border-gray-800 text-white placeholder:text-gray-500 focus:border-[#48D87D] ${
                  errors.size ? 'border-red-500' : ''
                }`}
              />
            </div>
            {errors.size && <p className="text-sm text-red-400">{errors.size}</p>}
          </div>

          {/* Primary Crop */}
          <div className="space-y-2">
            <Label htmlFor="primaryCrop" className="text-white">
              Primary Crop *
            </Label>
            <Input
              id="primaryCrop"
              placeholder="e.g., Corn"
              value={formData.primaryCrop}
              onChange={(e) =>
                setFormData({ ...formData, primaryCrop: e.target.value })
              }
              className={`bg-[#0a0a0a] border-gray-800 text-white placeholder:text-gray-500 focus:border-[#48D87D] ${
                errors.primaryCrop ? 'border-red-500' : ''
              }`}
            />
            {errors.primaryCrop && (
              <p className="text-sm text-red-400">{errors.primaryCrop}</p>
            )}
          </div>

          {/* Additional Crops */}
          <div className="space-y-2">
            <Label htmlFor="additionalCrops" className="text-white">
              Additional Crops (optional)
            </Label>
            <Input
              id="additionalCrops"
              placeholder="e.g., Wheat, Soybean (comma-separated)"
              value={formData.additionalCrops}
              onChange={(e) =>
                setFormData({ ...formData, additionalCrops: e.target.value })
              }
              className="bg-[#0a0a0a] border-gray-800 text-white placeholder:text-gray-500 focus:border-[#48D87D]"
            />
            <p className="text-xs text-gray-500">
              Separate multiple crops with commas
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1 border-gray-700 text-gray-300 hover:bg-[#2a2a2a] hover:text-white"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-[#48D87D] hover:bg-[#3bc56d] text-black"
            >
              {editingFarm ? 'Save Changes' : 'Add Farm'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
