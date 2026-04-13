import { Input } from 'antd';
import { ReactNode } from 'react';

const SEARCH_INPUT_PLACEHOLDER = 'Поиск';

export interface ISearchInputProps {
	filterDropdownContent: ReactNode;
	onChange: (newValue: string) => void;
}

export const SearchInput = (props: ISearchInputProps) => {
	const { onChange } = props;

	return (
		<Input
			onChange={(event) => {
				console.log({ event });
				onChange((event.target as unknown as { value: string }).value);
			}}
			// prefix={
			// 	<Button
			// 		size="small"
			// 		type="text"
			// 	>
			// 		<Popover content={filterDropdownContent}>
			// 			<FilterOutlined />
			// 		</Popover>
			// 	</Button>
			// }
			placeholder={SEARCH_INPUT_PLACEHOLDER}
		/>
	);
};
