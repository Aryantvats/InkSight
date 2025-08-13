import React from 'react';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-60 text-sm text-gray-500">
      <div className="flex flex-wrap justify-between items-start gap-8 md:gap-6 pb-6 border-borderColor border-b">
        
        <div>
          <img src={assets.logo} alt="logo" className="h-8 md:h-9" />
          <p className="max-w-80 mt-3">
            Inksight brings you fresh ideas, inspiring stories, and thoughtful perspectives to keep your mind engaged and curious.
          </p>
          <div className="flex items-center gap-3 mt-6">
            <a href="#"><img src={assets.facebook_logo} className="w-5 h-5" alt="Facebook" /></a>
            <a href="#"><img src={assets.instagram_logo} className="w-5 h-5" alt="Instagram" /></a>
            <a href="#"><img src={assets.twitter_logo} className="w-5 h-5" alt="Twitter" /></a>
            <a href="#"><img src={assets.gmail_logo} className="w-5 h-5" alt="Gmail" /></a>
          </div>
        </div>

        <div className="flex flex-wrap justify-between w-1/2 gap-8">
          <div>
            <h2 className="text-base font-medium text-gray-800 uppercase">Quick Links</h2>
            <ul className="mt-3 flex flex-col gap-1.5">
              <li><a href="#">Home</a></li>
              <li><a href="#">Best Sellers</a></li>
              <li><a href="#">Offers & Deals</a></li>
              <li><a href="#">Contact us</a></li>
              <li><a href="#">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-medium text-gray-800 uppercase">Need Help?</h2>
            <ul className="mt-3 flex flex-col gap-1.5">
              <li><a href="#">Delivery Information</a></li>
            <li><a href="#">Return & Refund Policy</a></li>
            <li><a href="#">Payment Methods</a></li>
            <li><a href="#">Track your Order</a></li>
            <li><a href="#">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-medium text-gray-800 uppercase">Follow Us</h2>
            <ul className="mt-3 flex flex-col gap-1.5">
              <li><a href="#">Instagram</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">YouTube</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-2 items-center justify-between py-5">
        <p>© {new Date().getFullYear()} ATAP. All rights reserved.</p>
        <ul className="flex items-center gap-4">
          <li><a href="#">Privacy</a></li>
          <li>|</li>
          <li><a href="#">Terms</a></li>
          <li>|</li>
          <li><a href="#">Cookies</a></li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
