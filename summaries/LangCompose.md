# LangCompose — Project context archive

> Generated 2026-12-18 from `Projects/LangCompose`. Complete included text files are embedded below.

## Project metadata

- Name: `LangCompose`
- Greek sin: nu
- Era: III — The Sins of Chaos and Judgment
- Sin: Nu
- Subtitle: A Rust project for finding text in JavaScript projects and generating localization-ready wrappers and locale files.
- Description: It reads target locale names from a LangCompose file, uses .LangIgnore paths to skip selected files, scans source text for string-like literals, asks a local Ollama model for translations, generates an i18n.js helper and locale JSON, then wraps extracted strings with t(...) calls.
- GitHub repository: https://github.com/IhitplayzYT/LangCompose
- Technology stack: Rust, JavaScript, Internationalization, Regex, Ollama, Serde JSON
- Source directory: `Projects/LangCompose/`
- Included readable files: 21 (101,541 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
LangCompose/
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/ai.rs
  src/helper.rs
  src/Langcompose.rs
  src/main.rs
  test/
  test/.LangIgnore
  test/bad_dir/
  test/bad_dir/test.js
  test/i18n.js
  test/LangCompose
  test/locales/
  test/locales/en.json
  test/locales/fr.json
  test/locales/ge.json
  test/locales/hi.json
  test/locales/ja.json
  test/locales/ru.json
  test/test.js
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 516,406,576 bytes across files.
- `target/` — pruned directory; 1,721,986,997 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

<div align="center">

```text
 _                      ____                                      
| |    __ _ _ __   __ _/ ___|___  _ __ ___  _ __   ___  ___  ___ 
| |   / _` | '_ \ / _` | |   / _ \| '_ ` _ \| '_ \ / _ \/ __|/ _ \
| |__| (_| | | | | (_| | |__| (_) | | | | | | |_) | (_) \__ \  __/
|_____\__,_|_| |_|\__, |\____\___/|_| |_| |_| .__/ \___/|___/\___|
                  |___/                     |_|                    
```

# LangCompose

### Lightning-fast Internationalization Migration for JavaScript Projects

[![Rust](https://img.shields.io/badge/Rust-100%25-orange?style=for-the-badge&logo=rust)](https://www.rust-lang.org/)
[![License](https://img.shields.io/badge/License-GPL--3.0-blue?style=for-the-badge)](LICENSE)
[![Platform](https://img.shields.io/badge/Linux-Tested-success?style=for-the-badge&logo=linux)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-Supported-yellow?style=for-the-badge&logo=javascript)]()
[![Status](https://img.shields.io/badge/Status-Production_Ready-brightgreen?style=for-the-badge)]()

*Automatically convert existing JavaScript projects into fully internationalized applications in seconds.*

</div>

---

# Overview

**LangCompose** is a high-performance source-to-source migration tool written in Rust that automatically transforms existing JavaScript projects into localization-ready codebases.

Instead of manually replacing every hardcoded string, LangCompose analyzes your project, wraps strings with your translation helper, generates locale files, and preserves your project structure.

The goal is to reduce an otherwise tedious migration process from hours or days to a single command.

---

# Features

- Fast recursive project scanning
- Automatic string extraction
- Automatic generation of `i18n.js`
- Automatic generation of `locales/`
- Converts hardcoded strings into `t("...")`
- Restorable migration
- Clean rerunnable transformations
- Configurable ignored files/directories
- Configurable output languages
- Zero runtime dependencies
- Written entirely in Rust
- Suitable for medium to very large codebases

---

# Before

```javascript
function Welcome({ name }) {
    return (
        <h1>Hello {name}</h1>
    );
}
```

---

# After

```javascript
function Welcome({ name }) {
    return (
        <h1>{t("Hello ${name}").replace("${name}", name)}</h1>
    );
}
```

Generated locale:

```json
{
    "Hello ${name}": "Hello ${name}"
}
```

---

# Prerequisites

- **Rust** (latest stable version) - for building the project
- **Ollama** with a model installed (default: llama3.2) - for AI-powered translations

Install Ollama:

```bash
# Linux
curl -fsSL https://ollama.com/install.sh | sh

# Pull the default model
ollama pull llama3.2
```

---

# Installation

Clone the repository

```bash
git clone https://github.com/IhitplayzYT/LangCompose
cd LangCompose
```

Build

```bash
cargo build --release
```

The executable will be located at

```text
target/release/langcompose
```

Optionally, add to your PATH:

```bash
export PATH="$PATH:$PWD/target/release"
```

---

# Usage

```bash
langcompose [OPTIONS] <PROJECT_DIRECTORY>
```

## Basic Examples

**Migrate a project (default English locale only):**

```bash
langcompose ./MyProject
```

**Migrate with specific languages:**

Create a `LangCompose` file in your project root:

```text
en
fr
de
ja
hi
```

Then run:

```bash
langcompose ./MyProject
```

**Debug mode (verbose output):**

```bash
langcompose --debug ./MyProject
```

**Use a different Ollama model:**

```bash
langcompose --model=mistral ./MyProject
```

**Restore project to original state:**

```bash
langcompose --restore ./MyProject
```

**Clean migration (restore then rerun):**

```bash
langcompose --clean-run ./MyProject
```

---

# Command Line Options

| Option | Description |
|---------|-------------|
| `-d`, `--debug` | Enable verbose debugging output |
| `-r`, `--restore` | Restore the project to its original state |
| `-c`, `--clean-run` | Restore then immediately rerun LangCompose |
| `-h`, `--help` | Display help |
| `-m`, `--model` | Change the LLM Model for generating translations
---

# Generated Project Structure

```
MyProject
│
├── i18n.js
├── locales
│   ├── en.json
│   ├── fr.json
│   ├── de.json
│   └── ...
│
├── src
│   ├── ...
│
└── ...
```

---

# Configuration

LangCompose recognizes two optional files.

## LangCompose

Defines which locale files should be generated.

Example

```text
en
fr
de
ja
hi
```

---

## .LangIgnore

Files and directories ignored during scanning.

Example

```text
node_modules
dist
build
coverage

.git

*.min.js
*.bundle.js
```

---

# Migration Pipeline

```
Project
    │
    ▼
Recursive Scan
    │
    ▼
String Detection
    │
    ▼
Translation Wrapping
    │
    ▼
Placeholder Detection
    │
    ▼
Locale Generation
    │
    ▼
Generate i18n.js
    │
    ▼
Localization Ready Project
```

---

# Restore Mode

Running

```bash
langcompose --restore MyProject
```

will

- Remove generated locale files
- Remove generated `i18n.js`
- Restore all modified JavaScript files
- Remove all LangCompose artifacts

---

# Clean Run

```bash
langcompose --clean-run MyProject
```

is equivalent to

```text
Restore

↓

Fresh Migration
```

This guarantees that repeated executions always start from a clean state.

---

# Why LangCompose?

Migrating an existing application to internationalization usually involves:

- Locating every user-visible string
- Manually replacing each string with translation function calls
- Creating locale files for each target language
- Keeping placeholders synchronized across translations
- Ensuring consistency across the codebase
- Maintaining project structure

This process can take hours or days for medium to large projects.

**LangCompose automates this entire workflow while preserving your project layout**, reducing the migration time to a single command.

## Key Benefits

- **Speed**: Processes entire codebases in seconds
- **Accuracy**: AI-powered translations with placeholder preservation
- **Safety**: Restorable migrations with `--restore` flag
- **Flexibility**: Configurable ignored files and target languages
- **Zero Runtime Overhead**: Generated code uses simple function calls
- **Template String Support**: Handles JavaScript template literals with variable interpolation

---

# Dependencies

LangCompose uses the following Rust crates:

- **regex** `1` - For pattern matching and string extraction
- **reqwest** `0.12` (with `json` and `blocking` features) - For HTTP requests to Ollama API
- **serde** `1` (with `derive` feature) - For serialization/deserialization
- **serde_json** `1` - For JSON handling

---

# Built With

- Rust (edition 2024)
- Regex
- Serde
- Reqwest

---

# Roadmap

- [ ] TypeScript support improvements
- [ ] JSX parser improvements

---

# License

GPL-3.0-only

---

<div align="center">

### Made with Rust

Fast • Safe • Deterministic

</div>

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 37,212 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/ai.rs`
- 1: `pub mod LLM {`
- 5: `const source_lang: &str = "english";`
- 8: `struct OllamaRequest<'a> {`
- 15: `struct OllamaResponse {`
- 19: `pub fn translate_all(`
- 78: `pub fn translate(text: &str, target_lang: &str) -> Result<String, Box<dyn std::error::Error>> {`

### `src/helper.rs`
- 1: `pub mod Helper {`
- 5: `pub struct CLI {`
- 12: `const OK: i32 = 0;`
- 13: `const ERR: i32 = 1;`
- 14: `pub static MODEL: LazyLock<RwLock<String>> =`
- 16: `const DBG_STR: &str = "`
- 93: `impl CLI {`
- 94: `pub fn new() -> CLI {`
- 103: `pub fn Parse_Args(&mut self) {`
- 140: `pub fn Help() {`

### `src/Langcompose.rs`
- 1: `pub mod LangCompose {`
- 9: `static UNIQUE_MAP: LazyLock<RwLock<HashSet<String>>> = LazyLock::new(|| RwLock::new(HashSet::new()));`
- 11: `pub fn is_added(word:&str) -> bool{`
- 15: `pub fn add(word:&str){`
- 19: `pub fn remove(word:&str){`
- 27: `pub fn get_i18n(langs: Vec<String>) -> String {`
- 30: `const locales = {{`
- 42: `const module = await locales[lang]();`
- 65: `pub fn build_i18n(root: &str, langs: Vec<String>) {`
- 69: `pub fn extract_strs(fpath: &str) -> Vec<String> {`
- 77: `pub fn get_strings(root_dir: &str, ignores: &HashSet<String>) -> Vec<(String, Vec<String>)> {`
- 95: `pub fn get_langs(root: &str) -> Vec<String> {`
- 109: `pub fn get_langignore(root: &str) -> Vec<String> {`
- 140: `pub fn build_dir(`
- 195: `pub fn i18n_import_path(project_root: &Path, file_path: &Path) -> String {`
- 216: `pub fn convert_template_literal(s: &str) -> String {`
- 229: `pub fn update_files(root: &str, fmap: Vec<(String, Vec<String>)>) {`
- 252: `fn find_fn_t(text: &str) -> Vec<usize> {`
- 260: `fn remove_replaces(s: &str) -> String {`
- 269: `static PLACEHOLDER_RE: LazyLock<Regex> =`
- 272: `fn contains_placeholder(s: &str) -> bool {`
- 276: `pub fn restore(root:&str){`

### `src/main.rs`
- 1: `mod Langcompose;`
- 2: `mod ai;`
- 3: `mod helper;`
- 11: `fn main() {`

### `test/i18n.js`
- 14: `export async function setLanguage(lang) {`
- 26: `export function t(str) {`
- 30: `export function getLanguage() {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `Cargo.toml`

- 290 bytes; 13 lines; SHA-256 `7d4c18a23ec9b57c67d7230266901a304d2a60ff063dd7f1673c05879e91c580`.

```toml
[package]
name = "LangCompose"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
regex = "1"
reqwest = { version = "0.12", features = ["json", "blocking"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,034 bytes; 674 lines; SHA-256 `4948cb9492d1e3212330cee80fe7ed556845274c6f44ac9cf57943fd76adbf0f`.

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

LangCompose :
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

    LangCompose Copyright (C) 2026 Ihit R Acharya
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

- 7,018 bytes; 393 lines; SHA-256 `e75a3db102f799f093520646b7e0f02ccf71782c85533b2496d2c2148ae3ddbe`.

````md
<div align="center">

```text
 _                      ____                                      
| |    __ _ _ __   __ _/ ___|___  _ __ ___  _ __   ___  ___  ___ 
| |   / _` | '_ \ / _` | |   / _ \| '_ ` _ \| '_ \ / _ \/ __|/ _ \
| |__| (_| | | | | (_| | |__| (_) | | | | | | |_) | (_) \__ \  __/
|_____\__,_|_| |_|\__, |\____\___/|_| |_| |_| .__/ \___/|___/\___|
                  |___/                     |_|                    
```

# LangCompose

### Lightning-fast Internationalization Migration for JavaScript Projects

[![Rust](https://img.shields.io/badge/Rust-100%25-orange?style=for-the-badge&logo=rust)](https://www.rust-lang.org/)
[![License](https://img.shields.io/badge/License-GPL--3.0-blue?style=for-the-badge)](LICENSE)
[![Platform](https://img.shields.io/badge/Linux-Tested-success?style=for-the-badge&logo=linux)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-Supported-yellow?style=for-the-badge&logo=javascript)]()
[![Status](https://img.shields.io/badge/Status-Production_Ready-brightgreen?style=for-the-badge)]()

*Automatically convert existing JavaScript projects into fully internationalized applications in seconds.*

</div>

---

# Overview

**LangCompose** is a high-performance source-to-source migration tool written in Rust that automatically transforms existing JavaScript projects into localization-ready codebases.

Instead of manually replacing every hardcoded string, LangCompose analyzes your project, wraps strings with your translation helper, generates locale files, and preserves your project structure.

The goal is to reduce an otherwise tedious migration process from hours or days to a single command.

---

# Features

- Fast recursive project scanning
- Automatic string extraction
- Automatic generation of `i18n.js`
- Automatic generation of `locales/`
- Converts hardcoded strings into `t("...")`
- Restorable migration
- Clean rerunnable transformations
- Configurable ignored files/directories
- Configurable output languages
- Zero runtime dependencies
- Written entirely in Rust
- Suitable for medium to very large codebases

---

# Before

```javascript
function Welcome({ name }) {
    return (
        <h1>Hello {name}</h1>
    );
}
```

---

# After

```javascript
function Welcome({ name }) {
    return (
        <h1>{t("Hello ${name}").replace("${name}", name)}</h1>
    );
}
```

Generated locale:

```json
{
    "Hello ${name}": "Hello ${name}"
}
```

---

# Prerequisites

- **Rust** (latest stable version) - for building the project
- **Ollama** with a model installed (default: llama3.2) - for AI-powered translations

Install Ollama:

```bash
# Linux
curl -fsSL https://ollama.com/install.sh | sh

# Pull the default model
ollama pull llama3.2
```

---

# Installation

Clone the repository

```bash
git clone https://github.com/IhitplayzYT/LangCompose
cd LangCompose
```

Build

```bash
cargo build --release
```

The executable will be located at

```text
target/release/langcompose
```

Optionally, add to your PATH:

```bash
export PATH="$PATH:$PWD/target/release"
```

---

# Usage

```bash
langcompose [OPTIONS] <PROJECT_DIRECTORY>
```

## Basic Examples

**Migrate a project (default English locale only):**

```bash
langcompose ./MyProject
```

**Migrate with specific languages:**

Create a `LangCompose` file in your project root:

```text
en
fr
de
ja
hi
```

Then run:

```bash
langcompose ./MyProject
```

**Debug mode (verbose output):**

```bash
langcompose --debug ./MyProject
```

**Use a different Ollama model:**

```bash
langcompose --model=mistral ./MyProject
```

**Restore project to original state:**

```bash
langcompose --restore ./MyProject
```

**Clean migration (restore then rerun):**

```bash
langcompose --clean-run ./MyProject
```

---

# Command Line Options

| Option | Description |
|---------|-------------|
| `-d`, `--debug` | Enable verbose debugging output |
| `-r`, `--restore` | Restore the project to its original state |
| `-c`, `--clean-run` | Restore then immediately rerun LangCompose |
| `-h`, `--help` | Display help |
| `-m`, `--model` | Change the LLM Model for generating translations
---

# Generated Project Structure

```
MyProject
│
├── i18n.js
├── locales
│   ├── en.json
│   ├── fr.json
│   ├── de.json
│   └── ...
│
├── src
│   ├── ...
│
└── ...
```

---

# Configuration

LangCompose recognizes two optional files.

## LangCompose

Defines which locale files should be generated.

Example

```text
en
fr
de
ja
hi
```

---

## .LangIgnore

Files and directories ignored during scanning.

Example

```text
node_modules
dist
build
coverage

.git

*.min.js
*.bundle.js
```

---

# Migration Pipeline

```
Project
    │
    ▼
Recursive Scan
    │
    ▼
String Detection
    │
    ▼
Translation Wrapping
    │
    ▼
Placeholder Detection
    │
    ▼
Locale Generation
    │
    ▼
Generate i18n.js
    │
    ▼
Localization Ready Project
```

---

# Restore Mode

Running

```bash
langcompose --restore MyProject
```

will

- Remove generated locale files
- Remove generated `i18n.js`
- Restore all modified JavaScript files
- Remove all LangCompose artifacts

---

# Clean Run

```bash
langcompose --clean-run MyProject
```

is equivalent to

```text
Restore

↓

Fresh Migration
```

This guarantees that repeated executions always start from a clean state.

---

# Why LangCompose?

Migrating an existing application to internationalization usually involves:

- Locating every user-visible string
- Manually replacing each string with translation function calls
- Creating locale files for each target language
- Keeping placeholders synchronized across translations
- Ensuring consistency across the codebase
- Maintaining project structure

This process can take hours or days for medium to large projects.

**LangCompose automates this entire workflow while preserving your project layout**, reducing the migration time to a single command.

## Key Benefits

- **Speed**: Processes entire codebases in seconds
- **Accuracy**: AI-powered translations with placeholder preservation
- **Safety**: Restorable migrations with `--restore` flag
- **Flexibility**: Configurable ignored files and target languages
- **Zero Runtime Overhead**: Generated code uses simple function calls
- **Template String Support**: Handles JavaScript template literals with variable interpolation

---

# Dependencies

LangCompose uses the following Rust crates:

- **regex** `1` - For pattern matching and string extraction
- **reqwest** `0.12` (with `json` and `blocking` features) - For HTTP requests to Ollama API
- **serde** `1` (with `derive` feature) - For serialization/deserialization
- **serde_json** `1` - For JSON handling

---

# Built With

- Rust (edition 2024)
- Regex
- Serde
- Reqwest

---

# Roadmap

- [ ] TypeScript support improvements
- [ ] JSX parser improvements

---

# License

GPL-3.0-only

---

<div align="center">

### Made with Rust

Fast • Safe • Deterministic

</div>
````

### `src/ai.rs`

- 3,152 bytes; 113 lines; SHA-256 `84a12f9070c6573ee691c41a746a878e69b28852e829a358f6e476bfc4749974`.

```rust
pub mod LLM {
    use crate::helper::Helper::MODEL;
    use reqwest::blocking::Client;
    use serde::{Deserialize, Serialize};
    const source_lang: &str = "english";

    #[derive(Serialize)]
    struct OllamaRequest<'a> {
        model: &'a str,
        prompt: String,
        stream: bool,
    }

    #[derive(Deserialize)]
    struct OllamaResponse {
        response: String,
    }

    pub fn translate_all(
        texts: &[String],
        target_lang: &str,
    ) -> Result<Vec<String>, Box<dyn std::error::Error>> {
        let json_input = serde_json::to_string_pretty(texts)?;

        let prompt = format!(
            r#"You are a professional translator.You can be provided with plain text or format string text

Translate each string from {} to {}.

Rules:
- Preserve array order.
- Return ONLY valid JSON.
- Return a JSON array of strings.
- Do not add explanations.
- Do not add markdown.
- Remove enclosing ``,"",''
- Do not translate numbers.
- Do not modify special characters.
- Do not modify format specifiers.
- Do not modify placeholder variables.
- Keep escaped characters intact.
- I dont need code i want direct translation done by you
- Translate only human-readable text.
- Donot translate contents in ${{}}
- If a word looks like a name or not in the vocabulary assume it as special and translate by pronounciation/dialect
Input:
{}

Output format:
[
  "...",
  "..."
]
"#,
            source_lang, target_lang, json_input
        );

        let req = OllamaRequest {
            model: &MODEL.try_read().unwrap().to_string()[..],
            prompt,
            stream: false,
        };

        let client = Client::new();
        println!("Sending {source_lang} {target_lang} {json_input}");
        let resp: OllamaResponse = client
            .post("http://localhost:11434/api/generate")
            .json(&req)
            .send()?
            .json()?;
        println!("Done");
        println!("{}", resp.response);
        let translated: Vec<String> = serde_json::from_str(resp.response.trim())?;

        Ok(translated)
    }

    pub fn translate(text: &str, target_lang: &str) -> Result<String, Box<dyn std::error::Error>> {
        let prompt = format!(
            r#"You are a professional translator.You are provided with plain text or a javascript style format string

Translate the following text from {} to {}.

Return ONLY the translated text.
If it is a format string donot translate format specifiers or placeholder variable names
Do not translate numbers or special chaecters only alphabets
Do not explain anything.
Do not add quotes.
Do not add markdown.
Make sure the translation is accurate and slang free
TEXT:
{}"#,
            source_lang, target_lang, text
        );

        let req = OllamaRequest {
            model: &MODEL.try_read().unwrap().to_string()[..],
            prompt,
            stream: false,
        };

        let client = Client::new();

        let resp: OllamaResponse = client
            .post("http://localhost:11434/api/generate")
            .json(&req)
            .send()?
            .json()?;

        Ok(resp.response.trim().to_string())
    }
}

```

### `src/helper.rs`

- 4,423 bytes; 144 lines; SHA-256 `442764ce1d20daed846c872e8f436aed49241cc9226896ba9ce9df09e54e6344`.

```rust
pub mod Helper {
    use std::sync::{LazyLock, RwLock};

    #[derive(Debug)]
    pub struct CLI {
        pub dbg_flag: bool,
        pub proj_dir: String,
        pub restore: bool,
        pub clean_run: bool,
    }

    const OK: i32 = 0;
    const ERR: i32 = 1;
    pub static MODEL: LazyLock<RwLock<String>> =
        LazyLock::new(|| RwLock::new("llama3.2".to_string()));
    const DBG_STR: &str = "
LangCompose - Fast JavaScript i18n Migration Tool

USAGE:
    LangCompose [OPTIONS] <PROJECT_DIR>

DESCRIPTION:
    LangCompose scans a JavaScript project, extracts hardcoded strings,
    wraps them with the translation function defined in i18n.js, generates
    translation locale files, and produces a ready-to-use multilingual
    project with minimal manual effort.

    During a normal run LangCompose will:
      • Scan the project recursively.
      • Detect translatable string literals.
      • Generate an i18n.js helper in the project root.
      • Wrap discovered strings using t(\"...\") macro.
      • Create a locales/ directory containing generated translations.

OPTIONS:
    -d, --debug
        Enable verbose debugging output.

    -r, --restore
        Restore the project to its original state by:
          • Removing generated locales.
          • Removing generated i18n.js.
          • Reverting modified source files.
          • Removing all LangCompose-generated changes.

    -m, --model
        Change the LLM model to be used

    -c, --clean-run
        Performs a clean migration by first executing --restore and then
        running LangCompose again on the project.

    -h, --help
        Display this help message and exit.

PROJECT DIRECTORY:
    The project directory may optionally contain:

      LangCompose
          Configuration file describing which language locales should
          be generated.

      .LangIgnore
          Lists directories and files that should be ignored while
          scanning the project.

EXAMPLES:
    langcompose ./MyProject

    langcompose --debug ./MyProject

    langcompose --restore ./MyProject

    langcompose --clean-run ./MyProject

OUTPUT:
    PROJECT/
    ├── i18n.js          Generated translation helper
    ├── locales/         Generated locale JSON files
    └── ...              Source files updated to use t(\"...\")

EXIT STATUS:
    0    Success
    else    Error during processing

-> LangCompose works with template strings as well
-> A background local instance of Ollama llama3.2 is required for generating the translations
For more information, visit:
https://github.com/IhitplayzYT/LangCompose
Author: Ihit Acharya
";

    impl CLI {
        pub fn new() -> CLI {
            Self {
                dbg_flag: false,
                proj_dir: String::new(),
                restore: false,
                clean_run: false,
            }
        }

        pub fn Parse_Args(&mut self) {
            let args = std::env::args().collect::<Vec<String>>();
            for i in &args {
                let i = i.trim();
                if &i[..] == "-d" || &i[..] == "--debug" || &i[..] == "-D" || &i[..] == "--DEBUG" {
                    self.dbg_flag = true;
                } else if &i[..] == "-r"
                    || &i[..] == "--restore"
                    || &i[..] == "-R"
                    || &i[..] == "--RESTORE"
                {
                    self.restore = true;
                } else if &i[..] == "-c"
                    || &i[..] == "--clean-run"
                    || &i[..] == "-C"
                    || &i[..] == "--CLEAN-RUN"
                {
                    self.clean_run = true;
                } else if &i[..] == "-h"
                    || &i[..] == "--help"
                    || &i[..] == "-H"
                    || &i[..] == "--HELP"
                {
                    self.clean_run = true;
                } else if i[..].starts_with("-m=")
                    || i[..].starts_with("--model=")
                    || i[..].starts_with("-M=")
                    || i[..].starts_with("--MODEL=")
                {
                    *MODEL.try_write().unwrap() = i[i.find("=").unwrap() + 1..].to_string();
                } else {
                    self.proj_dir = i.to_string();
                }
            }
        }
    }

    pub fn Help() {
        println!("{DBG_STR:?}");
        std::process::exit(OK);
    }
}
```

### `src/Langcompose.rs`

- 9,601 bytes; 311 lines; SHA-256 `560eeab6233ebbff440dd95edbfda98764279d5253062e7db9e52230081536b6`.

```rust
pub mod LangCompose {

    use std::{
        collections::{HashMap, HashSet}, fmt::format, fs, path::{Path, PathBuf}, process::exit, sync::{LazyLock, RwLock},
    };

    use regex::Regex;

static UNIQUE_MAP: LazyLock<RwLock<HashSet<String>>> = LazyLock::new(|| RwLock::new(HashSet::new()));

pub fn is_added(word:&str) -> bool{
    UNIQUE_MAP.try_read().unwrap().contains(word)
}

pub fn add(word:&str){
    UNIQUE_MAP.try_write().unwrap().insert(word.to_string());
}

pub fn remove(word:&str){
    UNIQUE_MAP.try_write().unwrap().remove(word);
}





    pub fn get_i18n(langs: Vec<String>) -> String {
        format!(
            "
const locales = {{
{},
}};

let translations = {{}};
let currentLang = \"en\";

export async function setLanguage(lang) {{
    if (!locales[lang]) {{
        lang = \"en\";
    }}

    const module = await locales[lang]();
    translations = module.default;
    currentLang = lang;

    localStorage.setItem(\"language\", lang);
}}

export function t(str) {{
    return translations[str] ?? str;
}}

export function getLanguage() {{
    return currentLang;
}}
",
            langs
                .iter()
                .map(|x| format!("{x}: () => import(\"./locales/{x}.json\")"))
                .collect::<Vec<String>>()
                .join(",\n")
        )
    }

    pub fn build_i18n(root: &str, langs: Vec<String>) {
        fs::write(Path::new(root).join("i18n.js"), get_i18n(langs)).unwrap();
    }

    pub fn extract_strs(fpath: &str) -> Vec<String> {
    let text = std::fs::read_to_string(fpath).unwrap();
    let re = Regex::new(r#"(?:^|[^\[])("[^"]*[a-zA-Z][^"]*"|'[^']*[a-zA-Z][^']*'|`[^`]*[a-zA-Z][^`]*`)"#).unwrap();
    re.captures_iter(&text)
        .map(|cap| cap[1].to_string())
        .collect()
}

    pub fn get_strings(root_dir: &str, ignores: &HashSet<String>) -> Vec<(String, Vec<String>)> {
        let mut ret = Vec::new();
        std::fs::read_dir(root_dir).unwrap().for_each(|x| {
            let k = x.unwrap();
            if !ignores.contains(k.path().to_str().unwrap()) {
                if k.path().is_dir() {
                    ret.append(&mut get_strings(k.path().to_str().unwrap(), ignores))
                } else {
                    ret.push((
                        k.path().to_str().unwrap().to_string(),
                        extract_strs(k.path().to_str().unwrap()),
                    ));
                }
            }
        });
        ret
    }

    pub fn get_langs(root: &str) -> Vec<String> {
        let fpath = Path::new(root).join("LangCompose");
        if fpath.is_file() {
            std::fs::read_to_string(fpath)
                .unwrap().trim()

                .split("\n")
                .map(|x| x.to_string())
                .collect::<Vec<String>>()
        } else {
            return vec![];
        }
    }

    pub fn get_langignore(root: &str) -> Vec<String> {
        let fpath = Path::new(root).join(".LangIgnore");
        let root_path = Path::new(root);
        let k;
        if fpath.is_file() {
            k = Some(
                std::fs::read_to_string(fpath)
                    .unwrap().trim()
                    .split("\n")
                    .map(|x| x.to_string())
                    .collect::<Vec<String>>(),
            );
        } else {
            return vec![];
        }
        if let Some(pnames) = k {
            return pnames
                .iter()
                .map(|x| {
                    let mo = Path::new(x);
                    if mo.is_absolute() {
                        mo.to_str().unwrap().to_string()
                    } else {
                        root_path.join(mo).to_str().unwrap().to_string()
                    }
                })
                .collect();
        }
        vec![]
    }

    pub fn build_dir(
        root: &str,
        og: &Vec<String>,
        lang_maps: Option<&HashMap<String, Vec<String>>>,
        langs: Option<&Vec<String>>,
    ) -> std::io::Result<()> {
        let bpath = Path::new(root).join("locales/");
        if !bpath.is_dir() {
         std::fs::create_dir(bpath.clone()).unwrap()
        }
            if let Some(x) = lang_maps {
                x.iter().for_each(|(a, b)| {
                    let fpath = bpath.join(a.to_string() + ".json");
                    let mut buff = "{".to_string();
                    for (old, new) in og.iter().zip(b.iter()) {
                        if is_added(old) {
                            continue;
                        }
                        let mut old = old[1..].to_string();
                        old.pop();
                        buff += &format!("\"{old}\":\"{new}\",\n");
                        add(&old[..]);
                    }
                    if buff.len() > 2 {
                        buff.pop();
                        buff.pop();
                    }
                    buff += "\n}";
                    if Path::new(&fpath).is_file(){
                        let mut old = fs::read_to_string(fpath.clone()).unwrap(); 
                        old.pop();
                        old.pop();
                        old += ",\n";
                        buff = old + &buff[1..];
                    }
                    fs::write(fpath, buff).unwrap();
                });
            }
            if let Some(x) = langs {
                let fpath = bpath.join("temp.json");
                let mut buff = "{".to_string();
                for word in x {
                    buff += &format!("\"{word}\":\"\",\n");
                }
                if buff.len() > 2 {
                    buff.pop();
                    buff.pop();
                }
                buff += "\n}";
                fs::write(fpath, buff).unwrap();
            }

        Ok(())
    }

    pub fn i18n_import_path(project_root: &Path, file_path: &Path) -> String {
        let file_dir = file_path.parent().unwrap();

        let relative = file_dir.strip_prefix(project_root).unwrap();

        let depth = relative.components().count();

        let mut path = PathBuf::new();

        if depth == 0 {
            path.push("./i18n.js");
        } else {
            for _ in 0..depth {
                path.push("..");
            }
            path.push("i18n.js");
        }

        path.to_string_lossy().replace('\\', "/")
    }

    pub fn convert_template_literal(s: &str) -> String {
        let re = Regex::new(r"\$\{([A-Za-z_][A-Za-z0-9_]*)\}").unwrap();

        let mut out = format!("t(\"{}\")", s);

        for cap in re.captures_iter(s) {
            let name = &cap[1];
            out.push_str(&format!("\n    .replace(\"${{{}}}\", {})", name, name));
        }

        out
    }

    pub fn update_files(root: &str, fmap: Vec<(String, Vec<String>)>) {
        for (fpath, list) in &fmap {
            let mut buff = std::fs::read_to_string(fpath.clone()).unwrap();
            for i in list {
                if i.starts_with("`") {
                    let mut i = (&i[1..]).to_string();
                    i.pop();
                    buff = buff.replace(&i[..], &convert_template_literal(&i[..])[..]);
                } else {
                    let mut m = (&i[1..]).to_string();
                    m.pop().unwrap();
                    buff = buff.replace(i, &format!("t(\"{m}\")",)[..]);
                }
            }
            let updated = format!(
                "import {{ setLanguage, t, getLanguage}} from \"{}\";\n",
                i18n_import_path(Path::new(root), Path::new(fpath))
            ) + &buff;
            fs::write(fpath, updated).unwrap();
        }
    }


fn find_fn_t(text: &str) -> Vec<usize> {
    let re = Regex::new(r#"t\("([^"\\]|\\.)*"\)"#).unwrap();

    re.find_iter(text)
        .map(|m| m.start())
        .collect()
}

fn remove_replaces(s: &str) -> String {
    let re = Regex::new(
        r#"(?m)^[ \t]*\.replace\("\$\{[^"]+\}",\s*[^)]+\)\r?\n?"#
    ).unwrap();

    re.replace_all(s, "").into_owned()
}


static PLACEHOLDER_RE: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r"\$\{[^}]+\}").unwrap());

fn contains_placeholder(s: &str) -> bool {
    PLACEHOLDER_RE.is_match(s)
}

    pub fn restore(root:&str){
        fs::remove_dir(Path::new(root).join("locales")).unwrap();
        fs::remove_file(Path::new(root).join("i18n.js")).unwrap();
        fs::read_dir(Path::new(root)).unwrap().for_each(|x| {
            let dirent = x.unwrap();
            if dirent.path().is_dir(){
                restore(dirent.path().to_str().unwrap());
            }else if dirent.path().is_file(){
               let mut buff = remove_replaces(&fs::read_to_string(dirent.path()).unwrap()[..]);
            if let Some(i_idx) = buff.find("import { setLanguage, t, getLanguage} from "){
                let i_end = buff[i_idx..].find(";").unwrap();
                buff = buff.replace(&buff[i_idx..i_idx+i_end+1 + if buff[i_idx+i_end+2..].starts_with("\n") {1}else{0}],"");
                


            find_fn_t(&buff[..]).into_iter().for_each(|idx| {
                let start = idx;
                let fn_t_end = &buff[start..].find(")").unwrap();
                let old = &buff[start..fn_t_end+1];
                let mut new = (&old[2..]).to_string();
                new.pop();
                if contains_placeholder(&new[..]){
                new = format!("`{}`",&new[1..new.len()-1]);
                }
                buff = buff.replace(old,&new);
            });
            fs::write(dirent.path(), buff).unwrap();
        }
            }else{
                std::process::exit(2);
            }
        });

    }
}
 
```

### `src/main.rs`

- 2,440 bytes; 68 lines; SHA-256 `8c755bdb55969e6934fda934f4ad9b6be25d14f4c93b46b4503e7d5afa292607`.

```rust
mod Langcompose;
mod ai;
mod helper;
use std::collections::{HashMap, HashSet};

use crate::ai::LLM::translate_all;
use Langcompose::LangCompose;
use helper::Helper;


fn main() {
    let mut clargs = Helper::CLI::new();
    clargs.Parse_Args();
    if !clargs.proj_dir.ends_with("/") {
        clargs.proj_dir += "/";
    }
    if clargs.dbg_flag {
        println!("{clargs:?}");
    }
    
    match (clargs.restore,clargs.clean_run){
        (true,true) | (false,true) => {LangCompose::restore(&clargs.proj_dir[..]);},
        (true,false) => {LangCompose::restore(&clargs.proj_dir[..]);std::process::exit(0);},
        (false,false) => {}
    }

    let mut ignores = LangCompose::get_langignore(&clargs.proj_dir)
        .into_iter()
        .collect::<HashSet<String>>();
    ignores.insert(format!("{}LangCompose", clargs.proj_dir));
    ignores.insert(format!("{}.LangIgnore", clargs.proj_dir));
    ignores.insert(format!("{}i18n.js", clargs.proj_dir));
    ignores.insert(format!("{}locales", clargs.proj_dir));
    println!("{ignores:?}");
    let langs = LangCompose::get_langs(&clargs.proj_dir[..]);
    let words = LangCompose::get_strings(&clargs.proj_dir[..], &ignores);
    let all_words: Vec<String> = words
        .iter()
        .flat_map(|(_, inner)| inner.iter().cloned())
        .collect();
    if langs.is_empty() {
        // Do mkdir apatht root proj then create an empty value kv dict json
        LangCompose::build_dir(&clargs.proj_dir[..], &all_words, None, Some(&all_words)).unwrap();
        LangCompose::build_i18n(&clargs.proj_dir[..], langs);
    } else {
        for (fname, strings) in &words.clone() {
            let ret: Vec<Vec<String>> = langs
                .iter()
                .map(|x| translate_all(strings, x).unwrap())
                .collect();
            if ret.len() != langs.len() {
                println!("Some Languages weren't recognised");
                std::process::exit(1);
            }

            let ret: HashMap<String, Vec<String>> = langs
                .clone()
                .into_iter()
                .zip(ret.clone().into_iter())
                .into_iter()
                .collect();
            LangCompose::build_dir(&clargs.proj_dir[..], &all_words, Some(&ret), None).unwrap();
        }

            LangCompose::build_i18n(&clargs.proj_dir[..], langs.clone());
            LangCompose::update_files(&clargs.proj_dir[..],words.clone());
    }
}
```

### `test/.LangIgnore`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `test/bad_dir/test.js`

- 202 bytes; 6 lines; SHA-256 `ebe413e0ded83d50bc2040980721b2fca6cc8a3dbf13d47f6d5b7438910958b3`.

```js
import { setLanguage, t, getLanguage} from "../i18n.js";
let name = t("ihit");
console.log(t("hello"));
console.log(t("hello %s"), ihit);
console.log(t("`hello ${name}`")
    .replace("${name}", name))
```

### `test/i18n.js`

- 673 bytes; 32 lines; SHA-256 `8c1c14885baec0071143145d25a3e91ffd0179f245e982a477c0832581520c90`.

```js

const locales = {
fr: () => import("./locales/fr.json"),
en: () => import("./locales/en.json"),
ge: () => import("./locales/ge.json"),
hi: () => import("./locales/hi.json"),
ru: () => import("./locales/ru.json"),
ja: () => import("./locales/ja.json"),
};

let translations = {};
let currentLang = "en";

export async function setLanguage(lang) {
    if (!locales[lang]) {
        lang = "en";
    }

    const module = await locales[lang]();
    translations = module.default;
    currentLang = lang;

    localStorage.setItem("language", lang);
}

export function t(str) {
    return translations[str] ?? str;
}

export function getLanguage() {
    return currentLang;
}
```

### `test/LangCompose`

- 18 bytes; 6 lines; SHA-256 `dd4a3a1cf029a7b621b0220980a203785f8f4214af4a743f7e1e0d94512ae65f`.

```text
fr
en
ge
hi
ru
ja
```

### `test/locales/en.json`

- 162 bytes; 9 lines; SHA-256 `6da195c61d06119eb56323fc0a009e48b85a786c3d2435d808f6aab1a378382f`.

```json
{
"ihit":"i hit",
"hello":"hello",
"hello %s":"hello %s",
"hello ${name}":"hello name",
"hello":"Bye",
"hello %s":"Bye %s",
"hello ${name}":"bye ${name} ${age}"
}
```

### `test/locales/fr.json`

- 192 bytes; 9 lines; SHA-256 `00d30970fcc1be587d0103ad42fa98a51edcd27ec460671810f8a3b989f47ff9`.

```json
{"ihit":"hiit",
"hello":"bonjour",
"hello %s":"bonjour %s",
"hello ${name}":"bonjour {name}",
"ihit":"hi",
"hello":"au revoir",
"hello %s":"au revoir %s",
"hello ${name}":"au revoir nom age"
}
```

### `test/locales/ge.json`

- 181 bytes; 9 lines; SHA-256 `9af1001a5dbc34f5d8dfeaa31fb9f499e467c8640c5c41c3dfbaece397210da7`.

```json
{"ihit":"ihit",
"hello":"hello",
"hello %s":"hello %s",
"hello ${name}":"hello name",
"ihit":"İhit",
"hello":"Vefat",
"hello %s":"Vefat %s",
"hello ${name}":"Vefat ${ad} ${yaş}"
}
```

### `test/locales/hi.json`

- 277 bytes; 9 lines; SHA-256 `8c6c7bfc9b97a0feacc8faf3be286439fbaa5607ff2b57e9e9eeb3b9f11a719a`.

```json
{"ihit":"इहित",
"hello":"नमस्ते",
"hello %s":"नमस्ते %s",
"hello ${name}":"हेलो ${name}",
"ihit":"इहित",
"hello":"नमस्ते",
"hello %s":"चलो",
"hello ${name}":"अभिवादन ${नाम} ${उम्र}"
}
```

### `test/locales/ja.json`

- 227 bytes; 9 lines; SHA-256 `805c226af95a0b19f3e8ed8a8852a6af7f5a40f918e541200cbd5e461693c577`.

```json
{"ihit":"いひつ",
"hello":"こんにちは",
"hello %s":"こんにちは %s",
"hello ${name}":"こんにちは ${name}",
"ihit":"はいと",
"hello":"バイ",
"hello %s":"バイ %s",
"hello ${name}":"バイ ${name} ${age}"
}
```

### `test/locales/ru.json`

- 195 bytes; 9 lines; SHA-256 `5fbfe31fcc9ed7fc105d816bda7dd907aa4e5f854e89e45ba1e0ce279d9972f7`.

```json
{"ihit":"ihit",
"hello":"zdravstvuyte",
"hello %s":"zdravstvuye %s",
"hello ${name}":"Privyet {name}",
"ihit":"ihit",
"hello":"bye",
"hello %s":"bye %s",
"hello ${name}":"`bye` ${name} ${age}`"
}
```

### `test/test.js`

- 244 bytes; 9 lines; SHA-256 `73b0bf4c1e845c6bd9b2d46e0905a531981dfcd50ed89306d40579ddb336a2d7`.

```js
import { setLanguage, t, getLanguage} from "./i18n.js";
let name = t("ihit");
let age = 18
console.log(t("bye"));
console.log(t("bye %s"), name);
console.log(t("`bye ${name} ${age}`")
    .replace("${name}", name)
    .replace("${age}", age))

```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 37,212 bytes; 1,474 lines; SHA-256 `0e936ebf70951e44504796033cae876867175ba54fc24de6c5a53dd2ce32c7a1`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "LangCompose"
version = "0.1.0"
dependencies = [
 "regex",
 "reqwest",
 "serde",
 "serde_json",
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
name = "atomic-waker"
version = "1.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1505bd5d3d116872e7271a6d4e16d81d0c8570876c8de68093a09ac269d8aac0"

[[package]]
name = "base64"
version = "0.22.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72b3254f16251a8381aa12e40e3c4d2f0199f8c6508fbecb9d91f575e0fbb8c6"

[[package]]
name = "bitflags"
version = "2.13.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b4388bee8683e3d04af747c73422af53102d2bd24d9eadb6cbc100baef4b43f8"

[[package]]
name = "bumpalo"
version = "3.20.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72f5acc6cb2ba439de613abc23857ec3d78374d8ed5ac84e9d11336e87da8649"

[[package]]
name = "bytes"
version = "1.12.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ae3f5d315924270530207e2a68396c3cc547f6dca3fbdca317cfb1a51edb593"

[[package]]
name = "cc"
version = "1.2.65"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e228eec9be7c17ccb640b59b36a5cd805ea2a564a4c5e162c2f659fea30d3b96"
dependencies = [
 "find-msvc-tools",
 "shlex",
]

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "core-foundation"
version = "0.9.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "91e195e091a93c46f7102ec7818a2aa394e1e1771c3ab4825963fa03e45afb8f"
dependencies = [
 "core-foundation-sys",
 "libc",
]

[[package]]
name = "core-foundation"
version = "0.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b2a6cd9ae233e7f62ba4e9353e81a88df7fc8a5987b8d445b4d90c879bd156f6"
dependencies = [
 "core-foundation-sys",
 "libc",
]

[[package]]
name = "core-foundation-sys"
version = "0.8.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "773648b94d0e5d620f64f280777445740e61fe701025087ec8b57f45c791888b"

[[package]]
name = "displaydoc"
version = "0.2.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ac70aa55017e108007fbaf5aa0f54b021c98f92ff8af59d42eda9da96e3dd4f"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]

[[package]]
name = "encoding_rs"
version = "0.8.35"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "75030f3c4f45dafd7586dd6780965a8c7e8e285a5ecb86713e63a79c5b2766f3"
dependencies = [
 "cfg-if",
]

[[package]]
name = "equivalent"
version = "1.0.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "877a4ace8713b0bcf2a4e7eec82529c029f1d0619886d18145fea96c3ffe5c0f"

[[package]]
name = "errno"
version = "0.3.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "39cab71617ae0d63f51a36d69f866391735b51691dbda63cf6f96d042b63efeb"
dependencies = [
 "libc",
 "windows-sys 0.61.2",
]

[[package]]
name = "fastrand"
version = "2.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9f1f227452a390804cdb637b74a86990f2a7d7ba4b7d5693aac9b4dd6defd8d6"

[[package]]
name = "find-msvc-tools"
version = "0.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5baebc0774151f905a1a2cc41989300b1e6fbb29aff0ceffa1064fdd3088d582"

[[package]]
name = "fnv"
version = "1.0.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3f9eec918d3f24069decb9af1554cad7c880e2da24a9afd88aca000531ab82c1"

[[package]]
name = "foreign-types"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f6f339eb8adc052cd2ca78910fda869aefa38d22d5cb648e6485e4d3fc06f3b1"
dependencies = [
 "foreign-types-shared",
]

[[package]]
name = "foreign-types-shared"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "00b0228411908ca8685dba7fc2cdd70ec9990a6e753e89b6ac91a84c40fbaf4b"

[[package]]
name = "form_urlencoded"
version = "1.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cb4cb245038516f5f85277875cdaa4f7d2c9a0fa0468de06ed190163b1581fcf"
dependencies = [
 "percent-encoding",
]

[[package]]
name = "futures-channel"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "07bbe89c50d7a535e539b8c17bc0b49bdb77747034daa8087407d655f3f7cc1d"
dependencies = [
 "futures-core",
 "futures-sink",
]

[[package]]
name = "futures-core"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7e3450815272ef58cec6d564423f6e755e25379b217b0bc688e295ba24df6b1d"

[[package]]
name = "futures-io"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cecba35d7ad927e23624b22ad55235f2239cfa44fd10428eecbeba6d6a717718"

[[package]]
name = "futures-sink"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c39754e157331b013978ec91992bde1ac089843443c49cbc7f46150b0fad0893"

[[package]]
name = "futures-task"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "037711b3d59c33004d3856fbdc83b99d4ff37a24768fa1be9ce3538a1cde4393"

[[package]]
name = "futures-util"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "389ca41296e6190b48053de0321d02a77f32f8a5d2461dd38762c0593805c6d6"
dependencies = [
 "futures-core",
 "futures-io",
 "futures-sink",
 "futures-task",
 "memchr",
 "pin-project-lite",
 "slab",
]

[[package]]
name = "getrandom"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ff2abc00be7fca6ebc474524697ae276ad847ad0a6b3faa4bcb027e9a4614ad0"
dependencies = [
 "cfg-if",
 "libc",
 "wasi",
]

[[package]]
name = "getrandom"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "300e883d756b2e4ec94e02791f39b04b522276138852cfc41d9fb7e904106099"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi",
]

[[package]]
name = "h2"
version = "0.4.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6cb093c84e8bd9b188d4c4a8cb6579fc016968d14c99882163cd3ff402a4f155"
dependencies = [
 "atomic-waker",
 "bytes",
 "fnv",
 "futures-core",
 "futures-sink",
 "http",
 "indexmap",
 "slab",
 "tokio",
 "tokio-util",
 "tracing",
]

[[package]]
name = "hashbrown"
version = "0.17.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed5909b6e89a2db4456e54cd5f673791d7eca6732202bbf2a9cc504fe2f9b84a"

[[package]]
name = "http"
version = "1.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6970f50e31d6fc17d3fa27329444bfa74e196cf62e95052a3f6fee181dba6425"
dependencies = [
 "bytes",
 "itoa",
]

[[package]]
name = "http-body"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1efedce1fb8e6913f23e0c92de8e62cd5b772a67e7b3946df930a62566c93184"
dependencies = [
 "bytes",
 "http",
]

[[package]]
name = "http-body-util"
version = "0.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b021d93e26becf5dc7e1b75b1bed1fd93124b374ceb73f43d4d4eafec896a64a"
dependencies = [
 "bytes",
 "futures-core",
 "http",
 "http-body",
 "pin-project-lite",
]

[[package]]
name = "httparse"
version = "1.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6dbf3de79e51f3d586ab4cb9d5c3e2c14aa28ed23d180cf89b4df0454a69cc87"

[[package]]
name = "hyper"
version = "1.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "55281c53a1894c864990125767da440a4e630446785086f52523b20033b74498"
dependencies = [
 "atomic-waker",
 "bytes",
 "futures-channel",
 "futures-core",
 "h2",
 "http",
 "http-body",
 "httparse",
 "itoa",
 "pin-project-lite",
 "smallvec",
 "tokio",
 "want",
]

[[package]]
name = "hyper-rustls"
version = "0.27.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "33ca68d021ef39cf6463ab54c1d0f5daf03377b70561305bb89a8f83aab66e0f"
dependencies = [
 "http",
 "hyper",
 "hyper-util",
 "rustls",
 "tokio",
 "tokio-rustls",
 "tower-service",
]

[[package]]
name = "hyper-tls"
version = "0.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "70206fc6890eaca9fde8a0bf71caa2ddfc9fe045ac9e5c70df101a7dbde866e0"
dependencies = [
 "bytes",
 "http-body-util",
 "hyper",
 "hyper-util",
 "native-tls",
 "tokio",
 "tokio-native-tls",
 "tower-service",
]

[[package]]
name = "hyper-util"
version = "0.1.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "96547c2556ec9d12fb1578c4eaf448b04993e7fb79cbaad930a656880a6bdfa0"
dependencies = [
 "base64",
 "bytes",
 "futures-channel",
 "futures-util",
 "http",
 "http-body",
 "hyper",
 "ipnet",
 "libc",
 "percent-encoding",
 "pin-project-lite",
 "socket2",
 "system-configuration",
 "tokio",
 "tower-service",
 "tracing",
 "windows-registry",
]

[[package]]
name = "icu_collections"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2984d1cd16c883d7935b9e07e44071dca8d917fd52ecc02c04d5fa0b5a3f191c"
dependencies = [
 "displaydoc",
 "potential_utf",
 "utf8_iter",
 "yoke",
 "zerofrom",
 "zerovec",
]

[[package]]
name = "icu_locale_core"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92219b62b3e2b4d88ac5119f8904c10f8f61bf7e95b640d25ba3075e6cac2c29"
dependencies = [
 "displaydoc",
 "litemap",
 "tinystr",
 "writeable",
 "zerovec",
]

[[package]]
name = "icu_normalizer"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c56e5ee99d6e3d33bd91c5d85458b6005a22140021cc324cea84dd0e72cff3b4"
dependencies = [
 "icu_collections",
 "icu_normalizer_data",
 "icu_properties",
 "icu_provider",
 "smallvec",
 "zerovec",
]

[[package]]
name = "icu_normalizer_data"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "da3be0ae77ea334f4da67c12f149704f19f81d1adf7c51cf482943e84a2bad38"

[[package]]
name = "icu_properties"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bee3b67d0ea5c2cca5003417989af8996f8604e34fb9ddf96208a033901e70de"
dependencies = [
 "icu_collections",
 "icu_locale_core",
 "icu_properties_data",
 "icu_provider",
 "zerotrie",
 "zerovec",
]

[[package]]
name = "icu_properties_data"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e2bbb201e0c04f7b4b3e14382af113e17ba4f63e2c9d2ee626b720cbce54a14"

[[package]]
name = "icu_provider"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "139c4cf31c8b5f33d7e199446eff9c1e02decfc2f0eec2c8d71f65befa45b421"
dependencies = [
 "displaydoc",
 "icu_locale_core",
 "writeable",
 "yoke",
 "zerofrom",
 "zerotrie",
 "zerovec",
]

[[package]]
name = "idna"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3b0875f23caa03898994f6ddc501886a45c7d3d62d04d2d90788d47be1b1e4de"
dependencies = [
 "idna_adapter",
 "smallvec",
 "utf8_iter",
]

[[package]]
name = "idna_adapter"
version = "1.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cb68373c0d6620ef8105e855e7745e18b0d00d3bdb07fb532e434244cdb9a714"
dependencies = [
 "icu_normalizer",
 "icu_properties",
]

[[package]]
name = "indexmap"
version = "2.14.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d466e9454f08e4a911e14806c24e16fba1b4c121d1ea474396f396069cf949d9"
dependencies = [
 "equivalent",
 "hashbrown",
]

[[package]]
name = "ipnet"
version = "2.12.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d98f6fed1fde3f8c21bc40a1abb88dd75e67924f9cffc3ef95607bad8017f8e2"

[[package]]
name = "itoa"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f42a60cbdf9a97f5d2305f08a87dc4e09308d1276d28c869c684d7777685682"

[[package]]
name = "js-sys"
version = "0.3.102"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "03d04c30968dffe80775bd4d7fb676131cd04a1fb46d2686dbffbaec2d9dfd31"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

[[package]]
name = "libc"
version = "0.2.186"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "68ab91017fe16c622486840e4c83c9a37afeff978bd239b5293d61ece587de66"

[[package]]
name = "linux-raw-sys"
version = "0.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32a66949e030da00e8c7d4434b251670a91556f4144941d37452769c25d58a53"

[[package]]
name = "litemap"
version = "0.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92daf443525c4cce67b150400bc2316076100ce0b3686209eb8cf3c31612e6f0"

[[package]]
name = "log"
version = "0.4.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ceec5bc11778974d1bcb055b18002eba7f4b3518b6a0081b3af5f21666da9ad"

[[package]]
name = "memchr"
version = "2.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "88904434abc2901f197fe8cc55f0445e7ded921dba5911dad2e2b39b48e663c4"

[[package]]
name = "mime"
version = "0.3.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6877bb514081ee2a7ff5ef9de3281f14a4dd4bceac4c09388074a6b5df8a139a"

[[package]]
name = "mio"
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "02bd0af71c67b473010cbbc60715ee815645a4dc942899111f494b4b737d6fda"
dependencies = [
 "libc",
 "wasi",
 "windows-sys 0.61.2",
]

[[package]]
name = "native-tls"
version = "0.2.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "465500e14ea162429d264d44189adc38b199b62b1c21eea9f69e4b73cb03bbf2"
dependencies = [
 "libc",
 "log",
 "openssl",
 "openssl-probe",
 "openssl-sys",
 "schannel",
 "security-framework",
 "security-framework-sys",
 "tempfile",
]

[[package]]
name = "once_cell"
version = "1.21.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9f7c3e4beb33f85d45ae3e3a1792185706c8e16d043238c593331cc7cd313b50"

[[package]]
name = "openssl"
version = "0.10.81"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "77823a27f0babb03091cb9ed9ef80af3b39dbc82f97e8fa530374b7dafd87a45"
dependencies = [
 "bitflags",
 "cfg-if",
 "foreign-types",
 "libc",
 "openssl-macros",
 "openssl-sys",
]

[[package]]
name = "openssl-macros"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a948666b637a0f465e8564c73e89d4dde00d72d4d473cc972f390fc3dcee7d9c"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]

[[package]]
name = "openssl-probe"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7c87def4c32ab89d880effc9e097653c8da5d6ef28e6b539d313baaacfbafcbe"

[[package]]
name = "openssl-sys"
version = "0.9.117"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b47e7e6bb2c38cd930d25a23b40fa52e068c10e85f3e03a7f5ba5aaca5713695"
dependencies = [
 "cc",
 "libc",
 "pkg-config",
 "vcpkg",
]

[[package]]
name = "percent-encoding"
version = "2.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b4f627cb1b25917193a259e49bdad08f671f8d9708acfd5fe0a8c1455d87220"

[[package]]
name = "pin-project-lite"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a89322df9ebe1c1578d689c92318e070967d1042b512afbe49518723f4e6d5cd"

[[package]]
name = "pkg-config"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "19f132c84eca552bf34cab8ec81f1c1dcc229b811638f9d283dceabe58c5569e"

[[package]]
name = "potential_utf"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0103b1cef7ec0cf76490e969665504990193874ea05c85ff9bab8b911d0a0564"
dependencies = [
 "zerovec",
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
version = "1.0.46"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dfbc457d0c7a0759a614551b11a6409e5951f6c7537be1f1b7682b9ae9230368"
dependencies = [
 "proc-macro2",
]

[[package]]
name = "r-efi"
version = "6.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8dcc9c7d52a811697d2151c701e0d08956f92b0e24136cf4cf27b57a6a0d9bf"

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
name = "reqwest"
version = "0.12.28"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "eddd3ca559203180a307f12d114c268abf583f59b03cb906fd0b3ff8646c1147"
dependencies = [
 "base64",
 "bytes",
 "encoding_rs",
 "futures-channel",
 "futures-core",
 "futures-util",
 "h2",
 "http",
 "http-body",
 "http-body-util",
 "hyper",
 "hyper-rustls",
 "hyper-tls",
 "hyper-util",
 "js-sys",
 "log",
 "mime",
 "native-tls",
 "percent-encoding",
 "pin-project-lite",
 "rustls-pki-types",
 "serde",
 "serde_json",
 "serde_urlencoded",
 "sync_wrapper",
 "tokio",
 "tokio-native-tls",
 "tower",
 "tower-http",
 "tower-service",
 "url",
 "wasm-bindgen",
 "wasm-bindgen-futures",
 "web-sys",
]

[[package]]
name = "ring"
version = "0.17.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a4689e6c2294d81e88dc6261c768b63bc4fcdb852be6d1352498b114f61383b7"
dependencies = [
 "cc",
 "cfg-if",
 "getrandom 0.2.17",
 "libc",
 "untrusted",
 "windows-sys 0.52.0",
]

[[package]]
name = "rustix"
version = "1.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6fe4565b9518b83ef4f91bb47ce29620ca828bd32cb7e408f0062e9930ba190"
dependencies = [
 "bitflags",
 "errno",
 "libc",
 "linux-raw-sys",
 "windows-sys 0.61.2",
]

[[package]]
name = "rustls"
version = "0.23.41"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6b92b125634d9b795e7beca796cc790df15a7fb38323bf3196fda83292d06b1f"
dependencies = [
 "once_cell",
 "rustls-pki-types",
 "rustls-webpki",
 "subtle",
 "zeroize",
]

[[package]]
name = "rustls-pki-types"
version = "1.14.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "30a7197ae7eb376e574fe940d068c30fe0462554a3ddbe4eca7838e049c937a9"
dependencies = [
 "zeroize",
]

[[package]]
name = "rustls-webpki"
version = "0.103.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "61c429a8649f110dddef65e2a5ad240f747e85f7758a6bccc7e5777bd33f756e"
dependencies = [
 "ring",
 "rustls-pki-types",
 "untrusted",
]

[[package]]
name = "rustversion"
version = "1.0.22"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b39cdef0fa800fc44525c84ccb54a029961a8215f9619753635a9c0d2538d46d"

[[package]]
name = "ryu"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9774ba4a74de5f7b1c1451ed6cd5285a32eddb5cccb8cc655a4e50009e06477f"

[[package]]
name = "schannel"
version = "0.1.29"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "91c1b7e4904c873ef0710c1f407dde2e6287de2bebc1bbbf7d430bb7cbffd939"
dependencies = [
 "windows-sys 0.61.2",
]

[[package]]
name = "security-framework"
version = "3.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b7f4bc775c73d9a02cde8bf7b2ec4c9d12743edf609006c7facc23998404cd1d"
dependencies = [
 "bitflags",
 "core-foundation 0.10.1",
 "core-foundation-sys",
 "libc",
 "security-framework-sys",
]

[[package]]
name = "security-framework-sys"
version = "2.17.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6ce2691df843ecc5d231c0b14ece2acc3efb62c0a398c7e1d875f3983ce020e3"
dependencies = [
 "core-foundation-sys",
 "libc",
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
name = "serde_json"
version = "1.0.150"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e8014e44b4736ed0538adeecded0fce2a272f22dc9578a7eb6b2d9993c74cfb9"
dependencies = [
 "itoa",
 "memchr",
 "serde",
 "serde_core",
 "zmij",
]

[[package]]
name = "serde_urlencoded"
version = "0.7.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d3491c14715ca2294c4d6a88f15e84739788c1d030eed8c110436aafdaa2f3fd"
dependencies = [
 "form_urlencoded",
 "itoa",
 "ryu",
 "serde",
]

[[package]]
name = "shlex"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8fadd59c855ef2080decdef8ff161eb6661b86933c9d82e5ba29dc602a55aba"

[[package]]
name = "slab"
version = "0.4.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c790de23124f9ab44544d7ac05d60440adc586479ce501c1d6d7da3cd8c9cf5"

[[package]]
name = "smallvec"
version = "1.15.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ed6a63f02c8539c91a8685a86f4099661ba3da017932f6ebbea6de3f0fa7c90"

[[package]]
name = "socket2"
version = "0.6.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "52d1cfed4120b4d927bf7c0f86d2087a4a7d6027c906d9f9d525a80573b9be51"
dependencies = [
 "libc",
 "windows-sys 0.61.2",
]

[[package]]
name = "stable_deref_trait"
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6ce2be8dc25455e1f91df71bfa12ad37d7af1092ae736f3a6cd0e37bc7810596"

[[package]]
name = "subtle"
version = "2.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "13c2bddecc57b384dee18652358fb23172facb8a2c51ccc10d74c157bdea3292"

[[package]]
name = "syn"
version = "2.0.118"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1b9ae57f904213ebb649ce6895b8a66c66f0203b9319718f69a5612a065b1422"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "sync_wrapper"
version = "1.0.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0bf256ce5efdfa370213c1dabab5935a12e49f2c58d15e9eac2870d3b4f27263"
dependencies = [
 "futures-core",
]

[[package]]
name = "synstructure"
version = "0.13.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "728a70f3dbaf5bab7f0c4b1ac8d7ae5ea60a4b5549c8a5914361c99147a709d2"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]

[[package]]
name = "system-configuration"
version = "0.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a13f3d0daba03132c0aa9767f98351b3488edc2c100cda2d2ec2b04f3d8d3c8b"
dependencies = [
 "bitflags",
 "core-foundation 0.9.4",
 "system-configuration-sys",
]

[[package]]
name = "system-configuration-sys"
version = "0.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e1d1b10ced5ca923a1fcb8d03e96b8d3268065d724548c0211415ff6ac6bac4"
dependencies = [
 "core-foundation-sys",
 "libc",
]

[[package]]
name = "tempfile"
version = "3.27.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32497e9a4c7b38532efcdebeef879707aa9f794296a4f0244f6f69e9bc8574bd"
dependencies = [
 "fastrand",
 "getrandom 0.4.3",
 "once_cell",
 "rustix",
 "windows-sys 0.61.2",
]

[[package]]
name = "tinystr"
version = "0.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c8323304221c2a851516f22236c5722a72eaa19749016521d6dff0824447d96d"
dependencies = [
 "displaydoc",
 "zerovec",
]

[[package]]
name = "tokio"
version = "1.52.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8fc7f01b389ac15039e4dc9531aa973a135d7a4135281b12d7c1bc79fd57fffe"
dependencies = [
 "bytes",
 "libc",
 "mio",
 "pin-project-lite",
 "socket2",
 "windows-sys 0.61.2",
]

[[package]]
name = "tokio-native-tls"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bbae76ab933c85776efabc971569dd6119c580d8f5d448769dec1764bf796ef2"
dependencies = [
 "native-tls",
 "tokio",
]

[[package]]
name = "tokio-rustls"
version = "0.26.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1729aa945f29d91ba541258c8df89027d5792d85a8841fb65e8bf0f4ede4ef61"
dependencies = [
 "rustls",
 "tokio",
]

[[package]]
name = "tokio-util"
version = "0.7.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9ae9cec805b01e8fc3fd2fe289f89149a9b66dd16786abd8b19cfa7b48cb0098"
dependencies = [
 "bytes",
 "futures-core",
 "futures-sink",
 "pin-project-lite",
 "tokio",
]

[[package]]
name = "tower"
version = "0.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ebe5ef63511595f1344e2d5cfa636d973292adc0eec1f0ad45fae9f0851ab1d4"
dependencies = [
 "futures-core",
 "futures-util",
 "pin-project-lite",
 "sync_wrapper",
 "tokio",
 "tower-layer",
 "tower-service",
]

[[package]]
name = "tower-http"
version = "0.6.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4cfcf7e2740e6fc6d4d688b4ef00650406bb94adf4731e43c096c3a19fe40840"
dependencies = [
 "bitflags",
 "bytes",
 "futures-util",
 "http",
 "http-body",
 "pin-project-lite",
 "tower",
 "tower-layer",
 "tower-service",
 "url",
]

[[package]]
name = "tower-layer"
version = "0.3.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "121c2a6cda46980bb0fcd1647ffaf6cd3fc79a013de288782836f6df9c48780e"

[[package]]
name = "tower-service"
version = "0.3.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8df9b6e13f2d32c91b9bd719c00d1958837bc7dec474d94952798cc8e69eeec3"

[[package]]
name = "tracing"
version = "0.1.44"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "63e71662fa4b2a2c3a26f570f037eb95bb1f85397f3cd8076caed2f026a6d100"
dependencies = [
 "pin-project-lite",
 "tracing-core",
]

[[package]]
name = "tracing-core"
version = "0.1.36"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "db97caf9d906fbde555dd62fa95ddba9eecfd14cb388e4f491a66d74cd5fb79a"
dependencies = [
 "once_cell",
]

[[package]]
name = "try-lock"
version = "0.2.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e421abadd41a4225275504ea4d6566923418b7f05506fbc9c0fe86ba7396114b"

[[package]]
name = "unicode-ident"
version = "1.0.24"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6e4313cd5fcd3dad5cafa179702e2b244f760991f45397d14d4ebf38247da75"

[[package]]
name = "untrusted"
version = "0.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ecb6da28b8a351d773b68d5825ac39017e680750f980f3a1a85cd8dd28a47c1"

[[package]]
name = "url"
version = "2.5.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ff67a8a4397373c3ef660812acab3268222035010ab8680ec4215f38ba3d0eed"
dependencies = [
 "form_urlencoded",
 "idna",
 "percent-encoding",
 "serde",
]

[[package]]
name = "utf8_iter"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6c140620e7ffbb22c2dee59cafe6084a59b5ffc27a8859a5f0d494b5d52b6be"

[[package]]
name = "vcpkg"
version = "0.2.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "accd4ea62f7bb7a82fe23066fb0957d48ef677f6eeb8215f372f52e48bb32426"

[[package]]
name = "want"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bfa7760aed19e106de2c7c0b581b509f2f25d3dacaf737cb82ac61bc6d760b0e"
dependencies = [
 "try-lock",
]

[[package]]
name = "wasi"
version = "0.11.1+wasi-snapshot-preview1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ccf3ec651a847eb01de73ccad15eb7d99f80485de043efb2f370cd654f4ea44b"

[[package]]
name = "wasm-bindgen"
version = "0.2.125"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ddb3f79143bced6de84270411622a2699cee572fc0875aeaf1e7867cf9fca1a"
dependencies = [
 "cfg-if",
 "once_cell",
 "rustversion",
 "wasm-bindgen-macro",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-futures"
version = "0.4.75"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "503b14d284f2c8dac03b819967e155ea753f573586193b2b2c95990cb5d69280"
dependencies = [
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "wasm-bindgen-macro"
version = "0.2.125"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4e21a184b13fb19e157296e2c46056aec9092264fab83e4ba59e68c61b323c3d"
dependencies = [
 "quote",
 "wasm-bindgen-macro-support",
]

[[package]]
name = "wasm-bindgen-macro-support"
version = "0.2.125"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fecefd9c35bd935a20fc3fc344b5f29138961e4f47fb03297d88f2587afb5ebd"
dependencies = [
 "bumpalo",
 "proc-macro2",
 "quote",
 "syn",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-shared"
version = "0.2.125"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "23939e44bb9a5d7576fa2b563dc2e136628f1224e88a8deed09e04858b77871f"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "web-sys"
version = "0.3.102"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a6430a72df5eb332242960fe84b3002a241163998241eb596d4f739b9757061d"
dependencies = [
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "windows-link"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f0805222e57f7521d6a62e36fa9163bc891acd422f971defe97d64e70d0a4fe5"

[[package]]
name = "windows-registry"
version = "0.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "02752bf7fbdcce7f2a27a742f798510f3e5ad88dbe84871e5168e2120c3d5720"
dependencies = [
 "windows-link",
 "windows-result",
 "windows-strings",
]

[[package]]
name = "windows-result"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7781fa89eaf60850ac3d2da7af8e5242a5ea78d1a11c49bf2910bb5a73853eb5"
dependencies = [
 "windows-link",
]

[[package]]
name = "windows-strings"
version = "0.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7837d08f69c77cf6b07689544538e017c1bfcf57e34b4c0ff58e6c2cd3b37091"
dependencies = [
 "windows-link",
]

[[package]]
name = "windows-sys"
version = "0.52.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "282be5f36a8ce781fad8c8ae18fa3f9beff57ec1b52cb3de0789201425d9a33d"
dependencies = [
 "windows-targets",
]

[[package]]
name = "windows-sys"
version = "0.61.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ae137229bcbd6cdf0f7b80a31df61766145077ddf49416a728b02cb3921ff3fc"
dependencies = [
 "windows-link",
]

[[package]]
name = "windows-targets"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b724f72796e036ab90c1021d4780d4d3d648aca59e491e6b98e725b84e99973"
dependencies = [
 "windows_aarch64_gnullvm",
 "windows_aarch64_msvc",
 "windows_i686_gnu",
 "windows_i686_gnullvm",
 "windows_i686_msvc",
 "windows_x86_64_gnu",
 "windows_x86_64_gnullvm",
 "windows_x86_64_msvc",
]

[[package]]
name = "windows_aarch64_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32a4622180e7a0ec044bb555404c800bc9fd9ec262ec147edd5989ccd0c02cd3"

[[package]]
name = "windows_aarch64_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "09ec2a7bb152e2252b53fa7803150007879548bc709c039df7627cabbd05d469"

[[package]]
name = "windows_i686_gnu"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e9b5ad5ab802e97eb8e295ac6720e509ee4c243f69d781394014ebfe8bbfa0b"

[[package]]
name = "windows_i686_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0eee52d38c090b3caa76c563b86c3a4bd71ef1a819287c19d586d7334ae8ed66"

[[package]]
name = "windows_i686_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "240948bc05c5e7c6dabba28bf89d89ffce3e303022809e73deaefe4f6ec56c66"

[[package]]
name = "windows_x86_64_gnu"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "147a5c80aabfbf0c7d901cb5895d1de30ef2907eb21fbbab29ca94c5b08b1a78"

[[package]]
name = "windows_x86_64_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "24d5b23dc417412679681396f2b49f3de8c1473deb516bd34410872eff51ed0d"

[[package]]
name = "windows_x86_64_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "589f6da84c646204747d1270a2a5661ea66ed1cced2631d546fdfb155959f9ec"

[[package]]
name = "writeable"
version = "0.6.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ffae5123b2d3fc086436f8834ae3ab053a283cfac8fe0a0b8eaae044768a4c4"

[[package]]
name = "yoke"
version = "0.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "709fe23a0424b6a435d82152b1bd3fdfb0833487d5fa90d05d42762a9891fef5"
dependencies = [
 "stable_deref_trait",
 "yoke-derive",
 "zerofrom",
]

[[package]]
name = "yoke-derive"
version = "0.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "de844c262c8848816172cef550288e7dc6c7b7814b4ee56b3e1553f275f1858e"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
 "synstructure",
]

[[package]]
name = "zerofrom"
version = "0.1.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ec05a11813ea801ff6d75110ad09cd0824ddba17dfe17128ea0d5f68e6c5272"
dependencies = [
 "zerofrom-derive",
]

[[package]]
name = "zerofrom-derive"
version = "0.1.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "11532158c46691caf0f2593ea8358fed6bbf68a0315e80aae9bd41fbade684a1"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
 "synstructure",
]

[[package]]
name = "zeroize"
version = "1.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e13c156562582aa81c60cb29407084cdb54c4164760106ab78e6c5b0858cf64e"

[[package]]
name = "zerotrie"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0f9152d31db0792fa83f70fb2f83148effb5c1f5b8c7686c3459e361d9bc20bf"
dependencies = [
 "displaydoc",
 "yoke",
 "zerofrom",
]

[[package]]
name = "zerovec"
version = "0.11.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "90f911cbc359ab6af17377d242225f4d75119aec87ea711a880987b18cd7b239"
dependencies = [
 "yoke",
 "zerofrom",
 "zerovec-derive",
]

[[package]]
name = "zerovec-derive"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "625dc425cab0dca6dc3c3319506e6593dcb08a9f387ea3b284dbd52a92c40555"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]

[[package]]
name = "zmij"
version = "1.0.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b8848ee67ecc8aedbaf3e4122217aff892639231befc6a1b58d29fff4c2cabaa"
```
