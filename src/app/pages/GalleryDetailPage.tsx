import { useParams, Link } from "react-router-dom";
import { PageShell } from "./PageShell";
import { galleryCollections } from "./pageData";
import { Button } from "../components/ui/button";

export default function GalleryDetailPage() {
  const { collectionId } = useParams();
  const collection = galleryCollections.find((item) => item.id === collectionId);

  if (!collection) {
    return (
      <PageShell
        title="Gallery Not Found"
        subtitle="That collection doesn't exist yet. Return to the main gallery to keep exploring."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Gallery", to: "/gallery" }, { label: "Missing" }]}
      >
        <div className="rounded-3xl bg-white border border-slate-200 p-10 shadow-sm text-center">
          <p className="text-slate-700 mb-6">This gallery collection is unavailable or has been moved.</p>
          <Link to="/gallery">
            <Button className="bg-emerald-600 text-white hover:bg-emerald-700">Back to Gallery</Button>
          </Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      title={collection.title}
      subtitle={collection.description}
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Gallery", to: "/gallery" }, { label: collection.title }]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {collection.images.map((image, index) => (
          <div key={index} className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <img src={image.url} alt={image.caption} className="h-80 w-full object-cover" />
            <div className="p-6">
              <p className="text-slate-700">{image.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
