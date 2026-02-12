export const statsData = [
    {
        title: 'Ընդհանուր եկամուտ',
        value: '$34,152',
        subtitle: 'Անցյալ ամսից',
        badgeValue: '+2.4%',
        badgeColor: 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-400',
        icon: 'DollarSign',
        iconBg: 'bg-primary text-white',
    },
    {
        title: 'Պատվերներ',
        value: '5,643',
        subtitle: 'Անցյալ ամսից',
        badgeValue: '-0.8%',
        badgeColor: 'bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-400',
        icon: 'ShoppingBag',
        iconBg: 'bg-primary text-white',
    },
    {
        title: 'Հաճախորդներ',
        value: '45,254',
        subtitle: 'Անցյալ ամսից',
        badgeValue: '-1.2%',
        badgeColor: 'bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-400',
        icon: 'Users',
        iconBg: 'bg-primary text-white',
    },
    {
        title: 'Աճ',
        value: '+ 12.58%',
        subtitle: 'Անցյալ ամսից',
        badgeValue: '+10.2%',
        badgeColor: 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-400',
        icon: 'Activity',
        iconBg: 'bg-primary text-white',
    },
];

export const chartData = Array.from({ length: 31 }, (_, i) => ({
    name: i + 1,
    a: Math.floor(Math.random() * 50) + 10,
    b: Math.floor(Math.random() * 50) + 20,
    c: Math.floor(Math.random() * 50) + 5
}));

export const ordersData = [
    {
        id: '#SK2540',
        date: '07 Հոկ, 2019',
        product: 'Արման Բ․',
        customer: '$400',
        price: 'Երևան',
        status: 'Վճարված',
    },
    {
        id: '#SK2541',
        date: '07 Սեպ, 2019',
        product: 'Գարիկ Ս․',
        customer: '$380',
        price: 'Գյումրի',
        status: 'Չեղարկված',
    },
    {
        id: '#SK2542',
        date: '07 Ապր, 2019',
        product: 'Դավիթ Հ․',
        customer: '$384',
        price: 'Երևան',
        status: 'Վճարված',
    },
    {
        id: '#SK2543',
        date: '08 Ապր, 2019',
        product: 'Հակոբ Պ․',
        customer: '$412',
        price: 'Վանաձոր',
        status: 'Վճարված',
    },
    {
        id: '#SK2544',
        date: '08 Մայ, 2019',
        product: 'Տիգրան Ա․',
        customer: '$404',
        price: 'Կապան',
        status: 'Չեղարկված',
    },
    {
        id: '#SK2545',
        date: '09 Դեկ, 2019',
        product: 'Սամվել Գ․',
        customer: '$392',
        price: 'Երևան',
        status: 'Վճարված',
    },
    {
        id: '#SK2546',
        date: '10 Մրտ, 2019',
        product: 'Վահե Մ․',
        customer: '$374',
        price: 'Երևան',
        status: 'Սպասվող',
    },
    {
        id: '#SK2547',
        date: '11 Հուն, 2019',
        product: 'Նարեկ Հ․',
        customer: '$350',
        price: 'Գյումրի',
        status: 'Վճարված',
    },
    {
        id: '#SK2548',
        date: '12 Հուն, 2019',
        product: 'Արտակ Կ․',
        customer: '$345',
        price: 'Աբովյան',
        status: 'Սպասվող',
    },
];

export const salesData = [
    { name: 'Հունվ', sales: 4000 },
    { name: 'Փետ', sales: 3000 },
    { name: 'Մար', sales: 2000 },
    { name: 'Ապր', sales: 2780 },
    { name: 'Մայ', sales: 1890 },
    { name: 'Հուն', sales: 2390 },
    { name: 'Հուլ', sales: 3490 },
    { name: 'Օգ', sales: 3200 },
    { name: 'Սեպ', sales: 2500 },
    { name: 'Հոկ', sales: 2900 },
    { name: 'Նոյ', sales: 3100 },
    { name: 'Դեկ', sales: 3800 },
];

export const customersData = [
    { name: 'Մեդիա', value: 400 },
    { name: 'Ռեֆերալ', value: 300 },
    { name: 'Սոցիալական', value: 300 },
    { name: 'Օրգանական', value: 200 },
];

export const activityData = Array.from({ length: 30 }, (_, i) => ({
    name: `${i + 1} Նոյ`,
    active: Math.floor(Math.random() * 5000) + 2000,
    new: Math.floor(Math.random() * 3000) + 1000,
}));
