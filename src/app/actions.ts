'use server';

import { getCharacters } from '@/lib/api';
import { generateCharacterSynopsis } from '@/ai/flows/generate-character-synopsis';
import type { CharacterFilters } from '@/lib/types';
import type { GenerateCharacterSynopsisInput } from '@/ai/flows/generate-character-synopsis';

export async function loadMoreCharacters(filters: CharacterFilters) {
  try {
    const data = await getCharacters(filters);
    return data;
  } catch (error) {
    console.error('Failed to load more characters:', error);
    return null;
  }
}

export async function generateSynopsisAction(input: GenerateCharacterSynopsisInput) {
  try {
    // First try AI generation
    const result = await generateCharacterSynopsis(input);
    return result.synopsis;
  } catch (error) {
    console.error('AI synopsis generation failed, using fallback:', error);
    
    // Fallback to template-based synopsis
    return generateFallbackSynopsis(input);
  }
}

function generateFallbackSynopsis(input: GenerateCharacterSynopsisInput): string {
  const { name, species, origin, status, gender } = input;
  
  // Create a template-based synopsis
  const statusText = status === 'alive' ? 'is currently alive' : 
                     status === 'dead' ? 'met their demise' : 
                     'has an unknown fate';
  
  const originText = origin === 'unknown' ? 'from an unknown location' : `from ${origin}`;
  
  const templates = [
    `${name} is a ${species.toLowerCase()} character ${originText} in the Rick and Morty universe. This ${gender.toLowerCase()} character ${statusText} and plays a unique role in the interdimensional adventures of Rick and Morty.`,
    
    `Meet ${name}, a fascinating ${species.toLowerCase()} ${originText}. As a ${gender.toLowerCase()} character who ${statusText}, ${name} adds depth to the multiverse of Rick and Morty with their distinctive presence.`,
    
    `${name} represents the diverse cast of Rick and Morty as a ${species.toLowerCase()} ${originText}. This ${gender.toLowerCase()} character ${statusText} and contributes to the show's rich tapestry of interdimensional beings.`
  ];
  
  // Choose a random template
  const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
  
  return randomTemplate;
}
