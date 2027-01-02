import Link from "next/link";
import { SectionTitle, Button } from "@/components/ui";

export default function EventsPage() {
  return (
    <div className="section max-w-5xl mx-auto">
      <SectionTitle
        title="Campus Events"
        description="Akash in Africa hosts workshops, talks, and hackathons at universities and schools across Nigeria. All events are free for partner institutions."
      />

      <div className="card p-7 mb-12 lg:mb-16 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Institution</th>
              <th className="thead text-left">Location</th>
              <th className="thead text-left">Engagement</th>
              <th className="thead text-left">Year</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">University of Lagos (Unilag)</td>
              <td className="py-2 text-hary-700">Akoka, Lagos</td>
              <td className="py-2 text-hary-700">Workshop, talk, student mentorship</td>
              <td className="py-2 text-hary-700">2024</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Yaba College of Technology (YABATECH)</td>
              <td className="py-2 text-hary-700">Yaba, Lagos</td>
              <td className="py-2 text-hary-700">Training event, student onboarding</td>
              <td className="py-2 text-hary-700">2024</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Federal University of Technology and Vocational Studies, Yaba (FUTVS Yaba)</td>
              <td className="py-2 text-hary-700">Yaba, Lagos</td>
              <td className="py-2 text-hary-700">Campus event, quantum/blockchain intro</td>
              <td className="py-2 text-hary-700">2024</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card p-7 mb-12 lg:mb-16">
        <h3 className="heading-md mb-4">Event Types We Host</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: "Introductory Talk",
              desc: "Quantum computing and blockchain basics for beginners — 2–3 hours.",
            },
            {
              name: "Hands-on Workshop",
              desc: "Practical coding session (quantum circuits, smart contracts) — half-day to full day.",
            },
            {
              name: "Student Onboarding",
              desc: "Cohort application support, mentor matching — 1–2 hours.",
            },
            {
              name: "Hackathon",
              desc: "Build quantum/blockchain solutions in teams — 24–48 hours.",
            },
            {
              name: "Faculty Engagement",
              desc: "Curriculum consultation, research collaboration — 1–2 hours.",
            },
          ].map((event, i) => (
            <div key={i} className="card p-6">
              <h4 className="heading-sm mb-2">{event.name}</h4>
              <p className="text-hary-700 text-xs leading-relaxed">{event.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-7 border-2 border-dashed border-accent/30 rounded-2xl mb-12 lg:mb-16">
        <h3 className="heading-md mb-4">Become a Campus Partner</h3>
        <p className="text-hary-700 text-sm leading-relaxed mb-6">
          We partner with universities, polytechnics, and schools to bring quantum computing and blockchain training to students at no cost. We provide the content, mentors, and delivery — you provide the venue and student mobilization.
        </p>
        <ul className="space-y-2 text-hary-700 text-sm list-disc list-inside mb-6">
          <li>Free training for your students</li>
          <li>Faculty exposure to emerging technologies</li>
          <li>Improved student employability</li>
          <li>Institutional visibility as a tech-engaged campus</li>
        </ul>
        <Button asChild href="/contact">
          Partner with Akash in Africa
        </Button>
      </div>

      <div className="mt-16 lg:mt-24 text-center">
        <Link href="/community/akash" className="text-hary-600 hover:text-hary-900 text-sm">
          ← Back to Akash in Africa
        </Link>
      </div>
    </div>
  );
}
