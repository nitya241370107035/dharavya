import Link from "next/link";
import Image from "next/image";
import type { Monument } from "@/lib/monuments";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

type MonumentCardProps = {
  monument: Monument;
};

export default function MonumentCard({ monument }: MonumentCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image
            src={monument.image.url}
            alt={`Image of ${monument.name}`}
            fill
            className="object-cover"
            data-ai-hint={monument.image.hint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow p-4">
        <CardTitle className="font-headline text-xl mb-2">
          {monument.name}
        </CardTitle>
        <CardDescription className="flex-grow">
          {monument.summary}
        </CardDescription>
        <Button asChild variant="link" className="self-end p-0 mt-4">
          <Link href={`/monuments/${monument.id}`}>
            Explore <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
