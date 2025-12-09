import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { HelpCircle } from "lucide-react"

const faqs = [
  {
    q: "Can wet rubber seeds still be sold?",
    a: "Yes, as long as not too wet. We will accept them at prices according to quality."
  },
  {
    q: "What is the minimum sale amount?",
    a: "Minimum 10 kg per sale. The more the better."
  },
  {
    q: "When is payment made?",
    a: "Direct cash when you deliver rubber seeds."
  },
  {
    q: "Do I need special tools?",
    a: "No need! Just regular bags/sacks are enough."
  },
  {
    q: "Why do you need my land documents?",
    a: "To ensure quality tracking for premium animal feed production and fair payment system."
  },
  {
    q: "What happens to my farm photos?",
    a: "They help us verify your farm location and maintain quality standards."
  },
  {
    q: "How is the batch number used?",
    a: "It tracks your seeds from collection to final processing, ensuring you get proper credit."
  }
]

export function FAQ() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Common Questions
        </h2>
        <p className="text-xl text-center text-gray-600 mb-16">
          Everything you need to know about Project Keystone
        </p>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  {faq.q}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-gray-600 ml-8">{faq.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}