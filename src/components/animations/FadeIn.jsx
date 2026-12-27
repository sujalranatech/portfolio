import React, { useEffect, useRef, useState } from 'react'

function FadeIn({children , delay=0 , duration=500 , threshold = 0.1}) {

  const [isVisible , setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // trigger animation when element enters viewport
        if(entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: threshold,
        rootMargin: '0px 0px -50px 0px'  //trigges slightly before element is fully visible
      }
    );

    const element = elementRef.current;
    if(element) {
      observer.observe(element);
    }

    return() => {
      observer.disconnect();
    };
  },[threshold]);

  return <div
    ref={elementRef}
    className={isVisible ? 'animate-fadeIn' : 'opacity-0'}
    style={{
      animationDelay : isVisible ? `${delay}ms` : '0ms',
      animationDuration: `${duration}ms`,
      animationFillMode: 'both'
    }}
  >
    {children}
  </div>
}

export default FadeIn
