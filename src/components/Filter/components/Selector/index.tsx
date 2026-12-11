import {SelectorValuesOptions} from "../../../../types/filter.ts";
import {Label, Select} from "../../styles.ts";

type SelectorProps = {
    label: string;
    value: string;
    options: SelectorValuesOptions[];
    placeholder: string;
    onChange: (value: string) => void;
}

/** Lista de opções controlada: avisa o filtro a cada mudança (mouse, teclado ou toque) */
export const Selector = ({ label, value, options, placeholder, onChange }: SelectorProps) => (
    <Label>
        {label}
        <Select value={value} onChange={(e) => onChange(e.target.value)}>
            <option value="">{placeholder}</option>
            {options.map((option) => (
                <option value={option.id} key={option.id}>{option.name}</option>
            ))}
        </Select>
    </Label>
);
