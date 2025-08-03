import React from 'react';
import ResumeBuilder from '../components/resume/ResumeBuilder';

const ResumeBuilderPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Resume Builder
        </h1>
        <ResumeBuilder />
      </div>
    </div>
  );
};

export default ResumeBuilderPage;