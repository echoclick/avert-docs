'use client';

import React from 'react';

function parseContent(content: string): React.ReactNode[] {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let inList = false;
  let listItems: React.ReactNode[] = [];
  let listType: 'ul' | 'ol' = 'ul';
  let inTable = false;
  let tableRows: string[][] = [];
  let tableHeaders: string[] = [];
  let key = 0;

  const flushList = () => {
    if (listItems.length > 0) {
      if (listType === 'ol') {
        elements.push(<ol key={key++}>{listItems}</ol>);
      } else {
        elements.push(<ul key={key++}>{listItems}</ul>);
      }
      listItems = [];
      inList = false;
    }
  };

  const flushTable = () => {
    if (tableHeaders.length > 0) {
      elements.push(
        <table key={key++}>
          <thead>
            <tr>{tableHeaders.map((h, i) => <th key={i}>{h.trim()}</th>)}</tr>
          </thead>
          <tbody>
            {tableRows.map((row, i) => (
              <tr key={i}>{row.map((cell, j) => <td key={j}>{cell.trim()}</td>)}</tr>
            ))}
          </tbody>
        </table>
      );
      tableHeaders = [];
      tableRows = [];
      inTable = false;
    }
  };

  const renderInline = (text: string): React.ReactNode => {
    // Bold, inline code, links
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let idx = 0;

    while (remaining.length > 0) {
      // Inline code
      const codeMatch = remaining.match(/^`([^`]+)`/);
      if (codeMatch) {
        parts.push(<code key={idx++}>{codeMatch[1]}</code>);
        remaining = remaining.slice(codeMatch[0].length);
        continue;
      }

      // Bold
      const boldMatch = remaining.match(/^\*\*([^*]+)\*\*/);
      if (boldMatch) {
        parts.push(<strong key={idx++}>{boldMatch[1]}</strong>);
        remaining = remaining.slice(boldMatch[0].length);
        continue;
      }

      // Link
      const linkMatch = remaining.match(/^\[([^\]]+)\]\(([^)]+)\)/);
      if (linkMatch) {
        parts.push(<a key={idx++} href={linkMatch[2]}>{linkMatch[1]}</a>);
        remaining = remaining.slice(linkMatch[0].length);
        continue;
      }

      // em dash
      const emMatch = remaining.match(/^—/);
      if (emMatch) {
        parts.push('—');
        remaining = remaining.slice(1);
        continue;
      }

      // Regular char
      parts.push(remaining[0]);
      remaining = remaining.slice(1);
    }

    return parts.length === 1 ? parts[0] : <>{parts}</>;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      flushList();
      flushTable();
      continue;
    }

    // Image placeholder
    const imgMatch = trimmed.match(/^<!--\s*IMAGE_PLACEHOLDER:\s*(.+?)\s*-->/);
    if (imgMatch) {
      flushList();
      flushTable();
      elements.push(
        <div key={key++} className="image-placeholder">
          📸 {imgMatch[1]}
        </div>
      );
      continue;
    }

    // Callouts
    const calloutMatch = trimmed.match(/^:::(\w+)/);
    if (calloutMatch) {
      flushList();
      flushTable();
      const type = calloutMatch[1];
      const calloutLines: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ':::') {
        calloutLines.push(lines[i]);
        i++;
      }
      const label = type === 'tip' ? '💡 Tip' : type === 'warning' ? '⚠️ Warning' : 'ℹ️ Info';
      elements.push(
        <div key={key++} className={`callout callout-${type}`}>
          <div className="font-medium mb-1">{label}</div>
          {calloutLines.map((l, j) => (
            <p key={j}>{renderInline(l.trim())}</p>
          ))}
        </div>
      );
      continue;
    }

    // Headings
    const h2Match = trimmed.match(/^##\s+(.+)/);
    if (h2Match && !trimmed.startsWith('###')) {
      flushList();
      flushTable();
      const text = h2Match[1].replace(/\*\*/g, '');
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
      elements.push(<h2 key={key++} id={id}>{text}</h2>);
      continue;
    }

    const h3Match = trimmed.match(/^###\s+(.+)/);
    if (h3Match) {
      flushList();
      flushTable();
      const text = h3Match[1].replace(/\*\*/g, '');
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
      elements.push(<h3 key={key++} id={id}>{text}</h3>);
      continue;
    }

    // Table
    if (trimmed.startsWith('|')) {
      const cells = trimmed.split('|').filter(Boolean);
      if (!inTable) {
        tableHeaders = cells;
        inTable = true;
        continue;
      }
      // Skip separator row
      if (cells.every((c) => c.trim().match(/^[-:]+$/))) continue;
      tableRows.push(cells);
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      flushList();
      flushTable();
      elements.push(
        <blockquote key={key++}>
          <p>{renderInline(trimmed.slice(1).trim())}</p>
        </blockquote>
      );
      continue;
    }

    // HR
    if (trimmed === '---') {
      flushList();
      flushTable();
      elements.push(<hr key={key++} />);
      continue;
    }

    // Ordered list
    const olMatch = trimmed.match(/^(\d+)\.\s+(.+)/);
    if (olMatch) {
      if (!inList || listType !== 'ol') {
        flushList();
        inList = true;
        listType = 'ol';
      }
      listItems.push(<li key={key++}>{renderInline(olMatch[2])}</li>);
      continue;
    }

    // Unordered list
    if (trimmed.startsWith('- ')) {
      if (!inList || listType !== 'ul') {
        flushList();
        inList = true;
        listType = 'ul';
      }
      listItems.push(<li key={key++}>{renderInline(trimmed.slice(2))}</li>);
      continue;
    }

    // Paragraph
    flushList();
    flushTable();
    elements.push(<p key={key++}>{renderInline(trimmed)}</p>);
  }

  flushList();
  flushTable();
  return elements;
}

export function DocContent({ content }: { content: string }) {
  return <div className="doc-content">{parseContent(content)}</div>;
}
