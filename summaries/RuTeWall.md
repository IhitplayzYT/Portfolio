# RuTeWall — Project context archive

> Generated 2026-12-18 from `Projects/RuTeWall`. Complete included text files are embedded below.

## Project metadata

- Name: `RuTeWall`
- Greek sin: epsilon
- Era: I — The Primordial Sins
- Sin: Epsilon
- Subtitle: A Rust command gateway shaped around FIFO requests and policy rules.
- Description: RuTeWall is a Rust and libc project for routing command requests through a named FIFO and a configurable policy. Its rule set brings together command allow and deny lists, filesystem entries, and a network toggle; the request flow tokenizes input, evaluates command and path rules, and launches the selected command.
- GitHub repository: https://github.com/IhitplayzYT/RuTeWall
- Technology stack: Rust, libc, Unix FIFO, Command Policies, Filesystem Checks, IPC
- Source directory: `Projects/RuTeWall/`
- Included readable files: 11 (52,341 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
RuTeWall/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  sample.conf
  src/
  src/helper.rs
  src/main.rs
  src/rutewall.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 65,215 bytes across files.
- `target/` — pruned directory; 31,594,071 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# RuTeWall

A Rust-based command execution firewall that provides controlled access to system commands through a FIFO pipe interface. RuTeWall enforces security policies by validating commands against allow/deny lists, filesystem permissions, and network access rules before execution.

## Why RuTeWall?

RuTeWall addresses the need for secure command execution in constrained environments. It provides:

- **Command Whitelisting/Blacklisting**: Explicit control over which commands can be executed
- **Filesystem Access Control**: Fine-grained permissions (read/write/execute) for specific paths
- **Network Access Control**: Ability to block or allow network-capable commands
- **FIFO-based Interface**: Secure IPC mechanism for command submission
- **Configuration-driven**: Simple, human-readable configuration file format

Use cases include:
- Sandboxed development environments
- Restricted shell access for automated systems
- Secure CI/CD pipeline command execution
- Controlled access in multi-user systems

## Dependencies

- **Rust**: Edition 2021 or later
- **libc**: 0.2 (for FIFO creation and non-blocking I/O)

## Installation

### From Source

```bash
# Clone the repository
git clone <repository-url>
cd RuTeWall

# Build the project
cargo build --release

# The binary will be available at target/release/RuTeWall
```

### Using Cargo

```bash
cargo install --path .
```

## Configuration

RuTeWall uses a configuration file to define security policies. The configuration file is divided into sections:

### Command Lists

```ini
allow = [
    "cargo test",
    "cargo check",
    "cargo build",
    "git diff",
]

deny = [
    "git push",
    "rm -rf *",
]
```

- **allow**: Commands that are explicitly permitted (prefix matching supported)
- **deny**: Commands that are explicitly blocked (prefix matching supported)

### Filesystem Permissions

```ini
[filesystem]
read = ["./", "/home/user/documents"]
write = ["./src", "./target"]
execute = ["/usr/bin/git"]
```

- **read**: Paths from which files can be read
- **write**: Paths to which files can be written
- **execute**: Paths from which executables can be run

Permission modes can also use shorthand notation:
- `r` for read
- `w` for write
- `x` for execute

### Network Access

```ini
[network]
allow = false
```

- **allow**: Set to `true` to permit network commands (curl, wget, ssh, etc.), `false` to block

## Usage

### Basic Usage

```bash
# Start RuTeWall with a configuration file
./target/release/RuTeWall --path=/path/to/config.conf

# Specify a custom FIFO path
./target/release/RuTeWall --path=/path/to/config.conf --fifo=/tmp/myfifo

# Enable debug mode
./target/release/RuTeWall --path=/path/to/config.conf --debug
```

### Command Line Options

- `-d, --debug, -D`: Enable debug output
- `-h, --help, -H`: Display help information
- `--path=<file>, --conf=<file>`: Path to configuration file (required)
- `--fifo=<path>, --pipe=<path>`: Path to FIFO pipe (default: /tmp/fifo)

### Sending Commands

RuTeWall reads commands from the FIFO pipe. To send commands:

```bash
# Write to the FIFO
echo "cargo build" > /tmp/fifo

# Read the response
cat /tmp/fifo
```

### Example Workflow

1. **Create a configuration file** (`myconfig.conf`):
```ini
allow = [
    "ls",
    "cat",
    "echo",
]

deny = [
    "rm",
]

[filesystem]
read = ["./"]
write = ["./tmp"]

[network]
allow = false
```

2. **Start RuTeWall**:
```bash
./target/release/RuTeWall --path=myconfig.conf --fifo=/tmp/rutewall
```

3. **Send commands** (in another terminal):
```bash
# Allowed command
echo "ls -la" > /tmp/rutewall
cat /tmp/rutewall  # Output: Command Executed

# Denied command
echo "rm file.txt" > /tmp/rutewall
cat /tmp/rutewall  # Output: Command denied: rm

# Network command (blocked)
echo "curl http://example.com" > /tmp/rutewall
cat /tmp/rutewall  # Output: Network access disabled: curl
```

## Security Features

### Command Validation

- **Shell operator blocking**: Prevents command chaining with `|`, `&&`, `||`, `;`, `&`
- **Quote handling**: Properly parses quoted arguments
- **Prefix matching**: Allow/deny rules match command prefixes (e.g., `git` matches `git push`)

### Filesystem Protection

- **Path normalization**: Resolves `.` and `..` in paths
- **Absolute/relative path detection**: Identifies path-like arguments
- **Permission enforcement**: Checks read/write/execute access against configured rules

### Network Control

Blocks network-capable commands when disabled:
- curl, wget, ssh, scp, sftp, nc, ncat, telnet, ftp, git

## Examples

### Development Environment

```ini
allow = [
    "cargo",
    "git",
    "rustc",
]

deny = [
    "cargo publish",
    "git push",
]

[filesystem]
read = ["./"]
write = ["./src", "./target", "./Cargo.toml"]

[network]
allow = false
```

### CI/CD Pipeline

```ini
allow = [
    "npm install",
    "npm test",
    "npm build",
    "docker build",
]

deny = [
    "docker push",
    "npm publish",
]

[filesystem]
read = ["/workspace"]
write = ["/workspace/dist", "/workspace/node_modules"]

[network]
allow = true
```

## License

GPL-3.0-only - See LICENSE file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust best practices
- All tests pass (`cargo test`)
- New features include documentation
- Security implications are considered

## Troubleshooting

### FIFO Already Exists

If you see "FIFO already exists" errors, it's safe to ignore - RuTeWall will use the existing FIFO.

### Permission Denied

Ensure the FIFO path is writable:
```bash
chmod 666 /tmp/fifo
```

### Configuration Errors

- Check that the configuration file path is correct
- Verify the configuration file syntax matches the examples
- Enable debug mode with `-d` for detailed output

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 370 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.rs`
- 1: `pub mod Helper{`
- 6: `const DBG_STR: &str = "";`
- 7: `const OK:i32 = 0;`
- 8: `const ERR:i32 = -1;`
- 12: `pub struct CLI{`
- 18: `pub fn Help(){`
- 24: `impl CLI{`
- 25: `pub fn new() -> Self{`
- 29: `pub fn Parse_Args(&mut self){`

### `src/main.rs`
- 8: `mod helper;`
- 9: `mod rutewall;`
- 11: `fn main() -> Result<(), Box<dyn Error>>{`

### `src/rutewall.rs`
- 1: `pub mod Rutewall{`
- 7: `pub type Mode = u8;`
- 10: `pub struct FileSystem{`
- 15: `fn parse_perms(perms: &str) -> Mode{`
- 35: `impl Default for FileSystem{`
- 36: `fn default() -> Self {`
- 44: `pub struct Rules{`
- 51: `impl Rules{`
- 52: `pub fn new() -> Self{`
- 56: `pub fn from_path(path: &str) -> Self{`
- 104: `pub fn check_command(command: &str,allow_map:&HashSet<String>,deny_map:&HashSet<String>,fs: &HashMap<String,u8>,network:bool) -> Result<(), String> {`
- 140: `fn check_path(path: &str,fs_map: &HashMap<String,u8>) -> Result<(), String> {`
- 149: `fn path_is_under(path: &Path,ws: &Path) -> bool {`
- 153: `fn looks_like_path(s: &str) -> bool {`
- 159: `fn normalize_path<P: AsRef<Path>>(path: &P) -> PathBuf {`
- 174: `fn is_shell_operator(token: &str) -> bool {`
- 178: `fn tokenize(txt: &str) -> Result<Vec<String>, String> {`
- 216: `fn has_prefix_rule(rules: &HashSet<String>,command: &str) -> bool {`
- 222: `fn uses_network(command: &str, args: &[String]) -> bool {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 158 bytes; 10 lines; SHA-256 `f3ee6fb6dc75932971d44bd77d40ec04f954c4b60f08e4a38fcf14ad7228ddde`.

```toml
[package]
name = "RuTeWall"
description = ""
version = "0.1.0"
edition = "2021"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
libc = "0.2"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,028 bytes; 674 lines; SHA-256 `f15091b497ae467ca7ca17770d768704a2762e5009b53f4938d35a6be6e85f5d`.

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

RuTeWall :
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

    RuTeWall Copyright (C) 2026 Ihit R Acharya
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

- 5,747 bytes; 268 lines; SHA-256 `c57cb9588b34a2ebe55c85f85a5ab53f1fa9ffc58f9eeff2f8bb9da072365b70`.

````md
# RuTeWall

A Rust-based command execution firewall that provides controlled access to system commands through a FIFO pipe interface. RuTeWall enforces security policies by validating commands against allow/deny lists, filesystem permissions, and network access rules before execution.

## Why RuTeWall?

RuTeWall addresses the need for secure command execution in constrained environments. It provides:

- **Command Whitelisting/Blacklisting**: Explicit control over which commands can be executed
- **Filesystem Access Control**: Fine-grained permissions (read/write/execute) for specific paths
- **Network Access Control**: Ability to block or allow network-capable commands
- **FIFO-based Interface**: Secure IPC mechanism for command submission
- **Configuration-driven**: Simple, human-readable configuration file format

Use cases include:
- Sandboxed development environments
- Restricted shell access for automated systems
- Secure CI/CD pipeline command execution
- Controlled access in multi-user systems

## Dependencies

- **Rust**: Edition 2021 or later
- **libc**: 0.2 (for FIFO creation and non-blocking I/O)

## Installation

### From Source

```bash
# Clone the repository
git clone <repository-url>
cd RuTeWall

# Build the project
cargo build --release

# The binary will be available at target/release/RuTeWall
```

### Using Cargo

```bash
cargo install --path .
```

## Configuration

RuTeWall uses a configuration file to define security policies. The configuration file is divided into sections:

### Command Lists

```ini
allow = [
    "cargo test",
    "cargo check",
    "cargo build",
    "git diff",
]

deny = [
    "git push",
    "rm -rf *",
]
```

- **allow**: Commands that are explicitly permitted (prefix matching supported)
- **deny**: Commands that are explicitly blocked (prefix matching supported)

### Filesystem Permissions

```ini
[filesystem]
read = ["./", "/home/user/documents"]
write = ["./src", "./target"]
execute = ["/usr/bin/git"]
```

- **read**: Paths from which files can be read
- **write**: Paths to which files can be written
- **execute**: Paths from which executables can be run

Permission modes can also use shorthand notation:
- `r` for read
- `w` for write
- `x` for execute

### Network Access

```ini
[network]
allow = false
```

- **allow**: Set to `true` to permit network commands (curl, wget, ssh, etc.), `false` to block

## Usage

### Basic Usage

```bash
# Start RuTeWall with a configuration file
./target/release/RuTeWall --path=/path/to/config.conf

# Specify a custom FIFO path
./target/release/RuTeWall --path=/path/to/config.conf --fifo=/tmp/myfifo

# Enable debug mode
./target/release/RuTeWall --path=/path/to/config.conf --debug
```

### Command Line Options

- `-d, --debug, -D`: Enable debug output
- `-h, --help, -H`: Display help information
- `--path=<file>, --conf=<file>`: Path to configuration file (required)
- `--fifo=<path>, --pipe=<path>`: Path to FIFO pipe (default: /tmp/fifo)

### Sending Commands

RuTeWall reads commands from the FIFO pipe. To send commands:

```bash
# Write to the FIFO
echo "cargo build" > /tmp/fifo

# Read the response
cat /tmp/fifo
```

### Example Workflow

1. **Create a configuration file** (`myconfig.conf`):
```ini
allow = [
    "ls",
    "cat",
    "echo",
]

deny = [
    "rm",
]

[filesystem]
read = ["./"]
write = ["./tmp"]

[network]
allow = false
```

2. **Start RuTeWall**:
```bash
./target/release/RuTeWall --path=myconfig.conf --fifo=/tmp/rutewall
```

3. **Send commands** (in another terminal):
```bash
# Allowed command
echo "ls -la" > /tmp/rutewall
cat /tmp/rutewall  # Output: Command Executed

# Denied command
echo "rm file.txt" > /tmp/rutewall
cat /tmp/rutewall  # Output: Command denied: rm

# Network command (blocked)
echo "curl http://example.com" > /tmp/rutewall
cat /tmp/rutewall  # Output: Network access disabled: curl
```

## Security Features

### Command Validation

- **Shell operator blocking**: Prevents command chaining with `|`, `&&`, `||`, `;`, `&`
- **Quote handling**: Properly parses quoted arguments
- **Prefix matching**: Allow/deny rules match command prefixes (e.g., `git` matches `git push`)

### Filesystem Protection

- **Path normalization**: Resolves `.` and `..` in paths
- **Absolute/relative path detection**: Identifies path-like arguments
- **Permission enforcement**: Checks read/write/execute access against configured rules

### Network Control

Blocks network-capable commands when disabled:
- curl, wget, ssh, scp, sftp, nc, ncat, telnet, ftp, git

## Examples

### Development Environment

```ini
allow = [
    "cargo",
    "git",
    "rustc",
]

deny = [
    "cargo publish",
    "git push",
]

[filesystem]
read = ["./"]
write = ["./src", "./target", "./Cargo.toml"]

[network]
allow = false
```

### CI/CD Pipeline

```ini
allow = [
    "npm install",
    "npm test",
    "npm build",
    "docker build",
]

deny = [
    "docker push",
    "npm publish",
]

[filesystem]
read = ["/workspace"]
write = ["/workspace/dist", "/workspace/node_modules"]

[network]
allow = true
```

## License

GPL-3.0-only - See LICENSE file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust best practices
- All tests pass (`cargo test`)
- New features include documentation
- Security implications are considered

## Troubleshooting

### FIFO Already Exists

If you see "FIFO already exists" errors, it's safe to ignore - RuTeWall will use the existing FIFO.

### Permission Denied

Ensure the FIFO path is writable:
```bash
chmod 666 /tmp/fifo
```

### Configuration Errors

- Check that the configuration file path is correct
- Verify the configuration file syntax matches the examples
- Enable debug mode with `-d` for detailed output
````

### `sample.conf`

- 210 bytes; 18 lines; SHA-256 `5edfd1026a792f3ac0d8b38497656cb89eaed10aa19405079f082080104fee84`.

```conf
allow = [
    "cargo test",
    "cargo check",
    "cargo build",
    "git diff",
]

deny = [
    "git push",
    "rm -rf *",
]

[filesystem]
read = ["./"]
write = ["./src", "./target"]

[network]
allow = false
```

### `src/helper.rs`

- 1,369 bytes; 64 lines; SHA-256 `d3b3bc17abbb8f522d7a694482f2d17dc6846d8559061c02fedfd9611d920451`.

```rust
pub mod Helper{
    use std::process::exit;



    const DBG_STR: &str = "";
    const OK:i32 = 0;
    const ERR:i32 = -1;


    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool,
        pub path : Option<String>,
        pub fifo:Option<String>,
    }

    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self { dbg: false, path: None, fifo: None }
        }

        pub fn Parse_Args(&mut self){
            let args: Vec<String> = std::env::args().skip(1).collect();
            for i in args.iter(){
                if i == "-d" || i == "--debug" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == "-H"{
                    Help();
                } else if i.starts_with("--path=") || i.starts_with("--conf="){
                    if let Some(idx) = i.find("="){
                        self.path = Some(i[idx+1..].to_string());
                    }
                } else if i.starts_with("--fifo=") || i.starts_with("--pipe="){
                    if let Some(idx) = i.find("="){
                        self.fifo = Some(i[idx+1..].to_string());
                    }
                }
                else{
                    Help();
                }
            } 


        }



    }


    





}
```

### `src/main.rs`

- 2,197 bytes; 59 lines; SHA-256 `91684e970e4dbec75046779f9a6cbb295f8520b9c671fb95344492046a9a2912`.

```rust
use std::{ collections::{HashMap, HashSet}, error::Error, fs, io::Write, process::Command};

use crate::{helper::Helper::CLI, rutewall::Rutewall::{Mode, Rules, check_command}};

use std::{fs::OpenOptions,io::{self, Read},os::unix::fs::OpenOptionsExt};


mod helper;
mod rutewall;

fn main() -> Result<(), Box<dyn Error>>{
    let mut clargs = CLI::new();
    clargs.Parse_Args();

    if clargs.dbg{
        println!("{clargs:?}");
    }

    if clargs.path.is_none(){
        panic!("Conf path is required for RuTeWall config");
    }

    let rules = Rules::from_path(&clargs.path.unwrap());
    let allow_map:HashSet<String> = rules.allows.into_iter().collect();
    let deny_map:HashSet<String> = rules.deny.into_iter().collect();
    let fs_map:HashMap<String,Mode> = rules.fs.into_iter().map(|x| (x.path,x.mode)).collect();


    let fifo_path = clargs.fifo.unwrap_or("/tmp/fifo".to_string());

    let c_path = std::ffi::CString::new(fifo_path.clone()).unwrap();
    let ret = unsafe { libc::mkfifo(c_path.as_ptr(), 0o644)};
    if ret == -1 {
        let err = io::Error::last_os_error();
        if err.kind() != io::ErrorKind::AlreadyExists {
            return Err(Box::new(err));
        }
    }
    let mut r_fifo = OpenOptions::new().read(true).custom_flags(libc::O_NONBLOCK).open(&fifo_path)?;
    let mut w_fifo = OpenOptions::new().write(true).custom_flags(libc::O_NONBLOCK).open(&fifo_path)?;

    let mut buf = [0u8; 4096];
    loop {
        match r_fifo.read(&mut buf) {
            Ok(0) => {std::thread::sleep(std::time::Duration::from_millis(10));}
            Ok(n) => {
                let cmnd = String::from_utf8(buf[..n].to_vec()).unwrap();
                let mssg = match check_command(&cmnd, &allow_map, &deny_map, &fs_map,rules.network){
                    Ok(_) => {Command::new("bash").arg("-c").arg(cmnd).spawn()?;"Command Executed".to_string()},
                    Err(y) => {y}
                };
                w_fifo.write_all(&mssg.as_bytes())?;
            }
            Err(e) if e.kind() == io::ErrorKind::WouldBlock => {std::thread::sleep(std::time::Duration::from_millis(10));}
            Err(e) => return Err(Box::new(e)),
        }
    }
    
}
```

### `src/rutewall.rs`

- 7,249 bytes; 226 lines; SHA-256 `d2e4770517fbef43981aaf8e6fed36322c74f96d15291f007fb8a64667b10382`.

```rust
pub mod Rutewall{
    use std::fs;

    use std::collections::{HashMap, HashSet};
use std::path::{Path, PathBuf};

   pub type Mode = u8; 

   #[derive(Debug,Clone)]
    pub struct FileSystem{
        pub mode: Mode,
        pub path: String
    }

    fn parse_perms(perms: &str) -> Mode{
        let mut ret = 0;
        if perms == "read"{
            ret |= 1 << 2;
        }else if perms == "write"{
            ret |= 1 << 1;
        }else if perms == "execute"{
            ret |= 1 << 0;
        }else{
            if perms.contains("r"){
                ret |= 1 << 2;
            }else if perms.contains("w"){
                ret |= 1 << 1;
            }else if perms.contains("x"){
                ret |= 1 << 0;
            }else{}
        }
        ret    
    }

    impl Default for FileSystem{
        fn default() -> Self {
            Self { mode: 0, path: "".to_string() }
        }
    }
    


    #[derive(Debug,Clone)]
    pub struct Rules{
        pub allows: Vec<String>,
        pub deny: Vec<String>,
        pub fs: Vec<FileSystem>,
        pub network: bool
    }

    impl Rules{
        pub fn new() -> Self{
            Self { allows: vec![], deny: vec![], fs: vec![], network: false }
        }

        pub fn from_path(path: &str) -> Self{
            let conf = fs::read_to_string(path).unwrap();
            let lines = conf.split("\n\n").map(|x| x.trim().to_string()).collect::<Vec<String>>();
            let mut ret = Self::new();
            for i in &lines{
                if i.starts_with("allow"){
                    if let Some(strt) = i.find("["){
                        if let Some(end) = i.find("]"){
                            assert!(strt <= end);
                            ret.allows.append(&mut i[strt+1..end].split(",").map(|x| x.trim().to_string()).collect::<Vec<String>>());
                        }
                    }
                } else if i.starts_with("deny"){
                    if let Some(strt) = i.find("["){
                        if let Some(end) = i.find("]"){
                            assert!(strt <= end);
                            ret.deny.append(&mut i[strt+1..end].split(",").map(|x| x.trim().to_string()).collect::<Vec<String>>());
                        }
                    }
                } else if i.starts_with("[filesystem]") {
                    for perm_lists in i.split("\n"){
                        let mut mode = 0;
                        let mut paths = vec![];
                        let mut fs = FileSystem::default();
                        for z in perm_lists.split("=").map(|x| x.trim()){
                            if z.starts_with("["){
                                if let Some(ed) = z.find("]"){
                                    paths.append(&mut z[1..ed].split(",").map(|x| x.trim()).collect());
                                }
                            }else{
                                mode = parse_perms(z);
                            }
                            ret.fs.append(&mut paths.iter().map(|x| FileSystem{mode,path:x.to_string()}).collect());
                        }
                    }
                } else if i.starts_with("[network]"){
                    if let Some(x) = i.find("="){
                        ret.network = i[x+1..].to_lowercase().parse::<bool>().expect("Allow field in Network section can be only True/False");
                    }
                }else{}
            }
            ret
        }


    }


    pub fn check_command(command: &str,allow_map:&HashSet<String>,deny_map:&HashSet<String>,fs: &HashMap<String,u8>,network:bool) -> Result<(), String> {
        let tokens = tokenize(command)?;
        if tokens.is_empty() {
            return Err("Empty command".into());
        }

        for token in &tokens {
            if is_shell_operator(token) {
                return Err(format!(
                    "shell operator not allowed: {token}"
                ));
            }
        }
        let executable = &tokens[0];

        if has_prefix_rule(&deny_map,executable) {
            return Err(format!("Command denied: {executable}"));
        }

        if !has_prefix_rule(&allow_map, executable) {
            return Err(format!("Command not allowed: {executable}"));
        }

        if !network && uses_network(executable, &tokens[1..]) {
            return Err(format!("Network access disabled: {executable}"));
        }

        for token in &tokens[1..] {
            if looks_like_path(token) {
                check_path(token,&fs)?;
            }
        }

        Ok(())
    }

    fn check_path(path: &str,fs_map: &HashMap<String,u8>) -> Result<(), String> {
        let pth = Path::new(path);
        let path = normalize_path(&pth);
        if !fs_map.keys().any(|workspace| path.starts_with(workspace)){
            return Err(format!("Filesystem access denied: {}",path.display()));
        }
        Ok(())
    }

    fn path_is_under(path: &Path,ws: &Path) -> bool {
        path == ws || path.starts_with(ws)
    }

    fn looks_like_path(s: &str) -> bool {
        let p = Path::new(s);
        p.is_absolute() || s.starts_with("./") || s.starts_with("../") || s == "." || s == ".." || s.contains('/') || s.contains('\\')
    }


    fn normalize_path<P: AsRef<Path>>(path: &P) -> PathBuf {
        let path = path.as_ref();
        let mut result = PathBuf::new();
        for component in path.components() {
            match component {
                std::path::Component::CurDir => {}
                std::path::Component::ParentDir => {result.pop();}
                component => {
                    result.push(component.as_os_str());
                }
            }
        }
        result
    }

    fn is_shell_operator(token: &str) -> bool {
        matches!(token,"|" | "||" | "&" | "&&" | ";" | "2>>")
    }

    fn tokenize(txt: &str) -> Result<Vec<String>, String> {
        let mut result = Vec::new();
        let mut current = String::new();
        let mut quote: Option<char> = None;

        for c in txt.chars() {
            match quote {
                Some(q) => {
                    if c == q {
                        quote = None;
                    } else {
                        current.push(c);
                    }
                }
                None => match c {
                    '\'' | '"' => {quote = Some(c);}
                    ' ' | '\t' | '\n' => {
                        if !current.is_empty() {
                            result.push(current.clone());
                        }
                    }

                    _ => current.push(c),
                },
            }
        }

        if quote.is_some() {
            return Err("Unterminated quote".into());
        }
        if !current.is_empty() {
            result.push(current);
        }

        Ok(result)
    }


    fn has_prefix_rule(rules: &HashSet<String>,command: &str) -> bool {
        rules.iter().any(|prefix| {
        command == prefix || command.starts_with(&format!("{prefix} "))
        })
    }

    fn uses_network(command: &str, args: &[String]) -> bool {
        matches!(command,"curl" | "wget" | "ssh" | "scp" | "sftp" | "nc" | "ncat" | "telnet" | "ftp" | "git")
    }

}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 370 bytes; 16 lines; SHA-256 `083329ec1a3a5e372add5731840142fa6d70de8a10847c1eb8cc755ec56548a4`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "RuTeWall"
version = "0.1.0"
dependencies = [
 "libc",
]

[[package]]
name = "libc"
version = "0.2.189"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3eaf3ede3fee6db1a4c2ee091bf8a8b4dccdc6d17f656fb07896ee72867612f2"
```
