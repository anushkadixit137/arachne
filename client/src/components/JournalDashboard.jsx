import React, { useState, useEffect } from 'react';
import { API } from '../api/axios';
import { Lock, Globe, BookOpen, Send, Sparkles } from 'lucide-react';

export default function JournalDashboard() {
  const [activeTab, setActiveTab] = useState('my-journals'); // 'my-journals' | 'public-feed'
  const [journals, setJournals] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPrivate, setIsPrivate] = useState(true);
  const [loading, setLoading] = useState(false);

  // Fetch journals based on selected tab
  const fetchJournals = async () => {
    try {
      const endpoint = activeTab === 'my-journals' ? '/journals/my-journals' : '/journals/public';
      const { data } = await API.get(endpoint);
      setJournals(data);
    } catch (err) {
      console.error('Error fetching journals:', err);
    }
  };

  useEffect(() => {
    fetchJournals();
  }, [activeTab]);

  // Handle entry creation
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;

    setLoading(true);
    try {
      await API.post('/journals', {
        title,
        content,
        is_private: isPrivate,
      });
      setTitle('');
      setContent('');
      setIsPrivate(true);
      fetchJournals(); // Refresh feed after creation
    } catch (err) {
      console.error('Failed to create journal:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2> Arachne Journal Dashboard</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => setActiveTab('my-journals')}
            style={{ padding: '0.5rem 1rem', cursor: 'pointer', fontWeight: activeTab === 'my-journals' ? 'bold' : 'normal' }}
          >
            My Private & Shared Entries
          </button>
          <button 
            onClick={() => setActiveTab('public-feed')}
            style={{ padding: '0.5rem 1rem', cursor: 'pointer', fontWeight: activeTab === 'public-feed' ? 'bold' : 'normal' }}
          >
            Public Community Feed
          </button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* LEFT COLUMN: Composition Panel */}
        <div style={{ background: '#a0b7ce', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e9ecef' }}>
          <h3>Compose New Entry</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input 
              type="text" 
              placeholder="Entry Title..." 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}
              required
            />
            <textarea 
              rows="8" 
              placeholder="Write your reflections or dreams here..." 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem', resize: 'vertical' }}
              required
            />
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={isPrivate} 
                  onChange={(e) => setIsPrivate(e.target.checked)} 
                />
                {isPrivate ? <Lock size={16} /> : <Globe size={16} />}
                <span>{isPrivate ? 'Keep Private' : 'Publish to Community Feed'}</span>
              </label>

              <button 
                type="submit" 
                disabled={loading}
                style={{ padding: '0.75rem 1.5rem', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                {loading ? 'Saving...' : 'Post Entry'}
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: Feed Display */}
        <div>
          <h3>{activeTab === 'my-journals' ? ' My Entries' : ' Community Feed'}</h3>
          {journals.length === 0 ? (
            <p style={{ color: '#6c757d' }}>No journal entries found in this view.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {journals.map((entry) => (
                <div key={entry.id} style={{ border: '1px solid #dee2e6', padding: '1rem', borderRadius: '6px', background: '#fff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: 0 }}>{entry.title}</h4>
                    {entry.is_private ? <Lock size={14} color="#6c757d" /> : <Globe size={14} color="#28a745" />}
                  </div>
                  <p style={{ color: '#495057', fontSize: '0.95rem', whiteSpace: 'pre-wrap' }}>{entry.content}</p>
                  
                  {entry.ai_interpretation && (
                    <div style={{ marginTop: '0.75rem', padding: '0.75rem', backgroundColor: '#eef2ff', borderRadius: '4px', fontSize: '0.9rem' }}>
                      <strong style={{ color: '#4f46e5', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Sparkles size={14} /> AI Interpretation:
                      </strong>
                      <p style={{ margin: '0.25rem 0 0 0', color: '#3730a3' }}>{entry.ai_interpretation}</p>
                    </div>
                  )}

                  <small style={{ color: '#adb5bd', display: 'block', marginTop: '0.5rem' }}>
                    {new Date(entry.created_at).toLocaleDateString()}
                  </small>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}