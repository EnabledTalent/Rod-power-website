"use client";

import { motion, AnimatePresence } from "framer-motion";

interface ComingSoonModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ComingSoonModal({ isOpen, onClose }: ComingSoonModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="pointer-events-auto w-full max-w-[400px] rounded-[24px] border border-white/20 bg-[#0F3A5C] p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                        >
                            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#d8312b]/10 text-[#d8312b]">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 8V12M12 16H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>

                            <h2 className="text-[28px] font-bold text-white font-[family-name:var(--font-inter)]">Coming Soon</h2>
                            <p className="mt-4 text-[16px] leading-relaxed text-white/70 font-[family-name:var(--font-inter)]">
                                The Community Hub is currently under development. Stay tuned for updates as we build a more connected Brampton together!
                            </p>

                            <button
                                onClick={onClose}
                                className="mt-8 w-full rounded-full bg-[#d8312b] py-3.5 text-[15px] font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
                            >
                                Close
                            </button>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
