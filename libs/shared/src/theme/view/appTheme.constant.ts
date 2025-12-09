import { theme, ThemeConfig } from 'antd';

const COLOR_PRIMARY = '#10c2a4';

const sharedToken: ThemeConfig['token'] = {
	colorPrimary: COLOR_PRIMARY,
};

export const appTheme: ThemeConfig = {
	cssVar: true,
	token: { ...sharedToken },
	components: {
		Layout: {
			headerBg: '#fff',
		},
	},
};

export const appThemeDark: ThemeConfig = {
	algorithm: theme.darkAlgorithm,
	cssVar: true,
	token: {
		...sharedToken,
		colorBgBase: '#000',
	},
	components: {
		Layout: {
			headerBg: '#000',
		},
	},
};
