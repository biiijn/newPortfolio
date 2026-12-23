import React, { useRef, useState } from 'react';
import {
  m,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { PROFILE_MEDIA } from '../src/data/profileManifest';

interface ProfilePortraitProps {
  variant?: 'hero' | 'about';
  priority?: boolean;
  parallaxY?: MotionValue<number>;
  parallaxScale?: MotionValue<number>;
  className?: string;
}

const HERO_BLEND_MASK =
  'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.62) 85%, rgba(0,0,0,0) 100%)';

const ProfilePortrait: React.FC<ProfilePortraitProps> = ({
  variant = 'hero',
  priority = false,
  parallaxY,
  parallaxScale,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const prefersReduced = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 170, damping: 24, mass: 0.6 };
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-3.5, 3.5]), springConfig);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [3.5, -3.5]), springConfig);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const isHero = variant === 'hero';
  const sizes = isHero
    ? '(max-width: 640px) 100vw, (max-width: 1024px) 78vw, 760px'
    : '(max-width: 640px) 86vw, 380px';

  if (isHero) {
    return (
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`relative select-none h-full w-full flex items-end justify-center ${className}`}
        style={{ perspective: 1200 }}
      >
        {/* Parallax & tilt live on outer wrapper so nothing clips the top of the image */}
        <m.div
          style={
            prefersReduced
              ? undefined
              : {
                  y: parallaxY,
                  scale: parallaxScale,
                  rotateX,
                  rotateY,
                  transformOrigin: 'center bottom',
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative h-full w-full flex items-end justify-center"
        >
          {!failed ? (
            <picture className="h-full w-full flex items-end justify-center">
              <source type="image/avif" srcSet={PROFILE_MEDIA.avifSrcSet} sizes={sizes} />
              <source type="image/webp" srcSet={PROFILE_MEDIA.webpSrcSet} sizes={sizes} />
              <img
                src={PROFILE_MEDIA.fallbackSrc}
                alt="Bijin B — Flutter Developer in Kochi"
                width={PROFILE_MEDIA.width}
                height={PROFILE_MEDIA.height}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                fetchpriority={priority ? 'high' : 'auto'}
                referrerPolicy="no-referrer"
                onLoad={() => setLoaded(true)}
                onError={() => setFailed(true)}
                style={{
                  WebkitMaskImage: HERO_BLEND_MASK,
                  maskImage: HERO_BLEND_MASK,
                }}
                className={`block max-h-full max-w-full w-auto h-auto object-contain object-bottom sepia-[0.08] hue-rotate-[-4deg] saturate-[1.06] contrast-[1.03] brightness-[1.02] transition-opacity duration-500 ${
                  loaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </picture>
          ) : (
            <div className="w-full h-full flex items-center justify-center font-display text-7xl font-extrabold text-white/30">
              BB
            </div>
          )}
        </m.div>
      </div>
    );
  }

  // About Variant: Crisp light-mode editorial portrait card backed with warm orange glow
  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative select-none w-full max-w-[360px] mx-auto ${className}`}
      style={{ perspective: 1100 }}
    >
      <m.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="group relative"
      >
        <div
          className="relative overflow-hidden rounded-3xl border border-black/[0.08] bg-gradient-to-br from-[#EE5A2C] via-[#E55122] to-[#C93E14] shadow-[0_24px_50px_-28px_rgba(18,18,18,0.28)]"
          style={{
            aspectRatio: `${PROFILE_MEDIA.width} / ${PROFILE_MEDIA.height}`,
            backgroundImage:
              !loaded && !PROFILE_MEDIA.hasCutout
                ? `url("${PROFILE_MEDIA.blurDataURL}")`
                : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
          }}
        >
          {!failed ? (
            <picture className="block w-full h-full">
              <source type="image/avif" srcSet={PROFILE_MEDIA.avifSrcSet} sizes={sizes} />
              <source type="image/webp" srcSet={PROFILE_MEDIA.webpSrcSet} sizes={sizes} />
              <img
                src={PROFILE_MEDIA.fallbackSrc}
                alt="Bijin B — Flutter Developer in Kochi"
                width={PROFILE_MEDIA.width}
                height={PROFILE_MEDIA.height}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                fetchpriority={priority ? 'high' : 'auto'}
                referrerPolicy="no-referrer"
                onLoad={() => setLoaded(true)}
                onError={() => setFailed(true)}
                className={`w-full h-full ${
                  PROFILE_MEDIA.hasCutout
                    ? 'object-contain object-bottom sepia-[0.06] saturate-[1.06]'
                    : 'object-cover object-top'
                } transition-all duration-500 ease-editorial contrast-[1.03] group-hover:scale-[1.03] ${
                  loaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </picture>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-paper text-ink font-display text-5xl font-extrabold">
              BB
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121212]/78 via-[#121212]/25 to-transparent"
          />

          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2 text-white">
            <div>
              <p className="font-display font-bold text-sm">Bijin B</p>
              <p className="font-mono text-[11px] text-white/75 uppercase tracking-wider">
                Kochi, India
              </p>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-white text-ink font-semibold">
              Flutter
            </span>
          </div>
        </div>
      </m.div>
    </div>
  );
};

export default ProfilePortrait;
