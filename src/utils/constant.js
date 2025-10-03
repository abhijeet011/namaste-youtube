const GOOGLE_API_KEY = 'AIzaSyBZXnfdHK-6foPydHNoFW_uyxeSsjeL3AY';
export const OFFSET_LIVE_CHAT = 10;

export const YOUTUBE_VIDEOS_API =
  'https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=IN&key=' +
  GOOGLE_API_KEY;

export const YOUTUBE_SEARCH_API =
  'http://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=';

export const YOUTUBE_SEARCH_LIST_API =
  'https://www.googleapis.com/youtube/v3/search?part=snippet&q=iphone+17&type=video&maxResults=20&key=' +
  GOOGLE_API_KEY;
