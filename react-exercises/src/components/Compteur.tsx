import {useState} from "react";

function Counter() {
    const [count, setCount] = useState(0);

    // Fonctions pour chaque action du compteur
    const fonctionDecrementerCinq = () => {setCount(count  - 5)}
    const fonctionDecrementerUn = () => {setCount(count  - 1)}
    const fonctionReset = () => {setCount(0)}
    const fonctionIncrementerUn = () => {setCount(count + 1)}
    const fonctionIncrementerCinq = () => {setCount(count + 5)}

    return (
        <div>
            <h2>Compteur : {count}</h2>
            <button onClick={fonctionDecrementerCinq}>
                -5
            </button>
            <button onClick={fonctionDecrementerUn} disabled={count == 0}>
                -1
            </button>
            <button onClick={fonctionReset}>
                Reset
            </button>
            <button onClick={fonctionIncrementerUn}>
                +1
            </button>
            <button onClick={fonctionIncrementerCinq}>
                +5
            </button>
        </div>
    );
}


export default Counter;