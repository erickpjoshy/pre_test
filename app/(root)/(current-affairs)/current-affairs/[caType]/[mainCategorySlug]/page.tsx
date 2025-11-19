import React from "react";
import Compilation from "../Compilation";

export default async function CompilationPage({
  params,
}: {
  params: { caType: string; mainCategorySlug: string };
}) {
  const { caType, mainCategorySlug } = await params;

  return (
    <div>
      <Compilation caType={caType} mainCategorySlug={mainCategorySlug} />
    </div>
  );
}
