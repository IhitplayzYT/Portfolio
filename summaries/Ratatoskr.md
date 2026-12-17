# Ratatoskr — Project context archive

> Generated 2026-12-18 from `Projects/Ratatoskr`. Complete included text files are embedded below.

## Project metadata

- Name: `Ratatoskr`
- Greek sin: mu
- Era: II — The Sins of Eternity and Decay
- Sin: Mu
- Subtitle: A Rust terminal workspace for journals, notes, tasks, calendar events, personal finance, and focus sessions.
- Description: Ratatoskr brings several personal workflows into one Ratatui application, with MySQL persistence for journals, notes, todos, calendars, ledger entries, and shared tags. Its models cover moods, priorities, due dates, recurrence, pinned notes, transaction categories, color themes, keyboard editing, and a Pomodoro timer.
- GitHub repository: https://github.com/IhitplayzYT/Ratatoskr
- Technology stack: Rust, Ratatui, Crossterm, MySQL, Tokio, Ropey, rust_decimal, Frankfurter API
- Source directory: `Projects/Ratatoskr/`
- Included readable files: 44 (373,026 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
Ratatoskr/
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  settings.json
  src/
  src/conversion.rs
  src/db.rs
  src/helper.rs
  src/input/
  src/input/calender_input.rs
  src/input/editor.rs
  src/input/general_input.rs
  src/input/journal_input.rs
  src/input/ledger_input.rs
  src/input/mod.rs
  src/input/note_input.rs
  src/input/pomo_input.rs
  src/input/setting_input.rs
  src/input/todo_input.rs
  src/main.rs
  src/model/
  src/model/app.rs
  src/model/calendar.rs
  src/model/finance.rs
  src/model/journal.rs
  src/model/meta.rs
  src/model/mod.rs
  src/model/notes.rs
  src/model/pomodero.rs
  src/model/todo.rs
  src/ratatoskr.rs
  src/render/
  src/render/calendar_render.rs
  src/render/general_render.rs
  src/render/journal_render.rs
  src/render/ledger_render.rs
  src/render/mod.rs
  src/render/note_render.rs
  src/render/pomo_render.rs
  src/render/setting_render.rs
  src/render/todo_render.rs
  src/run.rs
  src/schema.txt
  src/tree.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 413,413,263 bytes across files.
- `target/` — pruned directory; 3,259,176,970 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# Ratatoskr

A comprehensive terminal-based personal productivity application built in Rust. Ratatoskr provides a unified interface for managing journals, notes, todos, calendar events, finances, and pomodoro sessions with MySQL database persistence.

## Why Ratatoskr?

Ratatoskr was created to provide a keyboard-driven, terminal-native alternative to fragmented productivity tools. It combines multiple productivity features into a single, fast, and efficient TUI application:

- **Unified Workspace**: Manage journals, notes, todos, calendar events, and finances in one place
- **Terminal-Native**: Built for developers and power users who prefer keyboard-driven workflows
- **Database Persistence**: All data stored in MySQL for reliability and queryability
- **Offline-First**: Core functionality works without internet (currency conversion requires network)
- **Vim-Style Editing**: Optional Vim mode for efficient text editing
- **Tag System**: Organize content across all modules with a unified tagging system
- **Pomodoro Timer**: Built-in focus timer with customizable settings
- **Multi-Currency Support**: Automatic currency conversion for financial tracking

## Features

- **Journal**: Write and organize journal entries with mood tracking, members, and topics
- **Notes**: Create, pin, and favorite notes with rich tagging support
- **Todos**: Manage tasks with priorities, due dates, completion tracking, and escalation
- **Calendar**: Schedule events with duration, frequency, and color coding
- **Finance**: Track income/expenses with ledger, recurrence, and multi-currency support
- **Pomodoro**: Focus timer with customizable duration and break settings
- **Settings**: Customize themes, editor modes, and application preferences
- **Tag System**: Unified tagging across all content types with color coding

## Dependencies

### System Requirements

- **Rust**: Edition 2024 (use latest stable Rust toolchain)
- **MySQL**: MySQL 5.7+ or MariaDB 10.3+ for data persistence
- **Linux**: Currently optimized for Linux environments

### Rust Dependencies

```toml
ratatui = "0.29"          # TUI framework
crossterm = "0.29"        # Terminal handling
mysql = "26"              # MySQL database driver
uuid = "1"                # UUID generation
chrono = "0.4"            # Date/time handling
colored = "3"             # Terminal colors
serde = "1"               # Serialization
serde_json = "1"          # JSON support
reqwest = "0.12"          # HTTP client (currency API)
tokio = "1"               # Async runtime
once_cell = "1"           # Lazy static initialization
rust_decimal = "1"        # Precise decimal arithmetic
anyhow = "1"              # Error handling
ropey = "1.6"             # Text editing with rope data structure
unicode-segmentation = "1.11"  # Unicode text handling
signal-hook = "0.3"       # Signal handling
ctrlc = "3"               # Ctrl+C handler
```

## Installation

### Prerequisites

1. **Install Rust** (if not already installed):
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

2. **Install MySQL**:
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install mysql-server

# Fedora/RHEL
sudo dnf install mysql-server

# macOS
brew install mysql
```

3. **Start MySQL Service**:
```bash
sudo systemctl start mysql
# or
sudo service mysql start
```

### Build from Source

```bash
# Clone the repository
git clone <repository-url>
cd Ratatoskr

# Build the project
cargo build --release

# The binary will be available at target/release/Ratatoskr
```

### Install System-wide (Optional)

```bash
cargo install --path .
```

## Configuration

### Database Setup

1. **Create a MySQL database**:
```bash
mysql -u root -p
```

```sql
CREATE DATABASE mydb;
CREATE USER 'ratatoskr'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON mydb.* TO 'ratatoskr'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

2. **Set environment variables** (optional, can use CLI args instead):
```bash
export DB_USER=ratatoskr
export DB_PASSWD=your_password
```

### Settings File

Create a JSON settings file (e.g., `settings.json`) to customize the application:

```json
{
  "theme": {
    "primary": "#FF0000",
    "secondary": "#00FF00",
    "background": "#000000",
    "foreground": "#FFFFFF"
  },
  "editor": {
    "mode": "vim",
    "autosave_duration": 300
  },
  "pomodoro": {
    "work_duration": 25,
    "break_duration": 5
  }
}
```

## Usage

### Basic Usage

```bash
# Run with default settings (connects to localhost:3306, database: mydb, user: root)
./target/release/Ratatoskr

# Run with custom database connection
./target/release/Ratatoskr --url="mysql://user:password@localhost:3306/mydb"

# Run with environment variables
DB_USER=myuser DB_PASSWD=mypass ./target/release/Ratatoskr

# Run with custom settings file
./target/release/Ratatoskr --settings=settings.json

# Clear all database tables (WARNING: deletes all data)
./target/release/Ratatoskr --clear

# Debug mode (prints CLI arguments)
./target/release/Ratatoskr --debug
```

### Command-Line Arguments

| Argument | Short | Description |
|----------|-------|-------------|
| `--help` | `-h` | Show usage information |
| `--debug` | `-d` | Enable debug mode |
| `--url=<URL>` | `-u=<URL>` | MySQL connection URL |
| `--port=<PORT>` | `-p=<PORT>` | MySQL port (default: 3306) |
| `--database=<DB>` | `-db=<DB>` | Database name (default: mydb) |
| `--settings=<FILE>` | `-s=<FILE>` | Settings file path |
| `--clear` | `-c` | Clear all database tables |

### Keyboard Shortcuts

#### Navigation
- `Tab` / `Shift+Tab`: Switch between pages
- `Alt+↓` / `Alt+↑`: Navigate within a page
- `q`: Quit from Home page

#### Editor Modes
- `F2`: Toggle between Normal and Vim editor mode

#### Page-Specific Shortcuts
- **Home**: View summary and balance information
- **Journal**: Create/edit journal entries with mood tracking
- **Note**: Manage notes with pin/favorite functionality
- **Todo**: Track tasks with priorities and due dates
- **Calendar**: Schedule events with recurrence
- **Finance**: Manage ledger with currency conversion
- **Pomodoro**: Use focus timer with work/break cycles
- **Settings**: Customize themes and preferences

## Examples

### Example 1: First Run Setup

```bash
# Start MySQL
sudo systemctl start mysql

# Create database
mysql -u root -p -e "CREATE DATABASE ratatoskr_db;"

# Run Ratatoskr
./target/release/Ratatoskr --database=ratatoskr_db

# The application will automatically create required tables on first run
```

### Example 2: Using with Docker MySQL

```bash
# Start MySQL in Docker
docker run --name ratatoskr-mysql \
  -e MYSQL_ROOT_PASSWORD=rootpassword \
  -e MYSQL_DATABASE=ratatoskr_db \
  -p 3306:3306 \
  -d mysql:latest

# Wait for MySQL to start, then run Ratatoskr
./target/release/Ratatoskr \
  --url="mysql://root:rootpassword@localhost:3306/ratatoskr_db"
```

### Example 3: Custom Configuration

```bash
# Create settings file
cat > my_settings.json << EOF
{
  "theme": {
    "primary": "#00FF00",
    "secondary": "#0000FF"
  },
  "pomodoro": {
    "work_duration": 30,
    "break_duration": 10
  }
}
EOF

# Run with custom settings
./target/release/Ratatoskr --settings=my_settings.json
```

### Example 4: Development Workflow

```bash
# Run in debug mode for development
cargo run -- --debug

# Run tests
cargo test

# Check for warnings
cargo check

# Format code
cargo fmt

# Build release binary
cargo build --release
```

## Database Schema

The application automatically creates the following tables on first run:

- `tags`: Stores tag names and colors
- `Journal_tasks`: Journal entries with mood, member, and topic
- `Journal_task_tags`: Many-to-many relationship between journals and tags
- `Note_tasks`: Notes with pin/favorite status
- `Note_task_tags`: Many-to-many relationship between notes and tags
- `Todo_tasks`: Todo items with status, priority, and due dates
- `Todo_task_tags`: Many-to-many relationship between todos and tags
- `Ledger`: Financial transactions with amount, type, and frequency
- `Calendar`: Calendar events with duration and recurrence

See `src/schema.txt` for the complete SQL schema.

## Architecture

The project is organized into the following modules:

- `main.rs`: Application entry point and terminal setup
- `db.rs`: MySQL database operations and persistence
- `model/`: Data models for each feature (app, journal, notes, todo, calendar, finance, pomodoro, meta)
- `render/`: TUI rendering logic for each page
- `input/`: Input handling and keyboard/mouse events
- `helper.rs`: CLI argument parsing and helper functions
- `conversion.rs`: Currency conversion using external API
- `tree.rs`: Tree data structure utilities

## License

This project is licensed under GPL-3.0-only. See the LICENSE file for details.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Troubleshooting

### MySQL Connection Issues

If you encounter connection errors:
1. Verify MySQL is running: `sudo systemctl status mysql`
2. Check credentials and database name
3. Ensure the user has proper privileges
4. Test connection: `mysql -u user -p -h localhost database`

### Terminal Display Issues

If the TUI doesn't display correctly:
1. Ensure your terminal supports UTF-8
2. Try resizing your terminal window
3. Check that your terminal supports mouse events if using mouse navigation

### Currency Conversion

Currency conversion requires internet access to fetch rates from `https://api.frankfurter.app`. If offline, the application will still function but currency conversion may use stale rates.

## Future Enhancements

Potential features for future versions:
- Export/import functionality
- Cloud sync support
- Additional database backends (PostgreSQL, SQLite)
- Plugin system
- Mobile companion app
- Advanced search and filtering
- Data visualization and reports

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 75,957 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/conversion.rs`
- 3: `pub mod Conversion{`
- 15: `pub static CONVERSION_RATES: Lazy<RwLock<HashMap<Currency, Decimal>>> =`
- 19: `struct ApiResponse {`
- 23: `pub async fn update_exchange_rates() -> anyhow::Result<()> {`
- 24: `const URL: &str = "https://api.frankfurter.app/latest?from=USD";`

### `src/db.rs`
- 3: `pub mod Database{`
- 29: `pub struct Database {`
- 33: `impl Database {`
- 36: `pub fn new(url: &str) -> mysql::Result<Self> {`
- 42: `fn conn(&self) -> mysql::Result<PooledConn> {`
- 46: `pub fn init_dbs(&self) -> mysql::Result<()> {`
- 167: `pub fn clear(&self) -> mysql::Result<()>{`
- 184: `pub fn save_all(&self,features:&Feature_set) -> mysql::Result<()>{`
- 251: `pub fn save_journal_task(&self,task: &Journal_task) -> mysql::Result<()>{`
- 324: `pub fn load_journal_task(&self,jt_id:Uuid) -> mysql::Result<Option<Journal_task>>{`
- 353: `pub fn load_all_journal_task(&self) -> mysql::Result<Vec<Journal_task>>{`
- 375: `pub fn find_journals_with_tags(&self,tags:Vec<Tag>) -> mysql::Result<Vec<Journal_task>>{`
- 408: `pub fn find_journals_with_member(&self,member:String) -> mysql::Result<Vec<Journal_task>>{`
- 432: `pub fn find_journals_with_topic(&self,topic:String) -> mysql::Result<Vec<Journal_task>>{`
- 461: `pub fn delete_task(&self,table:&str,id:Uuid) -> mysql::Result<()>{`
- 471: `pub fn load_tags(&self,conn: &mut impl Queryable,table:&str,id: Uuid) -> mysql::Result<Vec<Tag>> {`
- 490: `pub fn add_tag(&self,conn:&mut impl Queryable,tag: &Tag) -> mysql::Result<()>{`
- 497: `pub fn load_all_tags(&self) -> mysql::Result<Vec<Tag>>{`
- 547: `pub fn save_note_task(&self,task: &Note_task) -> mysql::Result<()>{`
- 624: `pub fn load_note_task(&self,jt_id:Uuid) -> mysql::Result<Option<Note_task>>{`
- 653: `pub fn load_all_note_task(&self) -> mysql::Result<Vec<Note_task>>{`
- 675: `pub fn find_notes_with_tags(&self,tags:Vec<Tag>) -> mysql::Result<Vec<Note_task>>{`
- 708: `pub fn find_notes_with_member(&self,member:String) -> mysql::Result<Vec<Note_task>>{`
- 733: `pub fn find_notes_with_topic(&self,topic:String) -> mysql::Result<Vec<Note_task>>{`
- 793: `pub fn save_todo_task(&self,task: &Todo_task) -> mysql::Result<()>{`
- 874: `pub fn load_todo_task(&self,jt_id:Uuid) -> mysql::Result<Option<Todo_task>>{`
- 905: `pub fn load_all_todo_task(&self) -> mysql::Result<Vec<Todo_task>>{`
- 928: `pub fn find_todo_with_tags(&self,tags:Vec<Tag>) -> mysql::Result<Vec<Todo_task>>{`
- 963: `pub fn find_todos_with_member(&self,member:String) -> mysql::Result<Vec<Todo_task>>{`
- 990: `pub fn find_todos_with_topic(&self,topic:String) -> mysql::Result<Vec<Todo_task>>{`
- 1031: `pub fn save_ledger(&self,ledger:&Ledger) -> mysql::Result<()>{`
- 1066: `pub fn save_ledger_txn(&self, x: &Finance_task) -> mysql::Result<()> {`
- 1085: `pub fn unblock(&self,id:Uuid) ->mysql::Result<()>{`
- 1093: `pub fn load_ledger(&self) -> mysql::Result<Ledger>{`
- 1127: `pub fn add_event(&self,cal:&Calendar_task) -> mysql::Result<()> {`
- 1161: `pub fn get_events(&self) -> mysql::Result<Vec<Calendar_task>>{`
- 1174: `pub fn update_event(&self,id:Uuid,cal:&Calendar_task) -> mysql::Result<()>{`

### `src/helper.rs`
- 3: `pub mod Helper {`
- 5: `const DBG_STR: &str = "Usage";`
- 6: `const OK: i32 = 0;`
- 7: `const ERR: i32 = 1;`
- 10: `pub struct CLI {`
- 23: `impl CLI {`
- 24: `pub fn new() -> CLI {`
- 39: `pub fn Parse_Args(&mut self) {`
- 87: `pub fn Help() {`

### `src/main.rs`
- 1: `mod helper;`
- 2: `mod model;`
- 3: `mod ratatoskr;`
- 4: `mod db;`
- 5: `mod tree;`
- 6: `mod conversion;`
- 7: `mod run;`
- 8: `mod render;`
- 9: `mod input;`
- 37: `static running:Lazy<Arc<AtomicBool>> = Lazy::new(|| Arc::new(AtomicBool::new(true)));`
- 38: `static r: Lazy<Arc<AtomicBool>> = Lazy::new(|| running.clone());`
- 40: `pub fn add_sigint_handler(){`
- 47: `struct TerminalGuard {`
- 51: `impl Drop for TerminalGuard {`
- 52: `fn drop(&mut self) {`
- 66: `fn main() -> anyhow::Result<()> {`
- 133: `fn restore_terminal() -> io::Result<()> {`

### `src/ratatoskr.rs`
- 3: `pub mod Ratatoskr {}`

### `src/run.rs`
- 3: `pub mod Run{`
- 23: `pub fn run_app<B: ratatui::backend::Backend>(`
- 69: `fn ui(f: &mut Frame, app: &mut App) {`
- 99: `fn render_tabs(f: &mut Frame, area: Rect, app: &App) {`
- 108: `fn render_home(f: &mut Frame, area: Rect, app: &App) {`
- 140: `fn render_editor_canvas(f: &mut Frame, area: Rect, editor: &EditorState, page_label: &str) {`

### `src/tree.rs`
- 3: `pub mod Tree{`
- 10: `type NodeRef = Rc<RefCell<Node>>;`
- 13: `pub struct Node {`
- 19: `pub struct Tree {`
- 24: `pub struct Relation {`
- 29: `impl Tree {`
- 30: `pub fn build(edges: Vec<Relation>) -> Self {`
- 70: `pub fn add_node(`
- 110: `pub fn bfs(&self) {`
- 129: `pub fn dfs(&self) {`
- 136: `fn dfs_node(node: &NodeRef) {`
- 145: `pub fn parent_of(`
- 159: `pub fn ancestors(`
- 190: `pub fn path_to_root(`

### `src/input/calender_input.rs`
- 1: `pub mod Input{`
- 12: `pub fn shift_month(year: i32, month: u32, delta: i32) -> (i32, u32) {`
- 21: `pub fn month_grid(year: i32, month: u32) -> Vec<NaiveDate> {`
- 29: `pub fn events_on_day<'a>(events: &'a [Calendar_task], day: NaiveDate) -> Vec<&'a Calendar_task> {`
- 37: `pub fn handle_calendar(app: &mut App, key: KeyEvent) {`
- 47: `fn sync_view_to_cursor(ui: &mut crate::model::app::App::CalendarUiState) {`
- 52: `fn handle_calendar_grid_key(app: &mut App, key: KeyEvent) {`
- 90: `fn open_calendar_new(app: &mut App, on_date: NaiveDate) {`
- 100: `fn open_calendar_edit(app: &mut App, task: Calendar_task) {`
- 110: `fn handle_calendar_edit_key(app: &mut App, key: KeyEvent) {`

### `src/input/editor.rs`
- 1: `pub mod Input{`
- 11: `pub fn handle_editor_key(app: &mut App, key: KeyEvent) {`
- 18: `pub fn handle_plain_editor_key(app: &mut App, key: KeyEvent) {`
- 55: `fn handle_vim_key(app: &mut App, key: KeyEvent) {`
- 64: `fn handle_vim_insert_key(editor: &mut EditorState, key: KeyEvent) {`
- 97: `fn handle_vim_normal_key(editor: &mut EditorState, key: KeyEvent) {`
- 180: `fn current_line_string(editor: &EditorState) -> String {`
- 188: `fn word_bounds_at(line: &str, col: usize) -> (usize, usize) {`
- 202: `fn yank_line(editor: &mut EditorState) {`
- 209: `fn delete_line(editor: &mut EditorState) {`
- 220: `fn yank_inner_word(editor: &mut EditorState) {`
- 227: `fn delete_inner_word(editor: &mut EditorState) {`
- 239: `fn replace_char_under_cursor(editor: &mut EditorState, c: char) {`
- 248: `fn toggle_case_under_cursor(editor: &mut EditorState) {`
- 264: `fn open_line_above(editor: &mut EditorState) {`
- 274: `fn paste_register(editor: &mut EditorState) {`

### `src/input/general_input.rs`
- 1: `pub mod Input{`
- 10: `pub fn cursor_char_idx(editor: &EditorState) -> usize {`
- 15: `pub fn line_len_no_newline(rope: &Rope, y: usize) -> usize {`
- 25: `pub fn clamp_cursor(editor: &mut EditorState) {`
- 37: `pub fn add_tag_from_inputs(app: &mut App) {`
- 47: `pub fn parse_hex_color(hex: &str) -> Option<MyColor> {`
- 54: `pub fn handle_key(app: &mut App, key: KeyEvent) {`
- 97: `pub fn handle_mouse(app: &mut App, mouse: MouseEvent) {`
- 134: `pub fn handle_color_picker_field_key(app: &mut App, key: KeyEvent) {`
- 162: `pub fn escalate_overdue_todos(app: &mut App) {`
- 175: `pub fn parse_due_date_input(s: &str) -> Option<chrono::DateTime<chrono::Utc>> {`

### `src/input/journal_input.rs`
- 1: `pub mod Input{`
- 7: `pub fn handle_journal_key(app: &mut App, key: KeyEvent) {`
- 111: `fn handle_journal_list_key(app: &mut App, key: KeyEvent) {`
- 133: `fn touch_journal(app: &mut App) {`
- 137: `fn save_journal(app: &mut App) {`
- 144: `fn new_journal(app: &mut App) {`
- 154: `fn open_journal_load_list(app: &mut App) {`

### `src/input/ledger_input.rs`
- 1: `pub mod Input{`
- 7: `pub fn tick_ledger_recurrence(app: &mut App) {`
- 35: `pub fn handle_ledger(app: &mut App, key: KeyEvent) {`
- 42: `fn handle_ledger_list_key(app: &mut App, key: KeyEvent) {`
- 88: `fn handle_ledger_edit_key(app: &mut App, key: KeyEvent) {`

### `src/input/mod.rs`
- 1: `pub mod journal_input;`
- 2: `pub mod note_input;`
- 3: `pub mod pomo_input;`
- 4: `pub mod setting_input;`
- 5: `pub mod todo_input;`
- 6: `pub mod general_input;`
- 7: `pub mod editor;`
- 8: `pub mod ledger_input;`
- 9: `pub mod calender_input;`

### `src/input/note_input.rs`
- 1: `pub mod Input{`
- 7: `pub fn handle_notes_key(app: &mut App, key: KeyEvent) {`
- 120: `pub fn note_display_order(list: &[Note_task], filter: NoteFilter) -> Vec<usize> {`
- 133: `fn handle_note_list_key(app: &mut App, key: KeyEvent) {`
- 174: `fn touch_note(app: &mut App) {`
- 178: `fn save_note(app: &mut App) {`
- 185: `fn new_note(app: &mut App) {`
- 195: `fn open_note_load_list(app: &mut App) {`

### `src/input/pomo_input.rs`
- 1: `pub mod Input{`
- 11: `pub fn tick_pomodoro(app: &mut App) {`
- 33: `pub fn pomo_notif(){`
- 37: `pub fn handle_pomodoro_key(app: &mut App, key: KeyEvent) {`
- 98: `pub fn bump_pomo_component(pomo: &mut crate::model::pomodero::Pomodero::Pomodero, focus: PomoFocus, delta: i64) {`
- 116: `pub fn next_pomo_focus(f: PomoFocus) -> PomoFocus {`
- 127: `pub fn prev_pomo_focus(f: PomoFocus) -> PomoFocus {`

### `src/input/setting_input.rs`
- 1: `pub mod Input{`
- 9: `pub fn handle_settings_key(app: &mut App, key: KeyEvent) {`
- 88: `fn cycle_settings_focus(app: &mut App, forward: bool) {`

### `src/input/todo_input.rs`
- 1: `pub mod Input{`
- 12: `pub fn handle_todo_key(app: &mut App, key: KeyEvent) {`
- 20: `pub fn todo_display_order(list: &[Todo_task]) -> Vec<usize> {`
- 27: `fn handle_todo_list_key(app: &mut App, key: KeyEvent) {`
- 75: `fn handle_todo_edit_key(app: &mut App, key: KeyEvent) {`

### `src/model/app.rs`
- 3: `pub mod App{`
- 15: `pub struct Feature_set {`
- 27: `impl Default for Feature_set{`
- 28: `fn default() -> Self {`
- 36: `pub struct App {`
- 52: `impl App {`
- 53: `pub fn new(url:String) -> Self {`
- 74: `pub enum Page{`
- 85: `impl Page{`
- 86: `pub const ALL:[Page;8] = [`
- 97: `pub fn title(&self) -> &'static str{`
- 110: `pub fn idx(&self) -> usize {`
- 123: `pub fn from_idx(i: usize) -> Page {`
- 141: `pub struct EditorState {`
- 151: `pub enum EditorMode{`
- 156: `impl Default for EditorState{`
- 157: `fn default() -> Self {`
- 164: `pub enum Vim_mode {`
- 171: `pub enum Pending {`
- 182: `pub enum PomoFocus {`
- 192: `impl PomoFocus{`
- 193: `const ALL:[PomoFocus;6] = [`
- 202: `pub fn title(&self) -> String{`
- 213: `pub fn idx(&self) -> usize{`
- 225: `pub fn from_idx(&self,idx:usize) -> Self{`
- 237: `pub fn next(self) -> PomoFocus { let i = Self::ALL.iter().position(|c| *c == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }`
- 238: `pub fn prev(self) -> PomoFocus { let i = Self::ALL.iter().position(|c| *c == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }`
- 246: `pub struct Vimstate {`
- 253: `impl Default for Vimstate {`
- 254: `fn default() -> Self {`
- 268: `pub enum Color_channel {`
- 274: `impl Color_channel{`
- 275: `pub fn next(self) -> Color_channel {`
- 282: `pub fn prev(self) -> Color_channel {`
- 295: `pub struct ColorPickerState {`
- 301: `impl ColorPickerState {`
- 302: `pub fn new(theme: &Theme) -> Self {`
- 313: `pub fn reload_from_theme(&mut self, theme: &Theme) {`
- 322: `pub fn buffer_mut(&mut self, ch: Color_channel) -> &mut String {`
- 332: `pub fn commit_focused_channel(&mut self, theme: &mut Theme) {`
- 345: `pub struct Settings {`
- 359: `impl Default for Settings{`
- 360: `fn default() -> Self {`
- 368: `impl Settings{`
- 370: `pub fn new() -> Settings{`
- 375: `pub fn save(&self) -> io::Result<()>{`
- 380: `fn set(&mut self,other: Settings) {`
- 393: `pub fn load(&mut self,path:String) -> bool{`
- 402: `pub enum SettingsFocus { ColorPicker, AutosaveEnabled, AutosaveFreq,AutocompleteEnabled,VimmodeEnabled,ConfirmdeleteEnabled,Datefmt, Currency, Timezone}`
- 404: `impl Default for SettingsFocus{`
- 405: `fn default() -> Self {`
- 413: `pub struct SettingsUiState {`
- 425: `pub fn parse_fmt_date(fmtstr:&str) -> Result<String,std::fmt::Error>{`
- 434: `pub fn parse_autosave_duration(input: &str) -> Option<usize> {`
- 464: `pub struct Theme {`
- 475: `impl Default for Theme{`
- 476: `fn default() -> Self {`
- 481: `impl Theme{`
- 483: `pub fn new(prim:Option<MyColor>,sec:Option<MyColor>,acc:Option<MyColor>,succ:Option<MyColor>,warning:Option<MyColor>,err:Option<MyColor>,fg:Option<MyColor>,bg:Option<MyColor>) -> Theme {`
- 496: `pub fn Save(&self) -> io::Result<()>{`
- 500: `pub fn set(&mut self,new_t:Theme) {`
- 511: `pub fn Load(&mut self,conf_path: Option<String>){`
- 519: `pub enum Theme_comp {`
- 530: `impl Theme_comp {`
- 531: `pub const ALL: [Theme_comp; 8] = [`
- 542: `pub fn title(self) -> &'static str {`
- 555: `pub fn get(self, theme: &Theme) -> MyColor {`
- 568: `pub fn set(self, theme: &mut Theme, c: MyColor) {`
- 582: `pub fn next(self) -> Theme_comp {`
- 586: `pub fn prev(self) -> Theme_comp {`
- 596: `pub enum Currency {`
- 653: `pub fn convert(`
- 664: `impl Currency {`
- 665: `const ALL: [Currency; 55] = [    Currency::USD,`
- 720: `pub fn title(self) -> &'static str {`
- 779: `pub fn next(self) -> Currency { let i = Self::ALL.iter().position(|c| *c == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }`
- 780: `pub fn prev(self) -> Currency { let i = Self::ALL.iter().position(|c| *c == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }`
- 784: `impl Default for Currency{`
- 785: `fn default() -> Self {`
- 791: `impl TryFrom<&str> for Currency {`
- 792: `type Error = ();`
- 794: `fn try_from(s: &str) -> Result<Self, Self::Error> {`
- 857: `pub enum JournalFocus {`
- 860: `impl JournalFocus {`
- 861: `const ALL: [JournalFocus; 11] = [`
- 867: `pub fn next(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }`
- 868: `pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }`
- 872: `pub enum JournalMode { Edit, Load }`
- 874: `pub struct JournalUiState {`
- 883: `impl Default for JournalUiState {`
- 884: `fn default() -> Self {`
- 915: `pub enum NoteMode { Edit, Load }`
- 916: `pub struct NoteUiState{`
- 928: `pub enum NoteFilter { All, Pinned, Favourite }`
- 929: `impl NoteFilter {`
- 930: `pub fn next(self) -> Self {`
- 937: `pub fn title(&self) -> &'static str {`
- 943: `pub enum NoteFocus {`
- 947: `impl NoteFocus {`
- 948: `const ALL: [NoteFocus; 12] = [`
- 954: `pub fn next(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }`
- 955: `pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }`
- 959: `impl Default for NoteUiState{`
- 960: `fn default() -> Self {`
- 983: `pub enum TodoFocus {`
- 987: `impl TodoFocus {`
- 988: `const ALL: [TodoFocus; 13] = [`
- 994: `pub fn next(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }`
- 995: `pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }`
- 1000: `pub enum TodoMode { Edit, Load }`
- 1003: `pub struct TodoUiState{`
- 1016: `impl Default for TodoUiState{`
- 1017: `fn default() -> Self {`
- 1036: `pub enum LedgerFocus {`
- 1039: `impl LedgerFocus {`
- 1040: `const ALL: [LedgerFocus; 8] = [`
- 1044: `pub fn next(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }`
- 1045: `pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }`
- 1051: `pub enum LedgerMode { Edit, Load }`
- 1054: `pub struct LedgerUiState{`
- 1066: `impl Default for LedgerUiState{`
- 1067: `fn default() -> Self {`
- 1075: `pub enum CalendarFocus {`
- 1078: `impl CalendarFocus {`
- 1079: `const ALL: [CalendarFocus; 9] = [`
- 1084: `pub fn next(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }`
- 1085: `pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }`
- 1089: `pub enum CalendarMode { Load, Edit } // Load = the calendar grid itself`
- 1091: `pub struct CalendarUiState {`
- 1103: `impl Default for CalendarUiState {`
- 1104: `fn default() -> Self {`

### `src/model/calendar.rs`
- 2: `pub mod Calendar{`
- 12: `pub struct Calendar_task{`
- 22: `impl Calendar_task{`
- 23: `pub fn new(event:String,duration:Option<Duration>,desc:Option<String>,frequency: Option<Frequency>,date:DateTime<Utc>,color:Option<MyColor>) -> Self{`
- 27: `pub fn update(&mut self,event:Option<String>,duration:Option<Duration>,desc:Option<String>,frequency: Option<Frequency>,date:Option<DateTime<Utc>>,color:Option<MyColor>){`

### `src/model/finance.rs`
- 3: `pub mod Finance{`
- 11: `pub struct Finance_task{`
- 21: `impl Finance_task{`
- 22: `pub fn get_id(&self) ->Uuid{`
- 25: `pub fn get_item(&self) -> String{`
- 28: `pub fn get_desc(&self) -> String{`
- 32: `pub fn get_txn_type(&self) -> Txn_Type{self.txn_type}`
- 34: `pub fn get_amnt(&self) -> Decimal{self.amnt}`
- 35: `pub fn get_freq(&self) -> Frequency {self.freq}`
- 36: `pub fn get_txn_time(&self) -> DateTime<Utc> {self.txn_time}`
- 37: `pub fn set_id(&mut self,id:Uuid){`
- 45: `impl Finance_task {`
- 47: `pub fn new(item:String,desc:Option<String>,txn_type:Txn_Type,amnt:Decimal,freq:Option<Frequency>) -> Self{`
- 53: `pub struct Ledger{`
- 57: `impl Ledger{`
- 58: `pub fn new() ->Self{`
- 61: `pub fn add_txn(&mut self,item:String,desc:Option<String>,txn_type:Txn_Type,amnt:Decimal,freq:Option<Frequency>){`
- 65: `pub fn from_txn(&mut self,txn:&Finance_task){`
- 70: `pub fn from_txns(txns:Vec<Finance_task>)-> Self{`
- 76: `pub fn unblock(&mut self,id:Uuid){`
- 82: `pub fn retrive_txn(&self) -> &Vec<Finance_task> {`
- 86: `pub fn balance(&self) -> Decimal{`
- 98: `pub fn get_blocked(&self) -> Decimal{`
- 102: `pub fn get_txns_between(&self,start:DateTime<Utc>,end:DateTime<Utc>) -> Vec<&Finance_task>{`
- 106: `pub fn empty(&mut self){`
- 109: `pub fn is_empty(&self) -> bool{`

### `src/model/journal.rs`
- 3: `pub mod Journal {`
- 12: `pub struct Journal_task {`
- 24: `impl Journal_task{`
- 25: `pub fn new(title:Option<String>,content: Option<String>,mood:Option<Mood>,tags:Option<Vec<Tag>>,part_of: Option<String>,topic:Option<String>) -> Journal_task{`
- 28: `pub fn update(&mut self,title:Option<String>,content: Option<String>,mood: Option<Mood>,tags: Option<Vec<Tag>>,member:Option<String>,topic:Option<String>){`
- 44: `pub fn add_tag(&mut self,t:Tag) {`
- 48: `pub fn add_tags(&mut self,t:Vec<Tag>) {`

### `src/model/meta.rs`
- 3: `pub mod Meta{`
- 12: `pub enum Priority {`
- 20: `impl Priority {`
- 21: `const ALL: [Priority; 5] = [Priority::Low, Priority::Default, Priority::Medium, Priority::High, Priority::Critical];`
- 22: `pub fn title(&self) -> &'static str {`
- 28: `pub fn next(self) -> Self { let i = Self::ALL.iter().position(|p| *p == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }`
- 29: `pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|p| *p == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }`
- 30: `pub fn color(&self) -> Color {`
- 39: `impl From<Priority> for String{`
- 40: `fn from(value: Priority) -> Self {`
- 52: `impl From<String> for Priority{`
- 53: `fn from(value: String) -> Self {`
- 66: `impl Display for Priority{`
- 67: `fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {`
- 80: `pub enum Mood {`
- 89: `impl Mood {`
- 90: `pub const ALL: [Mood; 6] = [Mood::Happy, Mood::Neutral, Mood::Sad, Mood::Angry, Mood::Excited, Mood::Tired];`
- 91: `pub fn title(&self) -> &'static str {`
- 101: `pub fn next(self) -> Self { let i = Self::ALL.iter().position(|m| *m == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }`
- 102: `pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|m| *m == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }`
- 106: `impl From<String> for Mood{`
- 107: `fn from(value: String) -> Self {`
- 121: `impl From<Mood> for String{`
- 122: `fn from(value: Mood) -> Self {`
- 138: `pub enum MyColor {`
- 158: `impl MyColor{`
- 159: `pub fn new(r:u8,g:u8,b:u8) -> Self{`
- 163: `pub fn rgb_str(&self) -> String{`
- 185: `pub fn get_rgb(&self) -> (u8,u8,u8){`
- 209: `pub fn channel(&self, chan:Color_channel) -> u8 {`
- 237: `pub fn with_channel(&self,chan:Color_channel,v:u8) -> MyColor{`
- 265: `pub fn to_color(&self) -> Color{`
- 292: `impl From<String> for MyColor{`
- 293: `fn from(value: String) -> Self {`
- 324: `pub struct Tag {`
- 329: `impl Tag{`
- 330: `pub fn new(name:String,color:Option<MyColor>)-> Self{`
- 336: `pub enum Duration{`
- 350: `impl Duration{`
- 352: `pub fn from_raw_str(dur:&str) ->Self{`
- 410: `const KIND_COUNT: usize = 9;`
- 412: `fn kind_idx(&self) -> usize {`
- 420: `fn from_kind_idx(idx: usize, val: u16) -> Self {`
- 434: `fn value(&self) -> u16 {`
- 442: `pub fn next_kind(self) -> Self { Self::from_kind_idx((self.kind_idx() + 1) % Self::KIND_COUNT, self.value().max(1)) }`
- 443: `pub fn prev_kind(self) -> Self { Self::from_kind_idx((self.kind_idx() + Self::KIND_COUNT - 1) % Self::KIND_COUNT, self.value().max(1)) }`
- 444: `pub fn bump_value(self, delta: i32) -> Self { let v = (self.value() as i32 + delta).max(1) as u16; Self::from_kind_idx(self.kind_idx(), v) }`
- 445: `pub fn title(&self) -> String {`
- 458: `pub fn approx_days(&self) -> i64 {`
- 475: `pub enum Frequency{`
- 488: `impl Frequency{`
- 490: `pub fn from_raw_str(freq:&str)  -> Self{`
- 517: `const KIND_COUNT: usize = 10;`
- 518: `fn kind_idx(&self) -> usize {`
- 526: `fn from_kind_idx(idx: usize, val: u16) -> Self {`
- 541: `fn value(&self) -> u16 {`
- 550: `pub fn next_kind(self) -> Self { Self::from_kind_idx((self.kind_idx() + 1) % Self::KIND_COUNT, self.value().max(1)) }`
- 551: `pub fn prev_kind(self) -> Self { Self::from_kind_idx((self.kind_idx() + Self::KIND_COUNT - 1) % Self::KIND_COUNT, self.value().max(1)) }`
- 552: `pub fn bump_value(self, delta: i32) -> Self {`
- 556: `pub fn title(&self) -> String {`
- 573: `pub fn period_seconds(&self) -> Option<i64> {`
- 592: `impl From<Frequency> for String{`
- 593: `fn from(value: Frequency) -> Self {`
- 614: `impl From<Duration> for String{`
- 615: `fn from(value: Duration) -> Self {`
- 635: `pub enum Txn_Type{`
- 641: `impl From<Txn_Type> for String{`
- 642: `fn from(value: Txn_Type) -> Self {`
- 652: `impl From<String> for Txn_Type{`
- 653: `fn from(value: String) -> Self {`
- 663: `impl Txn_Type {`
- 664: `const ALL: [Txn_Type; 3] = [Txn_Type::CREDIT, Txn_Type::DEBIT, Txn_Type::BLOCKED];`
- 665: `pub fn next(self) -> Self { let i = Self::ALL.iter().position(|t| *t == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }`
- 666: `pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|t| *t == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }`
- 667: `pub fn title(&self) -> &'static str {`
- 670: `pub fn color(&self) -> ratatui::style::Color {`

### `src/model/mod.rs`
- 1: `pub mod journal;`
- 2: `pub mod notes;`
- 3: `pub mod todo;`
- 4: `pub mod meta;`
- 5: `pub mod app;`
- 6: `pub mod calendar;`
- 7: `pub mod finance;`
- 8: `pub mod pomodero;`

### `src/model/notes.rs`
- 3: `pub mod Note{`
- 12: `pub struct Note_task {`
- 25: `impl Note_task{`
- 26: `pub fn new(title:Option<String>,content: Option<String>,pinned: bool,favorite:bool,tags:Option<Vec<Tag>>,part_of: Option<String>,topic:Option<String>) -> Note_task{`
- 29: `pub fn update(&mut self,title:Option<String>,content: Option<String>,favorite:bool,pinned: bool,tags: Option<Vec<Tag>>,member:Option<String>,topic:Option<String>){`
- 47: `pub fn add_tag(&mut self,t:Tag) {`
- 51: `pub fn add_tags(&mut self,t:Vec<Tag>) {`

### `src/model/pomodero.rs`
- 1: `pub mod Pomodero{`
- 5: `pub struct Pomodero{`
- 14: `impl Default for Pomodero{`
- 15: `fn default() -> Self {`
- 20: `impl Pomodero{`
- 22: `pub fn format_time_left(&self) -> String {`
- 36: `pub fn new(duration:usize,fmt:Option<String>,color:Option<MyColor>) ->Self{`

### `src/model/todo.rs`
- 3: `pub mod Todo{`
- 11: `pub struct Todo_task {`
- 25: `impl Todo_task{`
- 26: `pub fn new(title:String,desc:Option<String>,prio:Option<Priority>,due_date:Option<DateTime<Utc>>,tags:Vec<Tag>,topic:Option<String>,member:Option<String>) -> Todo_task{`
- 42: `pub fn update(&mut self,title:Option<String>,desc: Option<String>,status:bool,prio: Priority,due: Option<DateTime<Utc>>,tags: Option<Vec<Tag>>,member:Option<String>,topic:Option<String>){`
- 58: `pub fn add_tag(&mut self,t:Tag) {`
- 61: `pub fn add_tags(&mut self,t:Vec<Tag>) {`

### `src/render/calendar_render.rs`
- 1: `pub mod Render{`
- 8: `pub fn render_calendar(f: &mut Frame, area: Rect, app: &App) {`
- 15: `fn render_calendar_grid(f: &mut Frame, area: Rect, app: &App) {`
- 58: `fn render_calendar_day_panel(f: &mut Frame, area: Rect, app: &App) {`
- 84: `fn render_calendar_edit(f: &mut Frame, area: Rect, app: &App) {`
- 112: `fn render_calendar_field(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color,color2: Color) {`
- 117: `fn render_calendar_picker(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color) {`
- 122: `fn render_calendar_date_field(f: &mut Frame, area: Rect, app: &App) {`
- 133: `fn render_calendar_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color,color2: Color) {`

### `src/render/general_render.rs`
- 1: `pub mod Render{`
- 13: `pub fn big_digit_rows(c: char) -> [&'static str; 5] {`
- 30: `pub fn render_color_swatch(f: &mut Frame, area: Rect, color: Option<MyColor>) {`
- 37: `pub fn render_big_time(f: &mut Frame, area: Rect, text: &str, color: Color, bold: bool) {`
- 62: `pub fn enabled_line(label: &str, enabled: bool, focused: bool,app:&App) -> Line<'static> {`
- 79: `pub fn render_theme_component_list(f: &mut Frame, area: Rect, app: &App) {`
- 102: `pub fn render_color_picker(f: &mut Frame, area: Rect, app: &App) {`
- 140: `pub fn render_channel_field(f: &mut Frame,app:&App, area: Rect, label: &str, buf: &str, focused: bool, color: Color) {`

### `src/render/journal_render.rs`
- 1: `pub mod Render{`
- 10: `pub fn render_journal(f: &mut Frame, area: Rect, app: &App) {`
- 35: `fn render_journal_text_field(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color) {`
- 41: `fn render_journal_mood_field(f: &mut Frame, area: Rect, app: &App) {`
- 51: `fn render_journal_content(f: &mut Frame, area: Rect, app: &App) {`
- 70: `fn render_journal_tag_inputs(f: &mut Frame, area: Rect, app: &App) {`
- 86: `fn render_journal_tag_list(f: &mut Frame, area: Rect, app: &App) {`
- 96: `fn render_journal_member_topic(f: &mut Frame, area: Rect, app: &App) {`
- 105: `fn render_journal_buttons(f: &mut Frame, area: Rect, app: &App) {`
- 115: `fn render_journal_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color) {`
- 122: `fn render_journal_list(f: &mut Frame, area: Rect, app: &App) {`

### `src/render/ledger_render.rs`
- 1: `pub mod Render{`
- 11: `pub fn render_ledger(f: &mut Frame, area: Rect, app: &App) {`
- 20: `fn render_ledger_list(f: &mut Frame, area: Rect, app: &App) {`
- 67: `fn render_ledger_edit(f: &mut Frame, area: Rect, app: &App) {`
- 93: `fn render_ledger_field(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color) {`
- 98: `fn render_ledger_amount_field(f: &mut Frame, area: Rect, app: &App) {`
- 108: `fn render_ledger_txn_type_field(f: &mut Frame, area: Rect, app: &App) {`
- 116: `fn render_ledger_frequency_field(f: &mut Frame, area: Rect, app: &App) {`
- 124: `fn render_ledger_txn_time_field(f: &mut Frame, area: Rect, app: &App) {`
- 135: `fn render_ledger_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color) {`

### `src/render/mod.rs`
- 1: `pub mod journal_render;`
- 2: `pub mod note_render;`
- 3: `pub mod pomo_render;`
- 4: `pub mod setting_render;`
- 5: `pub mod todo_render;`
- 6: `pub mod general_render;`
- 7: `pub mod ledger_render;`
- 8: `pub mod calendar_render;`

### `src/render/note_render.rs`
- 1: `pub mod Render{`
- 10: `pub fn render_notes(f: &mut Frame, area: Rect, app: &App) {`
- 17: `fn render_note_list(f: &mut Frame, area: Rect, app: &App) {`
- 49: `fn render_note_edit(f: &mut Frame, area: Rect, app: &App) {`
- 92: `fn render_note_field(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color) {`
- 97: `fn render_note_pin_fav_row(f: &mut Frame, area: Rect, app: &App) {`
- 114: `fn render_note_content(f: &mut Frame, area: Rect, app: &App) {`
- 133: `fn render_note_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color) {`

### `src/render/pomo_render.rs`
- 1: `pub mod Render{`
- 13: `pub fn render_pomodoro(f: &mut Frame, area: Rect, app: &App) {`
- 31: `fn render_pomo_wheels(f: &mut Frame, area: Rect, app: &App) {`
- 70: `fn render_pomo_running(f: &mut Frame, area: Rect, app: &App) {`
- 112: `fn render_pomo_wheel(f: &mut Frame, area: Rect, label: &str, value: i64, modulus: i64, focused: bool, color: Color) {`
- 134: `fn render_pomo_buttons(f: &mut Frame, area: Rect, app: &App) {`
- 160: `fn render_pomo_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color) {`

### `src/render/setting_render.rs`
- 1: `pub mod Render{`
- 12: `pub fn render_settings(f: &mut Frame, area: Rect, app: &App) {`
- 28: `fn render_general_settings_fields(f: &mut Frame, area: Rect, app: &App) {`

### `src/render/todo_render.rs`
- 1: `pub mod Render{`
- 15: `pub fn render_todo(f: &mut Frame, area: Rect, app: &App) {`
- 22: `fn render_todo_list(f: &mut Frame, area: Rect, app: &App) {`
- 66: `fn render_todo_edit(f: &mut Frame, area: Rect, app: &App) {`
- 112: `fn render_todo_field(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color) {`
- 117: `fn render_todo_status_field(f: &mut Frame, area: Rect, app: &App) {`
- 126: `fn render_todo_priority_field(f: &mut Frame, area: Rect, app: &App) {`
- 134: `fn render_todo_due_field(f: &mut Frame, area: Rect, app: &App) {`
- 145: `fn render_todo_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color) {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 17 bytes; 3 lines; SHA-256 `077b58520064202ef7ed6c20b20d23ed095cb8e6fc61c832fc1d04abe8f390e4`.

```text
target/

target/
```

### `Cargo.toml`

- 710 bytes; 26 lines; SHA-256 `da4d747702f478feafcb09dad0ae840c4df846543eea5fee5d8b4027f43aabd2`.

```toml
[package]
name = "Ratatoskr"
description = ""
version = "0.1.0"
edition = "2024" 
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
ratatui = "0.29"
crossterm = "0.29"
mysql = { version = "26", features = ["chrono"] }
uuid = { version = "1", features = ["v7","v4","serde"] }
chrono = { version = "0.4", features = ["serde"] }
colored = "3"
serde = { version = "1", features = ["derive"] }
serde_json = "1"
reqwest = { version = "0.12", features = ["json","rustls-tls"] }
tokio = { version = "1", features = ["full"] }
once_cell = "1"
rust_decimal = { version = "1", features = ["serde"] }
anyhow = "1"
ropey = "1.6"                 
unicode-segmentation = "1.11"
signal-hook = "0.3"
ctrlc = "3"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,030 bytes; 674 lines; SHA-256 `df4ba7da593499395d28eee6bbd4ec4c13a86a2bea9c7847a9902f28e9ae03b1`.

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

Ratatoskr :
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

    Ratatoskr Copyright (C) 2026 Ihit R Acharya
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

- 9,852 bytes; 348 lines; SHA-256 `096249975d6df0247cf9ada3a97d19e4164f6db4955332c4ddf0f86572c7eabc`.

````md
# Ratatoskr

A comprehensive terminal-based personal productivity application built in Rust. Ratatoskr provides a unified interface for managing journals, notes, todos, calendar events, finances, and pomodoro sessions with MySQL database persistence.

## Why Ratatoskr?

Ratatoskr was created to provide a keyboard-driven, terminal-native alternative to fragmented productivity tools. It combines multiple productivity features into a single, fast, and efficient TUI application:

- **Unified Workspace**: Manage journals, notes, todos, calendar events, and finances in one place
- **Terminal-Native**: Built for developers and power users who prefer keyboard-driven workflows
- **Database Persistence**: All data stored in MySQL for reliability and queryability
- **Offline-First**: Core functionality works without internet (currency conversion requires network)
- **Vim-Style Editing**: Optional Vim mode for efficient text editing
- **Tag System**: Organize content across all modules with a unified tagging system
- **Pomodoro Timer**: Built-in focus timer with customizable settings
- **Multi-Currency Support**: Automatic currency conversion for financial tracking

## Features

- **Journal**: Write and organize journal entries with mood tracking, members, and topics
- **Notes**: Create, pin, and favorite notes with rich tagging support
- **Todos**: Manage tasks with priorities, due dates, completion tracking, and escalation
- **Calendar**: Schedule events with duration, frequency, and color coding
- **Finance**: Track income/expenses with ledger, recurrence, and multi-currency support
- **Pomodoro**: Focus timer with customizable duration and break settings
- **Settings**: Customize themes, editor modes, and application preferences
- **Tag System**: Unified tagging across all content types with color coding

## Dependencies

### System Requirements

- **Rust**: Edition 2024 (use latest stable Rust toolchain)
- **MySQL**: MySQL 5.7+ or MariaDB 10.3+ for data persistence
- **Linux**: Currently optimized for Linux environments

### Rust Dependencies

```toml
ratatui = "0.29"          # TUI framework
crossterm = "0.29"        # Terminal handling
mysql = "26"              # MySQL database driver
uuid = "1"                # UUID generation
chrono = "0.4"            # Date/time handling
colored = "3"             # Terminal colors
serde = "1"               # Serialization
serde_json = "1"          # JSON support
reqwest = "0.12"          # HTTP client (currency API)
tokio = "1"               # Async runtime
once_cell = "1"           # Lazy static initialization
rust_decimal = "1"        # Precise decimal arithmetic
anyhow = "1"              # Error handling
ropey = "1.6"             # Text editing with rope data structure
unicode-segmentation = "1.11"  # Unicode text handling
signal-hook = "0.3"       # Signal handling
ctrlc = "3"               # Ctrl+C handler
```

## Installation

### Prerequisites

1. **Install Rust** (if not already installed):
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

2. **Install MySQL**:
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install mysql-server

# Fedora/RHEL
sudo dnf install mysql-server

# macOS
brew install mysql
```

3. **Start MySQL Service**:
```bash
sudo systemctl start mysql
# or
sudo service mysql start
```

### Build from Source

```bash
# Clone the repository
git clone <repository-url>
cd Ratatoskr

# Build the project
cargo build --release

# The binary will be available at target/release/Ratatoskr
```

### Install System-wide (Optional)

```bash
cargo install --path .
```

## Configuration

### Database Setup

1. **Create a MySQL database**:
```bash
mysql -u root -p
```

```sql
CREATE DATABASE mydb;
CREATE USER 'ratatoskr'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON mydb.* TO 'ratatoskr'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

2. **Set environment variables** (optional, can use CLI args instead):
```bash
export DB_USER=ratatoskr
export DB_PASSWD=your_password
```

### Settings File

Create a JSON settings file (e.g., `settings.json`) to customize the application:

```json
{
  "theme": {
    "primary": "#FF0000",
    "secondary": "#00FF00",
    "background": "#000000",
    "foreground": "#FFFFFF"
  },
  "editor": {
    "mode": "vim",
    "autosave_duration": 300
  },
  "pomodoro": {
    "work_duration": 25,
    "break_duration": 5
  }
}
```

## Usage

### Basic Usage

```bash
# Run with default settings (connects to localhost:3306, database: mydb, user: root)
./target/release/Ratatoskr

# Run with custom database connection
./target/release/Ratatoskr --url="mysql://user:password@localhost:3306/mydb"

# Run with environment variables
DB_USER=myuser DB_PASSWD=mypass ./target/release/Ratatoskr

# Run with custom settings file
./target/release/Ratatoskr --settings=settings.json

# Clear all database tables (WARNING: deletes all data)
./target/release/Ratatoskr --clear

# Debug mode (prints CLI arguments)
./target/release/Ratatoskr --debug
```

### Command-Line Arguments

| Argument | Short | Description |
|----------|-------|-------------|
| `--help` | `-h` | Show usage information |
| `--debug` | `-d` | Enable debug mode |
| `--url=<URL>` | `-u=<URL>` | MySQL connection URL |
| `--port=<PORT>` | `-p=<PORT>` | MySQL port (default: 3306) |
| `--database=<DB>` | `-db=<DB>` | Database name (default: mydb) |
| `--settings=<FILE>` | `-s=<FILE>` | Settings file path |
| `--clear` | `-c` | Clear all database tables |

### Keyboard Shortcuts

#### Navigation
- `Tab` / `Shift+Tab`: Switch between pages
- `Alt+↓` / `Alt+↑`: Navigate within a page
- `q`: Quit from Home page

#### Editor Modes
- `F2`: Toggle between Normal and Vim editor mode

#### Page-Specific Shortcuts
- **Home**: View summary and balance information
- **Journal**: Create/edit journal entries with mood tracking
- **Note**: Manage notes with pin/favorite functionality
- **Todo**: Track tasks with priorities and due dates
- **Calendar**: Schedule events with recurrence
- **Finance**: Manage ledger with currency conversion
- **Pomodoro**: Use focus timer with work/break cycles
- **Settings**: Customize themes and preferences

## Examples

### Example 1: First Run Setup

```bash
# Start MySQL
sudo systemctl start mysql

# Create database
mysql -u root -p -e "CREATE DATABASE ratatoskr_db;"

# Run Ratatoskr
./target/release/Ratatoskr --database=ratatoskr_db

# The application will automatically create required tables on first run
```

### Example 2: Using with Docker MySQL

```bash
# Start MySQL in Docker
docker run --name ratatoskr-mysql \
  -e MYSQL_ROOT_PASSWORD=rootpassword \
  -e MYSQL_DATABASE=ratatoskr_db \
  -p 3306:3306 \
  -d mysql:latest

# Wait for MySQL to start, then run Ratatoskr
./target/release/Ratatoskr \
  --url="mysql://root:rootpassword@localhost:3306/ratatoskr_db"
```

### Example 3: Custom Configuration

```bash
# Create settings file
cat > my_settings.json << EOF
{
  "theme": {
    "primary": "#00FF00",
    "secondary": "#0000FF"
  },
  "pomodoro": {
    "work_duration": 30,
    "break_duration": 10
  }
}
EOF

# Run with custom settings
./target/release/Ratatoskr --settings=my_settings.json
```

### Example 4: Development Workflow

```bash
# Run in debug mode for development
cargo run -- --debug

# Run tests
cargo test

# Check for warnings
cargo check

# Format code
cargo fmt

# Build release binary
cargo build --release
```

## Database Schema

The application automatically creates the following tables on first run:

- `tags`: Stores tag names and colors
- `Journal_tasks`: Journal entries with mood, member, and topic
- `Journal_task_tags`: Many-to-many relationship between journals and tags
- `Note_tasks`: Notes with pin/favorite status
- `Note_task_tags`: Many-to-many relationship between notes and tags
- `Todo_tasks`: Todo items with status, priority, and due dates
- `Todo_task_tags`: Many-to-many relationship between todos and tags
- `Ledger`: Financial transactions with amount, type, and frequency
- `Calendar`: Calendar events with duration and recurrence

See `src/schema.txt` for the complete SQL schema.

## Architecture

The project is organized into the following modules:

- `main.rs`: Application entry point and terminal setup
- `db.rs`: MySQL database operations and persistence
- `model/`: Data models for each feature (app, journal, notes, todo, calendar, finance, pomodoro, meta)
- `render/`: TUI rendering logic for each page
- `input/`: Input handling and keyboard/mouse events
- `helper.rs`: CLI argument parsing and helper functions
- `conversion.rs`: Currency conversion using external API
- `tree.rs`: Tree data structure utilities

## License

This project is licensed under GPL-3.0-only. See the LICENSE file for details.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Troubleshooting

### MySQL Connection Issues

If you encounter connection errors:
1. Verify MySQL is running: `sudo systemctl status mysql`
2. Check credentials and database name
3. Ensure the user has proper privileges
4. Test connection: `mysql -u user -p -h localhost database`

### Terminal Display Issues

If the TUI doesn't display correctly:
1. Ensure your terminal supports UTF-8
2. Try resizing your terminal window
3. Check that your terminal supports mouse events if using mouse navigation

### Currency Conversion

Currency conversion requires internet access to fetch rates from `https://api.frankfurter.app`. If offline, the application will still function but currency conversion may use stale rates.

## Future Enhancements

Potential features for future versions:
- Export/import functionality
- Cloud sync support
- Additional database backends (PostgreSQL, SQLite)
- Plugin system
- Mobile companion app
- Advanced search and filtering
- Data visualization and reports
````

### `settings.json`

- 894 bytes; 46 lines; SHA-256 `d07dabea8546262ef39ffc0df98b87d60c7ebc79e31ef068727b93ccdb287134`.

```json
{
  "color_picker": {
    "selected": "R",
    "component": "Primary",
    "buffers": [
      "20",
      "200",
      "200"
    ]
  },
  "theme": {
    "primary": {
      "RGB": [
        20,
        200,
        200
      ]
    },
    "secondary": "White",
    "accent": "BrightCyan",
    "success": "BrightGreen",
    "warning": "BrightYellow",
    "error": "BrightRed",
    "fontfg": "BrightWhite",
    "fontbg": "Black"
  },
  "autosave": true,
  "autosave_freq": 7230,
  "vim_mode": true,
  "confirm_delete": true,
  "date_format": "dd-mm-yyyy",
  "timezone": "Utc",
  "autocomplete": true,
  "currency": "INR",
  "settings_ui": {
    "focus": "ColorPicker",
    "autosave_freq_input": "2hr 30sec",
    "autosave_freq_valid": true,
    "autocomplete": false,
    "vim_mod": false,
    "confirm_delete": false,
    "date_fmt": "",
    "date_valid": false,
    "timezone_input": "UTC"
  }
}
```

### `src/conversion.rs`

- 1,004 bytes; 45 lines; SHA-256 `1ac908a312f72ff718c544ac7457652da0fdc7874dc7563359e41acd1da7e75c`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod Conversion{
use std::{
    collections::HashMap,
    sync::RwLock,
};

use once_cell::sync::Lazy;
use rust_decimal::Decimal;
use serde::Deserialize;

use crate::model::app::App::Currency;

pub static CONVERSION_RATES: Lazy<RwLock<HashMap<Currency, Decimal>>> =
    Lazy::new(|| RwLock::new(HashMap::new()));

#[derive(Debug, Deserialize)]
struct ApiResponse {
    rates: HashMap<String, Decimal>,
}

pub async fn update_exchange_rates() -> anyhow::Result<()> {
    const URL: &str = "https://api.frankfurter.app/latest?from=USD";

    let response = reqwest::get(URL)
        .await?
        .json::<ApiResponse>()
        .await?;

    let mut map = HashMap::new();

    map.insert(Currency::USD, Decimal::ONE);

    for (code, rate) in response.rates {
        if let Ok(currency) = Currency::try_from(code.as_str()) {
            map.insert(currency, rate);
        }
    }

    *CONVERSION_RATES.write().unwrap() = map;

    Ok(())
}
}
```

### `src/db.rs`

- 37,128 bytes; 1,192 lines; SHA-256 `1e28b52f797d0f589933059b74b99f51af4ebd1a51b8ac86a49b7cb4cb412330`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod Database{
use std::collections::HashSet;
use std::str::FromStr;

use chrono::{DateTime, NaiveDateTime, Utc};
use mysql::{
    params,
    prelude::*,
    Pool,
    PooledConn,
    TxOpts,
};

use uuid::Uuid;
use rust_decimal::Decimal;

use crate::model::app::App::Feature_set;
use crate::model::calendar::Calendar::Calendar_task;
use crate::model::journal::Journal::Journal_task;
    use crate::model::meta::Meta::{Duration, Txn_Type};
    use crate::model::meta::Meta::Frequency;

    use crate::model::meta::Meta::{Mood, MyColor, Tag};
use crate::model::notes::Note::Note_task;
use crate::model::todo::Todo::Todo_task;
use crate::model::finance::Finance::{Finance_task, Ledger};
pub struct Database {
    pool: Pool,
}

impl Database {

 //-------------------------------------------------Init APIs----------------------------------------------------
    pub fn new(url: &str) -> mysql::Result<Self> {
        Ok(Self {
            pool: Pool::new(url)?,
        })
    }

    fn conn(&self) -> mysql::Result<PooledConn> {
        self.pool.get_conn()
    }

    pub fn init_dbs(&self) -> mysql::Result<()> {
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
    tx.query_drop("
    CREATE TABLE IF NOT EXISTS tags(
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) UNIQUE NOT NULL,
        color VARCHAR(6) NOT NULL
    );
")?;
tx.query_drop("
    CREATE TABLE IF NOT EXISTS Journal_tasks(
        id CHAR(36) PRIMARY KEY,
        title TEXT NOT NULL,
        content LONGTEXT,
        mood VARCHAR(20),
        created_at DATETIME NOT NULL,
        updated_at DATETIME NOT NULL,
        member VARCHAR(255),
        topic VARCHAR(225)
    );
    ")?;
    
    tx.query_drop("
    CREATE TABLE IF NOT EXISTS Journal_task_tags(
        task_id CHAR(36),
        tag_id INT,
        PRIMARY KEY(task_id,tag_id),
        FOREIGN KEY(task_id) REFERENCES Journal_tasks(id) ON DELETE CASCADE,
        FOREIGN KEY(tag_id) REFERENCES tags(id) ON DELETE CASCADE
    );
")?;

tx.query_drop("

    CREATE TABLE IF NOT EXISTS Note_tasks(
        id CHAR(36) PRIMARY KEY,
        title TEXT NOT NULL,
        content LONGTEXT,
        created_at DATETIME NOT NULL,
        updated_at DATETIME NOT NULL,
        pinned BOOLEAN,
        favorite BOOLEAN,
        member VARCHAR(255),
        topic VARCHAR(225)
    );

    ")?;

    tx.query_drop("

    CREATE TABLE IF NOT EXISTS Note_task_tags(
        task_id CHAR(36),
        tag_id INT,
        PRIMARY KEY(task_id,tag_id),
        FOREIGN KEY(task_id) REFERENCES Note_tasks(id) ON DELETE CASCADE,
        FOREIGN KEY(tag_id) REFERENCES tags(id) ON DELETE CASCADE
    );

")?;

tx.query_drop("
    CREATE TABLE IF NOT EXISTS Todo_tasks(
        id CHAR(36) PRIMARY KEY,
        title TEXT NOT NULL,
        description LONGTEXT,
        status BOOLEAN,
        priority VARCHAR(20),
        due_at DATETIME,
        created_at DATETIME NOT NULL,
        completed_at DATETIME,
        member VARCHAR(255),
        topic VARCHAR(225)
    );

")?;

tx.query_drop("

    CREATE TABLE IF NOT EXISTS Todo_task_tags(
        task_id CHAR(36),
        tag_id INT,
        PRIMARY KEY(task_id,tag_id),
        FOREIGN KEY(task_id) REFERENCES Todo_tasks(id) ON DELETE CASCADE,
        FOREIGN KEY(tag_id) REFERENCES tags(id) ON DELETE CASCADE
    );

")?;

tx.query_drop("

    CREATE TABLE IF NOT EXISTS Ledger(
        id CHAR(36) PRIMARY KEY,
        item TEXT NOT NULL,
        description LONGTEXT,
        amt DECIMAL NOT NULL,
        txn_type TEXT NOT NULL,
        frequency TEXT NOT NULL,
        txn_time DATETIME NOT NULL
    );

")?;

tx.query_drop("

    CREATE TABLE IF NOT EXISTS Calendar(
        id CHAR(36) PRIMARY KEY,
        event TEXT NOT NULL,
        description LONGTEXT,
        duration TEXT,
        frequency TEXT NOT NULL,
        event_date DATETIME NOT NULL,
        color TEXT
    );
    ")?;

        tx.commit()?;

    Ok(())
    }

    pub fn clear(&self) -> mysql::Result<()>{
        let mut conn = self.conn()?;
        let mut tx = conn.start_transaction(TxOpts::default())?;
            tx.exec_drop("DROP TABLE Calendar;",())?;
            tx.exec_drop("DROP TABLE Journal_task_tags;",())?;
            tx.exec_drop("DROP TABLE Journal_tasks;",())?;
            tx.exec_drop("DROP TABLE Ledger;",())?;
            tx.exec_drop("DROP TABLE Note_task_tags;",())?;
            tx.exec_drop("DROP TABLE Note_tasks;",())?;
            tx.exec_drop("DROP TABLE Todo_task_tags;",())?;
            tx.exec_drop("DROP TABLE Todo_tasks;",())?;
            tx.exec_drop("DROP TABLE tags;",())?;
        tx.commit()?;
        Ok(())
    }


    pub fn save_all(&self,features:&Feature_set) -> mysql::Result<()>{
        let mut conn = self.conn()?;
        let mut tx = conn.start_transaction(TxOpts::default())?;
    features.tags.iter().for_each(|x| {
        self.add_tag(&mut tx, x).unwrap();
    });
    
    tx.commit()?;

    features.calendars.iter().for_each(|x| {
        self.add_event(x).unwrap();
    });

    self.save_ledger(&features.finance).unwrap();

    features.journals.iter().for_each(|x| {
        self.save_journal_task(&x).unwrap();
    });

    features.notes.iter().for_each(|x| {
        self.save_note_task(&x).unwrap();
    });

    features.todos.iter().for_each(|x|{
        self.save_todo_task(&x).unwrap();
    });
        


        Ok(())
    }


 //-----------------------------------------------------------------------------------------------------


 //-------------------------------------------------Journal APIs----------------------------------------------------
 
// CREATE TABLE Journal_tasks(
//     id CHAR(36) PRIMARY KEY,
//     title TEXT NOT NULL,
//     content LONGTEXT,
//     mood VARCHAR(20),
//     created_at DATETIME NOT NULL,
//     updated_at DATETIME NOT NULL,
//     member VARCHAR(255)
//     topic VARCHAR(225)
// );
// 
// CREATE TABLE tags(
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     name VARCHAR(255) UNIQUE NOT NULL,
//     color VARCHAR(6) NOT NULL
// );
// 
// CREATE TABLE Journal_task_tags(
//     task_id CHAR(36),
//     tag_id INT,
//     PRIMARY KEY(task_id,tag_id),
//     FOREIGN KEY(task_id) REFERENCES Journal_tasks(id) ON DELETE CASCADE,
//     FOREIGN KEY(tag_id) REFERENCES tags(id) ON DELETE CASCADE
// );





pub fn save_journal_task(&self,task: &Journal_task) -> mysql::Result<()>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
   tx.exec_drop(
            r"
            INSERT INTO Journal_tasks(
                id,
                title,
                content,
                mood,
                created_at,
                updated_at,
                member,
                topic
            )
            VALUES(
                :id,
                :title,
                :content,
                :mood,
                :created,
                :updated,
                :member,
                :topic
            ) ON DUPLICATE KEY UPDATE
                title = VALUES(title),
                content = VALUES(content),
                mood = VALUES(mood),
                updated_at = VALUES(updated_at),
                member = VALUES(member),
                topic = VALUES(topic)
            ",
            params! {
                "id" => task.id.to_string(),
                "title" => &task.title,
                "content" => &task.content,
                "mood" => task.mood.as_ref().map(|m| format!("{:?}",m)),
                "created" => task.created_at.naive_utc(),
                "updated" => task.updated_at.naive_utc(),
                "member" => &task.member,
                "topic" => &task.topic, 
            },
        )?;

        for tag in &task.tags {
            self.add_tag(&mut tx, tag)?;
            let tag_id: u64 = tx.exec_first(
                "SELECT id FROM tags WHERE name=?",
                (&tag.name,),
            )?
            .unwrap();

            tx.exec_drop(
                r"
                INSERT IGNORE INTO Journal_task_tags(
                    task_id,
                    tag_id
                )
                VALUES(
                    ?,
                    ?
                )
                ",
                (
                    task.id.to_string(),
                    tag_id,
                ),
            )?;
        }
        tx.commit()?;
    Ok(())
}

pub fn load_journal_task(&self,jt_id:Uuid) -> mysql::Result<Option<Journal_task>>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
    
    let mut ret = tx.exec_map(r"
    SELECT title,content,mood,created_at,updated_at,member,topic FROM Journal_tasks jt WHERE jt.id = ?;
    ",(jt_id,),|(t,c,m,ca,ua,me,to):(String,String,Option<String>,NaiveDateTime,NaiveDateTime,Option<String>,Option<String>)|{
        let mut k = Journal_task::new(Some(t), Some(c), m.map(Mood::from), None, me, to);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.updated_at = DateTime::<Utc>::from_naive_utc_and_offset(ua, Utc);
        k.id = jt_id;
        k
    })?;
    if ret.is_empty(){
        tx.commit()?;
        return Ok(None);
    } 

    if ret.len() != 1 {
        tx.rollback()?;
        eprintln!("Not Possible all Journal Ids have to be UNIQUE!");
        std::process::exit(2);
    }

    ret[0].tags = self.load_tags(&mut tx, "Journal",jt_id)?;
tx.commit()?;
Ok(Some(ret[0].clone()))
}

pub fn load_all_journal_task(&self) -> mysql::Result<Vec<Journal_task>>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
    
    let mut ret = tx.exec_map(r"
    SELECT id,title,content,mood,created_at,updated_at,member,topic FROM Journal_tasks;
    ",(),|(id,t,c,m,ca,ua,me,to):(String,String,String,Option<String>,NaiveDateTime,NaiveDateTime,Option<String>,Option<String>)|{
        let mut k = Journal_task::new(Some(t), Some(c), m.map(Mood::from), None, me, to);
        k.id = Uuid::parse_str(&id).unwrap();
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.updated_at = DateTime::<Utc>::from_naive_utc_and_offset(ua, Utc);
        k
    })?;
    for k in &mut ret{
        k.tags = self.load_tags(&mut tx,"Journal",k.id)?;
    }


tx.commit()?;
Ok(ret)
}

pub fn find_journals_with_tags(&self,tags:Vec<Tag>) -> mysql::Result<Vec<Journal_task>>{
let mut conn = self.conn()?;
let mut tx = conn.start_transaction(TxOpts::default())?;
let mut ret = vec![];
tags.iter().for_each(|x| {
let mut k = tx.exec_map(
r"
SELECT jt.*
FROM Journal_tasks AS jt
INNER JOIN Journal_task_tags AS jtt
    ON jt.id = jtt.task_id
INNER JOIN tags AS t
    ON jtt.tag_id = t.id
WHERE t.name = ?;
",(&x.name,),|(id,t,c,m,ca,ua,me,to):(String,String,String,Option<String>,NaiveDateTime,NaiveDateTime,Option<String>,Option<String>)|{
        let mut k = Journal_task::new(Some(t), Some(c), m.map(Mood::from), None, me,to);
        k.id = Uuid::parse_str(&id).unwrap();
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.updated_at = DateTime::<Utc>::from_naive_utc_and_offset(ua, Utc);
        k
}).unwrap();
ret.append(&mut k);
});

for k in &mut ret{
    k.tags = self.load_tags(&mut tx, "Journal", k.id)?;
}

tx.commit()?;
Ok(ret)

}

pub fn find_journals_with_member(&self,member:String) -> mysql::Result<Vec<Journal_task>>{
let mut conn = self.conn()?;
let mut tx = conn.start_transaction(TxOpts::default())?;
let mut ret = vec![];
let mut k = tx.exec_map(
r"
SELECT * FROM Journal_tasks t WHERE t.member = ?;
",(&member,),|(id,t,c,m,ca,ua,me,to):(String,String,String,Option<String>,NaiveDateTime,NaiveDateTime,Option<String>,Option<String>)|{
        let mut k = Journal_task::new(Some(t), Some(c), m.map(Mood::from), None, me,to);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.updated_at = DateTime::<Utc>::from_naive_utc_and_offset(ua, Utc);
        k.id = Uuid::parse_str(&id).unwrap();
        k
}).unwrap();
ret.append(&mut k);

for k in &mut ret{
    k.tags = self.load_tags(&mut tx, "Journal", k.id)?;
}

tx.commit()?;
Ok(ret)

}
pub fn find_journals_with_topic(&self,topic:String) -> mysql::Result<Vec<Journal_task>>{
let mut conn = self.conn()?;
let mut tx = conn.start_transaction(TxOpts::default())?;
let mut ret = vec![];
let mut k = tx.exec_map(
r"
SELECT * FROM Journal_tasks t WHERE t.topic = ?;
",(&topic,),|(id,t,c,m,ca,ua,me,to):(String,String,String,Option<String>,NaiveDateTime,NaiveDateTime,Option<String>,Option<String>)|{
        let mut k = Journal_task::new(Some(t), Some(c), m.map(Mood::from), None,me,to);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.updated_at = DateTime::<Utc>::from_naive_utc_and_offset(ua, Utc);
        k.id = Uuid::parse_str(&id).unwrap();
        k
}).unwrap();
ret.append(&mut k);

for k in &mut ret{
    k.tags = self.load_tags(&mut tx, "Journal", k.id)?;
}

tx.commit()?;
Ok(ret)

}


 //-----------------------------------------------------------------------------------------------------

 //-------------------------------------------------Generic APIs----------------------------------------------------
pub fn delete_task(&self,table:&str,id:Uuid) -> mysql::Result<()>{
let mut conn = self.conn()?;
let mut tx = conn.start_transaction(TxOpts::default())?; 
let stmt = format!("DELETE FROM {}_tasks WHERE id = ?",table);
tx.exec_drop(&stmt,(id,))?;
tx.commit()?;
Ok(())
} 


pub fn load_tags(&self,conn: &mut impl Queryable,table:&str,id: Uuid) -> mysql::Result<Vec<Tag>> {
    let stmt = format!(r"
        SELECT t.name,t.color
        FROM tags t
        INNER JOIN {}_task_tags tt
            ON t.id = tt.tag_id
        WHERE tt.task_id = ?
        ",table
 );
    conn.exec_map(stmt,
        (id.to_string(),),
        |(name,color):(String,String)| {
            let r = u8::from_str_radix(&color[0..2], 16).unwrap();
            let g = u8::from_str_radix(&color[2..4], 16).unwrap();
            let b = u8::from_str_radix(&color[4..6], 16).unwrap();
            Tag::new(name, Some(MyColor::RGB(r, g, b)))},
    )
}

pub fn add_tag(&self,conn:&mut impl Queryable,tag: &Tag) -> mysql::Result<()>{
    conn.exec_drop(r"
    INSERT IGNORE INTO tags(name,color) VALUES(?,?);
    ", (&tag.name,tag.color.rgb_str(),))?;
    Ok(())
}

pub fn load_all_tags(&self) -> mysql::Result<Vec<Tag>>{
    let mut conn = self.conn()?;
    let ret = conn.exec_map("SELECT * FROM tags;", (), |(_id,name,color):(i32,String,String)|{
        let (r,g,b) = (&color[0..2],&color[2..4],&color[4..6]);
        Tag::new(name, Some(
            MyColor::RGB(u8::from_str_radix(r, 16).unwrap(), u8::from_str_radix(g, 16).unwrap(), u8::from_str_radix(b, 16).unwrap())
        ))    
    })?;
    Ok(ret)
}




//-----------------------------------------------------------------------------------------------------




 //-------------------------------------------------Notes APIs----------------------------------------------------

//    CREATE TABLE Note_tasks(
//        id CHAR(36) PRIMARY KEY,
//        title TEXT NOT NULL,
//        content LONGTEXT,
//        created_at DATETIME NOT NULL,
//        updated_at DATETIME NOT NULL,
//        pinned BOOLEAN,
//        favorite BOOLEAN
//        member VARCHAR(255)
//        topic VARCHAR(225)
//    );
//    
//     CREATE TABLE tags(
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         name VARCHAR(255) UNIQUE NOT NULL,
//         color VARCHAR(6) NOT NULL
//     );
//
//    CREATE TABLE Note_task_tags(
//        task_id CHAR(36),
//        tag_id INT,
//        PRIMARY KEY(task_id,tag_id),
//        FOREIGN KEY(task_id) REFERENCES Note_tasks(id) ON DELETE CASCADE,
//        FOREIGN KEY(tag_id) REFERENCES tags(id) ON DELETE CASCADE
//    );
//    



pub fn save_note_task(&self,task: &Note_task) -> mysql::Result<()>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
   tx.exec_drop(
            r"
            INSERT INTO Note_tasks(
                id,
                title,
                content,
                created_at,
                updated_at,
                pinned,
                favorite,
                member,
                topic
            )
            VALUES(
                :id,
                :title,
                :content,
                :created,
                :updated,
                :pinned,
                :favorite,
                :member,
                :topic
            ) ON DUPLICATE KEY UPDATE
            title = VALUES(title),
            content = VALUES(content),
            updated_at = VALUES(updated_at),
            pinned = VALUES(pinned),
            favorite = VALUES(favorite),
            member = VALUES(member),
            topic = VALUES(topic)
            ",
            params! {
                "id" => task.id.to_string(),
                "title" => &task.title,
                "content" => &task.content,
                "created" => task.created_at.naive_utc(),
                "updated" => task.updated_at.naive_utc(),
                "pinned" => task.pinned,
                "favorite" => task.favorite ,
                "member" => &task.member,
                "topic" => &task.topic, 
            },
        )?;

        for tag in &task.tags {
            self.add_tag(&mut tx, tag)?;
            let tag_id: u64 = tx.exec_first(
                "SELECT id FROM tags WHERE name=?",
                (&tag.name,),
            )?
            .unwrap();

            tx.exec_drop(
                r"
                INSERT IGNORE INTO Note_task_tags(
                    task_id,
                    tag_id
                )
                VALUES(
                    ?,
                    ?
                )
                ",
                (
                    task.id.to_string(),
                    tag_id,
                ),
            )?;
        }
        tx.commit()?;
    Ok(())
}

pub fn load_note_task(&self,jt_id:Uuid) -> mysql::Result<Option<Note_task>>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
    
    let mut ret = tx.exec_map(r"
    SELECT title,content,created_at,updated_at,pinned,favorite,member,topic FROM Note_tasks jt WHERE jt.id = ?;
    ",(jt_id,),|(t,c,ca,ua,p,f,me,to):(String,String,NaiveDateTime,NaiveDateTime,bool,bool,Option<String>,Option<String>)|{
        let mut k = Note_task::new(Some(t),Some(c), p, f, None, me,to);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.updated_at = DateTime::<Utc>::from_naive_utc_and_offset(ua, Utc);
        k
    })?;
    if ret.is_empty(){
        tx.commit()?;
        return Ok(None);
    } 

    if ret.len() != 1 {
        tx.rollback()?;
        eprintln!("Not Possible all Note Ids have to be UNIQUE!");
        std::process::exit(2);
    }

    ret[0].id = jt_id;
    ret[0].tags = self.load_tags(&mut tx, "Note",jt_id)?;
tx.commit()?;
Ok(Some(ret[0].clone()))
}

pub fn load_all_note_task(&self) -> mysql::Result<Vec<Note_task>>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
    
    let mut ret = tx.exec_map(r"
    SELECT id,title,content,created_at,updated_at,pinned,favorite,member,topic FROM Note_tasks;
    ",(),|(id,t,c,ca,ua,p,f,me,to):(String,String,String,NaiveDateTime,NaiveDateTime,bool,bool,Option<String>,Option<String>)|{
        let mut k = Note_task::new(Some(t),Some(c), p, f, None,me,to);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.updated_at = DateTime::<Utc>::from_naive_utc_and_offset(ua, Utc);
        k.id = Uuid::parse_str(&id).unwrap();
        k
    })?;
    for k in &mut ret{
        k.tags = self.load_tags(&mut tx,"Note",k.id)?;
    }


tx.commit()?;
Ok(ret)
}

pub fn find_notes_with_tags(&self,tags:Vec<Tag>) -> mysql::Result<Vec<Note_task>>{
let mut conn = self.conn()?;
let mut tx = conn.start_transaction(TxOpts::default())?;
let mut ret = vec![];
tags.iter().for_each(|x| {
let mut k = tx.exec_map(
r"
SELECT nt.*
FROM Note_tasks AS nt
INNER JOIN Note_task_tags AS ntt
    ON nt.id = ntt.task_id
INNER JOIN tags AS t
    ON ntt.tag_id = t.id
WHERE t.name = ?;
",(&x.name,),|(id,t,c,ca,ua,p,f,me,to):(String,String,String,NaiveDateTime,NaiveDateTime,bool,bool,Option<String>,Option<String>)|{
        let mut k = Note_task::new(Some(t),Some(c), p, f, None,me,to);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.updated_at = DateTime::<Utc>::from_naive_utc_and_offset(ua, Utc);
        k.id = Uuid::parse_str(&id).unwrap();
        k
}).unwrap();
ret.append(&mut k);
});

for k in &mut ret{
    k.tags = self.load_tags(&mut tx, "Note", k.id)?;
}

tx.commit()?;
Ok(ret)

}

pub fn find_notes_with_member(&self,member:String) -> mysql::Result<Vec<Note_task>>{
let mut conn = self.conn()?;
let mut tx = conn.start_transaction(TxOpts::default())?;
let mut ret = vec![];
let mut k = tx.exec_map(
r"
SELECT * FROM Note_tasks t WHERE t.member = ?;
",(&member,),|(id,t,c,ca,ua,p,f,me,to):(String,String,String,NaiveDateTime,NaiveDateTime,bool,bool,Option<String>,Option<String>)|{
        let mut k = Note_task::new(Some(t),Some(c), p, f, None, me,to);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.updated_at = DateTime::<Utc>::from_naive_utc_and_offset(ua, Utc);
        k.id = Uuid::parse_str(&id).unwrap();
        k
}).unwrap();
ret.append(&mut k);

for k in &mut ret{
    k.tags = self.load_tags(&mut tx, "Note", k.id)?;
}

tx.commit()?;
Ok(ret)

}

pub fn find_notes_with_topic(&self,topic:String) -> mysql::Result<Vec<Note_task>>{
let mut conn = self.conn()?;
let mut tx = conn.start_transaction(TxOpts::default())?;
let mut ret = vec![];
let mut k = tx.exec_map(
r"
SELECT * FROM Note_tasks t WHERE t.topic = ?;
",(&topic,),|(id,t,c,ca,ua,p,f,me,to):(String,String,String,NaiveDateTime,NaiveDateTime,bool,bool,Option<String>,Option<String>)|{
        let mut k = Note_task::new(Some(t),Some(c), p, f, None, me,to);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.updated_at = DateTime::<Utc>::from_naive_utc_and_offset(ua, Utc);
        k.id = Uuid::parse_str(&id).unwrap();
        k
}).unwrap();
ret.append(&mut k);

for k in &mut ret{
    k.tags = self.load_tags(&mut tx, "Note", k.id)?;
}

tx.commit()?;
Ok(ret)
}



 //-----------------------------------------------------------------------------------------------------


 //-------------------------------------------------Todo APIs----------------------------------------------------

//   CREATE TABLE Todo_tasks(
//      id CHAR(36) PRIMARY KEY,
//      title TEXT NOT NULL,
//      description LONGTEXT,
//      status BOOLEAN,
//      priority VARCHAR(20),
//      due_at DATETIME,
//      created_at DATETIME NOT NULL,
//      completed_at DATETIME,
//      member VARCHAR(255)
//      topic VARCHAR(225)
//  );
// 
//  
//  CREATE TABLE tags(
//      id INT AUTO_INCREMENT PRIMARY KEY,
//      name VARCHAR(255) UNIQUE NOT NULL,
//      color VARCHAR(6) NOT NULL
//  );
//  
//  CREATE TABLE Todo_task_tags(
//      task_id CHAR(36),
//      tag_id INT,
//      PRIMARY KEY(task_id,tag_id),
//      FOREIGN KEY(task_id) REFERENCES Todo_tasks(id) ON DELETE CASCADE,
//      FOREIGN KEY(tag_id) REFERENCES tags(id) ON DELETE CASCADE
//  );
//  

pub fn save_todo_task(&self,task: &Todo_task) -> mysql::Result<()>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
   tx.exec_drop(
            r"
            INSERT INTO Todo_tasks(
                id,
                title,
                description,
                status,
                priority,
                due_at,
                created_at,
                completed_at,
                member,
                topic
            )
            VALUES(
                :id,
                :title,
                :description,
                :status,
                :priority,
                :due_at,
                :created_at,
                :completed_at,
                :member,
                :topic
            ) ON DUPLICATE KEY UPDATE
                title = VALUES(title),
                description = VALUES(description),
                status = VALUES(status),
                priority = VALUES(priority),
                due_at = VALUES(due_at),
                completed_at = VALUES(completed_at),
                member = VALUES(member),
                topic = VALUES(topic)
                        ",
            params! {
                "id" => task.id.to_string(),
                "title" => &task.title,
                "description" => &task.description,
                "status" => &task.status,
                "priority" => &format!("{}",task.priority),
                "due_at" => task.due_date.map(|d| d.naive_utc()),
                "created_at" => task.created_at.naive_utc(),
                "completed_at" => task.completed_at.map(|d| d.naive_utc()),
                "member" => &task.member,
                "topic" => &task.topic, 
            },
        )?;

        for tag in &task.tags {
            self.add_tag(&mut tx, tag)?;
            let tag_id: u64 = tx.exec_first(
                "SELECT id FROM tags WHERE name=?",
                (&tag.name,),
            )?
            .unwrap();

            tx.exec_drop(
                r"
                INSERT IGNORE INTO Todo_task_tags(
                    task_id,
                    tag_id
                )
                VALUES(
                    ?,
                    ?
                )
                ",
                (
                    task.id.to_string(),
                    tag_id,
                ),
            )?;
        }
        tx.commit()?;
    Ok(())
}

pub fn load_todo_task(&self,jt_id:Uuid) -> mysql::Result<Option<Todo_task>>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
    
    let mut ret = tx.exec_map(r"
    SELECT * FROM Todo_tasks jt WHERE jt.id = ?;
    ",(jt_id,),|(id,t,d,s,p,da,ca,cpa,me,to):(String,String,String,bool,String,Option<NaiveDateTime>,NaiveDateTime,Option<NaiveDateTime>,Option<String>,Option<String>)|{
        let mut k = Todo_task::new(t, Some(d), Some(p.into()),None,vec![],to,me);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.due_date = da.map(|d| DateTime::<Utc>::from_naive_utc_and_offset(d, Utc));
        k.completed_at = cpa.map(|d| DateTime::<Utc>::from_naive_utc_and_offset(d, Utc));
        k.status = s;
        k.id = Uuid::parse_str(&id).unwrap();
        k
    })?;
    if ret.is_empty(){
        tx.commit()?;
        return Ok(None);
    } 

    if ret.len() != 1 {
        tx.rollback()?;
        eprintln!("Not Possible all Todo Ids have to be UNIQUE!");
        std::process::exit(2);
    }

    ret[0].tags = self.load_tags(&mut tx, "Todo",jt_id)?;
tx.commit()?;
Ok(Some(ret[0].clone()))
}

pub fn load_all_todo_task(&self) -> mysql::Result<Vec<Todo_task>>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
    
    let mut ret = tx.exec_map(r"
    SELECT * FROM Todo_tasks;
    ",(),|(id,t,d,s,p,da,ca,cpa,me,to):(String,String,String,bool,String,Option<NaiveDateTime>,NaiveDateTime,Option<NaiveDateTime>,Option<String>,Option<String>)|{
        let mut k = Todo_task::new(t, Some(d), Some(p.into()),None,vec![],to,me);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.due_date = da.map(|d| DateTime::<Utc>::from_naive_utc_and_offset(d, Utc));
        k.completed_at = cpa.map(|d| DateTime::<Utc>::from_naive_utc_and_offset(d, Utc));
        k.status = s;
        k.id = Uuid::parse_str(&id).unwrap();
        k
    })?;
    for k in &mut ret{
        k.tags = self.load_tags(&mut tx,"Todo",k.id)?;
    }

tx.commit()?;
Ok(ret)
}

pub fn find_todo_with_tags(&self,tags:Vec<Tag>) -> mysql::Result<Vec<Todo_task>>{
let mut conn = self.conn()?;
let mut tx = conn.start_transaction(TxOpts::default())?;
let mut ret = vec![];
tags.iter().for_each(|x| {
let mut k = tx.exec_map(
r"
SELECT tt.*
FROM Todo_tasks AS tt
INNER JOIN Todo_task_tags AS ttt
    ON tt.id = ttt.task_id
INNER JOIN tags AS t
    ON ttt.tag_id = t.id
WHERE t.name = ?;
",(&x.name,),|(id,t,d,s,p,da,ca,cpa,me,to):(String,String,String,bool,String,Option<NaiveDateTime>,NaiveDateTime,Option<NaiveDateTime>,Option<String>,Option<String>)|{
        let mut k = Todo_task::new(t, Some(d), Some(p.into()),None,vec![],to,me);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.due_date = da.map(|d| DateTime::<Utc>::from_naive_utc_and_offset(d, Utc));
        k.completed_at = cpa.map(|d| DateTime::<Utc>::from_naive_utc_and_offset(d, Utc));
        k.status = s;
        k.id = Uuid::parse_str(&id).unwrap();
        k
}).unwrap();
ret.append(&mut k);
});

for k in &mut ret{
    k.tags = self.load_tags(&mut tx, "Todo", k.id)?;
}

tx.commit()?;
Ok(ret)

}

pub fn find_todos_with_member(&self,member:String) -> mysql::Result<Vec<Todo_task>>{
let mut conn = self.conn()?;
let mut tx = conn.start_transaction(TxOpts::default())?;
let mut ret = vec![];
let mut k = tx.exec_map(
r"
SELECT * FROM Todo_tasks t WHERE t.member = ?;
",(&member,),|(id,t,d,s,p,da,ca,cpa,me,to):(String,String,String,bool,String,Option<NaiveDateTime>,NaiveDateTime,Option<NaiveDateTime>,Option<String>,Option<String>)|{
        let mut k = Todo_task::new(t, Some(d), Some(p.into()),None,vec![],to,me);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.due_date = da.map(|d| DateTime::<Utc>::from_naive_utc_and_offset(d, Utc));
        k.completed_at = cpa.map(|d| DateTime::<Utc>::from_naive_utc_and_offset(d, Utc));
        k.status = s;
        k.id = Uuid::parse_str(&id).unwrap();
        k
}).unwrap();
ret.append(&mut k);

for k in &mut ret{
    k.tags = self.load_tags(&mut tx, "Todo", k.id)?;
}

tx.commit()?;
Ok(ret)

}

pub fn find_todos_with_topic(&self,topic:String) -> mysql::Result<Vec<Todo_task>>{
let mut conn = self.conn()?;
let mut tx = conn.start_transaction(TxOpts::default())?;
let mut ret = vec![];
let mut k = tx.exec_map(
r"
SELECT * FROM Todo_tasks t WHERE t.topic = ?;
",(&topic,),|(id,t,d,s,p,da,ca,cpa,me,to):(String,String,String,bool,String,Option<NaiveDateTime>,NaiveDateTime,Option<NaiveDateTime>,Option<String>,Option<String>)|{
        let mut k = Todo_task::new(t, Some(d), Some(p.into()),None,vec![],to,me);
        k.created_at = DateTime::<Utc>::from_naive_utc_and_offset(ca, Utc);
        k.due_date = da.map(|d| DateTime::<Utc>::from_naive_utc_and_offset(d, Utc));
        k.completed_at = cpa.map(|d| DateTime::<Utc>::from_naive_utc_and_offset(d, Utc));
        k.status = s;
        k.id = Uuid::parse_str(&id).unwrap();
        k
}).unwrap();
ret.append(&mut k);

for k in &mut ret{
    k.tags = self.load_tags(&mut tx, "Todo", k.id)?;
}

tx.commit()?;
Ok(ret)
}

 //-----------------------------------------------------------------------------------------------------

//------------------------------------------------ LEDGER -----------------------------------------------------

//
//  CREATE TABLE Ledger(
//      id CHAR(36) PRIMARY KEY,
//      item TEXT NOT NULL,
//      description LONGTEXT,
//      txn_type TEXT NOT NULL,
//      amt DECIMAL NOT NULL,
//      frequency TEXT NOT NULL,
//      txn_time DATETIME NOT NULL,
//  );

pub fn save_ledger(&self,ledger:&Ledger) -> mysql::Result<()>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
    ledger.retrive_txn().iter().for_each(|x| {
        tx.exec_drop("INSERT INTO Ledger(
            id,
            item,
            description,
            txn_type,
            amt,
            frequency,
            txn_time
        )
        VALUES(
            :id,
            :item,
            :description,
            :txn_type,
            :amt,
            :frequency,
            :txn_time
        )", params! {
            "id" =>x.get_id(),
            "item" =>&x.get_item(),
            "description" =>&x.get_desc(),
            "amt" =>&x.get_amnt().to_string(),
            "txn_type" =>String::from(x.get_txn_type()),
            "frequency" =>String::from(x.get_freq()),
            "txn_time" =>x.get_txn_time().naive_utc(),
        }).unwrap();
    });
   tx.commit()?; 
    Ok(())
}

pub fn save_ledger_txn(&self, x: &Finance_task) -> mysql::Result<()> {
       let mut conn = self.conn()?;
       conn.exec_drop("INSERT INTO Ledger(id,item,description,txn_type,amt,frequency,txn_time)
           VALUES(:id,:item,:description,:txn_type,:amt,:frequency,:txn_time)
           ON DUPLICATE KEY UPDATE item=VALUES(item), description=VALUES(description),
               txn_type=VALUES(txn_type), amt=VALUES(amt), frequency=VALUES(frequency), txn_time=VALUES(txn_time)",
           params! {
               "id" => x.get_id().to_string(),
               "item" => x.get_item(),
               "description" => x.get_desc(),
               "txn_type" => String::from(x.get_txn_type()),
               "amt" => x.get_amnt().to_string(),
               "frequency" => String::from(x.get_freq()),
               "txn_time" => x.get_txn_time().naive_utc(),
           })?;
       Ok(())
   }


    pub fn unblock(&self,id:Uuid) ->mysql::Result<()>{
        let mut conn = self.conn()?;
        let mut tx = conn.start_transaction(TxOpts::default())?;
        tx.exec_drop("UPDATE Ledger SET txn_type=? WHERE id = ?;", (String::from(Txn_Type::CREDIT), id.to_string()))?;
        tx.commit()?;
        Ok(())
    }

    pub fn load_ledger(&self) -> mysql::Result<Ledger>{
        let mut conn = self.conn()?;
        let mut tx = conn.start_transaction(TxOpts::default())?;
        let ret = Ledger::from_txns(tx.exec_map("
        SELECT * FROM Ledger;
        ", (), |(id,item,desc,amt,txn_type,freq,txn_time):(String,String,String,String,String,String,NaiveDateTime)|{
            let mut k =Finance_task::new(item, Some(desc), Txn_Type::from(txn_type), Decimal::from_str_exact(&amt).unwrap(), Some(Frequency::from_raw_str(&freq)));
            k.txn_time = DateTime::<Utc>::from_naive_utc_and_offset(txn_time,Utc);
            k.set_id(Uuid::from_str(&id).unwrap());
            k

        })?);
        
        tx.commit()?;
        Ok(ret)
    }



 //-----------------------------------------------------------------------------------------------------


 //------------------------------------------------ Calendar -----------------------------------------------------

//  CREATE TABLE Calendar(
//      id CHAR(36) PRIMARY KEY,
//      event TEXT NOT NULL,
//      description LONGTEXT,
//      duration TEXT,
//      frequency TEXT NOT NULL,
//      date DATETIME NOT NULL,
//      color TEXT,
//  );

pub fn add_event(&self,cal:&Calendar_task) -> mysql::Result<()> {
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
    tx.exec_drop("
 INSERT INTO Calendar(
                id,
                event,
                description,
                duration,
                frequency,
                event_date,
                color 
            )
            VALUES(
                :id,
                :event,
                :description,
                :duration,
                :frequency,
                :event_date,
                :color            
                )", params! {
                "id" => cal.id.to_string(),
                "event" => &cal.event,
                "description" => &cal.desc,
                "duration" => String::from(cal.duration),
                "frequency" => String::from(cal.frequency),
                "event_date" => cal.date.naive_utc(),
                "color" => cal.color.rgb_str(), 
                })?;
    tx.commit()?;
 Ok(())   
}

pub fn get_events(&self) -> mysql::Result<Vec<Calendar_task>>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
    let ret = tx.exec_map("
    SELECT * FROM Calendar;", (), |(id,event,desc,dur,freq,date,color):(String,String,String,String,String,NaiveDateTime,String)|{
       let mut k = Calendar_task::new(event, Some(Duration::from_raw_str(&dur)), Some(desc), Some(Frequency::from_raw_str(&freq)), DateTime::<Utc>::from_naive_utc_and_offset(date,Utc), Some(MyColor::from(color)));
       k.id = Uuid::parse_str(&id).unwrap();
       k
    })?;
   tx.commit()?;
 Ok(ret)   
}

pub fn update_event(&self,id:Uuid,cal:&Calendar_task) -> mysql::Result<()>{
    let mut conn = self.conn()?;
    let mut tx = conn.start_transaction(TxOpts::default())?;
    tx.exec_drop("UPDATE Calendar SET event=?,description=?,duration=?,frequency=?,event_date=?,color=? WHERE id=?;", (&cal.event,&cal.desc,String::from(cal.duration),String::from(cal.frequency),cal.date.naive_utc(),cal.color.rgb_str(),id.to_string()))?;

tx.commit()?;
Ok(())
}




}





}
```

### `src/helper.rs`

- 3,319 bytes; 91 lines; SHA-256 `a4e7c900dcdaf976b3f6d28ee16182343f2e6122bbe5544b0a76951716792480`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod Helper {

    const DBG_STR: &str = "Usage";
    const OK: i32 = 0;
    const ERR: i32 = 1;

    #[derive(Debug,Clone)]
    pub struct CLI {
        pub debug: bool,
        pub srcdir: Option<String>,
        pub ifile: Option<String>,
        pub port:u16,
        pub url: Option<String>,
        pub user: String,
        pub password: [REDACTED],
        pub database:String,
        pub settings: Option<String>,
        pub clear: bool,
    }

    impl CLI {
        pub fn new() -> CLI {
            Self {
                debug: false,
                srcdir: None,
                ifile: None,
                port:3306,
                url:None,
                user:"root".to_string(),
                password: [REDACTED],
                settings:None,
                database:"mydb".to_string(),
                clear: false,
            }
        }

        pub fn Parse_Args(&mut self) {
            let clargs = std::env::args().collect::<Vec<String>>();
            self.user = match std::env::var("DB_USER") {
               Ok(u) => u,
               _ => "root".to_string()
            };
            self.password = [REDACTED] std::env::var("DB_PASSWD") {
               Ok(u) => {if u.is_empty() {None} else {Some(u)}},
               _ => None
            };
            if clargs.is_empty() {
                return;
            }
            for i in clargs.iter().skip(1).collect::<Vec<&String>>() {
                
                if i == "-h" || i == "--help" || i == "-H" || i == "--Help" {
                    Help();
                } else if i == "-d" || i == "--debug" || i == "-D" || i == "--Debug" {
                    self.debug = true
                } else if i.starts_with("--src=") || i.starts_with("--SRC=") {
                    let idx = i.find("=").unwrap();
                    self.srcdir = Some(i[idx + 1..].to_string());
                } else if i.starts_with("--file=") || i.starts_with("--FILE=") {
                    let idx = i.find("=").unwrap();
                    self.ifile = Some(i[idx + 1..].to_string());
                } else if i.starts_with("--port=") || i.starts_with("-p=") {
                    let idx = i.find("=").unwrap();
                    self.port = i[idx + 1..].parse::<u16>().expect("Port is a unsigned 16 bit integer(0 - 65536)");
                } else if i.starts_with("--url=") || i.starts_with("-u=") {
                    let idx = i.find("=").unwrap();
                    self.url = Some(i[idx + 1..].to_string());
                } else if i.starts_with("--settings=") || i.starts_with("-s="){
                    let idx = i.find("=").unwrap();
                    self.settings = Some(i[idx + 1..].to_string());                   
                } else if i.starts_with("--database=") || i.starts_with("-db="){
                    let idx = i.find("=").unwrap();
                    self.database = i[idx + 1..].to_string();
                } else if i == "--clear" || i == "-c"{
                    self.clear = true;
                }
                 else {
                    Help();
                }
            }
            println!("{:?}",self);
        }
    }

    pub fn Help() {
        println!("{DBG_STR}");
        std::process::exit(OK);
    }
}
```

### `src/input/calender_input.rs`

- 9,657 bytes; 219 lines; SHA-256 `111eca7273b43466c1cc145ec1b13f1e73799c842841eafbca5752dc2e0567eb`.

```rust
pub mod Input{
    use crossterm::event::KeyEvent;

use crate::model::app::App::App;


    use chrono::{NaiveDate, Datelike, Duration as ChronoDuration};
use crossterm::event::{KeyCode,KeyModifiers};

use crate::{input::general_input::Input::parse_hex_color, model::{app::App::{CalendarFocus, CalendarMode}, calendar::Calendar::Calendar_task}};

pub fn shift_month(year: i32, month: u32, delta: i32) -> (i32, u32) {
    let total = year * 12 + (month as i32 - 1) + delta;
    let y = total.div_euclid(12);
    let m = total.rem_euclid(12) + 1;
    (y, m as u32)
}

/// 42-cell (6x7) grid starting from the Sunday on/before the 1st of the
/// given month — the standard "half prev / full current / half next" view.
pub fn month_grid(year: i32, month: u32) -> Vec<NaiveDate> {
    let first = NaiveDate::from_ymd_opt(year, month, 1).unwrap();
    let offset = first.weekday().num_days_from_sunday();
    let grid_start = first - ChronoDuration::days(offset as i64);
    (0..42).map(|i| grid_start + ChronoDuration::days(i)).collect()
}

/// Events whose [date, date + duration) span includes `day`.
pub fn events_on_day<'a>(events: &'a [Calendar_task], day: NaiveDate) -> Vec<&'a Calendar_task> {
    events.iter().filter(|e| {
        let start = e.date.date_naive();
        let end = start + ChronoDuration::days(e.duration.approx_days().max(1));
        day >= start && day < end
    }).collect()
}

pub fn handle_calendar(app: &mut App, key: KeyEvent) {
    if app.calendar_ui.events.is_empty() {
        app.calendar_ui.events = app.db.get_events().unwrap_or_default();
    }
    match app.calendar_ui.mode {
        CalendarMode::Load => handle_calendar_grid_key(app, key),
        CalendarMode::Edit => handle_calendar_edit_key(app, key),
    }
}

fn sync_view_to_cursor(ui: &mut crate::model::app::App::CalendarUiState) {
    ui.view_year = ui.cursor_date.year();
    ui.view_month = ui.cursor_date.month();
}

fn handle_calendar_grid_key(app: &mut App, key: KeyEvent) {
    let ui = &mut app.calendar_ui;

    if key.code == KeyCode::Char('q') {
        app.is_quit = true;
        app.db.save_all(&app.features).unwrap();
        return;
    }

    match key.code {
        KeyCode::Left => { ui.cursor_date -= ChronoDuration::days(1); sync_view_to_cursor(ui); }
        KeyCode::Right => { ui.cursor_date += ChronoDuration::days(1); sync_view_to_cursor(ui); }
        KeyCode::Up => { ui.cursor_date -= ChronoDuration::days(7); sync_view_to_cursor(ui); }
        KeyCode::Down => { ui.cursor_date += ChronoDuration::days(7); sync_view_to_cursor(ui); }
        KeyCode::Char('[') | KeyCode::PageUp => {
            let (y, m) = shift_month(ui.view_year, ui.view_month, -1);
            ui.view_year = y; ui.view_month = m;
        }
        KeyCode::Char(']') | KeyCode::PageDown => {
            let (y, m) = shift_month(ui.view_year, ui.view_month, 1);
            ui.view_year = y; ui.view_month = m;
        }
        KeyCode::Char('n') => {
            let cursor = ui.cursor_date;
            open_calendar_new(app, cursor);
        }
        KeyCode::Enter => {
            let cursor = ui.cursor_date;
            let hit = events_on_day(&ui.events, cursor).first().map(|e| (*e).clone());
            match hit {
                Some(task) => open_calendar_edit(app, task),
                None => open_calendar_new(app, cursor),
            }
        }
        _ => {}
    }
}

fn open_calendar_new(app: &mut App, on_date: NaiveDate) {
    let dt = on_date.and_hms_opt(9, 0, 0).unwrap().and_utc();
    app.calendar_ui.editing = Calendar_task::new("".to_string(), None, None, None, dt, None);
    app.calendar_ui.date_input = dt.format("%Y-%m-%d %H:%M").to_string();
    app.calendar_ui.date_valid = true;
    app.calendar_ui.color_hex_input.clear();
    app.calendar_ui.mode = CalendarMode::Edit;
    app.calendar_ui.focus = CalendarFocus::Event;
}

fn open_calendar_edit(app: &mut App, task: Calendar_task) {
    app.calendar_ui.date_input = task.date.format("%Y-%m-%d %H:%M").to_string();
    app.calendar_ui.date_valid = true;
    let (r, g, b) = task.color.get_rgb();
    app.calendar_ui.color_hex_input = format!("{r:02X}{g:02X}{b:02X}");
    app.calendar_ui.editing = task;
    app.calendar_ui.mode = CalendarMode::Edit;
    app.calendar_ui.focus = CalendarFocus::Event;
}

fn handle_calendar_edit_key(app: &mut App, key: KeyEvent) {
    if key.modifiers.contains(KeyModifiers::ALT) && matches!(key.code, KeyCode::Char('n') | KeyCode::Down) {
        app.calendar_ui.focus = app.calendar_ui.focus.next();
        return;
    }
    if key.modifiers.contains(KeyModifiers::ALT) && matches!(key.code, KeyCode::Char('p') | KeyCode::Up) {
        app.calendar_ui.focus = app.calendar_ui.focus.prev();
        return;
    }
    // Duration/Frequency consume Up/Down for value-bump; everything else cycles focus with them.
    if !matches!(app.calendar_ui.focus, CalendarFocus::Duration | CalendarFocus::Frequency) {
        match key.code {
            KeyCode::Up => { app.calendar_ui.focus = app.calendar_ui.focus.prev(); return; }
            KeyCode::Down => { app.calendar_ui.focus = app.calendar_ui.focus.next(); return; }
            _ => {}
        }
    }

    if key.code == KeyCode::Esc {
        app.calendar_ui.mode = CalendarMode::Load;
        return;
    }

    let text_field = matches!(app.calendar_ui.focus, CalendarFocus::Event | CalendarFocus::Description | CalendarFocus::Date | CalendarFocus::ColorHex);
    if key.code == KeyCode::Char('q') && !text_field {
        app.is_quit = true;
        app.db.save_all(&app.features).unwrap();
        return;
    }

    match app.calendar_ui.focus {
        CalendarFocus::Event => match key.code {
            KeyCode::Char(c) => app.calendar_ui.editing.event.push(c),
            KeyCode::Backspace => { app.calendar_ui.editing.event.pop(); }
            _ => {}
        },
        CalendarFocus::Description => match key.code {
            KeyCode::Char(c) => app.calendar_ui.editing.desc.get_or_insert_with(String::new).push(c),
            KeyCode::Backspace => { if let Some(d) = app.calendar_ui.editing.desc.as_mut() { d.pop(); } }
            _ => {}
        },
        CalendarFocus::Duration => match key.code {
            KeyCode::Left => app.calendar_ui.editing.duration = app.calendar_ui.editing.duration.prev_kind(),
            KeyCode::Right => app.calendar_ui.editing.duration = app.calendar_ui.editing.duration.next_kind(),
            KeyCode::Up => app.calendar_ui.editing.duration = app.calendar_ui.editing.duration.bump_value(1),
            KeyCode::Down => app.calendar_ui.editing.duration = app.calendar_ui.editing.duration.bump_value(-1),
            _ => {}
        },
        CalendarFocus::Frequency => match key.code {
            KeyCode::Left => app.calendar_ui.editing.frequency = app.calendar_ui.editing.frequency.prev_kind(),
            KeyCode::Right => app.calendar_ui.editing.frequency = app.calendar_ui.editing.frequency.next_kind(),
            KeyCode::Up => app.calendar_ui.editing.frequency = app.calendar_ui.editing.frequency.bump_value(1),
            KeyCode::Down => app.calendar_ui.editing.frequency = app.calendar_ui.editing.frequency.bump_value(-1),
            _ => {}
        },
        CalendarFocus::Date => {
            match key.code {
                KeyCode::Char(c) => app.calendar_ui.date_input.push(c),
                KeyCode::Backspace => { app.calendar_ui.date_input.pop(); }
                _ => {}
            }
            match chrono::NaiveDateTime::parse_from_str(&app.calendar_ui.date_input, "%Y-%m-%d %H:%M") {
                Ok(naive) => {
                    app.calendar_ui.date_valid = true;
                    app.calendar_ui.editing.date = chrono::DateTime::<chrono::Utc>::from_naive_utc_and_offset(naive, chrono::Utc);
                }
                Err(_) => app.calendar_ui.date_valid = false,
            }
        }
        CalendarFocus::ColorHex => match key.code {
            KeyCode::Char(c) if c.is_ascii_hexdigit() => {
                if app.calendar_ui.color_hex_input.len() < 6 { app.calendar_ui.color_hex_input.push(c); }
                if let Some(col) = parse_hex_color(&app.calendar_ui.color_hex_input) { app.calendar_ui.editing.color = col; }
            }
            KeyCode::Backspace => {
                app.calendar_ui.color_hex_input.pop();
                if let Some(col) = parse_hex_color(&app.calendar_ui.color_hex_input) { app.calendar_ui.editing.color = col; }
            }
            _ => {}
        },
        CalendarFocus::Save => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                let existing = app.calendar_ui.events.iter().any(|e| e.id == app.calendar_ui.editing.id);
                if existing {
                    app.db.update_event(app.calendar_ui.editing.id, &app.calendar_ui.editing).unwrap();
                } else {
                    app.db.add_event(&app.calendar_ui.editing).unwrap();
                }
                app.calendar_ui.events = app.db.get_events().unwrap_or_default();
                app.calendar_ui.mode = CalendarMode::Load;
            }
        }
        CalendarFocus::New => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                let cursor = app.calendar_ui.cursor_date;
                open_calendar_new(app, cursor);
            }
        }
        CalendarFocus::Load => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                app.calendar_ui.events = app.db.get_events().unwrap_or_default();
                app.calendar_ui.mode = CalendarMode::Load;
            }
        }
    }
}



}
```

### `src/input/editor.rs`

- 10,620 bytes; 296 lines; SHA-256 `194463f88ebe4a59443fc43bbb25a1c200ea3cac6f56df9452a8e31ad9db9f81`.

```rust
pub mod Input{
    use crossterm::event::{KeyCode, KeyEvent};
use ropey::Rope;
use unicode_segmentation::UnicodeSegmentation;

use crate::{input::general_input::Input::{clamp_cursor, cursor_char_idx, line_len_no_newline}, model::app::App::{App, EditorMode, EditorState, Pending, Vim_mode}};

 
/// EditorMode::Normal -> plain typing/arrow editor.
/// EditorMode::Vim    -> dispatches into the modal vim state machine.
pub fn handle_editor_key(app: &mut App, key: KeyEvent) {
    match app.editor.mode {
        EditorMode::Normal => handle_plain_editor_key(app, key),
        EditorMode::Vim => handle_vim_key(app, key),
    }
}
 
pub fn handle_plain_editor_key(app: &mut App, key: KeyEvent) {
    let editor = &mut app.editor;
    match key.code {
        KeyCode::Left => editor.cursor_x = editor.cursor_x.saturating_sub(1),
        KeyCode::Right => editor.cursor_x += 1,
        KeyCode::Up => editor.cursor_y = editor.cursor_y.saturating_sub(1),
        KeyCode::Down => editor.cursor_y += 1,
        KeyCode::Char(c) => {
            let idx = cursor_char_idx(editor);
            editor.buffer.insert_char(idx, c);
            editor.cursor_x += 1;
            editor.dirty = true;
        }
        KeyCode::Backspace => {
            let idx = cursor_char_idx(editor);
            if idx > 0 {
                editor.buffer.remove(idx - 1..idx);
                editor.cursor_x = editor.cursor_x.saturating_sub(1);
                editor.dirty = true;
            }
        }
        KeyCode::Enter => {
            let idx = cursor_char_idx(editor);
            editor.buffer.insert_char(idx, '\n');
            editor.cursor_y += 1;
            editor.cursor_x = 0;
            editor.dirty = true;
        },
        KeyCode::Home => editor.cursor_x = 0,
        KeyCode::End => editor.cursor_x = line_len_no_newline(&editor.buffer, editor.cursor_y),
        _ => {}
    }
    clamp_cursor(editor);
}
 
/// True modal vim emulation. Only handles the requested bind set:
/// hjkl, gg, G, yy, yiw, dd, diw, r, ~, O, p, plus i/Esc to flip submode.
fn handle_vim_key(app: &mut App, key: KeyEvent) {
    let editor = &mut app.editor;
    match editor.vim.submode {
        Vim_mode::Insert => handle_vim_insert_key(editor, key),
        Vim_mode::Normal => handle_vim_normal_key(editor, key),
    }
    clamp_cursor(editor);
}
 
fn handle_vim_insert_key(editor: &mut EditorState, key: KeyEvent) {
    match key.code {
        KeyCode::Esc => {
            editor.vim.submode = Vim_mode::Normal;
            editor.cursor_x = editor.cursor_x.saturating_sub(1); // vim: cursor steps back on Esc
        }
        KeyCode::Char(c) => {
            let idx = cursor_char_idx(editor);
            editor.buffer.insert_char(idx, c);
            editor.cursor_x += 1;
            editor.dirty = true;
        }
        KeyCode::Backspace => {
            let idx = cursor_char_idx(editor);
            if idx > 0 {
                editor.buffer.remove(idx - 1..idx);
                editor.cursor_x = editor.cursor_x.saturating_sub(1);
                editor.dirty = true;
            }
        }
        KeyCode::Enter => {
            let idx = cursor_char_idx(editor);
            editor.buffer.insert_char(idx, '\n');
            editor.cursor_y += 1;
            editor.cursor_x = 0;
            editor.dirty = true;
        },
        KeyCode::Home => editor.cursor_x = 0,
        KeyCode::End => editor.cursor_x = line_len_no_newline(&editor.buffer, editor.cursor_y),
        _ => {}
    }
}
 
fn handle_vim_normal_key(editor: &mut EditorState, key: KeyEvent) {
    // Resolve any command still waiting on a second/third key first.
    match editor.vim.pending {
        Pending::G => {
            editor.vim.pending = Pending::None;
            if key.code == KeyCode::Char('g') {
                editor.cursor_y = 0;
                editor.cursor_x = 0;
            }
            return;
        }
        Pending::Y => {
            editor.vim.pending = Pending::None;
            match key.code {
                KeyCode::Char('y') => yank_line(editor),
                KeyCode::Char('i') => editor.vim.pending = Pending::YI,
                _ => {}
            }
            return;
        }
        Pending::YI => {
            editor.vim.pending = Pending::None;
            if key.code == KeyCode::Char('w') {
                yank_inner_word(editor);
            }
            return;
        }
        Pending::D => {
            editor.vim.pending = Pending::None;
            match key.code {
                KeyCode::Char('d') => delete_line(editor),
                KeyCode::Char('i') => editor.vim.pending = Pending::DI,
                _ => {}
            }
            return;
        }
        Pending::DI => {
            editor.vim.pending = Pending::None;
            if key.code == KeyCode::Char('w') {
                delete_inner_word(editor);
            }
            return;
        }
        Pending::R => {
            editor.vim.pending = Pending::None;
            if let KeyCode::Char(c) = key.code {
                replace_char_under_cursor(editor, c);
            }
            return;
        }
        Pending::None => {}
    }
 
    match key.code {
        KeyCode::Char('h') | KeyCode::Left => editor.cursor_x = editor.cursor_x.saturating_sub(1),
        KeyCode::Char('l') | KeyCode::Right => editor.cursor_x += 1,
        KeyCode::Char('k') | KeyCode::Up => editor.cursor_y = editor.cursor_y.saturating_sub(1),
        KeyCode::Char('j') | KeyCode::Down => editor.cursor_y += 1,
        KeyCode::Home => editor.cursor_x = 0,
        KeyCode::End => {
            let len = line_len_no_newline(&editor.buffer, editor.cursor_y);
            editor.cursor_x = len.saturating_sub(1); // vim End lands ON the last char, not past it
        },
        KeyCode::Char('g') => editor.vim.pending = Pending::G,
        KeyCode::Char('G') => {
            editor.cursor_y = editor.buffer.len_lines().saturating_sub(1);
            editor.cursor_x = 0;
        }
        KeyCode::Char('y') => editor.vim.pending = Pending::Y,
        KeyCode::Char('d') => editor.vim.pending = Pending::D,
        KeyCode::Char('r') => editor.vim.pending = Pending::R,
        KeyCode::Char('~') => toggle_case_under_cursor(editor),
        KeyCode::Char('O') => open_line_above(editor),
        KeyCode::Char('p') => paste_register(editor),
        KeyCode::Char('i') => editor.vim.submode = Vim_mode::Insert,
        _ => {}
    }
}
 
// --- vim command implementations -------------------------------------------
 

 
fn current_line_string(editor: &EditorState) -> String {
    let len = line_len_no_newline(&editor.buffer, editor.cursor_y);
    let start = editor.buffer.line_to_char(editor.cursor_y);
    editor.buffer.slice(start..start + len).to_string()
}
 
/// Byte/char index of the word under `col` in `line` (ASCII-oriented; see
/// note below for multi-byte caveats).
fn word_bounds_at(line: &str, col: usize) -> (usize, usize) {
    for (start, word) in line.split_word_bound_indices() {
        let end = start + word.chars().count();
        if col >= start && col < end {
            return (start, end);
        }
    }
    (col, col + 1)
    // NOTE: split_word_bound_indices returns *byte* offsets; for pure-ASCII
    // buffers (typical for todo/note text) byte == char index, so this is
    // fine as-is. For full multi-byte correctness, map byte offsets to char
    // offsets via `line.char_indices()` before comparing against `col`.
}
 
fn yank_line(editor: &mut EditorState) {
    let mut line = current_line_string(editor);
    line.push('\n');
    editor.vim.register = line;
    editor.vim.register_line = true;
}
 
fn delete_line(editor: &mut EditorState) {
    yank_line(editor);
    let start = editor.buffer.line_to_char(editor.cursor_y);
    let end = editor.buffer.line_to_char((editor.cursor_y + 1).min(editor.buffer.len_lines()));
    editor.buffer.remove(start..end);
    if editor.buffer.len_lines() == 0 {
        editor.buffer = Rope::from_str("\n");
    }
    editor.dirty = true;
}
 
fn yank_inner_word(editor: &mut EditorState) {
    let line = current_line_string(editor);
    let (s, e) = word_bounds_at(&line, editor.cursor_x);
    editor.vim.register = line.get(s..e).unwrap_or("").to_string();
    editor.vim.register_line = false;
}
 
fn delete_inner_word(editor: &mut EditorState) {
    let line = current_line_string(editor);
    let (s, e) = word_bounds_at(&line, editor.cursor_x);
    editor.vim.register = line.get(s..e).unwrap_or("").to_string();
    editor.vim.register_line = false;
 
    let line_start = editor.buffer.line_to_char(editor.cursor_y);
    editor.buffer.remove(line_start + s..line_start + e);
    editor.cursor_x = s;
    editor.dirty = true;
}
 
fn replace_char_under_cursor(editor: &mut EditorState, c: char) {
    let idx = cursor_char_idx(editor);
    if idx < editor.buffer.len_chars() {
        editor.buffer.remove(idx..idx + 1);
        editor.buffer.insert_char(idx, c);
        editor.dirty = true;
    }
}
 
fn toggle_case_under_cursor(editor: &mut EditorState) {
    let idx = cursor_char_idx(editor);
    if idx < editor.buffer.len_chars() {
        let ch = editor.buffer.char(idx);
        let toggled = if ch.is_uppercase() {
            ch.to_lowercase().next().unwrap_or(ch)
        } else {
            ch.to_uppercase().next().unwrap_or(ch)
        };
        editor.buffer.remove(idx..idx + 1);
        editor.buffer.insert_char(idx, toggled);
        editor.cursor_x += 1;
        editor.dirty = true;
    }
}
 
fn open_line_above(editor: &mut EditorState) {
    let line_start = editor.buffer.line_to_char(editor.cursor_y);
    editor.buffer.insert_char(line_start, '\n');
    editor.cursor_x = 0;
    editor.vim.submode = Vim_mode::Insert;
    editor.dirty = true;
    // cursor_y stays put: the new blank line is now *at* cursor_y, and the
    // old content shifted down to cursor_y + 1, matching vim's `O`.
}
 
fn paste_register(editor: &mut EditorState) {
    if editor.vim.register.is_empty() {
        return;
    }
    if editor.vim.register_line {
        let next_line_start = editor
            .buffer
            .line_to_char((editor.cursor_y + 1).min(editor.buffer.len_lines()));
        editor.buffer.insert(next_line_start, &editor.vim.register);
        editor.cursor_y += 1;
        editor.cursor_x = 0;
    } else {
        let idx = cursor_char_idx(editor) + 1; // paste *after* cursor, like vim `p`
        let idx = idx.min(editor.buffer.len_chars());
        editor.buffer.insert(idx, &editor.vim.register);
        editor.cursor_x += 1;
    }
    editor.dirty = true;
}
 


}
```

### `src/input/general_input.rs`

- 6,888 bytes; 183 lines; SHA-256 `82c8f79ea585d10b3e1241d03e9aae3688e37f03d30566b4dc175570551909e5`.

```rust
pub mod Input{
    use chrono::NaiveDateTime;
use crossterm::event::{KeyCode, KeyEvent, KeyModifiers, MouseEvent, MouseEventKind};
use ropey::Rope;

use crate::{input::{calender_input::Input::handle_calendar, editor::Input::handle_editor_key, journal_input::Input::handle_journal_key, ledger_input::Input::handle_ledger, note_input::Input::handle_notes_key, pomo_input::Input::handle_pomodoro_key, setting_input::Input::handle_settings_key, todo_input::Input::handle_todo_key}, model::{app::App::{App, EditorMode, EditorState, Page, Vim_mode}, meta::Meta::{MyColor, Priority, Tag}}};



pub fn cursor_char_idx(editor: &EditorState) -> usize {
    let line_start = editor.buffer.line_to_char(editor.cursor_y.min(editor.buffer.len_lines() - 1));
    line_start + editor.cursor_x
}
 
pub fn line_len_no_newline(rope: &Rope, y: usize) -> usize {
    let line = rope.line(y);
    let len = line.len_chars();
    if y + 1 < rope.len_lines() {
        len.saturating_sub(1) // strip trailing '\n'
    } else {
        len
    }
}
 
pub fn clamp_cursor(editor: &mut EditorState) {
    let max_line = editor.buffer.len_lines().saturating_sub(1);
    editor.cursor_y = editor.cursor_y.min(max_line);
    let len = line_len_no_newline(&editor.buffer, editor.cursor_y);

    let caret_rests_past_end = editor.mode == EditorMode::Normal
        || (editor.mode == EditorMode::Vim && editor.vim.submode == Vim_mode::Insert);

    let max_x = if caret_rests_past_end { len } else { len.saturating_sub(1) };
    editor.cursor_x = editor.cursor_x.min(max_x);
}

pub fn add_tag_from_inputs(app: &mut App) {
    let ui = &mut app.journal_ui;
    if ui.tag_name_input.is_empty() || ui.tag_hex_input.len() != 6 { return; }
    if let Some(color) = parse_hex_color(&ui.tag_hex_input) {
        ui.editing.add_tag(Tag::new(ui.tag_name_input.clone(), Some(color)));
        ui.tag_name_input.clear();
        ui.tag_hex_input.clear();
    }
}

pub fn parse_hex_color(hex: &str) -> Option<MyColor> {
    if hex.len() != 6 { return None; }
    let r = u8::from_str_radix(&hex[0..2], 16).ok()?;
    let g = u8::from_str_radix(&hex[2..4], 16).ok()?;
    let b = u8::from_str_radix(&hex[4..6], 16).ok()?;
    Some(MyColor::RGB(r, g, b))
}
pub fn handle_key(app: &mut App, key: KeyEvent) {
    // Global: F2 flips top-level EditorMode (Normal <-> Vim) from anywhere
    // inside an editor page. Safe to intercept unconditionally since it's a
    // function key, never something you'd type into a buffer.
    if key.code == KeyCode::F(2) {
        app.editor.mode = match app.editor.mode {
            EditorMode::Normal => EditorMode::Vim,
            EditorMode::Vim => EditorMode::Normal,
        };
        return;
    }
 

    if (key.code == KeyCode::Left && key.modifiers.contains(KeyModifiers::SHIFT)) || key.code == KeyCode::BackTab {
        app.page = Page::from_idx(app.page.idx() + 7);
        return;
    } else if (key.code == KeyCode::Right && key.modifiers.contains(KeyModifiers::SHIFT)) || key.code == KeyCode::Tab {
        app.page = Page::from_idx(app.page.idx() + 1);
        return;
    }else if key.code == KeyCode::Char('q') && key.modifiers.contains(KeyModifiers::ALT){
        app.is_quit = true;
        app.db.save_all(&app.features).unwrap();
        return;
    }
 
    match app.page {
        Page::Settings => handle_settings_key(app, key),
        Page::Todo => handle_todo_key(app,key),    
        Page::Note => handle_notes_key(app,key),    
        Page::Journal => handle_journal_key(app, key),
        Page::Pomodoro => handle_pomodoro_key(app, key),
        Page::Finance => handle_ledger(app,key),
        Page::Calendar => handle_calendar(app,key),
        Page::Home => {
            if key.code == KeyCode::Char('q') {
                app.is_quit = true;
            app.db.save_all(&app.features).unwrap();
            }
        }
        _ => handle_editor_key(app, key),
    }
}
 
pub fn handle_mouse(app: &mut App, mouse: MouseEvent) {
    // Mouse is only wired up for the plain (non-vim) editor, per spec.
    if app.editor.mode != EditorMode::Normal {
        return;
    }
    if !matches!(
        app.page,
        Page::Journal | Page::Note | Page::Todo | Page::Calendar | Page::Finance
    ) {
        return;
    }
 
    let area = app.last_editor_section;
    match mouse.kind {
        MouseEventKind::Down(_) => {
            if mouse.row > area.y && mouse.column > area.x {
                let y = (mouse.row - area.y - 1) as usize;
                let x = (mouse.column - area.x - 1) as usize;
                app.editor.cursor_y = y.min(app.editor.buffer.len_lines().saturating_sub(1));
                app.editor.cursor_x = x;
                clamp_cursor(&mut app.editor);
            }
        }
        MouseEventKind::ScrollUp => {
            app.editor.cursor_y = app.editor.cursor_y.saturating_sub(1);
            clamp_cursor(&mut app.editor);
        }
        MouseEventKind::ScrollDown => {
            app.editor.cursor_y += 1;
            clamp_cursor(&mut app.editor);
        }
        _ => {}
    }
}


/// Only called while SettingsFocus::ColorPicker has focus. `[`/`]` cycle which
pub fn handle_color_picker_field_key(app: &mut App, key: KeyEvent) {
    let picker = &mut app.settings.color_picker;
    match key.code {
        KeyCode::Char('[') => {
            picker.component = picker.component.prev();
            picker.reload_from_theme(&app.settings.theme);
        }
        KeyCode::Char(']') => {
            picker.component = picker.component.next();
            picker.reload_from_theme(&app.settings.theme);
        }
        KeyCode::Left => picker.selected = picker.selected.prev(),
        KeyCode::Right | KeyCode::Tab => picker.selected = picker.selected.next(),
        KeyCode::Char(c) if c.is_ascii_digit() => {
            let buf = picker.buffer_mut(picker.selected);
            if buf.len() < 3 {
                buf.push(c);
            }
            picker.commit_focused_channel(&mut app.settings.theme);
        }
        KeyCode::Backspace => {
            picker.buffer_mut(picker.selected).pop();
            picker.commit_focused_channel(&mut app.settings.theme);
        }
        _ => {}
    }
}

pub fn escalate_overdue_todos(app: &mut App) {
    let now = chrono::Utc::now();
    for t in app.todo_ui.list.iter_mut().chain(std::iter::once(&mut app.todo_ui.editing)) {
        if !t.status {
            if let Some(due) = t.due_date {
                if due <= now && t.priority != Priority::Critical {
                    t.priority = Priority::Critical;
                }
            }
        }
    }
}

pub fn parse_due_date_input(s: &str) -> Option<chrono::DateTime<chrono::Utc>> {
    if s.is_empty() { return None; }
    let naive = NaiveDateTime::parse_from_str(s, "%Y-%m-%d %H:%M").ok()?;
    Some(chrono::DateTime::<chrono::Utc>::from_naive_utc_and_offset(naive, chrono::Utc))
}



}
```

### `src/input/journal_input.rs`

- 6,590 bytes; 161 lines; SHA-256 `e27682453579e4d794076c570205ec90e97537698f7c5abaa993d5fa1be406ec`.

```rust
pub mod Input{
    use crossterm::event::{KeyCode, KeyEvent, KeyModifiers};
use ropey::Rope;

use crate::{input::{editor::Input::handle_editor_key, general_input::Input::add_tag_from_inputs}, model::{app::App::{App, JournalFocus, JournalMode}, journal::Journal::Journal_task, meta::Meta::Mood}};

pub fn handle_journal_key(app: &mut App, key: KeyEvent) {
    if app.journal_ui.mode == JournalMode::Load {
        handle_journal_list_key(app, key);
        return;
    }

    // field cycling: Ctrl+N/Ctrl+Down = next, Ctrl+P/Ctrl+Up = prev, works
    // from any field (including Content). Plain Up/Down also cycles, but
    // only when NOT on Content, since Content needs Up/Down for the cursor.
    if key.modifiers.contains(KeyModifiers::ALT) && matches!(key.code, KeyCode::Char('n') | KeyCode::Down) {
        app.journal_ui.focus = app.journal_ui.focus.next();
        return;
    }
    if key.modifiers.contains(KeyModifiers::ALT) && matches!(key.code, KeyCode::Char('p') | KeyCode::Up) {
        app.journal_ui.focus = app.journal_ui.focus.prev();
        return;
    }
    if app.journal_ui.focus != JournalFocus::Content {
        match key.code {
            KeyCode::Up => { app.journal_ui.focus = app.journal_ui.focus.prev(); return; }
            KeyCode::Down => { app.journal_ui.focus = app.journal_ui.focus.next(); return; }
            _ => {}
        }
    }
    let text_field = matches!(app.journal_ui.focus,
        JournalFocus::Title | JournalFocus::Content | JournalFocus::TagName
        | JournalFocus::TagHex | JournalFocus::Member | JournalFocus::Topic);
    if key.code == KeyCode::Char('q') && !text_field {
        app.is_quit = true;
        app.db.save_all(&app.features).unwrap();
        return;
    }

    match app.journal_ui.focus {
        JournalFocus::Title => match key.code {
            KeyCode::Char(c) => { app.journal_ui.editing.title.push(c); touch_journal(app); }
            KeyCode::Backspace => { app.journal_ui.editing.title.pop(); touch_journal(app); }
            _ => {}
        },
        JournalFocus::Member => match key.code {
            KeyCode::Char(c) if !c.is_whitespace() => {
                app.journal_ui.editing.member.get_or_insert_with(String::new).push(c);
                touch_journal(app);
            }
            KeyCode::Backspace => {
                if let Some(m) = app.journal_ui.editing.member.as_mut() { m.pop(); }
                touch_journal(app);
            }
            _ => {}
        },
        JournalFocus::Topic => match key.code {
            KeyCode::Char(c) if !c.is_whitespace() => {
                app.journal_ui.editing.topic.get_or_insert_with(String::new).push(c);
                touch_journal(app);
            }
            KeyCode::Backspace => {
                if let Some(t) = app.journal_ui.editing.topic.as_mut() { t.pop(); }
                touch_journal(app);
            }
            _ => {}
        },
        JournalFocus::Mood => match key.code {
            KeyCode::Left => {
                app.journal_ui.editing.mood = Some(app.journal_ui.editing.mood.unwrap_or(Mood::Neutral).prev());
                touch_journal(app);
            }
            KeyCode::Right => {
                app.journal_ui.editing.mood = Some(app.journal_ui.editing.mood.unwrap_or(Mood::Neutral).next());
                touch_journal(app);
            }
            KeyCode::Backspace | KeyCode::Delete => {
                app.journal_ui.editing.mood = None;
                touch_journal(app);
            }
            _ => {}
        },
        JournalFocus::Content => handle_editor_key(app, key),
        JournalFocus::TagName => match key.code {
            KeyCode::Char(c) if !c.is_whitespace() => app.journal_ui.tag_name_input.push(c),
            KeyCode::Backspace => { app.journal_ui.tag_name_input.pop(); }
            _ => {}
        },
        JournalFocus::TagHex => match key.code {
            KeyCode::Char(c) if c.is_ascii_hexdigit() => {
                if app.journal_ui.tag_hex_input.len() < 6 { app.journal_ui.tag_hex_input.push(c); }
            }
            KeyCode::Backspace => { app.journal_ui.tag_hex_input.pop(); }
            _ => {}
        },
        JournalFocus::TagAdd => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) { add_tag_from_inputs(app); }
        }
        JournalFocus::Save => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) { save_journal(app); }
        }
        JournalFocus::New => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) { new_journal(app); }
        }
        JournalFocus::Load => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) { open_journal_load_list(app); }
        }
    }
}

fn handle_journal_list_key(app: &mut App, key: KeyEvent) {
    let ui = &mut app.journal_ui;
    match key.code {
        KeyCode::Up => ui.list_selected = ui.list_selected.saturating_sub(1),
        KeyCode::Down => {
            if !ui.list.is_empty() { ui.list_selected = (ui.list_selected + 1).min(ui.list.len() - 1); }
        }
        KeyCode::Enter => {
            if let Some(task) = ui.list.get(ui.list_selected).cloned() {
                app.editor.buffer = Rope::from_str(&format!("{}\n", task.content));
                app.editor.cursor_x = 0;
                app.editor.cursor_y = 0;
                app.journal_ui.editing = task;
                app.journal_ui.mode = JournalMode::Edit;
                app.journal_ui.focus = JournalFocus::Title;
            }
        }
        KeyCode::Esc => app.journal_ui.mode = JournalMode::Edit,
        _ => {}
    }
}

fn touch_journal(app: &mut App) {
    app.journal_ui.editing.updated_at = chrono::Utc::now();
}

fn save_journal(app: &mut App) {
    app.journal_ui.editing.content = app.editor.buffer.to_string();
    app.journal_ui.editing.updated_at = chrono::Utc::now();
    app.db.save_journal_task(&app.journal_ui.editing).unwrap();
    app.features.journals.insert(app.journal_ui.editing.clone());
}

fn new_journal(app: &mut App) {
    app.journal_ui.editing = Journal_task::new(None, None, None, None, None, None);
    app.journal_ui.tag_name_input.clear();
    app.journal_ui.tag_hex_input.clear();
    app.editor.buffer = Rope::from_str("\n");
    app.editor.cursor_x = 0;
    app.editor.cursor_y = 0;
    app.journal_ui.focus = JournalFocus::Title;
}

fn open_journal_load_list(app: &mut App) {
    app.journal_ui.list = app.db.load_all_journal_task().unwrap_or_default();
    app.journal_ui.list_selected = 0;
    app.journal_ui.mode = JournalMode::Load;
}


}
```

### `src/input/ledger_input.rs`

- 7,709 bytes; 181 lines; SHA-256 `4ed30ace3d48536fea09b0644109eb6bd34263f379b9de6c19ec56c0c46c7f56`.

```rust
pub mod Input{
    use crossterm::event::{KeyCode, KeyEvent, KeyModifiers};
use rust_decimal::Decimal;

use crate::{conversion::Conversion::CONVERSION_RATES, model::{app::App::{App, LedgerFocus, LedgerMode}, finance::Finance::{Finance_task, Ledger}, meta::Meta::Txn_Type}};

pub fn tick_ledger_recurrence(app: &mut App) {
    let now = chrono::Utc::now();
    let due: Vec<Finance_task> = app.ledger_ui.list.retrive_txn().iter()
        .filter_map(|t| {
            // Skip Once transactions - they should only execute once and not recur
            if t.freq.period_seconds().is_none() {
                return None;
            }
            let period = t.freq.period_seconds()?;
            let elapsed = (now - t.txn_time).num_seconds();
            if elapsed >= period {
                let mut clone = t.clone(); // requires Finance_task: Clone
                clone.id = uuid::Uuid::new_v4();
                clone.txn_time = now;
                Some(clone)
            } else { None }
        })
        .collect();

    for new_txn in due {
        app.db.save_ledger_txn(&new_txn).unwrap(); // see note below re: this fn
        app.ledger_ui.list.from_txn(&new_txn);
    }
}

// ---------------------------------------------------------------------------
// ledger: input handling
// ---------------------------------------------------------------------------
pub fn handle_ledger(app: &mut App, key: KeyEvent) {
    match app.ledger_ui.mode {
        LedgerMode::Load => handle_ledger_list_key(app, key),
        LedgerMode::Edit => handle_ledger_edit_key(app, key),
    }
}

fn handle_ledger_list_key(app: &mut App, key: KeyEvent) {
    if app.ledger_ui.list.retrive_txn().is_empty() {
        app.ledger_ui.list = app.db.load_ledger().unwrap_or_else(|_| Ledger::new());
    }

    if key.code == KeyCode::Char('q') {
        app.is_quit = true;
        app.db.save_all(&app.features).unwrap();
        return;
    }
    if key.code == KeyCode::Char('r') {
        app.ledger_ui.list.empty();
        app.ledger_ui.list = app.db.load_ledger().unwrap();
        return;
    }
    if key.code == KeyCode::Char('n') {
        app.ledger_ui.editing = Finance_task::new("".to_string(), None, Txn_Type::DEBIT, Decimal::ZERO, None);
        app.ledger_ui.amnt_input.clear();
        app.ledger_ui.amnt_valid = true;
        app.ledger_ui.txn_time_input = chrono::Utc::now().format("%Y-%m-%d %H:%M").to_string();
        app.ledger_ui.txn_time_valid = true;
        app.ledger_ui.mode = LedgerMode::Edit;
        app.ledger_ui.focus = LedgerFocus::Item;
        return;
    }

    let len = app.ledger_ui.list.retrive_txn().len();
    if len == 0 { return; }

    match key.code {
        KeyCode::Up => app.ledger_ui.list_selected = app.ledger_ui.list_selected.saturating_sub(1),
        KeyCode::Down => app.ledger_ui.list_selected = (app.ledger_ui.list_selected + 1).min(len - 1),
        KeyCode::Enter => {
            let task = app.ledger_ui.list.retrive_txn()[app.ledger_ui.list_selected].clone();
            app.ledger_ui.amnt_input = task.amnt.to_string();
            app.ledger_ui.amnt_valid = true;
            app.ledger_ui.txn_time_input = task.txn_time.format("%Y-%m-%d %H:%M").to_string();
            app.ledger_ui.txn_time_valid = true;
            app.ledger_ui.editing = task;
            app.ledger_ui.mode = LedgerMode::Edit;
            app.ledger_ui.focus = LedgerFocus::Item;
        }
        _ => {}
    }
}

fn handle_ledger_edit_key(app: &mut App, key: KeyEvent) {
    if key.modifiers.contains(KeyModifiers::CONTROL) && matches!(key.code, KeyCode::Char('n') | KeyCode::Down) {
        app.ledger_ui.focus = app.ledger_ui.focus.next();
        return;
    }
    if key.modifiers.contains(KeyModifiers::CONTROL) && matches!(key.code, KeyCode::Char('p') | KeyCode::Up) {
        app.ledger_ui.focus = app.ledger_ui.focus.prev();
        return;
    }
    match key.code {
        KeyCode::Up => { app.ledger_ui.focus = app.ledger_ui.focus.prev(); return; }
        KeyCode::Down => { app.ledger_ui.focus = app.ledger_ui.focus.next(); return; }
        _ => {}
    }

    if key.code == KeyCode::Esc {
        app.ledger_ui.mode = LedgerMode::Load;
        return;
    }

    let text_field = matches!(app.ledger_ui.focus, LedgerFocus::Item | LedgerFocus::Description | LedgerFocus::Amount | LedgerFocus::TxnTime);
    if key.code == KeyCode::Char('q') && !text_field {
        app.is_quit = true;
        app.db.save_all(&app.features).unwrap();
        return;
    }

    match app.ledger_ui.focus {
        LedgerFocus::Item => match key.code {
            KeyCode::Char(c) => app.ledger_ui.editing.item.push(c),
            KeyCode::Backspace => { app.ledger_ui.editing.item.pop(); }
            _ => {}
        },
        LedgerFocus::Description => match key.code {
            KeyCode::Char(c) => app.ledger_ui.editing.desc.get_or_insert_with(String::new).push(c),
            KeyCode::Backspace => { if let Some(d) = app.ledger_ui.editing.desc.as_mut() { d.pop(); } }
            _ => {}
        },
        LedgerFocus::Amount => {
            match key.code {
                KeyCode::Char(c) if c.is_ascii_digit() || c == '.' || c == '-' => app.ledger_ui.amnt_input.push(c),
                KeyCode::Backspace => { app.ledger_ui.amnt_input.pop(); }
                _ => {}
            }
            match Decimal::from_str_exact(&app.ledger_ui.amnt_input) {
                Ok(d) => { app.ledger_ui.amnt_valid = true; app.ledger_ui.editing.amnt = d; }
                Err(_) => app.ledger_ui.amnt_valid = false,
            }
        }
        LedgerFocus::TxnType => match key.code {
            KeyCode::Left => app.ledger_ui.editing.txn_type = app.ledger_ui.editing.txn_type.prev(),
            KeyCode::Right => app.ledger_ui.editing.txn_type = app.ledger_ui.editing.txn_type.next(),
            _ => {}
        },
        LedgerFocus::Frequency => match key.code {
            KeyCode::Left => app.ledger_ui.editing.freq = app.ledger_ui.editing.freq.prev_kind(),
            KeyCode::Right => app.ledger_ui.editing.freq = app.ledger_ui.editing.freq.next_kind(),
            KeyCode::Up => app.ledger_ui.editing.freq = app.ledger_ui.editing.freq.bump_value(1),
            KeyCode::Down => app.ledger_ui.editing.freq = app.ledger_ui.editing.freq.bump_value(-1),
            _ => {}
        },
        LedgerFocus::TxnTime => {
            match key.code {
                KeyCode::Char(c) => app.ledger_ui.txn_time_input.push(c),
                KeyCode::Backspace => { app.ledger_ui.txn_time_input.pop(); }
                _ => {}
            }
            match chrono::NaiveDateTime::parse_from_str(&app.ledger_ui.txn_time_input, "%Y-%m-%d %H:%M") {
                Ok(naive) => {
                    app.ledger_ui.txn_time_valid = true;
                    app.ledger_ui.editing.txn_time = chrono::DateTime::<chrono::Utc>::from_naive_utc_and_offset(naive, chrono::Utc);
                }
                Err(_) => app.ledger_ui.txn_time_valid = false,
            }
        }
        LedgerFocus::Add => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                app.db.save_ledger_txn(&app.ledger_ui.editing).unwrap(); // see note below
                app.ledger_ui.list.from_txn(&app.ledger_ui.editing);
                app.ledger_ui.mode = LedgerMode::Load;
            }
        }
        LedgerFocus::Load => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                app.ledger_ui.list = app.db.load_ledger().unwrap_or_else(|_| Ledger::new());
                app.ledger_ui.list_selected = 0;
                app.ledger_ui.mode = LedgerMode::Load;
            }
        }
    }
}


}
```

### `src/input/mod.rs`

- 190 bytes; 9 lines; SHA-256 `3174ccc4683c46efe552bee9347b9fab20a7504941171019eb6af30b2c49dcb1`.

```rust
pub mod journal_input;
pub mod note_input;
pub mod pomo_input;
pub mod setting_input;
pub mod todo_input;
pub mod general_input;
pub mod editor;
pub mod ledger_input;
pub mod calender_input;
```

### `src/input/note_input.rs`

- 8,029 bytes; 201 lines; SHA-256 `521a11880a8461678a3844a2f5ab15391b10d073d0c0bf09e5fd3a99e70a5cf8`.

```rust
pub mod Input{
    use crossterm::event::{KeyCode, KeyEvent, KeyModifiers};
use ropey::Rope;

use crate::{input::{editor::Input::handle_editor_key, general_input::Input::{add_tag_from_inputs, parse_hex_color}}, model::{app::App::{App, NoteFilter, NoteFocus, NoteMode}, meta::Meta::Tag, notes::Note::Note_task}};

pub fn handle_notes_key(app: &mut App, key: KeyEvent) {
    if app.note_ui.mode == NoteMode::Load {
        handle_note_list_key(app, key);
        return;
    }
    if key.modifiers.contains(KeyModifiers::ALT) && matches!(key.code, KeyCode::Char('n') | KeyCode::Down) {
        app.note_ui.focus = app.note_ui.focus.next();
        return;
    }
    if key.modifiers.contains(KeyModifiers::ALT) && matches!(key.code, KeyCode::Char('p') | KeyCode::Up) {
        app.note_ui.focus = app.note_ui.focus.prev();
        return;
    }
    if app.note_ui.focus != NoteFocus::Content {
        match key.code {
            KeyCode::Up => { app.note_ui.focus = app.note_ui.focus.prev(); return; }
            KeyCode::Down => { app.note_ui.focus = app.note_ui.focus.next(); return; }
            _ => {}
        }
    }
    let text_field = matches!(app.note_ui.focus,
        NoteFocus::Title | NoteFocus::Content | NoteFocus::TagName
        | NoteFocus::TagHex | NoteFocus::Member | NoteFocus::Topic);
    if key.code == KeyCode::Char('q') && !text_field {
        app.is_quit = true;
        app.db.save_all(&app.features).unwrap();
        return;
    }
    if key.code == KeyCode::Esc {
        app.note_ui.mode = NoteMode::Load;
        return;
    }
    match app.note_ui.focus {
        NoteFocus::Title => match key.code {
            KeyCode::Char(c) => { app.note_ui.editing.title.push(c); touch_note(app); }
            KeyCode::Backspace => { app.note_ui.editing.title.pop(); touch_note(app); }
            _ => {}
        },
        NoteFocus::Member => match key.code {
            KeyCode::Char(c) if !c.is_whitespace() => {
                app.note_ui.editing.member.get_or_insert_with(String::new).push(c);
                touch_note(app);
            }
            KeyCode::Backspace => {
                if let Some(m) = app.note_ui.editing.member.as_mut() { m.pop(); }
                touch_note(app);
            }
            _ => {}
        },
        NoteFocus::Topic => match key.code {
            KeyCode::Char(c) if !c.is_whitespace() => {
                app.note_ui.editing.topic.get_or_insert_with(String::new).push(c);
                touch_note(app);
            }
            KeyCode::Backspace => {
                if let Some(t) = app.note_ui.editing.topic.as_mut() { t.pop(); }
                touch_note(app);
            }
            _ => {}
        },
        NoteFocus::Favourite => match key.code {
            KeyCode::Enter | KeyCode::Char(' ') | KeyCode::Left | KeyCode::Right => {
                app.note_ui.editing.favorite ^= true;
                touch_note(app);
            }
            _ => {}
        },
        NoteFocus::Pinned => match key.code {
            KeyCode::Enter | KeyCode::Char(' ') | KeyCode::Left | KeyCode::Right => {
                app.note_ui.editing.pinned ^= true;
                touch_note(app);
            }
            _ => {}
        },
        NoteFocus::Content => handle_editor_key(app, key),
        NoteFocus::TagName => match key.code {
            KeyCode::Char(c) if !c.is_whitespace() => app.note_ui.tag_name_input.push(c), // fixed
            KeyCode::Backspace => { app.note_ui.tag_name_input.pop(); }                    // fixed
            _ => {}
        },
        NoteFocus::TagHex => match key.code {
            KeyCode::Char(c) if c.is_ascii_hexdigit() => {
                if app.note_ui.tag_hex_input.len() < 6 { app.note_ui.tag_hex_input.push(c); }
            }
            KeyCode::Backspace => { app.note_ui.tag_hex_input.pop(); }
            _ => {}
        },
        NoteFocus::TagAdd => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                let ui = &mut app.note_ui;
                if !ui.tag_name_input.is_empty() && ui.tag_hex_input.len() == 6 {
                    if let Some(color) = parse_hex_color(&ui.tag_hex_input) {
                        ui.editing.add_tag(Tag::new(ui.tag_name_input.clone(), Some(color)));
                        ui.tag_name_input.clear();
                        ui.tag_hex_input.clear();
                    }
                }
            }
        }
        NoteFocus::Save => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) { save_note(app); app.note_ui.mode = NoteMode::Load; app.note_ui.list = app.db.load_all_note_task().unwrap_or_default(); }
        }
        NoteFocus::New => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) { new_note(app); }
        }
        NoteFocus::Load => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) { open_note_load_list(app); }
        }
    }
}

/// pinned/favourite notes float to the top (original relative order kept
/// within each group), plain notes after — mirrors todo's completed-last split.
pub fn note_display_order(list: &[Note_task], filter: NoteFilter) -> Vec<usize> {
    let visible: Vec<usize> = (0..list.len()).filter(|&i| match filter {
        NoteFilter::All => true,
        NoteFilter::Pinned => list[i].pinned,
        NoteFilter::Favourite => list[i].favorite,
    }).collect();

    let mut special: Vec<usize> = visible.iter().copied().filter(|&i| list[i].pinned || list[i].favorite).collect();
    let mut normal: Vec<usize> = visible.iter().copied().filter(|&i| !list[i].pinned && !list[i].favorite).collect();
    special.append(&mut normal);
    special
}

fn handle_note_list_key(app: &mut App, key: KeyEvent) {
    if app.note_ui.list.is_empty() {
        app.note_ui.list = app.db.load_all_note_task().unwrap_or_default();
    }

    if key.code == KeyCode::Char('q') {
        app.is_quit = true;
        app.db.save_all(&app.features).unwrap();
        return;
    }
    if key.code == KeyCode::Char('n') {
        new_note(app);
        app.note_ui.mode = NoteMode::Edit;
        return;
    }
    if key.code == KeyCode::Char('f') {
        app.note_ui.filter = app.note_ui.filter.next();
        app.note_ui.list_selected = 0;
        return;
    }

    let order = note_display_order(&app.note_ui.list, app.note_ui.filter);
    if order.is_empty() { return; }

    match key.code {
        KeyCode::Up => app.note_ui.list_selected = app.note_ui.list_selected.saturating_sub(1),
        KeyCode::Down => app.note_ui.list_selected = (app.note_ui.list_selected + 1).min(order.len() - 1),
        KeyCode::Enter => {
            let real_idx = order[app.note_ui.list_selected.min(order.len() - 1)];
            let task = app.note_ui.list[real_idx].clone();
            app.editor.buffer = Rope::from_str(&format!("{}\n", task.content));
            app.editor.cursor_x = 0;
            app.editor.cursor_y = 0;
            app.note_ui.editing = task;
            app.note_ui.mode = NoteMode::Edit;
            app.note_ui.focus = NoteFocus::Title;
        }
        _ => {}
    }
}

fn touch_note(app: &mut App) {
    app.note_ui.editing.updated_at = chrono::Utc::now();
}

fn save_note(app: &mut App) {
    app.note_ui.editing.content = app.editor.buffer.to_string();
    app.note_ui.editing.updated_at = chrono::Utc::now();
    app.db.save_note_task(&app.note_ui.editing).unwrap();
    app.features.notes.insert(app.note_ui.editing.clone());
}

fn new_note(app: &mut App) {
    app.note_ui.editing = Note_task::new(None, None, false, false, None, None, None);
    app.note_ui.tag_name_input.clear();
    app.note_ui.tag_hex_input.clear();
    app.editor.buffer = Rope::from_str("\n");
    app.editor.cursor_x = 0;
    app.editor.cursor_y = 0;
    app.note_ui.focus = NoteFocus::Title;
}

fn open_note_load_list(app: &mut App) {
    app.note_ui.list = app.db.load_all_note_task().unwrap_or_default();
    app.note_ui.list_selected = 0;
    app.note_ui.mode = NoteMode::Load;
}

}
```

### `src/input/pomo_input.rs`

- 4,138 bytes; 138 lines; SHA-256 `5d2b02cca199a7ab366cd85c9aeffaca280735db932f807c352ae8bd3ec57bc7`.

```rust
pub mod Input{
    use std::{process::Command, time::{Duration, Instant}};

use crossterm::event::{KeyCode, KeyEvent};

use crate::model::app::App::{App, PomoFocus};




pub fn tick_pomodoro(app: &mut App) {
    let pomo = &mut app.features.pomodero;
    if !pomo.running || pomo.paused {
        // reset the reference point so we don't "catch up" a bunch of
        // seconds the moment it's resumed
        app.pomo_last_second = Instant::now();
        return;
    }

    if app.pomo_last_second.elapsed() >= Duration::from_secs(1) {
        app.pomo_last_second = Instant::now();
        if pomo.duration_left > 0 {
            pomo.duration_left -= 1;
        }
        if pomo.duration_left == 0 {
            pomo.running = false;
            pomo.paused = false;
            pomo_notif();
        }
    }
}

pub fn pomo_notif(){
Command::new("notify-send").arg("Pomodoro Timer complete").arg("Time Up!Take a Break!").status().unwrap();
}

pub fn handle_pomodoro_key(app: &mut App, key: KeyEvent) {
    if key.code == KeyCode::Char('q') {
        app.is_quit = true;
        return;
    }

    let pomo = &mut app.features.pomodero;

    match key.code {
        KeyCode::Left => {
            pomo.focus = prev_pomo_focus(pomo.focus);
            return;
        }
        KeyCode::Right => {
            pomo.focus = next_pomo_focus(pomo.focus);
            return;
        }
        _ => {}
    }

    match pomo.focus {
        PomoFocus::Hour | PomoFocus::Minute | PomoFocus::Second => {
            if pomo.running {
                return;
            }
            match key.code {
                KeyCode::Up => bump_pomo_component(pomo, pomo.focus, 1),
                KeyCode::Down => bump_pomo_component(pomo, pomo.focus, -1),
                _ => {}
            }
        }
        PomoFocus::StartPause => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                if !pomo.running {
                    pomo.running = true;
                    pomo.paused = false;
                    app.pomo_last_second = Instant::now();
                } else if pomo.paused {
                    pomo.paused = false;
                    app.pomo_last_second = Instant::now();
                } else {
                    pomo.paused = true;
                }
            }
        }
        PomoFocus::Reset => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                pomo.duration_left = pomo.duration;
                app.pomo_last_second = Instant::now();
            }
        }
        PomoFocus::Cancel => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                pomo.running = false;
                pomo.paused = false;
                pomo.duration_left = pomo.duration;
            }
        }
    }
}

pub fn bump_pomo_component(pomo: &mut crate::model::pomodero::Pomodero::Pomodero, focus: PomoFocus, delta: i64) {
    let mut h = (pomo.duration / 3600) as i64;
    let mut m = ((pomo.duration % 3600) / 60) as i64;
    let mut s = (pomo.duration % 60) as i64;

    match focus {
        PomoFocus::Hour => h = (h + delta).rem_euclid(24),
        PomoFocus::Minute => m = (m + delta).rem_euclid(60),
        PomoFocus::Second => s = (s + delta).rem_euclid(60),
        _ => {}
    }

    pomo.duration = (h * 3600 + m * 60 + s) as usize;
    pomo.duration_left = pomo.duration;
}



pub fn next_pomo_focus(f: PomoFocus) -> PomoFocus {
    match f {
        PomoFocus::Hour => PomoFocus::Minute,
        PomoFocus::Minute => PomoFocus::Second,
        PomoFocus::Second => PomoFocus::StartPause,
        PomoFocus::StartPause => PomoFocus::Reset,
        PomoFocus::Reset => PomoFocus::Cancel,
        PomoFocus::Cancel => PomoFocus::Hour,
    }
}

pub fn prev_pomo_focus(f: PomoFocus) -> PomoFocus {
    match f {
        PomoFocus::Hour => PomoFocus::Cancel,
        PomoFocus::Minute => PomoFocus::Hour,
        PomoFocus::Second => PomoFocus::Minute,
        PomoFocus::StartPause => PomoFocus::Second,
        PomoFocus::Reset => PomoFocus::StartPause,
        PomoFocus::Cancel => PomoFocus::Reset,
    }
}

}
```

### `src/input/setting_input.rs`

- 4,182 bytes; 98 lines; SHA-256 `c676f47c4e8b5d0ae00f13025883ef359c76aa110e0b0e0d31a44130a3c55e2b`.

```rust
pub mod Input{
use crossterm::event::{KeyEvent, KeyModifiers,KeyCode};

use crate::{input::general_input::Input::handle_color_picker_field_key, model::app::App::{App, SettingsFocus, parse_autosave_duration, parse_fmt_date}};

   

 
pub fn handle_settings_key(app: &mut App, key: KeyEvent) {
    if key.code == KeyCode::Char('q') && app.settings.settings_ui.focus != SettingsFocus::Timezone
        && app.settings.settings_ui.focus != SettingsFocus::AutosaveFreq && app.settings.settings_ui.focus != SettingsFocus::Datefmt{
        app.is_quit = true;
        return;
    }
    if key.code == KeyCode::Char('s') && key.modifiers.contains(KeyModifiers::CONTROL){
        app.settings.save().unwrap();
    }
    match key.code {
        KeyCode::Up => { cycle_settings_focus(app, false); return; }
        KeyCode::Down => { cycle_settings_focus(app, true); return; }
        _ => {}
    }

    match app.settings.settings_ui.focus {
        SettingsFocus::ColorPicker => handle_color_picker_field_key(app, key), // your existing Left/Right/digit logic, unchanged
        SettingsFocus::AutosaveEnabled => {
            if matches!(key.code, KeyCode::Left | KeyCode::Right | KeyCode::Enter) {
                app.settings.autosave = !app.settings.autosave;
            }
        }
        SettingsFocus::AutosaveFreq => {
            let ui = &mut app.settings.settings_ui;
            match key.code {
                KeyCode::Char(c) => ui.autosave_freq_input.push(c),
                KeyCode::Backspace => { ui.autosave_freq_input.pop(); }
                _ => {}
            }
            match parse_autosave_duration(&ui.autosave_freq_input) {
                Some(secs) => { ui.autosave_freq_valid = true; app.settings.autosave_freq = secs; }
                None => ui.autosave_freq_valid = false,
            }
        },
        SettingsFocus::Datefmt => {
          let ui = &mut app.settings.settings_ui;
          match key.code{
          KeyCode::Char(c) => ui.date_fmt.push(c),
          KeyCode::Backspace => {ui.date_fmt.pop();},
          _ => {}
          }
          match parse_fmt_date(&ui.date_fmt){
            Ok(x) => {ui.date_valid = true;app.settings.date_format = x;},
            _ => ui.date_valid = false,
          }

        }
        SettingsFocus::Currency => match key.code {
            KeyCode::Left => app.settings.currency = app.settings.currency.prev(),
            KeyCode::Right => app.settings.currency = app.settings.currency.next(),
            _ => {}
        },
        SettingsFocus::Timezone => {
            let ui = &mut app.settings.settings_ui;
            match key.code {
                KeyCode::Char(c) => ui.timezone_input.push(c),
                KeyCode::Backspace => { ui.timezone_input.pop(); }
                _ => {}
            }
            app.settings.timezone = ui.timezone_input.clone(); // TODO: validate/map real IANA zones later
        },
        SettingsFocus::AutocompleteEnabled =>{
            if matches!(key.code, KeyCode::Left | KeyCode::Right | KeyCode::Enter) {
                app.settings.autocomplete = !app.settings.autocomplete;
            }
        },
        SettingsFocus::ConfirmdeleteEnabled => {
            if matches!(key.code, KeyCode::Left | KeyCode::Right | KeyCode::Enter) {
                app.settings.confirm_delete = !app.settings.confirm_delete;
            }
        },
        SettingsFocus::VimmodeEnabled => {
            if matches!(key.code, KeyCode::Left | KeyCode::Right | KeyCode::Enter) {
                app.settings.vim_mode = !app.settings.vim_mode;
            }
        }
    }
}

fn cycle_settings_focus(app: &mut App, forward: bool) {
    let order = [SettingsFocus::ColorPicker, SettingsFocus::AutosaveEnabled, SettingsFocus::AutosaveFreq,SettingsFocus::AutocompleteEnabled,SettingsFocus::VimmodeEnabled,SettingsFocus::ConfirmdeleteEnabled,SettingsFocus::Datefmt, SettingsFocus::Currency, SettingsFocus::Timezone];
    let i = order.iter().position(|f| *f == app.settings.settings_ui.focus).unwrap();
    let next = if forward { (i + 1) % order.len() } else { (i + order.len() - 1) % order.len() };
    app.settings.settings_ui.focus = order[next];
}




}
```

### `src/input/todo_input.rs`

- 8,745 bytes; 200 lines; SHA-256 `da8a3f0c09d6ffd1a0bd95507a8eb68d17d1da0ba6c444b649aa45fa5ac36e02`.

```rust
pub mod Input{
    use crossterm::event::{KeyCode, KeyEvent, KeyModifiers};


use crate::input::general_input::Input::{parse_due_date_input, parse_hex_color};
use crate::model::app::App::App;
use crate::model::app::App::{TodoFocus, TodoMode};
use crate::model::meta::Meta::{Tag};
use crate::model::todo::Todo::Todo_task;                    


pub fn handle_todo_key(app: &mut App, key: KeyEvent) {

    match app.todo_ui.mode {
        TodoMode::Load => handle_todo_list_key(app, key),
        TodoMode::Edit => handle_todo_edit_key(app, key),
    }
}

pub fn todo_display_order(list: &[Todo_task]) -> Vec<usize> {
    let mut incomplete: Vec<usize> = (0..list.len()).filter(|&i| !list[i].status).collect();
    let mut complete: Vec<usize> = (0..list.len()).filter(|&i| list[i].status).collect();
    incomplete.append(&mut complete);
    incomplete
}

fn handle_todo_list_key(app: &mut App, key: KeyEvent) {
    if app.todo_ui.list.is_empty() {
        app.todo_ui.list = app.db.load_all_todo_task().unwrap_or_default();
    }

    if key.code == KeyCode::Char('q') {
        app.is_quit = true;
        app.db.save_all(&app.features).unwrap();
        return;
    }
    if key.code == KeyCode::Char('n') {
        app.todo_ui.editing = Todo_task::new("Untitled".to_string(), None, None, None, Vec::new(), None, None);
        app.todo_ui.tag_name_input.clear();
        app.todo_ui.tag_hex_input.clear();
        app.todo_ui.due_date_input.clear();
        app.todo_ui.due_date_valid = true;
        app.todo_ui.mode = TodoMode::Edit;
        app.todo_ui.focus = TodoFocus::Title;
        return;
    }

    let order = todo_display_order(&app.todo_ui.list);
    if order.is_empty() { return; }

    match key.code {
        KeyCode::Up => app.todo_ui.list_selected = app.todo_ui.list_selected.saturating_sub(1),
        KeyCode::Down => app.todo_ui.list_selected = (app.todo_ui.list_selected + 1).min(order.len() - 1),
        KeyCode::Left | KeyCode::Right => app.todo_ui.checkbox_focused = !app.todo_ui.checkbox_focused,
        KeyCode::Enter => {
            let real_idx = order[app.todo_ui.list_selected.min(order.len() - 1)];
            if app.todo_ui.checkbox_focused {
                let task = &mut app.todo_ui.list[real_idx];
                task.status = !task.status;
                task.completed_at = if task.status { Some(chrono::Utc::now()) } else { None };
                app.db.save_todo_task(task).unwrap();
            } else {
                let task = app.todo_ui.list[real_idx].clone();
                app.todo_ui.due_date_input = task.due_date.map(|d| d.format("%Y-%m-%d %H:%M").to_string()).unwrap_or_default();
                app.todo_ui.due_date_valid = true;
                app.todo_ui.editing = task;
                app.todo_ui.mode = TodoMode::Edit;
                app.todo_ui.focus = TodoFocus::Title;
            }
        }
        _ => {}
    }
}

fn handle_todo_edit_key(app: &mut App, key: KeyEvent) {
    if key.modifiers.contains(KeyModifiers::CONTROL) && matches!(key.code, KeyCode::Char('n') | KeyCode::Down) {
        app.todo_ui.focus = app.todo_ui.focus.next();
        return;
    }
    if key.modifiers.contains(KeyModifiers::CONTROL) && matches!(key.code, KeyCode::Char('p') | KeyCode::Up) {
        app.todo_ui.focus = app.todo_ui.focus.prev();
        return;
    }
    if app.todo_ui.focus != TodoFocus::Description {
        match key.code {
            KeyCode::Up => { app.todo_ui.focus = app.todo_ui.focus.prev(); return; }
            KeyCode::Down => { app.todo_ui.focus = app.todo_ui.focus.next(); return; }
            _ => {}
        }
    }

    if key.code == KeyCode::Esc {
        app.todo_ui.mode = TodoMode::Load;
        return;
    }

    let text_field = matches!(app.todo_ui.focus,
        TodoFocus::Title | TodoFocus::Description | TodoFocus::TagName
        | TodoFocus::TagHex | TodoFocus::Member | TodoFocus::Topic | TodoFocus::DueDate);
    if key.code == KeyCode::Char('q') && !text_field {
        app.is_quit = true;
        app.db.save_all(&app.features).unwrap();
        return;
    }

    match app.todo_ui.focus {
        TodoFocus::Title => match key.code {
            KeyCode::Char(c) => { app.todo_ui.editing.title.push(c); }
            KeyCode::Backspace => { app.todo_ui.editing.title.pop(); }
            _ => {}
        },
        TodoFocus::Description => match key.code {
            KeyCode::Char(c) => { app.todo_ui.editing.description.get_or_insert_with(String::new).push(c); }
            KeyCode::Backspace => { if let Some(d) = app.todo_ui.editing.description.as_mut() { d.pop(); } }
            _ => {}
        },
        TodoFocus::Status => {
            if matches!(key.code, KeyCode::Left | KeyCode::Right | KeyCode::Enter) {
                app.todo_ui.editing.status = !app.todo_ui.editing.status;
                app.todo_ui.editing.completed_at = if app.todo_ui.editing.status { Some(chrono::Utc::now()) } else { None };
            }
        }
        TodoFocus::Priority => match key.code {
            KeyCode::Left => app.todo_ui.editing.priority = app.todo_ui.editing.priority.prev(),
            KeyCode::Right => app.todo_ui.editing.priority = app.todo_ui.editing.priority.next(),
            _ => {}
        },
        TodoFocus::DueDate => {
            match key.code {
                KeyCode::Char(c) => app.todo_ui.due_date_input.push(c),
                KeyCode::Backspace => { app.todo_ui.due_date_input.pop(); }
                _ => {}
            }
            match parse_due_date_input(&app.todo_ui.due_date_input) {
                Some(dt) => { app.todo_ui.due_date_valid = true; app.todo_ui.editing.due_date = Some(dt); }
                None if app.todo_ui.due_date_input.is_empty() => { app.todo_ui.due_date_valid = true; app.todo_ui.editing.due_date = None; }
                None => app.todo_ui.due_date_valid = false,
            }
        }
        TodoFocus::Member => match key.code {
            KeyCode::Char(c) if !c.is_whitespace() => app.todo_ui.editing.member.get_or_insert_with(String::new).push(c),
            KeyCode::Backspace => { if let Some(m) = app.todo_ui.editing.member.as_mut() { m.pop(); } }
            _ => {}
        },
        TodoFocus::Topic => match key.code {
            KeyCode::Char(c) if !c.is_whitespace() => app.todo_ui.editing.topic.get_or_insert_with(String::new).push(c),
            KeyCode::Backspace => { if let Some(t) = app.todo_ui.editing.topic.as_mut() { t.pop(); } }
            _ => {}
        },
        TodoFocus::TagName => match key.code {
            KeyCode::Char(c) if !c.is_whitespace() => app.todo_ui.tag_name_input.push(c),
            KeyCode::Backspace => { app.todo_ui.tag_name_input.pop(); }
            _ => {}
        },
        TodoFocus::TagHex => match key.code {
            KeyCode::Char(c) if c.is_ascii_hexdigit() => { if app.todo_ui.tag_hex_input.len() < 6 { app.todo_ui.tag_hex_input.push(c); } }
            KeyCode::Backspace => { app.todo_ui.tag_hex_input.pop(); }
            _ => {}
        },
        TodoFocus::TagAdd => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                let ui = &mut app.todo_ui;
                if !ui.tag_name_input.is_empty() && ui.tag_hex_input.len() == 6 {
                    if let Some(color) = parse_hex_color(&ui.tag_hex_input) {
                        ui.editing.tags.push(Tag::new(ui.tag_name_input.clone(), Some(color)));
                        ui.tag_name_input.clear();
                        ui.tag_hex_input.clear();
                    }
                }
            }
        }
        TodoFocus::Save => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                app.db.save_todo_task(&app.todo_ui.editing).unwrap();
                app.todo_ui.list = app.db.load_all_todo_task().unwrap_or_default();
                app.todo_ui.mode = TodoMode::Load;
            }
        }
        TodoFocus::New => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                app.todo_ui.editing = Todo_task::new("Untitled".to_string(), None, None, None, Vec::new(), None, None);
                app.todo_ui.tag_name_input.clear();
                app.todo_ui.tag_hex_input.clear();
                app.todo_ui.due_date_input.clear();
                app.todo_ui.due_date_valid = true;
                app.todo_ui.focus = TodoFocus::Title;
            }
        }
        TodoFocus::Load => {
            if matches!(key.code, KeyCode::Enter | KeyCode::Char(' ')) {
                app.todo_ui.list = app.db.load_all_todo_task().unwrap_or_default();
                app.todo_ui.list_selected = 0;
                app.todo_ui.mode = TodoMode::Load;
            }
        }
    }
}


}
```

### `src/main.rs`

- 3,499 bytes; 137 lines; SHA-256 `2fc01d302bce5163649ef5b8ad67c16ed29b71779334841b88ddb94348419b1e`.

```rust
mod helper;
mod model;
mod ratatoskr;
mod db;
mod tree;
mod conversion;
mod run;
mod render;
mod input;

use helper::Helper;
use once_cell::sync::Lazy;
use run::Run;
use std::{io, time::Instant};
use std::time::Duration;
 
use crossterm::{
    event::{
        DisableMouseCapture, EnableMouseCapture,
    },
    execute,
    terminal::{disable_raw_mode, enable_raw_mode, EnterAlternateScreen, LeaveAlternateScreen},
};
use ratatui::{
    backend::CrosstermBackend, 
    Terminal,
};
use std::io::stdout;


use std::sync::{
    atomic::{AtomicBool, Ordering},
    Arc,
};


    static running:Lazy<Arc<AtomicBool>> = Lazy::new(|| Arc::new(AtomicBool::new(true)));
    static r: Lazy<Arc<AtomicBool>> = Lazy::new(|| running.clone());

pub fn add_sigint_handler(){

    ctrlc::set_handler(move || {
        r.store(false, Ordering::SeqCst);
    }).unwrap();
}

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

use conversion::Conversion;

use crate::model::app::App::{App};
fn main() -> anyhow::Result<()> {
    add_sigint_handler();
    let original_hook = std::panic::take_hook();
    std::panic::set_hook(Box::new(move |panic_info| {
        let _ = restore_terminal(); 
        original_hook(panic_info);
    }));

    let mut clargs = Helper::CLI::new();
    clargs.Parse_Args();
    if clargs.debug {
        println!("{clargs:?}");
    }
    let rt = tokio::runtime::Runtime::new()?;
    rt.block_on(Conversion::update_exchange_rates())?;
    


    
    let db_url = format!("mysql://{}:{}@localhost:{}/{}",clargs.user,clargs.password.unwrap_or("".to_string()),clargs.port,clargs.database);
    let mut app = App::new(if let Some(x) = clargs.url {x} else {db_url});
    if let Some(x) = clargs.settings{
        app.settings.load(x);
    }
    if clargs.clear{
        app.db.clear()?;
    }
    app.db.init_dbs()?;
    println!("Database Init Completed");

    for i in app.db.load_all_tags()?{
        app.features.tags.insert(i);
    }
    for i in app.db.load_all_journal_task()?{
        app.features.journals.insert(i);
    }
    for i in app.db.load_all_note_task()?{
        app.features.notes.insert(i);
    }
    for i in app.db.load_all_todo_task()?{
        app.features.todos.insert(i);
    }
    for i in app.db.get_events()?{
        app.features.calendars.insert(i);
    }
    app.features.finance = app.db.load_ledger()?;
    println!("All data collected");

    enable_raw_mode()?;
    let mut stdout = io::stdout();
    execute!(stdout,EnterAlternateScreen,EnableMouseCapture)?;
    let backend = CrosstermBackend::new(stdout);
    let terminal = Terminal::new(backend)?;
    let mut terminal = TerminalGuard {terminal};
    app.pomo_last_second = Instant::now();
    let tick_rate = Duration::from_millis(100);
    let ret = Run::run_app(&mut terminal.terminal,&mut app,tick_rate);
    disable_raw_mode()?;
    execute!(&mut &mut terminal.terminal.backend_mut(),LeaveAlternateScreen,DisableMouseCapture)?;
    terminal.terminal.show_cursor()?;
    if let Err(x) = ret{
        eprintln!("Err: {x}");
    } 
    Ok(())
}


fn restore_terminal() -> io::Result<()> {
    disable_raw_mode()?;
    execute!(stdout(), LeaveAlternateScreen)?;
    Ok(())
}
```

### `src/model/app.rs`

- 32,861 bytes; 1,121 lines; SHA-256 `47d00f5d356f25faf27077058a57b5eb131cddd9d91f22341f115413b6eff76f`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod App{
use std::{collections::HashSet, fs, hash::Hash, io, time::Instant};


use crate::{db::Database::Database, model::{calendar::Calendar::Calendar_task, finance::Finance::{Finance_task, Ledger}, journal::Journal::Journal_task, meta::Meta::{MyColor, Tag, Txn_Type}, notes::Note::Note_task, pomodero::Pomodero, todo::Todo::Todo_task}};

use ratatui::layout::Rect;
use rust_decimal::{Decimal, prelude::Zero};
use crate::Conversion::CONVERSION_RATES;
use serde::{Deserialize,Serialize};
use ropey::Rope;
use chrono::{Utc,NaiveDate, Datelike, Duration as ChronoDuration};
pub struct Feature_set {
    pub todos: HashSet<Todo_task>,
    pub notes: HashSet<Note_task>,
    pub journals: HashSet<Journal_task>,
    pub finance: Ledger,
    pub calendars: HashSet<Calendar_task>,
    pub tags: HashSet<Tag>,
    pub pomodero:Pomodero::Pomodero,
}

// TODO: LOAD THESE FEATURES FROM DB

impl Default for Feature_set{
    fn default() -> Self {
        Self { todos: HashSet::new(), notes: HashSet::new(), journals: HashSet::new(), finance: Ledger::new(), calendars: HashSet::new(), tags: HashSet::new() ,pomodero:Pomodero::Pomodero::default()}
    }

}



pub struct App {
    pub features: Feature_set,
    pub db: Database,
    pub settings:Settings,
    pub page:Page,
    pub editor:EditorState,
    pub last_editor_section: Rect,
    pub is_quit: bool,
    pub pomo_last_second: std::time::Instant,
    pub journal_ui: JournalUiState,
    pub note_ui:NoteUiState,
    pub todo_ui: TodoUiState,
    pub ledger_ui: LedgerUiState,    
    pub calendar_ui: CalendarUiState,
}

impl App {
    pub fn new(url:String) -> Self {
        Self {
            features: Feature_set::default(),
            db: Database::new(&url).unwrap(),
            settings: Settings::default(),
            page: Page::Home,
            editor: EditorState::default(),
            last_editor_section:Rect::default(),
            is_quit: false,
            pomo_last_second:Instant::now(),
            journal_ui:JournalUiState::default(),
            note_ui: NoteUiState::default(),
            todo_ui:TodoUiState::default(),
            ledger_ui: LedgerUiState::default(),
            calendar_ui: CalendarUiState::default()
        }
    }
}



pub enum Page{
    Home,
    Journal,
    Note,
    Todo,
    Calendar,
    Finance,
    Pomodoro,
    Settings
}

impl Page{
    pub const ALL:[Page;8] = [
        Page::Home,
        Page::Journal,
        Page::Note,
        Page::Todo,
        Page::Calendar,
        Page::Pomodoro,
        Page::Finance,
        Page::Settings,
    ];

    pub fn title(&self) -> &'static str{
        match self {
            Page::Home => "Home",
            Page::Journal => "Journal",
            Page::Note => "Note",
            Page::Todo => "Todo",
            Page::Calendar => "Calendar",
            Page::Pomodoro => "Pomodoro",
            Page::Finance => "Finance",
            Page::Settings => "Settings",
        }
    }

    pub fn idx(&self) -> usize {
        match self {
            Page::Home => 0,
            Page::Journal => 1,
            Page::Note => 2,
            Page::Todo => 3,
            Page::Calendar => 4,
            Page::Pomodoro => 5,
            Page::Finance => 6,
            Page::Settings => 7,
        }
    }

    pub fn from_idx(i: usize) -> Page {
        match i % 8 {
            0 => Page::Home,
            1 => Page::Journal,
            2 => Page::Note,
            3 => Page::Todo,
            4 => Page::Calendar,
            5 => Page::Pomodoro,
            6 => Page::Finance,
            _ => Page::Settings,
        }
    }


}


#[derive(Debug,PartialEq, Eq,Clone)]
pub struct EditorState {
    pub mode: EditorMode,
    pub cursor_x: usize,
    pub cursor_y: usize,
    pub dirty: bool,
    pub buffer: Rope, // TODO: swap per active task/page instead of one shared demo buffer
    pub vim: Vimstate,
}

#[derive(Debug,PartialEq, Eq,Hash,Clone, Copy)]
pub enum EditorMode{
    Normal,
    Vim
}

impl Default for EditorState{
    fn default() -> Self {
        Self { mode: EditorMode::Normal, cursor_x: 0, cursor_y: 0, dirty: false,buffer:Rope::from_str("Start Typing\n"),vim:Vimstate::default()}
    }

}

#[derive(Debug, PartialEq, Eq, Clone, Copy)]
pub enum Vim_mode {
    Normal,
    Insert,
}

/// for mutli key vim command
#[derive(Debug, PartialEq, Eq, Clone, Copy,)]
pub enum Pending {
    None,
    G,  // 'g'
    Y,  // 'y' (yy) or 'i' (yiw)
    YI, // ''w'
    D,  // 'd' (dd) or 'i' (diw)
    DI, // 'w'
    R,  // replacement char
}
 
#[derive(PartialEq, Eq, Debug, Clone, Copy)]
pub enum PomoFocus {
    Hour,
    Minute,
    Second,
    StartPause,
    Reset,
    Cancel,
}


impl PomoFocus{
    const ALL:[PomoFocus;6] = [
    PomoFocus::Hour,
    PomoFocus::Minute,
    PomoFocus::Second,
    PomoFocus::StartPause,
    PomoFocus::Reset,
    PomoFocus::Cancel,
    ];

    pub fn title(&self) -> String{
        match self{
    PomoFocus::Hour => "Hour",
    PomoFocus::Minute => "Minute",
    PomoFocus::Second => "Second",
    PomoFocus::StartPause => "Start/Pause",
    PomoFocus::Reset => "Reset",
    PomoFocus::Cancel => "Cancel",   
        }.to_string()
    }

    pub fn idx(&self) -> usize{
        match self{
    PomoFocus::Hour => 0,
    PomoFocus::Minute => 1,
    PomoFocus::Second => 2,
    PomoFocus::StartPause => 3,
    PomoFocus::Reset => 4,
    PomoFocus::Cancel => 5,

        }
    }

    pub fn from_idx(&self,idx:usize) -> Self{
        match idx{
        0 => PomoFocus::Hour,
        1 => PomoFocus::Minute,
        2 => PomoFocus::Second,
        3 => PomoFocus::StartPause,
        4 => PomoFocus::Reset,
        5 => PomoFocus::Cancel,
        _ => PomoFocus::Cancel
        }
    }

    pub fn next(self) -> PomoFocus { let i = Self::ALL.iter().position(|c| *c == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }
    pub fn prev(self) -> PomoFocus { let i = Self::ALL.iter().position(|c| *c == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }

}




#[derive(Debug, PartialEq, Eq, Clone)]
pub struct Vimstate {
    pub submode: Vim_mode,
    pub pending: Pending,
    pub register: String,
    pub register_line: bool,
}
 
impl Default for Vimstate {
    fn default() -> Self {
        Self {
            submode: Vim_mode::Normal,
            pending: Pending::None,
            register: String::new(),
            register_line: false,
        }
    }
}




#[derive(Debug, Clone, Copy,Serialize,Deserialize,PartialEq, Eq)]
pub enum Color_channel {
    R,
    G,
    B,
}

impl Color_channel{
    pub fn next(self) -> Color_channel {
        match self {
            Color_channel::R => Color_channel::G,
            Color_channel::G => Color_channel::B,
            Color_channel::B => Color_channel::R,
        }
    }
    pub fn prev(self) -> Color_channel {
        match self {
            Color_channel::R => Color_channel::B,
            Color_channel::G => Color_channel::R,
            Color_channel::B => Color_channel::G,
        }
    }


}

/// Live/interactive RGB color picker state.
#[derive(Debug, Clone,Serialize,Deserialize)]
pub struct ColorPickerState {
    pub selected: Color_channel,
    pub component: Theme_comp,
    pub buffers: [String;3],
}
 
impl ColorPickerState {
    pub fn new(theme: &Theme) -> Self {
        let mut s = Self {
            component: Theme_comp::Primary,
            selected: Color_channel::R,
            buffers: [String::new(), String::new(), String::new()],
        };
        s.reload_from_theme(theme);
        s
    }
 
    /// Refill the text buffers from the theme (call after switching component).
    pub fn reload_from_theme(&mut self, theme: &Theme) {
        let c = self.component.get(theme);
        self.buffers = [
            c.channel(Color_channel::R).to_string(),
            c.channel(Color_channel::G).to_string(),
            c.channel(Color_channel::B).to_string(),
        ];
    }
 
    pub fn buffer_mut(&mut self, ch: Color_channel) -> &mut String {
        match ch {
            Color_channel::R => &mut self.buffers[0],
            Color_channel::G => &mut self.buffers[1],
            Color_channel::B => &mut self.buffers[2],
        }
    }
 
    /// Parse current focused buffer, clamp 0-255, write straight into theme
    /// live as you type.
    pub fn commit_focused_channel(&mut self, theme: &mut Theme) {
        let raw = self.buffer_mut(self.selected).clone();
        let value: u8 = raw.parse::<u32>().unwrap_or(0).min(255) as u8;
        let updated = self.component.get(theme).with_channel(self.selected,value);
        self.component.set(theme, updated);
    }
}




#[derive(Serialize,Deserialize,Debug)]

pub struct Settings {
    pub color_picker:ColorPickerState,
    pub theme: Theme,
    pub autosave: bool,
    pub autosave_freq: usize,
    pub vim_mode: bool,
    pub confirm_delete: bool,
    pub date_format: String,
    pub timezone: String,
    pub autocomplete: bool,
    pub currency: Currency,
    pub settings_ui: SettingsUiState,
}

impl Default for Settings{
    fn default() -> Self {
        let theme = Theme::default();
        Self { color_picker: ColorPickerState::new(&theme), theme, autosave: false, autosave_freq: 0, vim_mode: false, confirm_delete: true, date_format: "dd-mm-yyyy".to_string(), timezone: "Utc".to_string(), autocomplete: false, currency: Currency::INR,settings_ui:SettingsUiState { autosave_freq_input: "0 sec".to_string(), autosave_freq_valid: false, timezone_input: "UTC".to_string(),..Default::default()}}
    }

}


impl Settings{

pub fn new() -> Settings{
let theme = Theme::default();
Self { theme,autocomplete:false, autosave: false,autosave_freq:0, vim_mode: false, confirm_delete: true, date_format:"dd-mm-yyyy".to_string(),timezone:"Utc".to_string(),currency:Currency::INR,color_picker:ColorPickerState::new(&theme),settings_ui:SettingsUiState {autosave_freq_input: "0 sec".to_string(), autosave_freq_valid: false, timezone_input: "Utc".to_string(),..Default::default()}}
}

pub fn save(&self) -> io::Result<()>{
fs::write("settings.json",serde_json::to_string_pretty(self)?)?;
Ok(())    
}

fn set(&mut self,other: Settings) {
self.theme = other.theme;
self.autosave = other.autosave;
self.vim_mode = other.vim_mode;
self.confirm_delete = other.confirm_delete;
self.date_format = other.date_format;
self.autosave_freq = other.autosave_freq;
self.timezone = other.timezone;
self.autocomplete = other.autocomplete;
self.currency = other.currency;
self.color_picker = other.color_picker;
}

pub fn load(&mut self,path:String) -> bool{
self.set(serde_json::from_str::<Settings>(&fs::read_to_string(path).unwrap()).unwrap());
true
}

}


#[derive(Debug, Clone, Copy, PartialEq, Eq,Serialize,Deserialize)]
pub enum SettingsFocus { ColorPicker, AutosaveEnabled, AutosaveFreq,AutocompleteEnabled,VimmodeEnabled,ConfirmdeleteEnabled,Datefmt, Currency, Timezone}

impl Default for SettingsFocus{
    fn default() -> Self {
        Self::ColorPicker
    }

}


#[derive(Debug, Clone, Default,Deserialize,Serialize)]
pub struct SettingsUiState {
    pub focus: SettingsFocus, // impl Default -> ColorPicker
    pub autosave_freq_input: String, // raw typed text, e.g. "2 hr 30 min"
    pub autosave_freq_valid: bool,
    pub autocomplete:bool,
    pub vim_mod: bool,
    pub confirm_delete:bool,
    pub date_fmt: String,
    pub date_valid:bool,
    pub timezone_input: String,
}

pub fn parse_fmt_date(fmtstr:&str) -> Result<String,std::fmt::Error>{
    use std::fmt::Write;
    let mut out = String::new();
    write!(out, "{}", Utc::now().format(fmtstr))?;
    Ok(out)
}


/// Parses "5 min", "60 sec", "2 hr 30 min" into seconds.
pub fn parse_autosave_duration(input: &str) -> Option<usize> {
    let mut total = 0usize;
    let mut chars = input.trim().chars().peekable();
    let mut saw_any = false;
    while chars.peek().is_some() {
        while chars.peek().map_or(false, |c| c.is_whitespace()) { chars.next(); }
        let mut num = String::new();
        while chars.peek().map_or(false, |c| c.is_ascii_digit()) { num.push(chars.next().unwrap()); }
        if num.is_empty() { return None; }
        while chars.peek().map_or(false, |c| c.is_whitespace()) { chars.next(); }
        let mut unit = String::new();
        while chars.peek().map_or(false, |c| c.is_alphabetic()) { unit.push(chars.next().unwrap()); }
        let n: usize = num.parse().ok()?;
        let mult = match unit.to_lowercase().as_str() {
            "s" | "sec" | "secs" | "second" | "seconds" => 1,
            "m" | "min" | "mins" | "minute" | "minutes" => 60,
            "h" | "hr" | "hrs" | "hour" | "hours" => 3600,
            "d" | "day" | "days" => 86400,
            _ => return None,
        };
        total += n * mult;
        saw_any = true;
        while chars.peek().map_or(false, |c| c.is_whitespace()) { chars.next(); }
    }
    saw_any.then_some(total)
}



#[derive(Serialize,Deserialize,Debug,Clone,Copy)]
pub struct Theme {
    pub primary: MyColor,
    pub secondary: MyColor,
    pub accent: MyColor,
    pub success: MyColor,
    pub warning: MyColor,
    pub error: MyColor,
    pub fontfg:MyColor,
    pub fontbg:MyColor,
}

impl Default for Theme{
fn default() -> Self {
    Theme { primary: MyColor::RGB(200, 200, 200), secondary: MyColor::White, accent: MyColor::BrightCyan, success: MyColor::BrightGreen, warning: MyColor::BrightYellow, error: MyColor::BrightRed,fontbg:MyColor::Black,fontfg:MyColor::BrightWhite}
}
}

impl Theme{

pub fn new(prim:Option<MyColor>,sec:Option<MyColor>,acc:Option<MyColor>,succ:Option<MyColor>,warning:Option<MyColor>,err:Option<MyColor>,fg:Option<MyColor>,bg:Option<MyColor>) -> Theme {
Self { primary: if let Some(x) = prim  {x} else{MyColor::Black},
       secondary: if let Some(x) = sec {x} else{MyColor::White},
       accent:  if let Some(x) = acc {x} else{MyColor::BrightCyan},
       success:  if let Some(x) = succ {x} else{MyColor::BrightGreen}, 
       warning:  if let Some(x) = warning {x} else{MyColor::BrightYellow},
       error:  if let Some(x) = err {x} else{MyColor::BrightRed},
       fontfg: fg.unwrap_or(MyColor::BrightWhite),
       fontbg: bg.unwrap_or(MyColor::Black),
    }
       
}

pub fn Save(&self) -> io::Result<()>{
    fs::write("theme.json",serde_json::to_string_pretty(self).unwrap())?;
    Ok(())
}
pub fn set(&mut self,new_t:Theme) {
self.primary = new_t.primary;
self.secondary = new_t.secondary;
self.accent = new_t.accent;
self.success = new_t.success;
self.warning = new_t.warning;
self.error = new_t.error;
self.fontfg = new_t.fontfg;
self.fontbg = new_t.fontbg;
}

pub fn Load(&mut self,conf_path: Option<String>){
    self.set(serde_json::from_str::<Theme>(&fs::read_to_string(if let Some(x) = conf_path{x} else {"theme.json".to_string()}).unwrap()).unwrap());
}


}

#[derive(Debug, Clone, Copy, PartialEq, Eq,Serialize,Deserialize)]
pub enum Theme_comp {
    Primary,
    Secondary,
    Accent,
    Success,
    Warning,
    Error,
    FontFG,
    FontBG
}
 
impl Theme_comp {
    pub const ALL: [Theme_comp; 8] = [
        Theme_comp::Primary,
        Theme_comp::Secondary,
        Theme_comp::Accent,
        Theme_comp::Success,
        Theme_comp::Warning,
        Theme_comp::Error,
        Theme_comp::FontFG,
        Theme_comp::FontBG,
    ];
 
    pub fn title(self) -> &'static str {
        match self {
            Theme_comp::Primary => "Primary",
            Theme_comp::Secondary => "Secondary",
            Theme_comp::Accent => "Accent",
            Theme_comp::Success => "Success",
            Theme_comp::Warning => "Warning",
            Theme_comp::Error => "Error",
            Theme_comp::FontFG => "FontFG",
            Theme_comp::FontBG => "FontBG",
        }
    }
 
    pub fn get(self, theme: &Theme) -> MyColor {
        match self {
            Theme_comp::Primary => theme.primary,
            Theme_comp::Secondary => theme.secondary,
            Theme_comp::Accent => theme.accent,
            Theme_comp::Success => theme.success,
            Theme_comp::Warning => theme.warning,
            Theme_comp::Error => theme.error,
            Theme_comp::FontFG => theme.fontfg,
            Theme_comp::FontBG => theme.fontbg,
        }
    }
 
    pub fn set(self, theme: &mut Theme, c: MyColor) {
        let slot = match self {
            Theme_comp::Primary => &mut theme.primary,
            Theme_comp::Secondary => &mut theme.secondary,
            Theme_comp::Accent => &mut theme.accent,
            Theme_comp::Success => &mut theme.success,
            Theme_comp::Warning => &mut theme.warning,
            Theme_comp::Error => &mut theme.error,
            Theme_comp::FontBG => &mut theme.fontbg,
            Theme_comp::FontFG => &mut theme.fontfg,
        };
        *slot = c;
    }
 
    pub fn next(self) -> Theme_comp {
        let i = Theme_comp::ALL.iter().position(|c| *c == self).unwrap();
        Theme_comp::ALL[(i + 1) % Theme_comp::ALL.len()]
    }
    pub fn prev(self) -> Theme_comp {
        let i = Theme_comp::ALL.iter().position(|c| *c == self).unwrap();
        Theme_comp::ALL[(i + Theme_comp::ALL.len() - 1) % Theme_comp::ALL.len()]
    }
}




#[derive(Serialize,Deserialize,Debug,Hash,PartialEq, Eq,Clone, Copy)]
pub enum Currency {
    USD,
    EUR,
    GBP,
    INR,
    JPY,
    CNY,
    AUD,
    CAD,
    CHF,
    SEK,
    NOK,
    DKK,
    NZD,
    SGD,
    HKD,
    KRW,
    TWD,
    THB,
    MYR,
    IDR,
    PHP,
    VND,
    PKR,
    BDT,
    LKR,
    NPR,
    AED,
    SAR,
    QAR,
    KWD,
    BHD,
    OMR,
    ILS,
    TRY,
    RUB,
    UAH,
    PLN,
    CZK,
    HUF,
    RON,
    BGN,
    HRK,
    RSD,
    MXN,
    BRL,
    ARS,
    CLP,
    COP,
    PEN,
    ZAR,
    NGN,
    EGP,
    MAD,
    KES,
    ETB,
}
pub fn convert(
    amount: Decimal,
    to: Currency,
) -> Option<Decimal> {
    let map = CONVERSION_RATES.read().unwrap();
    let from_rate = map.get(&Currency::INR)?;
    let to_rate = map.get(&to)?;
    Some(amount / *from_rate * *to_rate)
}


impl Currency {
    const ALL: [Currency; 55] = [    Currency::USD,
    Currency::EUR,
    Currency::GBP,
    Currency::INR,
    Currency::JPY,
    Currency::CNY,
    Currency::AUD,
    Currency::CAD,
    Currency::CHF,
    Currency::SEK,
    Currency::NOK,
    Currency::DKK,
    Currency::NZD,
    Currency::SGD,
    Currency::HKD,
    Currency::KRW,
    Currency::TWD,
    Currency::THB,
    Currency::MYR,
    Currency::IDR,
    Currency::PHP,
    Currency::VND,
    Currency::PKR,
    Currency::BDT,
    Currency::LKR,
    Currency::NPR,
    Currency::AED,
    Currency::SAR,
    Currency::QAR,
    Currency::KWD,
    Currency::BHD,
    Currency::OMR,
    Currency::ILS,
    Currency::TRY,
    Currency::RUB,
    Currency::UAH,
    Currency::PLN,
    Currency::CZK,
    Currency::HUF,
    Currency::RON,
    Currency::BGN,
    Currency::HRK,
    Currency::RSD,
    Currency::MXN,
    Currency::BRL,
    Currency::ARS,
    Currency::CLP,
    Currency::COP,
    Currency::PEN,
    Currency::ZAR,
    Currency::NGN,
    Currency::EGP,
    Currency::MAD,
    Currency::KES,
    Currency::ETB];
    pub fn title(self) -> &'static str {
        match self{
            Currency::USD => "USD",
            Currency::EUR => "EUR",
            Currency::GBP => "GBP",
            Currency::INR => "INR",
            Currency::JPY => "JPY",
            Currency::CNY => "CNY",
            Currency::AUD => "AUD",
            Currency::CAD => "CAD",
            Currency::CHF => "CHF",
            Currency::SEK => "SEK",
            Currency::NOK => "NOK",
            Currency::DKK => "DKK",
            Currency::NZD => "NZD",
            Currency::SGD => "SGD",
            Currency::HKD => "HKD",
            Currency::KRW => "KRW",
            Currency::TWD => "TWD",
            Currency::THB => "THB",
            Currency::MYR => "MYR",
            Currency::IDR => "IDR",
            Currency::PHP => "PHP",
            Currency::VND => "VND",
            Currency::PKR => "PKR",
            Currency::BDT => "BDT",
            Currency::LKR => "LKR",
            Currency::NPR => "NPR",
            Currency::AED => "AED",
            Currency::SAR => "SAR",
            Currency::QAR => "QAR",
            Currency::KWD => "KWD",
            Currency::BHD => "BHD",
            Currency::OMR => "OMR",
            Currency::ILS => "ILS",
            Currency::TRY => "TRY",
            Currency::RUB => "RUB",
            Currency::UAH => "UAH",
            Currency::PLN => "PLN",
            Currency::CZK => "CZK",
            Currency::HUF => "HUF",
            Currency::RON => "RON",
            Currency::BGN => "BGN",
            Currency::HRK => "HRK",
            Currency::RSD => "RSD",
            Currency::MXN => "MXN",
            Currency::BRL => "BRL",
            Currency::ARS => "ARS",
            Currency::CLP => "CLP",
            Currency::COP => "COP",
            Currency::PEN => "PEN",
            Currency::ZAR => "ZAR",
            Currency::NGN => "NGN",
            Currency::EGP => "EGP",
            Currency::MAD => "MAD",
            Currency::KES => "KES",
            Currency::ETB => "ETB",
        }
    }
    pub fn next(self) -> Currency { let i = Self::ALL.iter().position(|c| *c == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }
    pub fn prev(self) -> Currency { let i = Self::ALL.iter().position(|c| *c == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }
}


impl Default for Currency{
fn default() -> Self {
    Self::INR
}

}

impl TryFrom<&str> for Currency {
    type Error = ();

    fn try_from(s: &str) -> Result<Self, Self::Error> {
        match s {
            "USD" => Ok(Self::USD),
            "EUR" => Ok(Self::EUR),
            "GBP" => Ok(Self::GBP),
            "INR" => Ok(Self::INR),
            "JPY" => Ok(Self::JPY),
            "CNY" => Ok(Self::CNY),
            "AUD" => Ok(Self::AUD),
            "CAD" => Ok(Self::CAD),
            "CHF" => Ok(Self::CHF),
            "SEK" => Ok(Self::SEK),
            "NOK" => Ok(Self::NOK),
            "DKK" => Ok(Self::DKK),
            "NZD" => Ok(Self::NZD),
            "SGD" => Ok(Self::SGD),
            "HKD" => Ok(Self::HKD),
            "KRW" => Ok(Self::KRW),
            "TWD" => Ok(Self::TWD),
            "THB" => Ok(Self::THB),
            "MYR" => Ok(Self::MYR),
            "IDR" => Ok(Self::IDR),
            "PHP" => Ok(Self::PHP),
            "VND" => Ok(Self::VND),
            "PKR" => Ok(Self::PKR),
            "BDT" => Ok(Self::BDT),
            "LKR" => Ok(Self::LKR),
            "NPR" => Ok(Self::NPR),
            "AED" => Ok(Self::AED),
            "SAR" => Ok(Self::SAR),
            "QAR" => Ok(Self::QAR),
            "KWD" => Ok(Self::KWD),
            "BHD" => Ok(Self::BHD),
            "OMR" => Ok(Self::OMR),
            "ILS" => Ok(Self::ILS),
            "TRY" => Ok(Self::TRY),
            "RUB" => Ok(Self::RUB),
            "UAH" => Ok(Self::UAH),
            "PLN" => Ok(Self::PLN),
            "CZK" => Ok(Self::CZK),
            "HUF" => Ok(Self::HUF),
            "RON" => Ok(Self::RON),
            "BGN" => Ok(Self::BGN),
            "HRK" => Ok(Self::HRK),
            "RSD" => Ok(Self::RSD),
            "MXN" => Ok(Self::MXN),
            "BRL" => Ok(Self::BRL),
            "ARS" => Ok(Self::ARS),
            "CLP" => Ok(Self::CLP),
            "COP" => Ok(Self::COP),
            "PEN" => Ok(Self::PEN),
            "ZAR" => Ok(Self::ZAR),
            "NGN" => Ok(Self::NGN),
            "EGP" => Ok(Self::EGP),
            "MAD" => Ok(Self::MAD),
            "KES" => Ok(Self::KES),
            "ETB" => Ok(Self::ETB),
            _ => Err(()),
        }
    }
}

#[derive(PartialEq, Eq, Debug, Clone, Copy)]
pub enum JournalFocus {
    Title, Mood, Content, TagName, TagHex, TagAdd, Member, Topic, Save, New, Load,
}
impl JournalFocus {
    const ALL: [JournalFocus; 11] = [
        JournalFocus::Title, JournalFocus::Mood, JournalFocus::Content,
        JournalFocus::TagName, JournalFocus::TagHex, JournalFocus::TagAdd,
        JournalFocus::Member, JournalFocus::Topic,
        JournalFocus::Save, JournalFocus::New, JournalFocus::Load,
    ];
    pub fn next(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }
    pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }
}

#[derive(PartialEq, Eq, Debug, Clone, Copy)]
pub enum JournalMode { Edit, Load }

pub struct JournalUiState {
    pub mode: JournalMode,
    pub focus: JournalFocus,
    pub editing: Journal_task,
    pub tag_name_input: String,
    pub tag_hex_input: String,
    pub list: Vec<Journal_task>,
    pub list_selected: usize,
}
impl Default for JournalUiState {
    fn default() -> Self {
        Self {
            mode: JournalMode::Edit,
            focus: JournalFocus::Title,
            editing: Journal_task::new(None, None, None, None, None, None),
            tag_name_input: String::new(),
            tag_hex_input: String::new(),
            list: Vec::new(),
            list_selected: 0,
        }
    }
}



//  pub struct Note_task {
//      pub id: Uuid,
//      pub title: String,
//      pub content: String,
//      pub created_at: DateTime<Utc>,
//      pub updated_at: DateTime<Utc>,
//      pub pinned: bool,
//      pub favorite: bool,
//      pub tags: Vec<Tag>,
//      pub topic: Option<String>,
//      pub member: Option<String>
//  }



#[derive(Debug,PartialEq, Eq,Clone, Copy)]
pub enum NoteMode { Edit, Load }
pub struct NoteUiState{
    pub mode: NoteMode,
    pub focus:NoteFocus,
    pub editing: Note_task,    
    pub tag_name_input: String,
    pub tag_hex_input: String,
    pub list: Vec<Note_task>,
    pub list_selected: usize,
    pub filter:NoteFilter,
}

#[derive(Debug, PartialEq, Eq, Clone, Copy)]
pub enum NoteFilter { All, Pinned, Favourite }
impl NoteFilter {
    pub fn next(self) -> Self {
        match self {
            NoteFilter::All => NoteFilter::Pinned,
            NoteFilter::Pinned => NoteFilter::Favourite,
            NoteFilter::Favourite => NoteFilter::All,
        }
    }
    pub fn title(&self) -> &'static str {
        match self { NoteFilter::All => "All", NoteFilter::Pinned => "Pinned", NoteFilter::Favourite => "Favourite" }
    }
}

#[derive(Debug,PartialEq, Eq,Clone, Copy)]
pub enum NoteFocus {
    Title, Pinned, Favourite,Content, TagName, TagHex, TagAdd, Member, Topic, Save, New, Load,
}

impl NoteFocus {
    const ALL: [NoteFocus; 12] = [
        NoteFocus::Title, NoteFocus::Pinned,NoteFocus::Favourite, NoteFocus::Content,
        NoteFocus::TagName, NoteFocus::TagHex, NoteFocus::TagAdd,
        NoteFocus::Member, NoteFocus::Topic,
        NoteFocus::Save, NoteFocus::New, NoteFocus::Load,
    ];
    pub fn next(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }
    pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }
}


impl Default for NoteUiState{
    fn default() -> Self {
       Self { mode: NoteMode::Edit, focus: NoteFocus::Title, editing: Note_task::new(None, None, false, false, None, None, None), tag_name_input: String::new(), tag_hex_input: String::new(), list: Vec::new(), list_selected: 0 ,filter:NoteFilter::All}
    }
    
}


//  pub struct Todo_task {
//      pub id: Uuid,
//      pub title: String,
//      pub description: Option<String>,
//      pub status: bool,
//      pub priority: Priority,
//      pub due_date: Option<DateTime<Utc>>,
//      pub created_at: DateTime<Utc>,
//      pub completed_at: Option<DateTime<Utc>>,
//      pub tags: Vec<Tag>,
//      pub topic: Option<String>,
//      pub member: Option<String>,
//  }


#[derive(Debug,PartialEq, Eq,Clone, Copy)]
pub enum TodoFocus {
    Title, Description,Status, Priority,DueDate,TagName,TagHex, TagAdd, Member, Topic, Save, New, Load,
}

impl TodoFocus {
    const ALL: [TodoFocus; 13] = [
        TodoFocus::Status, TodoFocus::Title,TodoFocus::Description, TodoFocus::Priority,TodoFocus::DueDate,
        TodoFocus::TagName, TodoFocus::TagHex, TodoFocus::TagAdd,
        TodoFocus::Member, TodoFocus::Topic,
        TodoFocus::Save, TodoFocus::New, TodoFocus::Load,
    ];
    pub fn next(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }
    pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }
}


#[derive(Debug,PartialEq, Eq,Clone, Copy)]
pub enum TodoMode { Edit, Load }


pub struct TodoUiState{
    pub mode: TodoMode,
    pub focus:TodoFocus,
    pub editing: Todo_task,
    pub tag_name_input: String,
    pub tag_hex_input: String,
    pub list: Vec<Todo_task>,
    pub list_selected: usize,
    pub checkbox_focused: bool, 
    pub due_date_input: String, 
    pub due_date_valid: bool, 
}

impl Default for TodoUiState{
    fn default() -> Self {
        Self { mode: TodoMode::Load, focus: TodoFocus::Title, editing: Todo_task::new("Untitled".to_string(), None, None, None, Vec::new(), None, None), tag_name_input: String::new(), tag_hex_input: String::new(), list: Vec::new(), list_selected: 0,checkbox_focused:false,due_date_input:String::new(),due_date_valid:true}
    }

}



//    pub struct Finance_task{
//         id:Uuid,
//         item:String,
//         desc:Option<String>,
//         pub txn_type: Txn_Type,
//         amnt: Decimal,
//         freq:Frequency,
//         pub txn_time: DateTime<Utc>
//     }

#[derive(Debug, PartialEq, Eq, Clone, Copy)]
pub enum LedgerFocus {
    Item, Description, Amount, TxnType, Frequency, TxnTime, Add, Load,
}
impl LedgerFocus {
    const ALL: [LedgerFocus; 8] = [
        LedgerFocus::Item, LedgerFocus::Description, LedgerFocus::Amount, LedgerFocus::TxnType,
        LedgerFocus::Frequency, LedgerFocus::TxnTime, LedgerFocus::Add, LedgerFocus::Load,
    ];
    pub fn next(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }
    pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }
}



#[derive(Debug,PartialEq, Eq,Clone, Copy)]
pub enum LedgerMode { Edit, Load }


pub struct LedgerUiState{
    pub mode: LedgerMode,
    pub focus: LedgerFocus,
    pub editing: Finance_task,
    pub list: Ledger,
    pub list_selected: usize,
    pub amnt_input: String,    
    pub amnt_valid: bool,      
    pub txn_time_input: String,
    pub txn_time_valid: bool,  
}

impl Default for LedgerUiState{
    fn default() -> Self {
        Self { mode: LedgerMode::Load, focus: LedgerFocus::Load, editing: Finance_task::new("".to_string(), None, Txn_Type::DEBIT, Decimal::zero(), None), list: Ledger::new(), list_selected: 0,amnt_input:String::new(),amnt_valid:true,txn_time_input:String::new(),txn_time_valid:true }
    }

}


#[derive(Debug, PartialEq, Eq, Clone, Copy)]
pub enum CalendarFocus {
    Event, Description, Duration, Frequency, Date, ColorHex, Save, New, Load,
}
impl CalendarFocus {
    const ALL: [CalendarFocus; 9] = [
        CalendarFocus::Event, CalendarFocus::Description, CalendarFocus::Duration,
        CalendarFocus::Frequency, CalendarFocus::Date, CalendarFocus::ColorHex,
        CalendarFocus::Save, CalendarFocus::New, CalendarFocus::Load,
    ];
    pub fn next(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }
    pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|f| *f == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }
}

#[derive(Debug, PartialEq, Eq, Clone, Copy)]
pub enum CalendarMode { Load, Edit } // Load = the calendar grid itself

pub struct CalendarUiState {
    pub mode: CalendarMode,
    pub focus: CalendarFocus,
    pub editing: Calendar_task,
    pub events: Vec<Calendar_task>,
    pub cursor_date: NaiveDate,
    pub view_year: i32,
    pub view_month: u32,
    pub date_input: String,
    pub date_valid: bool,
    pub color_hex_input: String,
}
impl Default for CalendarUiState {
    fn default() -> Self {
        let today = chrono::Utc::now().date_naive();
        Self {
            mode: CalendarMode::Load,
            focus: CalendarFocus::Event,
            editing: Calendar_task::new("".to_string(), None, None, None, chrono::Utc::now(), None),
            events: Vec::new(),
            cursor_date: today,
            view_year: today.year(),
            view_month: today.month(),
            date_input: String::new(),
            date_valid: true,
            color_hex_input: String::new(),
        }
    }
}

}
```

### `src/model/calendar.rs`

- 1,495 bytes; 51 lines; SHA-256 `36319c45a8ddceecde45eae9f5e9fe0113ecd1724b8d9742f06561de31472f23`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]
pub mod Calendar{
use chrono::{DateTime, Utc};
use uuid::Uuid;

use crate::model::meta::Meta::MyColor;

    use crate::model::meta::Meta::{Duration,Frequency};


   #[derive(Debug,PartialEq,Eq,Clone,Hash)] 
pub struct Calendar_task{
    pub id:Uuid,
    pub event: String,
    pub desc: Option<String>,
    pub duration: Duration,
    pub frequency: Frequency,
    pub date: DateTime<Utc>,
    pub color: MyColor
}

impl Calendar_task{
    pub fn new(event:String,duration:Option<Duration>,desc:Option<String>,frequency: Option<Frequency>,date:DateTime<Utc>,color:Option<MyColor>) -> Self{
        Self {id:Uuid::new_v4(), event, duration:if let Some(x) = duration {x} else{Duration::DAY(1)} , desc: desc, frequency: if let Some(y) =  frequency{y}else {Frequency::Once}, color: color.unwrap_or( MyColor::BrightBlue),date}
    }

    pub fn update(&mut self,event:Option<String>,duration:Option<Duration>,desc:Option<String>,frequency: Option<Frequency>,date:Option<DateTime<Utc>>,color:Option<MyColor>){
        if let Some(x) = event{
            self.event = x;   
        }if let Some(x) = duration{
            self.duration = x;   
        }if let Some(x)  = desc{
        self.desc = Some(x);
        }
        if let Some(x) = date{
            self.date = x;
        }
        if let Some(x) = frequency{
            self.frequency = x;
        }
        if let Some(x) = color{
            self.color = x;
        }
    }



}


}
```

### `src/model/finance.rs`

- 3,335 bytes; 116 lines; SHA-256 `bde989405d2265f6967d2b04183c01be0beaa41aa2b4bf855f8f762ac82c960f`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod Finance{
    use chrono::DateTime;
use chrono::Utc;
use rust_decimal::Decimal;
use rust_decimal::prelude::*;
    use crate::model::{meta::Meta::{Frequency, Txn_Type}};
    use uuid::Uuid;
    #[derive(Debug,Clone)]
    pub struct Finance_task{
        pub id:Uuid,
        pub item:String,
        pub desc:Option<String>,
        pub txn_type: Txn_Type,
        pub amnt: Decimal,
        pub freq:Frequency,
        pub txn_time: DateTime<Utc>
    }

    impl Finance_task{
       pub fn get_id(&self) ->Uuid{
        self.id
       }
        pub fn get_item(&self) -> String{
        self.item.clone()
       }
       pub fn get_desc(&self) -> String{
        self.desc.clone().unwrap_or_default()
       }

       pub fn get_txn_type(&self) -> Txn_Type{self.txn_type}

       pub fn get_amnt(&self) -> Decimal{self.amnt}
       pub fn get_freq(&self) -> Frequency {self.freq}
       pub fn get_txn_time(&self) -> DateTime<Utc> {self.txn_time}
       pub fn set_id(&mut self,id:Uuid){
        self.id = id;
       }
    
       
    }


    impl Finance_task {

        pub fn new(item:String,desc:Option<String>,txn_type:Txn_Type,amnt:Decimal,freq:Option<Frequency>) -> Self{
            Self {id:Uuid::new_v4(),item, desc, txn_type, amnt, freq: freq.unwrap_or(Frequency::Once),txn_time:Utc::now()}
        }

    }

    pub struct Ledger{
        txns: Vec<Finance_task>,
    }

    impl Ledger{
        pub fn new() ->Self{
            Self { txns: vec![] }
        }
        pub fn add_txn(&mut self,item:String,desc:Option<String>,txn_type:Txn_Type,amnt:Decimal,freq:Option<Frequency>){
            self.txns.push(Finance_task::new(item, desc, txn_type, amnt, freq));
        }

        pub fn from_txn(&mut self,txn:&Finance_task){
            self.add_txn(txn.item.clone(), txn.desc.clone(), txn.txn_type, txn.amnt, Some(txn.freq));
        }


        pub fn from_txns(txns:Vec<Finance_task>)-> Self{
            let mut ret = Self::new();
            txns.iter().for_each(|x| ret.from_txn(x));
            return ret;            
        }

        pub fn unblock(&mut self,id:Uuid){
            self.txns.iter_mut().for_each(|x| if x.get_id() == id{
               x.txn_type = Txn_Type::CREDIT; 
            });
        }
        
        pub fn retrive_txn(&self) -> &Vec<Finance_task> {
            return &self.txns;
        }

        pub fn balance(&self) -> Decimal{
            let mut ret = Decimal::zero();
            self.txns.iter().for_each(|x| {
                match x.txn_type{
                    Txn_Type::CREDIT => {ret += x.amnt;},
                    Txn_Type::DEBIT => {ret -= x.amnt;},
                    Txn_Type::BLOCKED => {}
                }
            });
            ret
        }

        pub fn get_blocked(&self) -> Decimal{
            self.txns.iter().filter_map(|x| if x.txn_type == Txn_Type::BLOCKED {Some(x.amnt)}else{None}).sum()
        }

        pub fn get_txns_between(&self,start:DateTime<Utc>,end:DateTime<Utc>) -> Vec<&Finance_task>{
            self.txns.iter().filter(|x| x.txn_time.ge(&start) && x.txn_time.le(&end)).collect()
        }

        pub fn empty(&mut self){
            self.txns.clear();
        }
        pub fn is_empty(&self) -> bool{
            self.txns.is_empty()
        }

    }


}
```

### `src/model/journal.rs`

- 1,974 bytes; 53 lines; SHA-256 `df27c1b73d3ce2e4bbc1cf08bc83ab4c6c1c70294d98ca5aa948a28090e3ab61`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod Journal {
    use std::{collections::HashSet};
    

use uuid::Uuid; 
    use chrono::{DateTime,Utc};
    use crate::model::meta::Meta::{Mood,Tag};

    #[derive(Clone,Debug,PartialEq, Eq,Hash)]
    pub struct Journal_task {
        pub id: Uuid,
        pub title: String,
        pub content: String,
        pub mood: Option<Mood>,
        pub created_at: DateTime<Utc>,
        pub updated_at: DateTime<Utc>,
        pub tags: Vec<Tag>,
        pub member: Option<String>, // School
        pub topic:Option<String>,  // education 
    }

    impl Journal_task{
        pub fn new(title:Option<String>,content: Option<String>,mood:Option<Mood>,tags:Option<Vec<Tag>>,part_of: Option<String>,topic:Option<String>) -> Journal_task{
            Self { id:Uuid::new_v4(), title:if let Some(x) = title{x} else {"Untitled".to_string()}, content: if let Some(x) = content{x} else {"".to_string()}, mood, created_at: Utc::now(), updated_at: Utc::now(), tags: if let Some(x) = tags {x} else {Vec::new()},member:part_of,topic}
        }
        pub fn update(&mut self,title:Option<String>,content: Option<String>,mood: Option<Mood>,tags: Option<Vec<Tag>>,member:Option<String>,topic:Option<String>){
            if let Some(x) = title{
                self.title = x;
            }
            if let Some(x) = content{
                            self.content = x;
                        }
            self.mood = mood;
            if let Some(x) = tags{
            self.add_tags(x);
            }
            self.member = member;
            self.topic = topic;
            self.updated_at = Utc::now();
        }

        pub fn add_tag(&mut self,t:Tag) {
            self.tags.push(t);
            self.updated_at = Utc::now();
        }
        pub fn add_tags(&mut self,t:Vec<Tag>) {
            t.into_iter().for_each(|y| {self.tags.push(y);});
            self.updated_at = Utc::now();
        }
    }
}
```

### `src/model/meta.rs`

- 25,180 bytes; 681 lines; SHA-256 `6e950fd13e20716ef6367ca90f9e8ffd46bcd9377e36e057e396bc5fb1d5952b`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod Meta{
use std::fmt::Display;
use ratatui::style::Color;
use serde::{Deserialize, Serialize};

use crate::model::app::App::Color_channel;


#[derive(Debug,PartialEq, Eq,Hash,Clone,Copy,PartialOrd)]
    pub enum Priority {
    Low,
    Default,
    Medium,
    High,
    Critical,
    }

impl Priority {
    const ALL: [Priority; 5] = [Priority::Low, Priority::Default, Priority::Medium, Priority::High, Priority::Critical];
    pub fn title(&self) -> &'static str {
        match self {
            Priority::Low => "Low", Priority::Default => "Default", Priority::Medium => "Medium",
            Priority::High => "High", Priority::Critical => "Critical",
        }
    }
    pub fn next(self) -> Self { let i = Self::ALL.iter().position(|p| *p == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }
    pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|p| *p == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }
    pub fn color(&self) -> Color {
        match self {
            Priority::Low => Color::Gray, Priority::Default => Color::White, Priority::Medium => Color::Yellow,
            Priority::High => Color::LightRed, Priority::Critical => Color::Red,
        }
    }
}


impl From<Priority> for String{
    fn from(value: Priority) -> Self {
        match value{
    Priority::Low => {"Low"},
    Priority::Default => {"Default"},
    Priority::Medium => {"Medium"},
    Priority::High => {"High"},
    Priority::Critical => {"Critical"},
        }.to_string()
        
    }
}

impl From<String> for Priority{
    fn from(value: String) -> Self {
       match &value[..]{
    "Low" => Priority::Low,
    "Default" => Priority::Default,
    "Medium" => Priority::Medium,
    "High" => Priority::High,
    "Critical" => Priority::Critical, 
    _ => Priority::Default
       } 
    }

}

impl Display for Priority{
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self{
    Priority::Low => write!(f,"Low"),
    Priority::Default =>  write!(f,"Default"),
    Priority::Medium =>   write!(f,"Medium"),
    Priority::High =>     write!(f,"High"),
    Priority::Critical => write!(f,"Critical")}
    }
}



    #[derive(Debug,PartialEq, Eq,Hash,Clone,Copy)]
pub enum Mood {
    Happy,
    Neutral,
    Sad,
    Angry,
    Excited,
    Tired,
}

impl Mood {
    pub const ALL: [Mood; 6] = [Mood::Happy, Mood::Neutral, Mood::Sad, Mood::Angry, Mood::Excited, Mood::Tired];
    pub fn title(&self) -> &'static str {
        match self {
            Mood::Happy => "Happy",
            Mood::Neutral => "Neutral",
            Mood::Sad => "Sad",
            Mood::Angry => "Angry",
            Mood::Excited => "Excited",
            Mood::Tired => "Tired",
        }
    }
    pub fn next(self) -> Self { let i = Self::ALL.iter().position(|m| *m == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }
    pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|m| *m == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }
}


impl From<String> for Mood{
fn from(value: String) -> Self {
    match &value.to_lowercase()[..]{
        "happy" => Mood::Happy,
        "neutral" => Mood::Neutral,
        "sad" => Mood::Sad,
        "angry" => Mood::Angry,
        "excited" => Mood::Excited,
        "tired" => Mood::Tired,
        _ => Mood::Neutral
    }
}

}

impl From<Mood> for String{
fn from(value: Mood) -> Self {
    match value{
    Mood::Happy => "Happy",
    Mood::Neutral => "Neutral",
    Mood::Sad => "Sad",
    Mood::Angry => "Angry",
    Mood::Excited => "Excited",
    Mood::Tired => "Tired",
    }.to_string()
}

}



#[derive(Debug, Clone,Copy,PartialEq, Eq,Hash,Deserialize,Serialize)]
pub enum MyColor {
    Black,
    Red,
    Green,
    Yellow,
    Blue,
    Magenta,
    Cyan,
    White,
    BrightBlack,
    BrightRed,
    BrightGreen,
    BrightYellow,
    BrightBlue,
    BrightMagenta,
    BrightCyan,
    BrightWhite,
    RGB(u8,u8,u8)
}

impl MyColor{
    pub fn new(r:u8,g:u8,b:u8) -> Self{
        Self::RGB(r, g, b)
    }

    pub fn rgb_str(&self) -> String{
        match self{
    MyColor::Black => format!("{:02X}{:02X}{:02X}",0,0,0),
    MyColor::Red => format!("{:02X}{:02X}{:02X}",125,0,0),
    MyColor::Green => format!("{:02X}{:02X}{:02X}",0,125,0),
    MyColor::Yellow => format!("{:02X}{:02X}{:02X}",181, 165, 54),
    MyColor::Blue => format!("{:02X}{:02X}{:02X}",0,0,125),
    MyColor::Magenta => format!("{:02X}{:02X}{:02X}",76, 51, 102),
    MyColor::Cyan => format!("{:02X}{:02X}{:02X}",44, 167, 184),
    MyColor::White => format!("{:02X}{:02X}{:02X}",212, 210, 195),
    MyColor::BrightBlack => format!("{:02X}{:02X}{:02X}",33,33,33),
    MyColor::BrightRed => format!("{:02X}{:02X}{:02X}",255,0,0),
    MyColor::BrightGreen => format!("{:02X}{:02X}{:02X}",0,255,0),
    MyColor::BrightYellow => format!("{:02X}{:02X}{:02X}",255,230,0),
    MyColor::BrightBlue => format!("{:02X}{:02X}{:02X}",0,0,255),
    MyColor::BrightMagenta => format!("{:02X}{:02X}{:02X}",123, 0, 255),
    MyColor::BrightCyan => format!("{:02X}{:02X}{:02X}",0, 218, 247),
    MyColor::BrightWhite => format!("{:02X}{:02X}{:02X}",255,255,255),
    MyColor::RGB(r,g,b) => format!("{:02X}{:02X}{:02X}",r,g,b)
        }
    }

    pub fn get_rgb(&self) -> (u8,u8,u8){
        let (r, g, b) = match *self {
            MyColor::Black => (0, 0, 0),
            MyColor::Red => (125, 0, 0),
            MyColor::Green => (0, 125, 0),
            MyColor::Yellow => (181, 165, 54),
            MyColor::Blue => (0, 0, 125),
            MyColor::Magenta => (76, 51, 102),
            MyColor::Cyan => (44, 167, 184),
            MyColor::White => (212, 210, 195),
            MyColor::BrightBlack => (33, 33, 33),
            MyColor::BrightRed => (255, 0, 0),
            MyColor::BrightGreen => (0, 255, 0),
            MyColor::BrightYellow => (255, 230, 0),
            MyColor::BrightBlue => (0, 0, 255),
            MyColor::BrightMagenta => (123, 0, 255),
            MyColor::BrightCyan => (0, 218, 247),
            MyColor::BrightWhite => (255, 255, 255),
            MyColor::RGB(r, g, b) => (r, g, b),
        };
        (r,g,b)
    }


        pub fn channel(&self, chan:Color_channel) -> u8 {
        let (r, g, b) = match *self {
            MyColor::Black => (0, 0, 0),
            MyColor::Red => (125, 0, 0),
            MyColor::Green => (0, 125, 0),
            MyColor::Yellow => (181, 165, 54),
            MyColor::Blue => (0, 0, 125),
            MyColor::Magenta => (76, 51, 102),
            MyColor::Cyan => (44, 167, 184),
            MyColor::White => (212, 210, 195),
            MyColor::BrightBlack => (33, 33, 33),
            MyColor::BrightRed => (255, 0, 0),
            MyColor::BrightGreen => (0, 255, 0),
            MyColor::BrightYellow => (255, 230, 0),
            MyColor::BrightBlue => (0, 0, 255),
            MyColor::BrightMagenta => (123, 0, 255),
            MyColor::BrightCyan => (0, 218, 247),
            MyColor::BrightWhite => (255, 255, 255),
            MyColor::RGB(r, g, b) => (r, g, b),
        };

        match chan {
            Color_channel::R => r,
            Color_channel::G => g,
            Color_channel::B => b,
        }
    }

    pub fn with_channel(&self,chan:Color_channel,v:u8) -> MyColor{
        let (r, g, b) = match *self {
            MyColor::Black => (0, 0, 0),
            MyColor::Red => (125, 0, 0),
            MyColor::Green => (0, 125, 0),
            MyColor::Yellow => (181, 165, 54),
            MyColor::Blue => (0, 0, 125),
            MyColor::Magenta => (76, 51, 102),
            MyColor::Cyan => (44, 167, 184),
            MyColor::White => (212, 210, 195),
            MyColor::BrightBlack => (33, 33, 33),
            MyColor::BrightRed => (255, 0, 0),
            MyColor::BrightGreen => (0, 255, 0),
            MyColor::BrightYellow => (255, 230, 0),
            MyColor::BrightBlue => (0, 0, 255),
            MyColor::BrightMagenta => (123, 0, 255),
            MyColor::BrightCyan => (0, 218, 247),
            MyColor::BrightWhite => (255, 255, 255),
            MyColor::RGB(r, g, b) => (r, g, b),
        };

        match chan {
            Color_channel::R => MyColor::RGB(v,g,b),
            Color_channel::G => MyColor::RGB(r,v,b),
            Color_channel::B => MyColor::RGB(r,g,v),
        }
    }

    pub fn to_color(&self) -> Color{
        let (r, g, b) = match *self {
            MyColor::Black => (0, 0, 0),
            MyColor::Red => (125, 0, 0),
            MyColor::Green => (0, 125, 0),
            MyColor::Yellow => (181, 165, 54),
            MyColor::Blue => (0, 0, 125),
            MyColor::Magenta => (76, 51, 102),
            MyColor::Cyan => (44, 167, 184),
            MyColor::White => (212, 210, 195),
            MyColor::BrightBlack => (33, 33, 33),
            MyColor::BrightRed => (255, 0, 0),
            MyColor::BrightGreen => (0, 255, 0),
            MyColor::BrightYellow => (255, 230, 0),
            MyColor::BrightBlue => (0, 0, 255),
            MyColor::BrightMagenta => (123, 0, 255),
            MyColor::BrightCyan => (0, 218, 247),
            MyColor::BrightWhite => (255, 255, 255),
            MyColor::RGB(r, g, b) => (r, g, b),
        };
        Color::Rgb(r, g, b)
    }


}


impl From<String> for MyColor{
    fn from(value: String) -> Self {
        let (r,g,b) = (&value[..2],&value[2..4],&value[4..6]);
        let (r,g,b) = (u8::from_str_radix(r, 16).unwrap(),u8::from_str_radix(g, 16).unwrap(),u8::from_str_radix(b, 16).unwrap());
        match (r,g,b) {
            (0,0,0) => MyColor::Black,
            (125,0,0) => MyColor::Red,
            (0,125,0) => MyColor::Green,
            (181,165,54) => MyColor::Yellow,
            (0,0,125) => MyColor::Blue,
            (76,51,102) => MyColor::Magenta,
            (44,167,184) => MyColor::Cyan,
            (212,210,195) => MyColor::White,
            (33,33,33) => MyColor::BrightBlack,
            (255,0,0) => MyColor::BrightRed,
            (0,255,0) => MyColor::BrightGreen,
            (255,230,0) => MyColor::BrightYellow,
            (0,0,255) => MyColor::BrightBlue,
            (123,0,255) => MyColor::BrightMagenta,
            (0,218,247) => MyColor::BrightCyan,
            (255,255,255) => MyColor::BrightWhite,
            _ => MyColor::RGB(r, g, b)
        }
         
    }

}




    #[derive(Debug,PartialEq, Eq,Hash,Clone)]
pub struct Tag {
    pub name: String,
    pub color: MyColor,
}

impl Tag{
pub fn new(name:String,color:Option<MyColor>)-> Self{
   Self { name, color: if let Some(x) = color {x} else {MyColor::BrightWhite}} 
}
}

#[derive(Debug,PartialEq, Eq,Clone, Copy,Hash)]
pub enum Duration{
SECONDS(u8),
MIN(u8),
HOUR(u8),
DAY(u16),
WEEK(u8),
MONTH(u8),
YEAR(u8),
DECADE(u8),
CENTURY(u8),
Custom(u8,u8,u8,u16,u8,u8,u8),
Interval(u8,u8,u16,u8,u8,u8,u8,u8,u16,u8,u8,u8)
}

impl Duration{

pub fn from_raw_str(dur:&str) ->Self{
    if dur.contains("(") && dur.contains(")"){
        if let Some(start) = dur.find("("){
            if let Some(end) = dur.find(")"){
                if dur.to_lowercase().starts_with("custom"){
                let k = dur.to_string()[start+1..end].split(",").map(|x| x.trim().parse::<u16>().expect("Expected an unsigned integer")).collect::<Vec<u16>>();
                    if k.len() != 7{
                        std::process::exit(2);
                    }
                    return Duration::Custom(
                    u8::try_from(k[0]).unwrap(),
                    u8::try_from(k[1]).unwrap(),
                    u8::try_from(k[2]).unwrap(),
                    k[3],
                    u8::try_from(k[4]).unwrap(),
                    u8::try_from(k[5]).unwrap(),
                    u8::try_from(k[6]).unwrap(),
                    );
                }else{
                    let x = dur.to_string()[start+1..end].parse::<u16>().expect("Expected an unsigned integer");
                    return match &dur.to_string()[..start]{
                        "SECONDS" => Duration::SECONDS(u8::try_from(x).unwrap()),
                        "MIN" => Duration::MIN(u8::try_from(x).unwrap()),
                        "HOUR" => Duration::HOUR(u8::try_from(x).unwrap()),
                        "DAY" => Duration::DAY(x),
                        "WEEK" => Duration::WEEK(u8::try_from(x).unwrap()),
                        "MONTH" => Duration::MONTH(u8::try_from(x).unwrap()),
                        "YEAR" => Duration::YEAR(u8::try_from(x).unwrap()),
                        "DECADE" => Duration::DECADE(u8::try_from(x).unwrap()),
                        "CENTURY" => Duration::CENTURY(u8::try_from(x).unwrap()),
                        _ => Duration::SECONDS(0)
                     };   
                    }
                }else{
                    return Duration::SECONDS(0);
                }
            } else{
                return Duration::SECONDS(0);
            }
                        
        }
    else{
        //  3/3/2025 10:12:56 AM -> 
        let (start,end) = dur.split_at(dur.find("->").unwrap());
        let (start,end) = (start.trim(),end.trim());
        let (d1,t1) = start.split_at(start.find(" ").unwrap());
        let (d2,t2) = end.split_at(end.find(" ").unwrap());
        let pt1 = t1.split(":").map(|x| x.trim().parse::<u8>().expect("Expected Unsigned Integer")).collect::<Vec<u8>>();
        let pt2 = t2.split(":").map(|x| x.trim().parse::<u8>().expect("Expected Unsigned Integer")).collect::<Vec<u8>>();
        let pd1 = d1.split("/").map(|x| x.trim().parse::<u16>().expect("Expected Unsigned Integer")).collect::<Vec<u16>>();
        let pd2 = d2.split("/").map(|x| x.trim().parse::<u16>().expect("Expected Unsigned Integer")).collect::<Vec<u16>>();
        if pt1.len() != 3 || pt2.len() != 3 || pd1.len() != 3 || pd2.len() != 3{
            eprintln!("Invalid date or time parse");
            std::process::exit(3);
        }
        return Duration::Interval(u8::try_from(pd1[0]).unwrap(),u8::try_from(pd1[1]).unwrap(),pd1[2], pt1[0], pt1[1], pt1[2], u8::try_from(pd2[0]).unwrap(),u8::try_from(pd2[1]).unwrap(),pd2[2], pt2[0], pt2[1], pt2[2]);        
    }
}
    const KIND_COUNT: usize = 9;

    fn kind_idx(&self) -> usize {
        match self {
            Duration::SECONDS(_) => 0, Duration::MIN(_) => 1, Duration::HOUR(_) => 2,
            Duration::DAY(_) => 3, Duration::WEEK(_) => 4, Duration::MONTH(_) => 5,
            Duration::YEAR(_) => 6, Duration::DECADE(_) => 7, Duration::CENTURY(_) => 8,
            Duration::Custom(..) | Duration::Interval(..) => 3, // fallback to DAY if cycling starts from a complex variant
        }
    }
    fn from_kind_idx(idx: usize, val: u16) -> Self {
        match idx {
            0 => Duration::SECONDS(val.min(255) as u8),
            1 => Duration::MIN(val.min(255) as u8),
            2 => Duration::HOUR(val.min(255) as u8),
            3 => Duration::DAY(val),
            4 => Duration::WEEK(val.min(255) as u8),
            5 => Duration::MONTH(val.min(255) as u8),
            6 => Duration::YEAR(val.min(255) as u8),
            7 => Duration::DECADE(val.min(255) as u8),
            8 => Duration::CENTURY(val.min(255) as u8),
            _ => Duration::DAY(1),
        }
    }
    fn value(&self) -> u16 {
        match self {
            Duration::SECONDS(x) | Duration::MIN(x) | Duration::HOUR(x) | Duration::WEEK(x)
            | Duration::MONTH(x) | Duration::YEAR(x) | Duration::DECADE(x) | Duration::CENTURY(x) => *x as u16,
            Duration::DAY(x) => *x,
            Duration::Custom(..) | Duration::Interval(..) => 1,
        }
    }
    pub fn next_kind(self) -> Self { Self::from_kind_idx((self.kind_idx() + 1) % Self::KIND_COUNT, self.value().max(1)) }
    pub fn prev_kind(self) -> Self { Self::from_kind_idx((self.kind_idx() + Self::KIND_COUNT - 1) % Self::KIND_COUNT, self.value().max(1)) }
    pub fn bump_value(self, delta: i32) -> Self { let v = (self.value() as i32 + delta).max(1) as u16; Self::from_kind_idx(self.kind_idx(), v) }
    pub fn title(&self) -> String {
        match self {
            Duration::SECONDS(x) => format!("{x} seconds"), Duration::MIN(x) => format!("{x} minutes"),
            Duration::HOUR(x) => format!("{x} hours"), Duration::DAY(x) => format!("{x} days"),
            Duration::WEEK(x) => format!("{x} weeks"), Duration::MONTH(x) => format!("{x} months"),
            Duration::YEAR(x) => format!("{x} years"), Duration::DECADE(x) => format!("{x} decades"),
            Duration::CENTURY(x) => format!("{x} centuries"),
            Duration::Custom(..) => "Custom (not editable here)".to_string(),
            Duration::Interval(..) => "Interval (not editable here)".to_string(),
        }
    }
    /// Rough day-span for calendar shading — approximated (30-day months,
    /// 365-day years), good enough for "does this event touch this cell".
    pub fn approx_days(&self) -> i64 {
        match self {
            Duration::SECONDS(_) | Duration::MIN(_) | Duration::HOUR(_) => 1,
            Duration::DAY(x) => *x as i64,
            Duration::WEEK(x) => *x as i64 * 7,
            Duration::MONTH(x) => *x as i64 * 30,
            Duration::YEAR(x) => *x as i64 * 365,
            Duration::DECADE(x) => *x as i64 * 3650,
            Duration::CENTURY(x) => *x as i64 * 36500,
            Duration::Custom(..) | Duration::Interval(..) => 1,
        }
    }

}


#[derive(Debug,PartialEq, Eq,Clone, Copy,Hash)]
pub enum Frequency{
Once,
SECONDS(u8),
MIN(u8),
HOUR(u8),
DAY(u16),
WEEK(u8),
MONTH(u8),
YEAR(u8),
DECADE(u8),
CENTURY(u8),
}

impl Frequency{

pub fn from_raw_str(freq:&str)  -> Self{
if let Some(start) = freq.find("("){
    if let Some(end) = freq.find(")"){
    if freq.starts_with("DAY"){
        return Frequency::DAY(freq.to_string()[start+1..end].parse::<u16>().expect("Expected Unsigned Integer"));
    }else{
        return match &freq.to_string()[..start]{
"SECONDS" => {Frequency::SECONDS(freq.to_string()[start+1..end].parse::<u8>().expect("Expected Unsigned Integer"))},
"MIN" => {Frequency::MIN(freq.to_string()[start+1..end].parse::<u8>().expect("Expected Unsigned Integer"))},
"HOUR" => {Frequency::HOUR(freq.to_string()[start+1..end].parse::<u8>().expect("Expected Unsigned Integer"))},
"WEEK" => {Frequency::WEEK(freq.to_string()[start+1..end].parse::<u8>().expect("Expected Unsigned Integer"))},
"MONTH" => {Frequency::MONTH(freq.to_string()[start+1..end].parse::<u8>().expect("Expected Unsigned Integer"))},
"YEAR" => {Frequency::YEAR(freq.to_string()[start+1..end].parse::<u8>().expect("Expected Unsigned Integer"))},
"DECADE" => {Frequency::DECADE(freq.to_string()[start+1..end].parse::<u8>().expect("Expected Unsigned Integer"))},
"CENTURY" => {Frequency::CENTURY(freq.to_string()[start+1..end].parse::<u8>().expect("Expected Unsigned Integer"))},
"Once" => {Frequency::Once},
_ => {Frequency::SECONDS(0)}};
    
    }
    }else{
    return Frequency::SECONDS(0);
    }

}else{
    return Frequency::SECONDS(0);
}
}
    const KIND_COUNT: usize = 10;
    fn kind_idx(&self) -> usize {
        match self {
            Frequency::Once => 0, Frequency::SECONDS(_) => 1, Frequency::MIN(_) => 2,
            Frequency::HOUR(_) => 3, Frequency::DAY(_) => 4, Frequency::WEEK(_) => 5,
            Frequency::MONTH(_) => 6, Frequency::YEAR(_) => 7, Frequency::DECADE(_) => 8,
            Frequency::CENTURY(_) => 9,
        }
    }
    fn from_kind_idx(idx: usize, val: u16) -> Self {
        match idx {
            0 => Frequency::Once,
            1 => Frequency::SECONDS(val.min(255) as u8),
            2 => Frequency::MIN(val.min(255) as u8),
            3 => Frequency::HOUR(val.min(255) as u8),
            4 => Frequency::DAY(val),
            5 => Frequency::WEEK(val.min(255) as u8),
            6 => Frequency::MONTH(val.min(255) as u8),
            7 => Frequency::YEAR(val.min(255) as u8),
            8 => Frequency::DECADE(val.min(255) as u8),
            9 => Frequency::CENTURY(val.min(255) as u8),
            _ => Frequency::Once,
        }
    }
    fn value(&self) -> u16 {
        match self {
            Frequency::Once => 0,
            Frequency::SECONDS(x) | Frequency::MIN(x) | Frequency::HOUR(x)
            | Frequency::WEEK(x) | Frequency::MONTH(x) | Frequency::YEAR(x)
            | Frequency::DECADE(x) | Frequency::CENTURY(x) => *x as u16,
            Frequency::DAY(x) => *x,
        }
    }
    pub fn next_kind(self) -> Self { Self::from_kind_idx((self.kind_idx() + 1) % Self::KIND_COUNT, self.value().max(1)) }
    pub fn prev_kind(self) -> Self { Self::from_kind_idx((self.kind_idx() + Self::KIND_COUNT - 1) % Self::KIND_COUNT, self.value().max(1)) }
    pub fn bump_value(self, delta: i32) -> Self {
        let v = (self.value() as i32 + delta).max(0) as u16;
        Self::from_kind_idx(self.kind_idx(), v)
    }
    pub fn title(&self) -> String {
        match self {
            Frequency::Once => "Once".to_string(),
            Frequency::SECONDS(x) => format!("Every {x} seconds"),
            Frequency::MIN(x) => format!("Every {x} minutes"),
            Frequency::HOUR(x) => format!("Every {x} hours"),
            Frequency::DAY(x) => format!("Every {x} days"),
            Frequency::WEEK(x) => format!("Every {x} weeks"),
            Frequency::MONTH(x) => format!("Every {x} months"),
            Frequency::YEAR(x) => format!("Every {x} years"),
            Frequency::DECADE(x) => format!("Every {x} decades"),
            Frequency::CENTURY(x) => format!("Every {x} centuries"),
        }
    }
    /// Approximate seconds for the recurrence period (calendar months/years
    /// approximated as fixed-length for simplicity — good enough for a
    /// polling-based tick check, not for precise calendar arithmetic).
    pub fn period_seconds(&self) -> Option<i64> {
        match self {
            Frequency::Once => None,
            Frequency::SECONDS(x) => Some(*x as i64),
            Frequency::MIN(x) => Some(*x as i64 * 60),
            Frequency::HOUR(x) => Some(*x as i64 * 3600),
            Frequency::DAY(x) => Some(*x as i64 * 86400),
            Frequency::WEEK(x) => Some(*x as i64 * 7 * 86400),
            Frequency::MONTH(x) => Some(*x as i64 * 30 * 86400),
            Frequency::YEAR(x) => Some(*x as i64 * 365 * 86400),
            Frequency::DECADE(x) => Some(*x as i64 * 10 * 365 * 86400),
            Frequency::CENTURY(x) => Some(*x as i64 * 100 * 365 * 86400),
        }
    }
}




impl From<Frequency> for String{
fn from(value: Frequency) -> Self {
    match value{
Frequency::SECONDS(x) => format!("SECONDS({x})"),
Frequency::MIN(x) => format!("MIN({x})"),
Frequency::HOUR(x) => format!("HOUR({x})"),
Frequency::DAY(x) => format!("DAY({x})"),
Frequency::WEEK(x) => format!("WEEK({x})"),
Frequency::MONTH(x) => format!("MONTH({x})"),
Frequency::YEAR(x) => format!("YEAR({x})"),
Frequency::DECADE(x) => format!("DECADE({x})"),
Frequency::CENTURY(x) => format!("CENTURY({x})"),
Frequency::Once => format!("Once"),
    }
}

}





impl From<Duration> for String{
fn from(value: Duration) -> Self {
    match value{
Duration::SECONDS(x) => format!("SECONDS({x})"),
Duration::MIN(x) => format!("MIN({x})"),
Duration::HOUR(x) => format!("HOUR({x})"),
Duration::DAY(x) => format!("DAY({x})"),
Duration::WEEK(x) => format!("WEEK({x})"),
Duration::MONTH(x) => format!("MONTH{x}"),
Duration::YEAR(x) => format!("YEAR({x})"),
Duration::DECADE(x) => format!("DECADE({x})"),
Duration::CENTURY(x) => format!("CENTURY({x})"),
Duration::Custom(a,b ,c ,d ,e ,f ,g ) => format!("Custom({a},{b},{c},{d},{e},{f},{g})"),
Duration::Interval(a,b,c ,d ,e ,f ,g ,h ,i ,j ,k ,l ) => format!("{a}/{b}/{c} {d}:{e}:{f}->{g}/{h}/{i} {j}:{k}:{l}")
    }
}


}

#[derive(Debug,PartialEq, Eq,Clone, Copy)]
pub enum Txn_Type{
    DEBIT,
    CREDIT,
    BLOCKED
}

impl From<Txn_Type> for String{
    fn from(value: Txn_Type) -> Self {
        match value{
            Txn_Type::BLOCKED => format!("BLOCKED"),
            Txn_Type::DEBIT => format!("DEBIT"),
            Txn_Type::CREDIT => format!("CREDIT"),
        }
    }

}

impl From<String> for Txn_Type{
    fn from(value: String) -> Self {
        match &value[..]{
            "BLOCKEED" => Txn_Type::BLOCKED,
            "CREDIT" => Txn_Type::CREDIT,
            "DEBIT" => Txn_Type::DEBIT,
            _ => Txn_Type::BLOCKED
        }
    }

}
impl Txn_Type {
    const ALL: [Txn_Type; 3] = [Txn_Type::CREDIT, Txn_Type::DEBIT, Txn_Type::BLOCKED];
    pub fn next(self) -> Self { let i = Self::ALL.iter().position(|t| *t == self).unwrap(); Self::ALL[(i + 1) % Self::ALL.len()] }
    pub fn prev(self) -> Self { let i = Self::ALL.iter().position(|t| *t == self).unwrap(); Self::ALL[(i + Self::ALL.len() - 1) % Self::ALL.len()] }
    pub fn title(&self) -> &'static str {
        match self { Txn_Type::CREDIT => "CREDIT", Txn_Type::DEBIT => "DEBIT", Txn_Type::BLOCKED => "BLOCKED" }
    }
    pub fn color(&self) -> ratatui::style::Color {
        match self {
            Txn_Type::CREDIT => ratatui::style::Color::Green,
            Txn_Type::DEBIT => ratatui::style::Color::Red,
            Txn_Type::BLOCKED => ratatui::style::Color::DarkGray,
        }
    }
}



}
```

### `src/model/mod.rs`

- 125 bytes; 8 lines; SHA-256 `481824ff3e296a434726f1494474cb03bf9e497f2cf338f8d2a90d3e16873d25`.

```rust
pub mod journal;
pub mod notes;
pub mod todo;
pub mod meta;
pub mod app;
pub mod calendar;
pub mod finance;
pub mod pomodero;
```

### `src/model/notes.rs`

- 1,965 bytes; 58 lines; SHA-256 `44f5f17612b7aa00e86c7cde7a5be0f6cc159550905eca87ddaf030eda4c7970`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod Note{
    use std::collections::HashSet;

use uuid::Uuid;
    use chrono::{DateTime,Utc};
    use crate::model::meta::Meta::Tag; 


    #[derive(Clone,Debug,PartialEq, Eq,Hash)]
pub struct Note_task {
    pub id: Uuid,
    pub title: String,
    pub content: String,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
    pub pinned: bool,
    pub favorite: bool,
    pub tags: Vec<Tag>,
    pub topic: Option<String>,
    pub member: Option<String>
}

    impl Note_task{
        pub fn new(title:Option<String>,content: Option<String>,pinned: bool,favorite:bool,tags:Option<Vec<Tag>>,part_of: Option<String>,topic:Option<String>) -> Note_task{
            Self { id:Uuid::new_v4(), title:if let Some(x) = title{x} else {"Untitled".to_string()}, content: if let Some(x) = content{x} else {"".to_string()},created_at: Utc::now(), updated_at: Utc::now(),tags: if let Some(x) = tags {x} else{Vec::new()},member:part_of,topic,pinned,favorite}
        }
        pub fn update(&mut self,title:Option<String>,content: Option<String>,favorite:bool,pinned: bool,tags: Option<Vec<Tag>>,member:Option<String>,topic:Option<String>){
            if let Some(x) = title{
                self.title = x;
            }
            if let Some(x) = content{
                            self.content = x;
                        }
            self.favorite = favorite;
            self.pinned = pinned;

            if let Some(x) = tags{
            self.add_tags(x);
            }
            self.member = member;
            self.topic = topic;
            self.updated_at = Utc::now();
        }

        pub fn add_tag(&mut self,t:Tag) {
            self.tags.push(t);
            self.updated_at = Utc::now();
        }
        pub fn add_tags(&mut self,t:Vec<Tag>) {
            t.into_iter().for_each(|y| {self.tags.push(y);});
            self.updated_at = Utc::now();
        }
    }


}
```

### `src/model/pomodero.rs`

- 1,317 bytes; 42 lines; SHA-256 `c7f324a8ce52d3f8975f6ff2fb8a6e183eaa8c2661eda84de21be2dc90d6782d`.

```rust
pub mod Pomodero{
    use crate::model::{app::App::PomoFocus, meta::Meta::MyColor};


    pub struct Pomodero{
        pub duration:usize,
        pub duration_left:usize,
        pub fmt: String,
        pub running: bool,
        pub paused: bool,
        pub focus: PomoFocus,
    }

    impl Default for Pomodero{
        fn default() -> Self {
            Self { duration_left:600,duration: 600, fmt: "{hh}:{mm}:{ss}".to_string(),running:false,paused:false,focus:PomoFocus::Hour}
        }
    }

    impl Pomodero{

    pub fn format_time_left(&self) -> String {
        let hours = self.duration_left / 3600;
        let minutes = (self.duration_left % 3600) / 60;
        let seconds = self.duration_left % 60;

        self.fmt
            .replace("{hh}", &format!("{:02}", hours))
            .replace("{h}", &hours.to_string())
            .replace("{mm}", &format!("{:02}", minutes))
            .replace("{m}", &minutes.to_string())
            .replace("{ss}", &format!("{:02}", seconds))
            .replace("{s}", &seconds.to_string())
        }           

    pub fn new(duration:usize,fmt:Option<String>,color:Option<MyColor>) ->Self{
        Self { duration,duration_left:duration, fmt:fmt.unwrap_or("{hh}:{mm}:{ss}".to_string()),running:false,paused:false,focus:PomoFocus::Hour}
    }

    }

}
```

### `src/model/todo.rs`

- 1,978 bytes; 69 lines; SHA-256 `49110b69c1b9ba7d3e6b4f95b49a240d5c3126378fd20014381368e2545ed4ef`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod Todo{
    use std::collections::HashSet;

use uuid::Uuid;
    use chrono::{DateTime,Utc};
    use crate::model::meta::Meta::{Tag,Priority}; 

#[derive(Debug,Clone,Hash,PartialEq, Eq)]
pub struct Todo_task {
    pub id: Uuid,
    pub title: String,
    pub description: Option<String>,
    pub status: bool,
    pub priority: Priority,
    pub due_date: Option<DateTime<Utc>>,
    pub created_at: DateTime<Utc>,
    pub completed_at: Option<DateTime<Utc>>,
    pub tags: Vec<Tag>,
    pub topic: Option<String>,
    pub member: Option<String>,
}

impl Todo_task{
    pub fn new(title:String,desc:Option<String>,prio:Option<Priority>,due_date:Option<DateTime<Utc>>,tags:Vec<Tag>,topic:Option<String>,member:Option<String>) -> Todo_task{
        Self{
            id:Uuid::new_v4(),
            title,
            description:desc,
            status:false,
            priority: if let Some(x) = prio{x} else {Priority::Default},
            due_date,
            created_at:Utc::now(),
            completed_at:None,
            tags,
            topic,
            member
        }
    }

        pub fn update(&mut self,title:Option<String>,desc: Option<String>,status:bool,prio: Priority,due: Option<DateTime<Utc>>,tags: Option<Vec<Tag>>,member:Option<String>,topic:Option<String>){
            if let Some(x) = title{
                self.title = x;
            }
            self.description = desc;
            self.status = status;
            self.priority = prio;
            self.due_date = due;
            if let Some(x) = tags{
            self.add_tags(x);
            }
            self.member = member;
            self.topic = topic;
            self.created_at = Utc::now();
        }

        pub fn add_tag(&mut self,t:Tag) {
            self.tags.push(t);
        }
        pub fn add_tags(&mut self,t:Vec<Tag>) {
            t.into_iter().for_each(|y| {self.tags.push(y);});
        }


}


}
```

### `src/ratatoskr.rs`

- 78 bytes; 3 lines; SHA-256 `6c9ef4b050201f74f1404bc1949e056e6fe0c950d7b0851c7d536796253dc293`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod Ratatoskr {}
```

### `src/render/calendar_render.rs`

- 8,446 bytes; 139 lines; SHA-256 `42172ab3f3998bcaa709591de0fce13ebaf66bb475492f31d53b9c9a9929c597`.

```rust
pub mod Render{
    use chrono::Datelike;
use ratatui::{Frame, layout::{Alignment, Constraint, Direction, Layout, Rect}, style::{Color, Modifier, Style, Stylize}, text::{Line, Span}, widgets::{Block, Borders, Paragraph}};

use crate::{input::calender_input::Input::{events_on_day, month_grid}, model::app::App::{App, CalendarFocus, CalendarMode}, render::general_render::Render::render_color_swatch};


pub fn render_calendar(f: &mut Frame, area: Rect, app: &App) {
    match app.calendar_ui.mode {
        CalendarMode::Load => render_calendar_grid(f, area, app),
        CalendarMode::Edit => render_calendar_edit(f, area, app),
    }
}

fn render_calendar_grid(f: &mut Frame, area: Rect, app: &App) {
    let color = app.settings.theme.primary.to_color();
    let ui = &app.calendar_ui;

    let cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(70), Constraint::Percentage(30)]).split(area);

    let month_name = chrono::NaiveDate::from_ymd_opt(ui.view_year, ui.view_month, 1).unwrap().format("%B %Y").to_string();
    let block = Block::default().borders(Borders::ALL).border_style(Style::default().fg(color)).title(Line::from(vec![
            Span::styled(format!(" {month_name}  (←/→/↑/↓ day, [ ] month, Enter, n = new, q = quit) "),Style::default().fg(app.settings.theme.fontfg.to_color()))]));
    let inner = block.inner(cols[0]);
    f.render_widget(block, cols[0]);

    let grid_rows = Layout::default().direction(Direction::Vertical)
        .constraints([Constraint::Length(1), Constraint::Length(1), Constraint::Length(1),
            Constraint::Length(1), Constraint::Length(1), Constraint::Length(1), Constraint::Length(1)])
        .split(inner);

    let headers = ["Su","Mo","Tu","We","Th","Fr","Sa"];
    let header_spans: Vec<Span> = headers.iter().map(|h| Span::styled(format!("{h:^6}"), Style::default().fg(app.settings.theme.accent.to_color()).add_modifier(Modifier::BOLD))).collect();
    f.render_widget(Paragraph::new(Line::from(header_spans)), grid_rows[0]);
    let days = month_grid(ui.view_year, ui.view_month);
    for week in 0..6 {
        let mut spans = Vec::with_capacity(7);
        for d in 0..7 {
            let day = days[week * 7 + d];
            let in_month = day.month() == ui.view_month;
            let is_cursor = day == ui.cursor_date;
            let hits = events_on_day(&ui.events, day);

            let mut style = if in_month { Style::default().fg(color) } else { Style::default().fg(Color::DarkGray) };
            if let Some(e) = hits.first() { style = style.fg(e.color.to_color()); }
            if is_cursor { style = style.add_modifier(Modifier::BOLD | Modifier::REVERSED); }

            let marker = if hits.len() > 1 { "+" } else if hits.len() == 1 { "*" } else { " " };
            spans.push(Span::styled(format!("{:>2}{marker:<1} ", day.day()), style));
        }
        f.render_widget(Paragraph::new(Line::from(spans)), grid_rows[week + 1]);
    }

    render_calendar_day_panel(f, cols[1], app);
}

fn render_calendar_day_panel(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.calendar_ui;
    let color = app.settings.theme.primary.to_color();
    let hits = events_on_day(&ui.events, ui.cursor_date);

    let block = Block::default().borders(Borders::ALL).border_style(Style::default().fg(app.settings.theme.secondary.to_color()))
        .title(
            Line::from(vec![Span::styled(format!(" {} ", ui.cursor_date.format("%Y-%m-%d")),Style::default().fg(app.settings.theme.fontfg.to_color()))]));
    let inner = block.inner(area);
    f.render_widget(block, area);

    if hits.is_empty() {
        f.render_widget(Paragraph::new("(no events)").fg(app.settings.theme.warning.to_color()), inner);
        return;
    }

    let lines: Vec<Line> = hits.iter().flat_map(|e| {
        vec![
            Line::from(Span::styled(format!("● {}", e.event), Style::default().fg(e.color.to_color()).add_modifier(Modifier::BOLD))),
            Line::from(Span::styled(format!("  {}", e.duration.title()), Style::default().fg(e.color.to_color()))),
            Line::from(""),
        ]
    }).collect();
    f.render_widget(Paragraph::new(lines), inner);
}

fn render_calendar_edit(f: &mut Frame, area: Rect, app: &App) {
    let color = app.settings.theme.primary.to_color();
    let ui = &app.calendar_ui;

    let rows = Layout::default().direction(Direction::Vertical)
        .constraints([Constraint::Length(3), Constraint::Length(3), Constraint::Length(3),
            Constraint::Length(3), Constraint::Length(3), Constraint::Length(3), Constraint::Length(3)])
        .split(area);

    render_calendar_field(f, rows[0], "Event", &ui.editing.event, ui.focus == CalendarFocus::Event,app.settings.theme.secondary.to_color(), color);
    render_calendar_field(f, rows[1], "Description", ui.editing.desc.as_deref().unwrap_or(""), ui.focus == CalendarFocus::Description,app.settings.theme.secondary.to_color(),color);
    render_calendar_picker(f, rows[2], "Duration (←/→ kind, ↑/↓ value)", &ui.editing.duration.title(), ui.focus == CalendarFocus::Duration, color);
    render_calendar_picker(f, rows[3], "Frequency (←/→ kind, ↑/↓ value)", &ui.editing.frequency.title(), ui.focus == CalendarFocus::Frequency, color);
    render_calendar_date_field(f, rows[4], app);

    let color_cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(70), Constraint::Percentage(30)]).split(rows[5]);
    render_calendar_field(f, color_cols[0], "Color (hex RRGGBB)", &ui.color_hex_input, ui.focus == CalendarFocus::ColorHex, app.settings.theme.secondary.to_color() ,color);
    render_color_swatch(f, color_cols[1], Some(ui.editing.color.clone())); // adjust if MyColor isn't Clone

    let btn_cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(34), Constraint::Percentage(33), Constraint::Percentage(33)]).split(rows[6]);
    let btn_color = app.settings.theme.secondary.to_color();
    render_calendar_button(f, btn_cols[0], "Save", ui.focus == CalendarFocus::Save,app.settings.theme.secondary.to_color(), btn_color);
    render_calendar_button(f, btn_cols[1], "New", ui.focus == CalendarFocus::New,app.settings.theme.secondary.to_color(), btn_color);
    render_calendar_button(f, btn_cols[2], "Load", ui.focus == CalendarFocus::Load,app.settings.theme.secondary.to_color(), btn_color);
}

fn render_calendar_field(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color,color2: Color) {
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color2) };
    f.render_widget(Paragraph::new(value).block(Block::default().borders(Borders::ALL).border_style(style).title(label)), area);
}

fn render_calendar_picker(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color) {
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    f.render_widget(Paragraph::new(value).block(Block::default().borders(Borders::ALL).border_style(style).title(label)), area);
}

fn render_calendar_date_field(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.calendar_ui;
    let color = app.settings.theme.primary.to_color();
    let focused = ui.focus == CalendarFocus::Date;
    let base = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let suffix = if !ui.date_valid { " — unparsed (fmt: YYYY-MM-DD HH:MM)" } else { "" };
    let style = if !ui.date_valid { Style::default().fg(Color::Red) } else { base };
    f.render_widget(Paragraph::new(format!("{}{}", ui.date_input, suffix)).style(style)
        .block(Block::default().borders(Borders::ALL).border_style(base).title("Date (YYYY-MM-DD HH:MM)")), area);
}

fn render_calendar_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color,color2: Color) {
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color2) };
    let block = Block::default().borders(Borders::ALL).border_style(style);
    f.render_widget(Paragraph::new(Line::from(Span::styled(format!(" {label} "), style))).alignment(Alignment::Center).block(block), area);
}

}
```

### `src/render/general_render.rs`

- 6,758 bytes; 156 lines; SHA-256 `241edf82fc24ba5667ee49e8f7314d6cfe4004dd7a7d69f7f62b3b7823631fe6`.

```rust
pub mod Render{
    use ratatui::layout::{Alignment, Constraint, Direction, Layout, Rect};
    use ratatui::{Frame};
use ratatui::text::{Line, Span};
use ratatui::widgets::{Block, Borders, List, ListItem, Paragraph};
    use ratatui::style::{Color, Modifier, Style, Stylize};

use crate::model::app::App::{App, Color_channel, Theme_comp};
use crate::model::meta::Meta::MyColor; 


/// 5-row block-digit font for 0-9 and ':'.
pub fn big_digit_rows(c: char) -> [&'static str; 5] {
    match c {
        '0' => ["██████", "██  ██", "██  ██", "██  ██", "██████"],
        '1' => ["  ██  ", "  ██  ", "  ██  ", "  ██  ", "  ██  "],
        '2' => ["██████", "    ██", "██████", "██    ", "██████"],
        '3' => ["██████", "    ██", "██████", "    ██", "██████"],
        '4' => ["██  ██", "██  ██", "██████", "    ██", "    ██"],
        '5' => ["██████", "██    ", "██████", "    ██", "██████"],
        '6' => ["██████", "██    ", "██████", "██  ██", "██████"],
        '7' => ["██████", "    ██", "    ██", "    ██", "    ██"],
        '8' => ["██████", "██  ██", "██████", "██  ██", "██████"],
        '9' => ["██████", "██  ██", "██████", "    ██", "██████"],
        ':' => ["      ", "  ██  ", "      ", "  ██  ", "      "],
        _   => ["      ", "      ", "      ", "      ", "      "],
    }
}

pub fn render_color_swatch(f: &mut Frame, area: Rect, color: Option<MyColor>) {
    let bg = color.map(|c| c.to_color()).unwrap_or(Color::DarkGray);
    let block = Block::default().borders(Borders::ALL).style(Style::default().bg(bg));
    f.render_widget(block, area);
}

/// Renders `text` (digits/colons only) as figlet-style block art.
pub fn render_big_time(f: &mut Frame, area: Rect, text: &str, color: Color, bold: bool) {
    let mut row_strs: [String; 5] = Default::default();
    for c in text.chars() {
        let glyph = big_digit_rows(c);
        for i in 0..5 {
            row_strs[i].push_str(glyph[i]);
            row_strs[i].push(' '); // spacing between characters
        }
    }

    let style = if bold {
        Style::default().fg(color).add_modifier(Modifier::BOLD)
    } else {
        Style::default().fg(color)
    };

    let lines: Vec<Line> = row_strs
        .iter()
        .map(|r| Line::from(Span::styled(r.clone(), style)).alignment(Alignment::Center))
        .collect();

    f.render_widget(Paragraph::new(lines), area);
}


pub fn enabled_line(label: &str, enabled: bool, focused: bool,app:&App) -> Line<'static> {
    let hl = |focused: bool| if focused {
        Style::default().add_modifier(Modifier::BOLD | Modifier::REVERSED).fg(app.settings.theme.fontfg.to_color()).bg(app.settings.theme.fontbg.to_color())
    } else { Style::default() };

    let base = hl(focused);
    let status_style = base
        .fg(if enabled { Color::Green } else { Color::Red })
        .add_modifier(Modifier::BOLD);

    Line::from(vec![
        Span::styled(format!("{label}: "), base),
        Span::styled(if enabled { "Enabled" } else { "Disabled" }, status_style),
    ])
}


pub fn render_theme_component_list(f: &mut Frame, area: Rect, app: &App) {
    let items: Vec<ListItem> = Theme_comp::ALL
        .iter()
        .map(|c| {
            let color = c.get(&app.settings.theme).to_color();
            let selected = *c == app.settings.color_picker.component;
            let style = if selected {
                Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED)
            } else {
                Style::default().fg(color)
            };
            ListItem::new(Line::from(Span::styled(format!(" {} ", c.title()), style)))
        })
        .collect();
    let list = List::new(items).block(
        Block::default()
            .borders(Borders::ALL).border_style(Style::default().fg(app.settings.theme.primary.to_color()))
            .title(Span::styled("Theme components ([ / ])",Style::default().fg(app.settings.theme.secondary.to_color()))).title_alignment(Alignment::Center)
    );
    f.render_widget(list, area);
}
 
/// Live text-field RGB picker for whichever theme component is selected.
pub fn render_color_picker(f: &mut Frame, area: Rect, app: &App) {
    let picker = &app.settings.color_picker;
    let color = picker.component.get(&app.settings.theme);
 
    let block = Block::default()
        .borders(Borders::ALL).border_style(Style::default().fg(color.to_color()))
        .title(Span::styled(format!(" {} — Use '←' and '→' to change channels, type for editing", picker.component.title()),Style::default().fg(app.settings.theme.primary.to_color())));
    f.render_widget(block, area);
 
    let inner = Rect {
        x: area.x + 1,
        y: area.y + 1,
        width: area.width.saturating_sub(2),
        height: area.height.saturating_sub(2),
    };
 
    let rows = Layout::default()
        .direction(Direction::Vertical)
        .constraints([
            Constraint::Length(1),
            Constraint::Length(1),
            Constraint::Length(1),
            Constraint::Length(1),
            Constraint::Min(1),
        ])
        .split(inner);
    render_channel_field(f,&app, rows[0], "R", &picker.buffers[0], picker.selected == Color_channel::R, Color::Red);
    render_channel_field(f,&app, rows[1], "G", &picker.buffers[1], picker.selected == Color_channel::G, Color::Green);
    render_channel_field(f,&app, rows[2], "B", &picker.buffers[2], picker.selected == Color_channel::B, Color::Blue);
 
    let (r, g, b) = color.get_rgb();
    let hex = Paragraph::new(format!("hex: #{r:02X}{g:02X}{b:02X}")).fg(color.to_color());
    f.render_widget(hex, rows[3]);
 
    let swatch = Block::default().style(Style::default().bg(color.to_color()));
    f.render_widget(swatch, rows[4]);
}
 
pub fn render_channel_field(f: &mut Frame,app:&App, area: Rect, label: &str, buf: &str, focused: bool, color: Color) {
    let style = if focused {
        Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED)
    } else {
        Style::default().fg(color)
    };
    let line = Line::from(vec![
        Span::styled(format!("{label}: "), style),
        Span::styled(format!("[{buf:<3}]"), style),
        if focused { Span::styled(" ←type digits",Style::default().fg(app.settings.theme.accent.to_color())) } else { Span::raw("") },
    ]);
    f.render_widget(Paragraph::new(line), area);
}
 


}
```

### `src/render/journal_render.rs`

- 7,326 bytes; 137 lines; SHA-256 `5fab2229131115a28af7be491eddca3fb1a499c8b7b0f9fbfc4200c56078b015`.

```rust
pub mod Render{

use ratatui::{Frame, layout::{Alignment, Constraint, Direction, Layout, Rect}, style::Modifier, text::{Line, Span}, widgets::{Block, Borders, List, ListItem, Paragraph}};
use ratatui::style::Style;
use ratatui::style::Color;

use crate::{input::general_input::Input::parse_hex_color, model::{app::App::{App, EditorMode, JournalFocus, JournalMode, Vim_mode}, meta::Meta::MyColor}, render::general_render::Render::render_color_swatch};


pub fn render_journal(f: &mut Frame, area: Rect, app: &App) {
    if app.journal_ui.mode == JournalMode::Load {
        render_journal_list(f, area, app);
        return;
    }
    let color = app.settings.theme.primary.to_color();
    let ui = &app.journal_ui;

    let rows = Layout::default()
        .direction(Direction::Vertical)
        .constraints([
            Constraint::Length(3), Constraint::Length(3), Constraint::Min(6),
            Constraint::Length(3), Constraint::Length(3), Constraint::Length(3), Constraint::Length(3),
        ])
        .split(area);

    render_journal_text_field(f, rows[0], "Title", &ui.editing.title, ui.focus == JournalFocus::Title, color);
    render_journal_mood_field(f, rows[1], app);
    render_journal_content(f, rows[2], app);
    render_journal_tag_inputs(f, rows[3], app);
    render_journal_tag_list(f, rows[4], app);
    render_journal_member_topic(f, rows[5], app);
    render_journal_buttons(f, rows[6], app);
}

fn render_journal_text_field(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color) {
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let block = Block::default().borders(Borders::ALL).border_style(style).title(label).title_alignment(Alignment::Center);
    f.render_widget(Paragraph::new(value).block(block), area);
}

fn render_journal_mood_field(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.journal_ui;
    let color = app.settings.theme.primary.to_color();
    let focused = ui.focus == JournalFocus::Mood;
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let label = ui.editing.mood.map(|m| m.title()).unwrap_or("(none — ←/→ to set, Backspace to clear)");
    let block = Block::default().borders(Borders::ALL).border_style(style).title("Mood (←/→)");
    f.render_widget(Paragraph::new(label).block(block), area);
}

fn render_journal_content(f: &mut Frame, area: Rect, app: &App) {
    let editor = &app.editor;
    let focused = app.journal_ui.focus == JournalFocus::Content;
    let color = app.settings.theme.primary.to_color();
    let mode_str = match (editor.mode, editor.vim.submode) {
        (EditorMode::Normal, _) => "NORMAL (plain)".to_string(),
        (EditorMode::Vim, Vim_mode::Normal) => "VIM: NORMAL".to_string(),
        (EditorMode::Vim, Vim_mode::Insert) => "VIM: INSERT".to_string(),
    };
    let border_style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD) } else { Style::default().fg(color) };
    let block = Block::default().borders(Borders::ALL).border_style(border_style)
        .title(format!("Content — {mode_str} (F2 vim toggle)"));
    f.render_widget(Paragraph::new(editor.buffer.to_string()).block(block), area);

    if focused {
        f.set_cursor_position((area.x + 1 + editor.cursor_x as u16, area.y + 1 + editor.cursor_y as u16));
    }
}

fn render_journal_tag_inputs(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.journal_ui;
    let color = app.settings.theme.primary.to_color();
    let cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(30), Constraint::Percentage(30), Constraint::Percentage(10), Constraint::Percentage(30)])
        .split(area);

    render_journal_text_field(f, cols[0], "Tag name", &ui.tag_name_input, ui.focus == JournalFocus::TagName, color);
    render_journal_text_field(f, cols[1], "Hex (RRGGBB)", &ui.tag_hex_input, ui.focus == JournalFocus::TagHex, color);
    render_color_swatch(f, cols[2], parse_hex_color(&ui.tag_hex_input));
    render_journal_button(f, cols[3], "Add Tag", ui.focus == JournalFocus::TagAdd, color);
}

/// Factored out from the settings color picker's swatch so both can use it.


fn render_journal_tag_list(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.journal_ui;
    let spans: Vec<Span> = ui.editing.tags.iter()
        .map(|t| Span::styled(format!(" 󰓹 {} ", t.name), Style::default().fg(t.color.to_color())))
        .collect();
    let line = if spans.is_empty() { Line::from("(no tags yet)") } else { Line::from(spans) };
    let block = Block::default().borders(Borders::ALL).title("Tags");
    f.render_widget(Paragraph::new(line).block(block), area);
}

fn render_journal_member_topic(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.journal_ui;
    let color = app.settings.theme.primary.to_color();
    let cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(50), Constraint::Percentage(50)]).split(area);
    render_journal_text_field(f, cols[0], "Member", ui.editing.member.as_deref().unwrap_or(""), ui.focus == JournalFocus::Member, color);
    render_journal_text_field(f, cols[1], "Topic", ui.editing.topic.as_deref().unwrap_or(""), ui.focus == JournalFocus::Topic, color);
}

fn render_journal_buttons(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.journal_ui;
    let color = app.settings.theme.secondary.to_color();
    let cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(34), Constraint::Percentage(33), Constraint::Percentage(33)]).split(area);
    render_journal_button(f, cols[0], "Save", ui.focus == JournalFocus::Save, color);
    render_journal_button(f, cols[1], "New", ui.focus == JournalFocus::New, color);
    render_journal_button(f, cols[2], "Load", ui.focus == JournalFocus::Load, color);
}

fn render_journal_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color) {
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let block = Block::default().borders(Borders::ALL).border_style(style);
    let text = Paragraph::new(Line::from(Span::styled(format!(" {label} "), style))).alignment(Alignment::Center).block(block);
    f.render_widget(text, area);
}

fn render_journal_list(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.journal_ui;
    let color = app.settings.theme.primary.to_color();
    let items: Vec<ListItem> = ui.list.iter().enumerate().map(|(i, j)| {
        let date_str = j.created_at.format("%Y-%m-%d").to_string();
        let style = if i == ui.list_selected { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
        ListItem::new(Line::from(Span::styled(format!(" {}  —  {} ", j.title, date_str), style)))
    }).collect();
    let list = List::new(items).block(Block::default().borders(Borders::ALL).border_style(Style::default().fg(color))
        .title("Load Journal Entry (↑/↓, Enter to load, Esc to cancel)"));
    f.render_widget(list, area);
}



}
```

### `src/render/ledger_render.rs`

- 7,787 bytes; 141 lines; SHA-256 `cd713793df93866c57126a9d1b1c5345cfa117e0b8e07d662fa8db1214ab1113`.

```rust
pub mod Render{
    use ratatui::layout::{Alignment, Constraint, Direction, Layout};
use ratatui::style::{Color, Modifier, Style};
use ratatui::text::{Line, Span};
use ratatui::{Frame, layout::Rect, widgets::{Block, Borders, Paragraph}};

use crate::conversion::Conversion::CONVERSION_RATES;
use crate::model::app::App::{App, LedgerFocus, LedgerMode};
use crate::model::meta::Meta::Txn_Type;

pub fn render_ledger(f: &mut Frame, area: Rect, app: &App) {
    match app.ledger_ui.mode {
        LedgerMode::Load => render_ledger_list(f, area, app),
        LedgerMode::Edit => render_ledger_edit(f, area, app),
    }
}

/// Vertical "linked-list" style: each txn is a bordered block stacked
/// top-to-bottom, connected visually by a thin connector line.
fn render_ledger_list(f: &mut Frame, area: Rect, app: &App) {
    let color = app.settings.theme.primary.to_color();
    let txns = app.ledger_ui.list.retrive_txn();

    let outer = Block::default().borders(Borders::ALL).border_style(Style::default().fg(color))
        .title(format!("Ledger — balance: {} (↑/↓ select, Enter edit, n = new,r = reload, q = quit)", app.ledger_ui.list.balance()));
    let inner = outer.inner(area);
    f.render_widget(outer, area);

    if txns.is_empty() {
        f.render_widget(Paragraph::new("(no transactions yet — press n)"), inner);
        return;
    }

    let node_height = 4u16; // 3-line bordered block + 1 connector row
    let constraints: Vec<Constraint> = (0..txns.len()).map(|_| Constraint::Length(node_height)).collect();
    let rows = Layout::default().direction(Direction::Vertical).constraints(constraints).split(inner);

    for (i, t) in txns.iter().enumerate() {
        if i >= rows.len() { break; } // more txns than visible rows; a real impl would scroll-offset here
        let node_area = Rect { height: node_height.saturating_sub(1), ..rows[i] };
        let selected = i == app.ledger_ui.list_selected;

        let base = if selected {
            Style::default().fg(t.txn_type.color()).add_modifier(Modifier::BOLD | Modifier::REVERSED)
        } else {
            Style::default().fg(t.txn_type.color())
        };

        let title_preview: String = t.item.chars().take(15).collect();
        let sign = match t.txn_type { Txn_Type::CREDIT => "+", Txn_Type::DEBIT => "-", Txn_Type::BLOCKED => "~" };
        let line = Line::from(vec![
            Span::styled(format!(" {:<15} ", title_preview), base),
            Span::styled(format!("{sign}{} ", t.amnt * CONVERSION_RATES.try_read().unwrap().get(&app.settings.currency).unwrap()), base),
            Span::styled(format!("[{}]", t.txn_type.title()), base),
        ]);

        let block = Block::default().borders(Borders::ALL).border_style(base);
        f.render_widget(Paragraph::new(line).block(block), node_area);

        if i + 1 < rows.len() {
            let connector = Rect { y: node_area.y + node_area.height, height: 1, ..node_area };
            f.render_widget(Paragraph::new(Line::from(Span::styled("      │", Style::default().fg(color)))), connector);
        }
    }
}

fn render_ledger_edit(f: &mut Frame, area: Rect, app: &App) {
    let color = app.settings.theme.primary.to_color();
    let ui = &app.ledger_ui;

    let rows = Layout::default()
        .direction(Direction::Vertical)
        .constraints([
            Constraint::Length(3), Constraint::Length(3), Constraint::Length(3),
            Constraint::Length(3), Constraint::Length(3), Constraint::Length(3), Constraint::Length(3),
        ])
        .split(area);

    render_ledger_field(f, rows[0], "Item", &ui.editing.item, ui.focus == LedgerFocus::Item, color);
    render_ledger_field(f, rows[1], "Description", ui.editing.desc.as_deref().unwrap_or(""), ui.focus == LedgerFocus::Description, color);
    render_ledger_amount_field(f, rows[2], app);
    render_ledger_txn_type_field(f, rows[3], app);
    render_ledger_frequency_field(f, rows[4], app);
    render_ledger_txn_time_field(f, rows[5], app);

    let btn_cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(50), Constraint::Percentage(50)]).split(rows[6]);
    let btn_color = app.settings.theme.secondary.to_color();
    render_ledger_button(f, btn_cols[0], "Add", ui.focus == LedgerFocus::Add, btn_color);
    render_ledger_button(f, btn_cols[1], "Load", ui.focus == LedgerFocus::Load, btn_color);
}

fn render_ledger_field(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color) {
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    f.render_widget(Paragraph::new(value).block(Block::default().borders(Borders::ALL).border_style(style).title(label)), area);
}

fn render_ledger_amount_field(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.ledger_ui;
    let color = app.settings.theme.primary.to_color();
    let focused = ui.focus == LedgerFocus::Amount;
    let base = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let style = if !ui.amnt_valid { Style::default().fg(Color::Red) } else { base };
    let text = format!("{}{}", ui.amnt_input, if ui.amnt_valid { "" } else { " — invalid number" });
    f.render_widget(Paragraph::new(text).style(style).block(Block::default().borders(Borders::ALL).border_style(base).title(format!("Amount in [{}]",app.settings.currency.title()))), area);
}

fn render_ledger_txn_type_field(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.ledger_ui;
    let focused = ui.focus == LedgerFocus::TxnType;
    let tcolor = ui.editing.txn_type.color();
    let style = if focused { Style::default().fg(tcolor).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(tcolor) };
    f.render_widget(Paragraph::new(ui.editing.txn_type.title()).block(Block::default().borders(Borders::ALL).border_style(style).title("Type (←/→)")), area);
}

fn render_ledger_frequency_field(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.ledger_ui;
    let color = app.settings.theme.primary.to_color();
    let focused = ui.focus == LedgerFocus::Frequency;
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    f.render_widget(Paragraph::new(ui.editing.freq.title()).block(Block::default().borders(Borders::ALL).border_style(style).title("Frequency (←/→ kind, ↑/↓ value)")), area);
}

fn render_ledger_txn_time_field(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.ledger_ui;
    let color = app.settings.theme.primary.to_color();
    let focused = ui.focus == LedgerFocus::TxnTime;
    let base = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let suffix = if !ui.txn_time_valid { " — unparsed (fmt: YYYY-MM-DD HH:MM)" } else { "" };
    let text = format!("{}{}", ui.txn_time_input, suffix);
    let style = if !ui.txn_time_valid { Style::default().fg(Color::Red) } else { base };
    f.render_widget(Paragraph::new(text).style(style).block(Block::default().borders(Borders::ALL).border_style(base).title("Txn Time (YYYY-MM-DD HH:MM)")), area);
}

fn render_ledger_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color) {
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let block = Block::default().borders(Borders::ALL).border_style(style);
    f.render_widget(Paragraph::new(Line::from(Span::styled(format!(" {label} "), style))).alignment(Alignment::Center).block(block), area);
}

}
```

### `src/render/mod.rs`

- 182 bytes; 8 lines; SHA-256 `9f8ea9537454f54e95d0f75eb4ffcba8de1a5d0b232e97a3d82aba05f5694547`.

```rust
pub mod journal_render;
pub mod note_render;
pub mod pomo_render;
pub mod setting_render;
pub mod todo_render;
pub mod general_render;
pub mod ledger_render;
pub mod calendar_render;
```

### `src/render/note_render.rs`

- 7,707 bytes; 140 lines; SHA-256 `5a1f7e6e666bbfc309e2816bbbd09813116de108c1759b8dd226899c3d8a80e1`.

```rust
pub mod Render{


use ratatui::{Frame, layout::{Alignment, Constraint, Direction, Layout, Rect}, style::Modifier, text::{Line, Span}, widgets::{Block, Borders, List, ListItem, Paragraph}};
use ratatui::style::Style;
use ratatui::style::Color;

use crate::{input::{general_input::Input::parse_hex_color, note_input::Input::note_display_order}, model::{app::App::{App, EditorMode, JournalFocus, JournalMode, NoteFocus, NoteMode, Vim_mode}, meta::Meta::MyColor}, render::general_render::Render::render_color_swatch};

pub fn render_notes(f: &mut Frame, area: Rect, app: &App) {
    match app.note_ui.mode {
        NoteMode::Load => render_note_list(f, area, app),
        NoteMode::Edit => render_note_edit(f, area, app),
    }
}

fn render_note_list(f: &mut Frame, area: Rect, app: &App) {
    let color = app.settings.theme.primary.to_color();
    let order = note_display_order(&app.note_ui.list, app.note_ui.filter);

    let items: Vec<ListItem> = order.iter().enumerate().map(|(row_i, &real_i)| {
        let n = &app.note_ui.list[real_i];
        let is_selected = row_i == app.note_ui.list_selected;
        let base = if is_selected {
            Style::default().fg(color).add_modifier(Modifier::REVERSED | Modifier::BOLD)
        } else {
            Style::default().fg(color)
        };

        let pin_icon = if n.pinned { "📌" } else { "  " };
        let fav_icon = if n.favorite { "♥" } else { " " };
        let date_str = n.created_at.format("%Y-%m-%d").to_string();

        let line = Line::from(vec![
            Span::styled(format!(" {pin_icon} {fav_icon} "), base),
            Span::styled(format!("{:<30} ", n.title), base),
            Span::styled(date_str, base),
        ]);
        ListItem::new(line)
    }).collect();

    let list = List::new(items).block(
        Block::default().borders(Borders::ALL).border_style(Style::default().fg(color))
            .title(format!("Notes — {} (↑/↓ select, Enter open, f = filter, n = new, q = quit)", app.note_ui.filter.title()))
    );
    f.render_widget(list, area);
}

fn render_note_edit(f: &mut Frame, area: Rect, app: &App) {
    let color = app.settings.theme.primary.to_color();
    let ui = &app.note_ui;

    let rows = Layout::default()
        .direction(Direction::Vertical)
        .constraints([
            Constraint::Length(3), Constraint::Length(3), Constraint::Min(6),
            Constraint::Length(3), Constraint::Length(3), Constraint::Length(3), Constraint::Length(3),
        ])
        .split(area);

    render_note_field(f, rows[0], "Title", &ui.editing.title, ui.focus == NoteFocus::Title, color);
    render_note_pin_fav_row(f, rows[1], app);
    render_note_content(f, rows[2], app);

    let tag_cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(30), Constraint::Percentage(25), Constraint::Percentage(15), Constraint::Percentage(30)])
        .split(rows[3]);
    render_note_field(f, tag_cols[0], "Tag name", &ui.tag_name_input, ui.focus == NoteFocus::TagName, color);
    render_note_field(f, tag_cols[1], "Hex (RRGGBB)", &ui.tag_hex_input, ui.focus == NoteFocus::TagHex, color);
    render_color_swatch(f, tag_cols[2], parse_hex_color(&ui.tag_hex_input));
    render_note_button(f, tag_cols[3], "Add Tag", ui.focus == NoteFocus::TagAdd, color);

    let spans: Vec<Span> = ui.editing.tags.iter()
        .map(|t| Span::styled(format!(" {} ", t.name), Style::default().fg(t.color.to_color())))
        .collect();
    let tag_line = if spans.is_empty() { Line::from("(no tags yet)") } else { Line::from(spans) };
    f.render_widget(Paragraph::new(tag_line).block(Block::default().borders(Borders::ALL).title("Tags")), rows[4]);

    let mt_cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(50), Constraint::Percentage(50)]).split(rows[5]);
    render_note_field(f, mt_cols[0], "Member", ui.editing.member.as_deref().unwrap_or(""), ui.focus == NoteFocus::Member, color);
    render_note_field(f, mt_cols[1], "Topic", ui.editing.topic.as_deref().unwrap_or(""), ui.focus == NoteFocus::Topic, color);

    let btn_cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(34), Constraint::Percentage(33), Constraint::Percentage(33)]).split(rows[6]);
    let btn_color = app.settings.theme.secondary.to_color();
    render_note_button(f, btn_cols[0], "Save", ui.focus == NoteFocus::Save, btn_color);
    render_note_button(f, btn_cols[1], "New", ui.focus == NoteFocus::New, btn_color);
    render_note_button(f, btn_cols[2], "Load", ui.focus == NoteFocus::Load, btn_color);
}

fn render_note_field(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color) {
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    f.render_widget(Paragraph::new(value).block(Block::default().borders(Borders::ALL).border_style(style).title(label)), area);
}

fn render_note_pin_fav_row(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.note_ui;
    let color = app.settings.theme.primary.to_color();
    let cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(50), Constraint::Percentage(50)]).split(area);

    let pin_focused = ui.focus == NoteFocus::Pinned;
    let pin_style = if pin_focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let pin_str = if ui.editing.pinned { "📌 [x] Pinned" } else { "📌 [ ] Not pinned" };
    f.render_widget(Paragraph::new(pin_str).block(Block::default().borders(Borders::ALL).border_style(pin_style).title("Pinned (Enter/←/→)")), cols[0]);

    let fav_focused = ui.focus == NoteFocus::Favourite;
    let fav_style = if fav_focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let fav_str = if ui.editing.favorite { "♥ [x] Favourite" } else { "♥ [ ] Not favourite" };
    f.render_widget(Paragraph::new(fav_str).block(Block::default().borders(Borders::ALL).border_style(fav_style).title("Favourite (Enter/←/→)")), cols[1]);
}

fn render_note_content(f: &mut Frame, area: Rect, app: &App) {
    let editor = &app.editor;
    let focused = app.note_ui.focus == NoteFocus::Content;
    let color = app.settings.theme.primary.to_color();
    let mode_str = match (editor.mode, editor.vim.submode) {
        (EditorMode::Normal, _) => "NORMAL (plain)".to_string(),
        (EditorMode::Vim, Vim_mode::Normal) => "VIM: NORMAL".to_string(),
        (EditorMode::Vim, Vim_mode::Insert) => "VIM: INSERT".to_string(),
    };
    let border_style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD) } else { Style::default().fg(color) };
    let block = Block::default().borders(Borders::ALL).border_style(border_style)
        .title(format!("Content — {mode_str} (F2 vim toggle)"));
    f.render_widget(Paragraph::new(editor.buffer.to_string()).block(block), area);

    if focused {
        f.set_cursor_position((area.x + 1 + editor.cursor_x as u16, area.y + 1 + editor.cursor_y as u16));
    }
}

fn render_note_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color) {
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let block = Block::default().borders(Borders::ALL).border_style(style);
    f.render_widget(Paragraph::new(Line::from(Span::styled(format!(" {label} "), style))).alignment(Alignment::Center).block(block), area);
}


}
```

### `src/render/pomo_render.rs`

- 5,937 bytes; 174 lines; SHA-256 `7525c18c298c57e68333a76c66ec1e4554c1b50f24e2d368422c9f2b3b352d49`.

```rust
pub mod Render{
    use ratatui::layout::{Alignment, Constraint, Direction, Layout, Rect};
    use ratatui::{Frame, symbols};
use ratatui::text::{Line, Span};
use ratatui::widgets::{Block, Borders, Paragraph};
    use ratatui::style::{Color, Modifier, Style, Stylize}; 
    use crate::model::app::App::PomoFocus;
use crate::model::app::App::App;
use crate::render::general_render::Render::{render_big_time};
    


pub fn render_pomodoro(f: &mut Frame, area: Rect, app: &App) {
    let pomo = &app.features.pomodero;

    let rows = Layout::default()
        .direction(Direction::Vertical)
        .constraints([Constraint::Min(9), Constraint::Length(3)])
        .split(area);

    if pomo.running {
        render_pomo_running(f, rows[0], app);
    } else {
        render_pomo_wheels(f, rows[0], app);
    }

    render_pomo_buttons(f, rows[1], app);
}


fn render_pomo_wheels(f: &mut Frame, area: Rect, app: &App) {
    let pomo = &app.features.pomodero;
    let color = app.settings.theme.primary.to_color();

    let block = Block::default()
        .borders(Borders::ALL)
        .border_style(Style::default().fg(color))
        .title(Span::styled(
            format!(" Pomodoro — {} ", pomo.format_time_left()),
            Style::default().fg(color).add_modifier(Modifier::BOLD),
        ))
        .title_alignment(Alignment::Center);
    f.render_widget(block, area);

    let inner = Rect {
        x: area.x + 1,
        y: area.y + 1,
        width: area.width.saturating_sub(2),
        height: area.height.saturating_sub(2),
    };

    let cols = Layout::default()
        .direction(Direction::Horizontal)
        .constraints([
            Constraint::Percentage(33),
            Constraint::Percentage(34),
            Constraint::Percentage(33),
        ])
        .split(inner);

    let h = (pomo.duration_left / 3600) as i64;
    let m = ((pomo.duration_left % 3600) / 60) as i64;
    let s = (pomo.duration_left % 60) as i64;

    render_pomo_wheel(f, cols[0], "HOUR", h, 24, pomo.focus == PomoFocus::Hour, color);
    render_pomo_wheel(f, cols[1], "MIN", m, 60, pomo.focus == PomoFocus::Minute, color);
    render_pomo_wheel(f, cols[2], "SEC", s, 60, pomo.focus == PomoFocus::Second, color);
}

fn render_pomo_running(f: &mut Frame, area: Rect, app: &App) {
    let pomo = &app.features.pomodero;
    let color = app.settings.theme.primary.to_color();
    let status = if pomo.paused { "PAUSED" } else { "RUNNING" };

    let block = Block::default()
        .borders(Borders::ALL)
        .border_style(Style::default().fg(color))
        .title(Span::styled(
            format!(" Pomodoro — {status} "),
            Style::default().fg(color).add_modifier(Modifier::BOLD),
        ))
        .title_alignment(Alignment::Center);
    f.render_widget(block, area);

    let inner = Rect {
        x: area.x + 1,
        y: area.y + 1,
        width: area.width.saturating_sub(2),
        height: area.height.saturating_sub(2),
    };

    let text = pomo.format_time_left();

    // figlet glyphs are 5 rows tall, 7 cols wide per char (6 + 1 spacing)
    let big_height = 5u16;
    let big_width = (text.chars().count() as u16) * 7;

    let v_pad = inner.height.saturating_sub(big_height) / 2;
    let h_pad = inner.width.saturating_sub(big_width) / 2;

    let centered = Rect {
        x: inner.x + h_pad,
        y: inner.y + v_pad,
        width: big_width.min(inner.width),
        height: big_height.min(inner.height),
    };

    let dim = pomo.paused; // dim the digits while paused, still centered
    render_big_time(f, centered, &text, color, !dim);
}

fn render_pomo_wheel(f: &mut Frame, area: Rect, label: &str, value: i64, modulus: i64, focused: bool, color: Color) {
    let prev = (value - 1).rem_euclid(modulus);
    let next = (value + 1).rem_euclid(modulus);

    let dim = Style::default().add_modifier(Modifier::DIM);
    let cur_style = if focused {
        Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED)
    } else {
        Style::default().fg(color).add_modifier(Modifier::BOLD)
    };

    let lines = vec![
        Line::from(Span::styled(format!("{next:02}"), dim)).alignment(Alignment::Center),
        Line::from(Span::styled(format!("{value:02}"), cur_style)).alignment(Alignment::Center),
        Line::from(Span::styled(format!("{prev:02}"), dim)).alignment(Alignment::Center),
        Line::from(""),
        Line::from(Span::styled(label, Style::default().fg(color))).alignment(Alignment::Center),
    ];

    f.render_widget(Paragraph::new(lines), area);
}

fn render_pomo_buttons(f: &mut Frame, area: Rect, app: &App) {
    let pomo = &app.features.pomodero;
    let color = app.settings.theme.secondary.to_color();

    let cols = Layout::default()
        .direction(Direction::Horizontal)
        .constraints([
            Constraint::Percentage(34),
            Constraint::Percentage(33),
            Constraint::Percentage(33),
        ])
        .split(area);

    let start_pause_label = if !pomo.running {
        "Start"
    } else if pomo.paused {
        "Resume"
    } else {
        "Pause"
    };

    render_pomo_button(f, cols[0], start_pause_label, pomo.focus == PomoFocus::StartPause, color);
    render_pomo_button(f, cols[1], "Reset", pomo.focus == PomoFocus::Reset, color);
    render_pomo_button(f, cols[2], "Cancel", pomo.focus == PomoFocus::Cancel, color);
}

fn render_pomo_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color) {
    let style = if focused {
        Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED)
    } else {
        Style::default().fg(color)
    };
    let block = Block::default().borders(Borders::ALL).border_set(symbols::border::DOUBLE).fg(color);
    let text = Paragraph::new(Line::from(Span::styled(format!(" {label} "), style)))
        .alignment(Alignment::Center)
        .block(block);
    f.render_widget(text, area);
}


}
```

### `src/render/setting_render.rs`

- 2,711 bytes; 68 lines; SHA-256 `066d47a710357cb3927a089caad572985103628e820e3b58226d33edd1b3c77a`.

```rust
pub mod Render{
    use ratatui::layout::{Alignment, Constraint, Direction, Layout, Rect};

    use ratatui::{Frame, symbols};
use ratatui::text::{Line, Span};
use ratatui::widgets::{Block, Borders, Paragraph};
    use ratatui::style::{Color, Modifier, Style, Stylize};

use crate::model::app::App::{App, SettingsFocus};
use crate::render::general_render::Render::{enabled_line, render_color_picker, render_theme_component_list}; 

pub fn render_settings(f: &mut Frame, area: Rect, app: &App) {
    let rows = Layout::default()
        .direction(Direction::Vertical)
        .constraints([Constraint::Min(10), Constraint::Length(10)])
        .split(area);

    let cols = Layout::default()
        .direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(35), Constraint::Percentage(65)])
        .split(rows[0]);
    render_theme_component_list(f, cols[0], app);
    render_color_picker(f, cols[1], app);

    render_general_settings_fields(f, rows[1], app); // new
}

fn render_general_settings_fields(f: &mut Frame, area: Rect, app: &App) {
    let s = &app.settings;
    let ui = &s.settings_ui;
    let hl = |focused: bool| if focused {
        Style::default().add_modifier(Modifier::BOLD | Modifier::REVERSED).fg(app.settings.theme.fontfg.to_color()).bg(app.settings.theme.fontbg.to_color())
    } else { Style::default() };

let lines = vec![
    enabled_line("Autosave", s.autosave, ui.focus == SettingsFocus::AutosaveEnabled,&app),
    Line::from(Span::styled(
        format!("Autosave every: {} ({}s){}", ui.autosave_freq_input, s.autosave_freq,
            if ui.autosave_freq_valid { "" } else { " — unparsed" }),
        hl(ui.focus == SettingsFocus::AutosaveFreq),
    )),
    enabled_line("Autocomplete", s.autocomplete, ui.focus == SettingsFocus::AutocompleteEnabled,&app),
    enabled_line("VimMode", s.vim_mode, ui.focus == SettingsFocus::VimmodeEnabled,&app),
    enabled_line("ConfirmDelete", s.confirm_delete, ui.focus == SettingsFocus::ConfirmdeleteEnabled,&app),
    Line::from(Span::styled(
        format!("Date Format: {} ({}){}", ui.date_fmt, s.date_format,
            if ui.date_valid { "" } else { " — unparsed" }),
        hl(ui.focus == SettingsFocus::Datefmt),
    )),
    Line::from(Span::styled(
        format!("Currency: {}", s.currency.title()),
        hl(ui.focus == SettingsFocus::Currency),
    )),
    Line::from(Span::styled(
        format!("Timezone: {}", ui.timezone_input),
        hl(ui.focus == SettingsFocus::Timezone),
    )),
];

    let block = Paragraph::new(lines)
        .block(Block::default().borders(Borders::ALL).title("General (↑/↓ field, ←/→ or type, Ctrl+S save)"));
    f.render_widget(block, area);
}




}
```

### `src/render/todo_render.rs`

- 8,456 bytes; 153 lines; SHA-256 `a3588bdb11425261c2f8758fe8464f22df2c8e1f2f37818e963fbf69ffa795c3`.

```rust
pub mod Render{
use ratatui::Frame;
use ratatui::layout::{Alignment, Constraint, Direction, Layout, Rect};
use ratatui::style::{Color, Modifier, Style};
use ratatui::text::{Line, Span};
use ratatui::widgets::{Block, Borders, List, ListItem, Paragraph};
use chrono::NaiveDateTime;

use crate::input::general_input::Input::parse_hex_color;
use crate::input::todo_input::Input::todo_display_order;
use crate::model::app::App::{App, TodoFocus, TodoMode};
use crate::render::general_render::Render::render_color_swatch;


pub fn render_todo(f: &mut Frame, area: Rect, app: &App) {
    match app.todo_ui.mode {
        TodoMode::Load => render_todo_list(f, area, app),
        TodoMode::Edit => render_todo_edit(f, area, app),
    }
}

fn render_todo_list(f: &mut Frame, area: Rect, app: &App) {
    let color = app.settings.theme.primary.to_color();
    let order = todo_display_order(&app.todo_ui.list);

    let items: Vec<ListItem> = order.iter().enumerate().map(|(row_i, &real_i)| {
        let t = &app.todo_ui.list[real_i];
        let desc_preview: String = t.description.as_deref().unwrap_or("").chars().take(15).collect();
        let due_str = t.due_date.map(|d| d.format("%Y-%m-%d %H:%M").to_string()).unwrap_or_else(|| "-".to_string());
        let checkbox = if t.status { "[x]" } else { "[ ]" };
        let is_row_selected = row_i == app.todo_ui.list_selected;

        let base_style = if t.status {
            Style::default().fg(Color::DarkGray).add_modifier(Modifier::DIM | Modifier::CROSSED_OUT)
        } else {
            Style::default().fg(color)
        };
        let row_hl = if is_row_selected && !app.todo_ui.checkbox_focused {
            base_style.add_modifier(Modifier::REVERSED | Modifier::BOLD)
        } else { base_style };
        let box_hl = if is_row_selected && app.todo_ui.checkbox_focused {
            Style::default().fg(color).add_modifier(Modifier::REVERSED | Modifier::BOLD)
        } else { base_style };

        let status_label = if t.status { " COMPLETED " } else { "" };
        let priority_style = if t.status { base_style } else { Style::default().fg(t.priority.color()) };

        let line = Line::from(vec![
            Span::styled(format!(" {checkbox} "), box_hl),
            Span::styled(format!("{:<20} ", t.title), row_hl),
            Span::styled(format!("{:<17} ", desc_preview), row_hl),
            Span::styled(format!("{:<9} ", t.priority.title()), priority_style),
            Span::styled(format!("{:<17} ", due_str), row_hl),
            Span::styled(status_label, base_style.add_modifier(Modifier::BOLD)),
        ]);
        ListItem::new(line)
    }).collect();

    let list = List::new(items).block(
        Block::default().borders(Borders::ALL).border_style(Style::default().fg(color))
            .title("Todos (↑/↓ select, ←/→ toggle checkbox focus, Enter, n = new, q = quit)")
    );
    f.render_widget(list, area);
}

fn render_todo_edit(f: &mut Frame, area: Rect, app: &App) {
    let color = app.settings.theme.primary.to_color();
    let ui = &app.todo_ui;

    let rows = Layout::default()
        .direction(Direction::Vertical)
        .constraints([
            Constraint::Length(3), Constraint::Length(3), Constraint::Length(3),
            Constraint::Length(3), Constraint::Length(3), Constraint::Length(3),
            Constraint::Length(3), Constraint::Length(3), Constraint::Length(3),
        ])
        .split(area);

    render_todo_field(f, rows[0], "Title", &ui.editing.title, ui.focus == TodoFocus::Title, color);
    render_todo_field(f, rows[1], "Description", ui.editing.description.as_deref().unwrap_or(""), ui.focus == TodoFocus::Description, color);
    render_todo_status_field(f, rows[2], app);
    render_todo_priority_field(f, rows[3], app);
    render_todo_due_field(f, rows[4], app);

    let tag_cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(30), Constraint::Percentage(25), Constraint::Percentage(15), Constraint::Percentage(30)])
        .split(rows[5]);
    render_todo_field(f, tag_cols[0], "Tag name", &ui.tag_name_input, ui.focus == TodoFocus::TagName, color);
    render_todo_field(f, tag_cols[1], "Hex (RRGGBB)", &ui.tag_hex_input, ui.focus == TodoFocus::TagHex, color);
    render_color_swatch(f, tag_cols[2], parse_hex_color(&ui.tag_hex_input));
    render_todo_button(f, tag_cols[3], "Add Tag", ui.focus == TodoFocus::TagAdd, color);

    let spans: Vec<Span> = ui.editing.tags.iter()
        .map(|t| Span::styled(format!(" {} ", t.name), Style::default().fg(t.color.to_color())))
        .collect();
    let tag_line = if spans.is_empty() { Line::from("(no tags yet)") } else { Line::from(spans) };
    f.render_widget(Paragraph::new(tag_line).block(Block::default().borders(Borders::ALL).title("Tags")), rows[6]);

    let mt_cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(50), Constraint::Percentage(50)]).split(rows[7]);
    render_todo_field(f, mt_cols[0], "Member", ui.editing.member.as_deref().unwrap_or(""), ui.focus == TodoFocus::Member, color);
    render_todo_field(f, mt_cols[1], "Topic", ui.editing.topic.as_deref().unwrap_or(""), ui.focus == TodoFocus::Topic, color);

    let btn_cols = Layout::default().direction(Direction::Horizontal)
        .constraints([Constraint::Percentage(34), Constraint::Percentage(33), Constraint::Percentage(33)]).split(rows[8]);
    let btn_color = app.settings.theme.secondary.to_color();
    render_todo_button(f, btn_cols[0], "Save", ui.focus == TodoFocus::Save, btn_color);
    render_todo_button(f, btn_cols[1], "New", ui.focus == TodoFocus::New, btn_color);
    render_todo_button(f, btn_cols[2], "Load", ui.focus == TodoFocus::Load, btn_color);
}

fn render_todo_field(f: &mut Frame, area: Rect, label: &str, value: &str, focused: bool, color: Color) {
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    f.render_widget(Paragraph::new(value).block(Block::default().borders(Borders::ALL).border_style(style).title(label)), area);
}

fn render_todo_status_field(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.todo_ui;
    let color = app.settings.theme.primary.to_color();
    let focused = ui.focus == TodoFocus::Status;
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let box_str = if ui.editing.status { "[x] Completed" } else { "[ ] Not completed" };
    f.render_widget(Paragraph::new(box_str).block(Block::default().borders(Borders::ALL).border_style(style).title("Status (←/→/Enter)")), area);
}

fn render_todo_priority_field(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.todo_ui;
    let focused = ui.focus == TodoFocus::Priority;
    let pcolor = ui.editing.priority.color();
    let style = if focused { Style::default().fg(pcolor).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(pcolor) };
    f.render_widget(Paragraph::new(ui.editing.priority.title()).block(Block::default().borders(Borders::ALL).border_style(style).title("Priority (←/→)")), area);
}

fn render_todo_due_field(f: &mut Frame, area: Rect, app: &App) {
    let ui = &app.todo_ui;
    let color = app.settings.theme.primary.to_color();
    let focused = ui.focus == TodoFocus::DueDate;
    let base = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let error_style = if !ui.due_date_valid { Style::default().fg(Color::Red) } else { base };
    let suffix = if !ui.due_date_valid { " — unparsed (fmt: YYYY-MM-DD HH:MM)" } else { "" };
    let text = format!("{}{}", ui.due_date_input, suffix);
    f.render_widget(Paragraph::new(text).style(error_style).block(Block::default().borders(Borders::ALL).border_style(base).title("Due Date (YYYY-MM-DD HH:MM)")), area);
}

fn render_todo_button(f: &mut Frame, area: Rect, label: &str, focused: bool, color: Color) {
    let style = if focused { Style::default().fg(color).add_modifier(Modifier::BOLD | Modifier::REVERSED) } else { Style::default().fg(color) };
    let block = Block::default().borders(Borders::ALL).border_style(style);
    f.render_widget(Paragraph::new(Line::from(Span::styled(format!(" {label} "), style))).alignment(Alignment::Center).block(block), area);
}



}
```

### `src/run.rs`

- 6,620 bytes; 165 lines; SHA-256 `047ca4a410e2de503f906a455e1e935f1860d0032d9ed4364dcbcf67c7d82d55`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod Run{
    use std::io;
use ratatui::{Terminal, layout::Alignment, style::Stylize, symbols};
use std::time::{Instant,Duration};

use crate::{input::{general_input::Input::{escalate_overdue_todos, handle_key, handle_mouse}, ledger_input::Input::tick_ledger_recurrence, pomo_input::Input::tick_pomodoro}, model::{app::App::{App, Color_channel, EditorMode, EditorState, JournalFocus, JournalMode, Page, Pending, PomoFocus, SettingsFocus, Theme_comp, Vim_mode, parse_autosave_duration, parse_fmt_date}, journal::Journal::Journal_task, meta::Meta::{Mood, MyColor, Tag}}, render::{calendar_render::Render::render_calendar, journal_render::Render::render_journal, ledger_render::Render::render_ledger, note_render::Render::render_notes, pomo_render::Render::render_pomodoro, setting_render::Render::render_settings, todo_render::Render::render_todo}};
 
use crossterm::event::{
        self, Event, KeyEventKind,
    };
use ratatui::{
    layout::{Constraint, Direction, Layout, Rect,},
    style::{Modifier, Style},
    text::{Line,Span},
    widgets::{Block, Borders, Paragraph, Tabs},
    Frame,
};



pub fn run_app<B: ratatui::backend::Backend>(
    terminal: &mut Terminal<B>,
    app: &mut App,
    tick_rate: Duration,
) -> io::Result<()> {
    let mut last_tick = Instant::now();
    loop {
        terminal.draw(|f| ui(f, app))?;
 
        let timeout = tick_rate
            .checked_sub(last_tick.elapsed())
            .unwrap_or(Duration::from_secs(0));
 
        if event::poll(timeout)? {
            match event::read()? {
                Event::Key(key) if key.kind == KeyEventKind::Press => handle_key(app, key),
                Event::Mouse(mouse) => handle_mouse(app, mouse),
                _ => {}
            }
        }
 
        if last_tick.elapsed() >= tick_rate {
            last_tick = Instant::now();
        }
        tick_pomodoro(app);
        escalate_overdue_todos(app);
        tick_ledger_recurrence(app);

        if app.is_quit {
            return Ok(());
        }
    }
}
 



// ---------------------------------------------------------------------------
// input handling
// ---------------------------------------------------------------------------



// ---------------------------------------------------------------------------
// rendering
// ---------------------------------------------------------------------------
fn ui(f: &mut Frame, app: &mut App) {
    let root = Layout::default()
        .direction(Direction::Vertical)
        .constraints([Constraint::Length(3), Constraint::Min(0)])
        .split(f.area());
 
    render_tabs(f, root[0], app);
 
    match app.page {
        Page::Home => render_home(f, root[1], app),
        Page::Pomodoro => render_pomodoro(f, root[1], app),
        Page::Settings => render_settings(f, root[1], app),
        Page::Journal => render_journal(f, root[1], app),
        Page::Todo => render_todo(f,root[1],app),
        Page::Finance => render_ledger(f,root[1],app),
        Page::Calendar => render_calendar(f,root[1],app),
        Page::Note => render_notes(f,root[1],app),
        _ => {
            app.last_editor_section = root[1];
            render_editor_canvas(f, root[1], &app.editor, app.page.title());
        }
    }
}






 
fn render_tabs(f: &mut Frame, area: Rect, app: &App) {
    let titles: Vec<Line> = Page::ALL.iter().map(|p| Line::from(p.title())).collect();
    let tabs = Tabs::new(titles)
        .block(Block::default().borders(Borders::ALL).title(Line::from("NavBar").left_aligned()).title(Line::from("Alt+↓=NavDwn Alt+↑=NavUp Tab=Next  Shift+Tab=Prev--").right_aligned())).fg(app.settings.theme.primary.to_color())
        .select(app.page.idx())
        .highlight_style(Style::default().add_modifier(Modifier::BOLD).fg(app.settings.theme.secondary.to_color()));
    f.render_widget(tabs, area);
}
 
fn render_home(f: &mut Frame, area: Rect, app: &App) {
    // TODO: pull summary stats via your backend, e.g.:
    // let todo_count = get_all_todos().len();
    let mode_str = match app.editor.mode {
        EditorMode::Normal => "Normal (arrows + mouse)",
        EditorMode::Vim => "Vim",
    };
    
    let text = vec![
        Line::from("Welcome back.").alignment(Alignment::Center),
        Line::from(""),
        Line::from(format!("Editor mode: {mode_str}  (F2 to toggle)")).alignment(Alignment::Center),
        Line::from(""),
        Line::from("Tab / Shift+Tab to Switch pages. q to quit from Home.").alignment(Alignment::Center),
        Line::from("Alt+↓ / Alt+↑ to Navigate inside a page . q to quit from Home.").alignment(Alignment::Center),
        Line::from(""),
        Line::from(vec![
            Span::styled(format!("Total Balance: "),Style::default()),
            Span::styled(format!("{}",app.ledger_ui.list.balance()),Style::default().fg(ratatui::style::Color::LightGreen)),
            ]).alignment(Alignment::Center),
        Line::from(vec![
            Span::styled(format!("Blocked Amount: "),Style::default()),
            Span::styled(format!("{}",app.ledger_ui.list.get_blocked()),Style::default().fg(ratatui::style::Color::LightRed)),
            ]).alignment(Alignment::Center),

    ];
    let block = Paragraph::new(text).block(Block::default().borders(Borders::ALL).title("Home"));
    f.render_widget(block, area);
}
 

/// Shared editor canvas — reused on Todo / Note / Journal / Calendar / Finance.
fn render_editor_canvas(f: &mut Frame, area: Rect, editor: &EditorState, page_label: &str) {
    let mode_str = match (editor.mode, editor.vim.submode) {
        (EditorMode::Normal, _) => "NORMAL (plain)".to_string(),
        (EditorMode::Vim, Vim_mode::Normal) => "VIM: NORMAL".to_string(),
        (EditorMode::Vim, Vim_mode::Insert) => "VIM: INSERT".to_string(),
    };
    let dirty_str = if editor.dirty { "[+]" } else { "" };
    let title = format!("{page_label} — {mode_str} {dirty_str}");
    let block = Block::default().borders(Borders::ALL).title(title);
 
    // TODO: this is where real page content goes, e.g.:
    // let todos = get_all_todos();
    let content = editor.buffer.to_string();
    let paragraph = Paragraph::new(content).block(block);
    f.render_widget(paragraph, area);
 
    let show_cursor = editor.mode == EditorMode::Normal
        || (editor.mode == EditorMode::Vim && editor.vim.submode == Vim_mode::Insert)
        || (editor.mode == EditorMode::Vim && editor.vim.submode == Vim_mode::Normal);
    if show_cursor {
        f.set_cursor_position((area.x + 1 + editor.cursor_x as u16, area.y + 1 + editor.cursor_y as u16));
    }
}


}
```

### `src/schema.txt`

- 2,042 bytes; 89 lines; SHA-256 `a6aa10ecf14e3e18265f238c748ad1f096fd72731bde78e55bea55ca64b6a7d5`.

```text
CREATE TABLE Journal_tasks(
    id CHAR(36) PRIMARY KEY,
    title TEXT NOT NULL,
    content LONGTEXT,
    mood VARCHAR(20),
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    member VARCHAR(255)
    topic VARCHAR(225)
);

CREATE TABLE tags(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL,
    color VARCHAR(6) NOT NULL
);

CREATE TABLE Journal_task_tags(
    task_id CHAR(36),
    tag_id INT,
    PRIMARY KEY(task_id,tag_id),
    FOREIGN KEY(task_id) REFERENCES Journal_tasks(id) ON DELETE CASCADE,
    FOREIGN KEY(tag_id) REFERENCES tags(id) ON DELETE CASCADE
);


CREATE TABLE Note_tasks(
    id CHAR(36) PRIMARY KEY,
    title TEXT NOT NULL,
    content LONGTEXT,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    pinned BOOLEAN,
    favorite BOOLEAN
    member VARCHAR(255)
    topic VARCHAR(225)
);

CREATE TABLE Note_task_tags(
    task_id CHAR(36),
    tag_id INT,
    PRIMARY KEY(task_id,tag_id),
    FOREIGN KEY(task_id) REFERENCES Note_tasks(id) ON DELETE CASCADE,
    FOREIGN KEY(tag_id) REFERENCES tags(id) ON DELETE CASCADE
);


CREATE TABLE Todo_tasks(
    id CHAR(36) PRIMARY KEY,
    title TEXT NOT NULL,
    description LONGTEXT,
    status BOOLEAN,
    priority VARCHAR(20),
    due_at DATETIME,
    created_at DATETIME NOT NULL,
    completed_at DATETIME,
    member VARCHAR(255)
    topic VARCHAR(225)
);

CREATE TABLE Todo_task_tags(
    task_id CHAR(36),
    tag_id INT,
    PRIMARY KEY(task_id,tag_id),
    FOREIGN KEY(task_id) REFERENCES Todo_tasks(id) ON DELETE CASCADE,
    FOREIGN KEY(tag_id) REFERENCES tags(id) ON DELETE CASCADE
);


CREATE TABLE Ledger(
    id CHAR(36) PRIMARY KEY,
    item TEXT NOT NULL,
    desc LONGTEXT,
    amt DECIMAL NOT NULL,
    txn_type TEXT NOT NULL,
    frequency TEXT NOT NULL,
    txn_time DATETIME NOT NULL,
);

CREATE TABLE Calendar(
    id CHAR(36) PRIMARY KEY,
    event TEXT NOT NULL,
    desc LONGTEXT,
    duration TEXT,
    frequency TEXT NOT NULL,
    date DATETIME NOT NULL,
    color TEXT,
);

```

### `src/tree.rs`

- 4,588 bytes; 217 lines; SHA-256 `3e1e4bbf648b19b39a12c85ae29ffa4e822d5250ee2eddc5587c8cefc10e664a`.

```rust
#[allow(non_snake_case,non_camel_case_types,dead_code)]

pub mod Tree{
use std::{
    cell::RefCell,
    collections::{HashMap,VecDeque},
    rc::{Rc, Weak},
};

type NodeRef = Rc<RefCell<Node>>;

#[derive(Debug)]
pub struct Node {
    pub name: String,
    pub parent: Option<Weak<RefCell<Node>>>,
    pub children: Vec<NodeRef>,
}

pub struct Tree {
    pub roots: Vec<NodeRef>,
    pub nodes: HashMap<String, NodeRef>,
}

pub struct Relation {
    parent: String,
    child: String,
}

impl Tree {
    pub fn build(edges: Vec<Relation>) -> Self {
        let mut nodes: HashMap<String, NodeRef> = HashMap::new();

        for edge in &edges {
            let parent = nodes
                .entry(edge.parent.clone())
                .or_insert_with(|| {
                    Rc::new(RefCell::new(Node {
                        name: edge.parent.clone(),
                        parent: None,
                        children: Vec::new(),
                    }))
                })
                .clone();

            let child = nodes
                .entry(edge.child.clone())
                .or_insert_with(|| {
                    Rc::new(RefCell::new(Node {
                        name: edge.child.clone(),
                        parent: None,
                        children: Vec::new(),
                    }))
                })
                .clone();

            child.borrow_mut().parent = Some(Rc::downgrade(&parent));

            parent.borrow_mut().children.push(child);
        }

        let roots = nodes
            .values()
            .filter(|n| n.borrow().parent.is_none())
            .cloned()
            .collect();

        Tree { roots, nodes }
    }

pub fn add_node(
    &mut self,
    parent: Option<&str>,
    child: &str,
) -> Result<(), String> {
    // Duplicate node?
    if self.nodes.contains_key(child) {
        return Err(format!("Node '{child}' already exists"));
    }

    // Create the new node
    let node = Rc::new(RefCell::new(Node {
        name: child.to_string(),
        parent: None,
        children: Vec::new(),
    }));

    match parent {
        Some(parent_name) => {
            let parent = self
                .nodes
                .get(parent_name)
                .ok_or_else(|| format!("Parent '{parent_name}' not found"))?
                .clone();

            node.borrow_mut().parent = Some(Rc::downgrade(&parent));

            parent.borrow_mut().children.push(node.clone());
        }

        None => {
            self.roots.push(node.clone());
        }
    }

    self.nodes.insert(child.to_string(), node);

    Ok(())
}

 pub fn bfs(&self) {

        let mut q = VecDeque::new();

        for root in &self.roots {
            q.push_back(root.clone());
        }

        while let Some(node) = q.pop_front() {

            println!("{}", node.borrow().name);

            for child in &node.borrow().children {
                q.push_back(child.clone());
            }
        }
    }


    pub fn dfs(&self) {

        for root in &self.roots {
            Self::dfs_node(root);
        }
    }

    fn dfs_node(node: &NodeRef) {

        println!("{}", node.borrow().name);

        for child in &node.borrow().children {
            Self::dfs_node(child);
        }
    }

    pub fn parent_of(
        &self,
        child: &str,
    ) -> Option<String> {

        let node = self.nodes.get(child)?;

        node.borrow()
            .parent
            .as_ref()?
            .upgrade()
            .map(|p| p.borrow().name.clone())
    }

    pub fn ancestors(
        &self,
        node: &str,
    ) -> Vec<String> {

        let mut result = Vec::new();

        let mut current = self.nodes.get(node).cloned();

        while let Some(node) = current {

            let parent = node.borrow().parent.clone();

            match parent {

                None => break,

                Some(p) => {

                    let p = p.upgrade().unwrap();

                    result.push(p.borrow().name.clone());

                    current = Some(p);
                }
            }
        }

        result
    }

    pub fn path_to_root(
        &self,
        node: &str,
    ) -> Vec<String> {

        let mut path = vec![node.to_string()];

        let mut current = self.nodes[node]
            .borrow()
            .parent
            .clone();

        while let Some(parent) = current {

            let p = parent.upgrade().unwrap();

            path.push(p.borrow().name.clone());

            current = p.borrow().parent.clone();
        }

        path
    }

}


}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 75,957 bytes; 3,044 lines; SHA-256 `a8b6e98b88e64137014912e92efd3545157509076e1057bfc4cb3b94b19b976a`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "Ratatoskr"
version = "0.1.0"
dependencies = [
 "anyhow",
 "chrono",
 "colored",
 "crossterm 0.29.0",
 "ctrlc",
 "mysql",
 "once_cell",
 "ratatui",
 "reqwest",
 "ropey",
 "rust_decimal",
 "serde",
 "serde_json",
 "signal-hook",
 "tokio",
 "unicode-segmentation",
 "uuid",
]

[[package]]
name = "adler2"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "320119579fcad9c21884f5c4861d16174d0e06250625266f50fe6898340abefa"

[[package]]
name = "ahash"
version = "0.7.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "891477e0c6a8957309ee5c45a6368af3ae14bb510732d2684ffa19af310920f9"
dependencies = [
 "getrandom 0.2.17",
 "once_cell",
 "version_check",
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
name = "allocator-api2"
version = "0.2.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "683d7910e743518b0e34f1186f92494becacb047c7b6bf616c96772180fef923"

[[package]]
name = "android_system_properties"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "819e7219dbd41043ac279b19830f2efc897156490d7fd6ea916720117ee66311"
dependencies = [
 "libc",
]

[[package]]
name = "anyhow"
version = "1.0.103"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2a4385e2e34eb35d6b3efe798b9eb88096925d87726c0798709bf56d9ed84af3"

[[package]]
name = "arrayvec"
version = "0.7.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f02882884d3e1bc524fb12c79f107f6ad0e1cfd498c536ffb494301740995dfe"

[[package]]
name = "atomic-waker"
version = "1.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1505bd5d3d116872e7271a6d4e16d81d0c8570876c8de68093a09ac269d8aac0"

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
name = "bitflags"
version = "2.13.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b4388bee8683e3d04af747c73422af53102d2bd24d9eadb6cbc100baef4b43f8"

[[package]]
name = "bitvec"
version = "1.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ddcec3d12c579d40898fe0a9a358a803c23e9c52ca3c425707f81c9436211837"
dependencies = [
 "funty",
 "radium",
 "tap",
 "wyz",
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
name = "block2"
version = "0.6.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cdeb9d870516001442e364c5220d3574d2da8dc765554b4a617230d33fa58ef5"
dependencies = [
 "objc2",
]

[[package]]
name = "borsh"
version = "1.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2f3f6da4992df95bbcd9af42a6c7dcb994498fc9048230405f3b36ff7cd3f145"
dependencies = [
 "borsh-derive",
 "bytes",
 "cfg_aliases",
]

[[package]]
name = "borsh-derive"
version = "1.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3ae8fb4fb5740e4b2c4884ff95f5f32f5e8479db1e8fd8eb49ddbe09eb09bb7c"
dependencies = [
 "once_cell",
 "proc-macro-crate",
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "btoi"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9dd6407f73a9b8b6162d8a2ef999fe6afd7cc15902ebf42c5cd296addf17e0ad"
dependencies = [
 "num-traits",
]

[[package]]
name = "bufstream"
version = "0.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "40e38929add23cdf8a366df9b0e088953150724bcbe5fc330b0d8eb3b328eec8"

[[package]]
name = "bumpalo"
version = "3.20.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72f5acc6cb2ba439de613abc23857ec3d78374d8ed5ac84e9d11336e87da8649"

[[package]]
name = "bytecheck"
version = "0.6.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "23cdc57ce23ac53c931e88a43d06d070a6fd142f2617be5855eb75efc9beb1c2"
dependencies = [
 "bytecheck_derive",
 "ptr_meta",
 "simdutf8",
]

[[package]]
name = "bytecheck_derive"
version = "0.6.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3db406d29fbcd95542e92559bed4d8ad92636d1ca8b3b72ede10b4bcc010e659"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 1.0.109",
]

[[package]]
name = "byteorder"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fd0f2584146f6f2ef48085050886acf353beff7305ebd1ae69500e27c67f64b"

[[package]]
name = "bytes"
version = "1.12.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ae3f5d315924270530207e2a68396c3cc547f6dca3fbdca317cfb1a51edb593"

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
version = "1.2.65"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e228eec9be7c17ccb640b59b36a5cd805ea2a564a4c5e162c2f659fea30d3b96"
dependencies = [
 "find-msvc-tools",
 "shlex",
]

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "cfg_aliases"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "613afe47fcd5fac7ccf1db93babcb082c5994d996f20b8b159f2ad1658eb5724"

[[package]]
name = "chrono"
version = "0.4.45"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1aa79e62e7697b8e29b513a68abacf485adcd1fe8284a4316c5ae868e6633327"
dependencies = [
 "iana-time-zone",
 "js-sys",
 "num-traits",
 "serde",
 "wasm-bindgen",
 "windows-link",
]

[[package]]
name = "colored"
version = "3.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "faf9468729b8cbcea668e36183cb69d317348c2e08e994829fb56ebfdfbaac34"
dependencies = [
 "windows-sys 0.61.2",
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
name = "core-foundation"
version = "0.9.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "91e195e091a93c46f7102ec7818a2aa394e1e1771c3ab4825963fa03e45afb8f"
dependencies = [
 "core-foundation-sys",
 "libc",
]

[[package]]
name = "core-foundation"
version = "0.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b2a6cd9ae233e7f62ba4e9353e81a88df7fc8a5987b8d445b4d90c879bd156f6"
dependencies = [
 "core-foundation-sys",
 "libc",
]

[[package]]
name = "core-foundation-sys"
version = "0.8.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "773648b94d0e5d620f64f280777445740e61fe701025087ec8b57f45c791888b"

[[package]]
name = "cpufeatures"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "59ed5838eebb26a2bb2e58f6d5b5316989ae9d08bab10e0e6d103e656d1b0280"
dependencies = [
 "libc",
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
name = "crossbeam-queue"
version = "0.3.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0f58bbc28f91df819d0aa2a2c00cd19754769c2fad90579b3592b1c9ba7a3115"
dependencies = [
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-utils"
version = "0.8.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d0a5c400df2834b80a4c3327b3aad3a4c4cd4de0629063962b03235697506a28"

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
name = "crypto-common"
version = "0.1.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "78c8292055d1c1df0cce5d180393dc8cce0abec0a7102adb6c7b1eef6016d60a"
dependencies = [
 "generic-array",
 "typenum",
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
version = "0.23.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "25ae13da2f202d56bd7f91c25fba009e7717a1e4a1cc98a76d844b65ae912e9d"
dependencies = [
 "darling_core",
 "darling_macro",
]

[[package]]
name = "darling_core"
version = "0.23.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9865a50f7c335f53564bb694ef660825eb8610e0a53d3e11bf1b0d3df31e03b0"
dependencies = [
 "ident_case",
 "proc-macro2",
 "quote",
 "strsim",
 "syn 2.0.118",
]

[[package]]
name = "darling_macro"
version = "0.23.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac3984ec7bd6cfa798e62b4a642426a5be0e68f9401cfc2a01e3fa9ea2fcdb8d"
dependencies = [
 "darling_core",
 "quote",
 "syn 2.0.118",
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
 "syn 2.0.118",
]

[[package]]
name = "derive_utils"
version = "0.15.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "362f47930db19fe7735f527e6595e4900316b893ebf6d48ad3d31be928d57dd6"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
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
 "bitflags",
 "block2",
 "libc",
 "objc2",
]

[[package]]
name = "displaydoc"
version = "0.2.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ac70aa55017e108007fbaf5aa0f54b021c98f92ff8af59d42eda9da96e3dd4f"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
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
version = "1.16.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "91622ff5e7162018101f2fea40d6ebf4a78bbe5a49736a2020649edf9693679e"

[[package]]
name = "encoding_rs"
version = "0.8.35"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "75030f3c4f45dafd7586dd6780965a8c7e8e285a5ecb86713e63a79c5b2766f3"
dependencies = [
 "cfg-if",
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
name = "fastrand"
version = "2.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9f1f227452a390804cdb637b74a86990f2a7d7ba4b7d5693aac9b4dd6defd8d6"

[[package]]
name = "find-msvc-tools"
version = "0.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5baebc0774151f905a1a2cc41989300b1e6fbb29aff0ceffa1064fdd3088d582"

[[package]]
name = "flate2"
version = "1.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "843fba2746e448b37e26a819579957415c8cef339bf08564fe8b7ddbd959573c"
dependencies = [
 "crc32fast",
 "libz-sys",
 "miniz_oxide",
]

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
name = "foreign-types"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f6f339eb8adc052cd2ca78910fda869aefa38d22d5cb648e6485e4d3fc06f3b1"
dependencies = [
 "foreign-types-shared",
]

[[package]]
name = "foreign-types-shared"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "00b0228411908ca8685dba7fc2cdd70ec9990a6e753e89b6ac91a84c40fbaf4b"

[[package]]
name = "form_urlencoded"
version = "1.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cb4cb245038516f5f85277875cdaa4f7d2c9a0fa0468de06ed190163b1581fcf"
dependencies = [
 "percent-encoding",
]

[[package]]
name = "funty"
version = "2.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6d5a32815ae3f33302d95fdcb2ce17862f8c65363dcfd29360480ba1001fc9c"

[[package]]
name = "futures-channel"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "07bbe89c50d7a535e539b8c17bc0b49bdb77747034daa8087407d655f3f7cc1d"
dependencies = [
 "futures-core",
]

[[package]]
name = "futures-core"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7e3450815272ef58cec6d564423f6e755e25379b217b0bc688e295ba24df6b1d"

[[package]]
name = "futures-sink"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c39754e157331b013978ec91992bde1ac089843443c49cbc7f46150b0fad0893"

[[package]]
name = "futures-task"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "037711b3d59c33004d3856fbdc83b99d4ff37a24768fa1be9ce3538a1cde4393"

[[package]]
name = "futures-util"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "389ca41296e6190b48053de0321d02a77f32f8a5d2461dd38762c0593805c6d6"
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
name = "getrandom"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ff2abc00be7fca6ebc474524697ae276ad847ad0a6b3faa4bcb027e9a4614ad0"
dependencies = [
 "cfg-if",
 "js-sys",
 "libc",
 "wasi",
 "wasm-bindgen",
]

[[package]]
name = "getrandom"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "899def5c37c4fd7b2664648c28120ecec138e4d395b459e5ca34f9cce2dd77fd"
dependencies = [
 "cfg-if",
 "js-sys",
 "libc",
 "r-efi 5.3.0",
 "wasip2",
 "wasm-bindgen",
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
name = "h2"
version = "0.4.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6cb093c84e8bd9b188d4c4a8cb6579fc016968d14c99882163cd3ff402a4f155"
dependencies = [
 "atomic-waker",
 "bytes",
 "fnv",
 "futures-core",
 "futures-sink",
 "http",
 "indexmap",
 "slab",
 "tokio",
 "tokio-util",
 "tracing",
]

[[package]]
name = "hashbrown"
version = "0.12.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8a9ee70c43aaf417c914396645a0fa852624801b24ebb7ae78fe8272889ac888"
dependencies = [
 "ahash",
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
name = "http"
version = "1.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6970f50e31d6fc17d3fa27329444bfa74e196cf62e95052a3f6fee181dba6425"
dependencies = [
 "bytes",
 "itoa",
]

[[package]]
name = "http-body"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1efedce1fb8e6913f23e0c92de8e62cd5b772a67e7b3946df930a62566c93184"
dependencies = [
 "bytes",
 "http",
]

[[package]]
name = "http-body-util"
version = "0.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b021d93e26becf5dc7e1b75b1bed1fd93124b374ceb73f43d4d4eafec896a64a"
dependencies = [
 "bytes",
 "futures-core",
 "http",
 "http-body",
 "pin-project-lite",
]

[[package]]
name = "httparse"
version = "1.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6dbf3de79e51f3d586ab4cb9d5c3e2c14aa28ed23d180cf89b4df0454a69cc87"

[[package]]
name = "hyper"
version = "1.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "55281c53a1894c864990125767da440a4e630446785086f52523b20033b74498"
dependencies = [
 "atomic-waker",
 "bytes",
 "futures-channel",
 "futures-core",
 "h2",
 "http",
 "http-body",
 "httparse",
 "itoa",
 "pin-project-lite",
 "smallvec",
 "tokio",
 "want",
]

[[package]]
name = "hyper-rustls"
version = "0.27.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "33ca68d021ef39cf6463ab54c1d0f5daf03377b70561305bb89a8f83aab66e0f"
dependencies = [
 "http",
 "hyper",
 "hyper-util",
 "rustls",
 "tokio",
 "tokio-rustls",
 "tower-service",
 "webpki-roots",
]

[[package]]
name = "hyper-tls"
version = "0.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "70206fc6890eaca9fde8a0bf71caa2ddfc9fe045ac9e5c70df101a7dbde866e0"
dependencies = [
 "bytes",
 "http-body-util",
 "hyper",
 "hyper-util",
 "native-tls",
 "tokio",
 "tokio-native-tls",
 "tower-service",
]

[[package]]
name = "hyper-util"
version = "0.1.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "96547c2556ec9d12fb1578c4eaf448b04993e7fb79cbaad930a656880a6bdfa0"
dependencies = [
 "base64",
 "bytes",
 "futures-channel",
 "futures-util",
 "http",
 "http-body",
 "hyper",
 "ipnet",
 "libc",
 "percent-encoding",
 "pin-project-lite",
 "socket2 0.6.4",
 "system-configuration",
 "tokio",
 "tower-service",
 "tracing",
 "windows-registry",
]

[[package]]
name = "iana-time-zone"
version = "0.1.65"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e31bc9ad994ba00e440a8aa5c9ef0ec67d5cb5e5cb0cc7f8b744a35b389cc470"
dependencies = [
 "android_system_properties",
 "core-foundation-sys",
 "iana-time-zone-haiku",
 "js-sys",
 "log",
 "wasm-bindgen",
 "windows-core",
]

[[package]]
name = "iana-time-zone-haiku"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f31827a206f56af32e590ba56d5d2d085f558508192593743f16b2306495269f"
dependencies = [
 "cc",
]

[[package]]
name = "icu_collections"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2984d1cd16c883d7935b9e07e44071dca8d917fd52ecc02c04d5fa0b5a3f191c"
dependencies = [
 "displaydoc",
 "potential_utf",
 "utf8_iter",
 "yoke",
 "zerofrom",
 "zerovec",
]

[[package]]
name = "icu_locale_core"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92219b62b3e2b4d88ac5119f8904c10f8f61bf7e95b640d25ba3075e6cac2c29"
dependencies = [
 "displaydoc",
 "litemap",
 "tinystr",
 "writeable",
 "zerovec",
]

[[package]]
name = "icu_normalizer"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c56e5ee99d6e3d33bd91c5d85458b6005a22140021cc324cea84dd0e72cff3b4"
dependencies = [
 "icu_collections",
 "icu_normalizer_data",
 "icu_properties",
 "icu_provider",
 "smallvec",
 "zerovec",
]

[[package]]
name = "icu_normalizer_data"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "da3be0ae77ea334f4da67c12f149704f19f81d1adf7c51cf482943e84a2bad38"

[[package]]
name = "icu_properties"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bee3b67d0ea5c2cca5003417989af8996f8604e34fb9ddf96208a033901e70de"
dependencies = [
 "icu_collections",
 "icu_locale_core",
 "icu_properties_data",
 "icu_provider",
 "zerotrie",
 "zerovec",
]

[[package]]
name = "icu_properties_data"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e2bbb201e0c04f7b4b3e14382af113e17ba4f63e2c9d2ee626b720cbce54a14"

[[package]]
name = "icu_provider"
version = "2.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "139c4cf31c8b5f33d7e199446eff9c1e02decfc2f0eec2c8d71f65befa45b421"
dependencies = [
 "displaydoc",
 "icu_locale_core",
 "writeable",
 "yoke",
 "zerofrom",
 "zerotrie",
 "zerovec",
]

[[package]]
name = "ident_case"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9e0384b61958566e926dc50660321d12159025e767c18e043daf26b70104c39"

[[package]]
name = "idna"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3b0875f23caa03898994f6ddc501886a45c7d3d62d04d2d90788d47be1b1e4de"
dependencies = [
 "idna_adapter",
 "smallvec",
 "utf8_iter",
]

[[package]]
name = "idna_adapter"
version = "1.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cb68373c0d6620ef8105e855e7745e18b0d00d3bdb07fb532e434244cdb9a714"
dependencies = [
 "icu_normalizer",
 "icu_properties",
]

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
version = "0.3.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5eb2d60ef19920a3a9193c3e371f726ec1dafc045dac788d0fb3704272458971"
dependencies = [
 "darling",
 "indoc",
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "io-enum"
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7de9008599afe8527a8c9d70423437363b321649161e98473f433de802d76107"
dependencies = [
 "derive_utils",
]

[[package]]
name = "ipnet"
version = "2.12.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d98f6fed1fde3f8c21bc40a1abb88dd75e67924f9cffc3ef95607bad8017f8e2"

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
version = "0.3.103"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "53b44bfcdb3f8d5837a46dae1ca9660a837176eee74a28b229bc626816589102"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

[[package]]
name = "libc"
version = "0.2.186"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "68ab91017fe16c622486840e4c83c9a37afeff978bd239b5293d61ece587de66"

[[package]]
name = "libz-sys"
version = "1.1.29"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "85bc9657773828b90eeb625adff10eeac83cc21bbfd8e23a03eaa8a33c9e28d9"
dependencies = [
 "cc",
 "pkg-config",
 "vcpkg",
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
name = "litemap"
version = "0.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92daf443525c4cce67b150400bc2316076100ce0b3686209eb8cf3c31612e6f0"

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
name = "lru"
version = "0.12.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "234cf4f4a04dc1f57e24b96cc0cd600cf2af460d4161ac5ecdd0af8e1f3b2a38"
dependencies = [
 "hashbrown 0.15.5",
]

[[package]]
name = "lru-slab"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "112b39cec0b298b6c1999fee3e31427f74f676e4cb9879ed1a121b43661a4154"

[[package]]
name = "manyhow"
version = "0.11.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b33efb3ca6d3b07393750d4030418d594ab1139cee518f0dc88db70fec873587"
dependencies = [
 "manyhow-macros",
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "manyhow-macros"
version = "0.11.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "46fce34d199b78b6e6073abf984c9cf5fd3e9330145a93ee0738a7443e371495"
dependencies = [
 "proc-macro-utils",
 "proc-macro2",
 "quote",
]

[[package]]
name = "memchr"
version = "2.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "88904434abc2901f197fe8cc55f0445e7ded921dba5911dad2e2b39b48e663c4"

[[package]]
name = "mime"
version = "0.3.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6877bb514081ee2a7ff5ef9de3281f14a4dd4bceac4c09388074a6b5df8a139a"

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
version = "1.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "02bd0af71c67b473010cbbc60715ee815645a4dc942899111f494b4b737d6fda"
dependencies = [
 "libc",
 "log",
 "wasi",
 "windows-sys 0.61.2",
]

[[package]]
name = "mysql"
version = "26.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ce2510a735f601bab18202b07ea0a197bd1d130d3a5ce2edf4577d225f0c3ee4"
dependencies = [
 "bufstream",
 "bytes",
 "crossbeam-queue",
 "crossbeam-utils",
 "flate2",
 "io-enum",
 "libc",
 "lru",
 "mysql_common",
 "named_pipe",
 "pem",
 "percent-encoding",
 "socket2 0.5.10",
 "twox-hash",
 "url",
]

[[package]]
name = "mysql-common-derive"
version = "0.32.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a4db8a44120571277accfaa3f3d91e7d3989d601d817c2fc01a9391b86135666"
dependencies = [
 "darling",
 "heck",
 "manyhow",
 "num-bigint",
 "proc-macro-crate",
 "proc-macro2",
 "quote",
 "syn 2.0.118",
 "termcolor",
 "thiserror",
]

[[package]]
name = "mysql_common"
version = "0.35.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fbb9f371618ce723f095c61fbcdc36e8936956d2b62832f9c7648689b338e052"
dependencies = [
 "base64",
 "bitflags",
 "btoi",
 "byteorder",
 "bytes",
 "chrono",
 "crc32fast",
 "flate2",
 "getrandom 0.3.4",
 "mysql-common-derive",
 "num-bigint",
 "num-traits",
 "regex",
 "saturating",
 "serde",
 "serde_json",
 "sha1",
 "sha2",
 "thiserror",
 "uuid",
]

[[package]]
name = "named_pipe"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ad9c443cce91fc3e12f017290db75dde490d685cdaaf508d7159d7cf41f0eb2b"
dependencies = [
 "winapi",
]

[[package]]
name = "native-tls"
version = "0.2.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "465500e14ea162429d264d44189adc38b199b62b1c21eea9f69e4b73cb03bbf2"
dependencies = [
 "libc",
 "log",
 "openssl",
 "openssl-probe",
 "openssl-sys",
 "schannel",
 "security-framework",
 "security-framework-sys",
 "tempfile",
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
name = "num-bigint"
version = "0.4.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a5e44f723f1133c9deac646763579fdb3ac745e418f2a7af9cd0c431da1f20b9"
dependencies = [
 "num-integer",
 "num-traits",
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
name = "num-traits"
version = "0.2.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "071dfc062690e90b734c0b2273ce72ad0ffa95f0c74596bc250dcfd960262841"
dependencies = [
 "autocfg",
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
name = "objc2-encode"
version = "4.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ef25abbcd74fb2609453eb695bd2f860d389e457f67dc17cafc8b8cbc89d0c33"

[[package]]
name = "once_cell"
version = "1.21.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9f7c3e4beb33f85d45ae3e3a1792185706c8e16d043238c593331cc7cd313b50"

[[package]]
name = "openssl"
version = "0.10.81"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "77823a27f0babb03091cb9ed9ef80af3b39dbc82f97e8fa530374b7dafd87a45"
dependencies = [
 "bitflags",
 "cfg-if",
 "foreign-types",
 "libc",
 "openssl-macros",
 "openssl-sys",
]

[[package]]
name = "openssl-macros"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a948666b637a0f465e8564c73e89d4dde00d72d4d473cc972f390fc3dcee7d9c"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "openssl-probe"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7c87def4c32ab89d880effc9e097653c8da5d6ef28e6b539d313baaacfbafcbe"

[[package]]
name = "openssl-sys"
version = "0.9.117"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b47e7e6bb2c38cd930d25a23b40fa52e068c10e85f3e03a7f5ba5aaca5713695"
dependencies = [
 "cc",
 "libc",
 "pkg-config",
 "vcpkg",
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
name = "pem"
version = "3.0.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1d30c53c26bc5b31a98cd02d20f25a7c8567146caf63ed593a9d87b2775291be"
dependencies = [
 "base64",
 "serde_core",
]

[[package]]
name = "percent-encoding"
version = "2.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b4f627cb1b25917193a259e49bdad08f671f8d9708acfd5fe0a8c1455d87220"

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
name = "potential_utf"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0103b1cef7ec0cf76490e969665504990193874ea05c85ff9bab8b911d0a0564"
dependencies = [
 "zerovec",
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
name = "proc-macro-crate"
version = "3.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e67ba7e9b2b56446f1d419b1d807906278ffa1a658a8a5d8a39dcb1f5a78614f"
dependencies = [
 "toml_edit",
]

[[package]]
name = "proc-macro-utils"
version = "0.10.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "eeaf08a13de400bc215877b5bdc088f241b12eb42f0a548d3390dc1c56bb7071"
dependencies = [
 "proc-macro2",
 "quote",
 "smallvec",
]

[[package]]
name = "proc-macro2"
version = "1.0.106"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8fd00f0bb2e90d81d1044c2b32617f68fcb9fa3bb7640c23e9c748e53fb30934"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "ptr_meta"
version = "0.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0738ccf7ea06b608c10564b31debd4f5bc5e197fc8bfe088f68ae5ce81e7a4f1"
dependencies = [
 "ptr_meta_derive",
]

[[package]]
name = "ptr_meta_derive"
version = "0.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "16b845dbfca988fa33db069c0e230574d15a3088f147a87b64c7589eb662c9ac"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 1.0.109",
]

[[package]]
name = "quinn"
version = "0.11.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c1a41e437b6bbd489372cd4971de128e85c855f56c57f283d20ff016cf7c0a8"
dependencies = [
 "bytes",
 "cfg_aliases",
 "pin-project-lite",
 "quinn-proto",
 "quinn-udp",
 "rustc-hash",
 "rustls",
 "socket2 0.6.4",
 "thiserror",
 "tokio",
 "tracing",
 "web-time",
]

[[package]]
name = "quinn-proto"
version = "0.11.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4fcb935c5bec503c2f0e306bdd3e58bb9029dcb14fa8d9ac76e3a5256ac0763e"
dependencies = [
 "bytes",
 "getrandom 0.3.4",
 "lru-slab",
 "rand 0.9.4",
 "ring",
 "rustc-hash",
 "rustls",
 "rustls-pki-types",
 "slab",
 "thiserror",
 "tinyvec",
 "tracing",
 "web-time",
]

[[package]]
name = "quinn-udp"
version = "0.5.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "addec6a0dcad8a8d96a771f815f0eaf55f9d1805756410b39f5fa81332574cbd"
dependencies = [
 "cfg_aliases",
 "libc",
 "once_cell",
 "socket2 0.6.4",
 "tracing",
 "windows-sys 0.59.0",
]

[[package]]
name = "quote"
version = "1.0.46"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dfbc457d0c7a0759a614551b11a6409e5951f6c7537be1f1b7682b9ae9230368"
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
name = "radium"
version = "0.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc33ff2d4973d518d823d61aa239014831e521c75da58e3df4840d3f47749d09"

[[package]]
name = "rand"
version = "0.8.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5ca0ecfa931c29007047d1bc58e623ab12e5590e8c7cc53200d5202b69266d8a"
dependencies = [
 "libc",
 "rand_chacha 0.3.1",
 "rand_core 0.6.4",
]

[[package]]
name = "rand"
version = "0.9.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "44c5af06bb1b7d3216d91932aed5265164bf384dc89cd6ba05cf59a35f5f76ea"
dependencies = [
 "rand_chacha 0.9.0",
 "rand_core 0.9.5",
]

[[package]]
name = "rand_chacha"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6c10a63a0fa32252be49d21e7709d4d4baf8d231c2dbce1eaa8141b9b127d88"
dependencies = [
 "ppv-lite86",
 "rand_core 0.6.4",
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
dependencies = [
 "getrandom 0.2.17",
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
version = "1.12.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f1292b7759ae1cb9ec195452d1390a074f0cd8541ab7a5a8c31cd6db45d4a6ba"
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
version = "0.8.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d6f6ff9a378485b298a5286656da665ba74413d36db0979633275d2e708145d4"

[[package]]
name = "rend"
version = "0.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "71fe3824f5629716b1589be05dacd749f6aa084c87e00e016714a8cdfccc997c"
dependencies = [
 "bytecheck",
]

[[package]]
name = "reqwest"
version = "0.12.28"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "eddd3ca559203180a307f12d114c268abf583f59b03cb906fd0b3ff8646c1147"
dependencies = [
 "base64",
 "bytes",
 "encoding_rs",
 "futures-core",
 "h2",
 "http",
 "http-body",
 "http-body-util",
 "hyper",
 "hyper-rustls",
 "hyper-tls",
 "hyper-util",
 "js-sys",
 "log",
 "mime",
 "native-tls",
 "percent-encoding",
 "pin-project-lite",
 "quinn",
 "rustls",
 "rustls-pki-types",
 "serde",
 "serde_json",
 "serde_urlencoded",
 "sync_wrapper",
 "tokio",
 "tokio-native-tls",
 "tokio-rustls",
 "tower",
 "tower-http",
 "tower-service",
 "url",
 "wasm-bindgen",
 "wasm-bindgen-futures",
 "web-sys",
 "webpki-roots",
]

[[package]]
name = "ring"
version = "0.17.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a4689e6c2294d81e88dc6261c768b63bc4fcdb852be6d1352498b114f61383b7"
dependencies = [
 "cc",
 "cfg-if",
 "getrandom 0.2.17",
 "libc",
 "untrusted",
 "windows-sys 0.52.0",
]

[[package]]
name = "rkyv"
version = "0.7.46"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2297bf9c81a3f0dc96bc9521370b88f054168c29826a75e89c55ff196e7ed6a1"
dependencies = [
 "bitvec",
 "bytecheck",
 "bytes",
 "hashbrown 0.12.3",
 "ptr_meta",
 "rend",
 "rkyv_derive",
 "seahash",
 "tinyvec",
 "uuid",
]

[[package]]
name = "rkyv_derive"
version = "0.7.46"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "84d7b42d4b8d06048d3ac8db0eb31bcb942cbeb709f0b5f2b2ebde398d3038f5"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 1.0.109",
]

[[package]]
name = "ropey"
version = "1.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "93411e420bcd1a75ddd1dc3caf18c23155eda2c090631a85af21ba19e97093b5"
dependencies = [
 "smallvec",
 "str_indices",
]

[[package]]
name = "rust_decimal"
version = "1.42.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "be2a24f50780bc85f09cc6ac299bdf1424302742d77221106859c9d8b102126a"
dependencies = [
 "arrayvec",
 "borsh",
 "bytes",
 "num-traits",
 "rand 0.8.6",
 "rkyv",
 "serde",
 "serde_json",
 "wasm-bindgen",
]

[[package]]
name = "rustc-hash"
version = "2.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "94300abf3f1ae2e2b8ffb7b58043de3d399c73fa6f4b73826402a5c457614dbe"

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
name = "rustls"
version = "0.23.41"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6b92b125634d9b795e7beca796cc790df15a7fb38323bf3196fda83292d06b1f"
dependencies = [
 "once_cell",
 "ring",
 "rustls-pki-types",
 "rustls-webpki",
 "subtle",
 "zeroize",
]

[[package]]
name = "rustls-pki-types"
version = "1.15.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "764899a24af3980067ee14bc143654f297b22eaebfe3c7b6b211920a5a59b046"
dependencies = [
 "web-time",
 "zeroize",
]

[[package]]
name = "rustls-webpki"
version = "0.103.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "61c429a8649f110dddef65e2a5ad240f747e85f7758a6bccc7e5777bd33f756e"
dependencies = [
 "ring",
 "rustls-pki-types",
 "untrusted",
]

[[package]]
name = "rustversion"
version = "1.0.22"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b39cdef0fa800fc44525c84ccb54a029961a8215f9619753635a9c0d2538d46d"

[[package]]
name = "ryu"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9774ba4a74de5f7b1c1451ed6cd5285a32eddb5cccb8cc655a4e50009e06477f"

[[package]]
name = "saturating"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ece8e78b2f38ec51c51f5d475df0a7187ba5111b2a28bdc761ee05b075d40a71"

[[package]]
name = "schannel"
version = "0.1.29"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "91c1b7e4904c873ef0710c1f407dde2e6287de2bebc1bbbf7d430bb7cbffd939"
dependencies = [
 "windows-sys 0.61.2",
]

[[package]]
name = "scopeguard"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "94143f37725109f92c262ed2cf5e59bce7498c01bcc1502d7b9afe439a4e9f49"

[[package]]
name = "seahash"
version = "4.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1c107b6f4780854c8b126e228ea8869f4d7b71260f962fefb57b996b8959ba6b"

[[package]]
name = "security-framework"
version = "3.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b7f4bc775c73d9a02cde8bf7b2ec4c9d12743edf609006c7facc23998404cd1d"
dependencies = [
 "bitflags",
 "core-foundation 0.10.1",
 "core-foundation-sys",
 "libc",
 "security-framework-sys",
]

[[package]]
name = "security-framework-sys"
version = "2.17.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6ce2691df843ecc5d231c0b14ece2acc3efb62c0a398c7e1d875f3983ce020e3"
dependencies = [
 "core-foundation-sys",
 "libc",
]

[[package]]
name = "semver"
version = "1.0.28"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8a7852d02fc848982e0c167ef163aaff9cd91dc640ba85e263cb1ce46fae51cd"

[[package]]
name = "serde"
version = "1.0.228"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9a8e94ea7f378bd32cbbd37198a4a91436180c5bb472411e48b5ec2e2124ae9e"
dependencies = [
 "serde_core",
 "serde_derive",
]

[[package]]
name = "serde_core"
version = "1.0.228"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "41d385c7d4ca58e59fc732af25c3983b67ac852c1a25000afe1175de458b67ad"
dependencies = [
 "serde_derive",
]

[[package]]
name = "serde_derive"
version = "1.0.228"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d540f220d3187173da220f885ab66608367b6574e925011a9353e4badda91d79"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "serde_json"
version = "1.0.150"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e8014e44b4736ed0538adeecded0fce2a272f22dc9578a7eb6b2d9993c74cfb9"
dependencies = [
 "itoa",
 "memchr",
 "serde",
 "serde_core",
 "zmij",
]

[[package]]
name = "serde_urlencoded"
version = "0.7.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d3491c14715ca2294c4d6a88f15e84739788c1d030eed8c110436aafdaa2f3fd"
dependencies = [
 "form_urlencoded",
 "itoa",
 "ryu",
 "serde",
]

[[package]]
name = "sha1"
version = "0.10.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e3bf829a2d51ab4a5ddf1352d8470c140cadc8301b2ae1789db023f01cedd6ba"
dependencies = [
 "cfg-if",
 "cpufeatures",
 "digest",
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
version = "0.3.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "703d5c7ef118737c72f1af64ad2f6f8c5e1921f818cdcb97b8fe6fc69bf66214"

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
version = "1.15.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ed6a63f02c8539c91a8685a86f4099661ba3da017932f6ebbea6de3f0fa7c90"

[[package]]
name = "socket2"
version = "0.5.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e22376abed350d73dd1cd119b57ffccad95b4e585a7cda43e286245ce23c0678"
dependencies = [
 "libc",
 "windows-sys 0.52.0",
]

[[package]]
name = "socket2"
version = "0.6.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "52d1cfed4120b4d927bf7c0f86d2087a4a7d6027c906d9f9d525a80573b9be51"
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
name = "str_indices"
version = "0.4.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d08889ec5408683408db66ad89e0e1f93dff55c73a4ccc71c427d5b277ee47e6"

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
 "syn 2.0.118",
]

[[package]]
name = "subtle"
version = "2.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "13c2bddecc57b384dee18652358fb23172facb8a2c51ccc10d74c157bdea3292"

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
version = "2.0.118"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1b9ae57f904213ebb649ce6895b8a66c66f0203b9319718f69a5612a065b1422"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "sync_wrapper"
version = "1.0.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0bf256ce5efdfa370213c1dabab5935a12e49f2c58d15e9eac2870d3b4f27263"
dependencies = [
 "futures-core",
]

[[package]]
name = "synstructure"
version = "0.13.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "728a70f3dbaf5bab7f0c4b1ac8d7ae5ea60a4b5549c8a5914361c99147a709d2"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "system-configuration"
version = "0.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a13f3d0daba03132c0aa9767f98351b3488edc2c100cda2d2ec2b04f3d8d3c8b"
dependencies = [
 "bitflags",
 "core-foundation 0.9.4",
 "system-configuration-sys",
]

[[package]]
name = "system-configuration-sys"
version = "0.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8e1d1b10ced5ca923a1fcb8d03e96b8d3268065d724548c0211415ff6ac6bac4"
dependencies = [
 "core-foundation-sys",
 "libc",
]

[[package]]
name = "tap"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "55937e1799185b12863d447f42597ed69d9928686b8d88a1df17376a097d8369"

[[package]]
name = "tempfile"
version = "3.27.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32497e9a4c7b38532efcdebeef879707aa9f794296a4f0244f6f69e9bc8574bd"
dependencies = [
 "fastrand",
 "getrandom 0.4.3",
 "once_cell",
 "rustix 1.1.4",
 "windows-sys 0.61.2",
]

[[package]]
name = "termcolor"
version = "1.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "06794f8f6c5c898b3275aebefa6b8a1cb24cd2c6c79397ab15774837a0bc5755"
dependencies = [
 "winapi-util",
]

[[package]]
name = "thiserror"
version = "2.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4288b5bcbc7920c07a1149a35cf9590a2aa808e0bc1eafaade0b80947865fbc4"
dependencies = [
 "thiserror-impl",
]

[[package]]
name = "thiserror-impl"
version = "2.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ebc4ee7f67670e9b64d05fa4253e753e016c6c95ff35b89b7941d6b856dec1d5"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "tinystr"
version = "0.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c8323304221c2a851516f22236c5722a72eaa19749016521d6dff0824447d96d"
dependencies = [
 "displaydoc",
 "zerovec",
]

[[package]]
name = "tinyvec"
version = "1.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3e61e67053d25a4e82c844e8424039d9745781b3fc4f32b8d55ed50f5f667ef3"
dependencies = [
 "tinyvec_macros",
]

[[package]]
name = "tinyvec_macros"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1f3ccbac311fea05f86f61904b462b55fb3df8837a366dfc601a0161d0532f20"

[[package]]
name = "tokio"
version = "1.52.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8fc7f01b389ac15039e4dc9531aa973a135d7a4135281b12d7c1bc79fd57fffe"
dependencies = [
 "bytes",
 "libc",
 "mio",
 "parking_lot",
 "pin-project-lite",
 "signal-hook-registry",
 "socket2 0.6.4",
 "tokio-macros",
 "windows-sys 0.61.2",
]

[[package]]
name = "tokio-macros"
version = "2.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "385a6cb71ab9ab790c5fe8d67f1645e6c450a7ce006a33de03daa956cf70a496"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "tokio-native-tls"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bbae76ab933c85776efabc971569dd6119c580d8f5d448769dec1764bf796ef2"
dependencies = [
 "native-tls",
 "tokio",
]

[[package]]
name = "tokio-rustls"
version = "0.26.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1729aa945f29d91ba541258c8df89027d5792d85a8841fb65e8bf0f4ede4ef61"
dependencies = [
 "rustls",
 "tokio",
]

[[package]]
name = "tokio-util"
version = "0.7.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9ae9cec805b01e8fc3fd2fe289f89149a9b66dd16786abd8b19cfa7b48cb0098"
dependencies = [
 "bytes",
 "futures-core",
 "futures-sink",
 "pin-project-lite",
 "tokio",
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
version = "0.25.12+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d2153edc6955a6c354fad8f5efd38b6a8769bdccf9fe50f8e1329f81b0baa5d7"
dependencies = [
 "indexmap",
 "toml_datetime",
 "toml_parser",
 "winnow",
]

[[package]]
name = "toml_parser"
version = "1.1.2+spec-1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a2abe9b86193656635d2411dc43050282ca48aa31c2451210f4202550afb7526"
dependencies = [
 "winnow",
]

[[package]]
name = "tower"
version = "0.5.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ebe5ef63511595f1344e2d5cfa636d973292adc0eec1f0ad45fae9f0851ab1d4"
dependencies = [
 "futures-core",
 "futures-util",
 "pin-project-lite",
 "sync_wrapper",
 "tokio",
 "tower-layer",
 "tower-service",
]

[[package]]
name = "tower-http"
version = "0.6.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4cfcf7e2740e6fc6d4d688b4ef00650406bb94adf4731e43c096c3a19fe40840"
dependencies = [
 "bitflags",
 "bytes",
 "futures-util",
 "http",
 "http-body",
 "pin-project-lite",
 "tower",
 "tower-layer",
 "tower-service",
 "url",
]

[[package]]
name = "tower-layer"
version = "0.3.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "121c2a6cda46980bb0fcd1647ffaf6cd3fc79a013de288782836f6df9c48780e"

[[package]]
name = "tower-service"
version = "0.3.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8df9b6e13f2d32c91b9bd719c00d1958837bc7dec474d94952798cc8e69eeec3"

[[package]]
name = "tracing"
version = "0.1.44"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "63e71662fa4b2a2c3a26f570f037eb95bb1f85397f3cd8076caed2f026a6d100"
dependencies = [
 "pin-project-lite",
 "tracing-core",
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
name = "try-lock"
version = "0.2.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e421abadd41a4225275504ea4d6566923418b7f05506fbc9c0fe86ba7396114b"

[[package]]
name = "twox-hash"
version = "2.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9ea3136b675547379c4bd395ca6b938e5ad3c3d20fad76e7fe85f9e0d011419c"

[[package]]
name = "typenum"
version = "1.20.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6f5e870be6c3b371b77fe0ee0bafb859fa4964b4404c27de1d380043c4dda20"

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
name = "untrusted"
version = "0.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8ecb6da28b8a351d773b68d5825ac39017e680750f980f3a1a85cd8dd28a47c1"

[[package]]
name = "url"
version = "2.5.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ff67a8a4397373c3ef660812acab3268222035010ab8680ec4215f38ba3d0eed"
dependencies = [
 "form_urlencoded",
 "idna",
 "percent-encoding",
 "serde",
]

[[package]]
name = "utf8_iter"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6c140620e7ffbb22c2dee59cafe6084a59b5ffc27a8859a5f0d494b5d52b6be"

[[package]]
name = "uuid"
version = "1.23.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bf80a72845275afea99e7f2b434723d3bc7e38470fcd1c7ed39a599c73319a53"
dependencies = [
 "getrandom 0.4.3",
 "js-sys",
 "serde_core",
 "wasm-bindgen",
]

[[package]]
name = "vcpkg"
version = "0.2.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "accd4ea62f7bb7a82fe23066fb0957d48ef677f6eeb8215f372f52e48bb32426"

[[package]]
name = "version_check"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0b928f33d975fc6ad9f86c8f283853ad26bdd5b10b7f1542aa2fa15e2289105a"

[[package]]
name = "want"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bfa7760aed19e106de2c7c0b581b509f2f25d3dacaf737cb82ac61bc6d760b0e"
dependencies = [
 "try-lock",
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
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4b067c0c11094aef6b7a801c1e34a26affafdf3d051dba08456b868789aaf9a4"
dependencies = [
 "cfg-if",
 "once_cell",
 "rustversion",
 "serde",
 "wasm-bindgen-macro",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-futures"
version = "0.4.76"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c62df1340f32221cb9c54d6a27b030e3dba64361d4a95bed55f9aacb44da291d"
dependencies = [
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "wasm-bindgen-macro"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "167ce5e579f6bcf889c4f7175a8a5a585de84e8ff93976ce393efa5f2837aab1"
dependencies = [
 "quote",
 "wasm-bindgen-macro-support",
]

[[package]]
name = "wasm-bindgen-macro-support"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f3997c7839262f4ef12cf90b818d6340c18e80f263f1a94bf157d0ec4420380e"
dependencies = [
 "bumpalo",
 "proc-macro2",
 "quote",
 "syn 2.0.118",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-shared"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc1b4cb0cc549fcf58d7dfc081778139b3d283a081644e833e84682ad71cea24"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "web-sys"
version = "0.3.103"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8622dcb61c0bcc9fffa6938bed81210af2da9a7e4a1a834b2e37a59b6dfb6141"
dependencies = [
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "web-time"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5a6580f308b1fad9207618087a65c04e7a10bc77e02c8e84e9b00dd4b12fa0bb"
dependencies = [
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "webpki-roots"
version = "1.0.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bf85cb06032201fa7c6f829d7db5a7e5aa45bcc0655327713065f6f0576731bf"
dependencies = [
 "rustls-pki-types",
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
name = "windows-implement"
version = "0.60.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "053e2e040ab57b9dc951b72c264860db7eb3b0200ba345b4e4c3b14f67855ddf"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "windows-interface"
version = "0.59.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3f316c4a2570ba26bbec722032c4099d8c8bc095efccdc15688708623367e358"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "windows-link"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f0805222e57f7521d6a62e36fa9163bc891acd422f971defe97d64e70d0a4fe5"

[[package]]
name = "windows-registry"
version = "0.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "02752bf7fbdcce7f2a27a742f798510f3e5ad88dbe84871e5168e2120c3d5720"
dependencies = [
 "windows-link",
 "windows-result",
 "windows-strings",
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
version = "0.52.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "282be5f36a8ce781fad8c8ae18fa3f9beff57ec1b52cb3de0789201425d9a33d"
dependencies = [
 "windows-targets",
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
version = "1.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0592e1c9d151f854e6fd382574c3a0855250e1d9b2f99d9281c6e6391af352f1"
dependencies = [
 "memchr",
]

[[package]]
name = "wit-bindgen"
version = "0.57.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ebf944e87a7c253233ad6766e082e3cd714b5d03812acc24c318f549614536e"

[[package]]
name = "writeable"
version = "0.6.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ffae5123b2d3fc086436f8834ae3ab053a283cfac8fe0a0b8eaae044768a4c4"

[[package]]
name = "wyz"
version = "0.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "05f360fc0b24296329c78fda852a1e9ae82de9cf7b27dae4b7f62f118f77b9ed"
dependencies = [
 "tap",
]

[[package]]
name = "yoke"
version = "0.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "709fe23a0424b6a435d82152b1bd3fdfb0833487d5fa90d05d42762a9891fef5"
dependencies = [
 "stable_deref_trait",
 "yoke-derive",
 "zerofrom",
]

[[package]]
name = "yoke-derive"
version = "0.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "de844c262c8848816172cef550288e7dc6c7b7814b4ee56b3e1553f275f1858e"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
 "synstructure",
]

[[package]]
name = "zerocopy"
version = "0.8.52"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ce1022995ff5ff5d841ad7d994facc23098cd40152f2c1d11cd607c6f530653f"
dependencies = [
 "zerocopy-derive",
]

[[package]]
name = "zerocopy-derive"
version = "0.8.52"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ae7f38b72ec2a254e2b87ef277cf2cd4fb97cbebf944faa6f33354da0867930"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "zerofrom"
version = "0.1.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ec05a11813ea801ff6d75110ad09cd0824ddba17dfe17128ea0d5f68e6c5272"
dependencies = [
 "zerofrom-derive",
]

[[package]]
name = "zerofrom-derive"
version = "0.1.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "11532158c46691caf0f2593ea8358fed6bbf68a0315e80aae9bd41fbade684a1"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
 "synstructure",
]

[[package]]
name = "zeroize"
version = "1.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e13c156562582aa81c60cb29407084cdb54c4164760106ab78e6c5b0858cf64e"

[[package]]
name = "zerotrie"
version = "0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0f9152d31db0792fa83f70fb2f83148effb5c1f5b8c7686c3459e361d9bc20bf"
dependencies = [
 "displaydoc",
 "yoke",
 "zerofrom",
]

[[package]]
name = "zerovec"
version = "0.11.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "90f911cbc359ab6af17377d242225f4d75119aec87ea711a880987b18cd7b239"
dependencies = [
 "yoke",
 "zerofrom",
 "zerovec-derive",
]

[[package]]
name = "zerovec-derive"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "625dc425cab0dca6dc3c3319506e6593dcb08a9f387ea3b284dbd52a92c40555"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.118",
]

[[package]]
name = "zmij"
version = "1.0.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b8848ee67ecc8aedbaf3e4122217aff892639231befc6a1b58d29fff4c2cabaa"
```
