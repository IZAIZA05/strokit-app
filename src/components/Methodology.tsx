import { useState } from "react";
import { Logo } from "./Logo";
import { useNavigate } from "react-router-dom";

interface MethodologyProps {
  onNavigate: (target: "landing" | "methodology") => void;
}

// Chevron Icons
const ChevronDown = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

const ChevronUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
  </svg>
);

export function Methodology({ onNavigate }: MethodologyProps) {
  const navigate = useNavigate();
  const [expandedSection, setExpandedSection] = useState<string | null>("overview");

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  // Fungsi untuk handle klik "Tentang" dan "Faktor Risiko"
  const handleSpecialNavigation = (section: "tentang" | "faktor-risiko") => {
    // Simpan section yang ingin di-scroll ke localStorage
    localStorage.setItem('scrollToSection', section);
    // Navigasi ke landing page
    onNavigate("landing");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-red-50">
      <header className="bg-white/80 backdrop-blur-lg shadow-sm border-b border-pink-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button onClick={() => onNavigate("landing")}>
            <Logo showText={true} />
          </button>
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => onNavigate("landing")} className="text-gray-700 hover:text-pink-600 transition-colors">Beranda</button>
            <button onClick={() => handleSpecialNavigation("tentang")} className="text-gray-700 hover:text-pink-600 transition-colors">Tentang</button>
            <button onClick={() => handleSpecialNavigation("faktor-risiko")} className="text-gray-700 hover:text-pink-600 transition-colors">Faktor Risiko</button>
            <span className="text-pink-600 font-medium cursor-default">Metodologi</span>
            <button
              onClick={() => navigate("/strokeForm")}
              className="bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 text-white px-6 py-2.5 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Mulai Cek ✨
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Overview */}
        <section className="bg-white rounded-xl shadow-lg p-8 mb-6 border border-blue-100">
          <div 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => toggleSection('overview')}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-gray-900">Gambaran Umum</h2>
            </div>
            {expandedSection === 'overview' ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
          </div>
          
          {expandedSection === 'overview' && (
            <div className="mt-6 space-y-4 text-gray-700">
              <p>
                Penelitian ini berfokus pada <strong>komparasi algoritma Machine Learning</strong> untuk klasifikasi risiko stroke 
                dengan menangani masalah <strong>data imbalance</strong> menggunakan teknik <strong>SMOTE (Synthetic Minority Over-sampling Technique)</strong> 
                dan optimasi model melalui <strong>Hyperparameter Tuning</strong>.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                <p className="text-sm">
                  <strong>Tujuan Utama:</strong> Menentukan algoritma terbaik untuk risiko stroke dengan akurasi dan performa optimal.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg text-center">
                  <div className="text-2xl mb-2">🎯</div>
                  <div className="text-sm">Klasifikasi 3 Kategori</div>
                  <div className="text-xs text-gray-600 mt-1">Low, Medium, High Risk</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg text-center">
                  <div className="text-2xl mb-2">⚖️</div>
                  <div className="text-sm">Penanganan Imbalance</div>
                  <div className="text-xs text-gray-600 mt-1">SMOTE Technique</div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg text-center">
                  <div className="text-2xl mb-2">⚡</div>
                  <div className="text-sm">Model Optimization</div>
                  <div className="text-xs text-gray-600 mt-1">RandomizedSearchCV</div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Dataset */}
        <section className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => toggleSection('dataset')}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
              </div>
              <h2 className="text-gray-900">Dataset & Fitur</h2>
            </div>
            {expandedSection === 'dataset' ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
          </div>
          
          {expandedSection === 'dataset' && (
            <div className="mt-6 space-y-4">
              <p className="text-gray-700">
                Dataset yang digunakan berisi data medis pasien dengan <strong>10 fitur input</strong> yang mempengaruhi risiko stroke:
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-gray-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    Informasi Demografis
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      <strong>Gender:</strong> Jenis kelamin pasien
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      <strong>Age:</strong> Usia pasien (tahun)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      <strong>Ever Married:</strong> Status pernikahan
                    </li>
                  </ul>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-gray-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                    Kondisi Medis
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      <strong>Hypertension:</strong> Hipertensi (0/1)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      <strong>Heart Disease:</strong> Penyakit jantung (0/1)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      <strong>Avg Glucose Level:</strong> Kadar gula rata-rata
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      <strong>BMI:</strong> Body Mass Index
                    </li>
                  </ul>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="text-gray-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    Gaya Hidup
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      <strong>Work Type:</strong> Jenis pekerjaan
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      <strong>Residence Type:</strong> Tipe tempat tinggal
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      <strong>Smoking Status:</strong> Status merokok
                    </li>
                  </ul>
                </div>

                <div className="border border-blue-200 bg-blue-50 rounded-lg p-4">
                  <h4 className="text-gray-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    Target Variable
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      <strong>Stroke Risk:</strong> 3 kategori
                    </li>
                    <li className="pl-5 text-xs">• Low Risk (Risiko Rendah)</li>
                    <li className="pl-5 text-xs">• Medium Risk (Risiko Sedang)</li>
                    <li className="pl-5 text-xs">• High Risk (Risiko Tinggi)</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* SMOTE */}
        <section className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => toggleSection('smote')}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h2 className="text-gray-900">SMOTE (Penanganan Data Imbalance)</h2>
            </div>
            {expandedSection === 'smote' ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
          </div>
          
          {expandedSection === 'smote' && (
            <div className="mt-6 space-y-4 text-gray-700">
              <p>
                <strong>SMOTE (Synthetic Minority Over-sampling Technique)</strong> adalah teknik yang digunakan untuk mengatasi 
                masalah ketidakseimbangan kelas (imbalanced data) dalam dataset.
              </p>
              
              <div className="bg-orange-50 border-l-4 border-orange-600 p-4 rounded">
                <h4 className="text-gray-900 mb-2">Mengapa SMOTE Penting?</h4>
                <p className="text-sm">
                  Pada kasus stroke, jumlah pasien yang terkena stroke biasanya jauh lebih sedikit dibanding yang tidak. 
                  Ketidakseimbangan ini dapat menyebabkan model ML bias terhadap kelas mayoritas dan gagal mendeteksi kasus stroke.
                </p>
              </div>

              <div className="mt-4">
                <h4 className="text-gray-900 mb-3">Cara Kerja SMOTE:</h4>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">1</div>
                    <div>
                      <h5 className="text-gray-900 mb-1">Identifikasi Minority Class</h5>
                      <p className="text-sm text-gray-600">Mendeteksi kelas dengan jumlah data paling sedikit (misalnya kasus stroke positif)</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">2</div>
                    <div>
                      <h5 className="text-gray-900 mb-1">Synthetic Sample Generation</h5>
                      <p className="text-sm text-gray-600">Membuat sampel sintetis baru dengan menginterpolasi antara sampel minority yang berdekatan menggunakan K-Nearest Neighbors</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">3</div>
                    <div>
                      <h5 className="text-gray-900 mb-1">Balancing Dataset</h5>
                      <p className="text-sm text-gray-600">Menambahkan sampel sintetis hingga dataset menjadi seimbang atau mendekati seimbang</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                <h4 className="text-gray-900 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Keuntungan SMOTE
                </h4>
                <ul className="text-sm space-y-1 text-gray-600 ml-7">
                  <li>✓ Meningkatkan performa model pada minority class</li>
                  <li>✓ Mengurangi bias terhadap majority class</li>
                  <li>✓ Tidak menghilangkan data asli (berbeda dengan undersampling)</li>
                  <li>✓ Menghasilkan sampel yang realistis melalui interpolasi</li>
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* Algorithms Comparison */}
        <section className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => toggleSection('algorithms')}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h2 className="text-gray-900">Komparasi Algoritma Machine Learning</h2>
            </div>
            {expandedSection === 'algorithms' ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
          </div>
          
          {expandedSection === 'algorithms' && (
            <div className="mt-6 space-y-6">
              <p className="text-gray-700">
                Penelitian ini membandingkan <strong>3 algoritma Machine Learning</strong> untuk menentukan model terbaik dalam klasifikasi risiko stroke:
              </p>

              {/* Logistic Regression */}
              <div className="border-2 border-blue-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center">
                    LR
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-2">Logistic Regression</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Algoritma klasifikasi linear yang menggunakan fungsi logistik untuk memprediksi probabilitas kelas.
                    </p>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div className="bg-green-50 p-3 rounded">
                        <strong className="text-green-700">Kelebihan:</strong>
                        <ul className="mt-1 space-y-1 text-gray-600 text-xs">
                          <li>• Sederhana dan mudah diinterpretasi</li>
                          <li>• Cepat untuk training dan prediksi</li>
                          <li>• Efektif untuk dataset linear</li>
                        </ul>
                      </div>
                      <div className="bg-red-50 p-3 rounded">
                        <strong className="text-red-700">Kekurangan:</strong>
                        <ul className="mt-1 space-y-1 text-gray-600 text-xs">
                          <li>• Kurang baik untuk hubungan non-linear</li>
                          <li>• Sensitif terhadap outlier</li>
                          <li>• Asumsi linearitas yang kuat</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Random Forest */}
              <div className="border-2 border-green-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center">
                    RF
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-2">Random Forest</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Ensemble learning method yang menggunakan multiple decision trees untuk meningkatkan akurasi dan mengurangi overfitting.
                    </p>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div className="bg-green-50 p-3 rounded">
                        <strong className="text-green-700">Kelebihan:</strong>
                        <ul className="mt-1 space-y-1 text-gray-600 text-xs">
                          <li>• Menangani data non-linear dengan baik</li>
                          <li>• Robust terhadap outlier dan noise</li>
                          <li>• Feature importance analysis</li>
                          <li>• Mengurangi overfitting</li>
                        </ul>
                      </div>
                      <div className="bg-red-50 p-3 rounded">
                        <strong className="text-red-700">Kekurangan:</strong>
                        <ul className="mt-1 space-y-1 text-gray-600 text-xs">
                          <li>• Komputasi lebih lambat</li>
                          <li>• Membutuhkan lebih banyak memori</li>
                          <li>• Kurang interpretable</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* XGBoost */}
              <div className="border-2 border-purple-200 rounded-lg p-5 hover:shadow-md transition-shadow bg-purple-50">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-lg flex items-center justify-center">
                    XGB
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-2 flex items-center gap-2">
                      XGBoost
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Recommended</span>
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      <strong>Extreme Gradient Boosting</strong> - Algoritma boosting yang powerful dengan optimasi tinggi dan regularization untuk mencegah overfitting.
                    </p>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div className="bg-green-50 p-3 rounded">
                        <strong className="text-green-700">Kelebihan:</strong>
                        <ul className="mt-1 space-y-1 text-gray-600 text-xs">
                          <li>• Akurasi sangat tinggi</li>
                          <li>• Menangani missing values otomatis</li>
                          <li>• Built-in regularization</li>
                          <li>• Parallel processing untuk speed</li>
                          <li>• Feature importance yang akurat</li>
                        </ul>
                      </div>
                      <div className="bg-red-50 p-3 rounded">
                        <strong className="text-red-700">Kekurangan:</strong>
                        <ul className="mt-1 space-y-1 text-gray-600 text-xs">
                          <li>• Hyperparameter tuning kompleks</li>
                          <li>• Risiko overfitting jika tidak di-tune</li>
                          <li>• Komputasi lebih intensif</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded mt-4">
                <h4 className="text-gray-900 mb-2">Metrik Evaluasi</h4>
                <p className="text-sm text-gray-600 mb-2">
                  Setiap algoritma dievaluasi menggunakan berbagai metrik untuk komparasi yang komprehensif:
                </p>
                <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600">
                  <div>• <strong>Accuracy:</strong> Ketepatan prediksi keseluruhan</div>
                  <div>• <strong>Precision:</strong> Ketepatan prediksi positif</div>
                  <div>• <strong>Recall:</strong> Kemampuan mendeteksi kasus positif</div>
                  <div>• <strong>F1-Score:</strong> Harmonic mean dari precision dan recall</div>
                  <div>• <strong>AUC-ROC:</strong> Area under ROC curve</div>
                  <div>• <strong>Confusion Matrix:</strong> Detail prediksi per kelas</div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Hyperparameter Tuning */}
        <section className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => toggleSection('hyperparameter')}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h2 className="text-gray-900">Hyperparameter Tuning - RandomizedSearchCV</h2>
            </div>
            {expandedSection === 'hyperparameter' ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
          </div>
          
          {expandedSection === 'hyperparameter' && (
            <div className="mt-6 space-y-4 text-gray-700">
              <p>
                <strong>RandomizedSearchCV</strong> adalah metode untuk mencari kombinasi hyperparameter terbaik secara efisien 
                dengan melakukan random sampling dari distribusi parameter yang telah ditentukan.
              </p>

              <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded">
                <h4 className="text-gray-900 mb-2">Mengapa RandomizedSearchCV?</h4>
                <p className="text-sm">
                  Berbeda dengan GridSearchCV yang mencoba semua kombinasi (exhaustive search), RandomizedSearchCV 
                  lebih efisien karena hanya mencoba sejumlah kombinasi random, menghemat waktu komputasi 
                  tanpa mengorbankan kualitas hasil secara signifikan.
                </p>
              </div>

              <div className="mt-6">
                <h4 className="text-gray-900 mb-4">Parameter yang Di-tune untuk Setiap Algoritma:</h4>
                
                <div className="space-y-4">
                  {/* Logistic Regression Params */}
                  <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
                    <h5 className="text-gray-900 mb-3 flex items-center gap-2">
                      <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded">LR</span>
                      Logistic Regression Parameters
                    </h5>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <strong className="text-gray-900">C (Regularization):</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [0.001, 0.01, 0.1, 1, 10, 100]</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">Penalty:</strong>
                        <p className="text-gray-600 text-xs mt-1">Options: ['l1', 'l2', 'elasticnet']</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">Solver:</strong>
                        <p className="text-gray-600 text-xs mt-1">Options: ['liblinear', 'saga', 'lbfgs']</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">Max Iterations:</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [100, 200, 500, 1000]</p>
                      </div>
                    </div>
                  </div>

                  {/* Random Forest Params */}
                  <div className="border border-green-200 rounded-lg p-4 bg-green-50">
                    <h5 className="text-gray-900 mb-3 flex items-center gap-2">
                      <span className="px-2 py-1 bg-green-600 text-white text-xs rounded">RF</span>
                      Random Forest Parameters
                    </h5>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <strong className="text-gray-900">n_estimators:</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [50, 100, 200, 300, 500]</p>
                        <p className="text-gray-500 text-xs">Jumlah decision trees</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">max_depth:</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [5, 10, 20, 30, None]</p>
                        <p className="text-gray-500 text-xs">Kedalaman maksimal tree</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">min_samples_split:</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [2, 5, 10, 15]</p>
                        <p className="text-gray-500 text-xs">Min sampel untuk split node</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">min_samples_leaf:</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [1, 2, 4, 8]</p>
                        <p className="text-gray-500 text-xs">Min sampel di leaf node</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">max_features:</strong>
                        <p className="text-gray-600 text-xs mt-1">Options: ['sqrt', 'log2', None]</p>
                        <p className="text-gray-500 text-xs">Fitur untuk best split</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">bootstrap:</strong>
                        <p className="text-gray-600 text-xs mt-1">Options: [True, False]</p>
                        <p className="text-gray-500 text-xs">Bootstrap sampling</p>
                      </div>
                    </div>
                  </div>

                  {/* XGBoost Params */}
                  <div className="border border-purple-200 rounded-lg p-4 bg-purple-50">
                    <h5 className="text-gray-900 mb-3 flex items-center gap-2">
                      <span className="px-2 py-1 bg-purple-600 text-white text-xs rounded">XGB</span>
                      XGBoost Parameters
                    </h5>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <strong className="text-gray-900">n_estimators:</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [50, 100, 200, 300, 500]</p>
                        <p className="text-gray-500 text-xs">Jumlah boosting rounds</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">max_depth:</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [3, 5, 7, 9, 11]</p>
                        <p className="text-gray-500 text-xs">Kedalaman maksimal tree</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">learning_rate:</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [0.01, 0.05, 0.1, 0.2, 0.3]</p>
                        <p className="text-gray-500 text-xs">Step size shrinkage</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">subsample:</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [0.6, 0.7, 0.8, 0.9, 1.0]</p>
                        <p className="text-gray-500 text-xs">Subsample ratio of training</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">colsample_bytree:</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [0.6, 0.7, 0.8, 0.9, 1.0]</p>
                        <p className="text-gray-500 text-xs">Subsample ratio of columns</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">gamma:</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [0, 0.1, 0.2, 0.3, 0.5]</p>
                        <p className="text-gray-500 text-xs">Minimum loss reduction</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">reg_alpha (L1):</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [0, 0.01, 0.1, 1]</p>
                        <p className="text-gray-500 text-xs">L1 regularization</p>
                      </div>
                      <div>
                        <strong className="text-gray-900">reg_lambda (L2):</strong>
                        <p className="text-gray-600 text-xs mt-1">Range: [0, 0.01, 0.1, 1, 10]</p>
                        <p className="text-gray-500 text-xs">L2 regularization</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-600 p-4 rounded mt-6">
                <h4 className="text-gray-900 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Cross-Validation Strategy
                </h4>
                <p className="text-sm text-gray-600">
                  Menggunakan <strong>5-Fold Cross-Validation</strong> untuk memastikan model tidak overfitting dan 
                  dapat digeneralisasi dengan baik. Setiap kombinasi parameter diuji pada 5 fold berbeda untuk 
                  mendapatkan performa yang lebih reliable.
                </p>
              </div>

              <div className="mt-6 grid md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg text-center">
                  <div className="text-2xl mb-2">⚡</div>
                  <div className="text-sm">Efficient Search</div>
                  <div className="text-xs text-gray-600 mt-1">Random sampling saves time</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg text-center">
                  <div className="text-2xl mb-2">🎯</div>
                  <div className="text-sm">Optimal Parameters</div>
                  <div className="text-xs text-gray-600 mt-1">Best combination found</div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg text-center">
                  <div className="text-2xl mb-2">📊</div>
                  <div className="text-sm">Cross-Validated</div>
                  <div className="text-xs text-gray-600 mt-1">Robust evaluation</div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Workflow */}
        <section className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div 
            className="flex items-center justify-between cursor-pointer"
            onClick={() => toggleSection('workflow')}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <h2 className="text-gray-900">Alur Kerja Penelitian (Workflow)</h2>
            </div>
            {expandedSection === 'workflow' ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
          </div>
          
          {expandedSection === 'workflow' && (
            <div className="mt-6">
              <div className="relative">
                {/* Timeline */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-blue-200"></div>
                
                <div className="space-y-8">
                  {/* Step 1 */}
                  <div className="relative flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center z-10">1</div>
                    <div className="flex-1 bg-blue-50 rounded-lg p-4">
                      <h4 className="text-gray-900 mb-2">Data Collection & Preprocessing</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Pengumpulan dataset stroke dari sumber terpercaya</li>
                        <li>• Cleaning data (handling missing values, outliers)</li>
                        <li>• Feature encoding (categorical to numerical)</li>
                        <li>• Feature scaling/normalization</li>
                      </ul>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center z-10">2</div>
                    <div className="flex-1 bg-orange-50 rounded-lg p-4">
                      <h4 className="text-gray-900 mb-2">SMOTE Application</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Analisis distribusi kelas (imbalance detection)</li>
                        <li>• Penerapan SMOTE pada training data</li>
                        <li>• Validasi balanced dataset</li>
                      </ul>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center z-10">3</div>
                    <div className="flex-1 bg-green-50 rounded-lg p-4">
                      <h4 className="text-gray-900 mb-2">Model Training dengan Hyperparameter Tuning</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Training Logistic Regression dengan RandomizedSearchCV</li>
                        <li>• Training Random Forest dengan RandomizedSearchCV</li>
                        <li>• Training XGBoost dengan RandomizedSearchCV</li>
                        <li>• 5-Fold Cross-Validation untuk setiap model</li>
                      </ul>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="relative flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center z-10">4</div>
                    <div className="flex-1 bg-purple-50 rounded-lg p-4">
                      <h4 className="text-gray-900 mb-2">Model Evaluation & Comparison</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Evaluasi menggunakan test dataset</li>
                        <li>• Perhitungan metrik (Accuracy, Precision, Recall, F1, AUC-ROC)</li>
                        <li>• Analisis confusion matrix</li>
                        <li>• Komparasi performa antar algoritma</li>
                      </ul>
                    </div>
                  </div>

                  {/* Step 5 */}
                  <div className="relative flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center z-10">5</div>
                    <div className="flex-1 bg-indigo-50 rounded-lg p-4">
                      <h4 className="text-gray-900 mb-2">Best Model Selection & Deployment</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Pemilihan algoritma terbaik berdasarkan metrik evaluasi</li>
                        <li>• Final model training dengan best parameters</li>
                        <li>• Implementasi model dalam web aplikasi STROKIT</li>
                        <li>• Testing dan validasi sistem prediksi</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Research Info */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-xl p-8 text-white">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-3">Informasi Penelitian</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Judul:</strong> Komparasi Algoritma Machine Learning untuk Klasifikasi Risiko Stroke dengan Penanganan Data Imbalance menggunakan SMOTE dan Hyperparameter Tuning</p>
                <p><strong>Peneliti:</strong> Siti Nurfaizah</p>
                <p><strong>Program Studi:</strong> Teknik Informatika (Semester 7)</p>
                <p><strong>Institusi:</strong> Universitas Nahdlatul Ulama Sunan Giri Bojonegoro</p>
                <p><strong>Tahun:</strong> 2024</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 STROKIT • Tugas Akhir - Teknik Informatika
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Disclaimer: Hasil prediksi tidak menggantikan diagnosis medis profesional
          </p>
        </div>
      </footer>
    </div>
  );
}