# **App Name**: RnM Characterverse

## Core Features:

- Character Browser: Display characters in a responsive grid, including name, image, status and species.
- Search & Filter: Implement search by name and filters for status, gender, and species.
- Character Details: On card click, show character details and a list of episodes they appear in.
- Favorite Characters: Allow users to mark characters as favorites; persist data locally.
- Lazy Loading: Load the character images as they enter the viewport. Provide an informative placeholder or loading animation in the interim.
- Generative Synopsis: If the character lacks a synopsis or bio, then use an LLM to act as a 'tool' to generate one using publicly-available details from the show, with attention to not reveal significant spoilers.

## Style Guidelines:

- Primary color: Muted Purple (#9D7CBF), evoking the cosmic and otherworldly nature of the show, but in a mature fashion.
- Background color: Very light gray (#F0F0F2), offering a clean backdrop that emphasizes content.
- Accent color: Blue-Violet (#7C71B5) to provide contrast and highlight interactive elements.
- Body and headline font: 'Inter' sans-serif; Inter is suitable for UI and has a neutral, modern appearance for readability.
- Simple, flat icons from Shadcn UI to represent filter options and interactive elements.
- Responsive grid layout with character cards, optimized for both desktop and mobile viewing. Leverage Tailwind CSS for flexible styling.
- Subtle animations for transitions and loading states, providing a smooth user experience when content becomes visible. Keep the animation limited to brief and small UI elements to maintain optimal app performance.