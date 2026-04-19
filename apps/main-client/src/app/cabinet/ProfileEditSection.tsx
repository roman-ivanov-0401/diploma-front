'use client';

import { Form, Input, Typography, message } from 'antd';
import { useCallback, useEffect, useRef } from 'react';
import type { MeUser } from '@libs/shared';
import { GatewayRequestError, patchMeProfile } from '@libs/shared';

export interface ProfileEditSectionProps {
	accessToken: string;
	profile: MeUser;
	onSaved: (next: MeUser) => void;
}

const DEBOUNCE_MS = 700;

export const ProfileEditSection = (props: ProfileEditSectionProps) => {
	const { accessToken, profile, onSaved } = props;
	const [form] = Form.useForm<{
		fullname: string;
		email: string;
		phone: string;
	}>();
	const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		form.setFieldsValue({
			fullname: profile.fullname ?? '',
			email: profile.email ?? '',
			phone: profile.phone ?? '',
		});
	}, [profile, form]);

	const persist = useCallback(async () => {
		let values: { fullname: string; email: string; phone: string };
		try {
			values = await form.validateFields(['fullname', 'email', 'phone']);
		} catch {
			return;
		}
		try {
			const nameTrimmed = values.fullname.trim();
			const next = await patchMeProfile(accessToken, {
				fullname: nameTrimmed ? nameTrimmed : null,
				email: values.email.trim(),
				phone: values.phone.trim() || null,
			});
			onSaved(next);
		} catch (e) {
			const text =
				e instanceof GatewayRequestError ? e.bodyText : e instanceof Error ? e.message : 'Не удалось сохранить профиль';
			message.error(text.slice(0, 240));
		}
	}, [accessToken, form, onSaved]);

	const schedulePersist = useCallback(() => {
		if (debounceRef.current) {
			clearTimeout(debounceRef.current);
		}
		debounceRef.current = setTimeout(() => {
			debounceRef.current = null;
			void persist();
		}, DEBOUNCE_MS);
	}, [persist]);

	useEffect(() => {
		return () => {
			if (debounceRef.current) {
				clearTimeout(debounceRef.current);
			}
		};
	}, []);

	return (
		<div>
			<Typography.Title
				level={5}
				style={{ marginTop: 0 }}
			>
				Данные профиля
			</Typography.Title>
			<Form
				form={form}
				layout="vertical"
				style={{ maxWidth: '100%' }}
				onValuesChange={() => {
					schedulePersist();
				}}
			>
				<Form.Item
					name="fullname"
					label="Имя"
					rules={[{ max: 255, message: 'Не более 255 символов' }]}
				>
					<Input placeholder="Как к вам обращаться" />
				</Form.Item>
				<Form.Item
					name="email"
					label="Эл. почта"
					rules={[{ required: true, type: 'email' }]}
				>
					<Input type="email" />
				</Form.Item>
				<Form.Item
					name="phone"
					label="Телефон"
					rules={[{ max: 12, message: 'Не более 12 символов' }]}
				>
					<Input />
				</Form.Item>
			</Form>
		</div>
	);
};
