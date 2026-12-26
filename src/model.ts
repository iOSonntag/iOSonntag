export type Package = {
  // The crate name, such as rattlebell__tls for the package shown as @rattlebell/tls.
  name: string;
  // Whether the registry accepted the proofs of the latest version.
  isProved: boolean;
  // From 0 to 100; null while the registry has not scored the package.
  score: number | null;
  firstPublishedAt: Date;
};

export type ContributionDay = {
  date: Date;
  count: number;
};

export type CardInputs = {
  packages: Package[];
  contributionDays: ContributionDay[];
  contractSource: string;
  bellVersion: string;
  renderedAt: Date;
};
