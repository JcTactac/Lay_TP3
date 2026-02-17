import {useState} from "react";

interface Formulaire {
    name: string
    email: string
    phone: string
    message: string
}

function ContactForm() {
    // Stocke les valeurs de chaque champ du formulaire
    const [formData, setFormData] = useState<Formulaire>({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    // Vrai pendant l'envoi du formulaire, pour désactiver le bouton et afficher "Envoi..."
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Message affiché après l'envoi du formulaire : succès ou erreur
    const [submitMessage, setSubmitMessage] = useState('');

    // Stocke les messages d'erreur de validation pour chaque champ
    const [errors, setErrors] = useState<Formulaire>({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const validateField = (fieldName: string, value: string): string => {
        switch (fieldName) {
            case 'name':
                if (!value) {
                    return 'Le nom est requis';
                }
                else if (value.length < 2) {
                    return 'Le nom doit faire au moins 2 caractères';
                }
                else {
                    return '';
                }

            case 'email':
                if (!value) {
                    return "L'email est requis";
                }
                else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    return "L'email est invalide";
                }
                else {
                    return '';
                }

            case 'phone':
                if (!value) {
                    return 'Le téléphone est requis';
                }
                else if (!/^[0-9]{10}$/.test(value)) {
                    return 'Le téléphone doit contenir exactement 10 chiffres';
                }
                else {
                    return '';
                }

            case 'message':
                if (!value) {
                    return 'Le message est requis';
                }
                else if (value.length < 10) {
                    return 'Le message doit faire au moins 10 caractères';
                }
                else {
                    return '';
                }

            default:
                return '';
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        setErrors({ ...errors, [name]: '' });
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const error = validateField(name, value);
        setErrors({ ...errors, [name]: error });
    };

    const isFormValid = (): boolean => {
        return (
            !validateField('name', formData.name) &&
            !validateField('email', formData.email) &&
            !validateField('phone', formData.phone) &&
            !validateField('message', formData.message)
        );
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const newErrors: Formulaire = {
            name: validateField('name', formData.name),
            email: validateField('email', formData.email),
            phone: validateField('phone', formData.phone),
            message: validateField('message', formData.message),
        };
        setErrors(newErrors);

        if (!isFormValid()) {
            return;
        }

        setIsSubmitting(true);
        setSubmitMessage('');

        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            setSubmitMessage('✅ Message envoyé avec succès !');
            setFormData({ name: '', email: '', phone: '', message: '' });
            setErrors({
                name: '',
                email: '',
                phone: '',
                message: ''
            });
        } catch (error) {
            setSubmitMessage("Erreur lors de l'envoi.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            <div>
                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Nom"
                />
                {errors.name && <p style={{color: 'red'}}>{errors.name}</p>}
            </div>

            <div>
                <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Email"
                />
                {errors.email && <p style={{color: 'red'}}>{errors.email}</p>}
            </div>

            <div>
                <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Téléphone (optionnel)"
                />
                {errors.phone && <p style={{color: 'red'}}>{errors.phone}</p>}
            </div>

            <div>
                <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Message"
                />
                {errors.message && <p style={{color: 'red'}}>{errors.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting || !isFormValid()}>
                {isSubmitting ? 'Envoi...' : 'Envoyer'}
            </button>

            {submitMessage && <p style={{color: 'green'}}>{submitMessage}</p>}

        </form>
    );
}

export default ContactForm;