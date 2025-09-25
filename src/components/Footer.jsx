import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex gap-6">
            <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors" href="#">
              Terms of Service
            </a>
            <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors" href="#">
              Privacy Policy
            </a>
            <Link 
              to="/contact"
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
            >
              Contact Us
            </Link>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © 2024 AI Receptionist. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer