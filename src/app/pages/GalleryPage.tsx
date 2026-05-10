import { Link } from "react-router-dom";
import { PageShell } from "./PageShell";
import { galleryCollections } from "./pageData";

export default function GalleryPage() {
  return (
    <PageShell
      title="Gallery"
      subtitle="Browse our photo collections, events, and program highlights."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Gallery" }]}
    >
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {galleryCollections.map((collection) => (
          <Link
            key={collection.id}
            to={`/gallery/${collection.id}`}
            className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl"
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src={collection.cover}
                alt={collection.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-slate-900 mb-2">{collection.title}</h3>
              <p className="text-slate-600 mb-4">{collection.description}</p>
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                {collection.images.length} Photos
              </span>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
