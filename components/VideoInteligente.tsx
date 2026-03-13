'use client';
import { useEffect, useRef } from 'react';
import Player from '@vimeo/player';

interface VideoProps {
  videoId: string;
  etapa: string;
}

export default function VideoInteligente({ videoId, etapa }: VideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sentMilestones = useRef(new Set());

  useEffect(() => {
    if (!containerRef.current) return;

    const player = new Player(containerRef.current, {
      id: parseInt(videoId),
      responsive: true,
      controls: false,
      autoplay: true,
      muted: true
    });

    player.on('timeupdate', (data) => {
      const percent = Math.round(data.percent * 100);
      const milestones = [25, 50, 75, 100];

      milestones.forEach(m => {
        if (percent >= m && !sentMilestones.current.has(m)) {
          sentMilestones.current.add(m);
          console.log(`[VIDEO_ETAPA_${etapa}] Retenção: ${m}%`);
          
          if (typeof window !== 'undefined' && (window as any).fbq) {
            (window as any).fbq('trackCustom', `ViewVideo_Etapa${etapa}`, { 
              progress: m,
              video_id: videoId 
            });
          }
        }
      });
    });

    return () => { player.destroy(); };
  }, [videoId, etapa]);

  return (
    <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-900 my-6">
      <div ref={containerRef} className="w-full h-full"></div>
    </div>
  );
}
