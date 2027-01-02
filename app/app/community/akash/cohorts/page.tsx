import Link from "next/link";
import { SectionTitle, Button } from "@/components/ui";

export default function CohortsPage() {
  return (
    <div className="section max-w-5xl mx-auto">
      <SectionTitle
        title="Akash Cohorts"
        description="Free, structured learning groups in quantum computing and blockchain. Cohorts run every 8–12 weeks. Applications are always open."
      />

      <div className="card p-7 mb-12 lg:mb-16">
        <h3 className="heading-md mb-4">Cohort Tracks</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {[
            {
              name: "Quantum Computing Fundamentals",
              desc: "Qubits, quantum gates, quantum algorithms, and quantum programming. No prior physics background required.",
              level: "Beginner",
            },
            {
              name: "Blockchain Development",
              desc: "Smart contracts, decentralized applications, consensus mechanisms, and Web3 development.",
              level: "Beginner to Intermediate",
            },
            {
              name: "Quantum + Blockchain Intersections",
              desc: "Quantum-resistant cryptography, quantum-secure blockchain, and emerging research at the frontier.",
              level: "Advanced",
            },
          ].map((track, i) => (
            <div key={i} className="card p-6">
              <h4 className="heading-sm mb-2">{track.name}</h4>
              <p className="text-hary-700 text-xs leading-relaxed mb-3">{track.desc}</p>
              <span className="badge badge-outline text-xs">{track.level}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-7 mb-12 lg:mb-16">
        <h3 className="heading-md mb-4">How Cohorts Work</h3>
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Stage</th>
              <th className="thead text-left">What Happens</th>
              <th className="thead text-left">Timeline</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Application</td>
              <td className="py-2 text-hary-700">Submit your application via the link below</td>
              <td className="py-2 text-hary-700">Rolling</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Review & Acceptance</td>
              <td className="py-2 text-hary-700">We review applications and prioritize underserved learners</td>
              <td className="py-2 text-hary-700">1 week</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Orientation</td>
              <td className="py-2 text-hary-700">Welcome session, tools setup, mentor matching</td>
              <td className="py-2 text-hary-700">Week 0</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Learning</td>
              <td className="py-2 text-hary-700">Weekly sessions, hands-on projects, resource library</td>
              <td className="py-2 text-hary-700">Weeks 1–10</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Capstone</td>
              <td className="py-2 text-hary-700">Build a quantum or blockchain project with mentor guidance</td>
              <td className="py-2 text-hary-700">Weeks 10–11</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Showcase</td>
              <td className="py-2 text-hary-700">Demo day, certificate award, alumni welcome</td>
              <td className="py-2 text-hary-700">Week 12</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card p-7 border-2 border-dashed border-accent/30 rounded-2xl mb-12 lg:mb-16">
        <h3 className="heading-md mb-4">Apply to the Next Cohort</h3>
        <p className="text-hary-700 text-sm leading-relaxed mb-6">
          Cohorts are free. Open to learners across Africa — university students, secondary school students, career switchers, and self-learners. Priority given to underserved communities and learners from partner campuses.
        </p>
        <Button asChild href="/contact">
          Submit Cohort Application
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
