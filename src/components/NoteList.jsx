import { AnimatePresence } from 'framer-motion';
import NoteCard from './NoteCard';

const NoteList = ({ notes, onDeleteNote, onNoteClick }) => {
    return (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 w-full max-w-7xl mx-auto px-4">
            <AnimatePresence mode="popLayout">
                {notes.map((note) => (
                    <div key={note.id} className="break-inside-avoid mb-6">
                        <NoteCard
                            note={note}
                            onDelete={onDeleteNote}
                            onClick={onNoteClick}
                        />
                    </div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default NoteList;
