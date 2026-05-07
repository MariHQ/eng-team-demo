// Stub of the auth gateway client. Documented in docs/runbooks/auth-rotation.md.

export type CertFingerprint = string & { readonly _brand: "fingerprint" };

export const ROTATION_CADENCE_DAYS = 90;

export async function rotateCertificate(_serviceName: string): Promise<CertFingerprint> {
  // Pretend Terraform applies, AWS Secrets Manager updates, traffic drains.
  return "deadbeef0123456789abcdef" as CertFingerprint;
}
