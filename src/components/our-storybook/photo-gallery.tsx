'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Card } from '@/components/ui/card';

export default function PhotoGallery() {
  const galleryImages = PlaceHolderImages.filter((img) => img.id.startsWith('gallery-'));

  return (
    <section id="gallery" className="bg-secondary/20 py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Our Gallery
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A few snapshots from our story.
          </p>
        </div>

        <div className="columns-2 gap-4 sm:columns-3 md:columns-4">
          {galleryImages.map((image, index) => {
             // The original code tried to parse dimensions from the URL, which was incorrect for the current image source.
             // We use fixed width and variable heights to fix the crash and maintain a masonry layout.
             const width = 500;
             const heights = [750, 600, 800, 650, 700, 850, 620, 780];
             const height = heights[index % heights.length];
             return (
              <Dialog key={image.id}>
                <DialogTrigger asChild>
                  <Card className="mb-4 break-inside-avoid overflow-hidden rounded-lg shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer group">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={width}
                      height={height}
                      className="h-auto w-full object-cover sepia group-hover:sepia-0 transition-all duration-500"
                      data-ai-hint={image.imageHint}
                    />
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
                  <DialogTitle className="sr-only">{image.description}</DialogTitle>
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={1200}
                    height={800}
                    className="h-auto w-full rounded-lg object-contain"
                    data-ai-hint={image.imageHint}
                  />
                </DialogContent>
              </Dialog>
            )
          })}
        </div>
      </div>
    </section>
  );
}
