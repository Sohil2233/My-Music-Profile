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

const updateMusicData = async () => {
  const musicDataContent = fs.readFileSync(musicDataPath, 'utf-8');
  
  const releasesRegex = /export const releases: Release\[] = (\[\[\s\S]*?\]);/;
  const releasesMatch = musicDataContent.match(releasesRegex);
  
  if (!releasesMatch) {
    console.error('Could not find releases array in musicData.ts');
    return;
  }
  
  let releasesString = releasesMatch[1];
  
  // To parse this, we need to convert it to valid JSON.
  // This is a bit of a hack, but it's the most reliable way to do this.
  const jsonString = releasesString
    .replace(/(\w+):/g, '"$1":') // add quotes to keys
    .replace(/'/g, '"') // replace single quotes with double quotes
    .replace(/,(\s*})/g, '$1}') // remove trailing commas
    .replace(/,(\s*\])}/g, '$1]'); // remove trailing commas

  let releases;
  try {
    releases = JSON.parse(jsonString);
  } catch (e) {
    // It's probably because of the trailing commas, let's try to remove them
    const sanitizedJsonString = jsonString.replace(/,(\s*})/g, '$1}').replace(/,(\s*\])}/g, '$1]');
    try {
        releases = JSON.parse(sanitizedJsonString);
    } catch (e2) {
        console.error("Error parsing releases array:", e2);
        console.error("jsonString:", sanitizedJsonString);
        return;
    }
  }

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
        audioUrl: "${track.audioUrl}"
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

  const updatedMusicDataContent = musicDataContent.replace(releasesRegex, `export const releases: Release[] = [\n${updatedReleasesString}\n];`);
  
  fs.writeFileSync(musicDataPath, updatedMusicDataContent, 'utf-8');
  console.log('Successfully updated music durations in src/data/musicData.ts');
};

updateMusicData();
