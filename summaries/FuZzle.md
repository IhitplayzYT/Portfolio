# FuZzle — Project context archive

> Generated 2026-12-18 from `Projects/FuZzle`. Complete included text files are embedded below.

## Project metadata

- Name: `FuZzle`
- Greek sin: xi
- Era: III — The Sins of Chaos and Judgment
- Sin: Xi
- Subtitle: A Rust project for modeling strategic payoffs with deterministic and triangular fuzzy values.
- Description: FuZzle is a command-line game-theory tool with player and strategy profiles, deterministic payoffs, triangular-distribution sampling, and a unilateral-deviation Nash check. Its parser recognizes [PLAYERS] and [STRATEGIES] sections, and the CLI accepts a specification path.
- GitHub repository: https://github.com/IhitplayzYT/FuZzle
- Technology stack: Rust, Game Theory, Triangular Distributions, CLI
- Source directory: `Projects/FuZzle/`
- Included readable files: 11 (53,389 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
FuZzle/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/helper.rs
  src/ingest.rs
  src/main.rs
  src/model.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 66,361 bytes across files.
- `target/` — pruned directory; 42,285,505 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# FuZzle

A Rust-based game theory tool for computing Nash Equilibrium strategies in games with deterministic and fuzzy payoff structures.

## Why FuZzle?

FuZzle was created to analyze strategic interactions in game theory scenarios where payoffs may not be precisely known. Traditional game theory assumes exact payoff values, but in real-world scenarios, payoffs often exist within ranges or follow probability distributions. FuZzle addresses this by:

- Supporting **deterministic strategies** with fixed payoff values
- Supporting **fuzzy strategies** with triangular distributions (min, average, max)
- Computing **Nash Equilibrium** strategies across all possible strategy profiles
- Providing a simple YAML-based format for defining game specifications

## Features

- **Deterministic Strategies**: Define exact payoff values for strategies
- **Fuzzy Strategies**: Use triangular distributions to model uncertain payoffs
- **Nash Equilibrium Detection**: Automatically identifies all Nash Equilibrium strategy profiles
- **YAML-based Input**: Simple, human-readable game specification format
- **CLI Interface**: Easy-to-use command-line interface with debug mode

## Dependencies

- **Rust Edition**: 2021
- **rand**: 0.9.4 (for sampling triangular distributions in fuzzy strategies)

## Installation

### Prerequisites

- Rust toolchain (1.70+ recommended)
- Cargo (comes with Rust)

### Build from Source

```bash
# Clone the repository
git clone <repository-url>
cd FuZzle

# Build the project
cargo build --release

# The binary will be available at target/release/FuZzle
```

### Development Build

```bash
cargo build
```

## Usage

### Command-Line Interface

```bash
# Run with a game specification file
./target/release/FuZzle --path=path/to/game.yaml

# Enable debug mode to see parsed arguments
./target/release/FuZzle --path=path/to/game.yaml --debug

# Show help
./target/release/FuZzle --help
```

### CLI Arguments

- `-p, --path=<FILE>`: Path to the YAML file containing game specifications (required)
- `-d, --debug`: Enable debug mode to print parsed CLI arguments
- `-h, --help`: Display help information

## Game Specification Format

FuZzle uses a simple YAML-like format with two main sections:

### Format Structure

```
[PLAYERS]
Player1
Player2
Player3

[STRATEGIES]
Player1: Strategy1, Strategy2
Player2: StrategyA, StrategyB
Player3: OptionX, OptionY
```

### Strategy Syntax

Strategies can be defined in three ways:

1. **Deterministic (single value)**: `5.0`
2. **Fuzzy with min and max**: `(1.0, 10.0)` - average is computed as (min + max) / 2
3. **Fuzzy with min, average, max**: `(1.0, 5.0, 10.0)`

### Example Game File

Create a file named `prisoners_dilemma.txt`:

```
[PLAYERS]
Alice
Bob

[STRATEGIES]
Alice: 3.0, 0.0
Bob: 3.0, 0.0
```

## Examples

### Example 1: Prisoner's Dilemma (Deterministic)

Create `prisoners_dilemma.txt`:
```
[PLAYERS]
Alice
Bob

[STRATEGIES]
Alice: 3.0, 0.0
Bob: 3.0, 0.0
```

Run:
```bash
./target/release/FuZzle --path=prisoners_dilemma.txt
```

Output:
```
Game: prisoners_dilemma.txt consists of 2 players
Nash Equilibrium Strategies
[
[Deterministic(3.0), Deterministic(3.0)],
]
```

### Example 2: Fuzzy Payoffs

Create `fuzzy_game.txt`:
```
[PLAYERS]
Player1
Player2

[STRATEGIES]
Player1: (1.0, 5.0, 10.0), (2.0, 4.0, 6.0)
Player2: (0.0, 3.0, 6.0), (1.0, 2.0, 3.0)
```

Run:
```bash
./target/release/FuZzle --path=fuzzy_game.txt
```

### Example 3: Three-Player Game

Create `three_player.txt`:
```
[PLAYERS]
Alice
Bob
Charlie

[STRATEGIES]
Alice: 5.0, 2.0
Bob: 4.0, 3.0
Charlie: 6.0, 1.0
```

Run:
```bash
./target/release/FuZzle --path=three_player.txt
```

## How It Works

1. **Parsing**: FuZzle reads the input file and extracts player names and their strategies
2. **Strategy Profile Generation**: Creates all possible combinations of strategies across all players
3. **Payoff Computation**: For each strategy profile, computes payoffs using:
   - Deterministic values for deterministic strategies
   - Triangular distribution sampling for fuzzy strategies
4. **Nash Equilibrium Check**: For each strategy profile, checks if any player can improve their payoff by unilaterally changing their strategy
5. **Output**: Displays all strategy profiles that satisfy Nash Equilibrium conditions

## Project Structure

```
FuZzle/
├── src/
│   ├── main.rs       # CLI entry point and main logic
│   ├── model.rs      # Game, Player, and Strategy models
│   ├── ingest.rs     # File parsing and game extraction
│   └── helper.rs     # CLI argument parsing
├── Cargo.toml        # Project configuration
├── Cargo.lock        # Dependency lock file
└── README.md         # This file
```

## License

This project is licensed under GPL-3.0-only. See the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust best practices
- All tests pass
- New features include documentation

## Troubleshooting

### Build Errors
- Ensure you have Rust 1.70 or later installed
- Run `cargo update` if dependency issues occur

### Runtime Errors
- Verify the input file path is correct
- Ensure the file format matches the specification with `[PLAYERS]` and `[STRATEGIES]` sections
- Check that strategy syntax is valid (proper parentheses and comma separation)

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 3,760 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.rs`
- 1: `pub mod Helper{`
- 6: `const DBG_STR: &str = "";`
- 7: `const OK:i32 = 0;`
- 8: `const ERR:i32 = -1;`
- 9: `pub const PLAYERS:&str = "[PLAYERS]";`
- 10: `pub const STRATEGIES:&str = "[STRATEGIES]";`
- 15: `pub struct CLI{`
- 21: `pub fn Help(){`
- 27: `impl CLI{`
- 28: `pub fn new() -> Self{`
- 32: `pub fn Parse_Args(&mut self){`

### `src/ingest.rs`
- 1: `pub mod ingestor{`
- 7: `pub fn read_file(path:&str) -> Result<String,std::io::Error>{`
- 11: `pub fn parse_file(path:&str) -> Option<Game>{`
- 34: `pub fn parse_strategies(strategies: &str) -> HashMap<String,Vec<Strategy>>{`
- 45: `pub fn parse_players(players: &str) -> Vec<String>{`

### `src/main.rs`
- 5: `mod helper;`
- 6: `mod model;`
- 7: `mod ingest;`
- 9: `fn main() {`

### `src/model.rs`
- 1: `pub mod model{`
- 6: `pub enum Strategy{`
- 14: `fn sample_triangular(min: f64, avg: f64, max: f64) -> f64 {`
- 32: `impl Strategy{`
- 33: `pub fn reward(&self) -> f64{`
- 42: `impl From<&str> for Strategy{`
- 43: `fn from(value: &str) -> Self {`
- 65: `pub struct Player{`
- 70: `impl Player{`
- 71: `pub fn new(name: Option<String>) -> Self{`
- 79: `pub struct Game{`
- 85: `impl Game{`
- 86: `pub fn new(n_players: usize,n_strat:usize,name: Option<String>) -> Self{`
- 90: `pub fn get_strat(&self,i:usize,j:usize) -> Strategy{`
- 94: `pub fn get_n_moves(&self) -> usize{`
- 98: `pub fn get_n_players(&self) -> usize{`
- 103: `pub fn get_strategies(&self,profiles: &Vec<usize>) -> Vec<Strategy>{`
- 107: `pub fn build_strategy_str(&self,profiles: &Vec<usize>) -> String{`
- 111: `pub fn from_extracted(players: Vec<(usize, Player)>) -> Self {`
- 127: `pub fn compute_payoff(&self,profile:& Vec<usize>) -> Vec<f64>{`
- 136: `pub fn is_nash(&self,mut profile: Vec<usize>) -> bool{`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 158 bytes; 10 lines; SHA-256 `93b823f8153be8856a7bc671b18085bc220bfaabd12e4e42ae4e46e6f717d59e`.

```toml
[package]
name = "FuZzle"
description = ""
version = "0.1.0"
edition = "2021"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
rand = "0.9.4"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,024 bytes; 674 lines; SHA-256 `98ca571f683341c1d09beb5119667c08b5f51e0b4ded032ca443753309cc7e22`.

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

FuZzle :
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

    FuZzle Copyright (C) 2026 Ihit R Acharya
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

- 5,342 bytes; 225 lines; SHA-256 `6c0d0e7611ca59644a79a059d0afcc4a7a77586a9eb65fc3404420a26190fd7a`.

````md
# FuZzle

A Rust-based game theory tool for computing Nash Equilibrium strategies in games with deterministic and fuzzy payoff structures.

## Why FuZzle?

FuZzle was created to analyze strategic interactions in game theory scenarios where payoffs may not be precisely known. Traditional game theory assumes exact payoff values, but in real-world scenarios, payoffs often exist within ranges or follow probability distributions. FuZzle addresses this by:

- Supporting **deterministic strategies** with fixed payoff values
- Supporting **fuzzy strategies** with triangular distributions (min, average, max)
- Computing **Nash Equilibrium** strategies across all possible strategy profiles
- Providing a simple YAML-based format for defining game specifications

## Features

- **Deterministic Strategies**: Define exact payoff values for strategies
- **Fuzzy Strategies**: Use triangular distributions to model uncertain payoffs
- **Nash Equilibrium Detection**: Automatically identifies all Nash Equilibrium strategy profiles
- **YAML-based Input**: Simple, human-readable game specification format
- **CLI Interface**: Easy-to-use command-line interface with debug mode

## Dependencies

- **Rust Edition**: 2021
- **rand**: 0.9.4 (for sampling triangular distributions in fuzzy strategies)

## Installation

### Prerequisites

- Rust toolchain (1.70+ recommended)
- Cargo (comes with Rust)

### Build from Source

```bash
# Clone the repository
git clone <repository-url>
cd FuZzle

# Build the project
cargo build --release

# The binary will be available at target/release/FuZzle
```

### Development Build

```bash
cargo build
```

## Usage

### Command-Line Interface

```bash
# Run with a game specification file
./target/release/FuZzle --path=path/to/game.yaml

# Enable debug mode to see parsed arguments
./target/release/FuZzle --path=path/to/game.yaml --debug

# Show help
./target/release/FuZzle --help
```

### CLI Arguments

- `-p, --path=<FILE>`: Path to the YAML file containing game specifications (required)
- `-d, --debug`: Enable debug mode to print parsed CLI arguments
- `-h, --help`: Display help information

## Game Specification Format

FuZzle uses a simple YAML-like format with two main sections:

### Format Structure

```
[PLAYERS]
Player1
Player2
Player3

[STRATEGIES]
Player1: Strategy1, Strategy2
Player2: StrategyA, StrategyB
Player3: OptionX, OptionY
```

### Strategy Syntax

Strategies can be defined in three ways:

1. **Deterministic (single value)**: `5.0`
2. **Fuzzy with min and max**: `(1.0, 10.0)` - average is computed as (min + max) / 2
3. **Fuzzy with min, average, max**: `(1.0, 5.0, 10.0)`

### Example Game File

Create a file named `prisoners_dilemma.txt`:

```
[PLAYERS]
Alice
Bob

[STRATEGIES]
Alice: 3.0, 0.0
Bob: 3.0, 0.0
```

## Examples

### Example 1: Prisoner's Dilemma (Deterministic)

Create `prisoners_dilemma.txt`:
```
[PLAYERS]
Alice
Bob

[STRATEGIES]
Alice: 3.0, 0.0
Bob: 3.0, 0.0
```

Run:
```bash
./target/release/FuZzle --path=prisoners_dilemma.txt
```

Output:
```
Game: prisoners_dilemma.txt consists of 2 players
Nash Equilibrium Strategies
[
[Deterministic(3.0), Deterministic(3.0)],
]
```

### Example 2: Fuzzy Payoffs

Create `fuzzy_game.txt`:
```
[PLAYERS]
Player1
Player2

[STRATEGIES]
Player1: (1.0, 5.0, 10.0), (2.0, 4.0, 6.0)
Player2: (0.0, 3.0, 6.0), (1.0, 2.0, 3.0)
```

Run:
```bash
./target/release/FuZzle --path=fuzzy_game.txt
```

### Example 3: Three-Player Game

Create `three_player.txt`:
```
[PLAYERS]
Alice
Bob
Charlie

[STRATEGIES]
Alice: 5.0, 2.0
Bob: 4.0, 3.0
Charlie: 6.0, 1.0
```

Run:
```bash
./target/release/FuZzle --path=three_player.txt
```

## How It Works

1. **Parsing**: FuZzle reads the input file and extracts player names and their strategies
2. **Strategy Profile Generation**: Creates all possible combinations of strategies across all players
3. **Payoff Computation**: For each strategy profile, computes payoffs using:
   - Deterministic values for deterministic strategies
   - Triangular distribution sampling for fuzzy strategies
4. **Nash Equilibrium Check**: For each strategy profile, checks if any player can improve their payoff by unilaterally changing their strategy
5. **Output**: Displays all strategy profiles that satisfy Nash Equilibrium conditions

## Project Structure

```
FuZzle/
├── src/
│   ├── main.rs       # CLI entry point and main logic
│   ├── model.rs      # Game, Player, and Strategy models
│   ├── ingest.rs     # File parsing and game extraction
│   └── helper.rs     # CLI argument parsing
├── Cargo.toml        # Project configuration
├── Cargo.lock        # Dependency lock file
└── README.md         # This file
```

## License

This project is licensed under GPL-3.0-only. See the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust best practices
- All tests pass
- New features include documentation

## Troubleshooting

### Build Errors
- Ensure you have Rust 1.70 or later installed
- Run `cargo update` if dependency issues occur

### Runtime Errors
- Verify the input file path is correct
- Ensure the file format matches the specification with `[PLAYERS]` and `[STRATEGIES]` sections
- Check that strategy syntax is valid (proper parentheses and comma separation)
````

### `src/helper.rs`

- 1,135 bytes; 60 lines; SHA-256 `f187d983175fb1112c8ec49bb528ea9b73406b24f3e71e9b4a4d94b46364aa62`.

```rust
pub mod Helper{
    use std::process::exit;



    const DBG_STR: &str = "";
    const OK:i32 = 0;
    const ERR:i32 = -1;
    pub const PLAYERS:&str = "[PLAYERS]";
    pub const STRATEGIES:&str = "[STRATEGIES]";



    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool,
        pub path: Option<String>
    }


    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false,path:None}
        }

        pub fn Parse_Args(&mut self){
            let args: Vec<String> = std::env::args().skip(1).collect();
           for i in &args{
                if i == "-d" || i == "--debug" || i == "--DEBUG" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == "--HELP" || i == "-H"{
                    Help();
                } else if i.starts_with("--path=") || i.starts_with("-p="){
                    self.path = Some(i[i.find("=").unwrap()+1..].to_string());
                }else{
                    Help();
                }
           } 


        }



    }


    





}
```

### `src/ingest.rs`

- 1,835 bytes; 51 lines; SHA-256 `e6fd0dfc4f1683a31911387c8f1bc671ea4bbc5e4d7be0ad79dcd9c2ad7abb5a`.

```rust
pub mod ingestor{
    use std::collections::HashMap;

use crate::{helper::Helper::{PLAYERS, STRATEGIES}, model::model::{Game, Player, Strategy}};


    pub fn read_file(path:&str) -> Result<String,std::io::Error>{
        Ok(std::fs::read_to_string(path)?)
    }

    pub fn parse_file(path:&str) -> Option<Game>{
        let file = read_file(path).unwrap();
        let mut players= None;
        let mut strategies = None;
        for i in file.split("\n\n"){
            if i.contains(PLAYERS){
                players = Some(parse_players(&i[i.find(PLAYERS).unwrap()+PLAYERS.len()..]));
            }else if i.contains(STRATEGIES){
                strategies = Some(parse_strategies(&i[i.find(STRATEGIES).unwrap()+STRATEGIES.len()..]));
            }   
        }

        if players.is_none() || strategies.is_none() || players.clone().unwrap().len() != strategies.unwrap().len(){
            return None;
        }

        let players = players.unwrap().into_iter().enumerate().map(|(idx,x)| (idx,Player::new(Some(x)))).collect::<Vec<(usize,Player)>>();
        let mut ret = Game::from_extracted(players);
        ret.game_name = Some(if path.contains("/"){path[path.rfind("/").unwrap()+1..].to_string()} else{path.to_string()});
        Some(ret)
    }


    pub fn parse_strategies(strategies: &str) -> HashMap<String,Vec<Strategy>>{
        let mut ret = HashMap::new();
        for i in strategies.trim().split("\n"){
            if let Some(idx) = i.find(":"){
                let (player,strat) = (i[..idx].trim().to_string(),Strategy::from(i[idx+1..].trim()));
                ret.entry(player).or_insert(vec![]).push(strat);
            }
        }
        ret
    }

    pub fn parse_players(players: &str) -> Vec<String>{
        players.trim().split("\n").map(|x| x.to_string()).collect::<Vec<String>>()
    }


  
}
```

### `src/main.rs`

- 1,015 bytes; 37 lines; SHA-256 `69c4e0341bd85173b14fd99ebbd5ac129c4ec86cdaaefd217f4127044930af92`.

```rust
use std::process::exit;

use crate::{helper::Helper::CLI, ingest::ingestor::parse_file};

mod helper;
mod model;
mod ingest;

fn main() {
    let mut clargs = CLI::new();
    clargs.Parse_Args();

    if clargs.dbg{
        println!("{clargs:?}");
    }

    if clargs.path.is_none(){
        eprintln!("Path to a yaml file containing the game specs is required");
        exit(-1);
    }

    let game = parse_file(&clargs.path.clone().unwrap());
    if let Some(x) = game{
        println!("Game: {} consists of {} players",x.game_name.clone().unwrap(),x.players.len());
        let equilibrium:Vec<Vec<usize>> = x.strat_profile.clone().into_iter().filter(|po| {
            x.is_nash(po.to_vec())
        }).collect();
        println!("Nash Equilibrium Strategies");
        println!("[");
        equilibrium.iter().for_each(|l|{
            println!("[{}],",x.build_strategy_str(l));
        });
        println!("]")
    }else{
        panic!("Failed in Parsing a game from {}",clargs.path.unwrap())
    }
}
```

### `src/model.rs`

- 5,107 bytes; 161 lines; SHA-256 `88399f6a70fafbdb2fd4250e1a18393e75713cf189bb416342eb16a936dffc99`.

```rust
pub mod model{
    use crate::model::model::Strategy::{Deterministic, Fuzzy};

    
    #[derive(Debug,Clone,PartialEq,Copy)]
    pub enum Strategy{
        Deterministic(f64),
        Fuzzy(f64,f64,f64)
    }


use rand::Rng;

fn sample_triangular(min: f64, avg: f64, max: f64) -> f64 {
    assert!(min <= avg && avg <= max);
    if min == max {
        return min;
    }

    let mut rng = rand::rng();
    let u: f64 = rng.random();
    let p = (avg - min) / (max - min);

    if u < p {
        min + (u * (max - min) * (avg - min)).sqrt()
    } else {
        max - ((1.0 - u) * (max - min) * (max - avg)).sqrt()
    }
}


    impl Strategy{
        pub fn reward(&self) -> f64{
            match self{
                Self::Deterministic(x) => {*x},
                Self::Fuzzy(mn,avg,mx) => {sample_triangular(*mn, *avg, *mx)}
            }
        }

    }

    impl From<&str> for Strategy{
        fn from(value: &str) -> Self {
            if !value.contains("("){
                return Strategy::Deterministic(value.parse().expect("The playoffs should be floats"));
            }else{
                let fields = value[value.find("(").unwrap()+1..value.find(")").unwrap()].split(",").collect::<Vec<&str>>();
                    return match fields.len(){
                        1 => {Deterministic(fields[0].parse().expect("The playoffs should be floats"))},
                        2 => {
                            let (mn,mx) = (fields[0].parse().expect("The playoffs should be floats"),fields[1].parse().expect("The playoffs should be floats"));
                            Fuzzy(mn,mn+(mx-mn)/2.0,mx)
                        },
                        3 => {Fuzzy(fields[0].parse().expect("The playoffs should be floats"),fields[1].parse().expect("The playoffs should be floats"),fields[2].parse().expect("The playoffs should be floats")) },
                        _ => {panic!("Invalid Strategies field");}
                    };

            }
        }

    }


    #[derive(Debug,Clone)]
    pub struct Player{
        pub name: Option<String>,
        pub strategies: Vec<(usize,Strategy)>
    }

    impl Player{
        pub fn new(name: Option<String>) -> Self{
            Self { name, strategies: vec![]}
        }

    }


    #[derive(Debug,Clone)]
    pub struct Game{
        pub players: Vec<(usize,Player)>,
        pub strat_profile: Vec<Vec<usize>>,
        pub game_name: Option<String>
    }

    impl Game{
        pub fn new(n_players: usize,n_strat:usize,name: Option<String>) -> Self{    
            Self { players: Vec::with_capacity(n_players), strat_profile: Vec::with_capacity(n_strat.pow(n_players as u32)),game_name:name}
        }

        pub fn get_strat(&self,i:usize,j:usize) -> Strategy{
            self.players[j].1.strategies[self.strat_profile[i][j]].1
        }

        pub fn get_n_moves(&self) -> usize{
            self.players[0].1.strategies.len()
        }

        pub fn get_n_players(&self) -> usize{
            self.players.len()
        }


        pub fn get_strategies(&self,profiles: &Vec<usize>) -> Vec<Strategy>{
            self.players.iter().enumerate().map(|x| x.1.1.strategies[profiles[x.0]].1).collect::<Vec<Strategy>>()
        }

        pub fn build_strategy_str(&self,profiles: &Vec<usize>) -> String{
            self.players.iter().enumerate().map(|x| format!("{:?}",x.1.1.strategies[profiles[x.0]].1)).collect::<Vec<String>>().join(", ")
        }

        pub fn from_extracted(players: Vec<(usize, Player)>) -> Self {
            let mut strat_profile: Vec<Vec<usize>> = vec![Vec::new()];
            for (_, player) in &players {
                let mut update = Vec::new();
                for profile in &strat_profile {
                    for (strategy_idx, _) in &player.strategies {
                        let mut n_profile = profile.clone();
                        n_profile.push(*strategy_idx);
                        update.push(n_profile);
                    }
                }
                strat_profile = update;
            }
            Self {players,strat_profile,game_name:None}
        }

        pub fn compute_payoff(&self,profile:& Vec<usize>) -> Vec<f64>{
            let mut ret = Vec::with_capacity(profile.len());
            for (idx,v) in profile.iter().enumerate(){
                ret[idx] = self.players[idx].1.strategies[*v].1.reward()
            }
            ret
        }


        pub fn is_nash(&self,mut profile: Vec<usize>) -> bool{
            let payoff = self.compute_payoff(&profile);
            for (idx,_) in &self.players{
                let strategy = profile[*idx];
                let reward = payoff[*idx];
                for (i,_) in &self.players[*idx].1.strategies{
                    if *i == strategy{
                        continue
                    }
                    profile[*idx] = *i;
                    if self.compute_payoff(&profile)[*idx] > reward{
                        return false;
                    }
                    profile[*idx] = strategy;
                }
            }
           true 
        }


    }




}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 3,760 bytes; 148 lines; SHA-256 `baa2f1b5ef844c66723ef568e18bb6092148d0bb9cba75fbe9019f2749a0266e`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "FuZzle"
version = "0.1.0"
dependencies = [
 "rand",
]

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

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
name = "libc"
version = "0.2.189"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3eaf3ede3fee6db1a4c2ee091bf8a8b4dccdc6d17f656fb07896ee72867612f2"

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
version = "1.0.107"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "985e7ec9bb745e6ce6535b544d84d6cd6f7ad8bd711c398938ae983b91a766d9"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "quote"
version = "1.0.47"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fbf4db142a473a8d80c26bbf18454ed458bf8d26c8219c331daecfdbd079001"
dependencies = [
 "proc-macro2",
]

[[package]]
name = "r-efi"
version = "5.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "69cdb34c158ceb288df11e18b4bd39de994f6657d83847bdffdbd7f346754b0f"

[[package]]
name = "rand"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9ef1d0d795eb7d84685bca4f72f3649f064e6641543d3a8c415898726a57b41"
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
name = "syn"
version = "2.0.119"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "872831b642d1a07999a962a351ed35b955ea2cfc8f3862091e2a240a84f17297"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "unicode-ident"
version = "1.0.24"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6e4313cd5fcd3dad5cafa179702e2b244f760991f45397d14d4ebf38247da75"

[[package]]
name = "wasip2"
version = "1.0.4+wasi-0.2.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b67efb37e106e55ce722a510d6b5f9c17f083e5fc79afc2badeb12cc313d9487"
dependencies = [
 "wit-bindgen",
]

[[package]]
name = "wit-bindgen"
version = "0.57.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ebf944e87a7c253233ad6766e082e3cd714b5d03812acc24c318f549614536e"

[[package]]
name = "zerocopy"
version = "0.8.56"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "556764e583adb45a9f8d413c2a147fa7e8d821e48e12b14fd560b607998b75eb"
dependencies = [
 "zerocopy-derive",
]

[[package]]
name = "zerocopy-derive"
version = "0.8.56"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2ab42fc20575779bd240faa45f94a74256f755c0fa9e89f0ede20d91d0cdfc1"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]
```
