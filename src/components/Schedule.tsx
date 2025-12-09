import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, Gift } from "lucide-react"

export function Schedule() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Important Schedule
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="md:col-span-2 lg:col-span-3">
            <CardHeader>
              <CardTitle className="text-xl text-primary flex items-center gap-2">
                <Calendar className="h-6 w-6" />
                December 2025 (Weekly Schedule)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <p className="font-semibold text-primary mb-2">Week 1:</p>
                  <p className="text-sm text-gray-600 mb-1">Registration & Document Collection</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Village meetings & registration</li>
                    <li>• Bring ID card & land papers</li>
                    <li>• Get member ID number</li>
                    <li>• Take farm photos</li>
                    <li>• Get your member card</li>
                    <li>• Collection guide distribution</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-primary mb-2">Week 2:</p>
                  <p className="text-sm text-gray-600 mb-1">Training Session</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Learn collection methods</li>
                    <li>• Quality standards training</li>
                    <li>• Get collection bags</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-primary mb-2">Week 3:</p>
                  <p className="text-sm text-gray-600 mb-1">Practice Collection</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Start collecting seeds</li>
                    <li>• Store properly at home</li>
                    <li>• Prepare for first delivery</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-primary mb-2">Week 4:</p>
                  <p className="text-sm text-gray-600 mb-1">Final Preparation</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Collection point opening</li>
                    <li>• Program official launch</li>
                    <li>• First batch welcome</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-primary flex items-center gap-2">
                <Clock className="h-6 w-6" />
                January 2026
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold text-gray-700 mb-2">Collection Period</p>
              <p className="text-sm text-gray-600 mb-2">Every Monday & Thursday:</p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• 8 AM - 4 PM collection time</li>
                <li>• Payment on the spot</li>
                <li>• Quality check on site</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-primary flex items-center gap-2">
                <Gift className="h-6 w-6" />
                February 2026
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold text-gray-700 mb-2">Bonus Period</p>
              <div className="space-y-2">
                <div className="bg-green-50 p-2 rounded">
                  <p className="text-xs font-semibold text-green-700">First 2 weeks:</p>
                  <p className="text-xs text-green-600">10% bonus for early suppliers</p>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <p className="text-xs font-semibold text-gray-700">Last 2 weeks:</p>
                  <p className="text-xs text-gray-600">Regular collection & Bonus distribution</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2 lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-xl text-primary">Key Dates</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex justify-between">
                  <span>Registration Opens:</span>
                  <span className="font-semibold">Dec 1, 2025</span>
                </li>
                <li className="flex justify-between">
                  <span>Collection Starts:</span>
                  <span className="font-semibold">Jan 5, 2026</span>
                </li>
                <li className="flex justify-between">
                  <span>Early Bird Bonus:</span>
                  <span className="font-semibold">Feb 1-14, 2026</span>
                </li>
                <li className="flex justify-between">
                  <span>Program Ends:</span>
                  <span className="font-semibold">Feb 28, 2026</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}