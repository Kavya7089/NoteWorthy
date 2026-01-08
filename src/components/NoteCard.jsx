import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { CATEGORIES } from '../constants';

const NoteCard = ({ note, onClick }) => {
    const category = CATEGORIES.find(c => c.id === note.category);

    return (
        <motion.div
            layoutId={note.id}
            onClick={() => onClick(note)}
            className="glass rounded-xl p-5 hover:border-white/20 transition-colors group relative overflow-hidden cursor-zoom-in"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
        >
            <motion.div className="flex justify-between items-start mb-3 relative z-10 gap-2">
                <motion.h3 className="font-semibold text-white/90 text-lg leading-tight tracking-tight line-clamp-2 flex-1">
                    {note.title}
                </motion.h3>
                {category && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold border ${category.border} ${category.color}/10 ${category.text}`}>
                        {category.label}
                    </span>
                )}
            </motion.div>

            {note.description && (
                <motion.div
                    className="text-gray-400/90 text-sm leading-relaxed mb-4 font-mono break-words line-clamp-3"
                    dangerouslySetInnerHTML={{ __html: note.description }}
                />
            )}

            <div className="flex items-center text-xs text-white/20 mt-auto pt-3 border-t border-white/5">
                <Calendar className="w-3 h-3 mr-1.5" />
                {note.createdAt}
            </div>
        </motion.div>
    );
};

export default NoteCard;
