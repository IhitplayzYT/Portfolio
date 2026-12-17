# FFsynTh — Project context archive

> Generated 2026-12-18 from `Projects/FFsynTh`. Complete included text files are embedded below.

## Project metadata

- Name: `FFsynTh`
- Greek sin: omega
- Era: IV — The Sins of the Finality
- Sin: Omega
- Subtitle: A Rust terminal spectrum visualizer with live input selection, stereo display, and adjustable frequency bars.
- Description: FFsynTh captures samples from a selected CPAL audio input, feeds them through lock-protected ring buffers, and computes 1,024-point FFT frames with a Hann window. A Ratatui interface draws a smoothed spectrum, with optional left/right channels, interpolated bar colors, and controls for bar count, amplification, and rise/fall response.
- GitHub repository: https://github.com/IhitplayzYT/FFsynTh
- Technology stack: Rust, CPAL, rustfft, ringbuf, Ratatui, Crossterm
- Source directory: `Projects/FFsynTh/`
- Included readable files: 12 (125,861 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
FFsynTh/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/fft.rs
  src/helper.rs
  src/main.rs
  src/model.rs
  src/render.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 178,611 bytes across files.
- `target/` — pruned directory; 1,722,226,851 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# FFsynTh

A Cava-style TUI (Terminal User Interface) audio spectrum visualizer written in Rust. FFsynTh captures real-time audio from your system and displays it as a dynamic frequency visualization in your terminal.

## Why FFsynTh?

- **Lightweight**: Runs in your terminal without heavy GUI dependencies
- **Customizable**: Full control over colors, bar count, and amplification
- **Performance**: Built in Rust for efficient real-time audio processing
- **Integration**: Perfect for tiling window managers and terminal-based workflows

## Features

### Current Features
- Real-time audio capture from system input devices (PipeWire, ALSA, default)
- Configurable number of visualization bars
- Color gradient support with automatic interpolation
- Amplification control for sensitivity adjustment

### Planned Features
- **Visualization Variations**: Multiple visualization modes (bars, wave, circular, etc.)
- **Live TUI Configuration**: Change settings on-the-fly without restarting
- **Metrics Dashboard**: Real-time audio statistics (peak levels, frequency distribution, etc.)
- **Preset System**: Save and load visualization presets
- **Color Themes**: Built-in color schemes and theme switching
- **Audio Source Selection**: Interactive device picker
- **Configuration File**: Persistent settings via config file

## Installation

### Prerequisites
- Cargo
- Rust
- Audio system: PipeWire (recommended) or ALSA

### Build from Source
```bash
git clone https://github.com/yourusername/FFsynTh.git
cd FFsynTh
cargo build --release
```

The compiled binary will be available at `target/release/ffsynth`.

### Install System-Wide (Optional)
```bash
sudo cp target/release/ffsynth /usr/local/bin/
```

## Usage

### Basic Usage
```bash
ffsynth
```
Runs with default settings (5 bars, red-to-blue gradient, pipewire audio source).

### Command-Line Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--help` | `-h` | Show help message | - |
| `--debug` | `-d` | Enable debug mode | `false` |
| `--n_bars` | `-n` | Number of bars | `5` |
| `--amplification` | `-amp` | Amplification factor | `1.0` |
| `--src_audio` | `-src` | Audio source device | `pipewire` |
| `--color` | `-c` | Add color to gradient | Auto-generated |

### Examples

#### Default visualization
```bash
ffsynth
```

#### Debug mode with 20 bars
```bash
ffsynth -d -n=20
```

#### Custom color gradient (red to blue)
```bash
ffsynth -c=255,0,0 -c=0,0,255
```

#### High sensitivity with 30 bars
```bash
ffsynth -amp=1.5 -n=30
```

#### Use default audio device
```bash
ffsynth -src=default
```

#### Complex gradient (purple to cyan to yellow)
```bash
ffsynth -c=128,0,128 -c=0,255,255 -c=255,255,0 -n=15
```

#### Single color (fades to transparent)
```bash
ffsynth -c=255,100,50 -n=10
```

### Color Format

Colors are specified as RGB or RGBA values (0-255):
- **RGB**: `-c=R,G,B` (alpha defaults to 255)
- **RGBA**: `-c=R,G,B,A` (explicit alpha channel)

Examples:
- Red: `-c=255,0,0`
- Semi-transparent green: `-c=0,255,0,128`
- Blue with full opacity: `-c=0,0,255,255`

### Color Interpolation

FFsynTh automatically interpolates between colors to create smooth gradients:
- **1 color**: Fades from that color to transparent
- **2+ colors**: Creates a gradient interpolating between all specified colors
- The gradient is automatically expanded to match the number of bars

### Project Structure
```
FFsynTh/
├── src/
│   ├── main.rs      # Entry point and audio stream setup
│   ├── helper.rs    # CLI argument parsing and help
│   └── model.rs     # Color models and gradient logic
├── Cargo.toml       # Rust dependencies
└── README.md        # This file
```

### Dependencies
- `cpal`: Cross-platform audio I/O library
- `rustfft`: FFT for frequency analysis
- `ratatui`: TUI library

### Building
```bash
cargo build
```

### Running in Debug Mode
```bash
cargo run -- -d -n=10
```

## Troubleshooting

### No Audio Input
- Ensure your audio system (PipeWire/ALSA) is running
- Check available devices with `pactl list sources` (PipeWire) or `arecord -l` (ALSA)
- Try specifying a different source with `-src=default`

### Permission Denied
- Ensure your user has access to audio devices
- On Linux, add user to `audio` group: `sudo usermod -a -G audio $USER`

### Compilation Errors
- Ensure Rust is up to date: `rustup update`
- Check that edition is set to "2021" in Cargo.toml

## License

GPL-3.0-only - See [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Areas of interest:
- Additional visualization modes
- TUI configuration interface
- Metrics dashboard implementation
- Preset system
- Color theme library

## Roadmap

- [ ] Live TUI configuration (change settings without restart)
- [ ] Multiple visualization modes (wave, circular, spectrum)
- [ ] Metrics dashboard (peak levels, frequency stats)
- [ ] Configuration file support
- [ ] Preset system for saving configurations
- [ ] Built-in color themes
- [ ] Interactive audio device picker
- [ ] Performance optimizations
- [ ] Windows and macOS support improvements

## Acknowledgments

Inspired by [Cava](https://github.com/karlstav/cava), the original console audio visualizer.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 49,920 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/fft.rs`
- 1: `pub mod FFT{`
- 7: `const FFT_SIZE: usize = 1024;`
- 9: `pub fn process_mono_audio(app: Arc<Mutex<App>>, cons: Arc<Mutex<impl Consumer<Item = f32> + Send>>, sample_rate: u32, channels: u16,batch_sz:usize){`
- 53: `pub fn process_stereo_audio(app: Arc<Mutex<App>>, lcons: Arc<Mutex<impl Consumer<Item = f32> + Send>>, rcons: Arc<Mutex<impl Consumer<Item = f32> + Send>>, sample_rate: u32, channels: u16,batch_sz:usize){`
- 136: `pub fn process_frame(fft_buff: &mut Vec<Complex<f32>>,fft: &Arc<dyn Fft<f32>>){`
- 140: `pub fn Hann_Window_Transform(frame: &mut Vec<f32>){`

### `src/helper.rs`
- 1: `pub mod Helper{`
- 8: `const DBG_STR: &str = r#"`
- 36: `const OK:i32 = 0;`
- 37: `const ERR:i32 = -1;`
- 41: `pub struct CLI{`
- 55: `pub fn Help(){`
- 61: `impl CLI{`
- 62: `pub fn new() -> Self{`
- 66: `pub fn Parse_Args(&mut self){`

### `src/main.rs`
- 8: `mod helper;`
- 9: `mod model;`
- 10: `mod fft;`
- 11: `mod render;`
- 12: `pub const FRAME_SIZE:usize = 1024;`
- 14: `static running:LazyLock<Arc<AtomicBool>> = LazyLock::new(|| Arc::new(AtomicBool::new(true)));`
- 15: `static r: LazyLock<Arc<AtomicBool>> = LazyLock::new(|| running.clone());`
- 17: `pub fn add_sigint_handler(){`
- 24: `struct TerminalGuard {`
- 28: `impl Drop for TerminalGuard {`
- 29: `fn drop(&mut self) {`
- 40: `fn restore_terminal() -> io::Result<()> {`
- 45: `fn main() -> Result<(), Box<dyn Error>>{`

### `src/model.rs`
- 1: `pub mod Model{`
- 6: `pub struct MyColor{`
- 13: `impl Default for MyColor{`
- 14: `fn default() -> Self {`
- 20: `impl MyColor {`
- 21: `pub fn new(r:u8,g:u8,b:u8,a:u8) -> Self{`
- 25: `pub fn Rand() -> MyColor{`
- 29: `pub fn invert(&mut self){`
- 35: `pub fn incr_alpha(&mut self){`
- 39: `pub fn decr_alpha(&mut self){`
- 43: `pub fn Invert(col: &MyColor) -> MyColor{`
- 50: `impl From<&str> for MyColor{`
- 51: `fn from(value: &str) -> Self {`
- 68: `pub fn expand_to_len(mut colors: Vec<MyColor>, target_len: usize) -> Vec<MyColor> {`
- 93: `pub fn gen_rand_len(target_len: usize) -> Vec<MyColor> {`
- 104: `fn midpoint(c1: MyColor,c2: MyColor) -> MyColor{`
- 110: `pub enum CaptureSource {`
- 116: `impl From<&str> for CaptureSource{`
- 117: `fn from(value: &str) -> Self {`

### `src/render.rs`
- 1: `pub mod render{`
- 17: `pub enum ControlSelection{`
- 23: `impl ControlSelection{`
- 24: `pub const ALL: [ControlSelection;3] = [ControlSelection::Amp_and_Bars,ControlSelection::Fall_and_Rise,ControlSelection::Channel];`
- 26: `pub fn next(&self) -> ControlSelection{`
- 31: `pub fn name(&self) -> &'static str{`
- 39: `pub fn prev(&self) -> ControlSelection{`
- 45: `impl Default for ControlSelection{`
- 46: `fn default() -> Self {`
- 51: `pub struct App{`
- 69: `pub struct SelectionState {`
- 74: `impl SelectionState {`
- 75: `pub fn new(items: Vec<String>) -> Self {`
- 79: `pub fn next(&mut self) {`
- 85: `pub fn prev(&mut self) {`
- 95: `pub fn get_selected(&self) -> Option<&String> {`
- 100: `pub fn select_host(terminal: &mut Terminal<CrosstermBackend<Stdout>>) -> Result<HostId, Box<dyn Error>> {`
- 145: `pub fn select_device(terminal: &mut Terminal<CrosstermBackend<Stdout>>, host: &Host) -> Result<String, Box<dyn Error>> {`
- 189: `impl App{`
- 190: `pub fn new(bars: usize,amp:f32,colors: Vec<MyColor>,is_stereo: bool,rand:bool,filter:f32) -> Self{`
- 195: `pub fn run_app(terminal:&mut Terminal<CrosstermBackend<Stdout>>,app: Arc<Mutex<App>>) -> Result<(),Box<dyn Error>>{`
- 227: `fn handle_input(app: &mut App,key: KeyEvent){`
- 307: `fn render_spectrum(f: &mut Frame, app: &App) {`
- 320: `fn render_channel_spectrum(f: &mut Frame, area: ratatui::layout::Rect, spectrum: &[f32], title: &str, app: &App, is_left_channel: bool) {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 324 bytes; 18 lines; SHA-256 `bafacf71b14bed2e1e629e0d808b8bc5cc72e4769e61252d28bae3a56758b0e1`.

```toml
[package]
name = "FFsynTh"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
cpal = { version = "0.18", features = ["pipewire"] }
rustfft = "6"
ringbuf = "0.4"
ratatui = "0.29"
crossterm = "0.29"
signal-hook = "0.3"
ctrlc = "3"
once_cell = "1"
rand = "0.9"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,026 bytes; 674 lines; SHA-256 `1c5954e2b94bff09bafe1c82f17d5a0b5097e2019b67b72741bc37913395cad9`.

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

FFsynTh :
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

    FFsynTh Copyright (C) 2026 Ihit R Acharya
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

- 5,253 bytes; 192 lines; SHA-256 `28cf36d59ba881ab696d8c94ae6993e0718f0cf9ec94c42e075d80fa30551e09`.

````md
# FFsynTh

A Cava-style TUI (Terminal User Interface) audio spectrum visualizer written in Rust. FFsynTh captures real-time audio from your system and displays it as a dynamic frequency visualization in your terminal.

## Why FFsynTh?

- **Lightweight**: Runs in your terminal without heavy GUI dependencies
- **Customizable**: Full control over colors, bar count, and amplification
- **Performance**: Built in Rust for efficient real-time audio processing
- **Integration**: Perfect for tiling window managers and terminal-based workflows

## Features

### Current Features
- Real-time audio capture from system input devices (PipeWire, ALSA, default)
- Configurable number of visualization bars
- Color gradient support with automatic interpolation
- Amplification control for sensitivity adjustment

### Planned Features
- **Visualization Variations**: Multiple visualization modes (bars, wave, circular, etc.)
- **Live TUI Configuration**: Change settings on-the-fly without restarting
- **Metrics Dashboard**: Real-time audio statistics (peak levels, frequency distribution, etc.)
- **Preset System**: Save and load visualization presets
- **Color Themes**: Built-in color schemes and theme switching
- **Audio Source Selection**: Interactive device picker
- **Configuration File**: Persistent settings via config file

## Installation

### Prerequisites
- Cargo
- Rust
- Audio system: PipeWire (recommended) or ALSA

### Build from Source
```bash
git clone https://github.com/yourusername/FFsynTh.git
cd FFsynTh
cargo build --release
```

The compiled binary will be available at `target/release/ffsynth`.

### Install System-Wide (Optional)
```bash
sudo cp target/release/ffsynth /usr/local/bin/
```

## Usage

### Basic Usage
```bash
ffsynth
```
Runs with default settings (5 bars, red-to-blue gradient, pipewire audio source).

### Command-Line Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--help` | `-h` | Show help message | - |
| `--debug` | `-d` | Enable debug mode | `false` |
| `--n_bars` | `-n` | Number of bars | `5` |
| `--amplification` | `-amp` | Amplification factor | `1.0` |
| `--src_audio` | `-src` | Audio source device | `pipewire` |
| `--color` | `-c` | Add color to gradient | Auto-generated |

### Examples

#### Default visualization
```bash
ffsynth
```

#### Debug mode with 20 bars
```bash
ffsynth -d -n=20
```

#### Custom color gradient (red to blue)
```bash
ffsynth -c=255,0,0 -c=0,0,255
```

#### High sensitivity with 30 bars
```bash
ffsynth -amp=1.5 -n=30
```

#### Use default audio device
```bash
ffsynth -src=default
```

#### Complex gradient (purple to cyan to yellow)
```bash
ffsynth -c=128,0,128 -c=0,255,255 -c=255,255,0 -n=15
```

#### Single color (fades to transparent)
```bash
ffsynth -c=255,100,50 -n=10
```

### Color Format

Colors are specified as RGB or RGBA values (0-255):
- **RGB**: `-c=R,G,B` (alpha defaults to 255)
- **RGBA**: `-c=R,G,B,A` (explicit alpha channel)

Examples:
- Red: `-c=255,0,0`
- Semi-transparent green: `-c=0,255,0,128`
- Blue with full opacity: `-c=0,0,255,255`

### Color Interpolation

FFsynTh automatically interpolates between colors to create smooth gradients:
- **1 color**: Fades from that color to transparent
- **2+ colors**: Creates a gradient interpolating between all specified colors
- The gradient is automatically expanded to match the number of bars

### Project Structure
```
FFsynTh/
├── src/
│   ├── main.rs      # Entry point and audio stream setup
│   ├── helper.rs    # CLI argument parsing and help
│   └── model.rs     # Color models and gradient logic
├── Cargo.toml       # Rust dependencies
└── README.md        # This file
```

### Dependencies
- `cpal`: Cross-platform audio I/O library
- `rustfft`: FFT for frequency analysis
- `ratatui`: TUI library

### Building
```bash
cargo build
```

### Running in Debug Mode
```bash
cargo run -- -d -n=10
```

## Troubleshooting

### No Audio Input
- Ensure your audio system (PipeWire/ALSA) is running
- Check available devices with `pactl list sources` (PipeWire) or `arecord -l` (ALSA)
- Try specifying a different source with `-src=default`

### Permission Denied
- Ensure your user has access to audio devices
- On Linux, add user to `audio` group: `sudo usermod -a -G audio $USER`

### Compilation Errors
- Ensure Rust is up to date: `rustup update`
- Check that edition is set to "2021" in Cargo.toml

## License

GPL-3.0-only - See [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Areas of interest:
- Additional visualization modes
- TUI configuration interface
- Metrics dashboard implementation
- Preset system
- Color theme library

## Roadmap

- [ ] Live TUI configuration (change settings without restart)
- [ ] Multiple visualization modes (wave, circular, spectrum)
- [ ] Metrics dashboard (peak levels, frequency stats)
- [ ] Configuration file support
- [ ] Preset system for saving configurations
- [ ] Built-in color themes
- [ ] Interactive audio device picker
- [ ] Performance optimizations
- [ ] Windows and macOS support improvements

## Acknowledgments

Inspired by [Cava](https://github.com/karlstav/cava), the original console audio visualizer.
````

### `src/fft.rs`

- 7,415 bytes; 146 lines; SHA-256 `df291226016398cda04a1688fa3cb89c3b11e6555fb71535183cad0824198d30`.

```rust
pub mod FFT{
    use std::{f32::consts::PI, sync::{Arc, Mutex}, time::Duration};
    use ringbuf::traits::Consumer;
use rustfft::{Fft, FftPlanner, num_complex::Complex};
    use crate::{FRAME_SIZE, fft, render::render::App};

    const FFT_SIZE: usize = 1024;

    pub fn process_mono_audio(app: Arc<Mutex<App>>, cons: Arc<Mutex<impl Consumer<Item = f32> + Send>>, sample_rate: u32, channels: u16,batch_sz:usize){
        let mut planner = FftPlanner::<f32>::new();
        let fft = planner.plan_fft(FFT_SIZE, rustfft::FftDirection::Forward);
        let mut frame = Vec::<f32>::with_capacity(FRAME_SIZE);
        loop {
            for _ in 0..batch_sz{
                let s = cons.lock().unwrap().try_pop();
                if let Some(sample) = s {
                    frame.push(sample);
                } else {
                    break;
                }
            }
            
            if frame.len() >= FFT_SIZE{
                let mut fft_frame: Vec<f32> = frame.drain(..FFT_SIZE).collect();
                Hann_Window_Transform(&mut fft_frame);
                let mut fft_buff:Vec<Complex<f32>> = fft_frame.iter().map(|&x| Complex::new(x, 0.0)).collect();
                process_frame(&mut fft_buff, &fft);

                let magnitudes: Vec<f32> = fft_buff[..FRAME_SIZE/2].iter().map(|x| x.norm()).collect();
                let mut app_guard = app.lock().unwrap();
                let l = app_guard.spectrum.len();
                let r_s = app_guard.rise_speed;
                let f_s = app_guard.fall_speed;
                let filter = app_guard.filter;
                for (i, &mag) in magnitudes.iter().enumerate() {
                    if i < l{
                        let curr = app_guard.spectrum_peaks[i];
                        let tgt = mag * app_guard.amp;
                        let new_val = if tgt > curr {
                            curr + (tgt - curr) * r_s
                        } else {
                            curr - (curr - tgt) * f_s
                        };
                        let smoothed = app_guard.spectrum[i] * 0.5 + new_val.max(0.0) * 0.5;
                        app_guard.spectrum_peaks[i] = if (smoothed-curr).abs() > filter {smoothed} else{curr};
                        app_guard.spectrum[i] =  if (smoothed-curr).abs() > filter {smoothed} else{curr};
                    }
                }
            }
        }
    }

    pub fn process_stereo_audio(app: Arc<Mutex<App>>, lcons: Arc<Mutex<impl Consumer<Item = f32> + Send>>, rcons: Arc<Mutex<impl Consumer<Item = f32> + Send>>, sample_rate: u32, channels: u16,batch_sz:usize){
        let mut planner = FftPlanner::<f32>::new();
        let fft = planner.plan_fft(FFT_SIZE, rustfft::FftDirection::Forward);
        let (mut lframe,mut rframe) = (Vec::<f32>::with_capacity(FRAME_SIZE),Vec::<f32>::with_capacity(FRAME_SIZE));    

        loop {
            for _ in 0..batch_sz {
                let (lsample, rsample) = (lcons.lock().unwrap().try_pop(),rcons.lock().unwrap().try_pop());
                if let (Some(lsample), Some(rsample)) = (lsample, rsample) {
                    lframe.push(lsample);
                    rframe.push(rsample);
                } else {
                    break;
                }
            }
            
            if lframe.len() >= FFT_SIZE && rframe.len() >= FFT_SIZE{
                let mut l_fft_frame: Vec<f32> = lframe.drain(..FFT_SIZE).collect();
                let mut r_fft_frame: Vec<f32> = rframe.drain(..FFT_SIZE).collect();
                
                Hann_Window_Transform(&mut l_fft_frame);
                let mut l_fft_buff:Vec<Complex<f32>> = l_fft_frame.iter().map(|&x| Complex::new(x, 0.0)).collect();
                process_frame(&mut l_fft_buff,&fft);
                let l_mag = l_fft_buff[..FRAME_SIZE/2].iter().map(|x| x.norm()).collect::<Vec<f32>>();

                Hann_Window_Transform(&mut r_fft_frame);
                let mut r_fft_buff:Vec<Complex<f32>> = r_fft_frame.iter().map(|&x| Complex::new(x, 0.0)).collect();
                process_frame(&mut r_fft_buff,&fft);
                let r_mag = r_fft_buff[..FRAME_SIZE/2].iter().map(|x| x.norm()).collect::<Vec<f32>>();


                let mut app_guard = app.lock().unwrap();
                let l = app_guard.spectrum.len();
                let (ll,rl) = (app_guard.left_spectrum.len(),app_guard.right_spectrum.len());
                let r_s = app_guard.rise_speed;
                let f_s = app_guard.fall_speed;
                let filter = app_guard.filter;

                for (i, (&l_mag_val, &r_mag_val)) in l_mag.iter().zip(r_mag.iter()).enumerate() {
                    if i < ll  && i < rl {

                        let l_curr = app_guard.left_spectrum_peaks[i];
                        let l_tgt = l_mag_val * app_guard.amp;
                        let l_new = if l_tgt > l_curr {
                            l_curr + (l_tgt - l_curr) * r_s
                        } else {
                            l_curr - (l_curr - l_tgt) * f_s
                        };
                        let l_smoothed = app_guard.left_spectrum[i] * 0.5 + l_new.max(0.0) * 0.5;
                        app_guard.left_spectrum_peaks[i] = if (l_smoothed-l_curr).abs() > filter {l_smoothed} else{l_curr};
                        app_guard.left_spectrum[i] = if (l_smoothed-l_curr).abs() > filter {l_smoothed} else{l_curr};
                        
                        let r_curr = app_guard.right_spectrum_peaks[i];
                        let r_tgt = r_mag_val * app_guard.amp;
                        let r_new = if r_tgt > r_curr {
                            r_curr + (r_tgt - r_curr) * r_s
                        } else {
                            r_curr - (r_curr - r_tgt) * f_s
                        };
                        let r_smoothed = app_guard.right_spectrum[i] * 0.5 + r_new.max(0.0) * 0.5;

                        app_guard.right_spectrum_peaks[i] = if (r_smoothed-r_curr).abs() > filter {r_smoothed} else{r_curr};
                        app_guard.right_spectrum[i] = if (r_smoothed-r_curr).abs() > filter {r_smoothed} else{r_curr};
                        
                        if i < l{
                            let m_curr = app_guard.spectrum_peaks[i];
                            let m_tgt = (l_mag_val + r_mag_val) / 2.0 * app_guard.amp;
                            let m_new = if m_tgt > m_curr {
                                m_curr + (m_tgt - m_curr) * r_s
                            } else {
                                m_curr - (m_curr - m_tgt) * f_s
                            };
                            let m_smoothed = app_guard.spectrum[i] * 0.5 + m_new.max(0.0) * 0.5;
                            
                            app_guard.spectrum_peaks[i] = if (m_smoothed-m_curr).abs() > filter {m_smoothed} else{m_curr};
                            app_guard.spectrum[i] =  if (m_smoothed-m_curr).abs() > filter {m_smoothed} else{m_curr};
                        }
                    }
                }
            }
        }
    }

    pub fn process_frame(fft_buff: &mut Vec<Complex<f32>>,fft: &Arc<dyn Fft<f32>>){
        fft.process(fft_buff);
    }

    pub fn Hann_Window_Transform(frame: &mut Vec<f32>){
        for i in 0..FFT_SIZE{
            let window = 0.5 * (1.0 - ((2.0 * PI * i as f32)/(FFT_SIZE-1) as f32).cos());
            frame[i] *= window;
        }
    }
}
```

### `src/helper.rs`

- 4,073 bytes; 114 lines; SHA-256 `c5525ca03f0ab61ab6a6dd6080773021291b3541450db393a134a59239ae2ef8`.

```rust
pub mod Helper{
    use std::process::exit;

use crate::model::Model::MyColor;



    const DBG_STR: &str = r#"
FFsynTh - TUI Audio Spectrum Visualizer

USAGE:
    ffsynth [OPTIONS]

OPTIONS:
    -h, --help              Show this help message and exit
    -d, --debug             Enable debug mode (print CLI arguments)
    -n, --n_bars=<NUM>      Set number of bars in visualization (default: 5)
    -amp, --amplification=<NUM>  Set amplification factor (default: 1.0)
    -src, --src_audio=<PATH>    Set audio source device (default: pipewire)
    -c, --color=<R,G,B,A>   Add a color for gradient (format: R,G,B or R,G,B,A)
                            Example: -c=255,0,0 or -c=0,255,0,128

EXAMPLES:
    ffsynth                              # Run with default settings
    ffsynth -d -n=20                     # Debug mode with 20 bars
    ffsynth -c=255,0,0 -c=0,0,255       # Red to blue gradient
    ffsynth -amp=1.5 -n=30              # Higher amplification with 30 bars
    ffsynth -src=default                # Use default audio device

NOTES:
    - Colors are specified as RGB or RGBA values (0-255)
    - If 1 color is provided, it fades to transparent
    - If 2+ colors are provided, they create a gradient
    - The visualizer automatically interpolates between colors
"#;
    const OK:i32 = 0;
    const ERR:i32 = -1;


    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool,
        pub bars: usize,
        pub src: Option<String>,
        pub amp: f64,
        pub colors: Vec<MyColor>,
        pub stereo: bool,
        pub to_invert: bool,
        pub batch_sz: usize,
        pub random:bool,
        pub filter: f32, 
    }


    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false,bars: 5,src:None,amp:0.4,colors:vec![],stereo: true,to_invert:false,batch_sz:64,random:true,filter:0.05}
        }

        pub fn Parse_Args(&mut self){
            let mut args: Vec<String> = std::env::args().collect();
            if args.len() > 0{
                args = args[1..].to_vec();
            }
            for i in &args{
                if i == "-d" || i == "--debug" || i == " --DEBUG" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == " --HELP" || i == "-H"{
                    Help();
                } else if i.starts_with("-n=") || i.starts_with("--n_bars="){
                    self.bars = i[i.find("=").unwrap()+1..].parse().expect("Bar Count is an Unsigned Int");
                } else if i.starts_with("-amp=") || i.starts_with("--amplification="){
                    self.amp = i[i.find("=").unwrap()+1..].parse().expect("Bar Count is an Unsigned Int");
                } else if i.starts_with("-src=") || i.starts_with("--src_audio="){
                    self.src = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--color=") || i.starts_with("-c="){
                    self.colors.push(MyColor::from(&i[i.find("=").unwrap()+1..]));
                } else if i == "--mono" || i == "-m"{
                    self.stereo = false;
                } else if i == "--stereo" || i == "-s"{
                    self.stereo = true;
                } else if i == "--rand" || i == "-r"{
                    self.random = false;
                } else if i == "--invert" || i == "-i"{
                    self.to_invert = true;
                } else if i.starts_with("--filter=") | i.starts_with("-f="){
                    self.filter = i[i.find("=").unwrap()+1..].parse().expect("Filter is value between 0.0 and 1.0");
                    self.filter = self.filter.clamp(0.0, 1.0);
                } else if i.starts_with("--batch=") || i.starts_with("--batch_sz") || i.starts_with("-b="){
                    self.batch_sz = i[i.find("=").unwrap()+1..].parse().expect("Batch size is supposed to be unsighned int");
                } else{
                    Help();
                }
            } 
        }



    }


    





}
```

### `src/main.rs`

- 5,791 bytes; 155 lines; SHA-256 `ed7b2ca31484833074a87e3d4c0f1682cf6f7fff8a6cc0e6cb77f981a6560f0d`.

```rust
use std::{cell::LazyCell, error::Error, io::{self, stdout}, sync::{Arc, LazyLock, Mutex, atomic::{AtomicBool, Ordering}}, time::Duration};

use crate::{fft::FFT::{process_mono_audio, process_stereo_audio}, helper::Helper::CLI, model::Model::{MyColor, expand_to_len, gen_rand_len}, render::render::App};
use cpal::{traits::{DeviceTrait, HostTrait, StreamTrait}};
use crossterm::{event::{DisableMouseCapture, EnableMouseCapture}, execute, terminal::{EnterAlternateScreen, LeaveAlternateScreen, disable_raw_mode, enable_raw_mode}};
use ratatui::{Terminal, backend::CrosstermBackend};
use ringbuf::{HeapRb, traits::{Observer, Producer, Split}};
mod helper;
mod model;
mod fft;
mod render;
pub const FRAME_SIZE:usize = 1024;

static running:LazyLock<Arc<AtomicBool>> = LazyLock::new(|| Arc::new(AtomicBool::new(true)));
static r: LazyLock<Arc<AtomicBool>> = LazyLock::new(|| running.clone());

pub fn add_sigint_handler(){
    ctrlc::set_handler(move || {
        r.store(false, Ordering::SeqCst);
    }).unwrap();
}

#[derive(Debug)]
struct TerminalGuard {
    terminal: Terminal<CrosstermBackend<std::io::Stdout>>,
}

impl Drop for TerminalGuard {
    fn drop(&mut self) {
        let _ = disable_raw_mode();
        let _ = execute!(
            self.terminal.backend_mut(),
            LeaveAlternateScreen,
            DisableMouseCapture
        );
        let _ = self.terminal.show_cursor();
    }
}

fn restore_terminal() -> io::Result<()> {
    disable_raw_mode()?;
    execute!(stdout(), LeaveAlternateScreen)?;
    Ok(())
}
fn main() -> Result<(), Box<dyn Error>>{
    add_sigint_handler();
    let original_hook = std::panic::take_hook();
    std::panic::set_hook(Box::new(move |panic_info| {
        let _ = restore_terminal(); 
        original_hook(panic_info);
    }));

    let mut clargs = CLI::new();
    clargs.Parse_Args();

    if clargs.dbg{
        println!("{clargs:?}");
    }

    match clargs.colors.len(){
        0 => {clargs.colors.append(&mut vec![MyColor::new(255, 0, 0, 125),MyColor::new(0, 0, 255, 125)]);},
        1 => {clargs.colors.push(MyColor::new(255, 0, 0, 125));},
        _ => {}
    }    
    if clargs.random{
        clargs.colors = gen_rand_len(clargs.bars);
    }

    if clargs.to_invert{
        clargs.colors = expand_to_len(clargs.colors, clargs.bars).iter().map(|x| MyColor::Invert(x)).collect();
    }else{
        clargs.colors = expand_to_len(clargs.colors, clargs.bars);
    }

    let mut app = App::new(clargs.bars, clargs.amp as f32, clargs.colors, clargs.stereo,clargs.random,clargs.filter);
    
    enable_raw_mode()?;
    let mut stdout = io::stdout();
    execute!(stdout,EnterAlternateScreen,EnableMouseCapture)?;
    let backend = CrosstermBackend::new(stdout);
    let terminal = Terminal::new(backend)?;
    let mut terminal = TerminalGuard {terminal};
    
    let host = cpal::host_from_id(render::render::select_host(&mut terminal.terminal)?)?;
    let device_name = render::render::select_device(&mut terminal.terminal, &host)?;
    
    let mut stream = None;
    let mut sample_rate = 48000_u32;
    let mut channels = 2;
    let RING_BUFF_SZ = sample_rate as usize * 2;
    let mut proc_buff = HeapRb::<f32>::new(RING_BUFF_SZ);

    let (mut lbuff,mut rbuff) = (HeapRb::<f32>::new(RING_BUFF_SZ/2),HeapRb::<f32>::new(RING_BUFF_SZ/2));
    let (mut lprod,mut lcons) = lbuff.split();
    let (mut rprod,mut rcons) = rbuff.split();
    let (mut prod,mut cons) = proc_buff.split();

    let lcons = Arc::new(Mutex::new(lcons));
    let rcons = Arc::new(Mutex::new(rcons));
    let cons = Arc::new(Mutex::new(cons));

    for dev in host.input_devices().unwrap(){       
        let name = dev.to_string();
        if name == device_name {
            let conf = dev.default_input_config().expect("No config for the input device");
            let conf: cpal::StreamConfig = conf.clone().into();
            sample_rate = conf.sample_rate;
            channels = conf.channels;
            assert!(channels <= 2);
            stream = Some(dev.build_input_stream(conf, move |data:&[f32],_|{
                if clargs.stereo{
                    for (idx,v) in data.iter().enumerate(){
                        if idx & 1 == 0{
                            let _ = lprod.try_push(*v);
                        }else{
                            let _ = rprod.try_push(*v);
                        }
                    }
                } else{
                    for i in data.chunks_exact(2){
                        let _ = prod.try_push((i[0] + i[1]) * 0.5);
                    }
                }
            }, move |err| {panic!("Exiting due to {err}");}, None).unwrap());
            break;
        }
    }

    if let Some(strm) = stream{
        let app = Arc::new(Mutex::new(app));
        let app_clone = app.clone();
        if clargs.stereo{
            let lcons_clone = lcons.clone();
            let rcons_clone = rcons.clone();
            std::thread::spawn(move || {process_stereo_audio(app_clone, lcons_clone, rcons_clone, sample_rate, channels,clargs.batch_sz);});
        }else{
            let cons_clone = cons.clone();
            std::thread::spawn(move || {process_mono_audio(app_clone, cons_clone, sample_rate, channels,clargs.batch_sz);});
        }
        
        strm.play()?;
        std::thread::sleep(Duration::from_millis(500));
        enable_raw_mode()?;
        let mut stdout = io::stdout();
        execute!(stdout,EnterAlternateScreen,EnableMouseCapture)?;
        let backend = CrosstermBackend::new(stdout);
        let terminal = Terminal::new(backend)?;
        let mut terminal = TerminalGuard {terminal};
        render::render::run_app(&mut terminal.terminal, app)?;
        Ok(())
        
    }else{
        panic!("No valid virtual stream found on host device");
    }
}
```

### `src/model.rs`

- 3,068 bytes; 130 lines; SHA-256 `9ca6f58a7e09a7302aa0b17adeaa7db6f9681498e2e7187cc48c9de6b72d5744`.

```rust
pub mod Model{
    use ringbuf::traits::Consumer;


    #[derive(Debug,Clone, Copy)]
  pub struct MyColor{
    pub r: u8,
    pub g: u8,
    pub b: u8,
    pub a: u8,
  }  

  impl Default for MyColor{
    fn default() -> Self {
        Self { r: 255, g: 255, b: 255, a: 230 }
    }

  }

  impl MyColor {
    pub fn new(r:u8,g:u8,b:u8,a:u8) -> Self{
        Self { r, g, b, a }
    }

    pub fn Rand() -> MyColor{
        MyColor::new(rand::random(), rand::random(), rand::random(), rand::random())
    }

    pub fn invert(&mut self){
        self.r = u8::MAX - self.r;
        self.g = u8::MAX - self.g;
        self.b = u8::MAX - self.b;
    }

    pub fn incr_alpha(&mut self){
        self.a = self.a.saturating_add(25);
    }

    pub fn decr_alpha(&mut self){
        self.a = self.a.saturating_sub(25);
    }

    pub fn Invert(col: &MyColor) -> MyColor{
       MyColor::new(u8::MAX - col.r, u8::MAX - col.g, u8::MAX - col.b, col.a) 
    }

  }


  impl From<&str> for MyColor{
    fn from(value: &str) -> Self {
        // (a,b,c,d)
        let value = value.trim_end_matches(")");
        let channels = value.split(",").map(|x| x.trim().parse().expect("each component is a byte btwn 0-255")).collect::<Vec<u8>>();
        match channels.len(){
            3 => {
                MyColor { r: channels[0], g: channels[1], b: channels[2], a: 255 }
            },
            4 => {
                MyColor { r: channels[0], g: channels[1], b: channels[2], a: channels[3]}
            }
            _ => {panic!("Invalid str passsed")}
        }
    }
  }


  pub fn expand_to_len(mut colors: Vec<MyColor>, target_len: usize) -> Vec<MyColor> {
    if colors.len() >= target_len {
        colors.truncate(target_len);
        return colors;
    }

    while colors.len() < target_len {
        let old_len = colors.len();

        let mut result = Vec::with_capacity(
            target_len.min(old_len * 2 - 1)
        );

        for i in 0..old_len - 1 {
            result.push(colors[i]);
            result.push(midpoint(colors[i], colors[i + 1]));
        }
        result.push(colors[old_len - 1]);
        colors = result;
    }

    colors.truncate(target_len);
    colors
  } 

    pub fn gen_rand_len(target_len: usize) -> Vec<MyColor> {
        let mut i = 0;
        let mut ret = vec![];
        while i < target_len{
            ret.push(MyColor::Rand());
            i += 1;
        }
        ret
    }


  fn midpoint(c1: MyColor,c2: MyColor) -> MyColor{
    MyColor { r: ((c1.r as u16 + c2.r as u16) / 2) as u8, g: ((c1.g as u16 + c2.g as u16) / 2) as u8, b: ((c1.b as u16 + c2.b as u16) / 2) as u8, a: ((c1.a as u16 + c2.a as u16) / 2) as u8}
  }



pub enum CaptureSource {
    DefaultInput,
    PipeWireMonitor,
    NamedDevice(String),
}

impl From<&str> for CaptureSource{
    fn from(value: &str) -> Self {
        match value{
            "Default" => {CaptureSource::DefaultInput},
            "Pipewire" => {CaptureSource::PipeWireMonitor},
            _ => {CaptureSource::NamedDevice(value.to_string())},
        }
    }
}





}
```

### `src/render.rs`

- 14,978 bytes; 354 lines; SHA-256 `35774cc6aafe8018449cd646adfb10d7b0700ddc9ec5a055838033ac4b64f0f1`.

```rust
pub mod render{
    use std::{error::Error, io::Stdout, ops::{Add, Sub}, sync::{Arc, Mutex}};

use crossterm::{event::{DisableMouseCapture, KeyCode, KeyEvent}, execute, terminal::{LeaveAlternateScreen, disable_raw_mode}};
use ratatui::{Frame, Terminal, backend::CrosstermBackend, layout::{Constraint, Direction, Layout}, style::Style};
use cpal::{Host, HostId};
use crossterm::event::{self, Event};
use ratatui::{widgets::{Block, Borders, List, ListItem}};

use crate::model::Model::{MyColor, expand_to_len, gen_rand_len};
use cpal::traits::HostTrait; 
use std::time::Duration;
use ratatui::{widgets::{Paragraph, Wrap}, style::Color, text::{Line, Span}};


    #[derive(Debug,PartialEq, Eq,Clone, Copy)]
    pub enum ControlSelection{
        Amp_and_Bars,
        Fall_and_Rise,
        Channel
    }

    impl ControlSelection{
        pub const ALL: [ControlSelection;3] = [ControlSelection::Amp_and_Bars,ControlSelection::Fall_and_Rise,ControlSelection::Channel];

        pub fn next(&self) -> ControlSelection{
            let idx = Self::ALL.iter().position(|x| x == self).unwrap();
            Self::ALL[(idx+1) % Self::ALL.len()]
        }

        pub fn name(&self) -> &'static str{
            match self{
                ControlSelection::Amp_and_Bars => "Amp=⇅,Bars=⇄",
                ControlSelection::Fall_and_Rise => "RiseSpeed=⇅,FallSpeed=⇄",
                ControlSelection::Channel => "Channel=⇄",
            }
        }

        pub fn prev(&self) -> ControlSelection{
            let idx = Self::ALL.iter().position(|x| x == self).unwrap();
            Self::ALL[(idx + Self::ALL.len() - 1) % Self::ALL.len()]           
        }
    }

    impl Default for ControlSelection{
        fn default() -> Self {
            Self::Amp_and_Bars
        }
    }

    pub struct App{
        pub bars: usize,   
        pub amp: f32,
        pub colors: Vec<MyColor>,
        pub is_stereo: bool,
        pub spectrum: Vec<f32>,
        pub left_spectrum: Vec<f32>,
        pub right_spectrum: Vec<f32>,
        pub spectrum_peaks: Vec<f32>,
        pub left_spectrum_peaks: Vec<f32>,
        pub right_spectrum_peaks: Vec<f32>,
        pub fall_speed: f32,
        pub rise_speed: f32,
        pub rand: bool,
        pub curr_controls: ControlSelection,
        pub filter: f32,
    }

    pub struct SelectionState {
        pub items: Vec<String>,
        pub selected: usize,
    }

    impl SelectionState {
        pub fn new(items: Vec<String>) -> Self {
            Self { items, selected: 0 }
        }

        pub fn next(&mut self) {
            if !self.items.is_empty() {
                self.selected = (self.selected + 1) % self.items.len();
            }
        }

        pub fn prev(&mut self) {
            if !self.items.is_empty() {
                self.selected = if self.selected == 0 {
                    self.items.len() - 1
                } else {
                    self.selected - 1
                };
            }
        }

        pub fn get_selected(&self) -> Option<&String> {
            self.items.get(self.selected)
        }
    }

    pub fn select_host(terminal: &mut Terminal<CrosstermBackend<Stdout>>) -> Result<HostId, Box<dyn Error>> {        
        let hosts  = cpal::available_hosts().into_iter().collect::<Vec<HostId>>();
        let mut state = SelectionState::new(hosts.iter().map(|h| h.name().to_string()).collect::<Vec<String>>());
        terminal.clear()?;

        loop {
            terminal.draw(|f| {
                let size = f.area();
                let block = Block::default().title("Select audio host").borders(Borders::ALL);
                
                let list_items: Vec<ListItem> = state.items.iter().enumerate().map(|(i, name)| {
                    if i == state.selected {
                        ListItem::new(format!("> {}", name))
                    } else {
                        ListItem::new(format!("  {}", name))
                    }
                }).collect();
                let list = List::new(list_items).block(block).style(Style::default());
                f.render_widget(list, size);
            })?;

            if crossterm::event::poll(std::time::Duration::from_millis(100))? {
                if let Event::Key(key) = event::read()? {
                    match key.code {
                        KeyCode::Up | KeyCode::Tab => state.prev(),
                        KeyCode::Down | KeyCode::BackTab => state.next(),
                        KeyCode::Enter => {
                            if let Some(&host_id) = hosts.get(state.selected) {
                                terminal.clear()?;
                                return Ok(host_id);
                            }
                        },
                        KeyCode::Char('q') => {
                            disable_raw_mode()?;
                            execute!(&mut terminal.backend_mut(), LeaveAlternateScreen, DisableMouseCapture)?;
                            terminal.show_cursor()?;
                            std::process::exit(0);
                        }
                        _ => {}
                    }
                }
            }
        }
    }

    pub fn select_device(terminal: &mut Terminal<CrosstermBackend<Stdout>>, host: &Host) -> Result<String, Box<dyn Error>> {
        let mut state = SelectionState::new(host.input_devices()?.map(|d| d.to_string()).collect::<Vec<String>>());
        terminal.clear()?;

        loop {
            terminal.draw(|f| {
                let size = f.area();
                let block = Block::default().title("Select input device").borders(Borders::ALL);  
                let list_items: Vec<ListItem> = state.items.iter().enumerate().map(|(i, name)| {
                    if i == state.selected {
                        ListItem::new(format!("> {}", name))
                    } else {
                        ListItem::new(format!("  {}", name))
                    }
                }).collect();

                let list = ratatui::widgets::List::new(list_items).block(block).style(ratatui::style::Style::default());
                f.render_widget(list, size);
            })?;

            if crossterm::event::poll(std::time::Duration::from_millis(100))? {
                if let Event::Key(key) = event::read()? {
                    match key.code {
                        KeyCode::Up | KeyCode::BackTab => state.prev(),
                        KeyCode::Down | KeyCode::Tab => state.next(),
                        KeyCode::Enter => {
                            if let Some(device_name) = state.get_selected() {
                                terminal.clear()?;
                                return Ok(device_name.clone());
                            }
                        },
                        KeyCode::Char('q') => {
                            disable_raw_mode()?;
                            execute!(&mut terminal.backend_mut(), LeaveAlternateScreen, DisableMouseCapture)?;
                            terminal.show_cursor()?;
                            std::process::exit(0);
                        }
                        _ => {}
                    }
                }
            }
        }
    }

    impl App{
        pub fn new(bars: usize,amp:f32,colors: Vec<MyColor>,is_stereo: bool,rand:bool,filter:f32) -> Self{
            Self { bars, amp, colors, is_stereo,spectrum: vec![0.0; bars],left_spectrum: vec![0.0; bars],right_spectrum: vec![0.0; bars],spectrum_peaks: vec![0.0; bars],left_spectrum_peaks: vec![0.0; bars],right_spectrum_peaks: vec![0.0; bars],fall_speed: 0.15,rise_speed: 0.3,rand,curr_controls:ControlSelection::default(),filter}
        }
    }

    pub fn run_app(terminal:&mut Terminal<CrosstermBackend<Stdout>>,app: Arc<Mutex<App>>) -> Result<(),Box<dyn Error>>{
        let mut last_tick = std::time::Instant::now();
        let tick_rate = Duration::from_millis(8); // 120 FPS

        loop {
            terminal.draw(|f| {
                let app_guard = app.lock().unwrap();
                render_spectrum(f, &app_guard);
            })?;
            let timeout = tick_rate.checked_sub(last_tick.elapsed()).unwrap_or(Duration::from_secs(0));

            if crossterm::event::poll(timeout)? {
                if let Event::Key(key) = event::read()? {
                    let mut app_guard = app.lock().unwrap();
                    handle_input(&mut app_guard, key);
                    if key.code == KeyCode::Char('q') {
                        break;
                    }
                }
            }

            if last_tick.elapsed() >= tick_rate {
                last_tick = std::time::Instant::now();
            }
        }

        disable_raw_mode()?;
        execute!(&mut terminal.backend_mut(),LeaveAlternateScreen,DisableMouseCapture)?;
        terminal.show_cursor()?;
        Ok(())
    }

    fn handle_input(app: &mut App,key: KeyEvent){
        match key.code{
            KeyCode::Left => {
                    match app.curr_controls{
                        ControlSelection::Amp_and_Bars => {
                            app.bars = app.bars.saturating_sub(1);
                            app.spectrum = vec![0.0; app.bars];
                            app.left_spectrum = vec![0.0; app.bars];
                            app.right_spectrum = vec![0.0; app.bars];
                            app.spectrum_peaks = vec![0.0; app.bars];
                            app.left_spectrum_peaks = vec![0.0; app.bars];
                            app.right_spectrum_peaks = vec![0.0; app.bars];
                            if app.rand{
                                app.colors = gen_rand_len(app.bars);
                            }
                            app.colors = expand_to_len(app.colors.clone(), app.bars); 
                        },
                        ControlSelection::Fall_and_Rise => {
                            app.fall_speed = app.fall_speed.sub(0.1).clamp(0.0, 1.0);
                        },
                        _ => {},
                    }
            },
            KeyCode::Char('t') => {
                app.is_stereo = if app.is_stereo {false} else{true}
            },
            KeyCode::Right => {
                    match app.curr_controls{
                        ControlSelection::Amp_and_Bars => {
                            app.bars = app.bars.saturating_add(1);
                            app.spectrum = vec![0.0; app.bars];
                            app.left_spectrum = vec![0.0; app.bars];
                            app.right_spectrum = vec![0.0; app.bars];
                            app.spectrum_peaks = vec![0.0; app.bars];
                            app.left_spectrum_peaks = vec![0.0; app.bars];
                            app.right_spectrum_peaks = vec![0.0; app.bars];
                            if app.rand{
                                app.colors = gen_rand_len(app.bars);
                            }
                            app.colors = expand_to_len(app.colors.clone(), app.bars);
                        },
                        ControlSelection::Fall_and_Rise => {
                            app.fall_speed = app.fall_speed.add(0.1).clamp(0.0, 1.0);
                        },
                        _ => {}
                    }

            },
            KeyCode::Tab => {
                app.curr_controls = app.curr_controls.next();
            },
            KeyCode::BackTab => {
                app.curr_controls = app.curr_controls.prev();
            },
            KeyCode::Down => {
                match app.curr_controls{
                    ControlSelection::Amp_and_Bars => {
                        app.amp = app.amp.sub(0.1).clamp(0.0, 1.0);
                    },
                    ControlSelection::Fall_and_Rise => {
                        app.rise_speed = app.rise_speed.sub(0.1).clamp(0.0,1.0);
                    },
                    _ => {},
                }
            },
            KeyCode::Up => {
                match app.curr_controls{
                    ControlSelection::Amp_and_Bars => {
                        app.amp = app.amp.add(0.1).clamp(0.0, 1.0);
                    },
                    ControlSelection::Fall_and_Rise => {
                        app.rise_speed = app.rise_speed.add(0.1).clamp(0.0,1.0);
                    },
                    _ => {},
                }
            }
            _ => {} 
        }
    }

    fn render_spectrum(f: &mut Frame, app: &App) {
        
        let size = f.area();
        
        if app.is_stereo {
            let chunks = Layout::default().direction(Direction::Horizontal).constraints([Constraint::Percentage(50), Constraint::Percentage(50)]).split(size);            
            render_channel_spectrum(f, chunks[0], &app.left_spectrum, "Left Channel", app, true);
            render_channel_spectrum(f, chunks[1], &app.right_spectrum, "Right Channel", app, false);
        } else {
            render_channel_spectrum(f, size, &app.spectrum, "Audio Spectrum", app, false);
        }
    }
    
    fn render_channel_spectrum(f: &mut Frame, area: ratatui::layout::Rect, spectrum: &[f32], title: &str, app: &App, is_left_channel: bool) {
        let max_width = area.width as usize - 2;
        let available_height = area.height as usize - 2;
        let bar_height = (available_height / app.bars).max(1);
        let mut lines = Vec::new();
        
        for bar_idx in 0..app.bars {
            let magnitude = spectrum.get(bar_idx).copied().unwrap_or(0.0);
            let normalized_width = ((magnitude + (magnitude * app.amp)) as usize).min(max_width);
            let color = app.colors.get(bar_idx).copied().unwrap_or_default();
            
            let bar_char = "█";
            let bar_str = bar_char.repeat(normalized_width.max(1));
            
            let mut spans = Vec::new();
            
            if is_left_channel {
                let padding = " ".repeat((max_width - normalized_width).max(0));
                spans.push(Span::styled(padding, Style::default()));
                spans.push(Span::styled(bar_str, Style::default().fg(Color::Rgb(color.r, color.g, color.b))));
            } else {
                spans.push(Span::styled(bar_str, Style::default().fg(Color::Rgb(color.r, color.g, color.b))));
                let padding = " ".repeat((max_width - normalized_width).max(0));
                spans.push(Span::styled(padding, Style::default()));
            }
            
            for _ in 0..bar_height {
                lines.push(Line::from(spans.clone()));
            }
        }
        
        let paragraph = Paragraph::new(lines).block(Block::default().borders(Borders::ALL).title(format!("{} | Controls:{} Amp({:.2}) Bars({}) ",title,app.curr_controls.name(),app.amp,app.bars)).title_bottom(format!("FallSpeed({:.2}) RiseSpeed({:.2})",app.fall_speed,app.rise_speed))).wrap(Wrap { trim: false });
        f.render_widget(paragraph, area);
    }
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 49,920 bytes; 1,949 lines; SHA-256 `4ea2618ce993dd99df3bbf0539641b4852cd3ced41ee8d9af7457ca0bdb1096f`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "FFsynTh"
version = "0.1.0"
dependencies = [
 "cpal",
 "crossterm 0.29.0",
 "ctrlc",
 "once_cell",
 "rand",
 "ratatui",
 "ringbuf",
 "rustfft",
 "signal-hook",
]

[[package]]
name = "aho-corasick"
version = "1.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c982642fa9e8606056828ee9a8505737230110bb1099153c79efe865c59d12ba"
dependencies = [
 "memchr",
]

[[package]]
name = "allocator-api2"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "683d7910e743518b0e34f1186f92494becacb047c7b6bf616c96772180fef923"

[[package]]
name = "alsa"
version = "0.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "812947049edcd670a82cd5c73c3661d2e58468577ba8489de58e1a73c04cbd5d"
dependencies = [
 "alsa-sys",
 "bitflags",
 "cfg-if",
 "libc",
]

[[package]]
name = "alsa-sys"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ad7569085a265dd3f607ebecce7458eaab2132a84393534c95b18dcbc3f31e04"
dependencies = [
 "libc",
 "pkg-config",
]

[[package]]
name = "annotate-snippets"
version = "0.11.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "710e8eae58854cdc1790fcb56cca04d712a17be849eeb81da2a724bf4bae2bc4"
dependencies = [
 "anstyle",
 "unicode-width 0.2.0",
]

[[package]]
name = "anstyle"
version = "1.0.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "940b3a0ca603d1eade50a4846a2afffd5ef57a9feac2c0e2ec2e14f9ead76000"

[[package]]
name = "autocfg"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"

[[package]]
name = "bindgen"
version = "0.72.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "993776b509cfb49c750f11b8f07a46fa23e0a1386ffc01fb1e7d343efc387895"
dependencies = [
 "annotate-snippets",
 "bitflags",
 "cexpr",
 "clang-sys",
 "itertools",
 "proc-macro2",
 "quote",
 "regex",
 "rustc-hash",
 "shlex 1.3.0",
 "syn 2.0.119",
]

[[package]]
name = "bitflags"
version = "2.13.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b588b76d00fde79687d7646a9b5bdf3cc0f655e0bbd080335a95d7e96f3587da"

[[package]]
name = "block2"
version = "0.6.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cdeb9d870516001442e364c5220d3574d2da8dc765554b4a617230d33fa58ef5"
dependencies = [
 "objc2",
]

[[package]]
name = "bumpalo"
version = "3.20.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72f5acc6cb2ba439de613abc23857ec3d78374d8ed5ac84e9d11336e87da8649"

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
version = "1.4.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "005ec2760ca554fae18df7a11195552ec576cd665632a881bc011d5bb2fd4d80"
dependencies = [
 "find-msvc-tools",
 "shlex 2.0.1",
]

[[package]]
name = "cexpr"
version = "0.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6fac387a98bb7c37292057cffc56d62ecb629900026402633ae9160df93a8766"
dependencies = [
 "nom 7.1.3",
]

[[package]]
name = "cfg-expr"
version = "0.20.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fe4ece8474b5f766c63426647e7b4b316b67431ade1036a8313cee24a03ae917"
dependencies = [
 "smallvec",
 "target-lexicon",
]

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "cfg_aliases"
version = "0.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f079e83a288787bcd14a6aea84cee5c87a67c5a3e660c30f557a3d24761b3527"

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
name = "cookie-factory"
version = "0.3.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9885fa71e26b8ab7855e2ec7cae6e9b380edff76cd052e07c683a0319d51b3a2"

[[package]]
name = "coreaudio-rs"
version = "0.14.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7d5d7dca3ebcf65a035582c9ad4385371a9d9ee6537474d2a278f4e1e475bb58"
dependencies = [
 "bitflags",
 "libc",
 "objc2-audio-toolbox",
 "objc2-core-audio",
 "objc2-core-audio-types",
 "objc2-core-foundation",
]

[[package]]
name = "cpal"
version = "0.18.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6f02e8d0327b42d3e2e4ab2119af397344eb9fc54a34bf0ddeaa1277af8681f1"
dependencies = [
 "alsa",
 "block2",
 "coreaudio-rs",
 "dasp_sample",
 "jni",
 "js-sys",
 "libc",
 "mach2",
 "ndk",
 "ndk-context",
 "num-derive",
 "num-traits",
 "objc2",
 "objc2-audio-toolbox",
 "objc2-avf-audio",
 "objc2-core-audio",
 "objc2-core-audio-types",
 "objc2-core-foundation",
 "objc2-foundation",
 "pipewire",
 "web-sys",
 "windows",
 "windows-core",
]

[[package]]
name = "crossbeam-utils"
version = "0.8.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a31eee39dddec8330830986fcd7625edb5a24ec90ea038215273bbc3adb08ac6"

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
 "bitflags",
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
name = "ctrlc"
version = "3.5.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e0b1fab2ae45819af2d0731d60f2afe17227ebb1a1538a236da84c93e9a60162"
dependencies = [
 "dispatch2",
 "nix",
 "windows-sys 0.61.2",
]

[[package]]
name = "darling"
version = "0.24.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed17f5901b6630b993ca003def43f2f8ef4014fc13b047b57aad617ff32bc2ec"
dependencies = [
 "darling_core",
 "darling_macro",
]

[[package]]
name = "darling_core"
version = "0.24.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6837e2cf7485aaae18f86181d2f0e9a7ed297a025e220aeabf63fdebd3a2ddff"
dependencies = [
 "ident_case",
 "proc-macro2",
 "quote",
 "strsim",
 "syn 3.0.5",
]

[[package]]
name = "darling_macro"
version = "0.24.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2ac7135c3ef02b2f7833bbeb1be5ba7f966dcde8a87c6b87f65a778d71a02785"
dependencies = [
 "darling_core",
 "quote",
 "syn 3.0.5",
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
name = "dispatch2"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e0e367e4e7da84520dedcac1901e4da967309406d1e51017ae1abfb97adbd38"
dependencies = [
 "bitflags",
 "block2",
 "libc",
 "objc2",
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
version = "1.18.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "252afb9ae5eaa683babdc6a068b3f5726eb19e05070c731f9b2a23a7c3e8ed34"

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
name = "find-msvc-tools"
version = "0.1.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3e0f1c7c3a72c66fd80abe965175f7523475c0489a87d3ff9d6e8c87d87a9d2d"

[[package]]
name = "foldhash"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d9c4f5dac5e15c24eb999c26181a6ca40b39fe946cbe4c263c7209467bc83af2"

[[package]]
name = "futures-core"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92d699e522242e69e3003b94ecc1f960f3a5e015aa7c5d7486e65ad01dd94f5e"

[[package]]
name = "futures-task"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cd417de3d1d015fc3bfd2b1ea46dfc7bab72ef86f1cc7cc9c78e728b34a6d1fd"

[[package]]
name = "futures-util"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0d50a92467f8ba5dd6e3ee5d4bd04d73ab2e4e1c44474a0674821dfce14b79bc"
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
 "r-efi",
 "wasip2",
]

[[package]]
name = "glob"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e4eba85ea1d0a966a983acd07deee566e67395d2d96b6fb39e62b5a833f1eb0b"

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
name = "ident_case"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9e0384b61958566e926dc50660321d12159025e767c18e043daf26b70104c39"

[[package]]
name = "indexmap"
version = "2.14.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cc4e190f5d26ca7051642629da2c52fc03bde85a03197c99408dcd291734c855"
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
 "syn 3.0.5",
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
name = "jni"
version = "0.22.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5efd9a482cf3a427f00d6b35f14332adc7902ce91efb778580e180ff90fa3498"
dependencies = [
 "cfg-if",
 "combine",
 "jni-macros",
 "jni-sys 0.4.1",
 "log",
 "simd_cesu8",
 "thiserror 2.0.20",
 "walkdir",
 "windows-link",
]

[[package]]
name = "jni-macros"
version = "0.22.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a00109accc170f0bdb141fed3e393c565b6f5e072365c3bd58f5b062591560a3"
dependencies = [
 "proc-macro2",
 "quote",
 "rustc_version",
 "simd_cesu8",
 "syn 2.0.119",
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
name = "js-sys"
version = "0.3.105"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ce57d20d1ea864ce2ac172ab472d409214f4fd359f0b2a2775abdf522e2af99e"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

[[package]]
name = "libc"
version = "0.2.189"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3eaf3ede3fee6db1a4c2ee091bf8a8b4dccdc6d17f656fb07896ee72867612f2"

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
name = "libspa"
version = "0.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "882f7427e7989dcc9d388b7f05c4630390a1d7696f9ffa469cd4a7a48f0b4c40"
dependencies = [
 "bitflags",
 "cc",
 "cookie-factory",
 "libc",
 "libspa-sys",
 "nom 8.0.0",
 "rustix 1.1.4",
 "system-deps",
]

[[package]]
name = "libspa-sys"
version = "0.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3b6e17bdaf63ed0d5e4144022624032b41fd9733112e8c74ac26fc9bf1291924"
dependencies = [
 "bindgen",
 "cc",
 "system-deps",
]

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
version = "0.4.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f9f8bd3e56ce4dfc153cf470fffbfa98c7620958b312ca5c3a4b8d5181fd13c6"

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
version = "0.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dae608c151f68243f2b000364e1f7b186d9c29845f7d2d85bd31b9ad77ad552b"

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
name = "mio"
version = "1.2.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4b18443e9c262bfe8fa82f51666e2642c53393f7e5c27b3e1aeab922cff5b9d8"
dependencies = [
 "libc",
 "log",
 "wasi",
 "windows-sys 0.61.2",
]

[[package]]
name = "ndk"
version = "0.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c3f42e7bbe13d351b6bead8286a43aac9534b82bd3cc43e47037f012ebfd62d4"
dependencies = [
 "bitflags",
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
version = "0.6.0+11769913"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ee6cda3051665f1fb8d9e08fc35c96d5a244fb1be711a03b71118828afc9a873"
dependencies = [
 "jni-sys 0.3.1",
]

[[package]]
name = "nix"
version = "0.31.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf20d2fde8ff38632c426f1165ed7436270b44f199fc55284c38276f9db47c3d"
dependencies = [
 "bitflags",
 "cfg-if",
 "cfg_aliases",
 "libc",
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
name = "num-complex"
version = "0.4.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "73f88a1307638156682bada9d7604135552957b7818057dcef22705b4d509495"
dependencies = [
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
version = "0.1.47"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7ce2d95d4b3734dc35aa2f45e1aa22cd416814592a4f9d9205e11affd5b8e10b"
dependencies = [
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
name = "objc2"
version = "0.6.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3a12a8ed07aefc768292f076dc3ac8c48f3781c8f2d5851dd3d98950e8c5a89f"
dependencies = [
 "objc2-encode",
]

[[package]]
name = "objc2-audio-toolbox"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6948501a91121d6399b79abaa33a8aa4ea7857fe019f341b8c23ad6e81b79b08"
dependencies = [
 "bitflags",
 "libc",
 "objc2",
 "objc2-core-audio",
 "objc2-core-audio-types",
 "objc2-core-foundation",
 "objc2-foundation",
]

[[package]]
name = "objc2-avf-audio"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "13a380031deed8e99db00065c45937da434ca987c034e13b87e4441f9e4090be"
dependencies = [
 "bitflags",
 "objc2",
 "objc2-foundation",
]

[[package]]
name = "objc2-core-audio"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e1eebcea8b0dbff5f7c8504f3107c68fc061a3eb44932051c8cf8a68d969c3b2"
dependencies = [
 "dispatch2",
 "objc2",
 "objc2-core-audio-types",
 "objc2-core-foundation",
 "objc2-foundation",
]

[[package]]
name = "objc2-core-audio-types"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5a89f2ec274a0cf4a32642b2991e8b351a404d290da87bb6a9a9d8632490bd1c"
dependencies = [
 "bitflags",
 "objc2",
]

[[package]]
name = "objc2-core-foundation"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2a180dd8642fa45cdb7dd721cd4c11b1cadd4929ce112ebd8b9f5803cc79d536"
dependencies = [
 "bitflags",
 "block2",
 "dispatch2",
 "libc",
 "objc2",
]

[[package]]
name = "objc2-encode"
version = "4.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ef25abbcd74fb2609453eb695bd2f860d389e457f67dc17cafc8b8cbc89d0c33"

[[package]]
name = "objc2-foundation"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e3e0adef53c21f888deb4fa59fc59f7eb17404926ee8a6f59f5df0fd7f9f3272"
dependencies = [
 "bitflags",
 "block2",
 "libc",
 "objc2",
 "objc2-core-foundation",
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
name = "pin-project-lite"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a89322df9ebe1c1578d689c92318e070967d1042b512afbe49518723f4e6d5cd"

[[package]]
name = "pipewire"
version = "0.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bde71084c4e25959d68f1ea54daa75e5ecdb338e5caf0b5510143b79baa32d5c"
dependencies = [
 "bitflags",
 "libc",
 "libspa",
 "libspa-sys",
 "pipewire-sys",
 "rustix 1.1.4",
]

[[package]]
name = "pipewire-sys"
version = "0.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9ce653f53e63e5b93853218092ee9a8906a5d082c92f3f1db26316955dd63ce0"
dependencies = [
 "bindgen",
 "libspa-sys",
 "system-deps",
]

[[package]]
name = "pkg-config"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f6b464fbc74e149a392436b17d523f769e057cb6877f6a5c4618bc6f11800548"

[[package]]
name = "portable-atomic"
version = "1.15.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "05c8b63e8d9609db387f0324918f81d68fe27748f084ef092fb35954d0539a85"

[[package]]
name = "portable-atomic-util"
version = "0.2.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "10ab3eb7f3becc3a1cbc4f2c6f20267996cfc1a6467a873763411b136a122715"
dependencies = [
 "portable-atomic",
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
name = "primal-check"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc0d895b311e3af9902528fbb8f928688abbd95872819320517cc24ca6b2bd08"
dependencies = [
 "num-integer",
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
name = "ratatui"
version = "0.29.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "eabd94c2f37801c20583fc49dd5cd6b0ba68c716787c2dd6ed18571e1e63117b"
dependencies = [
 "bitflags",
 "cassowary",
 "compact_str",
 "crossterm 0.28.1",
 "indoc",
 "instability",
 "itertools",
 "lru",
 "paste",
 "strum",
 "unicode-segmentation",
 "unicode-truncate",
 "unicode-width 0.2.0",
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
name = "ringbuf"
version = "0.4.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fe47b720588c8702e34b5979cb3271a8b1842c7cb6f57408efa70c779363488c"
dependencies = [
 "crossbeam-utils",
 "portable-atomic",
 "portable-atomic-util",
]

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
name = "rustfft"
version = "6.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "21db5f9893e91f41798c88680037dba611ca6674703c1a18601b01a72c8adb89"
dependencies = [
 "num-complex",
 "num-integer",
 "num-traits",
 "primal-check",
 "strength_reduce",
 "transpose",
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
 "linux-raw-sys 0.4.15",
 "windows-sys 0.59.0",
]

[[package]]
name = "rustix"
version = "1.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6fe4565b9518b83ef4f91bb47ce29620ca828bd32cb7e408f0062e9930ba190"
dependencies = [
 "bitflags",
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
 "syn 3.0.5",
]

[[package]]
name = "serde_spanned"
version = "1.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6662b5879511e06e8999a8a235d848113e942c9124f211511b16466ee2995f26"
dependencies = [
 "serde_core",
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
name = "simd_cesu8"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "11031e251abf8611c80f460e19dbdeb54a66db918e49c65a7065b46ac7aec520"
dependencies = [
 "rustc_version",
 "simdutf8",
]

[[package]]
name = "simdutf8"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e3a9fe34e3e7a50316060351f37187a3f546bce95496156754b601a5fa71b76e"

[[package]]
name = "slab"
version = "0.4.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c790de23124f9ab44544d7ac05d60440adc586479ce501c1d6d7da3cd8c9cf5"

[[package]]
name = "smallvec"
version = "1.16.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9be42f50aa861c555654aa3a37f52f4b1074bacf4e48fe0ef7fa584e80f1f0f"

[[package]]
name = "static_assertions"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a2eb9349b6444b326872e140eb1cf5e7c522154d69e7a0ffb0fb81c06b37543f"

[[package]]
name = "strength_reduce"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fe895eb47f22e2ddd4dabc02bce419d2e643c8e3b585c78158b349195bc24d82"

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
version = "3.0.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "12df2e0110f65b775f769bb17ef989067a1d931b2eb822bd4346631eeada89f9"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "system-deps"
version = "7.0.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "396a35feb67335377e0251fcbc1092fc85c484bd4e3a7a54319399da127796e7"
dependencies = [
 "cfg-expr",
 "heck",
 "pkg-config",
 "toml",
 "version-compare",
]

[[package]]
name = "target-lexicon"
version = "0.13.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "adb6935a6f5c20170eeceb1a3835a49e12e19d792f6dd344ccc76a985ca5a6ca"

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
 "syn 3.0.5",
]

[[package]]
name = "toml"
version = "1.1.5+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "12c0ba9680044b4ce98d391a62094047eada0d64860b80166c39f4a6b5640785"
dependencies = [
 "indexmap",
 "serde_core",
 "serde_spanned",
 "toml_datetime",
 "toml_parser",
 "toml_writer",
 "winnow",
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
name = "toml_writer"
version = "1.1.2+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7d56353a2a665ad0f41a421187180aab746c8c325620617ad883a99a1cbe66d2"

[[package]]
name = "transpose"
version = "0.2.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ad61aed86bc3faea4300c7aee358b4c6d0c8d6ccc36524c96e4c92ccf26e77e"
dependencies = [
 "num-integer",
 "strength_reduce",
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
name = "version-compare"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "03c2856837ef78f57382f06b2b8563a2f512f7185d732608fd9176cb3b8edf0e"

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
version = "0.2.128"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "aecb87a33d3b0c5e3b7aa46336eaf486cffafbd281b195e4c8b80d50df2351bf"
dependencies = [
 "cfg-if",
 "once_cell",
 "rustversion",
 "wasm-bindgen-macro",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-macro"
version = "0.2.128"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a690d511e3c1a8b3a55e33511e3c2c00c78415cd23650f32b808627f5696b9ed"
dependencies = [
 "quote",
 "wasm-bindgen-macro-support",
]

[[package]]
name = "wasm-bindgen-macro-support"
version = "0.2.128"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "411e4887f0071ef2d2164a9d5fdf2d20efbef78fccd3a78b0c10a1dc5295e48a"
dependencies = [
 "bumpalo",
 "proc-macro2",
 "quote",
 "syn 3.0.5",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-shared"
version = "0.2.128"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "81941cd78d0c92026c33e5e01312845a4cb1e9af3407f9134b100dd03144103e"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "web-sys"
version = "0.3.105"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9fbddc4a036f00ec4f18c83445bd3115cb306a91da554919a099d9222fe4a7f8"
dependencies = [
 "js-sys",
 "wasm-bindgen",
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
version = "0.62.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "527fadee13e0c05939a6a05d5bd6eec6cd2e3dbd648b9f8e447c6518133d8580"
dependencies = [
 "windows-collections",
 "windows-core",
 "windows-future",
 "windows-numerics",
]

[[package]]
name = "windows-collections"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "23b2d95af1a8a14a3c7367e1ed4fc9c20e0a26e79551b1454d72583c97cc6610"
dependencies = [
 "windows-core",
]

[[package]]
name = "windows-core"
version = "0.62.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b8e83a14d34d0623b51dce9581199302a221863196a1dde71a7663a4c2be9deb"
dependencies = [
 "windows-implement",
 "windows-interface",
 "windows-link",
 "windows-result",
 "windows-strings",
]

[[package]]
name = "windows-future"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e1d6f90251fe18a279739e78025bd6ddc52a7e22f921070ccdc67dde84c605cb"
dependencies = [
 "windows-core",
 "windows-link",
 "windows-threading",
]

[[package]]
name = "windows-implement"
version = "0.60.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "053e2e040ab57b9dc951b72c264860db7eb3b0200ba345b4e4c3b14f67855ddf"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "windows-interface"
version = "0.59.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3f316c4a2570ba26bbec722032c4099d8c8bc095efccdc15688708623367e358"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "windows-link"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f0805222e57f7521d6a62e36fa9163bc891acd422f971defe97d64e70d0a4fe5"

[[package]]
name = "windows-numerics"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6e2e40844ac143cdb44aead537bbf727de9b044e107a0f1220392177d15b0f26"
dependencies = [
 "windows-core",
 "windows-link",
]

[[package]]
name = "windows-result"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7781fa89eaf60850ac3d2da7af8e5242a5ea78d1a11c49bf2910bb5a73853eb5"
dependencies = [
 "windows-link",
]

[[package]]
name = "windows-strings"
version = "0.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7837d08f69c77cf6b07689544538e017c1bfcf57e34b4c0ff58e6c2cd3b37091"
dependencies = [
 "windows-link",
]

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
name = "windows-threading"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3949bd5b99cafdf1c7ca86b43ca564028dfe27d66958f2470940f73d86d75b37"
dependencies = [
 "windows-link",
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
name = "zerocopy"
version = "0.8.57"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d35102a9f36d089ccae9e4c6802bc118be4487b80aaffc0ab4e0cf5ce92d2873"
dependencies = [
 "zerocopy-derive",
]

[[package]]
name = "zerocopy-derive"
version = "0.8.57"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "146c01f5ab44258da43cf276c74a2763db2ff3969c9c652c3f2de07041d0b2bc"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]
```
