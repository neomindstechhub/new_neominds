import React from "react";
import { cn } from "@/lib/utils";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className }) => {
  const parseInlineMarkdown = (text: string): React.ReactNode[] => {
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
      // Find the earliest markdown pattern
      let earliestIndex = remaining.length;
      let earliestMatch: RegExpExecArray | null = null;
      let matchType: 'bold' | 'italic' | 'code' | 'link' | null = null;

      // Check for bold **text**
      const boldMatch = /\*\*(.+?)\*\*/.exec(remaining);
      if (boldMatch && boldMatch.index < earliestIndex) {
        earliestIndex = boldMatch.index;
        earliestMatch = boldMatch;
        matchType = 'bold';
      }

      // Check for italic *text* (but not **text**)
      // Use a simple pattern and verify it's not part of bold
      const italicRegex = /\*([^*\n]+?)\*/;
      const italicMatch = italicRegex.exec(remaining);
      if (italicMatch && italicMatch.index < earliestIndex) {
        // Make sure it's not part of a bold pattern by checking surrounding chars
        const charBefore = remaining[italicMatch.index - 1];
        const charAfter = remaining[italicMatch.index + italicMatch[0].length];
        if (charBefore !== '*' && charAfter !== '*') {
          earliestIndex = italicMatch.index;
          earliestMatch = italicMatch;
          matchType = 'italic';
        }
      }

      // Check for inline code `text`
      const codeMatch = /`(.+?)`/.exec(remaining);
      if (codeMatch && codeMatch.index < earliestIndex) {
        earliestIndex = codeMatch.index;
        earliestMatch = codeMatch;
        matchType = 'code';
      }

      // Check for links [text](url)
      const linkMatch = /\[(.+?)\]\((.+?)\)/.exec(remaining);
      if (linkMatch && linkMatch.index < earliestIndex) {
        earliestIndex = linkMatch.index;
        earliestMatch = linkMatch;
        matchType = 'link';
      }

      if (earliestMatch && matchType) {
        // Add text before the match
        if (earliestIndex > 0) {
          parts.push(<span key={key++} className="text-white">{remaining.substring(0, earliestIndex)}</span>);
        }

        // Add the formatted element
        switch (matchType) {
          case 'bold':
            parts.push(<strong key={key++} className="text-white font-semibold">{earliestMatch[1]}</strong>);
            break;
          case 'italic':
            parts.push(<em key={key++} className="text-white italic">{earliestMatch[1]}</em>);
            break;
          case 'code':
            parts.push(
              <code key={key++} className="bg-white/20 text-white px-1.5 py-0.5 rounded text-xs font-mono">
                {earliestMatch[1]}
              </code>
            );
            break;
          case 'link':
            parts.push(
              <a
                key={key++}
                href={earliestMatch[2]}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF6B35] hover:underline"
              >
                {earliestMatch[1]}
              </a>
            );
            break;
        }

        // Continue with remaining text
        remaining = remaining.substring(earliestIndex + earliestMatch[0].length);
      } else {
        // No more matches, add remaining text
        parts.push(<span key={key++} className="text-white">{remaining}</span>);
        break;
      }
    }

    return parts;
  };

  const parseMarkdown = (text: string): React.ReactNode[] => {
    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    let key = 0;

    lines.forEach((line, index) => {
      if (line.trim() === '') {
        if (index < lines.length - 1) {
          elements.push(<br key={key++} />);
        }
        return;
      }

      // Check for bullet list
      const bulletMatch = line.match(/^[-*]\s(.+)/);
      if (bulletMatch) {
        elements.push(
          <div key={key++} className="flex items-start gap-2 my-1">
            <span className="text-[#FF6B35] mt-1 flex-shrink-0">•</span>
            <span className="text-white">{parseInlineMarkdown(bulletMatch[1])}</span>
          </div>
        );
        return;
      }

      // Check for numbered list
      const numberedMatch = line.match(/^(\d+)\.\s(.+)/);
      if (numberedMatch) {
        elements.push(
          <div key={key++} className="flex items-start gap-2 my-1">
            <span className="text-[#FF6B35] mt-1 flex-shrink-0">{numberedMatch[1]}.</span>
            <span className="text-white">{parseInlineMarkdown(numberedMatch[2])}</span>
          </div>
        );
        return;
      }

      // Regular paragraph
      elements.push(
        <p key={key++} className="my-1 text-white">
          {parseInlineMarkdown(line)}
        </p>
      );
    });

    return elements;
  };

  return (
    <div className={cn("markdown-content w-full break-words", className)} style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
      {parseMarkdown(content)}
    </div>
  );
};

export default MarkdownRenderer;

