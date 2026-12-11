import {ButtonFilter, ButtonSearch, Container, FilterIcon, Input, InputContainer, SearchIcon} from "./styles.ts";
import searchIcon from '../../assets/search-icon.svg';
import filterIcon from '../../assets/filter-icon.svg';
import {FormEvent, useEffect, useRef, useState} from "react";
import {Filter} from "../Filter";
import {QueryParams} from "../../types/queryParams.ts";
import {useDebouncedValue} from "../../hooks/useDebouncedValue.ts";

export interface SearchInputProps {
    handleFilter: (query: QueryParams) => void;
    handleSearch: (query: string) => void;
    handleResetFilter?: () => void;
    isLoading: boolean;
    debounceMs?: number;
}

export const SearchInput = ({ handleFilter, handleSearch, handleResetFilter, isLoading, debounceMs = 400 }: SearchInputProps) => {
    const [filterFieldShow, setFilterFieldShow] = useState(false);
    const [text, setText] = useState('');
    const debouncedText = useDebouncedValue(text, debounceMs);
    const lastSent = useRef<string | null>(null);

    const send = (value: string) => {
        const query = value.trim();
        if (query === lastSent.current) return;
        lastSent.current = query;
        handleSearch(query);
    };

    // busca automaticamente quando a pessoa para de digitar
    useEffect(() => {
        if (lastSent.current === null && debouncedText === '') return;
        send(debouncedText);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedText]);

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        send(text);
    };

    return (
        <>
            <Container as="form" role="search" onSubmit={handleSubmit}>
                <InputContainer>
                    <Input
                        type="search"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Pesquise por filmes"
                        aria-label="Pesquisar filmes pelo título"
                    />
                    <ButtonSearch type="submit" aria-label="Pesquisar">
                        <SearchIcon src={searchIcon} alt="" />
                    </ButtonSearch>
                </InputContainer>
                <ButtonFilter
                    type="button"
                    onClick={() => setFilterFieldShow((show) => !show)}
                    $active={filterFieldShow}
                    aria-expanded={filterFieldShow}
                    aria-label={filterFieldShow ? 'Esconder filtros' : 'Mostrar filtros'}
                >
                    <FilterIcon src={filterIcon} alt="" />
                </ButtonFilter>
            </Container>
            {filterFieldShow && (
                <Filter isLoading={isLoading} handleFilter={handleFilter} handleReset={handleResetFilter} />
            )}
        </>
    );
};
