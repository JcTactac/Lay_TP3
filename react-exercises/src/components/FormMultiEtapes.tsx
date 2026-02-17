import {useState} from "react";

interface FormData {
    name: string
    email: string
    username: string
    password: string
    confirmPassword: string
    newsletter: boolean
    role: string
}

function MultiStepForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
        newsletter: false,
        role: 'user'
    });

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const updateFormData = (field: string, value: string | boolean) => {
        setFormData({...formData, [field]: value});
    };

    return (
        <div>
            <h2>Étape {step} / 4</h2>

            {step == 1 && (
                <Step1 data={formData} onUpdate={updateFormData} onNext={nextStep}/>
            )}
            {step == 2 && (
                <Step2 data={formData} onUpdate={updateFormData} onNext={nextStep} onPrev={prevStep}/>
            )}
            {step == 3 && (
                <Step3 data={formData} onUpdate={updateFormData} onNext={nextStep} onPrev={prevStep}/>
            )}
            {step == 4 && (
                <Step4 data={formData} onPrev={prevStep} onSubmit={() => alert('Formulaire envoyé')}/>
            )}
        </div>
    );
}

// --- Étape 1 : Informations personnelles ---
function Step1({data, onUpdate, onNext}: {data: FormData, onUpdate: (field: string, value: string) => void, onNext: () => void}) {
    const [errors, setErrors] = useState({name: '', email: ''});

    const validate = () => {
        const newErrors = {name: '', email: ''};
        if (!data.name) {
            newErrors.name = 'Le nom est requis';
        }
        else if (!data.email) {
            newErrors.email = "L'email est requis";
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            newErrors.email = "L'email est invalide";
        }
        setErrors(newErrors);
        return !newErrors.name && !newErrors.email;
    };

    const handleNext = () => {
        if (validate()) {
            onNext();
        }
    };

    return (
        <div>
            <div>
                <input
                    value={data.name}
                    onChange={e => onUpdate('name', e.target.value)}
                    placeholder="Nom"
                />
                {errors.name && <p style={{color: 'red'}}>{errors.name}</p>}
            </div>
            <div>
                <input
                    type="email"
                    value={data.email}
                    onChange={e => onUpdate('email', e.target.value)}
                    placeholder="Email"
                />
                {errors.email && <p style={{color: 'red'}}>{errors.email}</p>}
            </div>
            <button onClick={handleNext}>Suivant →</button>
        </div>
    );
}

// --- Étape 2 : Compte ---
function Step2({data, onUpdate, onNext, onPrev}: {data: FormData, onUpdate: (field: string, value: string) => void, onNext: () => void, onPrev: () => void}) {
    const [errors, setErrors] = useState({username: '', password: '', confirmPassword: ''});

    const validate = () => {
        const newErrors = {username: '', password: '', confirmPassword: ''};
        if (!data.username) newErrors.username = "Le nom d'utilisateur est requis";
        else if (data.username.length < 3) newErrors.username = "Minimum 3 caractères";
        if (!data.password) newErrors.password = 'Le mot de passe est requis';
        else if (data.password.length < 8) newErrors.password = 'Minimum 8 caractères';
        if (data.confirmPassword !== data.password) newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
        setErrors(newErrors);
        return !newErrors.username && !newErrors.password && !newErrors.confirmPassword;
    };

    const handleNext = () => {
        if (validate()) onNext();
    };

    return (
        <div>
            <div>
                <input
                    value={data.username}
                    onChange={e => onUpdate('username', e.target.value)}
                    placeholder="Nom d'utilisateur"
                />
                {errors.username && <p style={{color: 'red'}}>{errors.username}</p>}
            </div>
            <div>
                <input
                    type="password"
                    value={data.password}
                    onChange={e => onUpdate('password', e.target.value)}
                    placeholder="Mot de passe"
                />
                {errors.password && <p style={{color: 'red'}}>{errors.password}</p>}
            </div>
            <div>
                <input
                    type="password"
                    value={data.confirmPassword}
                    onChange={e => onUpdate('confirmPassword', e.target.value)}
                    placeholder="Confirmer le mot de passe"
                />
                {errors.confirmPassword && <p style={{color: 'red'}}>{errors.confirmPassword}</p>}
            </div>
            <button onClick={onPrev}>← Précédent</button>
            <button onClick={handleNext}>Suivant →</button>
        </div>
    );
}

// --- Étape 3 : Préférences ---
function Step3({data, onUpdate, onNext, onPrev}: {data: FormData, onUpdate: (field: string, value: string | boolean) => void, onNext: () => void, onPrev: () => void}) {
    return (
        <div>
            <div>
                <label>
                    <input
                        type="checkbox"
                        checked={data.newsletter}
                        onChange={e => onUpdate('newsletter', e.target.checked)}
                    />
                    S'abonner à la newsletter
                </label>
            </div>
            <div>
                <select value={data.role} onChange={e => onUpdate('role', e.target.value)}>
                    <option value="user">Utilisateur</option>
                    <option value="admin">Admin</option>
                </select>
            </div>
            <button onClick={onPrev}>← Précédent</button>
            <button onClick={onNext}>Terminer →</button>
        </div>
    );
}

// --- Étape 4 : Récapitulatif ---
function Step4({data, onPrev, onSubmit}: {data: FormData, onPrev: () => void, onSubmit: () => void}) {
    return (
        <div>
            <h3>Récapitulatif</h3>
            <p>Nom : {data.name}</p>
            <p>Email : {data.email}</p>
            <p>Nom d'utilisateur : {data.username}</p>
            <p>Rôle : {data.role === 'admin' ? 'Admin' : 'Utilisateur'}</p>
            <p>Newsletter : {data.newsletter ? 'Oui' : 'Non'}</p>
            <button onClick={onPrev}>← Précédent</button>
            <button onClick={onSubmit}>Soumettre</button>
        </div>
    );
}

export default MultiStepForm;