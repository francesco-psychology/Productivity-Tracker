import React, { useState, useCallback, useMemo } from 'react';
import { Tag, Session, View } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import TimerView from './components/TimerView';
import HistoryView from './components/HistoryView';
import StatsView from './components/StatsView';
import TagsManagerView from './components/TagsManagerView';
import BottomNav from './components/BottomNav';
import { TAG_COLORS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.Timer);
  const [sessions, setSessions] = useLocalStorage<Session[]>('pomodoro-sessions', []);
  const [tags, setTags] = useLocalStorage<Tag[]>('pomodoro-tags', []);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(false);

  const tagsById = useMemo(() => {
    const map = new Map<string, Tag>();
    tags.forEach(tag => map.set(tag.id, tag));
    return map;
  }, [tags]);

  const addSession = useCallback((session: Omit<Session, 'id' | 'notes'>) => {
    setSessions(prev => [{ ...session, id: Date.now().toString(), notes: '' }, ...prev]);
  }, [setSessions]);
  
  const updateSession = useCallback((sessionId: string, updates: Partial<Omit<Session, 'id'>>) => {
    setSessions(prev => prev.map(s => s.id === sessionId ? { ...s, ...updates } : s));
  }, [setSessions]);

  const addTag = useCallback((tag: Omit<Tag, 'id' | 'color'>) => {
    const newTag: Tag = {
      ...tag,
      id: Date.now().toString(),
      color: TAG_COLORS[tags.length % TAG_COLORS.length],
    };
    setTags(prev => [...prev, newTag]);
    return newTag;
  }, [setTags, tags.length]);

  const updateTag = useCallback((updatedTag: Tag) => {
    setTags(prev => prev.map(t => t.id === updatedTag.id ? updatedTag : t));
  }, [setTags]);

  const deleteTag = useCallback((tagId: string) => {
    setTags(prev => prev.filter(t => t.id !== tagId && t.parentId !== tagId));
    setSessions(prev => prev.map(s => ({
      ...s,
      tagIds: s.tagIds.filter(id => id !== tagId)
    })));
  }, [setTags, setSessions]);


  const renderView = () => {
    switch (view) {
      case View.Timer:
        return <TimerView allTags={tags} addSession={addSession} addTag={addTag} setIsTimerActive={setIsTimerActive} />;
      case View.History:
        return <HistoryView sessions={sessions} tagsById={tagsById} updateSession={updateSession} />;
      case View.Stats:
        return <StatsView sessions={sessions} allTags={tags} />;
      case View.Tags:
        return <TagsManagerView 
            tags={tags} 
            sessions={sessions}
            updateTag={updateTag} 
            deleteTag={deleteTag} 
            addTag={addTag}
            setTags={setTags}
            setSessions={setSessions}
        />;
      default:
        return <TimerView allTags={tags} addSession={addSession} addTag={addTag} setIsTimerActive={setIsTimerActive} />;
    }
  };

  return (
    <div className="flex flex-col h-screen font-sans">
      <main className="flex-1 overflow-y-auto pb-20">
        <div className="max-w-2xl mx-auto p-4">
          {renderView()}
        </div>
      </main>
      <BottomNav currentView={view} setView={setView} isTimerActive={isTimerActive} />
    </div>
  );
};

export default App;