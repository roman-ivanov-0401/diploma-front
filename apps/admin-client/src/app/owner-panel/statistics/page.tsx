'use client';

import { Flex } from 'antd';
import Title from 'antd/es/typography/Title';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const labels = [
	'Январь',
	'Февраль',
	'Март',
	'Апрель',
	'Май',
	'Июнь',
	'Июль',
	'Август',
	'Сентябрь',
	'Октябрь',
	'Ноябрь',
	'Декабрь',
];

const data = {
	labels,
	datasets: [
		{
			label: 'Число заказов',
			data: [120, 150, 90, 200, 180, 220, 170, 190, 210, 230, 250, 240],
			borderColor: 'rgba(75, 192, 192, 1)',
			backgroundColor: 'rgba(75, 192, 192, 0.2)',
			tension: 0.3,
		},
	],
};

const options = {
	responsive: true,
};

const moneyData = {
	labels,
	datasets: [
		{
			label: 'Выручка',
			data: [30000, 25000, 12000, 40000, 52250, 47560, 49100, 51000, 48900, 54340, 52200, 53200],
			borderColor: 'rgba(75, 192, 192, 1)',
			backgroundColor: 'rgba(75, 192, 192, 0.2)',
			tension: 0.3,
		},
	],
};

const Page = () => {
	return (
		<Flex
			style={{ width: '100%' }}
			vertical
			align="center"
		>
			<Title>Общее число заказов</Title>
			<Line
				data={data}
				options={options}
				style={{ maxWidth: 1000, maxHeight: 500 }}
			/>
			<Title>Статистика по выручке</Title>
			<Line
				data={moneyData}
				options={options}
				style={{ maxWidth: 1000, maxHeight: 500 }}
			/>
		</Flex>
	);
};

// Статистика по категориям
// Статистика по материалам

export default Page;
