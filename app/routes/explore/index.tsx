import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { AppShell } from '~/components/layout';
import { PageTitle } from '~/components/ui';
import { RouteSearch } from '~/components/flight/RouteSearch';
import { ShareCompare } from '~/components/flight/ShareCompare';
import { useTrackFlight } from '~/hooks/useTrackFlight';
import { useAuth } from '~/context/AuthContext';
import { legDepartureISO, legArrivalISO } from '~/lib/flightLookup';
import { comparePath, isCompleteCompareSearch, parseCompareSearch } from '~/lib/compareLink';

export const Route = createFileRoute('/explore/')({
  validateSearch: parseCompareSearch,
  component: CompareScreen,
});

function CompareScreen() {
  const track = useTrackFlight();
  const navigate = useNavigate();
  const { user } = useAuth();
  const search = Route.useSearch();
  const redirect = comparePath(search);
  return (
    <AppShell hideNav={!user}>
      <div className="px-6 pb-6 pt-10">
        <PageTitle
          title="Compare flights"
          subtitle="See which flight on a route is least likely to be delayed, before you book."
          action={!user && (
            <Link to="/auth/login" search={{ redirect }} className="whitespace-nowrap text-body-md font-medium text-surface-accent">
              Sign in
            </Link>
          )}
        />
        <RouteSearch
          initialOrigin={search.from ?? user?.profile.homeAirport ?? ''}
          initialDest={search.to}
          initialDate={search.date}
          autoSearch={isCompleteCompareSearch(search)}
          preferredAirline={user?.profile.preferredAirline ?? null}
          onSearched={(from, to, date) => {
            void navigate({ to: '/explore', search: { from, to, date }, replace: true });
          }}
          resultsFooter={isCompleteCompareSearch(search) && <ShareCompare search={search} />}
          onPick={(f, date) => {
            // Tracking needs an account. The search comes back with them after sign-up.
            if (!user) return navigate({ to: '/auth/signup', search: { redirect } });
            return track({
              airline: f.airline, number: f.flight_number, depISO: legDepartureISO(date, f), arrISO: legArrivalISO(date, f),
              origin: f.origin, dest: f.dest,
            });
          }}
        />
      </div>
    </AppShell>
  );
}
