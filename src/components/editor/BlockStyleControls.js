import React from 'react';

const FONT_SIZES = ['small', 'medium', 'large'];
const TEXT_ALIGNS = ['left', 'center', 'right'];
const WIDTHS = ['narrow', 'medium', 'full'];

export default function BlockStyleControls({ block, onChange }) {
  const style = block.style || {};

  const updateStyle = (key, value) => {
    onChange({ ...block, style: { ...style, [key]: value } });
  };

  return (
    <div className="block-style-controls">
      {block.type !== 'image' && (
        <div>
          <label>Font size</label>
          <select
            value={style.fontSize || 'medium'}
            onChange={(e) => updateStyle('fontSize', e.target.value)}
          >
            {FONT_SIZES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label>Position</label>
        <select
          value={style.textAlign || 'left'}
          onChange={(e) => updateStyle('textAlign', e.target.value)}
        >
          {TEXT_ALIGNS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>
      <div>
        <label>Block width</label>
        <select
          value={style.width || 'full'}
          onChange={(e) => updateStyle('width', e.target.value)}
        >
          {WIDTHS.map((w) => (
            <option key={w} value={w}>{w}</option>
          ))}
        </select>
      </div>
      {(block.type === 'image') && (
        <div>
          <label>Max height (px)</label>
          <input
            type="number"
            min={0}
            value={style.maxHeight ?? ''}
            onChange={(e) => updateStyle('maxHeight', e.target.value ? parseInt(e.target.value, 10) : null)}
            placeholder="optional"
          />
        </div>
      )}
      <div className="color-picker-field">
        <label>Background</label>
        <div className="color-picker-row">
          <input
            type="color"
            value={style.backgroundColor || '#000000'}
            onChange={(e) => updateStyle('backgroundColor', e.target.value)}
          />
          {style.backgroundColor && (
            <button
              type="button"
              className="color-clear-btn"
              onClick={() => updateStyle('backgroundColor', null)}
              title="Remove background color"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
