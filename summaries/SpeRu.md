# SpeRu — Project context archive

> Generated 2026-12-18 from `Projects/SpeRu`. Complete included text files are embedded below.

## Project metadata

- Name: `SpeRu`
- Greek sin: psi
- Era: IV — The Sins of the Finality
- Sin: Psi
- Subtitle: A Rust spell-recognition project combining dictionary lookup, Burkhard–Keller trees, and Linux keyboard events.
- Description: SpeRu loads whitespace-separated .dict and .txt vocabularies, builds a Burkhard–Keller tree, and prints nearby dictionary words when a user completes a word with Space or Enter.
- GitHub repository: https://github.com/IhitplayzYT/SpeRu
- Technology stack: Rust, evdev, BK-tree, Fuzzy Matching, Double Metaphone
- Source directory: `Projects/SpeRu/`
- Included readable files: 14 (79,644 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
SpeRu/
  .gitignore
  Cargo.lock
  Cargo.toml
  dictionary/
  dictionary/en-dict.dict
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/dist.rs
  src/helper.rs
  src/main.rs
  src/read.rs
  src/speru.rs
  src/tree.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 86,166 bytes across files.
- `target/` — pruned directory; 668,087,843 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# SpeRu - Spell Recognition & Runtime Utility

SpeRu is a high-performance spell correction and word prediction system written in Rust. It uses Burkhard-Keller (BK) Trees for efficient approximate string matching, supporting multiple distance metrics for flexible spell correction strategies.

## Why SpeRu?

SpeRu addresses the need for real-time spell correction and word prediction with the following advantages:

- **Efficient Data Structure**: Uses BK-Trees for O(log n) average-case lookup time for spell correction
- **Multiple Distance Metrics**: Supports various string distance algorithms (Levenshtein, Damerau-Levenshtein, Hamming, Q-gram, LCS, DoubleMetaphone)
- **Optimization Mode**: Reduces memory usage by storing word IDs instead of full strings in the tree structure
- **Real-time Keyboard Monitoring**: Captures keyboard input directly via Linux evdev for instant spell checking
- **Flexible Dictionary Loading**: Supports loading multiple custom dictionaries in various formats
- **Phonetic Matching**: Includes DoubleMetaphone algorithm for phonetic-based spell correction

## Features

- **Spell Correction**: Find similar words within a configurable distance threshold
- **Word Prediction**: Suggest words as you type based on keyboard input
- **Multiple Distance Metrics**:
  - Levenshtein distance
  - Damerau-Levenshtein distance (includes transpositions)
  - Hamming distance (for equal-length strings)
  - Q-gram distance (n-gram based)
  - Longest Common Subsequence (LCS)
  - DoubleMetaphone (phonetic matching)
- **Optimization Mode**: Trade startup time for reduced memory footprint
- **Dictionary Learning**: (Planned) Learn from user corrections
- **Process Attachment**: (Planned) Attach to running processes for spell checking

## Dependencies

SpeRu requires the following Rust dependencies:

```toml
once_cell = "1.21.4"  # Lazy static initialization
rand = "0.9"          # Random number generation for word IDs
evdev = "0.13"        # Linux input device handling
rphonetic = "3"       # Phonetic encoding (DoubleMetaphone)
```

### System Requirements

- Linux operating system (evdev is Linux-specific)
- Rust 1.70 or later (edition 2021)
- Access to `/dev/input/event*` devices (may require root privileges)

## Installation

### From Source

1. Clone the repository:
```bash
git clone <repository-url>
cd SpeRu
```

2. Build the project:
```bash
cargo build --release
```

3. The binary will be available at `target/release/SpeRu`

### Development Build

For development builds with debugging symbols:
```bash
cargo build
```

The binary will be at `target/debug/SpeRu`

## Usage

### Basic Usage

Run SpeRu with default settings:
```bash
./target/release/SpeRu
```

This will:
- Load the default dictionary from `dictionary/en-dict.dict`
- Monitor keyboard input from `/dev/input/event4`
- Display spell suggestions when you complete a word (Space/Enter)

### Command-Line Options

```
USAGE: ./SpeRu [OPTIONS] [PID]

DESCRIPTION:
SpeRu provides spell correction, word prediction, dictionary learning,
and process-attached text analysis.

OPTIONS:
-h, --help
    Display this help message and exit.

--debug, -D, --DEBUG
    Enable verbose debug output.

-o, --optimise, -O, --OPTIMISE
    Enable optimisation mode.
    May trade startup cost for improved runtime performance
    by using word IDs instead of storing strings in the tree.

-l, --learn, -L, --LEARN
    Enable learning mode.
    Learned words and corrections may be persisted for future use.

-r, --retain, -R, --RETAIN
    Retains the capitalisation of words in dictionary files provided.

-p=<PID>
    Attach SpeRu to the specified process ID.
    Example: -p=1234

<PID>
    A numeric PID may also be supplied directly without -p.
    Example: SpeRu 4242

-m=<METRIC>, --metric=<METRIC>
    Allows to tweak the Distance function used by the spell corrector.

    <METRIC> can be one of the following distance functions:
        Levenshtein[5]           -> Takes max distance for prune
        DamerauLevenshtein[5]    -> Takes max distance for prune
        Hamming[5]               -> Takes max distance for prune
        Qgram[5,3]               -> Takes max distance for prune and Degree of Qgrams
        Lcs[5]                   -> Takes max distance for prune
        DoubleMetaphone[5,AVG]   -> Takes max distance for prune and the Aggregator metric

    Note: Shortforms can also be used:
        lev, d_lev, ham, qg, lcs, d_meta respectively

-d=<FILE>, -dir=<FILE>, -idir=<FILE>
    Load a dictionary file.
    May be specified multiple times.
    Examples:
        -d=/usr/share/dict/words
        -dir=./custom.dict
        -idir=/opt/dictionaries/medical.dict
```

### Examples

#### Display Help
```bash
./SpeRu --help
```

#### Enable Debug Mode
```bash
./SpeRu --debug
```

#### Load Custom Dictionary
```bash
./SpeRu -d=/path/to/custom.dict
```

#### Load Multiple Dictionaries
```bash
./SpeRu -d=english.dict -d=technical.dict -d=medical.dict
```

#### Use Damerau-Levenshtein with Distance Threshold 2
```bash
./SpeRu --metric=DamerauLevenshtein[2]
```

#### Use Trigram Distance with Threshold 1
```bash
./SpeRu --metric=Qgram[1,3]
```

#### Use DoubleMetaphone with Minimum Aggregator
```bash
./SpeRu --metric=DoubleMetaphone[4,MIN]
```

#### Enable Optimization Mode
```bash
./SpeRu --optimise
```

#### Retain Capitalization
```bash
./SpeRu --retain -d=/path/to/dict
```

#### Optimized Session with Custom Dictionary
```bash
./SpeRu --optimise -d=english.dict
```

## How It Works

### BK-Tree Structure

SpeRu uses Burkhard-Keller Trees for efficient spell correction:

1. **Insertion**: Words are inserted into the tree based on their distance from the root
2. **Search**: When searching for similar words, only branches within the distance threshold are explored
3. **Efficiency**: This pruning strategy makes searches much faster than linear comparison

### Optimization Mode

In optimization mode (`--optimise`):
- Words are assigned random unique IDs
- The BK-Tree stores IDs instead of full strings
- A separate mapping (ID ↔ String) is maintained
- Reduces memory usage for large dictionaries
- Adds slight overhead for ID-to-string conversion during lookup

### Distance Metrics

- **Levenshtein**: Standard edit distance (insertions, deletions, substitutions)
- **Damerau-Levenshtein**: Includes adjacent transpositions
- **Hamming**: Counts differing characters (requires equal-length strings)
- **Q-gram**: Compares n-gram profiles (good for fuzzy matching)
- **LCS**: Based on longest common subsequence
- **DoubleMetaphone**: Phonetic encoding for sound-based matching

### Keyboard Monitoring

SpeRu monitors Linux input devices (`/dev/input/event*`) to capture keystrokes in real-time:
- Detects key press/release events
- Tracks shift key state for capitalization
- Builds words character by character
- Triggers spell check on Space/Enter
- Supports backspace for correction

## Dictionary Format

Dictionary files should be plain text with:
- Words separated by whitespace (spaces or newlines)
- Supported extensions: `.dict`, `.txt`
- Can be single files or directories (recursively scanned)

Example dictionary file:
```
hello world programming rust spell correction
keyboard input monitoring
```

## Project Structure

```
SpeRu/
├── src/
│   ├── main.rs       # Entry point and keyboard event handling
│   ├── speru.rs      # Word ID mapping system
│   ├── tree.rs       # BK-Tree implementations (standard and optimized)
│   ├── dist.rs       # Distance metric implementations
│   ├── helper.rs     # CLI argument parsing and utilities
│   └── read.rs       # Key code to character mapping
├── dictionary/
│   └── en-dict.dict  # Default English dictionary
├── Cargo.toml        # Rust project configuration
└── README.md         # This file
```

## Exit Status

- `0`: Success
- `1`: Invalid arguments or runtime failure

## License

This project is licensed under GPL-3.0-only. See the [LICENSE](LICENSE) file for details.

## Author

Ihit Acharya

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust best practices
- New features include tests
- Documentation is updated accordingly

## Limitations

- Linux-only (due to evdev dependency)
- Requires access to input devices (may need root/sudo)
- Process attachment feature is not yet implemented
- Learning mode is not yet fully implemented

## Future Enhancements
- [ ] Implement learning mode with persistence

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 9,610 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/dist.rs`
- 1: `pub mod Dist{`
- 6: `pub fn damerau_levenshtein(a: &str, b: &str) -> usize {`
- 48: `pub fn Levenshtein(word1:&str,word2:&str) -> usize {`
- 74: `pub fn hamming(a: &str, b: &str) -> usize {`
- 81: `pub fn lcs_length(a: &str, b: &str) -> usize {`
- 104: `pub fn qgram_distance(a: &str, b: &str, q: usize) -> usize {`
- 105: `fn counts(s: &str, q: usize) -> HashMap<String, usize> {`
- 142: `pub fn metaphone_distance(a: &str, b: &str,c:& DMeta) -> usize {`

### `src/helper.rs`
- 2: `pub mod Helper{`
- 5: `pub const D_THRESHOLD:usize = 3;`
- 6: `pub const DBG_STR:&str = "SpeRu - Spell Recognition & Runtime Utility`
- 123: `pub const OK: i32 = 0;`
- 124: `pub const ERR: i32 = 1;`
- 126: `const DEFAULT_DICTIONARY: &str = "dictionary/en-dict.dict";`
- 128: `pub fn Help(){`
- 134: `pub enum Metric {`
- 144: `pub enum DMeta{`
- 153: `pub struct CLI {`
- 163: `impl CLI {`
- 164: `pub fn new(d_vec: Vec<String>,pid: Option<i32>) -> CLI{`
- 177: `pub fn extract_vocab(fpath: &Path,retain:bool) -> Vec<String> {`
- 194: `pub fn Parse_args() -> CLI {`
- 222: `pub enum Metric {`
- 231: `pub enum DMeta{`

### `src/main.rs`
- 3: `mod helper;`
- 4: `mod speru;`
- 5: `mod read;`
- 6: `mod tree;`
- 7: `mod dist;`
- 15: `fn main() -> std::io::Result<()>{`
- 39: `fn run_keyboard_listener<T>(root: T, _pid: Option<i32>) -> std::io::Result<()>`
- 84: `trait GetNStrs {`
- 85: `fn get_n_strs(&self, word: &str) -> Vec<String>;`
- 88: `impl GetNStrs for Tree::BK_Tree {`
- 89: `fn get_n_strs(&self, word: &str) -> Vec<String> {`
- 94: `impl GetNStrs for Tree::O_BK_Tree {`
- 95: `fn get_n_strs(&self, word: &str) -> Vec<String> {`

### `src/read.rs`
- 1: `pub mod Read{`
- 4: `pub fn key_to_char(key: KeyCode, shift: bool) -> Option<char> {`

### `src/speru.rs`
- 2: `pub mod Speru {`
- 9: `pub static Id2Str_Map: Lazy<RwLock<HashMap<usize,String>>> = Lazy::new(|| RwLock::new(HashMap::new()));`
- 10: `pub static Str2Id_Map: Lazy<RwLock<HashMap<String,usize>>> = Lazy::new(|| RwLock::new(HashMap::new()));`
- 12: `pub fn set_word(word: &str) -> bool{`
- 26: `pub fn set_id(word: &str,id:usize) -> bool {`
- 36: `pub fn get_id(word:&str) -> Option<usize>{`
- 40: `pub fn get_str(id: usize) -> Option<String>{`
- 44: `pub fn contains_id(id:usize) -> bool{`
- 47: `pub fn contains_word(word:&str) -> bool{`

### `src/tree.rs`
- 1: `pub mod Tree{`
- 8: `pub struct BK_Tree{`
- 14: `impl BK_Tree {`
- 15: `pub fn new(mtrc: Metric) -> BK_Tree {`
- 27: `pub fn insert(&mut self,word: &str) {`
- 34: `pub fn from_vec(vocab:Vec<String>) -> BK_Tree {`
- 39: `pub fn get_n_strs(&self,word: &str) -> Vec<String> {`
- 50: `pub struct BK_Node{`
- 55: `impl BK_Node {`
- 56: `pub fn new(root: &str) -> BK_Node {`
- 60: `pub fn insert(&mut self,word: &str,d_func: &Box<dyn Fn(&str,&str) -> usize>) {`
- 68: `pub fn get_n_strs(&self,word:&str,dist:usize,ret:&mut Vec<String>,d_func: &Box<dyn Fn(&str,&str) -> usize>){`
- 86: `pub struct O_BK_Tree{`
- 92: `impl O_BK_Tree {`
- 93: `pub fn new(mtrc: Metric) -> O_BK_Tree {`
- 105: `pub fn insert(&mut self,id:usize) {`
- 112: `pub fn from_vec(ids:Vec<usize>) -> O_BK_Tree {`
- 118: `pub fn get_n_ids(&self,word: &str) -> Vec<usize> {`
- 125: `pub fn get_n_strs(&self,word: &str) -> Vec<String> {`
- 138: `pub struct O_BK_Node{`
- 143: `impl O_BK_Node {`
- 144: `pub fn new(root: usize) -> O_BK_Node {`
- 148: `pub fn insert(&mut self,id:usize,d_func: & Box<dyn Fn(&str,&str) -> usize>) {`
- 155: `pub fn get_n_ids(&self,word:&str,dist:usize,ret:&mut Vec<usize>,d_func: & Box<dyn Fn(&str,&str) -> usize>){`
- 169: `pub fn get_n_strs(&self,word:&str,dist:usize,d_func: & Box<dyn Fn(&str,&str) -> usize>) -> Vec<String>{`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 12 bytes; 2 lines; SHA-256 `530521ee7a90f6d9323ab0b106038ba9f87a6b8f89604a147e6f44323c4040bd`.

```text
target
.env
```

### `Cargo.toml`

- 207 bytes; 13 lines; SHA-256 `737d2d16d5dcb6e8c2297f76c729f9057192fd80961c73733ffa53c330ea8a8f`.

```toml
[package]
name = "SpeRu"
description = ""
version = "0.1.0"
edition = "2021"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
once_cell = "1.21.4"
rand = "0.9"
evdev = "0.13"
rphonetic = "3"
```

### `dictionary/en-dict.dict`

- 153 bytes; 28 lines; SHA-256 `59be24e8403844d0df34207d123cf731f02613c52ab77176a28bc68bbe16ba70`.

```dict
cat
rat
bat
zack
hell
dictionary
weapon
less
ape
date
crate
late
power
now
if
else
them
then
hope
sorrow
donkey
monkey
lankey
phone
fone
fon
phrown
frown
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,022 bytes; 674 lines; SHA-256 `3269dd2b59db55d11f078efe8fab0da4aa3c1da8d3f51cbe374cbf7d9783d5d5`.

```text
                    GNU GENERAL PUBLIC LICENSE
                       Version 3, 29 June 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU General Public License is a free, copyleft license for
software and other kinds of works.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
the GNU General Public License is intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.  We, the Free Software Foundation, use the
GNU General Public License for most of our software; it applies also to
any other work released this way by its authors.  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  To protect your rights, we need to prevent others from denying you
these rights or asking you to surrender the rights.  Therefore, you have
certain responsibilities if you distribute copies of the software, or if
you modify it: responsibilities to respect the freedom of others.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must pass on to the recipients the same
freedoms that you received.  You must make sure that they, too, receive
or can get the source code.  And you must show them these terms so they
know their rights.

  Developers that use the GNU GPL protect your rights with two steps:
(1) assert copyright on the software, and (2) offer you this License
giving you legal permission to copy, distribute and/or modify it.

  For the developers' and authors' protection, the GPL clearly explains
that there is no warranty for this free software.  For both users' and
authors' sake, the GPL requires that modified versions be marked as
changed, so that their problems will not be attributed erroneously to
authors of previous versions.

  Some devices are designed to deny users access to install or run
modified versions of the software inside them, although the manufacturer
can do so.  This is fundamentally incompatible with the aim of
protecting users' freedom to change the software.  The systematic
pattern of such abuse occurs in the area of products for individuals to
use, which is precisely where it is most unacceptable.  Therefore, we
have designed this version of the GPL to prohibit the practice for those
products.  If such problems arise substantially in other domains, we
stand ready to extend this provision to those domains in future versions
of the GPL, as needed to protect the freedom of users.

  Finally, every program is threatened constantly by software patents.
States should not allow patents to restrict development and use of
software on general-purpose computers, but in those that do, we wish to
avoid the special danger that patents applied to a free program could
make it effectively proprietary.  To prevent this, the GPL assures that
patents cannot be used to render the program non-free.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  "This License" refers to version 3 of the GNU General Public License.

  "Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  "The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

  To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

  A "covered work" means either the unmodified Program or a work based
on the Program.

  To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

  A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  "Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  "Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

  A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Use with the GNU Affero General Public License.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU Affero General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the special requirements of the GNU Affero General Public License,
section 13, concerning interaction through a network will apply to the
combination as such.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

SpeRu :
    Copyright (C) 2026 Ihit R Acharya

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

    email: ihitexe@gmail.com

  If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

    SpeRu Copyright (C) 2026 Ihit R Acharya
    This program comes with ABSOLUTELY NO WARRANTY; for details type `show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type `show c' for details.

The hypothetical commands `show w' and `show c' should show the appropriate
parts of the General Public License.  Of course, your program's commands
might be different; for a GUI interface, you would use an "about box".

  You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU GPL, see
<https://www.gnu.org/licenses/>.

  The GNU General Public License does not permit incorporating your program
into proprietary programs.  If your program is a subroutine library, you
may consider it more useful to permit linking proprietary applications with
the library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.  But first, please read
<https://www.gnu.org/licenses/why-not-lgpl.html>.
```

### `Makefile`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `README.md`

- 8,535 bytes; 294 lines; SHA-256 `b4c1bf2164c9ca72e862883b0adb6fe1c001875b312c431069663f7864ad7a1d`.

````md
# SpeRu - Spell Recognition & Runtime Utility

SpeRu is a high-performance spell correction and word prediction system written in Rust. It uses Burkhard-Keller (BK) Trees for efficient approximate string matching, supporting multiple distance metrics for flexible spell correction strategies.

## Why SpeRu?

SpeRu addresses the need for real-time spell correction and word prediction with the following advantages:

- **Efficient Data Structure**: Uses BK-Trees for O(log n) average-case lookup time for spell correction
- **Multiple Distance Metrics**: Supports various string distance algorithms (Levenshtein, Damerau-Levenshtein, Hamming, Q-gram, LCS, DoubleMetaphone)
- **Optimization Mode**: Reduces memory usage by storing word IDs instead of full strings in the tree structure
- **Real-time Keyboard Monitoring**: Captures keyboard input directly via Linux evdev for instant spell checking
- **Flexible Dictionary Loading**: Supports loading multiple custom dictionaries in various formats
- **Phonetic Matching**: Includes DoubleMetaphone algorithm for phonetic-based spell correction

## Features

- **Spell Correction**: Find similar words within a configurable distance threshold
- **Word Prediction**: Suggest words as you type based on keyboard input
- **Multiple Distance Metrics**:
  - Levenshtein distance
  - Damerau-Levenshtein distance (includes transpositions)
  - Hamming distance (for equal-length strings)
  - Q-gram distance (n-gram based)
  - Longest Common Subsequence (LCS)
  - DoubleMetaphone (phonetic matching)
- **Optimization Mode**: Trade startup time for reduced memory footprint
- **Dictionary Learning**: (Planned) Learn from user corrections
- **Process Attachment**: (Planned) Attach to running processes for spell checking

## Dependencies

SpeRu requires the following Rust dependencies:

```toml
once_cell = "1.21.4"  # Lazy static initialization
rand = "0.9"          # Random number generation for word IDs
evdev = "0.13"        # Linux input device handling
rphonetic = "3"       # Phonetic encoding (DoubleMetaphone)
```

### System Requirements

- Linux operating system (evdev is Linux-specific)
- Rust 1.70 or later (edition 2021)
- Access to `/dev/input/event*` devices (may require root privileges)

## Installation

### From Source

1. Clone the repository:
```bash
git clone <repository-url>
cd SpeRu
```

2. Build the project:
```bash
cargo build --release
```

3. The binary will be available at `target/release/SpeRu`

### Development Build

For development builds with debugging symbols:
```bash
cargo build
```

The binary will be at `target/debug/SpeRu`

## Usage

### Basic Usage

Run SpeRu with default settings:
```bash
./target/release/SpeRu
```

This will:
- Load the default dictionary from `dictionary/en-dict.dict`
- Monitor keyboard input from `/dev/input/event4`
- Display spell suggestions when you complete a word (Space/Enter)

### Command-Line Options

```
USAGE: ./SpeRu [OPTIONS] [PID]

DESCRIPTION:
SpeRu provides spell correction, word prediction, dictionary learning,
and process-attached text analysis.

OPTIONS:
-h, --help
    Display this help message and exit.

--debug, -D, --DEBUG
    Enable verbose debug output.

-o, --optimise, -O, --OPTIMISE
    Enable optimisation mode.
    May trade startup cost for improved runtime performance
    by using word IDs instead of storing strings in the tree.

-l, --learn, -L, --LEARN
    Enable learning mode.
    Learned words and corrections may be persisted for future use.

-r, --retain, -R, --RETAIN
    Retains the capitalisation of words in dictionary files provided.

-p=<PID>
    Attach SpeRu to the specified process ID.
    Example: -p=1234

<PID>
    A numeric PID may also be supplied directly without -p.
    Example: SpeRu 4242

-m=<METRIC>, --metric=<METRIC>
    Allows to tweak the Distance function used by the spell corrector.

    <METRIC> can be one of the following distance functions:
        Levenshtein[5]           -> Takes max distance for prune
        DamerauLevenshtein[5]    -> Takes max distance for prune
        Hamming[5]               -> Takes max distance for prune
        Qgram[5,3]               -> Takes max distance for prune and Degree of Qgrams
        Lcs[5]                   -> Takes max distance for prune
        DoubleMetaphone[5,AVG]   -> Takes max distance for prune and the Aggregator metric

    Note: Shortforms can also be used:
        lev, d_lev, ham, qg, lcs, d_meta respectively

-d=<FILE>, -dir=<FILE>, -idir=<FILE>
    Load a dictionary file.
    May be specified multiple times.
    Examples:
        -d=/usr/share/dict/words
        -dir=./custom.dict
        -idir=/opt/dictionaries/medical.dict
```

### Examples

#### Display Help
```bash
./SpeRu --help
```

#### Enable Debug Mode
```bash
./SpeRu --debug
```

#### Load Custom Dictionary
```bash
./SpeRu -d=/path/to/custom.dict
```

#### Load Multiple Dictionaries
```bash
./SpeRu -d=english.dict -d=technical.dict -d=medical.dict
```

#### Use Damerau-Levenshtein with Distance Threshold 2
```bash
./SpeRu --metric=DamerauLevenshtein[2]
```

#### Use Trigram Distance with Threshold 1
```bash
./SpeRu --metric=Qgram[1,3]
```

#### Use DoubleMetaphone with Minimum Aggregator
```bash
./SpeRu --metric=DoubleMetaphone[4,MIN]
```

#### Enable Optimization Mode
```bash
./SpeRu --optimise
```

#### Retain Capitalization
```bash
./SpeRu --retain -d=/path/to/dict
```

#### Optimized Session with Custom Dictionary
```bash
./SpeRu --optimise -d=english.dict
```

## How It Works

### BK-Tree Structure

SpeRu uses Burkhard-Keller Trees for efficient spell correction:

1. **Insertion**: Words are inserted into the tree based on their distance from the root
2. **Search**: When searching for similar words, only branches within the distance threshold are explored
3. **Efficiency**: This pruning strategy makes searches much faster than linear comparison

### Optimization Mode

In optimization mode (`--optimise`):
- Words are assigned random unique IDs
- The BK-Tree stores IDs instead of full strings
- A separate mapping (ID ↔ String) is maintained
- Reduces memory usage for large dictionaries
- Adds slight overhead for ID-to-string conversion during lookup

### Distance Metrics

- **Levenshtein**: Standard edit distance (insertions, deletions, substitutions)
- **Damerau-Levenshtein**: Includes adjacent transpositions
- **Hamming**: Counts differing characters (requires equal-length strings)
- **Q-gram**: Compares n-gram profiles (good for fuzzy matching)
- **LCS**: Based on longest common subsequence
- **DoubleMetaphone**: Phonetic encoding for sound-based matching

### Keyboard Monitoring

SpeRu monitors Linux input devices (`/dev/input/event*`) to capture keystrokes in real-time:
- Detects key press/release events
- Tracks shift key state for capitalization
- Builds words character by character
- Triggers spell check on Space/Enter
- Supports backspace for correction

## Dictionary Format

Dictionary files should be plain text with:
- Words separated by whitespace (spaces or newlines)
- Supported extensions: `.dict`, `.txt`
- Can be single files or directories (recursively scanned)

Example dictionary file:
```
hello world programming rust spell correction
keyboard input monitoring
```

## Project Structure

```
SpeRu/
├── src/
│   ├── main.rs       # Entry point and keyboard event handling
│   ├── speru.rs      # Word ID mapping system
│   ├── tree.rs       # BK-Tree implementations (standard and optimized)
│   ├── dist.rs       # Distance metric implementations
│   ├── helper.rs     # CLI argument parsing and utilities
│   └── read.rs       # Key code to character mapping
├── dictionary/
│   └── en-dict.dict  # Default English dictionary
├── Cargo.toml        # Rust project configuration
└── README.md         # This file
```

## Exit Status

- `0`: Success
- `1`: Invalid arguments or runtime failure

## License

This project is licensed under GPL-3.0-only. See the [LICENSE](LICENSE) file for details.

## Author

Ihit Acharya

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust best practices
- New features include tests
- Documentation is updated accordingly

## Limitations

- Linux-only (due to evdev dependency)
- Requires access to input devices (may need root/sudo)
- Process attachment feature is not yet implemented
- Learning mode is not yet fully implemented

## Future Enhancements
- [ ] Implement learning mode with persistence
````

### `src/dist.rs`

- 4,021 bytes; 155 lines; SHA-256 `8e55288d5bbf94e97e64ee19b16243bd66a1f68cdac281c4d1338dbcb249dace`.

```rust
pub mod Dist{
use std::{cmp::{min},collections::HashMap};
use rphonetic::{DoubleMetaphone,Encoder};
use crate::Helper::DMeta;

pub fn damerau_levenshtein(a: &str, b: &str) -> usize {
    let a: Vec<char> = a.chars().collect();
    let b: Vec<char> = b.chars().collect();

    let m = a.len();
    let n = b.len();

    let mut dp = vec![vec![0; n + 1]; m + 1];

    for i in 0..=m {
        dp[i][0] = i;
    }

    for j in 0..=n {
        dp[0][j] = j;
    }

    for i in 1..=m {
        for j in 1..=n {
            let cost = if a[i - 1] == b[j - 1] { 0 } else { 1 };

            dp[i][j] = std::cmp::min(
                std::cmp::min(
                    dp[i - 1][j] + 1,
                    dp[i][j - 1] + 1,
                ),
                dp[i - 1][j - 1] + cost,
            );

            if i > 1
                && j > 1
                && a[i - 1] == b[j - 2]
                && a[i - 2] == b[j - 1]
            {
                dp[i][j] = dp[i][j].min(dp[i - 2][j - 2] + 1);
            }
        }
    }

    dp[m][n]
}

pub fn Levenshtein(word1:&str,word2:&str) -> usize {
        let (l1,l2) = (word1.len(),word2.len());
        let (word1,word2) = (word1.as_bytes(),word2.as_bytes());
        let mut dp = vec![vec![0;l1+1];l2+1];
        for j in 0..=l1 {
            dp[0][j] = j;
        }
        for i in 0..=l2{
            dp[i][0] = i;
        }
        for i in 1..=l2{
            for j in 1..=l1{
                dp[i][j] = if word1[j-1] == word2[i-1] {dp[i-1][j-1]} 
                else {min(
                    min(
                        dp[i-1][j] + 1,
                        dp[i][j-1] + 1 
                        ),
                    dp[i-1][j-1] + 1
                          )
                };
            }
        }
        dp[l2][l1]
}

pub fn hamming(a: &str, b: &str) -> usize {
    if a.chars().count() != b.chars().count() {
        return usize::MAX;
    }
    a.chars().zip(b.chars()).filter(|(x, y)| x != y).count()
}

pub fn lcs_length(a: &str, b: &str) -> usize {
    let a: Vec<char> = a.chars().collect();
    let b: Vec<char> = b.chars().collect();

    let m = a.len();
    let n = b.len();

    let mut dp = vec![vec![0; n + 1]; m + 1];

    for i in 1..=m {
        for j in 1..=n {
            if a[i - 1] == b[j - 1] {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = dp[i - 1][j].max(dp[i][j - 1]);
            }
        }
    }

    dp[m][n]
}


pub fn qgram_distance(a: &str, b: &str, q: usize) -> usize {
    fn counts(s: &str, q: usize) -> HashMap<String, usize> {
        let chars: Vec<char> = s.chars().collect();
        let mut map = HashMap::new();

        if chars.len() < q {
            return map;
        }

        for i in 0..=chars.len() - q {
            let gram: String = chars[i..i + q].iter().collect();
            *map.entry(gram).or_insert(0) += 1;
        }

        map
    }

    let a_counts = counts(a, q);
    let b_counts = counts(b, q);

    let mut dist = 0;

    for (gram, count_a) in &a_counts {
        let count_b = b_counts.get(gram).copied().unwrap_or(0);

        dist += count_a.abs_diff(count_b);
    }

    for (gram, count_b) in &b_counts {
        if !a_counts.contains_key(gram) {
            dist += count_b;
        }
    }

    dist
}


pub fn metaphone_distance(a: &str, b: &str,c:& DMeta) -> usize {
    let dm = DoubleMetaphone::default();
    let (a_p,a_s)= (dm.encode(a),dm.encode_alternate(a));

    let (b_p,b_s) = (dm.encode(b),dm.encode_alternate(b));
        match c{
        DMeta::MIN => [Levenshtein(&a_p, &b_p),Levenshtein(&a_p, &b_s),Levenshtein(&a_s, &b_p),Levenshtein(&a_s, &b_s),].into_iter().min().unwrap(),
        DMeta::MAX => [Levenshtein(&a_p, &b_p),Levenshtein(&a_p, &b_s),Levenshtein(&a_s, &b_p),Levenshtein(&a_s, &b_s),].into_iter().max().unwrap(),
        DMeta::AVG => [Levenshtein(&a_p, &b_p),Levenshtein(&a_p, &b_s),Levenshtein(&a_s, &b_p),Levenshtein(&a_s, &b_s),].into_iter().sum::<usize>() / 4,
        }
}


}
```

### `src/helper.rs`

- 9,205 bytes; 294 lines; SHA-256 `6116eda462d50992fb92a91dbaa184cfffb3be5db3c5ef649c30e1641815b80d`.

```rust
#![allow(non_snake_case,non_camel_case_types,dead_code)]
pub mod Helper{
    use std::{path::Path, vec};

pub const D_THRESHOLD:usize = 3;
pub const DBG_STR:&str = "SpeRu - Spell Recognition & Runtime Utility

USAGE: ./SpeRu [OPTIONS] [PID]

DESCRIPTION:
SpeRu provides spell correction, word prediction, dictionary learning,
and process-attached text analysis.

OPTIONS:
-h, --help
Display this help message and exit.

-d, --debug
    Enable verbose debug output.

-o, --optimise
    Enable optimisation mode.
    May trade startup cost for improved runtime performance.

-l, --learn
    Enable learning mode.
    Learned words and corrections may be persisted for future use.

-r, --retain 
    Retains the capitalisation of words in dictionary files provided

-p=<PID>
    Attach SpeRu to the specified process ID.

    Example:
        -p=1234

<PID>
    A numeric PID may also be supplied directly without -p.

    Example:
        SpeRu 1234

-m=<METRIC>
--metric=<METRIC>
    Allows to tweak the Distance function used by the spell corrector 

    <METRIC> can have the support following distance functions:
        Levenshtein => Levenshtein[5] -> Takes max distance for prune
        DamerauLevenshtein => DamerauLevenshtein[5] -> Takes max distance for prune
        Hamming => Hamming[5] -> Takes max distance for prune
        Qgram => Qgram[5,3] -> Takes max distance for prune and Degree of Qgrams
        Lcs => Lcs[5] -> Takes max distance for prune
        DoubleMetaphone => DoubleMetaphone[5,AVG] -> Takes max distance for prune and the Aggregator metric for getting numeric result from phonetic cross product

    Note:Shortforms can also be used:
    <METRIC SHORTFORMS> lev, d_lev, ham, qg, lcs, d_meta repectively


-d=<FILE>
-dir=<FILE>
-idir=<FILE>
    Load a dictionary file.

    May be specified multiple times.

    Examples:
        -d=/usr/share/dict/words
        -dir=./custom.dict
        -idir=/opt/dictionaries/medical.dict


EXAMPLES:

Display help:
    SpeRu --help

Attach to process:
    SpeRu -p=4242

Attach using positional PID:
    SpeRu 4242

Enable debug mode:
    SpeRu --debug 4242

Enable learning mode:
    SpeRu --learn

Use DamerauLevenshtein with a prune distance of 2:
    SpeRu --metric=DamerauLevenshtein[2]

Use Triagrams distance with a prune distance of 1:
    SpeRu --metric=Qgram[1,3]

Use DoubleMetaphone with Minimum cross product between primary and secondary phonetics with a prune distance of 4
    SpeRu --metric=DoubleMetaphone[4,MIN]

Load a custom dictionary:
    SpeRu -d=english.dict

Load multiple dictionaries:
    SpeRu \
        -d=english.dict \
        -d=technical.dict \
        -d=medical.dict

Optimised learning session:
    SpeRu \
        --optimise \
        --learn \
        -d=english.dict \
        -p=4242


EXIT STATUS:
0   Success
1   Invalid arguments or runtime failure

AUTHOR: Ihit Acharya
SpeRu Project
";
pub const OK: i32 = 0;
pub const ERR: i32 = 1;
// Just a space seperated or new line based custom file from which we'll extract our vocabulary
const DEFAULT_DICTIONARY: &str = "dictionary/en-dict.dict";

pub fn Help(){
println!("{DBG_STR}\n");
std::process::exit(OK);
}

#[derive(Debug,Clone,PartialEq)]
pub enum Metric {
Levenshtein(usize),
DamerauLevenshtein(usize),
Hamming(usize),
Qgram(usize,usize),
Lcs(usize),
DoubleMetaphone(usize,DMeta)
}

#[derive(Debug,Clone,PartialEq,Copy)]
pub enum DMeta{
    AVG,
    MIN,
    MAX,
}



#[derive(Debug,Clone,PartialEq)]
pub struct CLI {
pub dict_file: Vec<String>,
pub retain_capitalise:bool,
pub proc_id: Option<i32>,
pub dbg: bool,
pub optimise: bool,
pub learn: bool,
pub metric: Metric
}

impl CLI {
    pub fn new(d_vec: Vec<String>,pid: Option<i32>) -> CLI{
        Self{
            dict_file: d_vec,
            proc_id:pid,
            dbg: false,
            optimise: false,
            learn:false,
            retain_capitalise:false,
            metric: Metric::Levenshtein(D_THRESHOLD)
        }
    }
}

pub fn extract_vocab(fpath: &Path,retain:bool) -> Vec<String> {
let mut ret = vec![];
if fpath.is_dir() {
    for i in  std::fs::read_dir(&fpath).unwrap().flatten(){
        ret.append(&mut extract_vocab(&i.path(),retain));
    }
}else if matches!(fpath.extension().and_then(|s| s.to_str()),Some("dict" | "txt")) {
    let bytes = std::fs::read(fpath).unwrap_or_else(|_| { std::process::exit(ERR)});
    let file = String::from_utf8(bytes).unwrap();
    ret.append(&mut String::from_utf8(file.bytes().map(|ch| if ch == b'\n' {b' '} else {ch}).collect::<Vec<u8>>()).unwrap().split_ascii_whitespace().into_iter().map(|x| {if !retain{x.to_lowercase().to_string()} else {x.to_string()}}).collect::<Vec<String>>());
}
    ret
}




pub fn Parse_args() -> CLI {
let mut ret = CLI::new(vec![DEFAULT_DICTIONARY.to_string()], None);
let args = std::env::args().collect::<Vec<String>>();
    for i in &args{
        if i.as_str() == "-h" || i.as_str() == "--help" || i.as_str() == "-H" || i.as_str() == "--HELP"{
            Help();
        }
        else if i.as_str() == "--debug" || i.as_str() == "-D" || i.as_str() == "--DEBUG"{
            ret.dbg = true;
        }
        else if i.as_str() == "-o" || i.as_str() == "--optimise" || i.as_str() == "-O" || i.as_str() == "--OPTIMISE"{
            ret.optimise = true;
        }
        else if i.as_str() == "-r" || i.as_str() == "--retain" || i.as_str() == "-R" || i.as_str() == "--RETAIN"{
            ret.retain_capitalise = true;
        }
        else if i.as_str() == "-l" || i.as_str() == "--learn" || i.as_str() == "-L" || i.as_str() == "--LEARN"{
            ret.learn = true;
        }
        else if i.as_str().starts_with("-m=") || i.as_str().starts_with("--metric="){
            let idx = i.find("=").unwrap();
            let i = &i[idx+1..];
            if let Some(lb) = i.find("["){
                let rb = i[lb..].find("]").unwrap();
                let name = &i[..lb];
                let pl = i[lb+1..lb+rb].trim();
                println!("name={name:?} pl={pl:?}");
            /*
            pub enum Metric {
            Levenshtein(usize),
            DamerauLevenshtein(usize),
            Hamming(usize),
            Qgram(usize,usize),
            Lcs(usize),
            DoubleMetaphone(usize,DMeta)
            }

            pub enum DMeta{
                AVG,
                MIN,
                MAX,
            }
            */

                match &name.to_lowercase()[..]{
                    "levenshtein" | "lev" => {ret.metric = Metric::Levenshtein(pl.parse::<usize>().expect("Levenshtein expects only one parameter the dist range.Eg: Levenshtein[5]"));},
                    "dameraulevenshtein" | "d_lev" => {ret.metric = Metric::DamerauLevenshtein(pl.parse::<usize>().expect("DamerauLevenshtein expects only one parameter the dist range.Eg: DamerauLevenshtein[5]"));},
                    "hamming" | "ham" => {ret.metric = Metric::Hamming(pl.parse::<usize>().expect("Hamming expects only one parameter the dist range.Eg: Hamming[5]"));},
                    "qgram" | "qg" => {
                        let (p1,p2) =  pl.split_at(pl.find(",").expect("Qgram expects two parameters the dist range and the degree.Eg: Qgram[5,3] -> Initialises a triagram distance approach"));
                        let p2 = &p2[1..];
                        ret.metric = Metric::Qgram(p1.parse::<usize>().expect("Dist range in a unsigned integer"),p2.parse::<usize>().expect("Degree in a unsigned integer"));
                    } ,
                    "lcs" =>  {ret.metric = Metric::Lcs(pl.parse::<usize>().expect("Lcs expects only one parameter the dist range.Eg: Lcs[5]"));},
                    "doublemetaphone" | "d_meta" => {
                        let (p1,p2) =  pl.split_at(pl.find(",").expect("DoubleMetaphone expects two parameters the dist range and the Aggregating Metric.Eg: DoubleMetaphone[5,AVG] -> Initialises a DoubleMetaphone that averages out primary and secondary phonetic cross product"));
                        let p2 =&p2[1..];
                        ret.metric = Metric::DoubleMetaphone(p1.parse::<usize>().expect("Dist range in a unsigned integer"),match &p2.trim().to_lowercase()[..]{
                            "avg" | "average" => DMeta::AVG,
                            "min" | "minimum" => DMeta::MIN,
                            "max" | "maximum" => DMeta::MAX,
                             _ => {panic!("DoubleMetaphone Aggregator can be from ONLY following Max,Min,Avg")}
                        });

                    },
                    _ => std::process::exit(ERR),
                }

            }
            



        }
        else if i.as_str().starts_with("-p="){
            ret.proc_id = Some(i[3..].parse::<i32>().expect("Expected a valid non negative pid"))
        }

        if let Ok(ID) = i.parse::<i32>(){
            ret.proc_id = Some(ID);
        }else{
            if i.starts_with("-d=") || i.starts_with("-idir=") || i.starts_with("-dir="){
                if let Some(idx) = i.find("=") {
                    ret.dict_file.push(i[idx+1..].to_string());
                }else {
                    Help();
                }
            
            }

        }

    }
    ret
}





}
```

### `src/main.rs`

- 3,055 bytes; 98 lines; SHA-256 `4337da4ca595986f4e0e138f2f7740e47bc1f4a79ffa33b6a8beef8dcd81adc2`.

```rust
#![allow(non_snake_case,non_camel_case_types,dead_code)]

mod helper;
mod speru;
mod read;
mod tree;
mod dist;

use std::path::Path;
use speru::Speru;
use read::Read::key_to_char;
use evdev::{Device, EventSummary, KeyCode};
use helper::Helper;
use tree::Tree;
fn main() -> std::io::Result<()>{
let clargs = Helper::Parse_args();
let mut wordlist = vec![];
if clargs.dbg {
    println!("{:?}\n",clargs);
}

for i in &clargs.dict_file {
    wordlist.append(&mut Helper::extract_vocab(Path::new(i),clargs.retain_capitalise));
}
if clargs.dbg {println!("{wordlist:?}");}

if clargs.optimise{
    wordlist.iter().for_each(|x| if !Speru::set_word(x) {std::process::exit(Helper::ERR)});
    let id_list = Speru::Id2Str_Map.read().unwrap().clone().into_keys().collect::<Vec<usize>>();
    let root = Tree::O_BK_Tree::from_vec(id_list);
    run_keyboard_listener(root, clargs.proc_id)?;
}else{
    let root = Tree::BK_Tree::from_vec(wordlist);
    run_keyboard_listener(root, clargs.proc_id)?;
}
Ok(())
}

fn run_keyboard_listener<T>(root: T, _pid: Option<i32>) -> std::io::Result<()>
where
    T: GetNStrs,
{
    if let Some(_pid) = _pid {
        // Add the pid attach code here
        Ok(())
    } else {
        let mut dev = Device::open("/dev/input/event4")?;
        let mut current_word = String::new();
        let mut shift = false;
        loop {
            for event in dev.fetch_events()? {
                if let EventSummary::Key(_, key, value) = event.destructure() {
                    match key {
                        KeyCode::KEY_LEFTSHIFT | KeyCode::KEY_RIGHTSHIFT => {
                            shift = value == 1;
                        }
                        KeyCode::KEY_BACKSPACE => {
                            if value == 1 {
                                current_word.pop();
                            }
                        }
                        KeyCode::KEY_SPACE | KeyCode::KEY_ENTER => {
                            if value == 1 && !current_word.is_empty() {
                                println!("Completed word: {}", current_word);
                                println!("{:?}",root.get_n_strs(&current_word));
                                current_word.clear();
                            }
                        }
                        _ => {
                            if value == 1 {
                                if let Some(c) = key_to_char(key, shift) {
                                    current_word.push(c);
                                    println!("Current word = {}", current_word);
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

trait GetNStrs {
    fn get_n_strs(&self, word: &str) -> Vec<String>;
}

impl GetNStrs for Tree::BK_Tree {
    fn get_n_strs(&self, word: &str) -> Vec<String> {
        self.get_n_strs(word)
    }
}

impl GetNStrs for Tree::O_BK_Tree {
    fn get_n_strs(&self, word: &str) -> Vec<String> {
        self.get_n_strs(word)
    }
}
```

### `src/read.rs`

- 2,527 bytes; 66 lines; SHA-256 `640b561b01c715b5959f593dfda5e3d4325e48999e1e1c6813f62cf0a683889e`.

```rust
pub mod Read{
use evdev::KeyCode;

pub fn key_to_char(key: KeyCode, shift: bool) -> Option<char> {
    match (key, shift) {
        (KeyCode::KEY_A, false) => Some('a'),
        (KeyCode::KEY_B, false) => Some('b'),
        (KeyCode::KEY_C, false) => Some('c'),
        (KeyCode::KEY_D, false) => Some('d'),
        (KeyCode::KEY_E, false) => Some('e'),
        (KeyCode::KEY_F, false) => Some('f'),
        (KeyCode::KEY_G, false) => Some('g'),
        (KeyCode::KEY_H, false) => Some('h'),
        (KeyCode::KEY_I, false) => Some('i'),
        (KeyCode::KEY_J, false) => Some('j'),
        (KeyCode::KEY_K, false) => Some('k'),
        (KeyCode::KEY_L, false) => Some('l'),
        (KeyCode::KEY_M, false) => Some('m'),
        (KeyCode::KEY_N, false) => Some('n'),
        (KeyCode::KEY_O, false) => Some('o'),
        (KeyCode::KEY_P, false) => Some('p'),
        (KeyCode::KEY_Q, false) => Some('q'),
        (KeyCode::KEY_R, false) => Some('r'),
        (KeyCode::KEY_S, false) => Some('s'),
        (KeyCode::KEY_T, false) => Some('t'),
        (KeyCode::KEY_U, false) => Some('u'),
        (KeyCode::KEY_V, false) => Some('v'),
        (KeyCode::KEY_W, false) => Some('w'),
        (KeyCode::KEY_X, false) => Some('x'),
        (KeyCode::KEY_Y, false) => Some('y'),
        (KeyCode::KEY_Z, false) => Some('z'),

        (KeyCode::KEY_A, true) => Some('A'),
        (KeyCode::KEY_B, true) => Some('B'),
        (KeyCode::KEY_C, true) => Some('C'),
        (KeyCode::KEY_D, true) => Some('D'),
        (KeyCode::KEY_E, true) => Some('E'),
        (KeyCode::KEY_F, true) => Some('F'),
        (KeyCode::KEY_G, true) => Some('G'),
        (KeyCode::KEY_H, true) => Some('H'),
        (KeyCode::KEY_I, true) => Some('I'),
        (KeyCode::KEY_J, true) => Some('J'),
        (KeyCode::KEY_K, true) => Some('K'),
        (KeyCode::KEY_L, true) => Some('L'),
        (KeyCode::KEY_M, true) => Some('M'),
        (KeyCode::KEY_N, true) => Some('N'),
        (KeyCode::KEY_O, true) => Some('O'),
        (KeyCode::KEY_P, true) => Some('P'),
        (KeyCode::KEY_Q, true) => Some('Q'),
        (KeyCode::KEY_R, true) => Some('R'),
        (KeyCode::KEY_S, true) => Some('S'),
        (KeyCode::KEY_T, true) => Some('T'),
        (KeyCode::KEY_U, true) => Some('U'),
        (KeyCode::KEY_V, true) => Some('V'),
        (KeyCode::KEY_W, true) => Some('W'),
        (KeyCode::KEY_X, true) => Some('X'),
        (KeyCode::KEY_Y, true) => Some('Y'),
        (KeyCode::KEY_Z, true) => Some('Z'),

        _ => None,
    }
}


    
}
```

### `src/speru.rs`

- 1,425 bytes; 57 lines; SHA-256 `2a666b1029c4538a66bb9b2e15f5c2605a4316239ccda387a1d63b4151ae7afe`.

```rust
#![allow(non_snake_case,non_camel_case_types,dead_code)]
pub mod Speru {
use std::collections::HashMap;
use rand::Rng;
use once_cell::sync::Lazy;
use std::sync::RwLock;


pub static Id2Str_Map: Lazy<RwLock<HashMap<usize,String>>> = Lazy::new(|| RwLock::new(HashMap::new()));
pub static Str2Id_Map: Lazy<RwLock<HashMap<String,usize>>> = Lazy::new(|| RwLock::new(HashMap::new()));

pub fn set_word(word: &str) -> bool{
    let mut rnd = 0;
    loop {
        rnd = rand::rng().random_range(0..=usize::MAX);
        if !Id2Str_Map.read().unwrap().contains_key(&rnd){
            break
        }
    }
    let word = word.to_string();
    Id2Str_Map.write().unwrap().insert(rnd, word.clone());
    Str2Id_Map.write().unwrap().insert(word, rnd);
    true
} 

pub fn set_id(word: &str,id:usize) -> bool {
    if Id2Str_Map.read().unwrap().contains_key(&id){
        return false;
    }
    let word = word.to_string();
    Id2Str_Map.write().unwrap().insert(id, word.clone());
    Str2Id_Map.write().unwrap().insert(word, id);
    true
}

pub fn get_id(word:&str) -> Option<usize>{
  Str2Id_Map.read().unwrap().get(word).copied()
}

pub fn get_str(id: usize) -> Option<String>{
  Id2Str_Map.read().unwrap().get(&id).cloned()
}

pub fn contains_id(id:usize) -> bool{
    Id2Str_Map.read().unwrap().contains_key(&id)
}
pub fn contains_word(word:&str) -> bool{
    Str2Id_Map.read().unwrap().contains_key(&word.to_string())
}







}
```

### `src/tree.rs`

- 5,872 bytes; 183 lines; SHA-256 `0cb2f0d1fb53ea01c42ae5c723a3f69f2a494eb51c225fd5386bac8d8a23a255`.

```rust
pub mod Tree{

    use crate::{dist::Dist, helper::Helper::{CLI, D_THRESHOLD, Metric}, speru::Speru::*};
    use std::collections::HashMap;
    


pub struct BK_Tree{
pub root: Option<BK_Node>,
pub dist: usize,
pub distance_fxn: Box<dyn Fn(&str,&str) -> usize>
}

impl BK_Tree {
    pub fn new(mtrc: Metric) -> BK_Tree {
        let (dist, distance_fxn): (usize,Box<dyn Fn(&str, &str) -> usize>) = match mtrc{
            Metric::Levenshtein(y) => (y, Box::new(|a,b | Dist::Levenshtein(a,b))),
            Metric::DamerauLevenshtein(y) => (y, Box::new(|a,b | Dist::damerau_levenshtein(a,b))),
            Metric::Hamming(y) => (y, Box::new(|a,b | Dist::hamming(a,b))),
            Metric::Qgram(y,x) => (y, Box::new(move |a,b | Dist::qgram_distance(a,b,x))),
            Metric::Lcs(y) => (y, Box::new(|a,b | Dist::lcs_length(a,b))),
            Metric::DoubleMetaphone(y,x) => (y, Box::new(move |a,b | Dist::metaphone_distance(a,b,&x))),
        };
        Self { root:None,distance_fxn,dist}
    }

    pub fn insert(&mut self,word: &str) {
        match &mut self.root{
            Some(x) => x.insert(word,&self.distance_fxn),
            None => self.root = Some(BK_Node::new(word))
        }
    }

    pub fn from_vec(vocab:Vec<String>) -> BK_Tree {
        let mut root = BK_Tree::new(Metric::Levenshtein(D_THRESHOLD));
        vocab.iter().for_each( |x| root.insert(x) );
        root
    }
    pub fn get_n_strs(&self,word: &str) -> Vec<String> {
    let mut ret = Vec::new();
        if let Some(root) = &self.root {
            root.get_n_strs(word, self.dist,&mut ret,&self.distance_fxn)
        }
        ret
    }
}

#[derive(Debug,Clone)]
// See about using word id : word mappings to prevent cloniing of strings alot
pub struct BK_Node{
pub word: String,
pub children: HashMap<usize,BK_Node>,
}

impl BK_Node {
    pub fn new(root: &str) -> BK_Node {
        Self { word: root.to_string(), children: HashMap::new()}
    }

    pub fn insert(&mut self,word: &str,d_func: &Box<dyn Fn(&str,&str) -> usize>) {
        let dist = d_func(&self.word,word);
        match self.children.get_mut(&dist) {
            Some(x) => {x.insert(word,d_func);},
            None => {self.children.insert(dist, BK_Node::new(word));}
        }
    }

    pub fn get_n_strs(&self,word:&str,dist:usize,ret:&mut Vec<String>,d_func: &Box<dyn Fn(&str,&str) -> usize>){
        let d = d_func(&self.word[..],word);
        if d <= dist{
            ret.push(self.word.clone());
        }
        let (mn,mx) = (d.saturating_sub(dist),d.saturating_add(dist));
         for (&e_dist,child) in &self.children{
            if e_dist >= mn && e_dist <= mx{
                child.get_n_strs(word, dist,ret,d_func);
            }

         }
    }

   
}


pub struct O_BK_Tree{
pub root: Option<O_BK_Node>,
pub dist: usize,
pub distance_fxn: Box<dyn Fn(&str,&str) -> usize>
}

impl O_BK_Tree {
    pub fn new(mtrc: Metric) -> O_BK_Tree {
        let (dist, distance_fxn): (usize,Box<dyn Fn(&str, &str) -> usize>) = match mtrc{
            Metric::Levenshtein(y) => (y, Box::new(|a,b | Dist::Levenshtein(a,b))),
            Metric::DamerauLevenshtein(y) => (y, Box::new(|a,b | Dist::damerau_levenshtein(a,b))),
            Metric::Hamming(y) => (y, Box::new(|a,b | Dist::hamming(a,b))),
            Metric::Qgram(y,x) => (y, Box::new(move |a,b | Dist::qgram_distance(a,b,x))),
            Metric::Lcs(y) => (y, Box::new(|a,b | Dist::lcs_length(a,b))),
            Metric::DoubleMetaphone(y,x) => (y, Box::new(move |a,b | Dist::metaphone_distance(a,b,&x))),
        };
        Self { root:None,dist,distance_fxn}
    }

    pub fn insert(&mut self,id:usize) {
        match &mut self.root{
            Some(x) => x.insert(id,&self.distance_fxn),
            None => self.root = Some(O_BK_Node::new(id))
        }
    }

    pub fn from_vec(ids:Vec<usize>) -> O_BK_Tree {
        let mut root = O_BK_Tree::new(Metric::Levenshtein(D_THRESHOLD));
        ids.iter().for_each( |x| root.insert(*x) );
        root
    }

    pub fn get_n_ids(&self,word: &str) -> Vec<usize> {
        let mut ret = Vec::new();
        if let Some(root) = &self.root {
            root.get_n_ids(word, self.dist, &mut ret,&self.distance_fxn);
        }
        ret
    }
    pub fn get_n_strs(&self,word: &str) -> Vec<String> {
        if let Some(root) = &self.root {
            return root.get_n_strs(word, self.dist,&self.distance_fxn);
        }
        vec![]
    }



}

#[derive(Debug,Clone)]
// See about using word id : word mappings to prevent cloniing of strings alot
pub struct O_BK_Node{
pub id: usize,
pub children: HashMap<usize,O_BK_Node>,
}

impl O_BK_Node {
    pub fn new(root: usize) -> O_BK_Node {
        Self { id: root, children: HashMap::new()}
    }

    pub fn insert(&mut self,id:usize,d_func: & Box<dyn Fn(&str,&str) -> usize>) {
        let dist = d_func(&get_str(self.id).unwrap(),&get_str(id).unwrap());
        match self.children.get_mut(&dist) {
            Some(x) => {x.insert(id,d_func);},
            None => {self.children.insert(dist, O_BK_Node::new(id));}
        }
    }
    pub fn get_n_ids(&self,word:&str,dist:usize,ret:&mut Vec<usize>,d_func: & Box<dyn Fn(&str,&str) -> usize>){
        let d = d_func(&get_str(self.id).unwrap()[..],word);
        if d <= dist{
            ret.push(self.id);
        }
        let (mn,mx) = (d.saturating_sub(dist),d.saturating_add(dist));
         for (&e_dist,child) in &self.children{
            if e_dist >= mn && e_dist <= mx{
                child.get_n_ids(word, dist,ret,d_func);
            }

         }
    }

    pub fn get_n_strs(&self,word:&str,dist:usize,d_func: & Box<dyn Fn(&str,&str) -> usize>) -> Vec<String>{
        let mut ret = Vec::new();
        self.get_n_ids(word, dist, &mut ret,d_func);
        ret.iter().map(|&x| get_str(x).unwrap_or("".to_string()) ).collect::<Vec<String>>()
    }
 

   
}





}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 9,610 bytes; 377 lines; SHA-256 `5d0b1c7b1f9353da1eb101d1dc407459ffecce7da916bd5e8e13a340d0efaec0`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "SpeRu"
version = "0.1.0"
dependencies = [
 "evdev",
 "once_cell",
 "rand",
 "rphonetic",
]

[[package]]
name = "aho-corasick"
version = "1.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ddd31a130427c27518df266943a5308ed92d4b226cc639f5a8f1002816174301"
dependencies = [
 "memchr",
]

[[package]]
name = "bitflags"
version = "2.13.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b4388bee8683e3d04af747c73422af53102d2bd24d9eadb6cbc100baef4b43f8"

[[package]]
name = "bitvec"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1bc2832c24239b0141d5674bb9174f9d68a8b5b3f2753311927c172ca46f7e9c"
dependencies = [
 "funty",
 "radium",
 "tap",
 "wyz",
]

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "cfg_aliases"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "613afe47fcd5fac7ccf1db93babcb082c5994d996f20b8b159f2ad1658eb5724"

[[package]]
name = "document-features"
version = "0.2.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d4b8a88685455ed29a21542a33abd9cb6510b6b129abadabdcef0f4c55bc8f61"
dependencies = [
 "litrs",
]

[[package]]
name = "either"
version = "1.16.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "91622ff5e7162018101f2fea40d6ebf4a78bbe5a49736a2020649edf9693679e"

[[package]]
name = "enum-iterator"
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a4549325971814bda7a44061bf3fe7e487d447cba01e4220a4b454d630d7a016"
dependencies = [
 "enum-iterator-derive",
]

[[package]]
name = "enum-iterator-derive"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "685adfa4d6f3d765a26bc5dbc936577de9abf756c1feeb3089b01dd395034842"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]

[[package]]
name = "evdev"
version = "0.13.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "25b686663ba7f08d92880ff6ba22170f1df4e83629341cba34cf82cd65ebea99"
dependencies = [
 "bitvec",
 "cfg-if",
 "libc",
 "nix",
]

[[package]]
name = "funty"
version = "2.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6d5a32815ae3f33302d95fdcb2ce17862f8c65363dcfd29360480ba1001fc9c"

[[package]]
name = "getrandom"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "899def5c37c4fd7b2664648c28120ecec138e4d395b459e5ca34f9cce2dd77fd"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi",
 "wasip2",
]

[[package]]
name = "lazy_static"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bbd2bcb4c963f2ddae06a2efc7e9f3591312473c50c6685e1f298068316e66fe"

[[package]]
name = "libc"
version = "0.2.186"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "68ab91017fe16c622486840e4c83c9a37afeff978bd239b5293d61ece587de66"

[[package]]
name = "litrs"
version = "1.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "11d3d7f243d5c5a8b9bb5d6dd2b1602c0cb0b9db1621bafc7ed66e35ff9fe092"

[[package]]
name = "memchr"
version = "2.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "88904434abc2901f197fe8cc55f0445e7ded921dba5911dad2e2b39b48e663c4"

[[package]]
name = "nix"
version = "0.29.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "71e2746dc3a24dd78b3cfcb7be93368c6de9963d30f43a6a73998a9cf4b17b46"
dependencies = [
 "bitflags",
 "cfg-if",
 "cfg_aliases",
 "libc",
]

[[package]]
name = "nom"
version = "8.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "df9761775871bdef83bee530e60050f7e54b1105350d6884eb0fb4f46c2f9405"
dependencies = [
 "memchr",
]

[[package]]
name = "once_cell"
version = "1.21.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9f7c3e4beb33f85d45ae3e3a1792185706c8e16d043238c593331cc7cd313b50"

[[package]]
name = "ppv-lite86"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85eae3c4ed2f50dcfe72643da4befc30deadb458a9b590d720cde2f2b1e97da9"
dependencies = [
 "zerocopy",
]

[[package]]
name = "proc-macro2"
version = "1.0.106"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8fd00f0bb2e90d81d1044c2b32617f68fcb9fa3bb7640c23e9c748e53fb30934"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "quote"
version = "1.0.45"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "41f2619966050689382d2b44f664f4bc593e129785a36d6ee376ddf37259b924"
dependencies = [
 "proc-macro2",
]

[[package]]
name = "r-efi"
version = "5.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "69cdb34c158ceb288df11e18b4bd39de994f6657d83847bdffdbd7f346754b0f"

[[package]]
name = "radium"
version = "0.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc33ff2d4973d518d823d61aa239014831e521c75da58e3df4840d3f47749d09"

[[package]]
name = "rand"
version = "0.9.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "44c5af06bb1b7d3216d91932aed5265164bf384dc89cd6ba05cf59a35f5f76ea"
dependencies = [
 "rand_chacha",
 "rand_core",
]

[[package]]
name = "rand_chacha"
version = "0.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d3022b5f1df60f26e1ffddd6c66e8aa15de382ae63b3a0c1bfc0e4d3e3f325cb"
dependencies = [
 "ppv-lite86",
 "rand_core",
]

[[package]]
name = "rand_core"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "76afc826de14238e6e8c374ddcc1fa19e374fd8dd986b0d2af0d02377261d83c"
dependencies = [
 "getrandom",
]

[[package]]
name = "regex"
version = "1.12.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f1292b7759ae1cb9ec195452d1390a074f0cd8541ab7a5a8c31cd6db45d4a6ba"
dependencies = [
 "aho-corasick",
 "memchr",
 "regex-automata",
 "regex-syntax",
]

[[package]]
name = "regex-automata"
version = "0.4.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6e1dd4122fc1595e8162618945476892eefca7b88c52820e74af6262213cae8f"
dependencies = [
 "aho-corasick",
 "memchr",
 "regex-syntax",
]

[[package]]
name = "regex-syntax"
version = "0.8.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d6f6ff9a378485b298a5286656da665ba74413d36db0979633275d2e708145d4"

[[package]]
name = "rphonetic"
version = "3.0.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "281c97095b4c3d5de9fae5abc43299a9d0035a9ffa8fb513371da7e641f7f3e2"
dependencies = [
 "document-features",
 "either",
 "enum-iterator",
 "lazy_static",
 "nom",
 "regex",
 "serde",
]

[[package]]
name = "serde"
version = "1.0.228"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9a8e94ea7f378bd32cbbd37198a4a91436180c5bb472411e48b5ec2e2124ae9e"
dependencies = [
 "serde_core",
 "serde_derive",
]

[[package]]
name = "serde_core"
version = "1.0.228"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "41d385c7d4ca58e59fc732af25c3983b67ac852c1a25000afe1175de458b67ad"
dependencies = [
 "serde_derive",
]

[[package]]
name = "serde_derive"
version = "1.0.228"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d540f220d3187173da220f885ab66608367b6574e925011a9353e4badda91d79"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]

[[package]]
name = "syn"
version = "2.0.117"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e665b8803e7b1d2a727f4023456bbbbe74da67099c585258af0ad9c5013b9b99"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "tap"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "55937e1799185b12863d447f42597ed69d9928686b8d88a1df17376a097d8369"

[[package]]
name = "unicode-ident"
version = "1.0.24"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6e4313cd5fcd3dad5cafa179702e2b244f760991f45397d14d4ebf38247da75"

[[package]]
name = "wasip2"
version = "1.0.3+wasi-0.2.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "20064672db26d7cdc89c7798c48a0fdfac8213434a1186e5ef29fd560ae223d6"
dependencies = [
 "wit-bindgen",
]

[[package]]
name = "wit-bindgen"
version = "0.57.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ebf944e87a7c253233ad6766e082e3cd714b5d03812acc24c318f549614536e"

[[package]]
name = "wyz"
version = "0.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "05f360fc0b24296329c78fda852a1e9ae82de9cf7b27dae4b7f62f118f77b9ed"
dependencies = [
 "tap",
]

[[package]]
name = "zerocopy"
version = "0.8.50"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3b065d4f0e55f82fae73202e189638116a87c55ab6b8e6c2721e13dd9d854ad1"
dependencies = [
 "zerocopy-derive",
]

[[package]]
name = "zerocopy-derive"
version = "0.8.50"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0b631b19d36a892ab55420c92dbc83ccd79274f25be714855d3074aa71cab639"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]
```
