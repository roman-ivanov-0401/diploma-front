'use client';

import { useEffect } from 'react';
import { notification } from 'antd';
import { setGatewayErrorNotifier } from '../gatewayClient';

const TITLE_BY_STATUS: Record<number, string> = {
	400: 'Некорректный запрос',
	401: 'Требуется авторизация',
	403: 'Доступ запрещён',
	404: 'Не найдено',
	409: 'Конфликт данных',
	422: 'Ошибка валидации',
	429: 'Слишком много запросов',
	500: 'Ошибка сервера',
	502: 'Сервис недоступен',
	503: 'Сервис временно недоступен',
};

/**
 * Регистрирует глобальный обработчик ошибок gateway (`fetch`): показывает Ant Design `notification.error`.
 * Подключайте один раз внутри `ConfigProvider` (клиентский layout).
 */
export function GatewayErrorNotificationsSetup() {
	useEffect(() => {
		setGatewayErrorNotifier(({ status, message }) => {
			notification.error({
				message: TITLE_BY_STATUS[status] ?? `Ошибка ${status}`,
				description: message,
				placement: 'topRight',
				duration: 4.5,
			});
		});
		return () => setGatewayErrorNotifier(undefined);
	}, []);
	return null;
}
