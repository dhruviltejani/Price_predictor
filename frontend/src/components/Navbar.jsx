import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Predict', path: '/predict' },
    { name: 'Performance', path: '/performance' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-[#384050] px-8 py-4 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <NavLink
          to="/"
          className="text-[#e2e8f0] text-2xl font-bold tracking-wide"
        >
          House Price Predictor
        </NavLink>

        {/* Navigation */}
        <div className="flex items-center space-x-8">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative pb-2 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? 'text-[#e2e8f0]'
                    : 'text-[#8b9bb4] hover:text-[#cbd5e1]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}

                  {/* Smooth Animated Underline */}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-underline"
                      className="absolute left-0 bottom-0 w-full h-[2px] bg-[#d1a87b] rounded-full"
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 35,
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;