import { PredictionData } from '../types';

interface PredictionResultProps {
  prediction: PredictionData;
}

export function PredictionResult({ prediction }: PredictionResultProps) {
  const getRiskColor = () => {
    switch (prediction.risk) {
      case 'high':
        return {
          bg: 'bg-gradient-to-br from-red-50 to-pink-50',
          border: 'border-red-200',
          text: 'text-red-800',
          icon: 'text-red-600',
          label: 'Risiko Tinggi',
          gradient: 'from-red-500 via-pink-500 to-red-600',
          badge: 'bg-red-500'
        };
      case 'medium':
        return {
          bg: 'bg-gradient-to-br from-yellow-50 to-orange-50',
          border: 'border-yellow-200',
          text: 'text-yellow-800',
          icon: 'text-yellow-600',
          label: 'Risiko Sedang',
          gradient: 'from-yellow-500 via-orange-500 to-yellow-600',
          badge: 'bg-yellow-500'
        };
      case 'low':
        return {
          bg: 'bg-gradient-to-br from-green-50 to-emerald-50',
          border: 'border-green-200',
          text: 'text-green-800',
          icon: 'text-green-600',
          label: 'Risiko Rendah',
          gradient: 'from-green-500 via-emerald-500 to-green-600',
          badge: 'bg-green-500'
        };
    }
  };

  const getRiskIcon = () => {
    switch (prediction.risk) {
      case 'high':
        return (
          <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        );
      case 'medium':
        return (
          <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'low':
        return (
          <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
    }
  };

  const colors = getRiskColor();

  return (
    <div className="space-y-6">
      {/* Main Result Card - Eye-Catching */}
      <div className={`${colors.bg} border-2 ${colors.border} rounded-2xl p-8 shadow-xl relative overflow-hidden`}>
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/30 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full -ml-12 -mb-12"></div>
        
        <div className="relative">
          <div className="flex items-start gap-6 mb-6">
            <div className={`${colors.icon} p-4 bg-white/50 rounded-2xl`}>
              {getRiskIcon()}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className={colors.text}>Hasil Prediksi</h2>
                <span className={`${colors.badge} text-white px-3 py-1 rounded-full text-xs`}>
                  AI Powered
                </span>
              </div>
              <p className={`${colors.text} text-4xl mb-2`}>
                {colors.label}
              </p>
              <p className="text-sm text-gray-600">
                Algoritma: {prediction.algorithm} dengan SMOTE & Hyperparameter Tuning
              </p>
            </div>
          </div>

          {/* Probability Bar - Modern */}
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-5">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-gray-700">Probabilitas Risiko Stroke</span>
              <span className={`${colors.text} text-2xl`}>
                {prediction.probability.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
              <div
                className={`h-full bg-gradient-to-r ${colors.gradient} transition-all duration-1000 ease-out rounded-full shadow-lg`}
                style={{ width: `${prediction.probability}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Risk Factors - Modern Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <h3 className="text-gray-900 text-xl">Faktor Risiko Terdeteksi</h3>
        </div>
        <div className="space-y-3">
          {prediction.riskFactors.map((factor, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-100">
              <div className="w-6 h-6 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">!</span>
              </div>
              <span className="text-gray-700">{factor}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations - Modern Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="text-gray-900 text-xl">Rekomendasi untuk Anda</h3>
        </div>
        <div className="space-y-3">
          {prediction.recommendations.map((recommendation, index) => (
            <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
              <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-gray-700">{recommendation}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer - Modern */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-blue-500 rounded-lg flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-blue-900">
              <strong>⚠️ Penting untuk Diketahui:</strong> Hasil prediksi ini adalah estimasi berdasarkan algoritma machine learning 
              dan <strong>tidak menggantikan diagnosis medis profesional</strong>. Untuk pemeriksaan dan penanganan yang tepat, 
              silakan konsultasikan dengan dokter atau tenaga medis yang berkompeten.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
