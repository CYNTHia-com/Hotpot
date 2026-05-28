export type LanguageCode = 'EN' | 'RW' | 'FR' | 'SW';

export interface LanguageState {
  language: LanguageCode;
}

type LanguageListener = (state: LanguageState) => void;

let state: LanguageState = {
  language: 'EN' // Default to English
};

const listeners = new Set<LanguageListener>();

const TRANSLATIONS: Record<string, Record<LanguageCode, string>> = {
  // Tab Bar
  "home": { EN: "Home", RW: "Ahabanza", FR: "Accueil", SW: "Mwanzo" },
  "cart": { EN: "Cart", RW: "Ibyatoranyijwe", FR: "Panier", SW: "Kikapu" },
  "orders": { EN: "Orders", RW: "Imyanzuro", FR: "Commandes", SW: "Maagizo" },

  // Common / Header
  "deliver_to": { EN: "Deliver to", RW: "Kugemura kuri", FR: "Livrer à", SW: "Mizigo kwa" },
  "welcome_title": { EN: "Hot meal, Fast Delivery", RW: "Ibiryo Bishyushye, Kugezwaho Vuba", FR: "Repas Chaud, Livraison Rapide", SW: "Chakula Moto, Uwasilishaji Haraka" },
  "welcome_sub": { EN: "Search your custom location to view local menus", RW: "Shakisha aho uherereye urebereho menu y'ibiryo", FR: "Recherchez votre emplacement pour voir les menus locaux", SW: "Tafuta eneo lako ili kuona menu za ndani" },
  "enter_location": { EN: "Enter your location in Rwanda...", RW: "Andika aho uherereye mu Rwanda...", FR: "Entrez votre emplacement au Rwanda...", SW: "Weka eneo lako nchini Rwanda..." },
  "search_location_map": { EN: "Search Location on Map", RW: "Shakisha Aho Uri ku Hakarita", FR: "Rechercher sur la Carte", SW: "Tafuta Eneo Kwenye Ramani" },
  "select_location": { EN: "Select Location", RW: "Hitamo Aho Uri", FR: "Sélectionner le Lieu", SW: "Chagua Eneo" },
  "loc_confirmed": { EN: "Location Confirmed", RW: "Aho Uri Hemejwe", FR: "Emplacement Confirmé", SW: "Eneo Limethibitishwa" },
  "change_location": { EN: "Change Location", RW: "Guhindura Aho Uri", FR: "Changer d'emplacement", SW: "Badilisha Eneo" },
  "continue_menu": { EN: "Continue to Menu", RW: "Komeza kuri Menu", FR: "Continuer vers le Menu", SW: "Endelea hadi Kwenye Menu" },
  "choose_delivery": { EN: "Choose Delivery Location", RW: "Hitamo Aho Kugemurirwa", FR: "Choisir le Lieu de Livraison", SW: "Chagua Mahali pa Kufikishiwa" },
  "selected_address": { EN: "SELECTED ADDRESS", RW: "AHO UHEREREYE HAHITSWE", FR: "ADRESSE SÉLECTIONNÉE", SW: "ANWANI ILIYOCHAGULIWA" },
  "confirm_location": { EN: "Confirm Location & Deliver Here", RW: "Emeza Aho Uri & Kugezwaho Hano", FR: "Confirmer l'Emplacement et Livrer Ici", SW: "Thibitisha Eneo & Uletewe Hapa" },
  "view_live_maps": { EN: "View on Live Google Maps", RW: "Reba kuri Google Maps", FR: "Voir sur Live Google Maps", SW: "Tazama Kwenye Google Maps" },
  "search_placeholder": { EN: "What would you like to eat today?", RW: "Ushaka kurya iki uyu munsi?", FR: "Que voulez-vous manger aujourd'hui?", SW: "Ungependa kula nini leo?" },
  "search": { EN: "Search", RW: "Shakisha", FR: "Rechercher", SW: "Tafuta" },
  
  // Home Screen
  "categories": { EN: "Categories", RW: "Ibyiciro", FR: "Catégories", SW: "Kategoria" },
  "most_popular": { EN: "Most Popular", RW: "Ibikunzwe Cyane", FR: "Les Plus Populaires", SW: "Maarufu Zaidi" },
  "full_menu": { EN: "Full Menu", RW: "Menu Yuzuye", FR: "Menu Complet", SW: "Menu Kamili" },
  "view_basket": { EN: "View Basket", RW: "Reba Ibyo Watoranyije", FR: "Voir le Panier", SW: "Angalia Kikapu" },
  "see_all": { EN: "See All", RW: "Reba Byose", FR: "Voir Tout", SW: "Tazama Zote" },
  "limited_offer": { EN: "Limited Offer", RW: "Gahunda Iciriritse", FR: "Offre Limitée", SW: "Ofa Maalum" },
  "order_now": { EN: "Order Now", RW: "Tumiza Sasa", FR: "Commander Maintenant", SW: "Agiza Sasa" },
  "what_eat": { EN: "What would you like to eat today?", RW: "Ushaka kurya iki uyu munsi?", FR: "Que voulez-vous manger aujourd'hui?", SW: "Ungependa kula nini leo?" },
  
  // Cart Screen
  "your_cart": { EN: "Your Cart", RW: "Ibyo Watoranyije", FR: "Votre Panier", SW: "Kikapu Chako" },
  "clear_all": { EN: "Clear All", RW: "Gukuramo Byose", FR: "Tout Effacer", SW: "Futa Zote" },
  "cart_empty": { EN: "Your Cart is Empty", RW: "Ntakintu Kirimo", FR: "Votre Panier est Vide", SW: "Kikapu Chako Kiko Wazi" },
  "cart_empty_sub": { EN: "Add delicious meals from the home screen or categories to start your order.", RW: "Ongeramo ibyo kurya biryoshye ubikuye ahabanza ubikure ahabanza.", FR: "Ajoutez de délicieux repas depuis l'écran d'accueil ou les catégories pour commencer votre commande.", SW: "Ongeza chakula kitamu kutoka ukurasa wa mwanzo kuanza kuagiza." },
  "browse_menu": { EN: "Browse Menu", RW: "Reba Ibyokurya Byose", FR: "Parcourir le Menu", SW: "Vinjari Menu" },
  "proceed_payment": { EN: "Proceed to Payment", RW: "Komeza ku Bwishyu", FR: "Procéder au Paiement", SW: "Endelea na Malipo" },
  "bill_summary": { EN: "Bill Summary", RW: "Incamake y'Imyanzuro", FR: "Résumé de la Facture", SW: "Muhtasari wa Malipo" },
  "subtotal": { EN: "Subtotal", RW: "Agaciro k'Ibyatoranyijwe", FR: "Sous-total", SW: "Jumla Ndogo" },
  "delivery_fee": { EN: "Delivery Fee", RW: "Amafaranga yo Kugezwaho", FR: "Frais de Livraison", SW: "Ada ya Uwasilishaji" },
  "taxes": { EN: "Taxes (18% VAT)", RW: "Imisoro (18% VAT)", FR: "Taxes (18% TVA)", SW: "Kodi (18% VAT)" },
  "total_amount": { EN: "Total Amount", RW: "Igiteranyo Cyose", FR: "Montant Total", SW: "Jumla Kuu" },
  "delivery_location": { EN: "Delivery Location", RW: "Aho Kugemura", FR: "Lieu de Livraison", SW: "Mahali pa Uwasilishaji" },
  "est_delivery": { EN: "Estimated delivery in 25 mins", RW: "Bishobora kugezwaho mu minota 25", FR: "Livraison estimée en 25 minutes", SW: "Inakadiriwa kuwasilishwa baada ya dakika 25" },
  "change": { EN: "Change", RW: "Guhindura", FR: "Modifier", SW: "Badilisha" },
  "apply_coupon": { EN: "Apply", RW: "Gukoresha", FR: "Appliquer", SW: "Weka" },
  "applied": { EN: "Applied", RW: "Kwakiriwe", FR: "Appliqué", SW: "Imewekwa" },
  
  // Profile Screen
  "profile": { EN: "Profile", RW: "Umwirondoro", FR: "Profil", SW: "Wasifu" },
  "my_orders": { EN: "My Orders", RW: "Imyanzuro Yanjye", FR: "Mes Commandes", SW: "Agizo Langu" },
  "favorites": { EN: "Favorites", RW: "Ibikundwa", FR: "Favoris", SW: "Vipendwa" },
  "invite_earn": { EN: "Invite & Earn", RW: "Tumira Uhembwe", FR: "Inviter et Gagner", SW: "Alika & Uvune" },
  "help_support": { EN: "Help & Support", RW: "Ubufasha & Gushigikira", FR: "Aide et Support", SW: "Msaada" },
  "settings": { EN: "Settings", RW: "Igenamiterere", FR: "Paramètres", SW: "Mipangilio" },
  "log_out": { EN: "Log Out", RW: "Sohoka", FR: "Se Déconnecter", SW: "Ondoka" },
  "edit_profile": { EN: "Edit Account Details", RW: "Guhindura Umwirondoro", FR: "Modifier le Profil", SW: "Hariri Wasifu" },
  "saved_addresses": { EN: "Saved Addresses", RW: "Ahawe Hatoranyijwe", FR: "Adresses Enregistrées", SW: "Anwani Zilizohifadhiwa" },
  "payment_methods": { EN: "Payment Methods", RW: "Uburyo bw'Ibwishyu", FR: "Modes de Paiement", SW: "Njia za Malipo" },
  "notifications": { EN: "Notifications", RW: "Incamake z'Ubutumwa", FR: "Notifications", SW: "Arifa" },
  "merchant_portal": { EN: "Merchant Portal", RW: "Irembo ry'Ubucuruzi", FR: "Portail Marchand", SW: "Lango la Muuzaji" },
  "points": { EN: "Points", RW: "Amanota", FR: "Points", SW: "Pointi" },
  "standard": { EN: "Standard", RW: "Bisanzwe", FR: "Standard", SW: "Kawaida" },
  "search_all": { EN: "Search All", RW: "Shakisha Byose", FR: "Tout Rechercher", SW: "Tafuta Zote" },
  "search_for_food": { EN: "Search for food...", RW: "Shakisha ibyokurya...", FR: "Rechercher de la nourriture...", SW: "Tafuta chakula..." },
  "add_to_cart": { EN: "Add to Cart", RW: "Ongeramo", FR: "Ajouter au Panier", SW: "Weka Kikapuni" },
  
  // Login / Register Screen
  "welcome_back": { EN: "Welcome Back!", RW: "Murakaza Neza!", FR: "Bon retour!", SW: "Karibu Tena!" },
  "login_adventure": { EN: "Login to continue your adventure", RW: "Injira ukomeze urugendo rwawe", FR: "Connectez-vous pour continuer", SW: "Ingia ili kuendelea na safari yako" },
  "create_account": { EN: "Create Account", RW: "Fungura Umwirondoro", FR: "Créer un Compte", SW: "Fungua Akaunti" },
  "full_name": { EN: "Full Names", RW: "Amazina Yombi", FR: "Noms Complets", SW: "Majina Kamili" },
  "phone_email": { EN: "Phone number or Email", RW: "Nimero ya Telefone cyangwa Imeri", FR: "Numéro de téléphone ou Email", SW: "Nambari ya Simu au Barua Pepe" },
  "password": { EN: "Password", RW: "Ijambo ry'Ibanga", FR: "Mot de passe", SW: "Nywila" },
  "confirm_password": { EN: "Confirm Password", RW: "Wemeze Ijambo ry'Ibanga", FR: "Confirmer le mot de passe", SW: "Thibitisha Nywila" },
  "forgot_password": { EN: "Forgot Password?", RW: "Wibagiwe Ijambo ry'Ibanga?", FR: "Mot de passe oublié?", SW: "Umesahau Nywila?" },
  "login": { EN: "Login", RW: "Injira", FR: "Connexion", SW: "Ingia" },
  "register": { EN: "Register", RW: "Iyandikishe", FR: "S'inscrire", SW: "Jisajili" },
  "no_account": { EN: "Don't have an account?", RW: "Nta konti ufite?", FR: "Vous n'avez pas de compte?", SW: "Je, huna akaunti?" },
  "already_account": { EN: "Already have an account?", RW: "Ufite konti basanzwe?", FR: "Vous avez déjà un compte?", SW: "Tayari una akaunti?" },
  
  // Settings Screen
  "app_pref": { EN: "App Preferences", RW: "Ibyo Wihitiramo", FR: "Préférences de l'App", SW: "Vipendeleo vya Programu" },
  "push_notif": { EN: "Push Notifications", RW: "Incamake z'Ubutumwa", FR: "Notifications Push", SW: "Arifa za Kusukuma" },
  "active_notif_sub": { EN: "Receive alerts for active orders", RW: "Akira inyanzuro ku myanzuro ikorwa", FR: "Recevoir des alertes pour les commandes actives", SW: "Pokea arifa za maagizo yanayoendelea" },
  "marketing_emails": { EN: "Marketing Emails", RW: "Imeri z'Ubucuruzi", FR: "E-mails Marketing", SW: "Barua Pepe za Masoko" },
  "marketing_emails_sub": { EN: "Receive weekly shawarma coupons", RW: "Akira ibipupe bya buri cyumweru", FR: "Recevoir des coupons hebdomadaires", SW: "Pokea kuponi za kila wiki za shawarma" },
  "dark_mode": { EN: "Dark Mode", RW: "Uburyo bw'Umwijima", FR: "Mode Sombre", SW: "Hali ya Giza" },
  "dark_mode_sub": { EN: "Simulate high-contrast visuals", RW: "Erekana uburyo bugaragara neza", FR: "Simuler des visuels à fort contraste", SW: "Iga picha zenye tofauti kubwa" },
  "pref_lang": { EN: "Preferred Language", RW: "Ururimi Ruhitwamo", FR: "Langue Préférée", SW: "Lugha Inayopendekezwa" },
  "security": { EN: "Account & Security", RW: "Umutekano w'Umwirondoro", FR: "Compte et Sécurité", SW: "Akaunti & Usalama" },
  "change_pwd": { EN: "Change Password", RW: "Guhindura Ijambo ry'Ibanga", FR: "Changer le Mot de Passe", SW: "Badilisha Nywila" },
  "two_factor": { EN: "Two-Factor Security", RW: "Umutekano w'Intambwe Ebyiri", FR: "Sécurité Double Facteur", SW: "Usalama wa Hatua Mbili" },
  "legal_info": { EN: "Legal & Info", RW: "Amategeko & Incamake", FR: "Légal et Info", SW: "Sheria na Maelezo" },
  "privacy_policy": { EN: "Privacy Policy", RW: "Amategeko y'Ibanga", FR: "Politique de Confidentialité", SW: "Sera ya Faragha" },
  "terms_of_service": { EN: "Terms of Service", RW: "Amategeko y'Ingenzi", FR: "Conditions d'Utilisation", SW: "Masharti ya Huduma" },
  
  // Orders Screen
  "active_orders": { EN: "Active Orders", RW: "Imyanzuro Igitunganywa", FR: "Commandes Actives", SW: "Maagizo Yanayoendelea" },
  "order_history": { EN: "Order History", RW: "Amateka y'Imyanzuro", FR: "Historique des Commandes", SW: "Historia ya Maagizo" },
  "track_live": { EN: "Track Live Order", RW: "Kurikirana Umwanzuro", FR: "Suivre la Commande en Direct", SW: "Fuatilia Agizo Moja kwa Moja" },
  "reorder": { EN: "Reorder", RW: "Ongera Utumize", FR: "Recommander", SW: "Agiza Tena" },
};

export const languageState = {
  get(): LanguageState {
    return state;
  },
  
  set(lang: LanguageCode) {
    state = { ...state, language: lang };
    listeners.forEach(listener => listener(state));
  },
  
  subscribe(listener: LanguageListener) {
    listeners.add(listener);
    // Trigger initially
    listener(state);
    return () => {
      listeners.delete(listener);
    };
  },
  
  t(key: string, defaultText: string = '', lang?: LanguageCode): string {
    const activeLang = lang || state.language;
    const entry = TRANSLATIONS[key];
    if (entry && entry[activeLang]) {
      return entry[activeLang];
    }
    return defaultText || key;
  }
};
