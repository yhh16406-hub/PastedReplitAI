interface VideoPlayerProps {
  videos: string[];
}

export function VideoPlayer({ videos }: VideoPlayerProps) {
  if (videos.length === 0) return null;

  return (
    <div className="space-y-4" data-testid="video-section">
      {videos.map((video, index) => (
        <div
          key={index}
          className="aspect-video rounded-xl overflow-hidden bg-muted"
          data-testid={`video-container-${index}`}
        >
          <video
            src={video}
            controls
            className="w-full h-full object-contain"
            data-testid={`video-player-${index}`}
          >
            متصفحك لا يدعم تشغيل الفيديو
          </video>
        </div>
      ))}
    </div>
  );
}
