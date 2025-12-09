import { FiltersDropdown } from './FiltersDropdown';
import { SearchInput } from './SearchInput';

export const SearchAndFiltersWidget = (props: { onClick: (newValue: string) => void }) => {
	return (
		<SearchInput
			filterDropdownContent={<FiltersDropdown />}
			onChange={props.onClick}
		/>
	);
};
