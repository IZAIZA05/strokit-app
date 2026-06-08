interface HeroProps {
  onStart: () => void;
}

const Hero = ({ onStart }: HeroProps) => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          STROKIT
        </h1>

        <p className="text-lg text-slate-600 mb-8">
          Sistem Prediksi Risiko Stroke Berbasis Machine Learning
        </p>

        <button
          onClick={onStart}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
        >
          Mulai Prediksi
        </button>
      </div>
    </section>
  );
};

export default Hero;
