import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Building, Calendar, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Job } from '../types';

const JobDetailsPage: React.FC = () => {
  const { id } = useParams();
  
 
  const job: Job = {
    id: '1',
    title: 'Library Student Assistant',
    company: 'State University Library',
    companyLogo: 'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=100',
    description: 'Help maintain library resources and assist students with research needs. Perfect for students who enjoy organizing and helping others. As a Library Student Assistant, you will:\n\n- Assist students and faculty with locating research materials\n- Maintain and organize library collections\n- Process new books and materials\n- Help with basic technology troubleshooting\n- Provide excellent customer service\n- Maintain a quiet and productive study environment',
    requirements: [
      'Currently enrolled student',
      'Strong attention to detail',
      'Excellent customer service skills',
      'Basic computer proficiency',
      'Ability to work independently',
      'Good organizational skills'
    ],
    location: { type: 'on-campus' },
    schedule: {
      timeSlots: ['morning', 'afternoon'],
      hoursPerWeek: 15,
      flexibleHours: true
    },
    compensation: {
      type: 'hourly',
      amount: 15,
      currency: 'USD'
    },
    skills: ['Organization', 'Communication', 'Research', 'Customer Service'],
    applicationDeadline: '2025-03-15',
    postedDate: '2025-02-15',
    employerId: 'emp1',
    status: 'open'
  };

  const formatTimeSlots = (timeSlots: ('morning' | 'afternoon' | 'evening' | 'weekend')[]) => {
    return timeSlots.map(slot => slot.charAt(0).toUpperCase() + slot.slice(1)).join(', ');
  };

  const formatCompensation = (compensation: Job['compensation']) => {
    if (compensation.type === 'hourly') {
      return `$${compensation.amount}/hr`;
    } else if (compensation.type === 'fixed') {
      return `$${compensation.amount}`;
    } else {
      return `$${compensation.amount} stipend`;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/jobs" className="inline-flex items-center text-primary hover:text-primary-dark mb-6">
        <ArrowLeft size={20} className="mr-2" />
        Back to Jobs
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card variant="bordered" className="mb-6">
            <div className="flex items-start space-x-4 mb-6">
              <div className="h-16 w-16 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                {job.companyLogo ? (
                  <img 
                    src={job.companyLogo} 
                    alt={`${job.company} logo`} 
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Building className="h-full w-full p-3 text-gray-400" />
                )}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-1">{job.title}</h1>
                <p className="text-lg text-gray-600">{job.company}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="flex items-center text-gray-600">
                <MapPin className="h-5 w-5 mr-2 text-gray-400" />
                <span>{job.location.type === 'on-campus' ? 'On Campus' : 'Off Campus'}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Clock className="h-5 w-5 mr-2 text-gray-400" />
                <span>{job.schedule.hoursPerWeek} hrs/week</span>
              </div>
              <div className="flex items-center text-gray-600">
                <DollarSign className="h-5 w-5 mr-2 text-gray-400" />
                <span>{formatCompensation(job.compensation)}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Calendar className="h-5 w-5 mr-2 text-gray-400" />
                <span>{formatTimeSlots(job.schedule.timeSlots)}</span>
              </div>
            </div>

            <div className="prose max-w-none">
              <h2 className="text-xl font-semibold mb-3">Job Description</h2>
              <div className="whitespace-pre-wrap text-gray-600 mb-6">
                {job.description}
              </div>

              <h2 className="text-xl font-semibold mb-3">Requirements</h2>
              <ul className="list-disc list-inside text-gray-600 mb-6">
                {job.requirements.map((req, index) => (
                  <li key={index} className="mb-1">{req}</li>
                ))}
              </ul>

              <h2 className="text-xl font-semibold mb-3">Required Skills</h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {job.skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary bg-opacity-10 text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card variant="bordered" className="sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Application Details</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Application Deadline
                </label>
                <p className="text-gray-900">
                  {new Date(job.applicationDeadline).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Posted Date
                </label>
                <p className="text-gray-900">
                  {new Date(job.postedDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Schedule
                </label>
                <p className="text-gray-900">
                  {job.schedule.hoursPerWeek} hours per week
                  {job.schedule.flexibleHours && ' (Flexible hours)'}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <Button variant="primary" fullWidth>
                Apply Now
              </Button>
              <Button variant="outline" fullWidth>
                Save Job
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;