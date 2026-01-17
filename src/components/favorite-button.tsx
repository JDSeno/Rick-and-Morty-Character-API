'use client';

import { Star } from 'lucide-react';
import { useFavorites } from '@/hooks/use-favorites';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';

interface FavoriteButtonProps {
  characterId: number;
  characterName: string;
}

export default function FavoriteButton({ characterId, characterName }: FavoriteButtonProps) {
  const { toggleFavorite, isFavorite, isInitialized } = useFavorites();
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleToggle = () => {
    toggleFavorite(characterId);
    toast({
      title: isFavorite(characterId) ? `${characterName} removed from favorites` : `${characterName} added to favorites`,
      duration: 2000,
    });
  };

  if (!isClient || !isInitialized) {
    return (
      <Button variant="outline" size="icon" disabled>
        <Star className="h-5 w-5" />
      </Button>
    );
  }

  const isFav = isFavorite(characterId);

  return (
    <Button variant="outline" size="icon" onClick={handleToggle} aria-label="Toggle Favorite">
      <Star
        className={cn('h-5 w-5', isFav ? 'fill-yellow-400 text-yellow-400' : 'text-foreground')}
      />
    </Button>
  );
}
