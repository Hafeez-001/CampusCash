import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center">
              <span className="text-white font-bold text-2xl">Campus<span className="text-accent">Cash</span></span>
            </Link>
            <p className="mt-2 text-sm text-gray-300">
              Connecting college students with verified job opportunities on and off campus.
            </p>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-accent transition duration-150">
                <span className="sr-only">Facebook</span>
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition duration-150">
                <span className="sr-only">Twitter</span>
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition duration-150">
                <span className="sr-only">Instagram</span>
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition duration-150">
                <span className="sr-only">LinkedIn</span>
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">For Students</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/jobs" className="text-gray-300 hover:text-accent transition duration-150">
                  Find Jobs
                </Link>
              </li>
              <li>
                <Link to="/resume" className="text-gray-300 hover:text-accent transition duration-150">
                  Build Resume
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-gray-300 hover:text-accent transition duration-150">
                  Career Resources
                </Link>
              </li>
              <li>
                <Link to="/saved-jobs" className="text-gray-300 hover:text-accent transition duration-150">
                  Saved Jobs
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">For Employers</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/post-job" className="text-gray-300 hover:text-accent transition duration-150">
                  Post a Job
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-300 hover:text-accent transition duration-150">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/employer-resources" className="text-gray-300 hover:text-accent transition duration-150">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/success-stories" className="text-gray-300 hover:text-accent transition duration-150">
                  Success Stories
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Company</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-accent transition duration-150">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-accent transition duration-150">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-300 hover:text-accent transition duration-150">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-300 hover:text-accent transition duration-150">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-300">
            &copy; {new Date().getFullYear()} CampusCash. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <a 
              href="mailto:support@campuscash.com" 
              className="inline-flex items-center text-sm text-gray-300 hover:text-accent transition duration-150"
            >
              <Mail size={16} className="mr-2" />
              support@campuscash.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;