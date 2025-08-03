import React, { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import Button from '../ui/Button';

interface FilterOptions {
  search: string;
  timeSlots: ('morning' | 'afternoon' | 'evening' | 'weekend')[];
  location: ('on-campus' | 'off-campus' | 'all')[];
  payRange: {
    min: number;
    max: number;
  };
  skills: string[];
}

interface JobFilterProps {
  onFilter: (filters: FilterOptions) => void;
  availableSkills: string[];
}

const JobFilter: React.FC<JobFilterProps> = ({ onFilter, availableSkills }) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    timeSlots: [],
    location: ['all'],
    payRange: {
      min: 0,
      max: 50
    },
    skills: []
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFilters = { ...filters, search: e.target.value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleCheckboxChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    filterType: 'timeSlots' | 'location'
  ) => {
    const { value, checked } = e.target;
    
    if (filterType === 'location' && value === 'all') {
      // If 'all' is selected, clear other location selections
      setFilters(prev => ({
        ...prev,
        location: checked ? ['all'] : []
      }));
    } else if (filterType === 'location' && checked) {
      // If another location is selected, remove 'all'
      setFilters(prev => ({
        ...prev,
        location: [...prev.location.filter(item => item !== 'all'), value as 'on-campus' | 'off-campus']
      }));
    } else {
      // For regular checkbox behavior
      setFilters(prev => ({
        ...prev,
        [filterType]: checked
          ? [...prev[filterType], value as any]
          : prev[filterType].filter(item => item !== value)
      }));
    }
  };

  const handlePayRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      payRange: {
        ...prev.payRange,
        [name]: parseInt(value)
      }
    }));
  };

  const handleSkillToggle = (skill: string) => {
    setFilters(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const applyFilters = () => {
    onFilter(filters);
    setIsFilterOpen(false);
  };

  const clearFilters = () => {
    const resetFilters: FilterOptions = {
      search: '',
      timeSlots: [],
      location: ['all'],
      payRange: {
        min: 0,
        max: 50
      },
      skills: []
    };
    
    setFilters(resetFilters);
    onFilter(resetFilters);
  };

  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search for jobs, skills, companies..."
            value={filters.search}
            onChange={handleSearchChange}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary text-sm"
          />
        </div>
        
        <Button
          type="button"
          variant="outline"
          className="sm:w-auto"
          leftIcon={<Filter size={18} />}
          onClick={() => setIsFilterOpen(!isFilterOpen)}
        >
          {isFilterOpen ? 'Hide Filters' : 'Show Filters'}
        </Button>
      </div>
      
      {isFilterOpen && (
        <div className="mt-4 p-4 border border-gray-200 rounded-md shadow-sm bg-white">
          <div className="flex justify-between mb-4">
            <h3 className="text-lg font-medium">Filters</h3>
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm text-primary flex items-center hover:text-primary-dark"
            >
              <X size={16} className="mr-1" />
              Clear all
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Time Slots */}
            <div>
              <h4 className="font-medium mb-2 text-gray-700">Time of Day</h4>
              <div className="space-y-2">
                {(['morning', 'afternoon', 'evening', 'weekend'] as const).map(slot => (
                  <label key={slot} className="flex items-center">
                    <input
                      type="checkbox"
                      value={slot}
                      checked={filters.timeSlots.includes(slot)}
                      onChange={e => handleCheckboxChange(e, 'timeSlots')}
                      className="h-4 w-4 text-primary rounded focus:ring-primary border-gray-300"
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      {slot.charAt(0).toUpperCase() + slot.slice(1)}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Location */}
            <div>
              <h4 className="font-medium mb-2 text-gray-700">Location</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    value="all"
                    checked={filters.location.includes('all')}
                    onChange={e => handleCheckboxChange(e, 'location')}
                    className="h-4 w-4 text-primary rounded focus:ring-primary border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">All Locations</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    value="on-campus"
                    checked={filters.location.includes('on-campus')}
                    onChange={e => handleCheckboxChange(e, 'location')}
                    className="h-4 w-4 text-primary rounded focus:ring-primary border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">On Campus</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    value="off-campus"
                    checked={filters.location.includes('off-campus')}
                    onChange={e => handleCheckboxChange(e, 'location')}
                    className="h-4 w-4 text-primary rounded focus:ring-primary border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">Off Campus</span>
                </label>
              </div>
            </div>
            
            {/* Pay Range */}
            <div>
              <h4 className="font-medium mb-2 text-gray-700">Hourly Pay</h4>
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>${filters.payRange.min}</span>
                  <span>${filters.payRange.max}+</span>
                </div>
                <div className="space-y-2">
                  <input
                    type="range"
                    name="min"
                    min="0"
                    max="50"
                    step="1"
                    value={filters.payRange.min}
                    onChange={handlePayRangeChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <input
                    type="range"
                    name="max"
                    min="0"
                    max="50"
                    step="1"
                    value={filters.payRange.max}
                    onChange={handlePayRangeChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Skills */}
          <div className="mt-6">
            <h4 className="font-medium mb-2 text-gray-700">Skills</h4>
            <div className="flex flex-wrap gap-2">
              {availableSkills.map(skill => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleSkillToggle(skill)}
                  className={`
                    text-sm px-3 py-1 rounded-full transition-colors
                    ${filters.skills.includes(skill) 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}
                  `}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
          
          <div className="mt-6 flex justify-end space-x-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsFilterOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={applyFilters}
            >
              Apply Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobFilter;