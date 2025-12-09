import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UserCheck, Package, HandCoins } from "lucide-react"

export function HowToJoin() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          How to Join the Program
        </h2>
        <p className="text-xl text-center text-gray-600 mb-16 max-w-3xl mx-auto">
          Simple 3-step process to start earning from rubber seeds
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1 rounded-bl-lg">
              December 2025
            </div>
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserCheck className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">STEP 1: Register Now</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Attend village meetings
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Fill out simple form (5 minutes)
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Bring: ID card (KTP), Land ownership papers, 2 photos of your farm
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Get membership card
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Prepare bags/sacks for rubber seeds
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-green-600 text-white px-3 py-1 rounded-bl-lg">
              Preparation
            </div>
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">STEP 2: Prepare Rubber Seeds</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Collect fallen rubber seeds daily
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Store in dry place
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Don't mix with other waste
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Prepare 10-20 kg per sale
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  Note collection dates
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-green-700 text-white px-3 py-1 rounded-bl-lg">
              Starting Jan 2026
            </div>
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <HandCoins className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">STEP 3: Deliver & Get Money</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="mb-4">
                <p className="font-semibold text-gray-700 mb-2">Bring to collection point:</p>
                <ul className="space-y-1 text-gray-600 text-sm">
                  <li>• Your member ID</li>
                  <li>• Seeds in clean bags</li>
                  <li>• Collection record sheet</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-gray-700 mb-2">Our team will:</p>
                <ul className="space-y-1 text-gray-600 text-sm">
                  <li>• Weigh your seeds</li>
                  <li>• Check seed quality</li>
                  <li>• Record batch number</li>
                  <li>• Pay cash immediately</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}