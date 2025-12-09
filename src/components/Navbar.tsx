import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold text-primary">
            Project Keystone
          </div>

          <div className="hidden md:flex space-x-6">
            <a href="#home" className="text-gray-600 hover:text-primary transition-colors">
              Home
            </a>
            <a href="#features" className="text-gray-600 hover:text-primary transition-colors">
              Benefits
            </a>
            <a href="#how-to-join" className="text-gray-600 hover:text-primary transition-colors">
              How to Join
            </a>
            <a href="#schedule" className="text-gray-600 hover:text-primary transition-colors">
              Schedule
            </a>
            <a href="#who-can-join" className="text-gray-600 hover:text-primary transition-colors">
              Eligibility
            </a>
            <a href="#faq" className="text-gray-600 hover:text-primary transition-colors">
              FAQ
            </a>
            <a href="#contact" className="text-gray-600 hover:text-primary transition-colors">
              Contact
            </a>
          </div>

          <div className="hidden md:flex">
            <Button>Register Now</Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-3">
              <a href="#home" className="text-gray-600 hover:text-primary transition-colors">
                Home
              </a>
              <a href="#features" className="text-gray-600 hover:text-primary transition-colors">
                Benefits
              </a>
              <a href="#how-to-join" className="text-gray-600 hover:text-primary transition-colors">
                How to Join
              </a>
              <a href="#schedule" className="text-gray-600 hover:text-primary transition-colors">
                Schedule
              </a>
              <a href="#who-can-join" className="text-gray-600 hover:text-primary transition-colors">
                Eligibility
              </a>
              <a href="#faq" className="text-gray-600 hover:text-primary transition-colors">
                FAQ
              </a>
              <a href="#contact" className="text-gray-600 hover:text-primary transition-colors">
                Contact
              </a>
              <Button className="w-full mt-4">Register Now</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}