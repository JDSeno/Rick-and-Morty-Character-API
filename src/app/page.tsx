import { getCharacters } from "@/lib/api";
import Filters from "@/components/filters";
import CharacterList from "@/components/character-list";
import type { CharacterFilters } from "@/lib/types";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";

function FiltersFallback() {
  return (
    <div className="flex w-full flex-col gap-4 sm:flex-row">
      <Skeleton className="h-10 w-full sm:w-64" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:flex-1">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  )
}

function CharacterListFallback() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: 20 }).map((_, i) => (
        <Skeleton key={i} className="h-80 w-full rounded-lg" />
      ))}
    </div>
  )
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<CharacterFilters>;
}) {
  const awaitedSearchParams = await searchParams;
  const filters: CharacterFilters = {};
  for (const key in awaitedSearchParams) {
    if (Object.prototype.hasOwnProperty.call(awaitedSearchParams, key)) {
      filters[key as keyof CharacterFilters] = String(awaitedSearchParams[key as keyof CharacterFilters]);
    }
  }

  const initialData = await getCharacters(filters);

  return (
    <div className="min-h-screen space-background">
      <div className="container mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
              <Image
                src="/Logo.png"
                alt="Rick and Morty Logo"
                fill
                className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
          </div>
          <h1 className="font-headline text-4xl font-bold tracking-wide text-rick-green md:text-5xl lg:text-6xl">
            Rick and Morty Character Page
          </h1>
        </div>
        <div className="mb-12 space-y-4">
          <Suspense fallback={<FiltersFallback />}>
            <Filters />
          </Suspense>
        </div>
        <Suspense key={new URLSearchParams(filters as Record<string, string>).toString()} fallback={<CharacterListFallback />}>
          <CharacterList initialData={initialData} filters={filters} />
        </Suspense>
      </div>
    </div>
  );
}
