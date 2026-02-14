import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChevronDown } from 'lucide-react';

export default function Header() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <header className="relative flex h-screen flex-col items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover sepia-[.5] brightness-75"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="relative z-10 mx-auto max-w-4xl p-4 text-white">
        <h1 className="font-headline text-6xl font-bold tracking-tight drop-shadow-md md:text-8xl">
          Our Storybook
        </h1>
        <p className="mt-4 font-body text-xl md:text-2xl">
          A collection of our most cherished moments, milestones, and memories.
        </p>
      </div>
      <a
        href="#timeline"
        aria-label="Scroll to timeline"
        className="absolute bottom-10 z-10 animate-bounce rounded-full p-2 text-white transition-colors hover:bg-white/10"
      >
        <ChevronDown className="h-10 w-10" />
      </a>
    </header>
  );
}
