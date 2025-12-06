import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { MusicPlayer } from '@/components/music/MusicPlayer';
import { useMusicPlayer } from '@/contexts/MusicPlayerContext';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { currentTrack } = useMusicPlayer();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className={`flex-1 ${currentTrack ? 'pb-24' : ''}`}>
        {children}
      </main>
      <Footer />
      <MusicPlayer />
    </div>
  );
}
