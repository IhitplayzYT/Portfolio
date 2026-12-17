# Yhidra — Project context archive

> Generated 2026-12-18 from `Projects/Yhidra`. Complete included text files are embedded below.

## Project metadata

- Name: `Yhidra`
- Greek sin: theta
- Era: II — The Sins of Eternity and Decay
- Sin: Theta
- Subtitle: A desktop image-mask painter for preparing paired source, target, and grayscale mask datasets.
- Description: Yhidra is a Tkinter desktop application for reviewing source images beside optional paired target images and painting a mask at the source image’s original dimensions. Brush, eraser, color-tolerance bucket fill, lasso fill, vector polygon fill, and enclosed-body fill all produce grayscale masks where white marks selected pixels and black leaves them unselected. It supports bounded per-image undo/redo, reopening existing masks, autosaving dirty masks, and remembering workspace preferences.
- GitHub repository: https://github.com/IhitplayzYT/Yhidra
- Technology stack: Python 3.10+, Tkinter, Pillow, NumPy, PNG Masks
- Source directory: `Projects/Yhidra/`
- Included readable files: 8 (78,738 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
Yhidra/
  .gitignore
  config.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  requirements.txt
  src/
  src/yhidra.py
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 62,050 bytes across files.

## Dependency and build files

- `Makefile`
- `requirements.txt`

## README documentation and usage

### `README.md`

# Yhidra

Yhidra is a desktop image mask painter for preparing grayscale masks alongside source images and their paired desired outputs. Paint the parts of an image to mark, then use the saved PNG masks in your image processing workflow.

## Requirements

- Python 3.10 or newer
- Tkinter, included with most Python installations (on some Linux distributions it must be installed separately)
- Packages listed in [`requirements.txt`](requirements.txt)

## Install and run

From the project root, create and activate a virtual environment, install the Python packages, and start Yhidra:

```bash
python -m venv .venv
```

Activate the environment:

```bash
# macOS / Linux
source .venv/bin/activate

# Windows PowerShell
.venv\Scripts\Activate.ps1
```

Install dependencies and launch:

```bash
python -m pip install -r requirements.txt
python src/yhidra.py
```

On Debian or Ubuntu, if Tkinter is missing, install the system package with `sudo apt install python3-tk`.

## Use

1. Select **Open image folder…** and choose a folder containing source images. Supported formats are PNG, JPG/JPEG, WEBP, and BMP.
2. Optionally select **Choose target folder…** to display paired desired output images for reference. Images are paired by filename stem, so `input/scene01.jpg` matches `target/scene01.png`.
3. Choose an output folder for masks, or use the default. For an input folder named `input`, the default is its sibling `masks` folder; otherwise, it is a `masks` folder inside the selected image folder.
4. Paint the mask on the left image. The target image on the right is for reference and is not edited.

The mask uses white for selected areas and black for unselected areas. Yhidra provides these tools:

- **Brush** paints white; **Eraser** paints black. Adjust the brush size with the slider.
- **Bucket fill** fills a connected region with a similar source-image color. Adjust the color tolerance with the slider.
- **Lasso fill** fills the region enclosed by a freehand boundary.
- **Vector fill** creates a polygon by clicking its vertices. Press Enter or select **Confirm shape** to fill it; right-click near a vertex or select **Remove last point** to edit it. Escape or **Cancel shape** clears the pending polygon.
- **Body fill** fills a connected area enclosed by a white mask outline. If the area is open to the image edge, Yhidra stops and asks you to close the gap.

Additional controls:

- **Undo / Redo** and Ctrl+Z / Ctrl+Y keep up to 40 actions per image.
- The mask overlay color can be changed for visibility; this affects only the preview.
- Changes autosave when an output folder is selected. **Save this mask** and **Save all masks** are also available. Ctrl+S saves the current mask.
- Yhidra remembers the selected folders, image, tool, brush size, bucket tolerance, and overlay color between launches.
- Use the left and right arrow keys or **Previous / Next** to move between images.

Masks are saved as grayscale PNG files at the source image's original dimensions, named by filename stem. For example, `person01.jpg` produces `person01.png`. Existing masks with matching names are loaded for further editing. Use unique filename stems in each source folder to avoid name collisions.

## License
Yhidra is distributed under the GNU General Public License v3.0. See [`LICENSE`](LICENSE).

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/yhidra.py`
- 14: `class MaskGenApp:`
- 15: `def __init__(self, root: tk.Tk):`
- 67: `def _build_ui(self) -> None:`
- 142: `def open_folder(self) -> None:`
- 166: `def choose_target_folder(self) -> None:`
- 177: `def _index_target_files(self) -> None:`
- 189: `def choose_output(self) -> None:`
- 199: `def choose_mask_color(self) -> None:`
- 216: `def show_image(self, new_index: int) -> None:`
- 241: `def _save_session(self) -> None:`
- 264: `def _restore_session(self) -> None:`
- 314: `def _load_target_image(self) -> None:`
- 328: `def _load_existing_mask(self) -> None:`
- 347: `def _mask_path(self, source_path: Path) -> Path | None:`
- 352: `def render(self) -> None:`
- 388: `def _render_image(`
- 409: `def _canvas_image_item(`
- 422: `def _to_image_point(self, event: tk.Event) -> tuple[int, int] | None:`
- 433: `def pointer_down(self, event: tk.Event) -> None:`
- 463: `def pointer_move(self, event: tk.Event) -> None:`
- 485: `def pointer_up(self, event: tk.Event) -> None:`
- 500: `def pointer_motion(self, event: tk.Event) -> None:`
- 506: `def pointer_leave(self, _event: tk.Event) -> None:`
- 512: `def _draw_segment(self, start: tuple[int, int], end: tuple[int, int]) -> None:`
- 524: `def _finish_shape(self) -> None:`
- 539: `def confirm_shape(self, _event: tk.Event | None = None) -> str | None:`
- 545: `def remove_last_point(self) -> None:`
- 554: `def right_click(self, event: tk.Event) -> None:`
- 575: `def _body_fill(self, seed: tuple[int, int]) -> None:`
- 597: `def _connected_region(allowed: np.ndarray, seed: tuple[int, int]) -> tuple[np.ndarray, bool]:`
- 633: `def cancel_shape(self) -> str:`
- 642: `def _render_shape_preview(self) -> None:`
- 666: `def _render_brush_cursor(self) -> None:`
- 682: `def _encode_snapshot(self, image: Image.Image) -> bytes:`
- 688: `def _decode_snapshot(snapshot: bytes) -> Image.Image:`
- 692: `def _capture_history_state(self) -> tuple[bytes, list[tuple[int, int]]]:`
- 696: `def _restore_history_state(self, state: tuple[bytes, list[tuple[int, int]]]) -> None:`
- 703: `def _bucket_fill(self, seed: tuple[int, int]) -> None:`
- 726: `def _take_snapshot(self) -> None:`
- 736: `def undo(self) -> None:`
- 747: `def redo(self) -> None:`
- 758: `def clear_mask(self) -> None:`
- 765: `def _mask_changed(self) -> None:`
- 772: `def _mark_dirty(self) -> None:`
- 778: `def save_current(self) -> None:`
- 795: `def _autosave_current(self) -> None:`
- 811: `def save_all(self) -> None:`
- 832: `def _save_dirty(self) -> None:`
- 847: `def _brush_changed(self, *_args: object) -> None:`
- 852: `def _tolerance_changed(self, *_args: object) -> None:`
- 856: `def _update_hint(self) -> None:`
- 872: `def close(self) -> None:`
- 886: `def main() -> None:`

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

- 144 bytes; 9 lines; SHA-256 `076df01aa13817468a19d684da76cfd3d5c240e74fc1f3958874449b4b51fc8d`.

```toml
[package]
name = "Yhidra"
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

- 35,024 bytes; 674 lines; SHA-256 `9849b888f2316c9df5eddfefd0dcdd110b5b9ab8dd615812070551ddea29a7ab`.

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

Yhidra :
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

    Yhidra Copyright (C) 2026 Ihit R Acharya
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

- 3,322 bytes; 64 lines; SHA-256 `e57f621d89d008ce574345791512c59a3e7fbb9d8a09a8384044ddaff0fab520`.

````md
# Yhidra

Yhidra is a desktop image mask painter for preparing grayscale masks alongside source images and their paired desired outputs. Paint the parts of an image to mark, then use the saved PNG masks in your image processing workflow.

## Requirements

- Python 3.10 or newer
- Tkinter, included with most Python installations (on some Linux distributions it must be installed separately)
- Packages listed in [`requirements.txt`](requirements.txt)

## Install and run

From the project root, create and activate a virtual environment, install the Python packages, and start Yhidra:

```bash
python -m venv .venv
```

Activate the environment:

```bash
# macOS / Linux
source .venv/bin/activate

# Windows PowerShell
.venv\Scripts\Activate.ps1
```

Install dependencies and launch:

```bash
python -m pip install -r requirements.txt
python src/yhidra.py
```

On Debian or Ubuntu, if Tkinter is missing, install the system package with `sudo apt install python3-tk`.

## Use

1. Select **Open image folder…** and choose a folder containing source images. Supported formats are PNG, JPG/JPEG, WEBP, and BMP.
2. Optionally select **Choose target folder…** to display paired desired output images for reference. Images are paired by filename stem, so `input/scene01.jpg` matches `target/scene01.png`.
3. Choose an output folder for masks, or use the default. For an input folder named `input`, the default is its sibling `masks` folder; otherwise, it is a `masks` folder inside the selected image folder.
4. Paint the mask on the left image. The target image on the right is for reference and is not edited.

The mask uses white for selected areas and black for unselected areas. Yhidra provides these tools:

- **Brush** paints white; **Eraser** paints black. Adjust the brush size with the slider.
- **Bucket fill** fills a connected region with a similar source-image color. Adjust the color tolerance with the slider.
- **Lasso fill** fills the region enclosed by a freehand boundary.
- **Vector fill** creates a polygon by clicking its vertices. Press Enter or select **Confirm shape** to fill it; right-click near a vertex or select **Remove last point** to edit it. Escape or **Cancel shape** clears the pending polygon.
- **Body fill** fills a connected area enclosed by a white mask outline. If the area is open to the image edge, Yhidra stops and asks you to close the gap.

Additional controls:

- **Undo / Redo** and Ctrl+Z / Ctrl+Y keep up to 40 actions per image.
- The mask overlay color can be changed for visibility; this affects only the preview.
- Changes autosave when an output folder is selected. **Save this mask** and **Save all masks** are also available. Ctrl+S saves the current mask.
- Yhidra remembers the selected folders, image, tool, brush size, bucket tolerance, and overlay color between launches.
- Use the left and right arrow keys or **Previous / Next** to move between images.

Masks are saved as grayscale PNG files at the source image's original dimensions, named by filename stem. For example, `person01.jpg` produces `person01.png`. Existing masks with matching names are loaded for further editing. Use unique filename stems in each source folder to avoid name collisions.

## License
Yhidra is distributed under the GNU General Public License v3.0. See [`LICENSE`](LICENSE).
````

### `requirements.txt`

- 25 bytes; 2 lines; SHA-256 `998f65ea99cae41f8b76758926f297d656988e2f45221a3dee50eebb3cc5c951`.

```text
numpy>=1.26
Pillow>=10.0
```

### `src/yhidra.py`

- 40,207 bytes; 892 lines; SHA-256 `e7a75d25e11da08b80a46396278f0b7faa4ab9e804437665017c745a3990005f`.

```python
from __future__ import annotations
import io
import json
import tkinter as tk
from pathlib import Path
from tkinter import colorchooser, filedialog, messagebox, ttk

import numpy as np
from PIL import Image, ImageDraw, ImageTk

IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".bmp"}
SESSION_PATH = Path(__file__).with_name(".maskgen_session.json")

class MaskGenApp:
    def __init__(self, root: tk.Tk):
        self.root = root
        self.root.title("Yhidra — Image Mask Painter")
        self.root.geometry("1180x820")
        self.root.minsize(760, 560)
        self.image_paths: list[Path] = []
        self.target_dir: Path | None = None
        self.target_paths: dict[str, Path] = {}
        self.output_dir: Path | None = None
        self.index = -1
        self.source: Image.Image | None = None
        self.target: Image.Image | None = None
        self.mask: Image.Image | None = None
        self.masks: dict[Path, Image.Image] = {}
        self.dirty: set[Path] = set()
        self.undo_stack: dict[Path, list[tuple[bytes, list[tuple[int, int]]]]] = {}
        self.redo_stack: dict[Path, list[tuple[bytes, list[tuple[int, int]]]]] = {}
        self.max_history = 40
        self.source_photo: ImageTk.PhotoImage | None = None
        self.target_photo: ImageTk.PhotoImage | None = None
        self.source_item: int | None = None
        self.target_item: int | None = None
        self.display_box = (0, 0, 1, 1)  # left, top, displayed width, displayed height
        self.stroke_last: tuple[int, int] | None = None
        self.lasso_drawing = False
        self.shape_points: list[tuple[int, int]] = []
        self.vector_points: dict[Path, list[tuple[int, int]]] = {}
        self.cursor_position: tuple[int, int] | None = None
        self.cursor_item: int | None = None
        self._session_restoring = False
        self.mask_color = (255, 40, 40)
        self.mask_color_hex = "#FF2828"

        self.tool = tk.StringVar(value="brush")
        self.brush_size = tk.IntVar(value=24)
        self.tolerance = tk.IntVar(value=32)
        self.position_text = tk.StringVar(value="Choose an image folder to begin")
        self.pair_text = tk.StringVar(value="Target folder: not selected")
        self.output_text = tk.StringVar(value="Output: not selected")
        self.tool_hint = tk.StringVar(value="Paint white over the area to replace.")

        self._build_ui()
        self.root.bind("<Control-z>", lambda _event: self.undo())
        self.root.bind("<Control-y>", lambda _event: self.redo())
        self.root.bind("<Control-s>", lambda _event: self.save_current())
        self.root.bind("<Left>", lambda _event: self.show_image(self.index - 1))
        self.root.bind("<Right>", lambda _event: self.show_image(self.index + 1))
        self.root.bind("<Return>", lambda _event: self.confirm_shape())
        self.root.bind("<Escape>", lambda _event: self.cancel_shape())
        self.root.protocol("WM_DELETE_WINDOW", self.close)
        self._restore_session()

    def _build_ui(self) -> None:
        toolbar = ttk.Frame(self.root, padding=(8, 8, 8, 4))
        toolbar.pack(side=tk.TOP, fill=tk.X)

        ttk.Button(toolbar, text="Open image folder…", command=self.open_folder).pack(side=tk.LEFT, padx=(0, 6))
        ttk.Button(toolbar, text="Choose target folder…", command=self.choose_target_folder).pack(side=tk.LEFT, padx=6)
        ttk.Button(toolbar, text="Choose output folder…", command=self.choose_output).pack(side=tk.LEFT, padx=6)
        ttk.Button(toolbar, text="Undo", command=self.undo).pack(side=tk.LEFT, padx=(18, 4))
        ttk.Button(toolbar, text="Redo", command=self.redo).pack(side=tk.LEFT, padx=4)
        self.mask_color_button = ttk.Button(toolbar, text=f"Mask color {self.mask_color_hex}", command=self.choose_mask_color)
        self.mask_color_button.pack(side=tk.LEFT, padx=(12, 4))

        toolrow = ttk.Frame(self.root, padding=(8, 4))
        toolrow.pack(side=tk.TOP, fill=tk.X)
        ttk.Label(toolrow, text="Tool:").pack(side=tk.LEFT, padx=(0, 4))
        for value, label in (
            ("brush", "Brush"),
            ("bucket", "Bucket fill"),
            ("eraser", "Eraser"),
            ("lasso", "Lasso fill"),
            ("vector", "Vector fill"),
            ("body", "Body fill"),
        ):
            ttk.Radiobutton(toolrow, text=label, variable=self.tool, value=value, command=self._update_hint).pack(side=tk.LEFT, padx=4)
        ttk.Label(toolrow, text="Brush size:").pack(side=tk.LEFT, padx=(20, 4))
        ttk.Scale(toolrow, from_=1, to=160, variable=self.brush_size, orient=tk.HORIZONTAL, length=150).pack(side=tk.LEFT)
        self.brush_value = ttk.Label(toolrow, text="24 px", width=7)
        self.brush_value.pack(side=tk.LEFT, padx=(4, 12))
        self.brush_size.trace_add("write", self._brush_changed)
        ttk.Label(toolrow, text="Bucket tolerance:").pack(side=tk.LEFT, padx=(8, 4))
        ttk.Scale(toolrow, from_=0, to=120, variable=self.tolerance, orient=tk.HORIZONTAL, length=130).pack(side=tk.LEFT)
        self.tolerance_value = ttk.Label(toolrow, text="32", width=4)
        self.tolerance_value.pack(side=tk.LEFT, padx=(4, 8))
        self.tolerance.trace_add("write", self._tolerance_changed)

        actionrow = ttk.Frame(self.root, padding=(8, 4))
        actionrow.pack(side=tk.TOP, fill=tk.X)
        ttk.Button(actionrow, text="◀ Previous", command=lambda: self.show_image(self.index - 1)).pack(side=tk.LEFT, padx=(0, 5))
        ttk.Button(actionrow, text="Next ▶", command=lambda: self.show_image(self.index + 1)).pack(side=tk.LEFT, padx=5)
        ttk.Button(actionrow, text="Confirm shape", command=self.confirm_shape).pack(side=tk.LEFT, padx=(14, 5))
        ttk.Button(actionrow, text="Cancel shape", command=self.cancel_shape).pack(side=tk.LEFT, padx=5)
        ttk.Button(actionrow, text="Remove last point", command=self.remove_last_point).pack(side=tk.LEFT, padx=5)
        ttk.Button(actionrow, text="Clear mask", command=self.clear_mask).pack(side=tk.LEFT, padx=(14, 5))
        ttk.Button(actionrow, text="Save this mask", command=self.save_current).pack(side=tk.LEFT, padx=5)
        ttk.Button(actionrow, text="Save all masks", command=self.save_all).pack(side=tk.LEFT, padx=5)

        image_pair = ttk.Frame(self.root, padding=(8, 4))
        image_pair.pack(side=tk.TOP, fill=tk.BOTH, expand=True)
        input_panel = ttk.Frame(image_pair)
        target_panel = ttk.Frame(image_pair)
        input_panel.pack(side=tk.LEFT, fill=tk.BOTH, expand=True, padx=(0, 4))
        target_panel.pack(side=tk.LEFT, fill=tk.BOTH, expand=True, padx=(4, 0))
        ttk.Label(input_panel, text="Input (X) — paint mask here", anchor=tk.CENTER).pack(side=tk.TOP, fill=tk.X, pady=(0, 4))
        ttk.Label(target_panel, text="Desired output (Y) — reference", anchor=tk.CENTER).pack(side=tk.TOP, fill=tk.X, pady=(0, 4))

        self.source_canvas = tk.Canvas(input_panel, background="#272727", highlightthickness=0, cursor="crosshair")
        self.source_canvas.pack(side=tk.TOP, fill=tk.BOTH, expand=True)
        self.target_canvas = tk.Canvas(target_panel, background="#272727", highlightthickness=0)
        self.target_canvas.pack(side=tk.TOP, fill=tk.BOTH, expand=True)
        self.source_canvas.bind("<Configure>", lambda _event: self.render())
        self.target_canvas.bind("<Configure>", lambda _event: self.render())
        self.source_canvas.bind("<ButtonPress-1>", self.pointer_down)
        self.source_canvas.bind("<B1-Motion>", self.pointer_move)
        self.source_canvas.bind("<ButtonRelease-1>", self.pointer_up)
        self.source_canvas.bind("<Motion>", self.pointer_motion)
        self.source_canvas.bind("<Leave>", self.pointer_leave)
        self.source_canvas.bind("<Button-3>", self.right_click)

        footer = ttk.Frame(self.root, padding=(8, 2, 8, 8))
        footer.pack(side=tk.BOTTOM, fill=tk.X)
        ttk.Label(footer, textvariable=self.position_text).pack(side=tk.LEFT)
        ttk.Label(footer, textvariable=self.tool_hint).pack(side=tk.LEFT, padx=18)
        ttk.Label(footer, textvariable=self.pair_text).pack(side=tk.RIGHT, padx=(8, 0))
        ttk.Label(footer, textvariable=self.output_text).pack(side=tk.RIGHT)

    def open_folder(self) -> None:
        selected = filedialog.askdirectory(title="Choose a folder of images")
        if not selected:
            return
        paths = sorted(
            (path for path in Path(selected).iterdir() if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS),
            key=lambda path: path.name.casefold(),
        )
        if not paths:
            messagebox.showinfo("No images found", "The selected folder has no supported images (PNG, JPG, WEBP, or BMP).")
            return
        self._save_dirty()
        self.image_paths = paths
        self.masks.clear()
        self.dirty.clear()
        self._index_target_files()
        self.index = 0
        if self.output_dir is None:
            input_folder = Path(selected)
            self.output_dir = input_folder.parent / "masks" if input_folder.name.lower() == "input" else input_folder / "masks"
            self.output_text.set(f"Output: {self.output_dir}")
        self._save_session()
        self.show_image(0)

    def choose_target_folder(self) -> None:
        selected = filedialog.askdirectory(title="Choose the paired target (Y) image folder")
        if not selected:
            return
        self._save_dirty()
        self.target_dir = Path(selected)
        self._index_target_files()
        self._load_target_image()
        self._save_session()
        self.render()

    def _index_target_files(self) -> None:
        self.target_paths = {}
        if self.target_dir is not None and self.target_dir.is_dir():
            self.target_paths = {
                path.stem: path
                for path in self.target_dir.iterdir()
                if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS
            }
            self.pair_text.set(f"Target folder: {self.target_dir}")
        else:
            self.pair_text.set("Target folder: not selected")

    def choose_output(self) -> None:
        selected = filedialog.askdirectory(title="Choose where mask PNG files will be saved")
        if selected:
            self._save_dirty()
            self.output_dir = Path(selected)
            self.output_text.set(f"Output: {self.output_dir}")
            self._load_existing_mask()
            self._save_session()
            self.render()

    def choose_mask_color(self) -> None:
        _rgb, color_hex = colorchooser.askcolor(
            color=self.mask_color_hex,
            title="Choose mask overlay color",
            parent=self.root,
        )
        if not color_hex:
            return
        try:
            self.mask_color = tuple(int(color_hex[i:i + 2], 16) for i in (1, 3, 5))
        except ValueError:
            return
        self.mask_color_hex = color_hex.upper()
        self.mask_color_button.configure(text=f"Mask color {self.mask_color_hex}")
        self._save_session()
        self.render()

    def show_image(self, new_index: int) -> None:
        if not self.image_paths:
            return
        if new_index < 0 or new_index >= len(self.image_paths):
            return
        self._save_dirty()
        if 0 <= self.index < len(self.image_paths) and self.tool.get() == "vector":
            self.vector_points[self.image_paths[self.index]] = self.shape_points.copy()
        self.index = new_index
        self.shape_points = self.vector_points.get(self.image_paths[new_index], []).copy() if self.tool.get() == "vector" else []
        self.lasso_drawing = False
        self.cursor_position = None
        path = self.image_paths[self.index]
        try:
            with Image.open(path) as opened:
                self.source = opened.convert("RGB")
        except Exception as error:  # Keep the rest of the directory usable if one file is invalid.
            messagebox.showerror("Could not open image", f"{path.name}\n\n{error}")
            return
        self._load_existing_mask()
        self._load_target_image()
        self.position_text.set(f"{self.index + 1} / {len(self.image_paths)}    {path.name}    {self.source.width} × {self.source.height}")
        self._save_session()
        self.render()

    def _save_session(self) -> None:
        """Persist the last workspace and selected image for the next launch."""
        if self._session_restoring:
            return
        data = {
            "input_dir": str(self.image_paths[0].parent) if self.image_paths else None,
            "target_dir": str(self.target_dir) if self.target_dir else None,
            "output_dir": str(self.output_dir) if self.output_dir else None,
            "index": self.index,
            "tool": self.tool.get(),
            "brush_size": int(self.brush_size.get()),
            "tolerance": int(self.tolerance.get()),
            "mask_color": self.mask_color_hex,
            "vector_points": {str(path): points for path, points in self.vector_points.items()},
        }
        try:
            temporary = SESSION_PATH.with_suffix(".tmp")
            temporary.write_text(json.dumps(data, indent=2), encoding="utf-8")
            temporary.replace(SESSION_PATH)
        except OSError:
            # Workspace and mask data remain usable if preferences cannot be written.
            pass

    def _restore_session(self) -> None:
        """Restore the last folders, settings, and selected input image."""
        try:
            data = json.loads(SESSION_PATH.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            return
        self._session_restoring = True
        self.tool.set(data.get("tool", "brush"))
        self.brush_size.set(max(1, min(160, int(data.get("brush_size", 24)))))
        self.tolerance.set(max(0, min(120, int(data.get("tolerance", 32)))))
        saved_color = data.get("mask_color", self.mask_color_hex)
        try:
            if isinstance(saved_color, str) and len(saved_color) == 7 and saved_color.startswith("#"):
                self.mask_color = tuple(int(saved_color[i:i + 2], 16) for i in (1, 3, 5))
                self.mask_color_hex = saved_color.upper()
                self.mask_color_button.configure(text=f"Mask color {self.mask_color_hex}")
        except ValueError:
            pass
        input_dir = Path(data["input_dir"]) if data.get("input_dir") else None
        if input_dir is None or not input_dir.is_dir():
            self._session_restoring = False
            self._update_hint()
            return
        self.target_dir = Path(data["target_dir"]) if data.get("target_dir") else None
        if self.target_dir is not None and not self.target_dir.is_dir():
            self.target_dir = None
        self.output_dir = Path(data["output_dir"]) if data.get("output_dir") else None
        self.image_paths = sorted(
            (path for path in input_dir.iterdir() if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS),
            key=lambda path: path.name.casefold(),
        )
        if not self.image_paths:
            self._session_restoring = False
            return
        self.vector_points = {}
        for saved_path, points in data.get("vector_points", {}).items():
            try:
                image_path = Path(saved_path)
                self.vector_points[image_path] = [(int(point[0]), int(point[1])) for point in points]
            except (TypeError, ValueError, IndexError):
                continue
        if self.output_dir is None:
            self.output_dir = input_dir.parent / "masks" if input_dir.name.lower() == "input" else input_dir / "masks"
        self._index_target_files()
        self.output_text.set(f"Output: {self.output_dir}")
        self._session_restoring = False
        self._update_hint()
        index = max(0, min(len(self.image_paths) - 1, int(data.get("index", 0))))
        self.show_image(index)

    def _load_target_image(self) -> None:
        self.target = None
        if not self.image_paths or self.index < 0 or self.index >= len(self.image_paths):
            return
        source_path = self.image_paths[self.index]
        target_path = self.target_paths.get(source_path.stem)
        if target_path is None:
            return
        try:
            with Image.open(target_path) as opened:
                self.target = opened.convert("RGB")
        except Exception as error:
            messagebox.showwarning("Could not open target image", f"{target_path.name}\n\n{error}")

    def _load_existing_mask(self) -> None:
        if self.source is None or not self.image_paths:
            return
        path = self.image_paths[self.index]
        if path in self.masks:
            self.mask = self.masks[path]
            return
        candidate = self._mask_path(path)
        if candidate is not None and candidate.is_file():
            try:
                with Image.open(candidate) as opened:
                    self.mask = opened.convert("L").resize(self.source.size, Image.Resampling.NEAREST)
            except Exception as error:
                messagebox.showwarning("Could not load existing mask", f"{candidate}\n\n{error}")
                self.mask = Image.new("L", self.source.size, 0)
        else:
            self.mask = Image.new("L", self.source.size, 0)
        self.masks[path] = self.mask

    def _mask_path(self, source_path: Path) -> Path | None:
        if self.output_dir is None:
            return None
        return self.output_dir / f"{source_path.stem}.png"

    def render(self) -> None:
        if self.source is None or self.mask is None:
            self.source_canvas.delete("all")
            self.target_canvas.delete("all")
            self.source_item = self.target_item = None
            return
        self.source_photo, self.display_box = self._render_image(
            self.source_canvas, self.source, self.mask, self.mask_color
        )
        self.source_item = self._canvas_image_item(self.source_canvas, self.source_item, self.source_photo, self.display_box)
        if self.target is None:
            self.target_canvas.delete("all")
            self.target_item = None
            self.target_photo = None
            message = "No matching target image\nChoose the folder containing paired Y images"
            self.target_canvas.create_text(
                max(1, self.target_canvas.winfo_width()) // 2,
                max(1, self.target_canvas.winfo_height()) // 2,
                text=message,
                fill="#dddddd",
                justify=tk.CENTER,
            )
            self._render_shape_preview()
            self._render_brush_cursor()
            return
        # Clear the no-pair placeholder (if present) before placing the target image.
        self.target_canvas.delete("all")
        self.target_item = None
        self.target_photo, target_box = self._render_image(
            self.target_canvas, self.target, None, None
        )
        self.target_item = self._canvas_image_item(self.target_canvas, self.target_item, self.target_photo, target_box)
        self._render_shape_preview()
        self._render_brush_cursor()

    @staticmethod
    def _render_image(
        canvas: tk.Canvas,
        image: Image.Image,
        mask: Image.Image | None,
        overlay_color: tuple[int, int, int] | None,
    ) -> tuple[ImageTk.PhotoImage, tuple[int, int, int, int]]:
        canvas_width = max(1, canvas.winfo_width())
        canvas_height = max(1, canvas.winfo_height())
        scale = min(canvas_width / image.width, canvas_height / image.height)
        view_width = max(1, round(image.width * scale))
        view_height = max(1, round(image.height * scale))
        left, top = (canvas_width - view_width) // 2, (canvas_height - view_height) // 2
        display = image.resize((view_width, view_height), Image.Resampling.LANCZOS).convert("RGBA")
        if mask is not None and overlay_color is not None:
            overlay = Image.new("RGBA", (view_width, view_height), (*overlay_color, 0))
            mask_small = mask.resize((view_width, view_height), Image.Resampling.NEAREST)
            overlay.putalpha(mask_small.point(lambda value: round(value * 0.43)))
            display = Image.alpha_composite(display, overlay)
        return ImageTk.PhotoImage(display.convert("RGB")), (left, top, view_width, view_height)

    @staticmethod
    def _canvas_image_item(
        canvas: tk.Canvas,
        item: int | None,
        photo: ImageTk.PhotoImage,
        box: tuple[int, int, int, int],
    ) -> int:
        left, top, _width, _height = box
        if item is None:
            return canvas.create_image(left, top, anchor=tk.NW, image=photo)
        canvas.coords(item, left, top)
        canvas.itemconfigure(item, image=photo)
        return item

    def _to_image_point(self, event: tk.Event) -> tuple[int, int] | None:
        if self.source is None:
            return None
        left, top, view_width, view_height = self.display_box
        x, y = event.x - left, event.y - top
        if x < 0 or y < 0 or x >= view_width or y >= view_height:
            return None
        ix = min(self.source.width - 1, int(x * self.source.width / view_width))
        iy = min(self.source.height - 1, int(y * self.source.height / view_height))
        return ix, iy

    def pointer_down(self, event: tk.Event) -> None:
        point = self._to_image_point(event)
        if point is None or self.mask is None:
            return
        self.cursor_position = (event.x, event.y)
        active_tool = self.tool.get()
        if active_tool == "bucket":
            self._take_snapshot()
            self._bucket_fill(point)
            return
        if active_tool == "body":
            self._body_fill(point)
            return
        if active_tool == "lasso":
            self.lasso_drawing = True
            self.shape_points = [point]
            self.render()
            return
        if active_tool == "vector":
            self._take_snapshot()
            self.shape_points.append(point)
            self.vector_points[self.image_paths[self.index]] = self.shape_points.copy()
            self._save_session()
            self.render()
            return
        self._take_snapshot()
        self.stroke_last = point
        self._draw_segment(point, point)
        self.render()

    def pointer_move(self, event: tk.Event) -> None:
        self.cursor_position = (event.x, event.y)
        point = self._to_image_point(event)
        if self.lasso_drawing:
            if point is not None:
                last = self.shape_points[-1]
                # Avoid accumulating many near-identical points while the mouse is still.
                dx = point[0] - last[0]
                dy = point[1] - last[1]
                if dx * dx + dy * dy >= 4:
                    self.shape_points.append(point)
                    self.render()
            return
        if point is None:
            self._render_brush_cursor()
            return
        if self.stroke_last is None:
            return
        self._draw_segment(self.stroke_last, point)
        self.stroke_last = point
        self.render()

    def pointer_up(self, event: tk.Event) -> None:
        if self.lasso_drawing:
            point = self._to_image_point(event)
            if point is not None:
                last = self.shape_points[-1]
                dx = point[0] - last[0]
                dy = point[1] - last[1]
                if dx * dx + dy * dy >= 1:
                    self.shape_points.append(point)
            self.lasso_drawing = False
            self._finish_shape()
            return
        self.stroke_last = None
        self._autosave_current()

    def pointer_motion(self, event: tk.Event) -> None:
        if self.lasso_drawing:
            return
        self.cursor_position = (event.x, event.y)
        self._render_brush_cursor()

    def pointer_leave(self, _event: tk.Event) -> None:
        self.cursor_position = None
        if self.cursor_item is not None:
            self.source_canvas.delete(self.cursor_item)
            self.cursor_item = None

    def _draw_segment(self, start: tuple[int, int], end: tuple[int, int]) -> None:
        if self.mask is None or not self.image_paths:
            return
        color = 0 if self.tool.get() == "eraser" else 255
        width = max(1, round(int(self.brush_size.get()) * self.source.width / max(1, self.display_box[2])))
        draw = ImageDraw.Draw(self.mask)
        draw.line((start, end), fill=color, width=width)
        radius = width // 2
        for x, y in (start, end):
            draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill=color)
        self._mark_dirty()

    def _finish_shape(self) -> None:
        if self.mask is None or len(self.shape_points) < 3:
            self.shape_points.clear()
            self.render()
            return
        self._take_snapshot()
        ImageDraw.Draw(self.mask).polygon(self.shape_points, fill=255)
        self.shape_points.clear()
        if self.tool.get() == "vector" and self.image_paths:
            self.vector_points[self.image_paths[self.index]] = []
        self._save_session()
        self._mark_dirty()
        self._autosave_current()
        self.render()

    def confirm_shape(self, _event: tk.Event | None = None) -> str | None:
        if self.tool.get() == "vector" and len(self.shape_points) >= 3:
            self._finish_shape()
            return "break"
        return None

    def remove_last_point(self) -> None:
        if self.tool.get() != "vector" or not self.shape_points:
            return
        self._take_snapshot()
        self.shape_points.pop()
        self.vector_points[self.image_paths[self.index]] = self.shape_points.copy()
        self._save_session()
        self.render()

    def right_click(self, event: tk.Event) -> None:
        if self.tool.get() != "vector" or not self.shape_points:
            return
        left, top, view_width, view_height = self.display_box
        threshold = 18
        nearest_index = -1
        nearest_distance = threshold * threshold
        for index, (image_x, image_y) in enumerate(self.shape_points):
            canvas_x = left + image_x * view_width / self.source.width
            canvas_y = top + image_y * view_height / self.source.height
            distance = (canvas_x - event.x) ** 2 + (canvas_y - event.y) ** 2
            if distance <= nearest_distance:
                nearest_index = index
                nearest_distance = distance
        if nearest_index >= 0:
            self._take_snapshot()
            self.shape_points.pop(nearest_index)
            self.vector_points[self.image_paths[self.index]] = self.shape_points.copy()
            self._save_session()
            self.render()

    def _body_fill(self, seed: tuple[int, int]) -> None:
        """Fill the black connected area enclosed by the currently painted outline."""
        if self.mask is None:
            return
        mask_array = np.asarray(self.mask, dtype=np.uint8)
        height, width = mask_array.shape
        sx, sy = seed
        if mask_array[sy, sx] >= 128:
            return
        region, touches_edge = self._connected_region(mask_array < 128, seed)
        if touches_edge:
            self.tool_hint.set("Body fill stopped: the outline is open. Close gaps and try again.")
            return
        if not region.any():
            return
        self._take_snapshot()
        filled = mask_array.copy()
        filled[region] = 255
        self.mask = Image.fromarray(filled, mode="L")
        self._mask_changed()

    @staticmethod
    def _connected_region(allowed: np.ndarray, seed: tuple[int, int]) -> tuple[np.ndarray, bool]:
        """Return a 4-connected component using scanline flood fill."""
        height, width = allowed.shape
        sx, sy = seed
        region = np.zeros((height, width), dtype=np.bool_)
        if not allowed[sy, sx]:
            return region, False
        stack = [(sx, sy)]
        touches_edge = False
        while stack:
            x, y = stack.pop()
            if region[y, x] or not allowed[y, x]:
                continue
            left = x
            while left > 0 and allowed[y, left - 1] and not region[y, left - 1]:
                left -= 1
            right = x
            while right + 1 < width and allowed[y, right + 1] and not region[y, right + 1]:
                right += 1
            region[y, left:right + 1] = True
            if left == 0 or right == width - 1 or y == 0 or y == height - 1:
                touches_edge = True
            for adjacent_y in (y - 1, y + 1):
                if adjacent_y < 0 or adjacent_y >= height:
                    continue
                scan_x = left
                while scan_x <= right:
                    while scan_x <= right and (region[adjacent_y, scan_x] or not allowed[adjacent_y, scan_x]):
                        scan_x += 1
                    if scan_x <= right:
                        stack.append((scan_x, adjacent_y))
                        scan_x += 1
                        while scan_x <= right and allowed[adjacent_y, scan_x] and not region[adjacent_y, scan_x]:
                            scan_x += 1
        return region, touches_edge

    def cancel_shape(self) -> str:
        self.lasso_drawing = False
        self.shape_points.clear()
        if self.tool.get() == "vector" and self.image_paths:
            self.vector_points[self.image_paths[self.index]] = []
        self._save_session()
        self.render()
        return "break"

    def _render_shape_preview(self) -> None:
        self.source_canvas.delete("shape_preview")
        if self.source is None or not self.shape_points:
            return
        left, top, view_width, view_height = self.display_box
        coords: list[float] = []
        for x, y in self.shape_points:
            coords.extend((left + x * view_width / self.source.width, top + y * view_height / self.source.height))
        if len(coords) >= 4:
            self.source_canvas.create_line(*coords, fill="#00ffff", width=2, dash=(5, 3), tags="shape_preview")
        if len(coords) >= 6:
            self.source_canvas.create_line(
                coords[-2], coords[-1], coords[0], coords[1],
                fill="#00ffff", width=2, dash=(5, 3), tags="shape_preview",
            )
        if self.tool.get() == "vector":
            radius = 3
            for i in range(0, len(coords), 2):
                x, y = coords[i], coords[i + 1]
                self.source_canvas.create_oval(
                    x - radius, y - radius, x + radius, y + radius,
                    fill="#00ffff", outline="#111111", tags="shape_preview",
                )

    def _render_brush_cursor(self) -> None:
        if self.cursor_item is not None:
            self.source_canvas.delete(self.cursor_item)
            self.cursor_item = None
        if self.cursor_position is None or self.tool.get() not in {"brush", "eraser"}:
            return
        left, top, view_width, view_height = self.display_box
        x, y = self.cursor_position
        if x < left or y < top or x >= left + view_width or y >= top + view_height:
            return
        radius = max(1, int(self.brush_size.get())) / 2
        self.cursor_item = self.source_canvas.create_oval(
            x - radius, y - radius, x + radius, y + radius,
            outline="#ffff00", width=1, dash=(2, 2), tags="brush_cursor",
        )

    def _encode_snapshot(self, image: Image.Image) -> bytes:
        buffer = io.BytesIO()
        image.save(buffer, format="PNG")
        return buffer.getvalue()

    @staticmethod
    def _decode_snapshot(snapshot: bytes) -> Image.Image:
        with Image.open(io.BytesIO(snapshot)) as opened:
            return opened.convert("L")

    def _capture_history_state(self) -> tuple[bytes, list[tuple[int, int]]]:
        assert self.mask is not None
        return self._encode_snapshot(self.mask), self.shape_points.copy()

    def _restore_history_state(self, state: tuple[bytes, list[tuple[int, int]]]) -> None:
        self.mask = self._decode_snapshot(state[0])
        self.shape_points = state[1].copy()
        if self.image_paths:
            self.vector_points[self.image_paths[self.index]] = self.shape_points.copy()
        self._save_session()

    def _bucket_fill(self, seed: tuple[int, int]) -> None:
        """Paint the connected source-image region within the selected color tolerance."""
        if self.source is None or self.mask is None:
            return
        pixels = np.asarray(self.source, dtype=np.int16)
        height, width, _channels = pixels.shape
        sx, sy = seed
        target = pixels[sy, sx]
        tolerance = int(self.tolerance.get())
        # Use max-channel distance, which makes the tolerance easy to interpret as RGB levels.
        allowed = np.max(np.abs(pixels - target), axis=2) <= tolerance
        selected, _touches_edge = self._connected_region(allowed, seed)
        if not selected.any():
            return
        color = 0 if self.tool.get() == "eraser" else 255
        mask_array = np.asarray(self.mask).copy()
        mask_array[selected] = color
        self.mask = Image.fromarray(mask_array.astype(np.uint8), mode="L")
        self.masks[self.image_paths[self.index]] = self.mask
        self._mark_dirty()
        self.render()
        self._autosave_current()

    def _take_snapshot(self) -> None:
        if self.mask is None or not self.image_paths:
            return
        path = self.image_paths[self.index]
        history = self.undo_stack.setdefault(path, [])
        history.append(self._capture_history_state())
        if len(history) > self.max_history:
            history.pop(0)
        self.redo_stack[path] = []

    def undo(self) -> None:
        if not self.image_paths or self.mask is None:
            return
        path = self.image_paths[self.index]
        history = self.undo_stack.get(path, [])
        if not history:
            return
        self.redo_stack.setdefault(path, []).append(self._capture_history_state())
        self._restore_history_state(history.pop())
        self._mask_changed()

    def redo(self) -> None:
        if not self.image_paths or self.mask is None:
            return
        path = self.image_paths[self.index]
        history = self.redo_stack.get(path, [])
        if not history:
            return
        self.undo_stack.setdefault(path, []).append(self._capture_history_state())
        self._restore_history_state(history.pop())
        self._mask_changed()

    def clear_mask(self) -> None:
        if self.mask is None or not self.mask.getbbox():
            return
        self._take_snapshot()
        self.mask = Image.new("L", self.mask.size, 0)
        self._mask_changed()

    def _mask_changed(self) -> None:
        if self.image_paths and self.mask is not None:
            self.masks[self.image_paths[self.index]] = self.mask
            self._mark_dirty()
        self.render()
        self._autosave_current()

    def _mark_dirty(self) -> None:
        if self.image_paths and self.mask is not None:
            path = self.image_paths[self.index]
            self.masks[path] = self.mask
            self.dirty.add(path)

    def save_current(self) -> None:
        if not self.image_paths or self.mask is None:
            return
        if self.output_dir is None:
            messagebox.showerror("Choose an output folder", "Choose an output folder before saving masks.")
            return
        try:
            self.output_dir.mkdir(parents=True, exist_ok=True)
            target = self._mask_path(self.image_paths[self.index])
            assert target is not None
            self.mask.convert("L").save(target, format="PNG")
            self.dirty.discard(self.image_paths[self.index])
            self.output_text.set(f"Saved: {target}")
            self._save_session()
        except Exception as error:
            messagebox.showerror("Could not save mask", str(error))

    def _autosave_current(self) -> None:
        if not self.image_paths or self.mask is None or self.output_dir is None:
            return
        path = self.image_paths[self.index]
        if path not in self.dirty:
            return
        try:
            self.output_dir.mkdir(parents=True, exist_ok=True)
            target = self._mask_path(path)
            assert target is not None
            self.mask.convert("L").save(target, format="PNG")
            self.dirty.discard(path)
            self.output_text.set(f"Autosaved: {target}")
        except Exception as error:
            messagebox.showerror("Could not autosave mask", str(error))

    def save_all(self) -> None:
        if self.output_dir is None:
            messagebox.showerror("Choose an output folder", "Choose an output folder before saving masks.")
            return
        pending = [path for path in self.image_paths if path in self.dirty]
        if not pending:
            messagebox.showinfo("Masks saved", "There are no unsaved mask changes.")
            return
        try:
            self.output_dir.mkdir(parents=True, exist_ok=True)
            for path in pending:
                mask = self.masks[path]
                target = self._mask_path(path)
                assert target is not None
                mask.convert("L").save(target, format="PNG")
            self.dirty.difference_update(pending)
            self.output_text.set(f"Saved {len(pending)} mask(s) to {self.output_dir}")
            messagebox.showinfo("Masks saved", f"Saved {len(pending)} mask(s) to:\n{self.output_dir}")
        except Exception as error:
            messagebox.showerror("Could not save masks", str(error))

    def _save_dirty(self) -> None:
        if not self.dirty:
            return
        if self.output_dir is None:
            return
        try:
            self.output_dir.mkdir(parents=True, exist_ok=True)
            for path in list(self.dirty):
                target = self._mask_path(path)
                if target is not None and path in self.masks:
                    self.masks[path].convert("L").save(target, format="PNG")
                    self.dirty.discard(path)
        except Exception as error:
            messagebox.showerror("Could not save masks", str(error))

    def _brush_changed(self, *_args: object) -> None:
        self.brush_value.configure(text=f"{int(self.brush_size.get())} px")
        self._render_brush_cursor()
        self._save_session()

    def _tolerance_changed(self, *_args: object) -> None:
        self.tolerance_value.configure(text=str(int(self.tolerance.get())))
        self._save_session()

    def _update_hint(self) -> None:
        hints = {
            "brush": "Paint white over the area to replace.",
            "bucket": "Click a similarly colored connected region in the image to mask it.",
            "eraser": "Paint black to remove pixels from the mask.",
            "lasso": "Hold and drag around a region; release to fill it white.",
            "vector": "Click polygon points, then Confirm shape (or press Enter).",
            "body": "Draw a closed brush outline, then click its interior to fill it.",
        }
        if self.tool.get() == "vector" and self.image_paths and not self.shape_points:
            self.shape_points = self.vector_points.get(self.image_paths[self.index], []).copy()
        self.tool_hint.set(hints.get(self.tool.get(), ""))
        self._render_shape_preview()
        self._render_brush_cursor()
        self._save_session()

    def close(self) -> None:
        self._save_dirty()
        self._save_session()
        if self.dirty:
            answer = messagebox.askyesnocancel("Unsaved masks", "Save unsaved mask changes before closing?")
            if answer is None:
                return
            if answer:
                self._save_dirty()
                if self.dirty:
                    return
        self.root.destroy()


def main() -> None:
    root = tk.Tk()
    MaskGenApp(root)
    root.mainloop()

if __name__ == "__main__":
    main()
```
