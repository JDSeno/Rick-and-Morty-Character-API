import type { Episode } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface EpisodeListProps {
  episodes: Episode[];
}

export default function EpisodeList({ episodes }: EpisodeListProps) {
  if (episodes.length === 0) {
    return <p className="text-sm text-muted-foreground">No episode data available.</p>;
  }

  return (
    <ScrollArea className="h-72 w-full rounded-md border">
      <div className="p-4">
        {episodes.map((episode, index) => (
          <div key={episode.id}>
            <div className="flex items-center justify-between text-sm">
              <div className="flex-1">
                <p className="font-semibold">{episode.episode}: {episode.name}</p>
                <p className="text-xs text-muted-foreground">{episode.air_date}</p>
              </div>
            </div>
            {index < episodes.length - 1 && <Separator className="my-3" />}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
