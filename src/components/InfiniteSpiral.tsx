import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { TextT, WaveSine, Play, Link } from 'phosphor-react';
import svgPaths from '../imports/svg-jkl8ughwzq';
import videoSvgPaths from '../imports/svg-z2dk69yyw5';
import figmaTextSvgPaths from '../imports/svg-wog77s9o0k';
import imgAirbnbn from "figma:asset/31a60c48e14ab2409792068b893ad2f89fe32ee0.png";
import imgBooking from "figma:asset/5b3cfe90479339cd9b6b0ce3a3f984507fb58a07.png";
import imgSymbolPng from "figma:asset/af6f06778b34a6b7844168f257fff50611bc7dd9.png";
import imgNotionLogoPng from "figma:asset/23a11437c28415bfa007206f337f8574e5be755d.png";
import imgFigmaElementsIconJpeg from "figma:asset/3085d03acb89ceb3ee706be95dabf37faf78e821.png";
import imgIconJpeg from "figma:asset/18a08bcf7fd7a44c933a9f5f4e3ac5febbbbfaa2.png";

interface InfiniteSpiralProps {
  scale?: number;
  spiralVariant?: number; // 0, 1, or 2 for different spiral content arrangements
  isOverviewMode?: boolean; // Hide preview circle in overview mode
  isSpiralAnimating?: boolean; // Add subtle animation during spiral transitions
  spiralRotation?: number; // Rotation angle for smooth spiral transitions
  spiralScrollOffset?: number; // Additional scroll offset for settling animation
  manualScrollOffset?: number; // Manual scroll offset from scroll bar
  currentSpiralIndex?: number; // Current spiral index for color coding
  isOverlayOpen?: boolean; // External overlay state
  onOverlayOpenChange?: (isOpen: boolean) => void; // External overlay state setter
  onOverlayContentChange?: (content: any) => void; // External overlay content setter
}

export default function InfiniteSpiral({ scale = 1, spiralVariant = 0, isOverviewMode = false, isSpiralAnimating = false, spiralRotation = 0, spiralScrollOffset = 0, manualScrollOffset = 0, currentSpiralIndex = 0, isOverlayOpen: externalIsOverlayOpen = false, onOverlayOpenChange, onOverlayContentChange }: InfiniteSpiralProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const lastTouchY = useRef(0);
  const velocity = useRef(0);
  const animationFrame = useRef<number>();
  const [currentPreviewIndex, setCurrentPreviewIndex] = useState(0);
  const [isPreviewBouncing, setIsPreviewBouncing] = useState(false);
  const debounceTimeout = useRef<NodeJS.Timeout>();
  const lastScrollUpdate = useRef(0);
  
  // Touch interaction states
  const [touchedCircleId, setTouchedCircleId] = useState<string | null>(null);
  const [originalPreviewIndex, setOriginalPreviewIndex] = useState<number | null>(null);
  const [touchedCircleScale, setTouchedCircleScale] = useState(1);
  const [isCircleTouched, setIsCircleTouched] = useState(false);
  
  // Drag interaction states
  const [draggedCircle, setDraggedCircle] = useState<{
    id: string;
    content: any;
    colors: any;
    originalPosition: { x: number; y: number };
    currentPosition: { x: number; y: number };
    circleSize: number;
    isDragging: boolean;
    spiralIndex: number; // Add spiral index to preserve logo identity
  } | null>(null);

  
  // Use external overlay state if provided, otherwise use internal state
  const isOverlayOpen = externalIsOverlayOpen;
  const setIsOverlayOpen = onOverlayOpenChange || (() => {});
  const [previewScale, setPreviewScale] = useState(1);
  const [showDragPrompt, setShowDragPrompt] = useState(false);
  const [outlineRotationSpeed, setOutlineRotationSpeed] = useState(3);
  
  // Scale is now handled by the parent container transform for consistency

  // Spiral color mapping - optimized for white text contrast
  const getSpiralColor = (spiralIndex: number) => {
    switch (spiralIndex) {
      case 0: return '#6538ee'; // violet (existing)
      case 1: return '#4CAF50'; // darker green for better contrast
      case 2: return '#E91E63'; // darker pink for better contrast
      default: return '#6538ee';
    }
  };
  
  // Enhanced sound data with varied content and transcripts
  const generateSoundData = (index: number) => {
    const soundTypes = [
      { 
        duration: '2:34', 
        waveform: [0.2, 0.8, 0.4, 0.9, 0.6, 0.3, 0.7, 0.5, 0.8, 0.1, 0.9, 0.4, 0.6, 0.7, 0.3, 0.8, 0.2, 0.9, 0.5, 0.4], 
        title: 'Ambient Piano',
        transcript: 'So I was thinking about our next project and how we could improve the user experience flow. There are several key areas where we need to focus our attention...'
      },
      { 
        duration: '0:58', 
        waveform: [0.1, 0.3, 0.7, 0.5, 0.9, 0.2, 0.8, 0.4, 0.6, 0.7, 0.3, 0.9, 0.1, 0.5, 0.8, 0.4, 0.6, 0.2, 0.7, 0.9], 
        title: 'Voice Note',
        transcript: 'Hey team, just a quick reminder about the meeting tomorrow at 3 PM. Please bring your design mockups and we will review them together during the session.'
      },
      { 
        duration: '4:12', 
        waveform: [0.4, 0.6, 0.8, 0.3, 0.9, 0.5, 0.2, 0.7, 0.6, 0.8, 0.1, 0.9, 0.4, 0.7, 0.3, 0.8, 0.5, 0.6, 0.2, 0.9], 
        title: 'Podcast Clip',
        transcript: 'Welcome back to our design podcast. Today we are discussing the future of user interface design and how artificial intelligence is changing the creative landscape.'
      },
      { 
        duration: '1:47', 
        waveform: [0.7, 0.3, 0.9, 0.5, 0.2, 0.8, 0.4, 0.6, 0.9, 0.1, 0.7, 0.5, 0.8, 0.3, 0.6, 0.9, 0.2, 0.7, 0.4, 0.8], 
        title: 'Indie Track',
        transcript: 'The new design system components are working beautifully. I think we have found the perfect balance between functionality and visual appeal for our users.'
      },
      { 
        duration: '3:28', 
        waveform: [0.5, 0.8, 0.2, 0.9, 0.4, 0.7, 0.6, 0.3, 0.8, 0.5, 0.9, 0.1, 0.7, 0.4, 0.8, 0.6, 0.3, 0.9, 0.2, 0.7], 
        title: 'Nature Sounds',
        transcript: 'This morning walk gave me so many ideas for our next creative project. Sometimes stepping away from the screen helps generate the best solutions.'
      },
      { 
        duration: '0:42', 
        waveform: [0.8, 0.4, 0.9, 0.6, 0.2, 0.7, 0.5, 0.8, 0.3, 0.9, 0.4, 0.6, 0.7, 0.2, 0.8, 0.5, 0.9, 0.3, 0.6, 0.7], 
        title: 'Notification',
        transcript: 'Quick update: the client loved our latest presentation. They want to move forward with the proposed timeline and are excited about the final result.'
      },
      { 
        duration: '5:16', 
        waveform: [0.3, 0.7, 0.5, 0.9, 0.2, 0.8, 0.4, 0.6, 0.9, 0.3, 0.7, 0.5, 0.8, 0.2, 0.6, 0.9, 0.4, 0.7, 0.3, 0.8], 
        title: 'Jazz Session',
        transcript: 'Let me walk you through the new prototype features. First, we have improved the navigation menu, then enhanced the search functionality, and added better filtering options.'
      },
      { 
        duration: '2:03', 
        waveform: [0.6, 0.9, 0.3, 0.8, 0.5, 0.2, 0.7, 0.4, 0.9, 0.6, 0.3, 0.8, 0.5, 0.7, 0.2, 0.9, 0.4, 0.8, 0.6, 0.3], 
        title: 'Meeting Recording',
        transcript: 'The research data shows that users prefer our new interaction patterns. We should implement these changes across all our digital touchpoints for consistency.'
      },
      { 
        duration: '1:29', 
        waveform: [0.9, 0.2, 0.7, 0.5, 0.8, 0.4, 0.6, 0.9, 0.3, 0.7, 0.5, 0.8, 0.2, 0.6, 0.9, 0.4, 0.7, 0.3, 0.8, 0.5], 
        title: 'Audio Message',
        transcript: 'Just finished reviewing the wireframes. Everything looks great, but I think we need to adjust the spacing in the header section for better mobile optimization.'
      },
      { 
        duration: '6:45', 
        waveform: [0.4, 0.8, 0.6, 0.2, 0.9, 0.5, 0.7, 0.3, 0.8, 0.6, 0.4, 0.9, 0.2, 0.7, 0.5, 0.8, 0.3, 0.6, 0.9, 0.4], 
        title: 'Interview',
        transcript: 'Our conversation today covers the evolution of design thinking, emerging trends in user experience, and how technology continues to shape creative processes.'
      }
    ];
    return soundTypes[index % soundTypes.length];
  };

  // Base content types with more dynamic variety
  const baseContentTypes = [
    // Images (20 items)
    { type: 'image', data: 'https://images.unsplash.com/photo-1644224076179-31d622e21511?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNEJTIwcmVuZGVyfGVufDF8fHx8MTc1OTM2Mzk0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'text', data: 'dynamic' }, // Will use generateTextNote()
    { type: 'image', data: 'https://images.unsplash.com/photo-1662967221311-1153979919a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjAzRCUyMHNoYXBlc3xlbnwxfHx8fDE3NTkzNjM5NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'sound', data: 'dynamic' }, // Will use generateSoundData()
    { type: 'video', data: 'https://images.unsplash.com/photo-1731533621924-efa45b8f48a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGNyeXN0YWwlMjByZW5kZXJ8ZW58MXx8fHwxNzU5MzYzOTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'link', data: 'dynamic' }, // Will use generateLinkUrl()
    { type: 'text', data: 'dynamic' },
    { type: 'image', data: 'https://images.unsplash.com/photo-1718635399220-6cc16fe6b313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHNwaGVyZSUyMDNEfGVufDF8fHx8MTc1OTM2Mzk0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'sound', data: 'dynamic' },
    { type: 'video', data: 'https://images.unsplash.com/photo-1692704983632-42d3fe9d367e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwM0QlMjBhcnR8ZW58MXx8fHwxNzU5MzYzOTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'link', data: 'dynamic' },
    { type: 'text', data: 'dynamic' },
    { type: 'image', data: 'https://images.unsplash.com/photo-1681863365659-51faf878b73a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGdyYWRpZW50JTIwcmVuZGVyfGVufDF8fHx8MTc1OTM2Mzk1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'sound', data: 'dynamic' },
    { type: 'video', data: 'https://images.unsplash.com/photo-1688747656969-0ac8f4301026?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNEJTIwY3ViZXxlbnwxfHx8fDE3NTkzNjM5NTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'link', data: 'dynamic' },
    { type: 'text', data: 'dynamic' },
    { type: 'image', data: 'https://images.unsplash.com/photo-1635399860495-2a2802a6df5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGhvbG9ncmFwaGljJTIwYXJ0fGVufDF8fHx8MTc1OTM2Mzk1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'sound', data: 'dynamic' },
    { type: 'video', data: 'https://images.unsplash.com/photo-1717096761806-f104fba1f182?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHdpcmVmcmFtZSUyMDNEfGVufDF8fHx8MTc1OTM2Mzk1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'link', data: 'dynamic' },
    { type: 'text', data: 'dynamic' },
    { type: 'image', data: 'https://images.unsplash.com/photo-1740250121739-708f3d36197b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGxpcXVpZCUyMHJlbmRlcnxlbnwxfHx8fDE3NTkzNjM5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'sound', data: 'dynamic' },
    { type: 'video', data: 'https://images.unsplash.com/photo-1658702983847-e974f4ed2d55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbGxpYyUyMDNEJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzU5MzYzOTUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'link', data: 'dynamic' },
    { type: 'text', data: 'dynamic' },
    { type: 'image', data: 'https://images.unsplash.com/photo-1725457878209-4228a5fa00da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMG5lb24lMjBhYnN0cmFjdHxlbnwxfHx8fDE3NTkzNjM5NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'sound', data: 'dynamic' },
    { type: 'video', data: 'https://images.unsplash.com/photo-1646875979841-6c01342c676a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwM0QlMjByZW5kZXJ8ZW58MXx8fHwxNzU5MzYzOTUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'link', data: 'dynamic' },
    { type: 'text', data: 'dynamic' },
    { type: 'image', data: 'https://images.unsplash.com/photo-1727529882646-b2bd1a2a6847?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGdlb21ldHJpYyUyMHBhdHRlcm58ZW58MXx8fHwxNzU5MzYzOTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'sound', data: 'dynamic' },
    { type: 'video', data: 'https://images.unsplash.com/photo-1736843638421-9c3770d28c91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNEJTIwd2F2ZXN8ZW58MXx8fHwxNzU5MzYzOTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'link', data: 'dynamic' },
    { type: 'text', data: 'dynamic' },
    { type: 'image', data: 'https://images.unsplash.com/photo-1646995931586-076b80286a8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHBvbHlnb24lMjBhcnR8ZW58MXx8fHwxNzU5MzYzOTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'sound', data: 'dynamic' },
    { type: 'video', data: 'https://images.unsplash.com/photo-1665663414346-54ddd03af9b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMDNEfGVufDF8fHx8MTc1OTM2NDA3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'link', data: 'dynamic' },
    { type: 'text', data: 'dynamic' },
    { type: 'image', data: 'https://images.unsplash.com/photo-1697446862453-6b318ec6e497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGFic3RyYWN0JTIwc2N1bHB0dXJlfGVufDF8fHx8MTc1OTM2NDA3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'sound', data: 'dynamic' },
    { type: 'video', data: 'https://images.unsplash.com/photo-1722778610349-e3c02e277ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwM0QlMjBhcnR8ZW58MXx8fHwxNzU5MzY0MDgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
    { type: 'link', data: 'dynamic' }
  ];

  // Randomization utility with deterministic seed
  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  // Shuffle array using seeded randomization for consistent results
  const shuffleArray = <T extends any>(array: T[], seed: number): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(seededRandom(seed + i) * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Create randomized arrangements for each spiral variant
  const getContentTypes = (variant: number) => {
    // Use variant as base seed for consistent randomization per spiral
    const baseSeed = variant * 12345;
    
    switch (variant) {
      case 1: // Creative spiral - randomized but with more visual content bias
        // Create multiple copies of visual content for higher probability
        const creativeBase = [
          ...baseContentTypes.filter(item => item.type === 'image' || item.type === 'video'),
          ...baseContentTypes.filter(item => item.type === 'image' || item.type === 'video'), // Double visual content
          ...baseContentTypes.filter(item => item.type !== 'image' && item.type !== 'video')
        ];
        return shuffleArray(creativeBase, baseSeed);
        
      case 2: // Professional spiral - randomized but with more text/link bias
        // Create multiple copies of text/link content for higher probability
        const professionalBase = [
          ...baseContentTypes.filter(item => item.type === 'text' || item.type === 'link'),
          ...baseContentTypes.filter(item => item.type === 'text' || item.type === 'link'), // Double text/link content
          ...baseContentTypes.filter(item => item.type !== 'text' && item.type !== 'link')
        ];
        return shuffleArray(professionalBase, baseSeed + 1000);
        
      default: // Original spiral - fully randomized
        return shuffleArray(baseContentTypes, baseSeed + 2000);
    }
  };

  const contentTypes = getContentTypes(spiralVariant);
  
  // Smooth transition when spiral variant changes
  const prevSpiralVariant = useRef(spiralVariant);
  useEffect(() => {
    if (prevSpiralVariant.current !== spiralVariant) {
      // Keep the current scroll position to maintain visual continuity
      // The content will change but the spiral position stays the same
      prevSpiralVariant.current = spiralVariant;
    }
  }, [spiralVariant]);

  // Figma design specific colors for content types
  const getContentTypeColor = (contentType: string) => {
    switch (contentType) {
      case 'text':
        return { bg: '#0e1010', icon: '#C2FD64' }; // Bright green from Figma
      case 'link':
        return { bg: '#0e1010', icon: '#FFFA6C' }; // Bright yellow from Figma  
      case 'sound':
        return { bg: '#0e1010', icon: '#FF925A' }; // Bright orange from Figma
      case 'day-splitter':
        return { bg: 'transparent', icon: '#ffffff' }; // White for day splitter
      default:
        return { bg: '#2a1f24', icon: '#ffffff' }; // Default for image/video
    }
  };

  // Generate random colors for non-image content (for preview circle only)
  const getRandomColor = (seed: number) => {
    const colors = [
      { bg: '#2563eb', text: '#ffffff' }, // Blue
      { bg: '#dc2626', text: '#ffffff' }, // Red
      { bg: '#059669', text: '#ffffff' }, // Green
      { bg: '#7c3aed', text: '#ffffff' }, // Purple
      { bg: '#ea580c', text: '#ffffff' }, // Orange
      { bg: '#0891b2', text: '#ffffff' }, // Teal
      { bg: '#be185d', text: '#ffffff' }, // Pink
      { bg: '#4338ca', text: '#ffffff' }, // Indigo
      { bg: '#ca8a04', text: '#ffffff' }, // Yellow
      { bg: '#16a34a', text: '#ffffff' }, // Lime
      { bg: '#c2410c', text: '#ffffff' }, // Amber
      { bg: '#9333ea', text: '#ffffff' }, // Violet
    ];
    return colors[seed % colors.length];
  };

  // Generate realistic dates for day splitters (center = most recent)
  const generateDayData = (index: number) => {
    const baseDate = new Date(2025, 9, 2); // October 2, 2025 (most recent at center)
    const daysToSubtract = Math.floor(index * 0.7); // Move backwards in time as we go outward
    const date = new Date(baseDate.getTime() - daysToSubtract * 24 * 60 * 60 * 1000);
    
    const day = date.getDate();
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const dateNum = date.getDate();
    
    return {
      day: day.toString(),
      monthDay: `${month}, ${dateNum}`
    };
  };

  // Figma components for different content types
  const FigmaDaySplitter = ({ index }: { index: number }) => {
    const dateData = generateDayData(index);
    const spiralColor = getSpiralColor(currentSpiralIndex);
    
    return (
      <div className="relative rounded-[100px] size-full" data-name="day-splitter">
        <div className="flex flex-col items-center justify-center size-full">
          <div className="box-border content-stretch flex flex-col gap-[5px] items-center justify-center overflow-clip px-[18px] py-[22px] relative size-full text-center text-nowrap">
            <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[32px]" style={{ fontFamily: "'EB Garamond', serif", fontWeight: 'normal', color: spiralColor }}>
              <p className="leading-[24px] text-nowrap whitespace-pre">{dateData.day}</p>
            </div>
            <p className="leading-[20px] not-italic relative shrink-0 text-[#778888] text-[14px] whitespace-pre" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              {dateData.monthDay}
            </p>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border-2 border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[100px]" />
      </div>
    );
  };

  const FigmaTextElement = ({ index }: { index: number }) => {
    const textNote = generateTextNote(index);
    
    return (
      <div className="relative bg-[#0e1010] box-border content-stretch flex gap-[5px] items-center justify-center p-[9px] rounded-[32px] size-full" data-name="text">
        <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[32px]" />
        <p 
          className="-webkit-box basis-0 bg-clip-text bg-gradient-to-b font-medium from-[#e5e3de] grow leading-[16px] min-h-px min-w-px not-italic overflow-hidden relative shrink-0 text-[13px] text-center to-[rgba(229,227,222,0)]" 
          style={{ 
            WebkitTextFillColor: "transparent", 
            fontFamily: "'IBM Plex Sans', sans-serif",
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            wordBreak: 'break-word'
          }}
        >
          {textNote}
        </p>
        {/* Green text icon badge */}
        <div className="absolute bg-[#c2fd64] right-[-6.54px] rounded-[100px] size-[36px] top-[-6px]">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[5px] items-center justify-center overflow-clip px-[14px] py-[18px] relative size-[36px]">
            <div className="relative shrink-0 size-[20px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <g clipPath="url(#clip0_72_3256)">
                  <path d="M10 4.375V15.625" stroke="#010101" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                  <path d={figmaTextSvgPaths.p2659f800} stroke="#010101" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                  <path d="M7.49998 15.625H12.5" stroke="#010101" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                </g>
                <defs>
                  <clipPath id="clip0_72_3256">
                    <rect fill="white" height="20" width="20" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const FigmaVoiceNote = ({ index }: { index: number }) => {
    const soundData = generateSoundData(index);
    
    return (
      <div className="bg-[#0e1010] relative rounded-[32px] size-full" data-name="voice-note">
        <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[32px]" />
        <div className="flex flex-col items-center justify-center size-full">
          <div className="box-border content-stretch flex flex-col items-center justify-center p-[9px] relative size-full">
            {/* 3 lines of transcription preview with truncate on top */}
            <p 
              className="-webkit-box bg-clip-text bg-gradient-to-b font-medium from-[#e5e3de] leading-[16px] min-w-full not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[13px] text-center to-[rgba(229,227,222,0)]" 
              style={{ 
                WebkitTextFillColor: "transparent", 
                fontFamily: "'IBM Plex Sans', sans-serif",
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                wordBreak: 'break-word',
                width: "min-content"
              }}
            >
              {soundData.transcript}
            </p>
            {/* Random duration timing below transcript */}
            <p 
              className="-webkit-box font-normal leading-[20px] min-w-full not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#778888] text-[14px] text-center" 
              style={{ 
                fontFamily: "'IBM Plex Sans', sans-serif",
                width: "min-content"
              }}
            >
              {soundData.duration}
            </p>
            {/* Orange waveform icon badge */}
            <div className="absolute bg-[#ff925a] right-[-8.54px] rounded-[100px] size-[40px] top-[-8px]">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[5px] items-center justify-center overflow-clip px-[16px] py-[20px] relative size-[40px]">
                <div className="relative shrink-0 size-[20px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g clipPath="url(#clip0_72_3262)">
                      <path d="M3.75 7.5V12.5" stroke="#010101" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                      <path d="M6.875 2.5V17.5" stroke="#010101" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                      <path d="M10 5V15" stroke="#010101" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                      <path d="M13.125 7.5V12.5" stroke="#010101" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                      <path d="M16.25 6.25V13.75" stroke="#010101" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                    </g>
                    <defs>
                      <clipPath id="clip0_72_3262">
                        <rect fill="white" height="20" width="20" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const FigmaLinkElement = ({ index }: { index: number }) => {
    const linkUrl = generateLinkUrl(index);
    const companyData = generateLinkData(index);
    // Show domain only for cleaner look
    const domain = linkUrl.split('/')[0];
    
    return (
      <div className="relative size-full" data-name="link">
        {/* Figma logo image background */}
        <div 
          className="absolute inset-0 rounded-[100px] overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: companyData.bgColor }}
        >
          {/* Company logo image */}
          <div className="relative w-full h-full flex items-center justify-center">
            {companyData.name === 'Notion' ? (
              // Notion needs special padding as per Figma design
              <div className="w-[82%] h-[82%] relative">
                <img 
                  src={companyData.image} 
                  alt={companyData.name}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                />
              </div>
            ) : (
              // All other logos fill the full container
              <img 
                src={companyData.image} 
                alt={companyData.name}
                className="absolute inset-0 w-full h-full object-contain pointer-events-none"
              />
            )}
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-[100px]" />
        
        {/* Yellow link icon badge - positioned outside the circle container */}
        <div className="absolute bg-[#fffa6c] right-[-6.34px] rounded-[100px] size-[36px] top-[-6px] z-10">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[5px] items-center justify-center overflow-clip px-[14px] py-[18px] relative size-[36px]">
            <div className="relative shrink-0 size-[20px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <g clipPath="url(#clip0_72_3270)">
                  <path d={figmaTextSvgPaths.p17703200} stroke="#010101" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                  <path d={figmaTextSvgPaths.p1607b70} stroke="#010101" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                </g>
                <defs>
                  <clipPath id="clip0_72_3270">
                    <rect fill="white" height="20" width="20" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Figma design icon components
  const FigmaTextIcon = ({ size, color }: { size: number; color: string }) => (
    <svg width={size} height={size} fill="none" preserveAspectRatio="none" viewBox="0 0 37 37">
      <g clipPath="url(#clip0_38_45)">
        <path d="M18.0873 7.91316V28.2613" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2609" />
        <path d={svgPaths.p1d421900} stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2609" />
        <path d="M13.5654 28.2613H22.609" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2609" />
      </g>
      <defs>
        <clipPath id="clip0_38_45">
          <rect fill="white" height="36.1745" width="36.1745" />
        </clipPath>
      </defs>
    </svg>
  );

  const FigmaLinkIcon = ({ size, color }: { size: number; color: string }) => (
    <svg width={size} height={size} fill="none" preserveAspectRatio="none" viewBox="0 0 37 37">
      <g clipPath="url(#clip0_38_32)">
        <path d={svgPaths.p2b74a100} stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.26589" />
        <path d={svgPaths.p11adcc00} stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.26589" />
      </g>
      <defs>
        <clipPath id="clip0_38_32">
          <rect fill="white" height="36.2542" width="36.2542" />
        </clipPath>
      </defs>
    </svg>
  );

  const FigmaSoundIcon = ({ size, color }: { size: number; color: string }) => (
    <svg width={size} height={size} fill="none" preserveAspectRatio="none" viewBox="0 0 37 37">
      <g clipPath="url(#clip0_38_37)">
        <path d="M6.795 13.59V22.65" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M12.4575 4.53V31.71" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M18.12 9.06V27.18" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M23.7825 13.59V22.65" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        <path d="M29.445 11.325V24.915" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </g>
      <defs>
        <clipPath id="clip0_38_37">
          <rect fill="white" height="36.24" width="36.24" />
        </clipPath>
      </defs>
    </svg>
  );

  // Extensive collection of unique abstract 3D graphics for 3+ complete spiral spins (72 unique images) - KEPT FOR REFERENCE
  const sampleImages = [
    // Core Collection (24 images)
    'https://images.unsplash.com/photo-1644224076179-31d622e21511?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNEJTIwcmVuZGVyfGVufDF8fHx8MTc1OTM2Mzk0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Abstract 3D render
    'https://images.unsplash.com/photo-1662967221311-1153979919a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjAzRCUyMHNoYXBlc3xlbnwxfHx8fDE3NTkzNjM5NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Geometric 3D shapes
    'https://images.unsplash.com/photo-1731533621924-efa45b8f48a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGNyeXN0YWwlMjByZW5kZXJ8ZW58MXx8fHwxNzU5MzYzOTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D crystal render
    'https://images.unsplash.com/photo-1718635399220-6cc16fe6b313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHNwaGVyZSUyMDNEfGVufDF8fHx8MTc1OTM2Mzk0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Abstract sphere 3D
    'https://images.unsplash.com/photo-1692704983632-42d3fe9d367e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwM0QlMjBhcnR8ZW58MXx8fHwxNzU5MzYzOTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Minimalist 3D art
    'https://images.unsplash.com/photo-1681863365659-51faf878b73a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGdyYWRpZW50JTIwcmVuZGVyfGVufDF8fHx8MTc1OTM2Mzk1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D gradient render
    'https://images.unsplash.com/photo-1688747656969-0ac8f4301026?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNEJTIwY3ViZXxlbnwxfHx8fDE3NTkzNjM5NTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Abstract 3D cube
    'https://images.unsplash.com/photo-1635399860495-2a2802a6df5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGhvbG9ncmFwaGljJTIwYXJ0fGVufDF8fHx8MTc1OTM2Mzk1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D holographic art
    'https://images.unsplash.com/photo-1717096761806-f104fba1f182?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHdpcmVmcmFtZSUyMDNEfGVufDF8fHx8MTc1OTM2Mzk1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Abstract wireframe 3D
    'https://images.unsplash.com/photo-1740250121739-708f3d36197b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGxpcXVpZCUyMHJlbmRlcnxlbnwxfHx8fDE3NTkzNjM5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D liquid render
    'https://images.unsplash.com/photo-1658702983847-e974f4ed2d55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbGxpYyUyMDNEJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzU5MzYzOTUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Metallic 3D abstract
    'https://images.unsplash.com/photo-1725457878209-4228a5fa00da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMG5lb24lMjBhYnN0cmFjdHxlbnwxfHx8fDE3NTkzNjM5NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D neon abstract
    'https://images.unsplash.com/photo-1646875979841-6c01342c676a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwM0QlMjByZW5kZXJ8ZW58MXx8fHwxNzU5MzYzOTUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Futuristic 3D render
    'https://images.unsplash.com/photo-1727529882646-b2bd1a2a6847?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGdlb21ldHJpYyUyMHBhdHRlcm58ZW58MXx8fHwxNzU5MzYzOTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D geometric pattern
    'https://images.unsplash.com/photo-1736843638421-9c3770d28c91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNEJTIwd2F2ZXN8ZW58MXx8fHwxNzU5MzYzOTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Abstract 3D waves
    'https://images.unsplash.com/photo-1646995931586-076b80286a8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHBvbHlnb24lMjBhcnR8ZW58MXx8fHwxNzU5MzYzOTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D polygon art
    'https://images.unsplash.com/photo-1665663414346-54ddd03af9b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMDNEfGVufDF8fHx8MTc1OTM2NDA3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Abstract geometric 3D
    'https://images.unsplash.com/photo-1697446862453-6b318ec6e497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGFic3RyYWN0JTIwc2N1bHB0dXJlfGVufDF8fHx8MTc1OTM2NDA3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D abstract sculpture
    'https://images.unsplash.com/photo-1722778610349-e3c02e277ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwM0QlMjBhcnR8ZW58MXx8fHwxNzU5MzY0MDgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Digital 3D art
    'https://images.unsplash.com/photo-1670170903245-6c2d918e5323?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMG1pbmltYWwlMjByZW5kZXJ8ZW58MXx8fHwxNzU5MzY0MDg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D minimal render
    'https://images.unsplash.com/photo-1673497055770-cd4d4027e127?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdsYXNzJTIwM0R8ZW58MXx8fHwxNzU5MzY0MDg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Abstract glass 3D
    'https://images.unsplash.com/photo-1635321856129-af8531379f4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGZ1dHVyaXN0aWMlMjBkZXNpZ258ZW58MXx8fHwxNzU5MzY0MDkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D futuristic design
    'https://images.unsplash.com/photo-1661029537399-e76d411f5dc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxpcXVpZCUyMDNEfGVufDF8fHx8MTc1OTM2NDA5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Abstract liquid 3D
    'https://images.unsplash.com/photo-1718273383864-7f33c76781d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMG9yZ2FuaWMlMjBzaGFwZXN8ZW58MXx8fHwxNzU5MzY0MDk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D organic shapes

    // Second Spin Collection (24 additional images)
    'https://images.unsplash.com/photo-1636414637850-eb39637a2efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHJvbWUlMjAzRCUyMGFic3RyYWN0fGVufDF8fHx8MTc1OTM2NDc3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Chrome 3D abstract
    'https://images.unsplash.com/photo-1734792314923-83195abb4911?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWZsZWN0aXZlJTIwM0QlMjBzaGFwZXN8ZW58MXx8fHwxNzU5MzY0Nzc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Reflective 3D shapes
    'https://images.unsplash.com/photo-1720720011687-ec1294dd196f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJibGUlMjAzRCUyMHJlbmRlcnxlbnwxfHx8fDE3NTkzNjQ3Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Marble 3D render
    'https://images.unsplash.com/photo-1738349068598-47714d8684f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0d2lzdGVkJTIwM0QlMjBnZW9tZXRyeXxlbnwxfHx8fDE3NTkzNjQ3ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Twisted 3D geometry
    'https://images.unsplash.com/photo-1633540019329-43f3df3b9643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMDNEJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzU5MzY0Nzg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Colorful 3D abstract
    'https://images.unsplash.com/photo-1718635254136-b8cb5b2ca60b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93aW5nJTIwM0QlMjBmb3Jtc3xlbnwxfHx8fDE3NTkzNjQ3ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Flowing 3D forms
    'https://images.unsplash.com/photo-1746889028671-74515b0d7f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlzdGFsbGluZSUyMDNEJTIwc3RydWN0dXJlfGVufDF8fHx8MTc1OTM2NDc5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Crystalline 3D structure
    'https://images.unsplash.com/photo-1755076539245-42614526d518?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGglMjAzRCUyMGFic3RyYWN0fGVufDF8fHx8MTc1OTM2NDc5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Smooth 3D abstract
    'https://images.unsplash.com/photo-1696152961994-3f86b5a890a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWJyYW50JTIwM0QlMjByZW5kZXJ8ZW58MXx8fHwxNzU5MzY0Nzk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Vibrant 3D render
    'https://images.unsplash.com/photo-1759266097947-397b6b7e7440?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXJ2ZWQlMjAzRCUyMGRlc2lnbnxlbnwxfHx8fDE3NTkzNjQ4MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Curved 3D design
    'https://images.unsplash.com/photo-1706466614730-855420835cdd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXllcmVkJTIwM0QlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NTkzNjQ4MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Layered 3D abstract
    'https://images.unsplash.com/photo-1730808822974-b21a29d64055?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFuc3BhcmVudCUyMDNEJTIwYXJ0fGVufDF8fHx8MTc1OTM2NDgwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Transparent 3D art
    'https://images.unsplash.com/photo-1633427370898-c40eceefb26c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWJibGUlMjAzRCUyMHJlbmRlcnxlbnwxfHx8fDE3NTkzNjQ4MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Bubble 3D render
    'https://images.unsplash.com/photo-1756999223304-ca959235fb3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyYWwlMjAzRCUyMGFic3RyYWN0fGVufDF8fHx8MTc1OTM2NDgxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Spiral 3D abstract
    'https://images.unsplash.com/photo-1640775967290-221a4545325a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0d2lzdGVkJTIwbWV0YWwlMjAzRHxlbnwxfHx8fDE3NTkzNjQ4MTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Twisted metal 3D
    'https://images.unsplash.com/photo-1741642823666-be2358972252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNldGVkJTIwM0QlMjBjcnlzdGFsfGVufDF8fHx8MTc1OTM2NDgyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Faceted 3D crystal
    'https://images.unsplash.com/photo-1635742153653-479b2c8abd9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmlzbWF0aWMlMjAzRCUyMHJlbmRlcnxlbnwxfHx8fDE3NTkzNjQ4MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Prismatic 3D render
    'https://images.unsplash.com/photo-1752591037099-7397f7945d6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0dXJlZCUyMDNEJTIwc3VyZmFjZXxlbnwxfHx8fDE3NTkzNjQ4MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Textured 3D surface
    'https://images.unsplash.com/photo-1677043293161-6a3eafce0e8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGFzdGljJTIwM0QlMjBmb3Jtc3xlbnwxfHx8fDE3NTkzNjQ4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Elastic 3D forms
    'https://images.unsplash.com/photo-1758295970180-69c318772447?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldGhlcmVhbCUyMDNEJTIwZGVzaWdufGVufDF8fHx8MTc1OTM2NDgzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Ethereal 3D design
    'https://images.unsplash.com/photo-1747654805120-37869af295bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdW1pbm91cyUyMDNEJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzU5MzY0ODM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Luminous 3D abstract
    'https://images.unsplash.com/photo-1759259738806-b1167248fcd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpc2hlZCUyMDNEJTIwc2hhcGVzfGVufDF8fHx8MTc1OTM2NDgzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Polished 3D shapes
    'https://images.unsplash.com/photo-1556032688-b2218a27f332?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmd1bGFyJTIwM0QlMjBnZW9tZXRyeXxlbnwxfHx8fDE3NTkzNjQ4NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Angular 3D geometry

    // Third Spin Collection (24 additional images)
    'https://images.unsplash.com/photo-1636412911203-4065623b94fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkaWVudCUyMDNEJTIwc3BoZXJlfGVufDF8fHx8MTc1OTM2NDg0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Gradient 3D sphere
    'https://images.unsplash.com/photo-1754946230744-692e3b74fe51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JwaGluZyUyMDNEJTIwb2JqZWN0fGVufDF8fHx8MTc1OTM2NDg0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Morphing 3D object
    'https://images.unsplash.com/photo-1752061905248-e93a855489fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbGVlayUyMDNEJTIwZGVzaWdufGVufDF8fHx8MTc1OTM2NDg1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Sleek 3D design
    'https://images.unsplash.com/photo-1712431028580-049087ee59d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHRleHR1cmVkJTIwM0R8ZW58MXx8fHwxNzU5MzY0MTAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Abstract textured 3D
    'https://images.unsplash.com/photo-1739376076282-0d91754091e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGFydGlzdGljJTIwc2hhcGVzfGVufDF8fHx8MTc1OTM2NDEwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D artistic shapes
    'https://images.unsplash.com/photo-1759074558550-dcca42849e36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjAzRCUyMGFic3RyYWN0fGVufDF8fHx8MTc1OTM2NDExMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Modern 3D abstract
    'https://images.unsplash.com/photo-1721682104274-6c39bad58f3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHNtb290aCUyMHJlbmRlcnxlbnwxfHx8fDE3NTkzNjQxMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D smooth render
    'https://images.unsplash.com/photo-1722954249957-d58b99bc8d9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNEJTIwZm9ybXN8ZW58MXx8fHwxNzU5MzY0MTE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Abstract 3D forms
    'https://images.unsplash.com/photo-1645180414951-e89f04d94cb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHBhcmFtZXRyaWMlMjBkZXNpZ258ZW58MXx8fHwxNzU5MzY0MTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // 3D parametric design
    'https://images.unsplash.com/photo-1689181304449-41c7d134b82f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbG9zc3klMjAzRCUyMHNoYXBlc3xlbnwxfHx8fDE3NTkzNjQxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Glossy 3D shapes
    'https://images.unsplash.com/photo-1647045344587-8c1a743102ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpcmlkZXNjZW50JTIwM0QlMjBhcnR8ZW58MXx8fHwxNzU5MzY0MTI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Iridescent 3D art
    'https://images.unsplash.com/photo-1629271518916-fd9506240f48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2xvZ3JhbSUyMDNEJTIwcmVuZGVyfGVufDF8fHx8MTc1OTM2NDEzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Hologram 3D render
    'https://images.unsplash.com/photo-1680622343869-89b9be54554a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2x1bWV0cmljJTIwM0QlMjBhcnR8ZW58MXx8fHwxNzU5MzY0MTM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Volumetric 3D art
    'https://images.unsplash.com/photo-1660310330977-e9db18d851fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFuc2x1Y2VudCUyMDNEJTIwZm9ybXN8ZW58MXx8fHwxNzU5MzY0MTM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Translucent 3D forms
    'https://images.unsplash.com/photo-1634059093108-91347680d1b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9jZWR1cmFsJTIwM0QlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NTkzNjQyNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Procedural 3D abstract
    'https://images.unsplash.com/photo-1729636364314-877a914f223a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXN0b3J0ZWQlMjAzRCUyMHJlbmRlcnxlbnwxfHx8fDE3NTkzNjQyNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Distorted 3D render
    'https://images.unsplash.com/photo-1724782712653-dd89feeba2ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJyZWFsJTIwM0QlMjBhcnR8ZW58MXx8fHwxNzU5MzY0MjcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Surreal 3D art
    'https://images.unsplash.com/photo-1627843240043-aa499ed215e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkeW5hbWljJTIwM0QlMjBzaGFwZXN8ZW58MXx8fHwxNzU5MzY0Mjc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Dynamic 3D shapes
    'https://images.unsplash.com/photo-1637420989235-a84f81d3d077?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0d2lzdGVkJTIwM0QlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NTkzNjQyNzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Twisted 3D abstract
    'https://images.unsplash.com/photo-1719665038869-6667a57640db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmFjdGFsJTIwM0QlMjByZW5kZXJ8ZW58MXx8fHwxNzU5MzY0MjgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Fractal 3D render
    'https://images.unsplash.com/photo-1661029537399-e76d411f5dc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbHVpZCUyMDNEJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzU5MzY0Mjg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Fluid 3D abstract
    'https://images.unsplash.com/photo-1737908820898-b505109a3b6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHJvbWUlMjAzRCUyMHJlbmRlcnxlbnwxfHx8fDE3NTkzNjQyODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Chrome 3D render
    'https://images.unsplash.com/photo-1731533621924-efa45b8f48a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlzdGFsbGluZSUyMDNEJTIwcmVuZGVyfGVufDF8fHx8MTc1OTM2NDEwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Crystalline 3D render
    'https://images.unsplash.com/photo-1731533621924-efa45b8f48a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlzdGFsbGluZSUyMDNEJTIwcmVuZGVyfGVufDF8fHx8MTc1OTM2NDEwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' // Crystalline 3D render (final)
  ];
  
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    
    let localIsScrolling = false;
    let touchStartX = 0;
    let touchStartY = 0;
    let gestureDirection: 'horizontal' | 'vertical' | null = null;
    
    // Prevent default scrolling
    const preventScroll = (e: Event) => {
      e.preventDefault();
    };
    
    // Handle wheel events (desktop) - only handle vertical scrolling with throttling
    const handleWheel = (e: WheelEvent) => {
      // Only handle vertical scrolling, let horizontal scrolling pass through for spiral navigation
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        const now = Date.now();
        // Increased throttle to 32ms (30fps) for better performance on slower devices
        if (now - lastScrollUpdate.current > 32) {
          const deltaY = e.deltaY;
          setScrollOffset(prev => prev + deltaY * 0.015); // Balanced sensitivity
          lastScrollUpdate.current = now;
        }
      }
    };
    
    // Handle touch events (mobile) - distinguish between horizontal and vertical gestures
    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      lastTouchY.current = touchStartY;
      localIsScrolling = true;
      setIsScrolling(true);
      velocity.current = 0;
      gestureDirection = null;
    };
    
    const handleTouchMove = (e: TouchEvent) => {
      if (!localIsScrolling) return;
      
      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      const deltaX = Math.abs(currentX - touchStartX);
      const deltaY = Math.abs(currentY - touchStartY);
      
      // Determine gesture direction on first significant movement
      if (!gestureDirection && (deltaX > 10 || deltaY > 10)) {
        if (deltaY > deltaX) {
          gestureDirection = 'vertical';
        } else {
          gestureDirection = 'horizontal';
        }
      }
      
      // Only handle vertical gestures for spiral scrolling with throttling
      if (gestureDirection === 'vertical') {
        e.preventDefault();
        const now = Date.now();
        // Increased throttle to 32ms (30fps) for better performance on slower devices
        if (now - lastScrollUpdate.current > 32) {
          const spiralDeltaY = lastTouchY.current - currentY;
          setScrollOffset(prev => prev + spiralDeltaY * 0.03); // Balanced sensitivity
          velocity.current = spiralDeltaY * 0.03;
          lastTouchY.current = currentY;
          lastScrollUpdate.current = now;
        }
      }
      // Let horizontal gestures pass through for spiral navigation
    };
    
    const handleTouchEnd = (e: TouchEvent) => {
      if (!localIsScrolling) return;
      
      // Only add momentum for vertical gestures
      if (gestureDirection === 'vertical') {
        e.preventDefault();
        
        // Add momentum scrolling
        const startMomentum = () => {
          velocity.current *= 0.95; // Friction
          
          if (Math.abs(velocity.current) > 0.01) {
            setScrollOffset(prev => prev + velocity.current);
            animationFrame.current = requestAnimationFrame(startMomentum);
          }
        };
        
        if (Math.abs(velocity.current) > 0.1) {
          startMomentum();
        }
      }
      
      localIsScrolling = false;
      setIsScrolling(false);
      gestureDirection = null;
    };
    
    // Add event listeners
    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd, { passive: false });
    container.addEventListener('scroll', preventScroll, { passive: false });
    
    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      container.removeEventListener('scroll', preventScroll);
      
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, []); // Remove isScrolling dependency to prevent constant re-registration

  // Consistent circle scaling across all modes - visual scaling handled by CSS transforms
  const individualCircleScale = 1.0; // Always use base scale for consistent positioning
  
  // Pre-calculate spiral positions for performance (memoized)
  // All calculations are now at base scale - CSS transform handles scaling
  const spiralPositions = useMemo(() => {
    const positions = [];
    const spiralSpacing = 19.5; // Optimized spiral spacing for better wind separation
    const screenRadius = 700; // Base screen radius  
    const baseCircleSize = 89.69625; // Base circle size
    const circleSize = baseCircleSize * individualCircleScale; // Apply individual scaling
    const desiredSpacing = circleSize + 28; // Reduced spacing between circles for tighter winds (from 32px)
    const startRadius = 80; // Much smaller starting radius for tighter center spiral
    
    let currentAngle = 0;
    let radius = startRadius;
    
    // Generate spiral positions until we reach extended bounds
    while (radius < screenRadius) {
      positions.push({
        angle: currentAngle,
        radius: radius
      });
      
      // Calculate adaptive angle step for consistent spacing
      const adaptiveAngleStep = desiredSpacing / Math.max(radius, 50);
      currentAngle += adaptiveAngleStep;
      radius = startRadius + spiralSpacing * currentAngle;
      
      // Safety check to prevent infinite loops
      if (adaptiveAngleStep < 0.01) {
        break;
      }
    }
    
    return positions;
  }, []); // Spiral positions are now consistent across all modes

  // Generate circles for seamless infinite scroll - memoized for performance
  const renderCircles = useMemo(() => {
    const circles = [];
    const baseCircleSize = 89.69625; // Base circle size
    const circleSize = baseCircleSize * individualCircleScale; // Apply individual scaling
    const screenRadius = 700; // Base screen radius (no scaling)
    const totalPositions = spiralPositions.length;
    
    // Safety check: ensure we have spiral positions
    if (totalPositions === 0) {
      return [];
    }
    
    // Calculate how much each circle should shift based on scroll
    // We need to normalize the scroll offset to position indices
    const scrollSpeed = 0.15; // Balanced sensitivity: How many positions to shift per scroll unit
    const totalScrollOffset = scrollOffset + spiralScrollOffset + manualScrollOffset; // Combine all scroll sources
    const positionShift = totalScrollOffset * scrollSpeed;
    
    // Consistent minimum radius for consistent spiral shape across modes
    const minRadius = 90; // Always use same center space for consistent spiral shape
    
    // Consistent circle count and viewport for smooth transitions between modes
    const viewportRadius = 600; // Same viewport radius for consistent spiral extent
    const maxCircles = 180; // Same circle count for consistent spiral density
    
    // Pre-generate visible circle positions to ensure no overlaps
    const visibleCircles = [];
    
    // Generate circles by cycling through positions - optimized for performance
    for (let i = 0; i < Math.min(totalPositions * 2, maxCircles); i++) { // Reduced cycles but maintained infinite feel
      // Calculate the shifted position index with wrapping
      const shiftedIndex = (i + positionShift) % totalPositions;
      const wrappedIndex = shiftedIndex < 0 ? shiftedIndex + totalPositions : shiftedIndex;
      
      // Get the interpolated position (for smooth movement between discrete positions)
      const baseIndex = Math.floor(wrappedIndex) % totalPositions;
      const nextIndex = (baseIndex + 1) % totalPositions;
      const fraction = wrappedIndex - Math.floor(wrappedIndex);
      
      // Safety check: ensure indices are valid
      if (baseIndex < 0 || baseIndex >= totalPositions || nextIndex < 0 || nextIndex >= totalPositions) {
        continue;
      }
      
      // Interpolate between positions for smooth movement
      const basePos = spiralPositions[baseIndex];
      const nextPos = spiralPositions[nextIndex];
      
      // Safety check: ensure positions exist
      if (!basePos || !nextPos) {
        continue;
      }
      
      const interpolatedAngle = basePos.angle + (nextPos.angle - basePos.angle) * fraction;
      const interpolatedRadius = basePos.radius + (nextPos.radius - basePos.radius) * fraction;
      
      // Early viewport culling - skip expensive calculations for circles clearly outside viewport
      const cullRadius = viewportRadius * 1.2; // Consistent culling radius for both modes
      if (interpolatedRadius > cullRadius) {
        continue;
      }
      
      // Convert polar to cartesian coordinates (no scaling - handled by CSS transform)
      const x = interpolatedRadius * Math.cos(interpolatedAngle);
      const y = interpolatedRadius * Math.sin(interpolatedAngle);
      
      // Remove position variation to prevent overlapping circles
      const finalX = x;
      const finalY = y;
      
      // Calculate distance from center for visibility (base scale)
      const distanceFromCenter = Math.sqrt(finalX * finalX + finalY * finalY);
      
      // Only skip circles that are too close to center (base measurements)
      if (distanceFromCenter < minRadius) {
        continue;
      }
      
      // Performance optimization: skip circles outside visible area
      const margin = 150; // Consistent margin for both modes
      const visibilityRadius = viewportRadius * 1.1; // Consistent visibility radius
      if (Math.abs(finalX) > visibilityRadius + margin || Math.abs(finalY) > visibilityRadius + margin) {
        continue;
      }
      
      // Check for overlaps with existing circles to prevent positioning conflicts
      const hasOverlap = visibleCircles.some(existingCircle => {
        const dx = finalX - existingCircle.x;
        const dy = finalY - existingCircle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < circleSize * 0.8; // Minimum 80% circle diameter separation
      });
      
      if (hasOverlap) {
        continue; // Skip this circle to prevent overlap
      }
      
      // Calculate opacity for fade effects (base measurements)
      let opacity = 1;
      
      // Consistent fade in from center (tornado effect) for both modes
      const fadeStartDistance = 180; // Same fade start distance for both modes
      const fadeRange = fadeStartDistance - minRadius;
      if (distanceFromCenter < fadeStartDistance) {
        opacity *= Math.max(0.15, (distanceFromCenter - minRadius) / fadeRange);
      }
      
      // Fade out at edges (extended for bigger spiral)
      if (distanceFromCenter > 580) {
        opacity *= Math.max(0, 1 - (distanceFromCenter - 580) / 120);
      }
      
      // Additional buffer to hide spawning circles based on their position in the cycle
      const normalizedPosition = ((wrappedIndex / totalPositions) + 1) % 1;
      const bufferZone = 0.08; // 8% buffer zone
      
      // Hide circles that are at the beginning or end of their cycle (newly spawning)
      // This prevents visible generation without affecting the main spiral display
      if (normalizedPosition < bufferZone) {
        const bufferFade = normalizedPosition / bufferZone;
        opacity *= Math.max(0.1, bufferFade);
      } else if (normalizedPosition > (1 - bufferZone)) {
        const bufferFade = (1 - normalizedPosition) / bufferZone;
        opacity *= Math.max(0.1, bufferFade);
      }
      
      // Skip transparent circles
      if (opacity <= 0.1) {
        continue;
      }
      
      // Randomized day splitter determination with proper spacing
      // Use seeded randomization for consistent but random placement
      const daySplitterSeed = (currentSpiralIndex * 7331) + (i * 1337); // Different seed per spiral and position
      const isDaySplitterCandidate = seededRandom(daySplitterSeed) < 0.12; // 12% chance for better distribution
      
      // Check if there's enough distance from other day splitters
      const minDaySplitterGap = 4; // Increased minimum gap for better spacing
      const hasNearbyDaySplitter = visibleCircles.some(existingCircle => {
        if (existingCircle.content.type === 'day-splitter') {
          return Math.abs(i - existingCircle.i) < minDaySplitterGap;
        }
        return false;
      });
      
      // Decide final content type with randomization
      let content, colors;
      if (isDaySplitterCandidate && !hasNearbyDaySplitter) {
        content = { type: 'day-splitter', data: null };
        colors = { bg: getSpiralColor(currentSpiralIndex), icon: '#ffffff' }; // Use spiral color for day splitters
      } else {
        // Randomize content selection within the available types
        const contentSeed = (currentSpiralIndex * 9973) + (i * 2441); // Different seed for content randomization
        const randomContentIndex = Math.floor(seededRandom(contentSeed) * contentTypes.length);
        content = contentTypes[randomContentIndex];
        colors = getContentTypeColor(content.type);
      }
      
      // Store this circle's position for overlap checking
      visibleCircles.push({ x: finalX, y: finalY, i, content, colors, opacity });
    }
    
    // Now render the pre-validated circles
    visibleCircles.forEach(({ x: finalX, y: finalY, i, content, colors, opacity }) => {
      
      // Simple position-based rotation (no time animation) - reduced calculation frequency
      const rotation = i % 10 === 0 ? Math.sin(i * 0.1) * 1 : 0; // Very subtle 1 degree variation only for every 10th circle
      
      // Render different content types with new Figma designs
      let circleContent;
      let shouldUseCircularContainer = true; // Most content uses circular container
      
      if (content.type === 'day-splitter') {
        circleContent = <FigmaDaySplitter index={i} />;
        shouldUseCircularContainer = false; // Day splitter handles its own container
      } else if (content.type === 'text') {
        circleContent = <FigmaTextElement index={i} />;
        shouldUseCircularContainer = false; // Text element handles its own container
      } else if (content.type === 'sound') {
        circleContent = <FigmaVoiceNote index={i} />;
        shouldUseCircularContainer = false; // Voice note handles its own container
      } else if (content.type === 'link') {
        circleContent = <FigmaLinkElement index={i} />;
        shouldUseCircularContainer = false; // Link element handles its own container
      } else if (content.type === 'image') {
        circleContent = (
          <ImageWithFallback
            src={content.data}
            alt=""
            loading="lazy"
            className="pointer-events-none" // Prevent image from interfering with drag events
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.8
            }}
          />
        );
      } else if (content.type === 'video') {
        circleContent = (
          <div className="relative w-full h-full bg-[#0e1010] rounded-full">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-full">
              <ImageWithFallback
                src={content.data}
                alt=""
                className="absolute max-w-none object-cover rounded-full size-full pointer-events-none" // Prevent image from interfering with drag events
                style={{ objectPosition: '50% 50%' }}
              />
              <div className="absolute bg-[rgba(14,16,16,0.4)] inset-0 rounded-full pointer-events-none" />
            </div>
            <div className="flex flex-row items-center justify-center size-full pointer-events-none"> {/* Prevent interference */}
              <div className="box-border content-stretch flex gap-[5px] items-center justify-center overflow-clip px-[17px] py-[21px] relative size-full">
                <div className="relative shrink-0 size-[36.25px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37 37">
                    <g clipPath="url(#clip0_47_2892)">
                      <path d={videoSvgPaths.p69d1f00} stroke="#FFA8A8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </g>
                    <defs>
                      <clipPath id="clip0_47_2892">
                        <rect fill="white" height="36.25" width="36.25" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-full" />
          </div>
        );
      }

      // Create unique circle ID for touch tracking
      const circleId = `circle-${i}-${Math.floor(finalX)}-${Math.floor(finalY)}`;
      const isTouched = touchedCircleId === circleId;
      const circleScale = isTouched ? touchedCircleScale : 1;
      
      // Touch interaction handlers - only active in zoomed-in mode and not for date splitters
      const handleTouchStart = (e: React.TouchEvent) => {
        if (isOverviewMode || content.type === 'day-splitter') return;
        
        // Prevent default and stop propagation immediately
        e.preventDefault();
        e.stopPropagation();
        
        // Disable scroll during drag interaction
        document.body.style.touchAction = 'none';
        
        // Store original preview index only once
        if (originalPreviewIndex === null) {
          setOriginalPreviewIndex(currentPreviewIndex);
        }
        
        setTouchedCircleId(circleId);
        setIsCircleTouched(true);
        setShowDragPrompt(true);
        
        // Scale up with more prominent animation (12% increase)
        setTouchedCircleScale(1.12);
        
        // Calculate content index for this circle and update preview
        const contentSeed = (currentSpiralIndex * 9973) + (i * 2441);
        const randomContentIndex = Math.floor(seededRandom(contentSeed) * contentTypes.length);
        setCurrentPreviewIndex(randomContentIndex);
        
        // Initialize drag state with proper flag
        setDraggedCircle({
          id: circleId,
          content,
          colors,
          originalPosition: { x: finalX, y: finalY },
          currentPosition: { x: finalX, y: finalY },
          circleSize,
          isDragging: false, // Will be set to true on first move
          spiralIndex: i // Store the spiral index for correct logo rendering
        });
        
        // Bounce effect for preview
        setIsPreviewBouncing(true);
        setTimeout(() => setIsPreviewBouncing(false), 150);
      };
      
      // Mouse interaction handlers for desktop - not for date splitters
      const handleMouseDown = (e: React.MouseEvent) => {
        if (isOverviewMode || content.type === 'day-splitter') return;
        
        // Prevent default and stop propagation immediately
        e.preventDefault();
        e.stopPropagation();
        
        // Prevent text selection during drag
        document.body.style.userSelect = 'none';
        
        // Store original preview index only once
        if (originalPreviewIndex === null) {
          setOriginalPreviewIndex(currentPreviewIndex);
        }
        
        setTouchedCircleId(circleId);
        setIsCircleTouched(true);
        setShowDragPrompt(true);
        
        // Scale up with more prominent animation (12% increase)
        setTouchedCircleScale(1.12);
        
        // Calculate content index for this circle and update preview
        const contentSeed = (currentSpiralIndex * 9973) + (i * 2441);
        const randomContentIndex = Math.floor(seededRandom(contentSeed) * contentTypes.length);
        setCurrentPreviewIndex(randomContentIndex);
        
        // Initialize drag state with proper flag
        setDraggedCircle({
          id: circleId,
          content,
          colors,
          originalPosition: { x: finalX, y: finalY },
          currentPosition: { x: finalX, y: finalY },
          circleSize,
          isDragging: false, // Will be set to true on first move
          spiralIndex: i // Store the spiral index for correct logo rendering
        });
        
        // Bounce effect for preview
        setIsPreviewBouncing(true);
        setTimeout(() => setIsPreviewBouncing(false), 150);
      };

      // Calculate blur effect for other circles when one is touched
      const shouldBlur = isCircleTouched && !isTouched;
      const blurAmount = shouldBlur ? 35 : 0;
      
      // Check if this circle is being dragged
      const isBeingDragged = draggedCircle && draggedCircle.id === circleId;
      const dragOpacity = isBeingDragged && draggedCircle.isDragging ? 0.3 : opacity; // Make original transparent while dragging

      circles.push(
        <div
          key={i}
          className={`absolute ${shouldUseCircularContainer ? 'overflow-hidden rounded-full border border-white/10' : ''} ${!isOverviewMode && content.type !== 'day-splitter' ? 'cursor-pointer' : ''}`}
          style={{
            left: '50%',
            top: '50%',
            width: `${circleSize}px`,
            height: `${circleSize}px`,
            backgroundColor: shouldUseCircularContainer ? colors.bg : 'transparent',
            transform: `translate(${finalX - circleSize / 2}px, ${finalY - circleSize / 2}px) rotate(${rotation}deg) scale(${circleScale})`,
            transformOrigin: 'center',
            opacity: dragOpacity,
            pointerEvents: isOverviewMode || content.type === 'day-splitter' ? 'none' : 'auto',
            transition: isTouched ? 'transform 0.2s cubic-bezier(0.68, -0.55, 0.265, 1.55), filter 0.2s ease-out, opacity 0.2s ease-out' : 'transform 0.2s ease-out, filter 0.2s ease-out, opacity 0.2s ease-out',
            filter: `blur(${blurAmount}px)`,
            willChange: 'transform, filter, opacity',
            // Force event capture for image/video circles to prevent event issues
            userSelect: 'none',
            WebkitUserSelect: 'none',
            WebkitTouchCallout: 'none'
          }}
          onTouchStart={handleTouchStart}
          onMouseDown={handleMouseDown}
        >
          {circleContent}
        </div>
      );
    });
    
    return circles;
  }, [
    Math.floor(scrollOffset * 10) / 10, // Round scroll offset to reduce recalculations
    Math.floor(spiralScrollOffset * 10) / 10, // Round spiral scroll offset too
    Math.floor(manualScrollOffset * 10) / 10, // Round manual scroll offset too
    spiralPositions.length, // Only depend on length, not full array
    contentTypes.length, // Only depend on length, not full array
    isOverviewMode, // Include mode for positioning differences
    touchedCircleId, // Include for touch interaction updates
    touchedCircleScale, // Include for touch scale updates
    draggedCircle // Include for drag state updates
  ]); // Optimized memoization dependencies

  // Render dragged circle copy
  const renderDraggedCircle = () => {
    if (!draggedCircle || !draggedCircle.isDragging) return null;

    // Render the same content as the original circle
    let dragCircleContent;
    let shouldUseCircularContainer = true;
    
    if (draggedCircle.content.type === 'text') {
      dragCircleContent = <FigmaTextElement index={draggedCircle.spiralIndex} />;
      shouldUseCircularContainer = false;
    } else if (draggedCircle.content.type === 'sound') {
      dragCircleContent = <FigmaVoiceNote index={draggedCircle.spiralIndex} />;
      shouldUseCircularContainer = false;
    } else if (draggedCircle.content.type === 'link') {
      dragCircleContent = <FigmaLinkElement index={draggedCircle.spiralIndex} />;
      shouldUseCircularContainer = false;
    } else if (draggedCircle.content.type === 'image') {
      dragCircleContent = (
        <ImageWithFallback
          src={draggedCircle.content.data}
          alt=""
          loading="lazy"
          className="pointer-events-none"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.8
          }}
        />
      );
    } else if (draggedCircle.content.type === 'video') {
      dragCircleContent = (
        <div className="relative w-full h-full bg-[#0e1010] rounded-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-full">
            <ImageWithFallback
              src={draggedCircle.content.data}
              alt=""
              className="absolute max-w-none object-cover rounded-full size-full pointer-events-none"
              style={{ objectPosition: '50% 50%' }}
            />
            <div className="absolute bg-[rgba(14,16,16,0.4)] inset-0 rounded-full pointer-events-none" />
          </div>
          <div className="flex flex-row items-center justify-center size-full pointer-events-none">
            <div className="box-border content-stretch flex gap-[5px] items-center justify-center overflow-clip px-[17px] py-[21px] relative size-full">
              <div className="relative shrink-0 size-[36.25px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37 37">
                  <g clipPath="url(#clip0_47_2892)">
                    <path d={videoSvgPaths.p69d1f00} stroke="#FFA8A8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                  <defs>
                    <clipPath id="clip0_47_2892">
                      <rect fill="white" height="36.25" width="36.25" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-full" />
        </div>
      );
    }

    return (
      <div
        className={`absolute z-[100] ${shouldUseCircularContainer ? 'overflow-hidden rounded-full border border-white/10' : ''}`}
        style={{
          left: '50%',
          top: '50%',
          width: `${draggedCircle.circleSize}px`,
          height: `${draggedCircle.circleSize}px`,
          backgroundColor: shouldUseCircularContainer ? draggedCircle.colors.bg : 'transparent',
          transform: `translate(${draggedCircle.currentPosition.x - draggedCircle.circleSize / 2}px, ${draggedCircle.currentPosition.y - draggedCircle.circleSize / 2}px) scale(1.1)`,
          transformOrigin: 'center',
          opacity: 0.9,
          pointerEvents: 'none',
          transition: 'none',
          boxShadow: shouldUseCircularContainer 
            ? `0 8px 32px rgba(0, 0, 0, 0.5)` // Circular shadow only for circular containers
            : 'none', // No shadow for elements that handle their own styling
          willChange: 'transform'
        }}
      >
        {dragCircleContent}
      </div>
    );
  };
  
  // Calculate which content should be shown in the center preview with randomization - memoized for performance
  const centerPreviewIndex = useMemo(() => {
    // Use the same scroll speed as the spiral for perfect sync
    const scrollSpeed = 0.15; // Match the balanced sensitivity
    const totalScrollOffset = scrollOffset + spiralScrollOffset + manualScrollOffset; // Include all scroll sources
    const positionShift = totalScrollOffset * scrollSpeed;
    
    // Convert scroll position directly to content index
    // Scale the position shift to make preview change more frequently
    const contentPosition = positionShift * 2; // Change content twice as fast as spiral movement
    
    // Convert to content index with randomization matching the spiral
    const totalCircles = Math.floor(contentPosition);
    const baseSeed = (currentSpiralIndex * 9973) + (Math.abs(totalCircles) * 2441);
    const randomContentIndex = Math.floor(seededRandom(baseSeed) * contentTypes.length);
    
    return randomContentIndex;
  }, [
    Math.floor(scrollOffset * 5) / 5, // Reduce recalculation frequency
    Math.floor(spiralScrollOffset * 5) / 5, // Reduce recalculation frequency
    Math.floor(manualScrollOffset * 5) / 5, // Include manual scroll in memoization
    contentTypes.length,
    currentSpiralIndex // Include spiral index for proper randomization sync
  ]); // Optimized memoization

  // Generate random timestamps with more realistic variation and different formats
  const generateTimestamp = (index: number) => {
    const now = new Date();
    const daysBack = Math.floor((index * 3.7) % 45); // Spread over 45 days for more variety
    const hoursBack = Math.floor((index * 1.3) % 24); // Spread across hours
    const minutesBack = Math.floor((index * 7) % 60); // Random minutes
    
    const timestamp = new Date(now.getTime() - (daysBack * 24 * 60 * 60 * 1000) - (hoursBack * 60 * 60 * 1000) - (minutesBack * 60 * 1000));
    
    // Vary timestamp formats for more realism
    const formatType = index % 4;
    
    switch (formatType) {
      case 0: // Standard format: "14:23, Oct 2025"
        const timeString = timestamp.toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit', 
          hour12: false 
        });
        const monthString = timestamp.toLocaleDateString('en-US', { month: 'short' });
        const year = timestamp.getFullYear();
        return `${timeString}, ${monthString} ${year}`;
        
      case 1: // Relative format: "2 days ago"
        const daysDiff = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60 * 60 * 24));
        if (daysDiff === 0) return "Today";
        if (daysDiff === 1) return "Yesterday";
        if (daysDiff < 7) return `${daysDiff} days ago`;
        if (daysDiff < 30) return `${Math.floor(daysDiff / 7)} weeks ago`;
        return `${Math.floor(daysDiff / 30)} months ago`;
        
      case 2: // Time only for recent items: "3:45 PM"
        if (daysBack < 2) {
          return timestamp.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit', 
            hour12: true 
          });
        } else {
          return timestamp.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric' 
          });
        }
        
      case 3: // Full date format: "Oct 15, 2025"
        return timestamp.toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          year: 'numeric' 
        });
        
      default:
        return `${timestamp.getHours()}:${timestamp.getMinutes().toString().padStart(2, '0')}`;
    }
  };

  // Generate realistic text notes with much more variety
  const generateTextNote = (index: number) => {
    const textNotes = [
      "Hey there! Just a quick note about the AI features we've been exploring. Can't wait to see how they enhance our workflow!",
      "Meeting recap: Discussed the new product roadmap and timeline. Really excited about the Q2 launch plans we outlined today.",
      "Just had an amazing brainstorming session about user experience improvements. So many creative ideas to implement soon.",
      "Coffee shop discovery: Found this incredible new place with perfect wifi and the most amazing pastries for working sessions.",
      "Book recommendation from Sarah: 'The Design of Everyday Things' - apparently it's a game-changer for UX thinking.",
      "Weekend project idea: Building a small app to track my daily habits and mood patterns. Could be interesting data.",
      "Travel planning notes: Tokyo in spring sounds incredible. Cherry blossoms, amazing food scene, and rich cultural experiences.",
      "Workout milestone: Finally hit my personal record on deadlifts today! Consistency really does pay off in fitness.",
      "Random thought: Why do the best ideas always come during long walks without any devices or distractions?",
      "Recipe experiment: Tried making sourdough bread from scratch. The process is surprisingly meditative and therapeutic.",
      "Client feedback was overwhelmingly positive on the latest design iterations. Time to move forward with confidence.",
      "Podcast insight: Learned about design thinking methodologies that could really improve our team's creative process.",
      "Movie night was perfect! Finally watched that sci-fi film everyone's been talking about. Mind = blown 🤯",
      "Grocery list reminder: Need to grab ingredients for mom's birthday dinner this weekend. Her favorite pasta dish!",
      "Tech conference was incredible today. So many inspiring talks about the future of human-computer interaction.",
      "Garden update: The tomatoes are finally starting to ripen! Nothing beats the taste of homegrown vegetables.",
      "Language learning progress: Completed another Spanish lesson today. Slowly but surely building my vocabulary.",
      "Team retrospective went really well. Great insights on how we can improve our collaboration and processes.",
      "Photography walk through the city center. Golden hour lighting was absolutely magical for street photography.",
      "Meditation app reminder: 10 minutes of mindfulness before bed really does make a difference in sleep quality.",
      "Book club discussion was intense! Everyone had such different interpretations of the ending. Love these debates.",
      "Concert last night was phenomenal. Live music just hits different than streaming. Energy was incredible!",
      "Side project update: Making good progress on the mobile app prototype. User testing starts next week.",
      "Cooking experiment: Attempted Thai curry from scratch. Spicier than expected but surprisingly delicious!",
      "Morning run felt amazing today. There's something special about the city waking up during sunrise.",
      "Online course completion: Finally finished that machine learning certification. Time to apply what I learned!",
      "Art gallery visit blew my mind. Contemporary sculptures that challenge your perception of space and form.",
      "Game night with friends was epic. Board games are making such a comeback in our digital world.",
      "Productivity tip: Time-blocking my calendar has been a game-changer for deep work sessions.",
      "Weather's perfect for outdoor lunch meetings. Sometimes the best ideas come from changing your environment."
    ];
    
    return textNotes[index % textNotes.length];
  };

  // Generate realistic video titles with much more variety
  const generateVideoTitle = (index: number) => {
    const videoTitles = [
      "Team brainstorm session",
      "Morning coffee ritual",
      "Weekend hiking adventure", 
      "Design process walkthrough",
      "City night photography",
      "Cooking experiment",
      "Product demo recording",
      "Travel vlog - Tokyo",
      "Art gallery visit",
      "Workout motivation",
      "Behind the scenes",
      "Creative time-lapse",
      "Meeting highlights",
      "Garden progress update",
      "Music studio session",
      "Client presentation",
      "Tech conference talk",
      "Morning routine",
      "Project milestone",
      "Sunset time-lapse",
      "Interview recording",
      "Tutorial walkthrough",
      "Event documentation",
      "Process breakdown",
      "Creative workshop",
      "Progress review",
      "Team celebration",
      "Inspiration walk",
      "Skill demonstration",
      "Reflection journal"
    ];
    
    return videoTitles[index % videoTitles.length];
  };

  // Generate realistic link URLs with diverse content types
  const generateLinkUrl = (index: number) => {
    const links = [
      "figma.com/file/abc123/design-system",
      "github.com/vercel/next.js/releases",
      "tailwindcss.com/docs/customizing",
      "dribbble.com/shots/18456789/ui-kit",
      "medium.com/@design/building-tokens",
      "notion.so/templates/roadmap-2024",
      "youtube.com/watch?v=dQw4w9WgXcQ",
      "behance.net/gallery/modern-ui",
      "css-tricks.com/complete-guide-grid",
      "framer.com/motion/documentation",
      "linear.app/method/design-process",
      "figma.com/community/file/ui-kit",
      "spotify.com/playlist/indie-focus",
      "netflix.com/title/stranger-things",
      "reddit.com/r/webdev/top-posts",
      "instagram.com/p/beautiful-sunset",
      "twitter.com/i/status/trending-now",
      "pinterest.com/board/ui-inspiration",
      "stackoverflow.com/questions/react",
      "codepen.io/pen/css-animations",
      "unsplash.com/s/abstract-art",
      "fonts.google.com/specimen/Inter",
      "coolors.co/palette/ff6b6b-4ecdc4",
      "canva.com/design/presentation",
      "loom.com/share/meeting-recording",
      "calendar.google.com/event/standup",
      "zoom.us/j/123456789/password",
      "slack.com/channels/design-team",
      "trello.com/b/project-board",
      "airtable.com/app/client-database"
    ];
    
    return links[index % links.length];
  };

  // Generate brand data for link content with actual Figma logo images
  const generateLinkData = (index: number) => {
    const companies = [
      { name: 'Facebook', image: imgSymbolPng, bgColor: '#0866ff' },
      { name: 'Booking', image: imgBooking, bgColor: '#ffffff' },
      { name: 'Airbnb', image: imgAirbnbn, bgColor: '#ffffff' },
      { name: 'Notion', image: imgNotionLogoPng, bgColor: '#ffffff' },
      { name: 'Figma', image: imgFigmaElementsIconJpeg, bgColor: '#0866ff' },
      { name: 'Steam', image: imgIconJpeg, bgColor: '#0866ff' },
    ];
    return companies[index % companies.length];
  };

  // Render preview content for the center circle - memoized for performance with new Figma designs
  const previewContent = useMemo(() => {
    const content = contentTypes[currentPreviewIndex];
    
    if (!content) return null;
    
    // Use the new Figma designs for preview as well
    if (content.type === 'day-splitter') {
      return <FigmaDaySplitter index={currentPreviewIndex} />;
    } else if (content.type === 'text') {
      const textNote = content.data === 'dynamic' ? generateTextNote(currentPreviewIndex) : content.data;
      const timestamp = generateTimestamp(currentPreviewIndex);
      
      return (
        <div className="w-full h-full bg-[#0e1010] border border-[#181b1b] rounded-full overflow-hidden">
          <div className="flex flex-col gap-[16px] items-center justify-center px-[17px] py-[21px] h-full">
            <div className="flex flex-col gap-[12px] items-center w-full max-w-[204px]">
              {/* Green text icon */}
              <div className="shrink-0 size-[32px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                  <g clipPath="url(#clip0_47_1693)">
                    <path d="M16 7V25" stroke="#C2FD64" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                    <path d="M6.00001 11V7H26V11" stroke="#C2FD64" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                    <path d="M12 25H20" stroke="#C2FD64" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                  </g>
                  <defs>
                    <clipPath id="clip0_47_1693">
                      <rect fill="white" height="32" width="32" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              
              {/* Text content */}
              <p 
                className="text-white text-center text-[20px] leading-[24px] overflow-hidden"
                style={{ 
                  fontFamily: "'EB Garamond', serif",
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  wordBreak: 'break-word'
                }}
              >
                {textNote}
              </p>
            </div>
            
            {/* Timestamp */}
            <p 
              className="text-[#778888] text-[14px] leading-[20px] text-center whitespace-nowrap"
              style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
            >
              {timestamp}
            </p>
          </div>
        </div>
      );
    } else if (content.type === 'sound') {
      const soundData = content.data === 'dynamic' ? generateSoundData(currentPreviewIndex) : content.data;
      const timestamp = generateTimestamp(currentPreviewIndex);
      
      return (
        <div className="w-full h-full bg-[#0e1010] border border-[#181b1b] rounded-full overflow-hidden">
          <div className="flex flex-col gap-[16px] items-center justify-center px-[17px] py-[21px] h-full">
            <div className="flex flex-col gap-[12px] items-center w-full max-w-[204px]">
              {/* Orange waveform icon */}
              <div className="shrink-0 size-[32px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                  <g clipPath="url(#clip0_47_1685)">
                    <path d="M6 12V20" stroke="#FF925A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d="M11 4V28" stroke="#FF925A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d="M16 8V24" stroke="#FF925A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d="M21 12V20" stroke="#FF925A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d="M26 10V22" stroke="#FF925A" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                  <defs>
                    <clipPath id="clip0_47_1685">
                      <rect fill="white" height="32" width="32" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              
              {/* 3 lines of transcription preview */}
              <p 
                className="text-white text-center text-[20px] leading-[24px] overflow-hidden"
                style={{ 
                  fontFamily: "'EB Garamond', serif",
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  wordBreak: 'break-word'
                }}
              >
                {soundData.transcript}
              </p>
              
              {/* Duration below transcript */}
              <p 
                className="text-[#778888] text-[16px] leading-[20px] text-center whitespace-nowrap"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
              >
                {soundData.duration}
              </p>
            </div>
            
            {/* Timestamp */}
            <p 
              className="text-[#778888] text-[14px] leading-[20px] text-center whitespace-nowrap"
              style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
            >
              {timestamp}
            </p>
          </div>
        </div>
      );
    } else if (content.type === 'image') {
      return (
        <div className="w-full h-full rounded-full overflow-hidden">
          <ImageWithFallback
            src={content.data}
            alt="Preview"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>
      );
    } else if (content.type === 'video') {
      const videoTitle = generateVideoTitle(currentPreviewIndex);
      const timestamp = generateTimestamp(currentPreviewIndex);
      
      return (
        <div className="relative rounded-full size-full" data-name="video">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-full">
            <ImageWithFallback
              src={content.data}
              alt=""
              className="absolute max-w-none object-cover rounded-full size-full"
              style={{ objectPosition: '50% 50%' }}
            />
            <div className="absolute bg-[rgba(14,16,16,0.9)] inset-0 rounded-full" />
          </div>
          <div className="flex flex-col items-center justify-center size-full">
            <div className="box-border content-stretch flex flex-col gap-[16px] items-center justify-center overflow-clip px-[17px] py-[21px] relative size-full">
              <div className="relative shrink-0 w-[204px]">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[12px] items-center relative w-[204px]">
                  {/* Figma video play icon */}
                  <div className="relative shrink-0 size-[32px]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                      <g clipPath="url(#clip0_47_3039)">
                        <g id="Vector"></g>
                        <path d={videoSvgPaths.p69d1f00} stroke="#FFA8A8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </g>
                      <defs>
                        <clipPath id="clip0_47_3039">
                          <rect fill="white" height="32" width="32" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  
                  {/* Video title - Fixed structure matching Figma design */}
                  <p 
                    className="text-white text-center text-[20px] leading-[24px] overflow-hidden relative shrink-0 min-w-full overflow-ellipsis"
                    style={{ 
                      fontFamily: "'EB Garamond', serif",
                      width: "min-content"
                    }}
                  >
                    {videoTitle}
                  </p>
                </div>
              </div>
              
              {/* Timestamp */}
              <p 
                className="text-[#778888] text-[14px] leading-[20px] text-center whitespace-nowrap"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
              >
                {timestamp}
              </p>
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[#181b1b] border-solid inset-0 pointer-events-none rounded-full" />
        </div>
      );
    } else if (content.type === 'link') {
      // Figma link design with yellow icon and actual Figma logo images
      const linkUrl = content.data === 'dynamic' ? generateLinkUrl(currentPreviewIndex) : content.data;
      const companyData = generateLinkData(currentPreviewIndex);
      const timestamp = generateTimestamp(currentPreviewIndex);
      
      return (
        <div className="w-full h-full bg-[#0e1010] border border-[rgba(255,255,255,0.08)] rounded-full relative overflow-hidden">
          <div className="flex flex-col gap-[16px] items-center justify-center px-[17px] py-[21px] h-full relative z-10">
            <div className="flex flex-col gap-[12px] items-center w-full max-w-[204px]">
              {/* Figma logo image with yellow link icon */}
              <div className="relative rounded-full shrink-0 size-[60px] flex items-center justify-center overflow-hidden"
                   style={{ backgroundColor: companyData.bgColor }}>
                {/* Company logo image */}
                <div className="relative w-full h-full flex items-center justify-center">
                  {companyData.name === 'Notion' ? (
                    // Notion needs special padding as per Figma design
                    <div className="w-[82%] h-[82%] relative">
                      <img 
                        src={companyData.image} 
                        alt={companyData.name}
                        className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                      />
                    </div>
                  ) : (
                    // All other logos fill the full container
                    <img 
                      src={companyData.image} 
                      alt={companyData.name}
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                    />
                  )}
                </div>
                
                {/* Yellow link icon overlay */}
                <div className="absolute bg-[#0e1010] rounded-full size-[30px] top-[-6px] right-[-6px]">
                  <div className="flex items-center justify-center size-full">
                    <div className="size-[20px]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                        <g clipPath="url(#clip0_47_1699)">
                          <path d="M9.55469 5.57813L11.1016 4.03125C11.7565 3.43432 12.6162 3.11269 13.5022 3.1332C14.3881 3.15371 15.232 3.51478 15.8586 4.14138C16.4852 4.76799 16.8463 5.61193 16.8668 6.49785C16.8873 7.38376 16.5657 8.24351 15.9688 8.89844L13.7578 11.1016C13.4392 11.4214 13.0605 11.6752 12.6436 11.8483C12.2266 12.0215 11.7796 12.1106 11.3281 12.1106C10.8767 12.1106 10.4296 12.0215 10.0127 11.8483C9.59574 11.6752 9.21708 11.4214 8.89844 11.1016" stroke="#FFFA6C" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                          <path d="M10.4453 14.4219L8.89845 15.9687C8.24352 16.5657 7.38377 16.8873 6.49785 16.8668C5.61194 16.8463 4.768 16.4852 4.14139 15.8586C3.51479 15.232 3.15372 14.3881 3.13321 13.5022C3.1127 12.6162 3.43433 11.7565 4.03126 11.1016L6.2422 8.89843C6.56084 8.5786 6.93949 8.32482 7.35644 8.15166C7.77338 7.9785 8.22041 7.88936 8.67189 7.88936C9.12336 7.88936 9.57039 7.9785 9.98733 8.15166C10.4043 8.32482 10.7829 8.5786 11.1016 8.89843" stroke="#FFFA6C" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                        </g>
                        <defs>
                          <clipPath id="clip0_47_1699">
                            <rect fill="white" height="20" width="20" />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Link URL */}
              <p 
                className="text-white text-center text-[20px] leading-[24px] whitespace-nowrap overflow-hidden text-ellipsis w-full"
                style={{ fontFamily: "'EB Garamond', serif" }}
              >
                {linkUrl}
              </p>
            </div>
            
            {/* Timestamp */}
            <p 
              className="text-[#778888] text-[14px] leading-[20px] text-center whitespace-nowrap"
              style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
            >
              {timestamp}
            </p>
          </div>
        </div>
      );
    }
    
    return null;
  }, [currentPreviewIndex, contentTypes]); // Memoize based on current preview index and content

  // Efficient bounce effect that works at high speeds - only update from scroll when not being touched
  useEffect(() => {
    // Only update preview from scroll when no circle is being touched
    if (centerPreviewIndex !== currentPreviewIndex && !touchedCircleId && originalPreviewIndex === null) {
      setCurrentPreviewIndex(centerPreviewIndex);
      
      // Clear any existing debounce
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
      
      // Trigger bounce effect immediately for responsive feel
      setIsPreviewBouncing(true);
      
      // Debounced reset - only reset after scrolling stops
      debounceTimeout.current = setTimeout(() => {
        setIsPreviewBouncing(false);
      }, 150); // Shorter duration for high-speed compatibility
    }
  }, [centerPreviewIndex, currentPreviewIndex, touchedCircleId, originalPreviewIndex]);

  // Global drag handlers - handle all dragging logic centrally
  useEffect(() => {
    if (!draggedCircle) return;

    const handleGlobalTouchMove = (e: TouchEvent) => {
      if (!draggedCircle || isOverviewMode) return;
      
      e.preventDefault();
      
      const touch = e.touches[0];
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      
      // Convert touch coordinates to container-relative coordinates
      const containerCenterX = rect.left + rect.width / 2;
      const containerCenterY = rect.top + rect.height / 2;
      const newX = touch.clientX - containerCenterX;
      const newY = touch.clientY - containerCenterY;
      
      // Calculate movement distance to determine if we should start dragging
      const moveDistance = Math.sqrt(
        Math.pow(newX - draggedCircle.originalPosition.x, 2) + 
        Math.pow(newY - draggedCircle.originalPosition.y, 2)
      );
      
      // Only set isDragging to true if there's been significant movement (5px threshold)
      const shouldBeDragging = moveDistance > 5;
      
      // Update drag state
      setDraggedCircle(prev => prev ? {
        ...prev,
        currentPosition: { x: newX, y: newY },
        isDragging: shouldBeDragging
      } : null);
      
      // Calculate preview scale and rotation speed based on proximity
      const previewCenterX = 0;
      const previewCenterY = 0;
      const maxInfluenceDistance = 200; // Distance at which scaling starts
      
      const dragDistance = Math.sqrt(
        Math.pow(newX - previewCenterX, 2) + 
        Math.pow(newY - previewCenterY, 2)
      );
      
      if (dragDistance <= maxInfluenceDistance) {
        // Calculate scale factor (closer = bigger, max 5% increase)
        const proximityFactor = 1 - (dragDistance / maxInfluenceDistance);
        const scaleIncrease = proximityFactor * 0.05; // Max 5% increase
        setPreviewScale(1 + scaleIncrease);
        
        // Calculate rotation speed based on proximity
        const slowSpeed = 6; // 6 seconds when far
        const fastSpeed = 0.5; // 0.5 seconds when very close
        const speedCurve = Math.pow(proximityFactor, 2); // Exponential curve
        const rotationSpeed = slowSpeed - (speedCurve * (slowSpeed - fastSpeed));
        setOutlineRotationSpeed(rotationSpeed);
      } else {
        setPreviewScale(1);
        setOutlineRotationSpeed(6); // Reset to slow speed
      }
    };

    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!draggedCircle || isOverviewMode) return;
      
      e.preventDefault();
      
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      
      // Convert mouse coordinates to container-relative coordinates
      const containerCenterX = rect.left + rect.width / 2;
      const containerCenterY = rect.top + rect.height / 2;
      const newX = e.clientX - containerCenterX;
      const newY = e.clientY - containerCenterY;
      
      // Calculate movement distance to determine if we should start dragging
      const moveDistance = Math.sqrt(
        Math.pow(newX - draggedCircle.originalPosition.x, 2) + 
        Math.pow(newY - draggedCircle.originalPosition.y, 2)
      );
      
      // Only set isDragging to true if there's been significant movement (3px threshold for mouse)
      const shouldBeDragging = moveDistance > 3;
      
      // Update drag state
      setDraggedCircle(prev => prev ? {
        ...prev,
        currentPosition: { x: newX, y: newY },
        isDragging: shouldBeDragging
      } : null);
      
      // Calculate preview scale and rotation speed based on proximity
      const previewCenterX = 0;
      const previewCenterY = 0;
      const maxInfluenceDistance = 200; // Distance at which scaling starts
      
      const dragDistance = Math.sqrt(
        Math.pow(newX - previewCenterX, 2) + 
        Math.pow(newY - previewCenterY, 2)
      );
      
      if (dragDistance <= maxInfluenceDistance) {
        // Calculate scale factor (closer = bigger, max 5% increase)
        const proximityFactor = 1 - (dragDistance / maxInfluenceDistance);
        const scaleIncrease = proximityFactor * 0.05; // Max 5% increase
        setPreviewScale(1 + scaleIncrease);
        
        // Calculate rotation speed based on proximity
        const slowSpeed = 6; // 6 seconds when far
        const fastSpeed = 0.5; // 0.5 seconds when very close
        const speedCurve = Math.pow(proximityFactor, 2); // Exponential curve
        const rotationSpeed = slowSpeed - (speedCurve * (slowSpeed - fastSpeed));
        setOutlineRotationSpeed(rotationSpeed);
      } else {
        setPreviewScale(1);
        setOutlineRotationSpeed(6); // Reset to slow speed
      }
    };

    const handleGlobalMouseUp = () => {
      if (!draggedCircle) return;
      
      // Re-enable text selection
      document.body.style.userSelect = 'auto';
      
      // Check if we're dropping in the preview area (only if actually dragging)
      if (draggedCircle.isDragging) {
        const previewCenterX = 0; // Preview is at center
        const previewCenterY = 0;
        const previewRadius = 140; // Half of 280px preview circle
        
        const dragDistance = Math.sqrt(
          Math.pow(draggedCircle.currentPosition.x - previewCenterX, 2) + 
          Math.pow(draggedCircle.currentPosition.y - previewCenterY, 2)
        );
        
        if (dragDistance <= previewRadius) {
          // Dropped in preview area - open overlay
          if (onOverlayContentChange) {
            onOverlayContentChange(draggedCircle.content);
          }
          setIsOverlayOpen(true);
        }
      }
      
      // Clear all states
      setTouchedCircleScale(1);
      setIsCircleTouched(false);
      setShowDragPrompt(false);
      setPreviewScale(1);
      setOutlineRotationSpeed(6);
      if (originalPreviewIndex !== null) {
        setCurrentPreviewIndex(originalPreviewIndex);
        setOriginalPreviewIndex(null);
      }
      setTouchedCircleId(null);
      setDraggedCircle(null);
    };

    const handleGlobalTouchEnd = () => {
      if (!draggedCircle) return;
      
      // Re-enable scroll
      document.body.style.touchAction = 'auto';
      
      // Check if we're dropping in the preview area (only if actually dragging)
      if (draggedCircle.isDragging) {
        const previewCenterX = 0; // Preview is at center
        const previewCenterY = 0;
        const previewRadius = 140; // Half of 280px preview circle
        
        const dragDistance = Math.sqrt(
          Math.pow(draggedCircle.currentPosition.x - previewCenterX, 2) + 
          Math.pow(draggedCircle.currentPosition.y - previewCenterY, 2)
        );
        
        if (dragDistance <= previewRadius) {
          // Dropped in preview area - open overlay
          if (onOverlayContentChange) {
            onOverlayContentChange(draggedCircle.content);
          }
          setIsOverlayOpen(true);
        }
      }
      
      // Clear all states
      setTouchedCircleScale(1);
      setIsCircleTouched(false);
      setShowDragPrompt(false);
      setPreviewScale(1);
      setOutlineRotationSpeed(6);
      if (originalPreviewIndex !== null) {
        setCurrentPreviewIndex(originalPreviewIndex);
        setOriginalPreviewIndex(null);
      }
      setTouchedCircleId(null);
      setDraggedCircle(null);
    };
    
    // Add global event listeners for drag handling
    document.addEventListener('touchmove', handleGlobalTouchMove, { passive: false });
    document.addEventListener('mousemove', handleGlobalMouseMove);
    document.addEventListener('mouseup', handleGlobalMouseUp);
    document.addEventListener('touchend', handleGlobalTouchEnd);
    
    return () => {
      document.removeEventListener('touchmove', handleGlobalTouchMove);
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
      document.removeEventListener('touchend', handleGlobalTouchEnd);
    };
  }, [draggedCircle, isOverviewMode, originalPreviewIndex]);
  
  // Calculate spiral container bounds based on actual spiral dimensions
  const spiralContainerSize = useMemo(() => {
    const maxRadius = 700; // From spiralPositions calculation
    const circleSize = 89.69625; // Base circle size
    
    // Container needs to fit the full spiral diameter plus some circle size for edge circles
    const containerDimension = (maxRadius * 2) + (circleSize * 2);
    
    return {
      width: containerDimension,
      height: containerDimension
    };
  }, []);



  return (
    <div className="relative w-full h-screen" style={{ backgroundColor: '#010101' }}>
      {/* Spiral circles - consistent positioning with rotation only */}
      <div 
        className="absolute inset-0 flex items-center justify-center transition-all ease-out z-20"
        style={{
          transform: isOverviewMode 
            ? `translate(0px, 0px) rotate(${spiralRotation}deg)` // Perfect center for overview mode
            : `translate(-25px, 8px) rotate(${spiralRotation}deg)`, // Optical offset for normal mode
          opacity: isSpiralAnimating ? 0.4 : 1,
          filter: isSpiralAnimating ? 'blur(1px)' : 'blur(0px)',
          transitionProperty: 'transform, opacity, filter',
          transitionDuration: isSpiralAnimating ? '1200ms' : '500ms',
          transitionTimingFunction: isSpiralAnimating ? 'cubic-bezier(0.25, 0.1, 0.25, 1)' : 'ease-out'
        }}
      >
        <div 
          ref={containerRef}
          className="relative"
          style={{ 
            width: `${spiralContainerSize.width}px`, 
            height: `${spiralContainerSize.height}px`,
            willChange: 'transform',
            touchAction: 'none'
          }}
        >
          {renderCircles}
          {renderDraggedCircle()}
        </div>
      </div>
      
      {/* Center preview circle with smooth scale and fade transitions - higher z-index but pointer-events-none */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-500 ease-out z-40"
        style={{
          opacity: isOverviewMode || isOverlayOpen ? 0 : 1,
          transitionProperty: 'opacity',
          transitionDelay: isOverviewMode ? '0ms' : '100ms' // Slight delay when appearing
        }}
      >
        <div className="relative">
          {/* Animated dotted outline - only show when dragging */}
          {showDragPrompt && (
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                width: '320px',
                height: '320px',
                left: '-20px',
                top: '-20px',
                animation: `spin ${outlineRotationSpeed}s linear infinite`,
                zIndex: 1
              }}
            >
              <svg width="320" height="320" className="absolute inset-0">
                <circle
                  cx="160"
                  cy="160"
                  r="159"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.4)"
                  strokeWidth="2"
                  strokeDasharray="2 24"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}
          
          <div
            className="transition-all duration-300 ease-out rounded-full pointer-events-none relative z-10"
            style={{
              width: `280px`,
              height: `280px`,
              backgroundColor: 'transparent', // Let each content type handle its own background
              boxShadow: '0 0 40px rgba(0, 0, 0, 0.6), 0 0 80px rgba(0, 0, 0, 0.3)',
              transform: `scale(${(isPreviewBouncing ? 1.03 : 1) * previewScale})`,
              willChange: 'transform',
              transitionProperty: 'transform, opacity, box-shadow',
              opacity: isOverviewMode || isOverlayOpen ? 0 : 1
            }}
          >
            {previewContent}
          </div>
          
          {/* Drag prompt text - only show when dragging */}
          {showDragPrompt && (
            <div 
              className="absolute left-1/2 transform -translate-x-1/2 pointer-events-none z-20"
              style={{
                top: 'calc(100% + 48px)', // Increased spacing from circle for better separation
                animation: 'fadeIn 0.3s ease-out'
              }}
            >
              <p 
                className="text-white/60 font-['IBM_Plex_Sans'] whitespace-nowrap"
                style={{
                  fontSize: '16px', // Increased from 14px to 16px
                  fontWeight: '500'
                }}
              >
                Drag & drop to see details
              </p>
            </div>
          )}
        </div>
      </div>


    </div>
  );
}