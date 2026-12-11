import {SelectContainer} from "./styles.ts";
import {Select} from "../../styles.ts";
import {Label} from "../../styles.ts";

type YearRangeSelectorProps = {
    label: string;
    startYear: string;
    endYear: string;
    onChange: (startYear: string, endYear: string) => void;
}

const FIRST_YEAR = 1900;

export const YearRangeSelector = ({ label, startYear, endYear, onChange }: YearRangeSelectorProps) => {
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: currentYear - FIRST_YEAR + 1 }, (_, index) => currentYear - index);

    // o ano final nunca fica antes do inicial
    const handleStart = (value: string) => {
        const end = endYear && value && Number(endYear) < Number(value) ? value : endYear;
        onChange(value, end);
    };

    return (
        <Label as="fieldset" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend style={{ padding: 0, marginBottom: '.8rem' }}>{label}</legend>
            <SelectContainer>
                <Select aria-label="Ano inicial" value={startYear} onChange={(e) => handleStart(e.target.value)}>
                    <option value="">De</option>
                    {years.map((year) => <option key={year} value={year}>{year}</option>)}
                </Select>
                <span aria-hidden="true">a</span>
                <Select aria-label="Ano final" value={endYear} onChange={(e) => onChange(startYear, e.target.value)}>
                    <option value="">Até</option>
                    {years
                        .filter((year) => !startYear || year >= Number(startYear))
                        .map((year) => <option key={year} value={year}>{year}</option>)}
                </Select>
            </SelectContainer>
        </Label>
    );
};
