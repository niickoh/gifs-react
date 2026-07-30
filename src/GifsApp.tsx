import { mockGifs } from "./mock-data/gifs.mock"
import { CustomHeader } from "./shared/components/CustomHeader"
import { SearchBar } from "./shared/components/SearchBar"
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { GifsList } from "./gifs/components/GifsList"
import { useState } from "react"
import { getGifsByQuery } from "./gifs/actions/get-gif-by-query.action"
import type { Gif } from "./gifs/interface/gif.interface"

export const GifsApp = () => {

    const [previousTerms, setPreviousTerms] = useState(['dragon ball z'])

    const [previosGifs, setGifs] = useState<Gif[]>([]);

    const handleTemClicked = (term: string) => {
        console.log({ term });
    };

    const handleSearch = async (query: string) => {
        console.log({ query });
        var busqueda = query.toLocaleLowerCase().trim();
        if (!busqueda) return;
        if (previousTerms.includes(busqueda)) return;
        setPreviousTerms([query, ...previousTerms.slice(0, 7)]);
        const gifs = await getGifsByQuery(query);
        console.log({ gifs })
        setGifs(gifs)
    };

    return (
        <>
            <CustomHeader title="Buscador de Gifs" description="Descubre y comparte el gif perfecto" />

            <SearchBar
                textoBoton="Buscar"
                placeholder="Busca lo que quieras"
                onQuery={handleSearch}
            />

            <PreviousSearches title="Búsquedas previas" searches={previousTerms} onLabelClicked={handleTemClicked} />

            <GifsList gifs={previosGifs} />
        </>
    )
}
