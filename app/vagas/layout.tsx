export default function LayoutVagas({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-marca">Vagas abertas</p>
      {children}
    </section>
  );
}
