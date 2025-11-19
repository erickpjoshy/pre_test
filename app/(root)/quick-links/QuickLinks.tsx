"use client";
import BreadCrumb from "@/components/shared/BreadCrumb";
import { useQuickLinks } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

export default function QuickLinks() {
  const { data, isLoading } = useQuickLinks();

  // Filter header sections to only include those with at least one link that has a URL
  const quickLinkHeaders = (data?.quicklink_headers || [])
    .map((header: any) => ({
      ...header,
      quick_links: (header.quick_links || []).filter((link: any) => link.url),
    }))
    .filter((header: any) => header.quick_links.length > 0);

  // Filter single links to only include those with URLs
  const quickLinkSingles = (data?.quicklink_singles || []).filter(
    (link: any) => link.url
  );

  return (
    <div className="container mx-auto">
      <div className="w-full">
        <p className="text-2xl md:text-4xl font-medium mb-4 mt-4">
          Quick links
        </p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: "Quick Links", path: "/quick-links" },
          ]}
        />
      </div>

      {isLoading ? (
        // Skeleton loading state
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 pt-8 md:pt-10">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="h-6 w-3/4" /> {/* Header skeleton */}
              <div className="space-y-4">
                {[...Array(6)].map((_, j) => (
                  <Skeleton key={j} className="h-4 w-full" />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Actual content
        <>
          {quickLinkSingles.length > 0 || quickLinkHeaders.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 pt-8 md:pt-10">
              {quickLinkSingles.length > 0 && (
                <div>
                  <ul className="space-y-2">
                    {quickLinkSingles.map((link: any) => (
                      <li key={link.id}>
                        <a
                          href={link.url}
                          className="text-primary/80 hover:text-primary hover:underline text-sm"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {quickLinkHeaders.map((header: any) => (
                <div key={header.id}>
                  <p className="text-lg font-semibold mb-4">{header.name}</p>
                  <ul className="space-y-2">
                    {header.quick_links.map((link: any) => (
                      <li key={link.id}>
                        <a
                          href={link.url}
                          className="text-primary/80 hover:text-primary hover:underline text-sm"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex justify-center flex-col gap-2 items-center py-10">
              <div className="h-60 w-72">
                <img
                  src="/assets/nodata/no-data-1.webp"
                  alt="No Data"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-gray-500">No quick links available</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
