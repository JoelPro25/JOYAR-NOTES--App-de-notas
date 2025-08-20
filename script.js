// Selecionando os Elementos
const createNotes = document.getElementById("createNotes");
const formNotes = document.getElementById("form-notes");
const titleinput = document.getElementById("titulo-input");
const notesInput = document.getElementById("notes-input");
const divEdit = document.getElementById("edit-notes");
const editForm = document.getElementById("edit-form");
const searchInput = document.getElementById("search-note");
const notesContent = document.getElementById("notes-content");
const divSearch = document.querySelector("div#search-note")
//Funções
const saveNotes = (text, title)  => {
    const noteText = document.createElement("textarea");
    noteText.classList.add("note-text");
    noteText.innerHTML = ` Titulo ${title} <br>
    ${text}    
    `
    const note = document.createElement("div");
    note.classList.add("note");

    //Botão de excluir
    const btnDelete = document.createElement("button");
    btnDelete.innerText = "Excluir";
    btnDelete.classList.add("btnExcluir");
    btnDelete.addEventListener("click", () =>{
        note.remove();
    })

    note.appendChild(noteText);
    note.appendChild(btnDelete);
    notesContent.appendChild(note);
}

//Eventos
createNotes.addEventListener("click", () => {
    formNotes.style.display = 'block';
    createNotes.style.display = 'none';
    divSearch.style.display = 'none';
});

formNotes.addEventListener("submit", (e) => {
    e.preventDefault(); 
    
    const titulo = titleinput.value.trim();
    const texto =  notesInput.value.trim();

    if(texto) {
        saveNotes(texto, titulo);
        
        formNotes.style.display = 'none';
        createNotes.style.display = 'block';
        divSearch.style.display = 'block';
    
        notesInput.value = "";
        titleinput.value = "";
    }
});

