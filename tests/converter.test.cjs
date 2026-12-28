// From the repository root, run node --test tests/converter.test.cjs
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

const html = readFileSync(path.join(__dirname, "../docs/index.html"), "utf8");
function converterPage() {
  const fields = new Map();
  function field(selector) {
    if (!fields.has(selector)) {
      const listeners = {};
      fields.set(selector, {
        value: "", files: [], dataset: {}, setAttribute() {},
        addEventListener(name, run) { listeners[name] = run; },
        click() { listeners.click(); },
        requestSubmit() { listeners.submit({ preventDefault() {} }); },
      });
    }
    return fields.get(selector);
  }
  const page = {
    document: { querySelector: field, querySelectorAll: () => [], getElementById: id => field("#" + id) },
    location: { hash: "" },
    window: { addEventListener() {} },
  };
  vm.runInNewContext(html.split("<script>")[1].split("</script>")[0], page);
  return { ...page, field };
}
const { convert, evidenceGap, pairExchange } = converterPage();
const folders = "mailbox,item,coverage_confirmed,source_count,approved_exclusions,target_count,skipped_items";
const aliases = "mailbox,item,coverage_confirmed,expected_target,observed_target";
const when = "2026-11-11T18:00:00Z";
const same = "2026-11-11T12:00:00-06:00";

test("alias absence, unknown evidence and a different observed mailbox stay distinct", () => {
  const rows = ["M01,A01,true,M01,M02", "M01,A02,true,M01,MISSING_ALIAS", "M02,A03,false,M02,"];
  const batch = convert("\uFEFF" + [aliases, ...rows].join("\r\n"), when, same);
  assert.deepEqual(Array.from(batch.checks, c => c.observed_target), ["M02", "MISSING_ALIAS", null]);
  assert.equal(batch.checks[0].kind, "alias");
  assert.equal(batch.checks[0].expected_target, "M01");
  assert.equal(batch.checks[2].coverage_confirmed, false);
  assert.match(evidenceGap(batch), /1 of 3 rows/);
  assert.match(evidenceGap(convert(aliases + "\nM01,A01,true,M01,", when, same)), /every row/);
});

test("reject invalid or ambiguous alias rows", () => {
  for (const row of [
    "M01,A01,true,MISSING_ALIAS,M02", "M01,A01,false,M01,MISSING_ALIAS",
    "M01,A01,maybe,M01,M02", "M01,A01,true,,M02", "M01,A01,true,M01",
    "M01,A01,true,M01,test@example.invalid", "M01,A01,true,M01,M01\nM01,A01,true,M01,M02",
  ]) assert.throws(() => convert(aliases + "\n" + row, when, same));
});

test("pairing keeps zero counts and excludes destination-only codes", () => {
  const header = "FolderPath,ItemsInFolder\n";
  const { csv } = pairExchange("M01", header + "F01,100\nF02,0\nF03,42", header + "F02,0\nF01,98\nF04,5");
  assert.doesNotMatch(csv, /F04/);
  assert.throws(() => convert(csv, when, same), /approved_exclusions/);
  const completed = csv.replaceAll(",,", ",0,");
  const batch = convert(completed, when, same);
  assert.deepEqual(Array.from(batch.checks, c => c.target_count), [98, 0, null]);
  assert.match(evidenceGap(batch), /every row/);
  assert.match(evidenceGap(convert(completed.replaceAll("false", "true"), when, same)), /1 of 3 rows/);
});

test("zero skips and an unknown skip count do not imply missing target evidence", () => {
  const csv = folders + '\nM01,"Archive, Team",true,100,2,98,0\nM01,F02,true,100,2,98,';
  const batch = convert(csv, when, same);
  assert.equal(batch.checks[0].item, "Archive, Team");
  assert.equal(batch.checks[1].skipped_items, null);
  assert.equal(evidenceGap(batch), "");
  assert.throws(() => convert(csv.replace("100,2", "1,2"), when, same), /exceed/);
});

test("missing or different cutoffs take precedence over individual gaps", () => {
  const csv = aliases + "\nM01,A01,true,M01,M01\nM02,A02,false,M02,";
  assert.match(evidenceGap(convert(csv, "", same)), /every row/);
  assert.match(evidenceGap(convert(csv, when.replace("Z", ".000001Z"), same)), /different/);
  assert.throws(() => convert(csv, when.replace("Z", ".0000001Z"), same), /microseconds/);
  assert.match(evidenceGap(convert(csv, when.replace("Z", ".0000000Z"), same)), /1 of 2/);
});

test("examples protect custom cutoffs, selected files and edits to a sample", () => {
  const { field, window } = converterPage();
  const input = field("#csv"), source = field("#source"), target = field("#target");
  let confirmations = 0;
  window.confirm = () => { confirmations++; return false; };
  source.value = "2026-12-01T00:00:00Z";
  field("#example").click();
  assert.equal(source.value, "2026-12-01T00:00:00Z");
  assert.equal(input.value, "");
  source.value = "";
  target.value = same;
  field("#ja-example").click();
  assert.equal(input.value, "");
  target.value = "";
  field("#example").click();
  field("#alias-example").click();
  assert.equal(confirmations, 2);
  const aliases = input.value;
  target.value = "";
  field("#ja-example").click();
  assert.equal(input.value, aliases);
  assert.equal(target.value, "");
  target.value = same;
  field("#file").files = [{}];
  field("#example").click();
  assert.equal(input.value, aliases);
  assert.equal(confirmations, 4);
  window.confirm = () => true;
  field("#example").click();
  assert.notEqual(input.value, aliases);
});

test("the Japanese folder example spans midnight and keeps the unknown count blank", () => {
  const { field } = converterPage();
  field("#ja-example").click();
  const batch = JSON.parse(field("#json").value);
  assert.equal(batch.checks[0].item, "受信トレイ");
  assert.equal(batch.checks[0].skipped_items, 1);
  assert.equal(batch.checks[1].target_count, null);
  assert.equal(batch.target_cutoff, "2026-11-12T03:00:00+09:00");
  assert.match(evidenceGap(batch), /1 of 2 rows/);
  assert.equal(field("#ja-result").hidden, false);
  field("#alias-example").click();
  assert.equal(field("#ja-result").hidden, true);
});
