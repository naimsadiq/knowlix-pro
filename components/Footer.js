export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-4 text-blue-400">Knowlix</h3>
          <p className="text-gray-400 text-sm leading-relaxed">Empowering your creative journey with expert-led courses and community support.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
          <ul className="text-gray-400 text-sm space-y-2">
            <li>Home</li>
            <li>All Courses</li>
            <li>Success Stories</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-lg">Support</h4>
          <ul className="text-gray-400 text-sm space-y-2">
            <li>FAQ</li>
            <li>Contact Us</li>
            <li>Terms of Service</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-lg">Connect</h4>
          <p className="text-gray-400 text-sm mb-2">Dhaka, Bangladesh</p>
          <p className="text-gray-400 text-sm">support@knowlix.com</p>
        </div>
      </div>
      <div className="text-center text-gray-500 text-sm mt-12 border-t border-gray-800 pt-8">
        &copy; 2024 Knowlix. All rights reserved.
      </div>
    </footer>
  );
}