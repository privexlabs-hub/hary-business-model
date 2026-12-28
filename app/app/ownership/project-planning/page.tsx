import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function ProjectPlanningPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Project Planning"
        description="Every Hary engagement runs on a written project plan — milestones, owners, acceptance criteria, and communication rhythms agreed before work begins."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 lg:mb-32">
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">📄</div>
          <h3 className="heading-md mb-3">Scope of Work (SOW)</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            Deliverables, out-of-scope items, milestones, assumptions, and acceptance criteria — the single source of truth.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">📅</div>
          <h3 className="heading-md mb-3">Milestone Schedule</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            Target dates, deliverables, owners, and acceptance criteria for every phase from discovery to handover.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">👥</div>
          <h3 className="heading-md mb-3">Resource Allocation</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            PM, tech lead, designer, engineers, QA, DevOps — with allocation and responsibilities.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">💬</div>
          <h3 className="heading-md mb-3">Communication Plan</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            Who gets what updates, how often, and through which channel — client portal, weekly reports, milestone reviews.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">⚠️</div>
          <h3 className="heading-md mb-3">Risk Register</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            Likelihood, impact, mitigation, and owner for every identified risk — reviewed weekly.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">✅</div>
          <h3 className="heading-md mb-3">Quality Gates</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            Internal QA, client acceptance, documentation updates, and change log checks before any milestone advances.
          </p>
        </div>
      </div>

      <SectionTitle title="Project Plan Contents" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 lg:mb-32">
        <div className="space-y-6">
          <div className="card p-7">
            <h4 className="heading-md mb-4">Executive Summary</h4>
            <p className="text-hary-700 text-sm leading-relaxed mb-3">
              Project name, client, PM, tech lead, business problem, solution, contract value, currency, payment schedule, target go-live.
            </p>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Scope Baseline</h4>
            <p className="text-hary-700 text-sm leading-relaxed mb-3">
              In-scope deliverables, out-of-scope items, key assumptions, and constraints — linked to the signed SOW.
            </p>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Resource Allocation</h4>
            <p className="text-hary-700 text-sm leading-relaxed mb-3">
              Every role, name, allocation percentage, and responsibilities — clear ownership for every workstream.
            </p>
          </div>
        </div>
        <div className="space-y-6">
          <div className="card p-7">
            <h4 className="heading-md mb-4">Risk Register</h4>
            <p className="text-hary-700 text-sm leading-relaxed mb-3">
              Likelihood, impact, mitigation, owner, and status for every risk — reviewed weekly with the client.
            </p>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Acceptance Criteria</h4>
            <p className="text-hary-700 text-sm leading-relaxed mb-3">
              What "done" means for each milestone, who accepts it, and how acceptance is evidenced.
            </p>
          </div>
          <div className="card p-7">
            <h4 className="heading-md mb-4">Quality Gates</h4>
            <p className="text-hary-700 text-sm leading-relaxed mb-3">
            Internal QA, client acceptance, documentation updates, and change log checks before any milestone advances.
            </p>
          </div>
        </div>
      </div>

      <div className="card p-7 border border-hary-100 mb-24 lg:mb-32">
        <h4 className="heading-md mb-4">Planning Integration with Other SOPs</h4>
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">SOP</th>
              <th className="thead text-left">Document ID</th>
              <th className="thead text-left">Integration Point</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Project Delivery</td>
              <td className="py-2 text-hary-700">DOC-OPS-001</td>
              <td className="py-2 text-hary-700">Stage-gate workflow from discovery to handover</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Scope Management</td>
              <td className="py-2 text-hary-700">DOC-OPS-008</td>
              <td className="py-2 text-hary-700">SOW and change control reference the plan</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Maintenance SOP</td>
              <td className="py-2 text-hary-700">DOC-OPS-002</td>
              <td className="py-2 text-hary-700">Post-go-live activities planned here</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Client Handover</td>
              <td className="py-2 text-hary-700">DOC-OPS-006</td>
              <td className="py-2 text-hary-700">Handover package contents planned here</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Infrastructure Management</td>
              <td className="py-2 text-hary-700">DOC-OWN-004</td>
              <td className="py-2 text-hary-700">Managed infrastructure scope planned here</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/pricing">
          Start Your Project with a Plan
        </Button>
      </div>
    </div>
  );
}
