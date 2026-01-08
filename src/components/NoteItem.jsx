import { X, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const NoteItem = ({ note, onDelete }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
            whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            className="glass rounded-xl p-5 hover:border-white/20 transition-colors group relative overflow-hidden"
        >
            <div className="flex justify-between items-start mb-3 relative z-10">
                <h3 className="font-semibold text-white/90 text-lg leading-tight tracking-tight">{note.title}</h3>
                <button
                    onClick={() => onDelete(note.id)}
                    className="text-white/20 hover:text-red-400 transition-colors"
                    aria-label="Delete note"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            {note.description && (
                <p className="text-gray-400/90 text-sm leading-relaxed mb-4 font-mono break-words">
                    {note.description}
                </p>
            )}

            <div className="flex items-center text-xs text-white/20 mt-auto pt-3 border-t border-white/5">
                <Calendar className="w-3 h-3 mr-1.5" />
                {note.createdAt}
            </div>
        </motion.div>
    );
};

export default NoteItem;
