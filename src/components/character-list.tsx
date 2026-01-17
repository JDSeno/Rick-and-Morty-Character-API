'use client';

import { useState, useTransition, useEffect } from 'react';
import type { ApiResponse, Character, CharacterFilters } from '@/lib/types';
import { loadMoreCharacters } from '@/app/actions';
import CharacterCard from './character-card';
import { Button } from './ui/button';
import { Loader2, ChevronLeft, ChevronRight } from 'lucide-react';

interface CharacterListProps {
  initialData: ApiResponse<Character>;
  filters: CharacterFilters;
}

export default function CharacterList({ initialData, filters }: CharacterListProps) {
  const [data, setData] = useState(initialData);
  const [page, setPage] = useState(1);
  const [isPending, startTransition] = useTransition();

  // Reset data and page when filters change
  useEffect(() => {
    setData(initialData);
    setPage(1);
  }, [initialData, filters]);

  const handlePageChange = (direction: 'next' | 'prev') => {
    startTransition(async () => {
      const targetPage = direction === 'next' ? page + 1 : page - 1;
      const newData = await loadMoreCharacters({ ...filters, page: String(targetPage) });
      if (newData) {
        setData(newData);
        setPage(targetPage);
      }
    });
  };

  if (data.results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
        <h3 className="text-2xl font-semibold tracking-tight">No Characters Found</h3>
        <p className="text-sm text-muted-foreground">
          Wubba lubba dub dub! Looks like these filters are a bit too specific.
        </p>
      </div>
    );
  }

  const hasNextPage = data.info.next !== null;
  const hasPrevPage = data.info.prev !== null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {data.results.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
      {(hasNextPage || hasPrevPage) && (
        <div className="mt-8 flex items-center justify-end gap-3">
          <span className="text-sm font-medium text-muted-foreground">
            Page {page}
          </span>
          <Button
            onClick={() => handlePageChange('prev')}
            disabled={isPending || !hasPrevPage}
            variant="outline"
            size="sm"
          >
            {isPending ? (
              <Loader2 className="mr-1 h-3 w-3 animate-spin" />
            ) : (
              <ChevronLeft className="mr-1 h-3 w-3" />
            )}
            Previous
          </Button>
          <Button
            onClick={() => handlePageChange('next')}
            disabled={isPending || !hasNextPage}
            size="sm"
          >
            {isPending ? (
              <Loader2 className="mr-1 h-3 w-3 animate-spin" />
            ) : (
              <ChevronRight className="mr-1 h-3 w-3" />
            )}
            Next
          </Button>
        </div>
      )}
    </>
  );
}
