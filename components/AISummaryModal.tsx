import { useState, useEffect, useRef } from 'react';
import svgPaths from '../imports/svg-34ijoh5rix';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AISummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSpiralIndex: number;
}

export default function AISummaryModal({ isOpen, onClose, currentSpiralIndex }: AISummaryModalProps) {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  
  // Get spiral color
  const getSpiralColor = (spiralIndex: number) => {
    switch (spiralIndex) {
      case 0: return '#6538ee'; // violet
      case 1: return '#4CAF50'; // green  
      case 2: return '#E91E63'; // pink
      default: return '#6538ee';
    }
  };

  const spiralColor = getSpiralColor(currentSpiralIndex);

  // Auto-open keyboard when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        setIsKeyboardOpen(true);
      }, 300);
    } else {
      setIsKeyboardOpen(false);
    }
  }, [isOpen]);

  // Handle clicking outside content areas to hide keyboard
  const handleBackgroundClick = (e: React.MouseEvent) => {
    if (isKeyboardOpen) {
      setIsKeyboardOpen(false);
    }
  };

  // Handle keyboard done/return
  const handleDone = () => {
    setIsKeyboardOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div 
      ref={modalRef}
      className="fixed inset-0 z-[1200] bg-[#101313] overflow-hidden"
      onClick={handleBackgroundClick}
    >
      {/* Status Bar - Full Width and Fixed */}
      <div className="fixed top-0 left-0 right-0 z-[1300] h-[62px] w-full">
        <div className="box-border content-stretch flex gap-[154px] items-center justify-center left-0 pb-[19px] pt-[21px] px-[16px] top-0 w-full h-full">
          <div className="basis-0 box-border content-stretch flex gap-[10px] grow h-[22px] items-center justify-center min-h-px min-w-px pb-0 pt-[2px] px-0 relative shrink-0">
            <p className="font-['SF_Pro:Semibold',_sans-serif] font-[590] leading-[22px] relative shrink-0 text-[17px] text-center text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
              9:41
            </p>
          </div>
          <div className="basis-0 box-border content-stretch flex gap-[7px] grow h-[22px] items-center justify-center min-h-px min-w-px pb-0 pt-px px-0 relative shrink-0">
            <div className="h-[12.226px] relative shrink-0 w-[19.2px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13">
                <path clipRule="evenodd" d={svgPaths.p1e09e400} fill="white" fillRule="evenodd" />
              </svg>
            </div>
            <div className="h-[12.328px] relative shrink-0 w-[17.142px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 13">
                <path clipRule="evenodd" d={svgPaths.p1fac3f80} fill="white" fillRule="evenodd" />
              </svg>
            </div>
            <div className="h-[13px] relative shrink-0 w-[27.328px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 13">
                <rect height="12" opacity="0.35" rx="3.8" stroke="white" width="24" x="0.5" y="0.5" />
                <path d={svgPaths.p3bbd9700} fill="white" opacity="0.4" />
                <rect fill="white" height="9" rx="2.5" width="21" x="2" y="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Vertically Scrollable Content Area */}
      <div 
        className="absolute left-0 right-0 overflow-y-auto scrollbar-hide"
        style={{
          top: '87px', // Below status bar
          bottom: isKeyboardOpen ? '430px' : '110px', // Above buttons/keyboard
        }}
      >
        <div className="min-h-full px-[24px] py-[16px]">
          {/* AI Summary Card with spiral-based colors and transparent gradients */}
          <div 
            className="w-full ai-summary-wrapper"
            style={{
              '--spiral-color': spiralColor,
              '--border-color': spiralColor,
            } as React.CSSProperties}
          >
            <div 
              className="bg-[#0e1010] relative rounded-[32px] w-full" 
              data-name="title-and-body-text-wrapper"
            >
              <div className="w-full">
                <div className="box-border content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[18px] relative w-full">
                  {/* AI Summary Section */}
                  <div className="relative shrink-0 w-full">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[5px] items-start leading-[24px] not-italic relative text-[16px] w-full">
                      <p className="font-['IBM_Plex_Sans:Medium',_sans-serif] relative shrink-0 text-[#778888] w-full">AI Summary</p>
                      <p 
                        className="ai-summary-text font-['IBM_Plex_Sans:Regular',_sans-serif] relative shrink-0 w-full"
                      >
                        A concise overview of artificial intelligence, highlighting its capabilities, applications, and impact on various industries.
                      </p>
                    </div>
                  </div>

                  {/* Helpful Materials Section */}
                  <div className="relative shrink-0 w-full">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[16px] items-start relative w-full">
                      {/* Header */}
                      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                        <div className="flex flex-col font-['Space_Grotesk:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#778888] text-[11px] text-nowrap tracking-[2px] uppercase">
                          <p className="leading-[20px] whitespace-pre">Helpful materials</p>
                        </div>
                        <div className="box-border content-stretch flex isolate items-center pl-0 pr-[4px] py-0 relative shrink-0">
                          <div className="mr-[-4px] relative rounded-[100px] shrink-0 size-[16px] z-[2]">
                            <div className="overflow-clip relative size-[16px]">
                              <div className="absolute aspect-[69/69] left-0 right-0 top-0" data-name="Icon.jpeg">
                                <ImageWithFallback 
                                  src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0dWJlJTIwbG9nb3xlbnwwfHx8fDE3MzU4NjI4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                                  alt="YouTube" 
                                  className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" 
                                />
                              </div>
                            </div>
                            <div aria-hidden="true" className="absolute border-2 border-[#010101] border-solid inset-[-2px] pointer-events-none rounded-[102px]" />
                          </div>
                          <div className="mr-[-4px] overflow-clip relative rounded-[100px] shrink-0 size-[16px] z-[1]">
                            <div className="absolute aspect-[69/69] left-0 right-0 top-0" data-name="Icon.jpeg">
                              <ImageWithFallback 
                                src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW1lbyUyMGxvZ298ZW58MHx8fHwxNzM1ODYyODM3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                                alt="Vimeo" 
                                className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" 
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Horizontal Scrolling Content */}
                      <div className="w-full overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                        <div className="flex gap-[16px] min-w-full w-max">
                          {/* Item 1 */}
                          <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-[180px]">
                            <div className="h-[101px] pointer-events-none relative rounded-[12px] shrink-0 w-full" data-name="image 1">
                              <ImageWithFallback 
                                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZW5vdm8lMjBsZWdpb258ZW58MHx8fHwxNzM1ODYyODM4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                                alt="Lenovo Legion Pro 7" 
                                className="absolute inset-0 max-w-none object-50%-50% object-contain rounded-[12px] size-full" 
                              />
                              <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 rounded-[12px]" />
                            </div>
                            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                              <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] min-w-full relative shrink-0 text-[#d6dbdb] text-[14px]" style={{ width: "min-content" }}>
                                Lenovo legion pro 7 upgrade
                              </p>
                              <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
                                <div className="overflow-clip relative rounded-[100px] shrink-0 size-[16px]">
                                  <div className="absolute aspect-[69/69] left-0 right-0 top-0" data-name="Icon.jpeg">
                                    <ImageWithFallback 
                                      src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0dWJlJTIwbG9nb3xlbnwwfHx8fDE3MzU4NjI4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                                      alt="YouTube" 
                                      className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" 
                                    />
                                  </div>
                                </div>
                                <div className="flex flex-col font-['Space_Grotesk:Regular',_sans-serif] font-normal justify-center leading-[0] opacity-70 relative shrink-0 text-[#778888] text-[13px] text-nowrap">
                                  <p className="leading-[20px] whitespace-pre">YouTube</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Item 2 */}
                          <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-[180px]">
                            <div className="h-[101px] pointer-events-none relative rounded-[12px] shrink-0 w-full" data-name="image 1">
                              <ImageWithFallback 
                                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZW5vdm8lMjBzZXJ2aWNlfGVufDB8fHx8MTczNTg2Mjg0MHww&ixlib=rb-4.1.0&q=80&w=1080"
                                alt="Lenovo Service" 
                                className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[12px] size-full" 
                              />
                              <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 rounded-[12px]" />
                            </div>
                            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                              <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] min-w-full relative shrink-0 text-[#d6dbdb] text-[14px]" style={{ width: "min-content" }}>
                                Lenovo 1 year service
                              </p>
                              <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
                                <div className="overflow-clip relative rounded-[100px] shrink-0 size-[16px]">
                                  <div className="absolute aspect-[69/69] left-0 right-0 top-0" data-name="vimeo_icon.jpeg">
                                    <ImageWithFallback 
                                      src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW1lbyUyMGxvZ298ZW58MHx8fHwxNzM1ODYyODM3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                                      alt="Vimeo" 
                                      className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" 
                                    />
                                  </div>
                                </div>
                                <div className="flex flex-col font-['Space_Grotesk:Regular',_sans-serif] font-normal justify-center leading-[0] opacity-70 relative shrink-0 text-[#778888] text-[13px] text-nowrap">
                                  <p className="leading-[20px] whitespace-pre">Vimeo</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Additional items for more scrolling content */}
                          <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-[180px]">
                            <div className="h-[101px] pointer-events-none relative rounded-[12px] shrink-0 w-full bg-[#181b1b]">
                              <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 rounded-[12px]" />
                            </div>
                            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                              <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] min-w-full relative shrink-0 text-[#d6dbdb] text-[14px]" style={{ width: "min-content" }}>
                                Design resources
                              </p>
                              <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
                                <div className="overflow-clip relative rounded-[100px] shrink-0 size-[16px] bg-[#778888]">
                                </div>
                                <div className="flex flex-col font-['Space_Grotesk:Regular',_sans-serif] font-normal justify-center leading-[0] opacity-70 relative shrink-0 text-[#778888] text-[13px] text-nowrap">
                                  <p className="leading-[20px] whitespace-pre">Figma</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-[180px]">
                            <div className="h-[101px] pointer-events-none relative rounded-[12px] shrink-0 w-full bg-[#181b1b]">
                              <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 rounded-[12px]" />
                            </div>
                            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                              <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] min-w-full relative shrink-0 text-[#d6dbdb] text-[14px]" style={{ width: "min-content" }}>
                                Code examples
                              </p>
                              <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
                                <div className="overflow-clip relative rounded-[100px] shrink-0 size-[16px] bg-[#778888]">
                                </div>
                                <div className="flex flex-col font-['Space_Grotesk:Regular',_sans-serif] font-normal justify-center leading-[0] opacity-70 relative shrink-0 text-[#778888] text-[13px] text-nowrap">
                                  <p className="leading-[20px] whitespace-pre">GitHub</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Border with transparent gradient */}
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]" />
            </div>
          </div>

          {/* Additional content sections can be added here */}
          <div className="h-[200px]"></div> {/* Spacing for demonstration */}
        </div>
      </div>

      {/* Fixed Bottom Section with Buttons */}
      <div 
        className="fixed bottom-0 left-0 right-0 transition-all duration-300 ease-out"
        style={{
          background: `linear-gradient(to bottom, rgba(7,8,8,0) 0%, ${spiralColor} 84.116%)`,
          height: isKeyboardOpen ? '430px' : '110px'
        }}
      >
        {/* Close/Add buttons */}
        <div 
          className="absolute transition-all duration-300 ease-out left-1/2 transform -translate-x-1/2 w-full max-w-[650px]"
          style={{
            bottom: isKeyboardOpen ? '340px' : '34px',
          }}
        >
          <div className="overflow-clip size-full">
            <div className="box-border content-stretch flex flex-col gap-[4px] items-start px-[16px] py-[12px] relative w-full">
              <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full">
                <div className="basis-0 grow min-h-px min-w-px relative rounded-[20px] shrink-0">
                  <div className="flex flex-row items-center size-full">
                    <div className="box-border content-stretch flex items-center justify-between p-[6px] relative w-full">
                      {/* Close button */}
                      <button
                        onClick={onClose}
                        className="box-border content-stretch flex gap-[4px] items-center justify-center p-[8px] relative rounded-[16px] shrink-0 size-[40px] transition-colors"
                        style={{ backgroundColor: spiralColor }}
                      >
                        <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
                        <div className="relative shrink-0 size-[24px]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                            <path d="M18.75 5.25L5.25 18.75" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            <path d="M18.75 18.75L5.25 5.25" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          </svg>
                        </div>
                      </button>
                      
                      {/* Add button */}
                      <div className="bg-[rgba(7,8,8,0.45)] box-border content-stretch flex gap-[24px] items-center justify-center p-[8px] relative rounded-[16px] shrink-0 size-[40px]">
                        <div aria-hidden="true" className="absolute border-[0.5px] border-[rgba(255,255,255,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
                        <div className="relative shrink-0 size-[20px]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                            <path d="M3.125 10H16.875" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                            <path d="M10 3.125V16.875" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
          
        {/* Home Indicator - only show when keyboard is closed */}
        {!isKeyboardOpen && (
          <div className="absolute h-[34px] w-full bottom-0">
            <div className="absolute bottom-[8px] flex h-[5px] items-center justify-center translate-x-[-50%] w-[144px]" style={{ left: "calc(50% + 0.5px)" }}>
              <div className="flex-none rotate-[180deg] scale-y-[-100%]">
                <div className="bg-white h-[5px] rounded-[100px] w-[144px]" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Keyboard - same as FullscreenModal */}
      <div 
        className={`fixed left-1/2 transform -translate-x-1/2 content-stretch flex flex-col gap-[10px] items-center transition-all duration-300 ease-out ${
          isKeyboardOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full pointer-events-none'
        }`}
        style={{
          bottom: isKeyboardOpen ? '8px' : '8px',
          width: '100%',
          maxWidth: '650px',
          paddingLeft: '12px',
          paddingRight: '12px'
        }}
      >
        <div className="box-border content-stretch flex flex-col items-center pb-[2px] pt-[11px] px-0 relative shrink-0 w-full">
          <div 
            className="absolute inset-0 rounded-[27px] backdrop-blur-xl"
            style={{ backgroundColor: 'rgba(24, 24, 26, 0.8)' }} 
          />
          
          {/* Autocorrection Bar */}
          <div className="box-border content-stretch flex items-start overflow-clip pb-[13px] pt-[8px] px-0 relative shrink-0 w-full">
            <div className="basis-0 grow min-h-px min-w-px relative shrink-0">
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[20px] items-center px-[22px] py-0 relative w-full">
                  <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
                    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[4.6px] shrink-0">
                      <div className="absolute flex flex-col font-['SF_Pro:Regular',_sans-serif] font-normal inset-0 justify-center leading-[0] overflow-ellipsis overflow-hidden text-[17px] text-center text-nowrap text-white tracking-[-0.43px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[22px] overflow-ellipsis overflow-hidden">"AI"</p>
                      </div>
                    </div>
                  </div>
                  <div className="box-border content-stretch flex h-[25px] items-center justify-center px-[2px] py-0 relative shrink-0">
                    <div className="bg-[#333333] h-full opacity-10 shrink-0 w-px" />
                  </div>
                  <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
                    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[4.6px] shrink-0">
                      <div className="absolute flex flex-col font-['SF_Pro:Regular',_sans-serif] font-normal inset-0 justify-center leading-[0] overflow-ellipsis overflow-hidden text-[17px] text-center text-nowrap text-white tracking-[-0.43px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[22px] overflow-ellipsis overflow-hidden">ai</p>
                      </div>
                    </div>
                  </div>
                  <div className="box-border content-stretch flex h-[25px] items-center justify-center px-[2px] py-0 relative shrink-0">
                    <div className="bg-[#333333] h-full opacity-10 shrink-0 w-px" />
                  </div>
                  <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
                    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[4.6px] shrink-0">
                      <div className="absolute flex flex-col font-['SF_Pro:Regular',_sans-serif] font-normal inset-0 justify-center leading-[0] overflow-ellipsis overflow-hidden text-[17px] text-center text-nowrap text-white tracking-[-0.43px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[22px] overflow-ellipsis overflow-hidden">summary</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Keyboard Layout - Same as FullscreenModal */}
          <div className="relative shrink-0 w-full">
            <div className="flex flex-col items-center size-full">
              <div className="box-border content-stretch flex flex-col gap-[13px] items-center px-[6.5px] py-0 relative w-full">
                
                {/* Row 1: QWERTYUIOP */}
                <div className="content-stretch flex gap-[6.5px] items-center justify-center relative shrink-0 w-full">
                  {['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'].map((letter) => (
                    <div key={letter} className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0">
                      <div className="absolute backdrop-blur-sm bg-[rgba(69,69,69,0.9)] bottom-0 left-0 right-[0.35px] rounded-[8.5px] top-0 border border-[rgba(255,255,255,0.1)]" />
                      <div className="absolute flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.65px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
                        <p className="leading-[30px]">{letter}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Row 2: ASDFGHJKL */}
                <div className="relative shrink-0 w-full">
                  <div className="flex flex-row items-center justify-center size-full">
                    <div className="box-border content-stretch flex gap-[6.5px] items-center justify-center px-[20px] py-0 relative w-full">
                      {['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'].map((letter) => (
                        <div key={letter} className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0">
                          <div className="absolute backdrop-blur-sm bg-[rgba(69,69,69,0.9)] bottom-0 left-0 right-[0.11px] rounded-[8.5px] top-0 border border-[rgba(255,255,255,0.1)]" />
                          <div className="absolute flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-1.89px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
                            <p className="leading-[30px]">{letter}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Row 3: Shift + ZXCVBNM + Delete */}
                <div className="content-stretch flex gap-[14.25px] items-center relative shrink-0 w-full">
                  <div className="h-[42px] relative rounded-[8.5px] shrink-0 w-[45px]">
                    <div className="absolute backdrop-blur-sm bg-[rgba(69,69,69,0.9)] inset-0 rounded-[8.5px] border border-[rgba(255,255,255,0.1)]" />
                    <div className="absolute flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-0 text-[#a6a6a6] text-[23px] text-center translate-y-[-50%] uppercase" style={{ top: "calc(50% - 1px)" }}>
                      <p className="leading-[28px]">􀆝</p>
                    </div>
                  </div>
                  
                  <div className="basis-0 content-stretch flex gap-[6.5px] grow items-start min-h-px min-w-px relative shrink-0">
                    {['z', 'x', 'c', 'v', 'b', 'n', 'm'].map((letter) => (
                      <div key={letter} className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0">
                        <div className="absolute backdrop-blur-sm bg-[rgba(69,69,69,0.9)] bottom-0 left-0 right-[-0.36px] rounded-[8.5px] top-0 border border-[rgba(255,255,255,0.1)]" />
                        <div className="absolute flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-[-2.36px] text-[#a6a6a6] text-[25px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 2px)" }}>
                          <p className="leading-[30px]">{letter}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="h-[42px] relative rounded-[8.5px] shrink-0 w-[45px]">
                    <div className="absolute backdrop-blur-sm bg-[rgba(69,69,69,0.9)] inset-0 rounded-[8.5px] border border-[rgba(255,255,255,0.1)]" />
                    <div className="absolute flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-0 text-[#a6a6a6] text-[23px] text-center translate-y-[-50%] uppercase" style={{ top: "calc(50% - 1px)" }}>
                      <p className="leading-[28px]">􁂈</p>
                    </div>
                  </div>
                </div>

                {/* Row 4: 123/ABC + Space + Return */}
                <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full">
                  <div className="h-[42px] relative rounded-[8.5px] shrink-0 w-[92.25px]">
                    <div className="absolute backdrop-blur-sm bg-[rgba(69,69,69,0.9)] bottom-0 left-0 right-[0.25px] rounded-[8.5px] top-0 border border-[rgba(255,255,255,0.1)]" />
                    <div className="absolute flex flex-col font-['SF_Compact_Rounded:Regular',_sans-serif] justify-center leading-[0] left-[-2px] not-italic right-[-1.75px] text-[#a6a6a6] text-[18px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 0.5px)" }}>
                      <p className="leading-[21px]">ABC</p>
                    </div>
                  </div>
                  
                  <div className="basis-0 content-stretch flex gap-[10px] grow items-center min-h-px min-w-px relative rounded-[8.5px] shrink-0">
                    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0">
                      <div className="absolute backdrop-blur-sm bg-[rgba(69,69,69,0.9)] bottom-0 left-0 right-[-0.5px] rounded-[8.5px] top-0 border border-[rgba(255,255,255,0.1)]" />
                    </div>
                  </div>
                  
                  <button
                    onClick={handleDone}
                    className="h-[42px] relative rounded-[8.5px] shrink-0 w-[92.25px] hover:bg-[#0080e5] transition-colors"
                  >
                    <div className="absolute bg-[#0091ff] bottom-0 left-0 right-[0.25px] rounded-[8.5px] top-0 backdrop-blur-sm border border-[rgba(255,255,255,0.2)]" />
                    <div className="absolute flex flex-col font-['SF_Pro:Regular',_sans-serif] font-normal h-[42px] justify-center leading-[0] left-0 right-[0.25px] text-[19px] text-center text-white translate-y-[-50%]" style={{ top: "calc(50% + 2px)", fontVariationSettings: "'wdth' 100" }}>
                      <p className="leading-[28px]">􀅇</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Emoji and Mic */}
          <div className="h-[56px] relative shrink-0 w-full">
            <div className="size-full">
              <div className="box-border content-stretch flex h-[56px] items-start justify-between pb-0 pl-[36px] pr-[39px] pt-[12px] relative w-full">
                <div className="relative shrink-0 size-[26.92px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 27">
                    <path d={svgPaths.p2d450400} fill="white" fillOpacity="0.73" />
                  </svg>
                </div>
                <div className="h-[28.213px] relative shrink-0 w-[18.866px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 29">
                    <path d={svgPaths.p10f8a600} fill="white" fillOpacity="0.73" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}