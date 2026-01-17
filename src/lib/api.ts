import type { ApiResponse, Character, Episode, CharacterFilters } from './types';

const API_BASE_URL = 'https://rickandmortyapi.com/api';

export async function getCharacters(filters: CharacterFilters = {}): Promise<ApiResponse<Character>> {
  const params = new URLSearchParams();
  if (filters.page) params.append('page', filters.page);
  if (filters.name) params.append('name', filters.name);
  if (filters.status) params.append('status', filters.status);
  if (filters.species) params.append('species', filters.species);
  if (filters.gender) params.append('gender', filters.gender);

  const url = `${API_BASE_URL}/character?${params.toString()}`;
  console.log('Fetching characters with URL:', url);

  try {
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 404) {
        console.log('No characters found with current filters');
        return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
      }
      throw new Error('Failed to fetch characters');
    }
    const data = await response.json();
    console.log('API response:', { count: data.info.count, resultsLength: data.results.length });
    return data;
  } catch (error) {
    console.error('API Error:', error);
    return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
  }
}

export async function getCharacterById(id: string): Promise<Character | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/character/${id}`);
    if (!response.ok) {
      return null;
    }
    return response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function getEpisodes(episodeUrls: string[]): Promise<Episode[]> {
  if (episodeUrls.length === 0) return [];
  try {
    const episodeIds = episodeUrls.map(url => url.split('/').pop());
    const response = await fetch(`${API_BASE_URL}/episode/${episodeIds.join(',')}`);
    if (!response.ok) {
      throw new Error('Failed to fetch episodes');
    }
    const data = await response.json();
    return Array.isArray(data) ? data : [data];
  } catch (error) {
    console.error(error);
    return [];
  }
}
