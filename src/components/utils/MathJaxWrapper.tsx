"use client";

import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    MathJax: any;
  }
}

const MathJaxWrapper = ({ content }: { content: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && window.MathJax && ref.current) {
        window.MathJax.typesetPromise([ref.current]).catch((err: any) => console.error('MathJax error:', err));
    }
  }, [content, isClient]);

  // Render a placeholder or nothing on the server and initial client render
  if (!isClient) {
    return <span ref={ref}></span>;
  }

  return <span ref={ref}>{content}</span>;
};

export default MathJaxWrapper;
