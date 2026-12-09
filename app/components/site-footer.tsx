import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <span>&copy; 2026 semper</span>
        <Link href="/">semperor.dev</Link>
      </div>
    </footer>
  );
}
