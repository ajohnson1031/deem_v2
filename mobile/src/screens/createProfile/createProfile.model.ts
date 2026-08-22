export type CreateProfileModelInput = {
  firstName: string;
  lastName: string;
  email: string;
  loading: boolean;
  error?: string | null;
};

export type CreateProfileField = {
  label: string;
  placeholder: string;
  value: string;
  optional?: boolean;
};

export type CreateProfileModel = {
  title: string;
  subtitle: string;
  firstName: CreateProfileField;
  lastName: CreateProfileField;
  email: CreateProfileField;
  actions: {
    continueLabel: string;
    canContinue: boolean;
  };
  state: {
    loading: boolean;
    error?: string | null;
  };
};

// Deliberately loose — this is a UX nicety before submit, not the actual
// validation boundary (the server's zod schema owns that). Good enough to
// avoid an obviously-malformed address making the round trip.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function createCreateProfileModel({
  firstName,
  lastName,
  email,
  loading,
  error,
}: CreateProfileModelInput): CreateProfileModel {
  const trimmedEmail = email.trim();
  const emailValid = trimmedEmail.length === 0 || EMAIL_PATTERN.test(trimmedEmail);

  const canContinue =
    !loading && firstName.trim().length > 0 && lastName.trim().length > 0 && emailValid;

  return {
    title: "What should we call you?",
    subtitle:
      "Just for personalizing the app — this isn't identity verification. You'll do that separately, only when you're ready to withdraw.",
    firstName: { label: "First Name", placeholder: "Aaron", value: firstName },
    lastName: { label: "Last Name", placeholder: "Johnson", value: lastName },
    email: {
      label: "Email (optional)",
      placeholder: "you@email.com",
      value: email,
      optional: true,
    },
    actions: {
      continueLabel: loading ? "Saving…" : "Continue",
      canContinue,
    },
    state: { loading, error },
  };
}
