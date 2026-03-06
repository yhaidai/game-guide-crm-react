import React, { useState } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

marked.setOptions({ breaks: true, gfm: true });

export default function TextBlockEditor({ block, onChange }) {
  const body = block.content?.body ?? '';
  const [showPreview, setShowPreview] = useState(false);

  const handleChange = (e) => {
    onChange({ ...block, content: { ...block.content, body: e.target.value } });
  };

  const html = DOMPurify.sanitize(marked.parse(body));

  return (
    <div className="block-editor-fields">
      <div className="text-editor-header">
        <label>Text content</label>
        <button
          type="button"
          className="preview-toggle"
          onClick={() => setShowPreview((p) => !p)}
        >
          {showPreview ? 'Edit' : 'Preview'}
        </button>
      </div>
      <p className="text-editor-hint">Supports Markdown and HTML</p>
      {showPreview ? (
        <div
          className="text-preview block-rich-text"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <textarea
          value={body}
          onChange={handleChange}
          rows={6}
          placeholder="Write using **Markdown** or <b>HTML</b>..."
        />
      )}
    </div>
  );
}
