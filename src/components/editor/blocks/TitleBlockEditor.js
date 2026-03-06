import React from 'react';

export default function TitleBlockEditor({ block, onChange }) {
  const text = block.content?.text ?? '';
  const handleChange = (e) => {
    onChange({ ...block, content: { ...block.content, text: e.target.value } });
  };
  return (
    <div className="block-editor-fields">
      <label>Title text</label>
      <input type="text" value={text} onChange={handleChange} placeholder="Heading" />
    </div>
  );
}
