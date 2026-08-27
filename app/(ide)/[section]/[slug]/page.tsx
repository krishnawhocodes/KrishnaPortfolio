import type { Metadata } from "next";

import EditorPage from "@/components/EditorPage";
import { files, getFile } from "@/lib/data/files";

export const dynamicParams = false;

const TWO_SEGMENTS = files.filter(
  (f) => f.route.split("/").filter(Boolean).length === 2
);

export function generateStaticParams() {
  return TWO_SEGMENTS.map((f) => {
    const [section, slug] = f.route.split("/").filter(Boolean);
    return { section, slug };
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string; slug: string }>;
}): Promise<Metadata> {
  const { section, slug } = await params;
  const file = getFile(`/${section}/${slug}`);
  if (!file) return {};
  return {
    title: file.title,
    description: file.description,
    alternates: { canonical: file.route },
    openGraph: { title: file.title, description: file.description, url: file.route },
  };
}

export default async function DeepPage({
  params,
}: {
  params: Promise<{ section: string; slug: string }>;
}) {
  const { section, slug } = await params;
  return <EditorPage route={`/${section}/${slug}`} />;
}
