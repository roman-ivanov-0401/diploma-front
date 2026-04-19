'use client';

import { Flex, Spin, Typography, message } from 'antd';
import Title from 'antd/es/typography/Title';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { useEffect, useState } from 'react';
import { fetchOwnerOrderStatistics } from '@libs/shared';
import { useAuthStore } from '../../../auth/model/store';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

const options = {
	responsive: true,
};

const Page = () => {
	const accessToken = useAuthStore((s) => s.accessToken);
	const [loading, setLoading] = useState(true);
	const [totalOrders, setTotalOrders] = useState<number>(0);
	const [seriesLabels, setSeriesLabels] = useState<string[]>([]);
	const [seriesCounts, setSeriesCounts] = useState<number[]>([]);
	const [statusLabels, setStatusLabels] = useState<string[]>([]);
	const [statusCounts, setStatusCounts] = useState<number[]>([]);

	useEffect(() => {
		if (!accessToken) {
			setLoading(false);
			return;
		}
		let cancelled = false;
		(async () => {
			setLoading(true);
			try {
				const byMonth = await fetchOwnerOrderStatistics(accessToken, { groupBy: 'month' });
				if (!cancelled) {
					setTotalOrders(byMonth.totalOrders ?? 0);
					setSeriesLabels(byMonth.series?.map((s) => s.period) ?? []);
					setSeriesCounts(byMonth.series?.map((s) => s.count) ?? []);
				}
				const byStatus = await fetchOwnerOrderStatistics(accessToken, { groupBy: 'status' });
				if (!cancelled) {
					setStatusLabels(byStatus.byStatus?.map((b) => b.name) ?? []);
					setStatusCounts(byStatus.byStatus?.map((b) => b.count) ?? []);
				}
			} catch {
				if (!cancelled) {
					message.error('Не удалось загрузить статистику (нужна роль владельца)');
				}
			} finally {
				if (!cancelled) {
					setLoading(false);
				}
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [accessToken]);

	const lineData = {
		labels: seriesLabels.length ? seriesLabels : ['Нет данных'],
		datasets: [
			{
				label: 'Число заказов',
				data: seriesCounts.length ? seriesCounts : [0],
				borderColor: 'rgba(75, 192, 192, 1)',
				backgroundColor: 'rgba(75, 192, 192, 0.2)',
				tension: 0.3,
			},
		],
	};

	const barData = {
		labels: statusLabels.length ? statusLabels : ['Нет данных'],
		datasets: [
			{
				label: 'Заказы по статусам',
				data: statusCounts.length ? statusCounts : [0],
				backgroundColor: 'rgba(153, 102, 255, 0.5)',
			},
		],
	};

	return (
		<Spin spinning={loading}>
			<Flex
				style={{ width: '100%' }}
				vertical
				align="center"
				gap={24}
			>
				<Typography.Paragraph>Всего заказов (по выборке): {totalOrders}</Typography.Paragraph>
				<Title level={3}>Динамика заказов по периодам</Title>
				<Line
					data={lineData}
					options={options}
					style={{ maxWidth: 1000, maxHeight: 500 }}
				/>
				<Title level={3}>Распределение по статусам</Title>
				<Bar
					data={barData}
					options={options}
					style={{ maxWidth: 1000, maxHeight: 500 }}
				/>
			</Flex>
		</Spin>
	);
};

export default Page;
