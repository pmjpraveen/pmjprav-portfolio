import Link from "next/link";
import { redirect } from "next/navigation";
import { signIn } from "./auth";

async function unlock(form: FormData) {
  "use server";
  const ok = await signIn(String(form.get("password") ?? ""));
  redirect(ok ? "/analytics" : "/analytics?error=1");
}

/** The sign-in card over a dimmed page. Nothing sits behind it: no data is sent until it's unlocked. */
export function PasswordModal({ failed }: { failed: boolean }) {
  const ready = Boolean(process.env.ANALYTICS_PASSWORD);

  return (
    <main className="fixed inset-0 grid place-items-center overflow-y-auto bg-[rgb(20_20_20/0.55)] p-5">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="unlock-title"
        className="w-full max-w-sm rounded-large bg-eggshell p-8"
      >
        <h1 id="unlock-title" className="text-heading-sm">
          Analytics
        </h1>
        {ready ? (
          <form action={unlock} className="mt-2 flex flex-col">
            <label htmlFor="password" className="text-body-sm text-smoke">
              Enter the password to see your numbers.
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              autoFocus
              aria-invalid={failed}
              aria-describedby={failed ? "unlock-error" : undefined}
              className="mt-4 w-full rounded-input border border-stone bg-transparent px-3 py-2.5 text-body focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-ink"
            />
            {failed ? (
              <p id="unlock-error" role="alert" className="mt-2 text-body-sm text-ink">
                That password isn’t right. Try again.
              </p>
            ) : null}
            <button
              type="submit"
              className="mt-4 rounded-full bg-ink px-6 py-2.5 text-body-sm text-eggshell transition-opacity duration-150 ease-ui hover:opacity-85"
            >
              Unlock
            </button>
          </form>
        ) : (
          <p className="mt-2 text-body-sm text-smoke">Set ANALYTICS_PASSWORD in Vercel, then redeploy.</p>
        )}
        <Link href="/" className="mt-4 block text-center text-meta text-smoke hover:text-ink">
          ← Back to portfolio
        </Link>
      </div>
    </main>
  );
}
