import MediaBuilder from "../components/MediaBuilder";
import { videoConfig } from "../configs/videoConfig";

export default function VideoBuilderPage() {
  return <MediaBuilder config={videoConfig} />;
}
