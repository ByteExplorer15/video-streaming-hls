// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import VideoPlayer from './VideoPlayer'
// import { useRef } from 'react'

// function App() {
//   const playerRef = useRef(null)
//   const videoLink = "http://localhost:8000/uploads/courses/120b2910-6be2-41ae-9f00-b987d87417f1/index.m3u8"

//   const videoPlayerOptions = {
//     controls: true,
//     responsive: true,
//     fluid: true,
//     sources: [
//       {
//         src: videoLink,
//         type: "application/x-mpegURL"
//       }
//     ]
//   }
//   const handlePlayerReady = (player) => {
//     playerRef.current = player;

//     // You can handle player events here, for example:
//     player.on("waiting", () => {
//       videojs.log("player is waiting");
//     });

//     player.on("dispose", () => {
//       videojs.log("player will dispose");
//     });
//   };
//   return (
//     <>
//       <div>
//         <h1>Video player</h1>
//       </div>
//       <VideoPlayer
//       options={videoPlayerOptions}
//       onReady={handlePlayerReady}
//       />
//     </>
//   )
// }

// export default App


// import React from "react";
// import VideoPlayer from "./VideoPlayer";

// const App = () => {
//   // We renamed the folder to 'course1' to ensure the URL is simple and correct
//   const videoLink = "http://localhost:8000/uploads/courses/course1/index.m3u8";

//   const videoOptions = {
//     autoplay: false,
//     controls: true,
//     responsive: true,
//     fluid: true,
//     sources: [{
//       src: videoLink,
//       type: "application/x-mpegURL"
//     }]
//   };

//   return (
//     <div style={{ padding: "50px", textAlign: "center", fontFamily: "sans-serif" }}>
//       <h1>Video Course Player</h1>
//       <div style={{ maxWidth: "720px", margin: "0 auto", background: "#000" }}>
//         <VideoPlayer options={videoOptions} />
//       </div>
//     </div>
//   );
// };

// export default App;








import React from "react";
import VideoPlayer from "./VideoPlayer";

const App = () => {
  // Use the working course folder name
  // const videoLink = "http://localhost:8000/uploads/courses/course1/index.m3u8";
  const videoLink = "http://localhost:8000/uploads/courses/a1ec0107-48bd-4c9f-bf0e-fb08aa8da7e0/index.m3u8"  

  const videoOptions = {
    autoplay: false,
    controls: true,
    responsive: true,
    fluid: true,
    sources: [{
      src: videoLink,
      type: "application/x-mpegURL"
    }]
  };

  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center",      // Centers horizontally
      justifyContent: "center",   // Centers vertically
      minHeight: "100vh",        // Takes up full screen height
      width: "100vw",            // Takes up full screen width
      backgroundColor: "#f9f9f9", // Optional: light background
      margin: 0,
      padding: 0
    }}>
      <h1 style={{ 
        fontFamily: "sans-serif", 
        marginBottom: "20px",
        color: "#333" 
      }}>
        Video Course Player
      </h1>
      
      {/* Container for the player to control its max width */}
      <div style={{ 
        width: "90%", 
        maxWidth: "800px", 
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)", // Optional: adds a nice shadow
        borderRadius: "8px",
        overflow: "hidden"
      }}>
        <VideoPlayer options={videoOptions} />
      </div>
    </div>
  );
};

export default App;