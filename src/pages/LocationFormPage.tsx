import { useNavigate, useParams } from "react-router-dom";
import LocationEditorPanel from "../components/storyboard/LocationEditorPanel";

export default function LocationFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  return (
    <div className="max-w-5xl mx-auto min-h-[70vh]">
      <LocationEditorPanel
        locationId={id ?? "new"}
        onClose={() => navigate("/storyboard?tab=locations")}
      />
    </div>
  );
}
