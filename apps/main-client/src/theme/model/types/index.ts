export interface ThemeStoreFields {
	darkMode: boolean;
}

export interface ThemeStore extends ThemeStoreFields {
	toggleDarkMode: () => void;
}
