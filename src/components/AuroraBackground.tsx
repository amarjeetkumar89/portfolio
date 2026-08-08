import React, { useEffect, useRef } from 'react';

export const AuroraBackground: React.FC = () => {
  const blur1Ref = useRef<HTMLDivElement>(null);
  const blur2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      if (blur1Ref.current) {
        blur1Ref.current.style.transform = `translate(${x * 60}px, ${y * 60}px)`;
      }
      if (blur2Ref.current) {
        blur2Ref.current.style.transform = `translate(${-x * 60}px, ${-y * 60}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div
        ref={blur1Ref}
        className="aurora-blur bg-[#00d2ff] top-[-10%] left-[-10%] animate-pulse duration-10000 transition-transform ease-out"
      />
      <div
        ref={blur2Ref}
        className="aurora-blur bg-[#edb1ff] bottom-[-10%] right-[-10%] animate-pulse duration-10000 transition-transform ease-out"
        style={{ animationDelay: '3s' }}
      />
    </>
  );
};
