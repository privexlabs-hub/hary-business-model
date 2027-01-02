import Link from "next/link";
import { SectionTitle, Button } from "@/components/ui";

export default function AkashPage() {
  return (
    <div className="section max-w-5xl mx-auto">
      <SectionTitle
        title="Akash in Africa"
        description="Hary's community and teaching arm — training learners in quantum computing and blockchain across Africa. Free cohorts, mentorship, learning space, and internet access. Since 2024."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 lg:mb-24">
        <div className="space-y-8">
          <div className="card p-7">
            <h3 className="heading-md mb-4">About Akash in Africa</h3>
            <p className="text-hary-700 text-sm leading-relaxed mb-4">
              Akash in Africa is Hary's community and teaching arm — a passion project dedicated to training and mentoring learners in quantum computing and blockchain technology across Africa. It is separate from Hary's commercial client services and exists to create impact, access, and mentorship.
            </p>
            <ul className="space-y-3 text-hary-700 text-sm list-disc list-inside">
              <li>Free cohort-based training in quantum computing and blockchain</li>
              <li>Mentorship from Hary and volunteer mentors</li>
              <li>Physical learning space with internet access in Lagos</li>
              <li>Remote access for learners anywhere in Africa</li>
              <li>Campus events at Unilag, YABATECH, FUTVS Yaba, and beyond</li>
              <li>Started in 2024</li>
            </ul>
          </div>
          <div className="card p-7">
            <h3 className="heading-md mb-4">What Learners Receive</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Free training",
                "Mentorship",
                "Learning space",
                "Internet access",
                "Completion certificate",
                "Alumni network",
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-hary-700 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="card p-7 border-l-4 border-l-accent">
            <h3 className="heading-md mb-4">Active Cohorts</h3>
            <p className="text-hary-700 text-sm leading-relaxed mb-4">
              Cohorts run every 8–12 weeks in Quantum Computing Fundamentals, Blockchain Development, and Quantum + Blockchain Intersections. Applications are always open.
            </p>
            <Link
              href="/community/akash/cohorts"
              className="inline-flex items-center gap-2 text-accent font-medium text-sm hover:text-accent-dark"
            >
              View Cohorts →
            </Link>
          </div>
          <div className="card p-7 border-l-4 border-l-accent">
            <h3 className="heading-md mb-4">Campus Events</h3>
            <p className="text-hary-700 text-sm leading-relaxed mb-4">
              We've hosted events at University of Lagos (Unilag), YABATECH, and Federal University of Technology and Vocational Studies, Yaba. See all past and upcoming events.
            </p>
            <Link
              href="/community/akash/events"
              className="inline-flex items-center gap-2 text-accent font-medium text-sm hover:text-accent-dark"
            >
              View Events →
            </Link>
          </div>
        </div>
      </div>

      <div className="card p-8 border-2 border-dashed border-accent/30 rounded-2xl mb-16 lg:mb-24">
        <h3 className="heading-md mb-4">Ready to Join?</h3>
        <p className="text-hary-700 text-sm leading-relaxed mb-6">
          Akash in Africa is free for learners. Whether you're a university student, a career switcher, or a self-learner — if you're curious about quantum computing or blockchain, we want to hear from you.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Link
            href="/community/akash/cohorts"
            className="btn-primary text-sm py-3"
          >
            Apply to a Cohort
          </Link>
          <Link
            href="/community/akash/events"
            className="text-accent font-medium text-sm hover:text-accent-dark"
          >
            See Campus Events
          </Link>
          <Link
            href="/contact"
            className="text-accent font-medium text-sm hover:text-accent-dark"
          >
            Become a Campus Partner
          </Link>
        </div>
      </div>
    </div>
  );
}
