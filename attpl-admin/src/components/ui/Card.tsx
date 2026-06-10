interface CardProps {
  children: React.ReactNode;
}

export default function Card({
  children,
}: CardProps) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      {children}
    </div>
  );
}