import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <i className="fas fa-envelope-open-text text-2xl text-primary"></i>
              <span className="text-xl font-bold">DiscoverMail</span>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-md">
              The ultimate platform for discovering personalized newsletter recommendations based on your interests. 
              Join thousands who trust our curated selections.
            </p>
            <div className="flex items-center space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-instagram text-xl"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Platform</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">How it Works</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">For Publishers</Link></li>
              <li><Link href="/categories" className="text-gray-300 hover:text-white transition-colors">Categories</Link></li>
              <li><Link href="/discover" className="text-gray-300 hover:text-white transition-colors">Top Newsletters</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 DiscoverMail. All rights reserved. Made with <i className="fas fa-heart text-red-500"></i> for newsletter enthusiasts.
          </p>
        </div>
      </div>
    </footer>
  );
}
