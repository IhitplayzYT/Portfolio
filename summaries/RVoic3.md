# RVoic3 — Project context archive

> Generated 2026-12-18 from `Projects/RVoic3`. Complete included text files are embedded below.

## Project metadata

- Name: `RVoic3`
- Greek sin: omega
- Era: IV — The Sins of the Finality
- Sin: Omega
- Subtitle: A Rust terminal project for pairwise text chat with webcam and microphone capture over TCP.
- Description: RVoic3 prompts for a username, a shared connection string, and whether to listen or connect, then starts a Ratatui chat interface around a Tokio TCP connection. Its protocol uses length-prefixed JSON messages for text, camera frame bytes, microphone samples, and a connection handshake.
- GitHub repository: https://github.com/IhitplayzYT/RVoic3
- Technology stack: Rust, Tokio, Ratatui, Crossterm, TCP, Serde JSON, Video4Linux, CPAL
- Source directory: `Projects/RVoic3/`
- Included readable files: 20 (139,900 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
RVoic3/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/Audio/
  src/Audio/mic.rs
  src/Audio/mod.rs
  src/helper.rs
  src/main.rs
  src/Network/
  src/Network/mod.rs
  src/render/
  src/render/App.rs
  src/render/Input.rs
  src/render/mod.rs
  src/render/Render.rs
  src/Text/
  src/Text/mod.rs
  src/Text/text.rs
  src/Video/
  src/Video/map.txt
  src/Video/mod.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 98,701 bytes across files.
- `target/` — pruned directory; 1,494,573,990 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# RVoic3

A comprehensive client-server communication platform built in Rust that supports voice, video, text messaging, and email communications. RVoic3 provides a modern, secure, and efficient solution for real-time peer-to-peer and multi-party communications.

## Why RVoic3?

RVoic3 was created to address the need for a unified communication platform that combines multiple communication modalities (voice, video, text, email) into a single, cohesive application. Built with Rust's performance and safety guarantees, RVoic3 aims to provide:

- **Unified Communication**: Single platform for voice, video, text, and email
- **Privacy-First**: Peer-to-peer architecture with optional centralized components
- **High Performance**: Built with Rust for low-latency audio/video streaming
- **Terminal-Based UI**: Lightweight interface using ratatui for resource efficiency
- **Flexible Database**: MySQL backend for persistent storage of users, messages, and call logs
- **Extensible Architecture**: Modular design allowing easy addition of new features

## Features

- **Voice Communication**: Real-time audio capture and streaming
- **Video Communication**: Webcam capture and video streaming using v4l
- **Text Messaging**: Real-time chat with message history
- **Email Integration**: Email communication capabilities (planned)
- **User Management**: User registration, authentication, and status tracking
- **Peer Management**: Add, remove, and track peer connections
- **Call Management**: Initiate, track, and log voice/video calls
- **Database Persistence**: MySQL backend for all data storage
- **Terminal UI**: Modern TUI built with ratatui and crossterm

## Project Status

⚠️ **Work in Progress** - This project is currently under active development and is not yet feature-complete. Many modules are still being implemented.

## Dependencies

### Runtime Dependencies

- **MySQL Server**: Required for database backend (version 5.7+ or 8.0+ recommended)
- **Linux**: v4l (Video4Linux) for webcam capture support
- **Webcam Device**: `/dev/video0` or specified device path for video functionality

### Rust Dependencies (from Cargo.toml)

- `ratatui` (0.29) - Terminal UI framework
- `crossterm` (0.29) - Cross-platform terminal manipulation
- `mysql` (26) - MySQL database connector with chrono support
- `serde` (1) - Serialization framework with derive feature
- `serde_json` (1) - JSON serialization
- `anyhow` (1) - Error handling
- `chrono` (0.4) - Date and time handling with serde support
- `uuid` (1) - UUID generation (v4, v7) with serde support
- `v4l` (0.14.0) - Video4Linux webcam capture

## Installation

### Prerequisites

1. **Install Rust** (if not already installed):
   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   ```

2. **Install MySQL Server**:
   ```bash
   # Ubuntu/Debian
   sudo apt update
   sudo apt install mysql-server

   # Fedora/RHEL
   sudo dnf install mysql-server

   # Start MySQL service
   sudo systemctl start mysql
   sudo systemctl enable mysql
   ```

3. **Install v4l development libraries** (for video support):
   ```bash
   # Ubuntu/Debian
   sudo apt install libv4l-dev v4l-utils

   # Fedora/RHEL
   sudo dnf install libv4l-devel v4l-utils
   ```

### Building the Project

```bash
# Clone the repository
git clone <repository-url>
cd RVoic3

# Build the project
cargo build --release

# The binary will be available at target/release/RVoic3
```

## Database Setup

1. **Create a MySQL database**:
   ```sql
   CREATE DATABASE rvoic3;
   ```

2. **Create a MySQL user** (optional, or use root):
   ```sql
   CREATE USER 'rvoic3_user'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON rvoic3.* TO 'rvoic3_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

3. **Initialize database tables**:
   The application will automatically create tables using the SQL schema in `src/db/init.sql`, or you can manually run:
   ```bash
   mysql -u root -p rvoic3 < src/db/init.sql
   ```

## Usage

### Environment Variables

You can configure RVoic3 using environment variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `DB` | Database name | `mydb` |
| `DB_USER` | Database username | `root` |
| `DB_PASS` | Database password | (empty) |
| `DB_URL` | Full database URL | (auto-generated) |
| `DB_PORT` | Database port | `3306` |
| `PORT` | Alternative port variable | `3306` |
| `DATABASE` | Alternative database name | `mydb` |
| `DATABASE_USER` | Alternative username | `root` |
| `DATABASE_PASS` | Alternative password | (empty) |
| `DATABASE_PASSWORD` | Alternative password | (empty) |
| `DATBASE_URL` | Alternative URL (typo intentional for compatibility) | (auto-generated) |
| `URL` | Alternative URL | (auto-generated) |
| `USERNAME` | Your username | (required) |
| `PASSWORD` | Your password | (required) |
| `PASWD` | Alternative password | (required) |
| `PASSWD` | Alternative password | (required) |
| `NICKNAME` | Display name | (optional) |

### Command-Line Arguments

```bash
# Show help
./RVoic3 -h
./RVoic3 --help

# Enable debug mode
./RVoic3 -d
./RVoic3 --debug

# Set credentials via command line
./RVoic3 --username=myuser --password=[REDACTED] --nickname="My Display Name"

# Set database connection
./RVoic3 --db_url="mysql://user:pass@localhost:3306/rvoic3"
./RVoic3 --database=rvoic3 --db_port=3306

# Configure video device
./RVoic3 -v(/dev/video0)
./RVoic3 --video(/dev/video0)

# Configure microphone
./RVoic3 -m(default)
./RVoic3 --mic(default)

# Configure audio output
./RVoic3 -a(default)
./RVoic3 --audio(default)

# Peer configuration
./RVoic3 --peer_list=peers.json
./RVoic3 --peer_map=mappings.json

# Enable text mode (default)
./RVoic3 --text
./RVoic3 -t
```

### Examples

#### Basic Usage

```bash
# Using environment variables
export DB_USER=rvoic3_user
export DB_PASS=mysecretpassword
export DB=rvoic3
export USERNAME=myuser
export PASSWORD=[REDACTED]
./target/release/RVoic3
```

#### Using Command-Line Arguments

```bash
./target/release/RVoic3 \
  --username=myuser \
  --password=[REDACTED] \
  --nickname="John Doe" \
  --database=rvoic3 \
  --db_user=rvoic3_user \
  --db_pass=mysecretpassword \
  --video(/dev/video0) \
  --mic(default) \
  -d
```

#### Using .env File

Create a `.env` file in the project root:

```env
DB=rvoic3
DB_USER=rvoic3_user
DB_PASS=mysecretpassword
USERNAME=myuser
PASSWORD=[REDACTED]
NICKNAME=My Display Name
```

Then run:
```bash
./target/release/RVoic3
```

## Project Structure

```
RVoic3/
├── src/
│   ├── main.rs           # Application entry point
│   ├── helper.rs         # CLI argument parsing and utilities
│   ├── db/               # Database module
│   │   ├── mod.rs
│   │   ├── rdb.rs        # Relational database operations
│   │   ├── cache_db.rs   # Cache database (planned)
│   │   ├── ingest.rs     # Data ingestion (planned)
│   │   └── init.sql      # Database schema
│   ├── Video/            # Video communication module
│   │   ├── mod.rs
│   │   └── video.rs      # Webcam capture using v4l
│   ├── Audio/            # Audio communication module
│   │   ├── mod.rs
│   │   ├── mic.rs        # Microphone capture (planned)
│   │   └── peripherals.rs# Audio peripherals (planned)
│   ├── Text/             # Text messaging module
│   │   ├── mod.rs
│   │   └── text.rs       # Chat functionality
│   ├── Network/          # Network communication module
│   │   └── mod.rs        # P2P networking (planned)
│   └── render/           # UI rendering module
│       ├── mod.rs
│       ├── Render.rs     # TUI rendering (planned)
│       ├── Input.rs      # Input handling (planned)
│       └── App.rs        # Application state
├── Cargo.toml            # Rust dependencies
├── Cargo.lock            # Dependency lock file
├── LICENSE               # GPL-3.0 license
├── .gitignore
├── .env                  # Environment variables (create this)
├── docker-compose.yml    # Docker configuration (planned)
└── Makefile              # Build automation (planned)
```

## Database Schema

The application uses the following tables:

- **users**: User accounts with authentication and status
- **peers**: Peer connections and their status
- **peer_connections**: Connection strings/IP mappings for peers
- **messages**: Chat messages between users
- **calls**: Call/session records with metadata
- **call_participants**: Multi-party call participant tracking
- **call_logs**: Historical call records with communication types

See `src/db/init.sql` for the complete schema.

## Development

### Running in Debug Mode

```bash
cargo run -- -d
```

### Running Tests

```bash
cargo test
```

### Checking for Errors

```bash
cargo check
```

### Formatting Code

```bash
cargo fmt
```

### Linting

```bash
cargo clippy
```

## Roadmap

- [ ] Implement P2P networking layer
- [ ] Implement file transfer
- [ ] Add screen sharing
- [ ] Create mobile client
- [ ] Implement federation protocol

## Contributing

Contributions are welcome! Please read the LICENSE file for terms of contribution.

## License

This project is licensed under GPL-3.0-only - see the LICENSE file for details.

## Troubleshooting

### MySQL Connection Issues

If you encounter connection errors:
1. Verify MySQL is running: `sudo systemctl status mysql`
2. Check credentials in environment variables
3. Ensure the database exists: `mysql -u root -p -e "SHOW DATABASES;"`
4. Check MySQL user permissions

### Webcam Access Issues

If video capture fails:
1. Verify webcam device: `ls -l /dev/video*`
2. Check permissions: `sudo usermod -a -G video $USER`
3. Test with v4l tools: `v4l2-ctl --list-devices`

### Build Errors

If build fails:
1. Ensure Rust is up to date: `rustup update`
2. Clean build artifacts: `cargo clean`
3. Rebuild: `cargo build`

## Support

For issues, questions, or contributions, please refer to the project repository.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 64,626 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.rs`
- 1: `pub mod Helper{`
- 5: `pub const DBG_STR: &str = "";`
- 6: `pub const OK:i32 = 0;`
- 7: `pub const ERR:i32 = -1;`
- 12: `pub struct CLI{`
- 32: `pub fn Help(){`
- 38: `impl CLI{`
- 39: `pub fn new() -> Self{`
- 44: `pub fn Parse_Args(&mut self){`

### `src/main.rs`
- 16: `mod render;`
- 17: `mod Video;`
- 18: `mod Audio;`
- 19: `mod Text;`
- 20: `mod Network;`
- 29: `async fn main() -> Result<()> {`

### `src/Audio/mic.rs`
- 6: `pub struct Mic {`
- 10: `impl Mic {`
- 11: `pub fn new(tx: mpsc::Sender<Vec<f32>>) -> Result<Self> {`
- 63: `pub struct Speaker {`
- 67: `impl Speaker {`
- 68: `pub fn new() -> Result<Self> {`

### `src/Audio/mod.rs`
- 1: `pub mod mic;`

### `src/Network/mod.rs`
- 8: `pub enum Message {`
- 16: `pub struct PeerConnection {`
- 21: `impl PeerConnection {`
- 22: `pub async fn new(stream: TcpStream, username: String) -> Self {`
- 29: `pub async fn send(&self, msg: &Message) -> anyhow::Result<()> {`
- 38: `pub async fn receive(&self) -> anyhow::Result<Message> {`
- 49: `pub fn username(&self) -> &str {`
- 54: `pub async fn listen_for_connection(`
- 83: `pub async fn connect_to_peer(`

### `src/render/App.rs`
- 4: `pub struct AppState {`
- 14: `impl AppState {`
- 15: `pub fn new() -> Self {`
- 27: `pub fn handle_key(&mut self, key: KeyEvent) {`

### `src/render/Input.rs`
- 1: `pub mod input{`

### `src/render/mod.rs`
- 1: `pub mod Render;`
- 2: `pub mod Input;`
- 3: `pub mod App;`

### `src/render/Render.rs`
- 11: `pub fn render(f: &mut Frame, app: &AppState) {`

### `src/Text/mod.rs`
- 1: `pub mod text;`

### `src/Text/text.rs`
- 4: `pub struct Chat{`
- 12: `impl Chat{`
- 13: `pub fn new() -> Self{ Self { id: Uuid::new_v4(), history: vec![], cur_buff: "".to_string(),crsor_pos:0,caps_lck:false} }`
- 15: `pub fn get_history(&self) -> Vec<String>{ self.history.clone() }`
- 17: `pub fn get_last_message(&self) -> Option<&String>{ self.history.last() }`
- 19: `pub fn handle(&mut self,key: KeyEvent){`

### `src/Video/mod.rs`
- 6: `pub struct VideoCam{`
- 11: `impl VideoCam{`
- 12: `pub fn new(path: Option<&str>) -> Self{`
- 18: `pub fn next(&mut self) -> (&[u8],&v4l::buffer::Metadata){ self.stream.next().unwrap() }`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 401 bytes; 19 lines; SHA-256 `ddd2f1f51a7313cd39cdab38ec4b5c788eff4b0f6dacba48332b7b2533d88818`.

```toml
[package]
name = "RVoic3"
description = ""
version = "0.1.0"
edition = "2021"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
ratatui = "0.29"
crossterm = "0.29"
tokio = { version = "1", features = ["full"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"
anyhow = "1"
uuid = { version = "1", features = ["v4","serde"] }
v4l = "0.14.0"
cpal = "0.15"
image = "0.25"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,024 bytes; 674 lines; SHA-256 `1ef49895c73bfa8a5a75274fcac0650af99c31c0e7f02609c0781d003205c1d1`.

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

RVoic3 :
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

    RVoic3 Copyright (C) 2026 Ihit R Acharya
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

- 10,112 bytes; 357 lines; SHA-256 `f001b3f02f6ee856f74a3709f776581bc35d6da1cedaf5056a3c63952a6b12e5`.

````md
# RVoic3

A comprehensive client-server communication platform built in Rust that supports voice, video, text messaging, and email communications. RVoic3 provides a modern, secure, and efficient solution for real-time peer-to-peer and multi-party communications.

## Why RVoic3?

RVoic3 was created to address the need for a unified communication platform that combines multiple communication modalities (voice, video, text, email) into a single, cohesive application. Built with Rust's performance and safety guarantees, RVoic3 aims to provide:

- **Unified Communication**: Single platform for voice, video, text, and email
- **Privacy-First**: Peer-to-peer architecture with optional centralized components
- **High Performance**: Built with Rust for low-latency audio/video streaming
- **Terminal-Based UI**: Lightweight interface using ratatui for resource efficiency
- **Flexible Database**: MySQL backend for persistent storage of users, messages, and call logs
- **Extensible Architecture**: Modular design allowing easy addition of new features

## Features

- **Voice Communication**: Real-time audio capture and streaming
- **Video Communication**: Webcam capture and video streaming using v4l
- **Text Messaging**: Real-time chat with message history
- **Email Integration**: Email communication capabilities (planned)
- **User Management**: User registration, authentication, and status tracking
- **Peer Management**: Add, remove, and track peer connections
- **Call Management**: Initiate, track, and log voice/video calls
- **Database Persistence**: MySQL backend for all data storage
- **Terminal UI**: Modern TUI built with ratatui and crossterm

## Project Status

⚠️ **Work in Progress** - This project is currently under active development and is not yet feature-complete. Many modules are still being implemented.

## Dependencies

### Runtime Dependencies

- **MySQL Server**: Required for database backend (version 5.7+ or 8.0+ recommended)
- **Linux**: v4l (Video4Linux) for webcam capture support
- **Webcam Device**: `/dev/video0` or specified device path for video functionality

### Rust Dependencies (from Cargo.toml)

- `ratatui` (0.29) - Terminal UI framework
- `crossterm` (0.29) - Cross-platform terminal manipulation
- `mysql` (26) - MySQL database connector with chrono support
- `serde` (1) - Serialization framework with derive feature
- `serde_json` (1) - JSON serialization
- `anyhow` (1) - Error handling
- `chrono` (0.4) - Date and time handling with serde support
- `uuid` (1) - UUID generation (v4, v7) with serde support
- `v4l` (0.14.0) - Video4Linux webcam capture

## Installation

### Prerequisites

1. **Install Rust** (if not already installed):
   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   ```

2. **Install MySQL Server**:
   ```bash
   # Ubuntu/Debian
   sudo apt update
   sudo apt install mysql-server

   # Fedora/RHEL
   sudo dnf install mysql-server

   # Start MySQL service
   sudo systemctl start mysql
   sudo systemctl enable mysql
   ```

3. **Install v4l development libraries** (for video support):
   ```bash
   # Ubuntu/Debian
   sudo apt install libv4l-dev v4l-utils

   # Fedora/RHEL
   sudo dnf install libv4l-devel v4l-utils
   ```

### Building the Project

```bash
# Clone the repository
git clone <repository-url>
cd RVoic3

# Build the project
cargo build --release

# The binary will be available at target/release/RVoic3
```

## Database Setup

1. **Create a MySQL database**:
   ```sql
   CREATE DATABASE rvoic3;
   ```

2. **Create a MySQL user** (optional, or use root):
   ```sql
   CREATE USER 'rvoic3_user'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON rvoic3.* TO 'rvoic3_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

3. **Initialize database tables**:
   The application will automatically create tables using the SQL schema in `src/db/init.sql`, or you can manually run:
   ```bash
   mysql -u root -p rvoic3 < src/db/init.sql
   ```

## Usage

### Environment Variables

You can configure RVoic3 using environment variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `DB` | Database name | `mydb` |
| `DB_USER` | Database username | `root` |
| `DB_PASS` | Database password | (empty) |
| `DB_URL` | Full database URL | (auto-generated) |
| `DB_PORT` | Database port | `3306` |
| `PORT` | Alternative port variable | `3306` |
| `DATABASE` | Alternative database name | `mydb` |
| `DATABASE_USER` | Alternative username | `root` |
| `DATABASE_PASS` | Alternative password | (empty) |
| `DATABASE_PASSWORD` | Alternative password | (empty) |
| `DATBASE_URL` | Alternative URL (typo intentional for compatibility) | (auto-generated) |
| `URL` | Alternative URL | (auto-generated) |
| `USERNAME` | Your username | (required) |
| `PASSWORD` | Your password | (required) |
| `PASWD` | Alternative password | (required) |
| `PASSWD` | Alternative password | (required) |
| `NICKNAME` | Display name | (optional) |

### Command-Line Arguments

```bash
# Show help
./RVoic3 -h
./RVoic3 --help

# Enable debug mode
./RVoic3 -d
./RVoic3 --debug

# Set credentials via command line
./RVoic3 --username=myuser --password=[REDACTED] --nickname="My Display Name"

# Set database connection
./RVoic3 --db_url="mysql://user:pass@localhost:3306/rvoic3"
./RVoic3 --database=rvoic3 --db_port=3306

# Configure video device
./RVoic3 -v(/dev/video0)
./RVoic3 --video(/dev/video0)

# Configure microphone
./RVoic3 -m(default)
./RVoic3 --mic(default)

# Configure audio output
./RVoic3 -a(default)
./RVoic3 --audio(default)

# Peer configuration
./RVoic3 --peer_list=peers.json
./RVoic3 --peer_map=mappings.json

# Enable text mode (default)
./RVoic3 --text
./RVoic3 -t
```

### Examples

#### Basic Usage

```bash
# Using environment variables
export DB_USER=rvoic3_user
export DB_PASS=mysecretpassword
export DB=rvoic3
export USERNAME=myuser
export PASSWORD=[REDACTED]
./target/release/RVoic3
```

#### Using Command-Line Arguments

```bash
./target/release/RVoic3 \
  --username=myuser \
  --password=[REDACTED] \
  --nickname="John Doe" \
  --database=rvoic3 \
  --db_user=rvoic3_user \
  --db_pass=mysecretpassword \
  --video(/dev/video0) \
  --mic(default) \
  -d
```

#### Using .env File

Create a `.env` file in the project root:

```env
DB=rvoic3
DB_USER=rvoic3_user
DB_PASS=mysecretpassword
USERNAME=myuser
PASSWORD=[REDACTED]
NICKNAME=My Display Name
```

Then run:
```bash
./target/release/RVoic3
```

## Project Structure

```
RVoic3/
├── src/
│   ├── main.rs           # Application entry point
│   ├── helper.rs         # CLI argument parsing and utilities
│   ├── db/               # Database module
│   │   ├── mod.rs
│   │   ├── rdb.rs        # Relational database operations
│   │   ├── cache_db.rs   # Cache database (planned)
│   │   ├── ingest.rs     # Data ingestion (planned)
│   │   └── init.sql      # Database schema
│   ├── Video/            # Video communication module
│   │   ├── mod.rs
│   │   └── video.rs      # Webcam capture using v4l
│   ├── Audio/            # Audio communication module
│   │   ├── mod.rs
│   │   ├── mic.rs        # Microphone capture (planned)
│   │   └── peripherals.rs# Audio peripherals (planned)
│   ├── Text/             # Text messaging module
│   │   ├── mod.rs
│   │   └── text.rs       # Chat functionality
│   ├── Network/          # Network communication module
│   │   └── mod.rs        # P2P networking (planned)
│   └── render/           # UI rendering module
│       ├── mod.rs
│       ├── Render.rs     # TUI rendering (planned)
│       ├── Input.rs      # Input handling (planned)
│       └── App.rs        # Application state
├── Cargo.toml            # Rust dependencies
├── Cargo.lock            # Dependency lock file
├── LICENSE               # GPL-3.0 license
├── .gitignore
├── .env                  # Environment variables (create this)
├── docker-compose.yml    # Docker configuration (planned)
└── Makefile              # Build automation (planned)
```

## Database Schema

The application uses the following tables:

- **users**: User accounts with authentication and status
- **peers**: Peer connections and their status
- **peer_connections**: Connection strings/IP mappings for peers
- **messages**: Chat messages between users
- **calls**: Call/session records with metadata
- **call_participants**: Multi-party call participant tracking
- **call_logs**: Historical call records with communication types

See `src/db/init.sql` for the complete schema.

## Development

### Running in Debug Mode

```bash
cargo run -- -d
```

### Running Tests

```bash
cargo test
```

### Checking for Errors

```bash
cargo check
```

### Formatting Code

```bash
cargo fmt
```

### Linting

```bash
cargo clippy
```

## Roadmap

- [ ] Implement P2P networking layer
- [ ] Implement file transfer
- [ ] Add screen sharing
- [ ] Create mobile client
- [ ] Implement federation protocol

## Contributing

Contributions are welcome! Please read the LICENSE file for terms of contribution.

## License

This project is licensed under GPL-3.0-only - see the LICENSE file for details.

## Troubleshooting

### MySQL Connection Issues

If you encounter connection errors:
1. Verify MySQL is running: `sudo systemctl status mysql`
2. Check credentials in environment variables
3. Ensure the database exists: `mysql -u root -p -e "SHOW DATABASES;"`
4. Check MySQL user permissions

### Webcam Access Issues

If video capture fails:
1. Verify webcam device: `ls -l /dev/video*`
2. Check permissions: `sudo usermod -a -G video $USER`
3. Test with v4l tools: `v4l2-ctl --list-devices`

### Build Errors

If build fails:
1. Ensure Rust is up to date: `rustup update`
2. Clean build artifacts: `cargo clean`
3. Rebuild: `cargo build`

## Support

For issues, questions, or contributions, please refer to the project repository.

````

### `src/Audio/mic.rs`

- 4,233 bytes; 122 lines; SHA-256 `80d31b364b39479667017e0d15bf8cfb38ddc8a51d3da2effb261947df9d9f7a`.

```rust
use cpal::traits::{DeviceTrait, HostTrait, StreamTrait};
use cpal::{Device, Stream, SampleFormat};
use anyhow::Result;
use tokio::sync::mpsc;

pub struct Mic {
    _stream: Stream,
}

impl Mic {
    pub fn new(tx: mpsc::Sender<Vec<f32>>) -> Result<Self> {
        let host = cpal::default_host();
        let device = host.default_input_device()
            .expect("No input device available");
        
        let config = device.default_input_config()
            .expect("Failed to get default input config");
        
        let sample_format = config.sample_format();
        
        let stream = match sample_format {
            SampleFormat::F32 => {
                device.build_input_stream(
                    &config.config(),
                    move |data: &[f32], _: &cpal::InputCallbackInfo| {
                        let _ = tx.blocking_send(data.to_vec());
                    },
                    |err| eprintln!("Error in input stream: {}", err),
                    None,
                )?
            }
            SampleFormat::I16 => {
                device.build_input_stream(
                    &config.config(),
                    move |data: &[i16], _: &cpal::InputCallbackInfo| {
                        let samples: Vec<f32> = data.iter().map(|&s| s as f32 / 32768.0).collect();
                        let _ = tx.blocking_send(samples);
                    },
                    |err| eprintln!("Error in input stream: {}", err),
                    None,
                )?
            }
            SampleFormat::U16 => {
                device.build_input_stream(
                    &config.config(),
                    move |data: &[u16], _: &cpal::InputCallbackInfo| {
                        let samples: Vec<f32> = data.iter().map(|&s| (s as f32 - 32768.0) / 32768.0).collect();
                        let _ = tx.blocking_send(samples);
                    },
                    |err| eprintln!("Error in input stream: {}", err),
                    None,
                )?
            }
            _ => anyhow::bail!("Unsupported sample format"),
        };
        
        stream.play()?;
        
        Ok(Self { _stream: stream })
    }
}

pub struct Speaker {
    _stream: Stream,
}

impl Speaker {
    pub fn new() -> Result<Self> {
        let host = cpal::default_host();
        let device = host.default_output_device()
            .expect("No output device available");
        
        let config = device.default_output_config()
            .expect("Failed to get default output config");
        
        let sample_format = config.sample_format();
        
        let stream = match sample_format {
            SampleFormat::F32 => {
                device.build_output_stream(
                    &config.config(),
                    |data: &mut [f32], _: &cpal::OutputCallbackInfo| {
                        for sample in data.iter_mut() {
                            *sample = 0.0;
                        }
                    },
                    |err| eprintln!("Error in output stream: {}", err),
                    None,
                )?
            }
            SampleFormat::I16 => {
                device.build_output_stream(
                    &config.config(),
                    |data: &mut [i16], _: &cpal::OutputCallbackInfo| {
                        for sample in data.iter_mut() {
                            *sample = 0;
                        }
                    },
                    |err| eprintln!("Error in output stream: {}", err),
                    None,
                )?
            }
            SampleFormat::U16 => {
                device.build_output_stream(
                    &config.config(),
                    |data: &mut [u16], _: &cpal::OutputCallbackInfo| {
                        for sample in data.iter_mut() {
                            *sample = 32768;
                        }
                    },
                    |err| eprintln!("Error in output stream: {}", err),
                    None,
                )?
            }
            _ => anyhow::bail!("Unsupported sample format"),
        };
        
        stream.play()?;
        
        Ok(Self { _stream: stream })
    }
}
```

### `src/Audio/mod.rs`

- 12 bytes; 1 lines; SHA-256 `2711a28baf8d9a0f02a25aa251674913ba3532e893c214d90d8bb03a117b2004`.

```rust
pub mod mic;
```

### `src/helper.rs`

- 5,530 bytes; 116 lines; SHA-256 `43205dc7280d3178488a9d2b7a32496997e6054dd19a2ebc15ee9fb3f7d0ec56`.

```rust
pub mod Helper{
    use std::process::exit;


    pub const DBG_STR: &str = "";
    pub const OK:i32 = 0;
    pub const ERR:i32 = -1;



    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool,
        pub video: Option<String>,
        pub mic: Option<String>,
        pub audio: Option<String>,
        pub text: bool,
        pub cred: Option<String>,
        pub username: Option<String>,
        pub password: [REDACTED],
        pub display_name: Option<String>,
        pub db: String,
        pub db_port: u16,
        pub db_user: String,
        pub db_pass: String,
        pub db_url: Option<String>,
        pub peer_list: Option<String>,
        pub peer_maps: Option<String>
    }


    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false,video:None,mic:None,text:true,cred:None,username:None,password:[REDACTED],display_name
            :None,db:"mydb".to_string(),db_port:3306,db_url:None,peer_list:None,peer_maps:None,audio:None,db_user:"root".to_string(),db_pass:String::new()}
        }

        pub fn Parse_Args(&mut self){
            let args: Vec<String> = std::env::args().skip(1).collect();
            if let Ok(x) = std::env::var("DB"){self.db=x}; 
            if let Ok(x) = std::env::var("DB_USER"){self.db_user=x}; 
            if let Ok(x) = std::env::var("DB_PASS"){self.db_pass=x}; 
            if let Ok(x) = std::env::var("DB_URL"){self.db_url=Some(x)}else{self.db_url = None}; 
            if let Ok(x) = std::env::var("DB_PORT"){self.db_port=x.parse::<u16>().expect("Port is an Unsigned 16 bit integer")}; 
            self.username = if let Ok(x) = std::env::var("USERNAME"){Some(x)}else{None}; 
            self.password = [REDACTED] let Ok(x) = std::env::var("PASSWORD"){Some(x)}else{None}; 
            self.password = [REDACTED] let Ok(x) = std::env::var("PASWD"){Some(x)}else{None}; 
            self.password = [REDACTED] let Ok(x) = std::env::var("PASSWD"){Some(x)}else{None}; 
            self.display_name = if let Ok(x) = std::env::var("NICKNAME"){Some(x)}else{None}; 
            self.db_port = if let Ok(x) = std::env::var("PORT"){x.parse::<u16>().expect("Port is an Unsigned 16 bit integer")}else{self.db_port}; 
            if let Ok(x) = std::env::var("DATABASE"){self.db=x} 
            if let Ok(x) = std::env::var("DATABASE_USER"){self.db_user=x}; 
            if let Ok(x) = std::env::var("DATABASE_PASS"){self.db_pass=x}; 
            if let Ok(x) = std::env::var("DATABASE_PASSWORD"){self.db_pass=x}; 
            if let Ok(x) = std::env::var("DATBASE_URL"){self.db_url=Some(x)};         
            if let Ok(x) = std::env::var("URL"){self.db_url=Some(x)};         

           for i in &args{
                if i == "-d" || i == "--debug" || i == " --DEBUG" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == " --HELP" || i == "-H"{
                    Help();
                } else if i == "--text" || i == "-t"{
                    self.text = true;
                } else if i.starts_with("--cred=") || i.starts_with("-c="){
                    self.cred = Some(i[i.find("=").unwrap() + 1 ..].to_string());
                } else if i.starts_with("--username=") || i.starts_with("-user="){
                    self.username = Some(i[i.find("=").unwrap() + 1 ..].to_string());
                } else if i.starts_with("--nickname=") || i.starts_with("-disp=") || i.starts_with("--display_name="){
                    self.display_name = Some(i[i.find("=").unwrap() + 1 ..].to_string());
                } else if i.starts_with("--password="[REDACTED] || i.starts_with("-pass=") || i.starts_with("-p="){
                    self.password = [REDACTED]"=").unwrap() + 1 ..].to_string());
                } else if i.starts_with("--db_url="){
                    self.db_url = Some(i[i.find("=").unwrap() + 1 ..].to_string());
                } else if i.starts_with("--db_port=") || i.starts_with("-port="){
                    self.db_port = i[i.find("=").unwrap() + 1 ..].parse::<u16>().expect("Port is an usigned 16 bit number");
                } else if i.starts_with("-db=") || i.starts_with("--database="){
                    self.db = i[i.find("=").unwrap() + 1 ..].to_string();
                } else if (i.starts_with("-v(") && i.ends_with(")")) || (i.starts_with("--video(") && i.ends_with(")")) {
                    self.video = Some(i[i.find("(").unwrap() + 1..i.find(")").unwrap()].to_string());
                } else if (i.starts_with("-m(") && i.ends_with(")")) || (i.starts_with("--mic(") && i.ends_with(")")) {
                    self.mic = Some(i[i.find("(").unwrap() + 1..i.find(")").unwrap()].to_string());
                } else if (i.starts_with("-a(") && i.ends_with(")")) || (i.starts_with("--audio(") && i.ends_with(")")) {
                    self.audio = Some(i[i.find("(").unwrap() + 1..i.find(")").unwrap()].to_string());
                } else if i.starts_with("--peer_map=") {
                    self.peer_maps = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--peer_list=") {
                    self.peer_list = Some(i[i.find("=").unwrap()+1..].to_string());
                } else{
                    Help();
                }
           } 
           if self.db_url.is_none(){
                self.db_url = Some(format!("mysql://{}:{}@localhost:{}/{}",self.db_user,self.db_pass,self.db_port,self.db))
           }

        }



    }


    





}
```

### `src/main.rs`

- 8,667 bytes; 257 lines; SHA-256 `59edee91249bdc74af913f7665ee20b5eb5ade464b2388122b65786d26f7b376`.

```rust
use std::io::{self, Write};
use std::sync::{Arc, Mutex};
use std::time::Duration;
use anyhow::Result;
use crossterm::{
    event::{self, DisableMouseCapture, EnableMouseCapture, KeyCode},
    execute,
    terminal::{disable_raw_mode, enable_raw_mode, EnterAlternateScreen, LeaveAlternateScreen},
};
use ratatui::{
    backend::CrosstermBackend,
    Terminal,
};
use tokio::sync::mpsc;

mod render;
mod Video;
mod Audio;
mod Text;
mod Network;

use render::App::AppState;
use render::Render::render;
use Network::{listen_for_connection, connect_to_peer, Message};
use Video::VideoCam;
use Audio::mic::{Mic, Speaker};

#[tokio::main]
async fn main() -> Result<()> {
    println!("=== RVoic3 - P2P Video/Audio/Chat ===");
    println!();
    
    print!("Enter your username: ");
    io::stdout().flush()?;
    let mut username = String::new();
    io::stdin().read_line(&mut username)?;
    let username = username.trim().to_string();
    
    print!("Enter connection string (both users must enter same): ");
    io::stdout().flush()?;
    let mut conn_str = String::new();
    io::stdin().read_line(&mut conn_str)?;
    let conn_str = conn_str.trim().to_string();
    
    print!("Listen (l) or Connect (c)? ");
    io::stdout().flush()?;
    let mut mode = String::new();
    io::stdin().read_line(&mut mode)?;
    let mode = mode.trim().to_lowercase();
    
    let (peer_conn, peer_username) = if mode == "l" {
        print!("Enter port to listen on (e.g., 8080): ");
        io::stdout().flush()?;
        let mut port_str = String::new();
        io::stdin().read_line(&mut port_str)?;
        let port: u16 = port_str.trim().parse()?;
        
        listen_for_connection(port, conn_str, username.clone()).await?
    } else {
        print!("Enter peer address (e.g., 127.0.0.1:8080): ");
        io::stdout().flush()?;
        let mut addr = String::new();
        io::stdin().read_line(&mut addr)?;
        let addr = addr.trim().to_string();
        
        let conn = connect_to_peer(addr, conn_str, username.clone()).await?;
        let peer_name = conn.username().to_string();
        (conn, peer_name)
    };
    
    println!("Connected to: {}", peer_username);
    
    // Setup terminal
    enable_raw_mode()?;
    let mut stdout = io::stdout();
    execute!(stdout, EnterAlternateScreen, EnableMouseCapture)?;
    let backend = CrosstermBackend::new(stdout);
    let mut terminal = Terminal::new(backend)?;
    
    // Create app state
    let app = Arc::new(Mutex::new(AppState::new()));
    {
        let mut app = app.lock().unwrap();
        app.peer_username = peer_username.clone();
        app.connected = true;
    }
    
    // Channels for communication
    let (tx_to_peer, mut rx_to_peer) = mpsc::channel::<Message>(100);
    let (tx_to_ui, mut rx_to_ui) = mpsc::channel::<Message>(100);
    let peer_conn = Arc::new(peer_conn);
    
    // Spawn task to receive messages from peer and send to UI
    let peer_conn_rx = peer_conn.clone();
    tokio::spawn(async move {
        loop {
            match peer_conn_rx.receive().await {
                Ok(msg) => {
                    if tx_to_ui.send(msg).await.is_err() {
                        break;
                    }
                }
                Err(_) => break,
            }
        }
    });
    
    // Spawn task to send messages from UI to peer
    let peer_conn_tx = peer_conn.clone();
    tokio::spawn(async move {
        while let Some(msg) = rx_to_peer.recv().await {
            let _ = peer_conn_tx.send(&msg).await;
        }
    });
    
    // Spawn task to send video frames
    let peer_conn_video = peer_conn.clone();
    let app_cam_enabled = app.clone();
    tokio::spawn(async move {
        let mut video_cam: Option<VideoCam> = None;
        let mut was_enabled = false;
        
        loop {
            let enabled = {
                let app = app_cam_enabled.lock().unwrap();
                app.cam_enabled
            };
            
            // Open camera when enabling
            if enabled && !was_enabled {
                video_cam = Some(VideoCam::new(Some("/dev/video0")));
                was_enabled = true;
            }
            // Close camera when disabling
            else if !enabled && was_enabled {
                video_cam = None;
                was_enabled = false;
            }
            
            if enabled {
                if let Some(ref mut cam) = video_cam {
                    let (frame, _) = cam.next();
                    let msg = Message::VideoFrame { data: frame.to_vec() };
                    let _ = peer_conn_video.send(&msg).await;
                }
            }
            
            tokio::time::sleep(Duration::from_millis(33)).await; // ~30 FPS
        }
    });
    
    // Spawn task to send audio data
    let peer_conn_audio = peer_conn.clone();
    let app_mic_enabled = app.clone();
    let (audio_tx, mut audio_rx) = mpsc::channel::<Vec<f32>>(100);
    
    // Start microphone capture
    let _mic = Mic::new(audio_tx);
    
    tokio::spawn(async move {
        loop {
            let enabled = {
                let app = app_mic_enabled.lock().unwrap();
                app.mic_enabled
            };
            if enabled {
                if let Some(audio_data) = audio_rx.recv().await {
                    let msg = Message::AudioData { data: audio_data };
                    let _ = peer_conn_audio.send(&msg).await;
                }
            } else {
                // Drain audio when disabled to prevent buffer buildup
                while audio_rx.try_recv().is_ok() {}
                tokio::time::sleep(Duration::from_millis(10)).await;
            }
        }
    });
    
    // Start speaker for audio playback
    let _speaker = Speaker::new();
    
    // Main UI loop
    let app_clone = app.clone();
    let tx_to_peer_clone = tx_to_peer.clone();
    let username_clone = username.clone();
    let result = tokio::task::spawn_blocking(move || {
        loop {
            // Render
            let app_state = app_clone.lock().unwrap();
            terminal.draw(|f| render(f, &app_state))?;
            drop(app_state);
            
            // Handle input
            if event::poll(Duration::from_millis(100))? {
                if let event::Event::Key(key) = event::read()? {
                    let mut app_state = app_clone.lock().unwrap();
                    app_state.handle_key(key);
                    
                    // Send chat message on Enter
                    if key.code == KeyCode::Enter && !app_state.chat.cur_buff.is_empty() {
                        let msg = app_state.chat.cur_buff.clone();
                        app_state.chat.handle(key); // This clears the buffer
                        
                        // Add to local history immediately
                        app_state.chat.history.push(format!("You: {}", msg));
                        
                        // Send to peer via channel
                        let _ = tx_to_peer_clone.blocking_send(Message::Text {
                            username: username_clone.clone(),
                            content: msg,
                        });
                    }
                    
                    if app_state.should_exit {
                        break;
                    }
                }
            }
            
            // Check for incoming messages - drain all available messages
            while let Ok(msg) = rx_to_ui.try_recv() {
                let mut app_state = app_clone.lock().unwrap();
                match msg {
                    Message::Text { username: sender, content } => {
                        app_state.chat.history.push(format!("{}: {}", sender, content));
                    }
                    Message::VideoFrame { .. } => {
                        // In a real implementation, this would update the video display
                    }
                    Message::AudioData { data } => {
                        // Audio data received - would play if audio_enabled
                        if app_state.audio_enabled {
                            // In a real implementation, this would send to speaker
                        }
                    }
                    _ => {}
                }
            }
        }
        
        // Cleanup
        disable_raw_mode()?;
        execute!(
            terminal.backend_mut(),
            LeaveAlternateScreen,
            DisableMouseCapture
        )?;
        terminal.show_cursor()?;
        
        Ok::<(), anyhow::Error>(())
    }).await;
    
    result??;
    
    println!("Goodbye!");
    Ok(())
}
```

### `src/Network/mod.rs`

- 3,461 bytes; 112 lines; SHA-256 `db0846aa4197e18696512bccedd5cfe6333f01603e541e40c844b2d84f67c641`.

```rust
use tokio::net::{TcpListener, TcpStream};
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use serde::{Serialize, Deserialize};
use std::sync::Arc;
use tokio::sync::Mutex;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum Message {
    Text { username: String, content: String },
    VideoFrame { data: Vec<u8> },
    AudioData { data: Vec<f32> },
    Connect { username: String, conn_str: String },
    ConnectAck { accepted: bool },
}

pub struct PeerConnection {
    stream: Arc<Mutex<TcpStream>>,
    username: String,
}

impl PeerConnection {
    pub async fn new(stream: TcpStream, username: String) -> Self {
        Self {
            stream: Arc::new(Mutex::new(stream)),
            username,
        }
    }

    pub async fn send(&self, msg: &Message) -> anyhow::Result<()> {
        let data = serde_json::to_vec(msg)?;
        let len = data.len() as u32;
        let mut stream = self.stream.lock().await;
        stream.write_all(&len.to_be_bytes()).await?;
        stream.write_all(&data).await?;
        Ok(())
    }

    pub async fn receive(&self) -> anyhow::Result<Message> {
        let mut stream = self.stream.lock().await;
        let mut len_bytes = [0u8; 4];
        stream.read_exact(&mut len_bytes).await?;
        let len = u32::from_be_bytes(len_bytes) as usize;
        let mut data = vec![0u8; len];
        stream.read_exact(&mut data).await?;
        let msg: Message = serde_json::from_slice(&data)?;
        Ok(msg)
    }

    pub fn username(&self) -> &str {
        &self.username
    }
}

pub async fn listen_for_connection(
    port: u16,
    conn_str: String,
    my_username: String,
) -> anyhow::Result<(PeerConnection, String)> {
    let listener = TcpListener::bind(format!("0.0.0.0:{}", port)).await?;
    println!("Listening on port {}...", port);
    
    let (stream, addr) = listener.accept().await?;
    println!("Connection from {}", addr);
    
    let mut conn = PeerConnection::new(stream, "unknown".to_string()).await;
    
    // Wait for connect message
    let msg = conn.receive().await?;
    if let Message::Connect { username, conn_str: their_str } = msg {
        if their_str == conn_str {
            conn.send(&Message::ConnectAck { accepted: true }).await?;
            let peer_username = username.clone();
            Ok((conn, peer_username))
        } else {
            conn.send(&Message::ConnectAck { accepted: false }).await?;
            anyhow::bail!("Connection string mismatch");
        }
    } else {
        anyhow::bail!("Expected Connect message");
    }
}

pub async fn connect_to_peer(
    addr: String,
    conn_str: String,
    my_username: String,
) -> anyhow::Result<PeerConnection> {
    let stream = TcpStream::connect(&addr).await?;
    let mut conn = PeerConnection::new(stream, "unknown".to_string()).await;
    
    // Send connect message
    conn.send(&Message::Connect {
        username: my_username.clone(),
        conn_str,
    }).await?;
    
    // Wait for ack
    let msg = conn.receive().await?;
    if let Message::ConnectAck { accepted } = msg {
        if accepted {
            Ok(PeerConnection::new(
                Arc::try_unwrap(conn.stream).map_err(|_| anyhow::anyhow!("Arc unwrap failed"))?
                    .into_inner(),
                my_username,
            ).await)
        } else {
            anyhow::bail!("Connection rejected by peer");
        }
    } else {
        anyhow::bail!("Expected ConnectAck message");
    }
}
```

### `src/render/App.rs`

- 1,014 bytes; 36 lines; SHA-256 `85a8a644a0ba54784993134ee650df9b4eb137a5ed91f6c9f12707027a876490`.

```rust
use crossterm::event::{KeyCode, KeyEvent};
use crate::Text::text::Chat;

pub struct AppState {
    pub cam_enabled: bool,
    pub mic_enabled: bool,
    pub audio_enabled: bool,
    pub chat: Chat,
    pub connected: bool,
    pub peer_username: String,
    pub should_exit: bool,
}

impl AppState {
    pub fn new() -> Self {
        Self {
            cam_enabled: true,
            mic_enabled: true,
            audio_enabled: true,
            chat: Chat::new(),
            connected: false,
            peer_username: "Not connected".to_string(),
            should_exit: false,
        }
    }

    pub fn handle_key(&mut self, key: KeyEvent) {
        match key.code {
            KeyCode::Char('q') => self.should_exit = true,
            KeyCode::Char('c') => self.cam_enabled = !self.cam_enabled,
            KeyCode::Char('m') => self.mic_enabled = !self.mic_enabled,
            KeyCode::Char('a') => self.audio_enabled = !self.audio_enabled,
            _ => self.chat.handle(key),
        }
    }
}
```

### `src/render/Input.rs`

- 16 bytes; 2 lines; SHA-256 `da4026d9f773afe674dd9eb81353fd8fd737b92c7a33af34c71981b3dc2a9f7f`.

```rust
pub mod input{
}
```

### `src/render/mod.rs`

- 44 bytes; 3 lines; SHA-256 `caf648f46b22d2cbb1987317183ca03aeeb637372883af5d77fb3b0601c8441b`.

```rust
pub mod Render;
pub mod Input;
pub mod App;
```

### `src/render/Render.rs`

- 3,765 bytes; 113 lines; SHA-256 `ad53a390da136a3cb851fc89d3132e5469029eb3a09f525bbe551740d8941a63`.

```rust
use ratatui::{
    backend::CrosstermBackend,
    layout::{Alignment, Constraint, Direction, Layout},
    style::{Color, Style},
    text::{Line, Span},
    widgets::{Block, Borders, Paragraph, Wrap},
    Frame,
};
use crate::render::App::AppState;

pub fn render(f: &mut Frame, app: &AppState) {
    let chunks = Layout::default()
        .direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(70), Constraint::Percentage(30)].as_ref())
        .split(f.area());

    // Left side: Video and controls
    let left_chunks = Layout::default()
        .direction(Direction::Vertical)
        .constraints([Constraint::Percentage(70), Constraint::Percentage(30)].as_ref())
        .split(chunks[0]);

    // Video area
    let video_block = Block::default()
        .title("Webcam")
        .borders(Borders::ALL)
        .style(Style::default().fg(Color::Cyan));
    
    let video_text = if app.cam_enabled {
        vec![
            Line::from("Camera: ON"),
            Line::from(""),
            Line::from("[Video stream would be here]"),
            Line::from("(Video rendering in terminal is limited)"),
        ]
    } else {
        vec![
            Line::from("Camera: OFF"),
            Line::from(""),
            Line::from("Press 'c' to enable"),
        ]
    };
    
    let video_paragraph = Paragraph::new(video_text)
        .block(video_block)
        .alignment(Alignment::Center)
        .wrap(Wrap { trim: true });
    
    f.render_widget(video_paragraph, left_chunks[0]);

    // Controls area
    let controls_block = Block::default()
        .title("Controls")
        .borders(Borders::ALL)
        .style(Style::default().fg(Color::Yellow));
    
    let controls_text = vec![
        Line::from(vec![
            Span::styled("c: Camera ", Style::default().fg(if app.cam_enabled { Color::Green } else { Color::Red })),
            Span::raw(if app.cam_enabled { "[ON]" } else { "[OFF]" }),
        ]),
        Line::from(vec![
            Span::styled("m: Mic ", Style::default().fg(if app.mic_enabled { Color::Green } else { Color::Red })),
            Span::raw(if app.mic_enabled { "[ON]" } else { "[OFF]" }),
        ]),
        Line::from(vec![
            Span::styled("a: Audio ", Style::default().fg(if app.audio_enabled { Color::Green } else { Color::Red })),
            Span::raw(if app.audio_enabled { "[ON]" } else { "[OFF]" }),
        ]),
        Line::from(""),
        Line::from("q: Quit"),
    ];
    
    let controls_paragraph = Paragraph::new(controls_text)
        .block(controls_block)
        .alignment(Alignment::Left);
    
    f.render_widget(controls_paragraph, left_chunks[1]);

    // Right side: Chat
    let chat_chunks = Layout::default()
        .direction(Direction::Vertical)
        .constraints([Constraint::Percentage(80), Constraint::Percentage(20)].as_ref())
        .split(chunks[1]);

    // Chat history
    let chat_history_block = Block::default()
        .title(format!("Chat - Connected to: {}", app.peer_username))
        .borders(Borders::ALL)
        .style(Style::default().fg(Color::Green));
    
    let history: Vec<Line> = app.chat.get_history()
        .into_iter()
        .map(|msg| Line::from(msg))
        .collect();
    
    let chat_history_paragraph = Paragraph::new(history)
        .block(chat_history_block)
        .wrap(Wrap { trim: true });
    
    f.render_widget(chat_history_paragraph, chat_chunks[0]);

    // Chat input
    let input_block = Block::default()
        .title("Input")
        .borders(Borders::ALL)
        .style(Style::default().fg(Color::White));
    
    let input_paragraph = Paragraph::new(app.chat.cur_buff.as_str())
        .block(input_block);
    
    f.render_widget(input_paragraph, chat_chunks[1]);
}
```

### `src/Text/mod.rs`

- 13 bytes; 1 lines; SHA-256 `c180159476d6aa77d238019b5a49fae37b00e9662674e906bf3985509deba5c3`.

```rust
pub mod text;
```

### `src/Text/text.rs`

- 2,054 bytes; 65 lines; SHA-256 `7a155bc2ca47816627bc95a2a89a8c085321df9400a3c550c4642b5867f6ff0c`.

```rust
use crossterm::event::{KeyCode, KeyEvent};
use uuid::Uuid;

pub struct Chat{
    pub id: Uuid,
    pub history: Vec<String>,
    pub cur_buff: String,
    crsor_pos: usize,
    caps_lck: bool,
}

impl Chat{
    pub fn new() -> Self{ Self { id: Uuid::new_v4(), history: vec![], cur_buff: "".to_string(),crsor_pos:0,caps_lck:false} }

    pub fn get_history(&self) -> Vec<String>{ self.history.clone() }

    pub fn get_last_message(&self) -> Option<&String>{ self.history.last() }

    pub fn handle(&mut self,key: KeyEvent){
        match key.code{
            KeyCode::Enter => {
                self.history.push(self.cur_buff.clone());
                self.cur_buff.clear();
                self.crsor_pos = 0;
            },
            KeyCode::Backspace => {
                if self.cur_buff.len() >= 1{
                    self.cur_buff.pop().unwrap();
                }
                self.crsor_pos = self.crsor_pos.saturating_sub(1);
            },
            KeyCode::Char(ch) => {
                if self.caps_lck{
                    self.cur_buff.push(ch.to_ascii_uppercase());
                }else{
                    self.cur_buff.push(ch);
                }
                self.crsor_pos = self.crsor_pos.saturating_add(1);
            },
            KeyCode::Left => {
                self.crsor_pos = self.crsor_pos.saturating_sub(1);
            },
            KeyCode::Right => {
                self.crsor_pos = self.crsor_pos.saturating_add(1);
            },
            KeyCode::Home => {
                self.crsor_pos = 0;
            },
            KeyCode::End => {
                self.crsor_pos = self.cur_buff.len();
            },
            KeyCode::CapsLock => {
                self.caps_lck = if self.caps_lck {false}else {true};
            },
            KeyCode::Delete => {
                if self.cur_buff.len() >= 1{
                    self.cur_buff.pop().unwrap();
                }
                self.crsor_pos = self.crsor_pos.saturating_sub(1);
            },
            _ => {}
        }

    }
}
```

### `src/Video/map.txt`

- 183 bytes; 15 lines; SHA-256 `1183f9e6ab48bf7d60e9ba0f608d16c06da70deaf1caacc99266b123a02b48e6`.

```text
open /dev/video0
      ↓
query capabilities
      ↓
set format
      ↓
set FPS
      ↓
allocate buffers
      ↓
start streaming
      ↓
read frame
      ↓
process/encode
```

### `src/Video/mod.rs`

- 732 bytes; 19 lines; SHA-256 `7fe8e9ae46345a90859f2a28b5b3f9ca85f2f6bde6403dd48b954bcd644e62c8`.

```rust
use v4l::io::traits::CaptureStream;
use v4l::{buffer::Type};
use v4l::io::mmap::Stream;
use v4l::prelude::*;

pub struct VideoCam{
    webcam: Device,
    stream: Stream<'static>, // Implicitly assumed since Program will exit before Stream(videocam) becomes Invalid
}

impl VideoCam{
    pub fn new(path: Option<&str>) -> Self{
        let mut dev = Device::with_path(path.unwrap_or("/dev/video0")).expect(&format!("Unable to open device file: {}",path.unwrap_or("/dev/video0")));
        let k = MmapStream::with_buffers(&mut dev, Type::VideoCapture,4).expect("Unable to create buffer stream");
        Self { webcam:dev,stream:k}
    }

    pub fn next(&mut self) -> (&[u8],&v4l::buffer::Metadata){ self.stream.next().unwrap() }
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 64,626 bytes; 2,510 lines; SHA-256 `f1374eea796a8596fe32da9a0ea90063ae62e94007170094d1baba629a5654ee`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "RVoic3"
version = "0.1.0"
dependencies = [
 "anyhow",
 "cpal",
 "crossterm 0.29.0",
 "image",
 "ratatui",
 "serde",
 "serde_json",
 "tokio",
 "uuid",
 "v4l",
]

[[package]]
name = "adler2"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "320119579fcad9c21884f5c4861d16174d0e06250625266f50fe6898340abefa"

[[package]]
name = "aho-corasick"
version = "1.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c982642fa9e8606056828ee9a8505737230110bb1099153c79efe865c59d12ba"
dependencies = [
 "memchr",
]

[[package]]
name = "aligned"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ee4508988c62edf04abd8d92897fca0c2995d907ce1dfeaf369dac3716a40685"
dependencies = [
 "as-slice",
]

[[package]]
name = "aligned-vec"
version = "0.6.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc890384c8602f339876ded803c97ad529f3842aba97f6392b3dba0dd171769b"
dependencies = [
 "equator",
]

[[package]]
name = "allocator-api2"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "683d7910e743518b0e34f1186f92494becacb047c7b6bf616c96772180fef923"

[[package]]
name = "alsa"
version = "0.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed7572b7ba83a31e20d1b48970ee402d2e3e0537dcfe0a3ff4d6eb7508617d43"
dependencies = [
 "alsa-sys",
 "bitflags 2.13.1",
 "cfg-if",
 "libc",
]

[[package]]
name = "alsa-sys"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "db8fee663d06c4e303404ef5f40488a53e062f89ba8bfed81f42325aafad1527"
dependencies = [
 "libc",
 "pkg-config",
]

[[package]]
name = "anyhow"
version = "1.0.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "330a5ed07fa54e4702c9d6c4174f74427fc0ef6e214bbd677ae50a5099946470"

[[package]]
name = "arbitrary"
version = "1.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c3d036a3c4ab069c7b410a2ce876bd74808d2d0888a82667669f8e783a898bf1"

[[package]]
name = "arg_enum_proc_macro"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ae92a5119aa49cdbcf6b9f893fe4e1d98b04ccbf82ee0584ad948a44a734dea"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "arrayvec"
version = "0.7.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d3fb67a6e08acf24fdeccbac2cb6ac4305825bd1f117462e0e6f2f193345ad56"

[[package]]
name = "as-slice"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "516b6b4f0e40d50dcda9365d53964ec74560ad4284da2e7fc97122cd83174516"
dependencies = [
 "stable_deref_trait",
]

[[package]]
name = "autocfg"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"

[[package]]
name = "av-scenechange"
version = "0.14.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0f321d77c20e19b92c39e7471cf986812cbb46659d2af674adc4331ef3f18394"
dependencies = [
 "aligned",
 "anyhow",
 "arg_enum_proc_macro",
 "arrayvec",
 "log",
 "num-rational",
 "num-traits",
 "pastey",
 "rayon",
 "thiserror 2.0.20",
 "v_frame",
 "y4m",
]

[[package]]
name = "av1-grain"
version = "0.2.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8cfddb07216410377231960af4fcab838eaa12e013417781b78bd95ee22077f8"
dependencies = [
 "anyhow",
 "arrayvec",
 "log",
 "nom 8.0.0",
 "num-rational",
 "v_frame",
]

[[package]]
name = "avif-serialize"
version = "0.8.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e7178fe5f7d460b13895ebb9dcb28a3a6216d2df2574a0806cb51b555d297f38"
dependencies = [
 "arrayvec",
]

[[package]]
name = "bindgen"
version = "0.65.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cfdf7b466f9a4903edc73f95d6d2bcd5baf8ae620638762244d3f60143643cc5"
dependencies = [
 "bitflags 1.3.2",
 "cexpr",
 "clang-sys",
 "lazy_static",
 "lazycell",
 "log",
 "peeking_take_while",
 "prettyplease",
 "proc-macro2",
 "quote",
 "regex",
 "rustc-hash 1.1.0",
 "shlex 1.3.0",
 "syn 2.0.119",
 "which",
]

[[package]]
name = "bindgen"
version = "0.72.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "993776b509cfb49c750f11b8f07a46fa23e0a1386ffc01fb1e7d343efc387895"
dependencies = [
 "bitflags 2.13.1",
 "cexpr",
 "clang-sys",
 "itertools 0.13.0",
 "proc-macro2",
 "quote",
 "regex",
 "rustc-hash 2.1.3",
 "shlex 1.3.0",
 "syn 2.0.119",
]

[[package]]
name = "bit_field"
version = "0.10.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e4b40c7323adcfc0a41c4b88143ed58346ff65a288fc144329c5c45e05d70c6"

[[package]]
name = "bitflags"
version = "1.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bef38d45163c2f1dde094a7dfd33ccf595c92905c8f8f4fdc18d06fb1037718a"

[[package]]
name = "bitflags"
version = "2.13.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b588b76d00fde79687d7646a9b5bdf3cc0f655e0bbd080335a95d7e96f3587da"

[[package]]
name = "bitstream-io"
version = "4.10.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7eff00be299a18769011411c9def0d827e8f2d7bf0c3dbf53633147a8867fd1f"
dependencies = [
 "no_std_io2",
]

[[package]]
name = "built"
version = "0.8.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5c0e531d93d39c34eef561e929e8a7f86d77a5af08aac4f6d6e39976c51858e9"

[[package]]
name = "bumpalo"
version = "3.20.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72f5acc6cb2ba439de613abc23857ec3d78374d8ed5ac84e9d11336e87da8649"

[[package]]
name = "bytemuck"
version = "1.25.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "95832e849adfb21180ccb6826a99da14e5d266ae5c2e668e1602cf234f153797"

[[package]]
name = "byteorder-lite"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f1fe948ff07f4bd06c30984e69f5b4899c516a3ef74f34df92a2df2ab535495"

[[package]]
name = "bytes"
version = "1.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fc652a48c352aef3ea3aed32080501cf3ef6ed5da78602a020c991775b0aff04"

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
name = "cc"
version = "1.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5d262e149917187838d5b42777c8253bcb64500067342904e7d429499a6f277e"
dependencies = [
 "find-msvc-tools",
 "jobserver",
 "libc",
 "shlex 2.0.1",
]

[[package]]
name = "cesu8"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6d43a04d8753f35258c91f8ec639f792891f748a1edbd759cf1dcea3382ad83c"

[[package]]
name = "cexpr"
version = "0.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6fac387a98bb7c37292057cffc56d62ecb629900026402633ae9160df93a8766"
dependencies = [
 "nom 7.1.3",
]

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "clang-sys"
version = "1.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "157a8ba7b480713b56f4c09fd13fc3e0a22a5dfab8097ba61cbc5feef950788a"
dependencies = [
 "glob",
 "libc",
 "libloading",
]

[[package]]
name = "color_quant"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3d7b894f5411737b7867f4827955924d7c254fc9f4d91a6aad6b097804b1018b"

[[package]]
name = "combine"
version = "4.6.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cfc320937d09e6de266b31b9afb480f197d7a861be86be7cb2ea7e5d1bfffc5e"
dependencies = [
 "bytes",
 "memchr",
]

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
name = "convert_case"
version = "0.10.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "633458d4ef8c78b72454de2d54fd6ab2e60f9e02be22f3c6104cdc8a4e0fceb9"
dependencies = [
 "unicode-segmentation",
]

[[package]]
name = "core-foundation-sys"
version = "0.8.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "773648b94d0e5d620f64f280777445740e61fe701025087ec8b57f45c791888b"

[[package]]
name = "coreaudio-rs"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "321077172d79c662f64f5071a03120748d5bb652f5231570141be24cfcd2bace"
dependencies = [
 "bitflags 1.3.2",
 "core-foundation-sys",
 "coreaudio-sys",
]

[[package]]
name = "coreaudio-sys"
version = "0.2.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9b4739a805a62757a83e5654fa3faabec0442666b263bb2287d5a8185bfd953"
dependencies = [
 "bindgen 0.72.1",
]

[[package]]
name = "cpal"
version = "0.15.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "873dab07c8f743075e57f524c583985fbaf745602acbe916a01539364369a779"
dependencies = [
 "alsa",
 "core-foundation-sys",
 "coreaudio-rs",
 "dasp_sample",
 "jni",
 "js-sys",
 "libc",
 "mach2",
 "ndk",
 "ndk-context",
 "oboe",
 "wasm-bindgen",
 "wasm-bindgen-futures",
 "web-sys",
 "windows",
]

[[package]]
name = "crc32fast"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9481c1c90cbf2ac953f07c8d4a58aa3945c425b7185c9154d67a65e4230da511"
dependencies = [
 "cfg-if",
]

[[package]]
name = "crossbeam-deque"
version = "0.8.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "622f3fc73690be383c7214310406f28a90e6edeadc3cea882f9d71e495b9711a"
dependencies = [
 "crossbeam-epoch",
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-epoch"
version = "0.9.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc74980687109a3b14c72fd458107bf0baa1da1a1a805e178d15501ba9b86d9d"
dependencies = [
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-utils"
version = "0.8.22"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "61803da095bee82a81bb1a452ecc25d3b2f1416d1897eb86430c6159ef717c17"

[[package]]
name = "crossterm"
version = "0.28.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "829d955a0bb380ef178a640b91779e3987da38c9aea133b20614cfed8cdea9c6"
dependencies = [
 "bitflags 2.13.1",
 "crossterm_winapi",
 "mio",
 "parking_lot",
 "rustix 0.38.44",
 "signal-hook",
 "signal-hook-mio",
 "winapi",
]

[[package]]
name = "crossterm"
version = "0.29.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d8b9f2e4c67f833b660cdb0a3523065869fb35570177239812ed4c905aeff87b"
dependencies = [
 "bitflags 2.13.1",
 "crossterm_winapi",
 "derive_more",
 "document-features",
 "mio",
 "parking_lot",
 "rustix 1.1.4",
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
name = "crunchy"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "460fbee9c2c2f33933d720630a6a0bac33ba7053db5344fac858d4b8952d77d5"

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
name = "dasp_sample"
version = "0.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c87e182de0887fd5361989c677c4e8f5000cd9491d6d563161a8f3a5519fc7f"

[[package]]
name = "derive_more"
version = "2.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d751e9e49156b02b44f9c1815bcb94b984cdcc4396ecc32521c739452808b134"
dependencies = [
 "derive_more-impl",
]

[[package]]
name = "derive_more-impl"
version = "2.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "799a97264921d8623a957f6c3b9011f3b5492f557bbb7a5a19b7fa6d06ba8dcb"
dependencies = [
 "convert_case",
 "proc-macro2",
 "quote",
 "rustc_version",
 "syn 2.0.119",
]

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
version = "1.17.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9e5e8f6c15a24b9a3ee5efec809ccd006d3b30e8b3bb63c39af737c7f87daa1d"

[[package]]
name = "equator"
version = "0.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4711b213838dfee0117e3be6ac926007d7f433d7bbe33595975d4190cb07e6fc"
dependencies = [
 "equator-macro",
]

[[package]]
name = "equator-macro"
version = "0.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "44f23cf4b44bfce11a86ace86f8a73ffdec849c9fd00a386a53d278bd9e81fb3"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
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
name = "exr"
version = "1.74.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "711fe42c9964295e01ee3fba3f9fe0e1d24b98886950d68efe81b1c76e21adf3"
dependencies = [
 "bit_field",
 "half",
 "lebe",
 "miniz_oxide",
 "num-complex",
 "pulp",
 "rayon-core",
 "smallvec",
 "zune-inflate",
]

[[package]]
name = "fax"
version = "0.2.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "caf1079563223d5d59d83c85886a56e586cfd5c1a26292e971a0fa266531ac5a"

[[package]]
name = "fdeflate"
version = "0.3.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e6853b52649d4ac5c0bd02320cddc5ba956bdb407c4b75a2c6b75bf51500f8c"
dependencies = [
 "simd-adler32",
]

[[package]]
name = "find-msvc-tools"
version = "0.1.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "26b73573e6edcd2af0cdf47bd6cb58f0b3839491263c314eaad1ccf24430e1de"

[[package]]
name = "flate2"
version = "1.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "843fba2746e448b37e26a819579957415c8cef339bf08564fe8b7ddbd959573c"
dependencies = [
 "crc32fast",
 "miniz_oxide",
]

[[package]]
name = "foldhash"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d9c4f5dac5e15c24eb999c26181a6ca40b39fe946cbe4c263c7209467bc83af2"

[[package]]
name = "futures-core"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2cd50c473c80f6d7c3670a752354b8e569b1a7cbfdc0419ec88e5edad85e0dc7"

[[package]]
name = "futures-task"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b231ed28831efb4a61a08580c4bc233ec56bc009f4cd8f52da2c3cb97df0c109"

[[package]]
name = "futures-util"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a77a90a256fce34da66415271e30f94ee91c57b04b8a2c042d9cf3220179deaa"
dependencies = [
 "futures-core",
 "futures-task",
 "pin-project-lite",
 "slab",
]

[[package]]
name = "getrandom"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "899def5c37c4fd7b2664648c28120ecec138e4d395b459e5ca34f9cce2dd77fd"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi 5.3.0",
 "wasip2",
]

[[package]]
name = "getrandom"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "300e883d756b2e4ec94e02791f39b04b522276138852cfc41d9fb7e904106099"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi 6.0.0",
]

[[package]]
name = "gif"
version = "0.14.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ee8cfcc411d9adbbaba82fb72661cc1bcca13e8bba98b364e62b2dba8f960159"
dependencies = [
 "color_quant",
 "weezl",
]

[[package]]
name = "glob"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e4eba85ea1d0a966a983acd07deee566e67395d2d96b6fb39e62b5a833f1eb0b"

[[package]]
name = "half"
version = "2.7.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6ea2d84b969582b4b1864a92dc5d27cd2b77b622a8d79306834f1be5ba20d84b"
dependencies = [
 "cfg-if",
 "crunchy",
 "zerocopy",
]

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
name = "hashbrown"
version = "0.17.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed5909b6e89a2db4456e54cd5f673791d7eca6732202bbf2a9cc504fe2f9b84a"

[[package]]
name = "heck"
version = "0.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2304e00983f87ffb38b55b444b5e3b60a884b5d30c0fca7d82fe33449bbe55ea"

[[package]]
name = "home"
version = "0.5.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cc627f471c528ff0c4a49e1d5e60450c8f6461dd6d10ba9dcd3a61d3dff7728d"
dependencies = [
 "windows-sys 0.61.2",
]

[[package]]
name = "ident_case"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9e0384b61958566e926dc50660321d12159025e767c18e043daf26b70104c39"

[[package]]
name = "image"
version = "0.25.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85ab80394333c02fe689eaf900ab500fbd0c2213da414687ebf995a65d5a6104"
dependencies = [
 "bytemuck",
 "byteorder-lite",
 "color_quant",
 "exr",
 "gif",
 "image-webp",
 "moxcms",
 "num-traits",
 "png",
 "qoi",
 "ravif",
 "rayon",
 "rgb",
 "tiff",
 "zune-core",
 "zune-jpeg",
]

[[package]]
name = "image-webp"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "525e9ff3e1a4be2fbea1fdf0e98686a6d98b4d8f937e1bf7402245af1909e8c3"
dependencies = [
 "byteorder-lite",
 "quick-error",
]

[[package]]
name = "imgref"
version = "1.12.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6e44b0a4eaa4c82f441d50a963f2d5f05a787240aeee097597033e72accfd22f"

[[package]]
name = "indexmap"
version = "2.14.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d466e9454f08e4a911e14806c24e16fba1b4c121d1ea474396f396069cf949d9"
dependencies = [
 "equivalent",
 "hashbrown 0.17.1",
]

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
name = "interpolate_name"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c34819042dc3d3971c46c2190835914dfbe0c3c13f61449b2997f4e9722dfa60"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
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
name = "itertools"
version = "0.14.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2b192c782037fadd9cfa75548310488aabdbf3d2da73885b31bd0abd03351285"
dependencies = [
 "either",
]

[[package]]
name = "itoa"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f42a60cbdf9a97f5d2305f08a87dc4e09308d1276d28c869c684d7777685682"

[[package]]
name = "jni"
version = "0.21.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1a87aa2bb7d2af34197c04845522473242e1aa17c12f4935d5856491a7fb8c97"
dependencies = [
 "cesu8",
 "cfg-if",
 "combine",
 "jni-sys 0.3.1",
 "log",
 "thiserror 1.0.69",
 "walkdir",
 "windows-sys 0.45.0",
]

[[package]]
name = "jni-sys"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "41a652e1f9b6e0275df1f15b32661cf0d4b78d4d87ddec5e0c3c20f097433258"
dependencies = [
 "jni-sys 0.4.1",
]

[[package]]
name = "jni-sys"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c6377a88cb3910bee9b0fa88d4f42e1d2da8e79915598f65fb0c7ee14c878af2"
dependencies = [
 "jni-sys-macros",
]

[[package]]
name = "jni-sys-macros"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "38c0b942f458fe50cdac086d2f946512305e5631e720728f2a61aabcd47a6264"
dependencies = [
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "jobserver"
version = "0.1.35"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1c00acbd29eabad4a2392fa0e921c874934dbbf4194312ad20f04a0ed67a3cb3"
dependencies = [
 "getrandom 0.4.3",
 "libc",
]

[[package]]
name = "js-sys"
version = "0.3.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0e0c1080212aad755ea003d18543e8768dd432c48819efd73a7bf1e39b7a5a3a"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

[[package]]
name = "lazy_static"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bbd2bcb4c963f2ddae06a2efc7e9f3591312473c50c6685e1f298068316e66fe"

[[package]]
name = "lazycell"
version = "1.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "830d08ce1d1d941e6b30645f1a0eb5643013d835ce3779a5fc208261dbe10f55"

[[package]]
name = "lebe"
version = "0.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7a79a3332a6609480d7d0c9eab957bca6b455b91bb84e66d19f5ff66294b85b8"

[[package]]
name = "libc"
version = "0.2.189"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3eaf3ede3fee6db1a4c2ee091bf8a8b4dccdc6d17f656fb07896ee72867612f2"

[[package]]
name = "libfuzzer-sys"
version = "0.4.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a9fd2f41a1cba099f79a0b6b6c35656cf7c03351a7bae8ff0f28f25270f929d2"
dependencies = [
 "arbitrary",
 "cc",
]

[[package]]
name = "libloading"
version = "0.8.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d7c4b02199fee7c5d21a5ae7d8cfa79a6ef5bb2fc834d6e9058e89c825efdc55"
dependencies = [
 "cfg-if",
 "windows-link",
]

[[package]]
name = "libm"
version = "0.2.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6d2cec3eae94f9f509c767b45932f1ada8350c4bdb85af2fcab4a3c14807981"

[[package]]
name = "linux-raw-sys"
version = "0.4.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d26c52dbd32dccf2d10cac7725f8eae5296885fb5703b261f7d0a0739ec807ab"

[[package]]
name = "linux-raw-sys"
version = "0.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32a66949e030da00e8c7d4434b251670a91556f4144941d37452769c25d58a53"

[[package]]
name = "litrs"
version = "1.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "11d3d7f243d5c5a8b9bb5d6dd2b1602c0cb0b9db1621bafc7ed66e35ff9fe092"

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
name = "loop9"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0fae87c125b03c1d2c0150c90365d7d6bcc53fb73a9acaef207d2d065860f062"
dependencies = [
 "imgref",
]

[[package]]
name = "lru"
version = "0.12.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "234cf4f4a04dc1f57e24b96cc0cd600cf2af460d4161ac5ecdd0af8e1f3b2a38"
dependencies = [
 "hashbrown 0.15.5",
]

[[package]]
name = "mach2"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d640282b302c0bb0a2a8e0233ead9035e3bed871f0b7e81fe4a1ec829765db44"
dependencies = [
 "libc",
]

[[package]]
name = "maybe-rayon"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ea1f30cedd69f0a2954655f7188c6a834246d2bcf1e315e2ac40c4b24dc9519"
dependencies = [
 "cfg-if",
 "rayon",
]

[[package]]
name = "memchr"
version = "2.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf8baf1c55e62ffcace7a9f06f4bd9cd3f0c4beb022d3b367256b91b87513d98"

[[package]]
name = "minimal-lexical"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "68354c5c6bd36d73ff3feceb05efa59b6acb7626617f4962be322a825e61f79a"

[[package]]
name = "miniz_oxide"
version = "0.8.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fa76a2c86f704bdb222d66965fb3d63269ce38518b83cb0575fca855ebb6316"
dependencies = [
 "adler2",
 "simd-adler32",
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
name = "moxcms"
version = "0.8.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bb85c154ba489f01b25c0d36ae69a87e4a1c73a72631fc6c0eb6dde34a73e44b"
dependencies = [
 "num-traits",
 "pxfm",
]

[[package]]
name = "ndk"
version = "0.8.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2076a31b7010b17a38c01907c45b945e8f11495ee4dd588309718901b1f7a5b7"
dependencies = [
 "bitflags 2.13.1",
 "jni-sys 0.3.1",
 "log",
 "ndk-sys",
 "num_enum",
 "thiserror 1.0.69",
]

[[package]]
name = "ndk-context"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "27b02d87554356db9e9a873add8782d4ea6e3e58ea071a9adb9a2e8ddb884a8b"

[[package]]
name = "ndk-sys"
version = "0.5.0+25.2.9519653"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8c196769dd60fd4f363e11d948139556a344e79d451aeb2fa2fd040738ef7691"
dependencies = [
 "jni-sys 0.3.1",
]

[[package]]
name = "new_debug_unreachable"
version = "1.0.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "650eef8c711430f1a879fdd01d4745a7deea475becfb90269c06775983bbf086"

[[package]]
name = "no_std_io2"
version = "0.9.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "418abd1b6d34fbf6cae440dc874771b0525a604428704c76e48b29a5e67b8003"
dependencies = [
 "memchr",
]

[[package]]
name = "nom"
version = "7.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d273983c5a657a70a3e8f2a01329822f3b8c8172b73826411a55751e404a0a4a"
dependencies = [
 "memchr",
 "minimal-lexical",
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
name = "noop_proc_macro"
version = "0.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0676bb32a98c1a483ce53e500a81ad9c3d5b3f7c920c28c24e9cb0980d0b5bc8"

[[package]]
name = "num-bigint"
version = "0.4.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c89e69e7e0f03bea5ef08013795c25018e101932225a656383bd384495ecc367"
dependencies = [
 "num-integer",
 "num-traits",
]

[[package]]
name = "num-complex"
version = "0.4.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "73f88a1307638156682bada9d7604135552957b7818057dcef22705b4d509495"
dependencies = [
 "bytemuck",
 "num-traits",
]

[[package]]
name = "num-derive"
version = "0.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed3955f1a9c7c0c15e092f9c887db08b1fc683305fdf6eb6684f22555355e202"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "num-integer"
version = "0.1.46"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7969661fd2958a5cb096e56c8e1ad0444ac2bbcd0061bd28660485a44879858f"
dependencies = [
 "num-traits",
]

[[package]]
name = "num-rational"
version = "0.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f83d14da390562dca69fc84082e73e548e1ad308d24accdedd2720017cb37824"
dependencies = [
 "num-bigint",
 "num-integer",
 "num-traits",
]

[[package]]
name = "num-traits"
version = "0.2.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "071dfc062690e90b734c0b2273ce72ad0ffa95f0c74596bc250dcfd960262841"
dependencies = [
 "autocfg",
]

[[package]]
name = "num_enum"
version = "0.7.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5d0bca838442ec211fa11de3a8b0e0e8f3a4522575b5c4c06ed722e005036f26"
dependencies = [
 "num_enum_derive",
 "rustversion",
]

[[package]]
name = "num_enum_derive"
version = "0.7.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "680998035259dcfcafe653688bf2aa6d3e2dc05e98be6ab46afb089dc84f1df8"
dependencies = [
 "proc-macro-crate",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "oboe"
version = "0.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e8b61bebd49e5d43f5f8cc7ee2891c16e0f41ec7954d36bcb6c14c5e0de867fb"
dependencies = [
 "jni",
 "ndk",
 "ndk-context",
 "num-derive",
 "num-traits",
 "oboe-sys",
]

[[package]]
name = "oboe-sys"
version = "0.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6c8bb09a4a2b1d668170cfe0a7d5bc103f8999fb316c98099b6a9939c9f2e79d"
dependencies = [
 "cc",
]

[[package]]
name = "once_cell"
version = "1.21.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9f7c3e4beb33f85d45ae3e3a1792185706c8e16d043238c593331cc7cd313b50"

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
name = "pastey"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "35fb2e5f958ec131621fdd531e9fc186ed768cbe395337403ae56c17a74c68ec"

[[package]]
name = "peeking_take_while"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "19b17cddbe7ec3f8bc800887bab5e717348c95ea2ca0b1bf0837fb964dc67099"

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
name = "png"
version = "0.18.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "60769b8b31b2a9f263dae2776c37b1b28ae246943cf719eb6946a1db05128a61"
dependencies = [
 "bitflags 2.13.1",
 "crc32fast",
 "fdeflate",
 "flate2",
 "miniz_oxide",
]

[[package]]
name = "ppv-lite86"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85eae3c4ed2f50dcfe72643da4befc30deadb458a9b590d720cde2f2b1e97da9"
dependencies = [
 "zerocopy",
]

[[package]]
name = "prettyplease"
version = "0.2.37"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "479ca8adacdd7ce8f1fb39ce9ecccbfe93a3f1344b3d0d97f20bc0196208f62b"
dependencies = [
 "proc-macro2",
 "syn 2.0.119",
]

[[package]]
name = "proc-macro-crate"
version = "3.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e67ba7e9b2b56446f1d419b1d807906278ffa1a658a8a5d8a39dcb1f5a78614f"
dependencies = [
 "toml_edit",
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
name = "profiling"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3d595e54a326bc53c1c197b32d295e14b169e3cfeaa8dc82b529f947fba6bcf5"
dependencies = [
 "profiling-procmacros",
]

[[package]]
name = "profiling-procmacros"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4488a4a36b9a4ba6b9334a32a39971f77c1436ec82c38707bce707699cc3bbcb"
dependencies = [
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "pulp"
version = "0.22.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "046aa45b989642ec2e4717c8e72d677b13edd831a4d3b6cf37d9a3e54912496a"
dependencies = [
 "bytemuck",
 "cfg-if",
 "libm",
 "num-complex",
 "paste",
 "pulp-wasm-simd-flag",
 "raw-cpuid",
 "reborrow",
 "version_check",
]

[[package]]
name = "pulp-wasm-simd-flag"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1d8f70e07b9c3962945a74e59ca1c511bba65b6419468acc217c457d93f3c740"

[[package]]
name = "pxfm"
version = "0.1.30"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d55d956fa96f5ec02be2e13af0e20391a5aa83d6a074e3ad368959d0fab299ea"

[[package]]
name = "qoi"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7f6d64c71eb498fe9eae14ce4ec935c555749aef511cca85b5568910d6e48001"
dependencies = [
 "bytemuck",
]

[[package]]
name = "quick-error"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a993555f31e5a609f617c12db6250dedcac1b0a85076912c436e6fc9b2c8e6a3"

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
name = "r-efi"
version = "6.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8dcc9c7d52a811697d2151c701e0d08956f92b0e24136cf4cf27b57a6a0d9bf"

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
 "getrandom 0.3.4",
]

[[package]]
name = "ratatui"
version = "0.29.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "eabd94c2f37801c20583fc49dd5cd6b0ba68c716787c2dd6ed18571e1e63117b"
dependencies = [
 "bitflags 2.13.1",
 "cassowary",
 "compact_str",
 "crossterm 0.28.1",
 "indoc",
 "instability",
 "itertools 0.13.0",
 "lru",
 "paste",
 "strum",
 "unicode-segmentation",
 "unicode-truncate",
 "unicode-width 0.2.0",
]

[[package]]
name = "rav1e"
version = "0.8.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "43b6dd56e85d9483277cde964fd1bdb0428de4fec5ebba7540995639a21cb32b"
dependencies = [
 "aligned-vec",
 "arbitrary",
 "arg_enum_proc_macro",
 "arrayvec",
 "av-scenechange",
 "av1-grain",
 "bitstream-io",
 "built",
 "cfg-if",
 "interpolate_name",
 "itertools 0.14.0",
 "libc",
 "libfuzzer-sys",
 "log",
 "maybe-rayon",
 "new_debug_unreachable",
 "noop_proc_macro",
 "num-derive",
 "num-traits",
 "paste",
 "profiling",
 "rand",
 "rand_chacha",
 "simd_helpers",
 "thiserror 2.0.20",
 "v_frame",
 "wasm-bindgen",
]

[[package]]
name = "ravif"
version = "0.13.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e52310197d971b0f5be7fe6b57530dcd27beb35c1b013f29d66c1ad73fbbcc45"
dependencies = [
 "avif-serialize",
 "imgref",
 "loop9",
 "quick-error",
 "rav1e",
 "rayon",
 "rgb",
]

[[package]]
name = "raw-cpuid"
version = "11.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "498cd0dc59d73224351ee52a95fee0f1a617a2eae0e7d9d720cc622c73a54186"
dependencies = [
 "bitflags 2.13.1",
]

[[package]]
name = "rayon"
version = "1.12.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fb39b166781f92d482534ef4b4b1b2568f42613b53e5b6c160e24cfbfa30926d"
dependencies = [
 "either",
 "rayon-core",
]

[[package]]
name = "rayon-core"
version = "1.13.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "22e18b0f0062d30d4230b2e85ff77fdfe4326feb054b9783a3460d8435c8ab91"
dependencies = [
 "crossbeam-deque",
 "crossbeam-utils",
]

[[package]]
name = "reborrow"
version = "0.5.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "03251193000f4bd3b042892be858ee50e8b3719f2b08e5833ac4353724632430"

[[package]]
name = "redox_syscall"
version = "0.5.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed2bf2547551a7053d6fdfafda3f938979645c44812fbfcda098faae3f1a362d"
dependencies = [
 "bitflags 2.13.1",
]

[[package]]
name = "regex"
version = "1.13.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f020237b6c8eed93db2e2cb53c00c60a8e1bc73da7d073199a1180401450218d"
dependencies = [
 "aho-corasick",
 "memchr",
 "regex-automata",
 "regex-syntax",
]

[[package]]
name = "regex-automata"
version = "0.4.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ad8553b9b26413251cbf30e620595c7a41b3887f03da04579c0e6b0d6a06b4b2"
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
name = "rgb"
version = "0.8.53"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "47b34b781b31e5d73e9fbc8689c70551fd1ade9a19e3e28cfec8580a79290cc4"

[[package]]
name = "rustc-hash"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "08d43f7aa6b08d49f382cde6a7982047c3426db949b1424bc4b7ec9ae12c6ce2"

[[package]]
name = "rustc-hash"
version = "2.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6b1e7f9a428571be2dc5bc0505c13fb6bf936822b894ec87abf8a08a4e51742d"

[[package]]
name = "rustc_version"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cfcb3a22ef46e85b45de6ee7e79d063319ebb6594faafcf1c225ea92ab6e9b92"
dependencies = [
 "semver",
]

[[package]]
name = "rustix"
version = "0.38.44"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fdb5bc1ae2baa591800df16c9ca78619bf65c0488b41b96ccec5d11220d8c154"
dependencies = [
 "bitflags 2.13.1",
 "errno",
 "libc",
 "linux-raw-sys 0.4.15",
 "windows-sys 0.59.0",
]

[[package]]
name = "rustix"
version = "1.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6fe4565b9518b83ef4f91bb47ce29620ca828bd32cb7e408f0062e9930ba190"
dependencies = [
 "bitflags 2.13.1",
 "errno",
 "libc",
 "linux-raw-sys 0.12.1",
 "windows-sys 0.61.2",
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
name = "same-file"
version = "1.0.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "93fc1dc3aaa9bfed95e02e6eadabb4baf7e3078b0bd1b4d7b6b0b68378900502"
dependencies = [
 "winapi-util",
]

[[package]]
name = "scopeguard"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "94143f37725109f92c262ed2cf5e59bce7498c01bcc1502d7b9afe439a4e9f49"

[[package]]
name = "semver"
version = "1.0.28"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8a7852d02fc848982e0c167ef163aaff9cd91dc640ba85e263cb1ce46fae51cd"

[[package]]
name = "serde"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4148590afebada386688f18773da617792bf2ef03ffc1e4cbd2b1d45b023e0ba"
dependencies = [
 "serde_core",
 "serde_derive",
]

[[package]]
name = "serde_core"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "67dca2c9c51e58a4791a4b1ed58308b39c64224d349a935ab5039aa360942a48"
dependencies = [
 "serde_derive",
]

[[package]]
name = "serde_derive"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e7a5d71263a5a7d47b41f6b3f06ba276f10cc18b0931f1799f710578e2309348"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.3",
]

[[package]]
name = "serde_json"
version = "1.0.151"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c841b55ecdae098c80dcae9cf767f6f8a0c2cdb3416bbef72181df4d0fe73f14"
dependencies = [
 "itoa",
 "memchr",
 "serde",
 "serde_core",
 "zmij",
]

[[package]]
name = "shlex"
version = "1.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0fda2ff0d084019ba4d7c6f371c95d8fd75ce3524c3cb8fb653a3023f6323e64"

[[package]]
name = "shlex"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8fadd59c855ef2080decdef8ff161eb6661b86933c9d82e5ba29dc602a55aba"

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
name = "simd-adler32"
version = "0.3.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3a219298ac11a56ea9a6d2120044824d6f01aeb034955e7af7bc16858527deea"

[[package]]
name = "simd_helpers"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "95890f873bec569a0362c235787f3aca6e1e887302ba4840839bcc6459c42da6"
dependencies = [
 "quote",
]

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
version = "0.6.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c3d1e2c7f27f8d4cb10542a02c49005dbd6e93095799d6f3be745fae9f8fedd4"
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
name = "thiserror"
version = "1.0.69"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6aaf5339b578ea85b50e080feb250a3e8ae8cfcdff9a461c9ec2904bc923f52"
dependencies = [
 "thiserror-impl 1.0.69",
]

[[package]]
name = "thiserror"
version = "2.0.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ec86235f5fcc2a73650310756d2ac5b138a5780bbbdfae3eeccec992c435ba4f"
dependencies = [
 "thiserror-impl 2.0.20",
]

[[package]]
name = "thiserror-impl"
version = "1.0.69"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4fee6c4efc90059e10f81e6d42c60a18f76588c3d74cb83a0b242a2b6c7504c1"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "thiserror-impl"
version = "2.0.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bc04cd3e1236dd4a98afca4569f2deb3f120e5422a4023be2cb683f8486292af"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.3",
]

[[package]]
name = "tiff"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b63feaf3343d35b6ca4d50483f94843803b0f51634937cc2ec519fc32232bc52"
dependencies = [
 "fax",
 "flate2",
 "half",
 "quick-error",
 "weezl",
 "zune-jpeg",
]

[[package]]
name = "tokio"
version = "1.53.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e95f91fcc7a621e8b030f6aa23c71fe9838ae2fb4d8118b75602a328f5144044"
dependencies = [
 "bytes",
 "libc",
 "mio",
 "parking_lot",
 "pin-project-lite",
 "signal-hook-registry",
 "socket2",
 "tokio-macros",
 "windows-sys 0.61.2",
]

[[package]]
name = "tokio-macros"
version = "2.7.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "78773a2a397f451582ce068015985c33193cf6dea8b74d2a639fe457b2f07b0e"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.3",
]

[[package]]
name = "toml_datetime"
version = "1.1.1+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3165f65f62e28e0115a00b2ebdd37eb6f3b641855f9d636d3cd4103767159ad7"
dependencies = [
 "serde_core",
]

[[package]]
name = "toml_edit"
version = "0.25.13+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6975367e4d2ef766d86af01ffad14b622fecc8d4357a998fbc4deb6e9bacaf9b"
dependencies = [
 "indexmap",
 "toml_datetime",
 "toml_parser",
 "winnow",
]

[[package]]
name = "toml_parser"
version = "1.1.3+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1d38ac1cf9b95face32296c0a3ede1fdc270627c9d9c02a7274dd6d960dc4d56"
dependencies = [
 "winnow",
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
 "itertools 0.13.0",
 "unicode-segmentation",
 "unicode-width 0.1.14",
]

[[package]]
name = "unicode-width"
version = "0.1.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7dd6e30e90baa6f72411720665d41d89b9a3d039dc45b8faea1ddd07f617f6af"

[[package]]
name = "unicode-width"
version = "0.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fc81956842c57dac11422a97c3b8195a1ff727f06e85c84ed2e8aa277c9a0fd"

[[package]]
name = "uuid"
version = "1.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bf3923a6f5c4c6382e0b653c4117f48d631ea17f38ed86e2a828e6f7412f5239"
dependencies = [
 "getrandom 0.4.3",
 "js-sys",
 "serde_core",
 "wasm-bindgen",
]

[[package]]
name = "v4l"
version = "0.14.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d8fbfea44a46799d62c55323f3c55d06df722fbe577851d848d328a1041c3403"
dependencies = [
 "bitflags 1.3.2",
 "libc",
 "v4l2-sys-mit",
]

[[package]]
name = "v4l2-sys-mit"
version = "0.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6779878362b9bacadc7893eac76abe69612e8837ef746573c4a5239daf11990b"
dependencies = [
 "bindgen 0.65.1",
]

[[package]]
name = "v_frame"
version = "0.3.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "666b7727c8875d6ab5db9533418d7c764233ac9c0cff1d469aec8fa127597be2"
dependencies = [
 "aligned-vec",
 "num-traits",
 "wasm-bindgen",
]

[[package]]
name = "version_check"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0b928f33d975fc6ad9f86c8f283853ad26bdd5b10b7f1542aa2fa15e2289105a"

[[package]]
name = "walkdir"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29790946404f91d9c5d06f9874efddea1dc06c5efe94541a7d6863108e3a5e4b"
dependencies = [
 "same-file",
 "winapi-util",
]

[[package]]
name = "wasi"
version = "0.11.1+wasi-snapshot-preview1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ccf3ec651a847eb01de73ccad15eb7d99f80485de043efb2f370cd654f4ea44b"

[[package]]
name = "wasip2"
version = "1.0.4+wasi-0.2.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b67efb37e106e55ce722a510d6b5f9c17f083e5fc79afc2badeb12cc313d9487"
dependencies = [
 "wit-bindgen",
]

[[package]]
name = "wasm-bindgen"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1b70935747edd64d89de3efa29d73789b806c15798f8e7dca4d8ac356b50ce70"
dependencies = [
 "cfg-if",
 "once_cell",
 "rustversion",
 "wasm-bindgen-macro",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-futures"
version = "0.4.77"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6b7777d5cc23d0e91404e53ce2d5e8ec7acae3026b16233dba62cd3246457950"
dependencies = [
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "wasm-bindgen-macro"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "77775f8f3f7217702089053b94958f8f54061a3f663417df76e19cbdcca29bc1"
dependencies = [
 "quote",
 "wasm-bindgen-macro-support",
]

[[package]]
name = "wasm-bindgen-macro-support"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e11d33f857dc2fb11b8bc75aee111aa9cbeb12cd9f25efd3d4c2a3dd4e235284"
dependencies = [
 "bumpalo",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-shared"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7ef64dbcc55df09c7e5a46182d181c2cfa3e925f3da937ea764728b4bbb9dcbf"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "web-sys"
version = "0.3.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c435338968042f4f59a557f690a253676d47ce13ceb55d70100e7facf6620a30"
dependencies = [
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "weezl"
version = "0.1.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a28ac98ddc8b9274cb41bb4d9d4d5c425b6020c50c46f25559911905610b4a88"

[[package]]
name = "which"
version = "4.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "87ba24419a2078cd2b0f2ede2691b6c66d8e47836da3b6db8265ebad47afbfc7"
dependencies = [
 "either",
 "home",
 "once_cell",
 "rustix 0.38.44",
]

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
name = "winapi-util"
version = "0.1.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c2a7b1c03c876122aa43f3020e6c3c3ee5c05081c9a00739faf7503aeba10d22"
dependencies = [
 "windows-sys 0.61.2",
]

[[package]]
name = "winapi-x86_64-pc-windows-gnu"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "712e227841d057c1ee1cd2fb22fa7e5a5461ae8e48fa2ca79ec42cfc1931183f"

[[package]]
name = "windows"
version = "0.54.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9252e5725dbed82865af151df558e754e4a3c2c30818359eb17465f1346a1b49"
dependencies = [
 "windows-core",
 "windows-targets 0.52.6",
]

[[package]]
name = "windows-core"
version = "0.54.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "12661b9c89351d684a50a8a643ce5f608e20243b9fb84687800163429f161d65"
dependencies = [
 "windows-result",
 "windows-targets 0.52.6",
]

[[package]]
name = "windows-link"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f0805222e57f7521d6a62e36fa9163bc891acd422f971defe97d64e70d0a4fe5"

[[package]]
name = "windows-result"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5e383302e8ec8515204254685643de10811af0ed97ea37210dc26fb0032647f8"
dependencies = [
 "windows-targets 0.52.6",
]

[[package]]
name = "windows-sys"
version = "0.45.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "75283be5efb2831d37ea142365f009c02ec203cd29a3ebecbc093d52315b66d0"
dependencies = [
 "windows-targets 0.42.2",
]

[[package]]
name = "windows-sys"
version = "0.59.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e38bc4d79ed67fd075bcc251a1c39b32a1776bbe92e5bef1f0bf1f8c531853b"
dependencies = [
 "windows-targets 0.52.6",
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
version = "0.42.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e5180c00cd44c9b1c88adb3693291f1cd93605ded80c250a75d472756b4d071"
dependencies = [
 "windows_aarch64_gnullvm 0.42.2",
 "windows_aarch64_msvc 0.42.2",
 "windows_i686_gnu 0.42.2",
 "windows_i686_msvc 0.42.2",
 "windows_x86_64_gnu 0.42.2",
 "windows_x86_64_gnullvm 0.42.2",
 "windows_x86_64_msvc 0.42.2",
]

[[package]]
name = "windows-targets"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b724f72796e036ab90c1021d4780d4d3d648aca59e491e6b98e725b84e99973"
dependencies = [
 "windows_aarch64_gnullvm 0.52.6",
 "windows_aarch64_msvc 0.52.6",
 "windows_i686_gnu 0.52.6",
 "windows_i686_gnullvm",
 "windows_i686_msvc 0.52.6",
 "windows_x86_64_gnu 0.52.6",
 "windows_x86_64_gnullvm 0.52.6",
 "windows_x86_64_msvc 0.52.6",
]

[[package]]
name = "windows_aarch64_gnullvm"
version = "0.42.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "597a5118570b68bc08d8d59125332c54f1ba9d9adeedeef5b99b02ba2b0698f8"

[[package]]
name = "windows_aarch64_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32a4622180e7a0ec044bb555404c800bc9fd9ec262ec147edd5989ccd0c02cd3"

[[package]]
name = "windows_aarch64_msvc"
version = "0.42.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e08e8864a60f06ef0d0ff4ba04124db8b0fb3be5776a5cd47641e942e58c4d43"

[[package]]
name = "windows_aarch64_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "09ec2a7bb152e2252b53fa7803150007879548bc709c039df7627cabbd05d469"

[[package]]
name = "windows_i686_gnu"
version = "0.42.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c61d927d8da41da96a81f029489353e68739737d3beca43145c8afec9a31a84f"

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
version = "0.42.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "44d840b6ec649f480a41c8d80f9c65108b92d89345dd94027bfe06ac444d1060"

[[package]]
name = "windows_i686_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "240948bc05c5e7c6dabba28bf89d89ffce3e303022809e73deaefe4f6ec56c66"

[[package]]
name = "windows_x86_64_gnu"
version = "0.42.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8de912b8b8feb55c064867cf047dda097f92d51efad5b491dfb98f6bbb70cb36"

[[package]]
name = "windows_x86_64_gnu"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "147a5c80aabfbf0c7d901cb5895d1de30ef2907eb21fbbab29ca94c5b08b1a78"

[[package]]
name = "windows_x86_64_gnullvm"
version = "0.42.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "26d41b46a36d453748aedef1486d5c7a85db22e56aff34643984ea85514e94a3"

[[package]]
name = "windows_x86_64_gnullvm"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "24d5b23dc417412679681396f2b49f3de8c1473deb516bd34410872eff51ed0d"

[[package]]
name = "windows_x86_64_msvc"
version = "0.42.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9aec5da331524158c6d1a4ac0ab1541149c0b9505fde06423b02f5ef0106b9f0"

[[package]]
name = "windows_x86_64_msvc"
version = "0.52.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "589f6da84c646204747d1270a2a5661ea66ed1cced2631d546fdfb155959f9ec"

[[package]]
name = "winnow"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "23b97319f7b8343df12cc98938e5c3eb436064524c8d2b4e30a1d3a36eecdf81"
dependencies = [
 "memchr",
]

[[package]]
name = "wit-bindgen"
version = "0.57.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ebf944e87a7c253233ad6766e082e3cd714b5d03812acc24c318f549614536e"

[[package]]
name = "y4m"
version = "0.8.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7a5a4b21e1a62b67a2970e6831bc091d7b87e119e7f9791aef9702e3bef04448"

[[package]]
name = "zerocopy"
version = "0.8.59"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6df92bf3d9227be3d53173901ddbffac2babc27ae50f397776ffd6dc33f800cb"
dependencies = [
 "zerocopy-derive",
]

[[package]]
name = "zerocopy-derive"
version = "0.8.59"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac4f328cf2f05d084e496c3e9c3f33ed0a183656a16e1fcec4d464d8373aec82"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "zmij"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"

[[package]]
name = "zune-core"
version = "0.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d56377fd46368984a170bc5aac5567e52ca5da874caa60bea39fcbca78fb658b"

[[package]]
name = "zune-inflate"
version = "0.2.54"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "73ab332fe2f6680068f3582b16a24f90ad7096d5d39b974d1c0aff0125116f02"
dependencies = [
 "simd-adler32",
]

[[package]]
name = "zune-jpeg"
version = "0.5.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "27bc9d5b815bc103f142aa054f561d9187d191692ec7c2d1e2b4737f8dbd7296"
dependencies = [
 "zune-core",
]
```
