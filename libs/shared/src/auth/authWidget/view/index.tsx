'use client';

import { Card, Flex, Typography } from 'antd';
import { PropsWithChildren, ReactNode } from 'react';

import styles from './index.module.scss';
import { usePathname } from 'next/navigation';

const LOGIN_TITLE = 'Вход';
const REGIRTER_TITLE = 'Регистрация';

export const AuthWidgetLayout = ({ children }: PropsWithChildren): ReactNode => {
	const pathname = usePathname();

	const title = pathname.split('/').includes('login') ? LOGIN_TITLE : REGIRTER_TITLE;

	return (
		<Flex
			justify="center"
			align="center"
			className={styles['container']}
		>
			<Card rootClassName={styles['card__root']}>
				<Flex
					vertical
					align="stretch"
					gap={32}
				>
					<Typography.Title
						level={3}
						style={{ textAlign: 'center', marginBottom: '0' }}
					>
						{title}
					</Typography.Title>
					{children}
				</Flex>
			</Card>
		</Flex>
	);
};
