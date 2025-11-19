import { Suspense } from "react";
import StudyMaterials from "./StudyMaterials";

export default function StudyMaterialsContainer() {
  return (
    <div>
      <Suspense fallback={<div className="flex justify-center items-center">Loading study materials...</div>}>
        <StudyMaterials />
      </Suspense>
    </div>
  );
}
