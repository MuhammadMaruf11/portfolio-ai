'use client';

import React from 'react';

interface RichTextRendererProps {
  content?: string;
  className?: string;
}

export function RichTextRenderer({ content, className = '' }: RichTextRendererProps) {
  if (!content) return null;

  // Check if string contains HTML tags
  const isHtml = /<\/?[a-z][\s\S]*>/i.test(content);

  if (!isHtml) {
    // Render plain text with preserved line breaks
    return (
      <div className={`text-neutral-300 leading-relaxed whitespace-pre-line ${className}`}>
        {content}
      </div>
    );
  }

  return (
    <div
      className={`prose prose-invert prose-neutral max-w-none text-neutral-300 leading-relaxed
        prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight
        prose-h1:text-2xl prose-h1:mt-6 prose-h1:mb-3
        prose-h2:text-xl prose-h2:mt-5 prose-h2:mb-2.5
        prose-h3:text-lg prose-h3:mt-4 prose-h3:mb-2
        prose-h4:text-base prose-h4:mt-3 prose-h4:mb-1.5
        prose-p:text-neutral-300 prose-p:my-2 prose-p:leading-relaxed
        prose-a:text-amber-400 prose-a:underline prose-a:underline-offset-4 hover:prose-a:text-amber-300
        prose-blockquote:border-l-2 prose-blockquote:border-amber-400/80 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-neutral-400
        prose-ul:list-disc prose-ul:pl-5 prose-ul:my-2
        prose-ol:list-decimal prose-ol:pl-5 prose-ol:my-2
        prose-li:my-1 prose-li:text-neutral-300
        prose-code:bg-neutral-900 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-amber-300 prose-code:text-xs prose-code:font-mono
        prose-pre:bg-neutral-950 prose-pre:border prose-pre:border-neutral-800 prose-pre:p-4 prose-pre:rounded-xl
        ${className}`}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
