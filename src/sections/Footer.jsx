import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="w-full py-8 bg-background border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-gray-500 text-sm font-medium">
          &copy; {new Date().getFullYear()} Muhiyadeen K. All rights reserved.
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="text-gray-500 hover:text-white transition-colors">
            <FaGithub className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-500 hover:text-[#0A66C2] transition-colors">
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-500 hover:text-[#1DA1F2] transition-colors">
            <FaTwitter className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
