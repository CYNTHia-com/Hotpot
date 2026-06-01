type AuthListener = (state: { isLoggedIn: boolean; hasAccount: boolean; referralCode: string | undefined; user: any }) => void;

let state = {
  isLoggedIn: true, // Default to logged in so they see their profile initially
  hasAccount: false,
  referralCode: undefined as string | undefined,
  user: {
    name: 'Cynthia Ingabire',
    email: 'cynthia@hotpot.com',
    phone: '+250796571258',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80'
  }
};

const listeners = new Set<AuthListener>();

export const authState = {
  get() {
    return state;
  },
  set(update: Partial<typeof state>) {
    state = { ...state, ...update };
    listeners.forEach(listener => listener(state));
  },
  subscribe(listener: AuthListener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }
};
