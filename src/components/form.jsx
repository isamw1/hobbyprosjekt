import { useState } from "react";
import "./form.css";

function Form({ cabin, onCreateCabin, onUpdateCabin }) {
    const isEditing = Boolean(cabin);
    const [name, setName] = useState(cabin?.name || "");
    const [description, setDescription] = useState(cabin?.description || "");
    const [summer, setSummer] = useState(cabin?.summer || false);
    const [winter, setWinter] = useState(cabin?.winter || false);
    const [imageUrl, setImageUrl] = useState(cabin?.image_url || "");
    const [errorMessage, setErrorMessage] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        if (!name.trim() || !description.trim()) {
            setErrorMessage("Fyll inn navn og beskrivelse.");
            return;
        }

        const cabinData = {
            name: name.trim(),
            description: description.trim(),
            summer,
            winter,
            image_url: imageUrl.trim(),
        };

        setErrorMessage("");
        setIsSaving(true);

        const success = isEditing
            ? await onUpdateCabin(cabin.id, cabinData)
            : await onCreateCabin(cabinData);

        if (!success) {
            setErrorMessage("Klarte ikke lagre hytte. Sjekk konsollen for mer info.");
            setIsSaving(false);
        }
    }

    return (
    <form onSubmit={handleSubmit}>
        <p>Navn på hytten: </p>
        <input type="text" value={name} onChange={(event) => setName(event.target.value)} />

        <p>Beskrivelse av hytten: </p>
        <input type="text" value={description} onChange={(event) => setDescription(event.target.value)} />
        
        <p>Sommer/vinter/helårs hytte?</p>
        Sommer: <input type="checkbox" checked={summer} onChange={(event) => setSummer(event.target.checked)}/><br />
        Vinter: <input type="checkbox" checked={winter} onChange={(event) => setWinter(event.target.checked)}/>

        <p>Bilde-URL</p>
        <input
            type="url"
            value={imageUrl}
            placeholder="https://..."
            onChange={(event) => setImageUrl(event.target.value)}
        /><br />
        {imageUrl && <img src={imageUrl} alt="Forhåndsvisning" width="200" />}

        {errorMessage && <p>{errorMessage}</p>}

        <button type="submit" disabled={isSaving}>
            {isSaving ? "Lagrer..." : isEditing ? "Oppdater" : "Opprett"}
        </button>
        

        
    </form>
    )


}

export default Form;
