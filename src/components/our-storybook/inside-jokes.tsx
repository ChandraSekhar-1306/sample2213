import { insideJokes } from '@/lib/our-storybook-data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Pin } from 'lucide-react';

export default function InsideJokes() {
  return (
    <section id="jokes" className="bg-background py-20 sm:py-32 overflow-hidden">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Our Little World
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The jokes, the quirks, and the silly moments only we understand.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {insideJokes.map((joke, index) => (
            <div
              key={index}
              className={cn(
                'transform transition-transform duration-300 hover:scale-110 hover:z-10',
                joke.rotation
              )}
            >
              <Card className="relative h-full shadow-lg">
                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                   <Pin className="h-8 w-8 -rotate-45 fill-accent text-accent/50" />
                </div>
                <CardHeader className="pt-8">
                  <CardTitle className="font-headline text-xl">{joke.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base text-muted-foreground">{joke.story}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
