import { notFound } from "next/navigation";

import { getFile } from "@/lib/data/files";
import CodeView, { Minimap } from "@/components/CodeView";
import DocSwitch from "@/components/DocSwitch";
import About from "@/components/docs/About";
import Readme from "@/components/docs/Readme";
import TimelineDoc from "@/components/docs/TimelineDoc";
import VizOutput from "@/components/viz/VizOutput";

const DOCS: Record<string, React.ComponentType> = {
  "/": Readme,
  "/about": About,
  "/timeline": TimelineDoc,
};

/** One renderer for every file in the workspace. */
export default async function EditorPage({ route }: { route: string }) {
  const file = getFile(route);
  if (!file) notFound();

  const Doc = DOCS[route];
  const code = <CodeView code={file.code} lang={file.lang} />;

  const body = Doc ? (
    <DocSwitch route={route} preview={<Doc />} source={code} />
  ) : (
    code
  );

  return (
    <>
      <div className="editor-main">
        {/* Code pages have no visible headline, but every page still needs
            exactly one h1 for crawlers and screen readers. */}
        {!Doc && <h1 className="sr-only">{file.title}</h1>}
        {body}
        {file.viz && <VizOutput viz={file.viz} />}
      </div>
      <Minimap code={file.code} />
    </>
  );
}
