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
      <header className="bg-white shadow-sm border-b">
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
            <div className='flex items-center gap-5'>
              <nav className="hidden md:flex space-x-6 text-sm text-gray-600">
                <a href="#" className="hover:text-gray-900">Request Service</a>
                <a href="#" className="hover:text-gray-900">Virtual Verification</a>
                <a href="#" className="hover:text-gray-900">Validate Document</a>
                <a href="#" className="hover:text-gray-900">About</a>
                <a href="#" className="hover:text-gray-900">Contact</a>
              </nav>
              <button className="bg-[#2F4CB0] text-white px-6 py-2 rounded text-sm font-medium hover:bg-blue-700">
                Login | Sign Up
              </button>

            </div>
           
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="">
          <div className="flex justify-center gap-5 items-center">
            <button className="flex items-center space-x-2 py-4 font-medium">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none">
                <g clip-path="url(#clip0_1_37)">
                  <path d="M7.33832 14.6681C11.2043 14.6681 14.3383 11.5341 14.3383 7.66809C14.3383 3.8021 11.2043 0.668091 7.33832 0.668091C3.47232 0.668091 0.338318 3.8021 0.338318 7.66809C0.338318 11.5341 3.47232 14.6681 7.33832 14.6681Z" fill="#57D057"/>
                  <path d="M5.99121 7.44336L7.58295 9.0351" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10.2358 6.3822L7.58295 9.0351" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </g>
                <defs>
                  <clipPath id="clip0_1_37">
                    <rect width="14" height="14" fill="white" transform="translate(0.338318 0.668091)"/>
                  </clipPath>
                </defs>
              </svg>
              <span className='text-[#212529]'>Validate Document</span>
            </button>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" width="7" height="9" viewBox="0 0 7 9" fill="none">
                <g clip-path="url(#clip0_1_51)">
                  <path d="M2.46404 8.22131L6.1023 4.58305L2.46404 0.944796" stroke="#A5A5A5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </g>
                <defs>
                  <clipPath id="clip0_1_51">
                    <rect width="9" height="6" fill="white" transform="matrix(0 -1 1 0 0.888321 8.99817)"/>
                  </clipPath>
                </defs>
              </svg>
            </div>
            <button className="flex items-center space-x-2 py-4 text-gray-500 hover:text-gray-700">
              <div className='rounded-full bg-[#2F4CB0] w-2 h-2'></div>
              <span className='text-[#2F4CB0]'>Document Info</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto sm:px-6 py-8">
        <div className="bg-white rounded-lg shadow-sm px-3 py-5 flex flex-col">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">APPLICANT REQUEST INFORMATION</h2>
          
          <div className="flex flex-col gap-5">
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
              <p className="text-xs text-[#212529] font-bold">Passport Photo</p>
            </div>

            {/* Information Grid */}
            <div className="flex-1 grid grid-cols-4 gap-5">
              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Applicant Name</p>
                <p className="text-xs text-[#212529] font-bold">JULIET OMODAN OSUJI</p>
              </div>

              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Service Name</p>
                <p className="text-xs text-[#212529] font-bold">Tint Permit Virtual Verification</p>
              </div>

              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Vehicle Make</p>
                <p className="text-xs text-[#212529] font-bold">Toyota</p>
              </div>

              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Vehicle Model</p>
                <p className="text-xs text-[#212529] font-bold">Camry</p>
              </div>

              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">VIN</p>
                <p className="text-xs text-[#212529] font-bold">4T1BK3EK0AU110454</p>
              </div>

              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Plate Number</p>
                <p className="text-xs text-[#212529] font-bold">SMK244JV</p>
              </div>

              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Vehicle Color</p>
                <p className="text-xs text-[#212529] font-bold">Black</p>
              </div>

              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Year of Manufacture</p>
                <p className="text-xs text-[#212529] font-bold">2010</p>
              </div>

              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Reason for Inquiry</p>
                <p className="text-xs text-[#212529] font-bold">Others</p>
              </div>

              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Category of Tint</p>
                <p className="text-xs text-[#212529] font-bold">Category 1</p>
              </div>

              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Approval Number</p>
                <p className="text-xs text-[#212529] font-bold">PSS08160000733879</p>
              </div>


              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Approval Date</p>
                <p className="text-xs text-[#212529] font-bold">16/08/2025</p>
              </div>

              <div className='flex flex-col gap-1'>
                <p className="text-xs text-[#A5A5A5]">Expiry Date</p>
                <p className="text-xs text-[#212529] font-bold">16/08/2026</p>
              </div>

             

             

             

             
            </div>
          </div>

          {/* Terms of Certificate */}
          <div className='mt-5'>
            <p className="text-xs text-[#A5A5A5]">Details of Certificate</p>
            <p className="text-xs text-[#212529] font-bold mt-1">
The Deputy Inspector-General of police, Department of Operations, has approved the use of tinted glass on the vehicle with the following details in <br/> accordance with Section 66(2) of the National Road Traffic Regulations (1997) and Section 1(1) of the Motor Vehicle (Prohibition of Tinted Glass) Act, <br/> Laws of the Federation of Nigeria            </p>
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
              <a href="#" >
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                  <g clip-path="url(#clip0_1_224)">
                    <path fillRule="evenodd" clip-rule="evenodd" d="M6.08944 1.66821H15.0984C17.5804 1.66821 19.5934 3.68021 19.5934 6.16421V15.1732C19.5934 17.6552 17.5814 19.6682 15.0974 19.6682H6.08944C3.60644 19.6682 1.59344 17.6562 1.59344 15.1722V6.16421C1.59344 3.68121 3.60544 1.66821 6.08944 1.66821ZM6.99344 10.6682C6.99344 8.68021 8.60544 7.06821 10.5934 7.06821C12.5814 7.06821 14.1934 8.68021 14.1934 10.6682C14.1934 12.6562 12.5814 14.2682 10.5934 14.2682C8.60544 14.2682 6.99344 12.6562 6.99344 10.6682Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                    <path fillRule="evenodd" clip-rule="evenodd" d="M15.5424 5.3811C15.3564 5.3821 15.2054 5.5331 15.2054 5.7191C15.2054 5.9051 15.3574 6.0561 15.5434 6.0561C15.7294 6.0561 15.8804 5.9051 15.8804 5.7191C15.8814 5.5321 15.7294 5.3811 15.5424 5.3811Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_1_224">
                      <rect width="20" height="20" fill="white" transform="translate(0.593445 0.668213)"/>
                    </clipPath>
                  </defs>
                </svg>
              </a>
              <a href="#" >
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                  <g clip-path="url(#clip0_1_237)">
                    <path fillRule="evenodd" clip-rule="evenodd" d="M6.4267 1.66821H15.4307C17.9137 1.66821 19.9267 3.68121 19.9267 6.16421V15.1732C19.9267 17.6552 17.9137 19.6682 15.4307 19.6682H6.4227C3.9397 19.6682 1.9267 17.6552 1.9267 15.1722V6.16821C1.9267 3.68321 3.9417 1.66821 6.4267 1.66821Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M11.8267 10.6682V19.6682" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M10.0267 11.5681H15.4267" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M11.8267 10.6681V9.72312C11.8267 8.25712 13.0157 7.06812 14.4817 7.06812H15.4267" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_1_237">
                      <rect width="20" height="20" fill="white" transform="translate(0.926697 0.668213)"/>
                    </clipPath>
                  </defs>
                </svg>
              </a>
              <a href="#" >
                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                  <g clip-path="url(#clip0_1_253)">
                    <path fillRule="evenodd" clip-rule="evenodd" d="M14.46 9.50865C14.46 12.6851 12.5742 14.954 9.27424 14.954C7.38853 14.954 6.63267 14.0066 5.97424 13.1389M5.97424 13.1389C5.98943 13.1364 7.38853 12.6851 7.38853 12.6851C5.81396 11.1529 5.69453 8.88344 6.9171 7.23975C7.49696 8.2779 8.57967 9.23588 9.74567 9.50865C9.79072 8.19773 10.7142 7.23975 12.1028 7.23975C13.0483 7.23975 13.6046 7.58664 13.9885 8.14731H15.4028L14.46 9.50865" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                    <path fillRule="evenodd" clip-rule="evenodd" d="M5.75995 1.66821H14.7639C17.2469 1.66821 19.2599 3.68121 19.2599 6.16421V15.1732C19.2599 17.6552 17.2469 19.6682 14.7639 19.6682H5.75595C3.27295 19.6682 1.25995 17.6552 1.25995 15.1722V6.16821C1.25995 3.68321 3.27495 1.66821 5.75995 1.66821Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_1_253">
                      <rect width="20" height="20" fill="white" transform="translate(0.259949 0.668213)"/>
                    </clipPath>
                  </defs>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Chat Button */}
      <button className="fixed bottom-6 right-6 bg-[#2E7AFA] text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
        <path d="M24.2807 7.76937V7.70937C23.2345 3.47187 17.3316 1.95312 12.6029 1.95312C7.8741 1.95312 1.9566 3.45312 0.910355 7.76562C0.512873 10.3077 0.512873 12.8961 0.910355 15.4381C1.35285 17.2156 2.80411 18.6744 5.17035 19.7169L3.67035 21.5919C3.51769 21.7838 3.42237 22.015 3.3954 22.2588C3.36842 22.5025 3.41089 22.749 3.51789 22.9696C3.6249 23.1903 3.7921 23.3763 4.0002 23.506C4.20831 23.6358 4.44885 23.7041 4.6941 23.7031C4.88045 23.7044 5.0648 23.6647 5.2341 23.5869L10.6866 21.0781C11.3579 21.1456 11.9954 21.1794 12.5879 21.1794C16.7279 21.1944 23.2416 19.6644 24.2804 15.3931C24.7116 12.8702 24.712 10.2923 24.2807 7.76937Z" fill="white"/>
      </svg>
      </button>
    </div>
  );
}