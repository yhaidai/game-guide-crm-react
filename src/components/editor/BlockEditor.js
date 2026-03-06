import React from 'react';
import TitleBlockEditor from './blocks/TitleBlockEditor';
import ImageBlockEditor from './blocks/ImageBlockEditor';
import TextBlockEditor from './blocks/TextBlockEditor';
import BlockStyleControls from './BlockStyleControls';

export default function BlockEditor({ block, onChange, onMoveUp, onMoveDown, onDelete }) {
  const handleChange = (updatedBlock) => onChange(updatedBlock);

  let ContentEditor;
  switch (block.type) {
    case 'title':
      ContentEditor = TitleBlockEditor;
      break;
    case 'image':
      ContentEditor = ImageBlockEditor;
      break;
    case 'text':
    default:
      ContentEditor = TextBlockEditor;
      break;
  }

  return (
    <div className="block-editor-card">
      <div className="block-editor-header">
        <span className="block-type-badge">{block.type}</span>
        <div className="block-editor-actions">
          <button type="button" onClick={onMoveUp} title="Move up">↑</button>
          <button type="button" onClick={onMoveDown} title="Move down">↓</button>
          <button type="button" onClick={onDelete} className="danger" title="Delete">Delete</button>
        </div>
      </div>
      <ContentEditor block={block} onChange={handleChange} />
      <BlockStyleControls block={block} onChange={handleChange} />
    </div>
  );
}
