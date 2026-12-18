// Who may open the admin workspace. The address comes from the ADMIN_EMAIL environment variable,
// never from the code: the repository is public (FL2, #16).

export function normalizeEmail(value: string | null | undefined) {
  return (value ?? '').trim().toLowerCase();
}

/** True only when an approved address is set and the email matches it. With none set, nobody is approved. */
export function isApprovedAdminEmail(email: string, approvedAdminEmail: string) {
  const approved = normalizeEmail(approvedAdminEmail);
  return approved !== '' && normalizeEmail(email) === approved;
}
