'use client';

import { useEffect, useState, useTransition } from 'react';
import { generateSynopsisAction } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';
import type { Character } from '@/lib/types';
import { Bot } from 'lucide-react';

interface CharacterSynopsisProps {
  character: Character;
}

export default function CharacterSynopsis({ character }: CharacterSynopsisProps) {
  const [synopsis, setSynopsis] = useState<string | null>(null);
  const [isAiGenerated, setIsAiGenerated] = useState<boolean>(true);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      const result = await generateSynopsisAction({
        name: character.name,
        species: character.species,
        origin: character.origin.name,
        status: character.status,
        gender: character.gender,
      });
      
      // Check if this is a fallback synopsis (contains certain patterns)
      const isFallback = result.includes('plays a unique role') || 
                        result.includes('adds depth to the multiverse') || 
                        result.includes('contributes to the show\'s rich tapestry');
      
      setSynopsis(result);
      setIsAiGenerated(!isFallback);
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character.id]);

  if (isPending || synopsis === null) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm leading-relaxed text-starlight/90">{synopsis}</p>
      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Bot className="h-4 w-4" />
      </div>
    </div>
  );
}
