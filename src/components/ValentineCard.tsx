import './ValentineCard.css';
import { Heart } from 'lucide-react';
import Image from 'next/image';

const galleryImages = [
  { src: '/cc1.jpg', alt: 'A precious memory together' },
  { src: '/cc2.jpg', alt: 'A beautiful moment we shared' },
  { src: '/cc3.jpg', alt: 'That special day' },
  { src: '/cc4.jpg', alt: 'A happy time for us' },
  { src: '/cc5.jpg', alt: 'Another lovely day' },
  { src: '/cc6.jpg', alt: 'A sweet memory I cherish' },
  { src: '/cc7.jpg', alt: 'A joyful time in our story' },
  { src: '/cc8.jpg', alt: 'An unforgettable day' },
  { src: '/cc9.jpg', alt: 'A moment to remember' },
  { src: '/c20.jpg', alt: 'A moment to remember' },
  
];

const specialMemories = [
  {
    src: '/c11.jpg',
    alt: 'A favourite memory',
    caption: 'This is one of my mosttt favourite pics of us',
  },
  {
    src: '/c13.jpg',
    alt: 'An unforgettable road trip',
    caption: 'This was one of the most unforgettable moments in my life. I did not expect we would go on a road trip like this. Those memories of us holding hands while I was driving still gives me the butterflies. (even noww, as I type)',
  },
  {
    src: '/c16.jpg',
    alt: 'The engagement',
    caption: 'Look at youuu, being soo....beautiful in that green dress..I love our outfits here, we should definitely do that Jhalla reel in these outfits onlyyy.',
  },
  {
    src: '/c18.jpg',
    alt: 'The engagement',
    caption: 'Look at that smileee.',
  },
  {
    src: '/c19.jpg',
    alt: 'Where it all started',
    caption: 'And yes, this is where it all started, this pic will always be special to me....',
  },
];


export default function ValentineCard() {
  return (
    <div className="bg-[#fdc3c9] min-h-screen py-12">
      <div className="valentine-container-wrapper">
        <div className="valentine-container">
          <div className="valentines">
            <div className="envelope"></div>
            <div className="front"></div>
            <div className="card">
              <div className="text">Happy<br />Valentine's Day!</div>
              <div className="texts">My Love...</div>
              <div className="heart-card"></div>
            </div>
          
            <div className="hearts">
              <div className="one"></div>
              <div className="two"></div>
              <div className="three"></div>
              <div className="four"></div>
              <div className="five"></div>
            </div>
          </div>
          <div className="shadow"></div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 mt-24 flex flex-col items-center">
        <div className="max-w-6xl w-full bg-white/90 p-8 sm:p-12 rounded-2xl shadow-2xl backdrop-blur-sm border-2 border-rose-200">
          <header className="text-center mb-12">
            <h1 className="font-vintage-script text-6xl text-rose-800">I love you sooooo muchh</h1>
            <p className="text-xl text-rose-600 mt-2 font-body">(PS You look sooo good in green...)</p>
          </header>

          <main>
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {galleryImages.map((image, index) => (
                <div key={index} className="break-inside-avoid rounded-lg overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={500}
                    height={500}
                    className="w-full h-auto object-cover"
                  />
                </div>
              ))}
            </div>
          </main>

          <hr className="my-12 border-rose-200" />

          <section className="max-w-5xl mx-auto">
            <h2 className="font-vintage-script text-5xl text-rose-800 text-center mb-16">
              A Moment I'll Always Treasure
            </h2>
            <div className="space-y-24">
              {specialMemories.map((memory, index) => (
                <div key={index} className={`flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="md:w-2/5 rounded-lg overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-105 hover:shadow-rose-300/50">
                    <Image
                      src={memory.src}
                      alt={memory.alt}
                      width={600}
                      height={700}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="md:w-3/5">
                    <p className="font-body text-3xl text-rose-700 leading-relaxed text-center italic">
                      "{memory.caption}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <hr className="my-12 border-rose-200" />
          
          <section className="max-w-5xl mx-auto">
            <h2 className="text-5xl text-rose-800 text-center mb-16">
              From the Archives
            </h2>
            <div className="space-y-12">
              <div className="bg-rose-50/50 p-6 rounded-lg shadow-inner text-center">
                <h3 className="text-3xl text-rose-700 mb-4">A Poem: "Her"</h3>
                <p className="font-body text-lg text-gray-800 italic mb-4">
                  Remember this ?? Actuallyy, give it a read once again 💞
                </p>
                <a
                  href="https://drive.google.com/file/d/1FDuMRQ65NNWqxQaumM3gWCT29suGznyl/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 font-bold text-white bg-rose-500 rounded-lg shadow-md hover:bg-rose-600 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                  Read "Her"
                </a>
              </div>
              <div className="bg-rose-50/50 p-6 rounded-lg shadow-inner text-center">
                <h3 className="text-3xl text-rose-700 mb-4">Our Story, My Words</h3>
                <p className="font-body text-lg text-gray-800 italic mb-4">
                  "I hope you remember this too🥰. Actually you do remember, but yesss, read it again hehee..."
                </p>
                <a
                  href="https://drive.google.com/file/d/19wWaoIeVfNyWfyLuoV_AS0IasYbkqJle/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 font-bold text-white bg-rose-500 rounded-lg shadow-md hover:bg-rose-600 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                  Read Our Story
                </a>
              </div>
             
              
            </div>
          </section>

          <hr className="my-12 border-rose-200" />
 
          <section className="text-center">
             <h2 className="font-vintage-script text-4xl text-rose-700 mb-4">
              And so many more to come...
            </h2>
            <Heart className="w-12 h-12 mx-auto text-rose-500 fill-rose-400 animate-pulse" />
          </section>
        </div>
      </div>
    </div>
  );
};
