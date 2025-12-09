import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Leaf, Clock, Award } from "lucide-react"

const features = [
  {
    icon: DollarSign,
    title: "GET EXTRA INCOME",
    description: "Rubber seeds that are usually thrown away can now be sold. No capital needed, just collect rubber seeds and get paid immediately."
  },
  {
    icon: Clock,
    title: "VERY EASY",
    description: "No need to buy equipment. Fast and simple process. We provide collection points in your village."
  },
  {
    icon: Leaf,
    title: "SUPPORT THE ENVIRONMENT",
    description: "Clean your farm from waste, help community programs, and produce local animal feed."
  },
  {
    icon: Award,
    title: "SPECIAL BONUSES",
    description: "First 100 suppliers get 5% extra! First 1,000 registrants get special bonuses and early payment privileges."
  }
]

export function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Why Join This Program?
        </h2>
        <p className="text-xl text-center text-gray-600 mb-16 max-w-3xl mx-auto">
          Transform your rubber farm waste into a sustainable income source
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow h-full">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}