import { BarChart2, ChevronsLeft, FileText, Home, Layout, Settings, Users } from 'lucide-react';
import { cn } from '../../lib/utils';

const menuItems = [
    { icon: Home, label: 'Վահանակ', active: true },
    { icon: Layout, label: 'Ծառայություններ', active: false },
    { icon: FileText, label: 'Հայցեր', active: false },
    { icon: Users, label: 'Բաժանորդներ', active: false },
    { icon: BarChart2, label: 'Վիճակագրություն', active: false },
    { icon: Settings, label: 'Կարգավորումներ', active: false },
];

export default function Sidebar({ isOpen, onClose, isCollapsed }) {
    return (
        <>
            <div className={cn(
                "fixed inset-0 z-40 bg-black/50 lg:hidden transition-opacity duration-300",
                isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            )}
                onClick={onClose}
            />

            <aside
                className={cn(
                    "fixed top-0 left-0 bottom-0 z-50 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-xl lg:shadow-none overflow-hidden transition-all duration-300 ease-in-out",
                    "w-full lg:w-[var(--sidebar-desktop-width)]",
                    isOpen ? "translate-x-0" : "-translate-x-full",
                    "lg:translate-x-0"
                )}
                style={{
                    '--sidebar-desktop-width': isCollapsed ? '5rem' : '15rem',
                }}
            >
                <div className="flex items-center justify-between px-6 h-16 w-full lg:hidden border-b border-gray-200 dark:border-gray-700 absolute top-0 left-0 right-0 bg-white dark:bg-gray-800 z-50">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F15A26] to-[#ff9e7d] flex items-center justify-center shrink-0">
                            <span className="text-white font-bold text-lg leading-none">K</span>
                        </div>
                        <span className="text-lg font-bold tracking-wide text-gray-800 dark:text-white whitespace-nowrap">
                            Admin
                        </span>
                    </div>

                    <button
                        onClick={onClose}
                        className="p-2 rounded-md text-gray-900 hover:bg-[var(--color-gray)] dark:text-gray-100 dark:hover:bg-gray-700 transition-colors ml-auto z-50 relative"
                    >
                        <ChevronsLeft className="w-6 h-6" />
                    </button>
                </div>

                <div className={cn(
                    "hidden lg:flex items-center h-16 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 absolute top-0 left-0 right-0 z-50 overflow-hidden px-6 transition-all duration-300",
                )}>
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F15A26] to-[#ff9e7d] flex items-center justify-center shrink-0">
                            <span className="text-white font-bold text-lg leading-none">K</span>
                        </div>
                        <span
                            className={cn(
                                "text-lg font-bold tracking-wide text-gray-800 dark:text-white whitespace-nowrap transition-all duration-300",
                                isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-auto"
                            )}
                        >
                            Ադմին
                        </span>
                    </div>
                </div>

                <div className="flex flex-col h-full py-6 overflow-y-auto overflow-x-hidden custom-scrollbar pt-25 lg:pt-27.5 pb-6">
                    <nav className="space-y-2 px-4">
                        {menuItems.map((item) => (
                            <a
                                key={item.label}
                                href="#"
                                title={isCollapsed ? item.label : ''}
                                className={cn(
                                    "flex items-center mb-3 py-3 font-bold rounded-lg group overflow-hidden",
                                    item.active
                                        ? "bg-primary/10 text-primary"
                                        : "text-gray-600 dark:text-gray-400 hover:bg-[var(--color-gray)] dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white"
                                )}
                                style={{
                                    paddingLeft: '16px',
                                    paddingRight: '16px',
                                    transition: 'padding 300ms cubic-bezier(0.4, 0, 0.2, 1), background-color 200ms ease, color 200ms ease',
                                }}
                            >
                                <item.icon
                                    className={cn(
                                        "shrink-0",
                                        item.active ? "text-primary" : "text-gray-400 group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300"
                                    )}
                                    style={{
                                        width: '20px',
                                        height: '20px',
                                        marginRight: isCollapsed ? '0' : '12px',
                                        transition: 'width 300ms cubic-bezier(0.4, 0, 0.2, 1), height 300ms cubic-bezier(0.4, 0, 0.2, 1), margin-right 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                                    }}
                                />

                                <span
                                    className="text-sm whitespace-nowrap"
                                    style={{
                                        opacity: isCollapsed ? 0 : 1,
                                        maxWidth: isCollapsed ? '0' : '200px',
                                        overflow: 'hidden',
                                        transition: 'opacity 200ms ease, max-width 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                                    }}
                                >
                                    {item.label}
                                </span>
                            </a>
                        ))}
                    </nav>

                    <div className="mt-auto px-3">
                        <div
                            className={cn(
                                "flex items-center p-2 rounded-lg transition-all duration-300 ease-in-out group overflow-hidden hover:bg-[var(--color-gray)] dark:hover:bg-gray-700/50 cursor-pointer border border-transparent",
                                isCollapsed ? "justify-center" : ""
                            )}
                            style={{
                                paddingLeft: isCollapsed ? '0' : '12px',
                                paddingRight: isCollapsed ? '0' : '12px',
                                transition: 'padding 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                            }}
                        >
                            <div className="shrink-0 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700 border border-gray-200 dark:border-gray-600"
                                style={{
                                    width: isCollapsed ? '36px' : '32px',
                                    height: isCollapsed ? '36px' : '32px',
                                    marginRight: isCollapsed ? '0' : '12px',
                                    transition: 'width 300ms cubic-bezier(0.4, 0, 0.2, 1), height 300ms cubic-bezier(0.4, 0, 0.2, 1), margin-right 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                                }}
                            >
                                <img
                                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jerry"
                                    alt="User"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div
                                className="flex flex-col"
                                style={{
                                    opacity: isCollapsed ? 0 : 1,
                                    maxWidth: isCollapsed ? '0' : '140px',
                                    overflow: 'hidden',
                                    transition: 'opacity 200ms ease, max-width 300ms cubic-bezier(0.4, 0, 0.2, 1)',
                                }}
                            >
                                <span className="text-sm font-bold text-gray-700 dark:text-gray-200 whitespace-nowrap">Admin</span>
                                <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">Admin</span>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
