export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">Project Keystone</h3>
            <p className="text-gray-400">
              Turning rubber seed waste into sustainable income for farmers.
              Supporting local animal feed production and environmental sustainability.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-primary transition-colors">Benefits</a></li>
              <li><a href="#how-to-join" className="hover:text-primary transition-colors">How to Join</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Program Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#schedule" className="hover:text-primary transition-colors">Schedule</a></li>
              <li><a href="#who-can-join" className="hover:text-primary transition-colors">Eligibility</a></li>
              <li><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Traceability System</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <p className="text-gray-400 mb-4">
              Join over 1,000 farmers turning waste into wealth
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                Phone
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                WhatsApp
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                Email
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Project Keystone. All rights reserved.</p>
          <p className="mt-2">Program by Project Keystone</p>
          <p className="mt-1">Certified for sustainable animal feed production</p>
        </div>
      </div>
    </footer>
  )
}