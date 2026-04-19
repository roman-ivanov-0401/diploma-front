'use client';
import { Flex, Image } from 'antd';
import Text from 'antd/es/typography/Text';
import Link from 'antd/es/typography/Link';

import Logo from '../Header/logo.png';
import { AimOutlined, ClockCircleOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';

import styles from './index.module.scss';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../../auth/model/store';

export const MainFooter = () => {
	const router = useRouter();
	const accessToken = useAuthStore((s) => s.accessToken);

	return (
		<Flex
			vertical
			className={styles['footer']}
		>
			<Image
				src={Logo.src}
				alt="logo"
				style={{ width: 240, height: 120, cursor: 'pointer' }}
				preview={false}
			/>
			<Flex gap="30vw">
				<Flex
					className="contacts"
					vertical
					gap={8}
				>
					<Flex gap={8}>
						<PhoneOutlined />
						<Text> +7 (123) 456-78-90</Text>
					</Flex>
					<Flex gap={8}>
						<MailOutlined />
						<Text>example@mail.com</Text>
					</Flex>
					<Flex gap={8}>
						<AimOutlined />
						<Text>г. Москва, ул. Пушкина, д.123</Text>
					</Flex>
					<Flex gap={8}>
						<ClockCircleOutlined />
						<Text>8:00 - 17:00</Text>
					</Flex>
				</Flex>
				<Flex
					vertical
					gap={8}
				>
					<Link
						className={styles['link']}
						onClick={() => router.push('/')}
					>
						Главная
					</Link>
					<Link
						className={styles['link']}
						onClick={() => router.push('/gallery')}
					>
						Галерея работ
					</Link>
					{accessToken ? (
						<Link
							className={styles['link']}
							onClick={() => router.push('/cabinet')}
						>
							Личный кабинет
						</Link>
					) : null}
					<Link
						className={styles['link']}
						onClick={() => router.push('/catalog')}
					>
						Каталог
					</Link>
					<Link
						className={styles['link']}
						onClick={() => router.push('/my-order')}
					>
						Заказ
					</Link>
				</Flex>
			</Flex>
		</Flex>
	);
};
