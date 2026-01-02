export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900/50 backdrop-blur-sm">
      <div className="container py-8 text-center">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Akash Maheema. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
