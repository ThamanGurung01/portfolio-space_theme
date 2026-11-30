import React from 'react';
const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-800 rounded-md text-white py-6 text-center">
      <p>© {new Date().getFullYear()} Thaman Gurung. All rights reserved.</p>
    </footer>
  );
}
export default Footer;