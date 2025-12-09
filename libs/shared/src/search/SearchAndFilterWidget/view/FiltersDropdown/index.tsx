import { Button, Flex, Form, Input } from 'antd';
import Title from 'antd/es/typography/Title';
import { Filter } from '../../model/Filter.model';
import FormItem from 'antd/es/form/FormItem';

export interface IFiltersDropdownProps {
	filters: Filter[];
}

const filtersRenders = {
	select: (props: Filter) => (
		<FormItem label={props.name}>
			<Input />
		</FormItem>
	),
	string: (props: Filter) => (
		<FormItem label={props.name}>
			<Input />
		</FormItem>
	),
	number: (props: Filter) => (
		<FormItem label={props.name}>
			<Input />
		</FormItem>
	),
};

// export const FiltersDropdown = (props: IFiltersDropdownProps) => {
export const FiltersDropdown = () => {
	// const { filters } = props;

	return (
		<Flex
			vertical
			gap={16}
			style={{ minWidth: 700 }}
		>
			<Title level={5}>Фильтры</Title>
			<Form layout="vertical">
				<Flex vertical>
					{/* {filters.map((filter) => {
						const Component = filtersRenders[filter.type];

						return (
							<Component
								key={filter.name}
								{...filter}
							/>
						);
					})} */}
				</Flex>
			</Form>
		</Flex>
	);
};
