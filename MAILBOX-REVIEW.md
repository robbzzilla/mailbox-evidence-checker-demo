# Mailbox migration evidence review

For **$250 USD**, I’ll review one Google Workspace to Microsoft 365 migration batch of up to five mailboxes. You get a report and one written recheck. I’ll deliver the report within two business days after you approve the scope in writing and supply all agreed inputs.

[Request a written scope](#request-a-written-scope) · [Read a fictional report](sample-review.md)

**Checking the batch yourself?** The [$39 offline checker on Fourthwall](https://order-reliability-sprint-shop.fourthwall.com/products/mailbox-migration-evidence-checker?utm_source=github&utm_medium=migration-guide&utm_campaign=mailbox-checker) checks folder counts, skips and alias destinations in a prepared JSON batch. It requires Python 3.11 or later. One purchase covers internal use by one organization. Skip this purchase if you already have the Mailbox Migration Sign-Off Kit or the Mailbox & SharePoint Migration Sign-Off Bundle. Both include the checker.

## What you receive

- An evidence table comparing mapped folder counts, reported skips and expected alias destinations.
- A list of differences and evidence gaps. Each finding names the affected redacted record and the next check for your administrator.
- One written recheck of corrected or newly available evidence for the same batch.

I use AI tools to help review the evidence. We agree on permitted tools and evidence handling in writing before you share files. Your administrator owns the migration, any live delivery checks and any changes to mail settings.

## Check whether your batch is ready

Start with the migration window and time zone, the number of mailboxes, and which reports your administrator can export. A comparison needs source and destination counts for the same cutoff, the approved folder map and exclusions, and any available skip and alias records. Use anonymous references in place of mailbox addresses. [See the fictional sample and export fields](sample-review.md#check-your-export-fields).

If the website and mailboxes move together, ask your administrator to
record the last mailbox sync and the live delivery checks separately.
Keep the mailbox snapshots with the agreed cutoff for the historical
count review. [Open the free folder-count converter](https://robbzzilla.github.io/mailbox-evidence-checker-demo/) to prepare
a redacted JSON batch.

If your team is preparing its own approval or hold report, the [Mailbox Migration Sign-Off Kit](https://order-reliability-sprint-shop.fourthwall.com/products/mailbox-migration-sign-off-kit?utm_source=github&utm_medium=migration-guide&utm_campaign=mailbox-signoff-kit) is $69 for one organization and includes an evidence workbook and a Word report template. [See the fictional sign-off example](https://robbzzilla.github.io/mailbox-evidence-checker-demo/#sign-off-kit).

## Request a written scope

[Open a prefilled message in Gmail](https://mail.google.com/mail/?view=cm&fs=1&to=orderreliabilitysprint%40gmail.com&su=GitHub%20mailbox%20review&body=Hi%20Robert%2C%0D%0A%0D%0AI'd%20like%20to%20request%20a%20written%20scope%20for%20a%20mailbox%20migration%20evidence%20review.%0D%0A%0D%0ASource%20and%20destination%20email%20providers%3A%0D%0ACutover%20date%20and%20time%20zone%3A%0D%0ANumber%20of%20mailboxes%3A%0D%0AAvailable%20reports%20(high-level%20only)%3A%0D%0AWho%20will%20approve%20the%20scope%20and%20payment%3A%0D%0AWhere%20did%20you%20find%20this%20offer%3F%20(optional)%3A) or [use your email app](mailto:orderreliabilitysprint@gmail.com?subject=GitHub%20mailbox%20review&body=Hi%20Robert%2C%0D%0A%0D%0AI%27d%20like%20to%20request%20a%20written%20scope%20for%20a%20mailbox%20migration%20evidence%20review.%0D%0A%0D%0ASource%20and%20destination%20email%20providers%3A%0D%0ACutover%20date%20and%20time%20zone%3A%0D%0ANumber%20of%20mailboxes%3A%0D%0AAvailable%20reports%20%28high-level%20only%29%3A%0D%0AWho%20will%20approve%20the%20scope%20and%20payment%3A%0D%0AWhere%20did%20you%20find%20this%20offer%3F%20%28optional%29%3A).

If you write from your own email app, send to **orderreliabilitysprint@gmail.com** with the subject **GitHub mailbox review**. Keep credentials, mailbox addresses and actual report files out of the first message. We will agree on the inputs, reviewer and billing terms before work starts.

Robert Hampton | Order Reliability Sprint

## Provider notes

The $250 review covers Google Workspace to Microsoft 365. The notes below also cover other routes you can check yourself.

### If you use MigrationWiz with Microsoft Graph

For a Google Workspace to Microsoft 365 batch, open MigrationWiz Reports
and export Project Statistics as CSV. The ZIP includes ProjectStats,
ItemErrors and ItemFolders. Keep the reports with your administrator
until we agree how to share the needed redacted rows.
[BitTitan's report guide](https://help.bittitan.com/hc/en-us/articles/57161354232603-MigrationWiz-Reports)

Note the endpoint that ran each mailbox, the export time, and whether
the reports cover primary and archive folders. BitTitan's December 2,
2026 guide describes incomplete archive support for this Graph
migration path. If a required archive has no matching destination
evidence at the agreed cutoff, its coverage stays unverified. Keep any
calendar delivery checks separate from message and alias evidence.
[BitTitan's Graph migration guide](https://help.bittitan.com/hc/en-us/articles/51232462704027-G-Suite-Gmail-API-to-Exchange-Online-using-Graph-API-Microsoft-365-Migration-Guide)

For the $250 review, tell me which of those reports you have and whether
your destination export separates primary and archive counts. Include
report types only in the first message.

If your batch copies calendar items, ask your migration administrator how
invitation delivery was checked on the first pass and any rerun. BitTitan
reports that Graph calendar migrations can resend invitations, including
for past meetings. Folder counts summarize the compared snapshots. Your administrator can
use a separate message trace for the batch window to see which invitations
were sent. [BitTitan's calendar invitation advisory](https://help.bittitan.com/hc/en-us/articles/59552539589659-Suppressing-Calendar-Invites-when-using-the-Graph-API-for-Mailbox-Migrations-with-your-Destination-Tenant)

### If you use a Batelnet mailbox

BTC Bahamas schedules three separate deadlines for `batelnet.bs` in
2026. Outbound mail is scheduled to stop November 30, incoming mail
December 15, and all access December 31. Before those dates, preserve
the records your administrator needs for the move and note the source
counts and cutoff. Keep a record of any new messages received after that
cutoff so the final comparison can account for them. [BTC's transition guide](https://www.btcbahamas.com/business/support/batelnet-email)

If you use the old address for replies or forwarding, have your
administrator check the new address and delivery separately from
the historical message counts. For a Batelnet move, send the source,
destination, cutoff and available report types in your initial inquiry
so we can confirm whether the batch can be reviewed and quote it in
writing. Keep mailbox contents with your administrator.

### If you are moving off MI4P-managed Rackspace email

Marketing Ideas For Printers says its managed Rackspace email service
ends December 31, 2026. Its guide asks customers to complete their
transfer or provider switch before that date. A transfer to your own
Rackspace account keeps the existing mailboxes and requires no migration.
[MI4P's transition guide](https://mi4p.helpjuice.com/e-mail/rackspace-email-changes-%E2%80%93-frequently-asked-questions)

If you are switching to Microsoft 365, Google Workspace or another
provider, your administrator handles the move. For a separate written
review, tell me the destination, when the source counts were captured,
and which counts, skips and alias records your administrator can export.
I'll confirm which evidence can be compared and quote the review in
writing.

### If you use a Cablenet mailbox

Cablenet says its email service ends December 31, 2026. It advises
customers to export items they want to keep and says forwarding ends at
the shutdown. Cablenet will accept backup retrieval requests during its
three-month retention period. Its notice says remaining data will be deleted
after March 31, 2027. [Cablenet’s notice and migration guide](https://cablenet.com.cy/en/discontinuation-of-cablenet-email-account-service/)

Before access ends, have your administrator record what was exported,
which folders it covers and when the counts were taken. Keep forwarding
and destination delivery checks separate from the history comparison.
If you rely on a backup after shutdown, confirm which folders are in the
restored copy before comparing counts. For a written batch review, tell
me which destination and report types you have. I’ll confirm scope and
price before you send any files.

### If you use Microsoft 365 Migration Orchestrator

Have your migration administrator preserve the source folder counts
before each mailbox cuts over. Microsoft says a successful native
cross-tenant mailbox move removes the source mailbox. Record when the
source counts were captured and use that same comparison cutoff when
preparing the destination counts. Keep a timestamped record of any
changes after the source snapshot. [Microsoft's mailbox scope](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-1-overview#exchange-mailbox-scope)

For a mixed-workload batch, provide the Exchange status for the
mailboxes under review and the actual cutover time. Prerequisite
validation, scheduled dates and progress in other workloads don't
establish what arrived in a mailbox. If the source counts were missed,
tell me what evidence remains. I'll confirm what can be checked and
quote any tenant-to-tenant review separately. Keep actual mailbox
addresses, report files and message contents out of the first inquiry.
[Microsoft's batch and user status guide](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-5-running-migration#batch-migration-description-values)

### If you import an MBOX file into Kagi Mail

Save the source message count and cutoff for the exact MBOX file. After
the import, use its label to identify the batch and check Job History
for failures. Count individual messages on both sides. If you retry the
file, compare the latest destination total against the same source and
include each imported message once across the two attempts.
[Kagi's MBOX import guide](https://help.kagi.com/kagi/mail/index.html#uploading-an-export-file)

For example, a fictional 12-message file with nine messages present
and three reported failures has three messages to account for. If two
more messages appear after a retry, 11 are present and one still needs
review. Check any required labels, flags and read status separately.
If you have comparable counts and a failure summary, see the inputs
and $39 one-time license on the [Mailbox Evidence Checker order page](https://robbzzilla.github.io/mailbox-evidence-checker-demo/#order).
