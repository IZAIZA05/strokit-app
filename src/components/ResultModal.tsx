// src/components/ResultModal.tsx
import { useEffect, useState } from 'react';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: {
    success: boolean;
    prediction: number;
    risk_percentage: number;
    status: string;
    threshold: number;
    message: string;
  } | null;
  formData: any;
}

export function ResultModal({ isOpen, onClose, result, formData }: ResultModalProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Scroll lock saat modal terbuka
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      saveToDatabase();
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !result) return null;

  const riskPercent = result.risk_percentage;
  const isHighRisk = result.prediction === 1;

  const riskColor = isHighRisk ? 'from-red-600 to-red-500' : 'from-green-500 to-emerald-500';
  const riskBgColor = isHighRisk ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200';
  const riskTextColor = isHighRisk ? 'text-red-600' : 'text-green-600';

  // ============================================
  // ANALISIS FAKTOR RISIKO
  // ============================================
  
  const analyzeField = (field: string, value: any): { status: 'good' | 'warning' | 'danger'; message: string } => {
    switch (field) {
      case 'age':
        if (value < 50) return { status: 'good', message: `Usia ${value} tahun masih dalam kategori aman` };
        if (value <= 65) return { status: 'warning', message: `Usia ${value} tahun mulai memasuki kelompok risiko` };
        return { status: 'danger', message: `Usia ${value} tahun termasuk kelompok risiko tinggi stroke` };
      
      case 'avgGlucoseLevel':
        if (!value || value === 0) return { status: 'good', message: 'Data tidak diisi' };
        if (value < 100) return { status: 'good', message: `Gula darah ${value} mg/dL (normal)` };
        if (value <= 125) return { status: 'warning', message: `Gula darah ${value} mg/dL (pra-diabetes), perlu waspada` };
        return { status: 'danger', message: `Gula darah ${value} mg/dL (tinggi), faktor risiko kuat stroke` };
      
      case 'bmi':
        if (!value || value === 0) return { status: 'good', message: 'Data tidak diisi' };
        if (value >= 18.5 && value <= 24.9) return { status: 'good', message: `BMI ${value} (ideal), berat badan sehat` };
        if (value >= 25 && value <= 29.9) return { status: 'warning', message: `BMI ${value} (kelebihan berat badan), tingkatkan aktivitas fisik` };
        return { status: 'danger', message: `BMI ${value} (obesitas), segera konsultasi gizi` };
      
      case 'hypertension':
        return value === 'yes' 
          ? { status: 'danger', message: 'Hipertensi adalah faktor risiko utama stroke' }
          : { status: 'good', message: 'Tekanan darah normal, pertahankan' };
      
      case 'heartDisease':
        return value === 'yes'
          ? { status: 'danger', message: 'Penyakit jantung meningkatkan risiko stroke' }
          : { status: 'good', message: 'Tidak ada riwayat penyakit jantung' };
      
      case 'smokingStatus':
        if (value === 'never smoked') return { status: 'good', message: 'Tidak merokok, kebiasaan baik' };
        if (value === 'formerly smoked') return { status: 'warning', message: 'Sudah berhenti merokok, pertahankan' };
        return { status: 'danger', message: 'Merokok merusak pembuluh darah' };
      
      default:
        return { status: 'good', message: 'Dalam kategori normal' };
    }
  };

  const riskFactors: { field: string; label: string; value: any; analysis: { status: string; message: string } }[] = [];
  const allGoodFactors: { field: string; label: string; value: any; analysis: { status: string; message: string } }[] = [];

  // ============================================
  // KUMPULKAN SEMUA DATA USER
  // ============================================
  
  if (formData.age !== undefined && formData.age !== 0) {
    const analysis = analyzeField('age', formData.age);
    allGoodFactors.push({ field: 'age', label: 'Usia', value: formData.age, analysis: { status: analysis.status, message: analysis.message } });
  }

  if (formData.avgGlucoseLevel && formData.avgGlucoseLevel > 0) {
    const analysis = analyzeField('avgGlucoseLevel', formData.avgGlucoseLevel);
    allGoodFactors.push({ field: 'avgGlucoseLevel', label: 'Gula Darah', value: formData.avgGlucoseLevel, analysis: { status: analysis.status, message: analysis.message } });
  }

  if (formData.bmi && formData.bmi > 0) {
    const analysis = analyzeField('bmi', formData.bmi);
    allGoodFactors.push({ field: 'bmi', label: 'BMI', value: formData.bmi, analysis: { status: analysis.status, message: analysis.message } });
  }

  if (formData.hypertension) {
    const analysis = analyzeField('hypertension', formData.hypertension);
    if (analysis.status === 'danger') {
      riskFactors.push({ field: 'hypertension', label: 'Hipertensi', value: formData.hypertension, analysis });
    } else {
      allGoodFactors.push({ field: 'hypertension', label: 'Hipertensi', value: formData.hypertension, analysis });
    }
  }

  if (formData.heartDisease) {
    const analysis = analyzeField('heartDisease', formData.heartDisease);
    if (analysis.status === 'danger') {
      riskFactors.push({ field: 'heartDisease', label: 'Penyakit Jantung', value: formData.heartDisease, analysis });
    } else {
      allGoodFactors.push({ field: 'heartDisease', label: 'Penyakit Jantung', value: formData.heartDisease, analysis });
    }
  }

  if (formData.smokingStatus && formData.smokingStatus !== '') {
    const analysis = analyzeField('smokingStatus', formData.smokingStatus);
    if (analysis.status === 'danger') {
      riskFactors.push({ field: 'smokingStatus', label: 'Status Merokok', value: formData.smokingStatus, analysis });
    } else {
      allGoodFactors.push({ field: 'smokingStatus', label: 'Status Merokok', value: formData.smokingStatus, analysis });
    }
  }

  // Pekerjaan (dengan opsi Teacher)
  if (formData.workType && formData.workType !== '') {
    allGoodFactors.push({ 
      field: 'workType', 
      label: 'Pekerjaan', 
      value: formData.workType,
      analysis: { status: 'good', message: getWorkTypeMessage(formData.workType) }
    });
  }

  if (formData.everMarried && formData.everMarried !== '') {
    allGoodFactors.push({ 
      field: 'everMarried', 
      label: 'Status Pernikahan', 
      value: formData.everMarried,
      analysis: { status: 'good', message: getMaritalStatusMessage(formData.everMarried) }
    });
  }

  if (formData.residenceType && formData.residenceType !== '') {
    allGoodFactors.push({ 
      field: 'residenceType', 
      label: 'Tempat Tinggal', 
      value: formData.residenceType,
      analysis: { status: 'good', message: getResidenceMessage(formData.residenceType) }
    });
  }

  if (formData.gender && formData.gender !== '') {
    allGoodFactors.push({ 
      field: 'gender', 
      label: 'Jenis Kelamin', 
      value: formData.gender,
      analysis: { status: 'good', message: formData.gender === 'Male' ? 'Laki-laki' : 'Perempuan' }
    });
  }

  // ============================================
  // FUNGSI PESAN BERDASARKAN PEKERJAAN
  // ============================================
  
  function getWorkTypeMessage(workType: string): string {
    const messages: Record<string, string> = {
      'Private': 'Pekerja swasta, perhatikan manajemen stres',
      'Self-employed': 'Wiraswasta, atur waktu istirahat dengan baik',
      'Govt_job': 'PNS/BUMN, tetap jaga pola hidup sehat',
      'Teacher': 'Tenaga pendidik, perhatikan jam istirahat dan kelola stres mengajar',
      'Housewife': 'Ibu rumah tangga, sempatkan olahraga ringan',
      'Retired': 'Pensiunan, manfaatkan waktu untuk hidup sehat',
      'Student': 'Pelajar/mahasiswa, bangun kebiasaan sehat sejak dini',
      'Never_worked': 'Tidak bekerja, tetap aktif bergerak setiap hari',
      'Freelance': 'Freelance, perhatikan jadwal tidur yang teratur',
      'Labor': 'Pekerja fisik, tetap jaga asupan gizi seimbang'
    };
    return messages[workType] || 'Aktivitas pekerjaan dalam kategori normal';
  }

  function getMaritalStatusMessage(status: string): string {
    const messages: Record<string, string> = {
      'Married': 'Menikah, dukungan keluarga baik untuk kesehatan',
      'Single': 'Belum menikah, bangun kebiasaan sehat mandiri',
      'Divorced': 'Jaga kesehatan mental dan fisik dengan baik',
      'Widowed': 'Semoga sehat selalu, perhatikan asupan gizi'
    };
    return messages[status] || 'Status pernikahan dalam kategori normal';
  }

  function getResidenceMessage(type: string): string {
    if (type === 'Urban') return 'Tinggal di perkotaan, perhatikan polusi udara dan stres';
    return 'Tinggal di pedesaan, udara lebih segar dan bersih';
  }

  // ============================================
  // REKOMENDASI
  // ============================================
  
  const getRecommendations = () => {
    const recommendations: string[] = [];
    
    if (riskFactors.length > 0) {
      recommendations.push('• Kunci utama: KONSISTEN dalam menjalani pola hidup sehat setiap hari');
    }
    
    riskFactors.forEach(factor => {
      switch (factor.field) {
        case 'age':
          recommendations.push('• Rutin cek kesehatan minimal 1 tahun sekali');
          break;
        case 'avgGlucoseLevel':
          recommendations.push('• Kurangi konsumsi gula, perbanyak sayur dan buah');
          recommendations.push('• Cek gula darah secara rutin setiap 3 bulan');
          break;
        case 'bmi':
          recommendations.push('• Targetkan penurunan berat badan 5-10% dalam 6 bulan');
          recommendations.push('• Olahraga rutin minimal 30 menit setiap hari');
          break;
        case 'hypertension':
          recommendations.push('• Batasi konsumsi garam (kurang dari 1 sendok teh per hari)');
          recommendations.push('• Rutin minum obat hipertensi jika diresepkan dokter');
          break;
        case 'heartDisease':
          recommendations.push('• Kontrol rutin ke dokter jantung setiap 3-6 bulan');
          recommendations.push('• Hindari aktivitas berat tanpa pengawasan dokter');
          break;
        case 'smokingStatus':
          recommendations.push('• Ikuti program berhenti merokok dengan konseling');
          recommendations.push('• Hindari paparan asap rokok dari lingkungan');
          break;
      }
    });

    if (isHighRisk) {
      recommendations.push('• Segera konsultasikan hasil ini ke dokter umum atau dokter saraf');
      recommendations.push('• Lakukan pemeriksaan lanjutan: EKG, USG karotis, dan profil lipid');
    } else {
      recommendations.push('• Pertahankan dan KONSISTEN dengan gaya hidup sehat yang sudah baik');
      recommendations.push('• Lakukan cek kesehatan rutin minimal 1 tahun sekali');
    }

    if (recommendations.length === 0) {
      recommendations.push('• KONSISTEN menjaga pola makan sehat dan aktivitas fisik teratur');
      recommendations.push('• Lakukan cek kesehatan rutin untuk deteksi dini');
    }

    return [...new Set(recommendations)];
  };

  // ============================================
  // INSIGHT SINGKAT
  // ============================================
  
  const getInsight = () => {
    if (isHighRisk) {
      return '🌅 Kesehatan hari ini menentukan kebahagiaan Anda di masa depan. Mulai dari hal kecil, konsistenlah.';
    }
    return '🌟 Kesehatan adalah investasi terbaik. Jaga hari ini agar esok tetap bisa tersenyum bersama keluarga.';
  };

  // ============================================
  // SIMPAN KE DATABASE
  // ============================================
  
  const saveToDatabase = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const response = await fetch('http://localhost:5000/save_history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_data: formData,
          result: result,
          timestamp: new Date().toISOString()
        }),
      }).catch(() => ({ ok: false }));
      
      if (response.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2000);
      }
    } catch (error) {
      console.error('Error saving to database:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        
        {/* HEADER */}
        <div className={`sticky top-0 z-10 bg-gradient-to-r ${riskColor} px-6 py-4 text-white`}>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold">Hasil Klasifikasi Stroke</h2>
              <p className="text-white/70 text-[11px] mt-0.5">
                {new Date().toLocaleString('id-ID', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-2 rounded-full hover:bg-white/20"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          
          {/* Status Card */}
          <div className={`p-4 rounded-xl ${riskBgColor} border text-center`}>
            <p className="text-sm text-gray-600 mb-1">Status Risiko Stroke</p>
            <p className={`text-2xl font-bold ${riskTextColor}`}>{result.status}</p>
            <div className="mt-3">
              <div className="flex justify-between items-center mb-1 text-sm">
                <span className="text-gray-600">Tingkat Risiko</span>
                <span className={`font-bold ${riskTextColor}`}>{riskPercent}%</span>
              </div>
              <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r ${riskColor}`} style={{ width: `${Math.min(riskPercent, 100)}%` }} />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                ℹ️ Ambang batas risiko {result.threshold * 100}% — di atas nilai ini dianggap berisiko
              </p>
            </div>
          </div>

          {/* Faktor yang Perlu Diperhatikan */}
          {riskFactors.length > 0 && (
            <div className="bg-red-50 rounded-xl p-4 border border-red-200">
              <div className="flex items-center gap-2 mb-3"><span className="text-lg">🔍</span><h3 className="font-semibold text-red-800">Perhatikan Ini</h3></div>
              <div className="space-y-2">
                {riskFactors.map((factor, idx) => (
                  <div key={idx} className="flex justify-between items-start text-sm border-b border-red-100 pb-2">
                    <span className="font-medium text-red-700 w-28">{factor.label}</span>
                    <span className="text-gray-700 flex-1 ml-2">{factor.analysis.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Yang Sudah Baik */}
          <div className="bg-green-50 rounded-xl p-4 border border-green-200">
            <h3 className="font-semibold text-green-800 mb-3">Yang Sudah Baik</h3>
            <div className="space-y-2">
              {allGoodFactors.map((factor, idx) => (
                <div key={idx} className="flex justify-between items-start text-sm border-b border-green-100 pb-2">
                  <span className="font-medium text-green-700 w-32">{factor.label}</span>
                  <span className="text-gray-700 flex-1 ml-2">{factor.analysis.message}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Rekomendasi */}
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center gap-2 mb-3"><span className="text-lg">💡</span><h3 className="font-semibold text-blue-800">Rekomendasi</h3></div>
            <ul className="space-y-1.5 text-sm text-blue-900">
              {getRecommendations().map((rec, idx) => <li key={idx}>{rec}</li>)}
            </ul>
          </div>

          {/* Insight */}
          <div className={`rounded-xl p-3 text-center ${isHighRisk ? 'bg-amber-50 border border-amber-200' : 'bg-indigo-50 border border-indigo-200'}`}>
            <p className={`text-[11px] font-medium leading-relaxed ${isHighRisk ? 'text-amber-800' : 'text-indigo-800'}`}>
              {getInsight()}
            </p>
          </div>

          {/* Disclaimer */}
          <div className="bg-red-50 rounded-lg p-2 border border-red-200">
            <p className="text-[8px] text-red-600 text-center leading-relaxed">
              ⚠️ PERHATIAN: Alat ini hanya untuk deteksi dini dan edukasi. Bukan pengganti diagnosis medis profesional. Segera konsultasikan dengan dokter.
            </p>
            {saveSuccess && <p className="text-center text-green-600 text-[10px] mt-1">✓ Data tersimpan di database</p>}
          </div>
        </div>
      </div>
    </div>
  );
}