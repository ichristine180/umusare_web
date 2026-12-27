import { PageView } from "@/components/page-view";
import { metadataFor } from "@/lib/seo";

export const metadata = metadataFor("en");

export default function Page() {
  return <PageView lang="en" />;
}
