import {useState} from "react";

interface Todo {
    id: number
    text: string
    completed: boolean
}

type Filter = "Toutes" | "Actives" | "Terminées";

function TodoList() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [input, setInput] = useState('');
    const [filter, setFilter] = useState<Filter>("Toutes");

    const addTodo = () => {
        if (input.trim() !== "") {
            const newTodo: Todo = {
                id: Date.now(),
                text: input,
                completed: false
            };
            setTodos([...todos, newTodo]);
            setInput("");
        }
    };

    const toggleTodo = (id: number) => {
        setTodos(todos.map(todo =>
            todo.id === id
                ? {...todo, completed: !todo.completed}
                : todo
        ));
    };

    const removeTodo = (id: number) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const filtreTodo = todos.filter(todo => {
        if (filter === "Actives") {
            return !todo.completed;
        }
        else if (filter === "Terminées") {
            return todo.completed;
        }
        else {
            return true;
        }
    });

    const completedCount = todos.filter(t => t.completed).length;

    return (
        <div>
            {/* Input pour saisir une nouvelle tâche + Bouton Ajouter pour créer une tâche */}
            <div>
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && addTodo()}
                    placeholder="Nouvelle tâche..."
                />
                <button onClick={addTodo}>Ajouter</button>
            </div>

            {/* Afficher la liste des tâches */}
            <ul style={{listStyle: "none", padding: 0}}>
                {filtreTodo.map(todo => (
                    <li key={todo.id}>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                        />
                        <span style={{textDecoration: todo.completed ? "line-through" : "none"}}>
                            {todo.text}
                        </span>
                        <button style={{marginLeft: 5}} onClick={() => removeTodo(todo.id)}>Supprimer</button>
                    </li>
                ))}
            </ul>

            {/* Affiche le nombre de tâches complétées / total */}
            <p>{completedCount} / {todos.length} tâches complétées</p>

            {/* filtres "Toutes", "Actives", "Terminées" Bonus */}
            <div>
                {(["Toutes", "Actives", "Terminées"] as Filter[]).map(filtre => (
                    <button key={filtre} onClick={() => setFilter(filtre)} style={{fontWeight: filter === filtre ? "bold" : "normal"}}>
                        {filtre}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default TodoList;