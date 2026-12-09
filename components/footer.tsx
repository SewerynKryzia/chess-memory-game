export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="flex min-h-12 items-center justify-center bg-zinc-950 text-sm text-zinc-50">
      &copy; {year} Seweryn Kryzia
    </footer>
  );
}
