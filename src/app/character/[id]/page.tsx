import { getCharacterById, getEpisodes } from "@/lib/api";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FavoriteButton from "@/components/favorite-button";
import EpisodeList from "@/components/episode-list";
import CharacterSynopsis from "@/components/character-synopsis";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const awaitedParams = await params;
  const character = await getCharacterById(awaitedParams.id);
  if (!character) {
    return { title: "Character Not Found" };
  }
  return {
    title: `${character.name} | Rick and Morty Character Page`,
    description: `Details for ${character.name} from Rick and Morty.`,
  };
}

export default async function CharacterPage({ params }: { params: Promise<{ id: string }> }) {
  const awaitedParams = await params;
  const character = await getCharacterById(awaitedParams.id);

  if (!character) {
    notFound();
  }

  const episodes = await getEpisodes(character.episode);

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'alive':
        return 'bg-rick-green text-dark-olive hover:bg-rick-green/80';
      case 'dead':
        return 'bg-destructive text-destructive-foreground hover:bg-destructive/80';
      case 'unknown':
        return 'bg-portal-blue text-dark-olive hover:bg-portal-blue/80';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6">
        <Button asChild variant="ghost" className="hover:bg-rick-green/10 hover:text-rick-green">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to all characters
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card className="overflow-hidden border-border/50 shadow-lg">
            <div className="relative aspect-square w-full">
              <Image
                src={character.image}
                alt={character.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
            <CardHeader className="flex-row items-center justify-between bg-gradient-to-r from-card to-card/95">
              <CardTitle className="font-headline text-2xl text-rick-green">{character.name}</CardTitle>
              <FavoriteButton characterId={character.id} characterName={character.name} />
            </CardHeader>
            <CardContent className="bg-card/95">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-forest-green font-medium">Status</span>
                  <Badge className={getStatusBadge(character.status)}>
                    {character.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-forest-green font-medium">Species</span>
                  <span className="text-foreground">{character.species}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-forest-green font-medium">Gender</span>
                  <span className="text-foreground">{character.gender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-forest-green font-medium">Origin</span>
                  <span className="text-right text-foreground">{character.origin.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-forest-green font-medium">Last Location</span>
                  <span className="text-right text-foreground">{character.location.name}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8 md:col-span-2">
          <Card className="border-border/50 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-morty-yellow/10 to-transparent">
              <CardTitle className="text-forest-green">Synopsis</CardTitle>
            </CardHeader>
            <CardContent>
              <CharacterSynopsis character={character} />
            </CardContent>
          </Card>
          
          <Card className="border-border/50 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-portal-blue/10 to-transparent">
              <CardTitle className="text-forest-green">Episode Appearances</CardTitle>
            </CardHeader>
            <CardContent>
              <EpisodeList episodes={episodes} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
