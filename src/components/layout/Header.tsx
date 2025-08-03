import React, { useState } from 'react';
import { Menu, X, Bell, User, ChevronDown, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleProfile = () => setProfileOpen(!profileOpen);

  const navItems = [
    { label: 'Jobs', path: '/jobs' },
    { label: 'Academic Calendar', path: '/calendar' },
    { label: 'Resume Builder', path: '/resume-builder', icon: <FileText size={18} /> },
    user?.role === 'employer' ? { label: 'Post a Job', path: '/post-job' } : null,
    user?.role === 'employer' ? { label: 'Applicants', path: '/applicants' } : null,
  ].filter(Boolean);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center">
                <span className="text-primary font-bold text-2xl">Campus<span className="text-accent">Cash</span></span>
              </Link>
            </div>
            
            {/* Desktop navigation */}
            <nav className="hidden md:ml-6 md:flex md:space-x-8">
              {navItems.map((item, index) => item && (
                <Link
                  key={index}
                  to={item.path}
                  className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-700 hover:border-primary hover:text-primary transition duration-150"
                >
                  {item.icon && <span className="mr-2">{item.icon}</span>}
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          
          <div className="hidden md:ml-6 md:flex md:items-center">
            {user ? (
              <>
                <button 
                  className="p-1 rounded-full text-gray-500 hover:text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  aria-label="Notifications"
                >
                  <Bell size={20} />
                </button>
                
                <div className="ml-3 relative">
                  <div>
                    <button
                      className="max-w-xs bg-white flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                      onClick={toggleProfile}
                      aria-expanded={profileOpen}
                    >
                      <span className="sr-only">Open user menu</span>
                      <div className="flex items-center">
                        <img
                          className="h-8 w-8 rounded-full"
                          src={user.profileImage || `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=1E4D2B&color=fff`}
                          alt={`${user.firstName} ${user.lastName}`}
                        />
                        <span className="ml-2 text-gray-700">{user.firstName}</span>
                        <ChevronDown size={16} className="ml-1 text-gray-500" />
                      </div>
                    </button>
                  </div>
                  
                  {profileOpen && (
                    <div 
                      className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none"
                    >
                      <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Your Profile</Link>
                      <Link to="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</Link>
                      <button 
                        onClick={logout}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex space-x-3">
                <Link to="/login">
                  <Button variant="outline">Log in</Button>
                </Link>
                <Link to="/register">
                  <Button>Sign up</Button>
                </Link>
              </div>
            )}
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1">
            {navItems.map((item, index) => item && (
              <Link
                key={index}
                to={item.path}
                className="flex items-center pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-700 hover:bg-gray-50 hover:border-primary hover:text-primary transition duration-150"
                onClick={() => setIsOpen(false)}
              >
                {item.icon && <span className="mr-2">{item.icon}</span>}
                {item.label}
              </Link>
            ))}
          </div>
          
          {user ? (
            <div className="pt-4 pb-3 border-t border-gray-200">
              <div className="flex items-center px-4">
                <div className="flex-shrink-0">
                  <img
                    className="h-10 w-10 rounded-full"
                    src={user.profileImage || `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=1E4D2B&color=fff`}
                    alt={`${user.firstName} ${user.lastName}`}
                  />
                </div>
                <div className="ml-3">
                  <div className="text-base font-medium text-gray-800">{`${user.firstName} ${user.lastName}`}</div>
                  <div className="text-sm font-medium text-gray-500">{user.email}</div>
                </div>
                <button 
                  className="ml-auto p-1 rounded-full text-gray-500 hover:text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  aria-label="Notifications"
                >
                  <Bell size={20} />
                </button>
              </div>
              <div className="mt-3 space-y-1">
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  Your Profile
                </Link>
                <Link
                  to="/settings"
                  className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  Settings
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-100"
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <div className="pt-4 pb-3 border-t border-gray-200 px-4 flex flex-col space-y-2">
              <Link to="/login" onClick={() => setIsOpen(false)}>
                <Button variant="outline" fullWidth>Log in</Button>
              </Link>
              <Link to="/register" onClick={() => setIsOpen(false)}>
                <Button fullWidth>Sign up</Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;