export type Service = {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
};

export type Project = {
  title: string;
  category: string;
  description: string;
  scope: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  placeholder: boolean;
  device: "laptop" | "phone";
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};
