import { useState, useEffect } from 'react';
import { MapPin, Sprout } from 'lucide-react';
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
  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: editingFarm?.name || '',
        location: editingFarm?.location || '',
        latitude: editingFarm?.coordinates?.[0]?.toString() || '',
        longitude: editingFarm?.coordinates?.[1]?.toString() || '',
        fieldName: editingFarm?.fields?.[0]?.fieldName || '',
        cropType: editingFarm?.fields?.[0]?.cropType || '',
        fieldArea: editingFarm?.fields?.[0]?.fieldArea?.toString() || '',
        soilType: editingFarm?.fields?.[0]?.soilType || '',
      });
    }
  }, [isOpen, editingFarm]);

  const [formData, setFormData] = useState({
    name: editingFarm?.name || '',
    location: editingFarm?.location || '',
    latitude: editingFarm?.coordinates?.[0]?.toString() || '',
    longitude: editingFarm?.coordinates?.[1]?.toString() || '',
    // Just handling one field for simplicity as per requirements, but structured as an array
    fieldName: editingFarm?.fields?.[0]?.fieldName || '',
    cropType: editingFarm?.fields?.[0]?.cropType || '',
    fieldArea: editingFarm?.fields?.[0]?.fieldArea?.toString() || '',
    soilType: editingFarm?.fields?.[0]?.soilType || '',
  });

  const [errors, setErrors] = useState({
    name: '',
    location: '',
    latitude: '',
    longitude: '',
    fieldName: '',
    cropType: '',
    fieldArea: '',
    soilType: '',
  });

  const handleReset = () => {
    setFormData({
      name: editingFarm?.name || '',
      location: editingFarm?.location || '',
      latitude: editingFarm?.coordinates[0].toString() || '',
      longitude: editingFarm?.coordinates[1].toString() || '',
      fieldName: editingFarm?.fields[0]?.fieldName || '',
      cropType: editingFarm?.fields[0]?.cropType || '',
      fieldArea: editingFarm?.fields[0]?.fieldArea.toString() || '',
      soilType: editingFarm?.fields[0]?.soilType || '',
    });
    setErrors({
      name: '',
      location: '',
      latitude: '',
      longitude: '',
      fieldName: '',
      cropType: '',
      fieldArea: '',
      soilType: '',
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
      latitude: '',
      longitude: '',
      fieldName: '',
      cropType: '',
      fieldArea: '',
      soilType: '',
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

    if (!formData.latitude || isNaN(parseFloat(formData.latitude))) {
      newErrors.latitude = 'Valid latitude required';
      isValid = false;
    }

    if (!formData.longitude || isNaN(parseFloat(formData.longitude))) {
      newErrors.longitude = 'Valid longitude required';
      isValid = false;
    }

    if (!formData.fieldName.trim()) {
      newErrors.fieldName = 'Field name is required';
      isValid = false;
    }

    if (!formData.cropType.trim()) {
      newErrors.cropType = 'Crop type is required';
      isValid = false;
    }

    if (!formData.fieldArea || parseFloat(formData.fieldArea) <= 0) {
      newErrors.fieldArea = 'Valid field area required';
      isValid = false;
    }

    if (!formData.soilType.trim()) {
      newErrors.soilType = 'Soil type is required';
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

    const farmData: Omit<Farm, 'id' | 'lastUpdated'> = {
      name: formData.name.trim(),
      location: formData.location.trim(),
      fields: [
        {
          fieldName: formData.fieldName.trim(),
          cropType: formData.cropType.trim(),
          fieldArea: parseFloat(formData.fieldArea),
          soilType: formData.soilType.trim(),
        }
      ],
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

          {/* Field Details */}
          <div className="border border-gray-800 rounded-lg p-4 space-y-4">
            <h3 className="text-sm font-semibold text-[#48D87D] uppercase tracking-wider">Field Details</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fieldName" className="text-white">Field Name *</Label>
                <Input
                  id="fieldName"
                  placeholder="e.g., North Plot"
                  value={formData.fieldName}
                  onChange={(e) => setFormData({ ...formData, fieldName: e.target.value })}
                  className={`bg-[#0a0a0a] border-gray-800 text-white focus:border-[#48D87D] ${errors.fieldName ? 'border-red-500' : ''}`}
                />
                {errors.fieldName && <p className="text-sm text-red-400">{errors.fieldName}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="cropType" className="text-white">Crop Type *</Label>
                <Input
                  id="cropType"
                  placeholder="e.g., Wheat"
                  value={formData.cropType}
                  onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                  className={`bg-[#0a0a0a] border-gray-800 text-white focus:border-[#48D87D] ${errors.cropType ? 'border-red-500' : ''}`}
                />
                {errors.cropType && <p className="text-sm text-red-400">{errors.cropType}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fieldArea" className="text-white">Field Area (acres) *</Label>
                <Input
                  id="fieldArea"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 5.5"
                  value={formData.fieldArea}
                  onChange={(e) => setFormData({ ...formData, fieldArea: e.target.value })}
                  className={`bg-[#0a0a0a] border-gray-800 text-white focus:border-[#48D87D] ${errors.fieldArea ? 'border-red-500' : ''}`}
                />
                {errors.fieldArea && <p className="text-sm text-red-400">{errors.fieldArea}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="soilType" className="text-white">Soil Type *</Label>
                <Input
                  id="soilType"
                  placeholder="e.g., Black Soil"
                  value={formData.soilType}
                  onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
                  className={`bg-[#0a0a0a] border-gray-800 text-white focus:border-[#48D87D] ${errors.soilType ? 'border-red-500' : ''}`}
                />
                {errors.soilType && <p className="text-sm text-red-400">{errors.soilType}</p>}
              </div>
            </div>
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
