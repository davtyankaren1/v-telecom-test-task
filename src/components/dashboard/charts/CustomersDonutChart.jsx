import { useState } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, Sector } from 'recharts';
import { customersData } from '../../../data/mockData';

const COLORS = ['#F15A26', '#34c38f', '#5b73e8', '#f46a6a'];

const renderActiveShape = (props) => {
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
    return (
        <g>
            <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius + 10}
                startAngle={startAngle}
                endAngle={endAngle}
                fill={fill}
                style={{ filter: `drop-shadow(0 0 6px ${fill})` }}
            />
        </g>
    );
};

export default function CustomersDonutChart() {
    const [activeIndex, setActiveIndex] = useState(null);

    const onPieEnter = (_, index) => {
        setActiveIndex(index);
    };

    const onPieLeave = () => {
        setActiveIndex(null);
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-[rgba(241,90,38,0.5)] h-full flex flex-col transition-all duration-300 group">
            <div className="mb-6 shrink-0">
                <h4 className="text-lg font-bold text-gray-800 dark:text-white group-hover:text-primary transition-colors">Հաճախորդների աղբյուրները</h4>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 uppercase tracking-wide">Հաճախորդներ ըստ աղբյուրի</p>
            </div>

            <div className="flex-1 w-full min-h-[250px] relative">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-12">
                    <div className="text-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                            {activeIndex !== null ? customersData[activeIndex].name : 'Ընդհանուր'}
                        </p>
                        <p className="text-2xl font-bold text-gray-800 dark:text-white transition-all duration-300">
                            {activeIndex !== null ? customersData[activeIndex].value : customersData.reduce((a, b) => a + b.value, 0)}
                        </p>
                    </div>
                </div>

                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            activeIndex={activeIndex}
                            activeShape={renderActiveShape}
                            data={customersData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            onMouseEnter={onPieEnter}
                            onMouseLeave={onPieLeave}
                            stroke="none"
                        >
                            {customersData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                    style={{
                                        transition: 'all 0.3s ease',
                                        stroke: 'transparent',
                                    }}
                                />
                            ))}
                        </Pie>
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
                            itemStyle={{ color: '#1f2937', fontWeight: 600 }}
                        />
                        <Legend
                            verticalAlign="bottom"
                            height={36}
                            iconType="circle"
                            iconSize={8}
                            formatter={(value, _entry) => <span className="ml-1 text-gray-500 dark:text-gray-400 text-xs font-medium">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
