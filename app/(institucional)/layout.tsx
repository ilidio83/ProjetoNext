export default function LayoutInstitucional({
  children,
}: {
  children: React.ReactNode;
}) {
  return <article className="grid max-w-prose gap-3 leading-relaxed">{children}</article>;
}
