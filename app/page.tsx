
import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod.js";
import { z } from 'zod';

interface IArtist {
  wrapperType: "artist";
  artistId: number;
  artistName: string;
}

interface ITrack {
  wrapperType: "track";
  trackId: number;
  trackName: string;
  artworkUrl100: string;
}

interface GetArtistSearch {
  results: Array<IArtist>;
}

interface GetTrackSearch {
  resultCount: number;
  results: Array<ITrack>;
}

interface YoutubeSearchItem {
  id: {
    videoId: string;
  }
  snippet: {
    title: string;
    channelTitle: string;
  }
}

interface GetYoutubeSearch {
  kind: string;
  items: Array<YoutubeSearchItem>;
}

export default async function Home() {
  const params = {
    term: "Bruno+Mars",
    country: "KR",
    media: "music",
    entity: "musicArtist"
  }
  const searchParams = new URLSearchParams(params).toString();

  const response = await fetch(`https://itunes.apple.com/search?${searchParams}`);
  const getArtistSearch: GetArtistSearch = await response.json()

  const artistQuery = params.term.replace("+", " ");
  const targetIndex = getArtistSearch.results.findIndex(artist => artist.artistName === artistQuery);
  const targetArtistId = getArtistSearch.results[targetIndex].artistId;

  const getTrackResponse = await fetch(`https://itunes.apple.com/lookup?id=${targetArtistId}&entity=song&limit=10`);
  const getTrackResult: GetTrackSearch = await getTrackResponse.json();
  const [artist, ...tracks] = getTrackResult.results;

  
  const client = new OpenAI();

  const recommendTrack = z.object({
    title: z.string(),
    artist: z.string(),
    genre: z.array(z.string()),
  })

  const recommendTracks = z.object({
    tracks: z.array(recommendTrack),
    reason: z.string(),
  })

  const openAIResponse = await client.responses.create({
    model: "gpt-4.1-mini-2025-04-14",
    input: `다음 트랙 중에 가장 탬포가 빠르고 신나는 트랙 3곡 정도 추천해주세요. ${tracks.map(track => track.trackName)}`,
    text: {
      format: zodTextFormat(recommendTracks, "recommend_tracks"),
    }
  })
  
  type PromptedTracks = z.infer<typeof recommendTracks>;

  const recommendedTracks: PromptedTracks = JSON.parse(openAIResponse.output_text);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <ul>
          {tracks.map(track => (
            <li key={track.trackId}>
              <h2>{track.trackName}</h2>
              <img src={track.artworkUrl100} alt={track.trackName} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
