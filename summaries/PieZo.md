# PieZo — Project context archive

> Generated 2026-12-18 from `Projects/PieZo`. Complete included text files are embedded below.

## Project metadata

- Name: `PieZo`
- Greek sin: eta
- Era: II — The Sins of Eternity and Decay
- Sin: Eta
- Subtitle: A Raspberry Pi ebook server that paginates EPUB content into fixed-size monochrome bitmaps for an ESP32 e-paper reader.
- Description: PieZo is the server-side companion to EzpeR. It reads EPUB spine documents, extracts headings, paragraphs, styled text runs, and images, lays them out onto 296 × 128 grayscale pages, applies Floyd–Steinberg dithering, and packs each page as a 4,736-byte one-bit bitmap. Flask routes expose book discovery, page navigation, last-read state, bookmarks, and a rendered settings menu. The server advertises ebookserver.local with mDNS and caches rendered pages on disk.
- GitHub repository: https://github.com/IhitplayzYT/PieZo
- Technology stack: Python, Flask, Pillow, EbookLib, BeautifulSoup, Zeroconf, EPUB, E-paper
- Source directory: `Projects/PieZo/`
- Included readable files: 9 (68,762 bytes)
- Excluded paths/assets: 2 (13,598,849 bytes)

## Directory and file inventory

```text
PieZo/
  .gitignore
  bitmap_cache/
  bitmap_cache/Clown_-_LotM_Vol._1__p0__12_16_4_0_0.bin [excluded; 4,736 bytes]
  books/
  books/Clown - LotM Vol. 1.epub [excluded; 13,594,113 bytes]
  config.json
  config.toml
  docker-compose.yml
  LICENSE
  main.py
  Makefile
  README.md
  requirements.txt
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 35,055,931 bytes across files.
- `__pycache__/` — pruned directory; 34,011 bytes across files.

## Dependency and build files

- `Makefile`
- `requirements.txt`

## README documentation and usage

### `README.md`

# PieZo

A Flask-based ebook server designed for ESP32 e-ink displays (296x128 pixel resolution). PieZo renders EPUB files into 1-bit bitmaps that can be displayed on small e-paper screens, with support for customizable fonts, margins, brightness, and an on-device settings menu.

## Why PieZo?

PieZo was created to enable reading EPUB ebooks on low-power ESP32-based e-ink displays. It provides:

- **EPUB Rendering**: Parses and renders EPUB files with support for headings, paragraphs, and images
- **Optimized for Small Displays**: Specifically designed for 296x128 pixel e-paper screens
- **Customizable Reading Experience**: Adjustable font sizes, margins, and brightness
- **Efficient Caching**: Bitmap caching to reduce render time and CPU usage
- **mDNS Discovery**: Automatic network discovery via Zeroconf (advertised as `ebookserver.local`)
- **RESTful API**: Simple HTTP endpoints for book navigation and settings management
- **Settings Menu**: On-device menu system for adjusting display settings

## Dependencies

### Python Packages

- `ebooklib>=0.20` - EPUB file parsing
- `beautifulsoup4>=4.12.0` - HTML content extraction
- `Pillow>=12.0.0` - Image processing and rendering
- `Flask>=3.0.0` - Web server framework
- `zeroconf>=0.130.0` - mDNS service discovery

### System Requirements

- Python 3.8 or higher
- DejaVu fonts (typically installed at `/usr/share/fonts/truetype/dejavu/`)
- Linux-based system (tested on Raspberry Pi OS)
- Port 80 access (requires sudo for binding to privileged ports)

## Installation

1. **Clone or download the repository**

2. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Ensure fonts are available**:
   ```bash
   sudo apt-get install fonts-dejavu-core
   ```

4. **Create necessary directories** (will be created automatically on first run):
   - `books/` - Drop your EPUB files here
   - `bitmap_cache/` - Stores rendered page bitmaps

## Usage

### Starting the Server

Run the server with sudo (required for port 80):

```bash
sudo python3 main.py
```

The server will:
- Start on `http://0.0.0.0:80`
- Advertise itself via mDNS as `ebookserver.local`
- Create necessary directories if they don't exist
- Load or create `config.json` with default settings

### Adding Books

Simply drop `.epub` files into the `books/` directory. The server will automatically detect and list them.

### API Endpoints

#### List All Books
```bash
GET /books
```
Returns a JSON array of available books with `id`, `title`, and `author`.

#### Get a Specific Page
```bash
GET /books/<book_id>/page/<page_num>
```
Returns the rendered bitmap as binary data (4736 bytes for 296x128 display).

Example:
```bash
curl http://ebookserver.local/books/MyBook/page/0 --output page0.bin
```

#### Navigate Pages
```bash
GET /books/<book_id>/page/<page_num>/next
GET /books/<book_id>/page/<page_num>/prev
```
Convenience endpoints for page navigation.

#### Get Last Read Book
```bash
GET /last_read
```
Returns the last read book and page number.

#### Save Bookmark
```bash
POST /books/<book_id>/bookmark
Content-Type: application/json

{
  "block_index": 42,
  "char_offset": 15,
  "page_number": 10
}
```

#### Settings Menu
```bash
GET /menu/settings
POST /menu/settings/nav
```
Renders the settings menu bitmap and handles navigation events.

#### Update Settings
```bash
POST /settings/<key>
Content-Type: application/json

{
  "value": <new_value>
}
```

#### Get Button Mapping
```bash
GET /settings/button_map
```
Returns the GPIO button configuration.

## Configuration

The server uses `config.json` for persistent settings. Default configuration:

```json
{
  "body_font_size": 12,
  "header_font_size": 16,
  "margin_px": 4,
  "dither_threshold_offset": 0,
  "default_bold": false,
  "button_map": {
    "up": "GPIO13",
    "down": "GPIO12",
    "left": "GPIO14",
    "right": "GPIO27",
    "center": "GPIO26",
    "enc1_push": "GPIO25",
    "enc2_push": "GPIO22"
  },
  "bookmarks": {},
  "last_read": null
}
```

### Settings Menu Options

- **Font Size**: Small (10pt), Medium (12pt), Large (14pt)
- **Brightness**: Darker/Lighter adjustments with reset option
- **Margins**: Tight (2px), Normal (4px), Wide (8px)
- **Default Bold**: Toggle bold text by default

## Examples

### Example 1: Basic Usage

1. Start the server:
   ```bash
   sudo python3 main.py
   ```

2. Add an EPUB file:
   ```bash
   cp "My Book.epub" books/
   ```

3. Fetch the first page:
   ```bash
   curl http://localhost/books/My_Book/page/0 --output page0.bin
   ```

### Example 2: Using with ESP32

```python
# ESP32 Arduino example
#include <HTTPClient.h>

HTTPClient http;
http.begin("http://ebookserver.local/books/My_Book/page/0");
int httpCode = http.GET();

if (httpCode == 200) {
    int len = http.getSize();
    uint8_t* buffer = new uint8_t[len];
    WiFiClient* stream = http.getStreamPtr();
    stream->readBytes(buffer, len);
    
    // Send buffer to e-ink display
    display.display(buffer);
}
http.end();
```

### Example 3: Navigating Pages

```bash
# Get current page
curl http://ebookserver.local/books/My_Book/page/5 --output current.bin

# Go to next page
curl http://ebookserver.local/books/My_Book/page/5/next --output next.bin

# Go to previous page
curl http://ebookserver.local/books/My_Book/page/5/prev --output prev.bin
```

### Example 4: Adjusting Settings via API

```bash
# Increase font size
curl -X POST http://ebookserver.local/settings/body_font_size \
  -H "Content-Type: application/json" \
  -d '{"value": 14}'

# Adjust brightness (dither threshold)
curl -X POST http://ebookserver.local/settings/dither_threshold_delta \
  -H "Content-Type: application/json" \
  -d '{"value": 1}'
```

## Display Specifications

- **Resolution**: 296 x 128 pixels
- **Bitmap Size**: 4736 bytes (296 × 128 ÷ 8)
- **Color Mode**: 1-bit (black/white)
- **Dithering**: Floyd-Steinberg (via PIL)
- **Default Font**: DejaVu Sans (with bold/italic variants)

## Project Structure

```
PieZo/
├── main.py              # Main Flask server and rendering logic
├── config.json          # User settings (auto-generated)
├── requirements.txt     # Python dependencies
├── books/               # Directory for EPUB files
├── bitmap_cache/        # Cached rendered pages
└── README.md           # This file
```

## License

GPL-3.0-only - See LICENSE file for details.

## Troubleshooting

### Port 80 Permission Denied
The server requires port 80, which is a privileged port. Run with sudo:
```bash
sudo python3 main.py
```

### Fonts Not Found
If you see font loading errors, install DejaVu fonts:
```bash
sudo apt-get install fonts-dejavu-core
```

### Books Not Appearing
Ensure EPUB files are placed in the `books/` directory and have the `.epub` extension.

### Cache Issues
If rendering seems incorrect after changing settings, clear the bitmap cache:
```bash
rm -rf bitmap_cache/*
```

## Hardware Compatibility

Designed for ESP32-based e-ink displays with:
- Waveshare 2.9" e-Paper (296x128)
- GxEPD library compatible displays
- Custom button mapping via GPIO

## Contributing

Contributions are welcome! Please ensure:
- Code follows existing style
- Changes are tested with actual EPUB files
- Display rendering is verified on target hardware

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `bitmap_cache/Clown_-_LotM_Vol._1__p0__12_16_4_0_0.bin` — binary or non-UTF-8 asset; 4,736 bytes
- `books/Clown - LotM Vol. 1.epub` — binary or non-UTF-8 asset; 13,594,113 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `main.py`
- 102: `def load_config():`
- 116: `def save_config(cfg):`
- 120: `def get_config():`
- 124: `def update_config(patch_fn):`
- 135: `def parse_epub_blocks(epub_path):`
- 161: `def extract_runs(el):`
- 179: `def get_book_image_bytes(epub_path, src):`
- 190: `def load_font(size, bold=False, italic=False):`
- 209: `def paginate_blocks(blocks, epub_path, cfg):`
- 224: `def layout_one_page(blocks, start_block_idx, start_char_offset, epub_path, cfg):`
- 304: `def flatten_runs_to_words(runs):`
- 313: `def wrap_runs_to_height(runs, start_word_idx, font_size, max_width, max_height, draw, cfg):`
- 358: `def render_page_image(render_ops, epub_path, cfg):`
- 382: `def apply_brightness(canvas_l_mode, threshold_offset):`
- 390: `def pack_bitmap(pil_image_1bit):`
- 404: `def bitmap_cache_path(book_id, page_num, cfg):`
- 415: `def load_bitmap_cache(book_id, page_num, cfg):`
- 425: `def save_bitmap_cache(book_id, page_num, cfg, bitmap_bytes):`
- 434: `def get_book_path(book_id):`
- 438: `def get_book_title_author(epub_path):`
- 448: `def ensure_book_loaded(book_id, cfg):`
- 464: `def render_signature(cfg):`
- 468: `def ensure_page_exists(book_data, page_num, cfg):`
- 489: `def render_book_page(book_id, page_num, cfg):`
- 510: `def render_settings_menu():`
- 534: `def apply_settings_menu_action(event):`
- 563: `def advertise_mdns():`
- 582: `def list_books():`
- 596: `def last_read():`
- 605: `def get_page(book_id, page_num):`
- 615: `def get_next_page(book_id, page_num):`
- 620: `def get_prev_page(book_id, page_num):`
- 625: `def save_bookmark(book_id):`
- 632: `def get_settings_menu():`
- 639: `def settings_menu_nav():`
- 648: `def set_setting(key):`
- 656: `def adjust_dither_threshold():`
- 664: `def get_button_map():`
- 669: `def main():`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 10 bytes; 1 lines; SHA-256 `1eef8b44af0a6ef657427473a542687f932cc6212a7b1bdb3f52a1ae39fe7a88`.

```text
Piezo_Env
```

### `config.json`

- 407 bytes; 21 lines; SHA-256 `f460208dbcc27c1ec8f7d8a5217273222117cc1742bfec570b9702d7761ccfec`.

```json
{
  "body_font_size": 12,
  "header_font_size": 16,
  "margin_px": 4,
  "dither_threshold_offset": 0,
  "default_bold": false,
  "button_map": {
    "up": "GPIO13",
    "down": "GPIO12",
    "left": "GPIO14",
    "right": "GPIO27",
    "center": "GPIO26",
    "enc1_push": "GPIO25",
    "enc2_push": "GPIO22"
  },
  "bookmarks": {},
  "last_read": {
    "book_id": "Clown - LotM Vol. 1",
    "page": 0
  }
}
```

### `config.toml`

- 143 bytes; 9 lines; SHA-256 `ff4219d0c33e620d5f7b7ddbf9e05bc6b3757f339f9454021d574be817312722`.

```toml
[package]
name = "PieZo"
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

- 35,022 bytes; 674 lines; SHA-256 `061668a7a8802cde719ad20ada0ecef9408e7b16a68b35fb1f2233792f5dd2d0`.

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

PieZo :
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

    PieZo Copyright (C) 2026 Ihit R Acharya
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

- 25,814 bytes; 681 lines; SHA-256 `5cadd4d1a806738784618cdd1eb7956c5a3b07a494d81c68529152eacba2fc59`.

```python
# Pi server for EzpeR.
import os
import json
import threading
from io import BytesIO
import ebooklib
from ebooklib import epub
from bs4 import BeautifulSoup
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
from flask import Flask, jsonify, request, Response
from zeroconf import Zeroconf, ServiceInfo
import socket

# ---------------- PATHS ----------------
BOOKS_DIR = "books"  # Dir where u drop epubs into
CONFIG_PATH = "config.json" # Dir to store settings
BITMAP_CACHE_DIR = "bitmap_cache"

# ---------------- DISPLAY DIMS ----------------
PAGE_WIDTH = 296
PAGE_HEIGHT = 128
BITMAP_BYTES = 4736 

# ---------------- RENDERING CONSTS ----------------
FONT_PATH_REGULAR     = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONT_PATH_BOLD        = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_PATH_ITALIC      = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Oblique.ttf"
FONT_PATH_BOLD_ITALIC = "/usr/share/fonts/truetype/dejavu/DejaVuSans-BoldOblique.ttf"
DEFAULT_BODY_FONT_SIZE = 12
DEFAULT_HEADER_FONT_SIZE = 16
DEFAULT_MARGIN_PX = 4
DEFAULT_LINE_SPACING_PX = 2
DEFAULT_DITHER_THRESHOLD_OFFSET = 0  # -255..255, biases dither darker/lighter
DITHER_THRESHOLD_STEP = 16  # per encoder tick from ESP32's ENCMODE_BRIGHTNESS
PARAGRAPH_GAP_PX = 4
# ---------------- SETTINGS MENU CONSTS ----------------
SETTINGS_MENU_TREE = {
    "root": {
        "title": "Settings",
        "items": [
            {"label": "Font Size", "type": "submenu", "target": "font_size"},
            {"label": "Brightness", "type": "submenu", "target": "brightness"},
            {"label": "Margins", "type": "submenu", "target": "margins"},
            {"label": "Default Bold", "type": "toggle", "key": "default_bold"},
        ],
    },
    "font_size": {
        "title": "Font Size",
        "items": [
            {"label": "Small (10pt)", "type": "set_value", "key": "body_font_size", "value": 10},
            {"label": "Medium (12pt)", "type": "set_value", "key": "body_font_size", "value": 12},
            {"label": "Large (14pt)", "type": "set_value", "key": "body_font_size", "value": 14},
        ],
    },
    "brightness": {
        "title": "Brightness",
        "items": [
            {"label": "Darker", "type": "adjust_value", "key": "dither_threshold_offset", "delta": -DITHER_THRESHOLD_STEP},
            {"label": "Lighter", "type": "adjust_value", "key": "dither_threshold_offset", "delta": DITHER_THRESHOLD_STEP},
            {"label": "Reset", "type": "set_value", "key": "dither_threshold_offset", "value": 0},
        ],
    },
    "margins": {
        "title": "Margins",
        "items": [
            {"label": "Tight (2px)", "type": "set_value", "key": "margin_px", "value": 2},
            {"label": "Normal (4px)", "type": "set_value", "key": "margin_px", "value": 4},
            {"label": "Wide (8px)", "type": "set_value", "key": "margin_px", "value": 8},
        ],
    },
}
SETTINGS_MENU_VISIBLE_ROWS = 7  # matches ESP32 renderBookBrowser's own 7-row assumption

# ---------------- NETWORK ----------------
FLASK_HOST = "0.0.0.0"
FLASK_PORT = 80 # Requires sudo
MDNS_SERVICE_NAME = "ebookserver"  # advertised as ebookserver.local

# ---------------- DEFAULT CONFIG (written to config.json on first run) ----------------
DEFAULT_CONFIG = {
    "body_font_size": DEFAULT_BODY_FONT_SIZE,
    "header_font_size": DEFAULT_HEADER_FONT_SIZE,
    "margin_px": DEFAULT_MARGIN_PX,
    "dither_threshold_offset": DEFAULT_DITHER_THRESHOLD_OFFSET,
    "default_bold": False,
    "button_map": {
        "up": "GPIO13", "down": "GPIO12", "left": "GPIO14", "right": "GPIO27",
        "center": "GPIO26", "enc1_push": "GPIO25", "enc2_push": "GPIO22",
    },
    "bookmarks": {},       # book_id -> {block_index, char_offset, page_number}
    "last_read": None,     # {book_id, page}
}

app = Flask(__name__)
config_lock = threading.Lock()
book_cache = {}            # book_id -> {blocks: [...], pages: [...] or None until paginated}
settings_menu_state = {"path": ["root"], "selected_idx": 0}

# ============================================================
# Config persistence
# ============================================================
def load_config():
    if not os.path.exists(CONFIG_PATH):
        save_config(DEFAULT_CONFIG)
        return dict(DEFAULT_CONFIG)
    try:
        with open(CONFIG_PATH, "r") as f:
            cfg = json.load(f)
    except (json.JSONDecodeError, ValueError):
        save_config(DEFAULT_CONFIG)
        return dict(DEFAULT_CONFIG)
    for key, val in DEFAULT_CONFIG.items():
        cfg.setdefault(key, val)
    return cfg

def save_config(cfg):
    with open(CONFIG_PATH, "w") as f:
        json.dump(cfg, f, indent=2)

def get_config():
    with config_lock:
        return load_config()

def update_config(patch_fn):
    with config_lock:
        cfg = load_config()
        patch_fn(cfg)
        save_config(cfg)
        return cfg


# ============================================================
# EPUB parsing -> flat block list (heading / paragraph w/ runs / image), document order preserved
# ============================================================
def parse_epub_blocks(epub_path):
    book = epub.read_epub(epub_path)
    blocks = []
    for spine_id, _ in book.spine:
        item = book.get_item_with_id(spine_id)
        if item is None or item.get_type() != ebooklib.ITEM_DOCUMENT:
            continue
        if item.get_name() == "nav.xhtml" or (hasattr(item, "is_chapter") and not item.is_chapter()):
            continue  # skip auto-generated TOC/nav doc, not real book content
        soup = BeautifulSoup(item.get_content(), "html.parser")
        for el in soup.find_all(["h1", "h2", "h3", "h4", "p", "img"]):
            if el.name == "img":
                src = el.get("src")
                if src:
                    blocks.append({"type": "image", "src": src})
            elif el.name in ("h1", "h2", "h3", "h4"):
                text = el.get_text().strip()
                if text:
                    blocks.append({"type": "heading", "runs": [{"text": text, "bold": True, "italic": False}]})
            else:
                runs = extract_runs(el)
                if runs:
                    blocks.append({"type": "paragraph", "runs": runs})
    return blocks


def extract_runs(el):
    from bs4.element import NavigableString
    runs = []
    for node in el.descendants:
        if not isinstance(node, NavigableString):
            continue
        if node.find_parent(["script", "style"]):
            continue
        text = str(node).strip()
        if not text:
            continue
        bold = node.find_parent(["b", "strong"]) is not None
        italic = node.find_parent(["i", "em"]) is not None
        underline = node.find_parent(["u"]) is not None
        runs.append({"text": text, "bold": bold, "italic": italic, "underline": underline})
    return runs


def get_book_image_bytes(epub_path, src):
    book = epub.read_epub(epub_path)
    for item in book.get_items_of_type(ebooklib.ITEM_IMAGE):
        if item.get_name().endswith(src) or src.endswith(item.get_name()):
            return item.get_content()
    return None


# ============================================================
# Font loading
# ============================================================
def load_font(size, bold=False, italic=False):
    if bold and italic:
        path = FONT_PATH_BOLD_ITALIC
    elif bold:
        path = FONT_PATH_BOLD
    elif italic:
        path = FONT_PATH_ITALIC
    else:
        path = FONT_PATH_REGULAR
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()


# ============================================================
# Pagination: render-and-measure. Walks blocks, lays out into 296x128 canvases,
# records (block_index, char_offset) at each page boundary for deterministic re-fetch.
# ============================================================
def paginate_blocks(blocks, epub_path, cfg):
    pages = []
    block_idx = 0
    char_offset = 0

    while block_idx < len(blocks):
        page_blocks, block_idx, char_offset = layout_one_page(blocks, block_idx, char_offset, epub_path, cfg)
        pages.append({"start_block": page_blocks["start_block"], "start_offset": page_blocks["start_offset"],
                       "render_ops": page_blocks["render_ops"]})
        if block_idx >= len(blocks) and char_offset == 0:
            break

    return pages


def layout_one_page(blocks, start_block_idx, start_char_offset, epub_path, cfg):
    margin = cfg["margin_px"]
    body_size = cfg["body_font_size"]
    header_size = cfg["header_font_size"]
    max_width = PAGE_WIDTH - 2 * margin
    max_height = PAGE_HEIGHT - 2 * margin

    canvas = Image.new("L", (PAGE_WIDTH, PAGE_HEIGHT), 255)
    draw = ImageDraw.Draw(canvas)

    y = margin
    block_idx = start_block_idx
    char_offset = start_char_offset
    render_ops = []  # recorded so the real render pass doesn't have to redo layout math

    while block_idx < len(blocks):
        block = blocks[block_idx]

        if block["type"] == "image":
            img_bytes = get_book_image_bytes(epub_path, block["src"])
            if not img_bytes:
                block_idx += 1
                char_offset = 0
                continue
            try:
                im = Image.open(BytesIO(img_bytes))
            except Exception:
                block_idx += 1
                char_offset = 0
                continue
            scale = min(max_width / im.width, (max_height - (y - margin)) / im.height if im.height else 1)
            scale = min(scale, 1.0)
            draw_w, draw_h = max(1, int(im.width * scale)), max(1, int(im.height * scale))
            if y + draw_h > PAGE_HEIGHT - margin:
                if y == margin:
                    block_idx += 1
                    char_offset = 0
                break
            render_ops.append({"op": "image", "src": block["src"], "x": margin, "y": y, "w": draw_w, "h": draw_h})
            y += draw_h + PARAGRAPH_GAP_PX
            block_idx += 1
            char_offset = 0
            continue

        size = header_size if block["type"] == "heading" else body_size
        lines, consumed_runs_state, fits_fully = wrap_runs_to_height(
            block["runs"], char_offset, size, max_width, max_height - (y - margin), draw, cfg
        )

        if not lines:
            if y == margin:
                # Single run too tall even for an empty page — force at least one word to avoid infinite loop
                first_run = block["runs"][0]
                lines = [[{"text": first_run["text"][:1], "bold": first_run["bold"], "italic": first_run["italic"]}]]
                consumed_runs_state = 1
                fits_fully = False
            else:
                break

        for line_words in lines:
            render_ops.append({
                "op": "text_runs", "words": line_words, "x": margin, "y": y, "size": size,
                "default_bold": cfg["default_bold"],
            })
            line_h = load_font(size).getbbox("Ay")[3] + DEFAULT_LINE_SPACING_PX
            y += line_h

        if fits_fully:
            block_idx += 1
            char_offset = 0
        else:
            char_offset = consumed_runs_state
            break

        y += PARAGRAPH_GAP_PX if block["type"] == "paragraph" else 2

    return ({"start_block": start_block_idx, "start_offset": start_char_offset, "render_ops": render_ops},
            block_idx, char_offset)


def flatten_runs_to_words(runs):
    """Each run's text split into words, each word tagged with that run's bold/italic. Flat list, run boundaries lost (fine -- wrapping only needs per-word style)."""
    words = []
    for run in runs:
        for w in run["text"].split():
            words.append({"text": w, "bold": run["bold"], "italic": run["italic"]})
    return words


def wrap_runs_to_height(runs, start_word_idx, font_size, max_width, max_height, draw, cfg):
    all_words = flatten_runs_to_words(runs)
    words = all_words[start_word_idx:]
    if not words:
        return [], start_word_idx, True

    lines = []
    current_line = []
    current_line_width = 0
    used_height = 0
    word_idx = start_word_idx
    space_width = draw.textbbox((0, 0), " ", font=load_font(font_size))[2]

    for word in words:
        font = load_font(font_size, bold=word["bold"] or cfg["default_bold"], italic=word["italic"])
        line_h = font.getbbox("Ay")[3] + DEFAULT_LINE_SPACING_PX
        word_width = draw.textbbox((0, 0), word["text"], font=font)[2]
        extra = (space_width if current_line else 0) + word_width

        if current_line_width + extra <= max_width:
            current_line.append(word)
            current_line_width += extra
            word_idx += 1
        else:
            if used_height + line_h > max_height:
                return lines, word_idx, False
            lines.append(current_line)
            used_height += line_h
            current_line = [word]
            current_line_width = word_width
            word_idx += 1

    if current_line:
        line_h = load_font(font_size).getbbox("Ay")[3] + DEFAULT_LINE_SPACING_PX
        if used_height + line_h > max_height:
            return lines, word_idx - len(current_line), False
        lines.append(current_line)

    fits_fully = (word_idx >= len(all_words))
    return lines, word_idx, fits_fully


# ============================================================
# Final render pass: takes recorded render_ops, produces the actual 1-bit dithered bitmap
# ============================================================
def render_page_image(render_ops, epub_path, cfg):
    canvas = Image.new("L", (PAGE_WIDTH, PAGE_HEIGHT), 255)
    draw = ImageDraw.Draw(canvas)

    for op in render_ops:
        if op["op"] == "text_runs":
            x = op["x"]
            space_font = load_font(op["size"])
            space_width = draw.textbbox((0, 0), " ", font=space_font)[2]
            for word in op["words"]:
                font = load_font(op["size"], bold=word["bold"] or op["default_bold"], italic=word["italic"])
                draw.text((x, op["y"]), word["text"], font=font, fill=0)
                word_width = draw.textbbox((0, 0), word["text"], font=font)[2]
                x += word_width + space_width
        elif op["op"] == "image":
            img_bytes = get_book_image_bytes(epub_path, op["src"])
            if img_bytes:
                im = Image.open(BytesIO(img_bytes)).convert("L").resize((op["w"], op["h"]), Image.Resampling.LANCZOS)
                canvas.paste(im, (op["x"], op["y"]))
    canvas = apply_brightness(canvas, cfg["dither_threshold_offset"])
    bw = canvas.convert("1")  # Floyd-Steinberg dither, default in PIL
    return bw


def apply_brightness(canvas_l_mode, threshold_offset):
    if threshold_offset == 0:
        return canvas_l_mode
    factor = 1.0 + (threshold_offset / 255.0)
    factor = max(0.3, min(2.0, factor))
    return ImageEnhance.Contrast(ImageEnhance.Brightness(canvas_l_mode).enhance(factor)).enhance(1.0)


def pack_bitmap(pil_image_1bit):
    pil_image_1bit = pil_image_1bit.resize((PAGE_WIDTH, PAGE_HEIGHT)) if pil_image_1bit.size != (PAGE_WIDTH, PAGE_HEIGHT) else pil_image_1bit
    px = pil_image_1bit.load()
    out = bytearray(BITMAP_BYTES)
    bytes_per_row = (PAGE_WIDTH + 7) // 8
    for row in range(PAGE_HEIGHT):
        for col in range(PAGE_WIDTH):
            pil_val = px[col, row]  # 0=black, 255=white in PIL '1' mode
            bit = 1 if pil_val == 0 else 0  # 1=black per GxEPD_BLACK convention
            if bit:
                byte_idx = row * bytes_per_row + (col // 8)
                out[byte_idx] |= (0x80 >> (col % 8))
    return bytes(out)

def bitmap_cache_path(book_id, page_num, cfg):
    # cache key includes render-affecting settings so changing font size etc. invalidates old cache
    sig = "%d_%d_%d_%d_%d" % (
        cfg["body_font_size"], cfg["header_font_size"],
        cfg["margin_px"], int(cfg["default_bold"]),
        cfg["dither_threshold_offset"]
    )
    safe_id = book_id.replace("/", "_").replace(" ", "_")
    return os.path.join(BITMAP_CACHE_DIR, f"{safe_id}__p{page_num}__{sig}.bin")


def load_bitmap_cache(book_id, page_num, cfg):
    path = bitmap_cache_path(book_id, page_num, cfg)
    if os.path.exists(path):
        with open(path, "rb") as f:
            data = f.read()
        if len(data) == BITMAP_BYTES:
            return data
    return None


def save_bitmap_cache(book_id, page_num, cfg, bitmap_bytes):
    os.makedirs(BITMAP_CACHE_DIR, exist_ok=True)
    path = bitmap_cache_path(book_id, page_num, cfg)
    with open(path, "wb") as f:
        f.write(bitmap_bytes)

# ============================================================
# Book cache — parses + paginates on first access, re-paginates if render-affecting settings change
# ============================================================
def get_book_path(book_id):
    return os.path.join(BOOKS_DIR, f"{book_id}.epub")


def get_book_title_author(epub_path):
    try:
        book = epub.read_epub(epub_path)
        title = book.get_metadata("DC", "title")
        author = book.get_metadata("DC", "creator")
        return (title[0][0] if title else os.path.basename(epub_path)), (author[0][0] if author else "Unknown")
    except Exception:
        return os.path.basename(epub_path), "Unknown"


def ensure_book_loaded(book_id, cfg):
    if book_id in book_cache and book_cache[book_id]["cfg_signature"] == render_signature(cfg):
        return book_cache[book_id]
    epub_path = get_book_path(book_id)
    if not os.path.exists(epub_path):
        return None
    blocks = parse_epub_blocks(epub_path)
    book_cache[book_id] = {
        "blocks": blocks,
        "pages": [],
        "epub_path": epub_path,
        "cfg_signature": render_signature(cfg),
        "paginator_state": {"block_idx": 0, "char_offset": 0, "exhausted": False}
    }
    return book_cache[book_id]

def render_signature(cfg):
    return (cfg["body_font_size"], cfg["header_font_size"], cfg["margin_px"], cfg["default_bold"])


def ensure_page_exists(book_data, page_num, cfg):
    while len(book_data["pages"]) <= page_num and not book_data["paginator_state"]["exhausted"]:
        ps = book_data["paginator_state"]
        blocks = book_data["blocks"]
        if ps["block_idx"] >= len(blocks):
            ps["exhausted"] = True
            break
        page_data, new_block_idx, new_char_offset = layout_one_page(
            blocks, ps["block_idx"], ps["char_offset"], book_data["epub_path"], cfg
        )
        book_data["pages"].append({
            "start_block": page_data["start_block"],
            "start_offset": page_data["start_offset"],
            "render_ops": page_data["render_ops"]
        })
        ps["block_idx"] = new_block_idx
        ps["char_offset"] = new_char_offset
        if new_block_idx >= len(blocks):
            ps["exhausted"] = True


def render_book_page(book_id, page_num, cfg):
    # cache hit — skip all rendering entirely
    cached = load_bitmap_cache(book_id, page_num, cfg)
    if cached:
        return cached

    book_data = ensure_book_loaded(book_id, cfg)
    if not book_data:
        return None
    ensure_page_exists(book_data, page_num, cfg)
    pages = book_data["pages"]
    if page_num < 0 or page_num >= len(pages):
        return None
    bw = render_page_image(pages[page_num]["render_ops"], book_data["epub_path"], cfg)
    bitmap = pack_bitmap(bw)
    save_bitmap_cache(book_id, page_num, cfg, bitmap)
    return bitmap

# ============================================================
# Settings menu rendering — same Pillow pipeline as book pages, per spec addendum
# ============================================================
def render_settings_menu():
    state = settings_menu_state
    node_key = state["path"][-1]
    node = SETTINGS_MENU_TREE[node_key]
    canvas = Image.new("L", (PAGE_WIDTH, PAGE_HEIGHT), 255)
    draw = ImageDraw.Draw(canvas)
    font = load_font(11)
    title_font = load_font(13, bold=True)

    draw.text((4, 2), node["title"], font=title_font, fill=0)
    y = 22
    cfg = get_config()
    for i, item in enumerate(node["items"][:SETTINGS_MENU_VISIBLE_ROWS]):
        prefix = "> " if i == state["selected_idx"] else "  "
        label = item["label"]
        if item["type"] == "toggle":
            label += f" [{'ON' if cfg.get(item['key']) else 'OFF'}]"
        draw.text((4, y), prefix + label, font=font, fill=0)
        y += 14

    bw = canvas.convert("1")
    return pack_bitmap(bw)


def apply_settings_menu_action(event):
    state = settings_menu_state
    node = SETTINGS_MENU_TREE[state["path"][-1]]
    items = node["items"]

    if event == "up":
        state["selected_idx"] = max(0, state["selected_idx"] - 1)
    elif event == "down":
        state["selected_idx"] = min(len(items) - 1, state["selected_idx"] + 1)
    elif event == "select":
        item = items[state["selected_idx"]]
        if item["type"] == "submenu":
            state["path"].append(item["target"])
            state["selected_idx"] = 0
        elif item["type"] == "toggle":
            update_config(lambda cfg: cfg.__setitem__(item["key"], not cfg.get(item["key"], False)))
        elif item["type"] == "set_value":
            update_config(lambda cfg: cfg.__setitem__(item["key"], item["value"]))
        elif item["type"] == "adjust_value":
            update_config(lambda cfg: cfg.__setitem__(item["key"], cfg.get(item["key"], 0) + item["delta"]))
    elif event == "back":
        if len(state["path"]) > 1:
            state["path"].pop()
            state["selected_idx"] = 0


# ============================================================
# mDNS advertisement
# ============================================================
def advertise_mdns():
    zc = Zeroconf()
    hostname = socket.gethostname()
    local_ip = socket.gethostbyname(hostname)
    info = ServiceInfo(
        "_http._tcp.local.",
        f"{MDNS_SERVICE_NAME}._http._tcp.local.",
        addresses=[socket.inet_aton(local_ip)],
        port=FLASK_PORT,
        server=f"{MDNS_SERVICE_NAME}.local.",
    )
    zc.register_service(info)
    return zc


# ============================================================
# Flask routes — mirrors exactly what main.cpp calls
# ============================================================
@app.route("/books", methods=["GET"])
def list_books():
    if not os.path.isdir(BOOKS_DIR):
        return jsonify([])
    result = []
    for fname in sorted(os.listdir(BOOKS_DIR), key=str.lower):
        if not fname.endswith(".epub"):
            continue
        book_id = fname[:-len(".epub")]
        title, author = get_book_title_author(os.path.join(BOOKS_DIR, fname))
        result.append({"id": book_id, "title": title, "author": author})
    return jsonify(result)


@app.route("/last_read", methods=["GET"])
def last_read():
    cfg = get_config()
    lr = cfg.get("last_read")
    if not lr:
        return jsonify({"error": "no last read book"}), 404
    return jsonify(lr)


@app.route("/books/<book_id>/page/<int:page_num>", methods=["GET"])
def get_page(book_id, page_num):
    cfg = get_config()
    bitmap = render_book_page(book_id, page_num, cfg)
    if bitmap is None:
        return jsonify({"error": "page or book not found"}), 404
    update_config(lambda c: c.__setitem__("last_read", {"book_id": book_id, "page": page_num}))
    return Response(bitmap, mimetype="application/octet-stream")


@app.route("/books/<book_id>/page/<int:page_num>/next", methods=["GET"])
def get_next_page(book_id, page_num):
    return get_page(book_id, page_num + 1)


@app.route("/books/<book_id>/page/<int:page_num>/prev", methods=["GET"])
def get_prev_page(book_id, page_num):
    return get_page(book_id, max(0, page_num - 1))


@app.route("/books/<book_id>/bookmark", methods=["POST"])
def save_bookmark(book_id):
    data = request.get_json(force=True, silent=True) or {}
    update_config(lambda c: c["bookmarks"].__setitem__(book_id, data))
    return jsonify({"ok": True})


@app.route("/menu/settings", methods=["GET"])
def get_settings_menu():
    settings_menu_state["path"] = ["root"]
    settings_menu_state["selected_idx"] = 0
    return Response(render_settings_menu(), mimetype="application/octet-stream")


@app.route("/menu/settings/nav", methods=["POST"])
def settings_menu_nav():
    data = request.get_json(force=True, silent=True) or {}
    event = data.get("event")
    if event in ("up", "down", "select", "back"):
        apply_settings_menu_action(event)
    return Response(render_settings_menu(), mimetype="application/octet-stream")


@app.route("/settings/<key>", methods=["POST"])
def set_setting(key):
    data = request.get_json(force=True, silent=True) or {}
    value = data.get("value")
    update_config(lambda c: c.__setitem__(key, value))
    return jsonify({"ok": True})


@app.route("/settings/dither_threshold_delta", methods=["POST"])
def adjust_dither_threshold():
    data = request.get_json(force=True, silent=True) or {}
    step = data.get("value", 0) * DITHER_THRESHOLD_STEP
    update_config(lambda c: c.__setitem__("dither_threshold_offset", c.get("dither_threshold_offset", 0) + step))
    return jsonify({"ok": True})


@app.route("/settings/button_map", methods=["GET"])
def get_button_map():
    cfg = get_config()
    return jsonify(cfg["button_map"])

# Main
def main():
    os.makedirs(BOOKS_DIR, exist_ok=True)    
    os.makedirs(BITMAP_CACHE_DIR, exist_ok=True) 
    if not os.path.exists(CONFIG_PATH):
        save_config(DEFAULT_CONFIG)
    zc = advertise_mdns()
    try:
        app.run(host=FLASK_HOST, port=FLASK_PORT, threaded=True)
    finally:
        zc.close()

if __name__ == "__main__":
    main()
```

### `Makefile`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `README.md`

- 7,282 bytes; 298 lines; SHA-256 `fe004b101a62738066b16e1081f0f33bd48cb310c6395f8d445e3b01f2646726`.

````md
# PieZo

A Flask-based ebook server designed for ESP32 e-ink displays (296x128 pixel resolution). PieZo renders EPUB files into 1-bit bitmaps that can be displayed on small e-paper screens, with support for customizable fonts, margins, brightness, and an on-device settings menu.

## Why PieZo?

PieZo was created to enable reading EPUB ebooks on low-power ESP32-based e-ink displays. It provides:

- **EPUB Rendering**: Parses and renders EPUB files with support for headings, paragraphs, and images
- **Optimized for Small Displays**: Specifically designed for 296x128 pixel e-paper screens
- **Customizable Reading Experience**: Adjustable font sizes, margins, and brightness
- **Efficient Caching**: Bitmap caching to reduce render time and CPU usage
- **mDNS Discovery**: Automatic network discovery via Zeroconf (advertised as `ebookserver.local`)
- **RESTful API**: Simple HTTP endpoints for book navigation and settings management
- **Settings Menu**: On-device menu system for adjusting display settings

## Dependencies

### Python Packages

- `ebooklib>=0.20` - EPUB file parsing
- `beautifulsoup4>=4.12.0` - HTML content extraction
- `Pillow>=12.0.0` - Image processing and rendering
- `Flask>=3.0.0` - Web server framework
- `zeroconf>=0.130.0` - mDNS service discovery

### System Requirements

- Python 3.8 or higher
- DejaVu fonts (typically installed at `/usr/share/fonts/truetype/dejavu/`)
- Linux-based system (tested on Raspberry Pi OS)
- Port 80 access (requires sudo for binding to privileged ports)

## Installation

1. **Clone or download the repository**

2. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Ensure fonts are available**:
   ```bash
   sudo apt-get install fonts-dejavu-core
   ```

4. **Create necessary directories** (will be created automatically on first run):
   - `books/` - Drop your EPUB files here
   - `bitmap_cache/` - Stores rendered page bitmaps

## Usage

### Starting the Server

Run the server with sudo (required for port 80):

```bash
sudo python3 main.py
```

The server will:
- Start on `http://0.0.0.0:80`
- Advertise itself via mDNS as `ebookserver.local`
- Create necessary directories if they don't exist
- Load or create `config.json` with default settings

### Adding Books

Simply drop `.epub` files into the `books/` directory. The server will automatically detect and list them.

### API Endpoints

#### List All Books
```bash
GET /books
```
Returns a JSON array of available books with `id`, `title`, and `author`.

#### Get a Specific Page
```bash
GET /books/<book_id>/page/<page_num>
```
Returns the rendered bitmap as binary data (4736 bytes for 296x128 display).

Example:
```bash
curl http://ebookserver.local/books/MyBook/page/0 --output page0.bin
```

#### Navigate Pages
```bash
GET /books/<book_id>/page/<page_num>/next
GET /books/<book_id>/page/<page_num>/prev
```
Convenience endpoints for page navigation.

#### Get Last Read Book
```bash
GET /last_read
```
Returns the last read book and page number.

#### Save Bookmark
```bash
POST /books/<book_id>/bookmark
Content-Type: application/json

{
  "block_index": 42,
  "char_offset": 15,
  "page_number": 10
}
```

#### Settings Menu
```bash
GET /menu/settings
POST /menu/settings/nav
```
Renders the settings menu bitmap and handles navigation events.

#### Update Settings
```bash
POST /settings/<key>
Content-Type: application/json

{
  "value": <new_value>
}
```

#### Get Button Mapping
```bash
GET /settings/button_map
```
Returns the GPIO button configuration.

## Configuration

The server uses `config.json` for persistent settings. Default configuration:

```json
{
  "body_font_size": 12,
  "header_font_size": 16,
  "margin_px": 4,
  "dither_threshold_offset": 0,
  "default_bold": false,
  "button_map": {
    "up": "GPIO13",
    "down": "GPIO12",
    "left": "GPIO14",
    "right": "GPIO27",
    "center": "GPIO26",
    "enc1_push": "GPIO25",
    "enc2_push": "GPIO22"
  },
  "bookmarks": {},
  "last_read": null
}
```

### Settings Menu Options

- **Font Size**: Small (10pt), Medium (12pt), Large (14pt)
- **Brightness**: Darker/Lighter adjustments with reset option
- **Margins**: Tight (2px), Normal (4px), Wide (8px)
- **Default Bold**: Toggle bold text by default

## Examples

### Example 1: Basic Usage

1. Start the server:
   ```bash
   sudo python3 main.py
   ```

2. Add an EPUB file:
   ```bash
   cp "My Book.epub" books/
   ```

3. Fetch the first page:
   ```bash
   curl http://localhost/books/My_Book/page/0 --output page0.bin
   ```

### Example 2: Using with ESP32

```python
# ESP32 Arduino example
#include <HTTPClient.h>

HTTPClient http;
http.begin("http://ebookserver.local/books/My_Book/page/0");
int httpCode = http.GET();

if (httpCode == 200) {
    int len = http.getSize();
    uint8_t* buffer = new uint8_t[len];
    WiFiClient* stream = http.getStreamPtr();
    stream->readBytes(buffer, len);
    
    // Send buffer to e-ink display
    display.display(buffer);
}
http.end();
```

### Example 3: Navigating Pages

```bash
# Get current page
curl http://ebookserver.local/books/My_Book/page/5 --output current.bin

# Go to next page
curl http://ebookserver.local/books/My_Book/page/5/next --output next.bin

# Go to previous page
curl http://ebookserver.local/books/My_Book/page/5/prev --output prev.bin
```

### Example 4: Adjusting Settings via API

```bash
# Increase font size
curl -X POST http://ebookserver.local/settings/body_font_size \
  -H "Content-Type: application/json" \
  -d '{"value": 14}'

# Adjust brightness (dither threshold)
curl -X POST http://ebookserver.local/settings/dither_threshold_delta \
  -H "Content-Type: application/json" \
  -d '{"value": 1}'
```

## Display Specifications

- **Resolution**: 296 x 128 pixels
- **Bitmap Size**: 4736 bytes (296 × 128 ÷ 8)
- **Color Mode**: 1-bit (black/white)
- **Dithering**: Floyd-Steinberg (via PIL)
- **Default Font**: DejaVu Sans (with bold/italic variants)

## Project Structure

```
PieZo/
├── main.py              # Main Flask server and rendering logic
├── config.json          # User settings (auto-generated)
├── requirements.txt     # Python dependencies
├── books/               # Directory for EPUB files
├── bitmap_cache/        # Cached rendered pages
└── README.md           # This file
```

## License

GPL-3.0-only - See LICENSE file for details.

## Troubleshooting

### Port 80 Permission Denied
The server requires port 80, which is a privileged port. Run with sudo:
```bash
sudo python3 main.py
```

### Fonts Not Found
If you see font loading errors, install DejaVu fonts:
```bash
sudo apt-get install fonts-dejavu-core
```

### Books Not Appearing
Ensure EPUB files are placed in the `books/` directory and have the `.epub` extension.

### Cache Issues
If rendering seems incorrect after changing settings, clear the bitmap cache:
```bash
rm -rf bitmap_cache/*
```

## Hardware Compatibility

Designed for ESP32-based e-ink displays with:
- Waveshare 2.9" e-Paper (296x128)
- GxEPD library compatible displays
- Custom button mapping via GPIO

## Contributing

Contributions are welcome! Please ensure:
- Code follows existing style
- Changes are tested with actual EPUB files
- Display rendering is verified on target hardware
````

### `requirements.txt`

- 84 bytes; 5 lines; SHA-256 `0dfff0463c8107e7064d409736323f2cb643f59a49bc487b86d7317e9a1543ad`.

```text
ebooklib>=0.20
beautifulsoup4>=4.12.0
Pillow>=12.0.0
Flask>=3.0.0
zeroconf>=0.130.0
```
