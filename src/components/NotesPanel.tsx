import { useState } from 'react';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export default function NotesPanel() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      title: 'Two Sum Approach',
      content: 'Use a hash map to store values and their indices. For each element, check if target - current element exists in the map.',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '2',
      title: 'Binary Search Template',
      content: 'Remember to use while (left <= right) condition. Update pointers correctly: left = mid + 1, right = mid - 1.',
      createdAt: new Date(Date.now() - 86400000),
      updatedAt: new Date(Date.now() - 86400000)
    }
  ]);
  
  const [newNote, setNewNote] = useState({ title: '', content: '' });
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editContent, setEditContent] = useState({ title: '', content: '' });

  const handleAddNote = () => {
    if (newNote.title.trim() && newNote.content.trim()) {
      const note: Note = {
        id: Date.now().toString(),
        title: newNote.title,
        content: newNote.content,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setNotes([note, ...notes]);
      setNewNote({ title: '', content: '' });
    }
  };

  const handleEditNote = (id: string) => {
    const note = notes.find(n => n.id === id);
    if (note) {
      setEditContent({ title: note.title, content: note.content });
      setIsEditing(id);
    }
  };

  const handleSaveEdit = () => {
    if (isEditing && editContent.title.trim() && editContent.content.trim()) {
      setNotes(notes.map(note => 
        note.id === isEditing 
          ? { ...note, title: editContent.title, content: editContent.content, updatedAt: new Date() } 
          : note
      ));
      setIsEditing(null);
    }
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg">
      <h2 className="text-xl font-bold text-white mb-6">My Notes</h2>
      
      {/* Add Note Form */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-white mb-3">Add New Note</h3>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Note title"
            className="w-full rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={newNote.title}
            onChange={(e) => setNewNote({...newNote, title: e.target.value})}
          />
          <textarea
            placeholder="Note content"
            rows={3}
            className="w-full rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={newNote.content}
            onChange={(e) => setNewNote({...newNote, content: e.target.value})}
          />
          <button
            onClick={handleAddNote}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium rounded-lg transition-all duration-300"
          >
            Add Note
          </button>
        </div>
      </div>
      
      {/* Notes List */}
      <div className="space-y-4">
        {notes.length === 0 ? (
          <div className="text-center py-8">
            <svg className="mx-auto h-12 w-12 text-purple-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-white">No notes yet</h3>
            <p className="mt-2 text-purple-200">Add your first note to get started</p>
          </div>
        ) : (
          notes.map(note => (
            <div key={note.id} className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4">
              {isEditing === note.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    className="w-full rounded-lg bg-white/10 backdrop-blur-lg border border-white/20 px-3 py-2 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={editContent.title}
                    onChange={(e) => setEditContent({...editContent, title: e.target.value})}
                  />
                  <textarea
                    rows={3}
                    className="w-full rounded-lg bg-white/10 backdrop-blur-lg border border-white/20 px-3 py-2 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={editContent.content}
                    onChange={(e) => setEditContent({...editContent, content: e.target.value})}
                  />
                  <div className="flex justify-end space-x-2">
                    <button
                      onClick={() => setIsEditing(null)}
                      className="px-3 py-1 bg-white/10 backdrop-blur-lg border border-white/20 text-white text-sm rounded-lg hover:bg-white/20 transition-all duration-300"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveEdit}
                      className="px-3 py-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-sm font-medium rounded-lg transition-all duration-300"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-white">{note.title}</h3>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleEditNote(note.id)}
                        className="text-purple-300 hover:text-white"
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => handleDeleteNote(note.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <p className="text-purple-100 mb-3 whitespace-pre-line">{note.content}</p>
                  <div className="text-xs text-purple-300">
                    Last updated: {note.updatedAt.toLocaleDateString()}
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}