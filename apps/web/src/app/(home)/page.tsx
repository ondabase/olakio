import Link from "next/link"

export default function Home() {
  return (
    <div className="p-4">
      <div className="max-w-fit bg-neutral-100 py-7 px-8 rounded-2xl">
        <main>Welcome to olakio!</main>
        <div className="mt-4 flex items-center justify-center gap-x-3">
          <Link
            href="/privacy"
            className="text-sm text-neutral-600"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="text-sm text-neutral-600"
          >
            Terms
          </Link>
        </div>
      </div>
    </div>
  )
}
