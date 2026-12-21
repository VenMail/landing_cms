import cloudflare from "./cloudflare-email-hosting-vs-email-routing.mjs";
import switchProvider from "./switch-email-provider-keep-same-address.mjs";
import cpanel from "./migrate-cpanel-email-to-new-host.mjs";
import workspaceAlternatives from "./google-workspace-alternatives-email-only.mjs";
import sesAlternatives from "./amazon-ses-alternatives.mjs";
import byoSes from "./use-venmail-with-your-amazon-ses-account.mjs";
import mailgunAlternatives from "./free-mailgun-alternatives.mjs";
import deliverability from "./email-deliverability-services.mjs";
import wordpress from "./wordpress-not-sending-email.mjs";
import whiteLabel from "./white-label-email-marketing-platforms.mjs";
import customDomainEmail from "./custom-domain-email-small-business.mjs";
import companyEmailAddress from "./company-email-address-professional.mjs";
import professionalEmailHosting from "./professional-email-hosting-comparison.mjs";
import businessEmailPricing from "./business-email-pricing-guide.mjs";
import emailDomainSendiri from "./email-domain-sendiri-indonesia.mjs";
import googleWorkspaceAI from "./google-workspace-alternatives-ai-email-writing.mjs";
import customDomainSharedInbox from "./custom-domain-email-shared-inbox.mjs";
import professionalEmailESignVideo from "./professional-email-esignature-video-meetings.mjs";
import microsoft365Alternatives from "./microsoft-365-alternatives-shared-inbox-calendar.mjs";
import aiRepliesFollowUpReminders from "./business-email-ai-replies-follow-up-reminders.mjs";
import ownDomainSharedInboxAssignment from "./own-domain-email-shared-inbox-assignment.mjs";
import venmailVsSesZohoCampaigns from "./venmail-vs-amazon-ses-zoho-campaign-sending.mjs";
import fastmailMissiveSpark from "./fastmail-with-missive-spark-google-workspace-alternative.mjs";
import googleTiersMailMerge from "./google-workspace-mail-merge-collaborative-inbox-tiers.mjs";
import bestHostsAiClients from "./best-email-hosts-for-ai-email-clients.mjs";
import fastmailVsWorkspaceSharedInbox from "./fastmail-vs-google-workspace-shared-inbox-campaigns.mjs";
import migrateToVenmail from "./migrate-from-google-zoho-superhuman-missive-to-venmail.mjs";
import { opportunities } from "../opportunities.mjs";
import { buildBeginnerArticle } from "./beginnerArticleBuilder.mjs";
import { expandedProfiles } from "./expandedProfiles.mjs";
import { utilityBodies } from "../utility/index.mjs";

const originalBodies = {
  "cloudflare-email-hosting-vs-email-routing": cloudflare,
  "switch-email-provider-keep-same-address": switchProvider,
  "migrate-cpanel-email-to-new-host": cpanel,
  "google-workspace-alternatives-email-only": workspaceAlternatives,
  "amazon-ses-alternatives": sesAlternatives,
  "use-venmail-with-your-amazon-ses-account": byoSes,
  "free-mailgun-alternatives": mailgunAlternatives,
  "email-deliverability-services": deliverability,
  "wordpress-not-sending-email": wordpress,
  "white-label-email-marketing-platforms": whiteLabel,
  "custom-domain-email-small-business": customDomainEmail,
  "company-email-address-professional": companyEmailAddress,
  "professional-email-hosting-comparison": professionalEmailHosting,
  "business-email-pricing-guide": businessEmailPricing,
  "email-domain-sendiri-indonesia": emailDomainSendiri,
  "google-workspace-alternatives-ai-email-writing": googleWorkspaceAI,
  "custom-domain-email-shared-inbox": customDomainSharedInbox,
  "professional-email-esignature-video-meetings": professionalEmailESignVideo,
  "microsoft-365-alternatives-shared-inbox-calendar": microsoft365Alternatives,
  "business-email-ai-replies-follow-up-reminders": aiRepliesFollowUpReminders,
  "own-domain-email-shared-inbox-assignment": ownDomainSharedInboxAssignment,
  "venmail-vs-amazon-ses-zoho-campaign-sending": venmailVsSesZohoCampaigns,
  "fastmail-with-missive-spark-google-workspace-alternative": fastmailMissiveSpark,
  "google-workspace-mail-merge-collaborative-inbox-tiers": googleTiersMailMerge,
  "best-email-hosts-for-ai-email-clients": bestHostsAiClients,
  "fastmail-vs-google-workspace-shared-inbox-campaigns": fastmailVsWorkspaceSharedInbox,
  "migrate-from-google-zoho-superhuman-missive-to-venmail": migrateToVenmail,
};

const opportunitiesBySlug = new Map(opportunities.map((opportunity) => [opportunity.slug, opportunity]));
const expandedBodies = Object.fromEntries(expandedProfiles.map((profile) => {
  const opportunity = opportunitiesBySlug.get(profile.slug);
  if (!opportunity) throw new Error(`${profile.slug}: profile has no matching opportunity`);
  if (originalBodies[profile.slug]) throw new Error(`${profile.slug}: profile duplicates a hand-written article`);
  return [profile.slug, buildBeginnerArticle(opportunity, profile)];
}));

const registeredBodies = { ...originalBodies, ...expandedBodies, ...utilityBodies };
const missingBodies = opportunities.filter(({ slug }) => !registeredBodies[slug]).map(({ slug }) => slug);
if (missingBodies.length) throw new Error(`Missing article bodies: ${missingBodies.join(", ")}`);

export const articleBodies = Object.freeze(registeredBodies);
