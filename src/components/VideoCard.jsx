import React from 'react';

const VideoCard = ({ info }) => {
  if (!info) return null;
  const { snippet, statistics } = info;
  const { channelTitle, title, thumbnails } = snippet;

  return (
    <div className="p-2 m-2 w-72 shadow-lg">
      <img
        src={thumbnails?.medium?.url}
        alt="thumbnail"
        className="rounded-lg "
      />
      <ul>
        <li className="font-bold py-2">{title}</li>
        <li>{channelTitle}</li>
        <li>{statistics.viewCount} views</li>
      </ul>
    </div>
  );
};

// const fn = (VideoCard) => {
//   return (props) => {
//     return (
//       <div>
//         <h1>new card</h1>
//         <VideoCard {...props} />
//       </div>
//     );
//   };
// };

// export const AdVideoCard = (VideoCard) => {
//   return (props) => {
//     return (
//       <div className="p-1 m-1 border border-red-900">
//         <VideoCard {...props} />
//       </div>
//     );
//   };
// };
export const AdVideoCard = (props) => {
  return (
    <div className="p-1 m-1 border border-red-900">
      <VideoCard {...props} />
    </div>
  );
};
export default VideoCard;
