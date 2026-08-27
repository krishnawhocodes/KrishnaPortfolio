import IdeShell from "@/components/ide/IdeShell";

export default function IdeLayout({ children }: { children: React.ReactNode }) {
  return <IdeShell>{children}</IdeShell>;
}
