import React from 'react';
import { Resume } from '../../types';
import Card from '../ui/Card';
import { Mail, Phone, MapPin, Globe, Linkedin } from 'lucide-react';

interface ResumePreviewProps {
  resume: Partial<Resume>;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ resume }) => {
  return (
    <Card variant="bordered" className="max-w-3xl mx-auto p-8 bg-white min-h-screen">
      <div className="text-center mb-6 border-b border-gray-200 pb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          {resume.personalInfo?.firstName} {resume.personalInfo?.lastName}
        </h1>
        
        <div className="mt-2 flex justify-center items-center gap-4 text-gray-600">
          {resume.personalInfo?.email && (
            <span className="inline-flex items-center">
              <Mail size={16} className="mr-1 text-gray-400" />
              {resume.personalInfo.email}
            </span>
          )}
          {resume.personalInfo?.phone && (
            <span className="inline-flex items-center">
              <Phone size={16} className="mr-1 text-gray-400" />
              {resume.personalInfo.phone}
            </span>
          )}
        </div>
        
        <div className="mt-1 flex justify-center items-center gap-4 text-gray-600">
          {resume.personalInfo?.address && (
            <span className="inline-flex items-center">
              <MapPin size={16} className="mr-1 text-gray-400" />
              {resume.personalInfo.address}
            </span>
          )}
        </div>
        
        <div className="mt-1 flex justify-center items-center gap-4">
          {resume.personalInfo?.linkedin && (
            <span className="inline-flex items-center">
              <Linkedin size={16} className="mr-1 text-primary" />
              <a 
                href={resume.personalInfo.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                LinkedIn
              </a>
            </span>
          )}
          {resume.personalInfo?.website && (
            <span className="inline-flex items-center">
              <Globe size={16} className="mr-1 text-primary" />
              <a 
                href={resume.personalInfo.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Portfolio
              </a>
            </span>
          )}
        </div>
      </div>
      
      {resume.education && resume.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 border-b border-gray-200 pb-2 mb-3">
            Education
          </h2>
          
          {resume.education.map((edu) => (
            <div key={edu.id} className="mb-4">
              <div className="flex justify-between">
                <h3 className="text-lg font-semibold text-gray-800">{edu.institution}</h3>
                <div className="text-gray-600 text-sm">
                  {edu.startDate && (
                    <>
                      {new Date(edu.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                      {' - '}
                      {edu.endDate 
                        ? new Date(edu.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
                        : 'Present'
                      }
                    </>
                  )}
                </div>
              </div>
              
              <div className="text-gray-700">
                {edu.degree}{edu.field && ` in ${edu.field}`}
                {edu.gpa && `, GPA: ${edu.gpa}`}
              </div>
              
              {edu.description && (
                <p className="text-gray-600 mt-1 text-sm">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
      
      {resume.experience && resume.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 border-b border-gray-200 pb-2 mb-3">
            Professional Experience
          </h2>
          
          {resume.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between">
                <h3 className="text-lg font-semibold text-gray-800">{exp.position}</h3>
                <div className="text-gray-600 text-sm">
                  {exp.startDate && (
                    <>
                      {new Date(exp.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                      {' - '}
                      {exp.current 
                        ? 'Present'
                        : exp.endDate && new Date(exp.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
                      }
                    </>
                  )}
                </div>
              </div>
              
              <div className="text-gray-700">{exp.company}</div>
              
              <p className="text-gray-600 mt-2">{exp.description}</p>
              
              {exp.achievements && exp.achievements.length > 0 && exp.achievements.some(a => a) && (
                <ul className="list-disc list-inside mt-2 text-gray-600">
                  {exp.achievements.map((achievement, index) => (
                    achievement && <li key={index} className="text-sm mt-1">{achievement}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
      
      {resume.projects && resume.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 border-b border-gray-200 pb-2 mb-3">
            Projects
          </h2>
          
          {resume.projects.map((project) => (
            <div key={project.id} className="mb-4">
              <div className="flex justify-between">
                <h3 className="text-lg font-semibold text-gray-800">
                  {project.title}
                  {project.url && (
                    <a 
                      href={project.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="ml-2 text-sm text-primary hover:underline"
                    >
                      (View Project)
                    </a>
                  )}
                </h3>
                
                {project.startDate && project.endDate && (
                  <div className="text-gray-600 text-sm">
                    {new Date(project.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                    {' - '}
                    {new Date(project.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                  </div>
                )}
              </div>
              
              <p className="text-gray-600 mt-1">{project.description}</p>
              
              {project.technologies && project.technologies.length > 0 && project.technologies.some(t => t) && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {project.technologies.map((tech, index) => (
                    tech && (
                      <span 
                        key={index} 
                        className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800"
                      >
                        {tech}
                      </span>
                    )
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      
      {resume.skills && resume.skills.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-800 border-b border-gray-200 pb-2 mb-3">
            Skills
          </h2>
          
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill) => (
              skill.name && (
                <span 
                  key={skill.id} 
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary bg-opacity-10 text-primary"
                >
                  {skill.name}
                </span>
              )
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default ResumePreview;