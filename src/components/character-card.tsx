import Link from 'next/link';
import Image from 'next/image';
import type { Character } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CharacterCardProps {
  character: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'alive':
        return 'bg-rick-green text-space-navy shadow-lg shadow-rick-green/50';
      case 'dead':
        return 'bg-destructive text-destructive-foreground shadow-lg shadow-destructive/50';
      case 'unknown':
        return 'bg-portal-blue text-space-navy shadow-lg shadow-portal-blue/50';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Link href={`/character/${character.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-2xl group-hover:shadow-space-navy/50 group-hover:-translate-y-2 border-space-navy/40 bg-gradient-to-br from-space-navy/90 via-space-navy/70 to-space-navy/95 backdrop-blur-sm hover:from-space-navy/95 hover:via-space-navy/80 hover:to-space-navy">
        <div className="relative aspect-square w-full overflow-hidden">
          <Image
            src={character.image}
            alt={character.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-space-navy/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
          <div className="absolute inset-0 bg-gradient-to-t from-space-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <CardHeader className="bg-gradient-to-r from-space-navy/95 to-space-navy/80">
          <CardTitle className="truncate font-headline text-xl text-starlight group-hover:text-rick-green transition-colors duration-300 drop-shadow-md [text-shadow:_-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000] group-hover:[text-shadow:_-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000]">
            {character.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="bg-gradient-to-b from-space-navy/90 to-space-navy/95 backdrop-blur-sm">
          <div className="flex items-center text-sm">
            <span className={cn('mr-2 h-3 w-3 rounded-full border border-starlight/20', getStatusColor(character.status))}></span>
            <span className="text-starlight font-medium">{character.status}</span>
            <span className="mx-1 text-starlight/70">-</span>
            <span className="text-starlight/90">{character.species}</span>
          </div>
          <p className="mt-2 text-sm text-starlight/80">
            <span className="font-medium text-rick-green">Origin:</span>{' '}
            <span className="text-starlight/90">{character.origin.name}</span>
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
