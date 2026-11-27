import desktopVideo from "@/assets/animationvideo.mp4";
import mobileVideo from "@/assets/transitionvideo.mp4";

export const Loader = () => {
  const isMobile = window.innerWidth < 768;

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center overflow-hidden bg-white">
      <video
        src={isMobile ? mobileVideo : desktopVideo}
        autoPlay
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
        style={{
          backgroundColor: "white",
          display: "block",
        }}
      />
    </div>
  );
};