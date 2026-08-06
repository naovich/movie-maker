import MediaBuilder from "../components/MediaBuilder";
import { imageConfig } from "../configs/imageConfig";
import { useImageFormStore } from "../stores/imageFormStore";

export default function ImagesPage() {
  return <MediaBuilder config={imageConfig} store={useImageFormStore} />;
}
