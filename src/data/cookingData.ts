import { TargetLanguage } from './vocabData';

export interface CookingVerb {
    id: string;
    language: TargetLanguage;
    malayalam: string; // word in the target-language script (kept name for compatibility)
    transliteration: string;
    english: string;
    tamil: string;
    tamilTransliteration: string;
    icon: string;
}

export interface Recipe {
    id: string;
    language: TargetLanguage;
    name: string;
    nativeName: string;
    description: string;
}

// ─── Recipes (per language) ───────────────────────────────
export const recipes: Recipe[] = [
    { id: 'avial', language: 'malayalam', name: 'Avial', nativeName: 'അവിയൽ', description: 'A mixed vegetable curry with coconut and curd.' },
    { id: 'sambar', language: 'malayalam', name: 'Sambar', nativeName: 'സാമ്പാർ', description: 'A tangy lentil and vegetable stew.' },
    { id: 'puttu', language: 'malayalam', name: 'Puttu', nativeName: 'പുട്ട്', description: 'Steamed rice flour and coconut cylinders.' },
    { id: 'meencurry', language: 'malayalam', name: 'Fish Curry', nativeName: 'മീൻ കറി', description: 'Spicy Kerala-style fish curry.' },
    { id: 'payasam', language: 'malayalam', name: 'Payasam', nativeName: 'പായസം', description: 'A sweet milk and jaggery dessert.' },
    { id: 'bisibele', language: 'kannada', name: 'Bisi Bele Bath', nativeName: 'ಬಿಸಿ ಬೇಳೆ ಬಾತ್', description: 'A hot lentil, rice and vegetable dish.' },
    { id: 'ragimudde', language: 'kannada', name: 'Ragi Mudde', nativeName: 'ರಾಗಿ ಮುದ್ದೆ', description: 'Steamed finger-millet balls.' },
    { id: 'dose', language: 'kannada', name: 'Masala Dose', nativeName: 'ಮಸಾಲೆ ದೋಸೆ', description: 'A crisp crepe with spiced potato.' },
    { id: 'kosambari', language: 'kannada', name: 'Kosambari', nativeName: 'ಕೋಸಂಬರಿ', description: 'A fresh lentil and cucumber salad.' },
];

export function getRecipes(language: TargetLanguage): Recipe[] {
    return recipes.filter((r) => r.language === language);
}

export function getCookingVerbs(language: TargetLanguage): CookingVerb[] {
    return cookingVerbsData.filter((v) => v.language === language);
}

// ─── Cooking action verbs (per language) ──────────────────
export const cookingVerbsData: CookingVerb[] = [
    // Malayalam
    { id: 'ml_c1', language: 'malayalam', malayalam: 'ഇളക്കുക', transliteration: 'Ilakkuka', english: 'Stir', tamil: 'கிளறு', tamilTransliteration: 'Kilaru', icon: 'soup-kitchen' },
    { id: 'ml_c2', language: 'malayalam', malayalam: 'മുറിക്കുക', transliteration: 'Murikkuka', english: 'Cut', tamil: 'வெட்டு', tamilTransliteration: 'Vettu', icon: 'content-cut' },
    { id: 'ml_c3', language: 'malayalam', malayalam: 'വറുക്കുക', transliteration: 'Varukkuka', english: 'Fry', tamil: 'வறு', tamilTransliteration: 'Varu', icon: 'local-fire-department' },
    { id: 'ml_c4', language: 'malayalam', malayalam: 'തിളപ്പിക്കുക', transliteration: 'Thilappikkuka', english: 'Boil', tamil: 'கொதிக்கவை', tamilTransliteration: 'Kothikkavai', icon: 'water-drop' },
    { id: 'ml_c5', language: 'malayalam', malayalam: 'അരയ്ക്കുക', transliteration: 'Araykkuka', english: 'Grind', tamil: 'அரை', tamilTransliteration: 'Arai', icon: 'blender' },
    { id: 'ml_c6', language: 'malayalam', malayalam: 'കഴുകുക', transliteration: 'Kazhukuka', english: 'Wash', tamil: 'கழுவு', tamilTransliteration: 'Kazhuvu', icon: 'water-drop' },
    { id: 'ml_c7', language: 'malayalam', malayalam: 'വേവിക്കുക', transliteration: 'Vevikkuka', english: 'Cook', tamil: 'சமை', tamilTransliteration: 'Samai', icon: 'room-service' },
    { id: 'ml_c8', language: 'malayalam', malayalam: 'ചേർക്കുക', transliteration: 'Cherkkuka', english: 'Add', tamil: 'சேர்', tamilTransliteration: 'Ser', icon: 'add-circle-outline' },
    { id: 'ml_c9', language: 'malayalam', malayalam: 'വഴറ്റുക', transliteration: 'Vazhattuka', english: 'Saute', tamil: 'வதக்கு', tamilTransliteration: 'Vathakku', icon: 'soup-kitchen' },
    { id: 'ml_c10', language: 'malayalam', malayalam: 'കുഴയ്ക്കുക', transliteration: 'Kuzhaykkuka', english: 'Knead', tamil: 'பிசை', tamilTransliteration: 'Pisai', icon: 'restaurant' },
    { id: 'ml_c11', language: 'malayalam', malayalam: 'തുരവുക', transliteration: 'Thuravuka', english: 'Grate', tamil: 'துருவு', tamilTransliteration: 'Thuruvu', icon: 'kitchen' },
    { id: 'ml_c12', language: 'malayalam', malayalam: 'പുഴുങ്ങുക', transliteration: 'Puzhunguka', english: 'Steam', tamil: 'அவி', tamilTransliteration: 'Avi', icon: 'cloud' },
    { id: 'ml_c13', language: 'malayalam', malayalam: 'അരിയുക', transliteration: 'Ariyuka', english: 'Chop', tamil: 'அரி', tamilTransliteration: 'Ari', icon: 'content-cut' },
    { id: 'ml_c14', language: 'malayalam', malayalam: 'പൊടിക്കുക', transliteration: 'Podikkuka', english: 'Powder', tamil: 'பொடி செய்', tamilTransliteration: 'Podi sei', icon: 'grain' },
    { id: 'ml_c15', language: 'malayalam', malayalam: 'പിഴിയുക', transliteration: 'Pizhiyuka', english: 'Squeeze', tamil: 'பிழி', tamilTransliteration: 'Pizhi', icon: 'water-drop' },
    { id: 'ml_c16', language: 'malayalam', malayalam: 'വിളമ്പുക', transliteration: 'Vilambuka', english: 'Serve', tamil: 'பரிமாறு', tamilTransliteration: 'Parimaaru', icon: 'restaurant-menu' },

    // Kannada
    { id: 'kn_c1', language: 'kannada', malayalam: 'ತಿರುಗಿಸು', transliteration: 'Tirugisu', english: 'Stir', tamil: 'கிளறு', tamilTransliteration: 'Kilaru', icon: 'soup-kitchen' },
    { id: 'kn_c2', language: 'kannada', malayalam: 'ಕತ್ತರಿಸು', transliteration: 'Kattarisu', english: 'Cut', tamil: 'வெட்டு', tamilTransliteration: 'Vettu', icon: 'content-cut' },
    { id: 'kn_c3', language: 'kannada', malayalam: 'ಹುರಿ', transliteration: 'Huri', english: 'Fry / Roast', tamil: 'வறு', tamilTransliteration: 'Varu', icon: 'local-fire-department' },
    { id: 'kn_c4', language: 'kannada', malayalam: 'ಕುದಿಸು', transliteration: 'Kudisu', english: 'Boil', tamil: 'கொதிக்கவை', tamilTransliteration: 'Kothikkavai', icon: 'water-drop' },
    { id: 'kn_c5', language: 'kannada', malayalam: 'ರುಬ್ಬು', transliteration: 'Rubbu', english: 'Grind', tamil: 'அரை', tamilTransliteration: 'Arai', icon: 'blender' },
    { id: 'kn_c6', language: 'kannada', malayalam: 'ತೊಳೆ', transliteration: 'Tole', english: 'Wash', tamil: 'கழுவு', tamilTransliteration: 'Kazhuvu', icon: 'water-drop' },
    { id: 'kn_c7', language: 'kannada', malayalam: 'ಬೇಯಿಸು', transliteration: 'Beyisu', english: 'Cook', tamil: 'சமை', tamilTransliteration: 'Samai', icon: 'room-service' },
    { id: 'kn_c8', language: 'kannada', malayalam: 'ಸೇರಿಸು', transliteration: 'Serisu', english: 'Add', tamil: 'சேர்', tamilTransliteration: 'Ser', icon: 'add-circle-outline' },
    { id: 'kn_c9', language: 'kannada', malayalam: 'ಒಗ್ಗರಣೆ', transliteration: 'Oggarane', english: 'Temper', tamil: 'தாளி', tamilTransliteration: 'Thaali', icon: 'soup-kitchen' },
    { id: 'kn_c10', language: 'kannada', malayalam: 'ನಾದು', transliteration: 'Naadu', english: 'Knead', tamil: 'பிசை', tamilTransliteration: 'Pisai', icon: 'restaurant' },
    { id: 'kn_c11', language: 'kannada', malayalam: 'ತುರಿ', transliteration: 'Turi', english: 'Grate', tamil: 'துருவு', tamilTransliteration: 'Thuruvu', icon: 'kitchen' },
    { id: 'kn_c12', language: 'kannada', malayalam: 'ಆವಿಯಲ್ಲಿ ಬೇಯಿಸು', transliteration: 'Aaviyalli beyisu', english: 'Steam', tamil: 'அவி', tamilTransliteration: 'Avi', icon: 'cloud' },
    { id: 'kn_c13', language: 'kannada', malayalam: 'ಹೆಚ್ಚು', transliteration: 'Hechchu', english: 'Chop', tamil: 'அரி', tamilTransliteration: 'Ari', icon: 'content-cut' },
    { id: 'kn_c14', language: 'kannada', malayalam: 'ಪುಡಿ ಮಾಡು', transliteration: 'Pudi maadu', english: 'Powder', tamil: 'பொடி செய்', tamilTransliteration: 'Podi sei', icon: 'grain' },
    { id: 'kn_c15', language: 'kannada', malayalam: 'ಹಿಂಡು', transliteration: 'Hindu', english: 'Squeeze', tamil: 'பிழி', tamilTransliteration: 'Pizhi', icon: 'water-drop' },
    { id: 'kn_c16', language: 'kannada', malayalam: 'ಬಡಿಸು', transliteration: 'Badisu', english: 'Serve', tamil: 'பரிமாறு', tamilTransliteration: 'Parimaaru', icon: 'restaurant-menu' },
];
