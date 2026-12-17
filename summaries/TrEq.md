# TrEq — Project context archive

> Generated 2026-12-18 from `Projects/TrEq`. Complete included text files are embedded below.

## Project metadata

- Name: `TrEq`
- Greek sin: omega
- Era: IV — The Sins of the Finality
- Sin: Omega
- Subtitle: A Rust terminal equalizer project with hierarchical filter profiles and a live CPAL audio-processing path.
- Description: TrEq combines a Ratatui profile editor with a CPAL input/output pipeline. Profiles contain named EQ nodes and bands; the model supports parent-child node graphs, point or range frequencies, preamp, and seven biquad filter types. The audio path selects a host and devices, moves samples through ring buffers, and applies stateful filters in a worker thread.
- GitHub repository: https://github.com/IhitplayzYT/TrEq
- Technology stack: Rust, CPAL, PipeWire, Ratatui, Crossterm, ringbuf, Serde JSON, Biquad DSP
- Source directory: `Projects/TrEq/`
- Included readable files: 16 (202,403 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
TrEq/
  .env [excluded; 0 bytes]
  .Eqfiles/
  .Eqfiles/bass.json
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/Dao.rs
  src/filters.rs
  src/helper.rs
  src/input.rs
  src/main.rs
  src/models.rs
  src/processing.rs
  src/render.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 151,936 bytes across files.
- `target/` — pruned directory; 1,179,576,665 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# TrEq - Terminal Equalizer for PipeWire

A highly customizable, hierarchically cascaded configuration TUI application for creating and managing EQ (Equalizer) nodes in PipeWire audio graphs.

## Why TrEq?

TrEq provides a powerful terminal-based interface for designing complex audio equalizer chains with hierarchical node structures. Unlike traditional EQ tools that offer linear band configurations, TrEq allows you to:

- **Cascade EQ nodes hierarchically** - Build complex filter chains by nesting EQ nodes within each other
- **Design with precision** - Support for multiple filter types (Peaking, LowShelf, HighShelf, LowPass, HighPass, BandPass, Notch)
- **Point and range frequencies** - Define bands at specific frequencies or across frequency ranges
- **Persistent configurations** - Save and load EQ profiles as JSON files
- **Real-time biquad processing** - Built-in biquad filter implementation with coefficient calculation
- **Terminal-based workflow** - Efficient, keyboard-driven interface using ratatui TUI framework

TrEq is ideal for audio engineers, developers working with PipeWire, and anyone who needs fine-grained control over audio equalization in a Linux environment.

## Features

- **Hierarchical EQ Node Structure**: Create parent-child relationships between EQ nodes for complex signal processing chains
- **Multiple Filter Types**: 
  - Peaking
  - LowShelf
  - HighShelf
  - LowPass
  - HighPass
  - BandPass
  - Notch
- **Flexible Frequency Definition**: Support for both point frequencies and frequency ranges
- **Biquad Filter Implementation**: Accurate digital filter coefficients calculation and processing
- **Configuration Persistence**: Save/load EQ profiles as JSON files
- **CLI Interface**: Command-line argument parsing for profile selection and debug mode
- **Modular Architecture**: Clean separation of concerns with dedicated modules for models, DAO, filters, rendering, and input handling

## Dependencies

### Runtime Dependencies
- **PipeWire**: Audio server (required for the target use case)
- **Linux OS**: The application is designed for Linux environments

### Build Dependencies (Cargo.toml)
- `uuid` (v1.0.0) - UUID generation for unique identifiers
- `serde` (v1) - Serialization/deserialization framework
- `serde_json` (v1) - JSON serialization support
- `ratatui` (v0.29) - Terminal UI framework
- `ratatui-sci-fi` (v0.2.1) - Sci-fi themed TUI widgets
- `anyhow` (v1) - Error handling
- `crossterm` (v0.29) - Cross-platform terminal manipulation

## Installation

### Prerequisites
Ensure you have Rust installed on your system:
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

### Build from Source
```bash
# Clone the repository
git clone <repository-url>
cd TrEq

# Build the project
cargo build --release

# The binary will be available at target/release/TrEq
```

### Development Build
```bash
cargo build
```

## Usage

### Command-Line Interface

```bash
# Run with default settings
./target/release/TrEq

# Run in debug mode (prints CLI arguments)
./target/release/TrEq -d
./target/release/TrEq --debug

# Load a specific EQ profile
./target/release/TrEq --profile=my_profile.json
./target/release/TrEq -p=my_profile.json

# Specify custom profiles directory
./target/release/TrEq --db_path=/path/to/profiles
./target/release/TrEq -db=/path/to/profiles

# Show help
./target/release/TrEq -h
./target/release/TrEq --help
```

### CLI Arguments

| Flag | Long Form | Description |
|------|-----------|-------------|
| `-d`, `--debug` | Enable debug mode (prints parsed arguments) |
| `-h`, `--help` | Display help information |
| `-p=`, `--profile=` | Load a specific EQ profile from file |
| `-db=`, `--db_path=` | Set custom directory for profile storage |

### Default Behavior

- **Profiles Directory**: `.Eqfiles/` in the current working directory
- **Profile Format**: JSON files containing serialized `EqProfile` structures
- **Auto-creation**: The profiles directory is created automatically if it doesn't exist

## Project Structure

```
TrEq/
├── src/
│   ├── main.rs          # Entry point and CLI argument parsing
│   ├── models.rs        # Core data structures (EqProfile, EqNode, EqBand, filters)
│   ├── Dao.rs           # Data access object for profile persistence
│   ├── filters.rs       # Biquad filter implementation and processing
│   ├── helper.rs        # CLI helper and argument parsing
│   ├── input.rs         # Input handling (TUI keyboard events)
│   ├── render.rs        # TUI rendering logic
│   └── processing.rs    # Audio processing pipeline
├── Cargo.toml           # Project dependencies and metadata
├── LICENSE              # GPL-3.0 license
└── README.md            # This file
```

## Core Concepts

### EqProfile
The top-level container for an equalizer configuration. Contains:
- Unique ID
- Profile name
- Preamp gain (optional)
- Root EQ node (hierarchical tree structure)
- Map of all nodes for quick lookup

### EqNode
A single EQ node in the hierarchical structure. Each node can:
- Contain multiple EQ bands
- Have child nodes (creating cascaded processing chains)
- Be enabled/disabled independently
- Store metadata (name, ID)

### EqBand
An individual frequency band with:
- Filter type (Peaking, LowShelf, etc.)
- Frequency (point or range)
- Gain value
- Q factor (bandwidth)
- Sample rate
- Enable/disable state

### Biquad Filters
Digital biquad filter implementation with:
- Coefficient calculation for all filter types
- Direct Form II transposed structure
- Stateful processing (maintains past samples)
- Layer processing for cascaded filters

## Examples

### Creating a Simple EQ Profile

```rust
use crate::models::models::{EqProfile, EqNode, EqBand, EqFilter, Freq};

// Create a new profile
let mut profile = EqProfile::new("My EQ Profile", Some(0.0));

// Create a root node
let root_node = EqNode::new(Some("Root EQ".to_string()));

// Add bands to the node
root_node.add_band(
    Freq::Point(1000), 
    Some(EqFilter::Peaking), 
    Some(3.0), 
    48000, 
    1.0
);

root_node.add_band(
    Freq::Point(100), 
    Some(EqFilter::LowShelf), 
    Some(2.0), 
    48000, 
    0.7
);

// Add node to profile
profile.add_node(None, root_node);

// Finalize the profile
profile.finalize();
```

### Hierarchical Node Structure

```rust
// Create parent node
let parent_node = EqNode::new(Some("Parent EQ".to_string()));
parent_node.add_band(Freq::Point(1000), Some(EqFilter::Peaking), Some(2.0), 48000, 1.0);

// Create child node
let child_node = EqNode::new(Some("Child EQ".to_string()));
child_node.add_band(Freq::Point(5000), Some(EqFilter::HighShelf), Some(-1.5), 48000, 0.5);

// Add child to parent
let child_id = child_node.id;
profile.add_node(Some(parent_node.id), child_node);

// The child node will be processed after the parent node
```

### Using the DAO for Persistence

```rust
use crate::Dao::dao::Dao;

// Initialize DAO with directory
let dao = Dao::new(".Eqfiles/".to_string());

// Save a profile
dao.create_config("my_profile.json", &profile).unwrap();

// Load all available configurations
let mut dao = Dao::new(".Eqfiles/".to_string());
dao.load_all_confs();

// Load a specific profile
if let Some(loaded_profile) = dao.load_conf("my_profile.json").unwrap() {
    println!("Loaded profile: {}", loaded_profile.get_name());
}

// Delete a profile
dao.delete_conf("old_profile.json").unwrap();
```

### Biquad Filter Processing

```rust
use crate::filters::filters::{Biquad, EqFilter, Freq};

// Create a biquad filter
let mut biquad = Biquad::new(
    EqFilter::Peaking,
    Freq::Point(1000),
    48000,
    1.0,
    Some(3.0)
);

// Process audio samples
let input_sample = 0.5f32;
let output_sample = biquad.biquad_pass_mut(input_sample);

// Reset filter state
biquad.reset();

// Layer multiple biquads
let mut biquads = vec![
    Biquad::new(EqFilter::LowShelf, Freq::Point(100), 48000, 0.7, Some(2.0)),
    Biquad::new(EqFilter::Peaking, Freq::Point(1000), 48000, 1.0, Some(3.0)),
    Biquad::new(EqFilter::HighShelf, Freq::Point(5000), 48000, 0.5, Some(-1.5)),
];

let processed = Biquad::layer_biquad_pass(input_sample, &mut biquads);
```

### Filter Types Reference

| Filter Type | Description | Typical Use Case |
|-------------|-------------|------------------|
| **Peaking** | Boost or cut a frequency range | EQ adjustments, tone shaping |
| **LowShelf** | Boost or cut all frequencies below a point | Bass enhancement, warmth |
| **HighShelf** | Boost or cut all frequencies above a point | Airiness, brilliance |
| **LowPass** | Attenuate frequencies above a cutoff | Anti-aliasing, removing highs |
| **HighPass** | Attenuate frequencies below a cutoff | Removing rumble, DC offset |
| **BandPass** | Allow only a specific frequency range | Isolating frequency bands |
| **Notch** | Attenuate a very narrow frequency range | Removing hum, feedback |

## Configuration File Format

EQ profiles are stored as JSON files with the following structure:

```json
{
  "id": "uuid-v4",
  "name": "My EQ Profile",
  "preamp": 0.0,
  "root": {
    "id": "uuid-v4",
    "name": "Root EQ",
    "enabled": true,
    "bands": [
      {
        "id": "uuid-v4",
        "enabled": true,
        "filter": "Peaking",
        "sample_rate": 48000,
        "q": 1.0,
        "freq": {"Point": 1000},
        "gain": 3.0
      }
    ],
    "children": [],
    "band_map": {}
  },
  "nodes": {}
}
```

## Development

### Running Tests
```bash
cargo test
```

### Checking Code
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

## License

This project is licensed under GPL-3.0-only. See the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust best practices
- All tests pass
- New features include documentation
- Commits are clear and descriptive

## Roadmap

- [ ] Complete TUI implementation with interactive node/band editing
- [ ] Add real-time audio processing integration with PipeWire
- [ ] Implement preset library with common EQ curves
- [ ] Add frequency response visualization
- [ ] Support for importing/exporting EQ profiles from other tools
- [ ] Add configuration validation and error handling
- [ ] Implement undo/redo functionality
- [ ] Add keyboard shortcuts reference in TUI

## Troubleshooting

### Build Errors
If you encounter build errors, ensure:
- Rust toolchain is up to date: `rustup update`
- All dependencies are available: `cargo fetch`

### Runtime Issues
- Ensure PipeWire is running: `systemctl --user status pipewire`
- Check that the profiles directory exists and is writable
- Use debug mode (`-d`) to inspect CLI argument parsing

## Acknowledgments

Built with:
- [Ratatui](https://github.com/ratatui-org/ratatui) - TUI framework
- [Ratatui Sci-Fi](https://github.com/ratatui-org/ratatui-sci-fi) - Sci-fi themed widgets
- [PipeWire](https://pipewire.org/) - Audio server

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 74,457 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/Dao.rs`
- 1: `pub mod dao{`
- 7: `pub struct Dao{`
- 13: `impl Dao{`
- 15: `pub fn new(dir: String) -> Self{`
- 23: `pub fn load_all_confs(&mut self){`
- 33: `pub fn load_conf(&self,name: &str) -> Result<Option<EqProfile>,Box<dyn Error>>{`
- 38: `pub fn contains_config(&self,name: &str) -> bool{`
- 42: `pub fn create_config(&self,fname: &str,prof: &EqProfile) -> Result<(),Box<dyn Error>>{`
- 48: `pub fn delete_conf(&self,name: &str) -> Result<(),Box<dyn Error>>{`

### `src/filters.rs`
- 1: `pub mod filters{`
- 8: `pub struct BiquadMesh{`
- 12: `impl BiquadMesh{`
- 16: `pub struct BiquadNode{`
- 21: `impl BiquadNode{`
- 22: `pub fn new(filter: EqFilter, freq: Freq, sample_rate: usize, q: f64, gain: Option<f64>) -> Self{`
- 26: `pub fn process(&mut self, x: f32) -> f32 {`
- 30: `pub fn get_id(&self) -> Uuid {`
- 34: `pub fn get_biquad(&self) -> &Biquad {`
- 38: `pub fn get_biquad_mut(&mut self) -> &mut Biquad {`
- 43: `pub struct Biquad{`
- 55: `impl Biquad{`
- 56: `pub fn new(filter: EqFilter,freq: Freq,sample_rate: usize,q: f64,gain: Option<f64>) -> Self{`
- 78: `pub fn reset(&mut self) {`
- 85: `pub fn set_coefficients(&mut self, b0: f32, b1: f32, b2: f32, a1: f32, a2: f32) {`
- 93: `pub fn get_coeffs(&self) -> (f32, f32, f32, f32, f32) {`
- 97: `pub fn get_coeffs_mut(&mut self) -> (&mut f32,&mut f32,&mut f32,&mut f32,&mut f32) {`
- 101: `fn calculate_coefficients(filter: EqFilter, freq: f64, sample_rate: f64, q: f64, gain: f64) -> (f32, f32, f32, f32, f32, f32) {`
- 137: `pub fn biquad_pass_mut(&mut self, x: f32) -> f32{`
- 146: `pub fn biquad_pass(&self, x: f32) -> f32{`
- 151: `pub fn layer_biquad_pass(mut x:f32,biquads:&mut Vec<Biquad>) -> f32{`
- 160: `type Biquad_weights = (f32,f32,f32,f32,f32);`
- 161: `type Y_Past = (f32,f32);`
- 162: `type X_Past = (f32,f32);`
- 164: `pub fn layer_biquad_pass(mut x:f32,x_past: &Vec<X_Past>,y_past:&Vec<Y_Past>,biquads: &Vec<Biquad_weights>) -> f32{`
- 175: `pub fn running_biquad_pass(mut x:f32,mut x_1: f32,mut x_2:f32,mut y_1:f32,mut y_2:f32,biquads: &Vec<Biquad_weights>) -> f32{`
- 188: `pub fn biquad_pass(x:f32,x_1:f32,x_2:f32,y_1:f32,y_2:f32,b0: f32,b1: f32,b2:f32,a1:f32,a2:f32) -> f32{`

### `src/helper.rs`
- 1: `pub mod Helper{`
- 6: `const DBG_STR: &str = "";`
- 7: `const OK:i32 = 0;`
- 8: `const ERR:i32 = -1;`
- 12: `pub struct CLI{`
- 20: `pub fn Help(){`
- 26: `impl CLI{`
- 27: `pub fn new() -> Self{`
- 31: `pub fn Parse_Args(&mut self){`

### `src/input.rs`
- 1: `pub mod input{`

### `src/main.rs`
- 5: `mod helper;`
- 6: `mod render;`
- 7: `mod input;`
- 8: `mod filters;`
- 9: `mod processing;`
- 10: `mod models;`
- 11: `mod Dao;`
- 17: `pub const FRAME_SIZE:usize = 1024;`
- 19: `static running:LazyLock<Arc<AtomicBool>> = LazyLock::new(|| Arc::new(AtomicBool::new(true)));`
- 20: `static r: LazyLock<Arc<AtomicBool>> = LazyLock::new(|| running.clone());`
- 22: `pub fn add_sigint_handler(){`
- 29: `struct TerminalGuard {`
- 33: `impl Drop for TerminalGuard {`
- 34: `fn drop(&mut self) {`
- 45: `fn restore_terminal() -> io::Result<()> {`
- 50: `fn main() -> Result<(), Box<dyn Error>>{`

### `src/models.rs`
- 1: `pub mod models{`
- 11: `pub struct EqProfile{`
- 20: `impl EqProfile{`
- 21: `pub fn new(name: &str,preamp: Option<f32>,channel: u8) -> Self{`
- 25: `pub fn add_node(&mut self,parent: Option<Uuid>,node: EqNode){`
- 39: `pub fn deactive_node(&mut self,id: Uuid){`
- 45: `pub fn activate_node(&mut self,id: Uuid){`
- 51: `pub fn cleanup(&mut self){`
- 57: `pub fn finalize(&mut self){`
- 61: `pub fn update_node(&mut self,nd_id: Uuid,bnd_op: BandOp,o_op: Option<BandUpdate>){`
- 96: `pub fn get_node(&self, id: Uuid) -> Option<Arc<Mutex<EqNode>>> {`
- 100: `pub fn get_root(&self) -> Option<Arc<Mutex<EqNode>>> {`
- 104: `pub fn get_name(&self) -> &str {`
- 108: `pub fn set_name(&mut self, name: &str) {`
- 112: `pub fn get_preamp(&self) -> Option<f32> {`
- 116: `pub fn set_preamp(&mut self, preamp: Option<f32>) {`
- 120: `pub fn get_id(&self) -> Uuid {`
- 124: `pub fn node_count(&self) -> usize {`
- 128: `pub fn is_empty(&self) -> bool {`
- 132: `pub fn clear(&mut self) {`
- 140: `pub enum BandOp{`
- 147: `pub enum BandUpdate{`
- 156: `pub struct EqNode{`
- 167: `impl EqNode{`
- 168: `pub fn new(name: Option<String>) -> Self{`
- 172: `pub fn add_band(&mut self,freq: Freq,filter: Option<EqFilter>,gain: Option<f32>,sample_rate:usize,q: f64){`
- 179: `fn _inorder(&mut self,map: &mut HashMap<Uuid,Arc<Mutex<EqNode>>>,parent: Option<&mut EqNode>){`
- 195: `fn _delete_child(&mut self,id: &Uuid){`
- 204: `pub fn disable_band(&mut self,id: Uuid){`
- 210: `pub fn enable_band(&mut self,id: Uuid){`
- 216: `pub fn get_band(&self, id: Uuid) -> Option<&EqBand> {`
- 224: `pub fn get_band_mut(&mut self, id: Uuid) -> Option<&mut EqBand> {`
- 232: `pub fn cleanup(&mut self) {`
- 246: `pub fn finalize(&mut self){`
- 250: `pub fn get_id(&self) -> Uuid {`
- 254: `pub fn get_name(&self) -> Option<&String> {`
- 258: `pub fn set_name(&mut self, name: Option<String>) {`
- 262: `pub fn is_enabled(&self) -> bool {`
- 266: `pub fn enable(&mut self) {`
- 270: `pub fn disable(&mut self) {`
- 274: `pub fn band_count(&self) -> usize {`
- 278: `pub fn child_count(&self) -> usize {`
- 282: `pub fn get_child(&self, id: Uuid) -> Option<Arc<Mutex<EqNode>>> {`
- 291: `pub fn add_child(&mut self, child: Arc<Mutex<EqNode>>) {`
- 295: `pub fn remove_child(&mut self, id: Uuid) -> bool {`
- 303: `pub fn clear_bands(&mut self) {`
- 308: `pub fn clear_children(&mut self) {`
- 317: `pub struct EqBand{`
- 327: `impl EqBand{`
- 328: `pub fn new(freq: Freq, filter: Option<EqFilter>,gain: Option<f32>,sample_rate: usize,q:f64) -> Self{`
- 332: `pub fn update_filter(&mut self,filter: Option<EqFilter>) {`
- 336: `pub fn update_freq(&mut self,freq: Freq) {`
- 340: `pub fn update_gain(&mut self,gain: f32){`
- 344: `pub fn update_q(&mut self,q: f64){`
- 348: `pub fn update_sample_rate(&mut self,sample_rate: usize){`
- 352: `pub fn get_center_freq(&self) -> usize {`
- 359: `pub fn get_freq_range(&self) -> Option<(usize, usize)> {`
- 366: `pub fn is_range(&self) -> bool {`
- 370: `pub fn is_point(&self) -> bool {`
- 374: `pub fn enable(&mut self){`
- 378: `pub fn disable(&mut self){`
- 385: `pub enum EqFilter{`
- 395: `impl ToString for EqFilter{`
- 396: `fn to_string(&self) -> String {`
- 410: `impl From<String> for EqFilter{`
- 411: `fn from(value: String) -> Self {`
- 428: `pub enum Freq{`
- 434: `pub struct App{`
- 448: `impl App{`
- 449: `pub fn new(dir: String) -> Self{`
- 465: `pub fn is_loaded(&self,name: &str) -> bool{`
- 474: `pub enum SelectInterfaces{`
- 498: `impl Default for SelectInterfaces{`
- 499: `fn default() -> Self {`
- 505: `impl SelectInterfaces{`
- 506: `pub const ALL: [SelectInterfaces;21] = [SelectInterfaces::AddProfile,SelectInterfaces::AddNode,SelectInterfaces::DeleteNode,SelectInterfaces::SelectNode,SelectInterfaces::UpdateNode,SelectInterfaces::AddEqBand,SelectInterfaces::DeleteEqBand`
- 508: `pub fn name(&self) -> &'static str{`
- 535: `pub fn next(&self) -> SelectInterfaces{`
- 540: `pub fn prev(&self) -> SelectInterfaces{`

### `src/processing.rs`
- 1: `pub mod process{`
- 10: `pub fn process_mono_audio(app: Arc<Mutex<App>>, cons: Arc<Mutex<impl Consumer<Item = f32> + Send>>, prod: Arc<Mutex<impl Producer<Item = f32> + Send>>, sample_rate: u32, _channels: u16,batch_sz:usize){`
- 40: `pub fn process_stereo_audio(app: Arc<Mutex<App>>, lcons: Arc<Mutex<impl Consumer<Item = f32> + Send>>,rcons: Arc<Mutex<impl Consumer<Item = f32> + Send>>, lprod: Arc<Mutex<impl Producer<Item = f32> + Send>>, rprod: Arc<Mutex<impl Producer<I`
- 80: `fn apply_eq_profile(samples: &Vec<f32>, profile: &EqProfile, sample_rate: usize, biquad_cache: &mut HashMap<(uuid::Uuid, uuid::Uuid), Biquad>) -> Vec<f32> {`
- 97: `fn process_node_recursive(samples: &Vec<f32>, node: &EqNode, sample_rate: usize, biquad_cache: &mut HashMap<(Uuid,Uuid), Biquad>) -> Vec<f32> {`
- 111: `fn process_band(samples: &Vec<f32>, band: &EqBand, node_id: Uuid, sample_rate: usize, biquad_cache: &mut HashMap<(Uuid,Uuid), Biquad>) -> Vec<f32> {`

### `src/render.rs`
- 1: `pub mod render{`
- 16: `pub struct SelectionState {`
- 21: `impl SelectionState {`
- 22: `pub fn new(items: Vec<String>) -> Self {`
- 26: `pub fn next(&mut self) {`
- 32: `pub fn prev(&mut self) {`
- 42: `pub fn get_selected(&self) -> Option<&String> {`
- 47: `pub fn select_host(terminal: &mut Terminal<CrosstermBackend<Stdout>>) -> Result<HostId, Box<dyn Error>> {`
- 92: `pub fn select_device(terminal: &mut Terminal<CrosstermBackend<Stdout>>, host: &Host) -> Result<String, Box<dyn Error>> {`
- 136: `pub fn select_output_device(terminal: &mut Terminal<CrosstermBackend<Stdout>>, host: &Host) -> Result<String, Box<dyn Error>> {`
- 180: `pub fn run_app(terminal:&mut Terminal<CrosstermBackend<Stdout>>,app: Arc<Mutex<App>>) -> Result<(),Box<dyn Error>>{`
- 213: `fn draw_ui(f: &mut Frame, app: &App) {`
- 260: `fn draw_default(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {`
- 270: `fn draw_add_profile(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 282: `fn draw_select_profile(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 292: `fn draw_add_node(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 304: `fn draw_select_node(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 324: `fn draw_add_band(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 336: `fn draw_select_band(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 367: `fn draw_update_band(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 379: `fn draw_select_filter(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 390: `fn draw_eq_curve(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 449: `fn draw_update_node(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 461: `fn draw_update_profile(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 473: `fn draw_delete_node(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {`
- 484: `fn draw_delete_band(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {`
- 495: `fn draw_delete_profile(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {`
- 506: `fn draw_search_profile(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 518: `fn draw_save_profile(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {`
- 528: `fn draw_save_profiles(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {`
- 538: `fn draw_finalize(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {`
- 552: `fn draw_allprofiles(f: &mut Frame,area: Rect,app: &App){`
- 564: `fn draw_load(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {`
- 576: `fn draw_unload(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {`
- 587: `fn handle_input(app: &mut App,key: KeyEvent){`
- 624: `fn handle_enter(app: &mut App) {`
- 844: `fn handle_navigation(app: &mut App, up: bool) {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.Eqfiles/bass.json`

- 736 bytes; 1 lines; SHA-256 `4165ed8d19f12c719d2b3b793eff92941d39a903eab0ba763ecb377499d0a318`.

```json
{"id":"9b9a34f3-dbba-4aa0-856c-d9814f3c5fc4","nodes":{"e09561da-8eb4-408e-a3f6-c1ddb1799d1d":{"id":"e09561da-8eb4-408e-a3f6-c1ddb1799d1d","name":"node1","enabled":true,"bands":[{"id":"f488a9d3-96ac-48d3-85db-5636db474488","enabled":true,"filter":"Peaking","sample_rate":48000,"q":0.5,"freq":{"Point":10000},"gain":10.0}],"children":[],"band_map":{"f488a9d3-96ac-48d3-85db-5636db474488":0}}},"name":"bass","preamp":null,"root":{"id":"e09561da-8eb4-408e-a3f6-c1ddb1799d1d","name":"node1","enabled":true,"bands":[{"id":"f488a9d3-96ac-48d3-85db-5636db474488","enabled":true,"filter":"Peaking","sample_rate":48000,"q":0.5,"freq":{"Point":10000},"gain":10.0}],"children":[],"band_map":{"f488a9d3-96ac-48d3-85db-5636db474488":0}},"channel":2}
```

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 491 bytes; 23 lines; SHA-256 `4618e2c729c3e63e056b89b6e1cb33eef14382f49764dd871eb469fdf79c9f25`.

```toml
[package]
name = "TrEq"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
uuid = { version = "1.0.0" , features = ["v4","v7","serde"]}
serde = { version = "1", features = ["derive","rc"] }
serde_json = "1"
ratatui = "0.29"
anyhow = "1"
crossterm = "0.29"
ratatui-sci-fi = "0.2.1"
cpal = { version = "0.18", features = ["pipewire"] }
rustfft = "6"
ringbuf = "0.4"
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

- 35,020 bytes; 674 lines; SHA-256 `3fd73d14d572473e593ab3ad0d0bf1331578066f209b3d3a89cb1e17cb955d60`.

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

TrEq :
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

    TrEq Copyright (C) 2026 Ihit R Acharya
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

- 11,005 bytes; 381 lines; SHA-256 `b3a31c3b7fb8bad7003f9e33003081d9420965c5413834ffdea268b21b517514`.

````md
# TrEq - Terminal Equalizer for PipeWire

A highly customizable, hierarchically cascaded configuration TUI application for creating and managing EQ (Equalizer) nodes in PipeWire audio graphs.

## Why TrEq?

TrEq provides a powerful terminal-based interface for designing complex audio equalizer chains with hierarchical node structures. Unlike traditional EQ tools that offer linear band configurations, TrEq allows you to:

- **Cascade EQ nodes hierarchically** - Build complex filter chains by nesting EQ nodes within each other
- **Design with precision** - Support for multiple filter types (Peaking, LowShelf, HighShelf, LowPass, HighPass, BandPass, Notch)
- **Point and range frequencies** - Define bands at specific frequencies or across frequency ranges
- **Persistent configurations** - Save and load EQ profiles as JSON files
- **Real-time biquad processing** - Built-in biquad filter implementation with coefficient calculation
- **Terminal-based workflow** - Efficient, keyboard-driven interface using ratatui TUI framework

TrEq is ideal for audio engineers, developers working with PipeWire, and anyone who needs fine-grained control over audio equalization in a Linux environment.

## Features

- **Hierarchical EQ Node Structure**: Create parent-child relationships between EQ nodes for complex signal processing chains
- **Multiple Filter Types**: 
  - Peaking
  - LowShelf
  - HighShelf
  - LowPass
  - HighPass
  - BandPass
  - Notch
- **Flexible Frequency Definition**: Support for both point frequencies and frequency ranges
- **Biquad Filter Implementation**: Accurate digital filter coefficients calculation and processing
- **Configuration Persistence**: Save/load EQ profiles as JSON files
- **CLI Interface**: Command-line argument parsing for profile selection and debug mode
- **Modular Architecture**: Clean separation of concerns with dedicated modules for models, DAO, filters, rendering, and input handling

## Dependencies

### Runtime Dependencies
- **PipeWire**: Audio server (required for the target use case)
- **Linux OS**: The application is designed for Linux environments

### Build Dependencies (Cargo.toml)
- `uuid` (v1.0.0) - UUID generation for unique identifiers
- `serde` (v1) - Serialization/deserialization framework
- `serde_json` (v1) - JSON serialization support
- `ratatui` (v0.29) - Terminal UI framework
- `ratatui-sci-fi` (v0.2.1) - Sci-fi themed TUI widgets
- `anyhow` (v1) - Error handling
- `crossterm` (v0.29) - Cross-platform terminal manipulation

## Installation

### Prerequisites
Ensure you have Rust installed on your system:
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

### Build from Source
```bash
# Clone the repository
git clone <repository-url>
cd TrEq

# Build the project
cargo build --release

# The binary will be available at target/release/TrEq
```

### Development Build
```bash
cargo build
```

## Usage

### Command-Line Interface

```bash
# Run with default settings
./target/release/TrEq

# Run in debug mode (prints CLI arguments)
./target/release/TrEq -d
./target/release/TrEq --debug

# Load a specific EQ profile
./target/release/TrEq --profile=my_profile.json
./target/release/TrEq -p=my_profile.json

# Specify custom profiles directory
./target/release/TrEq --db_path=/path/to/profiles
./target/release/TrEq -db=/path/to/profiles

# Show help
./target/release/TrEq -h
./target/release/TrEq --help
```

### CLI Arguments

| Flag | Long Form | Description |
|------|-----------|-------------|
| `-d`, `--debug` | Enable debug mode (prints parsed arguments) |
| `-h`, `--help` | Display help information |
| `-p=`, `--profile=` | Load a specific EQ profile from file |
| `-db=`, `--db_path=` | Set custom directory for profile storage |

### Default Behavior

- **Profiles Directory**: `.Eqfiles/` in the current working directory
- **Profile Format**: JSON files containing serialized `EqProfile` structures
- **Auto-creation**: The profiles directory is created automatically if it doesn't exist

## Project Structure

```
TrEq/
├── src/
│   ├── main.rs          # Entry point and CLI argument parsing
│   ├── models.rs        # Core data structures (EqProfile, EqNode, EqBand, filters)
│   ├── Dao.rs           # Data access object for profile persistence
│   ├── filters.rs       # Biquad filter implementation and processing
│   ├── helper.rs        # CLI helper and argument parsing
│   ├── input.rs         # Input handling (TUI keyboard events)
│   ├── render.rs        # TUI rendering logic
│   └── processing.rs    # Audio processing pipeline
├── Cargo.toml           # Project dependencies and metadata
├── LICENSE              # GPL-3.0 license
└── README.md            # This file
```

## Core Concepts

### EqProfile
The top-level container for an equalizer configuration. Contains:
- Unique ID
- Profile name
- Preamp gain (optional)
- Root EQ node (hierarchical tree structure)
- Map of all nodes for quick lookup

### EqNode
A single EQ node in the hierarchical structure. Each node can:
- Contain multiple EQ bands
- Have child nodes (creating cascaded processing chains)
- Be enabled/disabled independently
- Store metadata (name, ID)

### EqBand
An individual frequency band with:
- Filter type (Peaking, LowShelf, etc.)
- Frequency (point or range)
- Gain value
- Q factor (bandwidth)
- Sample rate
- Enable/disable state

### Biquad Filters
Digital biquad filter implementation with:
- Coefficient calculation for all filter types
- Direct Form II transposed structure
- Stateful processing (maintains past samples)
- Layer processing for cascaded filters

## Examples

### Creating a Simple EQ Profile

```rust
use crate::models::models::{EqProfile, EqNode, EqBand, EqFilter, Freq};

// Create a new profile
let mut profile = EqProfile::new("My EQ Profile", Some(0.0));

// Create a root node
let root_node = EqNode::new(Some("Root EQ".to_string()));

// Add bands to the node
root_node.add_band(
    Freq::Point(1000), 
    Some(EqFilter::Peaking), 
    Some(3.0), 
    48000, 
    1.0
);

root_node.add_band(
    Freq::Point(100), 
    Some(EqFilter::LowShelf), 
    Some(2.0), 
    48000, 
    0.7
);

// Add node to profile
profile.add_node(None, root_node);

// Finalize the profile
profile.finalize();
```

### Hierarchical Node Structure

```rust
// Create parent node
let parent_node = EqNode::new(Some("Parent EQ".to_string()));
parent_node.add_band(Freq::Point(1000), Some(EqFilter::Peaking), Some(2.0), 48000, 1.0);

// Create child node
let child_node = EqNode::new(Some("Child EQ".to_string()));
child_node.add_band(Freq::Point(5000), Some(EqFilter::HighShelf), Some(-1.5), 48000, 0.5);

// Add child to parent
let child_id = child_node.id;
profile.add_node(Some(parent_node.id), child_node);

// The child node will be processed after the parent node
```

### Using the DAO for Persistence

```rust
use crate::Dao::dao::Dao;

// Initialize DAO with directory
let dao = Dao::new(".Eqfiles/".to_string());

// Save a profile
dao.create_config("my_profile.json", &profile).unwrap();

// Load all available configurations
let mut dao = Dao::new(".Eqfiles/".to_string());
dao.load_all_confs();

// Load a specific profile
if let Some(loaded_profile) = dao.load_conf("my_profile.json").unwrap() {
    println!("Loaded profile: {}", loaded_profile.get_name());
}

// Delete a profile
dao.delete_conf("old_profile.json").unwrap();
```

### Biquad Filter Processing

```rust
use crate::filters::filters::{Biquad, EqFilter, Freq};

// Create a biquad filter
let mut biquad = Biquad::new(
    EqFilter::Peaking,
    Freq::Point(1000),
    48000,
    1.0,
    Some(3.0)
);

// Process audio samples
let input_sample = 0.5f32;
let output_sample = biquad.biquad_pass_mut(input_sample);

// Reset filter state
biquad.reset();

// Layer multiple biquads
let mut biquads = vec![
    Biquad::new(EqFilter::LowShelf, Freq::Point(100), 48000, 0.7, Some(2.0)),
    Biquad::new(EqFilter::Peaking, Freq::Point(1000), 48000, 1.0, Some(3.0)),
    Biquad::new(EqFilter::HighShelf, Freq::Point(5000), 48000, 0.5, Some(-1.5)),
];

let processed = Biquad::layer_biquad_pass(input_sample, &mut biquads);
```

### Filter Types Reference

| Filter Type | Description | Typical Use Case |
|-------------|-------------|------------------|
| **Peaking** | Boost or cut a frequency range | EQ adjustments, tone shaping |
| **LowShelf** | Boost or cut all frequencies below a point | Bass enhancement, warmth |
| **HighShelf** | Boost or cut all frequencies above a point | Airiness, brilliance |
| **LowPass** | Attenuate frequencies above a cutoff | Anti-aliasing, removing highs |
| **HighPass** | Attenuate frequencies below a cutoff | Removing rumble, DC offset |
| **BandPass** | Allow only a specific frequency range | Isolating frequency bands |
| **Notch** | Attenuate a very narrow frequency range | Removing hum, feedback |

## Configuration File Format

EQ profiles are stored as JSON files with the following structure:

```json
{
  "id": "uuid-v4",
  "name": "My EQ Profile",
  "preamp": 0.0,
  "root": {
    "id": "uuid-v4",
    "name": "Root EQ",
    "enabled": true,
    "bands": [
      {
        "id": "uuid-v4",
        "enabled": true,
        "filter": "Peaking",
        "sample_rate": 48000,
        "q": 1.0,
        "freq": {"Point": 1000},
        "gain": 3.0
      }
    ],
    "children": [],
    "band_map": {}
  },
  "nodes": {}
}
```

## Development

### Running Tests
```bash
cargo test
```

### Checking Code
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

## License

This project is licensed under GPL-3.0-only. See the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust best practices
- All tests pass
- New features include documentation
- Commits are clear and descriptive

## Roadmap

- [ ] Complete TUI implementation with interactive node/band editing
- [ ] Add real-time audio processing integration with PipeWire
- [ ] Implement preset library with common EQ curves
- [ ] Add frequency response visualization
- [ ] Support for importing/exporting EQ profiles from other tools
- [ ] Add configuration validation and error handling
- [ ] Implement undo/redo functionality
- [ ] Add keyboard shortcuts reference in TUI

## Troubleshooting

### Build Errors
If you encounter build errors, ensure:
- Rust toolchain is up to date: `rustup update`
- All dependencies are available: `cargo fetch`

### Runtime Issues
- Ensure PipeWire is running: `systemctl --user status pipewire`
- Check that the profiles directory exists and is writable
- Use debug mode (`-d`) to inspect CLI argument parsing

## Acknowledgments

Built with:
- [Ratatui](https://github.com/ratatui-org/ratatui) - TUI framework
- [Ratatui Sci-Fi](https://github.com/ratatui-org/ratatui-sci-fi) - Sci-fi themed widgets
- [PipeWire](https://pipewire.org/) - Audio server
````

### `src/Dao.rs`

- 1,636 bytes; 59 lines; SHA-256 `e2e2a896a7ea2601e93bd66b43fb14bbf61a3dc8ee5b040459a355092121743b`.

```rust
pub mod dao{
    use std::{error::Error, fs::{self, FileType}, path::PathBuf};

use crate::models::models::EqProfile;


    pub struct Dao{
        pub ip_dir: PathBuf,
        pub all_confs: Vec<String>
        // TODO: Can add a cache for fav EqProfiles
    }

    impl Dao{

        pub fn new(dir: String) -> Self{
            let ip_dir =PathBuf::from(dir);
            if !ip_dir.exists() || ip_dir.is_file(){
                fs::create_dir_all(&ip_dir).unwrap();
            }
            Self { ip_dir: ip_dir,all_confs:vec![]}
        }

        pub fn load_all_confs(&mut self){
            self.all_confs.clear();
            fs::read_dir(&self.ip_dir).unwrap().for_each(|x|{
                let f = x.unwrap();
                if f.file_type().unwrap().is_file() {
                    self.all_confs.push(f.file_name().into_string().unwrap());
                }
            });
        }

        pub fn load_conf(&self,name: &str) -> Result<Option<EqProfile>,Box<dyn Error>>{
            let ret = serde_json::from_str(&(fs::read_to_string(self.ip_dir.join(name))?))?;
            Ok(Some(ret))
        }

        pub fn contains_config(&self,name: &str) -> bool{
            self.ip_dir.join(name).exists()
        }

        pub fn create_config(&self,fname: &str,prof: &EqProfile) -> Result<(),Box<dyn Error>>{
            let json = serde_json::to_string(prof)?;
            fs::write(self.ip_dir.join(fname), json)?;
            Ok(())
        }

        pub fn delete_conf(&self,name: &str) -> Result<(),Box<dyn Error>>{
            fs::remove_file(self.ip_dir.join(name))?;
            Ok(())
        }


    }




}
```

### `src/filters.rs`

- 7,090 bytes; 191 lines; SHA-256 `dec1f35ab25dd399b6802466ed0522dccb309da0630ba067653f96c8f81c0b57`.

```rust
pub mod filters{
    use std::{cell::RefCell, collections::{HashMap, binary_heap}, f64::consts::PI, rc::Rc};

use uuid::Uuid;

use crate::models::models::{EqFilter, Freq};

    pub struct BiquadMesh{
        // TODO: WAY TO COMPLEX of an idea make a NN style API to make Biquad Meshhes with Maxpool,AvgPool,SkipConnections and Dense layers
    }

    impl BiquadMesh{
    }


    pub struct BiquadNode{
        pub id: Uuid,
        pub biquad: Biquad,
    }

    impl BiquadNode{
        pub fn new(filter: EqFilter, freq: Freq, sample_rate: usize, q: f64, gain: Option<f64>) -> Self{
            Self { id: Uuid::new_v4(), biquad: Biquad::new(filter, freq, sample_rate, q, gain) }
        }

        pub fn process(&mut self, x: f32) -> f32 {
            self.biquad.biquad_pass_mut(x)
        }

        pub fn get_id(&self) -> Uuid {
            self.id
        }

        pub fn get_biquad(&self) -> &Biquad {
            &self.biquad
        }

        pub fn get_biquad_mut(&mut self) -> &mut Biquad {
            &mut self.biquad
        }
    }

    pub struct Biquad{
        x_1: f32,
        x_2: f32,
        y_1: f32,
        y_2: f32,
        pub b0: f32,
        pub b1: f32,
        pub b2: f32,
        pub a1: f32,
        pub a2: f32,
    }

    impl Biquad{
        pub fn new(filter: EqFilter,freq: Freq,sample_rate: usize,q: f64,gain: Option<f64>) -> Self{
            use EqFilter::*;
            
            let (b0, b1, b2, a0, a1, a2) = match freq{
                Freq::Point(f) => {
                    Self::calculate_coefficients(filter, f as f64, sample_rate as f64, q, gain.unwrap_or(0.0))
                },
                Freq::Range(start, end) => {
                    let center = (start + end) as f64 / 2.0;
                    Self::calculate_coefficients(filter, center, sample_rate as f64, q, gain.unwrap_or(0.0))
                }
            };

            let (b0, b1, b2, a1, a2) = if a0 != 0.0 {
                (b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0)
            } else {
                (b0, b1, b2, a1, a2)
            };

            Self { x_1: 0.0, x_2: 0.0, y_1: 0.0, y_2: 0.0, b0, b1, b2, a1, a2}
        }

        pub fn reset(&mut self) {
            self.x_1 = 0.0;
            self.x_2 = 0.0;
            self.y_1 = 0.0;
            self.y_2 = 0.0;
        }

        pub fn set_coefficients(&mut self, b0: f32, b1: f32, b2: f32, a1: f32, a2: f32) {
            self.b0 = b0;
            self.b1 = b1;
            self.b2 = b2;
            self.a1 = a1;
            self.a2 = a2;
        }

        pub fn get_coeffs(&self) -> (f32, f32, f32, f32, f32) {
            (self.b0, self.b1, self.b2, self.a1, self.a2)
        }

        pub fn get_coeffs_mut(&mut self) -> (&mut f32,&mut f32,&mut f32,&mut f32,&mut f32) {
            (&mut self.b0,&mut self.b1,&mut self.b2,&mut self.a1,&mut self.a2)
        }

        fn calculate_coefficients(filter: EqFilter, freq: f64, sample_rate: f64, q: f64, gain: f64) -> (f32, f32, f32, f32, f32, f32) {
            use EqFilter::*;            
            let w0 = 2.0 * PI * freq / sample_rate;
            let c = w0.cos();
            let s = w0.sin();
            let alpha = s / (2.0 * q);
            
            let (b0, b1, b2, a0, a1, a2) = match filter {
                Peaking => {
                    let a = 10.0_f64.powf(gain / 40.0);
                    let alpha_a = alpha * a;
                    let alpha_a_inv = alpha / a;
                    (1.0 + alpha_a,-2.0 * c,1.0 - alpha_a,1.0 + alpha_a_inv,-2.0 * c,1.0 - alpha_a_inv)
                },
                LowShelf => {
                    let a = 10.0_f64.powf(gain / 40.0);
                    let sqrt_a2 = a.sqrt() + 1.0 / a.sqrt();
                    let sqrt_a2_minus_1 = sqrt_a2 - 1.0;
                    let sqrt_a2_plus_1 = sqrt_a2 + 1.0;
                    (a * (sqrt_a2_plus_1 - sqrt_a2_minus_1 * c + alpha),2.0 * a * (sqrt_a2_minus_1 - sqrt_a2_plus_1 * c),a * (sqrt_a2_plus_1 - sqrt_a2_minus_1 * c - alpha),sqrt_a2_plus_1 + sqrt_a2_minus_1 * c + alpha,-2.0 * (sqrt_a2_minus_1 + sqrt_a2_plus_1 * c),sqrt_a2_plus_1 + sqrt_a2_minus_1 * c - alpha)
                },
                HighShelf => {
                    let a = 10.0_f64.powf(gain / 40.0);
                    let sqrt_a2 = a.sqrt() + 1.0 / a.sqrt();
                    let sqrt_a2_minus_1 = sqrt_a2 - 1.0;
                    let sqrt_a2_plus_1 = sqrt_a2 + 1.0;
                    (a * (sqrt_a2_plus_1 + sqrt_a2_minus_1 * c + alpha),-2.0 * a * (sqrt_a2_minus_1 + sqrt_a2_plus_1 * c),a * (sqrt_a2_plus_1 + sqrt_a2_minus_1 * c - alpha),sqrt_a2_plus_1 - sqrt_a2_minus_1 * c + alpha,2.0 * (sqrt_a2_minus_1 - sqrt_a2_plus_1 * c),sqrt_a2_plus_1 - sqrt_a2_minus_1 * c - alpha)
                },
                LowPass => {((1.0 - c) / 2.0,1.0 - c,(1.0 - c) / 2.0,1.0 + alpha,-2.0 * c,1.0 - alpha)},
                HighPass => {((1.0 + c) / 2.0,-(1.0 + c),(1.0 + c) / 2.0,1.0 + alpha,-2.0 * c,1.0 - alpha)},
                BandPass => {(alpha,0.0,-alpha,1.0 + alpha,-2.0 * c,1.0 - alpha)},
                Notch => {(1.0,-2.0 * c,1.0,1.0 + alpha,-2.0 * c,1.0 - alpha)}
            };
            (b0 as f32, b1 as f32, b2 as f32, a0 as f32, a1 as f32, a2 as f32)
        }

        pub fn biquad_pass_mut(&mut self, x: f32) -> f32{
            let y = self.b0 * x + self.b1 * self.x_1 + self.b2 * self.x_2 - self.a1 * self.y_1 - self.a2 * self.y_2;
            self.x_2 = self.x_1;
            self.x_1  = x;
            self.y_2 = self.y_1;
            self.y_1 = y;
            y
        }

        pub fn biquad_pass(&self, x: f32) -> f32{
            self.b0 * x + self.b1 * self.x_1 + self.b2 * self.x_2 - self.a1 * self.y_1 - self.a2 * self.y_2
        }


        pub fn layer_biquad_pass(mut x:f32,biquads:&mut Vec<Biquad>) -> f32{
            for i in biquads{
                x = i.biquad_pass_mut(x);
            } 
            x
        }
    }


    type Biquad_weights = (f32,f32,f32,f32,f32);
    type Y_Past = (f32,f32);
    type X_Past = (f32,f32);

    pub fn layer_biquad_pass(mut x:f32,x_past: &Vec<X_Past>,y_past:&Vec<Y_Past>,biquads: &Vec<Biquad_weights>) -> f32{
        if (x_past.len() != y_past.len()) || (x_past.len() != biquads.len()){
            return 0.0;
        }
        for ((&(b0,b1,b2,a1,a2),&(x_1,x_2)),&(y_1,y_2)) in biquads.iter().zip(x_past).zip(y_past){
            x = biquad_pass(x, x_1, x_2, y_1, y_2, b0, b1, b2, a1, a2);
        }
        x
    }

    // A hypothetical accumulated biquad pass
    pub fn running_biquad_pass(mut x:f32,mut x_1: f32,mut x_2:f32,mut y_1:f32,mut y_2:f32,biquads: &Vec<Biquad_weights>) -> f32{
        let mut y = 0.0;
        for &(b0,b1,b2,a1,a2) in biquads{
            y = biquad_pass(x, x_1, x_2, y_1, y_2, b0, b1, b2, a1, a2);
            x_2 = x_1;
            x_1 = x;
            x = y;            
            y_2 = y_1;
            y_1 = y;
        }
        y
    }

    pub fn biquad_pass(x:f32,x_1:f32,x_2:f32,y_1:f32,y_2:f32,b0: f32,b1: f32,b2:f32,a1:f32,a2:f32) -> f32{
        b0 * x + b1 * x_1 + b2 * x_2 - a1 * y_1 - a2 * y_2
    }
}
```

### `src/helper.rs`

- 1,552 bytes; 65 lines; SHA-256 `61c85ec46bcb514aa22869c9f332e20fcf866fc5e4d400f92e41dc76aaf4f2ea`.

```rust
pub mod Helper{
    use std::process::exit;



    const DBG_STR: &str = "";
    const OK:i32 = 0;
    const ERR:i32 = -1;


    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool,
        pub profile: Option<String>,
        pub output_profiles_path: String,
        pub stereo: bool
    }


    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false,profile: None,output_profiles_path: ".Eqfiles/".to_string(),stereo:true}
        }

        pub fn Parse_Args(&mut self){
            let args: Vec<String> = std::env::args().skip(1).collect();
           for i in &args{
                if i == "-d" || i == "--debug" || i == " --DEBUG" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == " --HELP" || i == "-H"{
                    Help();
                } else if i.starts_with("--profile=") || i.starts_with("-p="){
                    self.profile = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--db_path=") || i.starts_with("-db="){
                    self.output_profiles_path = i[i.find("=").unwrap()+1..].to_string();
                } else if matches!(&i[..],"--stereo"|"-s"){
                   self.stereo = true;
                } else if matches!(&i[..],"--mono"|"-m"){
                   self.stereo = false;
                } else{
                    Help();
                }
           } 


        }



    }


    





}
```

### `src/input.rs`

- 21 bytes; 3 lines; SHA-256 `c88ecd31508a0068a54893887468829a7b04f54c9b782ffd54e83e02d68949bf`.

```rust
pub mod input{
    
}
```

### `src/main.rs`

- 7,642 bytes; 194 lines; SHA-256 `ee12b34f02943f528e823062c9439ec024de283bd830225ac0c736558a32d2f1`.

```rust
use std::path::PathBuf;

use crate::{helper::Helper::CLI, models::models::App, processing::process::{process_mono_audio, process_stereo_audio}};

mod helper;
mod render;
mod input;
mod filters;
mod processing;
mod models;
mod Dao;
use std::{cell::LazyCell, error::Error, io::{self, stdout}, sync::{Arc, LazyLock, Mutex, atomic::{AtomicBool, Ordering}}, time::Duration};
use cpal::{traits::{DeviceTrait, HostTrait, StreamTrait}};
use crossterm::{event::{DisableMouseCapture, EnableMouseCapture}, execute, terminal::{EnterAlternateScreen, LeaveAlternateScreen, disable_raw_mode, enable_raw_mode}};
use ratatui::{Terminal, backend::CrosstermBackend};
use ringbuf::{HeapRb, traits::{Consumer, Observer, Producer, Split}};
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

    let app = App::new(clargs.output_profiles_path);
    
    enable_raw_mode()?;
    let mut stdout = io::stdout();
    execute!(stdout,EnterAlternateScreen,EnableMouseCapture)?;
    let backend = CrosstermBackend::new(stdout);
    let terminal = Terminal::new(backend)?;
    let mut terminal = TerminalGuard {terminal};
    
    let host = cpal::host_from_id(render::render::select_host(&mut terminal.terminal)?)?;
    let input_device_name = render::render::select_device(&mut terminal.terminal, &host)?;
    let output_device_name = render::render::select_output_device(&mut terminal.terminal, &host)?;
    
    let mut output_stream = None;
    let mut stream = None;
    let mut sample_rate = 48000_u32;
    let mut channels = 2;
    let RING_BUFF_SZ = sample_rate as usize * 2;

    let proc_buff = HeapRb::<f32>::new(RING_BUFF_SZ);
    let (lbuff,rbuff) = (HeapRb::<f32>::new(RING_BUFF_SZ/2),HeapRb::<f32>::new(RING_BUFF_SZ/2));
    let (loutbuff, routbuff) = (HeapRb::<f32>::new(RING_BUFF_SZ/2), HeapRb::<f32>::new(RING_BUFF_SZ/2));
    let outbuff = HeapRb::<f32>::new(RING_BUFF_SZ);

    let (mut lprod,lcons) = lbuff.split();
    let (mut rprod,rcons) = rbuff.split();
    let (mut loutprod, loutcons) = loutbuff.split();
    let (mut routprod, routcons) = routbuff.split();
    let (mut prod,cons) = proc_buff.split();
    let (mut outprod, outcons) = outbuff.split();
    
    let lcons = Arc::new(Mutex::new(lcons));
    let rcons = Arc::new(Mutex::new(rcons));
    let cons = Arc::new(Mutex::new(cons));
    let loutprod = Arc::new(Mutex::new(loutprod));
    let routprod = Arc::new(Mutex::new(routprod));
    let outprod = Arc::new(Mutex::new(outprod));
    let loutcons = Arc::new(Mutex::new(loutcons));
    let routcons = Arc::new(Mutex::new(routcons));
    let outcons = Arc::new(Mutex::new(outcons));
    
    for dev in host.input_devices().unwrap(){       
        let name = dev.to_string();
        if name == input_device_name {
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
        
        let output_device = host.output_devices().unwrap().find(|d| d.to_string() == output_device_name).expect("Output device not found");
        let output_config = output_device.default_output_config().expect("No output config");
        let output_config: cpal::StreamConfig = output_config.clone().into();
        
        if clargs.stereo{
            let lcons_clone = lcons.clone();
            let rcons_clone = rcons.clone();
            let loutprod_clone = loutprod.clone();
            let routprod_clone = routprod.clone();
            std::thread::spawn(move || {process_stereo_audio(app_clone, lcons_clone, rcons_clone, loutprod_clone, routprod_clone, sample_rate, channels,64);});
            output_stream = Some(output_device.build_output_stream(output_config,
        move |data: &mut [f32], _| {
                    let mut l_consumer = loutcons.lock().unwrap();
                    let mut r_consumer = routcons.lock().unwrap();
                    for i in data.chunks_exact_mut(2) {
                        i[0] = l_consumer.try_pop().unwrap_or(0.0);
                        i[1] = r_consumer.try_pop().unwrap_or(0.0);
                    }
                },
                move |err| {panic!("Output stream error: {}", err)},
                None
            ).unwrap());
        }else{
            let cons_clone = cons.clone();
            let outprod_clone = outprod.clone();
            std::thread::spawn(move || {process_mono_audio(app_clone, cons_clone, outprod_clone, sample_rate, channels,64);});
            
            output_stream = Some(output_device.build_output_stream(output_config,
                move |data: &mut [f32], _| {
                    let mut consumer = outcons.lock().unwrap();
                    for i in data.iter_mut() {
                        *i = consumer.try_pop().unwrap_or(0.0);
                    }
                },
                move |err| {panic!("Output stream error: {}", err)},
                None
            ).unwrap());
        }
        
        strm.play()?;
        if let Some(out_strm) = output_stream {
            out_strm.play().unwrap();
        }

        std::thread::sleep(Duration::from_millis(100));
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

### `src/models.rs`

- 16,792 bytes; 551 lines; SHA-256 `9dd4ef9641a5e679da6dbcf3806ecb8c69340849ef1f2108fdced18b85f7e0ff`.

```rust
pub mod models{
    use std::{cell::RefCell, collections::HashMap, f32, rc::Rc, sync::{Arc, Mutex}};

use serde::{Deserialize, Serialize};
use uuid::Uuid;

use crate::Dao::dao::Dao;


    #[derive(Debug,Serialize,Deserialize)]
    pub struct EqProfile{
        pub id: Uuid,
        pub nodes: HashMap<Uuid,Arc<Mutex<EqNode>>>,
        pub name: String,
        pub preamp: Option<f32>,
        pub root: Option<Arc<Mutex<EqNode>>>,
        pub channel: u8
    }

    impl EqProfile{
        pub fn new(name: &str,preamp: Option<f32>,channel: u8) -> Self{
            Self { id: Uuid::new_v4(), name: name.to_string(), preamp, root: None,nodes: HashMap::new(),channel}
        }

        pub fn add_node(&mut self,parent: Option<Uuid>,node: EqNode){
            let id = node.id.clone();
            let node_rc = Arc::new(Mutex::new(node));
            
            if let Some(paren) = parent{
                if let Some(nd) = self.nodes.get(&paren){
                    nd.lock().unwrap().children.push(Arc::clone(&node_rc));
                }
            } else {
                self.root = Some(Arc::clone(&node_rc));
            }            
            self.nodes.insert(id, node_rc);
        }

        pub fn deactive_node(&mut self,id: Uuid){
            if let Some(x) = self.nodes.get(&id){
                x.lock().unwrap().enabled = false;
            }
        }

        pub fn activate_node(&mut self,id: Uuid){
            if let Some(x) = self.nodes.get(&id){
                x.lock().unwrap().enabled = true;
            }
        }

        pub fn cleanup(&mut self){
            if let Some(z) = &self.root{
                z.lock().unwrap()._inorder(&mut self.nodes,None);
            }   
        }

        pub fn finalize(&mut self){
            self.cleanup();
        }

        pub fn update_node(&mut self,nd_id: Uuid,bnd_op: BandOp,o_op: Option<BandUpdate>){
            if let Some(nd) = self.nodes.get(&nd_id){
                use BandOp::*;
                match bnd_op{
                    UpdateBand(bnd_id) => {
                        if let Some(bnd_idx) = nd.lock().unwrap().band_map.get(&bnd_id){
                            use BandUpdate::*;
                            if let Some(op) = o_op{ 
                                match op{
                                    UpdateFilter(fi) => {nd.lock().unwrap().bands[*bnd_idx].update_filter(fi);},
                                    UpdateGain(ga) => {nd.lock().unwrap().bands[*bnd_idx].update_gain(ga);},
                                    UpdateFreq(fr) => {nd.lock().unwrap().bands[*bnd_idx].update_freq(fr);},
                                    UpdateQ(q) => {nd.lock().unwrap().bands[*bnd_idx].update_q(q);},
                                    _ => {}
                                }
                            }
                        }
                    },
                    AddBand => {
                        if let Some(op) = o_op{
                            use BandUpdate::*;
                            match op{
                                Create(fi,ga,fr,sr,q) => {nd.lock().unwrap().add_band(fr,fi, Some(ga),sr,q);},
                                _ => {}
                            }
                        }
                               
                    },
                    DeleteBand(bnd_id) => {
                        nd.lock().unwrap().disable_band(bnd_id);
                    },
                }
            }
        }

        pub fn get_node(&self, id: Uuid) -> Option<Arc<Mutex<EqNode>>> {
            self.nodes.get(&id).cloned()
        }

        pub fn get_root(&self) -> Option<Arc<Mutex<EqNode>>> {
            self.root.clone()
        }

        pub fn get_name(&self) -> &str {
            &self.name
        }

        pub fn set_name(&mut self, name: &str) {
            self.name = name.to_string();
        }

        pub fn get_preamp(&self) -> Option<f32> {
            self.preamp
        }

        pub fn set_preamp(&mut self, preamp: Option<f32>) {
            self.preamp = preamp;
        }

        pub fn get_id(&self) -> Uuid {
            self.id
        }

        pub fn node_count(&self) -> usize {
            self.nodes.len()
        }

        pub fn is_empty(&self) -> bool {
            self.nodes.is_empty()
        }

        pub fn clear(&mut self) {
            self.nodes.clear();
            self.root = None;
        }
    }


    #[derive(Debug,Clone, Copy,PartialEq, Eq,Serialize,Deserialize)]
    pub enum BandOp{
        AddBand,
        UpdateBand(Uuid),
        DeleteBand(Uuid)
    }

    #[derive(Debug,Clone, Copy,Serialize,Deserialize)]
    pub enum BandUpdate{
        UpdateFilter(Option<EqFilter>),
        UpdateGain(f32),
        UpdateFreq(Freq),
        UpdateQ(f64),
        Create(Option<EqFilter>,f32,Freq,usize,f64)
    }

    #[derive(Debug,Clone,Serialize,Deserialize)]
    pub struct EqNode{
        pub id: Uuid,
        pub name: Option<String>,
        pub enabled: bool,
        pub bands: Vec<EqBand>,
        pub children: Vec<Arc<Mutex<EqNode>>>,
        pub band_map: HashMap<Uuid,usize>
    }

    

    impl EqNode{
        pub fn new(name: Option<String>) -> Self{
            Self { id: Uuid::new_v4(), name, enabled: true, bands: vec![], children: vec![],band_map: HashMap::new()}
        }

        pub fn add_band(&mut self,freq: Freq,filter: Option<EqFilter>,gain: Option<f32>,sample_rate:usize,q: f64){
            let band = EqBand::new(freq, filter, gain,sample_rate,q);
            let id = band.id;
            self.bands.push(band);
            self.band_map.insert(id, self.bands.len()-1);
        }
        
        fn _inorder(&mut self,map: &mut HashMap<Uuid,Arc<Mutex<EqNode>>>,parent: Option<&mut EqNode>){  
            if !self.enabled{
                let children = std::mem::take(&mut self.children);
                for i in children{
                    map.remove(&i.lock().unwrap().id);
                    i.lock().unwrap()._inorder(map,Some(self));
                }
                self.children.clear();
                self.band_map.clear();
                self.bands.clear();
                if let Some(paren) =  parent{
                    paren._delete_child(&self.id);             
                }
            }
        }

        fn _delete_child(&mut self,id: &Uuid){
            for (idx,v) in self.children.iter().enumerate(){
                if &v.lock().unwrap().id == id{
                    self.children.remove(idx);
                    break;
                }
            }
        }

        pub fn disable_band(&mut self,id: Uuid){
            if let Some(idx) = self.band_map.get(&id){
                self.bands[*idx].enabled = false;
            }
        }

        pub fn enable_band(&mut self,id: Uuid){
            if let Some(idx) = self.band_map.get(&id){
                self.bands[*idx].enabled = true;
            }
        }

        pub fn get_band(&self, id: Uuid) -> Option<&EqBand> {
            if let Some(idx) = self.band_map.get(&id){
                self.bands.get(*idx)
            } else {
                None
            }
        }

        pub fn get_band_mut(&mut self, id: Uuid) -> Option<&mut EqBand> {
            if let Some(idx) = self.band_map.get(&id){
                self.bands.get_mut(*idx)
            } else {
                None
            }
        }

        pub fn cleanup(&mut self) {
            let mut n_bands= vec![];
            for v in &self.bands{
                if v.enabled{
                    n_bands.push(v.clone());
                }
            }
            self.bands = n_bands;
            self.band_map.clear();
            self.bands.iter().enumerate().for_each(|(idx,x)| {
                self.band_map.insert(x.id, idx);
            });   
        }

        pub fn finalize(&mut self){
            self.cleanup();
        }

        pub fn get_id(&self) -> Uuid {
            self.id
        }

        pub fn get_name(&self) -> Option<&String> {
            self.name.as_ref()
        }

        pub fn set_name(&mut self, name: Option<String>) {
            self.name = name;
        }

        pub fn is_enabled(&self) -> bool {
            self.enabled
        }

        pub fn enable(&mut self) {
            self.enabled = true;
        }

        pub fn disable(&mut self) {
            self.enabled = false;
        }

        pub fn band_count(&self) -> usize {
            self.bands.len()
        }

        pub fn child_count(&self) -> usize {
            self.children.len()
        }

        pub fn get_child(&self, id: Uuid) -> Option<Arc<Mutex<EqNode>>> {
            for child in &self.children {
                if child.lock().unwrap().id == id {
                    return Some(child.clone());
                }
            }
            None
        }

        pub fn add_child(&mut self, child: Arc<Mutex<EqNode>>) {
            self.children.push(child);
        }

        pub fn remove_child(&mut self, id: Uuid) -> bool {
            if let Some(idx) = self.children.iter().position(|c| c.lock().unwrap().id == id) {
                self.children.remove(idx);
                return true;
            }
            false
        }

        pub fn clear_bands(&mut self) {
            self.bands.clear();
            self.band_map.clear();
        }

        pub fn clear_children(&mut self) {
            self.children.clear();
        }

    }



    #[derive(Debug,Clone,Copy,Serialize,Deserialize)]
    pub struct EqBand{
        pub id: Uuid,
        pub enabled: bool,
        pub filter: Option<EqFilter>,
        pub sample_rate: usize,
        pub q: f64,
        pub freq: Freq,
        pub gain: f32,
    }

    impl EqBand{
        pub fn new(freq: Freq, filter: Option<EqFilter>,gain: Option<f32>,sample_rate: usize,q:f64) -> Self{
            Self { id: Uuid::new_v4(), enabled: true, filter, freq, gain: gain.unwrap_or(0.0),sample_rate,q}
        }

        pub fn update_filter(&mut self,filter: Option<EqFilter>) {
            self.filter = filter
        }

        pub fn update_freq(&mut self,freq: Freq) {
            self.freq = freq;
        }

        pub fn update_gain(&mut self,gain: f32){
            self.gain = gain;
        }

        pub fn update_q(&mut self,q: f64){
            self.q = q;
        }

        pub fn update_sample_rate(&mut self,sample_rate: usize){
            self.sample_rate = sample_rate;
        }

        pub fn get_center_freq(&self) -> usize {
            match self.freq {
                Freq::Point(f) => f,
                Freq::Range(start, end) => (start + end) / 2,
            }
        }

        pub fn get_freq_range(&self) -> Option<(usize, usize)> {
            match self.freq {
                Freq::Range(start, end) => Some((start, end)),
                Freq::Point(_) => None,
            }
        }

        pub fn is_range(&self) -> bool {
            matches!(self.freq, Freq::Range(_, _))
        }

        pub fn is_point(&self) -> bool {
            matches!(self.freq, Freq::Point(_))
        }

        pub fn enable(&mut self){
            self.enabled = true;
        }

        pub fn disable(&mut self){
            self.enabled = false;
        }

    }

    #[derive(Debug,Clone,Copy,Serialize,Deserialize)]
    pub enum EqFilter{
        Peaking,
        LowShelf,
        HighShelf,
        LowPass,
        HighPass,
        BandPass,
        Notch,
    }

    impl ToString for EqFilter{
        fn to_string(&self) -> String {
            use EqFilter::*;
            match self{
                Peaking => {"peaking"},
                LowShelf => {"lowshelf"},
                HighShelf => {"highshelf"},
                LowPass => {"lowpass"},
                HighPass => {"highpass"},
                BandPass => {"bandpass"},
                Notch => {"notch"},               
            }.to_string()
        }
    }

    impl From<String> for EqFilter{
        fn from(value: String) -> Self {
            use EqFilter::*;
            match &value.to_lowercase()[..]{
                "peaking" => {Peaking},
                "lowshelf" => {LowShelf},
                "highshelf" => {HighShelf},
                "lowpass" => {LowPass},
                "highpass" => {HighPass},
                "bandpass" => {BandPass},
                "notch" => {Notch},
                _ => {Peaking}
            }
        }
    }


    #[derive(Debug,Clone,Copy,Serialize,Deserialize)]
   pub enum Freq{
    Point(usize),
    Range(usize,usize)
   } 


    pub struct App{
        pub profiles: Vec<EqProfile>,
        pub dirty: bool,
        pub cur_buff: String,
        pub is_buff_dirty: bool,
        pub dao: Dao,
        pub current_interface: SelectInterfaces,
        pub selected_profile_idx: usize,
        pub selected_node_idx: usize,
        pub selected_band_idx: usize,
        pub selected_filter_idx: usize,
        pub message: Option<String>,
    }

    impl App{
        pub fn new(dir: String) -> Self{
            Self { 
                profiles: vec![], 
                dirty: false, 
                cur_buff:String::new(), 
                is_buff_dirty: false, 
                dao: Dao::new(dir),
                current_interface: SelectInterfaces::default(),
                selected_profile_idx: 0,
                selected_node_idx: 0,
                selected_band_idx: 0,
                selected_filter_idx: 0,
                message: None,
            }
        }

        pub fn is_loaded(&self,name: &str) -> bool{
            self.profiles.iter().any(|x| &x.name[..] == name)
        }


   }


   #[derive(Debug,Clone, Copy,PartialEq, Eq)]
   pub enum SelectInterfaces{
        AddProfile,
        AddNode,
        DeleteNode,
        SelectNode,
        UpdateNode,
        AddEqBand,
        DeleteEqBand,
        SelectEqBand,
        UpdateEqBand,
        SelectFilter,
        ViewEqCurve,
        DeleteProfile,
        SelectProfile,
        SearchProfile,
        UpdateProfile,
        AllProfiles,
        SaveProfile,
        SaveProfiles,
        Finalize,
        Load,
        Unload
   }

   impl Default for SelectInterfaces{
        fn default() -> Self {
            SelectInterfaces::AddProfile
        }

   }

   impl SelectInterfaces{
        pub const ALL: [SelectInterfaces;21] = [SelectInterfaces::AddProfile,SelectInterfaces::AddNode,SelectInterfaces::DeleteNode,SelectInterfaces::SelectNode,SelectInterfaces::UpdateNode,SelectInterfaces::AddEqBand,SelectInterfaces::DeleteEqBand,SelectInterfaces::SelectEqBand,SelectInterfaces::UpdateEqBand,SelectInterfaces::SelectFilter,SelectInterfaces::ViewEqCurve,SelectInterfaces::DeleteProfile,SelectInterfaces::SelectProfile,SelectInterfaces::SearchProfile,SelectInterfaces::UpdateProfile,SelectInterfaces::AllProfiles,SelectInterfaces::SaveProfile,SelectInterfaces::SaveProfiles,SelectInterfaces::Finalize,SelectInterfaces::Load,SelectInterfaces::Unload];

        pub fn name(&self) -> &'static str{
            match self{
                SelectInterfaces::AddProfile => {"AddProfile"},
                SelectInterfaces::AddNode => {"AddNode"},
                SelectInterfaces::DeleteNode => {"DeleteNode"},
                SelectInterfaces::SelectNode => {"SelectNode"},
                SelectInterfaces::UpdateNode => {"UpdateNode"},
                SelectInterfaces::AddEqBand => {"AddEqBand"},
                SelectInterfaces::DeleteEqBand => {"DeleteEqBand"},
                SelectInterfaces::SelectEqBand => {"SelectEqBand"},
                SelectInterfaces::UpdateEqBand => {"UpdateEqBand"},
                SelectInterfaces::SelectFilter => {"SelectFilter"},
                SelectInterfaces::ViewEqCurve => {"ViewEqCurve"},
                SelectInterfaces::DeleteProfile => {"DeleteProfile"},
                SelectInterfaces::SelectProfile => {"SelectProfile"},
                SelectInterfaces::SearchProfile => {"SearchProfile"},
                SelectInterfaces::UpdateProfile => {"UpdateProfile"},
                SelectInterfaces::SaveProfile => {"SaveProfile"},
                SelectInterfaces::SaveProfiles => {"SaveProfiles"},
                SelectInterfaces::Finalize => {"Finalize"},
                SelectInterfaces::Load => {"Load"},
                SelectInterfaces::Unload => {"Unload"},
                SelectInterfaces::AllProfiles => {"AllProfiles"},
            }

        }

        pub fn next(&self) -> SelectInterfaces{
            let idx = Self::ALL.iter().position(|x| x == self).unwrap();
            Self::ALL[(idx+1) % Self::ALL.len()]
        }

        pub fn prev(&self) -> SelectInterfaces{
            let idx = Self::ALL.iter().position(|x| x == self).unwrap();
            Self::ALL[(idx+Self::ALL.len()-1) % Self::ALL.len()]
        }

   }





}
```

### `src/processing.rs`

- 5,461 bytes; 121 lines; SHA-256 `d8fc7dd426d0ef111ae6eb80a1b410321ad610f5180a7997332680b62ff65772`.

```rust
pub mod process{
    use std::sync::{Arc, Mutex};
    use std::collections::HashMap;
    use ringbuf::traits::{Consumer, Producer};
    use uuid::Uuid;
    use crate::models::models::{App, EqProfile, EqNode, EqBand, EqFilter};
    use crate::filters::filters::Biquad;


    pub fn process_mono_audio(app: Arc<Mutex<App>>, cons: Arc<Mutex<impl Consumer<Item = f32> + Send>>, prod: Arc<Mutex<impl Producer<Item = f32> + Send>>, sample_rate: u32, _channels: u16,batch_sz:usize){
        let mut biquad_cache: HashMap<(Uuid,Uuid), Biquad> = HashMap::new();
        loop {
            let mut samples = Vec::with_capacity(batch_sz);
            let mut consumer = cons.lock().unwrap();

            for _ in 0..batch_sz {
                if let Some(sample) = consumer.try_pop() {
                    samples.push(sample);
                }
            }
            
            if samples.is_empty() {
                std::thread::sleep(std::time::Duration::from_micros(100));
                continue;
            }

            let app_guard = app.lock().unwrap();
            if let Some(profile) = app_guard.profiles.get(app_guard.selected_profile_idx) {
                let processed = apply_eq_profile(&samples, profile, sample_rate as usize, &mut biquad_cache);
                drop(app_guard);
                
                let mut producer = prod.lock().unwrap();
                for sample in processed {
                    let _ = producer.try_push(sample);
                }
            }
        }
    }

    pub fn process_stereo_audio(app: Arc<Mutex<App>>, lcons: Arc<Mutex<impl Consumer<Item = f32> + Send>>,rcons: Arc<Mutex<impl Consumer<Item = f32> + Send>>, lprod: Arc<Mutex<impl Producer<Item = f32> + Send>>, rprod: Arc<Mutex<impl Producer<Item = f32> + Send>>, sample_rate: u32, _channels: u16,batch_sz:usize){
        let mut l_biquad_cache: HashMap<(uuid::Uuid, uuid::Uuid), Biquad> = HashMap::new();
        let mut r_biquad_cache: HashMap<(uuid::Uuid, uuid::Uuid), Biquad> = HashMap::new();
        
        loop {
            let mut l_samples = Vec::with_capacity(batch_sz);
            let mut r_samples = Vec::with_capacity(batch_sz);
            let mut l_consumer = lcons.lock().unwrap();
            let mut r_consumer = rcons.lock().unwrap();
            
            for _ in 0..batch_sz {
                if let Some(sample) = l_consumer.try_pop() {
                    l_samples.push(sample);
                }
                if let Some(sample) = r_consumer.try_pop() {
                    r_samples.push(sample);
                }
            }
            
            if l_samples.is_empty() && r_samples.is_empty() {
                std::thread::sleep(std::time::Duration::from_micros(100));
                continue;
            }

            let app_guard = app.lock().unwrap();
            if let Some(profile) = app_guard.profiles.get(app_guard.selected_profile_idx) {
                let l_processed = apply_eq_profile(&l_samples, profile, sample_rate as usize, &mut l_biquad_cache);
                let r_processed = apply_eq_profile(&r_samples, profile, sample_rate as usize, &mut r_biquad_cache);
                drop(app_guard);
                
                let mut l_producer = lprod.lock().unwrap();
                let mut r_producer = rprod.lock().unwrap();
                for (l, r) in l_processed.into_iter().zip(r_processed.into_iter()) {
                    let _ = l_producer.try_push(l);
                    let _ = r_producer.try_push(r);
                }
            }
        }
    }

    fn apply_eq_profile(samples: &Vec<f32>, profile: &EqProfile, sample_rate: usize, biquad_cache: &mut HashMap<(uuid::Uuid, uuid::Uuid), Biquad>) -> Vec<f32> {
        let mut processed = samples.clone();

        if let Some(root) = profile.get_root() {
            let root_node = root.lock().unwrap();
            processed = process_node_recursive(&processed, &root_node, sample_rate, biquad_cache);
        }
        
        if let Some(preamp) = profile.get_preamp() {
            let preamp_gain = 10.0_f32.powf(preamp / 20.0);
            for sample in processed.iter_mut() {
                *sample *= preamp_gain;
            }
        }
        processed
    }

    fn process_node_recursive(samples: &Vec<f32>, node: &EqNode, sample_rate: usize, biquad_cache: &mut HashMap<(Uuid,Uuid), Biquad>) -> Vec<f32> {
        let mut processed = samples.clone();
        for band in &node.bands {
            if band.enabled {
                processed = process_band(&processed, band, node.id, sample_rate, biquad_cache);
            }
        }
        for child in &node.children {
            let child_node = child.lock().unwrap();
            processed = process_node_recursive(&processed, &child_node, sample_rate, biquad_cache);
        }
        processed
    }

    fn process_band(samples: &Vec<f32>, band: &EqBand, node_id: Uuid, sample_rate: usize, biquad_cache: &mut HashMap<(Uuid,Uuid), Biquad>) -> Vec<f32> {
        let cache_key = (node_id, band.id);
        biquad_cache.entry(cache_key).or_insert_with(|| {Biquad::new(band.filter.unwrap_or(EqFilter::Peaking), band.freq, sample_rate, band.q, Some(band.gain as f64))});
        let mut processed = Vec::with_capacity(samples.len());
        for &sample in samples {
            let biquad = biquad_cache.get_mut(&cache_key).unwrap();
            processed.push(biquad.biquad_pass_mut(sample));
        }
        processed
    }
}
```

### `src/render.rs`

- 40,487 bytes; 911 lines; SHA-256 `68553aaa8e279919df237ad317fb6d907771aa0aea598fcf790ce3999837e78f`.

```rust
pub mod render{
   // Use the ratatui-sci-fi widget lib for faster widgets

use std::{error::Error, io::Stdout, sync::{Arc, Mutex}};
use crossterm::{event::{DisableMouseCapture, KeyCode, KeyEvent}, execute, terminal::{LeaveAlternateScreen, disable_raw_mode}};
use ratatui::{Frame, Terminal, backend::CrosstermBackend, layout::{Constraint, Direction, Layout, Rect}, style::Style};
use cpal::{Host, HostId};
use crossterm::event::{self, Event};
use ratatui::{widgets::{Block, Borders, List, ListItem}};
use cpal::traits::HostTrait; 
use std::time::Duration;
use ratatui::{widgets::{Paragraph, Wrap}, style::{Color, Modifier}, text::{Line, Span}};
use crate::models::models::{App, SelectInterfaces, EqProfile, EqNode, EqBand, EqFilter, Freq};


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

   pub fn select_output_device(terminal: &mut Terminal<CrosstermBackend<Stdout>>, host: &Host) -> Result<String, Box<dyn Error>> {
      let mut state = SelectionState::new(host.output_devices()?.map(|d| d.to_string()).collect::<Vec<String>>());
      terminal.clear()?;

      loop {
         terminal.draw(|f| {
               let size = f.area();
               let block = Block::default().title("Select output device").borders(Borders::ALL);  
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

   pub fn run_app(terminal:&mut Terminal<CrosstermBackend<Stdout>>,app: Arc<Mutex<App>>) -> Result<(),Box<dyn Error>>{
      let mut last_tick = std::time::Instant::now();
      let tick_rate = Duration::from_millis(16); // 60 FPS
      
      loop {
         terminal.draw(|f| {
               let mut app_guard = app.lock().unwrap();
               app_guard.dao.load_all_confs();
               draw_ui(f, &app_guard);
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

   fn draw_ui(f: &mut Frame, app: &App) {
      let size = f.area();
      
      let chunks = Layout::default().direction(Direction::Vertical).constraints([
            Constraint::Length(3),
            Constraint::Min(0),
            Constraint::Length(3),
         ]).split(size);

      let header_text = vec![Line::from(vec![Span::styled("TrEq", Style::default().fg(Color::Cyan).add_modifier(Modifier::BOLD)),Span::raw(" - Hyper Customizable Equalizer TUI")])];
      let header = Paragraph::new(header_text).block(Block::default().borders(Borders::ALL)).style(Style::default().fg(Color::White));
      f.render_widget(header, chunks[0]);

      match app.current_interface {
         SelectInterfaces::AddProfile => draw_add_profile(f, chunks[1], app),
         SelectInterfaces::SelectProfile => draw_select_profile(f, chunks[1], app),
         SelectInterfaces::AddNode => draw_add_node(f, chunks[1], app),
         SelectInterfaces::SelectNode => draw_select_node(f, chunks[1], app),
         SelectInterfaces::AddEqBand => draw_add_band(f, chunks[1], app),
         SelectInterfaces::SelectEqBand => draw_select_band(f, chunks[1], app),
         SelectInterfaces::UpdateEqBand => draw_update_band(f, chunks[1], app),
         SelectInterfaces::SelectFilter => draw_select_filter(f, chunks[1], app),
         SelectInterfaces::ViewEqCurve => draw_eq_curve(f, chunks[1], app),
         SelectInterfaces::UpdateNode => draw_update_node(f, chunks[1], app),
         SelectInterfaces::UpdateProfile => draw_update_profile(f, chunks[1], app),
         SelectInterfaces::DeleteNode => draw_delete_node(f, chunks[1], app),
         SelectInterfaces::DeleteEqBand => draw_delete_band(f, chunks[1], app),
         SelectInterfaces::DeleteProfile => draw_delete_profile(f, chunks[1], app),
         SelectInterfaces::SearchProfile => draw_search_profile(f, chunks[1], app),
         SelectInterfaces::SaveProfile => draw_save_profile(f, chunks[1], app),
         SelectInterfaces::SaveProfiles => draw_save_profiles(f, chunks[1], app),
         SelectInterfaces::Finalize => draw_finalize(f, chunks[1], app),
         SelectInterfaces::Load => draw_load(f, chunks[1], app),
         SelectInterfaces::Unload => draw_unload(f, chunks[1], app),
         SelectInterfaces::AllProfiles => draw_allprofiles(f,chunks[1],app)
      }

      let footer_text = if let Some(msg) = &app.message {
         vec![Line::from(vec![Span::styled(format!("Interface: {} | ", app.current_interface.name()), Style::default().fg(Color::Gray)),Span::styled(msg, Style::default().fg(Color::Yellow))])]
      } else {
         vec![Line::from(vec![Span::styled(format!("Interface: {}", app.current_interface.name()), Style::default().fg(Color::Gray))])]
      };
      let footer = Paragraph::new(footer_text).block(Block::default().borders(Borders::ALL)).style(Style::default().fg(Color::White));
      f.render_widget(footer, chunks[2]);

   }

   fn draw_default(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {
      let text = vec![
         Line::from("Use Tab to navigate between interfaces"),
         Line::from("Press Enter to select"),
         Line::from("Press 'q' to quit"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Help").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_add_profile(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      let text = vec![
         Line::from("Add New Profile"),
         Line::from(""),
         Line::from(format!("Buffer: {}", app.cur_buff)),
         Line::from(""),
         Line::from("Type profile name and press Enter"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Add Profile").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_select_profile(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      let items: Vec<ListItem> = app.profiles.iter().enumerate().map(|(i, p)| {
         let prefix = if i == app.selected_profile_idx { "> " } else { "  " };
         let status = if p.get_preamp().is_some() { format!(" (Preamp: {:.1}dB)", p.get_preamp().unwrap()) } else { String::new() };
         ListItem::new(format!("{}{}{} - {} bands", prefix, p.get_name(), status, p.node_count()))
      }).collect();
      let list = List::new(items).block(Block::default().title("Select Profile").borders(Borders::ALL)).style(Style::default().fg(Color::White));
      f.render_widget(list, area);
   }

   fn draw_add_node(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      let text = vec![
         Line::from("Add New EQ Node"),
         Line::from(""),
         Line::from(format!("Buffer: {}", app.cur_buff)),
         Line::from(""),
         Line::from("Type node name and press Enter"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Add Node").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_select_node(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      if app.selected_profile_idx >= app.profiles.len() {
         let text = vec![Line::from("No profile selected")];
         let paragraph = Paragraph::new(text).block(Block::default().title("Select Node").borders(Borders::ALL));
         f.render_widget(paragraph, area);
         return;
      }
      let profile = &app.profiles[app.selected_profile_idx];
      let nodes: Vec<_> = profile.nodes.values().collect();
      let items: Vec<ListItem> = nodes.iter().enumerate().map(|(i, node)| {
         let node = node.lock().unwrap();
         let prefix = if i == app.selected_node_idx { "> " } else { "  " };
         let name = node.get_name().as_ref().map(|s| s.as_str()).unwrap_or("Unnamed");
         let status = if node.is_enabled() { "[Enabled]" } else { "[Disabled]" };
         ListItem::new(format!("{}{} {} - {} bands", prefix, name, status, node.band_count()))
      }).collect();
      let list = List::new(items).block(Block::default().title("Select Node").borders(Borders::ALL)).style(Style::default().fg(Color::White));
      f.render_widget(list, area);
   }

   fn draw_add_band(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      let text = vec![
         Line::from("Add New EQ Band"),
         Line::from(""),
         Line::from(format!("Buffer: {}", app.cur_buff)),
         Line::from(""),
         Line::from("Format: freq,gain,q (e.g., 1000,3.0,1.0)"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Add Band").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_select_band(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      if app.selected_profile_idx >= app.profiles.len() {
         let text = vec![Line::from("No profile selected")];
         let paragraph = Paragraph::new(text).block(Block::default().title("Select Band").borders(Borders::ALL));
         f.render_widget(paragraph, area);
         return;
      }
      let profile = &app.profiles[app.selected_profile_idx];
      let nodes: Vec<_> = profile.nodes.values().collect();
      if app.selected_node_idx >= nodes.len() {
         let text = vec![Line::from("No node selected")];
         let paragraph = Paragraph::new(text).block(Block::default().title("Select Band").borders(Borders::ALL));
         f.render_widget(paragraph, area);
         return;
      }

      let node = nodes[app.selected_node_idx].lock().unwrap();      
      let items: Vec<ListItem> = node.bands.iter().enumerate().map(|(i, band)| {
         let prefix = if i == app.selected_band_idx { "> " } else { "  " };
         let freq = match band.freq {
            Freq::Point(f) => format!("{}Hz", f),
            Freq::Range(s, e) => format!("{}-{}Hz", s, e),
         };
         let filter = band.filter.map(|f| f.to_string()).unwrap_or("None".to_string());
         let status = if band.enabled { "[On]" } else { "[Off]" };
         ListItem::new(format!("{}{} {} {:.1}dB Q={:.1} {}", prefix, freq, filter, band.gain, band.q, status))
      }).collect();
      let list = List::new(items).block(Block::default().title("Select Band").borders(Borders::ALL)).style(Style::default().fg(Color::White));
      f.render_widget(list, area);
   }

   fn draw_update_band(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      let text = vec![
         Line::from("Update EQ Band"),
         Line::from(""),
         Line::from(format!("Buffer: {}", app.cur_buff)),
         Line::from(""),
         Line::from("Format: freq,gain,q (e.g., 1000,3.0,1.0)"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Update Band").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_select_filter(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      let filters = vec!["Peaking", "LowShelf", "HighShelf", "LowPass", "HighPass", "BandPass", "Notch","None"];
      
      let items: Vec<ListItem> = filters.iter().enumerate().map(|(i, filter)| {
         let prefix = if i == app.selected_filter_idx { "> " } else { "  " };
         ListItem::new(format!("{}{}", prefix, filter))
      }).collect();
      let list = List::new(items).block(Block::default().title("Select Filter Type").borders(Borders::ALL)).style(Style::default().fg(Color::White));
      f.render_widget(list, area);
   }

   fn draw_eq_curve(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      if app.selected_profile_idx >= app.profiles.len() {
         let text = vec![Line::from("No profile selected")];
         let paragraph = Paragraph::new(text).block(Block::default().title("EQ Curve").borders(Borders::ALL));
         f.render_widget(paragraph, area);
         return;
      }
      let profile = &app.profiles[app.selected_profile_idx];
      let nodes: Vec<_> = profile.nodes.values().collect();
      if nodes.is_empty() {
         let text = vec![Line::from("No EQ bands configured")];
         let paragraph = Paragraph::new(text).block(Block::default().title("EQ Curve").borders(Borders::ALL));
         f.render_widget(paragraph, area);
         return;
      }

      let mut all_bands = Vec::new();
      for node in &nodes {
         let node = node.lock().unwrap();
         for band in &node.bands {
            if band.enabled {
               all_bands.push(band.clone());
            }
         }
      }

      if all_bands.is_empty() {
         let text = vec![Line::from("No enabled bands")];
         let paragraph = Paragraph::new(text)
            .block(Block::default().title("EQ Curve").borders(Borders::ALL));
         f.render_widget(paragraph, area);
         return;
      }

      let mut text = vec![
         Line::from("Frequency Response"),
         Line::from(""),
         Line::from("+12dB |"),
         Line::from(" +6dB |"),
         Line::from("  0dB |----------------"),
         Line::from(" -6dB |"),
         Line::from("-12dB |"),
         Line::from(""),
         Line::from("20Hz    200Hz   2kHz    20kHz"),
         Line::from(""),
         Line::from("Active Bands:")
      ];
      for (i, band) in all_bands.iter().enumerate() {
         let freq = match band.freq {
            Freq::Point(f) => format!("{}Hz", f),
            Freq::Range(s, e) => format!("{}-{}Hz", s, e),
         };
         let filter = band.filter.map(|f| f.to_string()).unwrap_or("None".to_string());
         text.push(Line::from(format!("  {}. {} {} {:.1}dB Q={:.1}", i + 1, freq, filter, band.gain, band.q)));
      }
      let paragraph = Paragraph::new(text).block(Block::default().title("EQ Curve (Simplified)").borders(Borders::ALL)).wrap(Wrap { trim: false });
      f.render_widget(paragraph, area);
   }

   fn draw_update_node(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      let text = vec![
         Line::from("Update Node"),
         Line::from(""),
         Line::from(format!("Buffer: {}", app.cur_buff)),
         Line::from(""),
         Line::from("Type new node name and press Enter"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Update Node").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_update_profile(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      let text = vec![
         Line::from("Update Profile"),
         Line::from(""),
         Line::from(format!("Buffer: {}", app.cur_buff)),
         Line::from(""),
         Line::from("Type new profile name and press Enter"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Update Profile").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_delete_node(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {
      let text = vec![
         Line::from("Delete Node"),
         Line::from(""),
         Line::from("Press Enter to confirm deletion"),
         Line::from("Press Esc to cancel"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Delete Node").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_delete_band(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {
      let text = vec![
         Line::from("Delete Band"),
         Line::from(""),
         Line::from("Press Enter to confirm deletion"),
         Line::from("Press Esc to cancel"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Delete Band").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_delete_profile(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {
      let text = vec![
         Line::from("Delete Profile"),
         Line::from(""),
         Line::from("Press Enter to confirm deletion"),
         Line::from("Press Esc to cancel"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Delete Profile").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_search_profile(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      let text = vec![
         Line::from("Search Profile"),
         Line::from(""),
         Line::from(format!("Buffer: {}", app.cur_buff)),
         Line::from(""),
         Line::from("Type search term and press Enter"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Search Profile").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_save_profile(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {
      let text = vec![
         Line::from("Save Profile"),
         Line::from(""),
         Line::from("Press Enter to save current profile"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Save Profile").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_save_profiles(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {
      let text = vec![
         Line::from("Save All Profiles"),
         Line::from(""),
         Line::from("Press Enter to save all profiles"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Save All Profiles").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_finalize(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {
      let text = vec![
         Line::from("Finalize Profile"),
         Line::from(""),
         Line::from("This will clean up disabled nodes and bands"),
         Line::from(""),
         Line::from("Press Enter to finalize"),
         Line::from("Press Esc to cancel"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Finalize").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }


   fn draw_allprofiles(f: &mut Frame,area: Rect,app: &App){
      let mut text = vec![
         Line::from("Available Profiles: "),
         Line::from("")
      ];
      for i in &app.dao.all_confs{
         text.push(Line::from(&i[..]));         
      }
      let para = Paragraph::new(text).block(Block::default().title("All available Profiles").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(para, area);
   }

   fn draw_load(f: &mut Frame, area: ratatui::layout::Rect, app: &App) {
      let text = vec![
         Line::from("Load Profile"),
         Line::from(""),
         Line::from(format!("Buffer: {}", app.cur_buff)),
         Line::from(""),
         Line::from("Type profile name to load and press Enter"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Load Profile").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn draw_unload(f: &mut Frame, area: ratatui::layout::Rect, _app: &App) {
      let text = vec![
         Line::from("Unload Profile"),
         Line::from(""),
         Line::from("Press Enter to unload current profile"),
         Line::from("Press Esc to cancel"),
      ];
      let paragraph = Paragraph::new(text).block(Block::default().title("Unload Profile").borders(Borders::ALL)).wrap(Wrap { trim: true });
      f.render_widget(paragraph, area);
   }

   fn handle_input(app: &mut App,key: KeyEvent){
      use KeyCode::*;      
      match key.code {
         Tab => {
            app.current_interface = app.current_interface.next();
            app.message = Some(format!("Switched to {}", app.current_interface.name()));
         },
         BackTab => {
            app.current_interface = app.current_interface.prev();
            app.message = Some(format!("Switched to {}", app.current_interface.name()));
         },
         Char(c) => {
            app.cur_buff.push(c);
            app.is_buff_dirty = true;
         },
         Backspace => {
            app.cur_buff.pop();
            app.is_buff_dirty = true;
         },
         Enter => {
            handle_enter(app);
         }
         Up => {
            handle_navigation(app, true);
         }
         Down => {
            handle_navigation(app, false);
         }
         Esc => {
            app.cur_buff.clear();
            app.is_buff_dirty = false;
            app.message = Some("Cancelled".to_string());
         }
         _ => {}
      }
   }

   fn handle_enter(app: &mut App) {
      use SelectInterfaces::*;      
      match app.current_interface {
         AddProfile => {
            if !app.cur_buff.is_empty() {
               let name = app.cur_buff.clone();
               app.profiles.push(EqProfile::new(&name, None, 2));
               app.cur_buff.clear();
               app.is_buff_dirty = false;
               app.message = Some(format!("Created profile: {}", name));
               app.current_interface = SelectProfile;
            }
         }
         AddNode => {
            if app.selected_profile_idx < app.profiles.len() && !app.cur_buff.is_empty() {
               let name = Some(app.cur_buff.clone());
               let node = EqNode::new(name);
               let profile = &mut app.profiles[app.selected_profile_idx];
               profile.add_node(None, node);
               app.cur_buff.clear();
               app.is_buff_dirty = false;
               app.message = Some("Node added".to_string());
               app.current_interface = SelectNode;
            }
         }
         AddEqBand => {
            if app.selected_profile_idx < app.profiles.len() {
               let profile = &app.profiles[app.selected_profile_idx];
               let nodes: Vec<_> = profile.nodes.values().collect();
               if app.selected_node_idx < nodes.len() {
                  let parts: Vec<&str> = app.cur_buff.split(',').collect();
                  if parts.len() >= 3 {
                     if let (Ok(freq), Ok(gain), Ok(q)) = (
                        parts[0].trim().parse::<usize>(),
                        parts[1].trim().parse::<f32>(),
                        parts[2].trim().parse::<f64>()
                     ) {
                        let node = nodes[app.selected_node_idx].clone();
                        let filters = [EqFilter::Peaking, EqFilter::LowShelf, EqFilter::HighShelf, EqFilter::LowPass, EqFilter::HighPass, EqFilter::BandPass, EqFilter::Notch];
                        let filter = filters.get(app.selected_filter_idx).copied().unwrap_or(EqFilter::Peaking);
                        node.lock().unwrap().add_band(Freq::Point(freq), Some(filter), Some(gain), 48000, q);
                        app.cur_buff.clear();
                        app.is_buff_dirty = false;
                        app.message = Some("Band added".to_string());
                        app.current_interface = SelectEqBand;
                     }
                  }
               }
            }
         }
         SelectFilter => {
            if app.selected_profile_idx < app.profiles.len() {
               let profile = &app.profiles[app.selected_profile_idx];
               let nodes: Vec<_> = profile.nodes.values().collect();
               if app.selected_node_idx < nodes.len() {
                  let node = nodes[app.selected_node_idx].clone();
                  let bands: Vec<_> = node.lock().unwrap().bands.iter().map(|b| b.id).collect();
                  if app.selected_band_idx < bands.len() {
                     let filters = [EqFilter::Peaking, EqFilter::LowShelf, EqFilter::HighShelf, EqFilter::LowPass, EqFilter::HighPass, EqFilter::BandPass, EqFilter::Notch];
                     let filter = filters.get(app.selected_filter_idx).copied().unwrap_or(EqFilter::Peaking);
                     let mut node = node.lock().unwrap();
                     if let Some(band) = node.get_band_mut(bands[app.selected_band_idx]) {
                        band.update_filter(Some(filter));
                     }
                     app.message = Some(format!("Filter changed to: {}", filter.to_string()));
                     app.current_interface = SelectEqBand;
                  }
               }
            }
         }
         DeleteProfile => {
            if app.selected_profile_idx < app.profiles.len() {
               app.profiles.remove(app.selected_profile_idx);
               if app.selected_profile_idx >= app.profiles.len() && !app.profiles.is_empty() {
                  app.selected_profile_idx = app.profiles.len() - 1;
               }
               app.message = Some("Profile deleted".to_string());
               app.current_interface = SelectProfile;
            }
         }
         DeleteNode => {
            if app.selected_profile_idx < app.profiles.len() {
               let profile = &mut app.profiles[app.selected_profile_idx];
               let nodes: Vec<_> = profile.nodes.keys().cloned().collect();
               if app.selected_node_idx < nodes.len() {
                  profile.deactive_node(nodes[app.selected_node_idx]);
                  app.message = Some("Node deactivated".to_string());
                  app.current_interface = SelectNode;
               }
            }
         }
         DeleteEqBand => {
            if app.selected_profile_idx < app.profiles.len() {
               let profile = &app.profiles[app.selected_profile_idx];
               let nodes: Vec<_> = profile.nodes.values().collect();
               if app.selected_node_idx < nodes.len() {
                  let node = nodes[app.selected_node_idx].clone();
                  let bands: Vec<_> = node.lock().unwrap().bands.iter().map(|b| b.id).collect();
                  if app.selected_band_idx < bands.len() {
                     node.lock().unwrap().disable_band(bands[app.selected_band_idx]);
                     app.message = Some("Band disabled".to_string());
                     app.current_interface = SelectEqBand;
                  }
               }
            }
         }
         SaveProfile => {
            if app.selected_profile_idx < app.profiles.len() {
               let profile = &app.profiles[app.selected_profile_idx];
               let fname = format!("{}.json", profile.get_name());
               if let Err(e) = app.dao.create_config(&fname, profile) {
                  app.message = Some(format!("Error saving: {}", e));
               } else {
                  app.message = Some(format!("Saved: {}", fname));
               }
            }
         }
         SaveProfiles => {
            let mut saved = 0;
            for profile in &app.profiles {
               let fname = format!("{}.json", profile.get_name());
               if app.dao.create_config(&fname, profile).is_ok() {
                  saved += 1;
               }
            }
            app.message = Some(format!("Saved {} profiles", saved));
         }
         Finalize => {
            if app.selected_profile_idx < app.profiles.len() {
               app.profiles[app.selected_profile_idx].finalize();
               app.message = Some("Profile finalized".to_string());
            }
         }
         Load => {
            if !app.cur_buff.is_empty() {
               let fname = format!("{}.json", app.cur_buff);
               if let Ok(Some(profile)) = app.dao.load_conf(&fname) {
                  app.profiles.push(profile);
                  app.cur_buff.clear();
                  app.is_buff_dirty = false;
                  app.message = Some(format!("Loaded: {}", fname));
                  app.current_interface = SelectProfile;
               } else {
                  app.message = Some(format!("Failed to load: {}", fname));
               }
            }
         }
         Unload => {
            if app.selected_profile_idx < app.profiles.len() {
               app.profiles.remove(app.selected_profile_idx);
               if app.selected_profile_idx >= app.profiles.len() && !app.profiles.is_empty() {
                  app.selected_profile_idx = app.profiles.len() - 1;
               }
               app.message = Some("Profile unloaded".to_string());
            }
         }
         UpdateProfile => {
            if app.selected_profile_idx < app.profiles.len() && !app.cur_buff.is_empty() {
               app.profiles[app.selected_profile_idx].set_name(&app.cur_buff);
               app.cur_buff.clear();
               app.is_buff_dirty = false;
               app.message = Some("Profile name updated".to_string());
            }
         }
         UpdateNode => {
            if app.selected_profile_idx < app.profiles.len() {
               let profile = &mut app.profiles[app.selected_profile_idx];
               let nodes: Vec<_> = profile.nodes.values().collect();
               if app.selected_node_idx < nodes.len() && !app.cur_buff.is_empty() {
                  nodes[app.selected_node_idx].lock().unwrap().set_name(Some(app.cur_buff.clone()));
                  app.cur_buff.clear();
                  app.is_buff_dirty = false;
                  app.message = Some("Node name updated".to_string());
               }
            }
         }
         UpdateEqBand => {
            if app.selected_profile_idx < app.profiles.len() {
               let profile = &app.profiles[app.selected_profile_idx];
               let nodes: Vec<_> = profile.nodes.values().collect();
               if app.selected_node_idx < nodes.len() {
                  let node = nodes[app.selected_node_idx].clone();
                  let bands: Vec<_> = node.lock().unwrap().bands.iter().map(|b| b.id).collect();
                  if app.selected_band_idx < bands.len() && !app.cur_buff.is_empty() {
                     let parts: Vec<&str> = app.cur_buff.split(',').collect();
                     if parts.len() >= 3 {
                        if let (Ok(freq), Ok(gain), Ok(q)) = (parts[0].trim().parse::<usize>(),parts[1].trim().parse::<f32>(),parts[2].trim().parse::<f64>()) {
                           let mut node = node.lock().unwrap();
                           if let Some(band) = node.get_band_mut(bands[app.selected_band_idx]) {
                              band.update_freq(Freq::Point(freq));
                              band.update_gain(gain);
                              band.update_q(q);
                           }
                           app.cur_buff.clear();
                           app.is_buff_dirty = false;
                           app.message = Some("Band updated".to_string());
                        }
                     }
                  }
               }
            }
         }
         SearchProfile => {
            if !app.cur_buff.is_empty() {
               let search = app.cur_buff.to_lowercase();
               for (i, profile) in app.profiles.iter().enumerate() {
                  if profile.get_name().to_lowercase().contains(&search) {
                     app.selected_profile_idx = i;
                     app.message = Some(format!("Found: {}", profile.get_name()));
                     app.current_interface = SelectProfile;
                     return;
                  }
               }
               app.message = Some("Not found".to_string());
            }
         }
         _ => {}
      }
   }

   fn handle_navigation(app: &mut App, up: bool) {
      use SelectInterfaces::*;      
      match app.current_interface {
         SelectProfile => {
            if !app.profiles.is_empty() {
               if up {
                  app.selected_profile_idx = if app.selected_profile_idx == 0 {
                     app.profiles.len() - 1
                  } else {
                     app.selected_profile_idx - 1
                  };
               } else {
                  app.selected_profile_idx = (app.selected_profile_idx + 1) % app.profiles.len();
               }
            }
         }
         SelectNode => {
            if app.selected_profile_idx < app.profiles.len() {
               let node_count = app.profiles[app.selected_profile_idx].node_count();
               if node_count > 0 {
                  if up {
                     app.selected_node_idx = if app.selected_node_idx == 0 {
                        node_count - 1
                     } else {
                        app.selected_node_idx - 1
                     };
                  } else {
                     app.selected_node_idx = (app.selected_node_idx + 1) % node_count;
                  }
               }
            }
         }
         SelectEqBand => {
            if app.selected_profile_idx < app.profiles.len() {
               let profile = &app.profiles[app.selected_profile_idx];
               let nodes: Vec<_> = profile.nodes.values().collect();
               if app.selected_node_idx < nodes.len() {
                  let band_count = nodes[app.selected_node_idx].lock().unwrap().band_count();
                  if band_count > 0 {
                     if up {
                        app.selected_band_idx = if app.selected_band_idx == 0 {
                           band_count - 1
                        } else {
                           app.selected_band_idx - 1
                        };
                     } else {
                        app.selected_band_idx = (app.selected_band_idx + 1) % band_count;
                     }
                  }
               }
            }
         }
         SelectFilter => {
            let filter_count = 8;
            if up {
               app.selected_filter_idx = if app.selected_filter_idx == 0 {
                  filter_count - 1
               } else {
                  app.selected_filter_idx - 1
               };
            } else {
               app.selected_filter_idx = (app.selected_filter_idx + 1) % filter_count;
            }
         }
         _ => {}
      }
   }
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 74,457 bytes; 2,928 lines; SHA-256 `eca696fbe353638ebf6ee7045cc0b79440bbb5b07d297af5a2f5bdadb9f5d651`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "TrEq"
version = "0.1.0"
dependencies = [
 "anyhow",
 "cpal",
 "crossterm 0.29.0",
 "ctrlc",
 "once_cell",
 "rand 0.9.5",
 "ratatui 0.29.0",
 "ratatui-sci-fi",
 "ringbuf",
 "rustfft",
 "serde",
 "serde_json",
 "signal-hook",
 "uuid",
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
 "bitflags 2.13.1",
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
name = "anyhow"
version = "1.0.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "330a5ed07fa54e4702c9d6c4174f74427fc0ef6e214bbd677ae50a5099946470"

[[package]]
name = "approx"
version = "0.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cab112f0a86d568ea0e627cc1d6be74a1e9cd55214684db5561995f6dad897c6"
dependencies = [
 "num-traits",
]

[[package]]
name = "atomic"
version = "0.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a89cbf775b137e9b968e67227ef7f775587cde3fd31b0d8599dbd0f598a48340"
dependencies = [
 "bytemuck",
]

[[package]]
name = "autocfg"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"

[[package]]
name = "base64"
version = "0.22.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72b3254f16251a8381aa12e40e3c4d2f0199f8c6508fbecb9d91f575e0fbb8c6"

[[package]]
name = "bindgen"
version = "0.72.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "993776b509cfb49c750f11b8f07a46fa23e0a1386ffc01fb1e7d343efc387895"
dependencies = [
 "annotate-snippets",
 "bitflags 2.13.1",
 "cexpr",
 "clang-sys",
 "itertools 0.13.0",
 "proc-macro2",
 "quote",
 "regex",
 "rustc-hash",
 "shlex 1.3.0",
 "syn 2.0.119",
]

[[package]]
name = "bit-set"
version = "0.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0700ddab506f33b20a03b13996eccd309a48e5ff77d0d95926aa0210fb4e95f1"
dependencies = [
 "bit-vec",
]

[[package]]
name = "bit-vec"
version = "0.6.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "349f9b6a179ed607305526ca489b34ad0a41aed5f7980fa90eb03160b69598fb"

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
name = "block-buffer"
version = "0.10.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3078c7629b62d3f0439517fa394996acacc5cbc91c5a20d8c658e77abd503a71"
dependencies = [
 "generic-array",
]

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
name = "by_address"
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "64fa3c856b712db6612c019f14756e64e4bcea13337a6b33b696333a9eaa2d06"

[[package]]
name = "bytemuck"
version = "1.25.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "95832e849adfb21180ccb6826a99da14e5d266ae5c2e668e1602cf234f153797"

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
version = "1.4.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a3eb0f42d6c360dc3f8a821f6bf2fdea7f72bfd36b3076eb0e6d1e9e0752fff4"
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
name = "compact_str"
version = "0.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9dfdd1c2274d9aa354115b09dc9a901d6c5576818cdf70d14cae2bdb47df00ab"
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
 "bitflags 2.13.1",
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
name = "cpufeatures"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "59ed5838eebb26a2bb2e58f6d5b5316989ae9d08bab10e0e6d103e656d1b0280"
dependencies = [
 "libc",
]

[[package]]
name = "critical-section"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "790eea4361631c5e7d22598ecd5723ff611904e3344ce8720784c93e3d83d40b"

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
name = "crypto-common"
version = "0.1.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "78c8292055d1c1df0cce5d180393dc8cce0abec0a7102adb6c7b1eef6016d60a"
dependencies = [
 "generic-array",
 "typenum",
]

[[package]]
name = "csscolorparser"
version = "0.6.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "eb2a7d3066da2de787b7f032c736763eb7ae5d355f81a68bab2675a96008b0bf"
dependencies = [
 "lab",
 "phf",
]

[[package]]
name = "ctrlc"
version = "3.5.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e0b1fab2ae45819af2d0731d60f2afe17227ebb1a1538a236da84c93e9a60162"
dependencies = [
 "dispatch2",
 "nix 0.31.3",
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
name = "deltae"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5729f5117e208430e437df2f4843f5e5952997175992d1414f94c57d61e270b4"

[[package]]
name = "deranged"
version = "0.5.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7cd812cc2bc1d69d4764bd80df88b4317eaef9e773c75226407d9bc0876b211c"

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
name = "digest"
version = "0.10.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9ed9a281f7bc9b7576e61468ba615a66a5c8cfdff42420a70aa82701a3b1e292"
dependencies = [
 "block-buffer",
 "crypto-common",
]

[[package]]
name = "dispatch2"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e0e367e4e7da84520dedcac1901e4da967309406d1e51017ae1abfb97adbd38"
dependencies = [
 "bitflags 2.13.1",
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
name = "euclid"
version = "0.22.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f1a05365e3b1c6d1650318537c7460c6923f1abdd272ad6842baa2b509957a06"
dependencies = [
 "num-traits",
]

[[package]]
name = "fancy-regex"
version = "0.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b95f7c0680e4142284cf8b22c14a476e87d61b004a3a0861872b32ef7ead40a2"
dependencies = [
 "bit-set",
 "regex",
]

[[package]]
name = "filedescriptor"
version = "0.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e40758ed24c9b2eeb76c35fb0aebc66c626084edd827e07e1552279814c6682d"
dependencies = [
 "libc",
 "thiserror 1.0.69",
 "winapi",
]

[[package]]
name = "find-msvc-tools"
version = "0.1.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3e0f1c7c3a72c66fd80abe965175f7523475c0489a87d3ff9d6e8c87d87a9d2d"

[[package]]
name = "finl_unicode"
version = "1.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9844ddc3a6e533d62bba727eb6c28b5d360921d5175e9ff0f1e621a5c590a4d5"

[[package]]
name = "fixedbitset"
version = "0.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ce7134b9999ecaf8bcd65542e436736ef32ddca1b3e06094cb6ec5755203b80"

[[package]]
name = "fnv"
version = "1.0.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3f9eec918d3f24069decb9af1554cad7c880e2da24a9afd88aca000531ab82c1"

[[package]]
name = "foldhash"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d9c4f5dac5e15c24eb999c26181a6ca40b39fe946cbe4c263c7209467bc83af2"

[[package]]
name = "foldhash"
version = "0.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "77ce24cb58228fbb8aa041425bb1050850ac19177686ea6e0f41a70416f56fdb"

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
name = "generic-array"
version = "0.14.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85649ca51fd72272d7821adaf274ad91c288277713d9c18820d8499a7ff69e9a"
dependencies = [
 "typenum",
 "version_check",
]

[[package]]
name = "getopts"
version = "0.2.24"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cfe4fbac503b8d1f88e6676011885f34b7174f46e59956bba534ba83abded4df"
dependencies = [
 "unicode-width 0.2.0",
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
 "foldhash 0.1.5",
]

[[package]]
name = "hashbrown"
version = "0.16.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "841d1cc9bed7f9236f321df977030373f4a4163ae1a7dbfe1a51a2c1a51d9100"
dependencies = [
 "allocator-api2",
 "equivalent",
 "foldhash 0.2.0",
]

[[package]]
name = "hashbrown"
version = "0.17.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed5909b6e89a2db4456e54cd5f673791d7eca6732202bbf2a9cc504fe2f9b84a"
dependencies = [
 "allocator-api2",
 "equivalent",
 "foldhash 0.2.0",
]

[[package]]
name = "heck"
version = "0.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2304e00983f87ffb38b55b444b5e3b60a884b5d30c0fca7d82fe33449bbe55ea"

[[package]]
name = "hex"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7f24254aa9a54b5c858eaee2f5bccdb46aaf0e486a595ed5fd8f86ba55232a70"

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
name = "kasuari"
version = "0.4.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bde5057d6143cc94e861d90f591b9303d6716c6b9602309150bd068853c10899"
dependencies = [
 "hashbrown 0.16.1",
 "portable-atomic",
 "thiserror 2.0.20",
]

[[package]]
name = "lab"
version = "0.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bf36173d4167ed999940f804952e6b08197cae5ad5d572eb4db150ce8ad5d58f"

[[package]]
name = "lazy_static"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bbd2bcb4c963f2ddae06a2efc7e9f3591312473c50c6685e1f298068316e66fe"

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
name = "libm"
version = "0.2.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6d2cec3eae94f9f509c767b45932f1ada8350c4bdb85af2fcab4a3c14807981"

[[package]]
name = "libspa"
version = "0.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "882f7427e7989dcc9d388b7f05c4630390a1d7696f9ffa469cd4a7a48f0b4c40"
dependencies = [
 "bitflags 2.13.1",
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
name = "line-clipping"
version = "0.3.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e752191d037c44ad111a8caa762921926658402f01cc1253f7bef2020ece4f5e"
dependencies = [
 "bitflags 2.13.1",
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
name = "lru"
version = "0.18.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ff9840bcc50b71349309900da0ce7279aa336ae71d73250b07998932c7d97c25"
dependencies = [
 "hashbrown 0.17.1",
]

[[package]]
name = "mac_address"
version = "1.1.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c0aeb26bf5e836cc1c341c8106051b573f1766dfa05aa87f0b98be5e51b02303"
dependencies = [
 "nix 0.29.0",
 "winapi",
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
name = "memmem"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a64a92489e2744ce060c349162be1c5f33c6969234104dbd99ddb5feb08b8c15"

[[package]]
name = "memoffset"
version = "0.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "488016bfae457b036d996092f6cb448677611ce4449e970ceaf42695203f218a"
dependencies = [
 "autocfg",
]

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
version = "0.6.0+11769913"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ee6cda3051665f1fb8d9e08fc35c96d5a244fb1be711a03b71118828afc9a873"
dependencies = [
 "jni-sys 0.3.1",
]

[[package]]
name = "nix"
version = "0.29.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "71e2746dc3a24dd78b3cfcb7be93368c6de9963d30f43a6a73998a9cf4b17b46"
dependencies = [
 "bitflags 2.13.1",
 "cfg-if",
 "cfg_aliases",
 "libc",
 "memoffset",
]

[[package]]
name = "nix"
version = "0.31.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf20d2fde8ff38632c426f1165ed7436270b44f199fc55284c38276f9db47c3d"
dependencies = [
 "bitflags 2.13.1",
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
name = "num-conv"
version = "0.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "521739c6d2bac4aa25192232afe6841231376b2b26d4d9fae5ecf8ca5772e441"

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
name = "num_threads"
version = "0.1.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5c7398b9c8b70908f6371f47ed36737907c87c52af34c268fed0bf0ceb92ead9"
dependencies = [
 "libc",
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
 "bitflags 2.13.1",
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
 "bitflags 2.13.1",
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
 "bitflags 2.13.1",
 "objc2",
]

[[package]]
name = "objc2-core-foundation"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2a180dd8642fa45cdb7dd721cd4c11b1cadd4929ce112ebd8b9f5803cc79d536"
dependencies = [
 "bitflags 2.13.1",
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
 "bitflags 2.13.1",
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
name = "ordered-float"
version = "4.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7bb71e1b3fa6ca1c61f383464aaf2bb0e2f8e772a1f01d486832464de363b951"
dependencies = [
 "num-traits",
]

[[package]]
name = "palette"
version = "0.7.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ddeed8580d347d2abf3dcf06a5f0b3dc020258338526b277847cd4248a70fc64"
dependencies = [
 "approx",
 "libm",
 "palette_derive",
 "palette_math",
]

[[package]]
name = "palette_derive"
version = "0.7.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "88537020289b719d81be994ccf1bbf4990f477e2f69ee52fe3e45f43a02e56be"
dependencies = [
 "by_address",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "palette_math"
version = "0.7.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6e6eb142958d64335fb0e345c5b9ead2ecd6fc438c307e9d7d3c4fd428dbaf12"
dependencies = [
 "libm",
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
name = "pest"
version = "2.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6d45aeb61b4bf818e12d4205f2466f8c4748f85f4fce0146d1c03d69d753f0ad"
dependencies = [
 "memchr",
 "ucd-trie",
]

[[package]]
name = "pest_derive"
version = "2.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "89cc5a242e25ed4e7704d0be240f2cfbe20a8c27e7e252d94835be93d92dc39f"
dependencies = [
 "pest",
 "pest_generator",
]

[[package]]
name = "pest_generator"
version = "2.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7abf21475cc3820fe4b2ca2dc2142902f67a02189f3b5b3a229f4febc01a43e5"
dependencies = [
 "pest",
 "pest_meta",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "pest_meta"
version = "2.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "adba4db388f687393c18c51348d44a41d870ca9df71a2c98172ea3035dc6936e"
dependencies = [
 "pest",
]

[[package]]
name = "phf"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fd6780a80ae0c52cc120a26a1a42c1ae51b247a253e4e06113d23d2c2edd078"
dependencies = [
 "phf_macros",
 "phf_shared",
]

[[package]]
name = "phf_codegen"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "aef8048c789fa5e851558d709946d6d79a8ff88c0440c587967f8e94bfb1216a"
dependencies = [
 "phf_generator",
 "phf_shared",
]

[[package]]
name = "phf_generator"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3c80231409c20246a13fddb31776fb942c38553c51e871f8cbd687a4cfb5843d"
dependencies = [
 "phf_shared",
 "rand 0.8.8",
]

[[package]]
name = "phf_macros"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f84ac04429c13a7ff43785d75ad27569f2951ce0ffd30a3321230db2fc727216"
dependencies = [
 "phf_generator",
 "phf_shared",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "phf_shared"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "67eabc2ef2a60eb7faa00097bd1ffdb5bd28e62bf39990626a582201b7a754e5"
dependencies = [
 "siphasher",
]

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
 "bitflags 2.13.1",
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
name = "powerfmt"
version = "0.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "439ee305def115ba05938db6eb1644ff94165c5ab5e9420d1c1bcedbba909391"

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
name = "pulldown-cmark"
version = "0.13.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e9f068eba8e7071c5f9511831b44f32c740d5adf574e990f946ddb53db2f314e"
dependencies = [
 "bitflags 2.13.1",
 "getopts",
 "memchr",
 "pulldown-cmark-escape",
 "unicase",
]

[[package]]
name = "pulldown-cmark-escape"
version = "0.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "007d8adb5ddab6f8e3f491ac63566a7d5002cc7ed73901f72057943fa71ae1ae"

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
version = "0.8.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e058c7de0b26af77780c769414d6257830bb240f3c38477dbc2c16e5f54d6d4c"
dependencies = [
 "rand_core 0.6.4",
]

[[package]]
name = "rand"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9ef1d0d795eb7d84685bca4f72f3649f064e6641543d3a8c415898726a57b41"
dependencies = [
 "rand_chacha",
 "rand_core 0.9.5",
]

[[package]]
name = "rand_chacha"
version = "0.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d3022b5f1df60f26e1ffddd6c66e8aa15de382ae63b3a0c1bfc0e4d3e3f325cb"
dependencies = [
 "ppv-lite86",
 "rand_core 0.9.5",
]

[[package]]
name = "rand_core"
version = "0.6.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ec0be4795e2f6a28069bec0b5ff3e2ac9bafc99e6a9a7dc3547996c5c816922c"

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
 "compact_str 0.8.2",
 "crossterm 0.28.1",
 "indoc",
 "instability",
 "itertools 0.13.0",
 "lru 0.12.5",
 "paste",
 "strum 0.26.3",
 "unicode-segmentation",
 "unicode-truncate 1.1.0",
 "unicode-width 0.2.0",
]

[[package]]
name = "ratatui"
version = "0.30.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3274ba0a2c5e1bcad2a2005d20f4dc59dad26b2eb0940fb094500dba4099d57d"
dependencies = [
 "instability",
 "ratatui-core",
 "ratatui-crossterm",
 "ratatui-macros",
 "ratatui-termina",
 "ratatui-termwiz",
 "ratatui-widgets",
 "serde",
]

[[package]]
name = "ratatui-core"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cbb175c433c8e28a809d1f5773a2ae96e68c0ce40db865cbab1020bf33ae479c"
dependencies = [
 "bitflags 2.13.1",
 "compact_str 0.9.1",
 "critical-section",
 "hashbrown 0.17.1",
 "itertools 0.14.0",
 "kasuari",
 "lru 0.18.4",
 "palette",
 "serde",
 "strum 0.28.0",
 "thiserror 2.0.20",
 "unicode-segmentation",
 "unicode-truncate 2.0.1",
 "unicode-width 0.2.0",
]

[[package]]
name = "ratatui-crossterm"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "567584a3b0e6a8203c23de40b4861497266725eb5363dbfd18a1edd603cca9f0"
dependencies = [
 "cfg-if",
 "crossterm 0.29.0",
 "instability",
 "ratatui-core",
]

[[package]]
name = "ratatui-macros"
version = "0.7.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed7dc68daa7498a43e4d68e0eb078427e10c38fbcfbb1e42d955f1fa2140d814"
dependencies = [
 "ratatui-core",
 "ratatui-widgets",
]

[[package]]
name = "ratatui-sci-fi"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3e64c4531e03b33624489a790bfeafb14648feecb683cfaba63975b1e539a608"
dependencies = [
 "crossterm 0.29.0",
 "pulldown-cmark",
 "ratatui 0.30.2",
 "ratatui-style",
]

[[package]]
name = "ratatui-style"
version = "0.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac00788431c22377095746d7fc8b610c64e71fecac872e2fa6a9668b6e5ea8b3"
dependencies = [
 "ratatui 0.30.2",
 "serde",
 "serde_json",
]

[[package]]
name = "ratatui-termina"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c0bf912d9e66f057a759d92e386a280ea886b352ab757d6ac4d653c7ed2c43c2"
dependencies = [
 "instability",
 "ratatui-core",
 "termina",
]

[[package]]
name = "ratatui-termwiz"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "faf03e0380b7744054d6cb74224fe3adf062a029754933f575ca1e3b4c2ce977"
dependencies = [
 "ratatui-core",
 "termwiz",
]

[[package]]
name = "ratatui-widgets"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "66e3d19bcc9130ca376277d93b60767ff121ace3be06f5f95f81dd68956407d1"
dependencies = [
 "bitflags 2.13.1",
 "hashbrown 0.17.1",
 "indoc",
 "instability",
 "itertools 0.14.0",
 "line-clipping",
 "ratatui-core",
 "serde",
 "strum 0.28.0",
 "time",
 "unicode-segmentation",
 "unicode-width 0.2.0",
]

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
 "syn 3.0.5",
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
name = "serde_spanned"
version = "1.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6662b5879511e06e8999a8a235d848113e942c9124f211511b16466ee2995f26"
dependencies = [
 "serde_core",
]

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
name = "siphasher"
version = "1.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ee5873ec9cce0195efcb7a4e9507a04cd49aec9c83d0389df45b1ef7ba2e649"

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
 "strum_macros 0.26.4",
]

[[package]]
name = "strum"
version = "0.28.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9628de9b8791db39ceda2b119bbe13134770b56c138ec1d3af810d045c04f9bd"
dependencies = [
 "strum_macros 0.28.0",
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
name = "strum_macros"
version = "0.28.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ab85eea0270ee17587ed4156089e10b9e6880ee688791d45a905f5b1ca36f664"
dependencies = [
 "heck",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "syn"
version = "1.0.109"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72b64191b275b66ffe2469e8af2c1cfe3bafa67b529ead792a6d0160888b4237"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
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
name = "termina"
version = "0.3.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9048a889effe34a5cddee0af7f53285198b16dca3be510858d38dfdb3e62a04e"
dependencies = [
 "bitflags 2.13.1",
 "parking_lot",
 "rustix 1.1.4",
 "signal-hook",
 "windows-sys 0.61.2",
]

[[package]]
name = "terminfo"
version = "0.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d4ea810f0692f9f51b382fff5893887bb4580f5fa246fde546e0b13e7fcee662"
dependencies = [
 "fnv",
 "nom 7.1.3",
 "phf",
 "phf_codegen",
]

[[package]]
name = "termios"
version = "0.3.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "411c5bf740737c7918b8b1fe232dca4dc9f8e754b8ad5e20966814001ed0ac6b"
dependencies = [
 "libc",
]

[[package]]
name = "termwiz"
version = "0.23.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4676b37242ccbd1aabf56edb093a4827dc49086c0ffd764a5705899e0f35f8f7"
dependencies = [
 "anyhow",
 "base64",
 "bitflags 2.13.1",
 "fancy-regex",
 "filedescriptor",
 "finl_unicode",
 "fixedbitset",
 "hex",
 "lazy_static",
 "libc",
 "log",
 "memmem",
 "nix 0.29.0",
 "num-derive",
 "num-traits",
 "ordered-float",
 "pest",
 "pest_derive",
 "phf",
 "sha2",
 "signal-hook",
 "siphasher",
 "terminfo",
 "termios",
 "thiserror 1.0.69",
 "ucd-trie",
 "unicode-segmentation",
 "vtparse",
 "wezterm-bidi",
 "wezterm-blob-leases",
 "wezterm-color-types",
 "wezterm-dynamic",
 "wezterm-input-types",
 "winapi",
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
 "syn 3.0.5",
]

[[package]]
name = "time"
version = "0.3.55"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cdb87b95ec50ddfa440816d227a17b2ccbdda963a316a727fda0fc4334f7d134"
dependencies = [
 "deranged",
 "libc",
 "num-conv",
 "num_threads",
 "powerfmt",
 "serde_core",
 "time-core",
]

[[package]]
name = "time-core"
version = "0.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9e1c906769ad99c88eaa54e728060edef082f8e358ff32030cb7c7d315e81109"

[[package]]
name = "toml"
version = "1.1.6+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "920602543f0911ab71da12c50d59701da54c196d1a2bf5cb4b75667f137a406a"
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
version = "0.25.15+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1340ea94a5856333492c9064b02c778b191dd2c853778d9609debdcdfea3a614"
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
name = "typenum"
version = "1.20.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6f5e870be6c3b371b77fe0ee0bafb859fa4964b4404c27de1d380043c4dda20"

[[package]]
name = "ucd-trie"
version = "0.1.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2896d95c02a80c6d6a5d6e953d479f5ddf2dfdb6a244441010e373ac0fb88971"

[[package]]
name = "unicase"
version = "2.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dbc4bc3a9f746d862c45cb89d705aa10f187bb96c76001afab07a0d35ce60142"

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
name = "unicode-truncate"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "16b380a1238663e5f8a691f9039c73e1cdae598a30e9855f541d29b08b53e9a5"
dependencies = [
 "itertools 0.14.0",
 "unicode-segmentation",
 "unicode-width 0.2.0",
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
name = "utf8parse"
version = "0.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "06abde3611657adf66d383f00b093d7faecc7fa57071cce2578660c9f1010821"

[[package]]
name = "uuid"
version = "1.26.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b5772d71c9be8a8a6ac2117d949c5b224c1b72241bb611d9a3012edcf8af7812"
dependencies = [
 "atomic",
 "getrandom 0.4.3",
 "js-sys",
 "serde_core",
 "wasm-bindgen",
]

[[package]]
name = "version-compare"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "03c2856837ef78f57382f06b2b8563a2f512f7185d732608fd9176cb3b8edf0e"

[[package]]
name = "version_check"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0b928f33d975fc6ad9f86c8f283853ad26bdd5b10b7f1542aa2fa15e2289105a"

[[package]]
name = "vtparse"
version = "0.6.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6d9b2acfb050df409c972a37d3b8e08cdea3bddb0c09db9d53137e504cfabed0"
dependencies = [
 "utf8parse",
]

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
name = "wezterm-bidi"
version = "0.2.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c0a6e355560527dd2d1cf7890652f4f09bb3433b6aadade4c9b5ed76de5f3ec"
dependencies = [
 "log",
 "wezterm-dynamic",
]

[[package]]
name = "wezterm-blob-leases"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "692daff6d93d94e29e4114544ef6d5c942a7ed998b37abdc19b17136ea428eb7"
dependencies = [
 "getrandom 0.3.4",
 "mac_address",
 "sha2",
 "thiserror 1.0.69",
 "uuid",
]

[[package]]
name = "wezterm-color-types"
version = "0.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7de81ef35c9010270d63772bebef2f2d6d1f2d20a983d27505ac850b8c4b4296"
dependencies = [
 "csscolorparser",
 "deltae",
 "lazy_static",
 "wezterm-dynamic",
]

[[package]]
name = "wezterm-dynamic"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5f2ab60e120fd6eaa68d9567f3226e876684639d22a4219b313ff69ec0ccd5ac"
dependencies = [
 "log",
 "ordered-float",
 "strsim",
 "thiserror 1.0.69",
 "wezterm-dynamic-derive",
]

[[package]]
name = "wezterm-dynamic-derive"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "46c0cf2d539c645b448eaffec9ec494b8b19bd5077d9e58cb1ae7efece8d575b"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 1.0.109",
]

[[package]]
name = "wezterm-input-types"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7012add459f951456ec9d6c7e6fc340b1ce15d6fc9629f8c42853412c029e57e"
dependencies = [
 "bitflags 1.3.2",
 "euclid",
 "lazy_static",
 "serde",
 "wezterm-dynamic",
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

[[package]]
name = "zmij"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"
```
