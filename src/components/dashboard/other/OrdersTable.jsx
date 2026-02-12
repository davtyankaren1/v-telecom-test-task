import { ordersData } from '../../../data/mockData';
import { cn } from '../../../lib/utils';
import { BadgeCheck, Clock, XCircle, Pencil } from 'lucide-react';

const StatusBadge = ({ status }) => {
    const styles = {
        Վճարված: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30",
        Սպասվող: "bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400 border border-orange-200 dark:border-orange-500/30",
        Չեղարկված: "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400 border border-red-200 dark:border-red-500/30"
    };

    const Icons = {
        Delivered: BadgeCheck,
        Pending: Clock,
        Cancelled: XCircle
    };

    const Icon = Icons[status] || Clock;

    return (
        <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold flex items-center w-fit gap-1.5 transition-colors", styles[status])}>
            <Icon className="w-3.5 h-3.5" />
            {status}
        </span>
    );
};

export default function OrdersTable() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-[rgba(241,90,38,0.5)] overflow-hidden transition-all duration-300 h-full flex flex-col">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between shrink-0">
                <div>
                    <h4 className="text-lg font-bold text-gray-800 dark:text-white">Վերջին պատվերներ</h4>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 uppercase tracking-wide">Գործարքների պատմություն</p>
                </div>
            </div>

            <div className="overflow-x-auto flex-1 custom-scrollbar">
                <table className="min-w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 dark:bg-gray-700/30 text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider sticky top-0 bg-white dark:bg-gray-800 z-10">
                            <th className="px-6 py-4">Պատվեր</th>
                            <th className="px-6 py-4">Ամսաթիվ</th>
                            <th className="px-6 py-4">Բաժանորդ</th>
                            <th className="px-6 py-4">Գին</th>
                            <th className="px-6 py-4">Քաղաք</th>
                            <th className="px-6 py-4">Կարգավիճակ</th>
                            <th className="px-6 py-4 text-right"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {ordersData.map((order) => (
                            <tr
                                key={order.id}
                                className="hover:bg-[var(--color-gray)] dark:hover:bg-gray-700/50 transition-colors duration-200 text-sm  text-gray-700 dark:text-gray-300 group"
                            >
                                <td className="px-6 py-2 lg:py-2.5 font-semibold text-primary group-hover:text-primary/80 transition-colors">{order.id}</td>
                                <td className="px-6 py-2 lg:py-2.5 text-gray-500 dark:text-gray-400">{order.date}</td>
                                <td className="px-6 py-2 lg:py-2.5 font-medium text-gray-800 dark:text-white">{order.product}</td>
                                <td className="px-6 py-2 lg:py-2.5">{order.customer}</td>
                                <td className="px-6 py-2 lg:py-2.5 font-semibold">{order.price}</td>
                                <td className="px-6 py-2 lg:py-2.5">
                                    <StatusBadge status={order.status} />
                                </td>
                                <td className="px-6 py-2 lg:py-2.5 text-right">
                                    <button className="cursor-pointer p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                                        <Pencil className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
