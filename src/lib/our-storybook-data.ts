import type { LucideIcon } from 'lucide-react';
import { Heart, Gift, Plane, Home, PartyPopper, Sparkles } from 'lucide-react';

export type TimelineEvent = {
  date: string;
  title: string;
  description: string;
  Icon: LucideIcon;
};

export const timelineEvents: TimelineEvent[] = [
  {
    date: "June 12, 2021",
    title: "Our First Date",
    description: "A coffee that turned into a four-hour conversation. We both knew something special was beginning.",
    Icon: Heart,
  },
  {
    date: "December 25, 2021",
    title: "First Holiday Together",
    description: "Exchanging gifts and sharing the magic of the season. It felt like we had been doing it for years.",
    Icon: Gift,
  },
  {
    date: "May 5, 2022",
    title: "First Trip Abroad",
    description: "Exploring the streets of Paris, hand in hand. Every moment was a picture-perfect memory.",
    Icon: Plane,
  },
  {
    date: "September 1, 2022",
    title: "Moved In Together",
    description: "Turning a house into a home. The start of countless movie nights and home-cooked meals.",
    Icon: Home,
  },
  {
    date: "June 12, 2023",
    title: "Our Second Anniversary",
    description: "Celebrating two years of love, laughter, and endless support. A fancy dinner to mark the occasion.",
    Icon: PartyPopper,
  },
  {
    date: "March 10, 2024",
    title: "Adopted a Fur Baby",
    description: "Welcoming our little puppy, Buddy, into our lives and hearts. Our family grew by four paws.",
    Icon: Sparkles,
  },
];

export type InsideJoke = {
  title: string;
  story: string;
  rotation: string;
};

export const insideJokes: InsideJoke[] = [
  {
    title: "The 'Wrong' Restaurant",
    story: "Remember that time we tried to be spontaneous and ended up at a place with... 'unique' cuisine? We still laugh about the look on your face!",
    rotation: "rotate-2",
  },
  {
    title: "The Singing GPS",
    story: "When the GPS decided to serenade us with 80s pop classics for an entire road trip. Best. Co-pilot. Ever.",
    rotation: "-rotate-1",
  },
  {
    title: "Attack of the Seagull",
    story: "That very determined seagull that wanted your fries more than anything in the world. A true seaside horror story.",
    rotation: "rotate-1",
  },
  {
    title: "The Mysterious 'Clonk'",
    story: "The sound from the kitchen that we were too scared to investigate until morning. Turns out, it was just the ice maker.",
    rotation: "-rotate-3",
  },
  {
    title: "Just 'Five More Minutes'",
    story: "Our universal code for 'we are absolutely not getting out of bed for at least another hour.'",
    rotation: "rotate-3",
  },
];
