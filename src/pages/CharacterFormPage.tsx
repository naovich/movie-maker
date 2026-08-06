import { useNavigate, useParams } from "react-router-dom";
import CharacterEditorPanel from "../components/storyboard/CharacterEditorPanel";

export default function CharacterFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  return (
    <div className="max-w-5xl mx-auto min-h-[70vh]">
      <CharacterEditorPanel
        characterId={id ?? "new"}
        onClose={() => navigate("/storyboard?tab=characters")}
      />
    </div>
  );
}
