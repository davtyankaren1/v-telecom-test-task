import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { activityData } from '../../../data/mockData';

export default function ActivityLineChart() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-[rgba(241,90,38,0.5)] h-full flex flex-col transition-all duration-300 group">
            <div className="mb-6 shrink-0">
                <h4 className="text-lg font-bold text-gray-800 dark:text-white group-hover:text-primary transition-colors">Ակտիվություն</h4>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 uppercase tracking-wide">Շաբաթական օգտագործման վիճակագրություն</p>
            </div>

            <div className="flex-1 w-full min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#F15A26" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#F15A26" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#34c38f" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#34c38f" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" className="dark:stroke-gray-700/50" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 500 }}
                            dy={10}
                            interval={6}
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
                        />
                        <Legend
                            verticalAlign="top"
                            height={36}
                            iconType="circle"
                            iconSize={8}
                            wrapperStyle={{ fontSize: '12px', paddingBottom: '10px' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="active"
                            stroke="#F15A26"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorActive)"
                            name="Ակտիվ"
                        />
                        <Area
                            type="monotone"
                            dataKey="new"
                            stroke="#34c38f"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorNew)"
                            name="Նոր"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
