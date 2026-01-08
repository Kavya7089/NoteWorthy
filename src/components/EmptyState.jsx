import { Ghost } from 'lucide-react';
import { motion } from 'framer-motion';

const EmptyState = ({ isFiltered = false }) => {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center mt-8">
            <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="bg-white/5 p-6 rounded-full mb-6 border border-white/10 backdrop-blur-sm"
            >
                <Ghost className="w-12 h-12 text-purple-400/80" />
            </motion.div>
            <h3 className="text-xl font-medium text-white mb-2">
                {isFiltered ? "No matches found" : "No notes available"}
            </h3>
            <p className="text-gray-400">
                {isFiltered ? "Try selecting a different category." : "Add your first note to get started."}
            </p>
        </div>
    );
};

export default EmptyState;
