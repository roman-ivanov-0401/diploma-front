'use client';

import { ReactNode, useCallback, useEffect, useState } from 'react';

import styles from './page.module.scss';
import { Button, Col, Drawer, Flex, Grid, Row, Tree, TreeDataNode, Spin, message } from 'antd';
import { DownOutlined, MenuOutlined } from '@ant-design/icons';
import Title from 'antd/es/typography/Title';
import {
	ServiceCard,
	fetchCatalog,
	fetchCategoryTreePublic,
	resolveGatewayAssetUrl,
	type CategoryTreeAntNode,
} from '@libs/shared';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../auth/model/store';

function mapTree(nodes: CategoryTreeAntNode[]): TreeDataNode[] {
	return nodes.map((n) => ({
		title: n.title,
		key: n.key,
		children: n.children?.length ? mapTree(n.children) : undefined,
	}));
}

function Page(): ReactNode {
	const accessToken = useAuthStore((s) => s.accessToken);
	const router = useRouter();
	const screens = Grid.useBreakpoint();
	/** `md` is undefined until client measure; default to desktop sidebar to avoid layout flash. */
	const showCategorySidebar = screens.md ?? true;

	const [loading, setLoading] = useState(true);
	const [categoriesDrawerOpen, setCategoriesDrawerOpen] = useState(false);
	const [treeData, setTreeData] = useState<TreeDataNode[]>([]);
	const [services, setServices] = useState<
		{ id: number; imageAlt: string; imageSrc: string; name: string; price: number }[]
	>([]);

	const load = useCallback(async () => {
		setLoading(true);
		try {
			const [cat, tree] = await Promise.all([fetchCatalog(accessToken || undefined), fetchCategoryTreePublic()]);
			setServices(
				cat.records.map((r) => ({
					id: r.id,
					imageAlt: r.name,
					imageSrc: resolveGatewayAssetUrl(r.cover),
					name: r.name,
					price: r.price,
				})),
			);
			setTreeData(mapTree(tree));
		} catch {
			message.error('Не удалось загрузить каталог');
		} finally {
			setLoading(false);
		}
	}, [accessToken]);

	useEffect(() => {
		void load();
	}, [load]);

	const categoryTree = (
		<Tree
			showLine
			switcherIcon={<DownOutlined />}
			defaultExpandedKeys={treeData[0] ? [String(treeData[0].key)] : []}
			treeData={treeData.length ? treeData : [{ title: 'Нет данных', key: 'empty' }]}
			className={styles['category-tree']}
		/>
	);

	return (
		<Spin spinning={loading}>
			<Row className={styles['page']}>
				{showCategorySidebar ? (
					<Col
						md={4}
						className={styles['left-section']}
					>
						<Flex vertical>
							<Title level={2}>Категории</Title>
							{categoryTree}
						</Flex>
					</Col>
				) : null}
				<Col
					xs={24}
					md={showCategorySidebar ? 20 : 24}
					className={styles['main-section']}
				>
					{!showCategorySidebar ? (
						<Flex className={styles['mobileCategoriesBar']}>
							<Button
								type="default"
								icon={<MenuOutlined />}
								onClick={() => setCategoriesDrawerOpen(true)}
								aria-expanded={categoriesDrawerOpen}
								aria-controls="catalog-categories-drawer"
							>
								Категории
							</Button>
						</Flex>
					) : null}
					<Flex vertical>
						<Title className={styles['heroTitle']}>
							Хотите оформить индивидуальный заказ?
							<br /> Выберите услугу:
						</Title>
						<Flex className={styles['service-options']}>
							<Flex
								className={`${styles['service-option']} ${styles['service-option__3d']}`}
								onClick={() => router.push('/my-order')}
								role="button"
								tabIndex={0}
								onKeyDown={(e) => {
									if (e.key === 'Enter' || e.key === ' ') {
										e.preventDefault();
										router.push('/my-order');
									}
								}}
							>
								<div
									className={`${styles['service-option__background']} ${styles['service-option__background-blue']}`}
								/>

								<Title
									level={1}
									className={styles['service-optionTitle']}
								>
									3D-печать
								</Title>
							</Flex>
							<Flex
								className={`${styles['service-option']} ${styles['service-option__customization']}`}
								onClick={() => router.push('/my-order')}
								role="button"
								tabIndex={0}
								onKeyDown={(e) => {
									if (e.key === 'Enter' || e.key === ' ') {
										e.preventDefault();
										router.push('/my-order');
									}
								}}
							>
								<div
									className={`${styles['service-option__background']} ${styles['service-option__background-pink']}`}
								/>

								<Title
									level={1}
									className={styles['service-optionTitle']}
								>
									Кастомизация
									<br /> устройств
								</Title>
							</Flex>
						</Flex>
						<Title className={styles['readyBlockTitle']}>...Или выберите что-то из готового:</Title>
					</Flex>
					<Row gutter={[16, 16]}>
						{services.map((service) => (
							<Col
								key={service.id}
								xs={24}
								sm={12}
								md={8}
								lg={6}
							>
								<ServiceCard
									{...service}
									onOrderClick={() => router.push(`/my-order?fromService=${service.id}`)}
								/>
							</Col>
						))}
					</Row>
				</Col>
			</Row>

			<Drawer
				id="catalog-categories-drawer"
				title="Категории"
				placement="left"
				width={320}
				open={categoriesDrawerOpen}
				onClose={() => setCategoriesDrawerOpen(false)}
				styles={{ body: { paddingTop: 8 } }}
			>
				{categoryTree}
			</Drawer>
		</Spin>
	);
}

export default Page;
