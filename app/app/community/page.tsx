import Link from "next/link";
import { SectionTitle, Button } from "@/components/ui";

export default function CommunityPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Community"
        description="Join a practitioner network with mentorship, events, kit discounts and job board access."
      />

      <div className="card p-7 mb-8 border-2 border-accent/20 bg-accent-light/50 rounded-2xl">
        <h3 className="heading-md mb-3">Akash in Africa — Community Teaching Arm</h3>
        <p className="text-hary-700 text-sm leading-relaxed mb-4">
          Hary's passion project for teaching quantum computing and blockchain across Africa. Free cohorts, mentorship, learning space, and internet access. Started in 2024. Events at Unilag, YABATECH, and FUTVS Yaba.
        </p>
        <Link
          href="/community/akash"
          className="inline-flex items-center gap-2 text-accent font-medium hover:text-accent-dark"
        >
          Explore Akash in Africa →
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20 lg:mb-28">
        {[
          {
            name: "Basic (Student)",
            price: "₦2,500",
            period: "/month",
            desc: "Community access, resource library, roadmaps, peer support.",
            features: ["Resource library", "Learning roadmaps", "Peer support", "7-day trial"],
          },
          {
            name: "Pro (Practitioner)",
            price: "₦7,500",
            period: "/month",
            desc: "All Basic + mentorship, members-only events, kit discounts, job board.",
            features: ["Mentorship access", "Members-only events", "20% kit discounts", "Job board"],
            featured: true,
          },
          {
            name: "Enterprise (Team)",
            price: "₦25,000",
            period: "/month",
            desc: "All Pro + team seats, admin dashboard, corporate training discounts.",
            features: ["Team seats", "Admin dashboard", "Corporate training discounts", "Private channel"],
          },
        ].map((tier, i) => (
          <div key={i} className={`card p-8 hover:shadow-lg transition-shadow flex flex-col ${tier.featured ? "border-accent bg-accent-light ring-2 ring-accent/20" : "border-hary-800/10 bg-white"}`}>
            <h3 className="heading-md mb-2">{tier.name}</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-bold text-hary-900">{tier.price}</span>
              <span className="text-hary-500">{tier.period}</span>
            </div>
            <p className="text-hary-600 text-sm leading-relaxed mb-6">{tier.desc}</p>
            <ul className="space-y-3 mb-8 flex-1">
              {tier.features.map((f, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-hary-700">
                  <span className="text-accent font-bold">✓</span> {f}
                </li>
              ))}
            </ul>
            <Button asChild href="/pricing">
              Join {tier.name}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
