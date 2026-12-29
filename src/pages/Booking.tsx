import { useSearchParams } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import AnimatedSection from "@/components/AnimatedSection";
import ConsultationForm from "@/components/ConsultationForm";
import { I, Icon } from "@/components/icons";
import { usePageTitle } from "@/lib/usePageTitle";

const steps = [
  { icon: I.send, title: "Send your request", text: "Choose a consultation type, a preferred date and time in East Africa Time, and briefly describe what you would like to discuss." },
  { icon: I.mail, title: "GLC confirms by email", text: "The form is a request, not a confirmed appointment. GLC replies directly to confirm the final time and meeting arrangement." },
  { icon: I.message, title: "Start the conversation", text: "The first conversation works out where the leverage is — leadership, structure, strategy, culture, coaching, or a combination." },
];

const Booking = () => {
  usePageTitle("Book a consultation");
  const [searchParams] = useSearchParams();
  return (
    <div>
      <PageHeader
        label="Book a Consultation"
        title={<>Start with a <span className="text-gold">Conversation</span></>}
        intro="Tell us what you are working on and when suits you. GLC confirms the appointment by email."
      />
      <section className="section-padding">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <AnimatedSection>
              <h2 className="font-heading text-3xl font-normal text-foreground mb-6">What Happens Next</h2>
              <div className="space-y-8">
                {steps.map((step) => (
                  <div key={step.title} className="flex items-start gap-4">
                    <Icon icon={step.icon} size={26} className="mt-1 shrink-0 text-gold-dark" />
                    <div>
                      <h3 className="font-heading text-xl font-normal text-foreground">{step.title}</h3>
                      <p className="mt-1 font-body text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
          <AnimatedSection delay={0.1} className="lg:col-span-3">
            <ConsultationForm initialService={searchParams.get("service") ?? ""} />
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Booking;
