import {Label, Select} from "../../styles.ts";
import {MovieLengthEnum} from "../../../../enums/movieLength.ts";

type LengthSelectorProps = {
    label: string;
    value: MovieLengthEnum;
    onChange: (value: MovieLengthEnum) => void;
}

export const LengthSelector = ({ label, value, onChange }: LengthSelectorProps) => (
    <Label>
        {label}
        <Select value={value} onChange={(e) => onChange(Number(e.target.value) as MovieLengthEnum)}>
            <option value={MovieLengthEnum.todos}>Todos</option>
            <option value={MovieLengthEnum.curta}>Curta (menos de 60 minutos)</option>
            <option value={MovieLengthEnum.media}>Média (60 a 120 minutos)</option>
            <option value={MovieLengthEnum.longa}>Longa (mais de 120 minutos)</option>
        </Select>
    </Label>
);
