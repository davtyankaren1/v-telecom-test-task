import { useState, useRef, useEffect } from 'react';
import { Bell, ChevronsLeft, ChevronsRight } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
import { cn } from '../../lib/utils';
import NotificationsDropdown from '../dashboard/NotificationsDropdown';

export default function Header({ toggleSidebar, isCollapsed }) {
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const notificationWrapperRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (notificationWrapperRef.current && !notificationWrapperRef.current.contains(event.target)) {
                setIsNotificationsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 right-0 left-0 z-40 h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 transition-all duration-300",
                "ml-0 lg:ml-[var(--sidebar-width)]"
            )}
            style={{
                '--sidebar-width': isCollapsed ? '5rem' : '15rem',
            }}
        >
            <div className="flex items-center justify-between h-full px-4 md:px-6">
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleSidebar}
                        className={cn(
                            "p-2 rounded-md transition-colors cursor-pointer",
                            "bg-primary/5 text-primary hover:bg-primary/20",
                            !isCollapsed && "lg:bg-transparent lg:text-gray-600 lg:hover:bg-[var(--color-gray)] dark:lg:text-gray-300 dark:lg:hover:bg-gray-700"
                        )}
                    >
                        <ChevronsRight className="w-6 h-6 lg:hidden" />

                        <div className="hidden lg:block">
                            {isCollapsed ? <ChevronsRight className="w-6 h-6" /> : <ChevronsLeft className="w-6 h-6" />}
                        </div>
                    </button>
                </div>

                <div className="flex items-center gap-2 md:gap-4">
                    <ThemeToggle />

                    <div className="relative" ref={notificationWrapperRef}>
                        <button
                            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                            className={cn(
                                "relative p-2 rounded-full transition-colors cursor-pointer",
                                isNotificationsOpen
                                    ? "bg-primary/10 text-primary"
                                    : "hover:bg-[var(--color-gray)] dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
                            )}
                        >
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></span>
                        </button>

                        <NotificationsDropdown
                            isOpen={isNotificationsOpen}
                            onClose={() => setIsNotificationsOpen(false)}
                        />
                    </div>

                    <button className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-200 dark:bg-gray-700 hover:ring-2 hover:ring-primary/50 transition-all overflow-hidden">
                        <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jerry"
                            alt="User Avatar"
                            className="w-full h-full object-cover"
                        />
                    </button>
                </div>
            </div>
        </header>
    );
}
