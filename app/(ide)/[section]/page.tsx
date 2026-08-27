import type { Metadata } from "next";

import EditorPage from "@/components/EditorPage";
import { files, getFile } from "@/lib/data/files";

export const dynamicParams = false;

const ONE_SEGMENT = files.filter(
  (f) => f.route !== "/" && f.route.split("/").filter(Boolean).length === 1
);

export function generateStaticParams() {
  return ONE_SEGMENT.map((f) => ({ section: f.route.slice(1) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const file = getFile("/" + section);
  if (!file) return {};
  return {
    title: file.title,
    description: file.description,
    alternates: { canonical: file.route },
    openGraph: { title: file.title, description: file.description, url: file.route },
  };
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  return <EditorPage route={"/" + section} />;
}
