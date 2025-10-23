import MediaBuilder from "../components/MediaBuilder";
import { videoConfig } from "../configs/videoConfig";
import { useVideoFormStore } from "../stores/videoFormStore";

export default function VideosPage() {
  return <MediaBuilder config={videoConfig} store={useVideoFormStore} />;
}
