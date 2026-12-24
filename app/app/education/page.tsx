import Link from "next/link";
import { SectionTitle, Button } from "@/components/ui";

export default function EducationPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Education & Training"
        description="Everything we build, we teach. Workshops, courses, bootcamps and career tracks — with transparent pricing and installment options."
      />

      <div className="mb-20 lg:mb-28">
        <div className="container grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="heading-lg mb-4">Learn by building</h2>
            <p className="text-hary-700 leading-relaxed mb-6">
              Every service Hary delivers is also a curriculum we teach. From
              one-day workshops to six-month career tracks, our education is
              grounded in real delivery experience — not theory.
            </p>
            <ul className="space-y-3 text-hary-700 mb-8">
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">✓</span>
                Transparent pricing with installment options
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">✓</span>
                Certificate of completion included
              </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent font-bold">✓</span>
                Community access with every enrolment
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold">✓</span>
                7-day money-back guarantee
              </li>
            </ul>
            <Button asChild href="/pricing">
              View Education Pricing
            </Button>
          </div>
          <div className="card p-8">
            <h3 className="heading-md mb-4">Our programs</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-lg border border-hary-800/10 bg-hary-50/30">
                <h4 className="font-semibold text-hary-900 mb-1">Introductory Workshop — ₦50,000</h4>
                <p className="text-xs text-hary-600">1 day • Beginners • Certificate included</p>
              </div>
              <div className="p-4 rounded-lg border border-hary-800/10 bg-hary-50/30">
                <h4 className="font-semibold text-hary-900 mb-1">Short Course — ₦150,000</h4>
                <p className="text-xs text-hary-600">4 weeks • Skill acquisition • 2 installments</p>
              </div>
              <div className="p-4 rounded-lg border border-hary-800/10 bg-hary-50/30">
                <h4 className="font-semibold text-hary-900 mb-1">Bootcamp — ₦600,000</h4>
                <p className="text-xs text-hary-600">12 weeks • Job readiness • 3–6 installments</p>
              </div>
              <div className="p-4 rounded-lg border border-hary-800/10 bg-hary-50/30">
                <h4 className="font-semibold text-hary-900 mb-1">Career Track — ₦1,200,000</h4>
                <p className="text-xs text-hary-600">6 months • Career change • 6 installments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
