import { useState, useRef, useEffect } from 'react';
import { Plus, Bold, Highlighter, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useSpeechToText from '../hooks/useSpeechToText';
import { CATEGORIES } from '../constants';

const RichNoteForm = ({ onAddNote }) => {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0].id);
    const descriptionRef = useRef('');
    const [error, setError] = useState(false);
    const [showHighlighters, setShowHighlighters] = useState(false);
    const editorRef = useRef(null);

    const { isListening, transcript, startListening, stopListening } = useSpeechToText();

    // Append voice transcript to editor
    useEffect(() => {
        if (transcript) {
            const editor = editorRef.current;
            if (editor) {
                const currentContent = editor.innerHTML;
                const spacer = currentContent && !currentContent.endsWith(' ') ? ' ' : '';
                editor.innerHTML = currentContent + spacer + transcript;
                descriptionRef.current = editor.innerHTML;

                const range = document.createRange();
                const sel = window.getSelection();
                range.selectNodeContents(editor);
                range.collapse(false);
                sel.removeAllRanges();
                sel.addRange(range);
            }
        }
    }, [transcript]);

    const executeCommand = (command, value = null) => {
        const editor = editorRef.current;
        if (!editor) return;

        editor.focus();

        if (command === 'bold') {
            document.execCommand('bold', false, null);
        } else if (command === 'highlight') {
            const selection = window.getSelection();
            if (selection.rangeCount > 0) {
                const range = selection.getRangeAt(0);
                const span = document.createElement('span');
                span.className = value;
                span.textContent = selection.toString();

                range.deleteContents();
                range.insertNode(span);

                range.setStartAfter(span);
                range.setEndAfter(span);
                selection.removeAllRanges();
                selection.addRange(range);
            }
        }

        descriptionRef.current = editor.innerHTML;
    };

    const handleInput = (e) => {
        descriptionRef.current = e.currentTarget.innerHTML;
    };

    const toggleListening = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) {
            setError(true);
            setTimeout(() => setError(false), 500);
            return;
        }

        onAddNote({
            id: Date.now().toString(),
            title: title.trim(),
            description: descriptionRef.current,
            category,
            createdAt: new Date().toLocaleDateString()
        });

        setTitle('');
        descriptionRef.current = '';
        setCategory(CATEGORIES[0].id);
        if (editorRef.current) {
            editorRef.current.innerHTML = '';
        }
        setError(false);
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-6 mb-12 relative z-20"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
        >
            <div className="space-y-5">
                <div>
                    <motion.div
                        animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                        transition={{ duration: 0.4 }}
                    >
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Title"
                            className={`glass-input w-full px-5 py-3 rounded-xl focus:outline-none ${error ? 'border-red-500/50' : ''}`}
                        />
                    </motion.div>
                    <AnimatePresence>
                        {error && (
                            <motion.p
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="text-red-400 text-sm mt-2 ml-1"
                            >
                                Title is required
                            </motion.p>
                        )}
                    </AnimatePresence>
                </div>

                <div className="relative">
                    {/* Toolbar */}
                    <div className="flex items-center gap-2 mb-2 px-2">
                        <button
                            type="button"
                            onMouseDown={(e) => { e.preventDefault(); executeCommand('bold'); }}
                            className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                            title="Bold"
                        >
                            <Bold className="w-4 h-4" />
                        </button>

                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setShowHighlighters(!showHighlighters)}
                                className={`p-1.5 rounded-lg hover:bg-white/10 transition-colors ${showHighlighters ? 'text-purple-400' : 'text-gray-400'}`}
                                title="Highlight"
                            >
                                <Highlighter className="w-4 h-4" />
                            </button>
                            <AnimatePresence>
                                {showHighlighters && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9, y: 5 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9, y: 5 }}
                                        className="absolute top-full left-0 mt-1 flex gap-1 p-1 bg-gray-900/90 border border-white/10 rounded-lg shadow-xl backdrop-blur-md z-30"
                                    >
                                        <button type="button" onMouseDown={(e) => { e.preventDefault(); executeCommand('highlight', 'highlight-pink'); setShowHighlighters(false); }} className="w-6 h-6 rounded bg-pink-500/50 hover:bg-pink-500 transition-colors ring-1 ring-inset ring-white/20" />
                                        <button type="button" onMouseDown={(e) => { e.preventDefault(); executeCommand('highlight', 'highlight-cyan'); setShowHighlighters(false); }} className="w-6 h-6 rounded bg-cyan-500/50 hover:bg-cyan-500 transition-colors ring-1 ring-inset ring-white/20" />
                                        <button type="button" onMouseDown={(e) => { e.preventDefault(); executeCommand('highlight', 'highlight-lime'); setShowHighlighters(false); }} className="w-6 h-6 rounded bg-lime-500/50 hover:bg-lime-500 transition-colors ring-1 ring-inset ring-white/20" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Voice Dictation Button */}
                        <div className="ml-2 pl-2 border-l border-white/10">
                            <motion.button
                                type="button"
                                onClick={toggleListening}
                                animate={isListening ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                                transition={isListening ? { repeat: Infinity, duration: 1.5 } : {}}
                                className={`p-1.5 rounded-full transition-colors ${isListening ? 'bg-red-500/20 text-red-400' : 'hover:bg-white/10 text-gray-400 hover:text-white'}`}
                                title="Voice Dictation"
                            >
                                <Mic className="w-4 h-4" />
                            </motion.button>
                        </div>

                        <span className="text-xs text-gray-500 ml-auto">HTML/Markdown Supported</span>
                    </div>

                    <div
                        ref={editorRef}
                        contentEditable
                        onInput={handleInput}
                        placeholder="Add details..."
                        className="glass-input w-full px-5 py-3 rounded-xl focus:outline-none min-h-[120px] font-mono text-sm leading-relaxed overflow-y-auto cursor-text text-white"
                        style={{ whiteSpace: 'pre-wrap' }}
                    />
                </div>

                {/* Category Selection */}
                <div className="flex gap-2 flex-wrap">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => setCategory(cat.id)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${category === cat.id
                                ? `${cat.color}/20 ${cat.text} border ${cat.border} shadow-[0_0_10px_rgba(0,0,0,0.5)] shadow-${cat.color}/30`
                                : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10'
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-medium py-3 rounded-xl shadow-lg hover:shadow-purple-500/25 transition-all flex items-center justify-center gap-2 group"
                >
                    <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                    Add Note
                </motion.button>
            </div>
        </motion.form>
    );
};

export default RichNoteForm;
