import { Link } from "react-router-dom"
import { ShieldCheck } from "lucide-react"
import { site } from "@/config/site"

const g = site.resultsGuarantee

// The guarantee sentence itself, shared with the Terms so the wording can't drift apart.
export const guaranteeText = `If we don't book at least ${g.minMeetings} qualified meetings in your first ${g.days} days of sending, your next month is free.`

// Results guarantee callout (pricing section + both niche pages). The short conditions line
// stays next to the claim on purpose; the full definition lives in the Terms.
export function ResultsGuarantee() {
  return (
    <div className="flex gap-4 rounded-2xl border border-blue-600/20 bg-blue-50/70 p-6 md:p-7 dark:border-blue-400/20 dark:bg-blue-500/[0.08]">
      <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-white">Results guarantee</h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-800 dark:text-gray-200">{guaranteeText}</p>
        <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          The {g.days} days start when the first outreach email is sent, after setup and
          warmup. Applies when you approve copy within {g.copyApprovalBusinessDays} business days
          and respond to booked meetings within {g.meetingResponseBusinessDays} business day.
          The free month is a credit on your next invoice, once per client.{" "}
          <Link
            to="/terms#results-guarantee"
            className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Full terms
          </Link>
        </p>
      </div>
    </div>
  )
}
