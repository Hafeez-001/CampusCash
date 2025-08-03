import React, { useState } from 'react';
import ResumeForm from './ResumeForm';
import ResumePreview from './ResumePreview';

const ResumeBuilder: React.FC = () => {
  const [resumeData, setResumeData] = useState({});

  const handleSave = (data: any) => {
    setResumeData(data);
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 max-w-7xl mx-auto p-4">
      <div className="md:w-1/2">
        <ResumeForm onSave={handleSave} />
      </div>
      <div className="md:w-1/2 bg-gray-50 p-4 rounded-lg shadow-inner overflow-auto max-h-screen">
        <ResumePreview resume={resumeData} />
      </div>
    </div>
  );
};

export default ResumeBuilder;