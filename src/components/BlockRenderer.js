import React from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

marked.setOptions({ breaks: true, gfm: true });

function getBlockClasses(style) {
  if (!style) return 'block-wrap width-full text-align-left font-medium';
  const width = style.width || 'full';
  const textAlign = style.textAlign || 'left';
  const fontSize = style.fontSize || 'medium';
  return [
    'block-wrap',
    `width-${width}`,
    `text-align-${textAlign}`,
    `font-${fontSize}`,
  ].join(' ');
}

function blockInlineStyle(style) {
  const s = {};
  if (style?.backgroundColor) s.backgroundColor = style.backgroundColor;
  return s;
}

function TitleBlock({ block }) {
  const { text } = block.content || {};
  const style = block.style || {};
  const fontSizeMap = { small: '1rem', medium: '1.5rem', large: '2rem' };
  const size = fontSizeMap[style.fontSize] || '1.5rem';
  return (
    <div className={getBlockClasses(style)} style={blockInlineStyle(style)}>
      <h2 className="block-title" style={{ fontSize: size }}>{text || ''}</h2>
    </div>
  );
}

function ImageBlock({ block }) {
  const { src, alt } = block.content || {};
  const style = block.style || {};
  const maxHeight = style.maxHeight ? `${style.maxHeight}px` : 'none';
  if (!src) return null;
  return (
    <div className={getBlockClasses(style)} style={blockInlineStyle(style)}>
      <img
        src={src}
        alt={alt || ''}
        className="block-image"
        style={{ maxHeight }}
      />
    </div>
  );
}

function TextBlock({ block }) {
  const { body } = block.content || {};
  const style = block.style || {};
  const html = DOMPurify.sanitize(marked.parse(body || ''));
  return (
    <div className={getBlockClasses(style)} style={blockInlineStyle(style)}>
      <div className="block-text block-rich-text" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

export default function BlockRenderer({ blocks, pageBackgroundColor }) {
  if (!blocks || !Array.isArray(blocks)) return null;
  const pageStyle = pageBackgroundColor ? { backgroundColor: pageBackgroundColor } : undefined;
  return (
    <div className="block-renderer" style={pageStyle}>
      {blocks.map((block) => {
        switch (block.type) {
          case 'title':
            return <TitleBlock key={block.id} block={block} />;
          case 'image':
            return <ImageBlock key={block.id} block={block} />;
          case 'text':
          default:
            return <TextBlock key={block.id} block={block} />;
        }
      })}
    </div>
  );
}
