import React, { useState } from 'react';
import { FaPlayCircle } from 'react-icons/fa';

const YouTubeEmbed = ({ embedUrl }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const videoId = embedUrl.split('v=')[1];
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <div className="relative w-full overflow-hidden rounded-xl">
      {isPlaying ? (
        <iframe
          width="100%"
          height="315"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-xl shadow-lg"
        ></iframe>
      ) : (
        <div className="relative cursor-pointer group" onClick={() => setIsPlaying(true)}>
          <img 
            src={thumbnailUrl} 
            alt="Video Thumbnail" 
            className="w-full h-auto rounded-xl border-4 border-white shadow-lg transition-transform duration-300 group-hover:scale-105" 
          />
          <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-300 group-hover:opacity-90">
            <FaPlayCircle className="text-6xl text-white opacity-80 group-hover:opacity-100 group-hover:text-7xl transition-all duration-300" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
        </div>
      )}
    </div>
  );
};

const EducationSection = () => {
  return (
    <div className="my-24 px-4 md:px-8 lg:px-16">
      <div className="flex flex-col md:flex-row items-center gap-12 bg-gradient-to-br from-[#100D28]/90 to-[#1A173A]/80 p-8 md:p-12 rounded-2xl shadow-2xl backdrop-blur-sm border border-[#3A3780]/30">
        <div className="flex-1 text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#00EFFF] leading-tight">
            <span className="relative inline-block">
              Every child matters
              <span className="absolute bottom-0 left-0 w-1/2 h-1 bg-[#FF477E] rounded-full"></span>
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8">
            Getting the right assessments and handling of CBC grade books can be tiring and time-consuming, often only used at the end of the term. Our platform offers an easy and revolutionary way to manage CBC online. Teachers can fill out CBC assessments promptly, and parents receive weekly updates on their children's progress.
          </p>
          <button className="bg-[#00EFFF] text-white font-bold py-3 px-8 rounded-md text-lg hover:bg-white hover:text-[#00EFFF] border-2 border-transparent hover:border-[#00EFFF] transition-all duration-300 shadow-lg">
            Learn More
          </button>
        </div>
        <div className="flex-1 md:pl-6">
          <YouTubeEmbed embedUrl="https://www.youtube.com/watch?v=prf0nGd5eZU" />
        </div>
      </div>
    </div>
  );
};

export default EducationSection;
