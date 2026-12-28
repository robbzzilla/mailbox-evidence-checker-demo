# When Python turns `+00:60` into a match

A fictional migration export says the source was counted at `12:00:00+00:60` and the destination at `11:00:00Z`. Can we compare the counts?

On the four Python builds below, an ordinary equality check says yes. We need to send the first timestamp back for verification. Its offset has **60 minutes**.

## Reproduce it in the standard library

```python
from datetime import datetime

raw = "2026-12-28T12:00:00+00:60"
try:
    left = datetime.fromisoformat(raw)
except ValueError:
    print("This parser rejects the input.")
else:
    right = datetime.fromisoformat("2026-12-28T11:00:00Z")
    print(left.isoformat(), left == right)
```

On CPython 3.11.15, 3.12.0, 3.14.2 and 3.14.3 this printed `2026-12-28T12:00:00+01:00 True`. Other builds may reject the input.

[CPython 3.14.2 combines the offset fields into seconds](https://github.com/python/cpython/blob/v3.14.2/Modules/_datetimemodule.c#L1046-L1050). Sixty minutes and one hour both contribute 3,600. By the time you inspect `utcoffset()`, the evidence you needed is gone. Saving only the normalized timestamp makes the error hard to investigate later.

## Guard the input before comparing instants

Use a format contract that fits the exporter. This example takes a deliberately small subset of [RFC 3339 §5.6](https://www.rfc-editor.org/rfc/rfc3339#section-5.6). It requires seconds, an uppercase T, and either Z or a numeric offset with a colon. Python checks the calendar date and clock. A leap second or any precision this example cannot represent exactly goes back for review.

```python
import re
from datetime import datetime

STAMP = re.compile(
    r"[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}"
    r"(?:\.[0-9]{1,6}0*)?"
    r"(?:Z|[+-](?:[01][0-9]|2[0-3]):[0-5][0-9])"
)

def parse_export(text):
    if not isinstance(text, str) or not STAMP.fullmatch(text):
        raise ValueError("Check the timestamp against the original export.")
    return datetime.fromisoformat(text)

a = parse_export("2026-12-28T00:15:00.1234560+05:45")
b = parse_export("2026-12-27T18:30:00.123456Z")
assert a == b
```

The two valid times fall on **different dates**. Comparing raw strings would reject a genuine match. Keep the original text for review and compare the two aware datetimes only after validation. Here a trailing zero beyond six digits is harmless. A nonzero seventh digit changes the instant.

Test both sides of that boundary.

```python
for text in (
    "2026-12-28T12:00:00+00:60",
    "2026-12-28T12:00:00.1234561Z",
    "2026-02-29T12:00:00Z",
    "2026-12-28T12:00:00",
):
    try:
        parse_export(text)
    except ValueError:
        continue
    raise AssertionError(text)
```

## For a real export

1. Preserve both source strings. Ask the administrator for corrected evidence when a value fails validation. Adding an hour by hand would guess at the intended time.
2. If the time remains unknown, keep the comparison unverified. In particular, two missing timestamps can satisfy `None == None`.
3. Verify folder mappings, coverage and exclusions separately. Matching time windows alone say nothing about the contents.

The [free CSV helper](prepare_folder_counts.py) accepts a wider set of export formats, including compact offsets and explicit `unknown`. Its [regression tests](tests/test_cutoffs.py) cover both missing and malformed times. Run the following from the repository root with Python 3.11 or later. No packages or account required.

```sh
python -B -m doctest prepare_folder_counts.py
python -B -m unittest discover -s tests
```

[Try a fictional batch in the local browser converter](https://robbzzilla.github.io/mailbox-evidence-checker-demo/#converter) · [Python datetime documentation](https://docs.python.org/3/library/datetime.html#datetime.datetime.fromisoformat)

Published by Robert Hampton, Order Reliability Sprint. Written and tested with OpenAI Codex. All examples are fictional.
