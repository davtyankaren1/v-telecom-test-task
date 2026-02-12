import { cn } from '../../lib/utils';

export default function Footer({ isCollapsed }) {
    return (
        <footer className={cn(
            "bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 transition-all duration-300",
            "ml-0",
            isCollapsed ? "lg:ml-20" : "lg:ml-60"
        )}>
            <div className="px-4 md:px-6 py-4">
                <p className="text-xs text-center text-gray-500 dark:text-gray-400 font-medium">
                    Առաջադրանքը կատարվել է <span className="text-primary font-semibold">Կարեն Դավթյանի</span> կողմից
                </p>
            </div>
        </footer>
    );
}
