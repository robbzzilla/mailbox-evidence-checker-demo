# Mailbox Migration Evidence Review

Fictional example from Order Reliability Sprint. One mailbox reviewed at the November 11, 2026, 18:00 UTC reporting cutoff. Folder and alias labels are fictional.

## Findings

| Item | Finding | Evidence |
| --- | --- | --- |
| F01 | Matched | The source has 100 items. After two approved exclusions, 98 are expected and 98 appear at the destination. |
| A01 | Exception | The approved destination is M01. The observed alias points to M02. |
| F02 | Review skips | The expected count and destination count are both 98. The migration report records one skip. |
| F03 | Unverified | The source implies 98 items. The destination count is missing. |

[Buy Mailbox Migration Evidence Checker for $39 on Fourthwall](https://order-reliability-sprint-shop.fourthwall.com/products/mailbox-migration-evidence-checker?utm_source=github&utm_medium=sample&utm_campaign=mailbox-evidence-checker). Run it offline with Python 3.11 or later and [normalized JSON](sample-input.json). One purchase covers internal use by one organization.

## Evidence needed for the recheck

1. Confirm the approved destination for A01 and provide the updated alias export after any correction.
2. Record the disposition of the skipped F02 item and check it against the approved exclusions.
3. Provide the destination count for F03 at the agreed reporting cutoff.

The recheck covers these three items. Folder counts show aggregate agreement for the reviewed folders. The migration administrator verifies message integrity and live mail flow.

## Check your export fields

This fictional input comes from the checker's example batch. The two
timestamps use different offsets for the same reporting cutoff.

[View the fictional JSON input](sample-input.json) · [View the checker's JSON output](sample-result.json).

```json
{
  "source_cutoff": "2026-11-11T18:00:00Z",
  "target_cutoff": "2026-11-11T12:00:00-06:00",
  "checks": [
    {
      "mailbox": "M01",
      "kind": "folder",
      "item": "F02",
      "coverage_confirmed": true,
      "source_count": 100,
      "approved_exclusions": 2,
      "target_count": 98,
      "skipped_items": 1
    },
    {
      "mailbox": "M01",
      "kind": "alias",
      "item": "A01",
      "coverage_confirmed": true,
      "expected_target": "M01",
      "observed_target": "M02"
    }
  ]
}
```

The **F02** result is **review skips**. Both counts are 98, and the
migration report still has one skipped item to review. **A01** is an
**exception** because it points to M02 instead of the approved M01.
Use substitute labels for both alias destinations. Use `null` when the
observed destination is missing from the evidence. Use `MISSING_ALIAS`
only when a complete export confirms that the alias is absent.

Use `0` for a folder's `skipped_items` only when the report confirms zero
skips. If the report has no skip count, use `null`. With confirmed coverage
and matching counts at the same cutoff, both a positive skip count and
`null` show **review skips**. Reconcile the recorded skips for a positive
count. For `null`, ask for the missing skip report before sign-off.

Set `coverage_confirmed` to true after checking that both records cover
the same item, count definition, and reporting cutoff. Keep real mailbox
addresses and records out of your first message.

### When Gmail shows fewer conversations than messages

Google exposes separate counts for messages and threads with a Gmail
label. A thread can contain several messages. For a migration into
Gmail, use the message count for the mapped label when the reports
cover the same messages and cutoff. If the only available number is a
thread count, mark coverage unconfirmed and request the message count.
A label total on its own does not establish the migration cutoff.

These are three fictional outcomes for the same expected 98 messages at
a shared cutoff, with zero approved exclusions or reported skips.

| Destination evidence | Checker result |
| --- | --- |
| 90 threads, message count unavailable | Unverified when coverage is marked unconfirmed |
| 98 messages with confirmed coverage | Matched |
| 97 messages with confirmed coverage | Exception |

The checker relies on the coverage flag you provide. Record the count
unit and cutoff in the evidence before marking coverage confirmed.
[Google’s Gmail label field reference](https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.labels#Label).

### When one Gmail message lands in two folders

Check each approved Gmail label against its mapped Exchange Online folder. Gmail can apply multiple labels to a message. Microsoft documents that a message with multiple labels can be copied to multiple folders during this migration.
[Google’s label guide](https://developers.google.com/workspace/gmail/api/guides/labels) · [Microsoft’s source mailbox analysis guide](https://learn.microsoft.com/en-us/exchange/mailbox-migration/source-mailbox-analysis-google-imap#per-folder-result)

In a test with three fictional Gmail messages, one had both labels and the other two each had one label. Each mapped folder was expected to contain two messages. The checker matched both folders at the same reporting cutoff. The four folder entries describe memberships across the two folders. A comparison of those four entries with the count of three unique source messages has unconfirmed coverage and returns **unverified** when flagged that way. If a comparable export confirms that the first mapped folder has one message, the checker reports an **exception** there.

Have your administrator confirm the approved mapping and use the same count definition on both sides. The checker compares counts per mapped folder. For message-level verification, use the administrator’s separately agreed evidence.

### When a mailbox is split between primary and archive

One migration administrator [reported a zero in a filtered archive export](https://zaclohrenz.com/posts/2026/aug12/) because the older messages landed in a separately named folder. Use the full destination folder inventory to map each primary or archive folder to its source date range. Compare matching, nonoverlapping ranges using the same timestamp definition and reporting cutoff.

For example, if the source has 40 older messages and the destination export reports zero without confirming it covers the mapped archive folder, set `coverage_confirmed` to false. The checker reports **unverified**. A complete, comparable export that confirms zero reports an **exception**. [Exchange Online folder statistics](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/get-exomailboxfolderstatistics?view=exchange-ps) can include hidden items, so confirm what each report counts before treating the totals as comparable.

CodeTwo lists archive migration support to and from Microsoft 365 as
restored in version 3.3.1.8, released November 26, 2026. Record the tool
version and which mailbox types the migration job covered before you use
its reports. [CodeTwo version history](https://www.codetwo.com/office-365-migration/version-history) · [CodeTwo reporting overview](https://www.codetwo.com/userguide/office-365-migration/intro.htm).

In a fictional comparison, the source has 80 items in its primary
mailbox and 40 in its archive. The destination reports 90 and 30.
Both combined totals are 120. With confirmed coverage at the same
cutoff, the checker flags both folder counts. If the archive export
has uncertain coverage, the archive result is **unverified**. Use
separate redacted labels for each mapped folder, such as
`Primary-F01` and `Archive-F01`, and retain both reports.

### When an alias is missing from a mailbox export

An alias address can belong to a shared mailbox, a group, a mail contact, or another mail-enabled recipient. Ask the administrator which recipient types the export covers and to confirm the destination at the agreed cutoff. [Microsoft documents address conflicts across recipient types](https://learn.microsoft.com/en-us/troubleshoot/exchange/email-alias/proxy-address-being-used).

For fictional alias A10, the expected destination is mailbox M01. If a mailbox-only export shows no match, use `null` and set `coverage_confirmed` to false. If the administrator confirms that A10 instead belongs to group G07, use `G07` with confirmed coverage and the checker will report an **exception**. Keep conflicting exports **unverified** until the administrator resolves them. Use `MISSING_ALIAS` after the administrator establishes absence across the agreed recipient scope.

### When the migration status field disappears

Microsoft lists `MailboxMoveStatus` among the properties scheduled to
stop appearing in results from `Get-Mailbox -Migration` and
`New-Mailbox -Migration` beginning November 15, 2026. It lists
December 15 for blocking configuration of affected properties through
`New-Mailbox -Migration`. These dates matter when an older script
supplies evidence for migration sign-off.
[Microsoft's migration cmdlet notice](https://learn.microsoft.com/en-us/exchange/get-new-mailbox-migration)

If a fictional mailbox export stops returning that field, leave its
migration status unverified. Ask your administrator for the current
status and cutoff from the authorized migration-user report. Compare
folder counts, migration skips and alias destinations in separate
reports at the same cutoff. The offline checker reads the JSON you
prepare from those reports.
[Microsoft's migration-user statistics reference](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/get-migrationuserstatistics?view=exchange-ps)

## Review an Amazon WorkMail cutover

AWS ends support for Amazon WorkMail on March 31, 2027. Before retiring the source, have your administrator capture folder counts and alias mappings for the users, groups and resources in your migration. Compare the source and destination evidence at an agreed cutoff. [AWS end-of-support notice](https://docs.aws.amazon.com/workmail/latest/adminguide/workmail-end-of-support.html) · [AWS alias inventory reference](https://docs.aws.amazon.com/workmail/latest/APIReference/API_ListAliases.html)

### Check the source export before comparing destination counts

- Check the export job state and confirm that your authorized administrator can open the matching archive in private storage. If access is unverified, record who will check it and when.
- Record the export start and end times. WorkMail exports can span incoming changes, so reconcile arrivals during that interval against the agreed cutoff before comparing counts.
- Exported archives cover messages and calendar items. Plan a separate check for contacts and tasks if they are in scope.

For example, an export can report `COMPLETED` while the administrator who needs it for the migration has yet to confirm access. Record the export as completed and archive readability as unverified. [AWS mailbox export guide](https://docs.aws.amazon.com/workmail/latest/adminguide/mail-export.html) · [AWS export status reference](https://docs.aws.amazon.com/workmail/latest/APIReference/API_DescribeMailboxExportJob.html) · [WorkMail cutover checklist](https://ors-mailbox-evidence-checker.deed.page/workmail-migration-checklist.html)

These findings came from running a separate fictional WorkMail migration example through the packaged checker.

| Item | Finding | Evidence |
| --- | --- | --- |
| A01 | Matched | The alias points to the expected group G01. |
| A02 | Exception | The alias points to mailbox M02. The approved destination is group G01. |
| A03 | Unverified | The destination export covers mailboxes only. Group alias coverage is unconfirmed. |
| A04 | Exception | A complete destination inventory confirms the alias for resource R01 is absent. |
| F01 | Review skips | The destination has all 103 expected items after exclusions. The migration report records one skip to review. |

Use substitute labels and prepare the [normalized JSON input](#check-your-export-fields) from administrator reports. The checker reports folder-count and alias findings. Your migration administrator verifies individual messages, contacts, and live delivery separately. [Buy the $39 checker on Fourthwall](https://order-reliability-sprint-shop.fourthwall.com/products/mailbox-migration-evidence-checker?utm_source=github&utm_medium=sample&utm_campaign=workmail-cutover) · [Review the $39 license and delivery terms](README.md#request-the-offline-checker-for-your-team) · [Request a written purchase](https://robbzzilla.github.io/mailbox-evidence-checker-demo/#order).

### When Google marks the import Completed

Google Workspace's user report summarizes the import for the whole user. A **Completed** status can still have messages or labels that did not import. The detailed log lists issues when one is generated. Google says a detailed log is omitted if every item was imported or skipped, so a missing log alone leaves skip coverage unverified. [Google's email import report guide](https://knowledge.workspace.google.com/admin/migrate/understand-email-data-import-reports)

| Fictional evidence at the agreed cutoff | Checker finding |
| --- | --- |
| The user report shows 98 successful imports. There is no separate count for the mapped destination folder. | **Unverified** |
| The mapped source folder has 100 items, with two approved exclusions. The destination inventory confirms 98 comparable items and the administrator confirms zero relevant skips. | **Matched** |
| The counts still match at 98. The administrator confirms one skipped item that needs a disposition. | **Review skips** |

Use the import report to identify items to recheck. Ask your administrator for comparable counts from the mapped source and destination, plus the disposition of any skips. Use substitute labels and redacted totals if you request the checker.

### Verify the last sync after a WorkMail-to-Zoho move

Zoho lets an administrator sync a mailbox again after its migration is
marked **Completed**, where the feature is available. Before sign-off,
have the administrator record the last sync and capture matching
source and destination folder counts at the agreed cutoff. Save the
folder-level failures or exclusions that affect the comparison.
[Zoho's WorkMail migration guide](https://www.zoho.com/mail/help/adminconsole/amazon-workmail-to-zoho-mail-migration.html)

The fictional source folder below grew from 100 to 103 items between
18:00 and 18:15 UTC. There are no approved exclusions or reported skips
in these examples. The checker produced the three results shown.

| Evidence for F01 | Checker result |
| --- | --- |
| Source has 103 items at 18:15. The available destination report covers 18:00 and has 100. | **Unverified** |
| Both reports cover 18:15 and their folder coverage is confirmed. The destination has 100 of 103. | **Exception** |
| Both reports cover 18:15 with confirmed coverage and 103 items on each side. | **Matched** |

If the later destination report is missing, keep the comparison open
and name the report needed for recheck. The administrator separately
verifies message contents, calendars, contacts and live delivery.

## Use this review for your cutover

[Request the $250 written review](README.md#fixed-price-mailbox-migration-review) for one Google Workspace to Microsoft 365 migration batch of up to five mailboxes. You receive a findings report and one recheck. In your first inquiry, include the cutoff and the reports you have. Keep the records with your administrator until we agree on how to share redacted evidence.

[Request the $39 offline checker](README.md#request-the-offline-checker-for-your-team) if your team will run the checks locally for its own migration. The ZIP includes the runnable Python checker and fictional data so your team can reproduce the results before using its own redacted reports.
