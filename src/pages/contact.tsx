import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { BookCallLink, pillPrimary } from "@/components/book-call-link"
import { site } from "@/config/site"
import { usePageMeta } from "@/lib/use-page-meta"
import { cn } from "@/lib/utils"

// Only what's needed to answer a question: name, email, company, message.
type FormState = {
  name: string
  email: string
  company: string
  question: string
}

const initialState: FormState = { name: "", email: "", company: "", question: "" }
// Order matters: on a failed submit, focus goes to the first field with an error.
const fieldOrder: (keyof FormState)[] = ["name", "email", "company", "question"]

type FormErrors = Partial<Record<keyof FormState, string>>
type Status = "idle" | "submitting" | "success" | "error"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Keep in sync with the limits in api/contact.ts.
const MAX_LENGTH = { name: 100, email: 254, company: 150, question: 5000 } as const

const inputClasses =
  "mt-2 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm transition-[border-color,box-shadow] placeholder:text-gray-500 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/25 aria-[invalid=true]:border-red-600 dark:border-white/20 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-400 dark:focus:border-blue-400 dark:focus:ring-blue-400/30 dark:aria-[invalid=true]:border-red-400"

function Field({
  id,
  label,
  error,
  children,
}: {
  id: keyof FormState
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-900 dark:text-white">
        {label}
        <span aria-hidden="true" className="text-blue-600 dark:text-blue-400">
          {" "}
          *
        </span>
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

export function Contact() {
  usePageMeta(site.seo.pages["/contact"].title, site.seo.pages["/contact"].description)

  const [form, setForm] = useState<FormState>(initialState)
  // Honeypot: hidden from people (and screen readers), but bots that fill every field fill it.
  const [honeypot, setHoneypot] = useState("")
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const successHeadingRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (status === "success") successHeadingRef.current?.focus()
  }, [status])

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function fieldProps(key: keyof FormState) {
    return {
      id: key,
      value: form[key],
      maxLength: MAX_LENGTH[key],
      required: true,
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? `${key}-error` : undefined,
      className: inputClasses,
    }
  }

  function validate(): boolean {
    const nextErrors: FormErrors = {}

    if (!form.name.trim()) nextErrors.name = "Please enter your name."
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your work email."
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address, like you@company.com."
    }
    if (!form.company.trim()) nextErrors.company = "Please enter your company name."
    if (!form.question.trim()) nextErrors.question = "Please type your question."

    setErrors(nextErrors)
    const firstInvalid = fieldOrder.find((key) => nextErrors[key])
    if (firstInvalid) formRef.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus()
    return !firstInvalid
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validate()) return

    setStatus("submitting")
    setErrorMessage("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          question: form.question.trim(),
          fax: honeypot,
        }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => null)
        throw new Error(data?.error || "Something went wrong. Please try again.")
      }

      setStatus("success")
      setForm(initialState)
      setErrors({})
    } catch (error) {
      setStatus("error")
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      )
    }
  }

  if (status === "success") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center md:px-8 md:py-28">
        <h1
          ref={successHeadingRef}
          tabIndex={-1}
          className="text-3xl font-semibold tracking-tight text-gray-900 focus:outline-none md:text-[2.75rem] md:leading-[1.1] dark:text-white"
        >
          Got it.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-600 md:text-lg dark:text-gray-300">
          You'll hear back within 24-48 hours. Rather talk it through now? Grab a time, and
          we'll confirm your metro is still open.
        </p>
        <BookCallLink className="mt-8" />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-20 md:px-8 md:py-28">
      <h1 className="text-3xl font-semibold tracking-tight text-gray-900 md:text-[2.75rem] md:leading-[1.1] dark:text-white">
        Ask a question
      </h1>
      <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg dark:text-gray-300">
        Have a question before you book? Send it here. You'll get a straight answer from me,
        the founder, within 24-48 hours.
      </p>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        aria-describedby="form-required-note"
        className="mt-10 space-y-6 rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-16px_rgb(0_0_0/0.10)] md:p-8 dark:border-white/[0.07] dark:bg-gray-900/60 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
      >
        <p id="form-required-note" className="text-sm text-gray-600 dark:text-gray-400">
          All fields are required.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="name" label="Name" error={errors.name}>
            <input
              type="text"
              autoComplete="name"
              onChange={(e) => update("name", e.target.value)}
              {...fieldProps("name")}
            />
          </Field>
          <Field id="email" label="Work email" error={errors.email}>
            <input
              type="email"
              autoComplete="email"
              onChange={(e) => update("email", e.target.value)}
              {...fieldProps("email")}
            />
          </Field>
        </div>

        <Field id="company" label="Company" error={errors.company}>
          <input
            type="text"
            autoComplete="organization"
            onChange={(e) => update("company", e.target.value)}
            {...fieldProps("company")}
          />
        </Field>

        <Field id="question" label="Question" error={errors.question}>
          <textarea
            rows={5}
            onChange={(e) => update("question", e.target.value)}
            {...fieldProps("question")}
            className={cn(inputClasses, "resize-y")}
          />
        </Field>

        {/* Honeypot (spam protection). Off-screen, skipped by Tab and screen readers. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="fax">Leave this field empty</label>
          <input
            id="fax"
            name="fax"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400">
          We use your name, email, company, and question only to reply to you. We won't add you
          to a mailing list. See our{" "}
          <Link
            to="/privacy"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Privacy Policy
          </Link>
          .
        </p>

        {status === "error" && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className={`${pillPrimary} w-full px-6 py-3 text-sm sm:w-auto`}
        >
          {status === "submitting" ? "Sending…" : "Send question"}
        </button>
      </form>
    </div>
  )
}
