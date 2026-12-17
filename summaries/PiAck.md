# PiAck — Project context archive

> Generated 2026-12-18 from `Projects/PiAck`. Complete included text files are embedded below.

## Project metadata

- Name: `PiAck`
- Greek sin: pi
- Era: III — The Sins of Chaos and Judgment
- Sin: Pi
- Subtitle: A FastAPI mailbox project for brokering small files and chunked transfers between named users.
- Description: The Python project has FastAPI route declarations, in-memory chunk assembly, a disk-backed mailbox layout, cache metadata, and command-line configuration.
- GitHub repository: https://github.com/IhitplayzYT/PiAck
- Technology stack: Python, FastAPI, Uvicorn (declared), HTTP, Multipart Files, Chunked Transfer
- Source directory: `Projects/PiAck/`
- Included readable files: 13 (58,794 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
PiAck/
  .gitignore
  config.toml
  docker-compose.yml
  LICENSE
  main.py
  Makefile
  README.md
  requirements.txt
  src/
  src/consts.py
  src/globals.py
  src/helper.py
  src/main.py
  src/piack.py
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 70,894 bytes across files.

## Dependency and build files

- `Makefile`
- `requirements.txt`

## README documentation and usage

### `README.md`

# PiAck

A file broker mailbox system designed to work with PiRelay, enabling secure file transfer and storage between users through a FastAPI-based REST API.

## Why PiAck?

PiAck provides a centralized mailbox system for file transfers, allowing users to:
- Send and receive files through a simple HTTP API
- Handle both small files (≤5MB) and large files (chunked uploads)
- Manage multiple recipient mailboxes
- Dynamically configure the server remotely
- Cache file transfers for reliability
- Support multipart file transfers

## Features

- **Chunked File Upload**: Supports large file transfers by splitting into configurable chunks (default 1MB)
- **Mailbox System**: Each user has their own mailbox directory for received files
- **Dynamic Configuration**: Update server settings remotely via `/config` endpoint
- **Caching**: Persistent cache for file storage and mailbox state
- **Multipart Responses**: Efficient handling of multiple file transfers
- **RESTful API**: Clean FastAPI-based interface

## Dependencies

- Python 3.8+
- fastapi >= 0.104.0
- uvicorn[standard] >= 0.24.0
- requests >= 2.31.0

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd PiAck
   ```

2. **Create a virtual environment** (recommended):
   ```bash
   python -m venv env
   source env/bin/activate  # On Windows: env\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

## How to Use

### Starting the Server

Start the PiAck server with various options:

```bash
# Start with default settings (port 8080)
python src/main.py

# Start with debug mode and custom port
python src/main.py -d -p=9000

# Start with custom source directory and flush all directories
python src/main.py -s=/path/to/storage -f

# Show help menu
python src/main.py -h
```

### Command Line Options

- `-d, --debug, -D, --Debug` - Enable debug mode
- `-f, --flush, -F, --Flush` - Flush the source directory on startup
- `-s, --src=PATH` - Set source directory path
- `-p, --port=PORT` - Set server port (default: 8080)
- `-h, --help` - Show help menu

### Configuration

Update server configuration dynamically by sending a POST request to `/config`:

```bash
curl -X POST http://localhost:8080/config \
  -H "Content-Type: application/json" \
  -d '{
    "flush": ["/path1", "/path2"],
    "declutter": "true",
    "port": 9000,
    "block": ["user1", "user2"],
    "command": "shell command",
    "down": true,
    "delete": ["mailbox1"],
    "add": ["mailbox2"],
    "chname": ["old_name", "new_name"]
  }'
```

## API Endpoints

### POST /config
Update server configuration dynamically.

**Headers**: `Content-Type: application/json`

**Body**: JSON config object
```json
{
  "flush": ["/path1", "/path2"],      // List of directories to flush
  "declutter": "true",                // Remove all files from ROOT (keep dirs)
  "port": 9000,                       // Change server port (triggers restart)
  "block": ["user1", "user2"],        // Add users to blocklist
  "command": "shell command",         // Execute shell command
  "down": true,                       // Set server down state
  "delete": ["mailbox1"],             // Delete mailboxes
  "add": ["mailbox2"],                // Add new mailboxes
  "chname": ["old_name", "new_name"]  // Rename mailboxes (pairs)
}
```

### POST /send/{recipient}/{file_id}
Send small file (≤ 5MB) via multipart form data.

**Headers**: `Content-Type: multipart/form-data`

**Form fields**:
- `file`: File data
- `file_id`: Unique file identifier
- `sender`: Sender username
- `relative_path`: Relative path for file

**Example**:
```bash
curl -X POST http://localhost:8080/send/user123/file_001 \
  -F "file=@/path/to/file.txt" \
  -F "file_id=file_001" \
  -F "sender=alice" \
  -F "relative_path=documents/file.txt"
```

### POST /send/{recipient}/{file_id}/{chunk_idx}
Send large file chunk (> 5MB).

**Headers**:
- `Content-Type: application/octet-stream`
- `X-Total-Chunks`: Total number of chunks
- `X-Sender`: Sender username
- `X-Relative-Path`: Relative path for file

**Body**: Raw chunk data

**Example**:
```bash
curl -X POST http://localhost:8080/send/user123/file_002/0 \
  -H "Content-Type: application/octet-stream" \
  -H "X-Total-Chunks: 5" \
  -H "X-Sender: alice" \
  -H "X-Relative-Path:videos/large_video.mp4" \
  --data-binary @chunk0.bin
```

### GET /recieve/
Receive files from mailbox (all senders).

**Headers**:
- `X-Receiver`: Receiver username

**Response**:
- Empty: JSON array `[]`
- Single file: Raw file data with `X-File-Name` header
- Multiple files: Multipart/form-data response

**Example**:
```bash
curl -X GET http://localhost:8080/recieve/ \
  -H "X-Receiver: bob" \
  -O -J
```

### GET /recieve/{sender}
Receive files from specific sender.

**Headers**:
- `X-Receiver`: Receiver username

**Response**:
- Empty: JSON array `[]`
- Single file: Raw file data with `X-File-Name` header
- Multiple files: Multipart/form-data response

**Example**:
```bash
curl -X GET http://localhost:8080/recieve/alice \
  -H "X-Receiver: bob" \
  -O -J
```

### GET /status
Check server status.

**Response**: `{"status": "ok"}`

### GET /health
Health check endpoint.

**Response**: `{"status": "ok"}`

## Constants

- **CHUNK_SIZE**: 1MB (1024 * 1024 bytes)
- **SMALL_FILE_SIZE**: 5MB (5 * 1024 * 1024 bytes)

## File Storage

Files are stored in memory as chunks until fully received, then saved to the recipient's mailbox directory. The system uses:
- **In-memory chunk storage**: Temporary storage during upload
- **Disk persistence**: Files saved to recipient directories after complete upload
- **Cache file**: `cache.json` stores metadata and mailbox state

## Project Structure

```
PiAck/
├── src/
│   ├── main.py       # FastAPI application and endpoints
│   ├── piack.py      # Core file handling logic
│   ├── consts.py     # Constants and documentation
│   ├── globals.py    # Global state and configuration
│   └── helper.py     # CLI argument parsing
├── requirements.txt  # Python dependencies
├── config.toml       # Project metadata
└── README.md         # This file
```

## Examples

### Complete Workflow

1. **Start the server**:
   ```bash
   python src/main.py -s=/tmp/piack_storage -p=8080
   ```

2. **Send a small file**:
   ```bash
   curl -X POST http://localhost:8080/send/bob/doc_001 \
     -F "file=@report.pdf" \
     -F "file_id=doc_001" \
     -F "sender=alice" \
     -F "relative_path=reports/report.pdf"
   ```

3. **Receive the file**:
   ```bash
   curl -X GET http://localhost:8080/recieve/ \
     -H "X-Receiver: bob" \
     -o received_file.pdf
   ```

4. **Configure server remotely**:
   ```bash
   curl -X POST http://localhost:8080/config \
     -H "Content-Type: application/json" \
     -d '{"port": 9000}'
   ```

## License

GPL-3.0-only - See LICENSE file for details.

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.py`
- 3: `class CLI:`
- 4: `def __init__(self):`
- 10: `def parse(self):`
- 28: `def Help():`

### `src/main.py`
- 14: `def init():`
- 38: `async def recv_config(req: Request):`
- 45: `async def send_small_file(dst_mail: str,file_id: str,file: UploadFile = File(...),file_id_form: str = Form(...),sender: str = Form(...),relative_path: str = Form(...)):`
- 54: `async def send_large_file_chunk(dst_mail: str,file_id: str,chunk_idx: int,req: Request):`
- 67: `async def status(req:Request):`
- 71: `async def health(req:Request):`
- 75: `async def receive_mailbox(req: Request):`
- 93: `async def receive_from_sender(src_mail: str, req: Request):`

### `src/piack.py`
- 14: `def parse_config(json):`
- 51: `def change_mail(old: str,new:str):`
- 54: `def remove_mail(mailbx:str):`
- 57: `def add_mail(mailbox:str):`
- 60: `async def restart():`
- 71: `def store_file_chunk(sender: str,file_id: str,chunk_idx: int,chunk_data: bytes,total_chunks: int,relative_path: str,fname: Optional[str] = None,recipient: Optional[str] = None) -> bool:`
- 109: `def assemble_file(sender: str, file_id: str) -> Optional[bytes]:`
- 126: `def load_file_from_disk(recipient: str, relative_path: str) -> Optional[bytes]:`
- 136: `def add_to_mailbox(recipient: str, file_id: str):`
- 144: `def get_mailbox_files(recipient: str) -> List[Dict]:`
- 163: `def get_sender_files(sender: str) -> List[Dict]:`
- 182: `def cleanup_file(sender: str, file_id: str):`
- 187: `def create_multipart_response(files: List[Dict], receiver: str) -> tuple[bytes, str]:`
- 210: `def save_cache():`
- 232: `def load_cache():`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 16 bytes; 3 lines; SHA-256 `110945a7a33cf7dcd81ba9814ac5494f3c110ac66e264e9412cccfd1683813d2`.

```text
.env
env/
venv/
```

### `config.toml`

- 143 bytes; 9 lines; SHA-256 `0dcfd9a2f781e67c11f37171281370f4245d0820e39f7dde48f3adda8e8d56e3`.

```toml
[package]
name = "PiAck"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,022 bytes; 674 lines; SHA-256 `80cef4e48e123df55e02ff3f00f42445eb2146a33943b4834ff8126896d61fd0`.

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

PiAck :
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

    PiAck Copyright (C) 2026 Ihit R Acharya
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

### `main.py`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```python

```

### `Makefile`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `README.md`

- 6,930 bytes; 268 lines; SHA-256 `b78ac72504e03ca7ecf6218b50ef3e4f68c862e2c4192544aec6d8701ff67f61`.

````md
# PiAck

A file broker mailbox system designed to work with PiRelay, enabling secure file transfer and storage between users through a FastAPI-based REST API.

## Why PiAck?

PiAck provides a centralized mailbox system for file transfers, allowing users to:
- Send and receive files through a simple HTTP API
- Handle both small files (≤5MB) and large files (chunked uploads)
- Manage multiple recipient mailboxes
- Dynamically configure the server remotely
- Cache file transfers for reliability
- Support multipart file transfers

## Features

- **Chunked File Upload**: Supports large file transfers by splitting into configurable chunks (default 1MB)
- **Mailbox System**: Each user has their own mailbox directory for received files
- **Dynamic Configuration**: Update server settings remotely via `/config` endpoint
- **Caching**: Persistent cache for file storage and mailbox state
- **Multipart Responses**: Efficient handling of multiple file transfers
- **RESTful API**: Clean FastAPI-based interface

## Dependencies

- Python 3.8+
- fastapi >= 0.104.0
- uvicorn[standard] >= 0.24.0
- requests >= 2.31.0

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd PiAck
   ```

2. **Create a virtual environment** (recommended):
   ```bash
   python -m venv env
   source env/bin/activate  # On Windows: env\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

## How to Use

### Starting the Server

Start the PiAck server with various options:

```bash
# Start with default settings (port 8080)
python src/main.py

# Start with debug mode and custom port
python src/main.py -d -p=9000

# Start with custom source directory and flush all directories
python src/main.py -s=/path/to/storage -f

# Show help menu
python src/main.py -h
```

### Command Line Options

- `-d, --debug, -D, --Debug` - Enable debug mode
- `-f, --flush, -F, --Flush` - Flush the source directory on startup
- `-s, --src=PATH` - Set source directory path
- `-p, --port=PORT` - Set server port (default: 8080)
- `-h, --help` - Show help menu

### Configuration

Update server configuration dynamically by sending a POST request to `/config`:

```bash
curl -X POST http://localhost:8080/config \
  -H "Content-Type: application/json" \
  -d '{
    "flush": ["/path1", "/path2"],
    "declutter": "true",
    "port": 9000,
    "block": ["user1", "user2"],
    "command": "shell command",
    "down": true,
    "delete": ["mailbox1"],
    "add": ["mailbox2"],
    "chname": ["old_name", "new_name"]
  }'
```

## API Endpoints

### POST /config
Update server configuration dynamically.

**Headers**: `Content-Type: application/json`

**Body**: JSON config object
```json
{
  "flush": ["/path1", "/path2"],      // List of directories to flush
  "declutter": "true",                // Remove all files from ROOT (keep dirs)
  "port": 9000,                       // Change server port (triggers restart)
  "block": ["user1", "user2"],        // Add users to blocklist
  "command": "shell command",         // Execute shell command
  "down": true,                       // Set server down state
  "delete": ["mailbox1"],             // Delete mailboxes
  "add": ["mailbox2"],                // Add new mailboxes
  "chname": ["old_name", "new_name"]  // Rename mailboxes (pairs)
}
```

### POST /send/{recipient}/{file_id}
Send small file (≤ 5MB) via multipart form data.

**Headers**: `Content-Type: multipart/form-data`

**Form fields**:
- `file`: File data
- `file_id`: Unique file identifier
- `sender`: Sender username
- `relative_path`: Relative path for file

**Example**:
```bash
curl -X POST http://localhost:8080/send/user123/file_001 \
  -F "file=@/path/to/file.txt" \
  -F "file_id=file_001" \
  -F "sender=alice" \
  -F "relative_path=documents/file.txt"
```

### POST /send/{recipient}/{file_id}/{chunk_idx}
Send large file chunk (> 5MB).

**Headers**:
- `Content-Type: application/octet-stream`
- `X-Total-Chunks`: Total number of chunks
- `X-Sender`: Sender username
- `X-Relative-Path`: Relative path for file

**Body**: Raw chunk data

**Example**:
```bash
curl -X POST http://localhost:8080/send/user123/file_002/0 \
  -H "Content-Type: application/octet-stream" \
  -H "X-Total-Chunks: 5" \
  -H "X-Sender: alice" \
  -H "X-Relative-Path:videos/large_video.mp4" \
  --data-binary @chunk0.bin
```

### GET /recieve/
Receive files from mailbox (all senders).

**Headers**:
- `X-Receiver`: Receiver username

**Response**:
- Empty: JSON array `[]`
- Single file: Raw file data with `X-File-Name` header
- Multiple files: Multipart/form-data response

**Example**:
```bash
curl -X GET http://localhost:8080/recieve/ \
  -H "X-Receiver: bob" \
  -O -J
```

### GET /recieve/{sender}
Receive files from specific sender.

**Headers**:
- `X-Receiver`: Receiver username

**Response**:
- Empty: JSON array `[]`
- Single file: Raw file data with `X-File-Name` header
- Multiple files: Multipart/form-data response

**Example**:
```bash
curl -X GET http://localhost:8080/recieve/alice \
  -H "X-Receiver: bob" \
  -O -J
```

### GET /status
Check server status.

**Response**: `{"status": "ok"}`

### GET /health
Health check endpoint.

**Response**: `{"status": "ok"}`

## Constants

- **CHUNK_SIZE**: 1MB (1024 * 1024 bytes)
- **SMALL_FILE_SIZE**: 5MB (5 * 1024 * 1024 bytes)

## File Storage

Files are stored in memory as chunks until fully received, then saved to the recipient's mailbox directory. The system uses:
- **In-memory chunk storage**: Temporary storage during upload
- **Disk persistence**: Files saved to recipient directories after complete upload
- **Cache file**: `cache.json` stores metadata and mailbox state

## Project Structure

```
PiAck/
├── src/
│   ├── main.py       # FastAPI application and endpoints
│   ├── piack.py      # Core file handling logic
│   ├── consts.py     # Constants and documentation
│   ├── globals.py    # Global state and configuration
│   └── helper.py     # CLI argument parsing
├── requirements.txt  # Python dependencies
├── config.toml       # Project metadata
└── README.md         # This file
```

## Examples

### Complete Workflow

1. **Start the server**:
   ```bash
   python src/main.py -s=/tmp/piack_storage -p=8080
   ```

2. **Send a small file**:
   ```bash
   curl -X POST http://localhost:8080/send/bob/doc_001 \
     -F "file=@report.pdf" \
     -F "file_id=doc_001" \
     -F "sender=alice" \
     -F "relative_path=reports/report.pdf"
   ```

3. **Receive the file**:
   ```bash
   curl -X GET http://localhost:8080/recieve/ \
     -H "X-Receiver: bob" \
     -o received_file.pdf
   ```

4. **Configure server remotely**:
   ```bash
   curl -X POST http://localhost:8080/config \
     -H "Content-Type: application/json" \
     -d '{"port": 9000}'
   ```

## License

GPL-3.0-only - See LICENSE file for details.
````

### `requirements.txt`

- 60 bytes; 3 lines; SHA-256 `356b0951f9b16f3be6cdcf71e761de444e8799db21001d8eee5b8185d8404976`.

```text
fastapi>=0.104.0
uvicorn[standard]>=0.24.0
requests>=2.31.0
```

### `src/consts.py`

- 3,228 bytes; 87 lines; SHA-256 `3121a5b2df34bcb3fe0b798d77fec8a9af616aba05c9059a74be564fcd9d5176`.

```python
SRC_DIR = "path where we gonna store the file mails"

DBG_STR = """
PiAck - A file broker mailbox working with PiRelay

USAGE:
    python src/main.py [OPTIONS]

OPTIONS:
    -d, --debug, -D, --Debug    Enable debug mode
    -f, --flush, -F, --Flush    Flush the source directory on startup
    -s, --src=PATH              Set source dir path ("Update in code or always provide in cli args")
    -p, --port=PORT             Set server port (default: 8080)
    -h, --help                  Shows help menu

EXAMPLES:
    # Start server with default settings
    python src/main.py

    # Start server with debug mode and custom port
    python src/main.py -d -p=9000

    # Start server with custom source directory and flush all directories
    python src/main.py -s=/tmp/piack -f

SERVER ENDPOINTS:
    POST /config
        Description: Update server configuration dynamically remotely
        Headers: Content-Type: application/json
        Body: JSON config object (see CONFIG STRUCTURE below)

    POST /send/{recipient}/{file_id}
        Description: Send small file (<= 5MB) via multipart form data
        Headers: Content-Type: multipart/form-data
        Form fields:
            - file: File data
            - file_id: Unique file identifier
            - sender: Sender username
            - relative_path: Relative path for file

    POST /send/{recipient}/{file_id}/{chunk_idx}
        Description: Send large file chunk (> 5MB)
        Headers:
            - Content-Type: application/octet-stream
            - X-File-Id: File identifier
            - X-Chunk-Index: Current chunk index (0-based)
            - X-Total-Chunks: Total number of chunks
            - X-Sender: Sender username
            - X-Relative-Path: Relative path for file
        Body: Raw chunk data

    GET /recieve/
        Description: Receive files from mailbox (all senders)
        Headers:
            - X-Receiver: Receiver username
        Response:
            - Empty: JSON array []
            - Single file: Raw file data with X-File-Name header
            - Multiple files: Multipart/form-data response

    GET /recieve/{sender}
        Description: Receive files from specific sender
        Headers:
            - X-Receiver: Receiver username
        Response:
            - Empty: JSON array []
            - Single file: Raw file data with X-File-Name header
            - Multiple files: Multipart/form-data response

CONFIG STRUCTURE:
    {
        "flush": ["/path1", "/path2"],      // List of directories to flush
        "declutter": "true",                // Remove all files from ROOT (keep dirs)
        "port": 9000,                       // Change server port (triggers restart)
        "block": ["user1", "user2"],        // Add users to blocklist
        "command": "shell command",         // Execute shell command
        "down": true                        // Set server down state
    }

CONSTANTS:
    CHUNK_SIZE: 1MB (1024 * 1024 bytes)
    SMALL_FILE_SIZE: 5MB (5 * 1024 * 1024 bytes)

FILE STORAGE:
    Files are stored in memory as chunks until fully received, then added to recipient's mailbox.
    Use mailbox for receiving files from all senders, or specify sender for targeted retrieval.
"""
```

### `src/globals.py`

- 492 bytes; 16 lines; SHA-256 `e06dff3abe1d405abd830110871dc756bc8b81617866d57fb9dd540b9abfc794`.

```python
from pathlib import Path
from typing import Dict, List

ROOT: Path | None = None
PORT = 8080
BLOCKLIST = []
DOWN = False

# Have to be same for both the client and server or may lead to memory corruption
CHUNK_SIZE = 1024 * 1024  # 1MB
SMALL_FILE_SIZE = 5 * 1024 * 1024  # 5MB
CACHE_FILE = "cache.json"

# File storage: {sender: {file_id: {\"chunks\": {chunk_idx: data}, \"metadata\": {...}}}}
file_storage: Dict[str, Dict[str, Dict]] = {}
mailbox: Dict[str, tuple[set[str], List[str]]] = {} 
```

### `src/helper.py`

- 878 bytes; 35 lines; SHA-256 `b561af07f2aca65b2d3dbd7db6eae69fca3ce97bda6bf78b7064ce0c4786c308`.

```python
import consts
import sys
class CLI:
    def __init__(self):
        self.dbg = False
        self.flush = False
        self.port = 8080
        self.src_dir = consts.SRC_DIR

    def parse(self):
        for i in sys.argv:
            if i in {"-h","--help"}:
                Help()
            elif i in {"-d","--debug","-D","--Debug"}:
                self.dbg = True
            elif i in {"-f","--flush","-F","--Flush"}:
                self.flush = True
            else:
                if i.startswith("--src=") or i.startswith("--src-dir=") or i.startswith("-s="):
                    self.src_dir = i[i.find("=")+1:]
                elif i.startswith("--port=") or i.startswith("-p="):
                    self.port = int(i[i.find("=")+1:])
                else:
                    Help()



def Help():
    print(consts.DBG_STR)
    exit(0)



            
        
```

### `src/main.py`

- 3,738 bytes; 123 lines; SHA-256 `13785842c5c62a8ee092a7c70a03116b867b8f1e67e205019f54f3a765117b46`.

```python
import requests
import helper
import piack
from pathlib import Path
import shutil
from fastapi import FastAPI, Request, UploadFile, Form, File
from fastapi.responses import Response
import consts
import globals

globals.ROOT = Path(consts.SRC_DIR)


def init():
    clargs = helper.CLI()
    clargs.parse()

    if clargs.dbg:
        print(clargs)    
    globals.ROOT = Path(clargs.src_dir)

    if clargs.flush:
        for e in globals.ROOT.iterdir():
            if e.is_dir():
                shutil.rmtree(e)


if __name__ == "__main__":
    init()
    app = FastAPI()
    
    # Load cache from disk
    piack.load_cache()


# Should always be Live so remoe config is possible
@app.post("/config")
async def recv_config(req: Request):
    config = await req.json()
    piack.parse_config(config)
    return {"status":"Ok"}


@app.post("/send/{dst_mail}/{file_id}")
async def send_small_file(dst_mail: str,file_id: str,file: UploadFile = File(...),file_id_form: str = Form(...),sender: str = Form(...),relative_path: str = Form(...)):
    file_content = await file.read()
    # Stroe full file as single chunk data
    if piack.store_file_chunk(sender=sender,file_id=file_id,chunk_idx=0,chunk_data=file_content,total_chunks=1,relative_path=relative_path,file_name=file.filename,recipient=dst_mail):
        piack.add_to_mailbox(dst_mail, file_id)
    return {"status": "Ok"}


@app.post("/send/{dst_mail}/{file_id}/{chunk_idx}")
async def send_large_file_chunk(dst_mail: str,file_id: str,chunk_idx: int,req: Request):
    data = await req.body()

    # Extract headers
    tot_chnks = int(req.headers.get("X-Total-Chunks", "1"))
    sender = req.headers.get("X-Sender", "unknown")
    rel_fpath = req.headers.get("X-Relative-Path", "")
    
    if piack.store_file_chunk(sender=sender,file_id=file_id,chunk_idx=chunk_idx,chunk_data=data,total_chunks=tot_chnks,relative_path=rel_fpath,recipient=dst_mail):
        piack.add_to_mailbox(dst_mail, file_id)
    return {"status": "Ok"}

@app.get("/status")
async def status(req:Request):
    return {"status":"ok"}

@app.get("/health")
async def health(req:Request):
    return {"status":"ok"}

@app.get("/recieve/")
async def receive_mailbox(req: Request):
    receiver = req.headers.get("X-Receiver", "ANONYM")
    files = piack.get_mailbox_files(receiver)
    if not files:
        return Response(content=b"No Files in Remote", media_type="application/json")
    if len(files) > 1:
        body, content_type = piack.create_multipart_response(files, receiver)
        return Response(content=body, media_type=content_type)
    f_info = files[0]
    f_data = piack.load_file_from_disk(receiver, f_info["relative_path"])
    if f_data is None:
        return Response(status_code=404, content=b"File not found")
    ret = Response(content=f_data, media_type="application/octet-stream")
    ret.headers["X-File-Name"] = f_info["name"]
    return ret 


@app.get("/recieve/{src_mail}")
async def receive_from_sender(src_mail: str, req: Request):
    receiver = req.headers.get("X-Receiver", "ANONYM")
    files = piack.get_sender_files(src_mail)
    if not files:
        return Response(content=b"No Files in Remote", media_type="application/json")

    if len(files) > 1:
        body, content_type = piack.create_multipart_response(files, receiver)
        return Response(content=body, media_type=content_type)
    f_info = files[0]
    f_data = piack.load_file_from_disk(src_mail, f_info["relative_path"])
    if f_data is None:
        return Response(status_code=404, content=b"File not found")
    ret = Response(content=f_data, media_type="application/octet-stream")
    ret.headers["X-File-Name"] = f_info["name"]
    return ret






    
    

    
    
    
            


```

### `src/piack.py`

- 8,287 bytes; 251 lines; SHA-256 `e94168c3d7e7f569588d7bd9d5c71f0b49eee2aa143ee810c31c07e4cc092088`.

```python
import shutil
import globals 
from pathlib import Path
import asyncio
import os
import signal
import sys
import subprocess
import json
from typing import Dict, List, Optional
from fastapi import UploadFile, Form
import uuid

def parse_config(json):
    assert globals.ROOT is not None
    ROOT = globals.ROOT
    if json["flush"]:
        for i in json["flush"]:
            p = ROOT + i
            if ROOT.exists() and ROOT.is_dir():        
                shutil.rmtree(ROOT + i)
    if json["declutter"] in ("true","True"):
        for i in ROOT.iterdir():
            if i.is_dir():
                pass
            else:
                i.unlink()
    if json["port"]:
        globals.PORT = int(json["port"])
        asyncio.create_task(restart())
    if json["block"]:
        globals.BLOCKLIST.extend(json["block"])
    if json["command"]:
        subprocess.run(json["command"], shell=True)
    if json["down"]:
        globals.DOWN = bool(json["down"])
    if json["delete"]:
        for i in json["delete"]:
            remove_mail(i)
    if json["add"]:
        for i in json["add"]:
            add_mail(i)
    if json["chname"]:
        l = len(json["chname"])
        if not l & 1:
            return
        else:
            for i in range(l//2):
                change_mail(json["chname"][2 * i],json["chname"][2 * i+1])

def change_mail(old: str,new:str):
    os.rename(Path(os.curdir) / old,Path(os.curdir) / new)

def remove_mail(mailbx:str):
    shutil.rmtree(Path(os.curdir) / mailbx)

def add_mail(mailbox:str):
    os.mkdir(Path(os.curdir) / mailbox)

async def restart():
    await asyncio.sleep(1)
    args = sys.argv.copy()
    port_idx = None
    for i,v in enumerate(args):
        if v.startswith("--port=") or v.startswith("-p="):
            port_idx = i
    args[port_idx] = args[port_idx][:args[port_idx].find("=")+1] + str(globals.PORT)
    os.execv(sys.executable, [sys.executable] + args)


def store_file_chunk(sender: str,file_id: str,chunk_idx: int,chunk_data: bytes,total_chunks: int,relative_path: str,fname: Optional[str] = None,recipient: Optional[str] = None) -> bool:
    assert globals.ROOT is not None
    if sender not in globals.file_storage:
        globals.file_storage[sender] = {}
    
    if file_id not in globals.file_storage[sender]:
        globals.file_storage[sender][file_id] = {
            "chunks": {},
            "metadata": {
                "total_chunks": total_chunks,
                "relative_path": relative_path,
                "file_name": fname,
                "sender": sender,
                "recipient": recipient
            }
        }
    globals.file_storage[sender][file_id]["chunks"][chunk_idx] = chunk_data
    
    stored_chunks = len(globals.file_storage[sender][file_id]["chunks"])
    if (len(globals.file_storage[sender][file_id]["chunks"]) == total_chunks) and recipient:
        full_data = assemble_file(sender, file_id)
        if full_data:
            recip_dir = globals.ROOT / recipient
            recip_dir.mkdir(parents=True, exist_ok=True)
            
            save_path = recip_dir / relative_path 
            save_path.parent.mkdir(parents=True, exist_ok=True)
            
            with open(save_path, 'wb') as f:
                f.write(full_data)
            globals.file_storage[sender][file_id]["chunks"] = {}
            save_cache()
            return True 
        else:
            return False
    return True


def assemble_file(sender: str, file_id: str) -> Optional[bytes]:
    if sender not in globals.file_storage or file_id not in globals.file_storage[sender]:
        return None
    file_data = globals.file_storage[sender][file_id]
    chunks = file_data["chunks"]
    tot_chunks = file_data["metadata"]["total_chunks"]
    if len(chunks) != tot_chunks:
        return None
    ret = b""
    for i in range(tot_chunks):
        # Missing Chunk
        if i not in chunks:
            return None
        ret += chunks[i]
    return ret


def load_file_from_disk(recipient: str, relative_path: str) -> Optional[bytes]:
    assert globals.ROOT is not None

    file_path = globals.ROOT / recipient / relative_path
    if not file_path.exists():
        return None
    with open(file_path, 'rb') as f:
        return f.read()


def add_to_mailbox(recipient: str, file_id: str):
    if recipient not in globals.mailbox:
        globals.mailbox[recipient] = (set(), [])
    if file_id not in globals.mailbox[recipient][0]:
        globals.mailbox[recipient][1].append(file_id)
        globals.mailbox[recipient][0].add(file_id)


def get_mailbox_files(recipient: str) -> List[Dict]:
    assert globals.ROOT is not None
    src_dir = globals.ROOT / recipient 
    if not src_dir.exists():
        return []
    files = []
    for file_path in src_dir.rglob("*"):
        if file_path.is_file():
            rel_path = str(file_path.relative_to(src_dir))
            files.append({
                "name": rel_path,
                "size": file_path.stat().st_size,
                "sender": "CACHED",
                "file_id": rel_path.replace("/", "_"),
                "relative_path": rel_path
                })
    return files


def get_sender_files(sender: str) -> List[Dict]:
    assert globals.ROOT is not None
    sender_dir = globals.ROOT / sender
    if not sender_dir.exists():
        return []
    files = []
    for file_path in sender_dir.rglob("*"):
        if file_path.is_file():
            rel_path = str(file_path.relative_to(sender_dir))
            files.append({
                "name": rel_path,
                "size": file_path.stat().st_size,
                "sender": sender,
                "file_id": rel_path.replace("/", "_"),
                "relative_path": rel_path
            })
    return files


def cleanup_file(sender: str, file_id: str):
    if sender in globals.file_storage and file_id in globals.file_storage[sender]:
        del globals.file_storage[sender][file_id]


def create_multipart_response(files: List[Dict], receiver: str) -> tuple[bytes, str]:
    boundary = str(uuid.uuid4())
    body = b""
    for file_info in files:
        sender = file_info["sender"]
        relative_path = file_info["relative_path"]
        # Load file from disk
        file_data = load_file_from_disk(sender, relative_path)
        if file_data is None:
            continue
        filename = file_info["name"]
                # Add part headers
        part_headers = f'Content-Disposition: form-data; name="file"; filename="{filename}"\r\n'
        part_headers += "\r\n"
        body += f"--{boundary}\r\n".encode()
        body += part_headers.encode()
        body += file_data
        body += b"\r\n"
    body += f"--{boundary}--\r\n".encode()
    content_type = f"multipart/form-data; boundary={boundary}"
    return body, content_type


def save_cache():
    """Save file_storage and the mailbox to a cache.json located in the root of the Remote."""
    assert globals.ROOT is not None
    cache_path = globals.ROOT / globals.CACHE_FILE
    
    # Convert bytes to base64 for JSON serialization
    cache_data = {
        "file_storage": {},
        "mailbox": globals.mailbox
    }
    
    for sender, sender_files in globals.file_storage.items():
        cache_data["file_storage"][sender] = {}
        for file_id, file_data in sender_files.items():
            # chunks are saved to disk
            cache_data["file_storage"][sender][file_id] = {
                "metadata": file_data["metadata"]
            }
    with open(cache_path, 'w') as f:
        json.dump(cache_data, f, indent=2)


def load_cache():
    """Load file_storage and mailbox from cache.json."""
    assert globals.ROOT is not None
    cache_path = globals.ROOT / globals.CACHE_FILE
    if not cache_path.exists():
        return
    with open(cache_path, 'r') as f:
        cache_data = json.load(f)
    globals.mailbox = cache_data.get("mailbox", {})
    
    # (chunks will be loaded from disk)
    for sender, sender_files in cache_data.get("file_storage", {}).items():
        globals.file_storage[sender] = {}
        for file_id, file_data in sender_files.items():
            globals.file_storage[sender][file_id] = {
                "chunks": {}, 
                "metadata": file_data["metadata"]
            }

    
```
