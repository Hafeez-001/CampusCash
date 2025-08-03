import React, { useState } from 'react';
import { ChevronRight, Plus, Trash2 } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface ResumeFormProps {
  onSave: (data: any) => void;
}

const ResumeForm: React.FC<ResumeFormProps> = ({ onSave }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      linkedin: '',
      website: '',
    },
    education: [],
    experience: [],
    skills: [],
    projects: []
  });

  const steps = [
    { title: 'Personal Information', component: 'personal' },
    { title: 'Education', component: 'education' },
    { title: 'Experience', component: 'experience' },
    { title: 'Skills', component: 'skills' },
    { title: 'Projects', component: 'projects' }
  ];

  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [name]: value
      }
    }));
    onSave({
      ...formData,
      personalInfo: {
        ...formData.personalInfo,
        [name]: value
      }
    });
  };

  const handleEducationAdd = () => {
    const newEducation = {
      id: crypto.randomUUID(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      gpa: '',
    };
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, newEducation]
    }));
    onSave({
      ...formData,
      education: [...formData.education, newEducation]
    });
  };

  const handleEducationChange = (index: number, field: string, value: string) => {
    setFormData(prev => {
      const newEducation = [...prev.education];
      newEducation[index] = { ...newEducation[index], [field]: value };
      return { ...prev, education: newEducation };
    });
    onSave({
      ...formData,
      education: formData.education.map((edu, i) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    });
  };

  const handleExperienceAdd = () => {
    const newExperience = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    setFormData(prev => ({
      ...prev,
      experience: [...prev.experience, newExperience]
    }));
    onSave({
      ...formData,
      experience: [...formData.experience, newExperience]
    });
  };

  const handleExperienceChange = (index: number, field: string, value: string) => {
    setFormData(prev => {
      const newExperience = [...prev.experience];
      newExperience[index] = { ...newExperience[index], [field]: value };
      return { ...prev, experience: newExperience };
    });
    onSave({
      ...formData,
      experience: formData.experience.map((exp, i) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    });
  };

  const handleSkillAdd = () => {
    const newSkill = {
      id: crypto.randomUUID(),
      name: '',
      level: 'Intermediate'
    };
    setFormData(prev => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
    onSave({
      ...formData,
      skills: [...formData.skills, newSkill]
    });
  };

  const handleSkillChange = (index: number, field: string, value: string) => {
    setFormData(prev => {
      const newSkills = [...prev.skills];
      newSkills[index] = { ...newSkills[index], [field]: value };
      return { ...prev, skills: newSkills };
    });
    onSave({
      ...formData,
      skills: formData.skills.map((skill, i) => 
        i === index ? { ...skill, [field]: value } : skill
      )
    });
  };

  const handleProjectAdd = () => {
    const newProject = {
      id: crypto.randomUUID(),
      title: '',
      description: '',
      technologies: '',
      url: ''
    };
    setFormData(prev => ({
      ...prev,
      projects: [...prev.projects, newProject]
    }));
    onSave({
      ...formData,
      projects: [...formData.projects, newProject]
    });
  };

  const handleProjectChange = (index: number, field: string, value: string) => {
    setFormData(prev => {
      const newProjects = [...prev.projects];
      newProjects[index] = { ...newProjects[index], [field]: value };
      return { ...prev, projects: newProjects };
    });
    onSave({
      ...formData,
      projects: formData.projects.map((project, i) => 
        i === index ? { ...project, [field]: value } : project
      )
    });
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const renderPersonalInfo = () => (
    <div className="space-y-4">
      <Input
        label="First Name"
        name="firstName"
        value={formData.personalInfo.firstName}
        onChange={handlePersonalInfoChange}
        fullWidth
      />
      <Input
        label="Last Name"
        name="lastName"
        value={formData.personalInfo.lastName}
        onChange={handlePersonalInfoChange}
        fullWidth
      />
      <Input
        label="Email"
        name="email"
        type="email"
        value={formData.personalInfo.email}
        onChange={handlePersonalInfoChange}
        fullWidth
      />
      <Input
        label="Phone"
        name="phone"
        value={formData.personalInfo.phone}
        onChange={handlePersonalInfoChange}
        fullWidth
      />
      <Input
        label="Address"
        name="address"
        value={formData.personalInfo.address}
        onChange={handlePersonalInfoChange}
        fullWidth
      />
      <Input
        label="LinkedIn"
        name="linkedin"
        value={formData.personalInfo.linkedin}
        onChange={handlePersonalInfoChange}
        fullWidth
      />
      <Input
        label="Website"
        name="website"
        value={formData.personalInfo.website}
        onChange={handlePersonalInfoChange}
        fullWidth
      />
    </div>
  );

  const renderEducation = () => (
    <div className="space-y-4">
      {formData.education.map((edu, index) => (
        <div key={edu.id} className="p-4 border rounded-lg">
          <Input
            label="Institution"
            value={edu.institution}
            onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
            fullWidth
          />
          <Input
            label="Degree"
            value={edu.degree}
            onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
            fullWidth
          />
          <Input
            label="Field of Study"
            value={edu.field}
            onChange={(e) => handleEducationChange(index, 'field', e.target.value)}
            fullWidth
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={edu.startDate}
              onChange={(e) => handleEducationChange(index, 'startDate', e.target.value)}
              fullWidth
            />
            <Input
              label="End Date"
              type="date"
              value={edu.endDate}
              onChange={(e) => handleEducationChange(index, 'endDate', e.target.value)}
              fullWidth
            />
          </div>
          <Input
            label="GPA"
            value={edu.gpa}
            onChange={(e) => handleEducationChange(index, 'gpa', e.target.value)}
            fullWidth
          />
          <button
            onClick={() => {
              const newEducation = [...formData.education];
              newEducation.splice(index, 1);
              setFormData({ ...formData, education: newEducation });
              onSave({ ...formData, education: newEducation });
            }}
            className="mt-2 text-red-600 hover:text-red-800"
          >
            <Trash2 className="inline-block mr-1" size={16} /> Remove
          </button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        onClick={handleEducationAdd}
        leftIcon={<Plus size={16} />}
        fullWidth
      >
        Add Education
      </Button>
    </div>
  );

  const renderExperience = () => (
    <div className="space-y-4">
      {formData.experience.map((exp, index) => (
        <div key={exp.id} className="p-4 border rounded-lg">
          <Input
            label="Company"
            value={exp.company}
            onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
            fullWidth
          />
          <Input
            label="Position"
            value={exp.position}
            onChange={(e) => handleExperienceChange(index, 'position', e.target.value)}
            fullWidth
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={exp.startDate}
              onChange={(e) => handleExperienceChange(index, 'startDate', e.target.value)}
              fullWidth
            />
            <Input
              label="End Date"
              type="date"
              value={exp.endDate}
              onChange={(e) => handleExperienceChange(index, 'endDate', e.target.value)}
              fullWidth
            />
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={exp.description}
              onChange={(e) => handleExperienceChange(index, 'description', e.target.value)}
              className="w-full p-2 border rounded-md"
              rows={4}
            />
          </div>
          <button
            onClick={() => {
              const newExperience = [...formData.experience];
              newExperience.splice(index, 1);
              setFormData({ ...formData, experience: newExperience });
              onSave({ ...formData, experience: newExperience });
            }}
            className="mt-2 text-red-600 hover:text-red-800"
          >
            <Trash2 className="inline-block mr-1" size={16} /> Remove
          </button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        onClick={handleExperienceAdd}
        leftIcon={<Plus size={16} />}
        fullWidth
      >
        Add Experience
      </Button>
    </div>
  );

  const renderSkills = () => (
    <div className="space-y-4">
      {formData.skills.map((skill, index) => (
        <div key={skill.id} className="p-4 border rounded-lg">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Skill"
              value={skill.name}
              onChange={(e) => handleSkillChange(index, 'name', e.target.value)}
              fullWidth
            />
            <select
              value={skill.level}
              onChange={(e) => handleSkillChange(index, 'level', e.target.value)}
              className="mt-6 w-full p-2 border rounded-md"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Expert</option>
            </select>
          </div>
          <button
            onClick={() => {
              const newSkills = [...formData.skills];
              newSkills.splice(index, 1);
              setFormData({ ...formData, skills: newSkills });
              onSave({ ...formData, skills: newSkills });
            }}
            className="mt-2 text-red-600 hover:text-red-800"
          >
            <Trash2 className="inline-block mr-1" size={16} /> Remove
          </button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        onClick={handleSkillAdd}
        leftIcon={<Plus size={16} />}
        fullWidth
      >
        Add Skill
      </Button>
    </div>
  );

  const renderProjects = () => (
    <div className="space-y-4">
      {formData.projects.map((project, index) => (
        <div key={project.id} className="p-4 border rounded-lg">
          <Input
            label="Project Title"
            value={project.title}
            onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
            fullWidth
          />
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={project.description}
              onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
              className="w-full p-2 border rounded-md"
              rows={4}
            />
          </div>
          <Input
            label="Technologies Used"
            value={project.technologies}
            onChange={(e) => handleProjectChange(index, 'technologies', e.target.value)}
            fullWidth
          />
          <Input
            label="Project URL"
            value={project.url}
            onChange={(e) => handleProjectChange(index, 'url', e.target.value)}
            fullWidth
          />
          <button
            onClick={() => {
              const newProjects = [...formData.projects];
              newProjects.splice(index, 1);
              setFormData({ ...formData, projects: newProjects });
              onSave({ ...formData, projects: newProjects });
            }}
            className="mt-2 text-red-600 hover:text-red-800"
          >
            <Trash2 className="inline-block mr-1" size={16} /> Remove
          </button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        onClick={handleProjectAdd}
        leftIcon={<Plus size={16} />}
        fullWidth
      >
        Add Project
      </Button>
    </div>
  );

  const renderCurrentStep = () => {
    switch (steps[currentStep].component) {
      case 'personal':
        return renderPersonalInfo();
      case 'education':
        return renderEducation();
      case 'experience':
        return renderExperience();
      case 'skills':
        return renderSkills();
      case 'projects':
        return renderProjects();
      default:
        return null;
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">{steps[currentStep].title}</h2>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-primary h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {renderCurrentStep()}

      <div className="mt-8 flex justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
        >
          Previous
        </Button>
        <Button
          type="button"
          variant="primary"
          onClick={handleNext}
          rightIcon={<ChevronRight size={16} />}
        >
          {currentStep === steps.length - 1 ? 'Save Resume' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default ResumeForm;