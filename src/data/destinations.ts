const supportEmail = "support@virujhealth.com";

export const destinations = {
  appStore: process.env.NEXT_PUBLIC_APP_STORE_URL || "",
  playStore: process.env.NEXT_PUBLIC_PLAY_STORE_URL || "",
  webApp: "https://app.virujhealth.com",
  provider: "https://erp.virujhealth.com/auth",
  email: supportEmail,
  phone: "+917982958828",
  appAccess:
    `mailto:${supportEmail}?subject=Viruj%20app%20access&body=Hi%20Viruj%2C%0A%0AI%27d%20like%20to%20try%20the%20patient%20app.%20Please%20share%20the%20current%20access%20options.%0A`,
  demo: `mailto:${supportEmail}?subject=Viruj%20provider%20demo&body=Hi%20Viruj%2C%0A%0AI%27d%20like%20a%20demo%20for%20my%20organization.%0AOrganization%3A%20%0ARole%3A%20%0A`,
};
