interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = "w-10 h-10", showText = true }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      {/* Modern STROKIT Logo - Pulse Heart with Shield Protection */}
      <div className="relative">
        {/* Gradient Background Circle */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-pink-500 to-purple-600 rounded-2xl blur-sm opacity-75"></div>
        
        {/* Main Logo Container */}
        <div className="relative bg-gradient-to-br from-red-500 via-pink-500 to-purple-600 rounded-2xl p-2.5 shadow-lg transform transition-transform hover:scale-105">
          <svg 
            className={className}
            viewBox="0 0 48 48" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Shield Background */}
            <path 
              d="M24 4L8 10v10c0 10 6 18 16 22 10-4 16-12 16-22V10L24 4z" 
              fill="white"
              opacity="0.25"
            />
            
            {/* Heart with Pulse Line */}
            <g transform="translate(0, 2)">
              {/* Heart Shape */}
              <path 
                d="M24 38c-1-1-12-9-12-18 0-4.5 3-7 6-7 2 0 4 1 6 3 2-2 4-3 6-3 3 0 6 2.5 6 7 0 9-11 17-12 18z" 
                fill="white"
                stroke="white" 
                strokeWidth="1.5"
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              
              {/* Pulse/ECG Line inside heart */}
              <path 
                d="M14 22h4l2-4 3 8 3-6 2 2h6" 
                stroke="#EF4444"
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                fill="none"
              />
              
              {/* Small checkmark for "checked/safe" */}
              <circle cx="35" cy="14" r="5" fill="#10B981" stroke="white" strokeWidth="1.5"/>
              <path 
                d="M33 14l1.5 1.5 3-3" 
                stroke="white" 
                strokeWidth="1.8" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          </svg>
        </div>
      </div>
      
      {showText && (
        <div>
          <div className="flex items-center gap-2">
            <h1 className="bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              STROKIT
            </h1>
            <span className="px-2 py-0.5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full">AI</span>
          </div>
          <p className="text-gray-600 text-sm mt-1">
            Stroke Risk Intelligence Technology
          </p>
        </div>
      )}
    </div>
  );
}