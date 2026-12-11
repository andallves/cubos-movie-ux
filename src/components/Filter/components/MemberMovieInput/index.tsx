import {Input, Label} from "../../styles.ts";

type MemberMovieInputProps = {
    label: string;
    value: string;
    placeholder: string;
    onChange: (value: string) => void;
}

export const MemberMovieInput = ({ label, value, placeholder, onChange }: MemberMovieInputProps) => (
    <Label>
        {label}
        <Input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
        />
    </Label>
);
