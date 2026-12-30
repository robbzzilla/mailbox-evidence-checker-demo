# Mailbox Migration Evidence Checker Demo

Your source folder has 100 messages. You approved two exclusions and the destination has 98 messages. Can you sign off? The migration report shows one skipped item, so first check whether it was one of the two exclusions.

[Compare the first check, recheck and stale report](https://robbzzilla.github.io/mailbox-evidence-checker-demo/#example-report) using fictional data in your browser. No download or mailbox access is needed.

[Compare two saved checker reports](https://robbzzilla.github.io/mailbox-evidence-checker-demo/compare-reports.html) in the free viewer. It flags rows that disappear, changes to expected values and checks that stop matching. Try the fictional example first. Files stay in your browser.

The 28-second walkthrough below shows the four checks included with the offline checker. The free sample ZIP includes the written report and two of those checks as JSON.

[Watch the walkthrough](https://github.com/robbzzilla/mailbox-evidence-checker-demo/releases/tag/demo-v1) | [Read the sample report](sample-review.md) | [Download the fictional sample (ZIP)](https://github.com/robbzzilla/mailbox-evidence-checker-demo/releases/download/demo-v1/Mailbox-Evidence-Checker-Fictional-Sample.zip) | [See fictional checker results (PNG)](https://github.com/robbzzilla/mailbox-evidence-checker-demo/releases/download/demo-v1/Mailbox.Evidence.Checker.Preview.png)


[Convert redacted folder counts](https://robbzzilla.github.io/mailbox-evidence-checker-demo/#converter) or [prepare alias destinations](https://robbzzilla.github.io/mailbox-evidence-checker-demo/#aliases) in your browser for free. Use separate CSV files. The converter creates JSON and tells you when incomplete evidence would leave rows unverified.

[Buy the $39 offline checker on Fourthwall](https://order-reliability-sprint-shop.fourthwall.com/products/mailbox-migration-evidence-checker?utm_source=github&utm_medium=readme&utm_campaign=mailbox-checker) · [See what the checker includes](#request-the-offline-checker-for-your-team) · [Request a $250 written review](#fixed-price-mailbox-migration-review)

Need to assign findings and record client approval? The [$69 Mailbox Migration Sign-Off Kit](https://robbzzilla.github.io/mailbox-evidence-checker-demo/#sign-off-kit) includes the offline checker, an Excel review workbook and an editable Word sign-off report.

| Item | Expected | Observed |
| --- | --- | --- |
| F01 | 98 destination items after two approved exclusions | 98 items |
| A01 | Alias points to M01 | Alias points to M02 |
| F02 | No skipped items | One skipped item |
| F03 | Destination count available | Destination count missing |

A comparison depends on the administrator supplying complete reports taken at the same cutoff. A blank alias destination leaves the mapping unverified. A complete destination export can establish that an alias is absent. Confirm message integrity and live delivery separately.

## Fixed-price mailbox migration review

[Share the fixed-price scope with your approver](MAILBOX-REVIEW.md).

For a Google Workspace to Microsoft 365 cutover, I review one batch of up to five mailboxes for **$250 USD**. The written report flags folder count differences, unresolved migration skips, and incorrect alias destinations. It includes one recheck. Delivery is within two business days after written scope approval and receipt of the complete agreed redacted inputs.

[Check your Gmail setup and print a free checklist](https://robbzzilla.github.io/mailbox-evidence-checker-demo/gmail-pop-check.html). Choose how you read or send mail. No account access is needed.

**Using another address in Gmail?** Google confirmed on December 16, 2026
that third-party **Send as** will keep working, including addresses that
use an external SMTP server. Previously imported mail stays in Gmail.

In January 2027 Google will retire Gmailify and stop Gmail on the web
from fetching new mail through **Check mail from other accounts** (POP).
If you use either feature, ask your administrator how you'll receive new
mail. Provider forwarding is one option. This change alone doesn't require
moving your old messages. [Google's transition timeline](https://support.google.com/mail/answer/17101213?hl=en&stay=)

The written review is AI-assisted. Before you share records, we agree in writing on permitted tools and how to handle redacted evidence.

[Request a written scope](mailto:orderreliabilitysprint@gmail.com?subject=GitHub%20mailbox%20review&body=Hi%20Robert%2C%0D%0A%0D%0AI%27d%20like%20to%20request%20a%20written%20scope%20for%20a%20mailbox%20migration%20evidence%20review.%0D%0A%0D%0ASource%20and%20destination%20email%20providers%3A%0D%0ACutover%20date%20and%20time%20zone%3A%0D%0ANumber%20of%20mailboxes%3A%0D%0AAvailable%20reports%20%28high-level%20only%29%3A%0D%0AWho%20will%20approve%20the%20scope%20and%20payment%3A%0D%0AWhere%20did%20you%20find%20this%20offer%3F%20%28optional%29%3A). You can also email **orderreliabilitysprint@gmail.com** with the subject **GitHub mailbox review**. Include the source and destination providers, your cutover date and time zone, the mailbox count, which reports you have, and who approves the scope and payment. Keep credentials, mailbox addresses, and raw mailbox reports out of the inquiry.

### Records to have ready

- Source and destination message counts for each mapped folder, taken at the same reporting cutoff. A Gmail conversation can contain several messages, so use counts of individual messages on both sides.
- The approved mapping of Gmail labels to destination folders. Keep Outlook categories separate from folder totals.
- The migration report’s skipped-item counts and any approved exclusions.
- Expected and observed alias destinations, using substitute labels.

We agree on the batch, review contact, payment terms, and how to share redacted records before you send them. The administrator runs any live delivery checks.

## Request the offline checker for your team

Use one redacted JSON file to check folder counts, skipped items and alias destinations. The checker runs on your computer with **Python 3.11+**. One **$39 USD** purchase covers internal use by one organization.

**[Try the free browser example](https://robbzzilla.github.io/mailbox-evidence-checker-demo/#example-report)**

**[Buy for $39 on Fourthwall](https://order-reliability-sprint-shop.fourthwall.com/products/mailbox-migration-evidence-checker?utm_source=github&utm_medium=readme&utm_campaign=mailbox-checker)**

Working on a client's migration? [Check client-use terms first](#use-the-checker-on-client-migrations).

1. **Check your export.** [Open the two-check sample input](sample-input.json) and [compare the expected findings](sample-result.json). Use the [export checklist](sample-review.md#check-your-export-fields) to verify you can provide mapped folders and aliases at one cutoff. Use timestamps precise to microseconds or coarser. Mark finer timestamps unknown instead of rounding them.
2. **Get the ZIP.** Fourthwall emails the download link after purchase. The ZIP includes setup instructions, fictional inputs and an expected JSON report. For an invoice or a different delivery method, use the written purchase request below.
3. **Verify the installation.** Extract the ZIP, open a terminal in its folder and run `python mailbox_review.py --input sample.json`. Compare the four findings with the bundled `sample-result.json`. The bundled sample and demo ran successfully on Windows with Python 3.11, 3.12 and 3.14.

No mailbox sign-in is required. Your administrator checks live mail flow. For written findings and one recheck, [request the $250 review](#fixed-price-mailbox-migration-review).

Moving from Amazon WorkMail? [Pair a redacted alias map with a destination list](https://robbzzilla.github.io/mailbox-evidence-checker-demo/workmail-alias-worksheet.html) for free. This browser worksheet keeps coverage unconfirmed and exports destination-only rows separately. [See the tested cutover example](sample-review.md#review-an-amazon-workmail-cutover).

### Which sample am I running?

Keep the free sample and the purchased ZIP in separate folders. Both include a file named `sample-result.json`, but they cover different checks.

| Example | Command from the checker folder | Expected result |
| --- | --- | --- |
| Purchased ZIP | `python mailbox_review.py --input sample.json` | F01 matched, A01 exception, F02 review skips, F03 unverified |
| Built-in demo | `python mailbox_review.py --demo` | `sample_input` holds the example. `sample_result` holds the same four findings. |
| Free sample (copy only `sample-input.json` beside the purchased script) | `python mailbox_review.py --input sample-input.json` | F02 review skips and A01 exception, matching the free sample’s result file |

[Request the $39 internal-use purchase](mailto:orderreliabilitysprint@gmail.com?subject=Mailbox%20checker%20purchase&body=Hi%20Robert%2C%0D%0A%0D%0AI%27d%20like%20to%20purchase%20the%20%2439%20Mailbox%20Evidence%20Checker%20for%20internal%20use%20by%20our%20organization.%0D%0A%0D%0APurchasing%20organization%3A%0D%0APerson%20or%20team%20approving%20payment%3A%0D%0AInvoice%20recipient%20or%20purchasing%20process%20%28optional%29%3A%0D%0ADelivery%20email%20%28if%20different%20from%20this%20address%29%3A%0D%0ARequired%20delivery%20method%20for%20a%20ZIP%20containing%20Python%2C%20if%20any%3A%0D%0AWhere%20did%20you%20find%20this%20offer%3F%20%28optional%29%3A). If you write from your email app, send to **orderreliabilitysprint@gmail.com** with the subject **Mailbox checker purchase**. Include the purchasing organization, who approves payment, and the delivery email if it differs from the reply address. If you have a separate invoice recipient or purchasing process, include that routing. If your IT policy requires a supplier portal or another approved way to receive a ZIP containing Python, name the method in your request. We confirm delivery, use terms, total and payment instructions in that thread. Keep mailbox files and payment details out of the request. For use on client migrations, [request MSP terms](#use-the-checker-on-client-migrations).

Using webmail? [Copy the purchase request template](https://robbzzilla.github.io/mailbox-evidence-checker-demo/#order).

### Prepare folder counts from a spreadsheet

[Download the free converter v3 ZIP](https://github.com/robbzzilla/mailbox-evidence-checker-demo/releases/download/demo-v1/Mailbox-Folder-Count-Converter-v3.zip) with a fictional CSV and two examples. Use v3 for the commands below. It checks time-zone components before parsing. The original ZIP also lacks support for `unknown`.

**Verify the original timestamps.** Earlier converters and the cutoff-precision checker can treat a malformed offset like `+00:60` as `+01:00`. Check hand-written JSON and earlier batches against the exports. Ask for corrected evidence if an offset looks wrong. Use `unknown` in the CSV helper or `null` in JSON until verified. [Reproduce the issue in Python](cutoff-checks.md).

Use the free [CSV preparation script](prepare_folder_counts.py) with Python 3.11 or later. Once your administrator has mapped folders, redacted identifiers, and reviewed coverage, save a UTF-8 CSV with these headers. The following rows are fictional.

```csv
mailbox,item,coverage_confirmed,source_count,approved_exclusions,target_count,skipped_items
M01,F01,true,100,2,98,0
M01,F02,true,100,2,98,1
M01,F03,false,100,2,,
```

If you extracted the ZIP, copy `counts.example.csv` to `counts.csv` for this example. Otherwise, save the script and the sample CSV above as `prepare_folder_counts.py` and `counts.csv` in one folder. Use the actual cutoff and time zone offset for each report. Extra zeros after six fractional digits are fine. If the exact time is unknown or more precise than microseconds, use `unknown` for that cutoff (for example, `--target-cutoff unknown`). This writes JSON `null` and leaves the batch unverified. Never round a cutoff to make two reports match. Choose a new output filename.

```text
python prepare_folder_counts.py counts.csv --source-cutoff 2026-11-11T18:00:00Z --target-cutoff 2026-11-11T12:00:00-06:00 --output counts.json
```

The script prepares folder rows locally. Leave an unknown target count or skip count blank. Enter coverage as `true` only when the administrator has verified it. For aliases, use the [browser converter](https://robbzzilla.github.io/mailbox-evidence-checker-demo/#aliases) or the [JSON sample](sample-input.json). Leave unknown destinations blank. Use `MISSING_ALIAS` only for an absence confirmed in a complete export. To compare the folder batch with the paid checker, run `python mailbox_review.py --input counts.json` from the folder containing both files.

### Verify the delivered file

The approved cutoff-precision release is
`Mailbox Evidence Checker - cutoff precision.zip` (4,315 bytes). Its expected SHA-256 is
`ab757b678f1646f09c907ad167e6e59aa5a173d9b23f1e5cd132434987646563`, verified on the local release archive.
Use this value to check whether your download matches that release.

On Windows, run this from the folder containing your purchased ZIP.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '.\Mailbox Evidence Checker - cutoff precision.zip'
```

Compare the returned hash with the expected value before extracting the ZIP.
If the filename or hash differs, email **orderreliabilitysprint@gmail.com**
with the filename and observed hash so we can confirm the version you received.

For MSP client work, we confirm the permitted use and price in writing before you order.

### Use the checker on client migrations

For one client's Google Workspace to Microsoft 365 cutover, you can
[request the $250 written review](MAILBOX-REVIEW.md#request-a-written-scope).
It covers one batch of up to five mailboxes. We agree in writing who can
share redacted evidence, who accepts the report, and who pays.

For repeat use across client migrations, tell us which team would run the
checker and whether any client needs a copy. We agree on the allowed use
and price in writing before you order.

[Request MSP client-use terms](mailto:orderreliabilitysprint@gmail.com?subject=Mailbox%20checker%20MSP%20licensing&body=Hi%20Robert%2C%0D%0A%0D%0AI%E2%80%99d%20like%20to%20request%20terms%20for%20using%20the%20Mailbox%20Evidence%20Checker%20on%20client%20migrations.%0D%0A%0D%0AMSP%20or%20company%20name%3A%0D%0AExpected%20number%20of%20client%20migrations%3A%0D%0AWhich%20teams%20need%20to%20run%20the%20checker%3A%0D%0AWill%20any%20client%20need%20a%20copy%3F%0D%0ADecision-maker%20or%20purchasing%20role%3A%0D%0A%0D%0AI%E2%80%99ll%20keep%20client%20names%2C%20mailbox%20addresses%2C%20and%20exports%20out%20of%20this%20inquiry.). You can also email **orderreliabilitysprint@gmail.com** with the subject **Mailbox checker MSP licensing**. Include the expected number of migrations, who will run the checker, and whether any client needs a copy. Keep client names and reports out of your first message.

## SharePoint Migration Sign-Off

This companion tool compares an independently prepared file inventory with Microsoft SharePoint Migration Tool item reports from one task. It shows missing records, reported failures, conflicting evidence and documented recoveries in later supplied rounds. The offline HTML file exports a row-linked evidence CSV and a plain-text client summary.

Before buying, confirm you have full `ItemReport` CSVs. The initial and retry reports passed to one review must share the same `Task ID` and the same `Migration job ID`. Review reports with different IDs as separate batches.

[Trace a retry in the interactive field note](https://robbzzilla.github.io/mailbox-evidence-checker-demo/sharepoint-retry.html). See why three success rows cover just two expected files. Switch to a conflicting source ID, inspect the evidence for each file and download the fictional CSVs. The example accepts no uploads.

In the fictional example, the inventory calls for five files. One has a reported success, one succeeds in the supplied retry report, one fails, one has a skipped status that needs review, and one has no report record. One extra report item is outside the expected inventory. The findings refer to the specific report filenames and CSV records.

The reviewer confirms the successful status value for their report and checks the scope before signing off. The tool reviews supplied evidence. Target content and permissions require separate checks. See [Microsoft's item report documentation](https://learn.microsoft.com/en-us/sharepointmigration/using-the-sharepoint-migration-tool-reports#item-report).

[$99 one-team download on Fourthwall](https://order-reliability-sprint-shop.fourthwall.com/products/sharepoint-migration-sign-off?utm_source=github&utm_medium=readme&utm_campaign=sharepoint-migration-sign-off). For a written purchase, [request terms and delivery details by email](mailto:orderreliabilitysprint@gmail.com?subject=SharePoint%20Migration%20Sign-Off%20inquiry). Include your approximate file count and migration tool version. Keep file inventories and tenant data out of the first message.

For teams reviewing both mailboxes and SharePoint, the [$168 Mailbox + SharePoint Migration Sign-Off Bundle](https://order-reliability-sprint-shop.fourthwall.com/products/mailbox-sharepoint-migration-sign-off-bundle?utm_source=github&utm_medium=readme&utm_campaign=mailbox-sharepoint-sign-off) includes the Mailbox Migration Sign-Off Kit and the SharePoint Migration Sign-Off tool. Fourthwall emails both ZIPs after purchase.

The Mailbox kit ZIP includes its license file. The SharePoint ZIP contains `index.html`. The [SharePoint product listing](https://order-reliability-sprint-shop.fourthwall.com/products/sharepoint-migration-sign-off) states the one-team internal-use terms.

## Compare two saved file inventories

Two folders each hold seven files totaling 600,592 bytes. One poster changed without changing size. One label list is missing and a different list has appeared. A smaller text file offsets the extra bytes.

[Try the free restore manifest check](https://robbzzilla.github.io/mailbox-evidence-checker-demo/restore-manifest.html). Choose **Prepare files** to download the fictional inventories or see the two `rclone lsjson` commands. You can also [save the single HTML file](https://raw.githubusercontent.com/robbzzilla/mailbox-evidence-checker-demo/main/docs/restore-manifest.html) and open it offline. The page needs JavaScript. No installation, account, mailbox or storage credentials are required.

For real inventories, use matching roots and filters at one recovery point. Confirm complete coverage before treating a one-sided path as a difference. A size-only match stays open for review. Downloads include file paths, so keep them private. A reported checksum agreement says nothing about permissions or whether the application can open the restored files.

The example omits checksums for one file to illustrate a coverage gap. Tests against two local folders with rclone 1.76.1 on Windows and `--hash` found the same four differences. In that run all four unchanged files had comparable checksums. Run `node --test tests/restore-manifest.test.cjs` from the repository root to test the comparison rules using fictional inputs.
