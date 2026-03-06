import React from 'react';

export default function ImageBlockEditor({ block, onChange }) {
  const src = block.content?.src ?? '';
  const alt = block.content?.alt ?? '';
  const handleChange = (field, value) => {
    onChange({ ...block, content: { ...block.content, [field]: value } });
  };
  return (
    <div className="block-editor-fields">
      <div>
        <label>Image URL</label>
        <input type="text" value={src} onChange={(e) => handleChange('src', e.target.value)} placeholder="https://..." />
      </div>
      <div>
        <label>Alt text</label>
        <input type="text" value={alt} onChange={(e) => handleChange('alt', e.target.value)} placeholder="Description" />
      </div>
    </div>
  );
}
