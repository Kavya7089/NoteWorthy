import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Loader from './components/Loader';
import EmptyState from './components/EmptyState';
import RichNoteForm from './components/RichNoteForm';
import NoteList from './components/NoteList';
import NoteExpandView from './components/NoteExpandView';
import Background3D from './components/Background3D';
import { CATEGORIES } from './constants';

function App() {
    const [loading, setLoading] = useState(true);
    const [notes, setNotes] = useState([]);
    const [selectedNote, setSelectedNote] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('all');

    useEffect(() => {
        // Simulate API call
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    const addNote = (note) => {
        setNotes((prev) => [note, ...prev]);
    };

    const deleteNote = (id) => {
        setNotes((prev) => prev.filter((note) => note.id !== id));
        if (selectedNote?.id === id) setSelectedNote(null);
    };

    const filteredNotes = selectedCategory === 'all'
        ? notes
        : notes.filter(note => note.category === selectedCategory);

    return (
        <div className="min-h-screen text-gray-100 p-6 md:p-12 font-sans selection:bg-purple-500/30 relative overflow-hidden">
            <Background3D />
            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div
                        key="loader"
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Loader />
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-5xl mx-auto relative z-10"
                    >
                        <header className="text-center mb-12">
                            <motion.h1
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 tracking-tight mb-3"
                            >
                                NoteWorthy
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-gray-400 text-lg"
                            >
                                Capture your thoughts in the void.
                            </motion.p>
                        </header>

                        <div className="max-w-2xl mx-auto">
                            <RichNoteForm onAddNote={addNote} />
                        </div>

                        <main className="min-h-[200px] mt-12">
                            {/* Filter Bar */}
                            {notes.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide justify-center"
                                >
                                    <button
                                        onClick={() => setSelectedCategory('all')}
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === 'all'
                                                ? 'bg-white text-black shadow-lg shadow-white/20'
                                                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                            }`}
                                    >
                                        All
                                    </button>
                                    {CATEGORIES.map(cat => (
                                        <button
                                            key={cat.id}
                                            onClick={() => setSelectedCategory(cat.id)}
                                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === cat.id
                                                    ? `${cat.color} ${cat.text.replace('200', '900')} shadow-lg shadow-${cat.color.replace('bg-', '')}/30`
                                                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                                }`}
                                        >
                                            {cat.label}
                                        </button>
                                    ))}
                                </motion.div>
                            )}

                            {filteredNotes.length > 0 ? (
                                <NoteList
                                    notes={filteredNotes}
                                    onDeleteNote={deleteNote}
                                    onNoteClick={setSelectedNote}
                                />
                            ) : (
                                <EmptyState isFiltered={notes.length > 0} />
                            )}
                        </main>

                        
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {selectedNote && (
                    <NoteExpandView
                        note={selectedNote}
                        onClose={() => setSelectedNote(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

export default App;
