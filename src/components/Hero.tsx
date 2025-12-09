import { Button } from "@/components/ui/button"
import { ArrowRight, Droplets } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="mb-8">
          <Droplets className="h-16 w-16 text-primary mx-auto mb-4" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
          Rubber Seeds → Cash
        </h1>
        <h2 className="text-3xl md:text-5xl font-bold text-primary mb-8">
          Project Keystone Program
        </h2>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto font-semibold">
          Turn Waste into Wealth
        </p>
        <div className="bg-green-100 rounded-lg p-6 mb-8 max-w-2xl mx-auto">
          <p className="text-lg text-gray-700">
            Get extra income from rubber seeds that are usually thrown away
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-lg px-8 py-6">
            Register Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-6">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  )
}