export type SignInModelInput = {
  phone: string;
  code: string;
  loading: boolean;
  error?: string | null;
};

export type SignInField = {
  label: string;
  placeholder: string;
  value: string;
};

export type SignInModel = {
  title: string;
  subtitle: string;
  phone: SignInField;
  code: SignInField;
  footnote: string;
  actions: {
    submitLabel: string;
    canSubmit: boolean;
  };
  state: {
    loading: boolean;
    error?: string | null;
  };
};

export function createSignInModel({ phone, code, loading, error }: SignInModelInput): SignInModel {
  const canSubmit = !loading && phone.trim().length > 0 && code.trim().length > 0;

  return {
    title: "Welcome to Deem",
    subtitle: "Sign in to convert gift card balances into XRP and cash out.",
    phone: { label: "Phone Number", placeholder: "(555) 123-4567", value: phone },
    code: { label: "Verification Code", placeholder: "••••••", value: code },
    footnote: "By continuing, you agree to Deem's Terms and Privacy Policy.",
    actions: {
      submitLabel: loading ? "Signing in…" : "Sign In",
      canSubmit,
    },
    state: { loading, error },
  };
}
