import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Users, MessageSquare } from "lucide-react"

export function Contact() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-primary flex items-center gap-2">
                <Users className="h-6 w-6" />
                Project Keystone Team
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary" />
                <span>[Local Phone Number]</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-green-600" />
                <span>[WhatsApp Number]</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Office in [Nearest City]</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-primary flex items-center gap-2">
                <Users className="h-6 w-6" />
                Village Coordinator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="font-semibold">Pak Yuda & Yoseph</p>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary" />
                <span>[Coordinator's Phone]</span>
              </div>
              <p className="text-sm text-gray-600">
                Available: Monday-Saturday<br />
                8 AM - 5 PM
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-primary flex items-center gap-2">
                <MessageSquare className="h-6 w-6" />
                Emergency Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm font-semibold mb-2">For collection issues:</p>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-red-600" />
                <span>[Hotline Number]</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-sm">keystone@project.co.id</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="max-w-4xl mx-auto bg-primary/5 border-2 border-primary/20">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Register Now!
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              Don't Wait, Limited Opportunity!
            </p>
            <div className="bg-white rounded-lg p-4 mb-6 max-w-2xl mx-auto">
              <p className="font-semibold text-gray-800 mb-2">
                First 1,000 people will get special bonuses
              </p>
              <p className="text-2xl font-bold text-primary">
                YOUR RUBBER SEEDS = YOUR MONEY
              </p>
              <p className="text-sm text-gray-600 mt-2">
                This program is free, no registration fees
              </p>
            </div>
            <Button size="lg" className="text-lg px-8 py-4">
              Register Now
            </Button>
            <div className="mt-6 text-left bg-white rounded-lg p-4 max-w-2xl mx-auto">
              <p className="font-semibold mb-2">Registration Requirements:</p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>✅ Valid ID card</li>
                <li>✅ Land ownership documents</li>
                <li>✅ 2 farm photos</li>
                <li>✅ Simple registration form</li>
                <li>✅ 5 minutes to complete</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}