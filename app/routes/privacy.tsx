import { createFileRoute, Link } from '@tanstack/react-router';
import { AuthLayout } from '~/components/auth/AuthLayout';

export const Route = createFileRoute('/privacy')({
  component: PrivacyScreen,
});

// Keep this true: when the app starts storing or sending something new, change this page in the same PR.
const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: 'What we store',
    body: [
      'Your email address and password. Supabase, our sign-in and database provider, handles these. We never see your password.',
      'Your home airport and preferred airline, if you add them.',
      'The flights and trips you track: airline, flight number, route, dates and delay chance.',
      'Feedback you send, with your email, the screen you were on, any flight shown, and your browser type.',
    ],
  },
  {
    title: 'How we use it',
    body: [
      'To show your flights on your devices.',
      'To check how accurate we are. We log each prediction with its flight details and an ID for the flight, but not your name or email.',
      'To count how many people sign up, track flights and come back. We look at totals.',
      'To fix problems you report.',
    ],
  },
  {
    title: "What we don't do",
    body: [
      "We don't sell your data or show ads.",
      "We don't use advertising or analytics trackers.",
      "We don't ask for your location, your booking code or your airline login.",
    ],
  },
  {
    title: 'Where it lives',
    body: [
      'Your account, flights and trips are stored with Supabase. A copy stays in your browser until you sign out.',
      'The prediction log and feedback are kept on the computer that runs FlyRely during the beta.',
    ],
  },
  {
    title: 'Deleting your data',
    body: [
      'Send feedback from the Account screen, or tell the person who invited you. We will delete your account, flights, trips and feedback.',
    ],
  },
];

function PrivacyScreen() {
  return (
    <AuthLayout title="Privacy" subtitle="For the FlyRely private beta. Last updated December 23, 2026.">
      {SECTIONS.map((s) => (
        <section key={s.title}>
          <h2 className="text-title-sm text-ink">{s.title}</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-body-md text-ink-sub">
            {s.body.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-body-md text-ink-caption">
        Delay chances are estimates, not guarantees. Always follow your airline&apos;s instructions.
      </p>
      <Link to="/" className="text-body-md font-medium text-surface-accent">
        Back to FlyRely
      </Link>
    </AuthLayout>
  );
}
