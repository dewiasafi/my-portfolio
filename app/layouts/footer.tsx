export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-burgundy text-background py-10 sm:py-12 border-t border-background/10">
      <div className="container-editorial flex flex-col sm:flex-row items-center justify-between gap-4 text-xs uppercase tracking-[0.15em] text-rose">
        {/* Copyright Dinamis */}
        <p>© {currentYear} Dewi Ayu Safitri. All rights reserved.</p>

        {/* Role & Location */}
        <div className="flex items-center gap-6">
          <span className="hidden md:inline-block">Frontend Developer</span>
          <span className="text-butter font-medium">Jakarta, ID</span>
        </div>
      </div>
    </footer>
  );
}