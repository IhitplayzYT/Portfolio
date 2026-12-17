# CStaM — Project context archive

> Generated 2026-12-18 from `Projects/CStaM`. Complete included text files are embedded below.

## Project metadata

- Name: `CStaM`
- Greek sin: zeta
- Era: I — The Primordial Sins
- Sin: Zeta
- Subtitle: CStaM project
- GitHub repository: https://github.com/IhitplayzYT/CStaM
- Technology stack: Rust, C, Code Generation, State Machines, Async
- Source directory: `Projects/CStaM/`
- Included readable files: 10 (57,904 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
CStaM/
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/cstam.rs
  src/helper.rs
  src/main.rs
  test.c
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 105,774,536 bytes across files.
- `target/` — pruned directory; 230,951,566 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`



## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 3,547 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `test.c`
- 2: `struct Point {`
- 22: `struct Point * r1 = a1();`
- 23: `struct Point * r2 = a2(r1);`

### `src/cstam.rs`
- 3: `pub mod Cstam {`
- 4: `const HASH_SIZE: usize = 5;`
- 9: `pub fn process_dir(_fpath: String) {}`
- 11: `pub fn process_file(fname: String) {`
- 90: `pub fn Gen_Poll_Type(fn_name: String,ret_type: String) -> String{`
- 94: `pub fn hashed_digest(digest:String) -> String {`
- 99: `pub fn Get_Fn_Name_Ordered(fn_body:String,is_async: & HashSet<&String>) -> Vec<String> {`
- 130: `pub fn Gen_Future(fn_name:String,fn_body:String,is_async: & HashSet<&String>,names: Vec<String>,future_map: &mut HashMap<String,String>,fn_body_map: &HashMap<String,String>) -> String {`
- 148: `pub fn Gen_Enum(fn_name:String,fn_body:String,names: Vec<String>) -> String {`
- 166: `pub fn Gen_Poll(fn_name:String,fn_body:String,is_async: & HashSet<&String>,s_enum:String,s_Future: String) -> String {`
- 360: `pub fn split_args(args: &str) -> Vec<String> {`
- 380: `pub struct FunctionCall {`
- 387: `pub fn parse_calls(text: &str) -> Vec<FunctionCall> {`
- 448: `pub fn Extract_Persistent_Vars(fn_body:String,is_async: & HashSet<&String>) -> String {`

### `src/helper.rs`
- 3: `pub mod Helper {`
- 4: `pub const OK: i32 = 0;`
- 5: `pub const ERR: i32 = 1;`
- 6: `pub const DBG_STR: &str = "";`
- 9: `pub struct CLI {`
- 14: `impl CLI {`
- 15: `pub fn new() -> CLI {`
- 23: `pub fn Help() {`
- 28: `pub fn Parse_Args() -> CLI {`

### `src/main.rs`
- 3: `mod cstam;`
- 4: `mod helper;`
- 6: `fn main() {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `Cargo.toml`

- 173 bytes; 11 lines; SHA-256 `38e43c5441c357a7219cbaf3486c6f7bd90b43427a61b4ae73c66a648707318f`.

```toml
[package]
name = "CStaM"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
regex = "1.12.3"
sha2 = "0.10"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,022 bytes; 674 lines; SHA-256 `f116f71e8acd28db97ab94bba7824e1b4b7280aab66505aa231252bfa2e336b9`.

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

CStaM :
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

    CStaM Copyright (C) 2026 Ihit R Acharya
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

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```md

```

### `src/cstam.rs`

- 17,471 bytes; 472 lines; SHA-256 `3c7205d47a5c5b5900a16dc275a0d942461c46dbce2b6accb0d54e15c0acc620`.

```rust
#![allow(non_camel_case_types,non_snake_case,dead_code)]

pub mod Cstam {
const HASH_SIZE: usize = 5;
    use std::{collections::{HashMap, HashSet}, fmt::format, fs::TryLockError::WouldBlock};
    use regex::Regex;
    use sha2::{Digest, Sha256};

    pub fn process_dir(_fpath: String) {}

    pub fn process_file(fname: String) {
        if let Ok(doc) = std::fs::read_to_string(fname) {
            let l = doc.len();
            let bytes = doc.as_bytes();
            let re = Regex::new(
                r"(?m)^\s*(?:[A-Za-z_][A-Za-z0-9_\s\*]+)\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(",
            )
            .unwrap();
            let mut async_fns: Vec<String> = vec![];
            for i in re.captures_iter(&doc) {
                async_fns.push(i[1].to_string());
            }

            let is_async: HashSet<_> = async_fns.iter().collect();

            let mut start = 0;
            let mut Future_Map:HashMap<String,String> = HashMap::new();
            let mut Fn_Body_Map:HashMap<String,String> = HashMap::new();
            while start < l {
                let pos = doc[start..].find("async").unwrap_or(l);
                if pos >= l {
                    break;
                }

                let mut temp = doc[start+pos..].find("(").unwrap_or(l);
                if temp >= l {
                    break;
                }

                let temp_end = temp;
                while temp > 0 && bytes[temp+start+pos] != b' ' {
                    temp -= 1;
                }

                let cur_fn_name:Vec<u8> = bytes[temp+start+pos+1..start+pos+temp_end].iter().map(|x| x.clone()).into_iter().collect();
                let fn_name:String = String::from_utf8(cur_fn_name).unwrap();

                println!("Cur fn = {fn_name}");

                let mut ret_type = "".to_string();
                let k = temp;
                while temp > 0 && &doc[start+pos..temp+start+pos] != "async "{
                    temp -= 1;
                }
                ret_type += &doc[temp+start+pos..k+start+pos];

                let rel_off = doc[start+pos..].find("{").unwrap_or(l);
                if rel_off >= l {
                    break;
                }

                let mut stack = 1;
                let mut k = start + pos + rel_off+1;
                while stack != 0 && k <= l {
                    match bytes[k] {
                        b'{' => stack += 1,
                        b'}' => stack -= 1,
                        _ => {}
                    }
                    k += 1;
                }
                let (fn_start, fn_end) = (start + pos + rel_off, k);
                let fn_body: String = String::from_utf8(bytes[fn_start..fn_end].iter().map(|x| x.clone()).into_iter().collect::<Vec<u8>>()).unwrap();
                println!("{fn_name} => {}",fn_body);
                Fn_Body_Map.insert(fn_name.clone(),fn_body.clone());

                    let names = Get_Fn_Name_Ordered(fn_body.clone(), &is_async);
                    let (poll_enum,state_enum,future_struct) = (Gen_Poll_Type(fn_name.clone(),ret_type),Gen_Enum(fn_name.clone(),fn_body.clone(),names.clone()),Gen_Future(fn_name.clone(), fn_body.clone(), &is_async, names.clone(),&mut Future_Map,&Fn_Body_Map));
                    Future_Map.insert(fn_name.clone(), future_struct.clone());
                    println!("Enum  => {}",state_enum);
                    println!("Future  => {}",future_struct);
                    println!("Poll Enum  => {}",poll_enum);
                    let poll_fn = Gen_Poll(fn_name, fn_body, &is_async, state_enum, future_struct);
                    println!("{poll_fn}");
                start = fn_end;
            }
        }
    }

    pub fn Gen_Poll_Type(fn_name: String,ret_type: String) -> String{ 
        format!("typedef enum e_PollStatus{{\nPOLL_PENDING,\nPOLL_READY\n}} PollStatus;\n\ntypedef struct s_PollResult{{\nPollStatus status;\n{ret_type} result;\n}} {fn_name}_PollResult;\n")
    }

    pub fn hashed_digest(digest:String) -> String {
        let mut hasher = Sha256::new();
        hasher.update(digest.as_bytes());
        format!("{:x}", hasher.finalize())
    } 
    pub fn Get_Fn_Name_Ordered(fn_body:String,is_async: & HashSet<&String>) -> Vec<String> { 
        let mut fn_names = String::new();
        fn_body.split_ascii_whitespace().for_each(|s| {
            for start in 0..s.len() {
                for end in start + 1..=s.len() {
                    if let Some(sub) = s.get(start..end) {
                        if is_async.contains(&sub.to_string()) {
                            fn_names += " ";
                            fn_names += sub;
                        }
                    }
                }
            }
        });
        let fn_names = fn_names.trim();
       fn_names.split_ascii_whitespace().map(|x| x.to_string()).collect::<Vec<String>>()
    }

    /*
        a() {
        }

        b() {
        a()
        c()
        }

     */


// We assume Hoisting to not be there and it be sequentially defined to avoid maintaining of ast to parse Future creation orders
    pub fn Gen_Future(fn_name:String,fn_body:String,is_async: & HashSet<&String>,names: Vec<String>,future_map: &mut HashMap<String,String>,fn_body_map: &HashMap<String,String>) -> String {
        let ret = format!("typedef struct s_Future_{} {{\ne_State_{}_{} state;\n{{}}\n}} Future_{};\n",fn_name.clone(),fn_name.clone(),&hashed_digest(fn_body.clone())[..HASH_SIZE],fn_name.clone()); 
        let mut s_future = "".to_string();
        for i in &names {
                if future_map.contains_key(i){
                }else{
                    let k = s_future.clone();
                    let t = &Gen_Future(i.to_string(), fn_body_map[i].clone(), &is_async,Get_Fn_Name_Ordered(fn_body_map[i].clone(), &is_async) , future_map, fn_body_map);
                    future_map.insert(fn_name.clone(), t.to_string());
                    s_future = t.to_string() + "\n" + &k;

                }
                    s_future += &format!("Future_{i} fn_{i};\n");
        }
        let vars = Extract_Persistent_Vars(fn_body, &is_async);
        ret.replace("{}", &(s_future + &vars))
    }

    pub fn Gen_Enum(fn_name:String,fn_body:String,names: Vec<String>) -> String {
        let ret = format!("typedef enum e_State_{} {{\n{{}}\n}} e_State_{}_{};\n",fn_name,fn_name,&hashed_digest(fn_body.clone())[..HASH_SIZE]);
        let mut counts = HashMap::<String, usize>::new();
        let states = names.iter().map(|name| {
                let n = counts.entry(name.clone()).or_insert(0);
                *n += 1;
                if *n == 1 {
                    format!("Waiting{}", name)
                } else {
                    format!("Waiting{}{}", name, *n)
                }
            })
            .collect::<Vec<_>>();

        let enum_contents = std::iter::once("Start".to_string()).chain(states).chain(std::iter::once("Done".to_string())).collect::<Vec<_>>().join(",\n");
        ret.replace("{}", &enum_contents)
    }

    pub fn Gen_Poll(fn_name:String,fn_body:String,is_async: & HashSet<&String>,s_enum:String,s_Future: String) -> String {
        let ret  = format!("
{fn_name}_PollResult {fn_name}_poll(Future_{fn_name} *self) {{
    {fn_name}_PollResult ret = ({fn_name}_PollResult){{.status = POLL_PENDING}};
    while (1) {{
        switch (self->state) {{  
    {{}}
    }}

}}");

        let mut ladder = "".to_string();

        /*
        Gen code for Start
        */

        /*
         *      {
         *          printf("");
         *          let y = 9;
         *          let x = a1(y);
         *          if x > 2 {
         *              return x;
         *          }
         *          return a2(x)
         *      }
         * 
         * 
         */

        let mut buff = "".to_string();
        let mut iop = 0;
        let mut ASSIGN = "".to_string();
        let fn_map = parse_calls(&fn_body);
        for i in  fn_body.split("\n").skip(1){
        let mut has_async = "".to_string();
           for j in is_async{
            if i.contains(*j){
                has_async = j.to_string();
                break;
            }
           }

                if has_async.is_empty(){
                    if let Some(idx) = i.find("return"){
                        let mut fn_ret = i[idx+7..].trim();
                        fn_ret = &fn_ret[..fn_ret.len() - 1];
                        buff += &format!("self->state = Done;\nreturn ({fn_name}_PollResult){{.result = {fn_ret},.status = POLL_READY}};\n");
                    } else{
                        buff += i;
                        buff += "\n";
                    }
                }else{
                let (mut lp,mut rp) = (0,0);
                    if let Some(idx) = i.find(&has_async){
                     lp = idx + has_async.len()+1;
                     rp = lp + i[lp..].find(")").unwrap();
                    }
                    
                    let params = split_args(&i[lp..rp]);
                    let p_buff = params.iter().map(|x| if s_Future.contains(&(" ".to_string() + x + ";")) {format!("self->{x},")} else {x.clone()+","} ).collect::<Vec<String>>().join(" ");
                    let p_buff = &p_buff[..p_buff.len() - 1];
                    
                    
                    let mut next_state = "".to_string();

                    let sp = s_enum.find(&format!("Waiting{has_async}")).unwrap() + 7 + has_async.len()+1;
                    if let Some(z) = s_enum[sp..].find(","){
                        println!("{} {}",sp+1,sp+z);
                        next_state += &s_enum[sp +1..sp+z];
                    }else{
                    next_state = format!("Done");
                    }

                    next_state = next_state.trim().to_string();
                    let mut next_fn = "".to_string();
                    let mut next_p_buff = "".to_string();
                    let mut params = vec![];


                    if &next_state[..] != "Done" {
                    next_fn = next_state[7..].to_string();
                    let k = fn_body[fn_body.find(&i).unwrap()+i.len()..].to_string();

                    if let Some(idx) = k.find(&next_fn){
                     lp = idx + next_fn.len()+1;
                     rp = lp + k[lp..].find(")").unwrap();
                    }
                     params = split_args(&k[lp..rp]);
                     next_p_buff = params.iter().map(|x| if s_Future.contains(&(" ".to_string() + x + ";")) {format!("self->{x},")} else {x.clone()+","} ).collect::<Vec<String>>().join(" ");
                     next_p_buff = next_p_buff[..next_p_buff.len() - 1].to_string();

                     println!("{next_fn} {params:?} {next_p_buff:?}");
                }


                // TODO: FIXME: New issue is that we need to assignt he results of the async fn to the varib in the self...eg self->r1 = ret.result
                for i in &fn_map {
                    if i.function_name == has_async{
                        if let Some(var) = i.variable_name.clone(){
                            ASSIGN += &format!("\n\t\tself->{var}={has_async}_ret.result;");
                        }
                        break;
                    }

                }


                    if iop == 0{
                    ladder += &format!("
            case Start :{{
                {}self->fn_{has_async} = {has_async}({p_buff});{ASSIGN}
                self->state = Waiting{has_async}; 
                continue;
            }}

            case Waiting{has_async} :{{
                {has_async}_PollResult {has_async}_ret = {has_async}_poll(&self->fn_{has_async});
                if ({has_async}_ret.status == POLL_PENDING) {{return ret;}}{}{ASSIGN}
                self->fn_{next_fn} = {next_fn}({next_p_buff});
                self->state = {next_state};
                continue;
            }}
                    ",if buff.is_empty(){buff.clone()} else {"\n".to_string()+&buff},if buff.is_empty(){buff.clone()} else {"\n".to_string()+&buff});
                    
                        
                }
                else if &next_state[..] == "Done"{
            ladder += &format!("
            case Waiting{has_async} :{{
                {has_async}_PollResult {has_async}_ret = {has_async}_poll(&self->fn_{has_async});
                if ({has_async}_ret.status == POLL_PENDING) {{return ret;}}{}{ASSIGN}
                self->state = {next_state};
                continue;
            }}
                   ",if buff.is_empty(){buff.clone()} else {"\n".to_string()+&buff}) 
                }
                else{


                    ladder += &format!("
            case Waiting{has_async} :{{
                {has_async}_PollResult {has_async}_ret = {has_async}_poll(&self->fn_{has_async});
                if ({has_async}_ret.status == POLL_PENDING) return ret;{}{ASSIGN}
                self->fn_{next_fn} = {next_fn}({next_p_buff});
                self->state = {next_state};
                continue;
            }}
                    ",if buff.is_empty(){buff.clone()} else {"\n".to_string()+&buff});}

                    iop +=1;
                    buff.clear();
                }
                ASSIGN.clear();
        }

        /*

        for i in s_enum.split("\n").skip(1){
            if i.ends_with(",") {
                let e_var = &i[..i.len() - 1];
                let e_fn_name = &e_var[7..];
                ladder += &format!("
                    case {e_var}:{{
                        ret = {e_fn_name}_poll(&self->fn_{e_fn_name});
                        if (ret.result = POLL_PENDING) return ret;
                        self->

                    }}
                ")

            }
        }

        */

        /*
        Gen code for Done 
        */

        ladder += &format!("
            case DONE :{{
                return ({fn_name}_PollResult){{
                    .status = POLL_READY,
                    .result = self->result
                }};
            }}
        }}
        ");

        ret.replace("{}", &ladder)
    }

pub fn split_args(args: &str) -> Vec<String> {
    let mut out = Vec::new();
    let mut start = 0;
    let mut depth = 0;
    for (i, ch) in args.char_indices() {
        match ch {
            '(' => depth += 1,
            ')' => depth -= 1,
            ',' if depth == 0 => {
                out.push(args[start..i].trim().to_string());
                start = i + 1;
            }
            _ => {}
        }
    }
    out.push(args[start..].trim().to_string());
    out
}

#[derive(Debug, Clone)]
pub struct FunctionCall {
    pub variable_type: Option<String>,
    pub variable_name: Option<String>,
    pub function_name: String,
    pub parameter_list: Vec<String>,
}

pub fn parse_calls(text: &str) -> Vec<FunctionCall> {
    let mut result = Vec::new();
    for line in text.lines() {
        let line = line.trim();
        if line.is_empty() {
            continue;
        }
        let (variable_type, variable_name, rhs) =
            if let Some(eq_pos) = line.find('=') {
                let lhs = line[..eq_pos].trim();
                let rhs = line[eq_pos + 1..].trim();
                let parts: Vec<&str> =
                    lhs.split_whitespace().collect();
                if parts.len() >= 2 {
                    let variable_name =
                        parts.last().unwrap().to_string();

                    let variable_type =
                        parts[..parts.len() - 1].join(" ");
                    (
                        Some(variable_type),
                        Some(variable_name),
                        rhs,
                    )
                } else {
                    (None, None, rhs)
                }
            } else {
                (None, None, line)
            };
        let Some(open_pos) = rhs.find('(') else {
            continue;
        };
        let function_name = rhs[..open_pos].trim().to_string();
        let bytes = rhs.as_bytes();
        let mut depth = 1;
        let mut i = open_pos + 1;
        while i < bytes.len() && depth > 0 {
            match bytes[i] {
                b'(' => depth += 1,
                b')' => depth -= 1,
                _ => {}
            }
            i += 1;
        }
        if depth != 0 {
            continue;
        }
        let p_list =rhs[open_pos + 1..i - 1].trim().to_string();
        result.push(FunctionCall {
            variable_type,
            variable_name,
            function_name,
            parameter_list:split_args(&p_list)
        });
    }
    result
}



    pub fn Extract_Persistent_Vars(fn_body:String,is_async: & HashSet<&String>) -> String {
        let mut ret = "".to_string();
        let fxn_call_table = parse_calls(&fn_body);
        let l = fxn_call_table.len();
        for i in 0..l {
            if is_async.contains(&fxn_call_table[i].function_name) {
                for k in &fxn_call_table[i].parameter_list{
                for j in 0..i{
                    if let Some(name) = fxn_call_table[j].variable_name.clone(){
                        if name == k.clone() {
                            if let Some(n_type) = fxn_call_table[j].variable_type.clone(){
                            ret += &format!("{n_type} {name};\n");
                            }
                        }
                    }
                }
            }
            }
        } 
        ret
    }


}

```

### `src/helper.rs`

- 1,083 bytes; 43 lines; SHA-256 `7916ca2be9ddda686b7e86119ace0b8ff4ca820991a99d68339bdfc759b4d4e4`.

```rust
#![allow(non_camel_case_types,non_snake_case,dead_code)]

pub mod Helper {
    pub const OK: i32 = 0;
    pub const ERR: i32 = 1;
    pub const DBG_STR: &str = "";

    #[derive(Debug,Clone,PartialEq)]
    pub struct CLI {
        pub targets: Vec<String>,
        pub dbg: bool,
    }

    impl CLI {
        pub fn new() -> CLI {
            Self {
                targets: vec![],
                dbg: false,
            }
        }
    }

    pub fn Help() {
        println!("{DBG_STR}");
        std::process::exit(OK);
    }

    pub fn Parse_Args() -> CLI {
        let mut ret = CLI::new();
        let clargs: Vec<String> = std::env::args().collect::<Vec<String>>();
        for i in &clargs {
            if &i[..] == "-h" || &i[..] == "--help" || &i[..] == "-H" || &i[..] == "--HELP" {
                Help();
            } else if &i[..] == "-d" || &i[..] == "--debug" || &i[..] == "-D" || &i[..] == "--DEBUG"
            {
                ret.dbg = true;
            } else {
                ret.targets.push(i.to_string());
            }
        }
        ret
    }
}
```

### `src/main.rs`

- 240 bytes; 15 lines; SHA-256 `e12866897f6b797f382800438748f93ad50ff67176a667143b07ba44c46fab89`.

```rust
use crate::{cstam::Cstam, helper::Helper};

mod cstam;
mod helper;

fn main() {
    let args = Helper::Parse_Args();
    if args.dbg {
        println!("{:?}",args);
    }
    for i in args.targets{
        Cstam::process_file(i);
    }

}
```

### `test.c`

- 368 bytes; 25 lines; SHA-256 `206253393dd952ea0ef27ff1582920d7ec529be82b7ad16639c954352a0e9abd`.

```c
#include <stdio.h>
struct Point {
    int x,y;
};



async struct Point * a1(struct Point * y){
    printf("In 1");
    
}
async struct Point * a2(struct Point * y){
    printf("In 2");

}
async struct Point * a3(struct Point * y){
    printf("In 3");

} 

async void hello_async(char ** z) {
    struct Point * r1 = a1();
    struct Point * r2 = a2(r1);
    a3(r2);
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 3,547 bytes; 138 lines; SHA-256 `016613fadc1189a208dac914c7ae28921804ae8496635825c48685fd03c57cc9`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "CStaM"
version = "0.1.0"
dependencies = [
 "regex",
 "sha2",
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
name = "block-buffer"
version = "0.10.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3078c7629b62d3f0439517fa394996acacc5cbc91c5a20d8c658e77abd503a71"
dependencies = [
 "generic-array",
]

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "cpufeatures"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "59ed5838eebb26a2bb2e58f6d5b5316989ae9d08bab10e0e6d103e656d1b0280"
dependencies = [
 "libc",
]

[[package]]
name = "crypto-common"
version = "0.1.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "78c8292055d1c1df0cce5d180393dc8cce0abec0a7102adb6c7b1eef6016d60a"
dependencies = [
 "generic-array",
 "typenum",
]

[[package]]
name = "digest"
version = "0.10.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9ed9a281f7bc9b7576e61468ba615a66a5c8cfdff42420a70aa82701a3b1e292"
dependencies = [
 "block-buffer",
 "crypto-common",
]

[[package]]
name = "generic-array"
version = "0.14.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85649ca51fd72272d7821adaf274ad91c288277713d9c18820d8499a7ff69e9a"
dependencies = [
 "typenum",
 "version_check",
]

[[package]]
name = "libc"
version = "0.2.186"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "68ab91017fe16c622486840e4c83c9a37afeff978bd239b5293d61ece587de66"

[[package]]
name = "memchr"
version = "2.8.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6b947ae49db0d222b1dbc6b113ce7248a3fc3a6ca21b696717bfc000ba4484d8"

[[package]]
name = "regex"
version = "1.12.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e10754a14b9137dd7b1e3e5b0493cc9171fdd105e0ab477f51b72e7f3ac0e276"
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
version = "0.8.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc897dd8d9e8bd1ed8cdad82b5966c3e0ecae09fb1907d58efaa013543185d0a"

[[package]]
name = "sha2"
version = "0.10.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a7507d819769d01a365ab707794a4084392c824f54a7a6a7862f8c3d0892b283"
dependencies = [
 "cfg-if",
 "cpufeatures",
 "digest",
]

[[package]]
name = "typenum"
version = "1.20.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6f5e870be6c3b371b77fe0ee0bafb859fa4964b4404c27de1d380043c4dda20"

[[package]]
name = "version_check"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0b928f33d975fc6ad9f86c8f283853ad26bdd5b10b7f1542aa2fa15e2289105a"
```
