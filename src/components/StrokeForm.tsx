import { useState, useEffect } from 'react';
import { Logo } from "./Logo";
import { ResultModal } from './ResultModal';
import type { FormData } from '../types';

interface StrokeFormProps {
  onClassify: (data: FormData) => void;
  onReset: () => void;
  onMethodology?: () => void;
  onStartCheck?: () => void;
  onLandingPage?: () => void;
  onNavigate?: (page: "landing" | "strokeForm" | "methodology") => void;
}

interface ValidationErrors {
  age?: string;
  avgGlucoseLevel?: string;
  bmi?: string;
}

// ============================================
// KOMPONEN UI MODERN
// ============================================

// Komponen Tooltip
const Tooltip = ({ text }: { text: string }) => (
  <div className="group relative inline-block ml-1.5">
    <span className="cursor-help text-gray-400 hover:text-pink-500 transition-all duration-200">
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
      </svg>
    </span>
    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 p-3 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50 shadow-xl backdrop-blur-sm bg-opacity-95">
      {text}
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-800"></div>
    </div>
  </div>
);

// Komponen Kalkulator BMI
const BMICalculator = ({ onCalculate, onClose }: { onCalculate: (bmi: number) => void; onClose: () => void }) => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [calculatedBMI, setCalculatedBMI] = useState<number | null>(null);

  const calculateBMI = () => {
    if (weight && height) {
      const heightInM = parseFloat(height) / 100;
      const bmi = parseFloat(weight) / (heightInM * heightInM);
      const roundedBMI = parseFloat(bmi.toFixed(1));
      setCalculatedBMI(roundedBMI);
    }
  };

  const getBMIColor = (bmi: number) => {
    if (bmi < 18.5) return 'from-blue-400 to-blue-600';
    if (bmi < 25) return 'from-green-400 to-green-600';
    if (bmi < 30) return 'from-yellow-400 to-yellow-600';
    return 'from-red-400 to-red-600';
  };

  return (
    <div className="mt-2 p-2 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-lg border border-pink-200">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5">
          <div className="p-1 bg-white rounded-lg shadow-sm">
            <svg className="w-3.5 h-3.5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h4 className="font-semibold text-gray-800 text-xs">Kalkulator BMI</h4>
          <span className="text-[10px] bg-white px-1.5 py-0.5 rounded-full text-pink-600 border border-pink-200">Otomatis</span>
        </div>
        
        <button
          type="button"
          onClick={onClose}
          className="text-[10px] text-pink-600 hover:text-pink-700 flex items-center gap-1 px-2 py-1 bg-white rounded-lg border border-pink-200 hover:bg-pink-50 transition-all duration-200 whitespace-nowrap"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-1.5 mb-1.5">
        <div>
          <label className="text-[10px] font-medium text-gray-600 mb-0.5 block">Berat</label>
          <div className="relative">
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Contoh: 65"
              className="w-full px-2 py-1.5 bg-white border border-gray-200 rounded-lg focus:ring-1 focus:ring-pink-500 focus:border-pink-500 transition-all duration-200 text-xs"
            />
            <span className="absolute right-12 top-1/2 transform -translate-y-1/2 text-[10px] text-gray-400">kg</span>
          </div>
        </div>
        <div>
          <label className="text-[10px] font-medium text-gray-600 mb-0.5 block">Tinggi</label>
          <div className="relative">
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="Contoh: 170"
              className="w-full px-2 py-1.5 bg-white border border-gray-200 rounded-lg focus:ring-1 focus:ring-pink-500 focus:border-pink-500 transition-all duration-200 text-xs"
            />
            <span className="absolute right-12 top-1/2 transform -translate-y-1/2 text-[10px] text-gray-400">cm</span>
          </div>
        </div>
      </div>
      
      <button
        type="button"
        onClick={calculateBMI}
        disabled={!weight || !height}
        className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-1.5 rounded-lg font-medium hover:shadow-sm text-xs disabled:opacity-50 disabled:cursor-not-allowed mb-1.5"
      >
        Hitung BMI
      </button>
      
      {calculatedBMI && (
        <div className="p-2 bg-white rounded-lg border border-pink-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${getBMIColor(calculatedBMI)} flex items-center justify-center text-white font-bold shadow-sm text-xs`}>
              {calculatedBMI}
            </div>
            <div>
              <p className="text-[10px] text-gray-500">BMI Anda</p>
              <p className="font-bold text-gray-800 text-xs">{calculatedBMI}</p>
            </div>
          </div>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
            calculatedBMI < 18.5 ? 'bg-blue-100 text-blue-700' :
            calculatedBMI < 25 ? 'bg-green-100 text-green-700' :
            calculatedBMI < 30 ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>
            {calculatedBMI < 18.5 ? 'Kurus' :
             calculatedBMI < 25 ? 'Normal' :
             calculatedBMI < 30 ? 'Gemuk' : 'Obesitas'}
          </span>
          <button
            type="button"
            onClick={() => onCalculate(calculatedBMI)}
            className="text-[10px] bg-pink-100 text-pink-700 px-2 py-0.5 rounded-lg hover:bg-pink-200 transition-all duration-200 font-medium whitespace-nowrap"
          >
            Gunakan
          </button>
        </div>
      )}
    </div>
  );
};

// ============================================
// FUNGSI PROGRESS BAR
// ============================================
const calculateProgressValue = (formData: FormData, dontKnow: any) => {
  const fields = [
    { key: 'gender', weight: 1 },
    { key: 'age', weight: 2 },
    { key: 'everMarried', weight: 1 },
    { key: 'hypertension', weight: 2 },
    { key: 'heartDisease', weight: 2 },
    { key: 'workType', weight: 1 },
    { key: 'residenceType', weight: 1 },
    { key: 'avgGlucoseLevel', weight: 3, skipIf: dontKnow.glucose },
    { key: 'bmi', weight: 3, skipIf: dontKnow.bmi },
    { key: 'smokingStatus', weight: 2 }
  ];
  
  let totalWeight = 0;
  let filledWeight = 0;
  
  fields.forEach(field => {
    totalWeight += field.weight;
    const value = formData[field.key as keyof FormData];
    
    if (field.skipIf) {
      filledWeight += field.weight;
      return;
    }
    
    const isFilled = (() => {
      if (field.key === 'age' || field.key === 'avgGlucoseLevel' || field.key === 'bmi') {
        return value !== undefined && value !== null && value !== 0 && value !== '';
      }
      return value !== undefined && value !== null && value !== '';
    })();
    
    if (isFilled) {
      filledWeight += field.weight;
    }
  });
  
  return Math.round((filledWeight / totalWeight) * 100);
};

// ============================================
// STICKY HEADER
// ============================================
const StickyHeader = ({ formData, dontKnow }: { formData: FormData; dontKnow: any }) => {
  const progress = calculateProgressValue(formData, dontKnow);

  return (
    <div className="sticky top-0 bg-white/95 backdrop-blur-md p-2 rounded-b-lg shadow-sm border-b border-pink-100 mb-1 z-40">
      <div className="text-center relative mb-1">
        <div className="relative">
          <div className="inline-flex items-center gap-1 bg-pink-100 px-2 py-0.5 rounded-full text-pink-700 text-[10px] font-medium mb-0">
            <span className="w-1 h-1 bg-pink-600 rounded-full animate-pulse"></span>
            Klasifikasi Risiko Stroke
          </div>
          <h1 className="text-lg md:text-xl font-bold">
            <span className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              Cek Risiko Stroke
            </span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-[10px] leading-relaxed mt-0">
            Isi form berikut untuk mengetahui apakah Anda termasuk dalam kategori 
            <span className="font-semibold text-pink-600"> berisiko stroke</span> atau 
            <span className="font-semibold text-green-600"> tidak berisiko stroke</span>.
          </p>
        </div>
      </div>

      <div className="border-t border-pink-100 pt-1">
        <div className="flex justify-between items-center mb-0">
          <div className="flex items-center gap-1">
            <div className="w-1 h-1 bg-pink-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-medium text-gray-700">Progress</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              {progress}%
            </span>
            <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-full text-gray-600 flex items-center gap-0.5">
              <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              ±2m
            </span>
          </div>
        </div>
        
        <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden mt-0.5">
          <div 
            className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 transition-all duration-700 relative"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

// ============================================
// STEPPER COMPONENT
// ============================================
const FormStep = ({ 
  step, 
  totalSteps, 
  onNext, 
  onPrev, 
  onSubmit,
  canNext,
  children 
}: { 
  step: number;
  totalSteps: number;
  onNext: () => void;
  onPrev: () => void;
  onSubmit: () => void;
  canNext: boolean;
  children: React.ReactNode;
}) => {
  const isLastStep = step === totalSteps - 1;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mt-0 mb-0">
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-white flex items-center justify-center font-bold shadow-sm text-xs">
            {step + 1}
          </div>
          <div>
            <span className="text-[10px] font-medium text-gray-500">Langkah {step + 1} dari {totalSteps}</span>
            <h2 className="text-sm font-bold text-gray-900">
              {step === 0 && "Jenis Kelamin"}
              {step === 1 && "Usia"}
              {step === 2 && "Status Pernikahan"}
              {step === 3 && "Riwayat Hipertensi"}
              {step === 4 && "Riwayat Penyakit Jantung"}
              {step === 5 && "Pekerjaan"}
              {step === 6 && "Tempat Tinggal"}
              {step === 7 && "Kadar Gula Darah"}
              {step === 8 && "BMI"}
              {step === 9 && "Status Merokok"}
            </h2>
          </div>
        </div>
        
        <div className="flex gap-0.5">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === step 
                  ? 'w-4 bg-pink-600' 
                  : i < step 
                    ? 'w-1 bg-green-500' 
                    : 'w-1 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-pink-100 p-3 h-[160px] overflow-y-auto">
        {children}
      </div>

      <div className="flex gap-2 w-full">
        <button
          type="button"
          onClick={onPrev}
          disabled={step === 0}
          className={`
            w-[90px] py-2 px-2 rounded-lg font-medium transition-all duration-300
            flex items-center justify-center gap-1 text-xs
            ${step === 0 
              ? 'opacity-40 cursor-not-allowed bg-gray-100 text-gray-400' 
              : 'border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 hover:shadow-sm'
            }
          `}
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </button>

        <div className="flex-1"></div>

        {!isLastStep ? (
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            className="w-[90px] bg-gradient-to-r from-pink-500 to-purple-600 text-white py-2 px-2 rounded-lg font-medium hover:shadow-sm text-xs disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1"
          >
            Lanjut
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            onClick={onSubmit}
            disabled={!canNext}
            className="w-[110px] bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 px-2 rounded-lg font-medium hover:shadow-sm text-xs disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1 whitespace-nowrap"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Lihat Hasil
          </button>
        )}
      </div>
    </div>
  );
};

// ============================================
// MAIN COMPONENT
// ============================================
export function StrokeForm({
  onClassify,
  onReset,
  onMethodology,
  onNavigate,
}: StrokeFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    gender: '',
    age: 0,
    hypertension: '',
    heartDisease: '',
    everMarried: '',
    workType: '',
    residenceType: '',
    avgGlucoseLevel: 0,
    bmi: 0,
    smokingStatus: ''
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [dontKnow, setDontKnow] = useState({
    bmi: false,
    glucose: false
  });
  const [showBMICalculator, setShowBMICalculator] = useState(false);
  const [showResumeDialog, setShowResumeDialog] = useState(false);
  const [activeSection, setActiveSection] = useState('strokeForm');
  
  // State untuk modal hasil
  const [showResultModal, setShowResultModal] = useState(false);
  const [apiResult, setApiResult] = useState<any>(null);

  // Load draft dari localStorage
  useEffect(() => {
    const saved = localStorage.getItem('strokeFormDraft');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(parsed);
        setShowResumeDialog(true);
      } catch (e) {
        console.error('Failed to load draft');
      }
    }
  }, []);

  // Auto-save setiap 30 detik
  useEffect(() => {
    const timer = setInterval(() => {
      if (Object.keys(touched).length > 0) {
        localStorage.setItem('strokeFormDraft', JSON.stringify(formData));
      }
    }, 30000);
    
    return () => clearInterval(timer);
  }, [formData, touched]);

  const loadDraft = () => {
    setShowResumeDialog(false);
  };

  const clearDraft = () => {
    localStorage.removeItem('strokeFormDraft');
    setFormData({
      gender: '',
      age: 0,
      hypertension: '',
      heartDisease: '',
      everMarried: '',
      workType: '',
      residenceType: '',
      avgGlucoseLevel: 0,
      bmi: 0,
      smokingStatus: ''
    });
    setShowResumeDialog(false);
  };

  const scrollToSection = (sectionId: string) => {
    if (onNavigate) {
      onNavigate('landing');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleNavigation = (page: "landing" | "strokeForm" | "methodology") => {
    if (onNavigate) {
      onNavigate(page);
      setActiveSection(page);
    }
  };

  const handleMethodologyClick = () => {
    if (onMethodology) {
      onMethodology();
    } else if (onNavigate) {
      onNavigate('methodology');
    }
    setActiveSection('metodologi');
  };

  const validateField = (field: keyof FormData, value: number | string): string | undefined => {
    switch (field) {
      case 'age':
        const age = Number(value);
        if (!value || value === 0) return 'Usia harus diisi';
        if (age < 1) return 'Usia minimal 1 tahun';
        if (age > 120) return 'Usia maksimal 120 tahun';
        if (!Number.isInteger(age)) return 'Usia harus berupa bilangan bulat';
        break;
      case 'avgGlucoseLevel':
        if (dontKnow.glucose) return undefined;
        const glucose = Number(value);
        if (!value || value === 0) return 'Kadar gula harus diisi';
        if (glucose < 50) return 'Kadar gula terlalu rendah (<50 mg/dL)';
        if (glucose > 300) return 'Kadar gula terlalu tinggi (>300 mg/dL)';
        break;
      case 'bmi':
        if (dontKnow.bmi) return undefined;
        const bmi = Number(value);
        if (!value || value === 0) return 'BMI harus diisi';
        if (bmi < 10) return 'BMI terlalu rendah (<10)';
        if (bmi > 60) return 'BMI terlalu tinggi (>60)';
        break;
    }
    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};
    
    if (!dontKnow.bmi) {
      const bmiError = validateField('bmi', formData.bmi);
      if (bmiError) newErrors.bmi = bmiError;
    }
    
    if (!dontKnow.glucose) {
      const glucoseError = validateField('avgGlucoseLevel', formData.avgGlucoseLevel);
      if (glucoseError) newErrors.avgGlucoseLevel = glucoseError;
    }
    
    const ageError = validateField('age', formData.age);
    if (ageError) newErrors.age = ageError;
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof FormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    const error = validateField(field, value);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const canGoNext = () => {
    switch (currentStep) {
      case 0:
        return formData.gender !== '';
      case 1:
        return formData.age !== 0 && !errors.age;
      case 2:
        return formData.everMarried !== '';
      case 3:
        return formData.hypertension !== '';
      case 4:
        return formData.heartDisease !== '';
      case 5:
        return formData.workType !== '';
      case 6:
        return formData.residenceType !== '';
      case 7:
        return dontKnow.glucose || (formData.avgGlucoseLevel !== 0 && !errors.avgGlucoseLevel);
      case 8:
        return dontKnow.bmi || (formData.bmi !== 0 && !errors.bmi);
      case 9:
        return formData.smokingStatus !== '';
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (canGoNext()) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ============================================
  // API URL - BISA DI DEPLOY KE PRODUCTION
  // ============================================
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  // ============================================
  // FUNGSI UTAMA YANG DIPANGGIL SAAT TOMBOL "LIHAT HASIL" DIKLIK
  // ============================================
  const handleFinalSubmit = async () => {
    const newTouched: { [key: string]: boolean } = {};
    
    if (!dontKnow.glucose && formData.avgGlucoseLevel === 0) {
      newTouched.avgGlucoseLevel = true;
    }
    if (!dontKnow.bmi && formData.bmi === 0) {
      newTouched.bmi = true;
    }
    if (formData.age === 0) {
      newTouched.age = true;
    }
    
    setTouched(prev => ({ ...prev, ...newTouched }));
    
    if (!validateForm()) {
      console.log("❌ Form tidak valid");
      return;
    }
    
    localStorage.removeItem('strokeFormDraft');
    
    try {
      console.log("📤 Mengirim data ke API:", formData);
      
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          gender: formData.gender,
          age: formData.age,
          hypertension: formData.hypertension === 'yes' ? 'yes' : 'no',
          heartDisease: formData.heartDisease === 'yes' ? 'yes' : 'no',
          everMarried: formData.everMarried,
          workType: formData.workType,
          residenceType: formData.residenceType,
          avgGlucoseLevel: formData.avgGlucoseLevel,
          bmi: formData.bmi,
          smokingStatus: formData.smokingStatus
        }),
      });
      
      console.log("📥 Response status:", response.status);
      
      const result = await response.json();
      console.log("📥 Hasil dari API:", result);
      
      if (result.success) {
        console.log("✅ Menampilkan modal hasil");
        setApiResult(result);
        setShowResultModal(true);
        onClassify(formData);
      } else {
        alert(`❌ Error: ${result.error}`);
      }
    } catch (error: any) {
      console.error("❌ Error detail:", error);
      console.error("Error message:", error.message);
      alert(`⚠️ Error: ${error.message || 'Gagal terhubung ke server'}\n\nPastikan Flask backend berjalan di:\n${API_URL}`);
    }
  };

  const totalSteps = 10;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-pink-50 flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-sm border-b border-pink-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="cursor-pointer" onClick={() => handleNavigation('landing')}>
              <Logo showText={true} />
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => handleNavigation('landing')}
                className={`text-sm transition-colors ${
                  activeSection === 'landing' 
                    ? 'text-pink-600' 
                    : 'text-gray-600 hover:text-pink-600'
                }`}
              >
                Beranda
              </button>
              <button
                onClick={() => scrollToSection('tentang')}
                className={`text-sm transition-colors ${
                  activeSection === 'tentang' 
                    ? 'text-pink-600' 
                    : 'text-gray-600 hover:text-pink-600'
                }`}
              >
                Tentang
              </button>
              <button
                onClick={() => scrollToSection('faktor-risiko')}
                className={`text-sm transition-colors ${
                  activeSection === 'faktor-risiko' 
                    ? 'text-pink-600' 
                    : 'text-gray-600 hover:text-pink-600'
                }`}
              >
                Faktor Risiko
              </button>
              <button
                onClick={handleMethodologyClick}
                className={`text-sm transition-colors ${
                  activeSection === 'metodologi' 
                    ? 'text-pink-600' 
                    : 'text-gray-600 hover:text-pink-600'
                }`}
              >
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Dialog Resume Draft */}
      {showResumeDialog && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-3">
          <div className="bg-white rounded-xl p-4 max-w-md w-full shadow-xl transform animate-slideUp">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3 shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-center mb-1 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Lanjutkan Pengisian?
            </h3>
            <p className="text-gray-600 text-center text-xs mb-4">
              Kami menemukan data yang belum selesai dari kunjungan sebelumnya.
            </p>
            <div className="flex flex-col sm:flex-row gap-1.5">
              <button onClick={loadDraft} className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-1.5 px-3 rounded-lg font-medium hover:shadow-sm text-xs">
                Lanjutkan
              </button>
              <button onClick={clearDraft} className="flex-1 border border-gray-300 text-gray-700 py-1.5 px-3 rounded-lg font-medium hover:bg-gray-50 text-xs">
                Mulai Baru
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Form Container */}
      <div className="flex-1 flex items-start justify-center">
        <div className="w-full max-w-2xl mx-auto px-2 py-1">
          <StickyHeader formData={formData} dontKnow={dontKnow} />

          <form onSubmit={(e) => e.preventDefault()} className="mt-0">
            <FormStep
              step={currentStep}
              totalSteps={totalSteps}
              onNext={handleNext}
              onPrev={handlePrev}
              onSubmit={handleFinalSubmit}
              canNext={canGoNext()}
            >
              {/* STEP 0: JENIS KELAMIN */}
              {currentStep === 0 && (
                <div className="h-full flex items-center">
                  <div className="grid grid-cols-2 gap-2 w-full">
                    {[
                      { value: 'Male', label: 'Laki-laki', icon: '👨', color: 'blue' },
                      { value: 'Female', label: 'Perempuan', icon: '👩', color: 'pink' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleChange('gender', option.value)}
                        className={`
                          py-3 px-2 rounded-lg border transition-all duration-200
                          flex items-center justify-center gap-1
                          ${formData.gender === option.value 
                            ? `border-${option.color}-500 bg-${option.color}-50 shadow-sm` 
                            : 'border-gray-200 bg-white hover:border-pink-200 hover:bg-pink-50'
                          }
                        `}
                      >
                        <span className="text-base">{option.icon}</span>
                        <span className={`text-xs font-medium ${
                          formData.gender === option.value ? `text-${option.color}-700` : 'text-gray-700'
                        }`}>
                          {option.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 1: USIA */}
              {currentStep === 1 && (
                <div className="h-full flex flex-col justify-center">
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.age || ''}
                      onChange={(e) => handleChange('age', parseInt(e.target.value) || 0)}
                      min="1"
                      max="120"
                      placeholder="Contoh: 45"
                      className={`
                        w-full px-3 py-2 bg-gray-50 border rounded-lg 
                        focus:ring-1 focus:ring-pink-500 focus:border-pink-500 
                        transition-all duration-200 text-base text-center
                        ${errors.age && touched.age ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'}
                      `}
                    />
                    <span className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium text-xs">
                      tahun
                    </span>
                  </div>
                  {errors.age && touched.age && (
                    <div className="flex items-center gap-1 text-red-600 text-[10px] mt-1 p-1.5 bg-red-50 rounded-lg border border-red-200">
                      <span className="text-xs">⚠️</span>
                      {errors.age}
                    </div>
                  )}
                </div>
              )}

              {/* STEP 2: STATUS PERNIKAHAN */}
              {currentStep === 2 && (
                <div className="h-full flex items-center">
                  <select
                    value={formData.everMarried}
                    onChange={(e) => handleChange('everMarried', e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-pink-500 focus:border-pink-500 transition-all duration-200 appearance-none text-xs"
                  >
                    <option value="" disabled>Pilih status pernikahan</option>
                    <optgroup label="Status Pernikahan">
                      <option value="Married">Menikah</option>
                      <option value="Single">Belum Menikah</option>
                      <option value="Divorced">Cerai Hidup</option>
                      <option value="Widowed">Cerai Mati</option>
                    </optgroup>
                  </select>
                </div>
              )}

              {/* STEP 3: HIPERTENSI */}
              {currentStep === 3 && (
                <div className="h-full flex items-center">
                  <div className="grid grid-cols-2 gap-2 w-full">
                    {[
                      { value: 'no', label: 'Tidak', color: 'green' },
                      { value: 'yes', label: 'Ya', color: 'red' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleChange('hypertension', option.value)}
                        className={`
                          py-3 px-2 rounded-lg border transition-all duration-200
                          ${formData.hypertension === option.value 
                            ? `border-${option.color}-500 bg-${option.color}-50 shadow-sm` 
                            : 'border-gray-200 bg-white hover:border-pink-200 hover:bg-pink-50'
                          }
                        `}
                      >
                        <span className={`text-sm font-bold ${
                          formData.hypertension === option.value ? `text-${option.color}-700` : 'text-gray-700'
                        }`}>
                          {option.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4: PENYAKIT JANTUNG */}
              {currentStep === 4 && (
                <div className="h-full flex items-center">
                  <div className="grid grid-cols-2 gap-2 w-full">
                    {[
                      { value: 'no', label: 'Tidak', color: 'green' },
                      { value: 'yes', label: 'Ya', color: 'red' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleChange('heartDisease', option.value)}
                        className={`
                          py-3 px-2 rounded-lg border transition-all duration-200
                          ${formData.heartDisease === option.value 
                            ? `border-${option.color}-500 bg-${option.color}-50 shadow-sm` 
                            : 'border-gray-200 bg-white hover:border-pink-200 hover:bg-pink-50'
                          }
                        `}
                      >
                        <span className={`text-sm font-bold ${
                          formData.heartDisease === option.value ? `text-${option.color}-700` : 'text-gray-700'
                        }`}>
                          {option.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 5: PEKERJAAN */}
              {currentStep === 5 && (
                <div className="h-full flex items-center">
                  <select
                    value={formData.workType}
                    onChange={(e) => handleChange('workType', e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-pink-500 focus:border-pink-500 transition-all duration-200 appearance-none text-xs"
                  >
                    <option value="" disabled>Pilih jenis pekerjaan</option>
                    <optgroup label="👩‍💼 Pekerjaan Aktif">
                      <option value="Private">Karyawan Swasta</option>
                      <option value="Self-employed">Wiraswasta</option>
                      <option value="Govt_job">PNS / TNI / POLRI / BUMN</option>
                      <option value="Teacher">Pengajar / Guru / Dosen</option>
                      <option value="Freelance">Freelance</option>
                      <option value="Labor">Buruh</option>
                    </optgroup>
                    <optgroup label="🏠 Tidak Bekerja / Pensiun">
                      <option value="Housewife">Ibu Rumah Tangga</option>
                      <option value="Retired">Pensiunan</option>
                      <option value="Student">Pelajar / Mahasiswa</option>
                      <option value="Never_worked">Tidak Bekerja</option>
                    </optgroup>
                  </select>
                </div>
              )}

              {/* STEP 6: TEMPAT TINGGAL */}
              {currentStep === 6 && (
                <div className="h-full flex items-center">
                  <div className="grid grid-cols-2 gap-2 w-full">
                    {[
                      { value: 'Urban', label: 'Perkotaan' },
                      { value: 'Rural', label: 'Pedesaan' }
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => handleChange('residenceType', item.value)}
                        className={`
                          py-3 px-2 rounded-lg border transition-all duration-200
                          ${formData.residenceType === item.value 
                            ? 'border-pink-500 bg-pink-50 shadow-sm' 
                            : 'border-gray-200 bg-white hover:border-pink-200 hover:bg-pink-50'
                          }
                        `}
                      >
                        <span className={`text-sm font-medium ${
                          formData.residenceType === item.value ? 'text-pink-700' : 'text-gray-700'
                        }`}>
                          {item.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 7: GULA DARAH */}
              {currentStep === 7 && (
                <div className="h-full flex flex-col justify-center space-y-2">
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.avgGlucoseLevel || ''}
                      onChange={(e) => {
                        handleChange('avgGlucoseLevel', parseFloat(e.target.value) || 0);
                        if (errors.avgGlucoseLevel) {
                          setErrors(prev => ({ ...prev, avgGlucoseLevel: undefined }));
                        }
                      }}
                      min="50"
                      max="300"
                      step="0.1"
                      placeholder="Contoh: 110.5"
                      disabled={dontKnow.glucose}
                      className={`
                        w-full px-3 py-2 bg-gray-50 border rounded-lg 
                        focus:ring-1 focus:ring-pink-500 focus:border-pink-500 
                        transition-all duration-200 text-sm text-center
                        ${errors.avgGlucoseLevel && touched.avgGlucoseLevel ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'}
                        ${dontKnow.glucose ? 'bg-gray-100 opacity-60' : ''}
                      `}
                    />
                    <span className="absolute right-12 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium text-[10px]">
                      mg/dL
                    </span>
                  </div>
                  
                  {errors.avgGlucoseLevel && touched.avgGlucoseLevel && (
                    <div className="flex items-center gap-1 text-red-600 text-[10px] p-1.5 bg-red-50 rounded-lg border border-red-200">
                      <span className="text-xs">⚠️</span>
                      {errors.avgGlucoseLevel}
                    </div>
                  )}

                  <label className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer hover:bg-pink-50 transition-all">
                    <input
                      type="checkbox"
                      checked={dontKnow.glucose}
                      onChange={(e) => {
                        setDontKnow(prev => ({ ...prev, glucose: e.target.checked }));
                        if (e.target.checked) {
                          setFormData(prev => ({ ...prev, avgGlucoseLevel: 0 }));
                          setErrors(prev => ({ ...prev, avgGlucoseLevel: undefined }));
                        }
                      }}
                      className="w-3.5 h-3.5 text-pink-600 rounded border-gray-300 focus:ring-pink-500"
                    />
                    <span className="text-[10px] text-gray-700 flex-1">
                      Saya tidak tahu / Tidak pernah cek gula darah
                    </span>
                  </label>
                </div>
              )}

              {/* STEP 8: BMI */}
              {currentStep === 8 && (
                <div className="h-full flex flex-col justify-center space-y-2">
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.bmi || ''}
                      onChange={(e) => {
                        handleChange('bmi', parseFloat(e.target.value) || 0);
                        if (errors.bmi) {
                          setErrors(prev => ({ ...prev, bmi: undefined }));
                        }
                      }}
                      min="10"
                      max="60"
                      step="0.1"
                      placeholder="Contoh: 22.5"
                      disabled={dontKnow.bmi}
                      className={`
                        w-full px-3 py-2 bg-gray-50 border rounded-lg 
                        focus:ring-1 focus:ring-pink-500 focus:border-pink-500 
                        transition-all duration-200 text-sm text-center
                        ${errors.bmi && touched.bmi ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300'}
                        ${dontKnow.bmi ? 'bg-gray-100 opacity-60' : ''}
                      `}
                    />
                  </div>
                  
                  {errors.bmi && touched.bmi && (
                    <div className="flex items-center gap-1 text-red-600 text-[10px] p-1.5 bg-red-50 rounded-lg border border-red-200">
                      <span className="text-xs">⚠️</span>
                      {errors.bmi}
                    </div>
                  )}

                  {!showBMICalculator && (
                    <button
                      type="button"
                      onClick={() => setShowBMICalculator(true)}
                      className="w-full text-pink-600 hover:text-pink-700 flex items-center justify-center gap-1 text-[10px] font-medium py-1.5 px-2 bg-pink-50 hover:bg-pink-100 rounded-lg border border-pink-200 transition-all duration-200 whitespace-nowrap"
                    >
                      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <span>Hitung BMI saya</span>
                    </button>
                  )}

                  {showBMICalculator && (
                    <BMICalculator 
                      onCalculate={(bmi) => {
                        handleChange('bmi', bmi);
                        setShowBMICalculator(false);
                      }} 
                      onClose={() => setShowBMICalculator(false)}
                    />
                  )}

                  <label className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer hover:bg-pink-50 transition-all">
                    <input
                      type="checkbox"
                      checked={dontKnow.bmi}
                      onChange={(e) => {
                        setDontKnow(prev => ({ ...prev, bmi: e.target.checked }));
                        if (e.target.checked) {
                          setFormData(prev => ({ ...prev, bmi: 0 }));
                          setErrors(prev => ({ ...prev, bmi: undefined }));
                        }
                      }}
                      className="w-3.5 h-3.5 text-pink-600 rounded border-gray-300 focus:ring-pink-500"
                    />
                    <span className="text-[10px] text-gray-700 flex-1">
                      Saya tidak tahu BMI saya / Belum pernah mengukur
                    </span>
                  </label>
                </div>
              )}

              {/* STEP 9: STATUS MEROKOK */}
              {currentStep === 9 && (
                <div className="h-full flex items-center">
                  <select
                    value={formData.smokingStatus}
                    onChange={(e) => handleChange('smokingStatus', e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-pink-500 focus:border-pink-500 transition-all duration-200 appearance-none text-xs"
                  >
                    <option value="" disabled>Pilih status merokok</option>
                    <optgroup label="Riwayat Merokok">
                      <option value="never smoked">Tidak Pernah Merokok</option>
                      <option value="formerly smoked">Pernah, sudah berhenti</option>
                      <option value="smokes">Masih Merokok Aktif</option>
                      <option value="social smoker">Kadang-kadang (Sosial)</option>
                      <option value="vape">Vape / Pod</option>
                    </optgroup>
                    <optgroup label="Lainnya">
                      <option value="Unknown">Tidak ingin menjawab</option>
                    </optgroup>
                  </select>
                </div>
              )}
            </FormStep>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white/50 backdrop-blur-sm py-1">
        <div className="max-w-7xl mx-auto px-3 text-center">
          <p className="text-[8px] text-gray-400">
            © 2026 Stroke Risk Classification. Alat bantu deteksi dini, bukan pengganti diagnosis medis.
          </p>
        </div>
      </footer>

      {/* Modal Hasil Prediksi */}
      <ResultModal
        isOpen={showResultModal}
        onClose={() => setShowResultModal(false)}
        result={apiResult}
        formData={formData}
      />

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}