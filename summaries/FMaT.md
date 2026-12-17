# FMaT — Project context archive

> Generated 2026-12-18 from `Projects/FMaT`. Complete included text files are embedded below.

## Project metadata

- Name: `FMaT`
- Greek sin: delta
- Era: I — The Primordial Sins
- Sin: Delta
- Subtitle: A keyboard-driven Python workbench for finding, correcting, tagging, and renaming MP3 files.
- Description: FMaT reads current title and artist tags, builds a search query from tags or the filename, and searches iTunes and MusicBrainz. You can compare results, edit metadata, choose version identifiers, and preview the output filename before applying the changes. The app writes ID3 title and artist fields, then renames the MP3 while avoiding an existing destination name.
- GitHub repository: https://github.com/IhitplayzYT/FMaT
- Technology stack: Python, Textual, Mutagen, iTunes Search API, MusicBrainz, ID3
- Source directory: `Projects/FMaT/`
- Included readable files: 8 (66,675 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
FMaT/
  .gitignore
  config.toml
  docker-compose.yml
  LICENSE
  Makefile
  mp3tagger.py
  README.md
  requirements.txt
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 61,940 bytes across files.

## Dependency and build files

- `Makefile`
- `requirements.txt`

## README documentation and usage

### `README.md`

# FMaT — MP3 Tagger

FMaT is a terminal app for reviewing and organizing MP3 files. It helps you find the correct song and artist metadata, add optional version identifiers, write ID3 tags, and rename each file to match its metadata.

## Summary

For each MP3, FMaT reads any existing title and artist tags and makes a search query from the tags or filename. It searches Apple iTunes and MusicBrainz, displays matching recordings, and lets you edit the title, artist, and identifiers before applying changes. Cover art may be shown beside search results when the optional image dependencies are installed.

FMaT is a local, interactive utility: you review each proposed change before applying it. Search results require an internet connection; editing tags and renaming files operate on the selected local files.

## Why use it?

MP3 collections often have inconsistent filenames and incomplete or incorrect ID3 metadata. FMaT brings lookup, manual correction, tag writing, and consistent naming into one keyboard-driven workflow, including for batches of files.

## Features

- Search iTunes and MusicBrainz for song, artist, and album matches.
- Edit the ID3 title and artist fields before saving.
- Select common identifiers such as `Live`, `Remix`, `Acoustic`, and `Instrumental`, or add your own.
- Preview the resulting filename as you edit.
- Process one MP3 or a directory, with an option to include subdirectories.
- Skip files and return to them later in the same session.
- Avoid overwriting an existing file by adding a numeric suffix when needed.
- Optionally display cover art for search results.

## Requirements

- Python 3.10 or newer
- A terminal that supports Textual's interface
- Internet access for music searches and artwork

## Installation

Clone or download this repository, then install its Python dependencies:

```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
python -m pip install -r requirements.txt
```

The requirements include Pillow and `textual-image` for cover art. If those optional image packages are unavailable, tagging and search still work without the artwork preview.

## Usage

Run FMaT on the current directory:

```bash
python mp3tagger.py
```

Pass a directory or a single MP3 file:

```bash
python mp3tagger.py ~/Music/Unsorted
python mp3tagger.py ~/Music/track.mp3
```

Include MP3s in all subdirectories:

```bash
python mp3tagger.py ~/Music/Unsorted --recursive
```

The short form `-r` is also supported. FMaT gathers matching `.mp3` files and opens the review screen. Select a search result to fill in its title and artist, or type values manually. Choose identifiers, check the filename preview, then apply or skip the file.

### Keyboard controls

| Key | Action |
| --- | --- |
| `Ctrl+S` or `F2` | Write tags, rename the file, and move to the next unfinished file |
| `Ctrl+N`, `Ctrl+M`, or `F3` | Skip the current file |
| `Enter` in the search field | Search both providers |
| `F5` | Repeat the current search |
| `Ctrl+F` or `F4` | Focus the search field |
| `Tab` / `Shift+Tab` | Move between panes |
| `Esc` | Switch to pane navigation; use arrow keys or `h`/`j`/`k`/`l`, then `Enter` to focus a pane |
| `Ctrl+C` twice | Show the quit prompt, then quit on a second press |
| `Ctrl+Q` | Quit |
| `Space` in identifiers | Toggle an identifier |

## Filename format

FMaT creates filenames from the title, artist, and selected identifiers:

```text
SongTitle-ArtistName-Remix_Live.mp3
```

Spaces and punctuation in these parts are normalized for the filename. Multiple artist names are joined with `+`, and multiple identifiers are joined with `_`. Empty parts are omitted. If that filename already exists, FMaT adds a number, for example `SongTitle-ArtistName(1).mp3`.

## Pros and considerations

### Pros

- Combines metadata lookup, editing, and renaming in one workflow.
- Supports both automatic suggestions and manual entry.
- Keeps a live filename preview and avoids clobbering a same-named file.
- Handles batches and recursive directory scans.
- Uses freely accessible iTunes and MusicBrainz search endpoints.

### Cons

- Search quality depends on the filename or existing tags and on provider catalog matches; results should be reviewed.
- Searches and artwork previews need network access, and providers may be slow or unavailable.
- Applying changes writes metadata and renames the original file in place; make a backup if you need an easy rollback.
- The tool currently supports MP3 files only.
- This is a terminal UI, not a graphical desktop application.

## Dependencies

The Python package requirements are listed in [`requirements.txt`](requirements.txt): Textual for the interface, Mutagen for ID3 metadata, and optional image packages for artwork rendering.

## License

This project is licensed under the GNU General Public License version 3. See [`LICENSE`](LICENSE) for the complete license text.

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `mp3tagger.py`
- 92: `class Hit:`
- 100: `def spaced(s: str) -> str:`
- 103: `def clean_guess(stem: str) -> str:`
- 109: `def detect_idents(stem: str) -> list[str]:`
- 114: `def pascal(s: str) -> str:`
- 118: `def build_stem(song: str, artist: str, idents: list[str]) -> str:`
- 123: `def _get_json(url: str) -> dict:`
- 129: `def search_itunes(q: str) -> list[Hit]:`
- 136: `def search_musicbrainz(q: str) -> list[Hit]:`
- 147: `def download_art(urls: tuple):`
- 161: `def read_tags(path: Path) -> tuple[str, str]:`
- 169: `def write_tags(path: Path, song: str, artist: str) -> None:`
- 179: `def unique_path(target: Path, current: Path) -> Path:`
- 188: `def analyse(path: Path) -> tuple[str, str, str, str, str]:`
- 215: `class Pane(Vertical, can_focus=True):`
- 217: `def __init__(self, *children, title: str = "", **kw):`
- 221: `def inner(self):`
- 225: `def action_enter_pane(self) -> None:`
- 229: `def action_go(self, direction: str) -> None:`
- 234: `class Mp3Tagger(App):`
- 277: `def __init__(self, files: list[Path]):`
- 296: `def compose(self) -> ComposeResult:`
- 329: `def on_mount(self) -> None:`
- 336: `def on_unmount(self) -> None:`
- 341: `def post(self, fn, *args) -> None:`
- 348: `def pane_of(self, widget) -> Pane | None:`
- 354: `def action_nav_mode(self) -> None:`
- 359: `def action_cycle(self, step: int) -> None:`
- 367: `def action_focus_query(self) -> None: self.query_one("#query", Input).focus()`
- 369: `def refresh_file_list(self) -> None:`
- 376: `def _pick_file(self, event: OptionList.OptionSelected) -> None: self.load_file(event.option_index)`
- 379: `def load_file(self, i: int) -> None:`
- 402: `def _mb_job(self, q: str) -> list[Hit]:`
- 410: `def _itunes_job(self, q: str) -> list[Hit]:`
- 415: `def fetch(self, q: str, force: bool = False) -> dict[str, Future]:`
- 425: `def prefetch(self) -> None:`
- 434: `def start_search(self, q: str, force: bool = False) -> None:`
- 448: `def render_results(self, q: str, token: int) -> None:`
- 476: `def _query_submitted(self, event: Input.Submitted) -> None:`
- 481: `def _use_hit(self, event: DataTable.RowSelected) -> None:`
- 488: `def art_future(self, hit: Hit) -> Future | None:`
- 499: `def prefetch_art(self, hits: list[Hit]) -> None:`
- 502: `def set_art(self, img, note: str) -> None:`
- 506: `def show_art(self) -> None:`
- 525: `def apply_art(self, key: str, hit: Hit, fut: Future) -> None:`
- 531: `def _row_highlighted(self) -> None: self.show_art()`
- 534: `def _song_enter(self) -> None: self.query_one("#artist", Input).focus()`
- 537: `def _artist_enter(self) -> None: self.query_one("#idents", SelectionList).focus()`
- 540: `def _custom_enter(self) -> None: self.action_apply()`
- 542: `def current_idents(self) -> list[str]:`
- 547: `def update_preview(self) -> None:`
- 559: `def _changed(self) -> None: self.update_preview()`
- 562: `def _sel_changed(self) -> None: self.update_preview()`
- 564: `def set_status(self, msg: str) -> None: self.query_one("#status", Static).update(Text(msg))`
- 566: `def action_research(self) -> None: self.start_search(self.query_one("#query", Input).value, force=True)`
- 568: `def action_skip(self) -> None: self.advance()`
- 570: `def action_quit_prompt(self) -> None:`
- 577: `def action_apply(self) -> None:`
- 597: `def advance(self) -> None:`
- 610: `def _btn_apply(self) -> None: self.action_apply()`
- 613: `def _btn_skip(self) -> None: self.action_skip()`
- 616: `def collect(target: Path, recursive: bool) -> list[Path]:`
- 621: `def main() -> None:`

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

- 142 bytes; 9 lines; SHA-256 `fcabd2d7c6c5cc78e267a18ebbca7954313f31fa6e9b1bd583fbd3a8929ebf3e`.

```toml
[package]
name = "FMaT"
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

- 35,020 bytes; 674 lines; SHA-256 `5fdcaee235634ac32f9f9aaa933e3b0497490f0648dac4c28a61e9370bc67464`.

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

FMaT :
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

    FMaT Copyright (C) 2026 Ihit R Acharya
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

### `mp3tagger.py`

- 26,510 bytes; 632 lines; SHA-256 `963ff2499468b050fffcfd6f16b5931d68cecc1b074659a85d9d3c37aecc942c`.

```python
"""
mp3tagger - quick TUI for renaming MP3s to SongName-Artist-Identifiers.mp3
and auto writing proper ID3 title/artist tags

Install:   pip install textual mutagen textual-image pillow
Run:       python mp3tagger.py [folder_or_file] [-r]
    -r: recursively iterate over a directory

Navigation
  esc: Leave the current pane
    arrows/hjkl: to move between panes
    enter: enter the selected pane
  tab/shift+tab: next / previous pane
  ctrl+s: apply (tags and rename) and go to the next file
  ctrl+n: skip file
  f5: research for query
  ctrl+f: search box
  ctrl+q: Quit
"""

from __future__ import annotations
import argparse
import io
import json
import re
import sys
import threading
import time
import urllib.parse
import urllib.request
from concurrent.futures import Future, ThreadPoolExecutor
from pathlib import Path
from dataclasses import dataclass
from mutagen.easyid3 import EasyID3
from mutagen.id3 import ID3NoHeaderError
from mutagen.mp3 import EasyMP3
from rich.text import Text
try:                             
    from PIL import Image as PILImage
    from textual_image.widget import Image as TermImage 
    HAVE_ART = True
except Exception:       
    PILImage = TermImage = None
    HAVE_ART = False
from textual import on
from textual.app import App, ComposeResult
from textual.binding import Binding
from textual.containers import Horizontal, Vertical
from textual.widgets import (Button, DataTable, Footer, Header, Input, OptionList, SelectionList, Static)
from textual.widgets.option_list import Option
from textual.widgets.selection_list import Selection

SEP = "-"            # between SONG / ARTIST / IDENTIFIERS
ARTIST_JOIN = "+"    # between several artists in the filename
IDENT_JOIN = "_"     # between several identifiers in the filename
PREFETCH = 5         # how many upcoming files to search in the background
USER_AGENT = "mp3tagger/1.1 (personal tagging tool)"
HTTP_TIMEOUT = 8
ART_PREFETCH = 10    # cover images fetched in the background per result list
ART_SIZE = 300      
MB_MIN_GAP = 1.1     # MusicBrainz allow only 1 req/s

IDENTIFIERS = [
    "slowed", "sped up", "reverb", "acoustic", "live", "remix", "instrumental",
    "lofi", "cover", "remastered", "8D", "bass boosted", "nightcore", "mashup",
    "unplugged", "extended", "radio edit", "demo",
]

# words in the og fname that auto selects the identifiers
IDENT_HINTS = {
    "slowed": "slowed", "sped": "sped up", "speed up": "sped up", "reverb": "reverb",
    "acoustic": "acoustic", "live": "live", "remix": "remix",
    "instrumental": "instrumental", "lofi": "lofi", "lo fi": "lofi", "cover": "cover",
    "remaster": "remastered", "remastered": "remastered", "8d": "8D",
    "bass boost": "bass boosted", "bass boosted": "bass boosted",
    "nightcore": "nightcore", "mashup": "mashup", "unplugged": "unplugged",
}

# Consider as artists is unknown
JUNK_ARTISTS = {"", "misc", "unknown", "unknown artist", "various", "various artists","<unknown>", "artist", "n/a", "none","na"}

# Regex to clean the fname and artists and song name
ILLEGAL = re.compile(r'[<>:"/\\|?*\x00-\x1f]')
JUNK = re.compile(
    r"\(.*?\)|\[.*?\]|official|lyrics?|lyrical|video|audio|full song|\bhd\b|\bhq\b|4k|"
    r"320\s*kbps|128\s*kbps|\.com|www\.\S+|\bft\.?|\bfeat\.?",
    re.IGNORECASE,
)


@dataclass
class Hit:
    song: str
    artist: str
    album: str
    source: str
    art: tuple = ()  

# Converts camel cased to space seperated for auto queries being formed better
def spaced(s: str) -> str:
    return re.sub(r"[_]+", " ",re.sub(r"(?<=[a-z])(?=[A-Z])", " ", s))

def clean_guess(stem: str) -> str:
    s = re.sub(r"^\s*\d{1,3}\s*[-._)]\s*", "", stem)          # leading track number
    s = JUNK.sub(" ", spaced(s))
    return re.sub(r"\s+", " ", s).strip(" -")

# Returns a list of idents the fname contains
def detect_idents(stem: str) -> list[str]:
    low = re.sub(r"[-_.]+", " ", spaced(stem)).lower()
    return sorted({v for k, v in IDENT_HINTS.items() if re.search(rf"\b{re.escape(k)}\b", low)})

# Convert to a non space co0ntaingin fname
def pascal(s: str) -> str:
    s = re.sub(r"[-_]+", " ",ILLEGAL.sub("", s))
    return "".join(w[:1].upper() + w[1:] for w in s.split()).strip(".")

def build_stem(song: str, artist: str, idents: list[str]) -> str:
    names = [n for n in re.split(r"\s*(?:,|&|;|\+|\bfeat\.?|\bft\.?)\s*", artist, flags=re.IGNORECASE) if n.strip()]
    return SEP.join(p for p in  [pascal(song),ARTIST_JOIN.join(filter(None, (pascal(n) for n in names))),IDENT_JOIN.join(filter(None, (pascal(i) for i in idents)))] if p)


def _get_json(url: str) -> dict:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=HTTP_TIMEOUT) as r:
        return json.loads(r.read().decode("utf-8"))


def search_itunes(q: str) -> list[Hit]:
    url = "https://itunes.apple.com/search?" + urllib.parse.urlencode({"term": q, "entity": "song", "limit": 8})
    return [
        Hit(r.get("trackName", ""), r.get("artistName", ""),r.get("collectionName", ""), "iTunes",(r["artworkUrl100"].replace("100x100bb", "600x600bb"),)if r.get("artworkUrl100") else ())
        for r in _get_json(url).get("results", []) if r.get("trackName")
    ]

def search_musicbrainz(q: str) -> list[Hit]:
    url = "https://musicbrainz.org/ws/2/recording?" + urllib.parse.urlencode({"query": q, "fmt": "json", "limit": 8})
    hits = []
    for rec in _get_json(url).get("recordings", []):
        artist = "".join(c.get("name", "") + c.get("joinphrase", "") for c in rec.get("artist-credit", [])).strip()
        rels = rec.get("releases") or [{}]
        art = tuple(f"https://coverartarchive.org/release/{r['id']}/front-250" for r in rels[:3] if r.get("id"))
        hits.append(Hit(rec.get("title", ""), artist, rels[0].get("title", ""),"MusicBrainz", art))
    return hits


def download_art(urls: tuple):
    if not HAVE_ART: return None
    for url in urls:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=HTTP_TIMEOUT) as r: data = r.read()
            img = PILImage.open(io.BytesIO(data))
            img.thumbnail((ART_SIZE, ART_SIZE))
            return img.convert("RGB")
        except Exception:
            continue
    return None

# Read id3 tags
def read_tags(path: Path) -> tuple[str, str]:
    try:
        t = EasyMP3(path).tags
        if t: return (t.get("title", [""])[0], t.get("artist", [""])[0])
    except Exception: pass
    return "", ""

# Write id3 tags
def write_tags(path: Path, song: str, artist: str) -> None:
    try:
        tags = EasyID3(path)
    except ID3NoHeaderError:
        tags = EasyID3()
    tags["title"] = song
    tags["artist"] = artist
    tags.save(path, v2_version=3)

# Generate a unique fname fi duplicates
def unique_path(target: Path, current: Path) -> Path:
    if target == current or not target.exists(): return target
    n = 1
    while True:
        cand = target.with_name(f"{target.stem}({n}){target.suffix}")
        if cand == current or not cand.exists(): return cand
        n += 1


def analyse(path: Path) -> tuple[str, str, str, str, str]:
    """-> (tag_song, tag_artist, query, song_prefill, artist_prefill)"""
    tag_song, tag_artist = read_tags(path)
    guess = clean_guess(path.stem)
    real_artist = "" if tag_artist.strip().lower() in JUNK_ARTISTS else tag_artist.strip()
    if real_artist and tag_song.strip():
        query = f"{real_artist} {clean_guess(tag_song)}".strip()
        return tag_song, tag_artist, query, tag_song.strip(), real_artist
    song, artist = guess, ""
    if " - " in guess:artist, song = (x.strip() for x in guess.split(" - ", 1))
    return tag_song, tag_artist, guess.replace(" - ", " "), song, artist


# --------------------------------------------------------------- navigation --
ORDER = ["files", "query", "results", "song", "artist", "idents", "custom", "buttons"]
NAV = {
    "files":   {"right": "query"},
    "query":   {"left": "files", "down": "results"},
    "results": {"left": "files", "up": "query", "down": "song"},
    "song":    {"left": "files", "up": "results", "right": "artist", "down": "idents"},
    "artist":  {"left": "song", "up": "results", "down": "custom"},
    "idents":  {"left": "files", "up": "song", "right": "custom"},
    "custom":  {"left": "idents", "up": "artist", "down": "buttons"},
    "buttons": {"left": "idents", "up": "custom"},
}
FOCUSABLE = "Input, DataTable, OptionList, SelectionList, Button"

class Pane(Vertical, can_focus=True):
    BINDINGS = [Binding("enter,space", "enter_pane", "Enter pane"),Binding("up,k", "go('up')", "Up", show=False),Binding("down,j", "go('down')", "Down", show=False),Binding("left,h", "go('left')", "Left", show=False),Binding("right,l", "go('right')", "Right", show=False)]
    def __init__(self, *children, title: str = "", **kw):
        super().__init__(*children, **kw)
        self.border_title = title

    def inner(self):
        for w in self.query(FOCUSABLE): return w
        return None

    def action_enter_pane(self) -> None:
        w = self.inner()
        if w: w.focus()

    def action_go(self, direction: str) -> None:
        target = NAV.get((self.id or "")[2:], {}).get(direction)
        if target: self.app.query_one(f"#p-{target}", Pane).focus()


class Mp3Tagger(App):
    TITLE = "mp3tagger"
    CSS = """
    #body { height: 1fr; }
    Pane { border: round $primary 50%; height: auto; }
    Pane:focus-within { border: round $accent; }
    Pane:focus { border: heavy $warning; }
    Pane Input { border: none; height: 1; padding: 0 1; background: transparent; }
    Pane Input:focus { background: $boost; }
    Pane DataTable, Pane OptionList, Pane SelectionList {
        border: none; background: transparent; }
    Pane Button { border: none; height: 1; min-width: 18; margin-right: 1; }
    #p-files { width: 40; height: 1fr; }
    #files { height: 1fr; }
    #main { width: 1fr; padding: 0 1; }
    #current { height: auto; margin-bottom: 1; }
    #p-results { height: 14; }
    #res-row { height: 1fr; }
    #results { width: 1fr; height: 1fr; }
    #art-box { width: 26; height: 1fr; padding-left: 1; }
    #art { width: 1fr; height: 1fr; }
    #art-note { height: 1; color: $text-muted; }
    #names { height: auto; }
    #names Pane { width: 1fr; }
    #lower { height: 1fr; }
    #p-idents { width: 30; height: 1fr; }
    #idents { height: 1fr; }
    #side { width: 1fr; padding-left: 1; }
    #preview { height: auto; margin: 1 0; padding: 1; border: round $success; }
    #status { height: auto; color: $text-muted; }
    #buttons { height: 1; }
    """
    BINDINGS = [
        Binding("escape", "nav_mode", "Navigate panes", priority=True),
        Binding("tab", "cycle(1)", "Next pane", priority=True, show=False),
        Binding("shift+tab", "cycle(-1)", "Prev pane", priority=True, show=False),
        Binding("ctrl+s,f2", "apply", "Apply & next", priority=True),
        Binding("ctrl+n,ctrl+m,f3", "skip", "Skip", priority=True),
        Binding("ctrl+c", "quit_prompt", "Quit", priority=True),
        Binding("ctrl+f,f4", "focus_query", "Search box", priority=True),
        Binding("f5", "research", "Re-search", priority=True),
    ]

    def __init__(self, files: list[Path]):
        super().__init__()
        self.files = files
        self.done: set[Path] = set()
        self.index = 0
        self.hits: list[Hit] = []
        self.token = 0
        self.cache: dict[str, dict[str, Future]] = {}
        self.pool = ThreadPoolExecutor(max_workers=4)
        self.mb_pool = ThreadPoolExecutor(max_workers=1)   # serialises MusicBrainz
        self.art_pool = ThreadPoolExecutor(max_workers=4)  # cover images
        self.art_cache: dict[str, Future] = {}
        self._art_lock = threading.Lock()
        self._art_key: str | None = None
        self._mb_last = 0.0
        self._main_thread = threading.get_ident()
        self._quit_requested = False

    # ---- layout
    def compose(self) -> ComposeResult:
        yield Header()
        with Horizontal(id="body"):
            yield Pane(OptionList(id="files"), title="Files", id="p-files")
            with Vertical(id="main"):
                yield Static(id="current")
                yield Pane(Input(placeholder="search query (Enter to search)", id="query"),
                           title="Search", id="p-query")
                yield Pane(Horizontal(
                    DataTable(id="results", cursor_type="row", zebra_stripes=True),
                    Vertical(*([TermImage(id="art")] if HAVE_ART else []),
                             Static(id="art-note"), id="art-box"),
                    id="res-row"), title="Results", id="p-results")
                with Horizontal(id="names"):
                    yield Pane(Input(placeholder="Song name", id="song"),
                               title="Song (ID3 title)", id="p-song")
                    yield Pane(Input(placeholder="Artist(s)", id="artist"),
                               title="Artist (ID3)", id="p-artist")
                with Horizontal(id="lower"):
                    yield Pane(SelectionList[str](*[Selection(i, i) for i in IDENTIFIERS],
                                                  id="idents"),
                               title="Identifiers (Space)", id="p-idents")
                    with Vertical(id="side"):
                        yield Pane(Input(placeholder="extra, comma separated", id="custom"),
                                   title="Extra identifiers", id="p-custom")
                        yield Static(id="preview")
                        yield Pane(Horizontal(
                            Button("Apply (Ctrl+S)", variant="success", id="apply"),
                            Button("Skip (Ctrl+N / Ctrl+M)", id="skip"), id="buttons"),
                            title="Actions", id="p-buttons")
                        yield Static(id="status")
        yield Footer()

    def on_mount(self) -> None:
        self.sub_title = (f"{len(self.files)} files  |  Esc: select panes (arrows/hjkl, Enter to dive in)  |  Tab: next pane")
        table = self.query_one("#results", DataTable)
        table.add_columns("Song", "Artist", "Album", "Source")
        self.refresh_file_list()
        if self.files: self.load_file(0)

    def on_unmount(self) -> None:
        self.pool.shutdown(wait=False, cancel_futures=True)
        self.mb_pool.shutdown(wait=False, cancel_futures=True)
        self.art_pool.shutdown(wait=False, cancel_futures=True)

    def post(self, fn, *args) -> None:
        """Run fn on UI thread"""
        if threading.get_ident() == self._main_thread: fn(*args)
        else:
            try: self.call_from_thread(fn, *args)
            except Exception: pass

    def pane_of(self, widget) -> Pane | None:
        if widget is None: return None
        for w in widget.ancestors_with_self:
            if isinstance(w, Pane): return w
        return None

    def action_nav_mode(self) -> None:
        pane = self.pane_of(self.focused)
        if pane is None: self.query_one("#p-results", Pane).focus()
        elif self.focused is not pane: pane.focus()

    def action_cycle(self, step: int) -> None:
        panes = [self.query_one(f"#p-{k}", Pane) for k in ORDER]
        cur = self.pane_of(self.focused)
        idx = panes.index(cur) if cur in panes else -1
        nxt = panes[(idx + step) % len(panes)]
        if self.focused is not None and self.focused is not cur: nxt.action_enter_pane()
        else: nxt.focus()

    def action_focus_query(self) -> None: self.query_one("#query", Input).focus()

    def refresh_file_list(self) -> None:
        ol = self.query_one("#files", OptionList)
        ol.clear_options()
        ol.add_options([Option(Text(("✓ " if p in self.done else "  ") + p.name, no_wrap=True, overflow="ellipsis")) for p in self.files])
        if self.files: ol.highlighted = self.index

    @on(OptionList.OptionSelected, "#files")
    def _pick_file(self, event: OptionList.OptionSelected) -> None: self.load_file(event.option_index)

    # ---- loading a file
    def load_file(self, i: int) -> None:
        self.index = i
        path = self.files[i]
        tag_song, tag_artist, query, song, artist = analyse(path)
        cur = Text()
        cur.append(f"{i + 1}/{len(self.files)}  ", style="bold")
        cur.append(path.name, style="bold cyan")
        cur.append(f"\nID3 now: title={tag_song or '-'} | artist={tag_artist or '-'}",style="dim")
        self.query_one("#current", Static).update(cur)
        self.query_one("#song", Input).value = song
        self.query_one("#artist", Input).value = artist
        self.query_one("#custom", Input).value = ""
        sel = self.query_one("#idents", SelectionList)
        sel.deselect_all()
        for ident in detect_idents(path.stem): sel.select(ident)
        self.query_one("#query", Input).value = query
        self.query_one("#files", OptionList).highlighted = i
        self.update_preview()
        self.query_one("#results", DataTable).focus() 
        self.start_search(query)
        self.prefetch()

    # Searching
    def _mb_job(self, q: str) -> list[Hit]:
        wait = MB_MIN_GAP - (time.monotonic() - self._mb_last)
        if wait > 0: time.sleep(wait)
        try: hits = search_musicbrainz(q)
        finally: self._mb_last = time.monotonic()
        self.prefetch_art(hits)
        return hits

    def _itunes_job(self, q: str) -> list[Hit]:
        hits = search_itunes(q)
        self.prefetch_art(hits)
        return hits

    def fetch(self, q: str, force: bool = False) -> dict[str, Future]:
        q = q.strip()
        if force: self.cache.pop(q, None)
        entry = self.cache.setdefault(q, {})
        jobs = {"iTunes": lambda: self.pool.submit(self._itunes_job, q),"MusicBrainz": lambda: self.mb_pool.submit(self._mb_job, q)}
        for name, submit in jobs.items():
            f = entry.get(name)
            if f is None or (f.done() and (f.cancelled() or f.exception())): entry[name] = submit()
        return entry

    def prefetch(self) -> None:
        n, got = len(self.files), 0
        for step in range(1, n):
            p = self.files[(self.index + step) % n]
            if p in self.done: continue
            self.fetch(analyse(p)[2])
            got += 1
            if got >= PREFETCH: break

    def start_search(self, q: str, force: bool = False) -> None:
        self.token += 1
        token, q = self.token, q.strip()
        self.query_one("#results", DataTable).clear()
        self.hits = []
        if not q:
            self.set_status("Type a query and press Enter.")
            return
        entry = self.fetch(q, force)
        for f in entry.values():
            if not f.done():
                f.add_done_callback(lambda _f, q=q, t=token: self.post(self.render_results, q, t))
        self.render_results(q, token)

    def render_results(self, q: str, token: int) -> None:
        if token != self.token: return
        entry = self.cache.get(q, {})
        hits: list[Hit] = []
        errors, pending = [], []
        for name, f in entry.items():
            if not f.done(): pending.append(name)
            elif f.cancelled() or f.exception(): errors.append(name)
            else: hits += f.result()
        seen, uniq = set(), []
        for h in hits:
            k = (h.song.lower(), h.artist.lower(), h.album.lower())
            if k not in seen:
                seen.add(k)
                uniq.append(h)
        self.hits = uniq
        table = self.query_one("#results", DataTable)
        prev = table.cursor_row if table.row_count else 0
        table.clear()
        for n, h in enumerate(uniq): table.add_row(h.song, h.artist, h.album, h.source, key=str(n))
        if uniq: table.move_cursor(row=min(prev, len(uniq) - 1))
        self.show_art()
        msg = f"{len(uniq)} results." if uniq else ("" if pending else "No results - edit the query or type manually.")
        if pending: msg += f" (still waiting for {', '.join(pending)}...)"
        if errors: msg += f" (failed: {', '.join(errors)} - F5 retries)"
        self.set_status(msg.strip())

    @on(Input.Submitted, "#query")
    def _query_submitted(self, event: Input.Submitted) -> None:
        self.start_search(event.value)
        self.query_one("#results", DataTable).focus()

    @on(DataTable.RowSelected, "#results")
    def _use_hit(self, event: DataTable.RowSelected) -> None:
        h = self.hits[int(event.row_key.value)]
        self.query_one("#song", Input).value = h.song
        self.query_one("#artist", Input).value = h.artist
        self.query_one("#idents", SelectionList).focus()

    # Get a future awaiting of song art
    def art_future(self, hit: Hit) -> Future | None:
        if not (HAVE_ART and hit.art): return None
        key = hit.art[0]
        with self._art_lock:
            f = self.art_cache.get(key)
            if f is None:
                try: f = self.art_pool.submit(download_art, hit.art)
                except RuntimeError: return None
                self.art_cache[key] = f
        return f

    def prefetch_art(self, hits: list[Hit]) -> None:
        for h in hits[:ART_PREFETCH]: self.art_future(h)

    def set_art(self, img, note: str) -> None:
        if HAVE_ART: self.query_one("#art", TermImage).image = img
        self.query_one("#art-note", Static).update(Text(note, no_wrap=True,overflow="ellipsis"))

    def show_art(self) -> None:
        if not HAVE_ART:
            self.set_art(None, "pip install textual-image pillow")
            return
        table = self.query_one("#results", DataTable)
        row = table.cursor_row if table.row_count else -1
        if not (0 <= row < len(self.hits)):
            self._art_key = None
            self.set_art(None, "")
            return
        hit = self.hits[row]
        fut = self.art_future(hit)
        self._art_key = hit.art[0] if hit.art else f"none:{row}"
        if fut is None: self.set_art(None, "no artwork")
        elif fut.done(): self.apply_art(self._art_key, hit, fut)
        else: 
            self.set_art(None, "loading artwork...")
            fut.add_done_callback(lambda f, k=self._art_key, h=hit: self.post(self.apply_art, k, h, f))

    def apply_art(self, key: str, hit: Hit, fut: Future) -> None:
        if key != self._art_key: return
        img = None if fut.cancelled() or fut.exception() else fut.result()
        self.set_art(img, (hit.album or hit.source) if img else "no artwork")

    @on(DataTable.RowHighlighted, "#results")
    def _row_highlighted(self) -> None: self.show_art()

    @on(Input.Submitted, "#song")
    def _song_enter(self) -> None: self.query_one("#artist", Input).focus()

    @on(Input.Submitted, "#artist")
    def _artist_enter(self) -> None: self.query_one("#idents", SelectionList).focus()

    @on(Input.Submitted, "#custom")
    def _custom_enter(self) -> None: self.action_apply()

    def current_idents(self) -> list[str]:
        picked = set(self.query_one("#idents", SelectionList).selected)
        extra = [x.strip() for x in self.query_one("#custom", Input).value.split(",") if x.strip()]
        return [i for i in IDENTIFIERS if i in picked] + extra

    def update_preview(self) -> None:
        if not self.files: return
        song = self.query_one("#song", Input).value
        artist = self.query_one("#artist", Input).value
        stem = build_stem(song, artist, self.current_idents())
        t = Text()
        t.append("New file name:\n", style="dim")
        t.append((stem or "...") + ".mp3", style="bold green")
        t.append(f"\n\nID3 title : {song.strip() or '-'}\nID3 artist: {artist.strip() or '-'}", style="dim")
        self.query_one("#preview", Static).update(t)

    @on(Input.Changed, "#song, #artist, #custom")
    def _changed(self) -> None: self.update_preview()

    @on(SelectionList.SelectedChanged, "#idents")
    def _sel_changed(self) -> None: self.update_preview()

    def set_status(self, msg: str) -> None: self.query_one("#status", Static).update(Text(msg))

    def action_research(self) -> None: self.start_search(self.query_one("#query", Input).value, force=True)

    def action_skip(self) -> None: self.advance()

    def action_quit_prompt(self) -> None:
        if self._quit_requested:
            self.exit()
            return
        self._quit_requested = True
        self.set_status("Press Ctrl+C again to quit.")

    def action_apply(self) -> None:
        if not self.files: return
        song = self.query_one("#song", Input).value.strip()
        artist = self.query_one("#artist", Input).value.strip()
        if not song or not artist:
            self.set_status("Song and artist are both required.")
            return
        path = self.files[self.index]
        try:
            write_tags(path, song, artist)
            new = unique_path(path.with_name(build_stem(song, artist, self.current_idents()) + ".mp3"),path)
            if new != path: path.rename(new)
        except Exception as e:
            self.set_status(f"Failed: {e}")
            return
        self.files[self.index] = new
        self.done.add(new)
        self.notify(f"Saved: {new.name}")
        self.advance()

    def advance(self) -> None:
        n = len(self.files)
        for step in range(1, n + 1):
            j = (self.index + step) % n
            if self.files[j] not in self.done:
                self.refresh_file_list()
                self.load_file(j)
                return
        self.refresh_file_list()
        self.set_status("All files done!")
        self.notify("All files processed.", title="Done")

    @on(Button.Pressed, "#apply")
    def _btn_apply(self) -> None: self.action_apply()

    @on(Button.Pressed, "#skip")
    def _btn_skip(self) -> None: self.action_skip()


def collect(target: Path, recursive: bool) -> list[Path]:
    if target.is_file(): return [target]
    it = target.rglob("*") if recursive else target.glob("*")
    return sorted(p for p in it if p.is_file() and p.suffix.lower() == ".mp3")

def main() -> None:
    ap = argparse.ArgumentParser(description="TUI MP3 renamer + ID3 tagger")
    ap.add_argument("path", nargs="?", default=".", help="folder or .mp3 file")
    ap.add_argument("-r", "--recursive", action="store_true")
    args = ap.parse_args()
    files = collect(Path(args.path).expanduser(), args.recursive)
    if not files: sys.exit("No .mp3 files found.")
    Mp3Tagger(files).run()


if __name__ == "__main__":
    main()
```

### `README.md`

- 4,928 bytes; 116 lines; SHA-256 `e50c18a1a00d1d1d0def61d518abfb965de7ea8565e285accebe23c2e2999234`.

````md
# FMaT — MP3 Tagger

FMaT is a terminal app for reviewing and organizing MP3 files. It helps you find the correct song and artist metadata, add optional version identifiers, write ID3 tags, and rename each file to match its metadata.

## Summary

For each MP3, FMaT reads any existing title and artist tags and makes a search query from the tags or filename. It searches Apple iTunes and MusicBrainz, displays matching recordings, and lets you edit the title, artist, and identifiers before applying changes. Cover art may be shown beside search results when the optional image dependencies are installed.

FMaT is a local, interactive utility: you review each proposed change before applying it. Search results require an internet connection; editing tags and renaming files operate on the selected local files.

## Why use it?

MP3 collections often have inconsistent filenames and incomplete or incorrect ID3 metadata. FMaT brings lookup, manual correction, tag writing, and consistent naming into one keyboard-driven workflow, including for batches of files.

## Features

- Search iTunes and MusicBrainz for song, artist, and album matches.
- Edit the ID3 title and artist fields before saving.
- Select common identifiers such as `Live`, `Remix`, `Acoustic`, and `Instrumental`, or add your own.
- Preview the resulting filename as you edit.
- Process one MP3 or a directory, with an option to include subdirectories.
- Skip files and return to them later in the same session.
- Avoid overwriting an existing file by adding a numeric suffix when needed.
- Optionally display cover art for search results.

## Requirements

- Python 3.10 or newer
- A terminal that supports Textual's interface
- Internet access for music searches and artwork

## Installation

Clone or download this repository, then install its Python dependencies:

```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
python -m pip install -r requirements.txt
```

The requirements include Pillow and `textual-image` for cover art. If those optional image packages are unavailable, tagging and search still work without the artwork preview.

## Usage

Run FMaT on the current directory:

```bash
python mp3tagger.py
```

Pass a directory or a single MP3 file:

```bash
python mp3tagger.py ~/Music/Unsorted
python mp3tagger.py ~/Music/track.mp3
```

Include MP3s in all subdirectories:

```bash
python mp3tagger.py ~/Music/Unsorted --recursive
```

The short form `-r` is also supported. FMaT gathers matching `.mp3` files and opens the review screen. Select a search result to fill in its title and artist, or type values manually. Choose identifiers, check the filename preview, then apply or skip the file.

### Keyboard controls

| Key | Action |
| --- | --- |
| `Ctrl+S` or `F2` | Write tags, rename the file, and move to the next unfinished file |
| `Ctrl+N`, `Ctrl+M`, or `F3` | Skip the current file |
| `Enter` in the search field | Search both providers |
| `F5` | Repeat the current search |
| `Ctrl+F` or `F4` | Focus the search field |
| `Tab` / `Shift+Tab` | Move between panes |
| `Esc` | Switch to pane navigation; use arrow keys or `h`/`j`/`k`/`l`, then `Enter` to focus a pane |
| `Ctrl+C` twice | Show the quit prompt, then quit on a second press |
| `Ctrl+Q` | Quit |
| `Space` in identifiers | Toggle an identifier |

## Filename format

FMaT creates filenames from the title, artist, and selected identifiers:

```text
SongTitle-ArtistName-Remix_Live.mp3
```

Spaces and punctuation in these parts are normalized for the filename. Multiple artist names are joined with `+`, and multiple identifiers are joined with `_`. Empty parts are omitted. If that filename already exists, FMaT adds a number, for example `SongTitle-ArtistName(1).mp3`.

## Pros and considerations

### Pros

- Combines metadata lookup, editing, and renaming in one workflow.
- Supports both automatic suggestions and manual entry.
- Keeps a live filename preview and avoids clobbering a same-named file.
- Handles batches and recursive directory scans.
- Uses freely accessible iTunes and MusicBrainz search endpoints.

### Cons

- Search quality depends on the filename or existing tags and on provider catalog matches; results should be reviewed.
- Searches and artwork previews need network access, and providers may be slow or unavailable.
- Applying changes writes metadata and renames the original file in place; make a backup if you need an easy rollback.
- The tool currently supports MP3 files only.
- This is a terminal UI, not a graphical desktop application.

## Dependencies

The Python package requirements are listed in [`requirements.txt`](requirements.txt): Textual for the interface, Mutagen for ID3 metadata, and optional image packages for artwork rendering.

## License

This project is licensed under the GNU General Public License version 3. See [`LICENSE`](LICENSE) for the complete license text.
````

### `requirements.txt`

- 59 bytes; 4 lines; SHA-256 `27b8fef4fbcd73533eb67ac35fb9fb8af5b06dcb0ae9fe197252804c72930a21`.

```text
textual>=8.0
mutagen>=1.47
textual-image>=0.8
pillow>=10.0
```
