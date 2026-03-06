import React from 'react';
import BlockEditor from './BlockEditor';

export default function BlockList({ blocks, onBlocksChange }) {
  const updateBlock = (index, updatedBlock) => {
    const next = [...blocks];
    next[index] = updatedBlock;
    onBlocksChange(next);
  };

  const moveBlock = (index, direction) => {
    const next = [...blocks];
    const target = direction === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onBlocksChange(next);
  };

  const removeBlock = (index) => {
    const next = blocks.filter((_, i) => i !== index);
    onBlocksChange(next);
  };

  return (
    <div className="block-list">
      {blocks.map((block, i) => (
        <BlockEditor
          key={block.id}
          block={block}
          onChange={(updated) => updateBlock(i, updated)}
          onMoveUp={() => moveBlock(i, 'up')}
          onMoveDown={() => moveBlock(i, 'down')}
          onDelete={() => removeBlock(i)}
        />
      ))}
    </div>
  );
}
