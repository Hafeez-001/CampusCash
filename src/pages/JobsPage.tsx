import React, { useState } from 'react';
import JobFilter from '../components/jobs/JobFilter';
import JobCard from '../components/jobs/JobCard';
import { Job } from '../types';

const JobsPage: React.FC = () => {
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  
  // Dummy jobs data
  const jobs: Job[] = [
    {
      id: '1',
      title: 'Library Student Assistant',
      company: 'State University Library',
      companyLogo: 'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=100',
      description: 'Help maintain library resources and assist students with research needs. Perfect for students who enjoy organizing and helping others.',
      requirements: ['Attention to detail', 'Customer service', 'Basic computer skills'],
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
      skills: ['Organization', 'Communication', 'Research'],
      applicationDeadline: '2025-03-15',
      postedDate: '2025-02-15',
      employerId: 'emp1',
      status: 'open'
    },
    {
      id: '2',
      title: 'Campus Tour Guide',
      company: 'Admissions Office',
      companyLogo: 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=100',
      description: 'Lead campus tours for prospective students and their families. Share your university experience and knowledge.',
      requirements: ['Public speaking', 'University knowledge', 'Enthusiasm'],
      location: { type: 'on-campus' },
      schedule: {
        timeSlots: ['morning', 'afternoon', 'weekend'],
        hoursPerWeek: 12,
        flexibleHours: true
      },
      compensation: {
        type: 'hourly',
        amount: 16,
        currency: 'USD'
      },
      skills: ['Public Speaking', 'Leadership', 'Customer Service'],
      applicationDeadline: '2025-03-20',
      postedDate: '2025-02-20',
      employerId: 'emp2',
      status: 'open'
    },
    {
      id: '3',
      title: 'IT Help Desk Support',
      company: 'University IT Services',
      companyLogo: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=100',
      description: 'Provide technical support to students and faculty members. Troubleshoot common computer and network issues.',
      requirements: ['Technical knowledge', 'Problem-solving', 'Patient demeanor'],
      location: { type: 'on-campus' },
      schedule: {
        timeSlots: ['morning', 'afternoon', 'evening'],
        hoursPerWeek: 20,
        flexibleHours: true
      },
      compensation: {
        type: 'hourly',
        amount: 17,
        currency: 'USD'
      },
      skills: ['IT Support', 'Technical Support', 'Customer Service'],
      applicationDeadline: '2025-03-25',
      postedDate: '2025-02-25',
      employerId: 'emp3',
      status: 'open'
    },
    {
      id: '4',
      title: 'Research Assistant',
      company: 'Department of Computer Science',
      companyLogo: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=100',
      description: 'Assist faculty with ongoing research projects in machine learning and data analysis.',
      requirements: ['Programming skills', 'Statistics knowledge', 'Research experience'],
      location: { type: 'on-campus' },
      schedule: {
        timeSlots: ['morning', 'afternoon'],
        hoursPerWeek: 15,
        flexibleHours: true
      },
      compensation: {
        type: 'hourly',
        amount: 18,
        currency: 'USD'
      },
      skills: ['Python', 'Data Analysis', 'Research'],
      applicationDeadline: '2025-03-30',
      postedDate: '2025-02-28',
      employerId: 'emp4',
      status: 'open'
    },
    {
      id: '5',
      title: 'Marketing Intern',
      company: 'Local Tech Startup',
      companyLogo: 'https://images.pexels.com/photos/1162361/pexels-photo-1162361.jpeg?auto=compress&cs=tinysrgb&w=100',
      description: 'Join our marketing team to help with social media management and content creation.',
      requirements: ['Marketing knowledge', 'Creative writing', 'Social media expertise'],
      location: { 
        type: 'off-campus',
        distance: 2.5
      },
      schedule: {
        timeSlots: ['afternoon', 'evening'],
        hoursPerWeek: 20,
        flexibleHours: true
      },
      compensation: {
        type: 'hourly',
        amount: 16,
        currency: 'USD'
      },
      skills: ['Social Media', 'Content Creation', 'Marketing'],
      applicationDeadline: '2025-04-05',
      postedDate: '2025-03-01',
      employerId: 'emp5',
      status: 'open'
    }
  ];

  const handleSaveToggle = (jobId: string) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Available Jobs</h1>
        <p className="text-lg text-gray-600">
          Find the perfect job that matches your schedule and skills
        </p>
      </div>

      <JobFilter 
        onFilter={() => {}} 
        availableSkills={[
          'Customer Service',
          'Communication',
          'Technical Support',
          'Research',
          'Programming',
          'Marketing',
          'Social Media',
          'Leadership'
        ]}
      />

      <div className="grid grid-cols-1 gap-6">
        {jobs.map(job => (
          <JobCard
            key={job.id}
            job={job}
            saved={savedJobs.includes(job.id)}
            onSaveToggle={handleSaveToggle}
          />
        ))}
      </div>
    </div>
  );
};

export default JobsPage;