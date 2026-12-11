import {SelectorValuesOptions, SortBy} from "../../../../types/filter.ts";
import {Label, Select} from "../../styles.ts";

type SortBySelectorProps = {
    label: string;
    value: SortBy;
    options: SelectorValuesOptions[];
    onChange: (value: SortBy) => void;
}

export const SortBySelector = ({ label, value, options, onChange }: SortBySelectorProps) => (
    <Label>
        {label}
        <Select value={value} onChange={(e) => onChange(e.target.value as SortBy)}>
            {options.map((order) => (
                <option value={order.id} key={order.id}>{order.name}</option>
            ))}
        </Select>
    </Label>
);
