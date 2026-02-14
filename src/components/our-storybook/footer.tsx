import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary/20 py-12">
      <div className="container mx-auto px-4 text-center text-accent-foreground">
        <div className="flex items-center justify-center gap-2">
          <p className="font-body text-lg">
            To many more chapters...
          </p>
          <Heart className="h-5 w-5 fill-primary text-primary" />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Made with love, for my love. &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
