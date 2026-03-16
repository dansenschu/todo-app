/*
   ============================================
   app.js – Die komplette Logik der App
   ============================================
   Diese Datei kontrolliert das VERHALTEN:
   Was passiert, wenn jemand klickt?
   Wie werden Daten gespeichert?
   Wie wird die Anzeige aktualisiert?
   ============================================
*/

// =============================
// VARIABLEN
// =============================

// Ein Array (Liste) speichert unsere Aufgaben.
// Jede Aufgabe ist ein Objekt mit "text" und "done".
let tasks = [];

// Referenzen auf HTML-Elemente holen.
// Das machen wir EINMAL am Anfang, statt jedes Mal neu zu suchen.
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const counterEl = document.getElementById('counter');
const addBtn = document.getElementById('add-btn');


// =============================
// FUNKTION: Aufgabe hinzufügen
// =============================
function addTask() {
    // 1. Text auslesen
    const text = taskInput.value.trim(); // .trim() entfernt Leerzeichen

    // 2. Prüfen, ob etwas eingegeben wurde
    if (text === '') {
        return; // Abbrechen wenn leer
    }

    // 3. Neue Aufgabe zum Array hinzufügen
    tasks.push({
        text: text,
        done: false
    });

    // 4. Eingabefeld leeren
    taskInput.value = '';

    // 5. Anzeige aktualisieren
    renderTasks();
}


// =============================
// FUNKTION: Aufgabe als erledigt markieren
// "index" = Position im Array (0, 1, 2, ...)
// =============================
function toggleTask(index) {
    // true wird zu false, false wird zu true
    tasks[index].done = !tasks[index].done;
    renderTasks();
}


// =============================
// FUNKTION: Aufgabe löschen
// =============================
function deleteTask(index) {
    // "splice" entfernt 1 Element an der Position "index"
    tasks.splice(index, 1);
    renderTasks();
}


// =============================
// FUNKTION: Aufgaben anzeigen
// Zeichnet die gesamte Liste neu.
// Wird nach jeder Änderung aufgerufen.
// =============================
function renderTasks() {

    // Wenn keine Aufgaben vorhanden → Leeren Zustand zeigen
    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <div class="emoji">📝</div>
                <p>Noch keine Aufgaben – füge eine hinzu!</p>
            </div>
        `;
        counterEl.textContent = '';
        return;
    }

    // Liste aufbauen
    // "map" geht durch jedes Element und erstellt HTML dafür
    taskList.innerHTML = tasks.map(function(task, index) {
        return `
            <li class="task-item ${task.done ? 'done' : ''}">
                <input 
                    type="checkbox" 
                    ${task.done ? 'checked' : ''} 
                    onchange="toggleTask(${index})"
                >
                <span class="task-text">${task.text}</span>
                <button class="delete-btn" onclick="deleteTask(${index})">✕</button>
            </li>
        `;
    }).join(''); // .join('') verbindet alle Teile zu einem String

    // Zähler aktualisieren
    const doneCount = tasks.filter(function(t) {
        return t.done;
    }).length;

    counterEl.textContent = doneCount + ' von ' + tasks.length + ' erledigt';
}


// =============================
// EVENT LISTENERS
// Hier sagen wir dem Browser:
// "Wenn DAS passiert, mach DAS."
// =============================

// Wenn der Button geklickt wird → Aufgabe hinzufügen
addBtn.addEventListener('click', addTask);

// Wenn Enter gedrückt wird im Eingabefeld → Aufgabe hinzufügen
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});


// =============================
// START
// Beim Laden der Seite einmal die (leere) Liste anzeigen
// =============================
renderTasks();
