import React from 'react';
import { MapPin, Clock, DollarSign, Bookmark, BookmarkCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Job } from '../../types';
import Card from '../ui/Card';

interface JobCardProps {
  job: Job;
  saved?: boolean;
  onSaveToggle?: (jobId: string) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, saved = false, onSaveToggle }) => {
  const formatCompensation = (compensation: Job['compensation']) => {
    if (compensation.type === 'hourly') {
      return `$${compensation.amount}/hr`;
    } else if (compensation.type === 'fixed') {
      return `$${compensation.amount}`;
    } else {
      return `$${compensation.amount} stipend`;
    }
  };

  const formatTimeSlots = (timeSlots: ('morning' | 'afternoon' | 'evening' | 'weekend')[]) => {
    return timeSlots.map(slot => slot.charAt(0).toUpperCase() + slot.slice(1)).join(', ');
  };

  // Calculate days ago
  const getDaysAgo = (dateString: string) => {
    const postedDate = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - postedDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else {
      return `${diffDays} days ago`;
    }
  };

  const handleSaveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onSaveToggle) {
      onSaveToggle(job.id);
    }
  };

  return (
    <Card variant="bordered" className="hover:shadow-md transition-shadow duration-200">
      <Link to={`/jobs/${job.id}`} className="block h-full">
        <div className="flex justify-between">
          <div className="flex items-start space-x-3">
            <div className="h-12 w-12 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden flex items-center justify-center">
              {job.companyLogo ? (
                <img 
                  src={job.companyLogo} 
                  alt={`${job.company} logo`} 
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="text-gray-500 font-bold text-xl">{job.company.charAt(0)}</span>
              )}
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 line-clamp-1">{job.title}</h3>
              <p className="text-sm text-gray-600">{job.company}</p>
            </div>
          </div>
          
          <button 
            onClick={handleSaveClick}
            className="text-gray-400 hover:text-accent focus:outline-none"
            aria-label={saved ? "Unsave job" : "Save job"}
          >
            {saved ? (
              <BookmarkCheck className="h-6 w-6 text-accent" />
            ) : (
              <Bookmark className="h-6 w-6" />
            )}
          </button>
        </div>
        
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-1 text-gray-500" />
            <span className="truncate">
              {job.location.type === 'on-campus' ? 'On Campus' : `Off Campus${job.location.distance ? ` (${job.location.distance}mi)` : ''}`}
            </span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="h-4 w-4 mr-1 text-gray-500" />
            <span>{job.schedule.hoursPerWeek} hrs/week</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="h-4 w-4 mr-1 text-gray-500" />
            <span>{formatCompensation(job.compensation)}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <span className="text-xs bg-primary bg-opacity-10 text-primary px-2 py-0.5 rounded-full">
              {formatTimeSlots(job.schedule.timeSlots)}
            </span>
          </div>
        </div>
        
        <div className="mt-4">
          <p className="text-sm text-gray-600 line-clamp-2">{job.description}</p>
        </div>
        
        <div className="mt-3 flex flex-wrap gap-1">
          {job.skills.slice(0, 3).map((skill, index) => (
            <span 
              key={index} 
              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 3 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
              +{job.skills.length - 3} more
            </span>
          )}
        </div>
        
        <div className="mt-4 pt-3 border-t border-gray-200 flex justify-between items-center">
          <span className="text-xs text-gray-500">
            Posted {getDaysAgo(job.postedDate)}
          </span>
          
          <span className="text-sm font-medium text-primary">View Details &rarr;</span>
        </div>
      </Link>
    </Card>
  );
};

export default JobCard;