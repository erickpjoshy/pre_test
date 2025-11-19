import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

interface BreadCrumbProps {
  path: { name: string; path: string }[];
}

export default function BreadCrumb({ path }: BreadCrumbProps) {
  return (
    <div className="mt-2 overflow-hidden">
      <Breadcrumb>
        <BreadcrumbList className="flex-nowrap overflow-x-auto whitespace-nowrap py-1 [&::-webkit-scrollbar]:hidden">
          {path.map((item, index) => (
            <div key={index} className="inline-flex items-center">
              <BreadcrumbItem>
                {index === path.length - 1 ? (
                  <BreadcrumbPage className="text-primary truncate max-w-[120px]">
                    {item.name}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink 
                    href={item.path} 
                    className="truncate max-w-[120px]"
                  >
                    {item.name}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {index < path.length - 1 && <BreadcrumbSeparator />}
            </div>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}