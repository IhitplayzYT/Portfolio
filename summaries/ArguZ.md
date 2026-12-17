# ArguZ — Project context archive

> Generated 2026-12-18 from `Projects/ArguZ`. Complete included text files are embedded below.

## Project metadata

- Name: `ArguZ`
- Greek sin: phi
- Era: IV — The Sins of the Finality
- Sin: Phi
- Subtitle: A local-first Rust coding agent that connects an Ollama model to a controlled set of workspace tools.
- Description: ArguZ runs an interactive coding assistant against a locally hosted Ollama model. The agent can inspect and edit files, search a workspace, and invoke development tools through a registry. It keeps conversation memory in structured messages, supports model and token settings, and asks before running shell commands.
- GitHub repository: https://github.com/IhitplayzYT/ArguZ
- Technology stack: Rust, Ollama, Local LLM, Tool Calling, Serde
- Source directory: `Projects/ArguZ/`
- Included readable files: 27 (127,997 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
ArguZ/
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/agent.rs
  src/helper.rs
  src/main.rs
  src/tool/
  src/tool/Cargo_Call.rs
  src/tool/Cat_File.rs
  src/tool/Change_Dir.rs
  src/tool/Command.rs
  src/tool/Create_Dir.rs
  src/tool/Create_File.rs
  src/tool/FIND.rs
  src/tool/GREP.rs
  src/tool/List_Dir.rs
  src/tool/mod.rs
  src/tool/Modify_File.rs
  src/tool/Print_WD.rs
  src/tool/Remove_Dir.rs
  src/tool/tools.rs
  src/tool/Write_File.rs
  test/
  test/l/
  test/l/n/
  test/l/n/5.txt
  test/q/
  test/q/p/
  test/q/p/1.txt
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 118,469 bytes across files.
- `target/` — pruned directory; 692,011,126 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# ArguZ

**ArguZ** is an AI-powered agent tool that enables autonomous code execution and file system operations using local Large Language Models (LLMs) via Ollama. It provides a sandboxed environment where an AI agent can interact with your codebase through a set of controlled tools.

## Why ArguZ?

ArguZ was created to provide a secure, local alternative to cloud-based AI coding assistants. By running entirely on your machine with Ollama, it ensures:

- **Privacy**: Your code never leaves your local environment
- **Control**: Full oversight of agent actions with user permission prompts for command execution
- **Flexibility**: Extensible tool system for customizing agent capabilities
- **Cost-effective**: No API fees or subscription costs

## Features

- **Local LLM Integration**: Uses Ollama for running models like llama3.2 locally
- **Sandboxed Execution**: File operations restricted to a specified workspace directory
- **Tool Registry System**: Extensible architecture for adding custom tools
- **Memory Management**: Save and load conversation context from JSON files
- **User Permission**: Interactive approval for command execution
- **Configurable Parameters**: Adjust temperature, token limits, and step counts

## Dependencies

ArguZ requires the following Rust dependencies:

- `path-clean` (1) - Path sanitization
- `serde` (1) with `derive` feature - Serialization/deserialization
- `serde_json` (1) - JSON handling
- `anyhow` (1) - Error handling
- `walkdir` (2) - Directory traversal
- `grep-searcher` (0.1) - Search functionality
- `grep-regex` (0.1) - Regex-based search
- `grep-printer` (0.2) - Search output formatting
- `reqwest` (0.12) with `blocking` and `json` features - HTTP client for Ollama API

### External Requirements

- **Ollama**: Must be installed and running locally (default: `http://localhost:11434`)
- **Rust**: Edition 2024 or later

## Installation

### Prerequisites

1. Install [Ollama](https://ollama.ai/) and start the service:
```bash
ollama serve
```

2. Pull a model (e.g., llama3.2):
```bash
ollama pull llama3.2
```

### Build from Source

```bash
git clone <repository-url>
cd ArguZ
cargo build --release
```

The binary will be available at `target/release/ArguZ`.

## Usage

### Basic Usage

```bash
cargo run -- --sysprompt="You are a helpful coding assistant"
```

### Command-Line Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--sysprompt` | `-p` | System prompt for the agent (required) | - |
| `--prompt` | - | Alias for `--sysprompt` | - |
| `--url` | `-u` | Ollama endpoint URL | `http://localhost:11434` |
| `--model` | - | Ollama model name | `llama3.2` |
| `--root` | - | Root directory for workspace | Current directory |
| `--steps` | `-s` | Maximum agent steps | `10` |
| `--temp` | `-t` | Temperature (0.0-2.0) | `0.4` |
| `--min` | - | Minimum context tokens | `0` |
| `--max` | - | Maximum context tokens (0 for unbounded) | `100000` |
| `--maxout` | - | Maximum output tokens | `8192` |
| `--memory` | - | Load memory from JSON file | - |
| `--debug` | `-d` | Enable debug mode | `false` |
| `--help` | `-h` | Show help message | - |

### Examples

#### Basic Coding Assistant
```bash
cargo run -- --sysprompt="You are a Rust expert. Help me write clean, efficient code."
```

#### Custom Model and Temperature
```bash
cargo run -- --sysprompt="You are a creative writer" --model=llama3.2 --temp=0.8
```

#### With Increased Steps and Custom Workspace
```bash
cargo run -- --sysprompt="Analyze this codebase" --root=/home/user/project --steps=20
```

#### Load Previous Conversation
```bash
cargo run -- --sysprompt="Continue our discussion" --memory=./conversation.json
```

#### Debug Mode
```bash
cargo run -- -d --sysprompt="Debug this code"
```

#### Remote Ollama Instance
```bash
cargo run -- --sysprompt="Help me" --url=http://192.168.1.100:11434
```

## Available Tools

The agent has access to the following tools:

- **Command**: Execute bash commands (requires user permission)
- **cat_file**: Read file contents
- **cd**: Change working directory
- **mkdir**: Create directories
- **touch**: Create empty files
- **find**: Search for files and directories
- **Grep**: Search file contents using regex
- **ls**: List directory contents
- **edit**: Modify file contents
- **pwd**: Print working directory
- **rm**: Remove directories
- **write_file**: Write content to files
- **cargo**: Run Cargo commands

## Agent Response Format

The agent responds in JSON format. For tool calls:

```json
{
  "type": "tool",
  "name": "tool_name",
  "arguments": {
    "param1": "value1",
    "param2": "value2"
  }
}
```

For final responses:

```json
{
  "type": "final",
  "content": "your final response here"
}
```

## Memory Management

You can save and load agent memory (conversation history) using JSON files:

### Save Memory
The agent's memory is automatically maintained during the session. To persist it, you would need to implement a save function (currently not included in the CLI).

### Load Memory
Use the `--memory` flag to load a previous conversation:
```bash
cargo run -- --sysprompt="Continue" --memory=./memory.json
```

Memory JSON structure:
```json
{
  "messages": [
    {
      "System": "system prompt content"
    },
    {
      "User": "user input"
    },
    {
      "Assistant": "assistant response"
    },
    {
      "Tool": ["tool_name", "tool output"]
    }
  ]
}
```

## Configuration

### Agent Configuration

The agent uses the following default configuration:

- **max_steps**: 50
- **min_context_tokens**: 0
- **max_context_tokens**: 200000
- **max_output_tokens**: 8192
- **temperature**: 0.4 (lower for more deterministic coding tasks)

These can be overridden via command-line arguments.

### Temperature Guide

- **0.0-0.3**: Highly deterministic, good for coding/debugging
- **0.4-0.7**: Balanced creativity and precision
- **0.8-1.0**: More creative, good for brainstorming
- **1.0-2.0**: Very creative, may produce unexpected results

## Security Considerations

- **Sandbox**: File operations are restricted to the specified workspace root
- **Command Approval**: The agent requires user confirmation before executing bash commands
- **Path Validation**: All file paths are validated to prevent directory traversal attacks
- **Local Only**: No data is sent to external APIs (except local Ollama instance)

## Development

### Project Structure

```
ArguZ/
├── src/
│   ├── agent.rs       # Agent implementation, LLM integration
│   ├── helper.rs      # CLI argument parsing
│   ├── main.rs        # Entry point
│   └── tool/
│       ├── mod.rs     # Tool module declarations
│       ├── tools.rs   # Tool registry and utilities
│       ├── Command.rs # Bash command execution
│       ├── Cat_File.rs
│       ├── Change_Dir.rs
│       ├── Create_Dir.rs
│       ├── Create_File.rs
│       ├── FIND.rs
│       ├── GREP.rs
│       ├── List_Dir.rs
│       ├── Modify_File.rs
│       ├── Print_WD.rs
│       ├── Remove_Dir.rs
│       ├── Write_File.rs
│       └── Cargo_Call.rs
├── Cargo.toml
├── LICENSE
└── README.md
```

### Adding Custom Tools

To add a new tool:

1. Create a new file in `src/tool/`
2. Implement the `Tool` trait:
```rust
use crate::tool::tools::Tools::{AgentContext, Tool};

pub struct MyTool;

impl Tool for MyTool {
    fn name(&self) -> &'static str {
        "my_tool"
    }
    
    fn description(&self) -> &'static str {
        "Description of what this tool does"
    }
    
    fn execute(
        &self,
        ctx: &mut AgentContext,
        args: serde_json::Value,
    ) -> anyhow::Result<String> {
        // Implementation
        Ok("result".to_string())
    }
}
```

3. Register the tool in `src/tool/mod.rs` and `src/tool/tools.rs`

## License

This project is licensed under the GNU General Public License v3.0. See [LICENSE](LICENSE) for details.

Copyright (C) 2026 Ihit R Acharya

## Contributing

Contributions are welcome! Please ensure:

- Code follows Rust best practices
- New tools include proper error handling
- Changes are tested thoroughly
- Documentation is updated

## Contact

Email: ihitexe@gmail.com

## Acknowledgments

Built with:
- [Rust](https://www.rust-lang.org/)
- [Ollama](https://ollama.ai/)
- [Serde](https://serde.rs/)

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 40,162 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/agent.rs`
- 1: `pub mod Agent{`
- 10: `static mut Chat_History: LazyLock<RwLock<Vec<Message>>> = LazyLock::new(|| RwLock::new(vec![]));`
- 12: `pub struct Agent {`
- 24: `impl Display for Agent{`
- 25: `fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {`
- 39: `impl Agent{`
- 40: `pub fn new(cwd:PathBuf,model: Option<Box<dyn LLM>>,tools: Option<ToolRegistry>,memory:Option<Memory>,steps:Option<usize>,config:Option<AgentConfig>) -> Self{`
- 48: `pub struct AgentConfig {`
- 58: `impl Default for AgentConfig {`
- 59: `fn default() -> Self {`
- 70: `impl AgentConfig{`
- 71: `pub fn new(ms:Option<usize>,mct:Option<usize>,mact:Option<usize>,maot:Option<usize>,t:Option<f32>) -> Self{`
- 77: `impl Agent {`
- 79: `pub fn min_new(`
- 98: `pub fn register_tool<T: Tool + 'static>(`
- 105: `pub fn cancel(&self) {`
- 109: `pub fn is_cancelled(&self) -> bool {`
- 113: `pub fn cwd(&self) -> &PathBuf {`
- 117: `pub fn run(&mut self, user_input: String) -> anyhow::Result<String> {`
- 171: `pub struct Memory {`
- 175: `impl Memory {`
- 177: `pub fn new() -> Self {`
- 183: `pub fn push_user(`
- 190: `pub fn push_system(`
- 197: `pub fn push_tool(`
- 207: `pub fn push_assistant(`
- 216: `fn unwrap_memory(&self) -> Vec<(&'static str,String)> {`
- 228: `fn to_ollama(&self) -> Vec<OllamaMessage> {`
- 255: `pub enum AgentState {`
- 264: `pub enum Message {`
- 271: `impl Message{`
- 272: `pub fn role(&self) -> &'static str{`
- 285: `pub trait LLM {`
- 286: `fn complete(`
- 292: `fn name(&self) -> &'static str;`
- 294: `pub struct Ollama {`
- 300: `impl Ollama{`
- 301: `pub fn new(ed:Option<String>,model:Option<String>) -> Self{`
- 307: `impl LLM for Ollama {`
- 308: `fn name(&self) -> &'static str {`
- 312: `fn complete(`
- 334: `enum RawResponse {`
- 348: `pub fn parse_ollama_response(content:String) -> anyhow::Result<ModelResponse>{`
- 369: `struct OllamaRequest<'a> {`
- 377: `struct OllamaResponse {`
- 382: `struct OllamaMessage {`
- 387: `pub enum ModelResponse {`

### `src/helper.rs`
- 1: `pub mod Helper{`
- 11: `pub const DBG_STR:&str = "ArguZ - AI Agent Tool`
- 36: `pub const T_MIN:usize = 0;`
- 37: `pub const T_MAX:usize = 100000;`
- 38: `pub const TO_MAX:usize = 8192;`
- 40: `pub const END_POINT:&str = "http://localhost:11434";`
- 41: `pub const MODEL:&str = "llama3.2";`
- 42: `pub fn Help(){`
- 49: `pub struct CLI{`
- 62: `impl CLI{`
- 63: `pub fn new() -> Self{`
- 67: `pub fn Parse_Args(&mut self){`

### `src/main.rs`
- 5: `mod helper;`
- 6: `mod agent;`
- 7: `mod tool;`
- 9: `fn generate_tool_guide(tools: &ToolRegistry) -> String {`
- 31: `fn main() {`

### `src/tool/Cargo_Call.rs`
- 1: `pub mod cargo_call{`
- 9: `pub fn cargo_call(cwd:&PathBuf,ws:&PathBuf,target: &str, args: &Vec<String>) -> String {`
- 53: `pub struct cargo;`
- 55: `impl Tool for cargo{`
- 56: `fn name(&self) -> &'static str {`
- 60: `fn description(&self) -> &'static str {`
- 64: `fn execute(`

### `src/tool/Cat_File.rs`
- 1: `pub mod cat_file{`
- 8: `pub fn cat_file(cwd:&PathBuf,ws: &PathBuf,target:&str) -> String{`
- 19: `pub struct cat;`
- 21: `impl Tool for cat{`
- 22: `fn name(&self) -> &'static str {`
- 25: `fn description(&self) -> &'static str {`
- 28: `fn execute(`

### `src/tool/Change_Dir.rs`
- 1: `pub mod change_dir{`
- 10: `pub fn change_dir(cwd:&mut PathBuf,ws:&PathBuf,target:&str) -> String{`
- 26: `pub struct cd;`
- 28: `impl Tool for cd{`
- 29: `fn name(&self) -> &'static str {`
- 32: `fn description(&self) -> &'static str {`
- 35: `fn execute(`

### `src/tool/Command.rs`
- 1: `pub mod command{`
- 5: `pub struct Bash;`
- 7: `impl Tool for Bash{`
- 8: `fn name(&self) -> &'static str {`
- 12: `fn description(&self) -> &'static str {`
- 16: `fn execute(`
- 32: `fn exec_cmnd(args: Vec<String>, cwd: &std::path::PathBuf) -> String{`

### `src/tool/Create_Dir.rs`
- 1: `pub mod create_dir{`
- 9: `pub fn create_dir(cwd:&PathBuf,ws:&PathBuf,target:&str) -> String{`
- 34: `pub struct mkdir;`
- 37: `impl Tool for mkdir{`
- 38: `fn name(&self) -> &'static str {`
- 41: `fn description(&self) -> &'static str {`
- 44: `fn execute(`

### `src/tool/Create_File.rs`
- 1: `pub mod create_file{`
- 10: `pub fn create_file(cwd:&PathBuf,ws:&PathBuf,target:&str,content:&str) -> String{`
- 35: `pub struct touch;`
- 37: `impl Tool for touch{`
- 39: `fn name(&self) -> &'static str {`
- 42: `fn description(&self) -> &'static str {`
- 45: `fn execute(`

### `src/tool/FIND.rs`
- 1: `pub mod find{`
- 9: `pub fn find_file(`
- 47: `pub struct find;`
- 49: `impl Tool for find{`
- 51: `fn name(&self) -> &'static str {`
- 54: `fn description(&self) -> &'static str {`
- 57: `fn execute(`

### `src/tool/GREP.rs`
- 1: `pub mod grep{`
- 10: `pub fn grep(`
- 62: `pub struct Grep;`
- 64: `impl Tool for Grep{`
- 66: `fn name(&self) -> &'static str {`
- 69: `fn description(&self) -> &'static str {`
- 72: `fn execute(`

### `src/tool/List_Dir.rs`
- 1: `pub mod list_dir{`
- 9: `pub fn list_dir(cwd:&PathBuf,ws:&PathBuf,target:&str) -> String{`
- 25: `pub struct ls;`
- 27: `impl Tool for ls{`
- 28: `fn name(&self) -> &'static str {`
- 32: `fn description(&self) -> &'static str {`
- 36: `fn execute(`

### `src/tool/mod.rs`
- 1: `pub mod List_Dir;`
- 2: `pub mod Create_Dir;`
- 3: `pub mod Cat_File;`
- 4: `pub mod Create_File;`
- 5: `pub mod Write_File;`
- 6: `pub mod Modify_File;`
- 7: `pub mod Remove_Dir;`
- 8: `pub mod Cargo_Call;`
- 9: `pub mod tools;`
- 10: `pub mod Print_WD;`
- 11: `pub mod Change_Dir;`
- 12: `pub mod GREP;`
- 13: `pub mod FIND;`
- 14: `pub mod Command;`

### `src/tool/Modify_File.rs`
- 1: `pub mod modify_file{`
- 10: `pub fn modify_file(cwd:&PathBuf,ws:&PathBuf,target:&str,mut changes: Vec<(usize,usize,String)>) -> String{`
- 49: `pub struct edit;`
- 53: `struct Changes{`
- 58: `impl Tool for edit{`
- 59: `fn name(&self) -> &'static str {`
- 63: `fn description(&self) -> &'static str {`
- 66: `fn execute(`

### `src/tool/Print_WD.rs`
- 1: `pub mod print_wd{`
- 7: `pub fn print_wd(cwd:&PathBuf) -> String{`
- 14: `pub struct pwd;`
- 16: `impl Tool for pwd{`
- 19: `fn name(&self) -> &'static str {`
- 22: `fn description(&self) -> &'static str {`
- 25: `fn execute(`

### `src/tool/Remove_Dir.rs`
- 1: `pub mod remove_dir{`
- 11: `pub fn remove_dir(cwd:&PathBuf,ws:&PathBuf, target: &str) -> String {`
- 33: `pub struct rm;`
- 35: `impl Tool for rm{`
- 36: `fn name(&self) -> &'static str {`
- 40: `fn description(&self) -> &'static str {`
- 43: `fn execute(`

### `src/tool/tools.rs`
- 1: `pub mod Tools{`
- 7: `pub struct AgentContext {`
- 14: `impl AgentContext{`
- 15: `pub fn new(ws:PathBuf) ->Self{`
- 22: `pub trait Tool {`
- 23: `fn name(&self) -> &'static str;`
- 25: `fn description(&self) -> &'static str;`
- 27: `fn execute(`
- 35: `pub struct ToolRegistry {`
- 40: `impl ToolRegistry {`
- 41: `pub fn new(ws:&PathBuf) -> anyhow::Result<Self> {`
- 53: `pub fn get_all(&self) -> String{`
- 64: `pub fn register<T: Tool + 'static>(`
- 72: `pub fn execute(`
- 88: `pub fn mode_to_string(mode: u32) -> String {`
- 100: `const BITS: &[(u32, char)] = &[`
- 120: `pub fn estimate_tokens(s: &str) -> usize {`
- 124: `pub fn truncate_head_tail(s: &str, head: usize, tail: usize) -> String {`
- 141: `pub fn insert_tools(reg: &mut ToolRegistry){`

### `src/tool/Write_File.rs`
- 1: `pub mod write_file{`
- 8: `pub fn _write_file(cwd:&PathBuf,ws:&PathBuf,target: &str,content:&str) -> String{`
- 28: `pub struct write_file;`
- 30: `impl Tool for write_file{`
- 32: `fn name(&self) -> &'static str {`
- 35: `fn description(&self) -> &'static str {`
- 38: `fn execute(`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 8 bytes; 1 lines; SHA-256 `b53ee26e6ff1da219b0563333a76d2c9ec19eec713d6ee54e11a1edacb0e9f3d`.

```text
target/
```

### `Cargo.toml`

- 379 bytes; 18 lines; SHA-256 `d817c3cba5932ffd3eca934a2e3491a15882ddeb424b6424146ed1b20b85db49`.

```toml
[package]
name = "ArguZ"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
path-clean = "1"
serde = { version = "1", features = ["derive"] }
serde_json = "1"
anyhow = "1"
walkdir = "2"
grep-searcher = "0.1"
grep-regex = "0.1"
grep-printer = "0.2"
reqwest = { version = "0.12", features = ["blocking", "json"] }
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,022 bytes; 674 lines; SHA-256 `a0aebe12c279480349da8ca138ac80995428bee265a08ea66a06cf349913e4a1`.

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

ArguZ :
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

    ArguZ Copyright (C) 2026 Ihit R Acharya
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

- 8,448 bytes; 315 lines; SHA-256 `e7982452f5958d125d0d449e0771a594e5c4c8786efc8721af4ec45c2093f72d`.

````md
# ArguZ

**ArguZ** is an AI-powered agent tool that enables autonomous code execution and file system operations using local Large Language Models (LLMs) via Ollama. It provides a sandboxed environment where an AI agent can interact with your codebase through a set of controlled tools.

## Why ArguZ?

ArguZ was created to provide a secure, local alternative to cloud-based AI coding assistants. By running entirely on your machine with Ollama, it ensures:

- **Privacy**: Your code never leaves your local environment
- **Control**: Full oversight of agent actions with user permission prompts for command execution
- **Flexibility**: Extensible tool system for customizing agent capabilities
- **Cost-effective**: No API fees or subscription costs

## Features

- **Local LLM Integration**: Uses Ollama for running models like llama3.2 locally
- **Sandboxed Execution**: File operations restricted to a specified workspace directory
- **Tool Registry System**: Extensible architecture for adding custom tools
- **Memory Management**: Save and load conversation context from JSON files
- **User Permission**: Interactive approval for command execution
- **Configurable Parameters**: Adjust temperature, token limits, and step counts

## Dependencies

ArguZ requires the following Rust dependencies:

- `path-clean` (1) - Path sanitization
- `serde` (1) with `derive` feature - Serialization/deserialization
- `serde_json` (1) - JSON handling
- `anyhow` (1) - Error handling
- `walkdir` (2) - Directory traversal
- `grep-searcher` (0.1) - Search functionality
- `grep-regex` (0.1) - Regex-based search
- `grep-printer` (0.2) - Search output formatting
- `reqwest` (0.12) with `blocking` and `json` features - HTTP client for Ollama API

### External Requirements

- **Ollama**: Must be installed and running locally (default: `http://localhost:11434`)
- **Rust**: Edition 2024 or later

## Installation

### Prerequisites

1. Install [Ollama](https://ollama.ai/) and start the service:
```bash
ollama serve
```

2. Pull a model (e.g., llama3.2):
```bash
ollama pull llama3.2
```

### Build from Source

```bash
git clone <repository-url>
cd ArguZ
cargo build --release
```

The binary will be available at `target/release/ArguZ`.

## Usage

### Basic Usage

```bash
cargo run -- --sysprompt="You are a helpful coding assistant"
```

### Command-Line Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--sysprompt` | `-p` | System prompt for the agent (required) | - |
| `--prompt` | - | Alias for `--sysprompt` | - |
| `--url` | `-u` | Ollama endpoint URL | `http://localhost:11434` |
| `--model` | - | Ollama model name | `llama3.2` |
| `--root` | - | Root directory for workspace | Current directory |
| `--steps` | `-s` | Maximum agent steps | `10` |
| `--temp` | `-t` | Temperature (0.0-2.0) | `0.4` |
| `--min` | - | Minimum context tokens | `0` |
| `--max` | - | Maximum context tokens (0 for unbounded) | `100000` |
| `--maxout` | - | Maximum output tokens | `8192` |
| `--memory` | - | Load memory from JSON file | - |
| `--debug` | `-d` | Enable debug mode | `false` |
| `--help` | `-h` | Show help message | - |

### Examples

#### Basic Coding Assistant
```bash
cargo run -- --sysprompt="You are a Rust expert. Help me write clean, efficient code."
```

#### Custom Model and Temperature
```bash
cargo run -- --sysprompt="You are a creative writer" --model=llama3.2 --temp=0.8
```

#### With Increased Steps and Custom Workspace
```bash
cargo run -- --sysprompt="Analyze this codebase" --root=/home/user/project --steps=20
```

#### Load Previous Conversation
```bash
cargo run -- --sysprompt="Continue our discussion" --memory=./conversation.json
```

#### Debug Mode
```bash
cargo run -- -d --sysprompt="Debug this code"
```

#### Remote Ollama Instance
```bash
cargo run -- --sysprompt="Help me" --url=http://192.168.1.100:11434
```

## Available Tools

The agent has access to the following tools:

- **Command**: Execute bash commands (requires user permission)
- **cat_file**: Read file contents
- **cd**: Change working directory
- **mkdir**: Create directories
- **touch**: Create empty files
- **find**: Search for files and directories
- **Grep**: Search file contents using regex
- **ls**: List directory contents
- **edit**: Modify file contents
- **pwd**: Print working directory
- **rm**: Remove directories
- **write_file**: Write content to files
- **cargo**: Run Cargo commands

## Agent Response Format

The agent responds in JSON format. For tool calls:

```json
{
  "type": "tool",
  "name": "tool_name",
  "arguments": {
    "param1": "value1",
    "param2": "value2"
  }
}
```

For final responses:

```json
{
  "type": "final",
  "content": "your final response here"
}
```

## Memory Management

You can save and load agent memory (conversation history) using JSON files:

### Save Memory
The agent's memory is automatically maintained during the session. To persist it, you would need to implement a save function (currently not included in the CLI).

### Load Memory
Use the `--memory` flag to load a previous conversation:
```bash
cargo run -- --sysprompt="Continue" --memory=./memory.json
```

Memory JSON structure:
```json
{
  "messages": [
    {
      "System": "system prompt content"
    },
    {
      "User": "user input"
    },
    {
      "Assistant": "assistant response"
    },
    {
      "Tool": ["tool_name", "tool output"]
    }
  ]
}
```

## Configuration

### Agent Configuration

The agent uses the following default configuration:

- **max_steps**: 50
- **min_context_tokens**: 0
- **max_context_tokens**: 200000
- **max_output_tokens**: 8192
- **temperature**: 0.4 (lower for more deterministic coding tasks)

These can be overridden via command-line arguments.

### Temperature Guide

- **0.0-0.3**: Highly deterministic, good for coding/debugging
- **0.4-0.7**: Balanced creativity and precision
- **0.8-1.0**: More creative, good for brainstorming
- **1.0-2.0**: Very creative, may produce unexpected results

## Security Considerations

- **Sandbox**: File operations are restricted to the specified workspace root
- **Command Approval**: The agent requires user confirmation before executing bash commands
- **Path Validation**: All file paths are validated to prevent directory traversal attacks
- **Local Only**: No data is sent to external APIs (except local Ollama instance)

## Development

### Project Structure

```
ArguZ/
├── src/
│   ├── agent.rs       # Agent implementation, LLM integration
│   ├── helper.rs      # CLI argument parsing
│   ├── main.rs        # Entry point
│   └── tool/
│       ├── mod.rs     # Tool module declarations
│       ├── tools.rs   # Tool registry and utilities
│       ├── Command.rs # Bash command execution
│       ├── Cat_File.rs
│       ├── Change_Dir.rs
│       ├── Create_Dir.rs
│       ├── Create_File.rs
│       ├── FIND.rs
│       ├── GREP.rs
│       ├── List_Dir.rs
│       ├── Modify_File.rs
│       ├── Print_WD.rs
│       ├── Remove_Dir.rs
│       ├── Write_File.rs
│       └── Cargo_Call.rs
├── Cargo.toml
├── LICENSE
└── README.md
```

### Adding Custom Tools

To add a new tool:

1. Create a new file in `src/tool/`
2. Implement the `Tool` trait:
```rust
use crate::tool::tools::Tools::{AgentContext, Tool};

pub struct MyTool;

impl Tool for MyTool {
    fn name(&self) -> &'static str {
        "my_tool"
    }
    
    fn description(&self) -> &'static str {
        "Description of what this tool does"
    }
    
    fn execute(
        &self,
        ctx: &mut AgentContext,
        args: serde_json::Value,
    ) -> anyhow::Result<String> {
        // Implementation
        Ok("result".to_string())
    }
}
```

3. Register the tool in `src/tool/mod.rs` and `src/tool/tools.rs`

## License

This project is licensed under the GNU General Public License v3.0. See [LICENSE](LICENSE) for details.

Copyright (C) 2026 Ihit R Acharya

## Contributing

Contributions are welcome! Please ensure:

- Code follows Rust best practices
- New tools include proper error handling
- Changes are tested thoroughly
- Documentation is updated

## Contact

Email: ihitexe@gmail.com

## Acknowledgments

Built with:
- [Rust](https://www.rust-lang.org/)
- [Ollama](https://ollama.ai/)
- [Serde](https://serde.rs/)
````

### `src/agent.rs`

- 10,482 bytes; 395 lines; SHA-256 `ef57af35eafb27247dc1ba153f862626e7f207b09f45e0e6ca92d025e64904d6`.

```rust
pub mod Agent{
use std::{
     fmt::Display, path::PathBuf, sync::{Arc, RwLock, atomic::{AtomicBool, Ordering},},
};
use std::sync::LazyLock;
use serde::{Deserialize, Serialize};

use crate::{helper::Helper::{END_POINT, MODEL}, tool::tools::Tools::{Tool, ToolRegistry}};

static mut Chat_History: LazyLock<RwLock<Vec<Message>>> = LazyLock::new(|| RwLock::new(vec![]));

pub struct Agent {
    pub cwd:PathBuf,
    pub model: Box<dyn LLM>,
    pub tools: ToolRegistry,
    pub memory: Memory,
    pub steps: usize,    
    pub config: AgentConfig,
    pub state: AgentState,
    pub cancelled: Arc<AtomicBool>,

}

impl Display for Agent{
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f,"===== Agent Details =====
        Workspace: {:?}
        LLM: {}
        Available Tools: {:?}
        Memory: {}
        Steps: {}
        AgentConfig: {:?}
        SystemPrompt: {}
        =================",&self.cwd,self.model.name(),self.tools.get_all(),if self.memory.messages.is_empty(){"Empty"} else{"Populated"},self.steps,self.config,if let Message::System(x) = &self.memory.messages[0]{&x}else{"Fatal"})
    }

}

impl Agent{
    pub fn new(cwd:PathBuf,model: Option<Box<dyn LLM>>,tools: Option<ToolRegistry>,memory:Option<Memory>,steps:Option<usize>,config:Option<AgentConfig>) -> Self{
        Self { cwd:cwd.clone(), model: model.unwrap_or(Box::new(Ollama::new(None, None))), tools:tools.unwrap_or(ToolRegistry::new(&cwd).unwrap()), memory: memory.unwrap_or(Memory::new()), steps: steps.unwrap_or(10), config: config.unwrap_or(AgentConfig::default()), state: AgentState::Idle, cancelled: Arc::new(AtomicBool::new(false))}
    }

}


#[derive(Clone,Debug)]
pub struct AgentConfig {
    pub max_steps: usize,
    pub min_context_tokens:usize,
    pub max_context_tokens: usize,
    pub max_output_tokens: usize,
    pub temperature: f32,
}



impl Default for AgentConfig {
    fn default() -> Self {
        Self {
            max_steps: 50,
            min_context_tokens: 0,
            max_context_tokens: 200000, // Ensures massive context
            max_output_tokens: 8192,
            temperature: 0.4, // For coding we keep temp low to avoid creativity and p;refer working over creative
        }
    }
}

impl AgentConfig{
    pub fn new(ms:Option<usize>,mct:Option<usize>,mact:Option<usize>,maot:Option<usize>,t:Option<f32>) -> Self{
        Self { max_steps: ms.unwrap_or(0), min_context_tokens: mct.unwrap_or(0), max_context_tokens: mact.unwrap_or(100000), max_output_tokens: maot.unwrap_or(4096), temperature: t.unwrap_or(0.0) }
    }
}


impl Agent {

    pub fn min_new(
        cwd: PathBuf,
        model: Box<dyn LLM>,
    ) -> anyhow::Result<Self> {

        let cwd = cwd.canonicalize()?;

        Ok(Self {
            cwd: cwd.clone(),
            model,
            tools: ToolRegistry::new(&cwd).unwrap(),
            memory: Memory::new(),
            config: AgentConfig::default(),
            state: AgentState::Idle,
            steps: 0,
            cancelled: Arc::new(AtomicBool::new(false)),
        })
    }

    pub fn register_tool<T: Tool + 'static>(
        &mut self,
        tool: T,
    ) {
        self.tools.register(tool);
    }

    pub fn cancel(&self) {
        self.cancelled.store(true, Ordering::Relaxed);
    }

    pub fn is_cancelled(&self) -> bool {
        self.cancelled.load(Ordering::Relaxed)
    }

    pub fn cwd(&self) -> &PathBuf {
        &self.cwd
    }

    pub fn run(&mut self, user_input: String) -> anyhow::Result<String> {
        self.memory.push_user(user_input);
        self.state = AgentState::Thinking;
        self.steps = 0;

        loop {
            if self.is_cancelled() {
                self.state = AgentState::Cancelled;
                return Ok("Agent execution cancelled".to_string());
            }
            if self.steps >= self.config.max_steps {
                self.state = AgentState::Finished;
                return Ok(format!("Max steps ({}) reached", self.config.max_steps));
            }
            let response = self.model.complete(&self.memory, &self.config)?;
            match response {
                ModelResponse::ToolCall { name, arguments } => {
                    self.state = AgentState::ExecutingTool;
                    self.steps += 1;

                    // Require user permission for Command tool
                    if name == "Command" {
                        println!("Agent wants to execute command: {:?}", arguments);
                        print!("Do you permit this? (Yes/y to confirm): ");
                        use std::io::Write;
                        std::io::stdout().flush().unwrap();

                        let mut permission = String::new();
                        std::io::stdin().read_line(&mut permission).expect("Failed to read permission");
                        let permission = permission.trim().to_lowercase();

                        if permission != "yes" && permission != "y" {
                            let error_msg = "Command execution denied by user".to_string();
                            self.memory.push_tool(name, error_msg);
                            continue;
                        }
                    }

                    let tool_output = self.tools.execute(&name, arguments)?;
                    self.memory.push_tool(name, tool_output);

                }
                ModelResponse::Final(content) => {
                    self.memory.push_assistant(content.clone());
                    self.state = AgentState::Finished;
                    return Ok(content);
                }
            }
        }
    }

}

#[derive(Debug,Serialize,Deserialize)]
pub struct Memory {
    messages: Vec<Message>,
}

impl Memory {

    pub fn new() -> Self {
        Self {
            messages: Vec::new(),
        }
    }

    pub fn push_user(
        &mut self,
        text: String,
    ) {
        self.messages.push(Message::User(text));
    }

    pub fn push_system(
        &mut self,
        text: String,
    ) {
        self.messages.push(Message::System(text));
    }

    pub fn push_tool(
        &mut self,
        tool: String,
        output: String,
    ) {
        self.messages.push(
            Message::Tool(tool, output)
        );
    }

    pub fn push_assistant(
        &mut self,
        text: String,
    ) {
        self.messages.push(
            Message::Assistant(text)
        );
    }

    fn unwrap_memory(&self) -> Vec<(&'static str,String)> {
        self.messages.iter().map(|m| {
            match m {
                Message::System(x) => ("system",x.clone()),
                Message::User(x) => ("user",x.clone()),
                Message::Assistant(x) => ("assistant",x.clone()),
                Message::Tool(name, output) => ("tool",format!("{name}\n{output}")),
            }

        }).collect()
    }

    fn to_ollama(&self) -> Vec<OllamaMessage> {
        self.messages.iter().map(|m| {
            match m {
                Message::System(x) => OllamaMessage {
                    role: "system".into(),content: x.clone(),
                },
                Message::User(x) => OllamaMessage {
                    role: "user".into(),content: x.clone(),
                },
                Message::Assistant(x) => OllamaMessage {
                    role: "assistant".into(),content: x.clone(),
                },
                Message::Tool(name, output) => OllamaMessage {
                    role: "tool".into(),content: format!("{name}\n{output}"),
                },
            }

        }).collect()
    }



}



#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum AgentState {
    Idle,
    Thinking,
    ExecutingTool,
    Finished,
    Cancelled,
}

#[derive(Debug,Clone,Serialize,Deserialize)]
pub enum Message {
    System(String),
    User(String),
    Assistant(String),
    Tool(String,String),
}

impl Message{
    pub fn role(&self) -> &'static str{
        match self{
            Message::Assistant(_) => "assistant",
            Message::System(_) => "system",
            Message::User(_) => "user",
            Message::Tool(_,_) => "tool",
        }
    }


}


pub trait LLM {
    fn complete(
        &mut self,
        memory: &Memory,
        config: &AgentConfig,
    ) -> anyhow::Result<ModelResponse>;

    fn name(&self) -> &'static str;
}
pub struct Ollama {
    pub endpoint: String,
    pub model: String,
    pub client: reqwest::blocking::Client,
}

impl Ollama{
    pub fn new(ed:Option<String>,model:Option<String>) -> Self{
        Self { endpoint: ed.unwrap_or(END_POINT.to_string()), model: model.unwrap_or(MODEL.to_string()),client: reqwest::blocking::Client::new(),}
    }

}

impl LLM for Ollama {
    fn name(&self) -> &'static str {
        "Ollama"
    }

    fn complete(
        &mut self,
        memory: &Memory,
        config: &AgentConfig,
    ) -> anyhow::Result<ModelResponse> {
        let req = OllamaRequest{
            model: &self.model,
            messages: memory.to_ollama(),
            stream:false,
            temp: config.temperature,
        };
        let resp :OllamaResponse= self.client.post(format!("{}/api/chat",self.endpoint)).json(&req).send()?.error_for_status()?.json()?;

        parse_ollama_response(resp.message.content)
    }

}


// Weird Magic Json Syntax for serde conversions of json
#[derive(Deserialize)]
#[serde(tag="type")]
enum RawResponse {

    #[serde(rename="tool")]
    Tool {
        name: String,
        arguments: serde_json::Value,
    },

    #[serde(rename="final")]
    Final {
        content: String,
    },
}

pub fn parse_ollama_response(content:String) -> anyhow::Result<ModelResponse>{
    let r: RawResponse = serde_json::from_str(&content)?;

    Ok(match r {

        RawResponse::Tool {
            name,
            arguments,
        } => ModelResponse::ToolCall {
            name,
            arguments,
        },

        RawResponse::Final {
            content,
        } => ModelResponse::Final(content),
    })
}


#[derive(Serialize)]
struct OllamaRequest<'a> {
    model: &'a str,
    messages: Vec<OllamaMessage>,
    stream: bool,
    temp: f32,
}

#[derive(Deserialize)]
struct OllamaResponse {
    message: OllamaMessage,
}

#[derive(Serialize, Deserialize)]
struct OllamaMessage {
    role: String,
    content: String,
}

pub enum ModelResponse {
    ToolCall {
        name: String,
        arguments: serde_json::Value,
    },
    Final(String),
}

}
```

### `src/helper.rs`

- 4,608 bytes; 112 lines; SHA-256 `ac629a894df5f1117c4e452a0375930a00006349a9feaf409fa11868d1c47dc5`.

```rust
pub mod Helper{
    use std::path::{Path, PathBuf};

    use std::env;
    use std::process::exit;

use serde::de::value::UsizeDeserializer;

use crate::agent::Agent::Memory;
    
    pub const DBG_STR:&str = "ArguZ - AI Agent Tool

USAGE:
    arguz [OPTIONS]

OPTIONS:
    -d, --debug              Enable debug mode
    -h, --help               Show this help message
    -u, --url=<URL>          Ollama endpoint URL (default: http://localhost:11434)
    --min=<TOKENS>           Minimum context tokens (default: 0)
    --max=<TOKENS>           Maximum context tokens (default: 100000, use 0 for unbounded)
    --maxout=<TOKENS>        Maximum output tokens (default: 8192)
    --root=<DIR>             Root directory for the agent workspace (default: current directory)
    --model=<MODEL>          Ollama model name (default: llama3.2)
    -s, --steps=<STEPS>      Maximum number of agent steps (default: 10)
    --memory=<FILE>          Load memory from JSON file
    -t, --temp=<TEMP>        Temperature for LLM (default: 0.4, range: 0.0-2.0)
    --sysprompt=<PROMPT>     System prompt for the agent (required)
    --prompt=<PROMPT>        Alias for --sysprompt

EXAMPLES:
    arguz --sysprompt=\"You are a helpful assistant\" --steps=20
    arguz -u=http://localhost:11434 --model=llama3.2 --temp=0.7
    arguz --root=/home/user/project --memory=./memory.json
";
    pub const T_MIN:usize = 0;
    pub const T_MAX:usize = 100000;
    pub const TO_MAX:usize = 8192;
    
    pub const END_POINT:&str = "http://localhost:11434";
    pub const MODEL:&str = "llama3.2";
    pub fn Help(){
        println!("{DBG_STR}");
        exit(0);
    }


    #[derive(Debug)]
    pub struct CLI{
        pub dbg: bool,
        pub url: String,
        pub token_limits:(usize,usize,usize), // (min_context,max_context,max_output)
        pub root_dir: PathBuf,
        pub model: String,
        pub steps:usize,
        pub memory:Option<String>,
        pub temp:f32,
        pub sprompt:Option<String>,
    }


    impl CLI{
        pub fn new() -> Self{
            Self { dbg: false, url: END_POINT.to_string(), token_limits: (T_MIN,T_MAX,TO_MAX),root_dir:env::current_dir().unwrap(),model:MODEL.to_string(),steps:10,memory:None,temp:0.4,sprompt:None}
        }

        pub fn Parse_Args(&mut self){
            let mut args = env::args().skip(1).collect::<Vec<String>>();
            for i in &mut args{
                if i == "-d" || i == "--debug"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help"{
                    Help();
                } else if i.starts_with("--url=") || i.starts_with("-u="){
                    self.url= i.split_off(i.find("=").unwrap());
                } else if i.starts_with("--min="){
                    self.token_limits.0 = i.split_off(i.find("=").unwrap()).parse::<usize>().expect("Min Tokens is a non negative usize"); 
                } else if i.starts_with("--max="){
                    self.token_limits.1 = i.split_off(i.find("=").unwrap()).parse::<usize>().expect("Max Tokens is a non negative usize,for unbounded limit use --max=0"); 
                    if self.token_limits.1 == 0{
                        self.token_limits.1 = usize::MAX;
                    }
                } else if i.starts_with("--maxout="){
                    self.token_limits.2 = i.split_off(i.find("=").unwrap()).parse::<usize>().expect("Max Output Tokens is a non negative usize"); 
                }
                 else if i.starts_with("--root=") || i.starts_with("--idir"){
                    self.root_dir= PathBuf::from(&i.split_off(i.find("=").unwrap())[1..]).canonicalize().unwrap();
                }else if i.starts_with("--model="){
                    self.model = i.split_off(i.find("=").unwrap()+1);
                }else if i.starts_with("--steps=") || i.starts_with("-s="){ 
                    self.steps = (i.split_off(i.find("=").unwrap()+1)).parse().expect("Steps has to be usize");
                }else if i.starts_with("--memory="){ 
                    self.memory = Some(i.split_off(i.find("=").unwrap()+1));
                }else if i.starts_with("--temp=") || i.starts_with("-t="){ 
                    self.temp = (i.split_off(i.find("=").unwrap()+1)).parse().expect("Temp has to be f32 lying inbetween 0.0 - 2.0");
                }else if i.starts_with("--sysprompt=") || i.starts_with("--prompt="){ 
                    self.sprompt = Some(i.split_off(i.find("=").unwrap() + 1));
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

- 2,301 bytes; 72 lines; SHA-256 `4a89a9cf8296627eb4448c5808da1aede8cec40b27c9e34e8ba6f53a74175e22`.

```rust
use std::{fs, process::exit};

use crate::{agent::Agent::{Agent, AgentConfig, Memory, Ollama}, helper::Helper::CLI, tool::tools::Tools::{insert_tools, ToolRegistry}};

mod helper;
mod agent;
mod tool;

fn generate_tool_guide(tools: &ToolRegistry) -> String {
    let tool_names = tools.get_all();
    format!(
        "You have access to the following tools: {}\n\n\
        When you need to use a tool, respond with a JSON object in this format:\n\
        {{\n\
            \"type\": \"tool\",\n\
            \"name\": \"tool_name\",\n\
            \"arguments\": {{\n\
                \"param1\": \"value1\",\n\
                \"param2\": \"value2\"\n\
            }}\n\
        }}\n\n\
        When you have completed the task and have a final answer for the user, respond with:\n\
        {{\n\
            \"type\": \"final\",\n\
            \"content\": \"your final response here\"\n\
        }}",
        tool_names
    )
}

fn main() {
    let mut clargs = CLI::new();
    clargs.Parse_Args();
    if clargs.dbg{
        println!("{clargs:?}");
    }
   let mut agent = Agent::new(clargs.root_dir,Some(Box::new(Ollama::new(Some(clargs.url),Some(clargs.model)))), None,if let Some(x) = clargs.memory{Some(serde_json::from_str::<Memory>(&fs::read_to_string(x).unwrap()[..]).unwrap())}else{None},Some(clargs.steps),Some(AgentConfig::new(Some(clargs.steps), Some(clargs.token_limits.0), Some(clargs.token_limits.1), Some(clargs.token_limits.2), Some(clargs.temp))));
    if let Some(x) = clargs.sprompt{
        agent.memory.push_system(x);
    }else{
        eprintln!("System prompt is required for Modelling");
        exit(0);
    }

    insert_tools(&mut agent.tools);

    // Add tool guide to system prompt
    let tool_guide = generate_tool_guide(&agent.tools);
    agent.memory.push_system(tool_guide);

    if clargs.dbg{
        println!("{}",agent);
    }   

    println!("Enter your request:");
    let mut user_input = String::new();
    std::io::stdin().read_line(&mut user_input).expect("Failed to read input");
    let user_input = user_input.trim().to_string();

    match agent.run(user_input) {
        Ok(response) => {
            println!("Agent response:\n{}", response);
        }
        Err(e) => {
            eprintln!("Agent error: {}", e);
        }
    }




}
```

### `src/tool/Cargo_Call.rs`

- 2,230 bytes; 85 lines; SHA-256 `5bc50c49752181b9c52452f7e65b736d07ef3413ed37b0922b14e15bea648566`.

```rust
pub mod cargo_call{
    use std::{path::PathBuf, process::Command};

use anyhow::anyhow;

use crate::tool::tools::Tools::{AgentContext, Tool};


pub fn cargo_call(cwd:&PathBuf,ws:&PathBuf,target: &str, args: &Vec<String>) -> String {
    let joined = cwd.join(&target);
    let target_path = match joined.canonicalize() {
        Ok(p) => p,
        Err(_) => return format!("Path '{}' does not exist!", target),
    };
    if !target_path.starts_with(ws) {
        return format!("Access denied: '{}' is outside the working directory.", target);
    }
    if !target_path.is_dir() {
        return format!("'{}' is not a directory.", target);
    }
    if !target_path.join("Cargo.toml").exists() {
        return format!("'{}' is not a Cargo project.", target);
    }

    let output = match Command::new("cargo")
        .args(args)
        .current_dir(&target_path)
        .output()
    {
        Ok(o) => o,
        Err(e) => return format!("Failed to execute cargo: {}", e),
    };

    let stdout = String::from_utf8_lossy(&output.stdout);
    let stderr = String::from_utf8_lossy(&output.stderr);

    if output.status.success() {
        if stdout.trim().is_empty() {
            format!("Cargo command completed successfully.")
        } else {
            stdout.into_owned()
        }
    } else {
        format!(
            "Cargo command failed (exit code {:?})\n\nstdout:\n{}\n\nstderr:\n{}",
            output.status.code(),
            stdout,
            stderr
        )
    }
}

pub struct cargo;

impl Tool for cargo{
    fn name(&self) -> &'static str {
        "cargo"
    }

    fn description(&self) -> &'static str {
        "Calls cargo with params provided on the target path"
    }

    fn execute(
        &self,
        ctx: &mut AgentContext,
        args: serde_json::Value,
    ) -> anyhow::Result<String>
    {
        let tgt = args.get("path").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing path"))?;
    let params: Vec<String> = serde_json::from_value(
        args.get("params")
            .cloned()
            .ok_or_else(|| anyhow::anyhow!("Missing params"))?,
    )?;
        anyhow::Ok(cargo_call(&ctx.cwd,&ctx.workspace,tgt, &params))
        
    }

}




}
```

### `src/tool/Cat_File.rs`

- 1,211 bytes; 43 lines; SHA-256 `5e012cfbf5448cdc94c85622db1e5a580db37936d6a06131f6a24d53180a6080`.

```rust
pub mod cat_file{
    use std::{fs, path::PathBuf};

use anyhow::anyhow;

use crate::tool::tools::Tools::{AgentContext, Tool};

    pub fn cat_file(cwd:&PathBuf,ws: &PathBuf,target:&str) -> String{
        let target_path = cwd.join(PathBuf::from(&target)).canonicalize().unwrap();
        if !target_path.starts_with(ws) || !target_path.exists(){
            return format!("Path {} does not Exist!",&target);
        }
        if target_path.is_dir(){
            return format!("Path {} is not a file",&target);
        }
        fs::read_to_string(target_path).unwrap()
    }

    pub struct cat;

    impl Tool for cat{
        fn name(&self) -> &'static str {
            "cat_file"
        }
        fn description(&self) -> &'static str {
            "Used to cat the contents of file, will fail on directories,simila to linux 'cat' command"
        }
        fn execute(
            &self,
            ctx:&mut AgentContext,
            args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            let tgt = args.get("path").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing path"))?;
            Ok(cat_file(&ctx.cwd, &ctx.workspace,tgt))
        }

    }


}


```

### `src/tool/Change_Dir.rs`

- 1,383 bytes; 49 lines; SHA-256 `428fb38ac565dfe51f2d7ce53354bafc5bdf2af91cf5cf22eb96bf872b66e17b`.

```rust
pub mod change_dir{
    use std::path::PathBuf;

use anyhow::anyhow;
use path_clean::PathClean;

use crate::tool::tools::Tools::{AgentContext, Tool};


    pub fn change_dir(cwd:&mut PathBuf,ws:&PathBuf,target:&str) -> String{
        let mut target_path = cwd.join(PathBuf::from(&target)).canonicalize().unwrap();
        if !target_path.starts_with(&ws) || !target_path.exists(){
            return format!("Path {} does not Exist!",&target);
        }
        if target_path.is_file(){
            target_path = target_path.parent().ok_or("No parent dir").unwrap().to_path_buf();
        }

        
        match std::env::set_current_dir(target_path.clone()){
            Ok(_) => {*cwd = target_path.clone();format!("Changed working directory: {:?}",target_path)},
            _ => format!("Failed to change working directory")
        }
    }

    pub struct cd;

impl Tool for cd{
fn name(&self) -> &'static str {
    "change_dir"
}
fn description(&self) -> &'static str {
    "changes the cwd incase path is to a file it changes to the file's parent directory"
}
fn execute(
        &self,
        ctx: &mut AgentContext,
        args: serde_json::Value,
    ) -> anyhow::Result<String>
    {
        let tgt = args.get("path").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing path"))?;
        Ok(change_dir(&mut ctx.cwd,&ctx.workspace,tgt))
    }


}


}
```

### `src/tool/Command.rs`

- 2,062 bytes; 57 lines; SHA-256 `87b0184b07de5aa71dd05a5a5e3ac9e54a7f62b83facb21f521b057fa5088de4`.

```rust
pub mod command{
    use std::process::Command;
    use crate::tool::tools::Tools::Tool;

    pub struct Bash;

    impl Tool for Bash{
        fn name(&self) -> &'static str {
            "Command"
        }

        fn description(&self) -> &'static str {
            "Executes a bash command only if user permits"
        }

        fn execute(
            &self,
            ctx:&mut crate::tool::tools::Tools::AgentContext,
            args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            let command_str = args.get("command")
                .and_then(|v| v.as_str())
                .ok_or_else(|| anyhow::anyhow!("Missing 'command' argument"))?;
            let args_vec: Vec<String> = command_str.split_whitespace().map(|s| s.to_string()).collect();
            let output = exec_cmnd(args_vec, &ctx.cwd);
            Ok(output)
        }
    }


    fn exec_cmnd(args: Vec<String>, cwd: &std::path::PathBuf) -> String{
        if args.len() == 0{
            return "No commands passed to execute".to_string();
        }
        let output = Command::new(&args[0]).args(&args[1..]).current_dir(cwd).stdin(std::process::Stdio::inherit()).stdout(std::process::Stdio::piped()).stderr(std::process::Stdio::piped()).output();
        match output {
            Ok(output) => {
                let stdout = String::from_utf8_lossy(&output.stdout).to_string();
                let stderr = String::from_utf8_lossy(&output.stderr).to_string();
                if !stdout.is_empty() && !stderr.is_empty() {
                    format!("STDOUT:\n{}\nSTDERR:\n{}", stdout, stderr)
                } else if !stdout.is_empty() {
                    stdout
                } else if !stderr.is_empty() {
                    format!("STDERR:\n{}", stderr)
                } else {
                    format!("Command executed with exit code: {}", output.status.code().unwrap_or(-1))
                }
            }
            Err(e) => {
                format!("Failed to execute command: {}", e)
            }
        }
    }
    
}
```

### `src/tool/Create_Dir.rs`

- 1,898 bytes; 57 lines; SHA-256 `63272e7c0fa8d08b51c20e8feeec23ad8c2736882c4c112396d36fc729d5e416`.

```rust
pub mod create_dir{
    use std::{fs, path::PathBuf};

use crate::tool::tools::Tools::{AgentContext, Tool};
use anyhow::anyhow;
use path_clean::clean;

    // Will create dir if file at the end of dir path then the file wont be created
    pub fn create_dir(cwd:&PathBuf,ws:&PathBuf,target:&str) -> String{
        let mut target_path = clean(cwd.join(PathBuf::from(&target)));
        println!("{:?} {:?}",cwd,target_path);
        if !target_path.starts_with(&ws){
            return format!("Path {} does not Exist!",target);
        }
        if target_path.exists(){
            return format!("Path {} already Exists!",target)
        }
        if target_path.is_file(){
            target_path = target_path.parent().unwrap().to_path_buf();
        }
        if target_path.iter().last().unwrap().to_str().unwrap().find(".").unwrap_or(0) > 0{
            target_path = target_path.parent().unwrap().to_path_buf();
        };
        let k = match fs::create_dir_all(&target_path){
            Err(_) => &format!("Failed to create dir: {}",target),
            _ => ""
        };
        if !k.is_empty(){
            return k.to_string();
        }
        format!("Created dir: {}",target)
    }

pub struct mkdir;


impl Tool for mkdir{
    fn name(&self) -> &'static str {
        "create_dir"
    }
    fn description(&self) -> &'static str {
        "Creates the directories provided in the path,i.e similar to mkdir -p ,if the last entry in path contains an extention(i.e is a file) then that file wont be created however rest of directories required would be created"
    }
    fn execute(
        &self,
        ctx:&mut AgentContext,
        args: serde_json::Value,
    ) -> anyhow::Result<String>
    {
        let tgt = args.get("path").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing path"))?;
        Ok(create_dir(&ctx.cwd,&ctx.workspace, tgt))
    }

}


}
```

### `src/tool/Create_File.rs`

- 1,952 bytes; 62 lines; SHA-256 `2dc3bc129e264bf43e2a11a38c64fd16f62db8b550a646a50ee7655b0adcbd37`.

```rust
pub mod create_file{
    use std::{fs, path::PathBuf};

use anyhow::anyhow;

use path_clean::clean;
use crate::tool::{Create_Dir::create_dir::create_dir, tools::Tools::{AgentContext, Tool}};

    // Creates the dir and file if not exists and writes content to the file can be used for rewritting a file as well[Conditions managed internally]
    pub fn create_file(cwd:&PathBuf,ws:&PathBuf,target:&str,content:&str) -> String{
    let target_path = clean(cwd.join(PathBuf::from(&target)));

       if !target_path.starts_with(&cwd){
            return format!("Path {} does not Exist!",&target);
        }
        if !target_path.exists(){
            let k = create_dir(cwd, ws,&target[..]);
            if !k.starts_with("Created dir"){
                return k;
            }
        }
        if target_path.is_dir(){
          return format!("{} is not a File!",target);
        }
        let k = match fs::write(target_path, content){
            Err(_) => "Dir path created but something went wrong",
            _ => ""
        };
        if !k.is_empty(){
            return k.to_string();
        }
        format!("File {} created and written to",target)
    }

    pub struct touch;

    impl Tool for touch{

        fn name(&self) -> &'static str {
            "create_file"
        }
        fn description(&self) -> &'static str {
            "Creates the file with file contents provided alongside creation of intermediary directories in the path,"
        }
        fn execute(
        &self,
        ctx:&mut AgentContext,
        args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            let tgt = args.get("path").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing path"))?;
            let content = args.get("content").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing content"))?;
            Ok(create_file(&ctx.cwd, &ctx.workspace,tgt,content))
        }

    }





}
```

### `src/tool/FIND.rs`

- 1,634 bytes; 71 lines; SHA-256 `f3b4edd4cae9eafc0228e67a46193c65799ed65dcf90176fc6d03f01b2d4952b`.

```rust
pub mod find{

use anyhow::{Result, anyhow, bail};
use std::path::{Path, PathBuf};
use walkdir::WalkDir;

use crate::tool::tools::Tools::{AgentContext, Tool};

pub fn find_file(
    cwd: &PathBuf,
    ws:&PathBuf,
    target: &str,
) -> Result<String> {

    let cwd = cwd.canonicalize()?;

    let mut out = String::new();

    for entry in WalkDir::new(&cwd)
        .follow_links(false)
        .into_iter()
        .filter_map(Result::ok)
    {
        let path = entry.path();
        if !path.starts_with(ws){
            continue;
        }

        if entry.file_type().is_file() {
            if let Some(name) = path.file_name().and_then(|s| s.to_str()) {
                if name.contains(target) {
                    let rel = path.strip_prefix(&cwd)?;
                    out.push_str(rel.to_string_lossy().as_ref());
                    out.push('\n');
                }
            }
        }
    }

    if out.is_empty() {
        bail!("No matching files found.");
    }

    Ok(out)
}

    pub struct find;

    impl Tool for find{

        fn name(&self) -> &'static str {
            "find"
        }
        fn description(&self) -> &'static str {
            "Recursivly searches for a target file starting from the cwd"
        }
        fn execute(
        &self,
        ctx: &mut AgentContext,
        args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            let tgt = args.get("target").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing target"))?;
            Ok(find_file(&ctx.cwd,&ctx.workspace, tgt).unwrap_or("Find failed".to_string()))
        }

    }



}
```

### `src/tool/GREP.rs`

- 1,833 bytes; 87 lines; SHA-256 `d2d2b4e9b7df68ceb03e55a892291e49ddf3170e69a8a13526bc13885a269929`.

```rust
pub mod grep{

use anyhow::{Result, anyhow};
use std::fs;
use std::path::PathBuf;
use walkdir::WalkDir;

use crate::tool::tools::Tools::{AgentContext, Tool};

pub fn grep(
    cwd: &PathBuf,
    ws:&PathBuf,
    needle: &str,
) -> Result<String> {

    let cwd = cwd.canonicalize()?;

    let mut out = String::new();

    for entry in WalkDir::new(&cwd)
        .follow_links(false)
        .into_iter()
        .filter_map(Result::ok)
    {
        if !entry.file_type().is_file() {
            continue;
        }

        let path = entry.path();
        if !path.starts_with(ws){
            continue;
        }

        let Ok(contents) = fs::read_to_string(path) else {
            // skip binary files
            continue;
        };

        for (line_no, line) in contents.lines().enumerate() {

            if line.contains(needle) {

                let rel = path.strip_prefix(&cwd)?;

                out.push_str(&format!(
                    "{}:{}:{}\n",
                    rel.display(),
                    line_no + 1,
                    line
                ));
            }
        }
    }

    if out.is_empty() {
        out.push_str("No matches found.");
    }

    Ok(out)
}

    pub struct Grep;

    impl Tool for Grep{

        fn name(&self) -> &'static str {
            "grep"
        }
        fn description(&self) -> &'static str {
            "Recursivly searches for a target string starting from the cwd"
        }
        fn execute(
        &self,
        ctx: &mut AgentContext,
        args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            let tgt = args.get("target").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing target"))?;
            Ok(grep(&ctx.cwd,&ctx.workspace, tgt).unwrap_or("Grep failed".to_string()))
        }

    }




}
```

### `src/tool/List_Dir.rs`

- 1,499 bytes; 48 lines; SHA-256 `9a3af0acb99cc1a9dfc054802e09d4d4b5f123c35c151c32f12f8ffc83ca1a31`.

```rust
pub mod list_dir{
    use std::{fs, os::unix::fs::PermissionsExt, path::PathBuf};

use anyhow::anyhow;

use crate::tool::tools::Tools::{AgentContext, Tool, mode_to_string};


    pub fn list_dir(cwd:&PathBuf,ws:&PathBuf,target:&str) -> String{
        let mut ret = String::new();
        let target_path = cwd.join(PathBuf::from(&target)).canonicalize().unwrap();
        if !target_path.starts_with(ws) || !target_path.exists(){
            return format!("Path {} does not Exist!\n",&target);
        }
        fs::read_dir(target_path).unwrap().for_each(|x|{
            let content = x.unwrap();
            let fullpath = content.path();
            let relative = fullpath.strip_prefix(&cwd).unwrap();
            let meta = content.metadata().unwrap();
            let perm = meta.permissions();
            ret += &format!("{} {} {}B\n",relative.to_str().unwrap(),mode_to_string(perm.mode()),meta.len())
        });
        ret            
    }
pub struct ls;

impl Tool for ls{
    fn name(&self) -> &'static str {
        "list_dir"
    }

    fn description(&self) -> &'static str {
        "List directory contents alongside some file metadata like permissionsand size"
    }

    fn execute(
        &self,
        ctx: &mut AgentContext,
        args: serde_json::Value,
    ) -> anyhow::Result<String>
    {
        let tgt = args.get("path").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing path"))?;
        Ok(list_dir(&ctx.cwd,&ctx.workspace, tgt))
    }

}

}
```

### `src/tool/mod.rs`

- 255 bytes; 14 lines; SHA-256 `71ff34a04239a02a46feb78739e1c24598d1eca7a1c728e387d5ffaa7a20a7db`.

```rust
pub mod List_Dir;
pub mod Create_Dir;
pub mod Cat_File;
pub mod Create_File;
pub mod Write_File;
pub mod Modify_File;
pub mod Remove_Dir;
pub mod Cargo_Call;
pub mod tools;
pub mod Print_WD;
pub mod Change_Dir;
pub mod GREP;
pub mod FIND;
pub mod Command;
```

### `src/tool/Modify_File.rs`

- 2,528 bytes; 83 lines; SHA-256 `10536a2ea488ceea45165484ea337324246a05726a850a1c9538bf315b05b402`.

```rust
pub mod modify_file{
    use std::path::PathBuf;

use serde::Deserialize;

use path_clean::clean;

use crate::tool::{Cat_File::cat_file::cat_file, Create_File::create_file::create_file, Write_File::write_file::_write_file, tools::Tools::{AgentContext, Tool}};

    pub fn modify_file(cwd:&PathBuf,ws:&PathBuf,target:&str,mut changes: Vec<(usize,usize,String)>) -> String{
        
    let target_path = clean(cwd.join(PathBuf::from(&target)));
        if !target_path.exists(){
            let ret = create_file(cwd, ws,&target[..], "");
            if !ret.ends_with("created and written to"){
                return ret;
            }
        }
        changes.sort_by(|x,y|{y.0.cmp(&x.0)});

        let mut buff = cat_file(cwd, ws,&target[..]);
        println!("{buff}");
        if buff.ends_with(" does not Exist!") || buff.ends_with(" is not a file"){
            return buff;
        }
        let (mut removals,mut additions) = ((0,0),(0,0));
        let flen = buff.len();
        for (strt,end,content) in &changes{
            if *end > flen{
                continue;
            }
            removals.0 += end-strt;
            additions.0 += content.len();
            removals.1 = buff[*strt..*end].chars().fold(0, |acc,x| acc+if x == '\n'{1}else{0});
            additions.1 = content.chars().fold(0, |acc,x| acc+if x == '\n'{1}else{0});

            buff.replace_range(*strt..*end, content);
        }

        let k = _write_file(cwd,ws, target, &buff[..]);
        if !k.ends_with(" written to"){
            return k;
        }

        format!("File {} ,Lines -> +{} and -{} ,Chars => +{} and -{} ,modified",target,additions.1,removals.1,additions.0,removals.0)
    }


    pub struct edit;

    #[derive(Deserialize)]
    
    struct Changes{
        path:String,
        changes: Vec<(usize,usize,String)>
    }

    impl Tool for edit{
        fn name(&self) -> &'static str {
            "modify_file"
        }

        fn description(&self) -> &'static str {
            "Used to edt sections of a file using start,end indexes and replacement content,assume that the index values are internally managed to avoid offset changeing after each individual replacement"
        }
        fn execute(
        &self,
        ctx:&mut AgentContext,
        args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            let params: Changes = serde_json::from_value(args)?;
            Ok(modify_file(&ctx.cwd,&ctx.workspace, &params.path,params.changes))
        }
        

    }





}
```

### `src/tool/Print_WD.rs`

- 693 bytes; 39 lines; SHA-256 `aad8f81421bba4e34aee7f964dc07e8f86c1d6bb9188da6a470ac8275e9782db`.

```rust
pub mod print_wd{
    use std::path::PathBuf;

use crate::tool::tools::Tools::{AgentContext, Tool};


pub fn print_wd(cwd:&PathBuf) -> String{
    match std::env::current_dir().unwrap().strip_prefix(&cwd){
        Ok(x) => format!("Current WD: {:?}",x),
        _ => format!("CRITICAL Error!Abort!")
    }
}

pub struct pwd;

impl Tool for pwd{


    fn name(&self) -> &'static str {
        "print_wd"
    }
    fn description(&self) -> &'static str {
        "Prints the current working directory"
    }
    fn execute(
        &self,
        ctx:&mut AgentContext,
        _args: serde_json::Value,
    ) -> anyhow::Result<String>
    {
       anyhow::Ok(print_wd(&ctx.cwd)) 
    }

}




}
```

### `src/tool/Remove_Dir.rs`

- 1,557 bytes; 58 lines; SHA-256 `96fb1721cc89aef3c024a07931ad4443c56d7e42ed6284bdb6bf25c81e9c8b3e`.

```rust
pub mod remove_dir{
    use std::{fs, path::PathBuf};

use anyhow::anyhow;

use crate::tool::tools::Tools::{AgentContext, Tool};



    // Can delete files as well
    pub fn remove_dir(cwd:&PathBuf,ws:&PathBuf, target: &str) -> String {
        // Resolve relative to the sandbox root, not the process cwd.
        let joined = cwd.join(&target);
        let target_path = match joined.canonicalize() {
            Ok(p) => p,
            Err(_) => return format!("Path '{}' does not Exist!", target),
        };
        if !target_path.starts_with(ws) {
            return format!("Path {} does not Exist!",&target);

        }
        let result = if target_path.is_dir() {
            fs::remove_dir_all(&target_path)
        } else {
            fs::remove_file(&target_path)
        };
        match result {
            Ok(_) => format!("Removed '{}'", target),
            Err(e) => format!("Failed to remove '{}': {}", target, e),
        }
    }

    pub struct rm;

    impl Tool for rm{
        fn name(&self) -> &'static str {
            "remove_dir"
        }

        fn description(&self) -> &'static str {
            "Similar to Linux rm -rf used to delete files and directories"
        }
        fn execute(
        &self,
        ctx:&mut AgentContext,
        args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            let tgt = args.get("path").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing path"))?;
            Ok(remove_dir(&ctx.cwd,&ctx.workspace, tgt))
        }
        

    }



}
```

### `src/tool/tools.rs`

- 4,159 bytes; 159 lines; SHA-256 `3ecfe151cd2a11c45e300ad9db0c4ba9d81e1c8df5018b5868c54d92edc68ac2`.

```rust
pub mod Tools{
    use std::{collections::HashMap, path::PathBuf};

use crate::tool::{Cargo_Call::cargo_call::cargo, Cat_File::cat_file::cat, Change_Dir::change_dir::cd, Command::command::Bash, Create_Dir::create_dir::mkdir, Create_File::create_file::touch, FIND::find::find, GREP::grep::Grep, List_Dir::list_dir::ls, Modify_File::modify_file::edit, Print_WD::print_wd::pwd, Remove_Dir::remove_dir::rm, Write_File::write_file::write_file};


pub struct AgentContext {
    /// Immutable sandbox root
    pub workspace: PathBuf,
    /// Mutable current working directory
    pub cwd: PathBuf,
}

impl AgentContext{
    pub fn new(ws:PathBuf) ->Self{
        Self { workspace: ws.clone(), cwd: ws}
    }

}


pub trait Tool {
    fn name(&self) -> &'static str;
    
    fn description(&self) -> &'static str;

    fn execute(
        &self,
        ctx:&mut AgentContext,
        args: serde_json::Value,
    ) -> anyhow::Result<String>;
}


pub struct ToolRegistry {
    ctx: AgentContext,
    tools: HashMap<String, Box<dyn Tool>>,
}

impl ToolRegistry {
    pub fn new(ws:&PathBuf) -> anyhow::Result<Self> {
        let ws = ws.canonicalize()?;

        Ok(Self {
            ctx: AgentContext {
                workspace: ws.clone(),
                cwd: ws,
            },
            tools: HashMap::new(),
        })
    }

    pub fn get_all(&self) -> String{
        let mut buff = String::new();
        self.tools.iter().for_each(|x| {
            buff += x.0.as_str();
            buff += " ";
        });

        buff.trim().to_string()
    }


    pub fn register<T: Tool + 'static>(
        &mut self,
        tool: T,
    ) {
        self.tools
            .insert(tool.name().to_string(), Box::new(tool));
    }

    pub fn execute(
        &mut self,
        name: &str,
        args: serde_json::Value,
    ) -> anyhow::Result<String> {

        let tool = self
            .tools
            .get(name)
            .ok_or_else(|| anyhow::anyhow!("Unknown tool"))?;

        tool.execute(&mut self.ctx,args)
    }
}


    pub fn mode_to_string(mode: u32) -> String {
        let mut s = String::with_capacity(10);
        s.push(match mode & 0o170000 {
            0o100000 => '-', // Regular file
            0o040000 => 'd', // Directory
            0o120000 => 'l', // Symlink
            0o020000 => 'c', // Character device
            0o060000 => 'b', // Block device
            0o010000 => 'p', // FIFO/Pipe
            0o140000 => 's', // Socket
            _ => '?',
        });
        const BITS: &[(u32, char)] = &[
            (0o400, 'r'), (0o200, 'w'), (0o100, 'x'),
            (0o040, 'r'), (0o020, 'w'), (0o010, 'x'),
            (0o004, 'r'), (0o002, 'w'), (0o001, 'x'),
        ];
        for &(bit, ch) in BITS {
            s.push(if mode & bit != 0 { ch } else { '-' });
        }
        if mode & 0o4000 != 0 {
            s.replace_range(3..4, if mode & 0o100 != 0 { "s" } else { "S" });
        }
        if mode & 0o2000 != 0 {
            s.replace_range(6..7, if mode & 0o010 != 0 { "s" } else { "S" });
        }
        if mode & 0o1000 != 0 {
            s.replace_range(9..10, if mode & 0o001 != 0 { "t" } else { "T" });
        }
        s
    }

    pub fn estimate_tokens(s: &str) -> usize {
        (s.len() + 3) / 4
    }

    pub fn truncate_head_tail(s: &str, head: usize, tail: usize) -> String {
        let lines: Vec<_> = s.lines().collect();

        if lines.len() <= head + tail {
            return lines.join("\n");
        }

        let mut out = String::new();

        out.push_str(&lines[..head].join("\n"));
        out.push_str("\n\n... OUTPUT TRUNCATED ...\n\n");
        out.push_str(&lines[lines.len()-tail..].join("\n"));

        out
    }


    pub fn insert_tools(reg: &mut ToolRegistry){
        reg.register(cargo); 
        reg.register(cat); 
        reg.register(cd); 
        reg.register(mkdir); 
        reg.register(touch); 
        reg.register(find); 
        reg.register(Grep); 
        reg.register(ls); 
        reg.register(edit); 
        reg.register(pwd); 
        reg.register(rm); 
        reg.register(write_file); 
        reg.register(Bash);

    }


}
```

### `src/tool/Write_File.rs`

- 1,658 bytes; 51 lines; SHA-256 `76781410d2826a91ec1b4d382a96109f9633f992f1ad3c1554577fbaf8e722c9`.

```rust
pub mod write_file{
    use std::{fs::write, path::PathBuf};

use crate::tool::{Create_Dir::create_dir::create_dir, tools::Tools::{AgentContext, Tool}};

use anyhow::anyhow;
use path_clean::clean; 
    pub fn _write_file(cwd:&PathBuf,ws:&PathBuf,target: &str,content:&str) -> String{
    let target_path = clean(cwd.join(PathBuf::from(&target)));

       if !target_path.starts_with(ws){
            return format!("Path {} does not Exist!",&target);
        }
        if !target_path.exists(){
            let k = create_dir(cwd, ws,&target[..]);
            if !k.starts_with("Created dir"){
                return k;
            }
        }
        if target_path.is_dir(){
          return format!("{} is not a File!",target);
        }
        
        write(target_path, content).unwrap();
        format!("File {} written to",target)
    }

    pub struct write_file;

    impl Tool for write_file{

        fn name(&self) -> &'static str {
            "write_file"
        }
        fn description(&self) -> &'static str {
            "Creates the file with file contents provided alongside creation of intermediary directories in the path,simiar to tool create_file"
        }
        fn execute(
        &self,
        ctx:&mut AgentContext,
        args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            let tgt = args.get("path").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing path"))?;
            let content = args.get("content").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing content"))?;
            Ok(_write_file(&ctx.cwd,&ctx.workspace, tgt,content))
        }

    }

}
```

### `test/l/n/5.txt`

- 26 bytes; 1 lines; SHA-256 `605fb42311ada756e517ced0f346312c184d81e67a467b1bba2f4f04d799bc52`.

```text
bye bye sekai i am kjasbku
```

### `test/q/p/1.txt`

- 9 bytes; 1 lines; SHA-256 `bbe571c8b767d648b65419743dfe851def6f85469edb934e7bf79b2c99765589`.

```text
gibberish
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 40,162 bytes; 1,597 lines; SHA-256 `a850633b4b7fb53240b9748d142ff638e2bb6a75177fc90d72f0f9a1060e774e`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "ArguZ"
version = "0.1.0"
dependencies = [
 "anyhow",
 "grep-printer",
 "grep-regex",
 "grep-searcher",
 "path-clean",
 "reqwest",
 "serde",
 "serde_json",
 "walkdir",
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
name = "anyhow"
version = "1.0.103"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2a4385e2e34eb35d6b3efe798b9eb88096925d87726c0798709bf56d9ed84af3"

[[package]]
name = "atomic-waker"
version = "1.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1505bd5d3d116872e7271a6d4e16d81d0c8570876c8de68093a09ac269d8aac0"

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
name = "bstr"
version = "1.12.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5cee35f73844aa3014bb606320a6c1f010249dbdf43342fe54b5a4f6a8ed4b79"
dependencies = [
 "memchr",
 "regex-automata",
 "serde_core",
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
name = "cc"
version = "1.2.67"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e17dd265a7d0f31ef544e1b20e03add05d3b45b491b633b10d67145d2acc1a38"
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
name = "displaydoc"
version = "0.2.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ac70aa55017e108007fbaf5aa0f54b021c98f92ff8af59d42eda9da96e3dd4f"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]

[[package]]
name = "encoding_rs"
version = "0.8.35"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "75030f3c4f45dafd7586dd6780965a8c7e8e285a5ecb86713e63a79c5b2766f3"
dependencies = [
 "cfg-if",
]

[[package]]
name = "encoding_rs_io"
version = "0.1.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1cc3c5651fb62ab8aa3103998dade57efdd028544bd300516baa31840c252a83"
dependencies = [
 "encoding_rs",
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
name = "fnv"
version = "1.0.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3f9eec918d3f24069decb9af1554cad7c880e2da24a9afd88aca000531ab82c1"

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
name = "futures-channel"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "07bbe89c50d7a535e539b8c17bc0b49bdb77747034daa8087407d655f3f7cc1d"
dependencies = [
 "futures-core",
 "futures-sink",
]

[[package]]
name = "futures-core"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7e3450815272ef58cec6d564423f6e755e25379b217b0bc688e295ba24df6b1d"

[[package]]
name = "futures-io"
version = "0.3.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cecba35d7ad927e23624b22ad55235f2239cfa44fd10428eecbeba6d6a717718"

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
 "futures-io",
 "futures-sink",
 "futures-task",
 "memchr",
 "pin-project-lite",
 "slab",
]

[[package]]
name = "getrandom"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ff2abc00be7fca6ebc474524697ae276ad847ad0a6b3faa4bcb027e9a4614ad0"
dependencies = [
 "cfg-if",
 "libc",
 "wasi",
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
name = "grep-matcher"
version = "0.1.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "36d7b71093325ab22d780b40d7df3066ae4aebb518ba719d38c697a8228a8023"
dependencies = [
 "memchr",
]

[[package]]
name = "grep-printer"
version = "0.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c112110ae4a891aa4d83ab82ecf734b307497d066f437686175e83fbd4e013fe"
dependencies = [
 "bstr",
 "grep-matcher",
 "grep-searcher",
 "log",
 "serde",
 "serde_json",
 "termcolor",
]

[[package]]
name = "grep-regex"
version = "0.1.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ce0c256c3ad82bcc07b812c15a45ec1d398122e8e15124f96695234db7112ef"
dependencies = [
 "bstr",
 "grep-matcher",
 "log",
 "regex-automata",
 "regex-syntax",
]

[[package]]
name = "grep-searcher"
version = "0.1.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac63295322dc48ebb20a25348147905d816318888e64f531bfc2a2bc0577dc34"
dependencies = [
 "bstr",
 "encoding_rs",
 "encoding_rs_io",
 "grep-matcher",
 "log",
 "memchr",
 "memmap2",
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
version = "0.17.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ed5909b6e89a2db4456e54cd5f673791d7eca6732202bbf2a9cc504fe2f9b84a"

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
 "socket2",
 "system-configuration",
 "tokio",
 "tower-service",
 "tracing",
 "windows-registry",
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
 "hashbrown",
]

[[package]]
name = "ipnet"
version = "2.12.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d98f6fed1fde3f8c21bc40a1abb88dd75e67924f9cffc3ef95607bad8017f8e2"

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
name = "log"
version = "0.4.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ceec5bc11778974d1bcb055b18002eba7f4b3518b6a0081b3af5f21666da9ad"

[[package]]
name = "memchr"
version = "2.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf8baf1c55e62ffcace7a9f06f4bd9cd3f0c4beb022d3b367256b91b87513d98"

[[package]]
name = "memmap2"
version = "0.9.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d1219ed1b7f229ee7104d281dd01d6802fe28bb6e95d292942c4daacdeb798c0"
dependencies = [
 "libc",
]

[[package]]
name = "mime"
version = "0.3.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6877bb514081ee2a7ff5ef9de3281f14a4dd4bceac4c09388074a6b5df8a139a"

[[package]]
name = "mio"
version = "1.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "30d65c71f1ce40ab09135ce117d742b9f8a19ff91a41a8b57ed50bc2de59c427"
dependencies = [
 "libc",
 "wasi",
 "windows-sys 0.61.2",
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
 "syn",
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
name = "path-clean"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "17359afc20d7ab31fdb42bb844c8b3bb1dabd7dcf7e68428492da7f16966fcef"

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
name = "proc-macro2"
version = "1.0.106"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8fd00f0bb2e90d81d1044c2b32617f68fcb9fa3bb7640c23e9c748e53fb30934"
dependencies = [
 "unicode-ident",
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
version = "6.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8dcc9c7d52a811697d2151c701e0d08956f92b0e24136cf4cf27b57a6a0d9bf"

[[package]]
name = "regex-automata"
version = "0.4.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1f388202e4b80542a0921078cc23b6333bcf1409c1e3f86404cae4766a6131db"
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
name = "reqwest"
version = "0.12.28"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "eddd3ca559203180a307f12d114c268abf583f59b03cb906fd0b3ff8646c1147"
dependencies = [
 "base64",
 "bytes",
 "encoding_rs",
 "futures-channel",
 "futures-core",
 "futures-util",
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
 "rustls-pki-types",
 "serde",
 "serde_json",
 "serde_urlencoded",
 "sync_wrapper",
 "tokio",
 "tokio-native-tls",
 "tower",
 "tower-http",
 "tower-service",
 "url",
 "wasm-bindgen",
 "wasm-bindgen-futures",
 "web-sys",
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
name = "rustix"
version = "1.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6fe4565b9518b83ef4f91bb47ce29620ca828bd32cb7e408f0062e9930ba190"
dependencies = [
 "bitflags",
 "errno",
 "libc",
 "linux-raw-sys",
 "windows-sys 0.61.2",
]

[[package]]
name = "rustls"
version = "0.23.42"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3c54fcab019b409d04215d3a17cb438fd7fbf192ee61461f20f4fe18704bc138"
dependencies = [
 "once_cell",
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
name = "schannel"
version = "0.1.29"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "91c1b7e4904c873ef0710c1f407dde2e6287de2bebc1bbbf7d430bb7cbffd939"
dependencies = [
 "windows-sys 0.61.2",
]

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
 "syn",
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
name = "shlex"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8fadd59c855ef2080decdef8ff161eb6661b86933c9d82e5ba29dc602a55aba"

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
name = "subtle"
version = "2.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "13c2bddecc57b384dee18652358fb23172facb8a2c51ccc10d74c157bdea3292"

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
 "syn",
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
name = "tempfile"
version = "3.27.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32497e9a4c7b38532efcdebeef879707aa9f794296a4f0244f6f69e9bc8574bd"
dependencies = [
 "fastrand",
 "getrandom 0.4.3",
 "once_cell",
 "rustix",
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
name = "tinystr"
version = "0.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c8323304221c2a851516f22236c5722a72eaa19749016521d6dff0824447d96d"
dependencies = [
 "displaydoc",
 "zerovec",
]

[[package]]
name = "tokio"
version = "1.52.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8fc7f01b389ac15039e4dc9531aa973a135d7a4135281b12d7c1bc79fd57fffe"
dependencies = [
 "bytes",
 "libc",
 "mio",
 "pin-project-lite",
 "socket2",
 "windows-sys 0.61.2",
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
name = "unicode-ident"
version = "1.0.24"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6e4313cd5fcd3dad5cafa179702e2b244f760991f45397d14d4ebf38247da75"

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
name = "vcpkg"
version = "0.2.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "accd4ea62f7bb7a82fe23066fb0957d48ef677f6eeb8215f372f52e48bb32426"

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
name = "wasm-bindgen"
version = "0.2.126"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4b067c0c11094aef6b7a801c1e34a26affafdf3d051dba08456b868789aaf9a4"
dependencies = [
 "cfg-if",
 "once_cell",
 "rustversion",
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
 "syn",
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
name = "winapi-util"
version = "0.1.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c2a7b1c03c876122aa43f3020e6c3c3ee5c05081c9a00739faf7503aeba10d22"
dependencies = [
 "windows-sys 0.61.2",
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
name = "writeable"
version = "0.6.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ffae5123b2d3fc086436f8834ae3ab053a283cfac8fe0a0b8eaae044768a4c4"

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
 "syn",
 "synstructure",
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
 "syn",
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
 "syn",
]

[[package]]
name = "zmij"
version = "1.0.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b8848ee67ecc8aedbaf3e4122217aff892639231befc6a1b58d29fff4c2cabaa"
```
