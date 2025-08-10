import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, Volume2, VolumeX, Timer } from "lucide-react";
// White noise audio file served from public directory
const whiteNoiseUrl = "/white-noise.mp3";

interface WhiteNoisePlayerProps {
  className?: string;
}

const WhiteNoisePlayer = ({ className }: WhiteNoisePlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([0.3]);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [timer, setTimer] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const timerRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      console.log('Audio loaded, duration:', audio.duration);
      setDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      console.log('Audio ended');
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const handleError = (e: Event) => {
      console.error('Audio error:', e, audio.error);
      setIsPlaying(false);
    };

    const handleCanPlay = () => {
      console.log('Audio can play');
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    audio.addEventListener('canplay', handleCanPlay);

    // Load the audio
    audio.load();

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume[0];
    }
  }, [volume]);

  useEffect(() => {
    if (timer && isPlaying) {
      timerRef.current = setTimeout(() => {
        handlePause();
        setTimer(null);
      }, timer * 60 * 1000);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [timer, isPlaying]);

  const handlePlay = async () => {
    try {
      console.log('Attempting to play audio...');
      const audio = audioRef.current;
      if (!audio) {
        console.error('Audio element not found');
        return;
      }
      
      console.log('Audio readyState:', audio.readyState);
      console.log('Audio src:', audio.src);
      console.log('Audio duration:', audio.duration);
      
      await audio.play();
      setIsPlaying(true);
      console.log('Audio playing successfully');
    } catch (error) {
      console.error('Error playing audio:', error);
      setIsPlaying(false);
    }
  };

  const handlePause = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  const togglePlayPause = () => {
    if (isPlaying) {
      handlePause();
    } else {
      handlePlay();
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const timerOptions = [15, 30, 45, 60, 90];

  return (
    <Card className={`bg-sleep-card border-sleep-border ${className}`}>
      <CardContent className="p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-sleep-teal/20 rounded-xl flex items-center justify-center">
            <Volume2 className="text-sleep-teal h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-sleep-text">White Noise Player</h3>
            <p className="text-sleep-light-gray text-sm">Mask disruptive sounds for better sleep</p>
          </div>
        </div>

        <audio 
          ref={audioRef} 
          src={whiteNoiseUrl} 
          loop 
          preload="metadata"
          onLoadStart={() => console.log('Audio load started')}
          onLoadedData={() => console.log('Audio data loaded')}
        />

        {/* Main Controls */}
        <div className="space-y-6">
          {/* Play/Pause and Progress */}
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => {
                console.log('Play button clicked, isPlaying:', isPlaying);
                togglePlayPause();
              }}
              size="lg"
              className="w-14 h-14 rounded-full bg-sleep-teal/20 hover:bg-sleep-teal/30 border border-sleep-teal/30"
              variant="ghost"
            >
              {isPlaying ? (
                <Pause className="text-sleep-teal h-6 w-6" />
              ) : (
                <Play className="text-sleep-teal h-6 w-6 ml-1" />
              )}
            </Button>

            <div className="flex-1">
              <div className="flex justify-between text-sleep-light-gray text-xs mb-2">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
              <div className="w-full bg-sleep-gray rounded-full h-2">
                <div 
                  className="bg-sleep-teal h-2 rounded-full transition-all duration-300"
                  style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
                ></div>
              </div>
            </div>
          </div>

          {/* Volume Control */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sleep-light-gray text-sm font-medium">Volume</span>
              <span className="text-sleep-text text-sm">{Math.round(volume[0] * 100)}%</span>
            </div>
            <div className="flex items-center space-x-3">
              <VolumeX className="text-sleep-light-gray h-4 w-4" />
              <Slider
                value={volume}
                onValueChange={setVolume}
                max={1}
                step={0.05}
                className="flex-1"
              />
              <Volume2 className="text-sleep-light-gray h-4 w-4" />
            </div>
          </div>

          {/* Sleep Timer */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Timer className="text-sleep-light-gray h-4 w-4" />
              <span className="text-sleep-light-gray text-sm font-medium">Sleep Timer</span>
              {timer && (
                <span className="text-sleep-success text-sm">({timer} min)</span>
              )}
            </div>
            <div className="grid grid-cols-5 gap-2">
              {timerOptions.map((minutes) => (
                <Button
                  key={minutes}
                  onClick={() => setTimer(timer === minutes ? null : minutes)}
                  variant="ghost"
                  size="sm"
                  className={`text-xs ${
                    timer === minutes
                      ? "bg-sleep-teal/20 text-sleep-teal border border-sleep-teal/30"
                      : "bg-sleep-bg border border-sleep-border text-sleep-light-gray hover:text-sleep-text"
                  }`}
                >
                  {minutes}m
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Science Info */}
        <div className="mt-6 p-4 bg-gradient-to-br from-sleep-blue/10 to-sleep-teal/10 border border-sleep-blue/20 rounded-xl">
          <div className="flex items-start space-x-2">
            <Volume2 className="text-sleep-blue h-5 w-5 mt-0.5" />
            <div>
              <h5 className="text-sleep-text font-semibold mb-1">How White Noise Helps Sleep</h5>
              <p className="text-sleep-light-gray text-sm mb-2">
                White noise masks sudden sound changes that can disrupt sleep cycles. It creates a 
                consistent audio environment that helps maintain deeper sleep phases.
              </p>
              <cite className="text-xs text-sleep-blue">Sleep Health Journal, 2019</cite>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WhiteNoisePlayer;