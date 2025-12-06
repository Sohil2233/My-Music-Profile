import fs from 'fs';
import path from 'path';
import * as mm from 'music-metadata';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const musicDataPath = path.join(__dirname, 'src', 'data', 'musicData.ts');

const getDuration = async (filePath) => {
  try {
    const metadata = await mm.parseFile(filePath);
    return metadata.format.duration;
  } catch (error) {
    console.error(`Error reading duration for ${filePath}:`, error);
    return 0;
  }
};

const formatDuration = (durationSeconds) => {
  if (isNaN(durationSeconds)) return "0:00";
  const minutes = Math.floor(durationSeconds / 60);
  const seconds = Math.floor(durationSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

const getReleases = () => {
    return [
      {
        id: "loser-album",
        title: "Loser Album",
        type: "album",
        coverImage: "Rap/Loser Album/Loser Cover.jpg",
        releaseDate: "2025-12-01",
        year: 2025,
        description: "The official first album by soul.",
        featured: true,
        credits: "Produced by soul",
        tracks: [
          {
            id: "la-1",
            title: "2nd Last Thaught",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/Loser Album/1_2nd Last Thaught.wav",
          },
          {
            id: "la-2",
            title: "I Tried My Best",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/Loser Album/2_I Tried My Best.wav",
          },
          {
            id: "la-3",
            title: "No Name",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/Loser Album/3_No Name.wav",
          },
          {
            id: "la-4",
            title: "Truth or Lie",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/Loser Album/4_Truth or Lie.wav",
          },
          {
            id: "la-5",
            title: "Loser",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/Loser Album/5_Loser.wav",
          }
        ]
      },
      {
        id: "kyu-ep",
        title: "KYU ep",
        type: "ep",
        coverImage: "Rap/KYU ep/KYU Cover.jpeg",
        releaseDate: "2025-07-03",
        year: 2025,
        description: "The official EP by soul.",
        featured: true,
        credits: "Produced by soul",
        tracks: [
          {
            id: "kyu-1",
            title: "KYU Intro",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/KYU ep/1_KYU Intro.wav",
          },
          {
            id: "kyu-2",
            title: "K",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/KYU ep/2_K.wav",
          },
          {
            id: "kyu-3",
            title: "Why",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/KYU ep/3_Why.wav",
          },
          {
            id: "kyu-4",
            title: "You",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/KYU ep/4_You.wav",
          }
        ]
      },
      {
        id: "chalte-raho-remix",
        title: "Chalte Raho Remix",
        type: "single",
        coverImage: "Rap/Singles/Chalte Raho Remix/cover.png",
        releaseDate: "2025-05-17",
        year: 2025,
        description: "The official remix of Chalte Raho.",
        featured: true,
        credits: "Produced by soul",
        tracks: [
          {
            id: "crr-1",
            title: "Chalte Raho Remix",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/Singles/Chalte Raho Remix/Chalte_Raho__Remix_Final_1.wav",
          }
        ]
      },
      {
        id: "pura-jahaan",
        title: "Pura Jahaan",
        type: "single",
        coverImage: "Rap/Singles/Pura Jahaan/Pura Jahaan Cover.jpg",
        releaseDate: "2024-06-22",
        year: 2024,
        description: "The official single Pura Jahaan.",
        featured: true,
        credits: "Produced by soul",
        tracks: [
          {
            id: "pj-1",
            title: "Pura Jahaan",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/Singles/Pura Jahaan/Pura Jahaan.mp3",
          }
        ]
      },
      {
        id: "gautlet-remix",
        title: "Gautlet Remix",
        type: "single",
        coverImage: "Rap/Singles/Gautlet/cover.png",
        releaseDate: "2024-02-27",
        year: 2024,
        description: "The official remix of Gautlet.",
        featured: true,
        credits: "Produced by soul",
        tracks: [
          {
            id: "gr-1",
            title: "Gautlet Remix",
            duration: "0:00",
            durationSeconds: 0,
            audioUrl: "Rap/Singles/Gautlet/Gauntlet Remix.wav",
          }
        ]
      }
    ];
}

const updateMusicData = async () => {
  const releases = getReleases();

  for (const release of releases) {
    for (const track of release.tracks) {
      if (track.durationSeconds === 0) {
        const audioPath = path.join(__dirname, track.audioUrl);
        const newDuration = await getDuration(audioPath);
        track.durationSeconds = Math.round(newDuration);
        track.duration = formatDuration(track.durationSeconds);
      }
    }
  }

  const updatedReleasesString = releases.map(release => {
    const tracks = release.tracks.map(track => {
      return `      {
        id: "${track.id}",
        title: "${track.title}",
        duration: "${track.duration}",
        durationSeconds: ${track.durationSeconds},
        audioUrl: "${track.audioUrl}",
      }`;
    }).join(',\n');

    return `  {
    id: "${release.id}",
    title: "${release.title}",
    type: "${release.type}",
    coverImage: "${release.coverImage}",
    releaseDate: "${release.releaseDate}",
    year: ${release.year},
    description: "${release.description}",
    featured: ${release.featured},
    credits: "${release.credits}",
    tracks: [
${tracks}
    ]
  }`;
  }).join(',\n');
  
  const musicDataContent = `export interface Track {
  id: string;
  title: string;
  duration: string;
  durationSeconds: number;
  audioUrl?: string;
  youtubeUrl?: string;
  lyrics?: string;
  credits?: string;
  bpm?: number;
  genre?: string;
}

export interface Release {
  id: string;
  title: string;
  type: "single" | "ep" | "album";
  coverImage: string;
  releaseDate: string;
  year: number;
  description: string;
  tracks: Track[];
  credits?: string;
  featured?: boolean;
}

export const releases: Release[] = [
${updatedReleasesString}
];

export const getSingles = () => releases.filter(r => r.type === "single");
export const getEPs = () => releases.filter(r => r.type === "ep");
export const getAlbums = () => releases.filter(r => r.type === "album");
export const getFeaturedReleases = () => releases.filter(r => r.featured);
export const getLatestRelease = () => releases.sort((a, b) => 
  new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
)[0];

export const getReleaseById = (id: string) => releases.find(r => r.id === id);
export const getTrackById = (releaseId: string, trackId: string) => {
  const release = getReleaseById(releaseId);
  return release?.tracks.find(t => t.id === trackId);
};

export const artistInfo = {
  name: "soul",
  tagline: "I make music.",
  bio: "I am a rapper and music producer.",
  socialLinks: {
    spotify: "https://spotify.com/artist/",
    youtube: "https://www.youtube.com/@Soul_Music-j2h",
    instagram: "https://www.instagram.com/__soul__.22/",
    email: "soulmusic2233@gmail.com",
    tiktok: "https://tiktok.com/@",
    appleMusic: "https://music.apple.com/artist/"
  }
};
`
  
  fs.writeFileSync(musicDataPath, musicDataContent, 'utf-8');
  console.log('Successfully updated music durations in src/data/musicData.ts');
};

updateMusicData();
