import { Logo } from './Logo';
import { useNavigate } from "react-router-dom";

interface LandingPageProps {
  onStartCheck?: () => void;
  onMethodology?: () => void;
}

export function LandingPage({ onMethodology }: LandingPageProps) {
  const navigate = useNavigate();

  // Fungsi untuk scroll ke section dengan animasi halus dan offset untuk header
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 104;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-red-50">
      <header className="bg-white/80 backdrop-blur-lg shadow-sm border-b border-pink-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Logo showText={true} />
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('beranda')} className="text-gray-700 hover:text-pink-600 transition-colors">Beranda</button>
              <button onClick={() => scrollToSection('tentang')} className="text-gray-700 hover:text-pink-600 transition-colors">Tentang</button>
              <button onClick={() => scrollToSection('faktor-risiko')} className="text-gray-700 hover:text-pink-600 transition-colors">Faktor Risiko</button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden" id="beranda">
        <div className="absolute top-20 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 right-1/3 w-72 h-72 bg-red-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-50 to-pink-50 border border-pink-200 rounded-full px-4 py-2 mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
              </span>
              <span className="text-sm text-gray-700">Powered by AI & Machine Learning</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-5xl mb-2 leading-tight">
              <span className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">Cek Risiko Stroke</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
              Teknologi AI canggih untuk deteksi dini risiko stroke. <strong>Gratis, Cepat, Akurat.</strong>
            </p>
            <p className="text-base text-gray-600 max-w-1xl mx-auto mb-3">
              Jangan tunggu sampai terlambat! Ketahui risiko Anda sekarang dengan teknologi machine learning terkini.
            </p>

            {/* Stats - TETAP 3 KOLOM HORIZONTAL DI MOBILE */}
            <div className="grid grid-cols-3 gap-3 md:gap-6 max-w-2xl mx-auto mb-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 md:p-4 shadow-xl border border-red-100">
                <div className="text-2xl md:text-5xl mb-0 md:mb-3">⚠️</div>
                <div className="text-sm md:text-4xl bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent font-bold">1 dari 4</div>
                <p className="text-[9px] md:text-sm text-gray-700 leading-tight">Orang 25+ berisiko stroke</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 md:p-4 shadow-xl border border-orange-100">
                <div className="text-2xl md:text-5xl mb-0 md:mb-3">⏱️</div>
                <div className="text-sm md:text-4xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent font-bold">40 Detik</div>
                <p className="text-[9px] md:text-sm text-gray-700 leading-tight">Seseorang terkena stroke</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 md:p-4 shadow-xl border border-green-100">
                <div className="text-2xl md:text-5xl mb-0 md:mb-3">✅</div>
                <div className="text-sm md:text-4xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent font-bold">80%</div>
                <p className="text-[9px] md:text-sm text-gray-700 leading-tight">Stroke dapat dicegah</p>
              </div>
            </div>

            <div className="relative inline-block">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 rounded-full blur opacity-75 animate-pulse"></div>
              <button onClick={() => navigate("/strokeForm")} className="relative bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 text-white px-5 py-4 rounded-full text-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200">
                🚀 Cek Risiko Stroke Saya Sekarang!
              </button>
            </div>
            <p className="text-sm text-gray-600 mt-3 flex items-center justify-center gap-4">
              <span className="flex items-center gap-1">✅ 100% Gratis</span>
              <span className="flex items-center gap-1">⏱️ Hanya 2 Menit</span>
              <span className="flex items-center gap-1">📊 Hasil Langsung</span>
            </p>
          </div>
        </div>
      </div>

      {/* Why Check Section - Cards TETAP 2 KOLOM DI MOBILE (BERJEJER KE KANAN) */}
      <div className="bg-white py-12 scroll-mt-38" id="tentang">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">
              <span className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                Kenapa Harus Cek di STROKIT?
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Platform terpercaya dengan teknologi AI untuk kesehatan Anda
            </p>
          </div>
          
          {/* Cards - 2 kolom di mobile, 4 kolom di desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            <div className="group text-center p-5 md:p-8 rounded-2xl bg-gradient-to-br from-red-50 to-pink-50 hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-pink-100">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <svg className="w-7 h-7 md:w-10 md:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-2">Deteksi Dini</h3>
              <p className="text-xs md:text-sm text-gray-600">Kenali faktor risiko sebelum terlambat dengan AI</p>
            </div>
            <div className="group text-center p-5 md:p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-purple-100">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <svg className="w-7 h-7 md:w-10 md:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              </div>
              <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-2">Teknologi AI</h3>
              <p className="text-xs md:text-sm text-gray-600">Machine learning terbaik dengan akurasi tinggi</p>
            </div>
            <div className="group text-center p-5 md:p-8 rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-pink-100">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <svg className="w-7 h-7 md:w-10 md:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-2">Super Cepat</h3>
              <p className="text-xs md:text-sm text-gray-600">Hasil dalam hitungan detik, tanpa ribet</p>
            </div>
            <div className="group text-center p-5 md:p-8 rounded-2xl bg-gradient-to-br from-red-50 to-purple-50 hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-red-100">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-red-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <svg className="w-7 h-7 md:w-10 md:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              </div>
              <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-2">Rekomendasi Personal</h3>
              <p className="text-xs md:text-sm text-gray-600">Saran kesehatan yang disesuaikan untuk Anda</p>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Factors Section */}
      <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-red-50 py-3 scroll-mt-38" id="faktor-risiko">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-3">
            <h2 className="text-3xl md:text-4xl mb-0">
              <span className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                Faktor Risiko Stroke
              </span>
            </h2>
            <p className="text-sm text-gray-600">
              Faktor-faktor yang meningkatkan risiko seseorang terkena stroke
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-w-6xl mx-auto mb-3">
            {/* Baris 1 */}
            <div className="bg-white rounded-lg py-1.5 px-3 shadow-sm hover:shadow-md transition-all border-l-4 border-red-500 flex items-center gap-2">
              <div className="w-7 h-7 bg-red-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">💔</div>
              <div className="flex-1 flex items-center justify-between flex-wrap gap-1">
                <span className="font-semibold text-gray-800 text-xs min-w-[80px]">Hipertensi</span>
                <span className="text-[10px] text-gray-600 text-right flex-1">Tekanan darah tinggi faktor risiko utama stroke</span>
              </div>
            </div>
            <div className="bg-white rounded-lg py-1.5 px-3 shadow-sm hover:shadow-md transition-all border-l-4 border-orange-500 flex items-center gap-2">
              <div className="w-7 h-7 bg-orange-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">❤️</div>
              <div className="flex-1 flex items-center justify-between flex-wrap gap-1">
                <span className="font-semibold text-gray-800 text-xs min-w-[80px]">Penyakit Jantung</span>
                <span className="text-[10px] text-gray-600 text-right flex-1">Gangguan jantung tingkatkan risiko</span>
              </div>
            </div>
            <div className="bg-white rounded-lg py-1.5 px-3 shadow-sm hover:shadow-md transition-all border-l-4 border-yellow-500 flex items-center gap-2">
              <div className="w-7 h-7 bg-yellow-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">🍬</div>
              <div className="flex-1 flex items-center justify-between flex-wrap gap-1">
                <span className="font-semibold text-gray-800 text-xs min-w-[80px]">Diabetes</span>
                <span className="text-[10px] text-gray-600 text-right flex-1">Gula darah tinggi merusak pembuluh darah</span>
              </div>
            </div>
            <div className="bg-white rounded-lg py-1.5 px-3 shadow-sm hover:shadow-md transition-all border-l-4 border-pink-500 flex items-center gap-2">
              <div className="w-7 h-7 bg-pink-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">🚬</div>
              <div className="flex-1 flex items-center justify-between flex-wrap gap-1">
                <span className="font-semibold text-gray-800 text-xs min-w-[80px]">Merokok</span>
                <span className="text-[10px] text-gray-600 text-right flex-1">Merokok merusak pembuluh darah & risiko 2-4x</span>
              </div>
            </div>
            <div className="bg-white rounded-lg py-1.5 px-3 shadow-sm hover:shadow-md transition-all border-l-4 border-purple-500 flex items-center gap-2">
              <div className="w-7 h-7 bg-purple-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">⚖️</div>
              <div className="flex-1 flex items-center justify-between flex-wrap gap-1">
                <span className="font-semibold text-gray-800 text-xs min-w-[80px]">Obesitas</span>
                <span className="text-[10px] text-gray-600 text-right flex-1">BMI tinggi (≥25) tingkatkan risiko stroke</span>
              </div>
            </div>
            <div className="bg-white rounded-lg py-1.5 px-3 shadow-sm hover:shadow-md transition-all border-l-4 border-blue-500 flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">👴</div>
              <div className="flex-1 flex items-center justify-between flex-wrap gap-1">
                <span className="font-semibold text-gray-800 text-xs min-w-[80px]">Usia</span>
                <span className="text-[10px] text-gray-600 text-right flex-1">Risiko meningkat seiring usia (≥55 tahun)</span>
              </div>
            </div>
            <div className="bg-white rounded-lg py-1.5 px-3 shadow-sm hover:shadow-md transition-all border-l-4 border-teal-500 flex items-center gap-2">
              <div className="w-7 h-7 bg-teal-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">🩸</div>
              <div className="flex-1 flex items-center justify-between flex-wrap gap-1">
                <span className="font-semibold text-gray-800 text-xs min-w-[80px]">Kolesterol Tinggi</span>
                <span className="text-[10px] text-gray-600 text-right flex-1">Kolesterol tinggi menyumbat pembuluh darah</span>
              </div>
            </div>
            <div className="bg-white rounded-lg py-1.5 px-3 shadow-sm hover:shadow-md transition-all border-l-4 border-indigo-500 flex items-center gap-2">
              <div className="w-7 h-7 bg-indigo-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">😰</div>
              <div className="flex-1 flex items-center justify-between flex-wrap gap-1">
                <span className="font-semibold text-gray-800 text-xs min-w-[80px]">Stres</span>
                <span className="text-[10px] text-gray-600 text-right flex-1">Stres kronis dapat memicu tekanan darah tinggi</span>
              </div>
            </div>
            <div className="bg-white rounded-lg py-1.5 px-3 shadow-sm hover:shadow-md transition-all border-l-4 border-cyan-500 flex items-center gap-2">
              <div className="w-7 h-7 bg-cyan-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">🍔</div>
              <div className="flex-1 flex items-center justify-between flex-wrap gap-1">
                <span className="font-semibold text-gray-800 text-xs min-w-[80px]">Pola Makan</span>
                <span className="text-[10px] text-gray-600 text-right flex-1">Konsumsi garam, gula, lemak berlebih tingkatkan risiko</span>
              </div>
            </div>
            <div className="bg-white rounded-lg py-1.5 px-3 shadow-sm hover:shadow-md transition-all border-l-4 border-rose-500 flex items-center gap-2">
              <div className="w-7 h-7 bg-rose-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">🏃</div>
              <div className="flex-1 flex items-center justify-between flex-wrap gap-1">
                <span className="font-semibold text-gray-800 text-xs min-w-[80px]">Kurang Gerak</span>
                <span className="text-[10px] text-gray-600 text-right flex-1">Aktivitas fisik rendah tingkatkan risiko stroke</span>
              </div>
            </div>
          </div>

          <div className="text-center mt-3">
            <div className="relative inline-block">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 rounded-full blur opacity-50"></div>
              <button onClick={() => navigate("/strokeForm")} className="relative bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                Cek Risiko Saya Sekarang! 🎯
              </button>
            </div>
          </div>
        </div>
      </div>

            {/* Footer - Modern, Keren & Simple */}
      <footer className="bg-gray-900 text-white py-1 relative">
        {/* Garis atas gradient */}
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-red-500 via-pink-500 to-purple-600"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Baris 1: Logo & Info */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-1">
            <div className="flex items-center gap-1.5">
              <div className="p-0.5 bg-gradient-to-r from-red-500 to-pink-500 rounded-md">
                <Logo showText={false} className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[8px] font-semibold text-white">STROKIT</p>
                <p className="text-[6px] text-gray-500">Stroke Risk Intelligence Technology</p>
              </div>
            </div>
            
            <div className="text-center sm:text-right">
              <p className="text-[7px] text-gray-400">Tugas Akhir - Teknik Informatika • UNUGIRI Bojonegoro</p>
              <p className="text-[6px] text-gray-500">👩‍💻 Siti Nurfaizah | 🤖 AI & ML</p>
            </div>
          </div>
          
          {/* Baris 2: Garis pemisah */}
          <div className="border-t border-gray-800 mt-1"></div>
          
          {/* Baris 3: Disclaimer - Kalimat sudah diperbaiki */}
          <div className="mt-1 text-center">
            <p className="text-[5px] text-gray-600">
              ⚠️ Hasil STROKIT hanya untuk deteksi dini, bukan pengganti diagnosis medis. Konsultasikan dengan dokter untuk penanganan lebih lanjut.
            </p>
          </div>
          
          {/* Baris 4: Copyright */}
          <div className="text-center mt-0.5">
            <p className="text-[6px] text-gray-500">© 2026 STROKIT. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}