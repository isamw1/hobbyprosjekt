import { useEffect, useState } from "react";
import "./App.css";
import Cards from "./components/cards.jsx";
import Form from "./components/form.jsx";
import { supabase } from "./supabaseClient.js";

function App() {
  const [selectedCabin, setSelectedCabin] = useState(null);
  const [cabinsList, setCabinsList] = useState([]);
  const [page, setPage] = useState("home");
  const [isEditingCabin, setIsEditingCabin] = useState(false);

  useEffect(() => {
    async function getCabins() {
      const { data, error } = await supabase.from("cabin").select("*");

      if (error) {
        console.log("Klarte ikke hente hytter:", error);
        return;
      }

      setCabinsList(data);
    }

    getCabins();
  }, []);

  async function handleCreateCabin(newCabin) {
    const { data, error } = await supabase
      .from("cabin")
      .insert({
        name: newCabin.name,
        description: newCabin.description,
        summer: newCabin.summer,
        winter: newCabin.winter,
        image_url: newCabin.image_url || null,
      })
      .select()
      .single();

    if (error) {
      console.error("Klarte ikke opprette hytte:", error);
      return false;
    }

    setCabinsList((cabins) => [...cabins, data]);
    setPage("home");
    return true;
  }

  async function handleUpdateCabin(id, updatedCabin) {
    const { data, error } = await supabase
      .from("cabin")
      .update({
        name: updatedCabin.name,
        description: updatedCabin.description,
        summer: updatedCabin.summer,
        winter: updatedCabin.winter,
        image_url: updatedCabin.image_url || null,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Klarte ikke oppdatere hytte:", error);
      return false;
    }

    setCabinsList((cabins) =>
      cabins.map((cabin) => (cabin.id === id ? data : cabin)),
    );
    setSelectedCabin(data);
    setIsEditingCabin(false);
    return true;
  }

  async function handleDeleteCabin(id) {
    const { error } = await supabase.from("cabin").delete().eq("id", id);

    if (error) {
      console.error("Klarte ikke slette hytte:", error);
      return;
    }

    setCabinsList((cabins) => cabins.filter((cabin) => cabin.id !== id));
    setSelectedCabin(null);
    setIsEditingCabin(false);
  }

  if (page === "form") {
    return (
      <div>
        <Form onCreateCabin={handleCreateCabin}/>
        <button onClick={() => setPage("home")}>Tilbake</button>
      </div>
    );
  }

  if (selectedCabin) {
    if (isEditingCabin) {
      return (
        <div>
          <Form
            cabin={selectedCabin}
            onCreateCabin={handleCreateCabin}
            onUpdateCabin={handleUpdateCabin}
          />
          <button onClick={() => setIsEditingCabin(false)}>Avbryt</button>
        </div>
      );
    }

    return (
      <div>
        <img src={selectedCabin.image_url} alt={selectedCabin.name} />
        <h2>{selectedCabin.name}</h2>
        <p>{selectedCabin.description}</p>
        <button onClick={() => setIsEditingCabin(true)}>Rediger</button>
        <button onClick={() => handleDeleteCabin(selectedCabin.id)}>Slett</button>
        <button
          onClick={() => {
            setSelectedCabin(null);
            setIsEditingCabin(false);
          }}
        >
          Tilbake
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <h1> Cabin booking </h1>

      <div className="card">
        <h2>Velkommen til Cabin booking!</h2>
        <p>Velg en hytte for å se mer informasjon.</p>
      </div>

      <Cards 
        cabins={cabinsList} 
        onSelectCabin={setSelectedCabin} 
        onAddCabin={() => setPage("form")} 
      />
    </div>
  );
}

export default App;
