//es1 Crea un semplice form di registrazione con un input field in cui l’utente possa inserire il proprio nome. A fianco di questo input field crea due pulsanti: uno salverà il valore in localStorage, uno rimuoverà il valore precedentemente salvato (se presente). Mostra sopra l’input field il valore precedentemente salvato, se presente. 


// es.2 Crea un contatore che tenga conto del tempo che passa, utilizzando sessionStorage. Aggiornando la pagina il valore prosegue, chiudendo la pagina - ovviamente - ricomincia. Il valore del contatore deve aggiornarsi ad ogni secondo.


const KEY = "Name-memory";

class Data {
  constructor(_firstName) {
    this.firstName = _firstName;
  }
}

const nameInput = document.getElementById("name-input");
const saveBtn = document.getElementById("save-btn");
const removeBtn = document.getElementById("remove-btn");
const savedNameText = document.getElementById("saved-name");
const cardsSection = document.getElementById("cards-section");

// Mostra valore salvato se presente
const savedName = localStorage.getItem(KEY);
if (savedName) {
  savedNameText.innerText = `Nome salvato: ${savedName}`;
  generateCard(new Data(savedName));
}

function generateCard(c) {
  cardsSection.innerHTML += `
    <div class="col">
      <div class="card shadow-sm">
        <img src="https://placedog.net/300/200" class="card-img-top" alt="dog" />
        <div class="card-body">
          <h5 class="card-title">${c.firstName}</h5>
        </div>
      </div>
    </div>
  `;
}

// SALVA NOME
saveBtn.addEventListener("click", () => {
  const nameValue = nameInput.value.trim();
  if (!nameValue) return alert("Inserisci un nome prima di salvare!");

  const contact = new Data(nameValue);
  localStorage.setItem(KEY, contact.firstName);
  savedNameText.innerText = `Nome salvato: ${contact.firstName}`;
  generateCard(contact);
  nameInput.value = "";
});

// RESET NOME
removeBtn.addEventListener("click", () => {
  localStorage.removeItem(KEY);
  savedNameText.innerText = "";
  cardsSection.innerHTML = "";
});




//es.2
const SESSION_KEY = "contatoreSessione";

// Se esiste già un valore salvato, lo recuperiamo, altrimenti partiamo da 0
let seconds = sessionStorage.getItem(SESSION_KEY)
  ? parseInt(sessionStorage.getItem(SESSION_KEY))
  : 0;

// Selezioniamo l'elemento HTML dove mostrare il contatore
const counterDisplay = document.getElementById("session-counter");

// Mostriamo il valore iniziale
counterDisplay.innerText = seconds;

// Ogni secondo: incrementa, mostra e salva
setInterval(() => {
  seconds++;
  counterDisplay.innerText = seconds;
  sessionStorage.setItem(SESSION_KEY, seconds);
}, 1000);
