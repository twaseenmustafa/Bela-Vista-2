import React, { useRef, useState, useEffect } from 'react';
import ScrollStack from './ScrollStack';
import ScrollStackItem from './ScrollStackItem';

// --- Lazy Video Component ---
interface LazyVideoCardProps {
    videoSrc: string;
    title: string;
    description: string;
    index: number;
}

const LazyVideoCard: React.FC<LazyVideoCardProps> = ({ videoSrc, title, description, index }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    // Generate optimized poster from Cloudinary Video URL
    const posterSrc = videoSrc.replace('/video/upload/', '/video/upload/so_0,q_auto,f_auto/');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    setIsPlaying(entry.isIntersecting);
                });
            },
            {
                threshold: 0.6, 
            }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!videoRef.current) return;

        if (isPlaying) {
            const playPromise = videoRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    // Auto-play was prevented
                });
            }
        } else {
            videoRef.current.pause();
        }
    }, [isPlaying]);

    return (
        <div ref={containerRef} className="relative w-full h-full rounded-[24px] md:rounded-[40px] overflow-hidden group bg-navy">
            <video 
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
                muted 
                loop 
                playsInline
                preload="none" 
                poster={posterSrc}
                style={{ opacity: isPlaying ? 1 : 0.8 }}
            >
                <source src={videoSrc} type="video/mp4" />
            </video>

            {/* Poster Fallback */}
            <div 
                className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 pointer-events-none ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
                style={{ backgroundImage: `url(${posterSrc})` }}
            ></div>

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 w-full h-full p-6 md:p-12 flex flex-col justify-end items-start pointer-events-none">
                {/* Title */}
                <div className="overflow-hidden mb-4 md:mb-6 pointer-events-auto">
                    <h3 className="text-white font-serif text-3xl md:text-6xl drop-shadow-lg leading-tight">
                        {title}
                    </h3>
                </div>
                
                {/* Liquid Glass Subtitle Box */}
                <div className="pointer-events-auto relative max-w-xs md:max-w-sm bg-white/10 backdrop-blur-xl border border-white/20 p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden group/box transition-all duration-500 hover:bg-white/15">
                    {/* Glossy Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 opacity-70 pointer-events-none"></div>
                    <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-br from-transparent via-white/10 to-transparent rotate-45 translate-x-[-100%] group-hover/box:animate-[shine_1.5s_ease-in-out]"></div>
                    
                    <p className="relative z-10 text-white font-sans text-xs md:text-base font-medium leading-relaxed tracking-wide drop-shadow-md line-clamp-3 md:line-clamp-none">
                        {description}
                    </p>
                </div>
            </div>

            {/* Number */}
            <div className="absolute top-6 right-6 md:top-8 md:right-8 text-white/40 font-serif text-6xl md:text-9xl font-bold mix-blend-overlay pointer-events-none drop-shadow-lg">
                0{index + 1}
            </div>
        </div>
    );
};

const ExperienceStack: React.FC = () => {
  const experiences = [
    {
      title: "The Ocean Sanctuary",
      description: "Wake up to the symphony of waves. Our oceanfront suites offer unparalleled privacy and direct access to the secluded West Beach.",
      video: "https://res.cloudinary.com/dshsndiup/video/upload/v1770199234/AQMO7oqPPpDHQZ6yJfBDCBLONn_MZK7EYa2l5QrqgHwAw3aPwJSbDcsGOjupJ0dTkONgbJGWf-SoWSzYGWcCYvriXro3_Uo4lqlBKNWcRP_GRQ_n4hhur.mp4" 
    },
    {
      title: "Golden Horizons",
      description: "Witness the sky ignite with color as the sun dips below the Bay of Bengal. A daily spectacle reserved for the few.",
      video: "https://res.cloudinary.com/dshsndiup/video/upload/v1770200037/AQPV5-eSgj_s3ghPXdTgASV_yZ8GvANAvY0zDae2HMOaDEK6LmsJv9PL3jFkrM1I5VQrpOk0S19yeFP1BgDxagGqe3PRLTUYDjaR7-wnLaWwUg_zdpj9n.mp4" 
    },
    {
      title: "Tropical Serenity",
      description: "Immerse yourself in the lush embrace of the island. Where the rustle of palms harmonizes with the gentle sea breeze.",
      video: "https://res.cloudinary.com/dshsndiup/video/upload/v1770202151/AQOTh9kD8NTgaBCZOz6X8RQpzzjfpSU79X6psSnNbSM-adjkcBpL_LbewXUBabttXtjKzsYmzYj7rQleMe52_cyc1UhnNRlaD4ynTbvfq2GXXg_i1z9ox.mp4" 
    },
    {
      title: "Crystal Waters",
      description: "Dive into the azure depths. Explore the vibrant coral reefs or simply float in the warm embrace of the tropical sea.",
      video: "https://res.cloudinary.com/dshsndiup/video/upload/v1770202157/AQOUVLIRzCWf7WyDYci5GvnYASZR9c2X-bgbOG4_ckPWWwFqyJ1O-dys-cJdvAKcrLkixOqcqUINcgexEHlVHMB_g6e1rD7I764J6lDsPsOzQw_skqibt.mp4" 
    },
    {
      title: "Island Rhythms",
      description: "Feel the pulse of island life. From tranquil mornings to enchanting starlit evenings, time moves at your own pace.",
      video: "https://res.cloudinary.com/dshsndiup/video/upload/v1770202990/AQNmgYPbImUOXUIYs8W3LpEGKjrdvzOBXP7vkCWmV7FRS4lTH8ok5ncjt6rVZhHz9IMkRXf7h-T41lvoiII7eNP6B8Egr9xY2C27MX3oFmg_FQ_aizqnv.mp4" 
    }
  ];

  return (
    <section className="bg-sand relative">
        <div className="text-center pt-24 pb-8 md:pt-32 md:pb-10 px-4">
            <span className="text-gold uppercase tracking-widest text-xs font-bold">Discover</span>
            <h2 className="font-serif text-3xl md:text-5xl text-navy mt-4">Unforgettable Moments</h2>
        </div>

        <ScrollStack 
            itemDistance={50} // Reduced for mobile
            itemStackDistance={20}
            stackPosition="15%"
            useWindowScroll={true}
            className="w-full"
            itemScale={0.03} 
            blurAmount={0}
        >
            {experiences.map((exp, index) => (
                <ScrollStackItem 
                    key={index} 
                    style={{ height: '65vh', maxHeight: '700px' }} // Height adjustments for mobile
                    itemClassName="overflow-hidden shadow-2xl bg-navy"
                >
                    <LazyVideoCard 
                        videoSrc={exp.video}
                        title={exp.title}
                        description={exp.description}
                        index={index}
                    />
                </ScrollStackItem>
            ))}
        </ScrollStack>
        
        {/* Shine animation for the glass box */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes shine {
            0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
            100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
          }
        `}} />
    </section>
  );
};

export default ExperienceStack;