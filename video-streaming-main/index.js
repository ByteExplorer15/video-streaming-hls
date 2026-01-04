// import express from "express"
// import cors from "cors"
// import multer from "multer"
// import { v4 as uuidv4 } from "uuid"
// import path from "path"
// import fs from "fs"
// import {exec} from "child_process" // watch out
// import { stderr, stdout } from "process"

// const app = express()

// //multer middleware

// const storage = multer.diskStorage({
//   destination: function(req, file, cb){
//     cb(null, "./uploads")
//   },
//   filename: function(req, file, cb){
//     cb(null, file.fieldname + "-" + uuidv4() + path.extname(file.originalname))
//   }
// })

// // multer configuration
// const upload = multer({storage: storage})


// app.use(
//   cors({
//     origin: ["http://localhost:3000", "http://localhost:5173"],
//     credentials: true
//   })
// )

// // app.use((req, res, next) => {
// //   res.header("Access-Control-Allow-Origin", "*") // watch it
// //   res.header(
// //     "Access-Control-Allow-Headers",
// //     "Origin, X-Requested-With, Content-Type, Accept"
// //   );
// //   next()
// // })

// // part 2.

// app.use((req, res, next) => {
//   if (req.url.endsWith(".m3u8")) {
//     res.setHeader("Content-Type", "application/vnd.apple.mpegurl");
//   }
//   if (req.url.endsWith(".ts")) {
//     res.setHeader("Content-Type", "video/mp2t");
//   }
//   next();
// });


// app.use(express.json())
// app.use(express.urlencoded({extended: true}))
// app.use("/uploads", express.static("uploads"))

// app.get('/', function(req, res){
//   res.json({message: "Hello chai aur code"})
// })

// app.post("/upload", upload.single('file'), function(req, res){
//   const lessonId = uuidv4()
//   const videoPath = req.file.path
//   const outputPath = `./uploads/courses/${lessonId}`
//   const hlsPath = `${outputPath}/index.m3u8`
//   console.log("hlsPath", hlsPath)

//   if (!fs.existsSync(outputPath)) {
//     fs.mkdirSync(outputPath, {recursive: true})
//   }

//   // ffmpeg
//   const ffmpegCommand = `ffmpeg -i ${videoPath} -codec:v libx264 -codec:a aac -hls_time 10 -hls_playlist_type vod -hls_segment_filename "${outputPath}/segment%03d.ts" -start_number 0 ${hlsPath}

// `;

//   // no queue because of POC, not to be used in production
//   exec(ffmpegCommand, (error, stdout, stderr) => {
//     if (error) {
//       console.log(`exec error: ${error}`)
//     }
//     console.log(`stdout: ${stdout}`)
//     console.log(`stderr: ${stderr}`)
//     const videoUrl = `http://localhost:8000/uploads/courses/${lessonId}/index.m3u8`;

//     res.json({
//       message: "Video converted to HLS format",
//       videoUrl: videoUrl,
//       lessonId: lessonId
//     })
//   })

// })

// app.listen(8000, function(){
//   console.log("App is listening at port 3000...")
// })

// import express from "express";
// import cors from "cors";
// import multer from "multer";
// import { v4 as uuidv4 } from "uuid";
// import path from "path";
// import fs from "fs";
// import { exec } from "child_process";

// const app = express();

// app.use(cors({ origin: ["http://localhost:5173", "http://localhost:3000"], credentials: true }));
// app.use(express.json());

// // Serve static files and FORCE headers for HLS
// app.use("/uploads", express.static("uploads", {
//   setHeaders: (res, filePath) => {
//     res.setHeader("Access-Control-Allow-Origin", "*");
//     if (filePath.endsWith(".m3u8")) res.setHeader("Content-Type", "application/vnd.apple.mpegurl");
//     if (filePath.endsWith(".ts")) res.setHeader("Content-Type", "video/mp2t");
//   }
// }));

// const upload = multer({ dest: "uploads/" });

// app.post("/upload", upload.single("file"), (req, res) => {
//   const lessonId = uuidv4();
//   const videoPath = req.file.path;
//   const outputDir = `./uploads/courses/${lessonId}`;
//   const hlsPath = `${outputDir}/index.m3u8`;

//   if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

//   // Use relative paths for segments so the m3u8 file works in any environment
//   const ffmpegCmd = `ffmpeg -i "${videoPath}" -codec:v libx264 -codec:a aac -hls_time 10 -hls_playlist_type vod -hls_segment_filename "${outputDir}/segment%03d.ts" -start_number 0 "${hlsPath}"`;

//   exec(ffmpegCmd, (err) => {
//     if (err) return res.status(500).json({ error: "FFmpeg failed" });
//     res.json({
//       videoUrl: `http://localhost:8000/uploads/courses/${lessonId}/index.m3u8`,
//       lessonId
//     });
//   });
// });

// app.listen(8000, () => console.log("✅ Server active on port 8000"));










// working 

// import express from "express";
// import cors from "cors";
// import path from "path";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();

// // Allow Vite's port
// app.use(cors({ origin: "http://localhost:5173" }));

// // LOGGING: Watch your terminal! If you see a 404 here, the path is wrong.
// app.use((req, res, next) => {
//   console.log(`${new Date().toLocaleTimeString()} - Request: ${req.url}`);
//   next();
// });

// // Serve the 'uploads' directory
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.listen(8000, () => console.log("✅ Backend running on http://localhost:8000"));




import express from "express";
import cors from "cors";
import path from "path";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import { exec } from "child_process";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 1. Setup CORS
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// 2. Ensure "uploads/courses" directory exists on startup to prevent crashes
const uploadDir = path.join(__dirname, "uploads");
const coursesDir = path.join(uploadDir, "courses");
if (!fs.existsSync(coursesDir)) {
  fs.mkdirSync(coursesDir, { recursive: true });
}

// 3. Configure Multer (Temporary storage for uploaded raw video)
const upload = multer({ dest: "uploads/" });

// 4. LOGGING Middleware
app.use((req, res, next) => {
  console.log(`${new Date().toLocaleTimeString()} - Request: ${req.url}`);
  next();
});

// 5. Serve the 'uploads' directory
app.use("/uploads", express.static(uploadDir));

// 6. UPLOAD & CONVERT Route
app.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const lessonId = uuidv4();
  const videoPath = req.file.path;
  const outputDir = path.join(coursesDir, lessonId);
  const hlsPath = path.join(outputDir, "index.m3u8");

  // Create the specific folder for this video
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // FFmpeg command: Converts mp4/mkv to HLS (.m3u8 + .ts)
  const ffmpegCmd = `ffmpeg -i "${videoPath}" -codec:v libx264 -codec:a aac -hls_time 10 -hls_playlist_type vod -hls_segment_filename "${outputDir}/segment%03d.ts" -start_number 0 "${hlsPath}"`;

  exec(ffmpegCmd, (err) => {
    if (err) {
      console.error("FFmpeg Error:", err);
      // Clean up the temp file if conversion fails
      if (fs.existsSync(videoPath)) fs.unlinkSync(videoPath);
      return res.status(500).json({ error: "FFmpeg conversion failed" });
    }

    // Clean up the original temp video file after successful conversion
    fs.unlinkSync(videoPath);

    res.json({
      videoUrl: `http://localhost:8000/uploads/courses/${lessonId}/index.m3u8`,
      lessonId: lessonId
    });
  });
});

app.listen(8000, () => console.log("✅ Backend running on http://localhost:8000"));
