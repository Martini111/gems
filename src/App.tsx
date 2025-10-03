import { useState, useRef, useEffect, useCallback } from 'react';
import InfiniteSpiral from './components/InfiniteSpiral';
import StatusBarIPhone from './imports/StatusBarIPhone';
import NewBottomNavigation from './components/NewBottomNavigation';
import FullscreenModal from './components/FullscreenModal';
import svgPaths from './imports/svg-am3p6wr8o9';

export default function App() {
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [currentSpiralIndex, setCurrentSpiralIndex] = useState(0);
  const [selectedSpiralIndex, setSelectedSpiralIndex] = useState(0); // For normal mode
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSpiralAnimating, setIsSpiralAnimating] = useState(false);
  const [spiralRotation, setSpiralRotation] = useState(0);
  const [spiralScrollOffset, setSpiralScrollOffset] = useState(0);
  const [manualScrollOffset, setManualScrollOffset] = useState(0);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [overlayContent, setOverlayContent] = useState<any>(null);

  // Simple 3 spiral configurations
  const spirals = [
    {
      title: "Personal",
      description: "Short AI description", 
      spiralVariant: 0
    },
    {
      title: "Creative moments",
      description: "Visual inspiration & ideas",
      spiralVariant: 1
    },
    {
      title: "Work & thoughts", 
      description: "Professional notes & links",
      spiralVariant: 2
    }
  ];

  const handleToggleOverview = useCallback(() => {
    if (isTransitioning) return;
    
    if (isOverviewOpen) {
      // Closing overview - use the currently visible spiral as selected
      setSelectedSpiralIndex(currentSpiralIndex);
    } else {
      // Opening overview - sync current spiral with selected
      setCurrentSpiralIndex(selectedSpiralIndex);
    }
    
    setIsTransitioning(true);
    setIsOverviewOpen(!isOverviewOpen);
    
    // End transition after animation completes
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  }, [isOverviewOpen, isTransitioning, currentSpiralIndex, selectedSpiralIndex]);

  // Simple swipe navigation in overview mode with smooth spiral animation
  const handleSpiralChange = useCallback((newIndex: number) => {
    if (isTransitioning || !isOverviewOpen || isSpiralAnimating) return;
    
    // Handle infinite looping
    let targetIndex = newIndex;
    if (newIndex < 0) {
      targetIndex = spirals.length - 1;
    } else if (newIndex >= spirals.length) {
      targetIndex = 0;
    }
    
    if (targetIndex === currentSpiralIndex) return;
    
    // Start spiral animation with smooth rotation
    setIsSpiralAnimating(true);
    
    // Determine rotation direction based on swipe direction for natural feel
    const isGoingForward = newIndex > currentSpiralIndex || (currentSpiralIndex === spirals.length - 1 && newIndex === 0);
    const gentleRotation = 180; // Half rotation for smoother feel
    const rotationDirection = isGoingForward ? gentleRotation : -gentleRotation; // Natural direction matching swipe
    
    // Apply smooth rotation animation in the direction of swipe
    setSpiralRotation(prev => prev + rotationDirection);
    
    // Add gentle scroll animation to match the smooth spinning
    const scrollSpinAmount = 6; // Reduced amount for smoother feel
    const scrollDirection = isGoingForward ? scrollSpinAmount : -scrollSpinAmount; // Match rotation direction
    setSpiralScrollOffset(prev => prev + scrollDirection);
    
    // Change spiral after the gentle tornado spins up - smooth timing
    setTimeout(() => {
      setCurrentSpiralIndex(targetIndex);
      
      // End spiral animation with simple upright correction
      setTimeout(() => {
        setIsSpiralAnimating(false);
        
        // Directional rotation settling: find the closest upright position without forced direction changes
        setSpiralRotation(prev => {
          // Find the closest multiple of 360° (upright positions: ..., -360°, 0°, 360°, 720°, ...)
          const nearestUpright = Math.round(prev / 360) * 360;
          
          // Check if current rotation is significantly off from upright (more than 45°)
          const deviationFromUpright = Math.abs(prev - nearestUpright);
          
          // Only correct if content would appear obviously wrong (more than 45° from upright)
          if (deviationFromUpright > 45) {
            // Settle to the nearest upright position (preserves swipe direction)
            return nearestUpright;
          }
          
          // Content is already acceptably upright - no correction needed
          return prev;
        });
        
        // Settle scroll offset with gentle natural variation
        setSpiralScrollOffset(prev => prev + (Math.random() - 0.5) * 1.5);
      }, 250); // Faster for more responsive feel
    }, 300); // Reduced spin-up time for smoother overall transition
  }, [currentSpiralIndex, isTransitioning, isOverviewOpen, isSpiralAnimating, spirals.length]);

  // Handle scroll bar changes - same as manual spiral scrolling
  const handleScrollBarChange = useCallback((delta: number) => {
    setManualScrollOffset(prev => prev + delta);
  }, []);

  // Gesture detection for overview mode (touch + mouse)
  useEffect(() => {
    if (!isOverviewOpen) return;

    let startX = 0;
    let startY = 0;
    let isActive = false;
    let isHorizontalSwipe = null;
    let isDragging = false;

    // Touch events
    const handleTouchStart = (e: TouchEvent) => {
      if (isTransitioning) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isActive = true;
      isHorizontalSwipe = null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isActive || isTransitioning) return;
      
      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      const deltaX = currentX - startX;
      const deltaY = currentY - startY;
      
      // Determine swipe direction
      if (isHorizontalSwipe === null && (Math.abs(deltaX) > 15 || Math.abs(deltaY) > 15)) {
        isHorizontalSwipe = Math.abs(deltaX) > Math.abs(deltaY);
      }
      
      // Prevent default for horizontal swipes in overview
      if (isHorizontalSwipe) {
        e.preventDefault();
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!isActive || !isHorizontalSwipe) {
        isActive = false;
        isHorizontalSwipe = null;
        return;
      }
      
      const deltaX = e.changedTouches[0].clientX - startX;
      
      if (Math.abs(deltaX) > 60) {
        if (deltaX > 0) {
          // Swipe right - go to previous spiral (with infinity loop)
          handleSpiralChange(currentSpiralIndex - 1);
        } else {
          // Swipe left - go to next spiral (with infinity loop)
          handleSpiralChange(currentSpiralIndex + 1);
        }
      }
      
      isActive = false;
      isHorizontalSwipe = null;
    };

    // Mouse events for desktop
    const handleMouseDown = (e: MouseEvent) => {
      if (isTransitioning) return;
      startX = e.clientX;
      startY = e.clientY;
      isDragging = true;
      isHorizontalSwipe = null;
      e.preventDefault(); // Prevent text selection
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || isTransitioning) return;
      
      const currentX = e.clientX;
      const currentY = e.clientY;
      const deltaX = currentX - startX;
      const deltaY = currentY - startY;
      
      // Determine drag direction
      if (isHorizontalSwipe === null && (Math.abs(deltaX) > 15 || Math.abs(deltaY) > 15)) {
        isHorizontalSwipe = Math.abs(deltaX) > Math.abs(deltaY);
      }
      
      // Change cursor for horizontal drags
      if (isHorizontalSwipe) {
        document.body.style.cursor = 'grabbing';
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (!isDragging || !isHorizontalSwipe) {
        isDragging = false;
        isHorizontalSwipe = null;
        document.body.style.cursor = '';
        return;
      }
      
      const deltaX = e.clientX - startX;
      
      if (Math.abs(deltaX) > 60) {
        if (deltaX > 0) {
          // Drag right - go to previous spiral (with infinity loop)
          handleSpiralChange(currentSpiralIndex - 1);
        } else {
          // Drag left - go to next spiral (with infinity loop)
          handleSpiralChange(currentSpiralIndex + 1);
        }
      }
      
      isDragging = false;
      isHorizontalSwipe = null;
      document.body.style.cursor = '';
    };

    // Touch event listeners
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    // Mouse event listeners
    document.addEventListener('mousedown', handleMouseDown, { passive: false });
    document.addEventListener('mousemove', handleMouseMove, { passive: false });
    document.addEventListener('mouseup', handleMouseUp, { passive: false });

    return () => {
      // Clean up touch events
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
      
      // Clean up mouse events
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      
      // Reset cursor
      document.body.style.cursor = '';
    };
  }, [isOverviewOpen, isTransitioning, currentSpiralIndex, handleSpiralChange]);

  return (
    <div 
      className="fixed inset-0 w-screen h-screen dark overflow-hidden" 
      style={{ backgroundColor: '#010101', touchAction: 'none' }}
    >
      {/* New Figma Status Bar - Full Screen and On Top */}
      <div className="absolute top-0 left-0 right-0 z-[1200] h-[62px] w-full">
        <div className="w-full h-full">
          <StatusBarIPhone />
        </div>
      </div>
      
      {/* Main Content Area */}
      <div className="relative w-full h-full overflow-hidden">
        
        {/* Single Spiral Container with unified transitions */}
        <div 
          className="relative w-full h-full overflow-visible transition-all duration-500 ease-out"
          style={{
            transform: isOverviewOpen 
              ? `translateY(-320px) scale(0.6)` // Overview: larger scale for better spiral visibility + higher position
              : `translateY(-80px) scale(1.0)`, // Normal: full size + slight vertical adjustment
            userSelect: isOverviewOpen ? 'none' : 'auto', // Block selection in overview mode
            WebkitUserSelect: isOverviewOpen ? 'none' : 'auto',
            MozUserSelect: isOverviewOpen ? 'none' : 'auto',
            msUserSelect: isOverviewOpen ? 'none' : 'auto'
          }}
        >
          <InfiniteSpiral 
            scale={1.0} // Always use consistent scale for spiral calculations
            spiralVariant={spirals[isOverviewOpen ? currentSpiralIndex : selectedSpiralIndex].spiralVariant}
            isOverviewMode={isOverviewOpen}
            isSpiralAnimating={isSpiralAnimating}
            spiralRotation={spiralRotation}
            spiralScrollOffset={spiralScrollOffset}
            manualScrollOffset={manualScrollOffset}
            currentSpiralIndex={isOverviewOpen ? currentSpiralIndex : selectedSpiralIndex}
            isOverlayOpen={isOverlayOpen}
            onOverlayOpenChange={setIsOverlayOpen}
            onOverlayContentChange={setOverlayContent}
          />
        </div>
      </div>

      {/* Overview Content - positioned below spiral with smooth transitions */}
      <div 
        className="absolute bottom-48 left-0 right-0 z-30 px-6 transition-all duration-500 ease-out"
        style={{
          opacity: isOverviewOpen ? (isSpiralAnimating ? 0.7 : 1) : 0,
          transform: isOverviewOpen ? (isSpiralAnimating ? 'translateY(5px)' : 'translateY(0px)') : 'translateY(20px)',
          pointerEvents: isOverviewOpen ? 'auto' : 'none',
          transitionDelay: isOverviewOpen ? '200ms' : '0ms',
          transitionDuration: isSpiralAnimating ? '250ms' : '500ms'
        }}
      >
          <div className="flex flex-col items-center space-y-5">
            {/* Title and Description - Figma accurate spacing and styling */}
            <div className="content-stretch flex flex-col gap-[4px] items-center text-center w-full">
              <p 
                className="leading-[32px] text-[#e5e3de] text-[32px] whitespace-pre tracking-[0.5px] uppercase"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                {spirals[currentSpiralIndex].title}
              </p>
              <p 
                className="leading-[24px] min-w-full opacity-40 text-[18px] text-white"
                style={{ 
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  width: "min-content"
                }}
              >
                {spirals[currentSpiralIndex].description}
              </p>
            </div>
            
            {/* Buttons Row */}
            <div className="flex gap-[8px] items-center">
              {/* Settings Button - Exact Figma design */}
              <div className="bg-[#181b1b] box-border content-stretch flex gap-[6px] items-center px-[10px] py-[4px] relative rounded-[12px] shrink-0">
                <div aria-hidden="true" className="absolute border border-[#242929] border-solid inset-0 pointer-events-none rounded-[12px]" />
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <g clipPath="url(#clip0_47_3105)">
                      <g id="Vector"></g>
                      <g id="Group 1">
                        <path d={svgPaths.p257a7e00} stroke="#E5E3DE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                        <circle cx="8" cy="8.5" r="1.82" stroke="#E5E3DE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                      </g>
                    </g>
                    <defs>
                      <clipPath id="clip0_47_3105">
                        <rect fill="white" height="16" width="16" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <p 
                  className="leading-[24px] text-[#e5e3de] text-[16px] text-center whitespace-pre"
                  style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 500 }}
                >
                  Settings
                </p>
              </div>
            </div>

            {/* Spiral Indicators - Much thinner design */}
            <div className="flex items-center justify-center pt-2" style={{ gap: '4px' }}>
              {spirals.map((_, index) => {
                const isActive = index === currentSpiralIndex;
                
                return (
                  <button 
                    key={index} 
                    className="transition-all duration-300 cursor-pointer rounded-full"
                    onClick={() => handleSpiralChange(index)}
                    disabled={isTransitioning}
                    style={{
                      width: isActive ? '20px' : '6px',
                      height: '3px', // Made much thinner (was 6px)
                      backgroundColor: isActive ? 'white' : 'rgba(255, 255, 255, 0.3)',
                      padding: '0',
                      border: 'none'
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 z-[1050]">
        <NewBottomNavigation 
          isOverviewOpen={isOverviewOpen} 
          onToggleOverview={handleToggleOverview}
          scrollOffset={spiralScrollOffset + manualScrollOffset}
          onScrollChange={handleScrollBarChange}
          currentSpiralIndex={isOverviewOpen ? currentSpiralIndex : selectedSpiralIndex}
          isOverlayOpen={isOverlayOpen}
        />
      </div>

      {/* Fullscreen Modal */}
      <FullscreenModal
        isOpen={isOverlayOpen}
        onClose={() => setIsOverlayOpen(false)}
        content={overlayContent}
        currentSpiralIndex={isOverviewOpen ? currentSpiralIndex : selectedSpiralIndex}
      />
    </div>
  );
}