import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import * as Icons from 'lucide-react';

export default function StatCard({ title, value, subtitle, badgeValue, badgeColor, icon, iconBg }) {
    const IconComponent = Icons[icon];
    const isPositive = badgeValue.startsWith('+');

    return (
        <div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-[rgba(241,90,38,0.5)] transition-all duration-300 group relative overflow-hidden"
            style={{
                backgroundImage: "url('/wave.png')",
                backgroundSize: 'cover',
                backgroundPosition: 'center bottom -10px',
                backgroundRepeat: 'no-repeat',
            }}
        >
            <div className="flex justify-between items-start relative z-10">
                <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{title}</p>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-2 group-hover:text-primary transition-colors">{value}</h3>
                </div>
                <div className={`p-3 rounded-full ${iconBg}`}>
                    {IconComponent && <IconComponent className="w-6 h-6" />}
                </div>
            </div>
            <div className="mt-6 flex items-center justify-between relative z-10">
                <span className={`text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-1 ${badgeColor}`}>
                    {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    {badgeValue}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-500 ml-2">{subtitle}</span>
            </div>
        </div>
    );
}
