# rozim

rozim checks NMEA 0183 sentences for checksum mismatches, the two hex digits that must equal the XOR of all bytes between $ and *.

Published 23 Dec 2026, 05:50 IST

Sift corrupted lines out of your GPS logs.

## Why

Serial links drop characters, and two talkers on one wire interleave their output. A damaged latitude field still splits on commas and parses as a number, placing a vessel or vehicle kilometres off. Code that skips verification stores the spike forever.

## Install

```
pip install rozim
```

## Usage

```
rozim track.nmea
cat /dev/ttyUSB0 | rozim --rate -
```

```
from rozim import verify

ok = verify("$GPGLL,4916.45,N,12311.12,W,225444,A*31")
print("intact" if ok else "damaged")
```

Every sentence valid yields 0, bad checksums yield 1, and input holding no sentences at all yields 2.

## Options

FlagPurpose

--requireTreat a missing checksum as a failure

--rateReport the share of damaged lines

--max-rate PPass while damage stays under P percent

--keep FILEWrite only the sound sentences

--talker IDLimit to one source such as GN

## Edge cases it handles

- Encapsulated AIS sentences starting with ! use the same XOR rule.

- Lower-case hex digits are accepted.

- Lines longer than 82 characters are noted as exceeding the standard.

- Binary noise before the start character is discarded.

- A second $ mid-line marks a merged sentence.

- Trailing carriage returns and line feeds are not part of the checksum.

- A checksum of fewer than two hex digits is reported as truncated.

## FAQ

**Is a sentence without * invalid?** Some are permitted to omit it, so it only fails under --require.

Are tag blocks supported? A leading backslash block has its own checksum and is verified too.

Does it decode positions? Field contents are not interpreted.

Why allow a percentage? Long radio recordings nearly always contain a few broken lines.

Which lines does --keep preserve? Those that pass, byte for byte, in their original order. Is timestamp continuity checked too? No, although gaps often appear near damaged sentences.

## Limitations

XOR misses swapped characters and some paired errors, so a passing line can still be wrong. Proprietary binary protocols mixed into the stream are ignored.

Multi-sentence groups such as satellite lists are verified line by line, so a missing member of the group goes unreported. Baud rate mismatches that garble everything will simply look like a file without sentences.

## Example report

```
track.nmea:102 $GPRMC given 4A, computed 62
track.nmea:517 merged sentence
track.nmea:980 $GPGGA truncated before checksum
3 bad of 4200 (0.07%)
```

## Testing

Every single-character mutation of a few real-format sentences must be caught by pytest.

A second group interleaves two talkers mid-line to imitate a shared wire. The rate threshold is tested exactly at its boundary.

## Changelog

- 0.4.0: tag block verification.

- 0.3.0: damage rate threshold.

- 0.2.2: AIS prefix handled.
