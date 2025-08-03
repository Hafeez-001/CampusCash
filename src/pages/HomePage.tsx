import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, BriefcaseIcon, GraduationCap } from 'lucide-react';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

const HomePage: React.FC = () => {
  const { user } = useAuth();
  
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Find the perfect part-time job that exactly <span className="text-accent">works for you!</span>
              </h1>
              <p className="text-lg md:text-xl mb-8 text-gray-100">
                CampusCash connects college students with verified, flexible job opportunities that fit your schedule and skills.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
                <Link to="/jobs">
                  <Button size="lg" variant="accent">
                    Find Jobs
                  </Button>
                </Link>
                {!user && (
                  <Link to="/register">
                    <Button size="lg" variant="outline" className="bg-white bg-opacity-10 hover:bg-opacity-20 text-white border-white">
                      Sign Up Free
                    </Button>
                  </Link>
                )}
              </div>
            </div>
            
            <div className="hidden md:block">
              <img 
                src="https://images.pexels.com/photos/7516363/pexels-photo-7516363.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Student working on campus" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Search Bar Section (Simplified) */}
      <section className="py-6 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow-lg rounded-lg -mt-10 md:-mt-16 p-4 relative z-10">
            <form className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search jobs, skills, or keywords..."
                  className="w-full py-3 pl-10 pr-4 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                />
              </div>
              <Button type="submit" variant="primary" className="w-full sm:w-auto">
                Search Jobs
              </Button>
            </form>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why CampusCash?</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We're more than just a job board. We're a complete platform designed specifically for college students.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center transform transition duration-300 hover:scale-105">
              <div className="inline-block p-3 bg-primary bg-opacity-10 rounded-full mb-4">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Flexible Scheduling</h3>
              <p className="text-gray-600">
                Find jobs that fit around your class schedule with our advanced time slot filtering.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center transform transition duration-300 hover:scale-105">
              <div className="inline-block p-3 bg-primary bg-opacity-10 rounded-full mb-4">
                <BriefcaseIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Verified Employers</h3>
              <p className="text-gray-600">
                All job listings are verified to ensure they're legitimate and student-friendly.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center transform transition duration-300 hover:scale-105">
              <div className="inline-block p-3 bg-primary bg-opacity-10 rounded-full mb-4">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Resume Builder</h3>
              <p className="text-gray-600">
                Create a professional resume with our intuitive builder and templates.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Jobs Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Job Opportunities</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Check out these exciting opportunities available right now.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Library Student Assistant",
                company: "State University Library",
                location: "On Campus",
                schedule: "15-20 hrs/week",
                pay: "$15/hr",
                description: "Help maintain library resources and assist students with research needs."
              },
              {
                title: "Campus Tour Guide",
                company: "Admissions Office",
                location: "On Campus",
                schedule: "10-15 hrs/week",
                pay: "$16/hr",
                description: "Lead campus tours for prospective students and their families."
              },
              {
                title: "IT Help Desk Support",
                company: "University IT Services",
                location: "On Campus",
                schedule: "12-18 hrs/week",
                pay: "$17/hr",
                description: "Provide technical support to students and faculty members."
              }
            ].map((job, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                <p className="text-primary font-medium mb-4">{job.company}</p>
                <div className="space-y-2 mb-4">
                  <p className="text-gray-600"><strong>Location:</strong> {job.location}</p>
                  <p className="text-gray-600"><strong>Schedule:</strong> {job.schedule}</p>
                  <p className="text-gray-600"><strong>Pay:</strong> {job.pay}</p>
                </div>
                <p className="text-gray-600 mb-4">{job.description}</p>
                <Link to="/jobs">
                  <Button variant="outline" fullWidth>View Details</Button>
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link to="/jobs">
              <Button variant="primary" size="lg">
                View All Jobs
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-primary text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to find your perfect part-time job?
          </h2>
          <p className="text-xl mb-8 text-gray-100 max-w-3xl mx-auto">
            Join thousands of students who've found jobs that fit their skills, schedule, and career goals.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/jobs">
              <Button size="lg" variant="accent">
                Browse Jobs
              </Button>
            </Link>
            {!user && (
              <Link to="/register">
                <Button size="lg" variant="outline" className="bg-white bg-opacity-10 hover:bg-opacity-20 text-white border-white">
                  Create Account
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;