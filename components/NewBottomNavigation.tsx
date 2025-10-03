import React from 'react';
import svgPaths from "../imports/svg-v2fhjk8f0u";
import ScrollbarLineInstance from "../imports/ScrollbarLineInstance";

function CirclesThree() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="CirclesThree">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_34_90)" id="CirclesThree">
          <g id="Vector"></g>
          <path d={svgPaths.p1c037b00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p1f2d300} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p9bd0b00} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_34_90">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Check() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Check">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_37_3074)" id="Check">
          <g id="Vector"></g>
          <path d="M20.25 6.75L9 18L3.75 12.75" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_37_3074">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

interface Frame3Props {
  isOverviewOpen: boolean;
  onToggleOverview: () => void;
  spiralColor: string;
  spiralColorHover: string;
}

function Frame3({ isOverviewOpen, onToggleOverview, spiralColor, spiralColorHover }: Frame3Props) {
  return (
    <button
      onClick={onToggleOverview}
      className="box-border content-stretch flex gap-[4px] items-center justify-center p-[8px] relative rounded-[16px] shrink-0 size-[40px] transition-colors"
      style={{
        backgroundColor: spiralColor
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = spiralColorHover;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = spiralColor;
      }}
    >
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      {isOverviewOpen ? <Check /> : <CirclesThree />}
    </button>
  );
}

interface Frame136Props {
  isOverviewOpen: boolean;
  onToggleOverview: () => void;
  spiralColor: string;
  spiralColorHover: string;
}

function Frame136({ isOverviewOpen, onToggleOverview, spiralColor, spiralColorHover }: Frame136Props) {
  return (
    <div className="box-border content-stretch flex gap-[4px] items-center p-[6px] relative rounded-[20px] shrink-0">
      <Frame3 isOverviewOpen={isOverviewOpen} onToggleOverview={onToggleOverview} spiralColor={spiralColor} spiralColorHover={spiralColorHover} />
    </div>
  );
}



function Plus() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Plus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_32_565)" id="Plus">
          <g id="Vector"></g>
          <path d="M3.125 10H16.875" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M10 3.125V16.875" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
        <defs>
          <clipPath id="clip0_32_565">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame14() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-start min-h-px min-w-px relative shrink-0">
      <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] opacity-75 relative shrink-0 text-[#d6dbdb] text-[16px] text-nowrap whitespace-pre">Add your gem...</p>
    </div>
  );
}

function Frame116() {
  return (
    <div className="basis-0 content-stretch flex gap-[12px] grow items-center min-h-px min-w-px relative shrink-0">
      <Plus />
      <div className="flex h-[20px] items-center justify-center relative shrink-0 w-[0px]">
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[20px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 1">
                <line id="Line 4" opacity="0.15" stroke="var(--stroke-0, white)" x2="20" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame14 />
    </div>
  );
}

function Microphone() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Microphone">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_32_549)" id="Microphone">
          <g id="Vector"></g>
          <path d={svgPaths.p14f01730} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M10 15.625V18.75" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d={svgPaths.p1c691a00} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
        <defs>
          <clipPath id="clip0_32_549">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Waveform() {
  return (
    <div className="relative size-[16px]" data-name="Waveform">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_32_555)" id="Waveform">
          <g id="Vector"></g>
          <path d="M3 6V10" id="Vector_2" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M5.5 2V14" id="Vector_3" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M8 4V12" id="Vector_4" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M10.5 6V10" id="Vector_5" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d="M13 5V11" id="Vector_6" stroke="var(--stroke-0, #010101)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
        <defs>
          <clipPath id="clip0_32_555">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame38() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[12px] items-center justify-center overflow-clip p-[16px] relative rounded-[20px] size-[32px]">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Waveform />
        </div>
      </div>
    </div>
  );
}

function Frame145() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Microphone />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Frame38 />
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="basis-0 bg-[rgba(7,8,8,0.45)] backdrop-blur-md grow h-[52px] min-h-px min-w-px relative rounded-[36px] shrink-0">
      <div className="flex flex-row items-center justify-center overflow-clip size-full">
        <div className="box-border content-stretch flex gap-[24px] h-[52px] items-center justify-center pl-[16px] pr-[10px] py-[16px] relative w-full">
          <Frame116 />
          <Frame145 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0.5px] border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

interface Frame119Props {
  isOverviewOpen: boolean;
  onToggleOverview: () => void;
  spiralColor: string;
  spiralColorHover: string;
}

function Frame119({ isOverviewOpen, onToggleOverview, spiralColor, spiralColorHover }: Frame119Props) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <Frame136 isOverviewOpen={isOverviewOpen} onToggleOverview={onToggleOverview} spiralColor={spiralColor} spiralColorHover={spiralColorHover} />
      <Frame9 />
    </div>
  );
}

interface Frame42Props {
  isOverviewOpen: boolean;
  onToggleOverview: () => void;
  spiralColor: string;
  spiralColorHover: string;
}

function Frame42({ isOverviewOpen, onToggleOverview, spiralColor, spiralColorHover }: Frame42Props) {
  return (
    <div className="relative shrink-0 w-full flex justify-center">
      <div className="overflow-clip w-full max-w-[650px]">
        <div className="box-border content-stretch flex flex-col gap-[4px] items-start px-[16px] py-[12px] relative w-full">
          <Frame119 isOverviewOpen={isOverviewOpen} onToggleOverview={onToggleOverview} spiralColor={spiralColor} spiralColorHover={spiralColorHover} />
        </div>
      </div>
    </div>
  );
}

function HouseSimple() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="HouseSimple">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g clipPath="url(#clip0_32_545)" id="HouseSimple">
          <g id="Vector"></g>
          <path d={svgPaths.p24b11600} id="Vector_2" stroke="var(--stroke-0, #E5E3DE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_32_545">
            <rect fill="white" height="28" width="28" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconBase() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="IconBase">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g clipPath="url(#clip0_34_85)" id="IconBase" opacity="0.4">
          <g id="Vector"></g>
          <path d="M5 16H27" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M16 5V27" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_34_85">
            <rect fill="white" height="32" width="32" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function MagnifyingGlass() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="MagnifyingGlass">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g clipPath="url(#clip0_34_80)" id="MagnifyingGlass" opacity="0.4">
          <g id="Vector"></g>
          <path d={svgPaths.p35c21d40} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M21.0713 21.0713L28 28" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_34_80">
            <rect fill="white" height="32" width="32" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function MagnifyingGlass1() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="MagnifyingGlass">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g clipPath="url(#clip0_34_75)" id="MagnifyingGlass" opacity="0.4">
          <g id="Vector"></g>
          <path d={svgPaths.p7e46a00} id="Polygon 1" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <circle cx="16" cy="16.5" id="Ellipse 2" r="3.5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_34_75">
            <rect fill="white" height="32" width="32" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame148() {
  return (
    <div className="content-stretch flex gap-[40px] items-center relative shrink-0">
      <HouseSimple />
      <MagnifyingGlass />
      <MagnifyingGlass1 />
    </div>
  );
}

function Frame112() {
  return (
    <div className="relative shrink-0 w-full flex justify-center">
      <div className="flex flex-row items-center justify-center w-full max-w-[650px]">
        <div className="box-border content-stretch flex gap-[32px] items-center justify-center px-[16px] py-[12px] relative w-full">
          <Frame148 />
        </div>
      </div>
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="h-[34px] relative shrink-0 w-full" data-name="Home Indicator">
      <div className="absolute bottom-[8px] flex h-[5px] items-center justify-center translate-x-[-50%] w-[144px]" style={{ left: "calc(50% + 0.5px)" }}>
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="bg-white h-[5px] rounded-[100px] w-[144px]" data-name="Home Indicator" />
        </div>
      </div>
    </div>
  );
}

interface LinesProps {
  scrollOffset: number;
}

function Lines({ scrollOffset }: LinesProps) {
  // Calculate the pattern based on ScrollbarLineInstance design
  // Each instance contains: 1 tall line + 7 short lines with 12px gaps
  // Each element is 1px wide + 12px gap = 13px per element
  // Total width per instance: 8 elements * 13px = 104px
  const instanceWidth = 104; // Total width of one ScrollbarLineInstance
  const scrollMultiplier = 3.0; // Increased sensitivity for better visual feedback
  
  // Create true seamless infinite scroll with proper modulo wrapping
  const normalizedScroll = ((scrollOffset * scrollMultiplier) % instanceWidth + instanceWidth) % instanceWidth;
  
  // Generate infinite pattern by creating multiple ScrollbarLineInstance copies
  const generateInfiniteInstances = () => {
    const instances = [];
    
    // Create multiple instance iterations to ensure seamless coverage
    // Need enough instances to cover the viewport width plus some buffer
    const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 400;
    const instanceCount = Math.ceil(viewportWidth / instanceWidth) + 4; // Extra buffer for smooth scrolling
    
    for (let i = -2; i <= instanceCount; i++) {
      const instancePosition = (i * instanceWidth) - normalizedScroll;
      
      instances.push(
        <div 
          key={`scrollbar-instance-${i}`} 
          className="absolute flex-shrink-0 h-[12px]"
          style={{
            transform: `translateX(${instancePosition}px)`,
            left: '0px',
            width: `${instanceWidth}px`
          }}
        >
          <ScrollbarLineInstance />
        </div>
      );
    }
    
    return instances;
  };
  
  return (
    <div 
      className="absolute inset-0 w-full h-full overflow-hidden flex items-center" 
      data-name="lines"
      style={{
        willChange: 'transform' // Optimize for animations
      }}
    >
      <div className="relative w-full h-[12px]">
        {generateInfiniteInstances()}
      </div>
    </div>
  );
}

interface ScrollbarComponentProps {
  scrollOffset: number;
  currentDate: string;
}

function ScrollbarComponent({ scrollOffset, currentDate }: ScrollbarComponentProps) {
  return (
    <div className="relative shrink-0 w-full" data-name="scrollbar-component">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-center pb-[8px] pt-[8px] px-[16px] relative w-full gap-[12px]">
          {/* Dynamic date label above lines with spacing */}
          <div className="flex justify-center pointer-events-none">
            <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] text-[16px] text-nowrap text-white whitespace-pre">
              {currentDate}
            </p>
          </div>
          
          {/* Moving timeline lines container - full width for seamless scroll */}
          <div className="relative w-full h-[12px] overflow-hidden">
            <Lines scrollOffset={scrollOffset} />
          </div>
        </div>
      </div>
    </div>
  );
}

interface NewBottomNavigationProps {
  isOverviewOpen: boolean;
  onToggleOverview: () => void;
  scrollOffset?: number;
  onScrollChange?: (delta: number) => void;
  currentSpiralIndex?: number;
  isOverlayOpen?: boolean;
}

export default function NewBottomNavigation({ 
  isOverviewOpen, 
  onToggleOverview, 
  scrollOffset = 0, 
  onScrollChange,
  currentSpiralIndex = 0,
  isOverlayOpen = false
}: NewBottomNavigationProps) {
  // Generate current date based on actual scroll position for better sync
  const generateCurrentDate = (offset: number) => {
    // Map scroll offset to time: positive = older, negative = newer
    // More responsive scaling for better visual feedback with spiral
    const daysBack = Math.max(0, Math.floor(Math.abs(offset) * 0.25)); // Increased sensitivity
    const baseDate = new Date(2025, 9, 2); // October 2, 2025 (today)
    const date = new Date(baseDate.getTime() - daysBack * 24 * 60 * 60 * 1000);
    
    const month = date.toLocaleDateString('en-US', { month: 'long' });
    const year = date.getFullYear();
    
    return `${month}, ${year}`;
  };

  const currentDate = generateCurrentDate(scrollOffset); // Use actual date generation for better sync
  
  // Spiral color mapping - optimized for white text contrast
  const getSpiralColors = (spiralIndex: number) => {
    switch (spiralIndex) {
      case 0: return { primary: '#6538ee', hover: '#5429cc' }; // violet (existing)
      case 1: return { primary: '#4CAF50', hover: '#388E3C' }; // darker green with better contrast
      case 2: return { primary: '#E91E63', hover: '#C2185B' }; // darker pink with better contrast
      default: return { primary: '#6538ee', hover: '#5429cc' };
    }
  };
  
  const spiralColors = getSpiralColors(currentSpiralIndex);
  
  // Handle scroll bar area interactions
  const handleScrollBarScroll = (e: React.WheelEvent) => {
    if (onScrollChange && !isOverviewOpen && !isOverlayOpen) {
      e.preventDefault();
      // Horizontal scroll: positive deltaX = right (newer), negative = left (older)
      // Also handle vertical scroll for better user experience
      const scrollDelta = (e.deltaX !== 0 ? e.deltaX : e.deltaY) * 1.2; // Increased sensitivity
      onScrollChange(scrollDelta);
    }
  };

  // Touch handling for horizontal swipe gestures
  const [touchStart, setTouchStart] = React.useState<{ x: number; y: number } | null>(null);
  
  // Mouse drag handling for desktop
  const [mouseStart, setMouseStart] = React.useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isOverviewOpen && !isOverlayOpen) {
      const touch = e.touches[0];
      setTouchStart({ x: touch.clientX, y: touch.clientY });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStart || !onScrollChange || isOverviewOpen || isOverlayOpen) return;
    
    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    
    // Only handle horizontal gestures in the timeline area
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 5) {
      e.preventDefault();
      // Invert direction: swipe right = go back in time (positive scroll)
      const scrollDelta = -deltaX * 0.5; // Increased sensitivity for touch
      onScrollChange(scrollDelta);
      setTouchStart({ x: touch.clientX, y: touch.clientY }); // Update start position
    }
  };

  const handleTouchEnd = () => {
    setTouchStart(null);
  };

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isOverviewOpen && !isOverlayOpen) {
      e.preventDefault();
      setMouseStart({ x: e.clientX, y: e.clientY });
      setIsDragging(true);
      document.body.style.cursor = 'grabbing';
    }
  };

  // Add global mouse event listeners during drag
  React.useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!mouseStart || !onScrollChange || isOverviewOpen || isOverlayOpen) return;
      
      const deltaX = e.clientX - mouseStart.x;
      const deltaY = e.clientY - mouseStart.y;
      
      // Only handle horizontal drags in the timeline area
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 2) {
        e.preventDefault();
        // Invert direction: drag right = go back in time (positive scroll)
        const scrollDelta = -deltaX * 0.8; // Sensitivity for mouse drag
        onScrollChange(scrollDelta);
        setMouseStart({ x: e.clientX, y: e.clientY }); // Update start position
      }
    };

    const handleMouseUp = () => {
      setMouseStart(null);
      setIsDragging(false);
      document.body.style.cursor = '';
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, mouseStart, onScrollChange, isOverviewOpen, isOverlayOpen]);

  return (
    <div 
      className="bg-gradient-to-b content-stretch flex flex-col from-[rgba(7,8,8,0)] gap-[0px] items-center relative w-full to-[68%]"
      style={{ 
        background: `linear-gradient(to bottom, rgba(7,8,8,0) 0%, ${spiralColors.primary} 68%)`
      }}
    >
      {/* Input field section - hide when overlay is open */}
      <div
        className="transition-all duration-300 ease-out w-full"
        style={{
          opacity: isOverlayOpen ? 0 : 1,
          height: isOverlayOpen ? '0px' : 'auto',
          overflow: isOverlayOpen ? 'hidden' : 'visible',
          pointerEvents: isOverlayOpen ? 'none' : 'auto'
        }}
      >
        <Frame42 isOverviewOpen={isOverviewOpen} onToggleOverview={onToggleOverview} spiralColor={spiralColors.primary} spiralColorHover={spiralColors.hover} />
      </div>
      
      {/* Scrollable timeline area - moved below input field with overview mode and overlay transitions */}
      <div 
        className={`w-full select-none transition-all duration-300 ease-out ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onWheel={handleScrollBarScroll}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        style={{ 
          touchAction: (isOverviewOpen || isOverlayOpen) ? 'auto' : 'pan-x', // Allow horizontal panning when not in overview or overlay
          minHeight: (isOverviewOpen || isOverlayOpen) ? '0px' : '48px', // Collapse in overview mode or overlay
          height: (isOverviewOpen || isOverlayOpen) ? '0px' : 'auto', // Collapse height in overview mode or overlay
          opacity: (isOverviewOpen || isOverlayOpen) ? 0 : 1, // Fade out in overview mode or overlay
          overflow: (isOverviewOpen || isOverlayOpen) ? 'hidden' : 'visible', // Hide content in overview mode or overlay
          pointerEvents: (isOverviewOpen || isOverlayOpen) ? 'none' : 'auto' // Disable interactions in overview mode or overlay
        }}
      >
        <ScrollbarComponent scrollOffset={scrollOffset} currentDate={currentDate} />
      </div>
      
      {/* Bottom navigation */}
      <div className="flex flex-col gap-[0px] w-full">
        <Frame112 />
        <HomeIndicator />
      </div>
    </div>
  );
}