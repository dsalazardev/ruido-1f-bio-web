"use client";

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    MathJax: any;
  }
}

const MathJaxWrapper = ({ content }: { content: string }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.MathJax && ref.current) {
        window.MathJax.typesetPromise([ref.current]).catch((err: any) => console.error('MathJax error:', err));
    }
  }, [content]);

  return <span ref={ref}>{content}</span>;
};

export default MathJaxWrapper;
