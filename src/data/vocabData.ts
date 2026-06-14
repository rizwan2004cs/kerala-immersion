export type TargetLanguage = 'malayalam' | 'kannada';

// Beginner-friendly curriculum modules, ordered from reading the script
// through to building spoken vocabulary. Identical structure for every language.
export type LessonModule =
    | 'script'
    | 'greetings'
    | 'pronouns'
    | 'numbers'
    | 'travel'
    | 'food'
    | 'verbs'
    | 'nature';

export interface VocabEntry {
    id: string;
    language: TargetLanguage;
    module: LessonModule;
    /** The word written in the target-language script (Malayalam or Kannada). */
    script: string;
    transliteration: string;
    english: string;
    /** Tamil equivalent (the learner is a Tamil speaker). */
    tamil: string;
    tamilTransliteration: string;
    exampleSentence: string;
    similarity: number; // 0-100 indicating cognate strength with Tamil
    category: 'cognate' | 'similar' | 'different';
}

// Backwards-compatible alias used by older imports.
export type OfflineVocabWord = VocabEntry;

export const offlineVocabData: VocabEntry[] = [
    // ============================================================
    // MALAYALAM
    // ============================================================

    // Module 1 — Script & Sounds (learn to read first)
    { id: 'ml_script_1', language: 'malayalam', module: 'script', script: 'അ', transliteration: 'a', english: "Vowel 'a' (as in 'amma')", tamil: 'அ', tamilTransliteration: 'a', exampleSentence: 'അമ്മ (Amma) — Mother', similarity: 90, category: 'cognate' },
    { id: 'ml_script_2', language: 'malayalam', module: 'script', script: 'ആ', transliteration: 'aa', english: "Vowel 'aa' (long a)", tamil: 'ஆ', tamilTransliteration: 'aa', exampleSentence: 'ആന (Aana) — Elephant', similarity: 90, category: 'cognate' },
    { id: 'ml_script_3', language: 'malayalam', module: 'script', script: 'ഇ', transliteration: 'i', english: "Vowel 'i'", tamil: 'இ', tamilTransliteration: 'i', exampleSentence: 'ഇല (Ila) — Leaf', similarity: 90, category: 'cognate' },
    { id: 'ml_script_4', language: 'malayalam', module: 'script', script: 'ഉ', transliteration: 'u', english: "Vowel 'u'", tamil: 'உ', tamilTransliteration: 'u', exampleSentence: 'ഉപ്പ് (Uppu) — Salt', similarity: 90, category: 'cognate' },
    { id: 'ml_script_5', language: 'malayalam', module: 'script', script: 'എ', transliteration: 'e', english: "Vowel 'e'", tamil: 'எ', tamilTransliteration: 'e', exampleSentence: 'എലി (Eli) — Mouse', similarity: 90, category: 'cognate' },
    { id: 'ml_script_6', language: 'malayalam', module: 'script', script: 'ക', transliteration: 'ka', english: "Consonant 'ka'", tamil: 'க', tamilTransliteration: 'ka', exampleSentence: 'കടൽ (Kadal) — Sea', similarity: 85, category: 'cognate' },
    { id: 'ml_script_7', language: 'malayalam', module: 'script', script: 'മ', transliteration: 'ma', english: "Consonant 'ma'", tamil: 'ம', tamilTransliteration: 'ma', exampleSentence: 'മല (Mala) — Mountain', similarity: 85, category: 'cognate' },
    { id: 'ml_script_8', language: 'malayalam', module: 'script', script: 'ന', transliteration: 'na', english: "Consonant 'na'", tamil: 'ந', tamilTransliteration: 'na', exampleSentence: 'നദി (Nadi) — River', similarity: 85, category: 'cognate' },
    { id: 'ml_script_9', language: 'malayalam', module: 'script', script: 'പ', transliteration: 'pa', english: "Consonant 'pa'", tamil: 'ப', tamilTransliteration: 'pa', exampleSentence: 'പശു (Pashu) — Cow', similarity: 85, category: 'cognate' },
    { id: 'ml_script_10', language: 'malayalam', module: 'script', script: 'ത', transliteration: 'tha', english: "Consonant 'tha'", tamil: 'த', tamilTransliteration: 'tha', exampleSentence: 'തല (Thala) — Head', similarity: 85, category: 'cognate' },

    // Module 2 — Greetings & Courtesy
    { id: 'ml_greet_1', language: 'malayalam', module: 'greetings', script: 'നമസ്കാരം', transliteration: 'Namaskaram', english: 'Hello / Greetings', tamil: 'நமஸ்காரம்', tamilTransliteration: 'Namaskaaram', exampleSentence: 'നമസ്കാരം, സുഖമാണോ? (Namaskaram, sukhamaano?)', similarity: 90, category: 'cognate' },
    { id: 'ml_greet_2', language: 'malayalam', module: 'greetings', script: 'സുഖമാണോ', transliteration: 'Sukhamaano', english: 'How are you?', tamil: 'சுகமா', tamilTransliteration: 'Sugamaa', exampleSentence: 'നിങ്ങൾക്ക് സുഖമാണോ? (Ningalkku sukhamaano?)', similarity: 80, category: 'cognate' },
    { id: 'ml_greet_3', language: 'malayalam', module: 'greetings', script: 'നന്ദി', transliteration: 'Nanni', english: 'Thank you', tamil: 'நன்றி', tamilTransliteration: 'Nandri', exampleSentence: 'വളരെ നന്ദി (Valare nanni)', similarity: 85, category: 'cognate' },
    { id: 'ml_greet_4', language: 'malayalam', module: 'greetings', script: 'ക്ഷമിക്കണം', transliteration: 'Kshamikkanam', english: 'Sorry / Excuse me', tamil: 'மன்னிக்கவும்', tamilTransliteration: 'Mannikkavum', exampleSentence: 'ക്ഷമിക്കണം, ഞാൻ വൈകി (Kshamikkanam, njaan vaiki)', similarity: 20, category: 'different' },
    { id: 'ml_greet_5', language: 'malayalam', module: 'greetings', script: 'ദയവായി', transliteration: 'Dayavaayi', english: 'Please', tamil: 'தயவுசெய்து', tamilTransliteration: 'Thayavuseidhu', exampleSentence: 'ദയവായി ഇരിക്കൂ (Dayavaayi irikkoo)', similarity: 55, category: 'similar' },
    { id: 'ml_greet_6', language: 'malayalam', module: 'greetings', script: 'അതെ', transliteration: 'Athe', english: 'Yes', tamil: 'ஆம்', tamilTransliteration: 'Aam', exampleSentence: 'അതെ, എനിക്കറിയാം (Athe, enikkariyaam)', similarity: 20, category: 'different' },
    { id: 'ml_greet_7', language: 'malayalam', module: 'greetings', script: 'ഇല്ല', transliteration: 'Illa', english: 'No', tamil: 'இல்லை', tamilTransliteration: 'Illai', exampleSentence: 'വേണ്ട, ഇല്ല (Venda, illa)', similarity: 95, category: 'cognate' },
    { id: 'ml_greet_8', language: 'malayalam', module: 'greetings', script: 'വീണ്ടും കാണാം', transliteration: 'Veendum kaanaam', english: 'See you again', tamil: 'மீண்டும் சந்திப்போம்', tamilTransliteration: 'Meendum sandhippom', exampleSentence: 'നാളെ വീണ്ടും കാണാം (Naale veendum kaanaam)', similarity: 30, category: 'different' },

    // Module 3 — Pronouns & People
    { id: 'ml_pron_1', language: 'malayalam', module: 'pronouns', script: 'ഞാൻ', transliteration: 'Njaan', english: 'I', tamil: 'நான்', tamilTransliteration: 'Naan', exampleSentence: 'ഞാൻ പോകുന്നു (Njaan pokunnu)', similarity: 75, category: 'similar' },
    { id: 'ml_pron_2', language: 'malayalam', module: 'pronouns', script: 'നീ', transliteration: 'Nee', english: 'You', tamil: 'நீ', tamilTransliteration: 'Nee', exampleSentence: 'നീ എവിടെ? (Nee evide?)', similarity: 100, category: 'cognate' },
    { id: 'ml_pron_3', language: 'malayalam', module: 'pronouns', script: 'അവൻ', transliteration: 'Avan', english: 'He', tamil: 'அவன்', tamilTransliteration: 'Avan', exampleSentence: 'അവൻ വന്നു (Avan vannu)', similarity: 100, category: 'cognate' },
    { id: 'ml_pron_4', language: 'malayalam', module: 'pronouns', script: 'അവൾ', transliteration: 'Aval', english: 'She', tamil: 'அவள்', tamilTransliteration: 'Aval', exampleSentence: 'അവൾ പാടുന്നു (Aval paadunnu)', similarity: 100, category: 'cognate' },
    { id: 'ml_pron_5', language: 'malayalam', module: 'pronouns', script: 'നമ്മൾ', transliteration: 'Nammal', english: 'We', tamil: 'நாம்', tamilTransliteration: 'Naam', exampleSentence: 'നമ്മൾ സുഹൃത്തുക്കൾ (Nammal suhruthukkal)', similarity: 70, category: 'similar' },
    { id: 'ml_pron_6', language: 'malayalam', module: 'pronouns', script: 'അവർ', transliteration: 'Avar', english: 'They', tamil: 'அவர்கள்', tamilTransliteration: 'Avargal', exampleSentence: 'അവർ വരുന്നു (Avar varunnu)', similarity: 75, category: 'similar' },
    { id: 'ml_pron_7', language: 'malayalam', module: 'pronouns', script: 'ഇത്', transliteration: 'Ithu', english: 'This', tamil: 'இது', tamilTransliteration: 'Idhu', exampleSentence: 'ഇത് എന്താണ്? (Ithu enthaanu?)', similarity: 90, category: 'cognate' },
    { id: 'ml_pron_8', language: 'malayalam', module: 'pronouns', script: 'അത്', transliteration: 'Athu', english: 'That', tamil: 'அது', tamilTransliteration: 'Adhu', exampleSentence: 'അത് നല്ലതാണ് (Athu nallathaanu)', similarity: 90, category: 'cognate' },

    // Module 4 — Numbers
    { id: 'ml_num_1', language: 'malayalam', module: 'numbers', script: 'ഒന്ന്', transliteration: 'Onnu', english: 'One (1)', tamil: 'ஒன்று', tamilTransliteration: 'Onru', exampleSentence: 'ഒരു കാപ്പി (Oru kaappi)', similarity: 80, category: 'cognate' },
    { id: 'ml_num_2', language: 'malayalam', module: 'numbers', script: 'രണ്ട്', transliteration: 'Randu', english: 'Two (2)', tamil: 'இரண்டு', tamilTransliteration: 'Irandu', exampleSentence: 'രണ്ട് ചായ (Randu chaaya)', similarity: 85, category: 'cognate' },
    { id: 'ml_num_3', language: 'malayalam', module: 'numbers', script: 'മൂന്ന്', transliteration: 'Moonnu', english: 'Three (3)', tamil: 'மூன்று', tamilTransliteration: 'Moonru', exampleSentence: 'മൂന്ന് പേർ (Moonnu per)', similarity: 90, category: 'cognate' },
    { id: 'ml_num_4', language: 'malayalam', module: 'numbers', script: 'നാല്', transliteration: 'Naalu', english: 'Four (4)', tamil: 'நான்கு', tamilTransliteration: 'Naangu', exampleSentence: 'നാല് വഴികൾ (Naalu vazhikal)', similarity: 80, category: 'cognate' },
    { id: 'ml_num_5', language: 'malayalam', module: 'numbers', script: 'അഞ്ച്', transliteration: 'Anchu', english: 'Five (5)', tamil: 'ஐந்து', tamilTransliteration: 'Aindhu', exampleSentence: 'അഞ്ച് രൂപ (Anchu roopa)', similarity: 75, category: 'similar' },
    { id: 'ml_num_6', language: 'malayalam', module: 'numbers', script: 'ആറ്', transliteration: 'Aaru', english: 'Six (6)', tamil: 'ஆறு', tamilTransliteration: 'Aaru', exampleSentence: 'ആറ് മണി (Aaru mani)', similarity: 100, category: 'cognate' },
    { id: 'ml_num_7', language: 'malayalam', module: 'numbers', script: 'ഏഴ്', transliteration: 'Ezhu', english: 'Seven (7)', tamil: 'ஏழு', tamilTransliteration: 'Ezhu', exampleSentence: 'ഏഴ് ദിവസം (Ezhu divasam)', similarity: 95, category: 'cognate' },
    { id: 'ml_num_8', language: 'malayalam', module: 'numbers', script: 'എട്ട്', transliteration: 'Ettu', english: 'Eight (8)', tamil: 'எட்டு', tamilTransliteration: 'Ettu', exampleSentence: 'എട്ട് മാസം (Ettu maasam)', similarity: 95, category: 'cognate' },
    { id: 'ml_num_9', language: 'malayalam', module: 'numbers', script: 'ഒൻപത്', transliteration: 'Onpathu', english: 'Nine (9)', tamil: 'ஒன்பது', tamilTransliteration: 'Onbadhu', exampleSentence: 'ഒൻപത് മണി (Onpathu mani)', similarity: 85, category: 'cognate' },
    { id: 'ml_num_10', language: 'malayalam', module: 'numbers', script: 'പത്ത്', transliteration: 'Patthu', english: 'Ten (10)', tamil: 'பத்து', tamilTransliteration: 'Patthu', exampleSentence: 'പത്ത് രൂപ (Patthu roopa)', similarity: 95, category: 'cognate' },

    // Module 5 — Travel & Directions
    { id: 'ml_travel_1', language: 'malayalam', module: 'travel', script: 'വെള്ളം', transliteration: 'Vellam', english: 'Water', tamil: 'தண்ணீர்', tamilTransliteration: 'Thanneer', exampleSentence: 'കുറച്ച് വെള്ളം തരുമോ? (Kurach vellam tharumo?)', similarity: 25, category: 'different' },
    { id: 'ml_travel_2', language: 'malayalam', module: 'travel', script: 'എവിടെ', transliteration: 'Evide', english: 'Where', tamil: 'எங்கே', tamilTransliteration: 'Enge', exampleSentence: 'ബസ് സ്റ്റാൻഡ് എവിടെ? (Bus stand evide?)', similarity: 35, category: 'different' },
    { id: 'ml_travel_3', language: 'malayalam', module: 'travel', script: 'എത്ര', transliteration: 'Ethra', english: 'How much / many', tamil: 'எத்தனை', tamilTransliteration: 'Ethanai', exampleSentence: 'ഇതിന് എത്ര രൂപ? (Ithinu ethra roopa?)', similarity: 60, category: 'similar' },
    { id: 'ml_travel_4', language: 'malayalam', module: 'travel', script: 'ബസ്', transliteration: 'Bas', english: 'Bus', tamil: 'பஸ்', tamilTransliteration: 'Bas', exampleSentence: 'അടുത്ത ബസ് എപ്പോൾ? (Adutha bas eppol?)', similarity: 100, category: 'cognate' },
    { id: 'ml_travel_5', language: 'malayalam', module: 'travel', script: 'തീവണ്ടി', transliteration: 'Theevandi', english: 'Train', tamil: 'ரயில்', tamilTransliteration: 'Rayil', exampleSentence: 'തീവണ്ടി വൈകി (Theevandi vaiki)', similarity: 20, category: 'different' },
    { id: 'ml_travel_6', language: 'malayalam', module: 'travel', script: 'ഹോട്ടൽ', transliteration: 'Hottal', english: 'Hotel / Eatery', tamil: 'ஹோட்டல்', tamilTransliteration: 'Hottal', exampleSentence: 'അടുത്തുള്ള ഹോട്ടൽ (Aduthulla hottal)', similarity: 100, category: 'cognate' },
    { id: 'ml_travel_7', language: 'malayalam', module: 'travel', script: 'വഴി', transliteration: 'Vazhi', english: 'Way / Route', tamil: 'வழி', tamilTransliteration: 'Vazhi', exampleSentence: 'ഇത് ശരിയായ വഴിയാണോ? (Ithu shariyaaya vazhiyaano?)', similarity: 100, category: 'cognate' },
    { id: 'ml_travel_8', language: 'malayalam', module: 'travel', script: 'സഹായം', transliteration: 'Sahaayam', english: 'Help', tamil: 'உதவி', tamilTransliteration: 'Udhavi', exampleSentence: 'എനിക്ക് സഹായം വേണം (Enikku sahaayam venam)', similarity: 30, category: 'different' },
    { id: 'ml_travel_9', language: 'malayalam', module: 'travel', script: 'ഇടത്', transliteration: 'Idathu', english: 'Left', tamil: 'இடது', tamilTransliteration: 'Idadhu', exampleSentence: 'ഇടത്തേക്ക് തിരിയുക (Idathekku thiriyuka)', similarity: 90, category: 'cognate' },
    { id: 'ml_travel_10', language: 'malayalam', module: 'travel', script: 'വലത്', transliteration: 'Valathu', english: 'Right', tamil: 'வலது', tamilTransliteration: 'Valadhu', exampleSentence: 'വലത്തേക്ക് പോകുക (Valathekku pokuka)', similarity: 90, category: 'cognate' },

    // Module 6 — Food & Market
    { id: 'ml_food_1', language: 'malayalam', module: 'food', script: 'കാപ്പി', transliteration: 'Kaappi', english: 'Coffee', tamil: 'காப்பி', tamilTransliteration: 'Kaappi', exampleSentence: 'ഒരു കാപ്പി വേണം (Oru kaappi venam)', similarity: 100, category: 'cognate' },
    { id: 'ml_food_2', language: 'malayalam', module: 'food', script: 'ചായ', transliteration: 'Chaaya', english: 'Tea', tamil: 'தேநீர்', tamilTransliteration: 'Theneer', exampleSentence: 'ഒരു ചായ കുടിക്കാം (Oru chaaya kudikkaam)', similarity: 20, category: 'different' },
    { id: 'ml_food_3', language: 'malayalam', module: 'food', script: 'ചോറ്', transliteration: 'Choru', english: 'Cooked rice', tamil: 'சோறு', tamilTransliteration: 'Soru', exampleSentence: 'ചോറും മീൻകറിയും (Chorum meenkariyum)', similarity: 85, category: 'cognate' },
    { id: 'ml_food_4', language: 'malayalam', module: 'food', script: 'മീൻ', transliteration: 'Meen', english: 'Fish', tamil: 'மீன்', tamilTransliteration: 'Meen', exampleSentence: 'മീൻ കറി രുചികരം (Meen kari ruchikaram)', similarity: 100, category: 'cognate' },
    { id: 'ml_food_5', language: 'malayalam', module: 'food', script: 'പാൽ', transliteration: 'Paal', english: 'Milk', tamil: 'பால்', tamilTransliteration: 'Paal', exampleSentence: 'ഒരു ഗ്ലാസ് പാൽ (Oru glass paal)', similarity: 100, category: 'cognate' },
    { id: 'ml_food_6', language: 'malayalam', module: 'food', script: 'പഴം', transliteration: 'Pazham', english: 'Banana / Fruit', tamil: 'பழம்', tamilTransliteration: 'Pazham', exampleSentence: 'പഴുത്ത പഴം (Pazhutha pazham)', similarity: 100, category: 'cognate' },
    { id: 'ml_food_7', language: 'malayalam', module: 'food', script: 'എരിവ്', transliteration: 'Erivu', english: 'Spicy / Hot', tamil: 'காரம்', tamilTransliteration: 'Kaaram', exampleSentence: 'ഇതിന് നല്ല എരിവുണ്ട് (Ithinu nalla erivundu)', similarity: 20, category: 'different' },
    { id: 'ml_food_8', language: 'malayalam', module: 'food', script: 'രുചി', transliteration: 'Ruchi', english: 'Taste', tamil: 'ருசி', tamilTransliteration: 'Ruchi', exampleSentence: 'നല്ല രുചിയുണ്ട് (Nalla ruchiyundu)', similarity: 95, category: 'cognate' },

    // Module 7 — Common Verbs
    { id: 'ml_verb_1', language: 'malayalam', module: 'verbs', script: 'വരിക', transliteration: 'Varika', english: 'Come', tamil: 'வா', tamilTransliteration: 'Vaa', exampleSentence: 'ഇവിടെ വരിക (Ivide varika)', similarity: 80, category: 'cognate' },
    { id: 'ml_verb_2', language: 'malayalam', module: 'verbs', script: 'പോകുക', transliteration: 'Pokuka', english: 'Go', tamil: 'போ', tamilTransliteration: 'Po', exampleSentence: 'നമുക്ക് പോകാം (Namukku pokaam)', similarity: 80, category: 'cognate' },
    { id: 'ml_verb_3', language: 'malayalam', module: 'verbs', script: 'കഴിക്കുക', transliteration: 'Kazhikkuka', english: 'Eat', tamil: 'சாப்பிடு', tamilTransliteration: 'Saappidu', exampleSentence: 'ഭക്ഷണം കഴിക്കുക (Bhakshanam kazhikkuka)', similarity: 20, category: 'different' },
    { id: 'ml_verb_4', language: 'malayalam', module: 'verbs', script: 'കുടിക്കുക', transliteration: 'Kudikkuka', english: 'Drink', tamil: 'குடி', tamilTransliteration: 'Kudi', exampleSentence: 'വെള്ളം കുടിക്കുക (Vellam kudikkuka)', similarity: 85, category: 'cognate' },
    { id: 'ml_verb_5', language: 'malayalam', module: 'verbs', script: 'ഉറങ്ങുക', transliteration: 'Uranguka', english: 'Sleep', tamil: 'உறங்கு', tamilTransliteration: 'Urangu', exampleSentence: 'നന്നായി ഉറങ്ങുക (Nannaayi uranguka)', similarity: 85, category: 'cognate' },
    { id: 'ml_verb_6', language: 'malayalam', module: 'verbs', script: 'പറയുക', transliteration: 'Parayuka', english: 'Say / Tell', tamil: 'சொல்', tamilTransliteration: 'Sol', exampleSentence: 'സത്യം പറയുക (Sathyam parayuka)', similarity: 20, category: 'different' },
    { id: 'ml_verb_7', language: 'malayalam', module: 'verbs', script: 'കാണുക', transliteration: 'Kaanuka', english: 'See', tamil: 'பார்', tamilTransliteration: 'Paar', exampleSentence: 'സിനിമ കാണുക (Cinema kaanuka)', similarity: 20, category: 'different' },
    { id: 'ml_verb_8', language: 'malayalam', module: 'verbs', script: 'കേൾക്കുക', transliteration: 'Kelkkuka', english: 'Hear / Listen', tamil: 'கேள்', tamilTransliteration: 'Kel', exampleSentence: 'പാട്ട് കേൾക്കുക (Paattu kelkkuka)', similarity: 75, category: 'cognate' },

    // Module 8 — Nature & Places
    { id: 'ml_nat_1', language: 'malayalam', module: 'nature', script: 'മഴ', transliteration: 'Mazha', english: 'Rain', tamil: 'மழை', tamilTransliteration: 'Mazhai', exampleSentence: 'ഇന്ന് നല്ല മഴയുണ്ട് (Innu nalla mazhayundu)', similarity: 95, category: 'cognate' },
    { id: 'ml_nat_2', language: 'malayalam', module: 'nature', script: 'കടൽ', transliteration: 'Kadal', english: 'Sea', tamil: 'கடல்', tamilTransliteration: 'Kadal', exampleSentence: 'കടൽ കാണാൻ ഭംഗിയുണ്ട് (Kadal kaanaan bhangiyundu)', similarity: 100, category: 'cognate' },
    { id: 'ml_nat_3', language: 'malayalam', module: 'nature', script: 'മല', transliteration: 'Mala', english: 'Mountain', tamil: 'மலை', tamilTransliteration: 'Malai', exampleSentence: 'വലിയ മലകൾ (Valiya malakal)', similarity: 95, category: 'cognate' },
    { id: 'ml_nat_4', language: 'malayalam', module: 'nature', script: 'കാട്', transliteration: 'Kaadu', english: 'Forest', tamil: 'காடு', tamilTransliteration: 'Kaadu', exampleSentence: 'കാട്ടിൽ മൃഗങ്ങളുണ്ട് (Kaattil mrugangalundu)', similarity: 100, category: 'cognate' },
    { id: 'ml_nat_5', language: 'malayalam', module: 'nature', script: 'സൂര്യൻ', transliteration: 'Sooryan', english: 'Sun', tamil: 'சூரியன்', tamilTransliteration: 'Sooriyan', exampleSentence: 'സൂര്യൻ ഉദിച്ചു (Sooryan udichu)', similarity: 95, category: 'cognate' },
    { id: 'ml_nat_6', language: 'malayalam', module: 'nature', script: 'ആകാശം', transliteration: 'Aakaasham', english: 'Sky', tamil: 'வானம்', tamilTransliteration: 'Vaanam', exampleSentence: 'ആകാശം നീലയാണ് (Aakaasham neelayaanu)', similarity: 25, category: 'different' },
    { id: 'ml_nat_7', language: 'malayalam', module: 'nature', script: 'മരം', transliteration: 'Maram', english: 'Tree', tamil: 'மரம்', tamilTransliteration: 'Maram', exampleSentence: 'വലിയ മരം (Valiya maram)', similarity: 100, category: 'cognate' },
    { id: 'ml_nat_8', language: 'malayalam', module: 'nature', script: 'പൂവ്', transliteration: 'Poovu', english: 'Flower', tamil: 'பூ', tamilTransliteration: 'Poo', exampleSentence: 'ഭംഗിയുള്ള പൂവ് (Bhangiyulla poovu)', similarity: 95, category: 'cognate' },

    // ============================================================
    // KANNADA
    // ============================================================

    // Module 1 — Script & Sounds (learn to read first)
    { id: 'kn_script_1', language: 'kannada', module: 'script', script: 'ಅ', transliteration: 'a', english: "Vowel 'a' (as in 'amma')", tamil: 'அ', tamilTransliteration: 'a', exampleSentence: 'ಅಮ್ಮ (Amma) — Mother', similarity: 90, category: 'cognate' },
    { id: 'kn_script_2', language: 'kannada', module: 'script', script: 'ಆ', transliteration: 'aa', english: "Vowel 'aa' (long a)", tamil: 'ஆ', tamilTransliteration: 'aa', exampleSentence: 'ಆನೆ (Aane) — Elephant', similarity: 90, category: 'cognate' },
    { id: 'kn_script_3', language: 'kannada', module: 'script', script: 'ಇ', transliteration: 'i', english: "Vowel 'i'", tamil: 'இ', tamilTransliteration: 'i', exampleSentence: 'ಇಲಿ (Ili) — Mouse', similarity: 90, category: 'cognate' },
    { id: 'kn_script_4', language: 'kannada', module: 'script', script: 'ಉ', transliteration: 'u', english: "Vowel 'u'", tamil: 'உ', tamilTransliteration: 'u', exampleSentence: 'ಉಪ್ಪು (Uppu) — Salt', similarity: 90, category: 'cognate' },
    { id: 'kn_script_5', language: 'kannada', module: 'script', script: 'ಎ', transliteration: 'e', english: "Vowel 'e'", tamil: 'எ', tamilTransliteration: 'e', exampleSentence: 'ಎಲೆ (Ele) — Leaf', similarity: 90, category: 'cognate' },
    { id: 'kn_script_6', language: 'kannada', module: 'script', script: 'ಕ', transliteration: 'ka', english: "Consonant 'ka'", tamil: 'க', tamilTransliteration: 'ka', exampleSentence: 'ಕಡಲು (Kadalu) — Sea', similarity: 85, category: 'cognate' },
    { id: 'kn_script_7', language: 'kannada', module: 'script', script: 'ಮ', transliteration: 'ma', english: "Consonant 'ma'", tamil: 'ம', tamilTransliteration: 'ma', exampleSentence: 'ಮರ (Mara) — Tree', similarity: 85, category: 'cognate' },
    { id: 'kn_script_8', language: 'kannada', module: 'script', script: 'ನ', transliteration: 'na', english: "Consonant 'na'", tamil: 'ந', tamilTransliteration: 'na', exampleSentence: 'ನದಿ (Nadi) — River', similarity: 85, category: 'cognate' },
    { id: 'kn_script_9', language: 'kannada', module: 'script', script: 'ಪ', transliteration: 'pa', english: "Consonant 'pa'", tamil: 'ப', tamilTransliteration: 'pa', exampleSentence: 'ಹಸು (Pashu) — Cow', similarity: 85, category: 'cognate' },
    { id: 'kn_script_10', language: 'kannada', module: 'script', script: 'ತ', transliteration: 'ta', english: "Consonant 'ta'", tamil: 'த', tamilTransliteration: 'ta', exampleSentence: 'ತಲೆ (Tale) — Head', similarity: 85, category: 'cognate' },

    // Module 2 — Greetings & Courtesy
    { id: 'kn_greet_1', language: 'kannada', module: 'greetings', script: 'ನಮಸ್ಕಾರ', transliteration: 'Namaskaara', english: 'Hello / Greetings', tamil: 'நமஸ்காரம்', tamilTransliteration: 'Namaskaaram', exampleSentence: 'ನಮಸ್ಕಾರ, ಹೇಗಿದ್ದೀರಾ? (Namaskaara, hegiddeera?)', similarity: 90, category: 'cognate' },
    { id: 'kn_greet_2', language: 'kannada', module: 'greetings', script: 'ಹೇಗಿದ್ದೀರಾ', transliteration: 'Hegiddeera', english: 'How are you?', tamil: 'எப்படி இருக்கீங்க', tamilTransliteration: 'Eppadi irukkeenga', exampleSentence: 'ನೀವು ಹೇಗಿದ್ದೀರಾ? (Neevu hegiddeera?)', similarity: 20, category: 'different' },
    { id: 'kn_greet_3', language: 'kannada', module: 'greetings', script: 'ಧನ್ಯವಾದ', transliteration: 'Dhanyavaada', english: 'Thank you', tamil: 'நன்றி', tamilTransliteration: 'Nandri', exampleSentence: 'ತುಂಬಾ ಧನ್ಯವಾದ (Tumba dhanyavaada)', similarity: 30, category: 'different' },
    { id: 'kn_greet_4', language: 'kannada', module: 'greetings', script: 'ಕ್ಷಮಿಸಿ', transliteration: 'Kshamisi', english: 'Sorry / Excuse me', tamil: 'மன்னிக்கவும்', tamilTransliteration: 'Mannikkavum', exampleSentence: 'ಕ್ಷಮಿಸಿ, ನಾನು ತಡವಾದೆ (Kshamisi, naanu tadavaade)', similarity: 25, category: 'different' },
    { id: 'kn_greet_5', language: 'kannada', module: 'greetings', script: 'ದಯವಿಟ್ಟು', transliteration: 'Dayavittu', english: 'Please', tamil: 'தயவுசெய்து', tamilTransliteration: 'Thayavuseidhu', exampleSentence: 'ದಯವಿಟ್ಟು ಕುಳಿತುಕೊಳ್ಳಿ (Dayavittu kulitukolli)', similarity: 50, category: 'similar' },
    { id: 'kn_greet_6', language: 'kannada', module: 'greetings', script: 'ಹೌದು', transliteration: 'Haudu', english: 'Yes', tamil: 'ஆம்', tamilTransliteration: 'Aam', exampleSentence: 'ಹೌದು, ನನಗೆ ಗೊತ್ತು (Haudu, nanage gottu)', similarity: 20, category: 'different' },
    { id: 'kn_greet_7', language: 'kannada', module: 'greetings', script: 'ಇಲ್ಲ', transliteration: 'Illa', english: 'No', tamil: 'இல்லை', tamilTransliteration: 'Illai', exampleSentence: 'ಬೇಡ, ಇಲ್ಲ (Beda, illa)', similarity: 95, category: 'cognate' },
    { id: 'kn_greet_8', language: 'kannada', module: 'greetings', script: 'ಮತ್ತೆ ಸಿಗೋಣ', transliteration: 'Matte sigona', english: 'See you again', tamil: 'மீண்டும் சந்திப்போம்', tamilTransliteration: 'Meendum sandhippom', exampleSentence: 'ನಾಳೆ ಮತ್ತೆ ಸಿಗೋಣ (Naale matte sigona)', similarity: 20, category: 'different' },

    // Module 3 — Pronouns & People
    { id: 'kn_pron_1', language: 'kannada', module: 'pronouns', script: 'ನಾನು', transliteration: 'Naanu', english: 'I', tamil: 'நான்', tamilTransliteration: 'Naan', exampleSentence: 'ನಾನು ಹೋಗುತ್ತೇನೆ (Naanu hoguttene)', similarity: 90, category: 'cognate' },
    { id: 'kn_pron_2', language: 'kannada', module: 'pronouns', script: 'ನೀನು', transliteration: 'Neenu', english: 'You', tamil: 'நீ', tamilTransliteration: 'Nee', exampleSentence: 'ನೀನು ಎಲ್ಲಿ? (Neenu elli?)', similarity: 85, category: 'cognate' },
    { id: 'kn_pron_3', language: 'kannada', module: 'pronouns', script: 'ಅವನು', transliteration: 'Avanu', english: 'He', tamil: 'அவன்', tamilTransliteration: 'Avan', exampleSentence: 'ಅವನು ಬಂದನು (Avanu bandanu)', similarity: 90, category: 'cognate' },
    { id: 'kn_pron_4', language: 'kannada', module: 'pronouns', script: 'ಅವಳು', transliteration: 'Avalu', english: 'She', tamil: 'அவள்', tamilTransliteration: 'Aval', exampleSentence: 'ಅವಳು ಹಾಡುತ್ತಾಳೆ (Avalu haaduttaale)', similarity: 90, category: 'cognate' },
    { id: 'kn_pron_5', language: 'kannada', module: 'pronouns', script: 'ನಾವು', transliteration: 'Naavu', english: 'We', tamil: 'நாம்', tamilTransliteration: 'Naam', exampleSentence: 'ನಾವು ಸ್ನೇಹಿತರು (Naavu snehitaru)', similarity: 80, category: 'cognate' },
    { id: 'kn_pron_6', language: 'kannada', module: 'pronouns', script: 'ಅವರು', transliteration: 'Avaru', english: 'They', tamil: 'அவர்கள்', tamilTransliteration: 'Avargal', exampleSentence: 'ಅವರು ಬರುತ್ತಾರೆ (Avaru baruttaare)', similarity: 80, category: 'cognate' },
    { id: 'kn_pron_7', language: 'kannada', module: 'pronouns', script: 'ಇದು', transliteration: 'Idu', english: 'This', tamil: 'இது', tamilTransliteration: 'Idhu', exampleSentence: 'ಇದು ಏನು? (Idu enu?)', similarity: 90, category: 'cognate' },
    { id: 'kn_pron_8', language: 'kannada', module: 'pronouns', script: 'ಅದು', transliteration: 'Adu', english: 'That', tamil: 'அது', tamilTransliteration: 'Adhu', exampleSentence: 'ಅದು ಚೆನ್ನಾಗಿದೆ (Adu chennaagide)', similarity: 90, category: 'cognate' },

    // Module 4 — Numbers
    { id: 'kn_num_1', language: 'kannada', module: 'numbers', script: 'ಒಂದು', transliteration: 'Ondu', english: 'One (1)', tamil: 'ஒன்று', tamilTransliteration: 'Onru', exampleSentence: 'ಒಂದು ಕಾಫಿ (Ondu kaafi)', similarity: 80, category: 'cognate' },
    { id: 'kn_num_2', language: 'kannada', module: 'numbers', script: 'ಎರಡು', transliteration: 'Eradu', english: 'Two (2)', tamil: 'இரண்டு', tamilTransliteration: 'Irandu', exampleSentence: 'ಎರಡು ಚಹಾ (Eradu chahaa)', similarity: 80, category: 'cognate' },
    { id: 'kn_num_3', language: 'kannada', module: 'numbers', script: 'ಮೂರು', transliteration: 'Mooru', english: 'Three (3)', tamil: 'மூன்று', tamilTransliteration: 'Moonru', exampleSentence: 'ಮೂರು ಜನ (Mooru jana)', similarity: 90, category: 'cognate' },
    { id: 'kn_num_4', language: 'kannada', module: 'numbers', script: 'ನಾಲ್ಕು', transliteration: 'Naalku', english: 'Four (4)', tamil: 'நான்கு', tamilTransliteration: 'Naangu', exampleSentence: 'ನಾಲ್ಕು ದಾರಿ (Naalku daari)', similarity: 85, category: 'cognate' },
    { id: 'kn_num_5', language: 'kannada', module: 'numbers', script: 'ಐದು', transliteration: 'Aidu', english: 'Five (5)', tamil: 'ஐந்து', tamilTransliteration: 'Aindhu', exampleSentence: 'ಐದು ರೂಪಾಯಿ (Aidu roopaayi)', similarity: 80, category: 'cognate' },
    { id: 'kn_num_6', language: 'kannada', module: 'numbers', script: 'ಆರು', transliteration: 'Aaru', english: 'Six (6)', tamil: 'ஆறு', tamilTransliteration: 'Aaru', exampleSentence: 'ಆರು ಗಂಟೆ (Aaru gante)', similarity: 100, category: 'cognate' },
    { id: 'kn_num_7', language: 'kannada', module: 'numbers', script: 'ಏಳು', transliteration: 'Elu', english: 'Seven (7)', tamil: 'ஏழு', tamilTransliteration: 'Ezhu', exampleSentence: 'ಏಳು ದಿನ (Elu dina)', similarity: 90, category: 'cognate' },
    { id: 'kn_num_8', language: 'kannada', module: 'numbers', script: 'ಎಂಟು', transliteration: 'Entu', english: 'Eight (8)', tamil: 'எட்டு', tamilTransliteration: 'Ettu', exampleSentence: 'ಎಂಟು ತಿಂಗಳು (Entu tingalu)', similarity: 80, category: 'cognate' },
    { id: 'kn_num_9', language: 'kannada', module: 'numbers', script: 'ಒಂಬತ್ತು', transliteration: 'Ombattu', english: 'Nine (9)', tamil: 'ஒன்பது', tamilTransliteration: 'Onbadhu', exampleSentence: 'ಒಂಬತ್ತು ಗಂಟೆ (Ombattu gante)', similarity: 80, category: 'cognate' },
    { id: 'kn_num_10', language: 'kannada', module: 'numbers', script: 'ಹತ್ತು', transliteration: 'Hattu', english: 'Ten (10)', tamil: 'பத்து', tamilTransliteration: 'Patthu', exampleSentence: 'ಹತ್ತು ರೂಪಾಯಿ (Hattu roopaayi)', similarity: 60, category: 'similar' },

    // Module 5 — Travel & Directions
    { id: 'kn_travel_1', language: 'kannada', module: 'travel', script: 'ನೀರು', transliteration: 'Neeru', english: 'Water', tamil: 'நீர்', tamilTransliteration: 'Neer', exampleSentence: 'ಸ್ವಲ್ಪ ನೀರು ಕೊಡಿ (Svalpa neeru kodi)', similarity: 85, category: 'cognate' },
    { id: 'kn_travel_2', language: 'kannada', module: 'travel', script: 'ಎಲ್ಲಿ', transliteration: 'Elli', english: 'Where', tamil: 'எங்கே', tamilTransliteration: 'Enge', exampleSentence: 'ಬಸ್ ನಿಲ್ದಾಣ ಎಲ್ಲಿ? (Bus nildaana elli?)', similarity: 40, category: 'different' },
    { id: 'kn_travel_3', language: 'kannada', module: 'travel', script: 'ಎಷ್ಟು', transliteration: 'Eshtu', english: 'How much / many', tamil: 'எத்தனை', tamilTransliteration: 'Ethanai', exampleSentence: 'ಇದು ಎಷ್ಟು ರೂಪಾಯಿ? (Idu eshtu roopaayi?)', similarity: 50, category: 'similar' },
    { id: 'kn_travel_4', language: 'kannada', module: 'travel', script: 'ಬಸ್', transliteration: 'Bas', english: 'Bus', tamil: 'பஸ்', tamilTransliteration: 'Bas', exampleSentence: 'ಮುಂದಿನ ಬಸ್ ಯಾವಾಗ? (Mundina bas yaavaaga?)', similarity: 100, category: 'cognate' },
    { id: 'kn_travel_5', language: 'kannada', module: 'travel', script: 'ರೈಲು', transliteration: 'Railu', english: 'Train', tamil: 'ரயில்', tamilTransliteration: 'Rayil', exampleSentence: 'ರೈಲು ತಡವಾಗಿದೆ (Railu tadavaagide)', similarity: 90, category: 'cognate' },
    { id: 'kn_travel_6', language: 'kannada', module: 'travel', script: 'ಹೋಟೆಲ್', transliteration: 'Hotel', english: 'Hotel / Eatery', tamil: 'ஹோட்டல்', tamilTransliteration: 'Hottal', exampleSentence: 'ಹತ್ತಿರದ ಹೋಟೆಲ್ (Hattirada hotel)', similarity: 100, category: 'cognate' },
    { id: 'kn_travel_7', language: 'kannada', module: 'travel', script: 'ದಾರಿ', transliteration: 'Daari', english: 'Way / Route', tamil: 'வழி', tamilTransliteration: 'Vazhi', exampleSentence: 'ಇದು ಸರಿಯಾದ ದಾರಿಯೇ? (Idu sariyaada daariye?)', similarity: 20, category: 'different' },
    { id: 'kn_travel_8', language: 'kannada', module: 'travel', script: 'ಸಹಾಯ', transliteration: 'Sahaaya', english: 'Help', tamil: 'உதவி', tamilTransliteration: 'Udhavi', exampleSentence: 'ನನಗೆ ಸಹಾಯ ಬೇಕು (Nanage sahaaya beku)', similarity: 30, category: 'different' },
    { id: 'kn_travel_9', language: 'kannada', module: 'travel', script: 'ಎಡ', transliteration: 'Eda', english: 'Left', tamil: 'இடது', tamilTransliteration: 'Idadhu', exampleSentence: 'ಎಡಕ್ಕೆ ತಿರುಗಿ (Edakke tirugi)', similarity: 70, category: 'similar' },
    { id: 'kn_travel_10', language: 'kannada', module: 'travel', script: 'ಬಲ', transliteration: 'Bala', english: 'Right', tamil: 'வலது', tamilTransliteration: 'Valadhu', exampleSentence: 'ಬಲಕ್ಕೆ ಹೋಗಿ (Balakke hogi)', similarity: 70, category: 'similar' },

    // Module 6 — Food & Market
    { id: 'kn_food_1', language: 'kannada', module: 'food', script: 'ಕಾಫಿ', transliteration: 'Kaafi', english: 'Coffee', tamil: 'காப்பி', tamilTransliteration: 'Kaappi', exampleSentence: 'ಒಂದು ಕಾಫಿ ಬೇಕು (Ondu kaafi beku)', similarity: 90, category: 'cognate' },
    { id: 'kn_food_2', language: 'kannada', module: 'food', script: 'ಚಹಾ', transliteration: 'Chahaa', english: 'Tea', tamil: 'தேநீர்', tamilTransliteration: 'Theneer', exampleSentence: 'ಒಂದು ಚಹಾ ಕುಡಿಯೋಣ (Ondu chahaa kudiyona)', similarity: 20, category: 'different' },
    { id: 'kn_food_3', language: 'kannada', module: 'food', script: 'ಅನ್ನ', transliteration: 'Anna', english: 'Cooked rice', tamil: 'அன்னம்', tamilTransliteration: 'Annam', exampleSentence: 'ಅನ್ನ ಮತ್ತು ಸಾರು (Anna mattu saaru)', similarity: 70, category: 'similar' },
    { id: 'kn_food_4', language: 'kannada', module: 'food', script: 'ಮೀನು', transliteration: 'Meenu', english: 'Fish', tamil: 'மீன்', tamilTransliteration: 'Meen', exampleSentence: 'ಮೀನು ಸಾರು ರುಚಿ (Meenu saaru ruchi)', similarity: 90, category: 'cognate' },
    { id: 'kn_food_5', language: 'kannada', module: 'food', script: 'ಹಾಲು', transliteration: 'Haalu', english: 'Milk', tamil: 'பால்', tamilTransliteration: 'Paal', exampleSentence: 'ಒಂದು ಲೋಟ ಹಾಲು (Ondu lota haalu)', similarity: 30, category: 'different' },
    { id: 'kn_food_6', language: 'kannada', module: 'food', script: 'ಹಣ್ಣು', transliteration: 'Hannu', english: 'Fruit', tamil: 'பழம்', tamilTransliteration: 'Pazham', exampleSentence: 'ಹಣ್ಣು ತಿನ್ನು (Hannu tinnu)', similarity: 20, category: 'different' },
    { id: 'kn_food_7', language: 'kannada', module: 'food', script: 'ಖಾರ', transliteration: 'Khaara', english: 'Spicy / Hot', tamil: 'காரம்', tamilTransliteration: 'Kaaram', exampleSentence: 'ಇದು ತುಂಬಾ ಖಾರ (Idu tumba khaara)', similarity: 85, category: 'cognate' },
    { id: 'kn_food_8', language: 'kannada', module: 'food', script: 'ರುಚಿ', transliteration: 'Ruchi', english: 'Taste', tamil: 'ருசி', tamilTransliteration: 'Ruchi', exampleSentence: 'ಒಳ್ಳೆಯ ರುಚಿ ಇದೆ (Olleya ruchi ide)', similarity: 95, category: 'cognate' },

    // Module 7 — Common Verbs
    { id: 'kn_verb_1', language: 'kannada', module: 'verbs', script: 'ಬಾ', transliteration: 'Baa', english: 'Come', tamil: 'வா', tamilTransliteration: 'Vaa', exampleSentence: 'ಇಲ್ಲಿ ಬಾ (Illi baa)', similarity: 80, category: 'cognate' },
    { id: 'kn_verb_2', language: 'kannada', module: 'verbs', script: 'ಹೋಗು', transliteration: 'Hogu', english: 'Go', tamil: 'போ', tamilTransliteration: 'Po', exampleSentence: 'ಮನೆಗೆ ಹೋಗು (Manege hogu)', similarity: 30, category: 'different' },
    { id: 'kn_verb_3', language: 'kannada', module: 'verbs', script: 'ತಿನ್ನು', transliteration: 'Tinnu', english: 'Eat', tamil: 'தின்னு', tamilTransliteration: 'Thinnu', exampleSentence: 'ಊಟ ತಿನ್ನು (Oota tinnu)', similarity: 90, category: 'cognate' },
    { id: 'kn_verb_4', language: 'kannada', module: 'verbs', script: 'ಕುಡಿ', transliteration: 'Kudi', english: 'Drink', tamil: 'குடி', tamilTransliteration: 'Kudi', exampleSentence: 'ನೀರು ಕುಡಿ (Neeru kudi)', similarity: 100, category: 'cognate' },
    { id: 'kn_verb_5', language: 'kannada', module: 'verbs', script: 'ಮಲಗು', transliteration: 'Malagu', english: 'Sleep', tamil: 'படு', tamilTransliteration: 'Padu', exampleSentence: 'ಚೆನ್ನಾಗಿ ಮಲಗು (Chennaagi malagu)', similarity: 20, category: 'different' },
    { id: 'kn_verb_6', language: 'kannada', module: 'verbs', script: 'ಹೇಳು', transliteration: 'Helu', english: 'Say / Tell', tamil: 'சொல்', tamilTransliteration: 'Sol', exampleSentence: 'ಸತ್ಯ ಹೇಳು (Satya helu)', similarity: 20, category: 'different' },
    { id: 'kn_verb_7', language: 'kannada', module: 'verbs', script: 'ನೋಡು', transliteration: 'Nodu', english: 'See / Look', tamil: 'நோக்கு', tamilTransliteration: 'Nokku', exampleSentence: 'ಸಿನಿಮಾ ನೋಡು (Sinimaa nodu)', similarity: 60, category: 'similar' },
    { id: 'kn_verb_8', language: 'kannada', module: 'verbs', script: 'ಕೇಳು', transliteration: 'Kelu', english: 'Hear / Ask', tamil: 'கேள்', tamilTransliteration: 'Kel', exampleSentence: 'ಹಾಡು ಕೇಳು (Haadu kelu)', similarity: 85, category: 'cognate' },

    // Module 8 — Nature & Places
    { id: 'kn_nat_1', language: 'kannada', module: 'nature', script: 'ಮಳೆ', transliteration: 'Male', english: 'Rain', tamil: 'மழை', tamilTransliteration: 'Mazhai', exampleSentence: 'ಇಂದು ಒಳ್ಳೆಯ ಮಳೆ (Indu olleya male)', similarity: 80, category: 'cognate' },
    { id: 'kn_nat_2', language: 'kannada', module: 'nature', script: 'ಸಮುದ್ರ', transliteration: 'Samudra', english: 'Sea', tamil: 'சமுத்திரம்', tamilTransliteration: 'Samuthiram', exampleSentence: 'ಸಮುದ್ರ ನೋಡಲು ಚೆನ್ನಾಗಿದೆ (Samudra nodalu chennaagide)', similarity: 70, category: 'similar' },
    { id: 'kn_nat_3', language: 'kannada', module: 'nature', script: 'ಬೆಟ್ಟ', transliteration: 'Betta', english: 'Mountain / Hill', tamil: 'மலை', tamilTransliteration: 'Malai', exampleSentence: 'ದೊಡ್ಡ ಬೆಟ್ಟ (Dodda betta)', similarity: 20, category: 'different' },
    { id: 'kn_nat_4', language: 'kannada', module: 'nature', script: 'ಕಾಡು', transliteration: 'Kaadu', english: 'Forest', tamil: 'காடு', tamilTransliteration: 'Kaadu', exampleSentence: 'ಕಾಡಿನಲ್ಲಿ ಪ್ರಾಣಿಗಳಿವೆ (Kaadinalli praanigalive)', similarity: 100, category: 'cognate' },
    { id: 'kn_nat_5', language: 'kannada', module: 'nature', script: 'ಸೂರ್ಯ', transliteration: 'Soorya', english: 'Sun', tamil: 'சூரியன்', tamilTransliteration: 'Sooriyan', exampleSentence: 'ಸೂರ್ಯ ಉದಯಿಸಿದ (Soorya udayisida)', similarity: 90, category: 'cognate' },
    { id: 'kn_nat_6', language: 'kannada', module: 'nature', script: 'ಆಕಾಶ', transliteration: 'Aakaasha', english: 'Sky', tamil: 'ஆகாயம்', tamilTransliteration: 'Aagaayam', exampleSentence: 'ಆಕಾಶ ನೀಲಿ ಬಣ್ಣ (Aakaasha neeli banna)', similarity: 75, category: 'similar' },
    { id: 'kn_nat_7', language: 'kannada', module: 'nature', script: 'ಮರ', transliteration: 'Mara', english: 'Tree', tamil: 'மரம்', tamilTransliteration: 'Maram', exampleSentence: 'ದೊಡ್ಡ ಮರ (Dodda mara)', similarity: 90, category: 'cognate' },
    { id: 'kn_nat_8', language: 'kannada', module: 'nature', script: 'ಹೂವು', transliteration: 'Hoovu', english: 'Flower', tamil: 'பூ', tamilTransliteration: 'Poo', exampleSentence: 'ಸುಂದರವಾದ ಹೂವು (Sundaravaada hoovu)', similarity: 40, category: 'different' },
];

// ─── Helpers ──────────────────────────────────────────────
export function getVocabByModule(language: TargetLanguage, module: LessonModule): VocabEntry[] {
    return offlineVocabData.filter((w) => w.language === language && w.module === module);
}

export function getVocabByLanguage(language: TargetLanguage): VocabEntry[] {
    return offlineVocabData.filter((w) => w.language === language);
}

export function getCognates(language: TargetLanguage): VocabEntry[] {
    return offlineVocabData.filter(
        (w) => w.language === language && (w.category === 'cognate' || w.category === 'similar')
    );
}
