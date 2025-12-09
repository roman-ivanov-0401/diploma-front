import { ReactNode } from 'react';

import styles from './page.module.scss';
import { Button, Flex } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { CustomizationOrder, D3Order } from '../../order';

function Page(): ReactNode {
	return (
		<div className={styles['page']}>
			<Flex
				vertical
				gap={32}
				style={{ paddingBottom: 16 }}
			>
				<D3Order style={{ alignSelf: 'center' }} />
				<CustomizationOrder style={{ alignSelf: 'center' }} />
				<Flex style={{ alignSelf: 'center' }}>
					<Button
						type="dashed"
						style={{
							borderTopRightRadius: 0,
							borderEndEndRadius: 0,
							padding: '32px 64px',
							flexBasis: '50%',
						}}
					>
						<PlusOutlined /> Добавить заказ на печать
					</Button>
					<Button
						type="dashed"
						style={{
							borderBottomLeftRadius: 0,
							borderTopLeftRadius: 0,
							padding: '32px 64px',
							flexBasis: '50%',
						}}
					>
						<PlusOutlined /> Добавить заказ на кастомизацию устройства
					</Button>
				</Flex>
			</Flex>
		</div>
	);
}

export default Page;
