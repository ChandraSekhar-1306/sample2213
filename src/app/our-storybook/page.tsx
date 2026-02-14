import { Heart } from 'lucide-react';

const storyText = `Where do I even begin- It was supposed to be just another Monday. I woke up exactly at 6:30, freshened up and got ready( ----I wore my iconic Green Checks Shirt). We were supposed to have this orientation in two days time and nothing was finalized. We were all in a state of confusion. Now that I think back, we were lucky to have made the orientation event a grand success because two days ago, it was bad, like bad bad. I came to the college, me and Kranthi ma'am were co-ordinating. I was thinking, thinking and thinking....about my speech, and the event in general. I was so lost in my train of thoughts while entering that seminar hall and believe it or not, A certain someone brought me out of it. She was the first person I saw while entering and the visual was hilarious. That certain someone was sandwiched between two guys and chatting intently. That, somehow piqued my interest ( I really don't know howwwww).

I was like, "wahhh, funny person". I said this right, I felt you ( yess, that certain someone was obviously you) were reserved. You maintained clear boundaries. I was 96.7% sure you had a boyfriend and those two were the only guys you talk to ORR one of those guys was your BF. I can't explain what I felt back then but as soon as I got that thought, my gut twisted. I was like "Oh.."- Anyways I started doing my work. Later, I realized there were no empty places for me to sit ( on the front row obviously...why would I go back) I sat beside you and oh my goddd it was so awkward at first, we both were sitting on the opposite ends of the sofa, I maintained clear distance because I was sure ( 96.7% sure) that you had a bf. I had to maintain boundaries. But, out of the corner of my eye, I saw you coming a little bit close. You moved a little, and your hands were no longer resting on the sofa arm rest ( the handle, or whatever). I noticed all this from the corner of my eye. I didn't dare to look at you directly. I saw you turning towards me, and I panicked. "WHAT TO SAY...WHAT TO DO..OMGG SHE IS TURNING TOWARDS MEE !!!"- but you asked me a simple question. Which year are you from, I was like okayyyy, and said "Y21". The conversation went on...and at some point, I was only looking at you, and stopped listening to what you were saying - because your eyes are way too intoxicating...Those light brown eyes, and that mischievous face. That smug expression you had back then. I was like omg this girl...`;

export default function OurStorybookPage() {
  return (
    <div className="bg-rose-50 min-h-screen w-full flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full bg-white/90 p-8 sm:p-12 rounded-2xl shadow-2xl backdrop-blur-sm border-2 border-rose-200">
        <header className="text-center mb-12">
          <h1 className="font-headline text-6xl text-rose-800">Our Story</h1>
          <p className="text-xl text-rose-600 mt-2 font-body">The beginning of everything...</p>
        </header>

        <main>
          <section className="mb-12">
            <h2 className="font-headline text-4xl text-rose-700 mb-6 text-center">
              Chapter 1: The Beginning of Everything
            </h2>
            <h3 className="font-body text-lg text-rose-600 mb-8 text-center -mt-4">(03.07.2023) - Orientation Arc</h3>
            <div className="font-body text-lg text-gray-800 leading-relaxed space-y-6">
              {storyText.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph.trim()}</p>
              ))}
            </div>
          </section>

          <hr className="my-12 border-rose-200" />

          <section className="text-center">
             <h2 className="font-headline text-4xl text-rose-700 mb-4">
              To be continued...
            </h2>
            <Heart className="w-12 h-12 mx-auto text-rose-500 fill-rose-400 animate-pulse" />
          </section>
        </main>
      </div>
    </div>
  );
}
