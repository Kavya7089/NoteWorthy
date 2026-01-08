import { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NoteForm = ({ onAddNote }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) {
            setError(true);
            // Reset error state after animation triggers to allow re-trigger
            setTimeout(() => setError(false), 500);
            return;
        }

        onAddNote({
            id: Date.now().toString(),
            title: title.trim(),
            description: description.trim(),
            createdAt: new Date().toLocaleDateString()
        });

        setTitle('');
        setDescription('');
        setError(false);
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-6 mb-12"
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

                <div>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Description (optional)"
                        rows="3"
                        className="glass-input w-full px-5 py-3 rounded-xl focus:outline-none resize-none"
                    />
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

export default NoteForm;
