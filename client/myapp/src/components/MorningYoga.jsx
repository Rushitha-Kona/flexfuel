import React from 'react';
import { Plus, Clock } from 'lucide-react';

// Video Data
const videos = [
  { title: '10 min Morning Yoga Stretch for an ENERGY BOOST', duration: '10:00', videoId: 'BPRE9o1cEgk' },
  { title: 'Wake up yoga', duration: '12:00', videoId: 'UEEsdXn8oG8' },
  { title: '5 min Morning Yoga Stretches in Bed', duration: '5:00', videoId: 'gH1Wx6byvUo' },
  { title: '15 Minute Morning Yoga For Beginners: Full Body Stretch', duration: '15:00', videoId: 'cxm0zdZDLeE' },
  { title: 'The BEST way to start your day! | 10-Minute Morning Yoga', duration: '10:00', videoId: 'klmBssEYkdU' },
  { title: '10 min Morning Yoga Full Body Stretch for Beginners', duration: '10:00', videoId: '2cxcGwDZNWQ' },
  { title: '20 min Morning Yoga Workout - Strength & Energy Yoga Flow', duration: '20:00', videoId: 'CM43AZaRXNw' },
  { title: 'Morning Energy Yoga | 20 Minutes | All levels', duration: '20:00', videoId: 'UoHk0DHHGyQ' },
];

const MorningYoga = ({ onAddToPlan }) => {
  // Internal fallback if no external add function
  const handleAddToPlan = (video) => {
    if (onAddToPlan) {
      onAddToPlan(video);
    } else {
      const saved = JSON.parse(localStorage.getItem('myPlan')) || [];
      if (!saved.find(item => item.title === video.title)) {
        saved.push({ title: video.title, done: false });
        localStorage.setItem('myPlan', JSON.stringify(saved));
      }
      alert(`Added "${video.title}" to your plan!`);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-5xl font-bold text-orange-500 drop-shadow-[0_2px_30px_rgba(255,137,6,0.50)]">
          Morning Yoga
        </h1>
        <button className="bg-orange-500 hover:bg-orange-400 text-black px-6 py-3 rounded-lg font-semibold shadow-lg transition-all border-2 border-orange-600 hover:border-orange-400">
          View My Plan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {videos.map((video) => (
          <div
            key={video.videoId}
            className="bg-zinc-900 border-2 border-zinc-800 rounded-2xl overflow-hidden shadow-xl 
            hover:shadow-orange-500/40 hover:border-orange-400 hover:scale-[1.04] transition-all duration-300 group"
          >
            <div className="relative aspect-[4/5] bg-zinc-800">
              <iframe
                src={`https://www.youtube.com/embed/${video.videoId}`}
                title={video.title}
                className="w-full h-full rounded-t-2xl"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent group-hover:opacity-50 transition-opacity duration-300"></div>
            </div>
            
            <div className="p-5 space-y-4">
              <h3 className="text-base font-bold text-zinc-100 group-hover:text-orange-400 transition-colors line-clamp-2 leading-tight min-h-[2.5rem]">
                {video.title}
              </h3>
              <div className="flex items-center gap-2 text-gray-400">
                <Clock size={16} />
                <span>{video.duration}</span>
              </div>
              <button
                onClick={() => handleAddToPlan(video)}
                className={[
                  "w-full bg-orange-500 hover:bg-orange-400 text-black py-5 px-4 rounded-xl font-medium",
                  "transition-all duration-200 flex items-center justify-center gap-2 hover:gap-3",
                  "group-hover:shadow-orange-400/40 shadow-md border-2 border-orange-600 group-hover:border-orange-400"
                ].join(' ')}
              >
                <Plus size={18} className="transition-transform group-hover:rotate-90 text-black" />
                Add to Plan
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MorningYoga;
