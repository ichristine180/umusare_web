import { PageView } from "@/components/page-view";
import { metadataFor } from "@/lib/seo";
import { ALL_SLUGS } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ALL_SLUGS.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  return metadataFor("rw", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <PageView lang="rw" slug={(await params).slug} />;
}
