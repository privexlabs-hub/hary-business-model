import Link from "next/link";
import { SectionTitle, FeatureGrid, Button } from "@/components/ui";

export default function InfrastructureManagementPage() {
  return (
    <div className="section">
      <SectionTitle
        title="Managed Infrastructure — Model B"
        description="Hary operates your infrastructure end-to-end: provisioning, monitoring, security, backups, and recovery — with full transparency."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 lg:mb-32">
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">🏗️</div>
          <h3 className="heading-md mb-3">Provisioning</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            Infrastructure as Code, DNS, SSL, compute, databases, object storage, CI/CD — all configured and documented.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">📊</div>
          <h3 className="heading-md mb-3">Monitoring & Alerting</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            Uptime, errors, latency, disk, CPU, backups — with P1–P4 response targets and monthly reports.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">🔒</div>
          <h3 className="heading-md mb-3">Security & Patching</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            IAM least privilege, secrets management, WAF, OS and dependency patching, quarterly access reviews.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">💾</div>
          <h3 className="heading-md mb-3">Backups & Recovery</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            Daily encrypted backups, quarterly restore tests, configurable RTO/RPO targets, disaster recovery drills.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">🚨</div>
          <h3 className="heading-md mb-3">Incident Response</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            Detect, contain, investigate, eradicate, recover — with client communication and post-incident reports.
          </p>
        </div>
        <div className="card p-7">
          <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent font-bold mb-4 shadow-sm">📋</div>
          <h3 className="heading-md mb-3">Monthly Reporting</h3>
          <p className="text-hary-700 text-sm leading-relaxed">
            Uptime, incidents, patching, backups, security, costs, and recommendations — delivered every month.
          </p>
        </div>
      </div>

      <SectionTitle title="Infrastructure Access Matrix" />
      <div className="card p-7 mb-24 lg:mb-32 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="thead text-left">Resource</th>
              <th className="thead text-left">Model A (Client-owned)</th>
              <th className="thead text-left">Model B (Hary-managed)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Domain registrar</td>
              <td className="py-2 text-hary-700">Client owns; Hary viewer</td>
              <td className="py-2 text-hary-700">Hary manages; client viewer</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Cloud / hosting</td>
              <td className="py-2 text-hary-700">Client owns; Hary developer</td>
              <td className="py-2 text-hary-700">Hary operates; client billing viewer</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Database</td>
              <td className="py-2 text-hary-700">Client owns; Hary builds</td>
              <td className="py-2 text-hary-700">Hary manages; client owns data</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Backups</td>
              <td className="py-2 text-hary-700">Client owns; Hary runs</td>
              <td className="py-2 text-hary-700">Hary runs; client restores</td>
            </tr>
            <tr className="border-b border-hary-100">
              <td className="py-2 font-medium text-hary-900">Payment gateway</td>
              <td className="py-2 text-hary-700">Client owns; Hary no access</td>
              <td className="py-2 text-hary-700">Client owns; Hary no access</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card p-7 border border-hary-100 mb-24 lg:mb-32">
        <h4 className="heading-md mb-4">Exit & Migration</h4>
        <p className="text-hary-700 text-sm leading-relaxed mb-4">
          When the managed contract ends, Hary delivers a full inventory, rotates credentials, exports data, transfers infrastructure to your account or a new provider, and hands over DNS — with a 30-day support window.
        </p>
      </div>

      <div className="mt-24 lg:mt-32 text-center">
        <Button asChild href="/pricing">
          Get a Managed Infrastructure Estimate
        </Button>
      </div>
    </div>
  );
}
