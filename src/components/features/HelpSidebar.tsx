"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, HelpCircle } from 'lucide-react';

interface HelpItem {
    title: string;
    description: string;
}

interface HelpSection {
    title: string;
    items: HelpItem[];
}

interface PageHelp {
    title: string;
    description: string;
    sections?: HelpSection[];
    features?: HelpItem[];
}

interface HelpSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    content: PageHelp;
}

export function HelpSidebar({ isOpen, onClose, content }: HelpSidebarProps) {
    const [width, setWidth] = useState(400);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [startWidth, setStartWidth] = useState(width);
    const sidebarRef = useRef<HTMLDivElement>(null);
    const resizeHandleRef = useRef<HTMLDivElement>(null);
    const minWidth = 300;
    const maxWidth = 600;

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setStartX(e.clientX);
        setStartWidth(width);
        e.preventDefault();
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isDragging) return;
            const newWidth = startWidth - (e.clientX - startX);
            if (newWidth >= minWidth && newWidth <= maxWidth) {
                setWidth(newWidth);
            }
        };

        const handleMouseUp = () => {
            setIsDragging(false);
        };

        if (isDragging) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, startWidth, startX, width]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (!isOpen) return;
            const target = e.target as Element;
            if (target.closest('.help-toggle-button')) return;
            if (sidebarRef.current && !sidebarRef.current.contains(target)) {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, onClose]);

    return (
        <AnimatePresence mode="sync">
            {isOpen && (
                <>
                    <motion.div
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    />

                    <motion.div
                        ref={sidebarRef}
                        className="fixed top-5 right-5 bottom-5 rounded-lg bg-white dark:bg-gray-900 shadow-xl flex flex-col overflow-hidden origin-top-right z-50"
                        style={{ width: `${width}px` }}
                        initial={{ x: "100%", opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: "100%", opacity: 0 }}
                        transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    >
                        <div
                            ref={resizeHandleRef}
                            className="absolute left-0 top-0 bottom-0 w-1 cursor-ew-resize hover:bg-blue-500/50 group z-10"
                            onMouseDown={handleMouseDown}
                        >
                            <div className="absolute inset-y-0 left-0 w-1 bg-transparent group-hover:bg-blue-500/50"></div>
                        </div>

                        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <HelpCircle className="h-5 w-5 text-blue-600" />
                                <h2 className="text-lg font-semibold">Help & Information</h2>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={onClose} className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400">
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                        </div>

                        <div className="flex-grow overflow-y-auto px-6 py-4">
                            <div className="mb-6">
                                <h3 className="text-xl font-bold mb-2">{content.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{content.description}</p>
                            </div>

                            {content.sections?.map((section, index) => (
                                <div key={index} className="mb-8">
                                    <h4 className="text-lg font-semibold mb-3 text-blue-600 dark:text-blue-400">{section.title}</h4>
                                    <div className="space-y-4">
                                        {section.items.map((item, itemIndex) => (
                                            <div key={itemIndex} className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                                                <h5 className="font-medium mb-2">{item.title}</h5>
                                                <p className="text-gray-600 dark:text-gray-400 text-sm">{item.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
