import { timelineEvents } from '@/lib/our-storybook-data';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function RelationshipTimeline() {
  return (
    <section id="timeline" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Our Journey
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A timeline of the moments that made us, us.
          </p>
        </div>

        <div className="relative">
          <div
            className="absolute left-6 top-0 h-full w-px -translate-x-1/2 bg-accent/50"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative flex items-start gap-x-6">
                <div className="z-10 flex h-12 w-12 flex-none items-center justify-center rounded-full bg-primary shadow-lg ring-8 ring-background">
                  <event.Icon
                    className="h-6 w-6 text-primary-foreground"
                    aria-hidden="true"
                  />
                </div>
                <Card className="flex-auto transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl">
                  <CardHeader>
                    <p className="text-sm text-muted-foreground">{event.date}</p>
                    <CardTitle className="font-headline text-xl">
                      {event.title}
                    </CardTitle>
                    <CardDescription className="mt-2 text-base">
                      {event.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
