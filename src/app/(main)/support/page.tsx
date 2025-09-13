
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { HelpCircle, Code } from 'lucide-react';

export default function SupportPage() {
  const faqs = [
    {
      question: "How do I book a ticket?",
      answer: "Navigate to the Route Planner, find your desired route, and click 'Book Now'. You can pay using the integrated UPI wallet."
    },
    {
      question: "Where can I find my tickets?",
      answer: "All your purchased tickets are stored in the 'Ticket Wallet' section, accessible from the main menu."
    },
    {
      question: "How does the logistics service work?",
      answer: "Go to the 'Logistics' section, enter pickup and drop-off details, and confirm the booking. A rider will be assigned to you shortly."
    },
    {
      question: "What is the Emergency SOS button for?",
      answer: "In case of an emergency, tap the SOS button to quickly contact emergency services and share your live location with your trusted contacts."
    }
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
            <HelpCircle className="h-6 w-6" />
            <CardTitle>Help &amp; Support</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-6">Find answers to frequently asked questions below.</p>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index + 1}`} key={index}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
           <AccordionItem value="developer">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <Code className="h-4 w-4" />
                <span>Developer</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              developed by Kaif Kamal
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
