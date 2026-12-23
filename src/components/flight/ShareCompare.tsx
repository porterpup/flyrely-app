import { useState } from 'react';
import { Share2 } from 'lucide-react';
import { Button } from '~/components/ui';
import { comparePath } from '~/lib/compareLink';
import type { CompareSearch } from '~/lib/compareLink';

/** Opens the phone's share sheet, or copies the link where there isn't one. */
export function ShareCompare({ search }: { search: Required<CompareSearch> }) {
  const [message, setMessage] = useState('');

  const share = async () => {
    const url = `${window.location.origin}${comparePath(search)}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `Delay chances, ${search.from} to ${search.to}`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMessage('Link copied');
    } catch (e) {
      // Closing the share sheet is not an error.
      if (e instanceof DOMException && e.name === 'AbortError') return;
      setMessage(`Couldn't share. Copy this link: ${url}`);
    }
  };

  return (
    <div className="mt-4">
      <Button variant="secondary" fullWidth onClick={share} icon={<Share2 className="h-4 w-4" />}>
        Share this comparison
      </Button>
      <p role="status" className="mt-2 break-words text-center text-body-md text-ink-caption">{message}</p>
    </div>
  );
}
