interface NavbarProps {
  onNavigate: (page: "home" | "predict" | "method" | "about") => void;
}

const Navbar = ({ onNavigate }: NavbarProps) => {
  return (
    <header className="w-full bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        
        {/* Logo / Title */}
        <h1 className="text-xl font-semibold text-slate-900 tracking-wide">
          STROKIT
        </h1>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          {[
            { label: "Beranda", page: "home" },
            { label: "Prediksi Stroke", page: "predict" },
            { label: "Metodologi", page: "method" },
            { label: "Tentang", page: "about" },
          ].map((item) => (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page as any)}
              className="
                text-sm font-medium text-slate-700
                hover:text-blue-600
                transition-colors duration-200
              "
            >
              {item.label}
            </button>
          ))}
        </nav>

      </div>
    </header>
  );
};

export default Navbar;
