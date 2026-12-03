/**
 * Runtime feature flags.
 *
 * Read from the container's environment on each request (the pages that use
 * them render dynamically), so switching one off is an environment change and
 * a restart — never a rebuild.
 */

/**
 * Whether the agency is taking applications.
 *
 * `CAREERS_APPLICATIONS_ENABLED=false` closes them: the careers page drops the
 * open roles and the application call to action for a short notice, and the
 * team page stops advertising that we are hiring. Anything else — including an
 * unset variable — leaves applications open.
 */
export function careersApplicationsEnabled(): boolean {
  return process.env.CAREERS_APPLICATIONS_ENABLED !== 'false'
}
