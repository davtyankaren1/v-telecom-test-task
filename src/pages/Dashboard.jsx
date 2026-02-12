import Layout from '../components/layout/Layout';
import StatCard from '../components/dashboard/cards/StatCard';
import RevenueChart from '../components/dashboard/charts/RevenueChart';
import OrdersTable from '../components/dashboard/other/OrdersTable';
import SalesBarChart from '../components/dashboard/charts/SalesBarChart';
import CustomersDonutChart from '../components/dashboard/charts/CustomersDonutChart';
import ActivityLineChart from '../components/dashboard/charts/ActivityLineChart';
import { statsData } from '../data/mockData';

export default function Dashboard() {
    return (
        <Layout>
            <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
                    {statsData.map((stat, index) => (
                        <StatCard key={index} {...stat} />
                    ))}
                </div>

                <div className="flex flex-col xl:flex-row gap-6 xl:gap-8 items-stretch">
                    <div className="w-full xl:w-[45%] h-[400px]">
                        <RevenueChart />
                    </div>

                    <div className="flex-1 h-[400px]">
                        <OrdersTable />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
                    <div className="min-h-[350px]">
                        <SalesBarChart />
                    </div>
                    <div className="min-h-[350px]">
                        <CustomersDonutChart />
                    </div>
                    <div className="min-h-[350px]">
                        <ActivityLineChart />
                    </div>
                </div>
            </div>
        </Layout>
    );
}
