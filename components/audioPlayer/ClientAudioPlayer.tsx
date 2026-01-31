"use client";

import { useEffect, useRef } from "react";

interface ClientAudioPlayerProps {
  playAudio: boolean; // Prop to control playback
}

const ClientAudioPlayer: React.FC<ClientAudioPlayerProps> = ({ playAudio }) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && playAudio) {
      audio.play().catch((error) => {
        console.error("Error playing audio:", error);
        if (error.name === "NotAllowedError") {
          console.warn(
            "Autoplay is not allowed. User needs to interact first."
          );
        }
      });
    }
  }, [playAudio]);

  return (
    <div>
      <audio ref={audioRef} src="/bg.mp3" loop />
    </div>
  );
};

export default ClientAudioPlayer;
