import PscNewsDetails from "./PscNewsDetails";

export default function PscDetailsPage({
  params,
}: {
  params: { newsSlug: string };
}) {
  const { newsSlug } = params;
  return (
    <div>
      <PscNewsDetails newsSlug={newsSlug} />
    </div>
  );
}
