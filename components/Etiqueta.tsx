export default function Etiqueta({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-md bg-marca-suave px-2.5 py-0.5 text-xs font-medium text-marca">
      {children}
    </span>
  );
}
