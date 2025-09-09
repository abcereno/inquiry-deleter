import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-6">Inquiry Deleter</h3>
            <p className="text-gray-300 mb-6">
              Professional inquiry deletion services protecting your digital privacy 
              with industry-leading results and ongoing monitoring.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                <span className="text-sm font-bold">f</span>
              </div>
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                <span className="text-sm font-bold">t</span>
              </div>
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                <span className="text-sm font-bold">in</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Retail</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="hover:text-white transition-colors">Inquiry Removal</li>
              <li className="hover:text-white transition-colors">100% Secure</li>
              <li className="hover:text-white transition-colors">Confidential</li>
              <li className="hover:text-white transition-colors">Ongoing Monitoring</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Partners</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="hover:text-white transition-colors">Partner Dashboard</li>
              <li className="hover:text-white transition-colors">Become a Partner</li>
              <li className="hover:text-white transition-colors">API Documentation</li>
              <li className="hover:text-white transition-colors">Support</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <div className="space-y-3 text-gray-300">
              <p>📧 support@inquirydeleter.com</p>
              <p>📞 1-(919)-300-5202</p>
              <p>🕒 24/7 Support Available</p>
              <p>📍 Secure & Confidential</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Inquiry Deleter. All rights reserved. Your privacy is our priority.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="https://inquirydeleter.com/privacy-policy-2801-9687" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="https://inquirydeleter.com/terms-and-conditions-2234-3996" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;