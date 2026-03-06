import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { actions } from '../../context/AppStateContext';
import { createEmptyBlock } from '../../context/AppStateContext';
import BlockList from '../../components/editor/BlockList';
import slugify from '../../utils/slugify';

export default function GuideEditorPage() {
  const { gameId, guideId } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useAppState();
  const game = (state.games || []).find((g) => g.id === gameId);
  const isNew = !guideId || guideId === 'new';
  const existingGuide = !isNew ? (state.guides || []).find((g) => g.id === guideId) : null;

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [author, setAuthor] = useState('');
  const [blocks, setBlocks] = useState([]);
  const [pageBackgroundColor, setPageBackgroundColor] = useState(null);
  const [published, setPublished] = useState(false);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (existingGuide) {
      setTitle(existingGuide.title || '');
      setSlug(existingGuide.slug || slugify(existingGuide.title) || '');
      setAuthor(existingGuide.author || '');
      setBlocks(Array.isArray(existingGuide.blocks) ? [...existingGuide.blocks] : []);
      setPageBackgroundColor(existingGuide.pageBackgroundColor || null);
      setPublished(!!existingGuide.published);
      setTags(Array.isArray(existingGuide.tags) ? [...existingGuide.tags] : []);
      setSlugTouched(true);
    } else if (isNew) {
      setTitle('');
      setSlug('');
      setAuthor(state.currentAdmin?.username || '');
      setSlugTouched(false);
      setBlocks([]);
      setPageBackgroundColor(null);
      setPublished(false);
      setTags([]);
    }
  }, [existingGuide, isNew, state.currentAdmin?.username]);

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    if (!slugTouched) setSlug(slugify(newTitle));
  };

  const handleSlugChange = (e) => {
    setSlugTouched(true);
    setSlug(e.target.value);
  };

  const addTag = () => {
    const value = tagInput.trim().toLowerCase();
    if (value && !tags.includes(value)) {
      setTags((prev) => [...prev, value]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    }
  };

  if (!game) {
    return (
      <div className="admin-card" style={{ textAlign: 'center', marginTop: '2rem' }}>
        <p>Game not found.</p>
        <Link to="/admin/games" className="admin-btn secondary">Back to games</Link>
      </div>
    );
  }

  if (game.createdBy !== state.currentAdmin?.id) {
    return (
      <div className="admin-card" style={{ textAlign: 'center', marginTop: '2rem' }}>
        <p>You can only edit guides for games you created.</p>
        <Link to="/admin/games" className="admin-btn secondary">Back to games</Link>
      </div>
    );
  }

  const addBlock = (type) => {
    setBlocks((prev) => [...prev, createEmptyBlock(type)]);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const slugValue = slug || slugify(title);
    if (isNew) {
      dispatch(actions.addGuide({
        gameId,
        title,
        slug: slugValue,
        author,
        blocks,
        tags,
        published,
        pageBackgroundColor,
        order: (state.guides || []).filter((g) => g.gameId === gameId).length,
      }));
      navigate(`/admin/games/${gameId}/guides`);
    } else {
      dispatch(actions.updateGuide(guideId, { title, slug: slugValue, author, blocks, tags, published, pageBackgroundColor }));
      navigate(`/admin/games/${gameId}/guides`);
    }
  };

  return (
    <div className="guide-editor-page">
      <h1>{isNew ? 'New guide' : 'Edit guide'}</h1>
      <p>
        <Link to={`/admin/games/${gameId}/guides`}>← Back to guides</Link>
      </p>
      <div className="admin-card">
        <form onSubmit={handleSave} className="admin-form">
          <div>
            <label htmlFor="guide-title">Title</label>
            <input
              id="guide-title"
              value={title}
              onChange={handleTitleChange}
              required
              placeholder="e.g. Getting Started"
            />
          </div>
          <div>
            <label htmlFor="guide-slug">Slug (URL)</label>
            <input
              id="guide-slug"
              value={slug}
              onChange={handleSlugChange}
              placeholder="e.g. getting-started"
            />
          </div>
          <div>
            <label htmlFor="guide-author">Author</label>
            <input
              id="guide-author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. John Doe"
            />
          </div>

          <div className="guide-tags-section">
            <label htmlFor="guide-tags">Tags</label>
            <div className="guide-tags-input-row">
              <input
                id="guide-tags"
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                placeholder="Add a tag (e.g. beginner, walkthrough)"
              />
              <button type="button" className="admin-btn secondary" onClick={addTag}>
                Add
              </button>
            </div>
            {tags.length > 0 && (
              <ul className="guide-tags-list">
                {tags.map((tag) => (
                  <li key={tag} className="guide-tag-pill">
                    {tag}
                    <button type="button" className="guide-tag-remove" onClick={() => removeTag(tag)} aria-label={`Remove ${tag}`}>
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="page-bg-section">
            <label>Page background color</label>
            <div className="color-picker-row">
              <input
                type="color"
                value={pageBackgroundColor || '#0c0c18'}
                onChange={(e) => setPageBackgroundColor(e.target.value)}
              />
              {pageBackgroundColor && (
                <button
                  type="button"
                  className="color-clear-btn"
                  onClick={() => setPageBackgroundColor(null)}
                >
                  Reset to default
                </button>
              )}
            </div>
          </div>

          <div className="block-editor-section">
            <h3>Content blocks</h3>
            <div className="add-block-buttons">
              <button type="button" onClick={() => addBlock('title')}>+ Title</button>
              <button type="button" onClick={() => addBlock('image')}>+ Image</button>
              <button type="button" onClick={() => addBlock('text')}>+ Text</button>
            </div>
            {blocks.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#555', border: '1px dashed #333', borderRadius: '8px' }}>
                Add blocks above to build your guide content
              </div>
            )}
            <BlockList blocks={blocks} onBlocksChange={setBlocks} />
          </div>

          <div className="publish-toggle-row">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
              />
              <span className="toggle-text">{published ? 'Published' : 'Draft'}</span>
            </label>
          </div>
          <button type="submit">{isNew ? 'Create guide' : 'Save guide'}</button>
        </form>
      </div>
    </div>
  );
}
