import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { salesData } from '../../../data/mockData';

export default function SalesBarChart() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-[rgba(241,90,38,0.5)] h-full flex flex-col transition-all duration-300 group">
            <div className="mb-6 shrink-0">
                <h4 className="text-lg font-bold text-gray-800 dark:text-white group-hover:text-primary transition-colors">Ամսական վաճառքներ</h4>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 uppercase tracking-wide">Եկամուտ ըստ ամիսների</p>
            </div>

            <div className="flex-1 w-full min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="salesBarGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#F15A26" stopOpacity={1} />
                                <stop offset="100%" stopColor="#F15A26" stopOpacity={0.8} />
                            </linearGradient>
                            <linearGradient id="salesBarReflect" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#F15A26" stopOpacity={0.2} />
                                <stop offset="100%" stopColor="#F15A26" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" className="dark:stroke-gray-700/50" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 500 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 500 }}
                        />
                        <Tooltip
                            cursor={{ fill: 'rgba(241, 90, 38, 0.05)' }}
                            contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                borderColor: 'rgba(229, 231, 235, 0.5)',
                                borderRadius: '12px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                color: '#1f2937',
                                fontSize: '12px',
                                padding: '8px 12px'
                            }}
                            formatter={(value) => [`${value} ֏`, 'Վաճառք']}
                            labelStyle={{ color: '#6b7280', marginBottom: '4px', fontWeight: 600 }}
                        />
                        <Bar
                            dataKey="sales"
                            radius={[4, 4, 0, 0]}
                            barSize={12}
                            animationDuration={1500}
                            animationBegin={0}
                            fill="url(#salesBarGradient)"
                            style={{ filter: 'drop-shadow(0 4px 6px rgba(241, 90, 38, 0.2))' }}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
