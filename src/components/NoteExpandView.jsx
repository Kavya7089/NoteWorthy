import { motion } from 'framer-motion';
import { X, Calendar } from 'lucide-react';
import { CATEGORIES } from '../constants';

const NoteExpandView = ({ note, onClose }) => {
    const category = CATEGORIES.find(c => c.id === note.category);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 backdrop-blur-md"
                onClick={onClose}
            />

            <motion.div
                layoutId={note.id}
                className="glass w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-3xl p-8 relative z-50 shadow-2xl cursor-default"
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="mb-6">
                    <div className="flex items-start justify-between gap-4 mb-2">
                        <motion.h2 className="text-3xl font-bold text-white max-w-[80%]">{note.title}</motion.h2>
                        {category && (
                            <span className={`text-xs px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold border ${category.border} ${category.color}/10 ${category.text}`}>
                                {category.label}
                            </span>
                        )}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-2" />
                        {note.createdAt}
                    </div>
                </div>

                <motion.div
                    className="text-gray-300 font-mono text-lg leading-relaxed whitespace-pre-wrap break-words"
                    dangerouslySetInnerHTML={{ __html: note.description }}
                />
            </motion.div>
        </div>
    );
};

export default NoteExpandView;
