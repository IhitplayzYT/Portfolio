# Consensmones — Project context archive

> Generated 2026-12-18 from `Projects/Consensmones`. Complete included text files are embedded below.

## Project metadata

- Name: `Consensmones`
- Greek sin: xi
- Era: III — The Sins of Chaos and Judgment
- Sin: Xi
- Subtitle: A seeded Rust simulation of distributed consensus through proposal diffusion and local reinforcement.
- Description: Consensmones models each node as a cell carrying concentrations for competing proposals. Neighbor messages spread those concentrations while positive feedback, inhibition, and decay shape local decisions. The simulation supports ring, fully connected mesh, and branching snowflake topologies, configurable acceptance and withdrawal thresholds, stale-message expiry, and optional cell aging.
- GitHub repository: https://github.com/IhitplayzYT/Consensmones
- Technology stack: Rust, Distributed Systems, Network Simulation, Diffusion Model
- Source directory: `Projects/Consensmones/`
- Included readable files: 12 (54,438 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
Consensmones/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  ref.txt
  src/
  src/helper.rs
  src/main.rs
  src/models.rs
  src/random.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 63,590 bytes across files.
- `target/` — pruned directory; 9,773,332 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# Consensmones

Consensmones is a small Rust simulation of consensus using a biological
chemical-diffusion analogy. Each cell begins by secreting a concentration for
a seeded proposal selected from a small shared proposal set. At each tick,
living cells share their most recently heard concentrations with their
neighbors. Diffusion spreads proposals, positive
feedback reinforces them, inhibition reduces competing signals, and decay
removes weak or stale signals. A cell accepts the strongest proposal above the
acceptance threshold and drops it if its concentration falls below the lower
drop threshold.

The concentration update for proposal `p` in cell `i` is:

```text
c' = clamp((1 - diff_r) * c
            + diff_r * neighbor_mean
            + alpha * c * (1 - c)
            - beta * c * other_concentrations
            - decay * c,
            0, 1)
```

The implementation updates cells from a snapshot each tick, so iteration order
does not change the diffusion result. Neighbors that have not been heard from
for `t_stale` ticks are forgotten. Optional cell aging simulates node failure.

## Run

```sh
cargo run --release -- --nodes 30 --ticks 200 --topology ring
```

Options:

- `--nodes N`: number of cells, at least 3 (default: 20)
- `--ticks N`: maximum number of simulation ticks (default: 100)
- `--seed N`: random seed for reproducible proposals and cell lifetimes
  (default: 1)
- `--topology ring|mesh|snowflake`: ring, fully connected network, or branching
  tree (default: ring)
- `--depth N`: snowflake tree depth, with `--nodes` as its branching factor
  (default: 2)
- `--diffusion X`: neighbor mixing rate from 0 to 1 (default: 0.5)
- `--reinforcement X`: positive feedback strength (default: 0.3)
- `--inhibition X`: suppression from competing proposals (default: 0.4)
- `--decay X`: concentration decay (default: 0.05)
- `--accept X`: concentration required to accept a proposal (default: 0.85)
- `--drop X`: concentration below which a decision is withdrawn (default: 0.5)
- `--stale N`: ticks before cached neighbor information expires (default: 5)
- `--death`: enable random cell lifetimes
- `--debug`: print the parsed configuration
- `--help`: print command help

The simulation stops early when every living cell has accepted the same
proposal. The final report includes the number of living and decided cells,
consensus status, and counts for each accepted proposal.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 156 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.rs`
- 1: `pub mod helper {`
- 3: `pub struct Cli {`
- 21: `impl Default for Cli { fn default() -> Self { Self {nodes: 20,ticks: 100,seed: 1,topo: "ring".to_owned(),depth: 2,diff: 0.5,reinf: 0.3,inhibit: 0.4,decay: 0.05,accept: 0.85,drop: 0.5,stale: 5,death: false,debug: false,help: false} } }`
- 23: `impl Cli {`
- 24: `pub fn parse(args: impl IntoIterator<Item = String>) -> Result<Self, String> {`
- 59: `pub fn usage() -> &'static str {`
- 81: `fn parse_value<T: std::str::FromStr>(name: &str, value: Option<String>) -> Result<T, String> {`

### `src/main.rs`
- 3: `mod helper;`
- 4: `mod models;`
- 5: `mod random;`
- 7: `fn main() {`

### `src/models.rs`
- 1: `pub mod models {`
- 4: `type NodeId = u64;`
- 7: `pub struct Config {`
- 16: `impl Config { pub fn new(diff_r: f64,alpha: f64,beta: f64,decay: f64,accept_c: f64,drop_c: f64,t_stale: u64) -> Self { Self {diff_r,alpha,beta,decay,accept_c,drop_c,t_stale} } }`
- 17: `impl Default for Config { fn default() -> Self { Self {diff_r: 0.5,alpha: 0.3,beta: 0.4,decay: 0.05,accept_c: 0.85,drop_c: 0.5,t_stale: 5} } }`
- 19: `pub struct Cell {`
- 30: `impl Cell {`
- 31: `pub fn new(id: NodeId, proposal: NodeId, max_age: usize) -> Self {`
- 38: `pub fn initial_cells(n: usize, rng: &mut Rng, enable_death: bool) -> Vec<Cell> { (0..n).map(|id| { Cell::new(id as u64, (rng.uniform() * (((n as f64).sqrt().ceil() as usize).max(2)) as f64) as u64, if enable_death { (rng.uniform() * 30.0) a`
- 40: `pub struct Network {`
- 47: `impl Network {`
- 48: `pub fn init_ring(n: usize, seed: u64, enable_death: bool, config: Config) -> Self {`
- 57: `pub fn init_mesh(n: usize, seed: u64, enable_death: bool, config: Config) -> Self {`
- 73: `pub fn init_snowflake(n: usize,depth: usize,seed: u64,enable_death: bool,config: Config) -> Self {`
- 100: `pub fn step(&mut self) {`
- 153: `pub fn consensus(&self) -> Option<NodeId> {`
- 159: `pub fn stats(&self) -> NetworkStats {`
- 172: `pub struct HeardFromCell {`
- 178: `pub struct NetworkStats {`

### `src/random.rs`
- 1: `pub struct Rng {`
- 5: `impl Rng {`
- 6: `pub fn seed(seed: u64) -> Self {`
- 20: `pub fn next_u64(&mut self) -> u64 {`
- 32: `pub fn uniform(&mut self) -> f64 { (self.next_u64() >> 11) as f64 / (1u64 << 53) as f64 }`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 181 bytes; 8 lines; SHA-256 `0ad6fb6c44fc0a25e932b41e2ac45434524ffe823913dfdc112503adeea94885`.

```toml
[package]
name = "Consensmones"
description = "Consensus simulation using biological chemical diffusion"
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"

[dependencies]
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,036 bytes; 674 lines; SHA-256 `1ffe4ff4565d8a49e8f09b960ba44835042aa769f31afb9cc85fe5cb27529032`.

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

Consensmones :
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

    Consensmones Copyright (C) 2026 Ihit R Acharya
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

- 2,409 bytes; 57 lines; SHA-256 `a9c83bfd71f695db660cc17a9ebf07018e654b3743befc05bdfad587f3acc8ca`.

````md
# Consensmones

Consensmones is a small Rust simulation of consensus using a biological
chemical-diffusion analogy. Each cell begins by secreting a concentration for
a seeded proposal selected from a small shared proposal set. At each tick,
living cells share their most recently heard concentrations with their
neighbors. Diffusion spreads proposals, positive
feedback reinforces them, inhibition reduces competing signals, and decay
removes weak or stale signals. A cell accepts the strongest proposal above the
acceptance threshold and drops it if its concentration falls below the lower
drop threshold.

The concentration update for proposal `p` in cell `i` is:

```text
c' = clamp((1 - diff_r) * c
            + diff_r * neighbor_mean
            + alpha * c * (1 - c)
            - beta * c * other_concentrations
            - decay * c,
            0, 1)
```

The implementation updates cells from a snapshot each tick, so iteration order
does not change the diffusion result. Neighbors that have not been heard from
for `t_stale` ticks are forgotten. Optional cell aging simulates node failure.

## Run

```sh
cargo run --release -- --nodes 30 --ticks 200 --topology ring
```

Options:

- `--nodes N`: number of cells, at least 3 (default: 20)
- `--ticks N`: maximum number of simulation ticks (default: 100)
- `--seed N`: random seed for reproducible proposals and cell lifetimes
  (default: 1)
- `--topology ring|mesh|snowflake`: ring, fully connected network, or branching
  tree (default: ring)
- `--depth N`: snowflake tree depth, with `--nodes` as its branching factor
  (default: 2)
- `--diffusion X`: neighbor mixing rate from 0 to 1 (default: 0.5)
- `--reinforcement X`: positive feedback strength (default: 0.3)
- `--inhibition X`: suppression from competing proposals (default: 0.4)
- `--decay X`: concentration decay (default: 0.05)
- `--accept X`: concentration required to accept a proposal (default: 0.85)
- `--drop X`: concentration below which a decision is withdrawn (default: 0.5)
- `--stale N`: ticks before cached neighbor information expires (default: 5)
- `--death`: enable random cell lifetimes
- `--debug`: print the parsed configuration
- `--help`: print command help

The simulation stops early when every living cell has accepted the same
proposal. The final report includes the number of living and decided cells,
consensus status, and counts for each accepted proposal.
````

### `ref.txt`

- 474 bytes; 12 lines; SHA-256 `fee65dc486f9032d3eddff1dcf0849e030e053955b874fe1cb7542ece1f1bd4f`.

```text
Cell -> Node/process
Molecule/species -> State variable
Receptor -> Local rule inspecting neighbor state
Secretion -> Broadcast/gossip
Diffusion -> State propagation to neighbors
Concentration -> Strength/confidence of a state
Degradation -> Aging/decay of stale information
Binding threshold -> Decision threshold
Positive feedback -> Reinforcement of a candidate
Inhibition -> Suppression of conflicting candidates
Local equilibrium -> Consensus
Cell death -> Node failure
```

### `src/helper.rs`

- 4,792 bytes; 85 lines; SHA-256 `a23c6ae23f0451e00d06adb0e2d3c2946c6139e20e32871cf1180fdf31c4e178`.

```rust
pub mod helper {
    #[derive(Debug, Clone)]
    pub struct Cli {
        pub nodes: usize,
        pub ticks: u64,
        pub seed: u64,
        pub topo: String,
        pub depth: usize,
        pub diff: f64,
        pub reinf: f64,
        pub inhibit: f64,
        pub decay: f64,
        pub accept: f64,
        pub drop: f64,
        pub stale: u64,
        pub death: bool,
        pub debug: bool,
        pub help: bool,
    }

    impl Default for Cli { fn default() -> Self { Self {nodes: 20,ticks: 100,seed: 1,topo: "ring".to_owned(),depth: 2,diff: 0.5,reinf: 0.3,inhibit: 0.4,decay: 0.05,accept: 0.85,drop: 0.5,stale: 5,death: false,debug: false,help: false} } }

    impl Cli {
        pub fn parse(args: impl IntoIterator<Item = String>) -> Result<Self, String> {
            let mut cli = Self::default();
            let mut args = args.into_iter();
            while let Some(arg) = args.next() {
                match arg.as_str() {
                    "-h" | "--help" => cli.help = true,
                    "-d" | "--debug" => cli.debug = true,
                    "--death" => cli.death = true,
                    "--nodes" => {
                        cli.nodes = parse_value("--nodes", args.next())?;
                        if cli.nodes < 3 { return Err("--nodes must be at least 3".to_owned()); }
                    }
                    "--ticks" => cli.ticks = parse_value("--ticks", args.next())?,
                    "--seed" => cli.seed = parse_value("--seed", args.next())?,
                    "-diff"| "--diffusion" => cli.diff = parse_value("--diffusion", args.next())?,
                    "-reinforce"| "--reinforcement" =>  cli.reinf = parse_value("--reinforcement", args.next())? ,
                    "--inhibition" => cli.inhibit = parse_value("--inhibition", args.next())?,
                    "--decay" => cli.decay = parse_value("--decay", args.next())?,
                    "--accept" => cli.accept = parse_value("--accept", args.next())?,
                    "--drop" => cli.drop = parse_value("--drop", args.next())?,
                    "--stale" => cli.stale = parse_value("--stale", args.next())?,
                    "--depth" => cli.depth = parse_value("--depth", args.next())?,
                    "-topo" | "--topology" => {
                        cli.topo = args.next().ok_or("--topology requires a value")?;
                        if !["ring", "mesh", "snowflake"].contains(&cli.topo.as_str()) { return Err("--topology must be 'ring', 'mesh', or 'snowflake'".to_owned()); }
                    }
                    _ => return Err(format!("unknown argument: {arg}")),
                }
            }
            for (name, value) in [("--diffusion", cli.diff),("--accept", cli.accept),("--drop", cli.drop)] { if !(0.0..=1.0).contains(&value) { return Err(format!("{name} must be between 0 and 1")); } }
            for (name, value) in [("--reinforcement", cli.reinf),("--inhibition", cli.inhibit),("--decay", cli.decay)] { if !value.is_finite() || value < 0.0 { return Err(format!("{name} must be a finite non-negative number")); } }
            if cli.drop >= cli.accept { return Err("--drop must be lower than --accept".to_owned()); }
            Ok(cli)
        }

        pub fn usage() -> &'static str {
            "Usage: Consensmones [OPTIONS]\n\n\
             Simulate consensus through diffusion of proposal concentrations.\n\n\
             Options:\n\
             --nodes <N>       Number of cells (default: 20; minimum: 3)\n\
             --ticks <N>       Maximum simulation steps (default: 100)\n\
             --seed <N>        Random seed (default: 1)\n\
             --topology <T>    Network: ring, mesh, or snowflake (default: ring)\n\
             --depth <N>       Snowflake tree depth (default: 2)\n\
             --diffusion <X>   Neighbor diffusion rate in [0, 1] (default: 0.5)\n\
             --reinforcement <X> Positive feedback (default: 0.3)\n\
             --inhibition <X>  Competition suppression (default: 0.4)\n\
             --decay <X>       Signal decay rate (default: 0.05)\n\
             --accept <X>      Decision threshold in [0, 1] (default: 0.85)\n\
             --drop <X>        Withdrawal threshold in [0, accept) (default: 0.5)\n\
             --stale <N>       Ticks before cached neighbor data expires (default: 5)\n\
             --death           Enable cell aging and failure\n\
             -d, --debug       Print parsed configuration\n\
             -h, --help        Show this help"
        }
    }

    fn parse_value<T: std::str::FromStr>(name: &str, value: Option<String>) -> Result<T, String> {
        let value = value.ok_or_else(|| format!("{name} requires a value"))?;
        value.parse().map_err(|_| format!("invalid value for {name}: {value}"))
    }
}
```

### `src/main.rs`

- 1,886 bytes; 51 lines; SHA-256 `a14bf458592dc39c038edc91970591ddc8e0d1345353c5a8c21644f5d2abf486`.

```rust
use crate::{helper::helper::Cli, models::models::{Config, Network}};

mod helper;
mod models;
mod random;

fn main() {
    let clargs = match Cli::parse(std::env::args().skip(1)) {
        Ok(args) => args,
        Err(message) => {
            eprintln!("{message}\n\n{}", Cli::usage());
            std::process::exit(2);
        }
    };
    if clargs.help {
        println!("{}", Cli::usage());
        std::process::exit(0);
    }

    let conf = Config::new(clargs.diff,clargs.reinf,clargs.inhibit,clargs.decay,clargs.accept,clargs.drop,clargs.stale);
    let mut network = match clargs.topo.as_str() {
        "ring" => Network::init_ring(clargs.nodes, clargs.seed, clargs.death, conf),
        "mesh" => Network::init_mesh(clargs.nodes, clargs.seed, clargs.death, conf),
        "snowflake" => Network::init_snowflake(clargs.nodes, clargs.depth, clargs.seed, clargs.death, conf),
        _ => {panic!("Not possible")}
    };
    if clargs.debug { println!("Conf: {clargs:?}"); }
    let mut reached_consensus = network.consensus().is_some();
    for _ in 0..clargs.ticks {
        if reached_consensus { break; }
        network.step();
        reached_consensus = network.consensus().is_some();
    }
    let stats = network.stats();
    println!("Topology: {}", clargs.topo);
    println!("Ticks: {}", network.tick);
    println!("Alive cells: {}/{}", stats.alive, stats.total);
    println!("Decided cells: {}/{}", stats.decided, stats.alive);
    match network.consensus() {
        Some(proposal) => println!("Consensus: proposal {proposal}"),
        None => println!("Consensus: not reached"),
    }
    println!("Results");
    if stats.proposals.is_empty() {
        println!("None");
    } else {
        let mut x: Vec<_> = stats.proposals.into_iter().collect();
        x.sort_unstable_by_key(|(y, _)| *y);
        for (i, j) in x { println!("{i}: {j}"); }
    }
}
```

### `src/models.rs`

- 8,548 bytes; 184 lines; SHA-256 `d1875eaa2df24e37986699c12ac4d635ca15e0fc1c5af5907fc17abfa28a9cac`.

```rust
pub mod models {
    use crate::random::Rng;
    use std::collections::HashMap;
    type NodeId = u64;
    
    #[derive(Clone, Copy, Debug)]
    pub struct Config {
        pub diff_r: f64, // diffusion rate 
        pub alpha: f64, // self reinforce
        pub beta: f64,  // inhibition between competing votes 
        pub decay: f64,  // Decay of vote strength 
        pub accept_c: f64, // Conc to select decision
        pub drop_c: f64,   // Conc when decision dropped
        pub t_stale: u64,  // Neighbor and their effects are forgotten after this many steps/ticks
    }
    impl Config { pub fn new(diff_r: f64,alpha: f64,beta: f64,decay: f64,accept_c: f64,drop_c: f64,t_stale: u64) -> Self { Self {diff_r,alpha,beta,decay,accept_c,drop_c,t_stale} } }
    impl Default for Config { fn default() -> Self { Self {diff_r: 0.5,alpha: 0.3,beta: 0.4,decay: 0.05,accept_c: 0.85,drop_c: 0.5,t_stale: 5} } }

    pub struct Cell {
        pub id: u64,
        pub age: usize,
        pub max_age: usize,
        pub alive: bool,
        pub neighbors: Vec<usize>,
        pub mix: HashMap<NodeId, f64>, // Influence/Conc of a vote from NodeId node
        pub heard: HashMap<NodeId, HeardFromCell>, // Last heard data from neighbors
        pub ans: Option<NodeId>,
    }

    impl Cell {
        pub fn new(id: NodeId, proposal: NodeId, max_age: usize) -> Self {
            let mut mix = HashMap::new();
            mix.insert(proposal, 1.0);
            Self {id,age: 0,max_age,alive: true,neighbors: Vec::new(),mix,heard: HashMap::new(),ans: None}
        }
    }

    pub fn initial_cells(n: usize, rng: &mut Rng, enable_death: bool) -> Vec<Cell> { (0..n).map(|id| { Cell::new(id as u64, (rng.uniform() * (((n as f64).sqrt().ceil() as usize).max(2)) as f64) as u64, if enable_death { (rng.uniform() * 30.0) as usize + 5 } else { usize::MAX }) }).collect() }

    pub struct Network {
        pub cells: Vec<Cell>,
        pub rng: Rng,
        pub tick: u64,
        pub config: Config,
    }

    impl Network {
        pub fn init_ring(n: usize, seed: u64, enable_death: bool, config: Config) -> Self {
            assert!(n > 2);
            let mut ret = Network {cells: vec![],rng: Rng::seed(seed),tick: 0,config};
            let mut cells = initial_cells(n, &mut ret.rng, enable_death);
            for i in 0..n { cells[i].neighbors = vec![(i + n - 1) % n, (i + 1) % n]; }
            ret.cells.append(&mut cells);
            ret
        }

        pub fn init_mesh(n: usize, seed: u64, enable_death: bool, config: Config) -> Self {
            assert!(n > 2);
            let mut ret = Network {cells: vec![],rng: Rng::seed(seed),tick: 0,config};
            let mut cells = initial_cells(n, &mut ret.rng, enable_death);
            let rg = (0..n).collect::<Vec<_>>();
            for i in 0..n {
                cells[i].neighbors = if i == 0 { rg[1..].to_vec() } else if i == n - 1 { rg[..n - 1].to_vec() } else {
                    let mut k = rg[..i].to_vec();
                    k.append(&mut rg[i + 1..].to_vec());
                    k
                };
            }
            ret.cells.append(&mut cells);
            ret
        }

        pub fn init_snowflake(n: usize,depth: usize,seed: u64,enable_death: bool,config: Config) -> Self {
            assert!(n > 2);
            let mut ret = Network {cells: vec![],rng: Rng::seed(seed),tick: 0,config};
            let mut level_sizes = vec![1_usize];
            for _ in 0..depth {
                let next = level_sizes.last().unwrap().checked_mul(n).expect("snowflake network is too large");
                level_sizes.push(next);
            }
            let tot = level_sizes.iter().try_fold(0_usize, |sum, size| sum.checked_add(*size)).expect("snowflake network is too large");
            let mut cells = initial_cells(tot, &mut ret.rng, enable_death);
            let mut parent_start = 0;
            let mut child_start = 1;
            for parent_count in level_sizes.iter().take(depth) {
                for parent in parent_start..parent_start + parent_count {
                    let first_child = child_start + (parent - parent_start) * n;
                    for child in first_child..first_child + n {
                        cells[parent].neighbors.push(child);
                        cells[child].neighbors.push(parent);
                    }
                }
                parent_start += parent_count;
                child_start += parent_count * n;
            }
            ret.cells.append(&mut cells);
            ret
        }

        pub fn step(&mut self) {
            let conf = self.config;
            let tick = self.tick;
            let (mut mixes, mut ids, mut is_alive) = (Vec::new(), Vec::new(), Vec::new());
            self.cells.iter().for_each(|x| {
                mixes.push(x.mix.clone());
                ids.push(x.id);
                is_alive.push(x.alive)
            });
            for i in 0..self.cells.len() {
                if !is_alive[i] { continue; }
                let cell = &mut self.cells[i];
                for j in &cell.neighbors { if is_alive[*j] { cell.heard.insert(ids[*j],HeardFromCell {last_tick: tick,mix: mixes[*j].clone()}); } }
                // Forget neighbors if more then t_stale ticks happen
                cell.heard.retain(|_, h| tick - h.last_tick <= conf.t_stale);
                let new_mix = {
                    let cur: Vec<&HashMap<NodeId, f64>> = cell.heard.values().map(|h| &h.mix).collect();
                    let mut node_ids: Vec<NodeId> = cell.mix.keys().copied().collect();
                    for b in &cur { node_ids.extend(b.keys().copied()); }
                    node_ids.sort_unstable();
                    node_ids.dedup();
                    let tot: f64 = cell.mix.values().sum();
                    let mut out = HashMap::new();
                    for i in node_ids {
                        let c = cell.mix.get(&i).unwrap_or(&0.0);
                        let mean = if cur.is_empty() { *c} else { cur.iter().map(|b| b.get(&i).copied().unwrap_or(0.0)).sum::<f64>() / cur.len() as f64 };
                        let other = tot - c;
                        let v = ((1.0 - conf.diff_r) * c+ (conf.diff_r * mean)+ (conf.alpha * c * (1.0 - c))- (conf.beta * c * other)- (conf.decay * c)).clamp(0.0, 1.0);
                        if v > 0.001 { out.insert(i, v); }
                    }
                    out
                };
                cell.mix = new_mix;
                let best = cell.mix.iter().max_by(|a, b| a.1.total_cmp(b.1).then_with(|| b.0.cmp(a.0))).map(|(k, v)| (*k, *v));
                if let Some(ans) = cell.ans {
                    let cur_c = *cell.mix.get(&ans).unwrap_or(&0.0);
                    if cur_c < conf.drop_c {
                        cell.ans = match best {
                            Some((k, v)) if v > conf.accept_c => Some(k),
                            _ => None,
                        };
                    }
                } else if let Some((k, v)) = best {
                    if v > conf.accept_c { cell.ans = Some(k); }
                }
                cell.age += 1;
                if cell.age >= cell.max_age { cell.alive = false; }
            }
            self.tick += 1;
        }

        /// Returns the proposal shared by every living, decided cell.
        /// A fully failed network and a network with undecided cells have no consensus.
        pub fn consensus(&self) -> Option<NodeId> {
            let mut alive = self.cells.iter().filter(|cell| cell.alive);
            let proposal = alive.next()?.ans?;
            alive.all(|cell| cell.ans == Some(proposal)).then_some(proposal)
        }

        pub fn stats(&self) -> NetworkStats {
            let alive = self.cells.iter().filter(|cell| cell.alive).count();
            let mut proposals = HashMap::new();
            for cell in self.cells.iter().filter(|cell| cell.alive) {
                if let Some(proposal) = cell.ans { *proposals.entry(proposal).or_insert(0) += 1; }
            }
            let decided = proposals.values().sum();
            NetworkStats {total: self.cells.len(),alive,decided,proposals}
        }
    }

    #[derive(Clone, Debug)]
    // The most recent state heard from a cell.
    pub struct HeardFromCell {
        pub last_tick: u64,
        pub mix: HashMap<NodeId, f64>,
    }

    #[derive(Debug)]
    pub struct NetworkStats {
        pub total: usize,
        pub alive: usize,
        pub decided: usize,
        pub proposals: HashMap<NodeId, usize>,
    }
}
```

### `src/random.rs`

- 943 bytes; 33 lines; SHA-256 `b71e063e227fcc2a7ae8a12cfdb14cc702549913a44006a5729af074dd24ad44`.

```rust
pub struct Rng {
    s: [u64; 4],
}

impl Rng {
    pub fn seed(seed: u64) -> Self {
        let mut z = seed;
        let mut next = || {
            z = z.wrapping_add(0x9E3779B97F4A7C15);
            let mut x = z;
            x = (x ^ (x >> 30)).wrapping_mul(0xBF58476D1CE4E5B9);
            x = (x ^ (x >> 27)).wrapping_mul(0x94D049BB133111EB);
            x ^ (x >> 31)
        };
        Rng {
            s: [next(), next(), next(), next()],
        }
    }

    pub fn next_u64(&mut self) -> u64 {
        let r = self.s[0].wrapping_add(self.s[3]).rotate_left(23).wrapping_add(self.s[0]);
        let t = self.s[1] << 17;
        self.s[2] ^= self.s[0];
        self.s[3] ^= self.s[1];
        self.s[1] ^= self.s[2];
        self.s[0] ^= self.s[3];
        self.s[2] ^= t;
        self.s[3] = self.s[3].rotate_left(45);
        r
    }

    pub fn uniform(&mut self) -> f64 { (self.next_u64() >> 11) as f64 / (1u64 << 53) as f64 }
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 156 bytes; 7 lines; SHA-256 `5d0c5a34845692e7788ae95ebde1b496e1be1e9298844d502def1b0bbacc46f9`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "Consensmones"
version = "0.1.0"
```
