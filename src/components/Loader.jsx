import { motion } from 'framer-motion';

const Loader = () => {
    return (
        <div className="w-full max-w-4xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="glass rounded-xl p-5 h-48 flex flex-col space-y-3">
                    {/* Title Skeleton */}
                    <motion.div
                        className="h-6 w-3/4 bg-white/10 rounded"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
                    />
                    {/* Body Skeleton */}
                    <motion.div
                        className="h-4 w-full bg-white/5 rounded"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 + 0.1 }}
                    />
                    <motion.div
                        className="h-4 w-5/6 bg-white/5 rounded"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 + 0.2 }}
                    />
                    <motion.div
                        className="h-4 w-4/6 bg-white/5 rounded"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 + 0.3 }}
                    />

                    {/* Date Skeleton */}
                    <div className="mt-auto pt-4">
                        <motion.div
                            className="h-3 w-1/4 bg-white/5 rounded"
                            animate={{ opacity: [0.3, 0.6, 0.3] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 + 0.4 }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Loader;
