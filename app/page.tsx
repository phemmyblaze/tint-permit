import React from 'react';
import { CheckCircle, FileText, Facebook, Instagram, Linkedin } from 'lucide-react';
import Logo from "../public/logo.png"
import Picture from '../public/image.png'
import Police from '../public/possaplogo.png'
import Image from 'next/image';

export default function PermitValidation() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Image
                src={Logo}
                alt='image'
                width={100}
                height={100}
              />
            </div>
            <nav className="hidden md:flex space-x-6 text-sm text-gray-600">
              <a href="#" className="hover:text-gray-900">Request Service</a>
              <a href="#" className="hover:text-gray-900">Virtual Verification</a>
              <a href="#" className="hover:text-gray-900">Validate Document</a>
              <a href="#" className="hover:text-gray-900">About</a>
              <a href="#" className="hover:text-gray-900">Contact</a>
            </nav>
            <button className="bg-blue-600 text-white px-6 py-2 rounded text-sm font-medium hover:bg-blue-700">
              Login | Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button className="flex items-center space-x-2 py-4 border-b-2 border-green-500 text-green-600 font-medium">
              <CheckCircle className="w-5 h-5" />
              <span>Validate Document</span>
            </button>
            <button className="flex items-center space-x-2 py-4 text-gray-500 hover:text-gray-700">
              <FileText className="w-5 h-5" />
              <span>Document Info</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">APPLICANT REQUEST INFORMATION</h2>
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Photo */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-gray-200 rounded overflow-hidden">
                  <Image 
                    src={Picture}
                    alt='picture'
                    width={300}
                    height={300}
                  
                  />
              </div>
              <p className="text-xs text-center text-gray-500 mt-2">Passport Photo</p>
            </div>

            {/* Information Grid */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              <div>
                <label className="text-xs text-gray-500 block mb-1">Applicant Name</label>
                <p className="text-sm font-medium text-gray-900">JULIET OMODAN OSUJI</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Service Name</label>
                <p className="text-sm font-medium text-gray-900">Tint Permit Virtual Verification</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Request ID</label>
                <p className="text-sm font-medium text-gray-900">4TIBEJEXOAU110454</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Permit Number</label>
                <p className="text-sm font-medium text-gray-900">SM5Z4LJY</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Reason for enquiry</label>
                <p className="text-sm font-medium text-gray-900">Others</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Category of Tint</label>
                <p className="text-sm font-medium text-gray-900">Category 1</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Expiry Date</label>
                <p className="text-sm font-medium text-gray-900">14/08/2026</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Vehicle Model</label>
                <p className="text-sm font-medium text-gray-900">Toyota</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Chassis Number</label>
                <p className="text-sm font-medium text-gray-900">P55081600073387B</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Calibre Model</label>
                <p className="text-sm font-medium text-gray-900">Camry</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Vehicle Colour</label>
                <p className="text-sm font-medium text-gray-900">Black</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Year Manufacture</label>
                <p className="text-sm font-medium text-gray-900">2019</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Passport Number</label>
                <p className="text-sm font-medium text-gray-900">P55081600073387B</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-1">Date of Issue</label>
                <p className="text-sm font-medium text-gray-900">16/08/2025</p>
              </div>
            </div>
          </div>

          {/* Terms of Certificate */}
          <div className="mt-8 pt-6 border-t">
            <label className="text-xs text-gray-500 block mb-2">Terms of Certificate</label>
            <p className="text-sm text-gray-700 leading-relaxed">
              The Deputy Inspector-General of police, Department of Operations, has approved the use of tinted glass on the vehicle with the following details in accordance with Section 66(2) of the National Road Traffic Regulations (1997) and Section 1(1) of the Motor Vehicle (Prohibition of Tinted Glass) Act, Laws of the Federation of Nigeria
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <Image 
               src={Police}
               alt='police'
               width={100}
               height={100}
              
              />
              <p className="text-sm text-gray-300 max-w-md">
                A secure way to request and pay for your Police Specialized Services online.
              </p>
            </div>
            
            <nav className="flex space-x-8 text-sm mb-4 md:mb-0">
              <a href="#" className="hover:text-gray-300">About</a>
              <a href="#" className="hover:text-gray-300">Contact</a>
              <a href="#" className="hover:text-gray-300">Privacy Policy</a>
              <a href="#" className="hover:text-gray-300">Terms Of Use</a>
            </nav>

            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Chat Button */}
      <button className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>
    </div>
  );
}