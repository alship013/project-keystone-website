import { Card, CardContent } from "@/components/ui/card"

export function About() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          About Project Keystone
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card>
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold text-primary mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To create innovative and sustainable solutions that address the world's most pressing challenges.
                We believe in the power of technology to drive positive change and create a better future for all.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold text-primary mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A world where technology and sustainability go hand in hand, creating opportunities
                and solving problems through innovative thinking and collaborative effort.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}