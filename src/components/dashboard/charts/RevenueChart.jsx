import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { chartData } from '../../../data/mockData';

export default function RevenueChart() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-[rgba(241,90,38,0.5)] h-full flex flex-col transition-all duration-300">
            <div className="mb-6 shrink-0 flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div>
                    <h4 className="text-lg font-bold text-gray-800 dark:text-white">Ամսեկան եկամուտ</h4>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 uppercase tracking-wide">Եկամուտների ցուցանիշը ըստ ամսվա</p>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex flex-col items-center">
                        <h4 className="text-lg font-bold text-gray-800 dark:text-white">$ 56,210</h4>
                        <div className="flex items-center gap-1.5 mt-1">
                            <span className="w-2 h-2 rounded-full bg-[#F15A26]"></span>
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Ընդհանուր</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center">
                        <h4 className="text-lg font-bold text-gray-800 dark:text-white">$ 12,450</h4>
                        <div className="flex items-center gap-1.5 mt-1">
                            <span className="w-2 h-2 rounded-full bg-[#34c38f]"></span>
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Շուկա</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center">
                        <h4 className="text-lg font-bold text-gray-800 dark:text-white">$ 8,974</h4>
                        <div className="flex items-center gap-1.5 mt-1">
                            <span className="w-2 h-2 rounded-full bg-[#5b73e8]"></span>
                            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Անցյալ ամիս</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 w-full min-h-[150px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorA" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#34c38f" stopOpacity={0.6} />
                                <stop offset="95%" stopColor="#34c38f" stopOpacity={0.1} />
                            </linearGradient>
                            <linearGradient id="colorB" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#F15A26" stopOpacity={0.6} />
                                <stop offset="95%" stopColor="#F15A26" stopOpacity={0.1} />
                            </linearGradient>
                            <linearGradient id="colorC" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#5b73e8" stopOpacity={0.6} />
                                <stop offset="95%" stopColor="#5b73e8" stopOpacity={0.1} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" className="dark:stroke-gray-700/50" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 500 }}
                            dy={10}
                            interval={2}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 500 }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                borderColor: 'rgba(229, 231, 235, 0.5)',
                                borderRadius: '12px',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                color: '#1f2937',
                                fontSize: '12px',
                                padding: '8px 12px'
                            }}
                            labelStyle={{ color: '#6b7280', marginBottom: '8px', fontWeight: 600 }}
                            cursor={{ stroke: '#F15A26', strokeWidth: 1, strokeDasharray: '4 4' }}
                            formatter={(value, name) => [`$${value}`, name]}
                        />
                        <Area
                            type="monotone"
                            dataKey="c"
                            stackId="1"
                            stroke="#5b73e8"
                            strokeWidth={0}
                            fillOpacity={1}
                            fill="url(#colorC)"
                            name="Անցյալ ամիս"
                        />
                        <Area
                            type="monotone"
                            dataKey="a"
                            stackId="1"
                            stroke="#34c38f"
                            strokeWidth={0}
                            fillOpacity={1}
                            fill="url(#colorA)"
                            name="Շուկա"
                        />
                        <Area
                            type="monotone"
                            dataKey="b"
                            stackId="1"
                            stroke="#F15A26"
                            strokeWidth={0}
                            fillOpacity={1}
                            fill="url(#colorB)"
                            name="Ընդհանուր եկամուտ"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
