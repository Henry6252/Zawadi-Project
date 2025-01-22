
import React, { useState } from 'react';
import { SectionContainer, 
  TextContainer, 
  VideoContainer, 
  Title,
  Description, 
  Thumbnail, 
  PlayButton } 
  from '../../styles/EducationSectionStyles';
import { FaPlayCircle } from 'react-icons/fa';

const YouTubeEmbed = ({ embedUrl }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const videoId = embedUrl.split('v=')[1];
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <div className="video-responsive">
      {isPlaying ? (
        <iframe
          width="100%"
          height="315"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      ) : (
        <VideoContainer>
          <Thumbnail src={thumbnailUrl} alt="Video Thumbnail" onClick={() => setIsPlaying(true)} />
          <PlayButton onClick={() => setIsPlaying(true)}>
            <FaPlayCircle />
          </PlayButton>
        </VideoContainer>
      )}
    </div>
  );
};

const EducationSection = () => {
  return (
    <SectionContainer>
      <TextContainer>
        <Title><strong>Every child matters</strong></Title>
        <Description>
          Getting the right assessments and also handling of CBC grade books can be tiring and time-consuming, often only used at the end of the term. Our platform offers an easy and revolutionary way to manage CBC online. Teachers can fill out CBC assessments promptly, and parents receive weekly updates on their children's progress.
        </Description>
      </TextContainer>
      <VideoContainer>
        <YouTubeEmbed embedUrl="https://www.youtube.com/watch?v=prf0nGd5eZU" />
      </VideoContainer>
    </SectionContainer>
  );
};

export default EducationSection;
