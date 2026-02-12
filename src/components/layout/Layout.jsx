import { useState, useCallback } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { cn } from '../../lib/utils';

export default function Layout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const toggleSidebar = useCallback(() => {
        if (window.innerWidth >= 1024) {
            setIsTransitioning(true);
            setIsCollapsed(prev => !prev);
            setTimeout(() => setIsTransitioning(false), 320);
        } else {
            setIsSidebarOpen(prev => !prev);
        }
    }, []);

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 font-sans text-gray-900 dark:text-gray-100">
            <Header toggleSidebar={toggleSidebar} isCollapsed={isCollapsed} />

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                isCollapsed={isCollapsed}
            />

            <main
                className={cn(
                    "pt-20 min-h-screen transition-all duration-300 ease-in-out",
                    isCollapsed ? "lg:pl-20" : "lg:pl-60",
                    isTransitioning && "pointer-events-none"
                )}
            >
                <div className="w-full px-4 md:px-8 py-8">
                    {children}
                </div>
            </main>

            <Footer isCollapsed={isCollapsed} />
        </div>
    );
}
