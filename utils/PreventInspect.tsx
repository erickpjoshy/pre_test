import { useEffect, useCallback, useState } from "react";

/**
 * Component that prevents the use of browser developer tools
 * Note: This provides basic protection but determined users can bypass these measures
 * Improved for better Safari compatibility and mobile devices
 */
const PreventInspect: React.FC = () => {
  const [isSafari, setIsSafari] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  // Device and browser detection helper
  useEffect(() => {
    // Detect Safari browser
    const isUsingSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    setIsSafari(isUsingSafari);
    
    // Detect mobile devices
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
                          (window.innerWidth <= 768);
    setIsMobile(isMobileDevice);
  }, []);

  // Method 1: Detect DevTools by checking window dimensions (with Safari and mobile adjustments)
  const detectDevToolsBySize = useCallback((): boolean => {
    // Skip detection on mobile devices entirely
    if (isMobile) {
      return false;
    }
    
    // Safari needs higher thresholds and additional checks
    const threshold = isSafari ? 200 : 160;
    
    // Get the difference between outer and inner dimensions
    const widthDiff = window.outerWidth - window.innerWidth;
    const heightDiff = window.outerHeight - window.innerHeight;
    
    // For Safari, we need more specific conditions to avoid false positives
    if (isSafari) {
      // Safari typically has some baseline difference even without DevTools
      // Only trigger if the difference is both significant and outside normal Safari ranges
      const abnormalWidth = widthDiff > threshold && widthDiff < 1000;
      const abnormalHeight = heightDiff > threshold && heightDiff < 1000;
      
      // In Safari, DevTools usually affects height more than width
      // Vertical DevTools has significant height difference
      if (abnormalHeight && heightDiff > 300) {
        handleDevToolsDetected();
        return true;
      }
      
      // Horizontal DevTools has significant width difference
      if (abnormalWidth && widthDiff > 300) {
        handleDevToolsDetected();
        return true;
      }
      
      return false;
    } else {
      // Standard detection for other browsers
      const widthThreshold = widthDiff > threshold;
      const heightThreshold = heightDiff > threshold;
      
      if (widthThreshold || heightThreshold) {
        handleDevToolsDetected();
        return true;
      }
      return false;
    }
  }, [isSafari, isMobile]);

  // Centralized handler for when DevTools are detected
  const handleDevToolsDetected = useCallback((): void => {
    console.clear();
    // alert("Developer tools detected. This action is not allowed.");
    // Uncomment to redirect user when DevTools are detected
    // window.location.href = "/access-denied";
  }, []);

  // Method 2: Handle right-click and monitor for inspect element
  const handleContextMenu = useCallback((): void => {
    // Skip on mobile devices
    if (isMobile) return;
    
    // We allow the context menu to appear
    // Monitor for DevTools opening after context menu appears
    setTimeout(detectDevToolsBySize, 500);
  }, [detectDevToolsBySize, isMobile]);

  // Method 3: Disable keyboard shortcuts for DevTools
  const handleKeyDown = useCallback((e: KeyboardEvent): void => {
    // Skip on mobile devices as they don't typically use these shortcuts
    if (isMobile) return;
    
    // F12 key
    if (e.key === "F12") {
      e.preventDefault();
      // alert("This shortcut is disabled");
      return;
    }
    
    // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
    if (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C")) {
      e.preventDefault();
      // alert("This shortcut is disabled");
      return;
    }
    
    // Command+Option+I, Command+Option+J, Command+Option+C (Mac)
    if (e.metaKey && e.altKey && (e.key === "i" || e.key === "j" || e.key === "c")) {
      e.preventDefault();
      // alert("This shortcut is disabled");
      return;
    }
  }, [isMobile]);

  // Method 4: Console.log override to detect console opening
  const overrideConsole = useCallback((): (() => void) => {
    // Skip on mobile devices
    if (isMobile) return () => {};
    
    const originalConsoleLog = console.log;
    
    console.log = function(...args: any[]): void {
      // Skip devtools check on Safari to avoid false positives
      if (!isSafari) {
        detectDevToolsBySize();
      }
      originalConsoleLog.apply(console, args);
    };
    
    return () => {
      // Restore original console.log on cleanup
      console.log = originalConsoleLog;
    };
  }, [detectDevToolsBySize, isSafari, isMobile]);

  // Method 5: Set up continuous monitoring
  const setupContinuousMonitoring = useCallback((): (() => void) => {
    // Skip on mobile devices
    if (isMobile) return () => {};
    
    // Use a longer interval for Safari to reduce false positives
    const intervalTime = isSafari ? 2000 : 1000;
    
    // Check periodically
    const intervalId = setInterval(() => {
      detectDevToolsBySize();
      
      // Additional check for Firefox and Firebug
      if ((window as any).Firebug?.chrome?.isInitialized) {
        handleDevToolsDetected();
      }
      
      // Skip timing check in Safari due to inconsistent timing behavior
      if (!isSafari) {
        // Check for console timing discrepancies (another way to detect DevTools)
        const startTime = performance.now();
        console.log("Checking for DevTools");
        const endTime = performance.now();
        
        // If logging takes too long, DevTools might be open with verbose logging enabled
        if (endTime - startTime > 100) {
          handleDevToolsDetected();
        }
      }
    }, intervalTime);
    
    return () => clearInterval(intervalId);
  }, [detectDevToolsBySize, handleDevToolsDetected, isSafari, isMobile]);

  // Method 6: Debugger detection
  const setupDebuggerDetection = useCallback((): (() => void) => {
    // Skip on mobile devices and Safari
    if (isMobile || isSafari) {
      return () => {};
    }
    
    let devToolsOpened = false;
    
    function checkDebugger() {
      try {
        // This will pause execution if DevTools is open with breakpoints enabled
        debugger;
        
        if (!devToolsOpened) {
          // Schedule another check
          const timeoutId = setTimeout(checkDebugger, 1000);
          return () => clearTimeout(timeoutId);
        }
      } catch (e) {
        console.error("Error in debugger detection", e);
      }
      return () => {};
    }
    
    return checkDebugger();
  }, [isMobile, isSafari]);

  // Special method to handle window orientation and resize events properly
  const handleResize = useCallback(() => {
    // For mobile devices, we want to ignore most resize events
    // especially during pull-to-refresh gestures
    if (isMobile) {
      // Only check if the size change is significant (not from pull-to-refresh)
      const currentWidth = window.innerWidth;
      // const currentHeight = window.innerHeight;
      
      // Store previous dimensions in a ref or state if needed for comparison
      
      // Most pull-to-refresh gestures only change height slightly
      // Only detect significant changes like actual developer console opening
      if (!isMobile || (currentWidth < window.outerWidth * 0.7)) {
        detectDevToolsBySize();
      }
    } else {
      // Normal detection for desktop browsers
      detectDevToolsBySize();
    }
  }, [detectDevToolsBySize, isMobile]);

  useEffect(() => {
    // Skip all detection on mobile devices
    if (isMobile) {
      return () => {}; // No-op cleanup
    }
    
    // Attach event listeners
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);
    
    // Use resize handler with debounce for better performance
    let resizeTimeout: ReturnType<typeof setTimeout>;
    const debouncedResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(handleResize, 100);
    };
    
    window.addEventListener("resize", debouncedResize);
    
    // Mobile-specific events
    if (isMobile) {
      // Mobile browsers have their own ways to open dev tools
      // We need fewer and different checks for mobile
      window.addEventListener("orientationchange", handleResize);
    }
    
    // Initialize protection methods with proper cleanup
    const cleanupFunctions: (() => void)[] = [];
    
    const consoleCleanup = overrideConsole();
    if (consoleCleanup) cleanupFunctions.push(consoleCleanup);
    
    const monitoringCleanup = setupContinuousMonitoring();
    if (monitoringCleanup) cleanupFunctions.push(monitoringCleanup);
    
    const debuggerCleanup = setupDebuggerDetection();
    if (debuggerCleanup) cleanupFunctions.push(debuggerCleanup);
    
    // Initial check with a delay to ensure browser detection has completed
    const initialCheckTimeout = setTimeout(() => {
      if (!isMobile) {
        detectDevToolsBySize();
      }
    }, 1000);
    
    // Clean up everything on unmount
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", debouncedResize);
      
      if (isMobile) {
        window.removeEventListener("orientationchange", handleResize);
      }
      
      clearTimeout(initialCheckTimeout);
      clearTimeout(resizeTimeout);
      
      // Execute all cleanup functions
      cleanupFunctions.forEach(cleanup => cleanup());
    };
  }, [
    detectDevToolsBySize,
    handleContextMenu, 
    handleKeyDown,
    handleResize,
    overrideConsole,
    setupContinuousMonitoring,
    setupDebuggerDetection,
    isMobile
  ]);

  return null;
};

export default PreventInspect;