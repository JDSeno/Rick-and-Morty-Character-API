
'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GENDER_OPTIONS, SPECIES_OPTIONS, STATUS_OPTIONS, STATUS_DISPLAY_NAMES, GENDER_DISPLAY_NAMES } from '@/lib/constants';
import { Search } from 'lucide-react';

export default function Filters() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleFilterChange = useDebouncedCallback((key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    if (value && value !== 'all') {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    console.log('Filter change:', key, value, params.toString());
    replace(`${pathname}?${params.toString()}`);
  }, 300);

  // Immediate handler for select filters (no debounce needed)
  const handleSelectChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    if (value && value !== 'all') {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    console.log('Select change:', key, value, params.toString());
    replace(`${pathname}?${params.toString()}`);
  };

  const currentStatus = searchParams.get('status') || 'all';
  const currentGender = searchParams.get('gender') || 'all';
  const currentSpecies = searchParams.get('species') || 'all';

  return (
    <div className="flex flex-col gap-4 md:flex-row">
      <div className="relative flex-1 md:grow-0 md:flex-none md:w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search by name..."
          className="pl-9"
          onChange={(e) => handleFilterChange('name', e.target.value)}
          defaultValue={searchParams.get('name')?.toString()}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:flex-1">
        <Select onValueChange={(value) => handleSelectChange('status', value)} value={currentStatus}>
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {STATUS_OPTIONS.map((status) => (
              <SelectItem key={status} value={status}>
                {STATUS_DISPLAY_NAMES[status]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select onValueChange={(value) => handleSelectChange('gender', value)} value={currentGender}>
          <SelectTrigger>
            <SelectValue placeholder="Gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Genders</SelectItem>
            {GENDER_OPTIONS.map((gender) => (
              <SelectItem key={gender} value={gender}>
                {GENDER_DISPLAY_NAMES[gender]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select onValueChange={(value) => handleSelectChange('species', value)} value={currentSpecies}>
          <SelectTrigger>
            <SelectValue placeholder="Species" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Species</SelectItem>
            {SPECIES_OPTIONS.map((species) => (
              <SelectItem key={species} value={species}>
                {species}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
