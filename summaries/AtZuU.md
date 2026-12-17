# AtZuU — Project context archive

> Generated 2026-12-18 from `Projects/AtZuU`. Complete included text files are embedded below.

## Project metadata

- Name: `AtZuU`
- Greek sin: eta
- Era: II — The Sins of Eternity and Decay
- Sin: Eta
- Subtitle: An ASUS laptop control center for Linux, built as an interactive Rust terminal interface.
- Description: AtZuU connects to the asusd system service over D-Bus to inspect and adjust supported ASUS laptop settings. The project organizes platform and battery information, fan curves, Aura lighting, and device controls into separate views.
- GitHub repository: https://github.com/IhitplayzYT/AtZuU
- Technology stack: Rust, Ratatui, Tokio, D-Bus, asusd, Linux
- Source directory: `Projects/AtZuU/`
- Included readable files: 16 (199,378 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
AtZuU/
  .claude/
  .claude/settings.local.json
  .env [excluded; 0 bytes]
  .gitignore
  ASUSD_INTERFACES
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/discover.rs
  src/helper.rs
  src/keyboard.rs
  src/main.rs
  src/mapping.rs
  src/model.rs
  src/render.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 535,739 bytes across files.
- `target/` — pruned directory; 1,852,686,286 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# AtZuU - ASUS Device Control TUI

AtZuU is a TUI application that communicates with the `asusd` service via system D-Bus. It provides a convenient, interactive way to control ASUS laptop features such as RGB lighting, fan curves, performance modes, and more.

## Why AtZuU?

While `asusctl` provides powerful command-line control over ASUS laptop hardware, it requires memorizing various commands and flags. AtZuU aims to provide a user-friendly TUI interface that:

- **Simplifies device control** - Navigate features intuitively without memorizing commands
- **Adapts to your hardware** - Automatically detects and exposes only the features available on your specific device
- **Provides visual feedback** - See real-time status of your device settings

## Features

AtZuU will support controlling various ASUS laptop features based on device availability:

- **RGB Lighting** - Control keyboard, logo, and other RGB zones
- **Fan Curves** - Configure custom fan speed profiles
- **Performance Modes** - Switch between performance profiles (Silent, Balanced, Performance)
- **Display Settings** - Manage display brightness and other display-related options
- **Anime Matrix** - Control the Anime Matrix LED display (on supported models)
- **And more** - Any feature exposed by the `asusd` service

## Requirements

- **asusd service** - The ASUS daemon must be running on your system
- **ASUS Laptop** - An ASUS laptop supported by the `asusd` project
- **Linux** - Linux-based operating system with D-Bus support
- **Rust** - Rust language and tools
- **Cargo** - Rust build tool

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/yourusername/AtZuU.git
cd AtZuU

# Build the project
cargo build --release

# The binary will be available at target/release/atzuu
```

### Using Cargo

```bash
cargo install atzuu
```

## Usage

### Basic Usage

```bash
# Launch the TUI interface
atzuu

# Show help message
atzuu -h
atzuu --help

# Launch with debug output enabled
atzuu -d
atzuu --debug
```

### Command-Line Flags

| Flag | Description |
|------|-------------|
| `-h, --help` | Prints help information and exits |
| `-d, --debug` | Enable debug mode for troubleshooting |
| `-H, --HELP` | Prints help information (uppercase variant) |
| `-D, --DEBUG` | Enable debug mode (uppercase variant) |

## How It Works

AtZuU communicates with the `asusd` service over the system D-Bus. This allows it to:
1. **Query device capabilities** - Detect which features your specific device supports
2. **Read current settings** - Display the current state of device features
3. **Modify settings** - Apply changes to device configurations
4. **Listen for events** - Respond to hardware events in real-time

## Examples

### Launching the Application

```bash
# Simply run the application to start the TUI
atzuu
```

### Debug Mode

If you encounter issues or want to see what's happening under the hood:

```bash
atzuu -d
```


## Development Status

AtZuU is currently in active development. The core infrastructure is in place, including:

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

This project is licensed under the GPL-3.0 license - see the [LICENSE](LICENSE) file for details.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 37,576 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/discover.rs`
- 1: `pub mod discover{`
- 7: `pub async fn introspect(path: &str,conn: &mut Connection,dst: &str) -> Result<Vec<DbusObject>, Box<dyn std::error::Error>>{`
- 13: `pub async fn recurse(pth: &str, objs: &mut Vec<DbusObject>,conn: &mut Connection,dst: &str){`
- 38: `pub fn parse_xml(xml: &str) -> Vec<DbusObject>{`

### `src/helper.rs`
- 1: `pub mod helper {`
- 4: `const DBG_STR: &str = "AtZuU - ASUS Device Control TUI`
- 27: `const OK:i32 = 0;`
- 31: `pub struct Cli {`
- 38: `pub fn help(){`
- 43: `impl Cli {`
- 44: `pub fn new() -> Self {`
- 48: `pub fn parse_args(&mut self) {`

### `src/keyboard.rs`
- 1: `pub mod keyboard {`
- 13: `const ROWS: &[&[(&str, f32)]] = &[`
- 86: `fn speed_factor(speed: &str) -> f32 {`
- 95: `fn direction_sign(direction: &str) -> f32 {`
- 103: `fn lerp(a: f32, b: f32, t: f32) -> f32 {`
- 107: `fn lerp_rgb(c1: (u8, u8, u8), c2: (u8, u8, u8), t: f32) -> (u8, u8, u8) {`
- 115: `fn hsv_to_rgb(h: f32, s: f32, v: f32) -> (u8, u8, u8) {`
- 137: `fn apply_brightness(rgb: (u8, u8, u8), scale: f32) -> (u8, u8, u8) {`
- 148: `fn contrast_fg(rgb: (u8, u8, u8)) -> Color {`
- 158: `pub fn key_color(effect: &AuraEffect, key_x: f32, key_y: f32, tick: u64, brightness: f32) -> (u8, u8, u8) {`
- 202: `fn layout_row(row: &[(&str, f32)], area: Rect, y: u16, row_h: u16) -> Vec<Rect> {`
- 223: `pub fn draw_keyboard(`
- 273: `pub fn effect_summary(effect: &AuraEffect) -> String {`

### `src/main.rs`
- 15: `mod helper;`
- 16: `mod model;`
- 17: `mod discover;`
- 18: `mod render;`
- 19: `mod mapping;`
- 20: `mod keyboard;`
- 23: `async fn main() -> Result<(),Box<dyn Error>> {`
- 250: `async fn run_headless(conn: &Connection, clargs: &Cli) -> Result<(), Box<dyn Error>> {`
- 354: `async fn run_tui<B: Backend>(`

### `src/mapping.rs`
- 1: `pub mod mapping {`
- 6: `pub const PLATFORM_PATH: &str = "/xyz/ljones";`
- 7: `pub const PLATFORM_INTERFACE: &str = "xyz.ljones.Platform";`
- 9: `pub const FANCURVES_PATH: &str = "/xyz/ljones";`
- 10: `pub const FANCURVES_INTERFACE: &str = "xyz.ljones.FanCurves";`
- 12: `pub const AURA_INTERFACE: &str = "xyz.ljones.Aura";`
- 14: `pub const FAN_CURVE_POINTS: usize = 8;`
- 15: `pub const FAN_DUTY_STEP: i8 = 5;`
- 16: `pub const FAN_TEMP_STEP: i8 = 5;`
- 19: `pub struct PlatformInfo {`
- 38: `pub struct FanCurvePoint {`
- 44: `pub struct FanSeries {`
- 51: `pub struct FanCurveProfile {`
- 56: `impl FanCurveProfile {`
- 57: `pub fn from_legacy(profile_index: u32, fan1: Vec<(i8, i8)>, fan2: Vec<(i8, i8)>, enabled: bool) -> Self {`
- 66: `async fn dbus_set_property<T:Into<zbus::zvariant::Value<'static>>>(conn: &Connection,dest: &str,path: &str,iface: &str,prop: &str,value: T) -> Result<(), Box<dyn Error>>{`
- 74: `fn bytes_to_points(temps: (u8, u8, u8, u8, u8, u8, u8, u8),duties: (u8, u8, u8, u8, u8, u8, u8, u8)) -> Vec<FanCurvePoint> {`
- 80: `fn points_to_bytes(points: &[FanCurvePoint]) -> ((u8, u8, u8, u8, u8, u8, u8, u8), (u8, u8, u8, u8, u8, u8, u8, u8)) {`
- 108: `pub struct AuraInfo {`
- 119: `pub struct AuraEffect {`
- 128: `pub fn aura_mode_name(mode: u32) -> &'static str {`
- 147: `pub fn aura_brightness_scale(level: u32, supported: &[u32]) -> f32 {`
- 158: `pub async fn asus_one_shot_charge(conn: &Connection, dest: &str) -> Result<(), Box<dyn Error>> {`
- 167: `pub async fn asus_set_platform_profile(conn: &Connection, dest: &str, profile: u32) -> Result<(), Box<dyn Error>> {`
- 171: `pub async fn asus_set_platform_profile_on_ac(conn: &Connection, dest: &str, profile: u32) -> Result<(), Box<dyn Error>> {`
- 175: `pub async fn asus_set_platform_profile_on_battery(conn: &Connection, dest: &str, profile: u32) -> Result<(), Box<dyn Error>> {`
- 179: `pub async fn asus_set_change_platform_profile_on_ac(conn: &Connection, dest: &str, enabled: bool) -> Result<(), Box<dyn Error>> {`
- 183: `pub async fn asus_set_change_platform_profile_on_battery(conn: &Connection, dest: &str, enabled: bool) -> Result<(), Box<dyn Error>> {`
- 187: `pub async fn asus_set_platform_profile_linked_epp(conn: &Connection, dest: &str, linked: bool) -> Result<(), Box<dyn Error>> {`
- 191: `pub async fn asus_set_profile_quiet_epp(conn: &Connection, dest: &str, epp: u32) -> Result<(), Box<dyn Error>> {`
- 195: `pub async fn asus_set_profile_balanced_epp(conn: &Connection, dest: &str, epp: u32) -> Result<(), Box<dyn Error>> {`
- 199: `pub async fn asus_set_profile_performance_epp(conn: &Connection, dest: &str, epp: u32) -> Result<(), Box<dyn Error>> {`
- 203: `pub async fn asus_set_charge_control_end_threshold(conn: &Connection, dest: &str, threshold: u8) -> Result<(), Box<dyn Error>> {`
- 207: `pub async fn asus_set_enable_ppt_group(conn: &Connection, dest: &str, enabled: bool) -> Result<(), Box<dyn Error>> {`
- 211: `pub async fn asus_get_all_info(conn: &Connection, dest: &str) -> Result<PlatformInfo, Box<dyn Error>> {`
- 225: `pub async fn fancurves_get_profile(conn: &Connection, dest: &str, profile_index: u32) -> Result<FanCurveProfile, Box<dyn Error>> {`
- 235: `pub async fn fancurves_get_data(conn: &Connection, dest: &str, profile_index: u32) -> Result<(Vec<(i8, i8)>, Vec<(i8, i8)>, bool), Box<dyn Error>> {`
- 240: `pub async fn fancurves_set_to_defaults(conn: &Connection, dest: &str, profile_index: u32) -> Result<(), Box<dyn Error>> {`
- 247: `pub async fn fancurves_set_curve_for_fan(conn: &Connection,dest: &str,profile_index: u32,fan: &FanSeries) -> Result<(), Box<dyn Error>> {`
- 256: `pub async fn fancurves_push_fan(conn: &Connection,dest: &str,profile_index: u32,fan: &FanSeries) -> Result<(), Box<dyn Error>> {`
- 262: `pub async fn fancurves_set_curve(conn: &Connection,dest: &str,profile_index: u32,fan_name: &str,fan_data: Vec<(i8, i8)>,enabled: bool) -> Result<(), Box<dyn Error>> {`
- 267: `pub async fn fancurves_set_enabled(conn: &Connection, dest: &str, profile_index: u32, enabled: bool) -> Result<(), Box<dyn Error>> {`
- 274: `pub async fn fancurves_set_profile_enabled(conn: &Connection,dest: &str,profile_index: u32,fan_name: &str,enabled: bool) -> Result<(), Box<dyn Error>> {`
- 282: `pub async fn aura_get_all_mode_data(conn: &Connection,dest: &str,aura_path: &str) -> Result<std::collections::BTreeMap<u32, AuraEffect>, Box<dyn Error>> {`
- 291: `pub async fn aura_get_led_mode_data(conn: &Connection,dest: &str,aura_path: &str) -> Result<AuraEffect, Box<dyn Error>> {`
- 298: `pub async fn aura_direct_addressing_raw(conn: &Connection, dest: &str, aura_path: &str, data: Vec<Vec<u8>>) -> Result<(), Box<dyn Error>> {`
- 306: `pub async fn aura_set_color_direct(conn: &Connection, dest: &str, aura_path: &str, zone: u8, r: u8, g: u8, b: u8) -> Result<(), Box<dyn Error>> {`
- 311: `pub async fn aura_get_brightness(conn: &Connection, dest: &str, aura_path: &str) -> Result<u32, Box<dyn Error>> {`
- 338: `pub async fn aura_get_device_type(conn: &Connection, dest: &str, aura_path: &str) -> Result<u32, Box<dyn Error>> {`
- 345: `pub async fn aura_get_led_mode(conn: &Connection, dest: &str, aura_path: &str) -> Result<u32, Box<dyn Error>> {`
- 352: `pub async fn aura_get_supported_basic_modes(conn: &Connection, dest: &str, aura_path: &str) -> Result<Vec<u32>, Box<dyn Error>> {`
- 359: `pub async fn aura_get_supported_basic_zones(conn: &Connection, dest: &str, aura_path: &str) -> Result<Vec<u32>, Box<dyn Error>> {`
- 366: `pub async fn aura_get_supported_brightness(conn: &Connection, dest: &str, aura_path: &str) -> Result<Vec<u32>, Box<dyn Error>> {`
- 373: `pub async fn aura_get_supported_power_zones(conn: &Connection, dest: &str, aura_path: &str) -> Result<Vec<u32>, Box<dyn Error>> {`
- 381: `pub async fn aura_set_brightness(conn: &Connection, dest: &str, aura_path: &str, brightness: u32) -> Result<(), Box<dyn Error>> {`
- 385: `pub async fn aura_set_led_mode(conn: &Connection, dest: &str, aura_path: &str, mode: u32) -> Result<(), Box<dyn Error>> {`
- 389: `pub async fn aura_set_led_mode_data(`
- 411: `pub async fn aura_get_all_info(conn: &Connection, dest: &str, aura_path: &str) -> Result<AuraInfo, Box<dyn Error>> {`
- 424: `pub async fn find_aura_device_path(conn: &Connection, dest: &str, base_path: &str) -> Result<String, Box<dyn Error>> {`
- 457: `pub fn profile_index_to_name(index: u32) -> &'static str {`
- 467: `pub fn profile_name_to_index(name: &str) -> Option<u32> {`

### `src/model.rs`
- 1: `pub mod model{`
- 4: `pub struct DbusObject {`
- 11: `pub struct DbusInterface {`
- 19: `pub struct DbusMethod {`
- 26: `pub enum PropertyAccess {R,W,RW}`
- 29: `pub struct DbusProperty {`
- 36: `pub struct DbusSignal {`
- 43: `pub struct DbusArg {`
- 48: `impl DbusSignal{`
- 49: `pub fn new(name: String,args: Vec<DbusArg>) -> Self{`
- 54: `impl DbusArg{`
- 55: `pub fn new(name: Option<String>,signature: String) -> Self{`
- 60: `impl DbusObject{`
- 61: `pub fn new(path: String,interfaces: Vec<DbusInterface>,children: Vec<String>) -> Self{`
- 65: `impl DbusInterface{`
- 66: `pub fn new(name: String,methods: Vec<DbusMethod>,properties: Vec<DbusProperty>,signals: Vec<DbusSignal>) -> Self{`
- 70: `impl DbusMethod{`
- 71: `pub fn new(name: String,inputs: Vec<DbusArg>,outputs: Vec<DbusArg>) -> Self{`
- 75: `impl From<&str> for  PropertyAccess{`
- 76: `fn from(value: &str) -> Self {`
- 86: `impl DbusProperty{`
- 87: `pub fn new(name: String,signature: String,access: PropertyAccess) -> Self{`

### `src/render.rs`
- 1: `pub mod render {`
- 20: `pub enum Tab {`
- 28: `pub struct App {`
- 48: `impl App {`
- 49: `pub fn new() -> Self {`
- 71: `pub fn next_tab(&mut self) {`
- 80: `pub fn previous_tab(&mut self) {`
- 89: `pub fn next_control_pane(&mut self) {`
- 93: `pub fn previous_control_pane(&mut self) {`
- 101: `pub fn rgb_display_effect(&self) -> AuraEffect {`
- 120: `pub fn rgb_brightness_scale(&self) -> f32 {`
- 128: `fn rgb_preset_keys(&self) -> Vec<u32> {`
- 132: `pub fn cycle_rgb_preview(&mut self, delta: i32) {`
- 150: `async fn refresh_aura_state(app: &mut App, conn: &Connection, dest: &str) {`
- 168: `pub fn draw<B: Backend>(f: &mut Frame, app: &mut App) {`
- 207: `fn draw_info_tab<B: Backend>(f: &mut Frame, app: &App, area: Rect) {`
- 388: `fn fan_series_color(index: usize) -> Color {`
- 397: `async fn reload_fan_profile(app: &mut App, conn: &Connection, dest: &str) {`
- 406: `async fn push_selected_fan(app: &mut App, conn: &Connection, dest: &str) {`
- 419: `fn draw_fan_curves_tab<B: Backend>(f: &mut Frame, app: &App, area: Rect) {`
- 572: `fn draw_rgb_tab<B: Backend>(f: &mut Frame, app: &mut App, area: Rect) {`
- 675: `fn draw_controls_tab<B: Backend>(f: &mut Frame, app: &mut App, area: Rect) {`
- 861: `pub async fn handle_events(app: &mut App, conn: &Connection, dest: &str) -> Result<(), Box<dyn std::error::Error>> {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.claude/settings.local.json`

- 608 bytes; 17 lines; SHA-256 `ff3915250e0deb276e0e83970552e12f14513549925471dc0321ecb94ecb01ae`.

```json
{
  "permissions": {
    "allow": [
      "Bash(cargo run *)",
      "Bash(AZUU_DEBUG=1 cargo run *)",
      "Bash(systemctl status *)",
      "Bash(AZUU_DEBUG=1 RUST_BACKTRACE=1 cargo run)",
      "Bash(busctl *)",
      "Bash(rustc test_property.rs -L target/debug/deps -l zbus -l futures-util -l tokio)",
      "Bash(./test_property)",
      "Bash(rustc debug_version.rs -L target/debug/deps -l zbus -l futures-util -l tokio -L target/debug)",
      "Bash(./debug_version)",
      "Bash(rustc check_props.rs -L target/debug/deps -l zbus -l futures-util -l tokio)",
      "Bash(./check_props)"
    ]
  }
}
```

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `ASUSD_INTERFACES`

- 9,314 bytes; 116 lines; SHA-256 `308571b8eae18fbdf8afef853c3ee7d68790506c06ef24f5984e7e44451c0441`.

```text
~ 
 busctl --system list | grep -i asus
:1.13                                        893 asusd           root             :1.13         asusd.service                 -       -
:1.15                                        893 asusd           root             :1.15         asusd.service                 -       -
:1.19                                        975 asus-shutdown   root             :1.19         asus-shutdown.service         -       -
xyz.ljones.Asusd                             893 asusd           root             :1.13         asusd.service                 -       -

~ 
 busctl --system tree xyz.ljones.Asusd
└─ /xyz
  └─ /xyz/ljones
    └─ /xyz/ljones/aura
      └─ /xyz/ljones/aura/19b6_2_4

~ 
 busctl --system introspect xyz.ljones.Asusd /xyz/ljones/aura
NAME                                TYPE      SIGNATURE RESULT/VALUE FLAGS
org.freedesktop.DBus.Introspectable interface -         -            -
.Introspect                         method    -         s            -
org.freedesktop.DBus.Peer           interface -         -            -
.GetMachineId                       method    -         s            -
.Ping                               method    -         -            -
org.freedesktop.DBus.Properties     interface -         -            -
.Get                                method    ss        v            -
.GetAll                             method    s         a{sv}        -
.Set                                method    ssv       -            -
.PropertiesChanged                  signal    sa{sv}as  -            -

~ 
 busctl --system introspect xyz.ljones.Asusd /xyz/ljones/aura/19b6_2_4
NAME                                TYPE      SIGNATURE        RESULT/VALUE                             FLAGS
org.freedesktop.DBus.Introspectable interface -                -                                        -
.Introspect                         method    -                s                                        -
org.freedesktop.DBus.Peer           interface -                -                                        -
.GetMachineId                       method    -                s                                        -
.Ping                               method    -                -                                        -
org.freedesktop.DBus.Properties     interface -                -                                        -
.Get                                method    ss               v                                        -
.GetAll                             method    s                a{sv}                                    -
.Set                                method    ssv              -                                        -
.PropertiesChanged                  signal    sa{sv}as         -                                        -
xyz.ljones.Aura                     interface -                -                                        -
.AllModeData                        method    -                a{u(uu(yyy)(yyy)ss)}                     -
.DirectAddressingRaw                method    aay              -                                        -
.Brightness                         property  u                3                                        emits-change writable
.DeviceType                         property  u                0                                        emits-change
.LedMode                            property  u                2                                        emits-change writable
.LedModeData                        property  (uu(yyy)(yyy)ss) 2 0 166 0 0 0 0 0 "Low" "Right"          emits-change writable
.LedPower                           property  (a(ubbbb))       2 1 true true true true 2 true true tru… emits-change writable
.SupportedBasicModes                property  au               5 0 1 2 3 10                             emits-change
.SupportedBasicZones                property  au               0                                        emits-change
.SupportedBrightness                property  au               4 0 1 2 3                                emits-change
.SupportedPowerZones                property  au               2 1 2                                    emits-change

~ 
 busctl --system introspect xyz.ljones.Asusd /xyz/ljones
NAME                                TYPE      SIGNATURE                 RESULT/VALUE              FLAGS
org.freedesktop.DBus.Introspectable interface -                         -                         -
.Introspect                         method    -                         s                         -
org.freedesktop.DBus.Peer           interface -                         -                         -
.GetMachineId                       method    -                         s                         -
.Ping                               method    -                         -                         -
org.freedesktop.DBus.Properties     interface -                         -                         -
.Get                                method    ss                        v                         -
.GetAll                             method    s                         a{sv}                     -
.Set                                method    ssv                       -                         -
.PropertiesChanged                  signal    sa{sv}as                  -                         -
xyz.ljones.FanCurves                interface -                         -                         -
.FanCurveData                       method    u                         a(s(yyyyyyyy)(yyyyyyyy)b) -
.SetCurvesToDefaults                method    u                         -                         -
.SetFanCurve                        method    u(s(yyyyyyyy)(yyyyyyyy)b) -                         -
.SetFanCurvesEnabled                method    ub                        -                         -
.SetProfileFanCurveEnabled          method    usb                       -                         -
xyz.ljones.Platform                 interface -                         -                         -
.NextPlatformProfile                method    -                         -                         -
.OneShotFullCharge                  method    -                         -                         -
.SupportedProperties                method    -                         as                        -
.ChangePlatformProfileOnAc          property  b                         true                      emits-change writable
.ChangePlatformProfileOnBattery     property  b                         true                      emits-change writable
.ChargeControlEndThreshold          property  y                         80                        emits-change writable
.EnablePptGroup                     property  b                         false                     emits-change writable
.PlatformProfile                    property  u                         1                         emits-change writable
.PlatformProfileChoices             property  au                        3 2 0 1                   emits-change
.PlatformProfileLinkedEpp           property  b                         true                      emits-change writable
.PlatformProfileOnAc                property  u                         1                         emits-change writable
.PlatformProfileOnBattery           property  u                         2                         emits-change writable
.ProfileBalancedEpp                 property  u                         3                         emits-change writable
.ProfilePerformanceEpp              property  u                         1                         emits-change writable
.ProfileQuietEpp                    property  u                         4                         emits-change writable
.Version                            property  s                         "6.3.8"                   emits-change

~ 
 busctl --system introspect xyz.ljones.Asusd /xyz
NAME                                TYPE      SIGNATURE RESULT/VALUE FLAGS
org.freedesktop.DBus.Introspectable interface -         -            -
.Introspect                         method    -         s            -
org.freedesktop.DBus.Peer           interface -         -            -
.GetMachineId                       method    -         s            -
.Ping                               method    -         -            -
org.freedesktop.DBus.Properties     interface -         -            -
.Get                                method    ss        v            -
.GetAll                             method    s         a{sv}        -
.Set                                method    ssv       -            -
.PropertiesChanged                  signal    sa{sv}as  -            -

 busctl --system call xyz.ljones.Asusd /xyz/ljones xyz.ljones.FanCurves FanCurveData u 1
a(s(yyyyyyyy)(yyyyyyyy)b) 3 "CPU" 35 40 61 73 99 112 145 209 40 55 63 71 74 77 80 83 false "GPU" 43 56 68 76 94 114 147 229 40 55 63 71 74 77 80 83 false "MID" 7 61 86 91 102 112 122 130 40 55 63 71 74 77 80 83 false


 sudo busctl --system call xyz.ljones.Asusd /xyz/ljones xyz.ljones.FanCurves SetFanCurve \
  "u(s(yyyyyyyy)(yyyyyyyy)b)" \
  1 "CPU" \
  40 51 76 102 140 180 220 255 \
  40 55 63 71 74 77 80 83 \
  true
~ 
```

### `Cargo.toml`

- 327 bytes; 15 lines; SHA-256 `47e6232bbdfce6116dbb7577210d9a09a71f11c003157db7e4652276e2fe4023`.

```toml
[package]
name = "AtZuU"
description = ""
version = "0.1.0"
edition = "2021"
license = "GPL-3.0-only"

[dependencies]
ratatui = "0.29"
crossterm = "0.29"
zbus = "5"
tokio = { version = "1", features = ["rt-multi-thread", "macros", "time"] }
quick-xml = "0.38"
serde = { version = "1.0", features = ["derive"] }
atty = "0.2.14"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,022 bytes; 674 lines; SHA-256 `4d115983842892e14fa223df24ea94750dd83726642ee9f00d0b988443160d4a`.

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

AtZuU :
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

    AtZuU Copyright (C) 2026 Ihit R Acharya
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

- 3,283 bytes; 115 lines; SHA-256 `0b011a1e6bb092d470320d0ec019f33b5f5b22b518a07465bc50e1cebb5f5a75`.

````md
# AtZuU - ASUS Device Control TUI

AtZuU is a TUI application that communicates with the `asusd` service via system D-Bus. It provides a convenient, interactive way to control ASUS laptop features such as RGB lighting, fan curves, performance modes, and more.

## Why AtZuU?

While `asusctl` provides powerful command-line control over ASUS laptop hardware, it requires memorizing various commands and flags. AtZuU aims to provide a user-friendly TUI interface that:

- **Simplifies device control** - Navigate features intuitively without memorizing commands
- **Adapts to your hardware** - Automatically detects and exposes only the features available on your specific device
- **Provides visual feedback** - See real-time status of your device settings

## Features

AtZuU will support controlling various ASUS laptop features based on device availability:

- **RGB Lighting** - Control keyboard, logo, and other RGB zones
- **Fan Curves** - Configure custom fan speed profiles
- **Performance Modes** - Switch between performance profiles (Silent, Balanced, Performance)
- **Display Settings** - Manage display brightness and other display-related options
- **Anime Matrix** - Control the Anime Matrix LED display (on supported models)
- **And more** - Any feature exposed by the `asusd` service

## Requirements

- **asusd service** - The ASUS daemon must be running on your system
- **ASUS Laptop** - An ASUS laptop supported by the `asusd` project
- **Linux** - Linux-based operating system with D-Bus support
- **Rust** - Rust language and tools
- **Cargo** - Rust build tool

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/yourusername/AtZuU.git
cd AtZuU

# Build the project
cargo build --release

# The binary will be available at target/release/atzuu
```

### Using Cargo

```bash
cargo install atzuu
```

## Usage

### Basic Usage

```bash
# Launch the TUI interface
atzuu

# Show help message
atzuu -h
atzuu --help

# Launch with debug output enabled
atzuu -d
atzuu --debug
```

### Command-Line Flags

| Flag | Description |
|------|-------------|
| `-h, --help` | Prints help information and exits |
| `-d, --debug` | Enable debug mode for troubleshooting |
| `-H, --HELP` | Prints help information (uppercase variant) |
| `-D, --DEBUG` | Enable debug mode (uppercase variant) |

## How It Works

AtZuU communicates with the `asusd` service over the system D-Bus. This allows it to:
1. **Query device capabilities** - Detect which features your specific device supports
2. **Read current settings** - Display the current state of device features
3. **Modify settings** - Apply changes to device configurations
4. **Listen for events** - Respond to hardware events in real-time

## Examples

### Launching the Application

```bash
# Simply run the application to start the TUI
atzuu
```

### Debug Mode

If you encounter issues or want to see what's happening under the hood:

```bash
atzuu -d
```


## Development Status

AtZuU is currently in active development. The core infrastructure is in place, including:

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

This project is licensed under the GPL-3.0 license - see the [LICENSE](LICENSE) file for details.
````

### `src/discover.rs`

- 8,568 bytes; 153 lines; SHA-256 `a70d2264cf6394b785623d9b7f9917696dfdabb480c5702218fe9a0029be5ac8`.

```rust
pub mod discover{
    use zbus::{Connection, Proxy};
    use quick_xml::events::Event;
    use quick_xml::Reader;
    use crate::model::model::{DbusObject, DbusInterface, DbusMethod, DbusProperty, DbusSignal, DbusArg, PropertyAccess};

    pub async fn introspect(path: &str,conn: &mut Connection,dst: &str) -> Result<Vec<DbusObject>, Box<dyn std::error::Error>>{
        let proxy = Proxy::new(conn, dst, path,"org.freedesktop.DBus.Introspectable").await?;
        let xml: String = proxy.call("Introspect", &()).await?;
        Ok(parse_xml(&xml))
    }

    pub async fn recurse(pth: &str, objs: &mut Vec<DbusObject>,conn: &mut Connection,dst: &str){
        match introspect(pth, conn, dst).await {
            Ok(mut buff) => {
                objs.append(&mut buff);
                while let Some(obj) = buff.pop(){
                    for child in &obj.children{
                        let child_path = if pth == "/" {
                            format!("/{}", child)
                        } else {
                            format!("{}/{}", pth, child)
                        };
                        match introspect(&child_path, conn, dst).await {
                            Ok(mut c_data) => {
                                objs.append(&mut c_data);
                                buff.append(&mut c_data);
                            }
                            Err(e) => {eprintln!("Failed introspect {}: {}", child_path, e);}
                        }
                    }
                }
            }
            Err(e) => {eprintln!("Failed introspect {}: {}", pth, e);}
        }
    }

    pub fn parse_xml(xml: &str) -> Vec<DbusObject>{
        let mut ret = vec![];
        let mut reader = Reader::from_str(xml);
        let mut curr_path = String::new();
        let mut curr_interfaces: Vec<DbusInterface> = vec![];
        let mut curr_children: Vec<String> = vec![];
        let mut curr_interface_name = String::new();
        let mut curr_methods: Vec<DbusMethod> = vec![];
        let mut curr_properties: Vec<DbusProperty> = vec![];
        let mut curr_signals: Vec<DbusSignal> = vec![];
        let mut curr_method_name = String::new();
        let mut curr_signal_name = String::new();
        let mut curr_inputs: Vec<DbusArg> = vec![];
        let mut curr_outputs: Vec<DbusArg> = vec![];
        let mut curr_signal_args: Vec<DbusArg> = vec![];
        let mut buf = Vec::new();
        loop {
            match reader.read_event_into(&mut buf) {
                Ok(Event::Start(ref e)) => {
                    match e.name().as_ref() {
                        b"node" => {
                            if let Some(name) = e.try_get_attribute("name").ok().flatten() {
                                curr_path = reader.decoder().decode(&name.value).unwrap_or_default().to_string();
                            }
                            curr_interfaces = vec![];
                            curr_children = vec![];
                        }
                        b"interface" => {
                            if let Some(name) = e.try_get_attribute("name").ok().flatten() {
                                curr_interface_name = reader.decoder().decode(&name.value).unwrap_or_default().to_string();
                            }
                            curr_methods = vec![];
                            curr_properties = vec![];
                            curr_signals = vec![];
                        }
                        b"method" => {
                            if let Some(name) = e.try_get_attribute("name").ok().flatten() {
                                curr_method_name = reader.decoder().decode(&name.value).unwrap_or_default().to_string();
                            }
                            curr_inputs = vec![];
                            curr_outputs = vec![];
                        }
                        b"signal" => {
                            if let Some(name) = e.try_get_attribute("name").ok().flatten() {
                                curr_signal_name = reader.decoder().decode(&name.value).unwrap_or_default().to_string();
                            }
                            curr_signal_args = vec![];
                        }
                        b"arg" => {
                            let name = e.try_get_attribute("name").ok().flatten().map(|a| reader.decoder().decode(&a.value).unwrap_or_default().to_string());
                            let sign = e.try_get_attribute("type").ok().flatten().map(|a| reader.decoder().decode(&a.value).unwrap_or_default().to_string()).unwrap_or_default();
                            let io_dir = e.try_get_attribute("direction").ok().flatten().map(|a| reader.decoder().decode(&a.value).unwrap_or_default().to_string());
                            if let Some(dir) = io_dir {
                                if dir == "in" {
                                    curr_inputs.push(DbusArg::new(name, sign));
                                } else if dir == "out" {
                                    curr_outputs.push(DbusArg::new(name, sign));
                                }
                            }
                        }
                        _ => {}
                    }
                }
                Ok(Event::End(ref e)) => {
                    match e.name().as_ref() {
                        b"node" => { ret.push(DbusObject::new(curr_path.clone(), curr_interfaces.clone(), curr_children.clone())); }
                        b"interface" => { curr_interfaces.push(DbusInterface::new(curr_interface_name.clone(), curr_methods.clone(), curr_properties.clone(), curr_signals.clone())); }
                        b"method" => { curr_methods.push(DbusMethod::new(curr_method_name.clone(), curr_inputs.clone(), curr_outputs.clone())); }
                        b"signal" => { curr_signals.push(DbusSignal::new(curr_signal_name.clone(), curr_signal_args.clone())); }
                        _ => {}
                    }
                }
                Ok(Event::Empty(ref e)) => {
                    match e.name().as_ref() {
                        b"node" => {
                            if let Some(name) = e.try_get_attribute("name").ok().flatten() {
                                curr_children.push(reader.decoder().decode(&name.value).unwrap_or_default().to_string());
                            }
                        }
                        b"property" => {
                            let name = e.try_get_attribute("name").ok().flatten().map(|a| reader.decoder().decode(&a.value).unwrap_or_default().to_string()).unwrap_or_default();
                            let sign = e.try_get_attribute("type").ok().flatten().map(|a| reader.decoder().decode(&a.value).unwrap_or_default().to_string()).unwrap_or_default();
                            let access = PropertyAccess::from(&e.try_get_attribute("access").ok().flatten().map(|a| reader.decoder().decode(&a.value).unwrap_or_default().to_string()).unwrap_or_default()[..]);
                            curr_properties.push(DbusProperty::new(name, sign, access));
                        }
                        b"arg" => {
                            let name = e.try_get_attribute("name").ok().flatten().map(|a| reader.decoder().decode(&a.value).unwrap_or_default().to_string());
                            let sign = e.try_get_attribute("type").ok().flatten().map(|a| reader.decoder().decode(&a.value).unwrap_or_default().to_string()).unwrap_or_default();
                            let io_dir = e.try_get_attribute("direction").ok().flatten().map(|a| reader.decoder().decode(&a.value).unwrap_or_default().to_string());
                            let x = DbusArg::new(name, sign);

                            if !curr_signal_name.is_empty(){
                                curr_signal_args.push(x);
                            } else if let Some(dir) = io_dir {
                                if dir == "in" {
                                    curr_inputs.push(x);
                                } else if dir == "out" {
                                    curr_outputs.push(x);
                                }
                            }
                        }
                        _ => {}
                    }
                }
                Ok(Event::Eof) => break,
                Err(e) => {
                    eprintln!("Malformed XML : {:?}", e);
                    break;
                }
                _ => {}
            }
            buf.clear();
        }
        ret
    }
}
```

### `src/helper.rs`

- 2,048 bytes; 69 lines; SHA-256 `c4a61bd9fa6b6c47ed17c9fb51e356e0ab6f9c60c93855737d146ab9e8de57ce`.

```rust
pub mod helper {
    use std::process::exit;

    const DBG_STR: &str = "AtZuU - ASUS Device Control TUI

USAGE:
    atzuu [FLAGS]

FLAGS:
    -h, --help          Prints help information
    -d, --debug         Enable debug mode
    -H, --HELP          Prints help information (uppercase)
    -D, --DEBUG         Enable debug mode (uppercase)

DESCRIPTION:
    AtZuU is a Terminal User Interface (TUI) application that communicates with the
    asusd service via system D-Bus. It provides a convenient way to control ASUS
    laptop features such as RGB lighting, fan curves, performance modes, and more.

EXAMPLES:
    atzuu               Launch the TUI interface
    atzuu -h            Show help message
    atzuu -d            Launch with debug output enabled

NOTE:
    This application requires the asusd service to be running on your system.";
    const OK:i32 = 0;


    #[derive(Debug, Clone)]
    pub struct Cli {
        pub dbg: bool,
        pub interface:String,
        pub obj_root: String
    }


    pub fn help(){
        println!("{DBG_STR}");
        exit(OK);
    }

    impl Cli {
        pub fn new() -> Self {
            Self { dbg: false,interface:"xyz.ljones.Asusd".to_string(),obj_root:"/xyz/ljones".to_string()}
        }

        pub fn parse_args(&mut self) {
            let args: Vec<String> = std::env::args().skip(1).collect();
            for i in &args {
                if i == "-d" || i == "--debug" || i == "--DEBUG" || i == "-D" {
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == "--HELP" || i == "-H" {
                    help();
                } else if i.starts_with("--interface=") || i.starts_with("-i="){
                    self.interface = i[i.find("=").unwrap()+1..].to_string();
                } else if i.starts_with("--obj_root=") || i.starts_with("-root="){
                    self.obj_root = i[i.find("=").unwrap()+1..].to_string();
                } else {
                    help();
                }
           } 


        }

    }

}
```

### `src/keyboard.rs`

- 8,481 bytes; 284 lines; SHA-256 `5bcedaaf858c6c86e5d4462fa5e09759805ab2591caac0e5db64d0166c88d340`.

```rust
pub mod keyboard {
    use ratatui::{
        layout::Rect,
        style::{Color, Style},
        text::{Line, Span},
        widgets::{Block, Borders, Paragraph},
        Frame,
    };

    use crate::mapping::mapping::{aura_mode_name, AuraEffect};

    /// Main keyboard block (no numpad, no nav cluster). Widths are relative units.
    const ROWS: &[&[(&str, f32)]] = &[
        &[
            ("Esc", 1.0),
            ("1", 1.0),
            ("2", 1.0),
            ("3", 1.0),
            ("4", 1.0),
            ("5", 1.0),
            ("6", 1.0),
            ("7", 1.0),
            ("8", 1.0),
            ("9", 1.0),
            ("0", 1.0),
            ("-", 1.0),
            ("=", 1.0),
            ("Bksp", 2.0),
        ],
        &[
            ("Tab", 1.5),
            ("Q", 1.0),
            ("W", 1.0),
            ("E", 1.0),
            ("R", 1.0),
            ("T", 1.0),
            ("Y", 1.0),
            ("U", 1.0),
            ("I", 1.0),
            ("O", 1.0),
            ("P", 1.0),
            ("[", 1.0),
            ("]", 1.0),
            ("\\", 1.5),
        ],
        &[
            ("Caps", 1.75),
            ("A", 1.0),
            ("S", 1.0),
            ("D", 1.0),
            ("F", 1.0),
            ("G", 1.0),
            ("H", 1.0),
            ("J", 1.0),
            ("K", 1.0),
            ("L", 1.0),
            (";", 1.0),
            ("'", 1.0),
            ("Enter", 2.25),
        ],
        &[
            ("Shift", 2.25),
            ("Z", 1.0),
            ("X", 1.0),
            ("C", 1.0),
            ("V", 1.0),
            ("B", 1.0),
            ("N", 1.0),
            ("M", 1.0),
            (",", 1.0),
            (".", 1.0),
            ("/", 1.0),
            ("Shift", 2.75),
        ],
        &[
            ("Fn", 1.0),
            ("Win", 1.0),
            ("Alt", 1.0),
            ("Space", 6.25),
            ("Alt", 1.0),
            ("Win", 1.0),
            ("Menu", 1.0),
        ],
    ];

    fn speed_factor(speed: &str) -> f32 {
        match speed {
            "Low" => 0.6,
            "Med" | "Medium" => 1.0,
            "High" => 1.6,
            _ => 1.0,
        }
    }

    fn direction_sign(direction: &str) -> f32 {
        match direction {
            "Left" | "Up" => -1.0,
            "Right" | "Down" => 1.0,
            _ => 1.0,
        }
    }

    fn lerp(a: f32, b: f32, t: f32) -> f32 {
        a + (b - a) * t.clamp(0.0, 1.0)
    }

    fn lerp_rgb(c1: (u8, u8, u8), c2: (u8, u8, u8), t: f32) -> (u8, u8, u8) {
        (
            lerp(c1.0 as f32, c2.0 as f32, t) as u8,
            lerp(c1.1 as f32, c2.1 as f32, t) as u8,
            lerp(c1.2 as f32, c2.2 as f32, t) as u8,
        )
    }

    fn hsv_to_rgb(h: f32, s: f32, v: f32) -> (u8, u8, u8) {
        let h = h.fract().max(0.0);
        let i = (h * 6.0).floor() as i32;
        let f = h * 6.0 - i as f32;
        let p = v * (1.0 - s);
        let q = v * (1.0 - f * s);
        let t = v * (1.0 - (1.0 - f) * s);
        let (r, g, b) = match i % 6 {
            0 => (v, t, p),
            1 => (q, v, p),
            2 => (p, v, t),
            3 => (p, q, v),
            4 => (t, p, v),
            _ => (v, p, q),
        };
        (
            (r * 255.0) as u8,
            (g * 255.0) as u8,
            (b * 255.0) as u8,
        )
    }

    fn apply_brightness(rgb: (u8, u8, u8), scale: f32) -> (u8, u8, u8) {
        if scale <= 0.0 {
            return (0, 0, 0);
        }
        (
            (rgb.0 as f32 * scale) as u8,
            (rgb.1 as f32 * scale) as u8,
            (rgb.2 as f32 * scale) as u8,
        )
    }

    fn contrast_fg(rgb: (u8, u8, u8)) -> Color {
        let lum = 0.299 * rgb.0 as f32 + 0.587 * rgb.1 as f32 + 0.114 * rgb.2 as f32;
        if lum > 140.0 {
            Color::Black
        } else {
            Color::White
        }
    }

    /// Per-key color for the given effect, animation tick, and key position (0..1).
    pub fn key_color(effect: &AuraEffect, key_x: f32, key_y: f32, tick: u64, brightness: f32) -> (u8, u8, u8) {
        let spd = speed_factor(&effect.speed);
        let t = tick as f32 * 0.08 * spd;
        let dir = direction_sign(&effect.direction);
        let c1 = effect.colour1;
        let c2 = effect.colour2;

        let rgb = match effect.mode {
            0 => c1,
            1 => {
                let phase = (t * std::f32::consts::PI * 2.0).sin() * 0.5 + 0.5;
                lerp_rgb(c1, c2, phase)
            }
            2 => {
                let hue = (t * 0.15) % 1.0;
                hsv_to_rgb(hue, 1.0, 1.0)
            }
            3 => {
                let hue = (key_x * 0.85 * dir + t * 0.12 * dir) % 1.0;
                hsv_to_rgb(hue.abs(), 1.0, 1.0)
            }
            4 | 5 => {
                let sparkle = ((key_x * 17.0 + key_y * 31.0 + t * 4.0).sin() * 0.5 + 0.5).powi(3);
                lerp_rgb((0, 0, 0), c1, sparkle)
            }
            6 | 7 | 8 => {
                let wave = ((key_x * 6.0 - t * 2.0 * dir).sin() * 0.5 + 0.5).powi(2);
                lerp_rgb((0, 0, 0), c1, wave)
            }
            10 => {
                let phase = (t * std::f32::consts::PI * 4.0).sin().abs();
                lerp_rgb(c1, c2, phase)
            }
            11 | 12 => {
                let trail = ((key_x - t * 0.25 * dir).fract().abs() - 0.5).abs();
                let v = (1.0 - trail * 2.0).clamp(0.0, 1.0);
                lerp_rgb((0, 0, 0), c1, v)
            }
            _ => c1,
        };

        apply_brightness(rgb, brightness)
    }

    fn layout_row(row: &[(&str, f32)], area: Rect, y: u16, row_h: u16) -> Vec<Rect> {
        let total: f32 = row.iter().map(|(_, w)| w).sum();
        let mut out = Vec::with_capacity(row.len());
        let mut x = area.x;
        for &(_, weight) in row {
            let w = ((area.width as f32 * weight / total).floor() as u16).max(1);
            let rect = Rect {
                x,
                y,
                width: w.min(area.x + area.width - x),
                height: row_h,
            };
            if rect.width == 0 {
                break;
            }
            out.push(rect);
            x = x.saturating_add(rect.width);
        }
        out
    }

    pub fn draw_keyboard(
        f: &mut Frame,
        area: Rect,
        effect: &AuraEffect,
        tick: u64,
        brightness: f32,
    ) {
        if area.width < 10 || area.height < 5 {
            return;
        }

        let row_h = (area.height / ROWS.len() as u16).max(2);
        let mut y = area.y;

        let mut row_index = 0usize;
        let row_count = ROWS.len() as f32;

        for row in ROWS {
            let rects = layout_row(row, area, y, row_h);
            let key_count = rects.len().max(1) as f32;
            for (i, (rect, (label, _weight))) in rects.into_iter().zip(row.iter()).enumerate() {
                let key_x = i as f32 / key_count;
                let key_y = row_index as f32 / row_count;
                let rgb = key_color(effect, key_x, key_y, tick, brightness);
                let fg = contrast_fg(rgb);
                let block = Block::default()
                    .borders(Borders::ALL)
                    .border_style(Style::default().fg(Color::DarkGray))
                    .style(Style::default().bg(Color::Rgb(rgb.0, rgb.1, rgb.2)).fg(fg));
                let inner = block.inner(rect);
                f.render_widget(block, rect);
                if inner.height >= 1 && inner.width >= 1 {
                    let show = if label.len() as u16 > inner.width {
                        &label[..inner.width as usize]
                    } else {
                        label
                    };
                    let para = Paragraph::new(Line::from(Span::styled(
                        show,
                        Style::default().fg(fg),
                    )))
                    .style(Style::default().bg(Color::Rgb(rgb.0, rgb.1, rgb.2)));
                    f.render_widget(para, inner);
                }
            }
            y = y.saturating_add(row_h);
            row_index += 1;
        }
    }

    pub fn effect_summary(effect: &AuraEffect) -> String {
        format!(
            "{}  #{:02X}{:02X}{:02X}  spd:{} dir:{}",
            aura_mode_name(effect.mode),
            effect.colour1.0,
            effect.colour1.1,
            effect.colour1.2,
            effect.speed,
            effect.direction
        )
    }
}
```

### `src/main.rs`

- 11,932 bytes; 383 lines; SHA-256 `863e85165cb105a15aae5e258de312f099eea7234a9f3532484a0eb051c0bb6f`.

```rust
use std::{collections::HashSet, error::Error};

use zbus::{Connection, Proxy};
use ratatui::{
    backend::{Backend, CrosstermBackend},
    Terminal,
};
use crossterm::{
    event::{DisableMouseCapture, EnableMouseCapture},
    execute,
    terminal::{disable_raw_mode, enable_raw_mode, EnterAlternateScreen, LeaveAlternateScreen},
};
use crate::{discover::discover::recurse, helper::helper::Cli, model::model::DbusObject, mapping::mapping::*, render::render::*};

mod helper;
mod model;
mod discover;
mod render;
mod mapping;
mod keyboard;

#[tokio::main]
async fn main() -> Result<(),Box<dyn Error>> {
    let mut clargs = Cli::new();
    clargs.parse_args();

    if clargs.dbg{
        println!("{clargs:?}");
    }

    if clargs.dbg{
        println!("Connected to System Bus\n");
    }

    let mut conn = Connection::system().await?;

    let _introspect_proxy = Proxy::new(&conn,&clargs.interface[..],&clargs.obj_root[..],"org.freedesktop.DBus.Introspectable").await?;

    let mut objs = vec![];
    recurse(&clargs.obj_root, &mut objs,&mut conn,&clargs.interface).await;

    if objs.is_empty(){
        panic!("Invalid DBus interface or path provided, Introspects returned nothing!")
    }

    let objs: HashSet<DbusObject> = objs.into_iter().collect();


    if clargs.dbg{
        for obj in &objs{
            for interf in &obj.interfaces{
                for method in &interf.methods{
                    println!("{}:[{}] -> {}()",&obj.path,&interf.name,method.name);
                }

                for k in &interf.properties{
                    println!("{}:[{}] -> Property({})",&obj.path,&interf.name,&k.name);
                }

                for k in &interf.signals{
                    println!("{}:[{}] -> Signal({})",&obj.path,&interf.name,&k.name);
                }
            }
        }
    }

    // Initialize TUI
    if clargs.dbg {
        eprintln!("About to initialize TUI");
    }

    // Check if we have a terminal before attempting to initialize TUI
    if !atty::is(atty::Stream::Stderr) {
        if clargs.dbg {
            eprintln!("Not running in a terminal, skipping TUI initialization");
        }
        // Run without TUI for headless mode
        return run_headless(&mut conn, &clargs).await;
    }

    enable_raw_mode()?;
    let mut stdout = std::io::stdout();
    execute!(stdout, EnterAlternateScreen, EnableMouseCapture)?;
    let backend = CrosstermBackend::new(stdout);
    let mut terminal = Terminal::new(backend)?;
    if clargs.dbg {
        eprintln!("TUI initialized");
    }

    // Load platform info
    let platform_info = match asus_get_all_info(&conn, &clargs.interface).await {
        Ok(info) => Some(info),
        Err(e) => {
            eprintln!("Failed to load platform info: {}", e);
            None
        }
    };

    let fan_profile_index = platform_info.as_ref().map(|p| p.platform_profile).unwrap_or(1);
    let fan_curve_data = match fancurves_get_profile(&conn, &clargs.interface, fan_profile_index).await {
        Ok(data) => {
            if clargs.dbg {
                eprintln!(
                    "Loaded fan curves for profile {} ({} fans)",
                    fan_profile_index,
                    data.fans.len()
                );
            }
            Some(data)
        },
        Err(e) => {
            if clargs.dbg {
                eprintln!("Failed to load fan curve data: {}", e);
            }
            None
        }
    };

    // Find aura device
    if clargs.dbg {
        println!("About to find aura device");
    }
    let aura_device_path = match find_aura_device_path(&conn, &clargs.interface, &clargs.obj_root).await {
        Ok(path) => {
            if clargs.dbg {
                println!("Found Aura device at: {}", path);
            }
            Some(path)
        },
        Err(e) => {
            if clargs.dbg {
                eprintln!("Failed to find Aura device: {}", e);
            }
            None
        }
    };
    if clargs.dbg {
        println!("Finished finding aura device");
        if let Some(ref path) = aura_device_path {
            println!("Aura device path is Some: {}", path);
        } else {
            println!("Aura device path is None");
        }
    }

    // Load initial aura data - test each function individually
    let aura_info = if let Some(ref aura_path) = aura_device_path {
        if clargs.dbg {
            eprintln!("Attempting to load Aura info for path: {}", aura_path);
        }

        // Test each function individually to pinpoint the issue
        let brightness_result = aura_get_brightness(&conn, &clargs.interface, aura_path).await;
        if clargs.dbg {
            match &brightness_result {
                Ok(b) => eprintln!("Brightness result: {}", b),
                Err(e) => eprintln!("Brightness error: {}", e),
            }
        }

        let led_mode_result = aura_get_led_mode(&conn, &clargs.interface, aura_path).await;
        if clargs.dbg {
            match &led_mode_result {
                Ok(m) => eprintln!("LED mode result: {}", m),
                Err(e) => eprintln!("LED mode error: {}", e),
            }
        }

        let device_type_result = aura_get_device_type(&conn, &clargs.interface, aura_path).await;
        if clargs.dbg {
            match &device_type_result {
                Ok(dt) => eprintln!("Device type result: {}", dt),
                Err(e) => eprintln!("Device type error: {}", e),
            }
        }

        // If all basic tests pass, try the full info
        if brightness_result.is_ok() && led_mode_result.is_ok() && device_type_result.is_ok() {
            match aura_get_all_info(&conn, &clargs.interface, aura_path).await {
                Ok(info) => {
                    if clargs.dbg {
                        eprintln!("Successfully loaded Aura info");
                    }
                    Some(info)
                },
                Err(e) => {
                    if clargs.dbg {
                        eprintln!("Failed to load initial Aura info: {}", e);
                    }
                    None
                }
            }
        } else {
            if clargs.dbg {
                eprintln!("Basic aura tests failed, skipping full info load");
            }
            None
        }
    } else {
        None
    };

    let (aura_mode_presets, aura_live_effect) = if let Some(ref aura_path) = aura_device_path {
        let presets = aura_get_all_mode_data(&conn, &clargs.interface, aura_path)
            .await
            .unwrap_or_default();
        let live = aura_get_led_mode_data(&conn, &clargs.interface, aura_path)
            .await
            .ok();
        (presets, live)
    } else {
        (Default::default(), None)
    };

    // Create app with loaded data
    let mut app = App::new();
    app.platform_info = platform_info;
    app.fan_curve_data = fan_curve_data;
    app.aura_device_path = aura_device_path;
    app.aura_info = aura_info.clone();
    app.aura_mode_presets = aura_mode_presets;
    app.aura_live_effect = aura_live_effect;
    if let Some(ref info) = aura_info {
        app.rgb_mode = info.led_mode;
        app.rgb_brightness = info.brightness.saturating_mul(33).min(100);
    }
    if let Some(ref effect) = app.aura_live_effect {
        app.rgb_color = effect.colour1;
    }

    // Run TUI
    let res = run_tui(&mut terminal, &mut app, &conn, &clargs.interface).await;

    // Restore terminal
    disable_raw_mode()?;
    execute!(
        terminal.backend_mut(),
        LeaveAlternateScreen,
        DisableMouseCapture
    )?;
    terminal.show_cursor()?;

    if let Err(err) = res {
        eprintln!("TUI error: {}", err);
    }

    Ok(())
}

async fn run_headless(conn: &Connection, clargs: &Cli) -> Result<(), Box<dyn Error>> {
    if clargs.dbg {
        println!("Running in headless mode");
    }

    // Load platform info
    let platform_info = match asus_get_all_info(conn, &clargs.interface).await {
        Ok(info) => Some(info),
        Err(e) => {
            eprintln!("Failed to load platform info: {}", e);
            None
        }
    };

    let fan_profile_index = platform_info.as_ref().map(|p| p.platform_profile).unwrap_or(1);
    let fan_curve_data = match fancurves_get_profile(conn, &clargs.interface, fan_profile_index).await {
        Ok(data) => Some(data),
        Err(e) => {
            if clargs.dbg {
                eprintln!("Failed to load fan curve data: {}", e);
            }
            None
        }
    };

    // Find aura device
    if clargs.dbg {
        println!("About to find aura device");
    }
    let aura_device_path = match find_aura_device_path(conn, &clargs.interface, &clargs.obj_root).await {
        Ok(path) => {
            if clargs.dbg {
                println!("Found Aura device at: {}", path);
            }
            Some(path)
        },
        Err(e) => {
            if clargs.dbg {
                eprintln!("Failed to find Aura device: {}", e);
            }
            None
        }
    };
    if clargs.dbg {
        println!("Finished finding aura device");
        if let Some(ref path) = aura_device_path {
            println!("Aura device path is Some: {}", path);
        } else {
            println!("Aura device path is None");
        }
    }

    // Load initial aura data
    let aura_info = if let Some(ref aura_path) = aura_device_path {
        if clargs.dbg {
            eprintln!("Attempting to load Aura info for path: {}", aura_path);
        }
        match aura_get_all_info(conn, &clargs.interface, aura_path).await {
            Ok(info) => {
                if clargs.dbg {
                    eprintln!("Successfully loaded Aura info");
                }
                Some(info)
            },
            Err(e) => {
                if clargs.dbg {
                    eprintln!("Failed to load initial Aura info: {}", e);
                }
                None
            }
        }
    } else {
        None
    };

    // Print info in headless mode
    if let Some(info) = &platform_info {
        println!("Platform Info:");
        println!("  Version: {}", info.version);
        println!("  Platform Profile: {}", info.platform_profile);
        println!("  Charge Control End Threshold: {}", info.charge_control_end_threshold);
        println!("  Enable PPT Group: {}", info.enable_ppt_group);
    }

    if let Some(info) = &fan_curve_data {
        println!("Fan Curve Data (profile {}):", info.profile_index);
        for fan in &info.fans {
            println!("  {}: {} points, enabled={}", fan.name, fan.points.len(), fan.enabled);
        }
    }

    if let Some(path) = &aura_device_path {
        println!("Aura Device Path: {}", path);
        if let Some(info) = &aura_info {
            println!("Aura Info:");
            println!("  Brightness: {}", info.brightness);
            println!("  LED Mode: {}", info.led_mode);
            println!("  Device Type: {}", info.device_type);
        }
    }

    Ok(())
}

async fn run_tui<B: Backend>(
    terminal: &mut Terminal<B>,
    app: &mut App,
    conn: &Connection,
    dest: &str,
) -> Result<(), Box<dyn Error>> {

    loop {
        if app.tab == render::render::Tab::RGB {
            app.rgb_tick = app.rgb_tick.wrapping_add(1);
            if app.rgb_tick % 6 == 0 {
                if let Some(ref aura_path) = app.aura_device_path.clone() {
                    if let Ok(effect) = aura_get_led_mode_data(conn, dest, aura_path).await {
                        app.rgb_mode = effect.mode;
                        app.rgb_color = effect.colour1;
                        app.aura_live_effect = Some(effect);
                    }
                }
            }
        }

        terminal.draw(|f| draw::<B>(f, app))?;

        handle_events(app, conn, dest).await?;

        if app.should_quit {
            return Ok(());
        }
    }
}
```

### `src/mapping.rs`

- 23,604 bytes; 476 lines; SHA-256 `8becf4cfe9ac6921c89596d50d66c65ae49c21a865acac5464231577d2d06c14`.

```rust
pub mod mapping {
    use zbus::{Connection, Proxy, zvariant::ObjectPath};
    use serde::{Deserialize, Serialize};
    use std::{collections::HashMap, error::Error};

    pub const PLATFORM_PATH: &str = "/xyz/ljones";
    pub const PLATFORM_INTERFACE: &str = "xyz.ljones.Platform";

    pub const FANCURVES_PATH: &str = "/xyz/ljones";
    pub const FANCURVES_INTERFACE: &str = "xyz.ljones.FanCurves";

    pub const AURA_INTERFACE: &str = "xyz.ljones.Aura";

    pub const FAN_CURVE_POINTS: usize = 8;
    pub const FAN_DUTY_STEP: i8 = 5;
    pub const FAN_TEMP_STEP: i8 = 5;

    #[derive(Debug, Clone, Serialize, Deserialize)]
    pub struct PlatformInfo {
        pub version: String,
        pub platform_profile: u32,
        pub platform_profile_choices: Vec<u32>,
        pub platform_profile_on_ac: u32,
        pub platform_profile_on_battery: u32,
        pub change_platform_profile_on_ac: bool,
        pub change_platform_profile_on_battery: bool,
        pub platform_profile_linked_epp: bool,
        pub profile_quiet_epp: u32,
        pub profile_balanced_epp: u32,
        pub profile_performance_epp: u32,
        pub charge_control_end_threshold: u8,
        pub enable_ppt_group: bool,
    }



    #[derive(Debug, Clone, Serialize, Deserialize)]
    pub struct FanCurvePoint {
        pub temp: i8,
        pub duty: i8,
    }

    #[derive(Debug, Clone, Serialize, Deserialize)]
    pub struct FanSeries {
        pub name: String,
        pub points: Vec<FanCurvePoint>,
        pub enabled: bool,
    }

    #[derive(Debug, Clone, Serialize, Deserialize)]
    pub struct FanCurveProfile {
        pub profile_index: u32,
        pub fans: Vec<FanSeries>,
    }

    impl FanCurveProfile {
        pub fn from_legacy(profile_index: u32, fan1: Vec<(i8, i8)>, fan2: Vec<(i8, i8)>, enabled: bool) -> Self {
            Self {profile_index,fans: vec![
                    FanSeries {name: "CPU".into(),points: fan1.into_iter().map(|(t, d)| FanCurvePoint { temp: t, duty: d }).collect(),enabled},
                    FanSeries {name: "GPU".into(),points: fan2.into_iter().map(|(t, d)| FanCurvePoint { temp: t, duty: d }).collect(),enabled},
                ],
            }
        }
    }

    async fn dbus_set_property<T:Into<zbus::zvariant::Value<'static>>>(conn: &Connection,dest: &str,path: &str,iface: &str,prop: &str,value: T) -> Result<(), Box<dyn Error>>{
        let path: ObjectPath<'_> = path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Properties").await?;
        let variant = value.into();
        proxy.call::<_, _, ()>("Set", &(iface, prop, variant)).await?;
        Ok(())
    }

    fn bytes_to_points(temps: (u8, u8, u8, u8, u8, u8, u8, u8),duties: (u8, u8, u8, u8, u8, u8, u8, u8)) -> Vec<FanCurvePoint> {
        let t = [temps.0, temps.1, temps.2, temps.3, temps.4, temps.5, temps.6, temps.7];
        let d = [duties.0, duties.1, duties.2, duties.3, duties.4, duties.5, duties.6, duties.7];
        t.into_iter().zip(d).map(|(temp, duty)| FanCurvePoint {temp: temp as i8,duty: duty as i8}).collect()
    }

    fn points_to_bytes(points: &[FanCurvePoint]) -> ((u8, u8, u8, u8, u8, u8, u8, u8), (u8, u8, u8, u8, u8, u8, u8, u8)) {
        let padded: Vec<FanCurvePoint> = points.iter().cloned().chain(std::iter::repeat(FanCurvePoint { temp: 0, duty: 0 })).take(FAN_CURVE_POINTS).collect();
        let temps = (
            padded[0].temp as u8,
            padded[1].temp as u8,
            padded[2].temp as u8,
            padded[3].temp as u8,
            padded[4].temp as u8,
            padded[5].temp as u8,
            padded[6].temp as u8,
            padded[7].temp as u8,
        );

        let duties = (
            padded[0].duty as u8,
            padded[1].duty as u8,
            padded[2].duty as u8,
            padded[3].duty as u8,
            padded[4].duty as u8,
            padded[5].duty as u8,
            padded[6].duty as u8,
            padded[7].duty as u8,
        );

        (temps, duties)
    }

    #[derive(Debug, Clone, Serialize, Deserialize)]
    pub struct AuraInfo {
        pub brightness: u32,
        pub led_mode: u32,
        pub device_type: u32,
        pub supported_basic_modes: Vec<u32>,
        pub supported_brightness: Vec<u32>,
        pub supported_basic_zones: Vec<u32>,
        pub supported_power_zones: Vec<u32>,
    }

    #[derive(Debug, Clone, Serialize, Deserialize)]
    pub struct AuraEffect {
        pub mode: u32,
        pub zone: u32,
        pub colour1: (u8, u8, u8),
        pub colour2: (u8, u8, u8),
        pub speed: String,
        pub direction: String,
    }

    pub fn aura_mode_name(mode: u32) -> &'static str {
        match mode {
            0 => "Static",
            1 => "Breathe",
            2 => "Rainbow Cycle",
            3 => "Rainbow Wave",
            4 => "Stars",
            5 => "Rain",
            6 => "Highlight",
            7 => "Laser",
            8 => "Ripple",
            9 => "Custom",
            10 => "Pulse",
            11 => "Comet",
            12 => "Flash",
            _ => "Unknown",
        }
    }

    pub fn aura_brightness_scale(level: u32, supported: &[u32]) -> f32 {
        if supported.is_empty() {
            return if level == 0 { 0.0 } else { level as f32 / 3.0 };
        }
        let max = *supported.iter().max().unwrap_or(&3);
        if max == 0 {
            return 0.0;
        }
        level as f32 / max as f32
    }

    pub async fn asus_one_shot_charge(conn: &Connection, dest: &str) -> Result<(), Box<dyn Error>> {
        let path: ObjectPath<'_> = PLATFORM_PATH.try_into()?;
        let proxy = Proxy::new(conn, dest, path, PLATFORM_INTERFACE).await?;
        proxy.call::<_, _, ()>("OneShotFullCharge", &()).await?;
        Ok(())
    }

    // Platform Interface Properties - Setters

    pub async fn asus_set_platform_profile(conn: &Connection, dest: &str, profile: u32) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, PLATFORM_PATH, PLATFORM_INTERFACE, "PlatformProfile", profile).await
    }

    pub async fn asus_set_platform_profile_on_ac(conn: &Connection, dest: &str, profile: u32) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, PLATFORM_PATH, PLATFORM_INTERFACE, "PlatformProfileOnAc", profile).await
    }

    pub async fn asus_set_platform_profile_on_battery(conn: &Connection, dest: &str, profile: u32) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, PLATFORM_PATH, PLATFORM_INTERFACE, "PlatformProfileOnBattery", profile).await
    }

    pub async fn asus_set_change_platform_profile_on_ac(conn: &Connection, dest: &str, enabled: bool) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, PLATFORM_PATH, PLATFORM_INTERFACE, "ChangePlatformProfileOnAc", enabled).await
    }

    pub async fn asus_set_change_platform_profile_on_battery(conn: &Connection, dest: &str, enabled: bool) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, PLATFORM_PATH, PLATFORM_INTERFACE, "ChangePlatformProfileOnBattery", enabled).await
    }

    pub async fn asus_set_platform_profile_linked_epp(conn: &Connection, dest: &str, linked: bool) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, PLATFORM_PATH, PLATFORM_INTERFACE, "PlatformProfileLinkedEpp", linked).await
    }

    pub async fn asus_set_profile_quiet_epp(conn: &Connection, dest: &str, epp: u32) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, PLATFORM_PATH, PLATFORM_INTERFACE, "ProfileQuietEpp", epp).await
    }

    pub async fn asus_set_profile_balanced_epp(conn: &Connection, dest: &str, epp: u32) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, PLATFORM_PATH, PLATFORM_INTERFACE, "ProfileBalancedEpp", epp).await
    }

    pub async fn asus_set_profile_performance_epp(conn: &Connection, dest: &str, epp: u32) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, PLATFORM_PATH, PLATFORM_INTERFACE, "ProfilePerformanceEpp", epp).await
    }

    pub async fn asus_set_charge_control_end_threshold(conn: &Connection, dest: &str, threshold: u8) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, PLATFORM_PATH, PLATFORM_INTERFACE, "ChargeControlEndThreshold", threshold).await
    }

    pub async fn asus_set_enable_ppt_group(conn: &Connection, dest: &str, enabled: bool) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, PLATFORM_PATH, PLATFORM_INTERFACE, "EnablePptGroup", enabled).await
    }

    pub async fn asus_get_all_info(conn: &Connection, dest: &str) -> Result<PlatformInfo, Box<dyn Error>> {
        let path: ObjectPath<'_> = PLATFORM_PATH.try_into()?;
        let properties_proxy = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Properties").await?;
        let props_map: HashMap<String, zbus::zvariant::OwnedValue> = properties_proxy.call("GetAll", &(PLATFORM_INTERFACE)).await?;

        // Helper to get a property from the map and convert it to the desired type
        let get_prop = |name: &str| -> Result<zbus::zvariant::OwnedValue, Box<dyn Error>> {
            props_map.get(name).cloned().ok_or_else(|| format!("Property {} not found", name).into())
        };
        Ok(PlatformInfo {version: get_prop("Version")?.try_into()?,platform_profile: get_prop("PlatformProfile")?.try_into()?,platform_profile_choices: get_prop("PlatformProfileChoices")?.try_into()?,platform_profile_on_ac: get_prop("PlatformProfileOnAc")?.try_into()?,platform_profile_on_battery: get_prop("PlatformProfileOnBattery")?.try_into()?,change_platform_profile_on_ac: get_prop("ChangePlatformProfileOnAc")?.try_into()?,change_platform_profile_on_battery: get_prop("ChangePlatformProfileOnBattery")?.try_into()?,platform_profile_linked_epp: get_prop("PlatformProfileLinkedEpp")?.try_into()?,profile_quiet_epp: get_prop("ProfileQuietEpp")?.try_into()?,profile_balanced_epp: get_prop("ProfileBalancedEpp")?.try_into()?,profile_performance_epp: get_prop("ProfilePerformanceEpp")?.try_into()?,charge_control_end_threshold: get_prop("ChargeControlEndThreshold")?.try_into()?,enable_ppt_group: get_prop("EnablePptGroup")?.try_into()?})
    }

    // first `u` argument is PlatformProfile, not fan index for all fan interfaces

    pub async fn fancurves_get_profile(conn: &Connection, dest: &str, profile_index: u32) -> Result<FanCurveProfile, Box<dyn Error>> {
        let path: ObjectPath<'_> = FANCURVES_PATH.try_into()?;
        let proxy = Proxy::new(conn, dest, path, FANCURVES_INTERFACE).await?;
        let fans: Vec<(String, (u8, u8, u8, u8, u8, u8, u8, u8), (u8, u8, u8, u8, u8, u8, u8, u8), bool)> = proxy.call("FanCurveData", &(profile_index)).await?;
        if fans.is_empty() {
            return Err("FanCurveData returned no fans".into());
        }
        Ok(FanCurveProfile {profile_index,fans:  fans.into_iter().map(|(name, temps, duties, enabled)| FanSeries {name,points: bytes_to_points(temps, duties),enabled}).collect()})
    }

    pub async fn fancurves_get_data(conn: &Connection, dest: &str, profile_index: u32) -> Result<(Vec<(i8, i8)>, Vec<(i8, i8)>, bool), Box<dyn Error>> {
        let profile = fancurves_get_profile(conn, dest, profile_index).await?;
        Ok(( profile.fans.first().map(|f| f.points.iter().map(|p| (p.temp, p.duty)).collect()).unwrap_or_default(),  profile.fans.get(1).map(|f| f.points.iter().map(|p| (p.temp, p.duty)).collect()).unwrap_or_default(), profile.fans.iter().any(|f| f.enabled)))
    }

    pub async fn fancurves_set_to_defaults(conn: &Connection, dest: &str, profile_index: u32) -> Result<(), Box<dyn Error>> {
        let path: ObjectPath<'_> = FANCURVES_PATH.try_into()?;
        let proxy = Proxy::new(conn, dest, path, FANCURVES_INTERFACE).await?;
        proxy.call::<_, _, ()>("SetCurvesToDefaults", &(profile_index)).await?;
        Ok(())
    }

    pub async fn fancurves_set_curve_for_fan(conn: &Connection,dest: &str,profile_index: u32,fan: &FanSeries) -> Result<(), Box<dyn Error>> {
        let path: ObjectPath<'_> = FANCURVES_PATH.try_into()?;
        let proxy = Proxy::new(conn, dest, path, FANCURVES_INTERFACE).await?;
        let (fan_temps, fan_duties) = points_to_bytes(&fan.points);
        proxy.call::<_, _, ()>("SetFanCurve",&(profile_index, fan.name.as_str(), fan_temps, fan_duties, true)).await?;
        Ok(())
    }

    /// Push one fan curve and ensure custom curves are enabled for this platform profile.
    pub async fn fancurves_push_fan(conn: &Connection,dest: &str,profile_index: u32,fan: &FanSeries) -> Result<(), Box<dyn Error>> {
        fancurves_set_curve_for_fan(conn, dest, profile_index, fan).await?;
        fancurves_set_enabled(conn, dest, profile_index, true).await?;
        Ok(())
    }

    pub async fn fancurves_set_curve(conn: &Connection,dest: &str,profile_index: u32,fan_name: &str,fan_data: Vec<(i8, i8)>,enabled: bool) -> Result<(), Box<dyn Error>> {
        let fan = FanSeries {name: fan_name.to_string(),points: fan_data.into_iter().map(|(t, d)| FanCurvePoint { temp: t, duty: d }).collect(),enabled};
        fancurves_set_curve_for_fan(conn, dest, profile_index, &fan).await
    }

    pub async fn fancurves_set_enabled(conn: &Connection, dest: &str, profile_index: u32, enabled: bool) -> Result<(), Box<dyn Error>> {
        let path: ObjectPath<'_> = FANCURVES_PATH.try_into()?;
        let proxy = Proxy::new(conn, dest, path, FANCURVES_INTERFACE).await?;
        proxy.call::<_, _, ()>("SetFanCurvesEnabled", &(profile_index, enabled)).await?;
        Ok(())
    }

    pub async fn fancurves_set_profile_enabled(conn: &Connection,dest: &str,profile_index: u32,fan_name: &str,enabled: bool) -> Result<(), Box<dyn Error>> {
        let path: ObjectPath<'_> = FANCURVES_PATH.try_into()?;
        let proxy = Proxy::new(conn, dest, path, FANCURVES_INTERFACE).await?;
        proxy.call::<_, _, ()>("SetProfileFanCurveEnabled", &(profile_index, fan_name, enabled)).await?;
        Ok(())
    }

    // Aura Interface Methods
    pub async fn aura_get_all_mode_data(conn: &Connection,dest: &str,aura_path: &str) -> Result<std::collections::BTreeMap<u32, AuraEffect>, Box<dyn Error>> {
        let path: ObjectPath<'_> = aura_path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, AURA_INTERFACE).await?;
        let data: std::collections::BTreeMap<u32,(u32, u32, (u8, u8, u8), (u8, u8, u8), String, String)> = proxy.call("AllModeData", &()).await?;
        Ok(data.into_iter().map(|(mode_key, (mode, zone, c1, c2, speed, direction))| {
            (mode_key,AuraEffect {mode: if mode_key == mode { mode } else { mode_key },zone,colour1: c1,colour2: c2,speed,direction})
        }).collect())
    }

    pub async fn aura_get_led_mode_data(conn: &Connection,dest: &str,aura_path: &str) -> Result<AuraEffect, Box<dyn Error>> {
        let path: ObjectPath<'_> = aura_path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Properties").await?;
        let (mode, zone, c1, c2, speed, direction): (u32,u32,(u8, u8, u8),(u8, u8, u8),String,String,) = proxy.get_property("LedModeData").await?;
        Ok(AuraEffect {mode,zone,colour1: c1,colour2: c2,speed,direction})
    }

    pub async fn aura_direct_addressing_raw(conn: &Connection, dest: &str, aura_path: &str, data: Vec<Vec<u8>>) -> Result<(), Box<dyn Error>> {
        let path: ObjectPath<'_> = aura_path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, AURA_INTERFACE).await?;
        proxy.call::<_, _, ()>("DirectAddressingRaw", &(data)).await?;
        Ok(())
    }

    // Format: [zone, length, r, g, b] for each LED
    pub async fn aura_set_color_direct(conn: &Connection, dest: &str, aura_path: &str, zone: u8, r: u8, g: u8, b: u8) -> Result<(), Box<dyn Error>> {
        let data = vec![vec![zone, 3, r, g, b]];
        aura_direct_addressing_raw(conn, dest, aura_path, data).await
    }

    pub async fn aura_get_brightness(conn: &Connection, dest: &str, aura_path: &str) -> Result<u32, Box<dyn Error>> {
        if std::env::var("AZUU_DEBUG").is_ok() {
            eprintln!("Attempting to get brightness for path: {}", aura_path);
        }
        let path_result: Result<ObjectPath<'_>, _> = aura_path.try_into();
        if std::env::var("AZUU_DEBUG").is_ok() {
            eprintln!("ObjectPath conversion result: {:?}", path_result);
        }
        let path = path_result?;
        if std::env::var("AZUU_DEBUG").is_ok() {
            eprintln!("ObjectPath created: {}", path);
        }
        let proxy_result: Result<Proxy<'_>, _> = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Properties").await;
        if std::env::var("AZUU_DEBUG").is_ok() {
            eprintln!("Proxy creation result: {:?}", proxy_result);
        }
        let proxy = proxy_result?;
        if std::env::var("AZUU_DEBUG").is_ok() {
            eprintln!("Proxy created successfully");
        }
        let brightness: u32 = proxy.get_property("Brightness").await?;
        if std::env::var("AZUU_DEBUG").is_ok() {
            eprintln!("Brightness value: {}", brightness);
        }
        Ok(brightness)
    }

    pub async fn aura_get_device_type(conn: &Connection, dest: &str, aura_path: &str) -> Result<u32, Box<dyn Error>> {
        let path: ObjectPath<'_> = aura_path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Properties").await?;
        let device_type: u32 = proxy.get_property("DeviceType").await?;
        Ok(device_type)
    }

    pub async fn aura_get_led_mode(conn: &Connection, dest: &str, aura_path: &str) -> Result<u32, Box<dyn Error>> {
        let path: ObjectPath<'_> = aura_path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Properties").await?;
        let mode: u32 = proxy.get_property("LedMode").await?;
        Ok(mode)
    }

    pub async fn aura_get_supported_basic_modes(conn: &Connection, dest: &str, aura_path: &str) -> Result<Vec<u32>, Box<dyn Error>> {
        let path: ObjectPath<'_> = aura_path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Properties").await?;
        let modes: Vec<u32> = proxy.get_property("SupportedBasicModes").await?;
        Ok(modes)
    }

    pub async fn aura_get_supported_basic_zones(conn: &Connection, dest: &str, aura_path: &str) -> Result<Vec<u32>, Box<dyn Error>> {
        let path: ObjectPath<'_> = aura_path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Properties").await?;
        let zones: Vec<u32> = proxy.get_property("SupportedBasicZones").await?;
        Ok(zones)
    }

    pub async fn aura_get_supported_brightness(conn: &Connection, dest: &str, aura_path: &str) -> Result<Vec<u32>, Box<dyn Error>> {
        let path: ObjectPath<'_> = aura_path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Properties").await?;
        let levels: Vec<u32> = proxy.get_property("SupportedBrightness").await?;
        Ok(levels)
    }

    pub async fn aura_get_supported_power_zones(conn: &Connection, dest: &str, aura_path: &str) -> Result<Vec<u32>, Box<dyn Error>> {
        let path: ObjectPath<'_> = aura_path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Properties").await?;
        let zones: Vec<u32> = proxy.get_property("SupportedPowerZones").await?;
        Ok(zones)
    }

    // Aura Interface Properties - Setters
    pub async fn aura_set_brightness(conn: &Connection, dest: &str, aura_path: &str, brightness: u32) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, aura_path, AURA_INTERFACE, "Brightness", brightness).await
    }

    pub async fn aura_set_led_mode(conn: &Connection, dest: &str, aura_path: &str, mode: u32) -> Result<(), Box<dyn Error>> {
        dbus_set_property(conn, dest, aura_path, AURA_INTERFACE, "LedMode", mode).await
    }

    pub async fn aura_set_led_mode_data(
        conn: &Connection,
        dest: &str,
        aura_path: &str,
        mode: u32,
        zone: u32,
        color1: (u8, u8, u8),
        color2: (u8, u8, u8),
        speed: &str,
        direction: &str,
    ) -> Result<(), Box<dyn Error>> {
        let path: ObjectPath<'_> = aura_path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Properties").await?;
        let data = (mode, zone, color1, color2, speed.to_string(), direction.to_string());
        let variant = zbus::zvariant::Value::new(data);
        proxy
            .call::<_, _, ()>("Set", &(AURA_INTERFACE, "LedModeData", variant))
            .await?;
        Ok(())
    }

    // Get all aura info at once
    pub async fn aura_get_all_info(conn: &Connection, dest: &str, aura_path: &str) -> Result<AuraInfo, Box<dyn Error>> {
        Ok(AuraInfo {
            brightness: aura_get_brightness(conn, dest, aura_path).await?,
            led_mode: aura_get_led_mode(conn, dest, aura_path).await?,
            device_type: aura_get_device_type(conn, dest, aura_path).await?,
            supported_basic_modes: aura_get_supported_basic_modes(conn, dest, aura_path).await?,
            supported_brightness: aura_get_supported_brightness(conn, dest, aura_path).await?,
            supported_basic_zones: aura_get_supported_basic_zones(conn, dest, aura_path).await?,
            supported_power_zones: aura_get_supported_power_zones(conn, dest, aura_path).await?,
        })
    }

    // Helper function to find aura device path
    pub async fn find_aura_device_path(conn: &Connection, dest: &str, base_path: &str) -> Result<String, Box<dyn Error>> {
        let path: ObjectPath<'_> = base_path.try_into()?;
        let proxy = Proxy::new(conn, dest, path, "org.freedesktop.DBus.Introspectable").await?;
        let xml: String = proxy.call("Introspect", &()).await?;
        
        // Parse XML to find aura device nodes
        if xml.contains("aura") {
            // Try common aura path
            let aura_path = format!("{}/aura", base_path);
            if let Ok(_) = aura_get_device_type(conn, dest, &aura_path).await {
                // Find the actual device subpath
                let aura_path_obj: ObjectPath<'_> = aura_path.as_str().try_into()?;
                let proxy = Proxy::new(conn, dest, aura_path_obj, "org.freedesktop.DBus.Introspectable").await?;
                let aura_xml: String = proxy.call("Introspect", &()).await?;
                
                // Extract device node from XML
                for line in aura_xml.lines() {
                    if line.contains("node name=") {
                        if let Some(start) = line.find(r#"name=""#) {
                            if let Some(end) = line[start+6..].find('"') {
                                let device_name = &line[start+6..start+6+end];
                                return Ok(format!("{}/{}", aura_path, device_name));
                            }
                        }
                    }
                }
            }
        }
        
        Err("No Aura device found".into())
    }

    // Profile name helpers
    pub fn profile_index_to_name(index: u32) -> &'static str {
        match index {
            0 => "Quiet",
            1 => "Balanced",
            2 => "Performance",
            3 => "Turbo",
            _ => "Unknown",
        }
    }

    pub fn profile_name_to_index(name: &str) -> Option<u32> {
        match name.to_lowercase().as_str() {
            "quiet" => Some(0),
            "balanced" => Some(1),
            "performance" => Some(2),
            "turbo" => Some(3),
            _ => None,
        }
    }
}
```

### `src/model.rs`

- 2,128 bytes; 92 lines; SHA-256 `8c6488c012fbb2e60b44c743282c7e981d667664b9650454023b698995b47358`.

```rust
pub mod model{

#[derive(Debug, Clone, PartialEq, Eq,Hash)]
pub struct DbusObject {
   pub path: String,
   pub interfaces: Vec<DbusInterface>,
   pub children: Vec<String>,
}

#[derive(Debug, Clone,PartialEq, Eq,Hash)]
pub struct DbusInterface {
   pub name: String,
   pub methods: Vec<DbusMethod>,
   pub properties: Vec<DbusProperty>,
   pub signals: Vec<DbusSignal>,
}

#[derive(Debug, Clone,PartialEq, Eq,Hash)]
pub struct DbusMethod {
   pub name: String,
   pub inputs: Vec<DbusArg>,
   pub outputs: Vec<DbusArg>,
}

#[derive(Debug, Clone,PartialEq, Eq,Hash)]
pub enum PropertyAccess {R,W,RW}

#[derive(Debug, Clone,PartialEq, Eq,Hash)]
pub struct DbusProperty {
   pub name: String,
   pub signature: String,
   pub access: PropertyAccess,
}

#[derive(Debug, Clone,PartialEq, Eq,Hash)]
pub struct DbusSignal {
   pub name: String,
   pub args: Vec<DbusArg>,
}


#[derive(Debug, Clone,PartialEq, Eq,Hash)]
pub struct DbusArg {
   pub name: Option<String>,
   pub signature: String,
}

impl DbusSignal{
   pub fn new(name: String,args: Vec<DbusArg>) -> Self{
      Self { name, args }
   }
}

impl DbusArg{
   pub fn new(name: Option<String>,signature: String) -> Self{
      Self { name, signature }
   }
}

impl DbusObject{   
   pub fn new(path: String,interfaces: Vec<DbusInterface>,children: Vec<String>) -> Self{
      Self { path, interfaces, children }
   }
}
impl DbusInterface{
   pub fn new(name: String,methods: Vec<DbusMethod>,properties: Vec<DbusProperty>,signals: Vec<DbusSignal>) -> Self{
      Self { name, methods, properties, signals }
   }
}
impl DbusMethod{
   pub fn new(name: String,inputs: Vec<DbusArg>,outputs: Vec<DbusArg>) -> Self{
      Self { name, inputs, outputs }
   }
}
impl From<&str> for  PropertyAccess{
   fn from(value: &str) -> Self {
      match value{
         "write" => PropertyAccess::R,
         "read" => PropertyAccess::W,
         "writeread" | "readwrite" => PropertyAccess::RW,
         _ => PropertyAccess::R
      }
   }
}

impl DbusProperty{
   pub fn new(name: String,signature: String,access: PropertyAccess) -> Self{
      Self { name, signature, access }
   }
}

}
```

### `src/render.rs`

- 56,474 bytes; 1,193 lines; SHA-256 `051c63c7bb1439c282b7366ee70a66d483e3254d3c77c894eac417d533d87a96`.

```rust
pub mod render {
    use ratatui::{backend::Backend,layout::{Alignment, Constraint, Direction, Layout, Rect},style::{Color, Modifier, Style},text::{Line, Span},widgets::{canvas::{Canvas, Circle, Line as CanvasLine},Block, Borders, Paragraph, Tabs},Frame};
    use crossterm::{event::{self, Event, KeyCode}};
    use zbus::Connection;
    use std::time::Duration;
    use std::collections::BTreeMap;
    use crate::keyboard::keyboard::{draw_keyboard, effect_summary};
    
    use crate::mapping::mapping::{
        PlatformInfo, FanCurveProfile, AuraInfo, AuraEffect, profile_index_to_name, FAN_CURVE_POINTS,
        FAN_DUTY_STEP, FAN_TEMP_STEP, aura_brightness_scale, aura_mode_name,
        asus_set_platform_profile, asus_set_charge_control_end_threshold, asus_set_enable_ppt_group,
        asus_one_shot_charge, asus_set_change_platform_profile_on_ac,
        asus_set_change_platform_profile_on_battery, aura_set_brightness, aura_set_led_mode,
        aura_set_led_mode_data, fancurves_push_fan, fancurves_set_to_defaults, fancurves_get_profile,
        asus_get_all_info, aura_get_all_info, aura_get_all_mode_data, aura_get_led_mode_data,
    };

    #[derive(Debug, Clone, Copy, PartialEq, Eq)]
    pub enum Tab {
        Info,
        FanCurves,
        RGB,
        Controls,
    }

    #[derive(Debug, Clone)]
    pub struct App {
        pub tab: Tab,
        pub platform_info: Option<PlatformInfo>,
        pub fan_curve_data: Option<FanCurveProfile>,
        pub aura_info: Option<AuraInfo>,
        pub aura_device_path: Option<String>,
        pub should_quit: bool,
        pub selected_control_pane: usize,
        pub rgb_brightness: u32,
        pub rgb_mode: u32,
        pub rgb_color: (u8, u8, u8),
        pub aura_mode_presets: BTreeMap<u32, AuraEffect>,
        pub aura_live_effect: Option<AuraEffect>,
        pub rgb_preview_mode_key: Option<u32>,
        pub rgb_tick: u64,
        pub selected_fan: usize,
        pub selected_point: usize,
        pub fan_status: Option<String>,
    }

    impl App {
        pub fn new() -> Self {
            App {
                tab: Tab::Info,
                platform_info: None,
                fan_curve_data: None,
                aura_info: None,
                aura_device_path: None,
                should_quit: false,
                selected_control_pane: 0,
                rgb_brightness: 100,
                rgb_mode: 0,
                rgb_color: (255, 0, 0),
                aura_mode_presets: BTreeMap::new(),
                aura_live_effect: None,
                rgb_preview_mode_key: None,
                rgb_tick: 0,
                selected_fan: 0,
                selected_point: 0,
                fan_status: None,
            }
        }

        pub fn next_tab(&mut self) {
            self.tab = match self.tab {
                Tab::Info => Tab::FanCurves,
                Tab::FanCurves => Tab::RGB,
                Tab::RGB => Tab::Controls,
                Tab::Controls => Tab::Info,
            };
        }

        pub fn previous_tab(&mut self) {
            self.tab = match self.tab {
                Tab::Info => Tab::Controls,
                Tab::FanCurves => Tab::Info,
                Tab::RGB => Tab::FanCurves,
                Tab::Controls => Tab::RGB,
            };
        }

        pub fn next_control_pane(&mut self) {
            self.selected_control_pane = (self.selected_control_pane + 1) % 4;
        }

        pub fn previous_control_pane(&mut self) {
            self.selected_control_pane = if self.selected_control_pane == 0 {
                3
            } else {
                self.selected_control_pane - 1
            };
        }

        pub fn rgb_display_effect(&self) -> AuraEffect {
            if let Some(key) = self.rgb_preview_mode_key {
                if let Some(effect) = self.aura_mode_presets.get(&key) {
                    return effect.clone();
                }
            }
            if let Some(ref effect) = self.aura_live_effect {
                return effect.clone();
            }
            AuraEffect {
                mode: self.rgb_mode,
                zone: 0,
                colour1: self.rgb_color,
                colour2: (0, 0, 0),
                speed: "Med".into(),
                direction: "Right".into(),
            }
        }

        pub fn rgb_brightness_scale(&self) -> f32 {
            if let Some(ref info) = self.aura_info {
                aura_brightness_scale(info.brightness, &info.supported_brightness)
            } else {
                self.rgb_brightness as f32 / 100.0
            }
        }

        fn rgb_preset_keys(&self) -> Vec<u32> {
            self.aura_mode_presets.keys().copied().collect()
        }

        pub fn cycle_rgb_preview(&mut self, delta: i32) {
            let keys = self.rgb_preset_keys();
            if keys.is_empty() {
                return;
            }
            let idx = match self.rgb_preview_mode_key {
                None => {
                    self.rgb_preview_mode_key = Some(keys[0]);
                    return;
                }
                Some(current) => keys.iter().position(|&k| k == current).unwrap_or(0),
            };
            let next =
                (idx as i32 + delta).rem_euclid(keys.len() as i32) as usize;
            self.rgb_preview_mode_key = Some(keys[next]);
        }
    }

    async fn refresh_aura_state(app: &mut App, conn: &Connection, dest: &str) {
        let Some(aura_path) = app.aura_device_path.clone() else {
            return;
        };
        if let Ok(info) = aura_get_all_info(conn, dest, &aura_path).await {
            app.rgb_mode = info.led_mode;
            app.rgb_brightness = info.brightness.saturating_mul(33).min(100);
            app.aura_info = Some(info);
        }
        if let Ok(effect) = aura_get_led_mode_data(conn, dest, &aura_path).await {
            app.rgb_color = effect.colour1;
            app.aura_live_effect = Some(effect);
        }
        if let Ok(presets) = aura_get_all_mode_data(conn, dest, &aura_path).await {
            app.aura_mode_presets = presets;
        }
    }

    pub fn draw<B: Backend>(f: &mut Frame, app: &mut App) {
        let size = f.area();

        // Title bar
        let title = Paragraph::new("AtZuU - ASUS Device Control TUI")
            .style(Style::default().fg(Color::Cyan).add_modifier(Modifier::BOLD))
            .alignment(Alignment::Center);
        f.render_widget(title, Rect { x: 0, y: 0, width: size.width, height: 1 });

        // Tabs
        let titles = vec!["Info", "Fan Curves", "RGB", "Controls"];
        let tabs = Tabs::new(titles.iter().map(|t| Line::from(*t)))
            .block(Block::default().borders(Borders::BOTTOM).title("Tabs"))
            .style(Style::default().fg(Color::Gray))
            .highlight_style(Style::default().fg(Color::Yellow))
            .select(match app.tab {
                Tab::Info => 0,
                Tab::FanCurves => 1,
                Tab::RGB => 2,
                Tab::Controls => 3,
            });
        f.render_widget(tabs, Rect { x: 0, y: 1, width: size.width, height: 3 });

        // Main content area
        let content_area = Rect {
            x: 0,
            y: 4,
            width: size.width,
            height: size.height - 4,
        };

        match app.tab {
            Tab::Info => draw_info_tab::<B>(f, app, content_area),
            Tab::FanCurves => draw_fan_curves_tab::<B>(f, app, content_area),
            Tab::RGB => draw_rgb_tab::<B>(f, app, content_area),
            Tab::Controls => draw_controls_tab::<B>(f, app, content_area),
        }
    }

    fn draw_info_tab<B: Backend>(f: &mut Frame, app: &App, area: Rect) {
        let chunks = Layout::default()
            .direction(Direction::Vertical)
            .constraints([
                Constraint::Length(10),
                Constraint::Length(12),
                Constraint::Length(12),
                Constraint::Length(12),
                Constraint::Min(0),
            ])
            .split(area);

        // Version Info
        let version_text = if let Some(ref info) = app.platform_info {
            vec![
                Line::from(vec![
                    Span::styled("ASUSd Version: ", Style::default().fg(Color::Cyan)),
                    Span::styled(&info.version, Style::default().fg(Color::Green)),
                ]),
            ]
        } else {
            vec![Line::from("Loading version info...")]
        };

        let version_block = Block::default().borders(Borders::ALL)
            .title("Version Information")
            .title_style(Style::default().fg(Color::Yellow));
        let version_para = Paragraph::new(version_text).block(version_block);
        f.render_widget(version_para, chunks[0]);

        // Platform Profile Info
        let profile_text = if let Some(ref info) = app.platform_info {
            let current_profile = profile_index_to_name(info.platform_profile);
            let choices: Vec<String> = info.platform_profile_choices
                .iter()
                .map(|&i| profile_index_to_name(i).to_string())
                .collect();

            vec![
                Line::from(vec![
                    Span::styled("Current Profile: ", Style::default().fg(Color::Cyan)),
                    Span::styled(current_profile, Style::default().fg(Color::Green)),
                ]),
                Line::from(""),
                Line::from(vec![
                    Span::styled("Available Profiles: ", Style::default().fg(Color::Cyan)),
                    Span::styled(choices.join(", "), Style::default().fg(Color::Gray)),
                ]),
                Line::from(""),
                Line::from(vec![
                    Span::styled("Profile on AC: ", Style::default().fg(Color::Cyan)),
                    Span::styled(profile_index_to_name(info.platform_profile_on_ac), Style::default().fg(Color::Green)),
                ]),
                Line::from(vec![
                    Span::styled("Profile on Battery: ", Style::default().fg(Color::Cyan)),
                    Span::styled(profile_index_to_name(info.platform_profile_on_battery), Style::default().fg(Color::Green)),
                ]),
            ]
        } else {
            vec![Line::from("Loading profile info...")]
        };

        let profile_block = Block::default().borders(Borders::ALL)
            .title("Platform Profiles")
            .title_style(Style::default().fg(Color::Yellow));
        let profile_para = Paragraph::new(profile_text).block(profile_block);
        f.render_widget(profile_para, chunks[1]);

        // EPP Settings
        let epp_text = if let Some(ref info) = app.platform_info {
            vec![
                Line::from(vec![
                    Span::styled("Quiet EPP: ", Style::default().fg(Color::Cyan)),
                    Span::styled(info.profile_quiet_epp.to_string(), Style::default().fg(Color::Green)),
                ]),
                Line::from(vec![
                    Span::styled("Balanced EPP: ", Style::default().fg(Color::Cyan)),
                    Span::styled(info.profile_balanced_epp.to_string(), Style::default().fg(Color::Green)),
                ]),
                Line::from(vec![
                    Span::styled("Performance EPP: ", Style::default().fg(Color::Cyan)),
                    Span::styled(info.profile_performance_epp.to_string(), Style::default().fg(Color::Green)),
                ]),
                Line::from(""),
                Line::from(vec![
                    Span::styled("Profile Linked EPP: ", Style::default().fg(Color::Cyan)),
                    Span::styled(
                        if info.platform_profile_linked_epp { "Enabled" } else { "Disabled" },
                        Style::default().fg(if info.platform_profile_linked_epp { Color::Green } else { Color::Red }),
                    ),
                ]),
            ]
        } else {
            vec![Line::from("Loading EPP settings...")]
        };

        let epp_block = Block::default().borders(Borders::ALL)
            .title("EPP Settings")
            .title_style(Style::default().fg(Color::Yellow));
        let epp_para = Paragraph::new(epp_text).block(epp_block);
        f.render_widget(epp_para, chunks[2]);

        // Battery/Charge Info
        let charge_text = if let Some(ref info) = app.platform_info {
            vec![
                Line::from(vec![
                    Span::styled("Charge Limit: ", Style::default().fg(Color::Cyan)),
                    Span::styled(format!("{}%", info.charge_control_end_threshold), Style::default().fg(Color::Green)),
                ]),
                Line::from(vec![
                    Span::styled("PPT Group: ", Style::default().fg(Color::Gray)),
                    Span::styled(
                        if info.enable_ppt_group { "Enabled" } else { "Disabled" },
                        Style::default().fg(if info.enable_ppt_group { Color::Green } else { Color::Red }),
                    ),
                ]),
                Line::from(""),
                Line::from(vec![
                    Span::styled("Auto-switch on AC: ", Style::default().fg(Color::Cyan)),
                    Span::styled(
                        if info.change_platform_profile_on_ac { "Enabled" } else { "Disabled" },
                        Style::default().fg(if info.change_platform_profile_on_ac { Color::Green } else { Color::Red }),
                    ),
                ]),
                Line::from(vec![
                    Span::styled("Auto-switch on Battery: ", Style::default().fg(Color::Cyan)),
                    Span::styled(
                        if info.change_platform_profile_on_battery { "Enabled" } else { "Disabled" },
                        Style::default().fg(if info.change_platform_profile_on_battery { Color::Green } else { Color::Red }),
                    ),
                ]),
            ]
        } else {
            vec![Line::from("Loading charge info...")]
        };

        let charge_block = Block::default().borders(Borders::ALL)
            .title("Battery & Power")
            .title_style(Style::default().fg(Color::Yellow));
        let charge_para = Paragraph::new(charge_text).block(charge_block);
        f.render_widget(charge_para, chunks[3]);

        // Aura Info (if available)
        let aura_text = if let Some(ref info) = app.aura_info {
            let current_mode = aura_mode_name(info.led_mode);

            vec![
                Line::from(vec![
                    Span::styled("Brightness: ", Style::default().fg(Color::Cyan)),
                    Span::styled(format!("{}%", info.brightness), Style::default().fg(Color::Green)),
                ]),
                Line::from(vec![
                    Span::styled("LED Mode: ", Style::default().fg(Color::Cyan)),
                    Span::styled(current_mode, Style::default().fg(Color::Green)),
                ]),
                Line::from(vec![
                    Span::styled("Device Type: ", Style::default().fg(Color::Cyan)),
                    Span::styled(format!("{}", info.device_type), Style::default().fg(Color::Green)),
                ]),
                Line::from(""),
                Line::from("Supported Basic Modes: "),
                Line::from(info.supported_basic_modes.iter()
                    .map(|m| aura_mode_name(*m).to_string())
                    .collect::<Vec<String>>().join(", ")),
                Line::from(""),
                Line::from("Supported Brightness Levels: "),
                Line::from(info.supported_brightness.iter()
                    .map(|b| format!("{}%", b))
                    .collect::<Vec<String>>().join(", ")),
            ]
        } else {
            vec![Line::from("Loading Aura info...")]
        };

        let aura_block = Block::default().borders(Borders::ALL)
            .title("Aura RGB Lighting")
            .title_style(Style::default().fg(Color::Yellow));
        let aura_para = Paragraph::new(aura_text).block(aura_block);
        f.render_widget(aura_para, chunks[4]);
    }

    fn fan_series_color(index: usize) -> Color {
        match index {
            0 => Color::Green,
            1 => Color::Cyan,
            2 => Color::Magenta,
            _ => Color::Yellow,
        }
    }

    async fn reload_fan_profile(app: &mut App, conn: &Connection, dest: &str) {
        if let Some(profile_index) = app.fan_curve_data.as_ref().map(|c| c.profile_index) {
            match fancurves_get_profile(conn, dest, profile_index).await {
                Ok(data) => app.fan_curve_data = Some(data),
                Err(e) => app.fan_status = Some(format!("Reload failed: {}", e)),
            }
        }
    }

    async fn push_selected_fan(app: &mut App, conn: &Connection, dest: &str) {
        let Some(curve) = app.fan_curve_data.clone() else {
            return;
        };
        let Some(fan) = curve.fans.get(app.selected_fan).cloned() else {
            return;
        };
        match fancurves_push_fan(conn, dest, curve.profile_index, &fan).await {
            Ok(()) => app.fan_status = Some(format!("Applied {} @ {}", fan.name, profile_index_to_name(curve.profile_index))),
            Err(e) => app.fan_status = Some(format!("DBus error: {}", e)),
        }
    }

    fn draw_fan_curves_tab<B: Backend>(f: &mut Frame, app: &App, area: Rect) {
        let chunks = Layout::default()
            .direction(Direction::Vertical)
            .constraints([
                Constraint::Length(2),
                Constraint::Min(10),
                Constraint::Length(5),
            ])
            .split(area);

        let profile_name = app
            .fan_curve_data
            .as_ref()
            .map(|c| profile_index_to_name(c.profile_index))
            .unwrap_or("?");
        let fan_name = app
            .fan_curve_data
            .as_ref()
            .and_then(|c| c.fans.get(app.selected_fan))
            .map(|f| f.name.as_str())
            .unwrap_or("?");
        let status = app.fan_status.as_deref().unwrap_or("Changes apply instantly via D-Bus");
        let instructions = Paragraph::new(format!(
            "Profile [{profile_name}] | Fan [1-3] | [←/→] point | [↑/↓] duty±{FAN_DUTY_STEP}% | [+/-] temp±{FAN_TEMP_STEP}°C | [[/]] profile | [R] reset\n{status}"
        ))
        .style(Style::default().fg(Color::Gray))
        .alignment(Alignment::Center);
        f.render_widget(instructions, chunks[0]);

        if let Some(ref curve) = app.fan_curve_data {
            let (temp_min, temp_max) = curve
                .fans
                .iter()
                .flat_map(|fan| fan.points.iter().map(|p| p.temp as f64))
                .fold((30.0_f64, 100.0_f64), |(mn, mx), t| (mn.min(t), mx.max(t)));
            let temp_min = temp_min.floor().max(0.0_f64);
            let temp_max = temp_max.ceil().max(temp_min + 10.0_f64);

            let legend: String = curve
                .fans
                .iter()
                .enumerate()
                .map(|(i, fan)| format!("{}:{}", fan.name, i + 1))
                .collect::<Vec<_>>()
                .join(" | ");

            let canvas = Canvas::default()
                .block(
                    Block::default()
                        .borders(Borders::ALL)
                        .title(format!(
                            "Fan speed (%) vs temperature (°C) — {legend} — editing {fan_name} point {}",
                            app.selected_point + 1
                        ))
                        .title_style(Style::default().fg(Color::Yellow)),
                )
                .x_bounds([temp_min, temp_max])
                .y_bounds([0.0, 100.0])
                .paint(|ctx| {
                    ctx.draw(&CanvasLine {
                        x1: temp_min,
                        y1: 0.0,
                        x2: temp_max,
                        y2: 0.0,
                        color: Color::DarkGray,
                    });
                    ctx.draw(&CanvasLine {
                        x1: temp_min,
                        y1: 100.0,
                        x2: temp_max,
                        y2: 100.0,
                        color: Color::DarkGray,
                    });

                    for (fan_idx, fan) in curve.fans.iter().enumerate() {
                        let color = fan_series_color(fan_idx);
                        let mut pts: Vec<_> = fan.points.iter().collect();
                        pts.sort_by_key(|p| p.temp);
                        for pair in pts.windows(2) {
                            ctx.draw(&CanvasLine {
                                x1: pair[0].temp as f64,
                                y1: pair[0].duty as f64,
                                x2: pair[1].temp as f64,
                                y2: pair[1].duty as f64,
                                color,
                            });
                        }
                        for (pi, p) in fan.points.iter().enumerate() {
                            let radius = if fan_idx == app.selected_fan && pi == app.selected_point {
                                1.2
                            } else {
                                0.6
                            };
                            let point_color = if fan_idx == app.selected_fan && pi == app.selected_point {
                                Color::Yellow
                            } else {
                                color
                            };
                            ctx.draw(&Circle {
                                x: p.temp as f64,
                                y: p.duty as f64,
                                radius,
                                color: point_color,
                            });
                        }
                    }
                });

            f.render_widget(canvas, chunks[1]);

            let header = format!(
                "Pt  Temp°C  {}",
                curve
                    .fans
                    .iter()
                    .map(|f| format!("{:>4}", f.name))
                    .collect::<Vec<_>>()
                    .join("  ")
            );
            let mut table_lines = vec![Line::from(Span::styled(header, Style::default().fg(Color::Cyan)))];
            for pt in 0..FAN_CURVE_POINTS {
                let mut spans = vec![Span::raw(format!("{:>2}  {:>5}  ", pt + 1, 
                    curve.fans.first().and_then(|f| f.points.get(pt)).map(|p| p.temp.to_string()).unwrap_or_else(|| "-".into())
                ))];
                for (fi, fan) in curve.fans.iter().enumerate() {
                    let duty = fan.points.get(pt).map(|p| p.duty).unwrap_or(0);
                    let style = if fi == app.selected_fan && pt == app.selected_point {
                        Style::default().fg(Color::Yellow).add_modifier(Modifier::BOLD)
                    } else {
                        Style::default().fg(fan_series_color(fi))
                    };
                    spans.push(Span::styled(format!("{:>4}% ", duty), style));
                }
                table_lines.push(Line::from(spans));
            }
            table_lines.push(Line::from(Span::styled(
                "Y-axis: fan duty % (0–100)   X-axis: temperature °C",
                Style::default().fg(Color::DarkGray),
            )));
            let table = Paragraph::new(table_lines).block(
                Block::default()
                    .borders(Borders::ALL)
                    .title("Curve points (8 slots per fan)"),
            );
            f.render_widget(table, chunks[2]);
        } else {
            let no_data = Paragraph::new("No fan curve data available")
                .style(Style::default().fg(Color::Gray))
                .alignment(Alignment::Center);
            f.render_widget(no_data, chunks[1]);
        }
    }

    fn draw_rgb_tab<B: Backend>(f: &mut Frame, app: &mut App, area: Rect) {
        let chunks = Layout::default()
            .direction(Direction::Vertical)
            .constraints([
                Constraint::Length(2),
                Constraint::Min(8),
                Constraint::Length(3),
            ])
            .split(area);

        let instructions = Paragraph::new(
            "[/] preview mode presets  l live  m apply mode  c color  ↑↓ brightness  Enter apply preset",
        )
        .style(Style::default().fg(Color::Gray))
        .alignment(Alignment::Center);
        f.render_widget(instructions, chunks[0]);

        let main = Layout::default()
            .direction(Direction::Horizontal)
            .constraints([Constraint::Percentage(72), Constraint::Percentage(28)])
            .split(chunks[1]);

        let effect = app.rgb_display_effect();
        let brightness = app.rgb_brightness_scale();
        let live_label = if app.rgb_preview_mode_key.is_some() {
            "preview"
        } else {
            "live"
        };
        let kb_block = Block::default()
            .borders(Borders::ALL)
            .title(format!(
                "Keyboard ({}) — {}",
                live_label,
                effect_summary(&effect)
            ))
            .title_style(Style::default().fg(Color::Yellow));
        let kb_inner = kb_block.inner(main[0]);
        f.render_widget(kb_block, main[0]);
        draw_keyboard(f, kb_inner, &effect, app.rgb_tick, brightness);

        let mut preset_lines = vec![Line::from(Span::styled(
            "Mode presets (asusd)",
            Style::default().fg(Color::Cyan).add_modifier(Modifier::BOLD),
        ))];
        if app.aura_mode_presets.is_empty() {
            preset_lines.push(Line::from(Span::styled(
                "No preset data — showing simulated colors",
                Style::default().fg(Color::Gray),
            )));
        } else {
            for (key, preset) in &app.aura_mode_presets {
                let active_device = app
                    .aura_info
                    .as_ref()
                    .map(|i| i.led_mode)
                    .unwrap_or(app.rgb_mode);
                let is_live = app.rgb_preview_mode_key.is_none() && *key == active_device;
                let is_preview = app.rgb_preview_mode_key == Some(*key);
                let marker = if is_preview {
                    "▶"
                } else if is_live {
                    "●"
                } else {
                    " "
                };
                let style = if is_preview || is_live {
                    Style::default().fg(Color::Yellow)
                } else {
                    Style::default().fg(Color::Gray)
                };
                preset_lines.push(Line::from(Span::styled(
                    format!(
                        "{} {:>2} {}",
                        marker,
                        key,
                        effect_summary(preset)
                    ),
                    style,
                )));
            }
        }

        let side_block = Block::default().borders(Borders::ALL).title("Profiles");
        let side = Paragraph::new(preset_lines).block(side_block);
        f.render_widget(side, main[1]);

        let status = Paragraph::new(vec![
            Line::from(format!(
                "Tick: {}  Brightness: {:.0}%  Active mode: {}",
                app.rgb_tick,
                brightness * 100.0,
                aura_mode_name(app.rgb_mode)
            )),
            Line::from(Span::styled(
                "Animated modes update every frame; device state refreshes ~6×/sec on this tab.",
                Style::default().fg(Color::DarkGray),
            )),
        ])
        .block(Block::default().borders(Borders::ALL).title("Status"));
        f.render_widget(status, chunks[2]);
    }

    fn draw_controls_tab<B: Backend>(f: &mut Frame, app: &mut App, area: Rect) {
        let chunks = Layout::default()
            .direction(Direction::Vertical)
            .constraints([
                Constraint::Length(3),
                Constraint::Min(0),
            ])
            .split(area);

        // Instructions
        let instructions = Paragraph::new("Use ←/→ to switch panes, ↑/↓ to navigate within pane")
            .style(Style::default().fg(Color::Gray))
            .alignment(Alignment::Center);
        f.render_widget(instructions, chunks[0]);

        // Control panes (2x2 grid)
        let pane_chunks = Layout::default()
            .direction(Direction::Vertical)
            .constraints([Constraint::Percentage(50), Constraint::Percentage(50)])
            .split(chunks[1]);

        let top_panes = Layout::default()
            .direction(Direction::Horizontal)
            .constraints([Constraint::Percentage(50), Constraint::Percentage(50)])
            .split(pane_chunks[0]);

        let bottom_panes = Layout::default()
            .direction(Direction::Horizontal)
            .constraints([Constraint::Percentage(50), Constraint::Percentage(50)])
            .split(pane_chunks[1]);

        // Pane 0: Profile Controls
        let profile_style = if app.selected_control_pane == 0 {
            Style::default().fg(Color::Yellow).add_modifier(Modifier::BOLD)
        } else {
            Style::default().fg(Color::Cyan)
        };

        let profile_text = if let Some(ref info) = app.platform_info {
            vec![
                Line::from(vec![
                    Span::styled("[0] Profile Controls", profile_style),
                ]),
                Line::from(""),
                Line::from(vec![
                    Span::styled("Current: ", Style::default().fg(Color::Gray)),
                    Span::styled(profile_index_to_name(info.platform_profile), Style::default().fg(Color::Green)),
                ]),
                Line::from(""),
                Line::from("Press 'n' for next profile"),
                Line::from("Press 'p' for previous profile"),
            ]
        } else {
            vec![Line::from("[0] Profile Controls"), Line::from("Loading...")]
        };

        let profile_block = Block::default().borders(Borders::ALL)
            .title("Profile Selection")
            .title_style(if app.selected_control_pane == 0 {
                Style::default().fg(Color::Yellow)
            } else {
                Style::default().fg(Color::Gray)
            });
        let profile_para = Paragraph::new(profile_text).block(profile_block);
        f.render_widget(profile_para, top_panes[0]);

        // Pane 1: Charge Controls
        let charge_style = if app.selected_control_pane == 1 {
            Style::default().fg(Color::Yellow).add_modifier(Modifier::BOLD)
        } else {
            Style::default().fg(Color::Cyan)
        };

        let charge_text = if let Some(ref info) = app.platform_info {
            vec![
                Line::from(vec![
                    Span::styled("[1] Charge Controls", charge_style),
                ]),
                Line::from(""),
                Line::from(vec![
                    Span::styled("Limit: ", Style::default().fg(Color::Gray)),
                    Span::styled(format!("{}%", info.charge_control_end_threshold), Style::default().fg(Color::Green)),
                ]),
                Line::from(""),
                Line::from("Press '+' to increase limit"),
                Line::from("Press '-' to decrease limit"),
                Line::from("Press 'f' for full charge"),
            ]
        } else {
            vec![Line::from("[1] Charge Controls"), Line::from("Loading...")]
        };

        let charge_block = Block::default().borders(Borders::ALL)
            .title("Battery Charge")
            .title_style(if app.selected_control_pane == 1 {
                Style::default().fg(Color::Yellow)
            } else {
                Style::default().fg(Color::Gray)
            });
        let charge_para = Paragraph::new(charge_text).block(charge_block);
        f.render_widget(charge_para, top_panes[1]);

        // Pane 2: Power Controls
        let power_style = if app.selected_control_pane == 2 {
            Style::default().fg(Color::Yellow).add_modifier(Modifier::BOLD)
        } else {
            Style::default().fg(Color::Cyan)
        };

        let power_text = if let Some(ref info) = app.platform_info {
            vec![
                Line::from(vec![
                    Span::styled("[2] Power Controls", power_style),
                ]),
                Line::from(""),
                Line::from(vec![
                    Span::styled("PPT Group: ", Style::default().fg(Color::Gray)),
                    Span::styled(
                        if info.enable_ppt_group { "ON" } else { "OFF" },
                        Style::default().fg(if info.enable_ppt_group { Color::Green } else { Color::Red }),
                    ),
                ]),
                Line::from(""),
                Line::from("Press 'g' to toggle PPT"),
                Line::from("Press 'o' for one-shot full charge"),
            ]
        } else {
            vec![Line::from("[2] Power Controls"), Line::from("Loading...")]
        };

        let power_block = Block::default().borders(Borders::ALL)
            .title("Power Settings")
            .title_style(if app.selected_control_pane == 2 {
                Style::default().fg(Color::Yellow)
            } else {
                Style::default().fg(Color::Gray)
            });
        let power_para = Paragraph::new(power_text).block(power_block);
        f.render_widget(power_para, bottom_panes[0]);

        // Pane 3: Auto-switch Controls
        let auto_style = if app.selected_control_pane == 3 {
            Style::default().fg(Color::Yellow).add_modifier(Modifier::BOLD)
        } else {
            Style::default().fg(Color::Cyan)
        };

        let auto_text = if let Some(ref info) = app.platform_info {
            vec![
                Line::from(vec![
                    Span::styled("[3] Auto-switch Controls", auto_style),
                ]),
                Line::from(""),
                Line::from(vec![
                    Span::styled("On AC: ", Style::default().fg(Color::Gray)),
                    Span::styled(
                        if info.change_platform_profile_on_ac { "ON" } else { "OFF" },
                        Style::default().fg(if info.change_platform_profile_on_ac { Color::Green } else { Color::Red }),
                    ),
                ]),
                Line::from(vec![
                    Span::styled("On Battery: ", Style::default().fg(Color::Gray)),
                    Span::styled(
                        if info.change_platform_profile_on_battery { "ON" } else { "OFF" },
                        Style::default().fg(if info.change_platform_profile_on_battery { Color::Green } else { Color::Red }),
                    ),
                ]),
                Line::from(""),
                Line::from("Press 'a' to toggle AC switch"),
                Line::from("Press 'b' to toggle battery switch"),
            ]
        } else {
            vec![Line::from("[3] Auto-switch Controls"), Line::from("Loading...")]
        };

        let auto_block = Block::default().borders(Borders::ALL)
            .title("Profile Auto-switch")
            .title_style(if app.selected_control_pane == 3 {
                Style::default().fg(Color::Yellow)
            } else {
                Style::default().fg(Color::Gray)
            });
        let auto_para = Paragraph::new(auto_text).block(auto_block);
        f.render_widget(auto_para, bottom_panes[1]);
    }

    pub async fn handle_events(app: &mut App, conn: &Connection, dest: &str) -> Result<(), Box<dyn std::error::Error>> {
        let poll_ms = if app.tab == Tab::RGB { 16 } else { 100 };
        if event::poll(Duration::from_millis(poll_ms))? {
            if let Event::Key(key) = event::read()? {
                match key.code {
                    // General tab controls - Tab/Shift+Tab always navigate tabs
                    KeyCode::Tab => {
                        app.next_tab();
                    }
                    KeyCode::BackTab => {
                        app.previous_tab();
                    }
                    // Controls tab specific navigation (use 1/2/3/4 for panes)
                    KeyCode::Char('1') if app.tab == Tab::Controls => {
                        app.selected_control_pane = 0;
                    }
                    KeyCode::Char('2') if app.tab == Tab::Controls => {
                        app.selected_control_pane = 1;
                    }
                    KeyCode::Char('3') if app.tab == Tab::Controls => {
                        app.selected_control_pane = 2;
                    }
                    KeyCode::Char('4') if app.tab == Tab::Controls => {
                        app.selected_control_pane = 3;
                    }
                    KeyCode::Left | KeyCode::Right if app.tab == Tab::Controls => {
                        // Cycle through control panes with arrow keys
                        app.selected_control_pane = (app.selected_control_pane + 1) % 4;
                    }
                    KeyCode::Char('q') => app.should_quit = true,
                    // RGB tab specific controls
                    KeyCode::Up if app.tab == Tab::RGB => {
                        if let Some(ref aura_path) = app.aura_device_path.clone() {
                            let levels: Vec<u32> = app
                                .aura_info
                                .as_ref()
                                .map(|i| i.supported_brightness.clone())
                                .unwrap_or_else(|| vec![0, 1, 2, 3]);
                            let current = app.aura_info.as_ref().map(|i| i.brightness).unwrap_or(2);
                            let next = levels.iter().copied().filter(|&l| l > current).min().unwrap_or(*levels.last().unwrap_or(&3));
                            let _ = aura_set_brightness(conn, dest, &aura_path, next).await;
                            refresh_aura_state(app, conn, dest).await;
                        } else {
                            app.rgb_brightness = (app.rgb_brightness + 10).min(100);
                        }
                    }
                    KeyCode::Down if app.tab == Tab::RGB => {
                        if let Some(ref aura_path) = app.aura_device_path.clone() {
                            let levels: Vec<u32> = app
                                .aura_info
                                .as_ref()
                                .map(|i| i.supported_brightness.clone())
                                .unwrap_or_else(|| vec![0, 1, 2, 3]);
                            let current = app.aura_info.as_ref().map(|i| i.brightness).unwrap_or(2);
                            let next = levels.iter().copied().filter(|&l| l < current).max().unwrap_or(*levels.first().unwrap_or(&0));
                            let _ = aura_set_brightness(conn, dest, &aura_path, next).await;
                            refresh_aura_state(app, conn, dest).await;
                        } else {
                            app.rgb_brightness = (app.rgb_brightness - 10).max(10);
                        }
                    }
                    KeyCode::Char('[') if app.tab == Tab::RGB => {
                        app.cycle_rgb_preview(-1);
                    }
                    KeyCode::Char(']') if app.tab == Tab::RGB => {
                        app.cycle_rgb_preview(1);
                    }
                    KeyCode::Char('l') if app.tab == Tab::RGB => {
                        app.rgb_preview_mode_key = None;
                    }
                    KeyCode::Enter if app.tab == Tab::RGB => {
                        if let (Some(key), Some(ref aura_path)) =
                            (app.rgb_preview_mode_key, app.aura_device_path.clone())
                        {
                            if let Some(preset) = app.aura_mode_presets.get(&key) {
                                let _ = aura_set_led_mode_data(conn, dest, aura_path, key, preset.zone, preset.colour1, preset.colour2, &preset.speed, &preset.direction).await;
                            }
                            app.rgb_preview_mode_key = None;
                            refresh_aura_state(app, conn, dest).await;
                        }
                    }
                    KeyCode::Char('c') if app.tab == Tab::RGB => {
                        let colors = vec![
                            (255, 0, 0), (0, 255, 0), (0, 0, 255),
                            (255, 255, 0), (255, 0, 255), (0, 255, 255),
                            (255, 255, 255), (255, 128, 0), (128, 0, 255),
                        ];
                        let next_idx = colors
                            .iter()
                            .position(|&c| c == app.rgb_color)
                            .map(|i| (i + 1) % colors.len())
                            .unwrap_or(0);
                        let new_color = colors[next_idx];
                        app.rgb_color = new_color;
                        app.rgb_preview_mode_key = None;
                        if let Some(ref aura_path) = app.aura_device_path.clone() {
                            let current_mode = app.aura_info.as_ref().map(|i| i.led_mode).unwrap_or(app.rgb_mode);
                            let current_zone = app.aura_live_effect.as_ref().map(|e| e.zone).unwrap_or(0);
                            let current_speed = app.aura_live_effect.as_ref().map(|e| e.speed.as_str()).unwrap_or("Med");
                            let current_direction = app.aura_live_effect.as_ref().map(|e| e.direction.as_str()).unwrap_or("Right");
                            let _ = aura_set_led_mode_data(conn, dest, aura_path, current_mode, current_zone, new_color, (0, 0, 0), current_speed, current_direction).await;
                            refresh_aura_state(app, conn, dest).await;
                        }
                    }
                    KeyCode::Char('m') if app.tab == Tab::RGB => {
                        let modes: Vec<u32> = app
                            .aura_info
                            .as_ref()
                            .map(|i| i.supported_basic_modes.clone())
                            .unwrap_or_else(|| (0..5).collect());
                        if !modes.is_empty() {
                            let pos = modes.iter().position(|&m| m == app.rgb_mode).unwrap_or(0);
                            let new_mode = modes[(pos + 1) % modes.len()];
                            app.rgb_mode = new_mode;
                            if let Some(ref aura_path) = app.aura_device_path.clone() {
                                let current_zone = app.aura_live_effect.as_ref().map(|e| e.zone).unwrap_or(0);
                                let current_speed = app.aura_live_effect.as_ref().map(|e| e.speed.as_str()).unwrap_or("Med");
                                let current_direction = app.aura_live_effect.as_ref().map(|e| e.direction.as_str()).unwrap_or("Right");
                                let _ = aura_set_led_mode_data(conn, dest, aura_path, new_mode, current_zone, app.rgb_color, (0, 0, 0), current_speed, current_direction).await;
                                refresh_aura_state(app, conn, dest).await;
                            }
                        }
                    }
                    // Fan curve controls
                    KeyCode::Char('1') if app.tab == Tab::FanCurves => {
                        app.selected_fan = 0;
                        app.selected_point = 0;
                    }
                    KeyCode::Char('2') if app.tab == Tab::FanCurves => {
                        app.selected_fan = 1;
                        app.selected_point = 0;
                    }
                    KeyCode::Char('3') if app.tab == Tab::FanCurves => {
                        if app.fan_curve_data.as_ref().is_some_and(|c| c.fans.len() > 2) {
                            app.selected_fan = 2;
                            app.selected_point = 0;
                        }
                    }
                    KeyCode::Char('[') if app.tab == Tab::FanCurves => {
                        if let Some(ref mut curve) = app.fan_curve_data {
                            curve.profile_index = curve.profile_index.saturating_sub(1);
                            reload_fan_profile(app, conn, dest).await;
                        }
                    }
                    KeyCode::Char(']') if app.tab == Tab::FanCurves => {
                        if let Some(ref mut curve) = app.fan_curve_data {
                            curve.profile_index = (curve.profile_index + 1).min(3);
                            reload_fan_profile(app, conn, dest).await;
                        }
                    }
                    KeyCode::Left if app.tab == Tab::FanCurves => {
                        app.selected_point = app.selected_point.saturating_sub(1);
                    }
                    KeyCode::Right if app.tab == Tab::FanCurves => {
                        if app.selected_point + 1 < FAN_CURVE_POINTS {
                            app.selected_point += 1;
                        }
                    }
                    KeyCode::Up if app.tab == Tab::FanCurves => {
                        if let Some(ref mut curve) = app.fan_curve_data {
                            if let Some(fan) = curve.fans.get_mut(app.selected_fan) {
                                if let Some(point) = fan.points.get_mut(app.selected_point) {
                                    point.duty = (point.duty + FAN_DUTY_STEP).min(100);
                                    push_selected_fan(app, conn, dest).await;
                                }
                            }
                        }
                    }
                    KeyCode::Down if app.tab == Tab::FanCurves => {
                        if let Some(ref mut curve) = app.fan_curve_data {
                            if let Some(fan) = curve.fans.get_mut(app.selected_fan) {
                                if let Some(point) = fan.points.get_mut(app.selected_point) {
                                    point.duty = (point.duty - FAN_DUTY_STEP).max(0);
                                    push_selected_fan(app, conn, dest).await;
                                }
                            }
                        }
                    }
                    KeyCode::Char('+') | KeyCode::Char('=') if app.tab == Tab::FanCurves => {
                        if let Some(ref mut curve) = app.fan_curve_data {
                            if let Some(fan) = curve.fans.get_mut(app.selected_fan) {
                                if let Some(point) = fan.points.get_mut(app.selected_point) {
                                    point.temp = (point.temp + FAN_TEMP_STEP).min(120);
                                    push_selected_fan(app, conn, dest).await;
                                }
                            }
                        }
                    }
                    KeyCode::Char('-') | KeyCode::Char('_') if app.tab == Tab::FanCurves => {
                        if let Some(ref mut curve) = app.fan_curve_data {
                            if let Some(fan) = curve.fans.get_mut(app.selected_fan) {
                                if let Some(point) = fan.points.get_mut(app.selected_point) {
                                    point.temp = (point.temp - FAN_TEMP_STEP).max(0);
                                    push_selected_fan(app, conn, dest).await;
                                }
                            }
                        }
                    }
                    KeyCode::Char('r') if app.tab == Tab::FanCurves => {
                        if let Some(profile_index) = app.fan_curve_data.as_ref().map(|c| c.profile_index) {
                            match fancurves_set_to_defaults(conn, dest, profile_index).await {
                                Ok(()) => {
                                    app.fan_status = Some("Reset profile curves to defaults".into());
                                    reload_fan_profile(app, conn, dest).await;
                                }
                                Err(e) => app.fan_status = Some(format!("Reset failed: {}", e)),
                            }
                        }
                    }
                    KeyCode::Char('n') if app.tab == Tab::Controls && app.selected_control_pane == 0 => {
                        if let Some(ref info) = app.platform_info {
                            let current = info.platform_profile;
                            let choices = &info.platform_profile_choices;
                            if let Some(&next) = choices.iter().find(|&&p| p > current) {
                                if asus_set_platform_profile(conn, dest, next).await.is_ok() {
                                    if let Ok(refreshed_info) = asus_get_all_info(conn, dest).await {
                                        app.platform_info = Some(refreshed_info.clone());
                                    } else if let Some(ref mut pi) = app.platform_info {
                                        pi.platform_profile = next;
                                    }
                                    if let Some(ref mut curve) = app.fan_curve_data {
                                        curve.profile_index = next;
                                        reload_fan_profile(app, conn, dest).await;
                                    }
                                }
                            }
                        }
                    }
                    KeyCode::Char('p') if app.tab == Tab::Controls && app.selected_control_pane == 0 => {
                        if let Some(ref info) = app.platform_info {
                            let current = info.platform_profile;
                            let choices = &info.platform_profile_choices;
                            if let Some(&prev) = choices.iter().rev().find(|&&p| p < current) {
                                if asus_set_platform_profile(conn, dest, prev).await.is_ok() {
                                    if let Ok(refreshed_info) = asus_get_all_info(conn, dest).await {
                                        app.platform_info = Some(refreshed_info.clone());
                                    } else if let Some(ref mut pi) = app.platform_info {
                                        pi.platform_profile = prev;
                                    }
                                    if let Some(ref mut curve) = app.fan_curve_data {
                                        curve.profile_index = prev;
                                        reload_fan_profile(app, conn, dest).await;
                                    }
                                }
                            }
                        }
                    }
                    KeyCode::Char('+') if app.tab == Tab::Controls => {
                        app.selected_control_pane = 1;
                        if let Some(ref mut info) = app.platform_info {
                            if info.charge_control_end_threshold < 100 {
                                info.charge_control_end_threshold = (info.charge_control_end_threshold + 5).min(100);
                                let _ = asus_set_charge_control_end_threshold(conn, dest, info.charge_control_end_threshold).await;
                                // Refresh platform info to reflect the change
                                if let Ok(refreshed_info) = asus_get_all_info(conn, dest).await {
                                    app.platform_info = Some(refreshed_info);
                                }
                            }
                        }
                    }
                    KeyCode::Char('-') if app.tab == Tab::Controls => {
                        // Decrease charge limit - auto-select pane 1 if not selected
                        app.selected_control_pane = 1;
                        if let Some(ref mut info) = app.platform_info {
                            if info.charge_control_end_threshold > 50 {
                                info.charge_control_end_threshold = (info.charge_control_end_threshold - 5).max(50);
                                let _ = asus_set_charge_control_end_threshold(conn, dest, info.charge_control_end_threshold).await;
                                // Refresh platform info to reflect the change
                                if let Ok(refreshed_info) = asus_get_all_info(conn, dest).await {
                                    app.platform_info = Some(refreshed_info);
                                }
                            }
                        }
                    }
                    KeyCode::Char('f') if app.tab == Tab::Controls => {
                        // Full charge (100%) - auto-select pane 1 if not selected
                        app.selected_control_pane = 1;
                        if let Some(ref mut info) = app.platform_info {
                            info.charge_control_end_threshold = 100;
                            let _ = asus_set_charge_control_end_threshold(conn, dest, 100).await;
                            // Refresh platform info to reflect the change
                            if let Ok(refreshed_info) = asus_get_all_info(conn, dest).await {
                                app.platform_info = Some(refreshed_info);
                            }
                        }
                    }
                    KeyCode::Char('g') if app.tab == Tab::Controls => {
                        // Toggle PPT - auto-select pane 2 if not selected
                        app.selected_control_pane = 2;
                        if let Some(ref mut info) = app.platform_info {
                            info.enable_ppt_group = !info.enable_ppt_group;
                            let _ = asus_set_enable_ppt_group(conn, dest, info.enable_ppt_group).await;
                            // Refresh platform info to reflect the change
                            if let Ok(refreshed_info) = asus_get_all_info(conn, dest).await {
                                app.platform_info = Some(refreshed_info);
                            }
                        }
                    }
                    KeyCode::Char('o') if app.tab == Tab::Controls && app.selected_control_pane == 2 => {
                        // One-shot full charge
                        let _ = asus_one_shot_charge(conn, dest).await;
                    }
                    KeyCode::Char('a') if app.tab == Tab::Controls => {
                        // Toggle AC switch - auto-select pane 3 if not selected
                        app.selected_control_pane = 3;
                        if let Some(ref mut info) = app.platform_info {
                            info.change_platform_profile_on_ac = !info.change_platform_profile_on_ac;
                            let _ = asus_set_change_platform_profile_on_ac(conn, dest, info.change_platform_profile_on_ac).await;
                            // Refresh platform info to reflect the change
                            if let Ok(refreshed_info) = asus_get_all_info(conn, dest).await {
                                app.platform_info = Some(refreshed_info);
                            }
                        }
                    }
                    KeyCode::Char('b') if app.tab == Tab::Controls => {
                        // Toggle battery switch - auto-select pane 3 if not selected
                        app.selected_control_pane = 3;
                        if let Some(ref mut info) = app.platform_info {
                            info.change_platform_profile_on_battery = !info.change_platform_profile_on_battery;
                            let _ = asus_set_change_platform_profile_on_battery(conn, dest, info.change_platform_profile_on_battery).await;
                            // Refresh platform info to reflect the change
                            if let Ok(refreshed_info) = asus_get_all_info(conn, dest).await {
                                app.platform_info = Some(refreshed_info);
                            }
                        }
                    }
                    _ => {}
                }
            }
        }
        Ok(())
    }
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 37,576 bytes; 1,472 lines; SHA-256 `694934164e2b41ff6e110d31de45f70df871c5757dffbac80a33ccc60acf3836`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "AtZuU"
version = "0.1.0"
dependencies = [
 "atty",
 "crossterm 0.29.0",
 "quick-xml",
 "ratatui",
 "serde",
 "tokio",
 "zbus",
]

[[package]]
name = "allocator-api2"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "683d7910e743518b0e34f1186f92494becacb047c7b6bf616c96772180fef923"

[[package]]
name = "async-broadcast"
version = "0.7.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "435a87a52755b8f27fcf321ac4f04b2802e337c8c4872923137471ec39c37532"
dependencies = [
 "event-listener",
 "event-listener-strategy",
 "futures-core",
 "pin-project-lite",
]

[[package]]
name = "async-channel"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "924ed96dd52d1b75e9c1a3e6275715fd320f5f9439fb5a4a11fa51f4221158d2"
dependencies = [
 "concurrent-queue",
 "event-listener-strategy",
 "futures-core",
 "pin-project-lite",
]

[[package]]
name = "async-executor"
version = "1.14.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c96bf972d85afc50bf5ab8fe2d54d1586b4e0b46c97c50a0c9e71e2f7bcd812a"
dependencies = [
 "async-task",
 "concurrent-queue",
 "fastrand",
 "futures-lite",
 "pin-project-lite",
 "slab",
]

[[package]]
name = "async-io"
version = "2.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "456b8a8feb6f42d237746d4b3e9a178494627745c3c56c6ea55d92ba50d026fc"
dependencies = [
 "autocfg",
 "cfg-if",
 "concurrent-queue",
 "futures-io",
 "futures-lite",
 "parking",
 "polling",
 "rustix 1.1.4",
 "slab",
 "windows-sys 0.61.2",
]

[[package]]
name = "async-lock"
version = "3.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "290f7f2596bd5b78a9fec8088ccd89180d7f9f55b94b0576823bbbdc72ee8311"
dependencies = [
 "event-listener",
 "event-listener-strategy",
 "pin-project-lite",
]

[[package]]
name = "async-process"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fc50921ec0055cdd8a16de48773bfeec5c972598674347252c0399676be7da75"
dependencies = [
 "async-channel",
 "async-io",
 "async-lock",
 "async-signal",
 "async-task",
 "blocking",
 "cfg-if",
 "event-listener",
 "futures-lite",
 "rustix 1.1.4",
]

[[package]]
name = "async-recursion"
version = "1.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3b43422f69d8ff38f95f1b2bb76517c91589a924d1559a0e935d7c8ce0274c11"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "async-signal"
version = "0.2.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "52b5aaafa020cf5053a01f2a60e8ff5dccf550f0f77ec54a4e47285ac2bab485"
dependencies = [
 "async-io",
 "async-lock",
 "atomic-waker",
 "cfg-if",
 "futures-core",
 "futures-io",
 "rustix 1.1.4",
 "signal-hook-registry",
 "slab",
 "windows-sys 0.61.2",
]

[[package]]
name = "async-task"
version = "4.7.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8b75356056920673b02621b35afd0f7dda9306d03c79a30f5c56c44cf256e3de"

[[package]]
name = "async-trait"
version = "0.1.92"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "82f6aeea286b8eb4dd3431a1be1b59d290ace00f5bfd8e2a159bc2a05e2c1667"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.5",
]

[[package]]
name = "atomic-waker"
version = "1.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1505bd5d3d116872e7271a6d4e16d81d0c8570876c8de68093a09ac269d8aac0"

[[package]]
name = "atty"
version = "0.2.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d9b39be18770d11421cdb1b9947a45dd3f37e93092cbf377614828a319d5fee8"
dependencies = [
 "hermit-abi 0.1.19",
 "libc",
 "winapi",
]

[[package]]
name = "autocfg"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"

[[package]]
name = "bitflags"
version = "2.13.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b588b76d00fde79687d7646a9b5bdf3cc0f655e0bbd080335a95d7e96f3587da"

[[package]]
name = "blocking"
version = "1.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a70e4329df6cb94385eed412ec92375c3cdd8a6e502493d1229b6414e4036dfa"
dependencies = [
 "async-channel",
 "async-task",
 "futures-io",
 "futures-lite",
 "piper",
]

[[package]]
name = "bumpalo"
version = "3.20.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72f5acc6cb2ba439de613abc23857ec3d78374d8ed5ac84e9d11336e87da8649"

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
name = "concurrent-queue"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4ca0197aee26d1ae37445ee532fefce43251d24cc7c166799f4d46817f1d3973"
dependencies = [
 "crossbeam-utils",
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
version = "1.18.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "252afb9ae5eaa683babdc6a068b3f5726eb19e05070c731f9b2a23a7c3e8ed34"

[[package]]
name = "endi"
version = "1.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "66b7e2430c6dff6a955451e2cfc438f09cea1965a9d6f87f7e3b90decc014099"

[[package]]
name = "enumflags2"
version = "0.7.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1027f7680c853e056ebcec683615fb6fbbc07dbaa13b4d5d9442b146ded4ecef"
dependencies = [
 "enumflags2_derive",
 "serde",
]

[[package]]
name = "enumflags2_derive"
version = "0.7.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "67c78a4d8fdf9953a5c9d458f9efe940fd97a0cab0941c075a813ac594733827"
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
name = "event-listener"
version = "5.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5a23add41df1562121a9393cb065eab5146a1242410f23a644851e90cfd669d2"
dependencies = [
 "parking",
 "pin-project-lite",
]

[[package]]
name = "event-listener-strategy"
version = "0.5.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8be9f3dfaaffdae2972880079a491a1a8bb7cbed0b8dd7a347f668b4150a3b93"
dependencies = [
 "event-listener",
 "pin-project-lite",
]

[[package]]
name = "fastrand"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "da7c62ceae207dd37ea5b845da6a0696c799f85e97da1ab5b7910be3c1c80223"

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
name = "futures-io"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "53c0fa8157de1303bfffdaa1cc2a673bfffb60102f76b0ef4441659124373fed"

[[package]]
name = "futures-lite"
version = "2.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f78e10609fe0e0b3f4157ffab1876319b5b0db102a2c60dc4626306dc46b44ad"
dependencies = [
 "fastrand",
 "futures-core",
 "futures-io",
 "parking",
 "pin-project-lite",
]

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
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "300e883d756b2e4ec94e02791f39b04b522276138852cfc41d9fb7e904106099"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi",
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
name = "hermit-abi"
version = "0.1.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "62b467343b94ba476dcb2500d242dadbb39557df889310ac77c5d99100aaac33"
dependencies = [
 "libc",
]

[[package]]
name = "hermit-abi"
version = "0.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e17592d60ebacc7d5e169f4663c5f84f9161cc90328abcfe8456f41e4dfcb284"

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
name = "itoa"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f42a60cbdf9a97f5d2305f08a87dc4e09308d1276d28c869c684d7777685682"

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
name = "memchr"
version = "2.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf8baf1c55e62ffcace7a9f06f4bd9cd3f0c4beb022d3b367256b91b87513d98"

[[package]]
name = "memoffset"
version = "0.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "488016bfae457b036d996092f6cb448677611ce4449e970ceaf42695203f218a"
dependencies = [
 "autocfg",
]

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
name = "once_cell"
version = "1.21.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9f7c3e4beb33f85d45ae3e3a1792185706c8e16d043238c593331cc7cd313b50"

[[package]]
name = "ordered-stream"
version = "0.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9aa2b01e1d916879f73a53d01d1d6cee68adbb31d6d9177a8cfce093cced1d50"
dependencies = [
 "futures-core",
 "pin-project-lite",
]

[[package]]
name = "parking"
version = "2.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f38d5652c16fde515bb1ecef450ab0f6a219d619a7274976324d5e377f7dceba"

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
name = "piper"
version = "0.2.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c835479a4443ded371d6c535cbfd8d31ad92c5d23ae9770a61bc155e4992a3c1"
dependencies = [
 "atomic-waker",
 "fastrand",
 "futures-io",
]

[[package]]
name = "polling"
version = "3.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5d0e4f59085d47d8241c88ead0f274e8a0cb551f3625263c05eb8dd897c34218"
dependencies = [
 "cfg-if",
 "concurrent-queue",
 "hermit-abi 0.5.3",
 "pin-project-lite",
 "rustix 1.1.4",
 "windows-sys 0.61.2",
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
name = "quick-xml"
version = "0.38.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b66c2058c55a409d601666cffe35f04333cf1013010882cec174a7467cd4e21c"
dependencies = [
 "memchr",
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
version = "6.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8dcc9c7d52a811697d2151c701e0d08956f92b0e24136cf4cf27b57a6a0d9bf"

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
name = "serde_repr"
version = "0.1.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8d3b1629de253c70a0508c3899572da79ca359fdab27c7920ff00406df418906"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.5",
]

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
name = "tempfile"
version = "3.27.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32497e9a4c7b38532efcdebeef879707aa9f794296a4f0244f6f69e9bc8574bd"
dependencies = [
 "fastrand",
 "getrandom",
 "once_cell",
 "rustix 1.1.4",
 "windows-sys 0.61.2",
]

[[package]]
name = "tokio"
version = "1.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "202caea871b69668250d242070849eb495be178ed697a3e98aebce5bc81a0bed"
dependencies = [
 "pin-project-lite",
 "tokio-macros",
]

[[package]]
name = "tokio-macros"
version = "2.7.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "78773a2a397f451582ce068015985c33193cf6dea8b74d2a639fe457b2f07b0e"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.5",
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
name = "tracing"
version = "0.1.44"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "63e71662fa4b2a2c3a26f570f037eb95bb1f85397f3cd8076caed2f026a6d100"
dependencies = [
 "pin-project-lite",
 "tracing-attributes",
 "tracing-core",
]

[[package]]
name = "tracing-attributes"
version = "0.1.31"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7490cfa5ec963746568740651ac6781f701c9c5ea257c58e057f3ba8cf69e8da"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "tracing-core"
version = "0.1.36"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "db97caf9d906fbde555dd62fa95ddba9eecfd14cb388e4f491a66d74cd5fb79a"
dependencies = [
 "once_cell",
]

[[package]]
name = "uds_windows"
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2f6fb2847f6742cd76af783a2a2c49e9375d0a111c7bef6f71cd9e738c72d6e"
dependencies = [
 "memoffset",
 "tempfile",
 "windows-sys 0.61.2",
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
name = "uuid"
version = "1.26.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b5772d71c9be8a8a6ac2117d949c5b224c1b72241bb611d9a3012edcf8af7812"
dependencies = [
 "js-sys",
 "serde_core",
 "wasm-bindgen",
]

[[package]]
name = "wasi"
version = "0.11.1+wasi-snapshot-preview1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ccf3ec651a847eb01de73ccad15eb7d99f80485de043efb2f370cd654f4ea44b"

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

[[package]]
name = "winnow"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "23b97319f7b8343df12cc98938e5c3eb436064524c8d2b4e30a1d3a36eecdf81"
dependencies = [
 "memchr",
]

[[package]]
name = "zbus"
version = "5.19.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5db4be7c075cb421e4b7ee645541604239bd243ba7c357511f4ff3a74b555907"
dependencies = [
 "async-broadcast",
 "async-executor",
 "async-io",
 "async-lock",
 "async-process",
 "async-recursion",
 "async-task",
 "async-trait",
 "blocking",
 "enumflags2",
 "event-listener",
 "futures-core",
 "futures-lite",
 "hex",
 "libc",
 "ordered-stream",
 "rustix 1.1.4",
 "serde",
 "serde_repr",
 "tracing",
 "uds_windows",
 "uuid",
 "windows-sys 0.61.2",
 "winnow",
 "zbus_macros",
 "zbus_names",
 "zvariant",
]

[[package]]
name = "zbus_macros"
version = "5.19.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2990635d09ade6df1868f72f8cac69a876a90981e8bd3c40b1be413f8dc88f40"
dependencies = [
 "proc-macro-crate",
 "proc-macro2",
 "quote",
 "syn 3.0.5",
 "zbus_names",
 "zvariant",
 "zvariant_utils",
]

[[package]]
name = "zbus_names"
version = "4.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d8bf88b4a3ff53e883001e0e0115b297a9d53c31b9c1edd2bfdd853e3428624e"
dependencies = [
 "serde",
 "winnow",
 "zvariant",
]

[[package]]
name = "zcheapstr"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d1afec51604565183aeb5c54c20aeab286120d4e4460f7f76e3e8bb8c0d99473"
dependencies = [
 "serde",
]

[[package]]
name = "zvariant"
version = "5.15.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c1d34c27cc6cdd1f458427519dd6b8612f7b7e3f7b9a0b2355d041dda9869147"
dependencies = [
 "endi",
 "enumflags2",
 "serde",
 "winnow",
 "zcheapstr",
 "zvariant_derive",
 "zvariant_utils",
]

[[package]]
name = "zvariant_derive"
version = "5.15.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "864155e69b4352db0c7f374917bf45d1e0c8d17659c8b3dbf9795f3673f8c497"
dependencies = [
 "proc-macro-crate",
 "proc-macro2",
 "quote",
 "syn 3.0.5",
 "zvariant_utils",
]

[[package]]
name = "zvariant_utils"
version = "4.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bad0294361a320b694a328460dc73add56c306150f5cb6bfafc44446120008a3"
dependencies = [
 "proc-macro2",
 "quote",
 "serde",
 "syn 3.0.5",
 "winnow",
]
```
