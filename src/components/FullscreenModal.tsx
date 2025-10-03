import { useState, useEffect, useRef } from 'react';
import svgPaths from '../imports/svg-34ijoh5rix';

interface FullscreenModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: any;
  currentSpiralIndex: number;
}

export default function FullscreenModal({ isOpen, onClose, content, currentSpiralIndex }: FullscreenModalProps) {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const [editableTitle, setEditableTitle] = useState('');
  const [editableBody, setEditableBody] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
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

  // Initialize content when modal opens
  useEffect(() => {
    if (isOpen && content) {
      // Set initial content based on type
      if (content.type === 'text') {
        setEditableTitle('A very long AI generated user note title');
        setEditableBody('This is a detailed note crafted by a user, emphasizing the remarkable and distinctive features of our cutting-edge AI technology. The user has taken the time to highlight how our AI stands out in the industry, showcasing its innovative capabilities and the benefits it brings to various applications.|');
      } else {
        setEditableTitle('A very long AI generated user note title');
        setEditableBody('This is a detailed note crafted by a user, emphasizing the remarkable and distinctive features of our cutting-edge AI technology. The user has taken the time to highlight how our AI stands out in the industry, showcasing its innovative capabilities and the benefits it brings to various applications.|');
      }
      
      // Open keyboard automatically after a short delay
      setTimeout(() => {
        setIsKeyboardOpen(true);
      }, 300);
    } else {
      setIsKeyboardOpen(false);
    }
  }, [isOpen, content]);

  // Focus textarea and move cursor to end when keyboard opens
  useEffect(() => {
    if (isKeyboardOpen && textareaRef.current) {
      textareaRef.current.focus();
      // Move cursor to end
      const length = textareaRef.current.value.length;
      textareaRef.current.setSelectionRange(length, length);
    }
  }, [isKeyboardOpen]);

  // Handle keyboard done/return - only hide keyboard, don't close modal
  const handleDone = () => {
    setIsKeyboardOpen(false);
  };

  // Handle clicking outside content areas to hide keyboard
  const handleBackgroundClick = (e: React.MouseEvent) => {
    if (isKeyboardOpen) {
      setIsKeyboardOpen(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      ref={modalRef}
      className="fixed inset-0 z-[1200] bg-[#101313] overflow-hidden"
      onClick={handleBackgroundClick}
    >
      {/* Status Bar - Full Width */}
      <div className="absolute box-border content-stretch flex gap-[154px] items-center justify-center left-0 pb-[19px] pt-[21px] px-[16px] top-0 w-full z-[1300]">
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

      {/* Content Wrapper - Centered with max width constraint */}
      <div 
        className="absolute left-1/2 transform -translate-x-1/2 overflow-y-auto scrollbar-hide"
        style={{
          top: '87px',
          bottom: isKeyboardOpen ? '430px' : '110px', // Adjust bottom based on keyboard state
          width: '100%',
          maxWidth: '650px'
        }}
      >
        <div className="min-h-full px-[24px] py-[16px]">
          {/* AI Summary Card - Integrated with spiral colors */}
          <div className="w-full mb-[24px]">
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
                        className="bg-clip-text font-['IBM_Plex_Sans:Regular',_sans-serif] relative shrink-0 w-full" 
                        style={{ 
                          WebkitTextFillColor: "transparent",
                          background: `linear-gradient(135deg, ${spiralColor}, ${spiralColor}80)`,
                          WebkitBackgroundClip: "text"
                        }}
                      >
                        A concise overview of this content, highlighting its key insights, themes, and relevance to your collection.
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
                                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src="figma:asset/b2b370e188918a3ffae0d9fb949095064a1a2d9a.png" />
                              </div>
                            </div>
                            <div aria-hidden="true" className="absolute border-2 border-[#010101] border-solid inset-[-2px] pointer-events-none rounded-[102px]" />
                          </div>
                          <div className="mr-[-4px] overflow-clip relative rounded-[100px] shrink-0 size-[16px] z-[1]">
                            <div className="absolute aspect-[69/69] left-0 right-0 top-0" data-name="Icon.jpeg">
                              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src="figma:asset/25693fc439038caa955e91934030c4f29402343c.png" />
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
                              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain rounded-[12px] size-full" src="figma:asset/524df768b40c28ab558a628d5a240b8a1261c631.png" />
                              <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 rounded-[12px]" />
                            </div>
                            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                              <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] min-w-full relative shrink-0 text-[#d6dbdb] text-[14px]" style={{ width: "min-content" }}>
                                Related content insights
                              </p>
                              <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
                                <div className="overflow-clip relative rounded-[100px] shrink-0 size-[16px]">
                                  <div className="absolute aspect-[69/69] left-0 right-0 top-0" data-name="Icon.jpeg">
                                    <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src="figma:asset/b2b370e188918a3ffae0d9fb949095064a1a2d9a.png" />
                                  </div>
                                </div>
                                <div className="flex flex-col font-['Space_Grotesk:Regular',_sans-serif] font-normal justify-center leading-[0] opacity-70 relative shrink-0 text-[#778888] text-[13px] text-nowrap">
                                  <p className="leading-[20px] whitespace-pre">Article</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Item 2 */}
                          <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-[180px]">
                            <div className="h-[101px] pointer-events-none relative rounded-[12px] shrink-0 w-full" data-name="image 1">
                              <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[12px] size-full" src="figma:asset/6334371d0abcb5c8970c6354f212721eece4cd69.png" />
                              <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 rounded-[12px]" />
                            </div>
                            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                              <p className="font-['Space_Grotesk:Regular',_sans-serif] font-normal leading-[20px] min-w-full relative shrink-0 text-[#d6dbdb] text-[14px]" style={{ width: "min-content" }}>
                                Similar themes exploration
                              </p>
                              <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
                                <div className="overflow-clip relative rounded-[100px] shrink-0 size-[16px]">
                                  <div className="absolute aspect-[69/69] left-0 right-0 top-0" data-name="vimeo_icon.jpeg">
                                    <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src="figma:asset/25693fc439038caa955e91934030c4f29402343c.png" />
                                  </div>
                                </div>
                                <div className="flex flex-col font-['Space_Grotesk:Regular',_sans-serif] font-normal justify-center leading-[0] opacity-70 relative shrink-0 text-[#778888] text-[13px] text-nowrap">
                                  <p className="leading-[20px] whitespace-pre">Video</p>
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
                                  <p className="leading-[20px] whitespace-pre">Resources</p>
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
                                Reference materials
                              </p>
                              <div className="content-stretch flex gap-[5px] items-center relative shrink-0">
                                <div className="overflow-clip relative rounded-[100px] shrink-0 size-[16px] bg-[#778888]">
                                </div>
                                <div className="flex flex-col font-['Space_Grotesk:Regular',_sans-serif] font-normal justify-center leading-[0] opacity-70 relative shrink-0 text-[#778888] text-[13px] text-nowrap">
                                  <p className="leading-[20px] whitespace-pre">Reference</p>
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
              {/* Border with spiral color */}
              <div 
                aria-hidden="true" 
                className="absolute border-2 border-solid inset-0 pointer-events-none rounded-[32px]" 
                style={{ borderColor: spiralColor }}
              />
            </div>
          </div>

          {/* Original Content Section */}
          <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative w-full">
            {/* AI Generated Title - Not Editable */}
            <div className="font-['Instrument_Serif:Regular',_sans-serif] leading-[32px] text-[#e5e3de] text-[32px] tracking-[0.5px] uppercase w-full">
              <p className="overflow-hidden" style={{ height: '64px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                {editableTitle}
              </p>
            </div>
            
            {/* Editable Body - Click to open keyboard */}
            <div
              className="w-full cursor-text min-h-[200px]"
              onClick={(e) => {
                e.stopPropagation();
                if (!isKeyboardOpen) {
                  setIsKeyboardOpen(true);
                }
              }}
            >
              <textarea
                ref={textareaRef}
                value={editableBody}
                onChange={(e) => setEditableBody(e.target.value)}
                className="font-['IBM_Plex_Sans:Regular',_sans-serif] leading-[24px] opacity-40 text-[18px] text-white w-full h-full bg-transparent border-none outline-none resize-none min-h-[200px]"
                placeholder="Type your note here..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section with gradient - Full width background */}
      <div 
        className="absolute bottom-0 left-0 w-full transition-all duration-300 ease-out"
        style={{
          background: `linear-gradient(to bottom, rgba(7,8,8,0) 0%, ${spiralColor} 84.116%)`,
          height: isKeyboardOpen ? '430px' : '110px'
        }}
      >
        {/* Centered container for controls with max width constraint */}
        <div className="relative w-full h-full flex flex-col items-center">
          {/* Close/Add buttons - centered with max width, positioned closer to keyboard */}
          <div 
            className="relative transition-all duration-300 ease-out"
            style={{
              position: 'absolute',
              bottom: isKeyboardOpen ? '340px' : '34px', // Closer to keyboard (430-90=340) or above home indicator
              left: '50%',
              transform: 'translateX(-50%)',
              width: '100%',
              maxWidth: '650px'
            }}
          >
            <div className="overflow-clip size-full">
              <div className="box-border content-stretch flex flex-col gap-[4px] items-start px-[16px] py-[12px] relative w-full">
                <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full">
                  <div className="basis-0 grow min-h-px min-w-px relative rounded-[20px] shrink-0">
                    <div className="flex flex-row items-center size-full">
                      <div className="box-border content-stretch flex items-center justify-between p-[6px] relative w-full">
                        {/* Close button with dynamic spiral color */}
                        <button
                          onClick={onClose}
                          className="box-border content-stretch flex gap-[4px] items-center justify-center p-[8px] relative rounded-[16px] shrink-0 size-[40px] transition-colors"
                          style={{
                            backgroundColor: spiralColor
                          }}
                          onMouseEnter={(e) => {
                            // Darken the color on hover
                            const hoverColor = spiralColor === '#6538ee' ? '#5429cc' : 
                                             spiralColor === '#4CAF50' ? '#388E3C' : 
                                             spiralColor === '#E91E63' ? '#C2185B' : spiralColor;
                            e.currentTarget.style.backgroundColor = hoverColor;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = spiralColor;
                          }}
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
            
          {/* Home Indicator - full width, only show when keyboard is closed */}
          {!isKeyboardOpen && (
            <div 
              className="absolute h-[34px] w-full"
              style={{
                bottom: '0px',
                left: '0',
                right: '0'
              }}
            >
              <div className="absolute bottom-[8px] flex h-[5px] items-center justify-center translate-x-[-50%] w-[144px]" style={{ left: "calc(50% + 0.5px)" }}>
                <div className="flex-none rotate-[180deg] scale-y-[-100%]">
                  <div className="bg-white h-[5px] rounded-[100px] w-[144px]" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Keyboard - centered with max width constraint and proper gaps */}
      <div 
        className={`absolute left-1/2 transform -translate-x-1/2 content-stretch flex flex-col gap-[10px] items-center transition-all duration-300 ease-out ${
          isKeyboardOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full pointer-events-none'
        }`}
        style={{
          bottom: isKeyboardOpen ? '8px' : '8px', // Small gap from bottom for home indicator space
          width: '100%',
          maxWidth: '650px',
          paddingLeft: '12px',
          paddingRight: '12px'
        }}
      >
        <div className="box-border content-stretch flex flex-col items-center pb-[2px] pt-[11px] px-0 relative shrink-0 w-full">
          {/* Background with proper blur effect */}
          <div 
            className="absolute inset-0 rounded-[27px] backdrop-blur-xl"
            style={{ 
              backgroundColor: 'rgba(24, 24, 26, 0.8)'
            }} 
          />
          
          {/* Autocorrection Bar */}
          <div className="box-border content-stretch flex items-start overflow-clip pb-[13px] pt-[8px] px-0 relative shrink-0 w-full">
            <div className="basis-0 grow min-h-px min-w-px relative shrink-0">
              <div className="flex flex-row items-center size-full">
                <div className="box-border content-stretch flex gap-[20px] items-center px-[22px] py-0 relative w-full">
                  <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
                    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[4.6px] shrink-0">
                      <div className="absolute flex flex-col font-['SF_Pro:Regular',_sans-serif] font-normal inset-0 justify-center leading-[0] overflow-ellipsis overflow-hidden text-[17px] text-center text-nowrap text-white tracking-[-0.43px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[22px] overflow-ellipsis overflow-hidden">"The"</p>
                      </div>
                    </div>
                  </div>
                  <div className="box-border content-stretch flex h-[25px] items-center justify-center px-[2px] py-0 relative shrink-0">
                    <div className="bg-[#333333] h-full opacity-10 shrink-0 w-px" />
                  </div>
                  <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
                    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[4.6px] shrink-0">
                      <div className="absolute flex flex-col font-['SF_Pro:Regular',_sans-serif] font-normal inset-0 justify-center leading-[0] overflow-ellipsis overflow-hidden text-[17px] text-center text-nowrap text-white tracking-[-0.43px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[22px] overflow-ellipsis overflow-hidden">the</p>
                      </div>
                    </div>
                  </div>
                  <div className="box-border content-stretch flex h-[25px] items-center justify-center px-[2px] py-0 relative shrink-0">
                    <div className="bg-[#333333] h-full opacity-10 shrink-0 w-px" />
                  </div>
                  <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
                    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[4.6px] shrink-0">
                      <div className="absolute flex flex-col font-['SF_Pro:Regular',_sans-serif] font-normal inset-0 justify-center leading-[0] overflow-ellipsis overflow-hidden text-[17px] text-center text-nowrap text-white tracking-[-0.43px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[22px] overflow-ellipsis overflow-hidden">to</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Keyboard Layout */}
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
                  {/* Shift Key */}
                  <div className="h-[42px] relative rounded-[8.5px] shrink-0 w-[45px]">
                    <div className="absolute backdrop-blur-sm bg-[rgba(69,69,69,0.9)] inset-0 rounded-[8.5px] border border-[rgba(255,255,255,0.1)]" />
                    <div className="absolute flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-0 text-[#a6a6a6] text-[23px] text-center translate-y-[-50%] uppercase" style={{ top: "calc(50% - 1px)" }}>
                      <p className="leading-[28px]">􀆝</p>
                    </div>
                  </div>
                  
                  {/* Letters */}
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
                  
                  {/* Delete Key */}
                  <div className="h-[42px] relative rounded-[8.5px] shrink-0 w-[45px]">
                    <div className="absolute backdrop-blur-sm bg-[rgba(69,69,69,0.9)] inset-0 rounded-[8.5px] border border-[rgba(255,255,255,0.1)]" />
                    <div className="absolute flex flex-col font-['SF_Compact:Regular',_sans-serif] font-[457.9] justify-center leading-[0] left-0 right-0 text-[#a6a6a6] text-[23px] text-center translate-y-[-50%] uppercase" style={{ top: "calc(50% - 1px)" }}>
                      <p className="leading-[28px]">􁂈</p>
                    </div>
                  </div>
                </div>

                {/* Row 4: 123/ABC + Space + Return */}
                <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full">
                  {/* Keyboard Switch */}
                  <div className="h-[42px] relative rounded-[8.5px] shrink-0 w-[92.25px]">
                    <div className="absolute backdrop-blur-sm bg-[rgba(69,69,69,0.9)] bottom-0 left-0 right-[0.25px] rounded-[8.5px] top-0 border border-[rgba(255,255,255,0.1)]" />
                    <div className="absolute flex flex-col font-['SF_Compact_Rounded:Regular',_sans-serif] justify-center leading-[0] left-[-2px] not-italic right-[-1.75px] text-[#a6a6a6] text-[18px] text-center translate-y-[-50%]" style={{ top: "calc(50% - 0.5px)" }}>
                      <p className="leading-[21px]">ABC</p>
                    </div>
                  </div>
                  
                  {/* Space */}
                  <div className="basis-0 content-stretch flex gap-[10px] grow items-center min-h-px min-w-px relative rounded-[8.5px] shrink-0">
                    <div className="basis-0 grow h-[42px] min-h-px min-w-px relative rounded-[8.5px] shrink-0">
                      <div className="absolute backdrop-blur-sm bg-[rgba(69,69,69,0.9)] bottom-0 left-0 right-[-0.5px] rounded-[8.5px] top-0 border border-[rgba(255,255,255,0.1)]" />
                    </div>
                  </div>
                  
                  {/* Return/Done */}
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