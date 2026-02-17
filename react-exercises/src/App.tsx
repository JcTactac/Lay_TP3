import './App.css'
import Counter from "./components/Compteur.tsx";
import TodoList from "./components/TodoList.tsx";
import FormContact from "./components/FormContact.tsx";
import ProductFilter from "./components/FiltrageRecherche.tsx";
import MultiStepForm from "./components/FormMultiEtapes.tsx";

function App() {
    return (
        <div style={{maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif'}}>
            <h1 style={{textAlign: 'center', borderBottom: '2px solid #333', paddingBottom: '10px'}}>
                TP 3 : Jean-Christophe Lay
            </h1>

            <section style={{marginBottom: '40px'}}>
                <h3 style={{borderLeft: '4px solid #007bff', paddingLeft: '10px'}}>
                    Exercice 1 : Compteur Intéractif
                </h3>
                <Counter/>
            </section>

            <section style={{marginBottom: '40px'}}>
                <h3 style={{borderLeft: '4px solid #28a745', paddingLeft: '10px'}}>
                    Exercice 2 : Todo List
                </h3>
                <TodoList/>
            </section>

            <section style={{marginBottom: '40px'}}>
                <h3 style={{borderLeft: '4px solid #fd7e14', paddingLeft: '10px'}}>
                    Exercice 3 : Formulaire de contact validé
                </h3>
                <FormContact/>
            </section>

            <section style={{marginBottom: '40px'}}>
                <h3 style={{borderLeft: '4px solid #6f42c1', paddingLeft: '10px'}}>
                    Exercice 4 : Formulaire multi-étapes
                </h3>
                <MultiStepForm/>
            </section>

            <section style={{marginBottom: '40px'}}>
                <h3 style={{borderLeft: '4px solid #6f42c1', paddingLeft: '10px'}}>
                    Exercice 5 : Recherche et filtrage
                </h3>
                <ProductFilter/>
            </section>
        </div>
    );
}

export default App;