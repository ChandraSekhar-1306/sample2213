'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import ValentineCard from '@/components/ValentineCard';

export default function ValentinePage() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      'No',
      'Are you sure?',
      'Really sure?',
      'Pretty please?',
      "Don't do this to me :(",
      "I'm gonna cry...",
      'Just one chance?',
      'Please please please',
      'Think again!',
      "My heart can't take it",
      'One more time, for love?',
      'Is that a final no?',
      'I am begging you!',
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  if (yesPressed) {
    return <ValentineCard />;
  }
  
  return (
    <div className="flex flex-col items-center justify-center h-screen overflow-hidden bg-rose-50">
      <Image
          src="/mainbg.jpg"
          alt="Valentine themed background"
          fill
          className="object-cover opacity-30"
          data-ai-hint="valentine background"
      />
      <div className="relative z-10 flex flex-col items-center justify-center text-center p-4">
        <div className="bg-white/90 p-8 rounded-lg shadow-2xl max-w-sm backdrop-blur-sm border-2 border-rose-200">
          <Heart className="w-16 h-16 mx-auto text-rose-500 fill-rose-500 mb-4 animate-pulse" />

          <h1 className="text-4xl font-headline mb-6 text-rose-900">
            Will you be my Valentine?
          </h1>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button
              className="bg-green-500 hover:bg-green-600 text-white font-bold transition-all duration-300 ease-in-out"
              style={{
                padding: `${0.5 + noCount * 0.4}rem ${1 + noCount * 0.8}rem`,
                fontSize: `${1 + noCount * 0.2}rem`,
              }}
              onClick={() => setYesPressed(true)}
            >
              Yes
            </Button>
            <Button
              className="bg-red-500 hover:bg-red-600 text-white font-bold transition-all"
              onClick={handleNoClick}
            >
              {getNoButtonText()}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
