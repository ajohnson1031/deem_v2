export type KycFlowStep =
  "intro" | "personalInfo" | "idPhoto" | "review" | "pending" | "approved" | "rejected";

export type KycFieldKey = "legalName" | "dateOfBirth" | "addressLine" | "ssnLast4";

export type KycField = {
  key: KycFieldKey;
  label: string;
  placeholder: string;
  value: string;
  keyboardType?: "default" | "number-pad";
  maxLength?: number;
};

export type KycReviewRow = {
  label: string;
  value: string;
};

export type KycModelInput = {
  step: KycFlowStep;
  legalName: string;
  dateOfBirth: string;
  addressLine: string;
  ssnLast4: string;
  idFrontCaptured: boolean;
  idBackCaptured: boolean;
  loading: boolean;
  rejectionReason?: string | null;
};

export type KycModel = {
  title: string;
  step: KycFlowStep;
  loading: boolean;

  intro: {
    title: string;
    body: string;
  };
  personalInfo: {
    fields: KycField[];
  };
  idPhoto: {
    body: string;
    frontLabel: string;
    backLabel: string;
    frontCaptured: boolean;
    backCaptured: boolean;
  };
  review: {
    rows: KycReviewRow[];
  };
  pending: {
    title: string;
    body: string;
  };
  approved: {
    title: string;
    body: string;
  };
  rejected: {
    title: string;
    body: string;
    referenceCode: string;
  };

  actions: {
    canContinuePersonalInfo: boolean;
    canContinueIdPhoto: boolean;
  };
};

// Never render a full SSN back — only the last 4 digits are ever collected
// or stored (mirrors BankAccount/GiftCard's last4-only precedent), so this
// just decorates that value for display.
function maskSsn(ssnLast4: string) {
  return ssnLast4.length === 4 ? `•••-••-${ssnLast4}` : "••••";
}

export function createKycModel({
  step,
  legalName,
  dateOfBirth,
  addressLine,
  ssnLast4,
  idFrontCaptured,
  idBackCaptured,
  loading,
  rejectionReason = null,
}: KycModelInput): KycModel {
  const canContinuePersonalInfo =
    legalName.trim().length > 0 &&
    dateOfBirth.trim().length > 0 &&
    addressLine.trim().length > 0 &&
    ssnLast4.length === 4;

  const canContinueIdPhoto = idFrontCaptured && idBackCaptured;

  return {
    title: "Verify Identity",
    step,
    loading,

    intro: {
      title: "Verify your identity",
      body: "Required before you can link a bank account and withdraw. Takes about 2 minutes — you'll need a government ID and some basic info.",
    },
    personalInfo: {
      fields: [
        {
          key: "legalName",
          label: "Legal Name",
          placeholder: "Aaron Johnson",
          value: legalName,
        },
        {
          key: "dateOfBirth",
          label: "Date of Birth",
          placeholder: "MM/DD/YYYY",
          value: dateOfBirth,
        },
        {
          key: "addressLine",
          label: "Home Address",
          placeholder: "123 Main St, City, State",
          value: addressLine,
        },
        {
          key: "ssnLast4",
          label: "Social Security Number (last 4)",
          placeholder: "1234",
          value: ssnLast4,
          keyboardType: "number-pad",
          maxLength: 4,
        },
      ],
    },
    idPhoto: {
      body: "A driver's license, state ID, or passport works. Tap each side to capture.",
      frontLabel: idFrontCaptured ? "Front captured ✓" : "Front of ID",
      backLabel: idBackCaptured ? "Back captured ✓" : "Back of ID",
      frontCaptured: idFrontCaptured,
      backCaptured: idBackCaptured,
    },
    review: {
      rows: [
        { label: "Legal Name", value: legalName },
        { label: "Date of Birth", value: dateOfBirth },
        { label: "Address", value: addressLine },
        { label: "SSN", value: maskSsn(ssnLast4) },
        { label: "ID Photos", value: "Front & Back ✓" },
      ],
    },
    pending: {
      title: "We're reviewing your information",
      body: "This usually takes a few minutes. We'll let you know as soon as it's done — feel free to close the app.",
    },
    approved: {
      title: "You're verified",
      body: "You can now link a bank account and withdraw.",
    },
    rejected: {
      title: "We need more information",
      body: rejectionReason
        ? "The photo of your ID was too blurry to read. Please retake it and resubmit."
        : "Please retake your ID photo and resubmit.",
      referenceCode: rejectionReason ?? "KYC_NEEDS_REVIEW",
    },

    actions: {
      canContinuePersonalInfo,
      canContinueIdPhoto,
    },
  };
}
