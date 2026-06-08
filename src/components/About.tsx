export function About() {
  return (
    <div className="space-y-6">
      {/* Welcome Card - Modern Gradient */}
      <div className="bg-gradient-to-br from-red-500 via-pink-500 to-purple-600 rounded-2xl shadow-xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <svg className="w-10 h-10 text-white" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 4L8 10v10c0 10 6 18 16 22 10-4 16-12 16-22V10L24 4z" fill="white" opacity="0.3"/>
              <g transform="translate(0, 2)">
                <path d="M24 38c-1-1-12-9-12-18 0-4.5 3-7 6-7 2 0 4 1 6 3 2-2 4-3 6-3 3 0 6 2.5 6 7 0 9-11 17-12 18z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 22h4l2-4 3 8 3-6 2 2h6" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                <circle cx="35" cy="14" r="5" fill="#10B981" stroke="white" strokeWidth="1.5"/>
                <path d="M33 14l1.5 1.5 3-3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </g>
            </svg>
            <div>
              <h2 className="text-white text-2xl">STROKIT</h2>
              <p className="text-white/90 text-sm">Stroke Risk Intelligence Technology</p>
            </div>
          </div>
          
          <p className="text-white/90 text-sm leading-relaxed">
            Sistem prediksi risiko stroke menggunakan <strong>teknologi AI terbaik</strong> hasil komparasi 
            Logistic Regression, Random Forest, dan XGBoost dengan penanganan data imbalance menggunakan 
            <strong> SMOTE</strong> dan optimasi <strong>RandomizedSearchCV</strong>.
          </p>
        </div>
      </div>

      {/* Metodologi - Modern Cards */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h3 className="text-gray-900 text-xl mb-6 flex items-center gap-2">
          <span className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </span>
          Metodologi Penelitian
        </h3>
        
        <div className="space-y-4">
          <div className="flex gap-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl h-fit">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            </div>
            <div>
              <h4 className="text-gray-900 mb-1">Penanganan Data Imbalance</h4>
              <p className="text-sm text-gray-600">
                Menggunakan teknik <strong>SMOTE</strong> (Synthetic Minority Over-sampling Technique) 
                untuk menyeimbangkan distribusi kelas data stroke.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl h-fit">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </div>
            <div>
              <h4 className="text-gray-900 mb-1">Hyperparameter Tuning</h4>
              <p className="text-sm text-gray-600">
                Optimasi parameter model menggunakan <strong>RandomizedSearchCV</strong> dengan 
                5-Fold Cross-Validation untuk meningkatkan performa prediksi.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-4 bg-gradient-to-r from-pink-50 to-red-50 rounded-xl border border-pink-100">
            <div className="p-3 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl h-fit">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h4 className="text-gray-900 mb-1">Komparasi Algoritma ML</h4>
              <p className="text-sm text-gray-600">
                Membandingkan <strong>Logistic Regression</strong>, <strong>Random Forest</strong>, dan <strong>XGBoost</strong> 
                untuk menentukan model terbaik.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Klik menu "Metodologi" untuk detail lengkap teknis penelitian
          </p>
        </div>
      </div>

      {/* Features - Modern Grid */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h3 className="text-gray-900 text-xl mb-6 flex items-center gap-2">
          <span className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </span>
          10 Parameter Input
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: '👤', text: 'Jenis Kelamin' },
            { icon: '🎂', text: 'Usia' },
            { icon: '💔', text: 'Hipertensi' },
            { icon: '❤️', text: 'Penyakit Jantung' },
            { icon: '💍', text: 'Status Pernikahan' },
            { icon: '💼', text: 'Jenis Pekerjaan' },
            { icon: '🏠', text: 'Tipe Tempat Tinggal' },
            { icon: '🍬', text: 'Kadar Gula Darah' },
            { icon: '⚖️', text: 'BMI' },
            { icon: '🚬', text: 'Status Merokok' }
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-100">
              <span className="text-xl">{item.icon}</span>
              <span className="text-sm text-gray-700">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Cara Penggunaan - Modern Steps */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7 12a5 5 0 019-3 7 7 0 11-6.5 4.73" />
            </svg>
          </div>
          <h3 className="text-gray-900 text-xl">Cara Penggunaan</h3>
        </div>
        <div className="space-y-4">
          {[
            { num: '1', text: 'Isi semua parameter pada form di sebelah kiri' },
            { num: '2', text: 'Klik tombol "Prediksi Risiko Stroke"' },
            { num: '3', text: 'Hasil prediksi akan ditampilkan beserta rekomendasi' }
          ].map((step) => (
            <div key={step.num} className="flex gap-4 items-start">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                {step.num}
              </div>
              <p className="text-gray-700 pt-1">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
