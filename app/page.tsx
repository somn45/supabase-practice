
import OpenAI from "openai";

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
  /*
  const client = new OpenAI();

  const openAIResponse = await client.responses.create({
    model: "gpt-4.1-mini-2025-04-14",
    input: "OpenAI API 연결 테스트입니다. 가볍게 저에게 인사해주세요.",
  })
  */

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

  const YOUTUBE_API = "https://www.googleapis.com/youtube/v3/search";
  const youtubeParams = {
    part: "snippet",
    q: tracks[0].trackName,
    key: process.env.NEXT_PUBLIC_YOUTUBE_API_KEY ?? "",
  }

  const ytSearchParams = new URLSearchParams(youtubeParams).toString();

  const getVideoResponse = await fetch(`${YOUTUBE_API}?${ytSearchParams}`);
  const getVideoResult: GetYoutubeSearch = await getVideoResponse.json();
  
  const officialRxp = /official/i;
  const [officialVideo] = getVideoResult.items.filter(video => officialRxp.exec(video.snippet.title))
  const vidoeId = officialVideo.id.videoId;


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
        <iframe id="ytplayer" width="640" height="360"
          src={`https://www.youtube.com/embed/${vidoeId}`}
          frameBorder="0"></iframe>
      </main>
    </div>
  );
}
