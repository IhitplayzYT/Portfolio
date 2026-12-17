# FineGiT — Project context archive

> Generated 2026-12-18 from `Projects/FineGiT`. Complete included text files are embedded below.

## Project metadata

- Name: `FineGiT`
- Greek sin: sigma
- Era: III — The Sins of Chaos and Judgment
- Sin: Sigma
- Subtitle: A Rust command-line Git workflow experiment with a Ratatui commit-history browser.
- Description: FineGiT combines an Git command workflow with a terminal commit graph. Its history view reads commits, branch labels, authors, dates, and parent hashes, then lets you move through a colored graph and inspect the selected commit.
- GitHub repository: https://github.com/IhitplayzYT/FineGiT
- Technology stack: Rust, Git, Ratatui, Crossterm
- Source directory: `Projects/FineGiT/`
- Included readable files: 10 (78,531 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
FineGiT/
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
  src/main.rs
  src/render.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 79,511 bytes across files.
- `target/` — pruned directory; 223,706,212 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

[:] file index add
nested gitgnore
graph history
if conditions for files
auto remote add [parent dir will be github repo name assumption]
A special file for trackign commits and finding ther changes etc made

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 16,008 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.rs`
- 1: `pub mod Helper{`
- 7: `pub const DBG_STR: &str = "";`
- 8: `pub const OK:i32 = 0;`
- 9: `pub const ERR:i32 = -1;`
- 11: `pub static f_meta: LazyLock<RwLock<Option<Metadata>>> = LazyLock::new(|| {RwLock::new(None)});`
- 15: `pub struct FileSlice{`
- 22: `pub struct CLI{`
- 38: `pub fn Help(){`
- 44: `impl CLI{`
- 45: `pub fn new() -> Self{`
- 49: `pub fn Parse_Args(&mut self){`
- 131: `pub fn get_username() -> String{`
- 137: `pub fn print_commit_history() {`
- 141: `pub fn process_flags_cond(flags:u8,param: &str) -> bool{`
- 206: `pub fn process_flags(flags:u8,param: &str) {`

### `src/main.rs`
- 5: `mod helper;`
- 6: `mod render;`
- 8: `fn main() {`

### `src/render.rs`
- 1: `pub mod Render {`
- 19: `pub struct Commit {`
- 29: `pub struct GraphNode {`
- 35: `pub struct GitGraph {`
- 41: `impl GitGraph {`
- 42: `pub fn new() -> Self {`
- 50: `pub fn load_history(&mut self) {`
- 103: `fn build_graph(&mut self, commits: Vec<Commit>) {`
- 156: `pub fn render(&self, f: &mut Frame) {`
- 166: `fn render_graph(&self, f: &mut Frame, area: Rect) {`
- 221: `fn render_details(&self, f: &mut Frame, area: Rect) {`
- 279: `pub fn handle_key(&mut self, key: KeyCode) -> bool {`
- 299: `pub fn run_tui() {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 181 bytes; 11 lines; SHA-256 `bea4b321a86611be0263f135a85fc59fb05fda1b6e91c87ce6e35be4e37e830e`.

```toml
[package]
name = "FineGiT"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
ratatui = "0.28"
crossterm = "0.28"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,026 bytes; 674 lines; SHA-256 `4eb5f405d21a5e494c4c9cc48c305f509b08daa7744f4388d15e370c408a2340`.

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

FineGiT :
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

    FineGiT Copyright (C) 2026 Ihit R Acharya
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

- 208 bytes; 6 lines; SHA-256 `b1b2a542c802fb8dd95124e2b50f1529cfc3e078ebb8570b02919a5998a50925`.

```md
[:] file index add
nested gitgnore
graph history
if conditions for files
auto remote add [parent dir will be github repo name assumption]
A special file for trackign commits and finding ther changes etc made
```

### `src/helper.rs`

- 10,232 bytes; 273 lines; SHA-256 `4e2b8a9a146664d5861fd6dddd76b98986b925be86702f9bfe76b8f7ccc7e159`.

```rust
pub mod Helper{
    use std::{collections::{HashMap, HashSet}, fs::{self, Metadata}, path::Path, process::{Command, exit}};

    use std::sync::RwLock;
    use std::sync::LazyLock;

    pub const DBG_STR: &str = "";
    pub const OK:i32 = 0;
    pub const ERR:i32 = -1;

    pub static f_meta: LazyLock<RwLock<Option<Metadata>>> = LazyLock::new(|| {RwLock::new(None)});


    #[derive(Debug,Clone)]
    pub struct FileSlice{
        pub path : String,
        pub slice_idx: (usize,usize)
    }


    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool,
        pub params: HashSet<String>,
        pub splice_files: Vec<FileSlice>,
        pub nested_gitignore: bool,
        pub graph: bool,
        pub conditions: Vec<String>,
        pub condition_params: HashMap<String,String>,
        pub auto_repo_link: bool,
        pub commit_msg: Option<String>
    }

    



    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false ,params:HashSet::new(),splice_files:vec![],nested_gitignore:false,graph:false,conditions:vec![],auto_repo_link: false,condition_params:HashMap::new(),commit_msg:None}
        }

        pub fn Parse_Args(&mut self){
            let args: Vec<String> = std::env::args().skip(1).collect();
            
           for i in &args{
                if i == "-d" || i == "--debug" || i == " --DEBUG" || i == "-D"{
                    self.dbg = true;
                }else if i == "-h" || i == "--help" || i == " --HELP" || i == "-H"{
                    Help();
                }else if (i.contains("[") && i.contains("]")) && (i.rfind("]").unwrap() == i.len() - 1){
                    let fpath = i[..i.find("[").unwrap()].to_string();
                    let (mut lb,mut ub) = (0, 0);
                    for (idx,v) in (&i[i.find("[").unwrap()+1..i.find("]").unwrap()]).split("..").enumerate(){
                        if idx == 0{
                            lb = v.parse::<usize>().expect("Lower Bound is supposed to be usize");
                        } else if idx == 1{
                            if v.starts_with("="){
                                ub = v[1..].parse::<usize>().expect("Upper Bound is supposed to be usize");
                                ub += 1 ;
                            }else{
                                ub = v.parse::<usize>().expect("Upper Bound is supposed to be usize");
                            }
                        }else{
                            panic!("Invalid Range Provided")
                        }
                    }

                  self.splice_files.push(FileSlice { path: fpath, slice_idx: (lb,ub) }); 
                } else if i == "--graph" || i == "--Graph" || i == "-G" || i == "-g"{
                    self.graph = true;
                } else if i == "--nested" || i == "-n" || i == "-N" || i == "--Nested"{
                    self.nested_gitignore = true;
                } else if i == "--auto" || i == "-a" || i == "--Auto" || i == "-A" {
                    self.auto_repo_link = true
                } else if i.starts_with("--if") || i.starts_with("--IF"){
                    if let Some(start) = i.find('[') {
                        if let Some(end) = i.find(']') {
                            if end > start {
                                self.conditions.push(i[start + 1..end].to_string());
                            }
                        }
                    }
                } else if i.starts_with("--if_then") || i.starts_with("--IF_THEN"){
                    if let Some(cond_start) = i.find('[') {
                        if let Some(cond_end) = i.find(']') {
                            if cond_end > cond_start {
                                let condition = i[cond_start + 1..cond_end].to_string();
                                self.condition_params.insert("cond".to_string(), condition);
                                
                                if let Some(params_start) = i.find('(') {
                                    if let Some(params_end) = i.find(')') {
                                        if params_end > params_start {
                                            let params_str = i[params_start + 1..params_end].to_string();
                                            for pair in params_str.split_whitespace() {
                                                if let Some(eq_pos) = pair.find('=') {
                                                    let key = pair[..eq_pos].to_string();
                                                    let value = pair[eq_pos + 1..].to_string();
                                                    self.condition_params.insert(key, value);
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }else if i.starts_with("--commit=") || i.starts_with("-c="){
                    self.commit_msg = Some(i[i.find("=").unwrap()..].to_string());
                }
                else{
                    self.params.insert(i.to_string());
                }
           } 


        }



    }



        pub fn get_username() -> String{
            let output = Command::new("git").args(["config", "--get", "user.name"]).output().expect("Failed to execute git");
            String::from_utf8_lossy(&output.stdout).trim().to_string()
        }
    

        pub fn print_commit_history() {
            crate::render::Render::run_tui();
        }

        pub fn process_flags_cond(flags:u8,param: &str) -> bool{
            if flags & (1 << 0) != 0{
                if !Path::new(param).exists(){
                    return false;
                }
            }
            
            if flags & (1 << 1) != 0{
                if Path::new(param).exists(){
                    return false;
                }
            }

            if flags & (1 << 2) != 0{
                if !Path::new(param).is_file(){
                    return false;
                }
            }

            if flags & (1 << 3) != 0{
                if !Path::new(param).is_dir(){
                    return false;
                }
            }
            if flags & (1 << 4) != 0{
                if !Path::new(param).exists(){
                    fs::create_dir_all(param).unwrap();
                }
            }

            if flags & (1 << 5) != 0{
                if f_meta.try_read().unwrap().is_none(){
                    let _ = f_meta.try_write().unwrap().insert(fs::metadata(param).unwrap());
                }else{
                    let f2_meta = fs::metadata(param).unwrap();
                    if let Some(x) = &*f_meta.try_read().unwrap(){
                       if f2_meta.len() == x.len() && ((f2_meta.is_file() && x.is_file()) || (f2_meta.is_dir() && x.is_dir())) {
                       } else{
                            return false;
                       }
                    }

                }
            }
            
            if flags & (1 << 6) != 0{
                if f_meta.try_read().unwrap().is_none(){
                    let _ = f_meta.try_write().unwrap().insert(fs::metadata(param).unwrap());
                }else{
                    let f2_meta = fs::metadata(param).unwrap();
                    if let Some(x) = &*f_meta.try_read().unwrap(){
                       if f2_meta.len() == x.len() && ((f2_meta.is_file() && x.is_file()) || (f2_meta.is_dir() && x.is_dir())) {
                            return false;
                       }
                    }

                }
            }
        true

        }


        
        
        pub fn process_flags(flags:u8,param: &str) {
            if flags & (1 << 0) != 0{
                if !Path::new(param).exists(){
                    panic!("IF dependency not satisfied: {param} does not Exist!!");
                }
            }
            
            if flags & (1 << 1) != 0{
                if Path::new(param).exists(){
                    panic!("IF dependency not satisfied: {param} Exists!!");
                }
            }

            if flags & (1 << 2) != 0{
                if !Path::new(param).is_file(){
                    panic!("IF dependency not satisfied: {param} is not a File!!");
                }
            }

            if flags & (1 << 3) != 0{
                if !Path::new(param).is_dir(){
                    panic!("IF dependency not satisfied: {param} is not a Directory!!");
                }
            }
            if flags & (1 << 4) != 0{
                if !Path::new(param).exists(){
                    fs::create_dir_all(param).unwrap();
                }
            }

            if flags & (1 << 5) != 0{
                if f_meta.try_read().unwrap().is_none(){
                    let _ = f_meta.try_write().unwrap().insert(fs::metadata(param).unwrap());
                }else{
                    let f2_meta = fs::metadata(param).unwrap();
                    if let Some(x) = &*f_meta.try_read().unwrap(){
                       if f2_meta.len() == x.len() && ((f2_meta.is_file() && x.is_file()) || (f2_meta.is_dir() && x.is_dir())) {
                       } else{
                            panic!("IF dependency not satisfied: Files are not Similar!!");
                       }
                    }

                }
            }
            
            if flags & (1 << 6) != 0{
                if f_meta.try_read().unwrap().is_none(){
                    let _ = f_meta.try_write().unwrap().insert(fs::metadata(param).unwrap());
                }else{
                    let f2_meta = fs::metadata(param).unwrap();
                    if let Some(x) = &*f_meta.try_read().unwrap(){
                       if f2_meta.len() == x.len() && ((f2_meta.is_file() && x.is_file()) || (f2_meta.is_dir() && x.is_dir())) {
                            panic!("IF dependency not satisfied: Files are Similar!!");
                       }
                    }

                }
            }





        }



}
```

### `src/main.rs`

- 4,518 bytes; 145 lines; SHA-256 `8d983510575653814fb4084e833b6d5e23fd05285eefb30f6105791264369ce0`.

```rust
use std::{collections::HashSet, fs::{self, Metadata}, path::Path, process::{Command, exit}};

use crate::helper::Helper::{CLI, f_meta, get_username, print_commit_history, process_flags, process_flags_cond};

mod helper;
mod render;

fn main() {
    let mut clargs = CLI::new();
    let mut url = None;
    clargs.Parse_Args();
    if clargs.dbg{
        println!("{clargs:?}");
    }

    let mut Git_Params:Vec<&str>;
    if clargs.params.contains("."){
        Git_Params = clargs.params.iter().filter_map(|x| {if !x.starts_with("-"){Some(&x[..])}else{None}}).collect();
    }else{
        Git_Params = vec!["add"];
    }

    if clargs.graph{
        print_commit_history();
        exit(0);
    }

    if clargs.auto_repo_link{
        url = Some(format!("https://github.com/{}/{}",get_username(),std::env::current_dir().unwrap().file_name().unwrap().to_str().unwrap().to_string()));
    }

    let mut ignore_files = vec![];
    if clargs.nested_gitignore{
        ignore_files.append(&mut std::fs::read_to_string(".gitignore").unwrap().split("\n").collect());
    }

    let mut flags = 0_u8;
    for i in &clargs.conditions{
        if flags != 0{
            process_flags(flags,i);
        }
        if i.starts_with("-"){
        flags = 0;
        *f_meta.try_write().unwrap() = None;

        let iterator = i.chars().skip(1);
            for j in iterator{
                match j{
                    'E' => {flags |= 1 << 0;},
                    'N' => {flags |= 1 << 1;},
                    'F' => {flags |= 1 << 2;},
                    'D' => {flags |= 1 << 3;},
                    'C' => {flags |= 1 << 4;},
                    '!' => {flags |= 1 << 5;},
                    '=' => {flags |= 1 << 6;},
                    _ => {}
                }

            }
        }
    }

    flags = 0;
    for (i,v) in &clargs.condition_params{

    if i.starts_with("-"){
        flags = 0;
        *f_meta.try_write().unwrap() = None;

        let iterator = i.chars().skip(1);
        for j in iterator{
            match j{
                'E' => {flags |= 1 << 0;},
                'N' => {flags |= 1 << 1;},
                'F' => {flags |= 1 << 2;},
                'D' => {flags |= 1 << 3;},
                'C' => {flags |= 1 << 4;},
                '!' => {flags |= 1 << 5;},
                '=' => {flags |= 1 << 6;},
                _ => {}
            }

        }
    }

        if flags != 0{
            if process_flags_cond(flags,i){
               Git_Params.push(v);
            }
        }
        
    }


    let mut buff = String::new();
    buff += clargs.splice_files.iter().fold("".to_string(), | acc,x | {acc + "T@" +&x.path  + "\n"}).trim();
    if Path::new(".gitignore").exists(){
        buff = fs::read_to_string(".gitignore").unwrap() + &buff;
    }
        fs::write(".gitignore", buff).unwrap();
    
    // Slices and generates a T@f_name file containingf og file contrents and copies sliced content to the actual file
    clargs.splice_files.iter().for_each(|x| {
        let mut t_buff = String::new();
        if Path::new(&x.path).exists(){
            t_buff += &fs::read_to_string(&x.path).unwrap();
            fs::write("T@".to_string() + &x.path, &t_buff).unwrap();
            fs::write(&x.path, &t_buff[x.slice_idx.0..x.slice_idx.1]).unwrap();
        }
    });


    // TODO: Run the git add command here
    if !Path::new(".git").exists(){
            let output = Command::new("git").args(["init"]).output().expect("Failed to execute git init");            
    }

    
    let output = Command::new("git").args(&Git_Params).output().expect(&format!("Failed to execute git add {Git_Params:?}"));
    if let Some(x) = url{
        let output = Command::new("git").args(["remote","add","origin",&x]).output().expect(&format!("Failed to execute git remote add origin {x}"));
    }

    if let Some(x) = clargs.commit_msg{
        let output = Command::new("git").args(["commit","-m",&x]).output().expect(&format!("Failed to execute git commit -m {x}"));
    }






    // Swaps sliced and normal file to regen the actual files
    clargs.splice_files.iter().for_each(|x| {
        let mut t_buff = String::new();
        if Path::new(&x.path).exists(){
            t_buff += &fs::read_to_string(&x.path).unwrap(); // sliced
            fs::write(&x.path, fs::read_to_string("T@".to_string() + &x.path).unwrap()).unwrap();
            fs::write("T@".to_string() + &x.path, &t_buff).unwrap();
        }
    });   

    println!("Completed Workflow!!");

}
```

### `src/render.rs`

- 12,345 bytes; 329 lines; SHA-256 `ad5b2a550be41d7499912b4d22623832e5e8899c18dafcce1cc5a331578b0ef4`.

```rust
pub mod Render {
    use std::{collections::HashMap, process::Command};
    use ratatui::{
        backend::CrosstermBackend,
        layout::{Alignment, Constraint, Direction, Layout, Rect},
        style::{Color, Modifier, Style},
        text::{Line, Span, Text},
        widgets::{Block, Borders, Paragraph, Wrap},
        Frame,
    };
    use crossterm::{
        event::{self, Event, KeyCode},
        execute,
        terminal::{disable_raw_mode, enable_raw_mode, EnterAlternateScreen, LeaveAlternateScreen},
    };
    use std::io;

    #[derive(Debug, Clone)]
    pub struct Commit {
        pub hash: String,
        pub author: String,
        pub date: String,
        pub message: String,
        pub branches: Vec<String>,
        pub parents: Vec<String>,
    }

    #[derive(Debug, Clone)]
    pub struct GraphNode {
        pub commit: Commit,
        pub column: usize,
        pub color: Color,
    }

    pub struct GitGraph {
        pub commits: Vec<GraphNode>,
        pub branch_colors: HashMap<String, Color>,
        pub selected_index: usize,
    }

    impl GitGraph {
        pub fn new() -> Self {
            Self {
                commits: Vec::new(),
                branch_colors: HashMap::new(),
                selected_index: 0,
            }
        }

        pub fn load_history(&mut self) {
            let output = Command::new("git")
                .args(["log", "--all", "--pretty=format:%H|%an|%ad|%s", "--date=short"])
                .output()
                .expect("Failed to execute git log");

            let stdout = String::from_utf8_lossy(&output.stdout);
            let mut commits: Vec<Commit> = Vec::new();

            for line in stdout.lines() {
                let parts: Vec<&str> = line.split('|').collect();
                if parts.len() >= 4 {
                    let hash = parts[0].to_string();
                    let author = parts[1].to_string();
                    let date = parts[2].to_string();
                    let message = parts[3].to_string();

                    let branches_output = Command::new("git")
                        .args(["branch", "--contains", &hash])
                        .output()
                        .expect("Failed to get branches");
                    let branches_stdout = String::from_utf8_lossy(&branches_output.stdout);
                    let branches: Vec<String> = branches_stdout
                        .lines()
                        .map(|b| b.trim().replace('*', "").trim().to_string())
                        .filter(|b| !b.is_empty())
                        .collect();

                    let parents_output = Command::new("git")
                        .args(["rev-parse", &format!("{}^@", hash)])
                        .output()
                        .unwrap_or_else(|_| Command::new("echo").arg("").output().unwrap());
                    let parents_stdout = String::from_utf8_lossy(&parents_output.stdout);
                    let parents: Vec<String> = parents_stdout
                        .lines()
                        .map(|p| p.trim().to_string())
                        .filter(|p| !p.is_empty())
                        .collect();

                    commits.push(Commit {
                        hash,
                        author,
                        date,
                        message,
                        branches,
                        parents,
                    });
                }
            }

            self.build_graph(commits);
        }

        fn build_graph(&mut self, commits: Vec<Commit>) {
            let mut column_map: HashMap<String, usize> = HashMap::new();
            let mut next_column = 0;
            let colors = vec![
                Color::Red,
                Color::Green,
                Color::Yellow,
                Color::Blue,
                Color::Magenta,
                Color::Cyan,
                Color::LightRed,
                Color::LightGreen,
                Color::LightYellow,
                Color::LightBlue,
                Color::LightMagenta,
                Color::LightCyan,
            ];
            let mut color_index = 0;

            for commit in commits {
                let column = if commit.parents.is_empty() {
                    if !column_map.contains_key(&commit.hash) {
                        column_map.insert(commit.hash.clone(), next_column);
                        next_column += 1;
                    }
                    column_map[&commit.hash]
                } else {
                    let parent_col = column_map.get(&commit.parents[0]).copied().unwrap_or(0);
                    column_map.insert(commit.hash.clone(), parent_col);
                    parent_col
                };

                let color = if !commit.branches.is_empty() {
                    for branch in &commit.branches {
                        if !self.branch_colors.contains_key(branch) {
                            let color = colors[color_index % colors.len()];
                            self.branch_colors.insert(branch.clone(), color);
                            color_index += 1;
                        }
                    }
                    commit.branches.first().and_then(|b| self.branch_colors.get(b)).copied().unwrap_or(Color::White)
                } else {
                    Color::White
                };

                self.commits.push(GraphNode {
                    commit,
                    column,
                    color,
                });
            }
        }

        pub fn render(&self, f: &mut Frame) {
            let chunks = Layout::default()
                .direction(Direction::Horizontal)
                .constraints([Constraint::Percentage(70), Constraint::Percentage(30)].as_ref())
                .split(f.area());

            self.render_graph(f, chunks[0]);
            self.render_details(f, chunks[1]);
        }

        fn render_graph(&self, f: &mut Frame, area: Rect) {
            let mut lines = Vec::new();

            for (idx, node) in self.commits.iter().enumerate() {
                let is_selected = idx == self.selected_index;
                let prefix = if is_selected { "> " } else { "  " };

                let mut spans = vec![
                    Span::styled(prefix, Style::default().fg(Color::Yellow)),
                ];

                for col in 0..=node.column {
                    if col == node.column {
                        spans.push(Span::styled("●", Style::default().fg(node.color)));
                    } else {
                        spans.push(Span::styled("│", Style::default().fg(Color::DarkGray)));
                    }
                    if col < node.column {
                        spans.push(Span::styled("──", Style::default().fg(Color::DarkGray)));
                    }
                }

                spans.push(Span::styled(" ", Style::default()));
                spans.push(Span::styled(
                    &node.commit.hash[..7],
                    Style::default().fg(Color::Cyan).add_modifier(Modifier::BOLD),
                ));
                spans.push(Span::styled(" ", Style::default()));

                for branch in &node.commit.branches {
                    spans.push(Span::styled(
                        format!("({})", branch),
                        Style::default()
                            .fg(self.branch_colors.get(branch).copied().unwrap_or(Color::White))
                            .add_modifier(Modifier::BOLD),
                    ));
                    spans.push(Span::styled(" ", Style::default()));
                }

                spans.push(Span::styled(
                    &node.commit.message,
                    Style::default().fg(if is_selected { Color::Yellow } else { Color::White }),
                ));

                lines.push(Line::from(spans));
            }

            let graph_text = Text::from(lines);
            let paragraph = Paragraph::new(graph_text)
                .block(Block::default().borders(Borders::ALL).title("Git History"))
                .wrap(Wrap { trim: true });

            f.render_widget(paragraph, area);
        }

        fn render_details(&self, f: &mut Frame, area: Rect) {
            if let Some(node) = self.commits.get(self.selected_index) {
                let commit = &node.commit;
                let details = vec![
                    Line::from(vec![
                        Span::styled("Commit: ", Style::default().fg(Color::Cyan)),
                        Span::styled(&commit.hash, Style::default().add_modifier(Modifier::BOLD)),
                    ]),
                    Line::from(""),
                    Line::from(vec![
                        Span::styled("Author: ", Style::default().fg(Color::Green)),
                        Span::styled(&commit.author, Style::default()),
                    ]),
                    Line::from(vec![
                        Span::styled("Date: ", Style::default().fg(Color::Green)),
                        Span::styled(&commit.date, Style::default()),
                    ]),
                    Line::from(""),
                    Line::from(vec![
                        Span::styled("Message:", Style::default().fg(Color::Yellow)),
                    ]),
                    Line::from(commit.message.as_str()),
                    Line::from(""),
                    Line::from(vec![
                        Span::styled("Branches:", Style::default().fg(Color::Magenta)),
                    ]),
                ];

                let mut branch_lines = Vec::new();
                for branch in &commit.branches {
                    branch_lines.push(Line::from(vec![
                        Span::styled("  • ", Style::default().fg(Color::DarkGray)),
                        Span::styled(
                            branch,
                            Style::default()
                                .fg(self.branch_colors.get(branch).copied().unwrap_or(Color::White))
                                .add_modifier(Modifier::BOLD),
                        ),
                    ]));
                }

                let mut all_lines = details;
                all_lines.extend(branch_lines);

                let paragraph = Paragraph::new(Text::from(all_lines))
                    .block(Block::default().borders(Borders::ALL).title("Commit Details"))
                    .wrap(Wrap { trim: true })
                    .alignment(Alignment::Left);

                f.render_widget(paragraph, area);
            } else {
                let paragraph = Paragraph::new("No commit selected")
                    .block(Block::default().borders(Borders::ALL).title("Commit Details"))
                    .alignment(Alignment::Center);
                f.render_widget(paragraph, area);
            }
        }

        pub fn handle_key(&mut self, key: KeyCode) -> bool {
            match key {
                KeyCode::Up => {
                    if self.selected_index > 0 {
                        self.selected_index -= 1;
                    }
                    true
                }
                KeyCode::Down => {
                    if self.selected_index < self.commits.len().saturating_sub(1) {
                        self.selected_index += 1;
                    }
                    true
                }
                KeyCode::Char('q') => false,
                _ => true,
            }
        }
    }

    pub fn run_tui() {
        enable_raw_mode().unwrap();
        let mut stdout = io::stdout();
        execute!(stdout, EnterAlternateScreen).unwrap();
        let backend = CrosstermBackend::new(stdout);
        let mut terminal = ratatui::Terminal::new(backend).unwrap();

        let mut graph = GitGraph::new();
        graph.load_history();

        let mut should_quit = false;

        while !should_quit {
            terminal
                .draw(|f| {
                    graph.render(f);
                })
                .unwrap();

            if let Event::Key(key) = event::read().unwrap() {
                should_quit = !graph.handle_key(key.code);
            }
        }

        disable_raw_mode().unwrap();
        execute!(
            terminal.backend_mut(),
            LeaveAlternateScreen
        ).unwrap();
    }
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 16,008 bytes; 599 lines; SHA-256 `e98cd3e540bd2ad7669ec18b7e57efe19a5d3e388ae21bd63a51bf81bdd674e7`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "FineGiT"
version = "0.1.0"
dependencies = [
 "crossterm",
 "ratatui",
]

[[package]]
name = "allocator-api2"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "683d7910e743518b0e34f1186f92494becacb047c7b6bf616c96772180fef923"

[[package]]
name = "bitflags"
version = "2.13.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b588b76d00fde79687d7646a9b5bdf3cc0f655e0bbd080335a95d7e96f3587da"

[[package]]
name = "cassowary"
version = "0.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "df8670b8c7b9dae1793364eafadf7239c40d669904660c5960d74cfd80b46a53"

[[package]]
name = "castaway"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dec551ab6e7578819132c713a93c022a05d60159dc86e7a7050223577484c55a"
dependencies = [
 "rustversion",
]

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "compact_str"
version = "0.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7fd622ebbb56a5b2ccb651b32b911cdeb2a9b4b11776b2473bf26a26a286244e"
dependencies = [
 "castaway",
 "cfg-if",
 "itoa",
 "rustversion",
 "ryu",
 "static_assertions",
]

[[package]]
name = "crossterm"
version = "0.28.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "829d955a0bb380ef178a640b91779e3987da38c9aea133b20614cfed8cdea9c6"
dependencies = [
 "bitflags",
 "crossterm_winapi",
 "mio",
 "parking_lot",
 "rustix",
 "signal-hook",
 "signal-hook-mio",
 "winapi",
]

[[package]]
name = "crossterm_winapi"
version = "0.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "acdd7c62a3665c7f6830a51635d9ac9b23ed385797f70a83bb8bafe9c572ab2b"
dependencies = [
 "winapi",
]

[[package]]
name = "darling"
version = "0.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "88490bf1b990d87eaaa7ac8aa887f629a08e7359765b4911faf63c3763347d23"
dependencies = [
 "darling_core",
 "darling_macro",
]

[[package]]
name = "darling_core"
version = "0.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "084e274f91c482280130e1e34e0b8d6e66776a060d7b6de7b84289ca778868c4"
dependencies = [
 "ident_case",
 "proc-macro2",
 "quote",
 "strsim",
 "syn 3.0.3",
]

[[package]]
name = "darling_macro"
version = "0.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "68f5792fa0d41cd2325ce0ffa64f0a340eaebd4971a3a0c5e1ffd2cc488a355e"
dependencies = [
 "darling_core",
 "quote",
 "syn 3.0.3",
]

[[package]]
name = "either"
version = "1.17.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9e5e8f6c15a24b9a3ee5efec809ccd006d3b30e8b3bb63c39af737c7f87daa1d"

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
name = "foldhash"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d9c4f5dac5e15c24eb999c26181a6ca40b39fe946cbe4c263c7209467bc83af2"

[[package]]
name = "hashbrown"
version = "0.15.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9229cfe53dfd69f0609a49f65461bd93001ea1ef889cd5529dd176593f5338a1"
dependencies = [
 "allocator-api2",
 "equivalent",
 "foldhash",
]

[[package]]
name = "heck"
version = "0.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2304e00983f87ffb38b55b444b5e3b60a884b5d30c0fca7d82fe33449bbe55ea"

[[package]]
name = "ident_case"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9e0384b61958566e926dc50660321d12159025e767c18e043daf26b70104c39"

[[package]]
name = "indoc"
version = "2.0.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "79cf5c93f93228cf8efb3ba362535fb11199ac548a09ce117c9b1adc3030d706"
dependencies = [
 "rustversion",
]

[[package]]
name = "instability"
version = "0.3.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2bf84e73fa6f27f299dec58e13223cf70db80da872eb921d4f6138342a0eabc8"
dependencies = [
 "darling",
 "indoc",
 "proc-macro2",
 "quote",
 "syn 3.0.3",
]

[[package]]
name = "itertools"
version = "0.13.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "413ee7dfc52ee1a4949ceeb7dbc8a33f2d6c088194d9f922fb8318faf1f01186"
dependencies = [
 "either",
]

[[package]]
name = "itoa"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f42a60cbdf9a97f5d2305f08a87dc4e09308d1276d28c869c684d7777685682"

[[package]]
name = "libc"
version = "0.2.189"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3eaf3ede3fee6db1a4c2ee091bf8a8b4dccdc6d17f656fb07896ee72867612f2"

[[package]]
name = "linux-raw-sys"
version = "0.4.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d26c52dbd32dccf2d10cac7725f8eae5296885fb5703b261f7d0a0739ec807ab"

[[package]]
name = "lock_api"
version = "0.4.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "224399e74b87b5f3557511d98dff8b14089b3dadafcab6bb93eab67d3aace965"
dependencies = [
 "scopeguard",
]

[[package]]
name = "log"
version = "0.4.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ceec5bc11778974d1bcb055b18002eba7f4b3518b6a0081b3af5f21666da9ad"

[[package]]
name = "lru"
version = "0.12.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "234cf4f4a04dc1f57e24b96cc0cd600cf2af460d4161ac5ecdd0af8e1f3b2a38"
dependencies = [
 "hashbrown",
]

[[package]]
name = "mio"
version = "1.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "30d65c71f1ce40ab09135ce117d742b9f8a19ff91a41a8b57ed50bc2de59c427"
dependencies = [
 "libc",
 "log",
 "wasi",
 "windows-sys 0.61.2",
]

[[package]]
name = "parking_lot"
version = "0.12.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "93857453250e3077bd71ff98b6a65ea6621a19bb0f559a85248955ac12c45a1a"
dependencies = [
 "lock_api",
 "parking_lot_core",
]

[[package]]
name = "parking_lot_core"
version = "0.9.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2621685985a2ebf1c516881c026032ac7deafcda1a2c9b7850dc81e3dfcb64c1"
dependencies = [
 "cfg-if",
 "libc",
 "redox_syscall",
 "smallvec",
 "windows-link",
]

[[package]]
name = "paste"
version = "1.0.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "57c0d7b74b563b49d38dae00a0c37d4d6de9b432382b2892f0574ddcae73fd0a"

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
name = "ratatui"
version = "0.28.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fdef7f9be5c0122f890d58bdf4d964349ba6a6161f705907526d891efabba57d"
dependencies = [
 "bitflags",
 "cassowary",
 "compact_str",
 "crossterm",
 "instability",
 "itertools",
 "lru",
 "paste",
 "strum",
 "strum_macros",
 "unicode-segmentation",
 "unicode-truncate",
 "unicode-width",
]

[[package]]
name = "redox_syscall"
version = "0.5.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed2bf2547551a7053d6fdfafda3f938979645c44812fbfcda098faae3f1a362d"
dependencies = [
 "bitflags",
]

[[package]]
name = "rustix"
version = "0.38.44"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fdb5bc1ae2baa591800df16c9ca78619bf65c0488b41b96ccec5d11220d8c154"
dependencies = [
 "bitflags",
 "errno",
 "libc",
 "linux-raw-sys",
 "windows-sys 0.59.0",
]

[[package]]
name = "rustversion"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf54715a573b99ac80df0bc206da022bcd442c974952c7b9720069370852e21f"

[[package]]
name = "ryu"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9774ba4a74de5f7b1c1451ed6cd5285a32eddb5cccb8cc655a4e50009e06477f"

[[package]]
name = "scopeguard"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "94143f37725109f92c262ed2cf5e59bce7498c01bcc1502d7b9afe439a4e9f49"

[[package]]
name = "signal-hook"
version = "0.3.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d881a16cf4426aa584979d30bd82cb33429027e42122b169753d6ef1085ed6e2"
dependencies = [
 "libc",
 "signal-hook-registry",
]

[[package]]
name = "signal-hook-mio"
version = "0.2.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b75a19a7a740b25bc7944bdee6172368f988763b744e3d4dfe753f6b4ece40cc"
dependencies = [
 "libc",
 "mio",
 "signal-hook",
]

[[package]]
name = "signal-hook-registry"
version = "1.4.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c4db69cba1110affc0e9f7bcd48bbf87b3f4fc7c61fc9155afd4c469eb3d6c1b"
dependencies = [
 "errno",
 "libc",
]

[[package]]
name = "smallvec"
version = "1.15.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ed6a63f02c8539c91a8685a86f4099661ba3da017932f6ebbea6de3f0fa7c90"

[[package]]
name = "static_assertions"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a2eb9349b6444b326872e140eb1cf5e7c522154d69e7a0ffb0fb81c06b37543f"

[[package]]
name = "strsim"
version = "0.11.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7da8b5736845d9f2fcb837ea5d9e2628564b3b043a70948a3f0b778838c5fb4f"

[[package]]
name = "strum"
version = "0.26.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8fec0f0aef304996cf250b31b5a10dee7980c85da9d759361292b8bca5a18f06"
dependencies = [
 "strum_macros",
]

[[package]]
name = "strum_macros"
version = "0.26.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4c6bee85a5a24955dc440386795aa378cd9cf82acd5f764469152d2270e581be"
dependencies = [
 "heck",
 "proc-macro2",
 "quote",
 "rustversion",
 "syn 2.0.119",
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
name = "syn"
version = "3.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "53e9bae58849f64dfa4f5d5ae372c8341f7305f82a3868709269343628b659a3"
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
name = "unicode-segmentation"
version = "1.13.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c6f5d3c3b1bf09027a88a6bc961fc00497d651009560b5463668dc81b0fa87a8"

[[package]]
name = "unicode-truncate"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b3644627a5af5fa321c95b9b235a72fd24cd29c648c2c379431e6628655627bf"
dependencies = [
 "itertools",
 "unicode-segmentation",
 "unicode-width",
]

[[package]]
name = "unicode-width"
version = "0.1.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7dd6e30e90baa6f72411720665d41d89b9a3d039dc45b8faea1ddd07f617f6af"

[[package]]
name = "wasi"
version = "0.11.1+wasi-snapshot-preview1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ccf3ec651a847eb01de73ccad15eb7d99f80485de043efb2f370cd654f4ea44b"

[[package]]
name = "winapi"
version = "0.3.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5c839a674fcd7a98952e593242ea400abe93992746761e38641405d28b00f419"
dependencies = [
 "winapi-i686-pc-windows-gnu",
 "winapi-x86_64-pc-windows-gnu",
]

[[package]]
name = "winapi-i686-pc-windows-gnu"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac3b87c63620426dd9b991e5ce0329eff545bccbbb34f3be09ff6fb6ab51b7b6"

[[package]]
name = "winapi-x86_64-pc-windows-gnu"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "712e227841d057c1ee1cd2fb22fa7e5a5461ae8e48fa2ca79ec42cfc1931183f"

[[package]]
name = "windows-link"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f0805222e57f7521d6a62e36fa9163bc891acd422f971defe97d64e70d0a4fe5"

[[package]]
name = "windows-sys"
version = "0.59.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e38bc4d79ed67fd075bcc251a1c39b32a1776bbe92e5bef1f0bf1f8c531853b"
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
```
