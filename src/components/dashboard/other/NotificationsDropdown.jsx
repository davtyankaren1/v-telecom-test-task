import { cn } from '../../../lib/utils';
import { MessageSquare, ShoppingCart, Truck, X } from 'lucide-react';

const notifications = [
    {
        id: 1,
        title: "Ձեր պատվերը ընդունված է",
        description: "Եթե մի քանի լեզուներ միավորում են քերականությունը",
        icon: ShoppingCart,
        color: "text-emerald-500",
        bgColor: "bg-emerald-100 dark:bg-emerald-500/20",
        time: "3 րոպե առաջ"
    },
    {
        id: 2,
        title: "Նոր հաղորդագրություն",
        description: "Դուք ունեք 87 չկարդացված հաղորդագրություն",
        icon: MessageSquare,
        color: "text-orange-500",
        bgColor: "bg-orange-100 dark:bg-orange-500/20",
        time: "1 ժամ առաջ"
    },
    {
        id: 3,
        title: "Ձեր ապրանքը առաքվել է",
        description: "Երկար հաստատված փաստ է, որ ընթերցողը",
        icon: Truck,
        color: "text-blue-500",
        bgColor: "bg-blue-100 dark:bg-blue-500/20",
        time: "5 ժամ առաջ"
    }
];

export default function NotificationsDropdown({ isOpen, onClose }) {
    return (
        <div
            className={cn(
                "fixed top-[4.5rem] left-1/2 -translate-x-1/2 w-[92vw] sm:absolute sm:top-[125%] sm:right-0 sm:left-auto sm:translate-x-0 sm:w-96 sm:mt-2",
                "bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50",
                "transition-all duration-300 ease-in-out transform origin-top sm:origin-top-right",
                isOpen
                    ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
            )}
        >
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between gap-4">
                <h3 className="font-bold text-gray-800 dark:text-white">Ծանուցումներ <span className="text-gray-400 font-normal">(258)</span></h3>
                <button onClick={onClose} className="p-1 rounded-full cursor-pointer hover:bg-[var(--color-gray)] dark:hover:bg-gray-700 text-gray-400 transition-colors shrink-0">
                    <X className="w-4 h-4" />
                </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto custom-scrollbar">
                {notifications.map((item) => (
                    <div key={item.id} className="p-4 flex gap-4 hover:bg-[var(--color-gray)] dark:hover:bg-gray-700/50 transition-colors border-b border-gray-50 dark:border-gray-700/50 last:border-none cursor-pointer group">
                        <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors",
                            item.bgColor,
                            item.color
                        )}>
                            <item.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-1 truncate">{item.title}</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">{item.description}</p>
                            <span className="text-[10px] text-gray-400 mt-2 block">{item.time}</span>
                        </div>
                    </div>
                ))
                }
            </div >

            <div className="p-3 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-center">
                <button className="text-sm font-semibold cursor-pointer text-primary hover:text-primary/80 transition-colors flex items-center justify-center gap-2 w-full py-1">
                    Դիտել բոլորը
                </button>
            </div>
        </div >
    );
}
