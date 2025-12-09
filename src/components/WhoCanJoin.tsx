import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export function WhoCanJoin() {
  const eligibleGroups = [
    "Rubber farm owners (big/small)",
    "Workers in rubber plantations",
    "Farmers who have rubber trees",
    "Housewives who want to help husbands",
    "Young people who want extra income"
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Who Can Join?
        </h2>
        <p className="text-xl text-center text-gray-600 mb-12">
          This program is open to everyone involved in rubber farming
        </p>

        <Card className="max-w-3xl mx-auto">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-4">
              {eligibleGroups.map((group, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-green-50 transition-colors">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{group}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}