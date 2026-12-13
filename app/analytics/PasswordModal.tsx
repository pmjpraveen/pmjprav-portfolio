import { redirect } from "next/navigation";
import { BackLink } from "./BackLink";
import { Signature } from "../components/home/Signature";
import { PIXEL_BUTTON, PixelArrow } from "../components/ui/pixel-button";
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
        className="flex w-full max-w-sm flex-col rounded-large bg-eggshell p-8"
      >
        <Signature className="mb-6 h-12 w-auto self-start" />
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
            <button type="submit" className={`${PIXEL_BUTTON} mt-4`}>
              Unlock
              <PixelArrow />
            </button>
          </form>
        ) : (
          <p className="mt-2 text-body-sm text-smoke">Set ANALYTICS_PASSWORD in Vercel, then redeploy.</p>
        )}
        <BackLink className="mt-4 self-center">Back to portfolio</BackLink>
      </div>
    </main>
  );
}
