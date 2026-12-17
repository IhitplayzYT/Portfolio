# SystemX — Project context archive

> Generated 2026-12-18 from `Projects/SystemX`. Complete included text files are embedded below.

## Project metadata

- Name: `SystemX`
- Greek sin: beta
- Era: I — The Primordial Sins
- Sin: Beta
- Subtitle: A Rust document-ingestion and local-model agent project with chunking, a persistent vector store, and workspace tools.
- Description: SystemX ingests PDF, DOCX, spreadsheet, CSV, HTML, and text sources, applies configurable chunkers, stores embeddings and text in sled, then starts an Ollama-backed agent with retrieval and local workspace tools. The vector store includes cosine top-k, metadata filtering, BM25 keyword search, and normalized hybrid retrieval methods.
- GitHub repository: https://github.com/IhitplayzYT/SystemX
- Technology stack: Rust, Tokio, Ollama, sled, RAG, BM25, Document Ingestion
- Source directory: `Projects/SystemX/`
- Included readable files: 50 (216,446 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
SystemX/
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/chunker/
  src/chunker/char.rs
  src/chunker/chunker.rs
  src/chunker/colon.rs
  src/chunker/line.rs
  src/chunker/mod.rs
  src/chunker/nchar.rs
  src/chunker/nline.rs
  src/chunker/npara.rs
  src/chunker/nword.rs
  src/chunker/para.rs
  src/chunker/semantic.rs
  src/chunker/sentence.rs
  src/chunker/word.rs
  src/helper.rs
  src/ingestors/
  src/ingestors/Docs.rs
  src/ingestors/Excel_Csv.rs
  src/ingestors/Html.rs
  src/ingestors/Ingestor.rs
  src/ingestors/mod.rs
  src/ingestors/Pdf.rs
  src/main.rs
  src/model/
  src/model/agent.rs
  src/model/mod.rs
  src/tools/
  src/tools/Cargo_Call.rs
  src/tools/Cat_File.rs
  src/tools/Change_Dir.rs
  src/tools/Command.rs
  src/tools/Create_Dir.rs
  src/tools/Create_File.rs
  src/tools/FIND.rs
  src/tools/GREP.rs
  src/tools/Html.rs
  src/tools/List_Dir.rs
  src/tools/mod.rs
  src/tools/Modify_File.rs
  src/tools/Print_WD.rs
  src/tools/Rag_tools.rs
  src/tools/Remove_Dir.rs
  src/tools/tools.rs
  src/tools/Write_File.rs
  src/vstore/
  src/vstore/embed.rs
  src/vstore/mod.rs
  src/vstore/vstore.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 190,931 bytes across files.
- `target/` — pruned directory; 1,355,757,633 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# SystemX

A sophisticated AI agent framework for document processing, retrieval-augmented generation (RAG), and tool-based autonomous execution. SystemX enables intelligent document analysis and interaction through local LLM integration (Ollama).

## Features

- **Multi-Format Document Ingestion**: Support for PDF, DOCX, Excel, CSV, HTML, and plain text files
- **Advanced Chunking Strategies**: Word, line, paragraph, sentence, semantic, and custom N-based chunking
- **Vector Storage**: Local embedded database using sled for persistent vector storage
- **Multiple Embedding Methods**: Semantic, Cluster, TF-IDF, and Graph-based embeddings
- **AI Agent with Tool Execution**: Autonomous agent capable of executing file operations and commands
- **Hybrid Retrieval**: Combines semantic similarity with BM25 keyword search
- **RAG Tools**: Specialized tools for retrieval-augmented generation workflows
- **User Permission System**: Safe command execution with user confirmation

## Why SystemX?

SystemX addresses the need for a local, privacy-preserving AI agent that can:
- Process and understand large document collections
- Retrieve relevant information using multiple search strategies
- Execute file system operations autonomously
- Work entirely offline with local LLM models
- Provide transparent tool usage with user oversight

## Dependencies

SystemX requires the following Rust dependencies:

```toml
regex = "1.10"
sled = "0.34"
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
bincode = "1.3"
tokio = { version = "1.0", features = ["full"] }
uuid = { version = "1.0", features = ["v4"] }
anyhow = "1"
path-clean = "1"
walkdir = "2"
grep-searcher = "0.1"
grep-regex = "0.1"
grep-printer = "0.2"
reqwest = { version = "0.12", features = ["blocking", "json"] }
scraper = "0.24"
pdf-extract = "0.8"
zip = "4"
quick-xml = "0.38"
calamine = "0.31"
csv = "1.3"
```

### External Requirements

- **Ollama**: Local LLM server (default: http://localhost:11434)
- **Rust**: Edition 2024 or later

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SystemX
```

2. Install Ollama and pull a model (e.g., llama3.2):
```bash
ollama pull llama3.2
```

3. Build the project:
```bash
cargo build --release
```

## Usage

### Basic Usage

```bash
cargo run -- --query="your question" --sysprompt="You are a helpful assistant" --srcdir="./documents"
```

### Command Line Arguments

| Argument | Short | Description | Default |
|----------|-------|-------------|---------|
| `--help` | `-h` | Show help message | - |
| `--debug` | `-d` | Enable debug mode | false |
| `--srcdir=PATH` | - | Source directory to process | - |
| `--srcfile=PATH` | - | Specific source file to process | - |
| `--chunker=TYPE` | `-s` | Chunking strategy | line |
| `--query=TEXT` | `-q` | Query/question for the agent | - |
| `--context=PATH` | `-c` | Context file path | - |
| `--model=NAME` | `-m` | Ollama model name | llama3.2 |
| `--temp=FLOAT` | `-t` | Temperature (0.0-2.0) | 0.4 |
| `--vdim=SIZE` | `-n` | Vector embedding dimensions | 384 |
| `--vstore=PATH` | `-v` | Vector store path | ./data/vstore |
| `--collection=NAME` | - | Collection name | document_chunks |
| `--embed-model=TYPE` | `-e` | Embedding method | semantic |
| `--winlen=SIZE` | `-w` | Window length for cluster embedding | 3 |
| `--url=URL` | `-u` | Ollama endpoint URL | http://localhost:11434 |
| `--min=SIZE` | - | Minimum context tokens | 0 |
| `--max=SIZE` | - | Maximum context tokens (0=unbounded) | 100000 |
| `--maxout=SIZE` | - | Maximum output tokens | 8192 |
| `--root=PATH` | - | Root directory for agent | current dir |
| `--steps=COUNT` | `-s` | Maximum agent steps | 20 |
| `--memory=PATH` | - | Memory file path | - |
| `--sysprompt=TEXT` | - | System prompt for agent | - |

### Chunking Strategies

- `word` - Chunk by words
- `line` - Chunk by lines (default)
- `para` - Chunk by paragraphs
- `sentence` - Chunk by sentences
- `colon` - Chunk by colons
- `semantic` - Semantic chunking
- `char(X)` - Chunk by character X
- `nchar(C,N)` - N characters with delimiter C
- `nline(N)` - N lines per chunk
- `npara(N)` - N paragraphs per chunk
- `nword(N)` - N words per chunk

### Embedding Methods

- `semantic` - Semantic embedding with positional bias
- `cluster` - Co-occurrence cluster embedding
- `tf-idf` / `tfidf` - TF-IDF based embedding
- `graph` - Word adjacency graph embedding

## Examples

### Example 1: Process a directory of documents

```bash
cargo run -- \
  --query="What are the main topics discussed?" \
  --sysprompt="You are a document analysis assistant" \
  --srcdir="./docs" \
  --chunker="paragraph" \
  --embed-model="semantic"
```

### Example 2: Process a specific file with custom chunking

```bash
cargo run -- \
  --query="Summarize the key points" \
  --sysprompt="You are a helpful summarizer" \
  --srcfile="./report.pdf" \
  --chunker="nline(10)" \
  --vdim=512
```

### Example 3: Use cluster embedding with custom window

```bash
cargo run -- \
  --query="Find related concepts" \
  --sysprompt="You are a research assistant" \
  --srcdir="./papers" \
  --chunker="sentence" \
  --embed-model="cluster" \
  --winlen=5
```

### Example 4: Debug mode with verbose output

```bash
cargo run -- \
  --debug \
  --query="Analyze the code structure" \
  --sysprompt="You are a code reviewer" \
  --srcdir="./src" \
  --chunker="line"
```

### Example 5: Custom Ollama configuration

```bash
cargo run -- \
  --query="Explain the architecture" \
  --sysprompt="You are a technical writer" \
  --srcdir="./docs" \
  --url="http://localhost:11434" \
  --model="llama3.2" \
  --temp=0.7
```

## Architecture

### Core Components

1. **Chunker Module** (`src/chunker/`): Various text chunking strategies
2. **Ingestors Module** (`src/ingestors/`): Document format parsers
3. **Model Module** (`src/model/`): AI agent and LLM integration
4. **Tools Module** (`src/tools/`): File system and utility tools
5. **VStore Module** (`src/vstore/`): Vector storage and retrieval
6. **Helper Module** (`src/helper.rs`): CLI argument parsing and utilities

### Available Tools

The agent has access to the following tools:
- `cargo` - Execute cargo commands
- `cat` - Read file contents
- `cd` - Change directory
- `mkdir` - Create directory
- `touch` - Create file
- `find` - Find files
- `grep` - Search in files
- `ls` - List directory contents
- `edit` - Modify file
- `pwd` - Print working directory
- `rm` - Remove directory
- `write_file` - Write to file
- `Bash` - Execute shell commands (with permission)
- `Get_html` - Fetch HTML content
- `Get_html_selectors` - Extract HTML elements
- RAG tools for vector search

## Vector Storage

SystemX uses sled as the embedded database for vector storage. The vector store supports:
- Insertion of single or batch vectors with metadata
- Cosine similarity search
- Metadata filtering
- BM25 keyword retrieval
- Hybrid retrieval (semantic + keyword)
- CRUD operations

## License

GPL-3.0-only - See LICENSE file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust conventions (warnings are acceptable during development)
- New features include tests
- Documentation is updated accordingly

## Notes

- The project uses Rust 2024 edition
- Compiler warnings about naming conventions (non_snake_case) are acceptable and do not affect functionality
- The agent requires user confirmation for command execution
- Vector embeddings are generated locally without external API calls

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 70,984 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.rs`
- 3: `pub mod Helper {`
- 10: `const DBG_STR: &str = "Usage";`
- 11: `pub const OK: i32 = 0;`
- 12: `pub const ERR: i32 = 1;`
- 13: `pub const END_POINT:&str = "http://localhost:11434";`
- 14: `pub const MODEL:&str = "llama3.2";`
- 15: `pub const VSTORE_N: &str = "./data/vstore";`
- 16: `pub const COLLECTION_N: &str = "document_chunks";`
- 17: `pub const T_MIN:usize = 0;`
- 18: `pub const T_MAX:usize = 100000;`
- 19: `pub const TO_MAX:usize = 8192;`
- 20: `pub const STEPS:usize = 20;`
- 23: `pub struct CLI {`
- 45: `impl CLI {`
- 46: `pub fn new() -> CLI {`
- 70: `pub fn Parse_Args(&mut self) {`
- 138: `pub fn Help() {`
- 143: `pub fn unwrap_dirs(mut dirs:Vec<String>,ret: &mut Vec<String>){`

### `src/main.rs`
- 6: `mod chunker;`
- 7: `mod ingestors;`
- 8: `mod model;`
- 9: `mod tools;`
- 10: `mod vstore;`
- 11: `mod helper;`
- 16: `async fn main() {`

### `src/chunker/char.rs`
- 1: `pub mod chunk{`
- 3: `pub struct CharChunker{`
- 8: `impl t_Chunk for CharChunker{`
- 10: `fn chunk(&self,txt:&str) -> Vec<Chunk> {`

### `src/chunker/chunker.rs`
- 3: `pub enum Chunker{`
- 17: `impl From<String> for Chunker{`
- 18: `fn from(value: String) -> Self {`
- 51: `pub type Chunk = String;`
- 54: `pub trait t_Chunk {`
- 55: `fn chunk(&self,txt:&str) -> Vec<Chunk>;`

### `src/chunker/colon.rs`
- 1: `pub mod chunk{`
- 3: `pub struct ColonChunker;`
- 5: `impl t_Chunk for ColonChunker{`
- 7: `fn chunk(&self,txt:&str) -> Vec<Chunk> {`

### `src/chunker/line.rs`
- 1: `pub mod chunk{`
- 3: `pub struct LineChunker;`
- 5: `impl t_Chunk for LineChunker{`
- 7: `fn chunk(&self,txt:&str) -> Vec<Chunk> {`

### `src/chunker/mod.rs`
- 1: `pub mod chunker;`
- 2: `pub mod word;`
- 3: `pub mod nword;`
- 4: `pub mod line;`
- 5: `pub mod nline;`
- 6: `pub mod para;`
- 7: `pub mod npara;`
- 8: `pub mod sentence;`
- 9: `pub mod colon;`
- 10: `pub mod char;`
- 11: `pub mod nchar;`
- 12: `pub mod semantic;`

### `src/chunker/nchar.rs`
- 1: `pub mod chunk{`
- 4: `pub struct NCharChunker{`
- 9: `impl Default for NCharChunker{`
- 10: `fn default() -> Self {`
- 16: `impl t_Chunk for NCharChunker{`
- 17: `fn chunk(&self,txt:&str) -> Vec<Chunk> {`

### `src/chunker/nline.rs`
- 1: `pub mod chunk{`
- 4: `pub struct NLineChunker{`
- 8: `impl Default for NLineChunker{`
- 9: `fn default() -> Self {`
- 14: `impl t_Chunk for NLineChunker{`
- 16: `fn chunk(&self,txt:&str) -> Vec<Chunk> {`

### `src/chunker/npara.rs`
- 1: `pub mod chunk{`
- 4: `pub struct NParaChunker{`
- 8: `impl Default for NParaChunker{`
- 9: `fn default() -> Self {`
- 14: `impl t_Chunk for NParaChunker{`
- 16: `fn chunk(&self,txt:&str) -> Vec<Chunk> {`

### `src/chunker/nword.rs`
- 1: `pub mod chunk{`
- 4: `pub struct NWordChunker{`
- 7: `impl Default for NWordChunker{`
- 8: `fn default() -> Self {`
- 14: `impl t_Chunk for NWordChunker{`
- 15: `fn chunk(&self,txt:&str) -> Vec<Chunk> {`

### `src/chunker/para.rs`
- 1: `pub mod chunk{`
- 3: `pub struct ParaChunker;`
- 5: `impl t_Chunk for ParaChunker{`
- 7: `fn chunk(&self,txt:&str) -> Vec<Chunk> {`

### `src/chunker/semantic.rs`
- 1: `pub mod chunk{`
- 6: `pub struct SemanticChunker;`
- 8: `impl t_Chunk for SemanticChunker{`
- 10: `fn chunk(&self,txt:&str) -> Vec<Chunk> {`
- 34: `fn generate_embeddings(sentences: &[&str]) -> Vec<HashMap<String, f32>> {`
- 80: `fn tokenize(text: &str) -> Vec<String> {`
- 87: `fn cosine_similarity(vec1: &HashMap<String, f32>, vec2: &HashMap<String, f32>) -> f32 {`
- 113: `fn group_by_similarity<'a>(sentences: &'a [&str], embeddings: &[HashMap<String, f32>], threshold: f32) -> Vec<Vec<&'a str>> {`

### `src/chunker/sentence.rs`
- 1: `pub mod chunk{`
- 3: `pub struct SentenceChunker;`
- 5: `impl t_Chunk for SentenceChunker{`
- 7: `fn chunk(&self,txt:&str) -> Vec<Chunk> {`

### `src/chunker/word.rs`
- 1: `pub mod chunk{`
- 3: `pub struct WordChunker;`
- 5: `impl t_Chunk for WordChunker{`
- 7: `fn chunk(&self,txt:&str) -> Vec<Chunk> {`

### `src/ingestors/Docs.rs`
- 1: `pub mod docs{`
- 8: `pub fn extract_docx(path: &str) -> String {`
- 46: `pub fn extract_doc(path: &str) -> String {`
- 100: `pub fn extract_document(path: &str) -> String {`

### `src/ingestors/Excel_Csv.rs`
- 1: `pub mod excel_csv{`
- 5: `pub fn extract_csv(path: &str) -> String {`
- 26: `pub fn extract_excel(path: &str) -> String {`

### `src/ingestors/Html.rs`
- 1: `pub mod html{`
- 6: `pub async fn get_url(url: &str) -> String{`
- 11: `pub async fn get_url_selectors(url: &str, selectors: Vec<&str>) -> String {`

### `src/ingestors/Ingestor.rs`
- 1: `pub mod ingestor{`
- 8: `pub async fn ingest(path:&str) -> String{`

### `src/ingestors/mod.rs`
- 1: `pub mod Pdf;`
- 2: `pub mod Docs;`
- 3: `pub mod Html;`
- 4: `pub mod Excel_Csv;`
- 5: `pub mod Ingestor;`

### `src/ingestors/Pdf.rs`
- 1: `pub mod pdf{`
- 3: `pub fn extract_pdf(path: &str) -> String {`

### `src/model/agent.rs`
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
- 170: `pub struct Memory {`
- 174: `impl Memory {`
- 176: `pub fn new() -> Self {`
- 182: `pub fn push_user(`
- 189: `pub fn push_system(`
- 196: `pub fn push_tool(`
- 206: `pub fn push_assistant(`
- 215: `fn unwrap_memory(&self) -> Vec<(&'static str,String)> {`
- 227: `fn to_ollama(&self) -> Vec<OllamaMessage> {`
- 254: `pub enum AgentState {`
- 263: `pub enum Message {`
- 270: `impl Message{`
- 271: `pub fn role(&self) -> &'static str{`
- 284: `pub trait LLM {`
- 285: `fn complete(`
- 291: `fn name(&self) -> &'static str;`
- 293: `pub struct Ollama {`
- 299: `impl Ollama{`
- 300: `pub fn new(ed:Option<String>,model:Option<String>) -> Self{`
- 306: `impl LLM for Ollama {`
- 307: `fn name(&self) -> &'static str {`
- 311: `fn complete(`
- 333: `enum RawResponse {`
- 347: `pub fn parse_ollama_response(content:String) -> anyhow::Result<ModelResponse>{`
- 368: `struct OllamaRequest<'a> {`
- 376: `struct OllamaResponse {`
- 381: `struct OllamaMessage {`
- 386: `pub enum ModelResponse {`

### `src/model/mod.rs`
- 1: `pub mod agent;`

### `src/tools/Cargo_Call.rs`
- 1: `pub mod cargo_call{`
- 8: `pub fn cargo_call(cwd:&PathBuf,ws:&PathBuf,target: &str, args: &Vec<String>) -> String {`
- 52: `pub struct cargo;`
- 54: `impl Tool for cargo{`
- 55: `fn name(&self) -> &'static str {`
- 59: `fn description(&self) -> &'static str {`
- 63: `fn execute(`

### `src/tools/Cat_File.rs`
- 1: `pub mod cat_file{`
- 8: `pub fn cat_file(cwd:&PathBuf,ws: &PathBuf,target:&str) -> String{`
- 19: `pub struct cat;`
- 21: `impl Tool for cat{`
- 22: `fn name(&self) -> &'static str {`
- 25: `fn description(&self) -> &'static str {`
- 28: `fn execute(`

### `src/tools/Change_Dir.rs`
- 1: `pub mod change_dir{`
- 10: `pub fn change_dir(cwd:&mut PathBuf,ws:&PathBuf,target:&str) -> String{`
- 26: `pub struct cd;`
- 28: `impl Tool for cd{`
- 29: `fn name(&self) -> &'static str {`
- 32: `fn description(&self) -> &'static str {`
- 35: `fn execute(`

### `src/tools/Command.rs`
- 1: `pub mod command{`
- 5: `pub struct Bash;`
- 7: `impl Tool for Bash{`
- 8: `fn name(&self) -> &'static str {`
- 12: `fn description(&self) -> &'static str {`
- 16: `fn execute(`
- 32: `fn exec_cmnd(args: Vec<String>, cwd: &std::path::PathBuf) -> String{`

### `src/tools/Create_Dir.rs`
- 1: `pub mod create_dir{`
- 9: `pub fn create_dir(cwd:&PathBuf,ws:&PathBuf,target:&str) -> String{`
- 34: `pub struct mkdir;`
- 37: `impl Tool for mkdir{`
- 38: `fn name(&self) -> &'static str {`
- 41: `fn description(&self) -> &'static str {`
- 44: `fn execute(`

### `src/tools/Create_File.rs`
- 1: `pub mod create_file{`
- 11: `pub fn create_file(cwd:&PathBuf,ws:&PathBuf,target:&str,content:&str) -> String{`
- 36: `pub struct touch;`
- 38: `impl Tool for touch{`
- 40: `fn name(&self) -> &'static str {`
- 43: `fn description(&self) -> &'static str {`
- 46: `fn execute(`

### `src/tools/FIND.rs`
- 1: `pub mod find{`
- 9: `pub fn find_file(`
- 47: `pub struct find;`
- 49: `impl Tool for find{`
- 51: `fn name(&self) -> &'static str {`
- 54: `fn description(&self) -> &'static str {`
- 57: `fn execute(`

### `src/tools/GREP.rs`
- 1: `pub mod grep{`
- 10: `pub fn grep(`
- 62: `pub struct Grep;`
- 64: `impl Tool for Grep{`
- 66: `fn name(&self) -> &'static str {`
- 69: `fn description(&self) -> &'static str {`
- 72: `fn execute(`

### `src/tools/Html.rs`
- 1: `pub mod html{`
- 9: `fn get_url(url: &str) -> String{`
- 15: `fn get_url_selector(url: &str, selectors: Vec<String>) -> String {`
- 32: `pub struct Get_html;`
- 33: `impl Tool for Get_html{`
- 34: `fn description(&self) -> &'static str {`
- 38: `fn name(&self) -> &'static str {`
- 42: `fn execute(`
- 56: `pub struct Get_html_selectors;`
- 59: `struct Selectors{`
- 63: `impl Tool for Get_html_selectors{`
- 64: `fn description(&self) -> &'static str {`
- 68: `fn name(&self) -> &'static str {`
- 72: `fn execute(`
- 87: `pub fn parse_html(body: &str,selectors: Vec<String>) -> String{`
- 103: `pub struct Parse_html;`
- 105: `impl Tool for Parse_html{`
- 106: `fn name(&self) -> &'static str {`
- 110: `fn description(&self) -> &'static str {`
- 114: `fn execute(`

### `src/tools/List_Dir.rs`
- 1: `pub mod list_dir{`
- 9: `pub fn list_dir(cwd:&PathBuf,ws:&PathBuf,target:&str) -> String{`
- 25: `pub struct ls;`
- 27: `impl Tool for ls{`
- 28: `fn name(&self) -> &'static str {`
- 32: `fn description(&self) -> &'static str {`
- 36: `fn execute(`

### `src/tools/mod.rs`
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
- 15: `pub mod Rag_tools;`
- 16: `pub mod Html;`

### `src/tools/Modify_File.rs`
- 1: `pub mod modify_file{`
- 10: `pub fn modify_file(cwd:&PathBuf,ws:&PathBuf,target:&str,mut changes: Vec<(usize,usize,String)>) -> String{`
- 49: `pub struct edit;`
- 53: `struct Changes{`
- 58: `impl Tool for edit{`
- 59: `fn name(&self) -> &'static str {`
- 63: `fn description(&self) -> &'static str {`
- 66: `fn execute(`

### `src/tools/Print_WD.rs`
- 1: `pub mod print_wd{`
- 7: `pub fn print_wd(cwd:&PathBuf) -> String{`
- 14: `pub struct pwd;`
- 16: `impl Tool for pwd{`
- 19: `fn name(&self) -> &'static str {`
- 22: `fn description(&self) -> &'static str {`
- 25: `fn execute(`

### `src/tools/Rag_tools.rs`
- 1: `pub mod rag_tools{`
- 7: `fn retrieve(query:String, vstore: &VectorStore, method:EmbedMethod, vdim:usize, win_len:usize, top_k:usize) -> anyhow::Result<String>{`
- 15: `fn filter_meta(query:String, meta:HashMap<String,String>, vstore: &VectorStore, method:EmbedMethod, vdim:usize, win_len:usize, top_k:usize) -> anyhow::Result<String>{`
- 26: `pub struct Get_top_k{`
- 34: `impl Get_top_k{`
- 35: `pub fn new(embed_model:EmbedMethod,top_k:usize,vdim:usize,win_len:usize) -> Self{`
- 40: `pub fn add_vstore(&mut self,vstorepath:String,collection:String){`
- 48: `impl Tool for Get_top_k{`
- 49: `fn description(&self) -> &'static str {`
- 52: `fn name(&self) -> &'static str {`
- 55: `fn execute(`
- 78: `pub struct Filter_by_metadata{`
- 86: `impl Filter_by_metadata{`
- 87: `pub fn new(embed_model:EmbedMethod,top_k:usize,vdim:usize,win_len:usize) -> Self{`
- 91: `pub fn add_vstore(&mut self,vstorepath:String,collection:String){`
- 99: `impl Tool for Filter_by_metadata{`
- 100: `fn description(&self) -> &'static str {`
- 103: `fn name(&self) -> &'static str {`
- 106: `fn execute(`
- 132: `pub fn get_top_k_default() -> Get_top_k {`
- 136: `pub fn filter_by_metadata_default() -> Filter_by_metadata {`

### `src/tools/Remove_Dir.rs`
- 1: `pub mod remove_dir{`
- 11: `pub fn remove_dir(cwd:&PathBuf,ws:&PathBuf, target: &str) -> String {`
- 33: `pub struct rm;`
- 35: `impl Tool for rm{`
- 36: `fn name(&self) -> &'static str {`
- 40: `fn description(&self) -> &'static str {`
- 43: `fn execute(`

### `src/tools/tools.rs`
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
- 163: `pub fn generate_tool_guide(tools: &ToolRegistry) -> String {`

### `src/tools/Write_File.rs`
- 1: `pub mod write_file{`
- 8: `pub fn _write_file(cwd:&PathBuf,ws:&PathBuf,target: &str,content:&str) -> String{`
- 28: `pub struct write_file;`
- 30: `impl Tool for write_file{`
- 32: `fn name(&self) -> &'static str {`
- 35: `fn description(&self) -> &'static str {`
- 38: `fn execute(`

### `src/vstore/embed.rs`
- 1: `pub mod embed {`
- 5: `pub enum EmbedMethod {`
- 12: `impl From<String> for EmbedMethod{`
- 13: `fn from(value: String) -> Self {`
- 26: `pub fn generate_embedding(text: &str, method: EmbedMethod,vdim:usize,win_len:usize) -> Vec<f32> {`
- 35: `pub fn semantic_embedding(text: &str,vdim:usize) -> Vec<f32> {`
- 67: `pub fn cluster_embedding(text: &str,vdim:usize,window_size:usize) -> Vec<f32> {`
- 116: `pub fn tfidf_embedding(text: &str,vdim:usize) -> Vec<f32> {`
- 151: `pub fn graph_embedding(text: &str,vdim:usize) -> Vec<f32> {`
- 197: `fn normalize(vec: &mut [f32]) {`
- 206: `fn pad(vec: &mut Vec<f32>, target_dim: usize) {`
- 210: `fn cosine_similarity(a: &[f32], b: &[f32]) -> f32 {`
- 225: `pub fn hybrid_embedding(text: &str, weights: &[(EmbedMethod, f32)],vdim:usize,win_len:Option<usize>) -> Vec<f32> {`

### `src/vstore/mod.rs`
- 1: `pub mod vstore;`
- 2: `pub mod embed;`

### `src/vstore/vstore.rs`
- 1: `pub mod Vstore{`
- 11: `pub struct VectorStoreConfig {`
- 16: `impl Default for VectorStoreConfig {`
- 17: `fn default() -> Self {`
- 26: `pub struct VectorStore {`
- 34: `impl Default for VectorStore{`
- 35: `fn default() -> Self {`
- 40: `impl VectorStore {`
- 41: `pub fn new(config: VectorStoreConfig) -> Result<Self, Box<dyn std::error::Error>> {`
- 58: `pub fn from_path(path: &str) -> Result<Self, Box<dyn std::error::Error>> {`
- 67: `pub fn insert(`
- 96: `pub fn insert_batch(`
- 125: `pub fn get(&self, id: &str) -> Result<Option<Vec<f32>>, Box<dyn std::error::Error>> {`
- 135: `pub fn get_metadata(&self, id: &str) -> Result<Option<HashMap<String, serde_json::Value>>, Box<dyn std::error::Error>> {`
- 145: `pub fn get_text(&self, id: &str) -> Result<Option<String>, Box<dyn std::error::Error>> {`
- 154: `pub fn get_top_k(`
- 179: `pub fn search_with_metadata_filter(`
- 218: `pub fn delete(&self, id: &str) -> Result<(), Box<dyn std::error::Error>> {`
- 226: `pub fn delete_batch(&self, ids: Vec<String>) -> Result<(), Box<dyn std::error::Error>> {`
- 236: `pub fn update(`
- 256: `pub fn count(&self) -> Result<usize, Box<dyn std::error::Error>> {`
- 260: `pub fn clear(&self) -> Result<(), Box<dyn std::error::Error>> {`
- 268: `pub fn recreate_collection(&self) -> Result<(), Box<dyn std::error::Error>> {`
- 273: `pub fn semantic_retrieval(`
- 282: `pub fn keyword_retrieval(`
- 324: `pub fn hybrid_retrieval(`
- 378: `fn calculate_corpus_stats(&self) -> Result<CorpusStats, Box<dyn std::error::Error>> {`
- 407: `fn cosine_similarity(a: &[f32], b: &[f32]) -> f32 {`
- 424: `fn tokenize(text: &str) -> Vec<String> {`
- 432: `struct CorpusStats {`
- 439: `pub struct SearchResult {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 8 bytes; 1 lines; SHA-256 `b53ee26e6ff1da219b0563333a76d2c9ec19eec713d6ee54e11a1edacb0e9f3d`.

```text
target/
```

### `Cargo.toml`

- 642 bytes; 30 lines; SHA-256 `e37eb62b706a3e5d8f704f0c89213ab2278e771687f58ec61f415db89ba3bec3`.

```toml
[package]
name = "SystemX"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
regex = "1.10"
# Embedding local db
sled = "0.34" 
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
bincode = "1.3"
tokio = { version = "1.0", features = ["full"] }
uuid = { version = "1.0", features = ["v4"] }
anyhow = "1"
path-clean = "1"
walkdir = "2"
grep-searcher = "0.1"
grep-regex = "0.1"
grep-printer = "0.2"
reqwest = { version = "0.12", features = ["blocking", "json"] }
scraper = "0.24"
pdf-extract = "0.8"
zip = "4"
quick-xml = "0.38"
calamine = "0.31"
csv = "1.3"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,026 bytes; 674 lines; SHA-256 `11b7774b9032135b5ee169e87ae4eace1b13f8f3d67e0cacc8b0b503be133f7d`.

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

SystemX :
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

    SystemX Copyright (C) 2026 Ihit R Acharya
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

- 7,512 bytes; 247 lines; SHA-256 `1477cb8f383e4833e1f3eb7af1b200709fd5396d467e3d8aba927c7a8d4ef135`.

````md
# SystemX

A sophisticated AI agent framework for document processing, retrieval-augmented generation (RAG), and tool-based autonomous execution. SystemX enables intelligent document analysis and interaction through local LLM integration (Ollama).

## Features

- **Multi-Format Document Ingestion**: Support for PDF, DOCX, Excel, CSV, HTML, and plain text files
- **Advanced Chunking Strategies**: Word, line, paragraph, sentence, semantic, and custom N-based chunking
- **Vector Storage**: Local embedded database using sled for persistent vector storage
- **Multiple Embedding Methods**: Semantic, Cluster, TF-IDF, and Graph-based embeddings
- **AI Agent with Tool Execution**: Autonomous agent capable of executing file operations and commands
- **Hybrid Retrieval**: Combines semantic similarity with BM25 keyword search
- **RAG Tools**: Specialized tools for retrieval-augmented generation workflows
- **User Permission System**: Safe command execution with user confirmation

## Why SystemX?

SystemX addresses the need for a local, privacy-preserving AI agent that can:
- Process and understand large document collections
- Retrieve relevant information using multiple search strategies
- Execute file system operations autonomously
- Work entirely offline with local LLM models
- Provide transparent tool usage with user oversight

## Dependencies

SystemX requires the following Rust dependencies:

```toml
regex = "1.10"
sled = "0.34"
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
bincode = "1.3"
tokio = { version = "1.0", features = ["full"] }
uuid = { version = "1.0", features = ["v4"] }
anyhow = "1"
path-clean = "1"
walkdir = "2"
grep-searcher = "0.1"
grep-regex = "0.1"
grep-printer = "0.2"
reqwest = { version = "0.12", features = ["blocking", "json"] }
scraper = "0.24"
pdf-extract = "0.8"
zip = "4"
quick-xml = "0.38"
calamine = "0.31"
csv = "1.3"
```

### External Requirements

- **Ollama**: Local LLM server (default: http://localhost:11434)
- **Rust**: Edition 2024 or later

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SystemX
```

2. Install Ollama and pull a model (e.g., llama3.2):
```bash
ollama pull llama3.2
```

3. Build the project:
```bash
cargo build --release
```

## Usage

### Basic Usage

```bash
cargo run -- --query="your question" --sysprompt="You are a helpful assistant" --srcdir="./documents"
```

### Command Line Arguments

| Argument | Short | Description | Default |
|----------|-------|-------------|---------|
| `--help` | `-h` | Show help message | - |
| `--debug` | `-d` | Enable debug mode | false |
| `--srcdir=PATH` | - | Source directory to process | - |
| `--srcfile=PATH` | - | Specific source file to process | - |
| `--chunker=TYPE` | `-s` | Chunking strategy | line |
| `--query=TEXT` | `-q` | Query/question for the agent | - |
| `--context=PATH` | `-c` | Context file path | - |
| `--model=NAME` | `-m` | Ollama model name | llama3.2 |
| `--temp=FLOAT` | `-t` | Temperature (0.0-2.0) | 0.4 |
| `--vdim=SIZE` | `-n` | Vector embedding dimensions | 384 |
| `--vstore=PATH` | `-v` | Vector store path | ./data/vstore |
| `--collection=NAME` | - | Collection name | document_chunks |
| `--embed-model=TYPE` | `-e` | Embedding method | semantic |
| `--winlen=SIZE` | `-w` | Window length for cluster embedding | 3 |
| `--url=URL` | `-u` | Ollama endpoint URL | http://localhost:11434 |
| `--min=SIZE` | - | Minimum context tokens | 0 |
| `--max=SIZE` | - | Maximum context tokens (0=unbounded) | 100000 |
| `--maxout=SIZE` | - | Maximum output tokens | 8192 |
| `--root=PATH` | - | Root directory for agent | current dir |
| `--steps=COUNT` | `-s` | Maximum agent steps | 20 |
| `--memory=PATH` | - | Memory file path | - |
| `--sysprompt=TEXT` | - | System prompt for agent | - |

### Chunking Strategies

- `word` - Chunk by words
- `line` - Chunk by lines (default)
- `para` - Chunk by paragraphs
- `sentence` - Chunk by sentences
- `colon` - Chunk by colons
- `semantic` - Semantic chunking
- `char(X)` - Chunk by character X
- `nchar(C,N)` - N characters with delimiter C
- `nline(N)` - N lines per chunk
- `npara(N)` - N paragraphs per chunk
- `nword(N)` - N words per chunk

### Embedding Methods

- `semantic` - Semantic embedding with positional bias
- `cluster` - Co-occurrence cluster embedding
- `tf-idf` / `tfidf` - TF-IDF based embedding
- `graph` - Word adjacency graph embedding

## Examples

### Example 1: Process a directory of documents

```bash
cargo run -- \
  --query="What are the main topics discussed?" \
  --sysprompt="You are a document analysis assistant" \
  --srcdir="./docs" \
  --chunker="paragraph" \
  --embed-model="semantic"
```

### Example 2: Process a specific file with custom chunking

```bash
cargo run -- \
  --query="Summarize the key points" \
  --sysprompt="You are a helpful summarizer" \
  --srcfile="./report.pdf" \
  --chunker="nline(10)" \
  --vdim=512
```

### Example 3: Use cluster embedding with custom window

```bash
cargo run -- \
  --query="Find related concepts" \
  --sysprompt="You are a research assistant" \
  --srcdir="./papers" \
  --chunker="sentence" \
  --embed-model="cluster" \
  --winlen=5
```

### Example 4: Debug mode with verbose output

```bash
cargo run -- \
  --debug \
  --query="Analyze the code structure" \
  --sysprompt="You are a code reviewer" \
  --srcdir="./src" \
  --chunker="line"
```

### Example 5: Custom Ollama configuration

```bash
cargo run -- \
  --query="Explain the architecture" \
  --sysprompt="You are a technical writer" \
  --srcdir="./docs" \
  --url="http://localhost:11434" \
  --model="llama3.2" \
  --temp=0.7
```

## Architecture

### Core Components

1. **Chunker Module** (`src/chunker/`): Various text chunking strategies
2. **Ingestors Module** (`src/ingestors/`): Document format parsers
3. **Model Module** (`src/model/`): AI agent and LLM integration
4. **Tools Module** (`src/tools/`): File system and utility tools
5. **VStore Module** (`src/vstore/`): Vector storage and retrieval
6. **Helper Module** (`src/helper.rs`): CLI argument parsing and utilities

### Available Tools

The agent has access to the following tools:
- `cargo` - Execute cargo commands
- `cat` - Read file contents
- `cd` - Change directory
- `mkdir` - Create directory
- `touch` - Create file
- `find` - Find files
- `grep` - Search in files
- `ls` - List directory contents
- `edit` - Modify file
- `pwd` - Print working directory
- `rm` - Remove directory
- `write_file` - Write to file
- `Bash` - Execute shell commands (with permission)
- `Get_html` - Fetch HTML content
- `Get_html_selectors` - Extract HTML elements
- RAG tools for vector search

## Vector Storage

SystemX uses sled as the embedded database for vector storage. The vector store supports:
- Insertion of single or batch vectors with metadata
- Cosine similarity search
- Metadata filtering
- BM25 keyword retrieval
- Hybrid retrieval (semantic + keyword)
- CRUD operations

## License

GPL-3.0-only - See LICENSE file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust conventions (warnings are acceptable during development)
- New features include tests
- Documentation is updated accordingly

## Notes

- The project uses Rust 2024 edition
- Compiler warnings about naming conventions (non_snake_case) are acceptable and do not affect functionality
- The agent requires user confirmation for command execution
- Vector embeddings are generated locally without external API calls
````

### `src/chunker/char.rs`

- 489 bytes; 15 lines; SHA-256 `299fb28b7eb98ac7cc389f012312ed7977431e426f8d8202f6766a77c8a29250`.

```rust
pub mod chunk{
    use crate::chunker::chunker::{t_Chunk,Chunk};
pub struct CharChunker{
    pub ch:u8
}


impl t_Chunk for CharChunker{

    fn chunk(&self,txt:&str) -> Vec<Chunk> {
        let txt = String::from_utf8(txt.bytes().filter(|z| {(z >= &b'a' && z <= &b'z') || (z >= &b'A' && z <= &b'Z') || (z >= &b'0' && z <= &b'9') || z == &b' ' || z == &b'\n' || z == &b'\t'}).collect::<Vec<u8>>()).unwrap();
        txt.split(self.ch as char).map(|x| x.to_string()).collect()
    }    
}
}
```

### `src/chunker/chunker.rs`

- 1,590 bytes; 56 lines; SHA-256 `6e9159b4fea935cc8fbd0847f62bf5367e55b44fe72216310cf4ec591eb0ae77`.

```rust

#[derive(Debug,Clone)]
pub enum Chunker{
    WORD,
    LINE,
    PARAGRAPH,
    SENTENCE,
    COLON,
    SEMANTIC,
    CHAR(char),
    NWORD(usize),
    NLINE(usize),
    NPARA(usize),
    NCHAR(u8,usize),
}

impl From<String> for Chunker{
fn from(value: String) -> Self {
    let mut ret = match &value[..]{
    "word" => Chunker::WORD,
    "line" => Chunker::LINE,
    "para" => Chunker::PARAGRAPH,
    "sentence" => Chunker::SENTENCE,
    "colon" => Chunker::COLON,
    "semantic" => Chunker::SEMANTIC,
    _ => {Chunker::NLINE(usize::MAX)}
    };
    if value.starts_with("char"){

       let (st,ed) = (value.find("(").unwrap(),value.find(")").unwrap());
       return Chunker::CHAR(value[st+1..ed].parse::<char>().expect("Charecter expected"));
    }
    if value.starts_with("nchar"){
       let (st,ed,md) = (value.find("(").unwrap(),value.find(")").unwrap(),value.find(",").unwrap());
       return Chunker::NCHAR(value[st+1..md].parse::<u8>().expect("Expected a single charecter"), value[md+1..ed].parse::<usize>().expect("Usize expected"))
    }
    if let Chunker::NLINE(x) = ret && x == usize::MAX{
        let (st,ed) = (value.find("(").unwrap(),value.find(")").unwrap());
        let val = value[st+1..ed].parse::<usize>().expect("Usize expected");
        ret = match &value[..st]{
            "nline" => Chunker::NLINE(val),
            "npara" => Chunker::NPARA(val),
            "nword" => Chunker::NWORD(val),
            _ => Chunker::LINE
        };   
    }
    ret
}
}

pub type Chunk = String;


pub trait t_Chunk {
    fn chunk(&self,txt:&str) -> Vec<Chunk>;   
}
```

### `src/chunker/colon.rs`

- 463 bytes; 13 lines; SHA-256 `f4d1630d88e95745e798c02cf60b788995c5f772ff65f7ac72235d88e2ced737`.

```rust
pub mod chunk{
    use crate::chunker::chunker::{t_Chunk,Chunk};
pub struct ColonChunker;

impl t_Chunk for ColonChunker{

    fn chunk(&self,txt:&str) -> Vec<Chunk> {
        let txt = String::from_utf8(txt.bytes().filter(|z| {(z >= &b'a' && z <= &b'z') || (z >= &b'A' && z <= &b'Z') || (z >= &b'0' && z <= &b'9') || z == &b' ' || z == &b'\n' || z == &b'\t'}).collect::<Vec<u8>>()).unwrap();
        txt.split(";").map(|x| x.to_string()).collect()
    }    

}
}
```

### `src/chunker/line.rs`

- 462 bytes; 13 lines; SHA-256 `2af12698fa9d78c5c1cf9e85d43aab7a61744df16624a6cd4f1be561c480924a`.

```rust
pub mod chunk{
    use crate::chunker::chunker::{t_Chunk,Chunk};
pub struct LineChunker;

impl t_Chunk for LineChunker{

    fn chunk(&self,txt:&str) -> Vec<Chunk> {
        let txt = String::from_utf8(txt.bytes().filter(|z| {(z >= &b'a' && z <= &b'z') || (z >= &b'A' && z <= &b'Z') || (z >= &b'0' && z <= &b'9') || z == &b' ' || z == &b'\n' || z == &b'\t'}).collect::<Vec<u8>>()).unwrap();
        txt.split("\n").map(|x| x.to_string()).collect()
    }    

}
}
```

### `src/chunker/mod.rs`

- 183 bytes; 12 lines; SHA-256 `926087b9354ae279d5463c2699e913f0caa34adb0468a1999c0eefd5d899ef19`.

```rust
pub mod chunker;
pub mod word;
pub mod nword;
pub mod line;
pub mod nline;
pub mod para;
pub mod npara;
pub mod sentence;
pub mod colon;
pub mod char;
pub mod nchar;
pub mod semantic;
```

### `src/chunker/nchar.rs`

- 665 bytes; 24 lines; SHA-256 `e75741e3c4a01d1435c75b63aea0ed5b860abf3ac3302dacc83b9b0ccd3b692f`.

```rust
pub mod chunk{
    use crate::chunker::chunker::{t_Chunk,Chunk};

pub struct NCharChunker{
pub n:usize,
pub ch:u8,
}

impl Default for NCharChunker{
    fn default() -> Self {
        Self { n: 2 , ch:b'.'}
    }
}


impl t_Chunk for NCharChunker{
    fn chunk(&self,txt:&str) -> Vec<Chunk> {
        let txt = String::from_utf8(txt.bytes().filter(|z| {(z >= &b'a' && z <= &b'z') || (z >= &b'A' && z <= &b'Z') || (z >= &b'0' && z <= &b'9') || z == &b' ' || z == &b'\n' || z == &b'\t'}).collect::<Vec<u8>>()).unwrap();
        let words: Vec<_> = txt.split(self.ch as char).collect();
        words.chunks(self.n).map(|chunk| chunk.join(" ")).collect()
    }   

}
}
```

### `src/chunker/nline.rs`

- 637 bytes; 23 lines; SHA-256 `3cbf0ad5a5b3081ddcf91aecf3d0de05f81b718c8421ecd0df49082701aa7aa8`.

```rust
pub mod chunk{
    use crate::chunker::chunker::{t_Chunk,Chunk};

pub struct NLineChunker{
pub n:usize    
}

impl Default for NLineChunker{
    fn default() -> Self {
        Self { n: 2 }
    }
}

impl t_Chunk for NLineChunker{

    fn chunk(&self,txt:&str) -> Vec<Chunk> {
        let txt = String::from_utf8(txt.bytes().filter(|z| {(z >= &b'a' && z <= &b'z') || (z >= &b'A' && z <= &b'Z') || (z >= &b'0' && z <= &b'9') || z == &b' ' || z == &b'\n' || z == &b'\t'}).collect::<Vec<u8>>()).unwrap();
        let words: Vec<_> = txt.split("\n").collect();
        words.chunks(self.n).map(|chunk| chunk.join(" ")).collect()
    }   
}

}
```

### `src/chunker/npara.rs`

- 639 bytes; 23 lines; SHA-256 `bc8cc61ca008d78e08b7566facdc1c755752864e5fb0d1e4a82352e50c93081b`.

```rust
pub mod chunk{
    use crate::chunker::chunker::{t_Chunk,Chunk};

pub struct NParaChunker{
pub n:usize    
}

impl Default for NParaChunker{
    fn default() -> Self {
        Self { n: 2 }
    }
}

impl t_Chunk for NParaChunker{

    fn chunk(&self,txt:&str) -> Vec<Chunk> {
        let txt = String::from_utf8(txt.bytes().filter(|z| {(z >= &b'a' && z <= &b'z') || (z >= &b'A' && z <= &b'Z') || (z >= &b'0' && z <= &b'9') || z == &b' ' || z == &b'\n' || z == &b'\t'}).collect::<Vec<u8>>()).unwrap();
        let words: Vec<_> = txt.split("\n\n").collect();
        words.chunks(self.n).map(|chunk| chunk.join(" ")).collect()
    }   
}

}
```

### `src/chunker/nword.rs`

- 643 bytes; 22 lines; SHA-256 `4f34a9d18aeddbaba43378f50fda8b1aed4dd3232c225ca1b397f6fb63292c69`.

```rust
pub mod chunk{
    use crate::chunker::chunker::{t_Chunk,Chunk};

pub struct NWordChunker{
pub n:usize    
}
impl Default for NWordChunker{
    fn default() -> Self {
        Self { n: 2 }
    }
}


impl t_Chunk for NWordChunker{
    fn chunk(&self,txt:&str) -> Vec<Chunk> {
        let txt = String::from_utf8(txt.bytes().filter(|z| {(z >= &b'a' && z <= &b'z') || (z >= &b'A' && z <= &b'Z') || (z >= &b'0' && z <= &b'9') || z == &b' ' || z == &b'\n' || z == &b'\t'}).collect::<Vec<u8>>()).unwrap();
        let words: Vec<_> = txt.split_whitespace().collect();
        words.chunks(self.n).map(|chunk| chunk.join(" ")).collect()
    }   

}
}
```

### `src/chunker/para.rs`

- 464 bytes; 13 lines; SHA-256 `bfda14499670d6f4e2e1a7cdd5e58ae6ff955df04a3d5a5c78dcb6b47d0762ce`.

```rust
pub mod chunk{
    use crate::chunker::chunker::{t_Chunk,Chunk};
pub struct ParaChunker;

impl t_Chunk for ParaChunker{

    fn chunk(&self,txt:&str) -> Vec<Chunk> {
        let txt = String::from_utf8(txt.bytes().filter(|z| {(z >= &b'a' && z <= &b'z') || (z >= &b'A' && z <= &b'Z') || (z >= &b'0' && z <= &b'9') || z == &b' ' || z == &b'\n' || z == &b'\t'}).collect::<Vec<u8>>()).unwrap();
        txt.split("\n\n").map(|x| x.to_string()).collect()
    }    

}
}
```

### `src/chunker/semantic.rs`

- 4,617 bytes; 146 lines; SHA-256 `80f57cb0c7ede2a0b7e9fe533e948a61dcea668e6f5308cef4fcecdeab997a3b`.

```rust
pub mod chunk{
    use crate::chunker::chunker::{t_Chunk,Chunk};
    use std::collections::HashMap;
    use regex::Regex;

pub struct SemanticChunker;

impl t_Chunk for SemanticChunker{

    fn chunk(&self,txt:&str) -> Vec<Chunk> {
        let txt = String::from_utf8(txt.bytes().filter(|z| {(z >= &b'a' && z <= &b'z') || (z >= &b'A' && z <= &b'Z') || (z >= &b'0' && z <= &b'9') || z == &b' ' || z == &b'\n' || z == &b'\t' || z == &b'.' || z == &b',' || z == &b'?' || z == &b'!'}).collect::<Vec<u8>>()).unwrap();
        
        // Split into sentences
        let sentences: Vec<&str> = txt.split(&['.', '!', '?'][..])
            .map(|s| s.trim())
            .filter(|s| !s.is_empty())
            .collect();
        
        if sentences.len() <= 1 {
            return vec![txt];
        }

        // Generate embeddings for each sentence using TF-IDF-like approach
        let embeddings = generate_embeddings(&sentences);
        
        // Group sentences based on semantic similarity
        let chunks = group_by_similarity(&sentences, &embeddings, 0.3); // 0.3 similarity threshold
        
        chunks.into_iter().map(|c| c.join(". ").trim().to_string()).filter(|c| !c.is_empty()).collect()
    }    

}

fn generate_embeddings(sentences: &[&str]) -> Vec<HashMap<String, f32>> {
    // Build vocabulary and document frequency
    let mut vocab: HashMap<String, usize> = HashMap::new();
    let mut doc_freq: HashMap<String, usize> = HashMap::new();
    
    for (i, sentence) in sentences.iter().enumerate() {
        let words = tokenize(sentence);
        let mut seen_words: HashMap<String, bool> = HashMap::new();
        
        for word in &words {
            if !vocab.contains_key(word) {
                vocab.insert(word.clone(), vocab.len());
            }
            if !seen_words.contains_key(word) {
                *doc_freq.entry(word.clone()).or_insert(0) += 1;
                seen_words.insert(word.clone(), true);
            }
        }
    }
    
    let total_docs = sentences.len() as f32;
    
    // Generate TF-IDF vectors for each sentence
    sentences.iter().map(|sentence| {
        let words = tokenize(sentence);
        let mut tf: HashMap<String, f32> = HashMap::new();
        
        // Calculate term frequency
        for word in &words {
            *tf.entry(word.clone()).or_insert(0.0) += 1.0;
        }
        
        // Normalize TF and multiply by IDF
        let total_terms = words.len() as f32;
        let mut embedding: HashMap<String, f32> = HashMap::new();
        
        for (word, count) in tf {
            let tf_normalized = count / total_terms;
            let idf = (total_docs / (*doc_freq.get(&word).unwrap_or(&1) as f32)).ln_1p();
            embedding.insert(word, tf_normalized * idf);
        }
        
        embedding
    }).collect()
}

fn tokenize(text: &str) -> Vec<String> {
    let re = Regex::new(r"[a-zA-Z0-9]+").unwrap();
    re.find_iter(text)
        .map(|m| m.as_str().to_lowercase())
        .collect()
}

fn cosine_similarity(vec1: &HashMap<String, f32>, vec2: &HashMap<String, f32>) -> f32 {
    let mut dot_product = 0.0;
    let mut norm1 = 0.0;
    let mut norm2 = 0.0;
    
    // Calculate dot product and norms
    for (word, val1) in vec1 {
        let val2 = vec2.get(word).unwrap_or(&0.0);
        dot_product += val1 * val2;
        norm1 += val1 * val1;
    }
    
    for (_, val2) in vec2 {
        norm2 += val2 * val2;
    }
    
    let norm1 = norm1.sqrt();
    let norm2 = norm2.sqrt();
    
    if norm1 == 0.0 || norm2 == 0.0 {
        0.0
    } else {
        dot_product / (norm1 * norm2)
    }
}

fn group_by_similarity<'a>(sentences: &'a [&str], embeddings: &[HashMap<String, f32>], threshold: f32) -> Vec<Vec<&'a str>> {
    let mut chunks: Vec<Vec<&'a str>> = Vec::new();
    let mut current_chunk: Vec<&'a str> = Vec::new();
    
    if sentences.is_empty() {
        return chunks;
    }
    
    current_chunk.push(sentences[0]);
    
    for i in 1..sentences.len() {
        let prev_embedding = &embeddings[i - 1];
        let curr_embedding = &embeddings[i];
        
        let similarity = cosine_similarity(prev_embedding, curr_embedding);
        
        if similarity >= threshold {
            current_chunk.push(sentences[i]);
        } else {
            if !current_chunk.is_empty() {
                chunks.push(current_chunk.clone());
                current_chunk = Vec::new();
            }
            current_chunk.push(sentences[i]);
        }
    }
    
    if !current_chunk.is_empty() {
        chunks.push(current_chunk);
    }
    
    chunks
}
}
```

### `src/chunker/sentence.rs`

- 469 bytes; 13 lines; SHA-256 `b92a2bc7c397fca7f93498347a170ea8b0e848b23276bf7640081200af4e0cd3`.

```rust
pub mod chunk{
    use crate::chunker::chunker::{t_Chunk,Chunk};
pub struct SentenceChunker;

impl t_Chunk for SentenceChunker{

    fn chunk(&self,txt:&str) -> Vec<Chunk> {
        let txt = String::from_utf8(txt.bytes().filter(|z| {(z >= &b'a' && z <= &b'z') || (z >= &b'A' && z <= &b'Z') || (z >= &b'0' && z <= &b'9') || z == &b' ' || z == &b'\n' || z == &b'\t'}).collect::<Vec<u8>>()).unwrap();
        txt.split(".").map(|x| x.to_string()).collect()
    }    

}
}
```

### `src/chunker/word.rs`

- 461 bytes; 13 lines; SHA-256 `ae83d7fc15f06ef5c5365cd1b3c2ba791525e56fb11ce4cf1e5bf213b58f1f4e`.

```rust
pub mod chunk{
    use crate::chunker::chunker::{t_Chunk,Chunk};
pub struct WordChunker;

impl t_Chunk for WordChunker{

    fn chunk(&self,txt:&str) -> Vec<Chunk> {
        let txt = String::from_utf8(txt.bytes().filter(|z| {(z >= &b'a' && z <= &b'z') || (z >= &b'A' && z <= &b'Z') || (z >= &b'0' && z <= &b'9') || z == &b' ' || z == &b'\n' || z == &b'\t'}).collect::<Vec<u8>>()).unwrap();
        txt.split(" ").map(|x| x.to_string()).collect()
    }    

}
}
```

### `src/helper.rs`

- 7,548 bytes; 160 lines; SHA-256 `93d2ac6656e5df58fb01320465ad1908061f4b8622387958ebc4a4598768440d`.

```rust
#[allow(dead_code,non_camel_case_types,non_snake_case)]

pub mod Helper {
    use std::{fs::{self, exists}, path::{Path, PathBuf}};

use crate::{chunker::chunker::Chunker, vstore::embed::embed::EmbedMethod};



    const DBG_STR: &str = "Usage";
    pub const OK: i32 = 0;
    pub const ERR: i32 = 1;
    pub const END_POINT:&str = "http://localhost:11434";
    pub const MODEL:&str = "llama3.2";
    pub const VSTORE_N: &str = "./data/vstore";
    pub const COLLECTION_N: &str = "document_chunks";
    pub const T_MIN:usize = 0;
    pub const T_MAX:usize = 100000;
    pub const TO_MAX:usize = 8192;
    pub const STEPS:usize = 20;

    #[derive(Debug,Clone)]
    pub struct CLI {
        pub debug: bool,
        pub srcdir: Vec<String>,
        pub srcfile: Vec<String>,
        pub chunker:Chunker,
        pub query: String,
        pub context_file: Option<String>,
        pub model:String,
        pub temp: f32,
        pub vdim: usize,
        pub vstore:Option<String>,
        pub collection: Option<String>,
        pub embed_model:Option<EmbedMethod>,
        pub window_len: Option<usize>,
        pub url: String,
        pub token_limits:(usize,usize,usize), // (min_context,max_context,max_output)
        pub root_dir: PathBuf,
        pub steps:usize,
        pub memory:Option<String>,
        pub sprompt:Option<String>,
    }

    impl CLI {
        pub fn new() -> CLI {
            Self {
                debug: false,
                srcdir: vec![],
                chunker:Chunker::LINE,
                srcfile:vec![],
                query: String::new(),
                context_file: None,
                model: "llama3.2".to_string(),
                temp: 0.4,
                vdim: 384,
                vstore: None,
                collection: None,
                embed_model: None,
                window_len: None,
                memory:None,
                url:END_POINT.to_string(),
                token_limits: (T_MIN,T_MAX,TO_MAX),
                root_dir:std::env::current_dir().unwrap(),
                steps:STEPS,
                sprompt:None
            }
        }

        pub fn Parse_Args(&mut self) {
            let clargs = std::env::args().collect::<Vec<String>>();

            if clargs.is_empty() {
                return;
            }
            for i in clargs.iter().skip(1).collect::<Vec<&String>>() {
                
                if i == "-h" || i == "--help" || i == "-H" || i == "--Help" {
                    Help();
                } else if i == "-d" || i == "--debug" || i == "-D" || i == "--Debug" {
                    self.debug = true
                } else if i.starts_with("--srcdir=") || i.starts_with("--SRC_DIR=") {
                    let idx = i.find("=").unwrap();
                    self.srcdir.push(i[idx + 1..].to_string());
                }  else if i.starts_with("--srcfile=") || i.starts_with("--SRC_FILE=") {
                    let idx = i.find("=").unwrap();
                    self.srcfile.push(i[idx + 1..].to_string());
                } else if i.starts_with("--chunker=") || i.starts_with("-s="){
                    let idx = i.find("=").unwrap();
                    self.chunker = Chunker::from(i[idx + 1..].trim().to_string());
                } else if i.starts_with("--query=") || i.starts_with("-q="){
                    self.query = i[i.find("=").unwrap()+1..].trim().to_string();
                } else if i.starts_with("--context=") || i.starts_with("-c="){
                    self.context_file = Some(i[i.find("=").unwrap()+1..].trim().to_string());
                } else if i.starts_with("--model=") || i.starts_with("-m="){
                    self.model = i[i.find("=").unwrap()+1..].trim().to_string();
                } else if i.starts_with("--temp=") || i.starts_with("-t="){
                    self.temp = i[i.find("=").unwrap()+1..].trim().parse::<f32>().expect("Temp is a float between 0.0 - 2.0,decides creativity of model");
                } else if i.starts_with("--vdim=") || i.starts_with("-n="){
                    self.vdim = i[i.find("=").unwrap()+1..].trim().parse::<usize>().expect("Vdim is a usize which decides dimensions of embeddings");
                } else if i.starts_with("--vstore=") || i.starts_with("-v="){
                    self.vstore = Some(i[i.find("=").unwrap()+1..].trim().to_string());
                } else if i.starts_with("--collection=") || i.starts_with("-c="){
                    self.collection = Some(i[i.find("=").unwrap()+1..].trim().to_string());
                } else if i.starts_with("--embed-model=") || i.starts_with("--embedder=") || i.starts_with("--embed=")|| i.starts_with("-e="){
                    self.embed_model = Some(EmbedMethod::from(i[i.find("=").unwrap()+1..].trim().to_string()));
                } else if i.starts_with("--winlen=") || i.starts_with("--win-len=") || i.starts_with("--win=") || i.starts_with("-w="){
                    self.window_len = Some(i[i.find("=").unwrap()+1..].trim().parse::<usize>().expect("Win Len is a optional param that can be provided when using cluster embedder"));
                } else if i.starts_with("--url=") || i.starts_with("-u="){
                    self.url = i[i.find("=").unwrap()+1..].trim().to_string();
                } else if i.starts_with("--min="){
                    self.token_limits.0 = i[i.find("=").unwrap()+1..].trim().parse::<usize>().expect("Min Tokens is a non negative usize"); 
                } else if i.starts_with("--max="){
                    self.token_limits.1 = i[i.find("=").unwrap()+1..].trim().parse::<usize>().expect("Max Tokens is a non negative usize,for unbounded limit use --max=0"); 
                    if self.token_limits.1 == 0{
                        self.token_limits.1 = usize::MAX;
                    }
                } else if i.starts_with("--maxout="){
                    self.token_limits.2 = i[i.find("=").unwrap()+1..].trim().parse::<usize>().expect("Max Output Tokens is a non negative usize"); 
                }
                 else if i.starts_with("--root=") || i.starts_with("--idir"){
                    self.root_dir= PathBuf::from(i[i.find("=").unwrap()+1..].trim()).canonicalize().unwrap();
                }else if i.starts_with("--steps=") || i.starts_with("-s="){ 
                    self.steps = i[i.find("=").unwrap()+1..].trim().parse().expect("Steps has to be usize");
                }else if i.starts_with("--memory="){ 
                    self.memory = Some(i[i.find("=").unwrap()+1..].trim().to_string());
                }else if i.starts_with("--sysprompt=") || i.starts_with("--prompt="){ 
                    self.sprompt = Some(i[i.find("=").unwrap()+1..].trim().to_string());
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

    pub fn unwrap_dirs(mut dirs:Vec<String>,ret: &mut Vec<String>){
        for i in &dirs.clone(){
            let x = Path::new(i);
            if x.exists(){
                if x.is_file(){
                    ret.push(i.to_string());
                }else if x.is_dir(){
                    dirs.append(&mut fs::read_dir(x).unwrap().into_iter().map(|m| {let n = m.unwrap();return n.path().to_str().unwrap().to_string()}).collect::<Vec<String>>());
                    unwrap_dirs(dirs, ret);
                    return;
                }
            }
            
        }

    }

}
```

### `src/ingestors/Docs.rs`

- 3,469 bytes; 110 lines; SHA-256 `bff32d266abbccfa0a63e09c46c5109e2728cdfbd64dc6cbc4be9eff82617d81`.

```rust
pub mod docs{
use quick_xml::events::Event;
use quick_xml::Reader;
use std::fs::File;
use std::io::Read;
use zip::ZipArchive;

pub fn extract_docx(path: &str) -> String {
    let file = match File::open(path) {
        Ok(f) => f,
        Err(e) => return format!("Error opening file: {}", e),
    };
    
    let mut zip = match ZipArchive::new(file) {
        Ok(z) => z,
        Err(e) => return format!("Error opening zip archive: {}", e),
    };
    
    let mut xml = String::new();
    match zip.by_name("word/document.xml") {
        Ok(mut file) => {
            match file.read_to_string(&mut xml) {
                Ok(_) => {},
                Err(e) => return format!("Error reading XML: {}", e),
            }
        },
        Err(e) => return format!("Error finding document.xml: {}", e),
    }
    
    let mut reader = Reader::from_str(&xml);
    let mut out = String::new();
    loop {
        match reader.read_event() {
            Ok(Event::Text(e)) => {
                out = out + &String::from_utf8_lossy(e.as_ref()) + " ";
            }
            Ok(Event::Eof) => break,
            Err(e) => return format!("Error parsing XML: {}", e),
            _ => {}
        }
    }

    out
}

pub fn extract_doc(path: &str) -> String {
    use std::process::Command;
    
    // Try antiword first
    let output = Command::new("antiword")
        .arg(path)
        .output();
    
    match output {
        Ok(result) => {
            if result.status.success() {
                String::from_utf8_lossy(&result.stdout).to_string()
            } else {
                // Try catdoc as fallback
                let catdoc_output = Command::new("catdoc")
                    .arg(path)
                    .output();
                
                match catdoc_output {
                    Ok(result) => {
                        if result.status.success() {
                            String::from_utf8_lossy(&result.stdout).to_string()
                        } else {
                            format!("Error: Both antiword and catdoc failed. Please install antiword or catdoc for .doc support. File: {}", path)
                        }
                    }
                    Err(_) => {
                        format!("Error: antiword/catdoc not found. Please install antiword or catdoc for .doc support. File: {}", path)
                    }
                }
            }
        }
        Err(_) => {
            // Try catdoc as fallback
            let catdoc_output = Command::new("catdoc")
                .arg(path)
                .output();
            
            match catdoc_output {
                Ok(result) => {
                    if result.status.success() {
                        String::from_utf8_lossy(&result.stdout).to_string()
                    } else {
                        format!("Error: Both antiword and catdoc failed. Please install antiword or catdoc for .doc support. File: {}", path)
                    }
                }
                Err(_) => {
                    format!("Error: antiword/catdoc not found. Please install antiword or catdoc for .doc support. File: {}", path)
                }
            }
        }
    }
}

pub fn extract_document(path: &str) -> String {
    if path.ends_with(".docx") {
        extract_docx(path)
    } else if path.ends_with(".doc") {
        extract_doc(path)
    } else {
        format!("Unsupported document format: {}", path)
    }
}

}
```

### `src/ingestors/Excel_Csv.rs`

- 1,399 bytes; 48 lines; SHA-256 `2cfb667ad0d4a1a7bd73f4662aafed0c8034a408667c3fc142026467b7d39897`.

```rust
pub mod excel_csv{

use calamine::{open_workbook_auto, Reader};

pub fn extract_csv(path: &str) -> String {
    match csv::Reader::from_path(path) {
        Ok(mut rdr) => {
            let mut out = String::new();
            for r in rdr.records() {
                match r {
                    Ok(record) => {
                        out = out + &record.iter().collect::<Vec<_>>().join(" ") + "\n";
                    }
                    Err(e) => {
                        return format!("Error reading CSV record: {}", e);
                    }
                }
            }
            out
        }
        Err(e) => format!("Error opening CSV file: {}", e)
    }
}


pub fn extract_excel(path: &str) -> String {
    match open_workbook_auto(path) {
        Ok(mut workbook) => {
            let mut out = String::new();
            for sheet in workbook.sheet_names().to_owned() {
                if let Ok(range) = workbook.worksheet_range(&sheet) {
                    out.push_str(&format!("Sheet: {}\n", sheet));
                    for row in range.rows() {
                        for cell in row {
                            out = out + &cell.to_string() + " ";
                        }
                        out += "\n";
                    }
                }
            }
            out
        }
        Err(e) => format!("Error opening Excel file: {}", e)
    }
}


}
```

### `src/ingestors/Html.rs`

- 1,038 bytes; 32 lines; SHA-256 `3dd027624d395f734ad63ee12b99c5f8a6ea1a2a565a42a0f4c33d641b84421b`.

```rust
pub mod html{
use scraper::{Html, Selector};



    pub async fn get_url(url: &str) -> String{
        let html = reqwest::get(url).await.map_err(|x| format!("Failed due to: {x}")).unwrap().text().await.map_err(|x| format!("Failed due to: {x}")).unwrap();
            html
    }

    pub async fn get_url_selectors(url: &str, selectors: Vec<&str>) -> String { 
        let html = reqwest::get(url).await.map_err(|x| format!("Failed due to: {x}")).unwrap().text().await.map_err(|x| format!("Failed due to: {x}")).unwrap();
        let page = Html::parse_document(&html);
        let mut ret = String::new();
        for j in selectors {
            let selector = Selector::parse(j).map_err(|e| e.to_string()).unwrap();
            ret = ret + "\n\n" + j + ":\n";
            for i in page.select(&selector) {
                let text = i.text().collect::<String>().trim().to_owned();
                if !text.is_empty() {
                    ret = ret + &text + "\n";
                }
            }
        }
        ret
    }

    



}
```

### `src/ingestors/Ingestor.rs`

- 785 bytes; 28 lines; SHA-256 `d4a5bbb5496b571807c8c46bb4bbda461e450f0734acc58327f9c75bae5bcc2b`.

```rust
pub mod ingestor{
    use std::{fs, path::Path};

use crate::ingestors::{Docs::docs::extract_document, Excel_Csv::excel_csv::{extract_csv, extract_excel}, Html::html::get_url, Pdf::pdf::extract_pdf};



    pub async fn ingest(path:&str) -> String{
     let ext = Path::new(path).extension().and_then(|s| s.to_str()).unwrap_or("").to_ascii_lowercase();
        match &ext[..]{
            "pdf" => extract_pdf(path),
            "docx" => extract_document(path),
            "xlsx" | "xls" => extract_excel(path),
            "csv" => extract_csv(path),
            _ => {

                if path.contains("http"){
                    get_url(path).await
                }else{
                fs::read_to_string(path).unwrap()
                }
            }
        }
    }


    
}
```

### `src/ingestors/mod.rs`

- 77 bytes; 5 lines; SHA-256 `1246387e6a876c729f60df3ea924eeae9edd5a3c69d6c2d08cd062e623b57e66`.

```rust
pub mod Pdf;
pub mod Docs;
pub mod Html;
pub mod Excel_Csv;
pub mod Ingestor;
```

### `src/ingestors/Pdf.rs`

- 146 bytes; 8 lines; SHA-256 `271642eb2830e0de1eef4afad23ac31ef80849abece67085b32e2659d59f7bda`.

```rust
pub mod pdf{

    pub fn extract_pdf(path: &str) -> String {
        pdf_extract::extract_text(path).map_err(|e| e.to_string()).unwrap()
    }


}
```

### `src/main.rs`

- 4,718 bytes; 120 lines; SHA-256 `b7f9af86429bcb6631ae1eb9cd603e42be17a1f4c292bd15078c98f95e29c4d1`.

```rust
use std::{collections::{HashMap, HashSet}, fs, process::exit};
use regex::Regex;

use crate::{chunker::{char::chunk::CharChunker, chunker::{Chunk, Chunker, t_Chunk}, colon::chunk::ColonChunker, line::chunk::LineChunker, nchar::chunk::NCharChunker, nline::chunk::NLineChunker, npara::chunk::NParaChunker, nword::chunk::NWordChunker, para::chunk::ParaChunker, semantic::chunk::SemanticChunker, sentence::chunk::SentenceChunker, word::chunk::WordChunker}, helper::Helper::{CLI, COLLECTION_N, VSTORE_N, unwrap_dirs}, ingestors::Ingestor::ingestor::ingest, model::agent::Agent::{Agent, AgentConfig, Memory, Ollama}, tools::tools::Tools::{ToolRegistry, generate_tool_guide, insert_tools}, vstore::{embed::embed::{EmbedMethod, generate_embedding}, vstore::Vstore::{VectorStore, VectorStoreConfig}}};

mod chunker;
mod ingestors;
mod model;
mod tools;
mod vstore;
mod helper;



#[tokio::main]
async fn main() {
    let mut clargs = CLI::new();
    CLI::Parse_Args(&mut clargs);
    if clargs.query.is_empty(){
        panic!("No query provided")
    }
    if clargs.sprompt.is_none(){
        eprintln!("System prompt is required");
        exit(0);
    }

    if clargs.debug{
        println!("{clargs:?}");
    }
    
    unwrap_dirs(clargs.srcdir,&mut clargs.srcfile);
    let src_files: HashSet<_> = clargs.srcfile.iter().collect();    
    let history = fs::read_to_string(clargs.context_file.unwrap()).unwrap();
    
    let chunker:Box<dyn t_Chunk> = match clargs.chunker{
    Chunker::WORD => Box::new(WordChunker),
    Chunker::LINE => Box::new(LineChunker),
    Chunker::PARAGRAPH => Box::new(ParaChunker),
    Chunker::SENTENCE => Box::new(SentenceChunker),
    Chunker::COLON => Box::new(ColonChunker),
    Chunker::SEMANTIC => Box::new(SemanticChunker),
    Chunker::CHAR(x) => Box::new(CharChunker{ ch:x as u8}),
    Chunker::NWORD(x) => Box::new(NWordChunker{n:x}),
    Chunker::NLINE(x) => Box::new(NLineChunker{n:x}),
    Chunker::NPARA(x) => Box::new(NParaChunker{n:x}),
    Chunker::NCHAR(ch,x) => Box::new(NCharChunker{n:x,ch})
    };

    let mut chunk_map: HashMap<&String,Vec<Chunk>> = HashMap::new();
    for i in src_files{
        chunk_map.insert(i,chunker.chunk(&ingest(i).await));
    }
    let (vstore_path,collection_name) = ( if let Some(x) = clargs.vstore {x} else{VSTORE_N.to_string()}, if let Some(x) = clargs.collection {x} else{COLLECTION_N.to_string()});

    let vstore_config = VectorStoreConfig {
        path:vstore_path.clone(),
        collection_name:collection_name.clone()
    };
    let vstore = VectorStore::new(vstore_config).expect("Failed to create VStore");

    for (file_path, chunks) in &chunk_map {
        for (chunk_index, chunk_text) in chunks.iter().enumerate() {
            let embedding = generate_embedding(chunk_text, clargs.embed_model.unwrap_or(EmbedMethod::Semantic), clargs.vdim, clargs.window_len.unwrap_or(3));
            let mut metadata = HashMap::new();
            metadata.insert("file_path".to_string(), serde_json::json!(file_path));
            metadata.insert("chunk_index".to_string(), serde_json::json!(chunk_index));
            metadata.insert("chunk_count".to_string(), serde_json::json!(chunks.len()));
            vstore.insert(
                None,
                embedding,
                Some(metadata),
                Some(chunk_text.clone())
            ).expect("Failed to insert chunk into VectorStore");
        }
    }
    
    println!("Inserted {} chunks successfully \nVstore: {}\nCollection: {}", chunk_map.values().map(|v| v.len()).sum::<usize>(),&vstore_path[..],&collection_name[..]);

        

 let mut agent = Agent::new(clargs.root_dir,Some(Box::new(Ollama::new(Some(clargs.url),Some(clargs.model)))), None,if let Some(x) = clargs.memory{Some(serde_json::from_str::<Memory>(&fs::read_to_string(x).unwrap()[..]).unwrap())}else{None},Some(clargs.steps),Some(AgentConfig::new(Some(clargs.steps), Some(clargs.token_limits.0), Some(clargs.token_limits.1), Some(clargs.token_limits.2), Some(clargs.temp))));
    
    agent.memory.push_system(clargs.sprompt.unwrap());
    insert_tools(&mut agent.tools);
    let tool_guide = generate_tool_guide(&agent.tools);
    agent.memory.push_system(tool_guide);

    if clargs.debug{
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

### `src/model/agent.rs`

- 10,419 bytes; 394 lines; SHA-256 `58982e004ce952cfe7adfef48a8fa2943fe21d02c80a9ed48947374953bf6e52`.

```rust
pub mod Agent{
use std::{
     fmt::Display, path::PathBuf, sync::{Arc, RwLock, atomic::{AtomicBool, Ordering},},
};
use std::sync::LazyLock;
use serde::{Deserialize, Serialize};

use crate::{helper::Helper::{END_POINT, MODEL}, tools::tools::Tools::{Tool, ToolRegistry}};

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

### `src/model/mod.rs`

- 14 bytes; 1 lines; SHA-256 `ecad6833069bea53c4ca58989d89415cb37db210a04d4b9913e97a458aaa3853`.

```rust
pub mod agent;
```

### `src/tools/Cargo_Call.rs`

- 2,230 bytes; 84 lines; SHA-256 `6ed0a0e9268a1d976206b6ce53c14ccd866744b8636d1236cbc844cd3680a07c`.

```rust
pub mod cargo_call{
    use std::{path::PathBuf, process::Command};

use anyhow::anyhow;

use crate::tools::tools::Tools::{AgentContext, Tool};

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

### `src/tools/Cat_File.rs`

- 1,220 bytes; 43 lines; SHA-256 `6b6299cdbd9aabf28868662313c514cbff857b5b39acae23811d70fbcb8bb5b1`.

```rust
pub mod cat_file{
    use std::{fs, path::PathBuf};


    use anyhow::anyhow;
    use crate::tools::tools::Tools::{AgentContext, Tool};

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

### `src/tools/Change_Dir.rs`

- 1,384 bytes; 49 lines; SHA-256 `79ae3582fc9ebd67fde9f79f0525fea5c25573b91afaa290d4f5361506b82615`.

```rust
pub mod change_dir{
    use std::path::PathBuf;

use anyhow::anyhow;
use path_clean::PathClean;

use crate::tools::tools::Tools::{AgentContext, Tool};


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

### `src/tools/Command.rs`

- 2,051 bytes; 57 lines; SHA-256 `2c0169360d48c4f9b386ffbc39ec6044445303e76f7d0762687e0ac9c1b4ad5a`.

```rust
pub mod command{
    use std::process::Command;
    use crate::tools::tools::Tools::{Tool,AgentContext};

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
            ctx:&mut AgentContext,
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

### `src/tools/Create_Dir.rs`

- 1,899 bytes; 57 lines; SHA-256 `6fc2a941993752f547c790b9d377ff8e176050e4aa58ae2577be5b53a8178215`.

```rust
pub mod create_dir{
    use std::{fs, path::PathBuf};

use crate::tools::tools::Tools::{AgentContext, Tool};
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

### `src/tools/Create_File.rs`

- 1,954 bytes; 63 lines; SHA-256 `345c0214bd65bf2bff65d2e3a76a198a1990815dca96156a954ab639e21a1f25`.

```rust
pub mod create_file{
    use std::{fs, path::PathBuf};

use anyhow::anyhow;

use path_clean::clean;

use crate::tools::{Create_Dir::create_dir::create_dir, tools::Tools::{AgentContext, Tool}};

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

### `src/tools/FIND.rs`

- 1,635 bytes; 71 lines; SHA-256 `11212f62742b91e0e0e4e967e7a4a2593445f3354089266484a33ebd0cfffb8b`.

```rust
pub mod find{

use anyhow::{Result, anyhow, bail};
use std::path::{Path, PathBuf};
use walkdir::WalkDir;

use crate::tools::tools::Tools::{AgentContext, Tool};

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

### `src/tools/GREP.rs`

- 1,834 bytes; 87 lines; SHA-256 `c5a1b1057e882911fc10481ab1f8f741f448e6e37b4be1ebd3662d0aa7378aed`.

```rust
pub mod grep{

use anyhow::{Result, anyhow};
use std::fs;
use std::path::PathBuf;
use walkdir::WalkDir;

use crate::tools::tools::Tools::{AgentContext, Tool};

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

### `src/tools/Html.rs`

- 3,995 bytes; 137 lines; SHA-256 `0123b3e1b613d8a69b1d487d43238696465d635c13ca4c0a58c4c9bf17b896e1`.

```rust
pub mod html{
    use anyhow::anyhow;
use reqwest::blocking::Client;
    use scraper::{Html, Selector};
use serde::Deserialize;

use crate::tools::tools::Tools::Tool;

    fn get_url(url: &str) -> String{
        let html = reqwest::blocking::get(url).unwrap().text().unwrap();
        html
    }


    fn get_url_selector(url: &str, selectors: Vec<String>) -> String {
        let html = Client::new().get(url).send().map_err(|e| e.to_string()).unwrap().error_for_status().map_err(|e| e.to_string()).unwrap().text().map_err(|e| e.to_string()).unwrap();
        let page = Html::parse_document(&html);
        let mut ret = String::new();
        for j in &selectors {
            let selector = Selector::parse(j).map_err(|e| e.to_string()).unwrap();
            ret = ret + "\n\n" + j + ":\n";
            for i in page.select(&selector) {
                let text = i.text().collect::<String>().trim().to_owned();
                if !text.is_empty() {
                    ret = ret + &text + "\n";
                }
            }
        }
        ret
    }

    pub struct Get_html;
    impl Tool for Get_html{
        fn description(&self) -> &'static str {
            "Returns raw html for a url"
        }

        fn name(&self) -> &'static str {
            "get_html"
        } 

        fn execute(
            &self,
            _ctx:&mut crate::tools::tools::Tools::AgentContext,
            args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            
            let url = args.get("url").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing url"))?;
            Ok(get_url(url))
        }


    }

    pub struct Get_html_selectors;

#[derive(Debug, Deserialize)]
struct Selectors{
    selectors: Vec<String>,
}

    impl Tool for Get_html_selectors{
        fn description(&self) -> &'static str {
            "Returns String containg all elements of the corresponding provided array of html selectors"
        }

        fn name(&self) -> &'static str {
            "get_html_selectors"
        } 

        fn execute(
            &self,
            _ctx:&mut crate::tools::tools::Tools::AgentContext,
            args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            
            let url = args.get("url").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing url"))?;
            let selectors: Vec<String> = serde_json::from_value(args.get("selectors").ok_or_else(|| anyhow!("No selectors provided"))?.clone(),)?;
            Ok(get_url_selector(url,selectors))
        }


    }

    pub fn parse_html(body: &str,selectors: Vec<String>) -> String{
        let page = Html::parse_document(&body);
        let mut ret = String::new();
        for j in &selectors {
            let selector = Selector::parse(j).map_err(|e| e.to_string()).unwrap();
            ret = ret + "\n\n" + j + ":\n";
            for i in page.select(&selector) {
                let text = i.text().collect::<String>().trim().to_owned();
                if !text.is_empty() {
                    ret = ret + &text + "\n";
                }
            }
        }
        ret
    }

    pub struct Parse_html;

    impl Tool for Parse_html{
        fn name(&self) -> &'static str {
            "parse_html"
        }

        fn description(&self) -> &'static str {
            "Will take a html and parse elements of the required selectors provided in selectors array"
        }

        fn execute(
            &self,
            _ctx:&mut crate::tools::tools::Tools::AgentContext,
            args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            
            let body = args.get("body").and_then(serde_json::Value::as_str).ok_or_else(|| anyhow!("Missing html body"))?;
            let selectors: Vec<String> = serde_json::from_value(args.get("selectors").ok_or_else(|| anyhow!("No selectors provided"))?.clone(),)?;
            Ok(parse_html(body,selectors))

        }



    }







}
```

### `src/tools/List_Dir.rs`

- 1,500 bytes; 48 lines; SHA-256 `2b62c4f4115550de73f318c5562e068d4f9cdd74f8ae336d15f7a1370e425d34`.

```rust
pub mod list_dir{
    use std::{fs, os::unix::fs::PermissionsExt, path::PathBuf};

use anyhow::anyhow;

use crate::tools::tools::Tools::{AgentContext, Tool, mode_to_string};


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

### `src/tools/mod.rs`

- 288 bytes; 16 lines; SHA-256 `88e282c94109ff10d84fcadf53f5855b13e58ba69650346200e54aaee5a0135c`.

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
pub mod Rag_tools;
pub mod Html;
```

### `src/tools/Modify_File.rs`

- 2,529 bytes; 83 lines; SHA-256 `5a7183db3c0d97a3064287c33f9196e21a31cfda4f3a4793ed307cb1f921a200`.

```rust
pub mod modify_file{
    use std::path::PathBuf;

use serde::Deserialize;

use path_clean::clean;

use crate::tools::{Cat_File::cat_file::cat_file, Create_File::create_file::create_file, Write_File::write_file::_write_file, tools::Tools::{AgentContext, Tool}};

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

### `src/tools/Print_WD.rs`

- 694 bytes; 39 lines; SHA-256 `6d36279117ce9fb8977eedc6de6a4c1a73e444d2d4a716c1451b67f7f9886007`.

```rust
pub mod print_wd{
    use std::path::PathBuf;

use crate::tools::tools::Tools::{AgentContext, Tool};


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

### `src/tools/Rag_tools.rs`

- 5,576 bytes; 139 lines; SHA-256 `cad7af20d0632cb1ce1eeb2d11cd41351be3198586a948118b14e9b79ead3a1c`.

```rust
pub mod rag_tools{
    use std::collections::HashMap;
    use crate::{helper::Helper::{COLLECTION_N, VSTORE_N}, tools::tools::Tools::Tool, vstore::{embed::embed::EmbedMethod, vstore::Vstore::{VectorStore, VectorStoreConfig}}};
    use crate::vstore::embed::embed::generate_embedding;
    use anyhow::anyhow;

    fn retrieve(query:String, vstore: &VectorStore, method:EmbedMethod, vdim:usize, win_len:usize, top_k:usize) -> anyhow::Result<String>{
        let results = vstore.get_top_k(&generate_embedding(&query, method, vdim, win_len), top_k).map_err(|e| anyhow!("Failed to get top k: {}", e))?;
        Ok(results.iter().map(|x| {
                let text = vstore.get_text(&x.id).ok().flatten().unwrap_or_else(|| "No text available".to_string());
                format!("{} \nScore: {:.4}\nID: {}", text, x.score, x.id)
            }).collect::<Vec<String>>().join("\n\n---\n\n"))
    }

    fn filter_meta(query:String, meta:HashMap<String,String>, vstore: &VectorStore, method:EmbedMethod, vdim:usize, win_len:usize, top_k:usize) -> anyhow::Result<String>{
        let results = vstore.search_with_metadata_filter(&generate_embedding(&query, method, vdim, win_len), top_k, meta).map_err(|e| anyhow!("Failed to search with metadata filter: {}", e))?;
        Ok(results.iter().map(|x| {
                let text = vstore.get_text(&x.id).ok().flatten().unwrap_or_else(|| "No text available".to_string());
                let metadata = vstore.get_metadata(&x.id).ok().flatten().unwrap_or_else(|| HashMap::new());                
                let meta_str = metadata.iter().map(|(k, v)| format!("{}: {}", k, v)).collect::<Vec<_>>().join(", ");
                format!("{} \nScore: {:.4}\nMetadata: {{{}}}\nID: {}", text, x.score, meta_str, x.id)
            }).collect::<Vec<String>>().join("\n\n---\n\n"))
    }


    pub struct Get_top_k{
        pub vstore: Option<VectorStore>,
        pub embed_model:EmbedMethod,
        pub top_k:usize,
        pub vdim:usize,
        pub win_len:usize,
    }

    impl Get_top_k{
        pub fn new(embed_model:EmbedMethod,top_k:usize,vdim:usize,win_len:usize) -> Self{

            Self { embed_model, top_k, vdim, win_len,vstore:None}
            }

        pub fn add_vstore(&mut self,vstorepath:String,collection:String){
            let vstore_conf = VectorStoreConfig{path:vstorepath,collection_name:collection};
            let vstore = VectorStore::new(vstore_conf).unwrap();
            self.vstore = Some(vstore)
        }

        }

    impl Tool for Get_top_k{
        fn description(&self) -> &'static str {
            "Returns the top k closest vector embedded chunks to the query"
        }
        fn name(&self) -> &'static str {
            "get_top_k"
        }
        fn execute(
            &self,
            _ctx:&mut crate::tools::tools::Tools::AgentContext,
            args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            let query = args.get("query")
                .and_then(|v| v.as_str())
                .ok_or_else(|| anyhow!("Missing 'query' argument"))?
                .to_string();
            let vstore = if let Some(x) = &self.vstore{
                x
            }else{
                &VectorStore::default()
            };

            retrieve(query,vstore, self.embed_model, self.vdim, self.win_len, self.top_k)
        }
    }




    pub struct Filter_by_metadata{
        pub vstore: Option<VectorStore>,
        pub embed_model:EmbedMethod,
        pub top_k:usize,
        pub vdim:usize,
        pub win_len:usize,
    }

    impl Filter_by_metadata{
        pub fn new(embed_model:EmbedMethod,top_k:usize,vdim:usize,win_len:usize) -> Self{
            Self { embed_model, top_k, vdim, win_len,vstore:None}
        }

        pub fn add_vstore(&mut self,vstorepath:String,collection:String){
            let vstore_conf = VectorStoreConfig{path:vstorepath,collection_name:collection};
            let vstore = VectorStore::new(vstore_conf).unwrap();
            self.vstore = Some(vstore)
        }

    }

    impl Tool for Filter_by_metadata{
        fn description(&self) -> &'static str {
            "Returns the top k closest vector embedded chunks to the query filtered by metadata"
        }
        fn name(&self) -> &'static str {
            "filter_by_metadata"
        }
        fn execute(
            &self,
            _ctx:&mut crate::tools::tools::Tools::AgentContext,
            args: serde_json::Value,
        ) -> anyhow::Result<String>
        {
            let query = args.get("query")
                .and_then(|v| v.as_str())
                .ok_or_else(|| anyhow!("Missing 'query' argument"))?
                .to_string();
            
            let metadata_value = args.get("metadata")
                .ok_or_else(|| anyhow!("Missing 'metadata' argument"))?;
            
            let metadata: HashMap<String, String> = serde_json::from_value(metadata_value.clone())
                .map_err(|e| anyhow!("Invalid metadata format: {}", e))?;
            let vstore = if let Some(x) = &self.vstore{
                x
            }else{
                &VectorStore::default()
            };
            filter_meta(query, metadata, vstore, self.embed_model, self.vdim, self.win_len, self.top_k)
        }
    }

    // Create instances for easy registration
    pub fn get_top_k_default() -> Get_top_k {
        Get_top_k::new(EmbedMethod::Semantic, 5, 384, 3)
    }

    pub fn filter_by_metadata_default() -> Filter_by_metadata {
        Filter_by_metadata::new(EmbedMethod::Semantic, 5, 384, 3)
    }
}
```

### `src/tools/Remove_Dir.rs`

- 1,558 bytes; 58 lines; SHA-256 `6427094145a5af437826c200a5c0cec790cd11ccaaaf48175266f633928165a4`.

```rust
pub mod remove_dir{
    use std::{fs, path::PathBuf};

use anyhow::anyhow;

use crate::tools::tools::Tools::{AgentContext, Tool};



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

### `src/tools/tools.rs`

- 5,191 bytes; 187 lines; SHA-256 `964489c83817c9ee5a4db7c955482b874288bd00b778ee68b47fdb13414c5720`.

```rust
pub mod Tools{
    use std::{collections::HashMap, path::PathBuf};

use crate::tools::{Cargo_Call::cargo_call::cargo, Cat_File::cat_file::cat, Change_Dir::change_dir::cd, Command::command::Bash, Create_Dir::create_dir::mkdir, Create_File::create_file::touch, FIND::find::find, GREP::grep::Grep, Html::html::{Get_html, Get_html_selectors}, List_Dir::list_dir::ls, Modify_File::modify_file::edit, Print_WD::print_wd::pwd, Rag_tools::rag_tools::{filter_by_metadata_default, get_top_k_default}, Remove_Dir::remove_dir::rm, Write_File::write_file::write_file};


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
        reg.register(Get_html);
        reg.register(Get_html_selectors);
        reg.register(get_top_k_default());
        reg.register(filter_by_metadata_default());
        

    }

pub fn generate_tool_guide(tools: &ToolRegistry) -> String {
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



}
```

### `src/tools/Write_File.rs`

- 1,659 bytes; 51 lines; SHA-256 `246ccbb912c3f37c6bc88c72d939577465401f6e238be9282b2f0f3e5066e9f8`.

```rust
pub mod write_file{
    use std::{fs::write, path::PathBuf};

use crate::tools::{Create_Dir::create_dir::create_dir, tools::Tools::{AgentContext, Tool}};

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

### `src/vstore/embed.rs`

- 8,680 bytes; 242 lines; SHA-256 `d240fc255b153cde4dd4b14cf9b78e89b6175166191ba61ae34680085e43a284`.

```rust
pub mod embed {
    use std::{collections::{HashMap, HashSet}};
    use regex::Regex;
    #[derive(Debug, Clone, Copy)]
    pub enum EmbedMethod {
        Semantic,
        Cluster,
        TfIdf,
        Graph,
    }

    impl From<String> for EmbedMethod{
        fn from(value: String) -> Self {
            match &value.to_lowercase()[..]{
                "semantic" => EmbedMethod::Semantic,
                "cluster" => EmbedMethod::Cluster,
                "tf-idf" | "tfidf" => EmbedMethod::TfIdf,
                "graph" => EmbedMethod::Graph,
                _ => EmbedMethod::Semantic
            }
        }

    }


    pub fn generate_embedding(text: &str, method: EmbedMethod,vdim:usize,win_len:usize) -> Vec<f32> {
        match method {
            EmbedMethod::Semantic => semantic_embedding(text,vdim),
            EmbedMethod::Cluster => cluster_embedding(text,vdim,win_len),
            EmbedMethod::TfIdf => tfidf_embedding(text,vdim),
            EmbedMethod::Graph => graph_embedding(text,vdim),
        }
    }

    pub fn semantic_embedding(text: &str,vdim:usize) -> Vec<f32> {
        let re = Regex::new(r"[a-zA-Z0-9]+").unwrap();
        let words: Vec<String> = re.find_iter(text).map(|m| m.as_str().to_lowercase()).collect();
        let l = words.len();
        if words.is_empty() {
            return vec![0.0_f32; vdim];
        }
        
        let mut vocab: HashMap<String, usize> = HashMap::new();
        let mut tf: HashMap<String, f32> = HashMap::new();
        for i in &words {
            if !vocab.contains_key(i) {
                vocab.insert(i.clone(), vocab.len());
            }
            *tf.entry(i.clone()).or_insert(0.0) += 1.0;
        }
        let mut embedding = vec![0.0_f32; vocab.len().max(vdim)];        

       // Improves embeddings with positional bias weights
        for (w, c) in tf {
            if let Some(&idx) = vocab.get(&w) {
                if idx < embedding.len() {
                    let pos_ratio = 1.0 + (words.iter().position(|x| *x == w).unwrap_or(0) as f32 / words.len() as f32);
                    embedding[idx] = (c / l as f32) * pos_ratio;
                }
            }
        }
        normalize(&mut embedding);
        pad(&mut embedding, vdim);
        embedding
    }

    pub fn cluster_embedding(text: &str,vdim:usize,window_size:usize) -> Vec<f32> {
        let re = Regex::new(r"[a-zA-Z0-9]+").unwrap();
        let words: Vec<String> = re.find_iter(text).map(|m| m.as_str().to_lowercase()).collect();
        // Since for a comparing we need atleast 2 words
        if words.len() < 2 {
            return vec![0.0; vdim];
        }
        let mut co_occurrence: HashMap<(String, String), f32> = HashMap::new();
        for i in 0..words.len() {
            let start = (i - window_size).max(0);
            let end = (i + window_size + 1).min(words.len());
            for j in start..end {
                if i != j {
                    let ins = if words[i] < words[j] {
                        (words[i].clone(), words[j].clone())
                    } else {
                        (words[j].clone(), words[i].clone())
                    };
                    *co_occurrence.entry(ins).or_insert(0.0) += 1.0;
                }
            }
        }
        
        let mut vocab: HashMap<String, usize> = HashMap::new();
        for word in &words {
            if !vocab.contains_key(word) {
                vocab.insert(word.clone(), vocab.len());
            }
        }
        let mut embedding = vec![0.0; vocab.len().max(vdim)];
        
        for (w, &i) in &vocab {
            if i < embedding.len() {
                let mut score = 0.0;
                for ((w1, w2), count) in &co_occurrence {
                    if w1 == w || w2 == w {
                        score += count;
                    }
                }
                embedding[i] = score / co_occurrence.len().max(1) as f32;
            }
        }
        
        normalize(&mut embedding);
        pad(&mut embedding, vdim);
        embedding
    }

    /// TF-IDF embedding with document frequency normalization
    pub fn tfidf_embedding(text: &str,vdim:usize) -> Vec<f32> {
        let re = Regex::new(r"[a-zA-Z0-9]+").unwrap();
        let words: Vec<String> = re.find_iter(text).map(|m| m.as_str().to_lowercase()).collect();
        if words.is_empty() {
            return vec![0.0; vdim];
        }
        
        let mut vocab: HashMap<String, usize> = HashMap::new();
        let mut tf: HashMap<String, f32> = HashMap::new();
        for word in &words {
            if !vocab.contains_key(word) {
                vocab.insert(word.clone(), vocab.len());
            }
            *tf.entry(word.clone()).or_insert(0.0) += 1.0;
        }
        
        let (tot,tot_uniq) = (words.len() as f32,vocab.len() as f32);
        let mut embedding = vec![0.0; vocab.len().max(vdim)];
        
        for (word, count) in tf {
            if let Some(&idx) = vocab.get(&word) {
                if idx < embedding.len() {
                    let tf = count / tot;
                    let idf = (tot_uniq / (1.0 + count)).ln_1p();
                    embedding[idx] = tf * idf;
                }
            }
        }
        
        normalize(&mut embedding);
        pad(&mut embedding, vdim);   
        embedding
    }

    /// Uses Word adjacency graph
    pub fn graph_embedding(text: &str,vdim:usize) -> Vec<f32> {
        let re = Regex::new(r"[a-zA-Z0-9]+").unwrap();
        let words: Vec<String> = re.find_iter(text).map(|m| m.as_str().to_lowercase()).collect();
        // Need two nodes for an edge 
        if words.len() < 2 {
            return vec![0.0; vdim];
        }
        
        let mut adjacency: HashMap<String, HashSet<String>> = HashMap::new();
        for i in 0..words.len() - 1 {
            adjacency.entry(words[i].clone()).or_insert_with(HashSet::new).insert(words[i + 1].clone());
            adjacency.entry(words[i + 1].clone()).or_insert_with(HashSet::new).insert(words[i].clone());
        }
        
        // Calculate graph centrality measures
        let mut vocab: HashMap<String, usize> = HashMap::new();
        for word in &words {
            if !vocab.contains_key(word) {
                vocab.insert(word.clone(), vocab.len());
            }
        }
        let mut embedding = vec![0.0; vocab.len().max(vdim)];
        
        for (word, &idx) in &vocab {
            if idx < embedding.len() {
                // Degree centrality
                let degree = adjacency.get(word).map(|s| s.len()).unwrap_or(0) as f32;
                // PageRank-like score
                let mut pagerank = degree;
                if let Some(neighbors) = adjacency.get(word) {
                    for neighbor in neighbors {
                        if let Some(neighbor_degree) = adjacency.get(neighbor).map(|s| s.len()) {
                            pagerank += 1.0 / (neighbor_degree as f32 + 1.0);
                        }
                    }
                }
                
                embedding[idx] = pagerank / (words.len() as f32);
            }
        }
        
        normalize(&mut embedding);
        pad(&mut embedding, vdim);
        embedding
    }

    fn normalize(vec: &mut [f32]) {
        let mag: f32 = vec.iter().map(|x| x * x).sum::<f32>().sqrt();
        if mag > 0.0 {
            for val in vec.iter_mut() {
                *val /= mag;
            }
        }
    }

    fn pad(vec: &mut Vec<f32>, target_dim: usize) {
        vec.resize(target_dim, 0.0);
    }

    fn cosine_similarity(a: &[f32], b: &[f32]) -> f32 {
        if a.len() != b.len() {
            return 0.0;
        }
        let dot_prod: f32 = a.iter().zip(b.iter()).map(|(x, y)| x * y).sum();
        let mod_a: f32 = a.iter().map(|x| x * x).sum::<f32>().sqrt();
        let mod_b: f32 = b.iter().map(|x| x * x).sum::<f32>().sqrt();

        if mod_a == 0.0 || mod_b == 0.0 {
            0.0
        } else {
            dot_prod / (mod_b * mod_a)
        }
    }

    pub fn hybrid_embedding(text: &str, weights: &[(EmbedMethod, f32)],vdim:usize,win_len:Option<usize>) -> Vec<f32> {
        let mut ret = vec![0.0; vdim];
        let tot_wt: f32 = weights.iter().map(|(_, w)| w).sum();
        if tot_wt == 0.0 {
            return ret;
        }
        for (m, w) in weights {
            let embedding = generate_embedding(text, *m,vdim,win_len.unwrap_or(3));
            let normalized_weight = w / tot_wt;
            
            for (i, &val) in embedding.iter().enumerate() {
                ret[i] += val * normalized_weight;
            }
        }
        normalize(&mut ret);
       ret 
    }
}
```

### `src/vstore/mod.rs`

- 31 bytes; 2 lines; SHA-256 `a15e080434c90daac12764713edb88538163adb5121d17bf5e62fcf6cd231e10`.

```rust
pub mod vstore;
pub mod embed;
```

### `src/vstore/vstore.rs`

- 14,971 bytes; 446 lines; SHA-256 `3a0a6bc4b6717122fc161466107a5e0203299cc42363ecab4f854f3024ea0be8`.

```rust
pub mod Vstore{
use sled::{Db, Tree};
use serde::{Deserialize, Serialize};
use std::collections::{HashMap, HashSet};
use uuid::Uuid;
use regex::Regex;

use crate::{helper::Helper::{COLLECTION_N, VSTORE_N}, vstore::vstore::Vstore};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct VectorStoreConfig {
    pub path: String, // Where we store the embedded store for resilience
    pub collection_name: String, 
}

impl Default for VectorStoreConfig {
    fn default() -> Self {
        VectorStoreConfig {
            path: "./data/vstore".to_string(),
            collection_name: "default_collection".to_string(),
        }
    }
}

#[derive(Debug, Clone)]
pub struct VectorStore {
    db: Db,
    vectors_tree: Tree,
    metadata_tree: Tree,
    text_tree: Tree,
    config: VectorStoreConfig,
}

impl Default for VectorStore{
    fn default() -> Self {
        VectorStore::new(VectorStoreConfig{path: VSTORE_N.to_string(),collection_name:COLLECTION_N.to_string()}).unwrap()
    }
}

impl VectorStore {
    pub fn new(config: VectorStoreConfig) -> Result<Self, Box<dyn std::error::Error>> {
        let db_path = format!("{}/{}", config.path, config.collection_name);
        let db = sled::open(&db_path)?;
        
        let vectors_tree = db.open_tree("vectors")?;
        let metadata_tree = db.open_tree("metadata")?;
        let text_tree = db.open_tree("text")?;
        
        Ok(VectorStore {
            db,
            vectors_tree,
            metadata_tree,
            text_tree,
            config,
        })
    }

    pub fn from_path(path: &str) -> Result<Self, Box<dyn std::error::Error>> {
        let config = VectorStoreConfig {
            path: path.to_string(),
            ..Default::default()
        };
        Self::new(config)
    }

    // Insert single data into vstore
    pub fn insert(
        &self,
        id: Option<String>,
        vector: Vec<f32>,
        meta: Option<HashMap<String, serde_json::Value>>,
        text: Option<String>,
    ) -> Result<String, Box<dyn std::error::Error>> {
        let point_id = id.unwrap_or_else(|| Uuid::new_v4().to_string());
        
        // Store vector
        let vector_bytes = bincode::serialize(&vector)?;
        self.vectors_tree.insert(point_id.as_bytes(), vector_bytes)?;
        
        // Store metadata
        if let Some(metadata) = meta {
            let metadata_bytes = serde_json::to_vec(&metadata)?;
            self.metadata_tree.insert(point_id.as_bytes(), metadata_bytes)?;
        }
        
        // Store text for BM25 retrieval
        if let Some(text_content) = text {
            self.text_tree.insert(point_id.as_bytes(), text_content.as_bytes())?;
        }
        
        self.db.flush()?;
        Ok(point_id)
    }

    // Insert list of data into vstore
    pub fn insert_batch(
        &self,
        points: Vec<(Option<String>, Vec<f32>, Option<HashMap<String, serde_json::Value>>, Option<String>)>,
    ) -> Result<Vec<String>, Box<dyn std::error::Error>> {
        let mut ids = Vec::new();
        
        for (id, vector, meta, text) in points {
            let point_id = id.unwrap_or_else(|| Uuid::new_v4().to_string());
            
            let vector_bytes = bincode::serialize(&vector)?;
            self.vectors_tree.insert(point_id.as_bytes(), vector_bytes)?;
            
            if let Some(metadata) = meta {
                let metadata_bytes = serde_json::to_vec(&metadata)?;
                self.metadata_tree.insert(point_id.as_bytes(), metadata_bytes)?;
            }
            
            if let Some(text_content) = text {
                self.text_tree.insert(point_id.as_bytes(), text_content.as_bytes())?;
            }
            
            ids.push(point_id);
        }
        
        self.db.flush()?;
        Ok(ids)
    }

    // Search a single id for embedding
    pub fn get(&self, id: &str) -> Result<Option<Vec<f32>>, Box<dyn std::error::Error>> {
        if let Some(vector_bytes) = self.vectors_tree.get(id.as_bytes())? {
            let vector = bincode::deserialize(&vector_bytes)?;
            Ok(Some(vector))
        } else {
            Ok(None)
        }
    }

    // Search a single id for metadata 
    pub fn get_metadata(&self, id: &str) -> Result<Option<HashMap<String, serde_json::Value>>, Box<dyn std::error::Error>> {
        if let Some(metadata_bytes) = self.metadata_tree.get(id.as_bytes())? {
            let metadata = serde_json::from_slice(&metadata_bytes)?;
            Ok(Some(metadata))
        } else {
            Ok(None)
        }
    }

    // Search a single id for text content
    pub fn get_text(&self, id: &str) -> Result<Option<String>, Box<dyn std::error::Error>> {
        if let Some(text_bytes) = self.text_tree.get(id.as_bytes())? {
            let text = String::from_utf8(text_bytes.to_vec())?;
            Ok(Some(text))
        } else {
            Ok(None)
        }
    }

    pub fn get_top_k(
        &self,
        query_vector: &[f32],
        top_k: usize,
    ) -> Result<Vec<SearchResult>, Box<dyn std::error::Error>> {
        let mut results: Vec<SearchResult> = Vec::new();
        
        for item in self.vectors_tree.iter() {
            let (key, value) = item?;
            let id = String::from_utf8_lossy(&key).to_string();
            let vector: Vec<f32> = bincode::deserialize(&value)?;
            
            let similarity = cosine_similarity(query_vector, &vector);
            results.push(SearchResult {
                id,
                score: similarity,
            });
        }
        
        results.sort_by(|a, b| b.score.partial_cmp(&a.score).unwrap_or(std::cmp::Ordering::Equal));
        results.truncate(top_k);
        
        Ok(results)
    }

    pub fn search_with_metadata_filter(
        &self,
        query_vector: &[f32],
        top_k: usize,
        metadata_filter: HashMap<String, String>,
    ) -> Result<Vec<SearchResult>, Box<dyn std::error::Error>> {
        let mut results: Vec<SearchResult> = Vec::new();
        
        for item in self.vectors_tree.iter() {
            let (key, value) = item?;
            let id = String::from_utf8_lossy(&key).to_string();
            let vector: Vec<f32> = bincode::deserialize(&value)?;
            
            if let Some(metadata_bytes) = self.metadata_tree.get(&key)? {
                let metadata: HashMap<String, serde_json::Value> = serde_json::from_slice(&metadata_bytes)?;
                
                let matches = metadata_filter.iter().all(|(k, v)| {
                    metadata.get(k)
                        .and_then(|val| val.as_str())
                        .map(|s| s == v)
                        .unwrap_or(false)
                });
                
                if matches {
                    let similarity = cosine_similarity(query_vector, &vector);
                    results.push(SearchResult {
                        id,
                        score: similarity,
                    });
                }
            }
        }
        
        results.sort_by(|a, b| b.score.partial_cmp(&a.score).unwrap_or(std::cmp::Ordering::Equal));
        results.truncate(top_k);
        
        Ok(results)
    }

    pub fn delete(&self, id: &str) -> Result<(), Box<dyn std::error::Error>> {
        self.vectors_tree.remove(id.as_bytes())?;
        self.metadata_tree.remove(id.as_bytes())?;
        self.text_tree.remove(id.as_bytes())?;
        self.db.flush()?;
        Ok(())
    }

    pub fn delete_batch(&self, ids: Vec<String>) -> Result<(), Box<dyn std::error::Error>> {
        for id in ids {
            self.vectors_tree.remove(id.as_bytes())?;
            self.metadata_tree.remove(id.as_bytes())?;
            self.text_tree.remove(id.as_bytes())?;
        }
        self.db.flush()?;
        Ok(())
    }

    pub fn update(
        &self,
        id: &str,
        vector: Option<Vec<f32>>,
        payload: Option<HashMap<String, serde_json::Value>>,
    ) -> Result<(), Box<dyn std::error::Error>> {
        if let Some(vec) = vector {
            let vector_bytes = bincode::serialize(&vec)?;
            self.vectors_tree.insert(id.as_bytes(), vector_bytes)?;
        }
        
        if let Some(metadata) = payload {
            let metadata_bytes = serde_json::to_vec(&metadata)?;
            self.metadata_tree.insert(id.as_bytes(), metadata_bytes)?;
        }
        
        self.db.flush()?;
        Ok(())
    }

    pub fn count(&self) -> Result<usize, Box<dyn std::error::Error>> {
        Ok(self.vectors_tree.len())
    }

    pub fn clear(&self) -> Result<(), Box<dyn std::error::Error>> {
        self.vectors_tree.clear()?;
        self.metadata_tree.clear()?;
        self.text_tree.clear()?;
        self.db.flush()?;
        Ok(())
    }

    pub fn recreate_collection(&self) -> Result<(), Box<dyn std::error::Error>> {
        self.clear()?;
        Ok(())
    }

    pub fn semantic_retrieval(
        &self,
        query_vector: &[f32],
        top_k: usize,
    ) -> Result<Vec<SearchResult>, Box<dyn std::error::Error>> {
        self.get_top_k(query_vector, top_k)
    }

    // Keyword retrieval using BM25 scoring
    pub fn keyword_retrieval(
        &self,
        query: &str,
        top_k: usize,
        k1: f32,
        b: f32,
    ) -> Result<Vec<SearchResult>, Box<dyn std::error::Error>> {
        let query_tokens = tokenize(query);
        let mut corpus_stats = self.calculate_corpus_stats()?;
        let mut results: Vec<SearchResult> = Vec::new();
        for item in self.text_tree.iter() {
            let (key, value) = item?;
            let id = String::from_utf8_lossy(&key).to_string();
            let text = String::from_utf8(value.to_vec())?;
            let doc_tokens = tokenize(&text);
            let doc_length = doc_tokens.len() as f32;
            let avg_doc_length = corpus_stats.avg_doc_length;
            let mut bm25_score = 0.0;
            for token in &query_tokens {
                let tf = doc_tokens.iter().filter(|t| *t == token).count() as f32;
                if tf > 0.0 {
                    let df = corpus_stats.doc_freqs.get(token).copied().unwrap_or(1.0);
                    let idf = ((corpus_stats.total_docs as f32 - df + 0.5) / (df + 0.5) + 1.0).ln_1p();
                    let numerator = tf * (k1 + 1.0);
                    let denominator = tf + k1 * (1.0 - b + b * (doc_length / avg_doc_length));
                    bm25_score += idf * (numerator / denominator);
                }
            }
            
            results.push(SearchResult {
                id,
                score: bm25_score,
            });
        }
        
        results.sort_by(|a, b| b.score.partial_cmp(&a.score).unwrap_or(std::cmp::Ordering::Equal));
        results.truncate(top_k);
        
        Ok(results)
    }

    // Hybrid retrieval combining semantic and BM25 scores
    pub fn hybrid_retrieval(
        &self,
        query_vector: &[f32],
        query_text: &str,
        top_k: usize,
        semantic_weight: f32,
        keyword_weight: f32,
        k1: f32,
        b: f32,
    ) -> Result<Vec<SearchResult>, Box<dyn std::error::Error>> {
        let semantic_results = self.semantic_retrieval(query_vector, usize::MAX)?;
        let keyword_results = self.keyword_retrieval(query_text, usize::MAX, k1, b)?;
        
        let mut semantic_scores: HashMap<String, f32> = HashMap::new();
        for result in semantic_results {
            semantic_scores.insert(result.id, result.score);
        }
        
        let mut keyword_scores: HashMap<String, f32> = HashMap::new();
        for result in keyword_results {
            keyword_scores.insert(result.id, result.score);
        }
        
        // Normalize scores
        let max_semantic = semantic_scores.values().cloned().fold(0.0_f32, f32::max);
        let max_keyword = keyword_scores.values().cloned().fold(0.0_f32, f32::max);
        
        let mut all_ids: HashSet<String> = HashSet::new();
        all_ids.extend(semantic_scores.keys().cloned());
        all_ids.extend(keyword_scores.keys().cloned());
        
        let mut hybrid_results: Vec<SearchResult> = Vec::new();
        
        for id in all_ids {
            let semantic_score = semantic_scores.get(&id).copied().unwrap_or(0.0);
            let keyword_score = keyword_scores.get(&id).copied().unwrap_or(0.0);
            
            let normalized_semantic = if max_semantic > 0.0 { semantic_score / max_semantic } else { 0.0 };
            let normalized_keyword = if max_keyword > 0.0 { keyword_score / max_keyword } else { 0.0 };
            
            let hybrid_score = (normalized_semantic * semantic_weight) + (normalized_keyword * keyword_weight);
            
            hybrid_results.push(SearchResult {
                id,
                score: hybrid_score,
            });
        }
        
        hybrid_results.sort_by(|a, b| b.score.partial_cmp(&a.score).unwrap_or(std::cmp::Ordering::Equal));
        hybrid_results.truncate(top_k);
        
        Ok(hybrid_results)
    }

    fn calculate_corpus_stats(&self) -> Result<CorpusStats, Box<dyn std::error::Error>> {
        let mut doc_freqs: HashMap<String, f32> = HashMap::new();
        let mut total_doc_length: f32 = 0.0;
        let mut total_docs = 0;
        
        for item in self.text_tree.iter() {
            let (_key, value) = item?;
            let text = String::from_utf8(value.to_vec())?;
            let tokens = tokenize(&text);
            
            total_doc_length += tokens.len() as f32;
            total_docs += 1;
            
            let unique_tokens: HashSet<&String> = tokens.iter().collect();
            for token in unique_tokens {
                *doc_freqs.entry(token.clone()).or_insert(0.0) += 1.0;
            }
        }
        
        let avg_doc_length = if total_docs > 0 { total_doc_length / total_docs as f32 } else { 0.0 };
        
        Ok(CorpusStats {
            total_docs,
            avg_doc_length,
            doc_freqs,
        })
    }
}

fn cosine_similarity(a: &[f32], b: &[f32]) -> f32 {
    if a.len() != b.len() {
        return 0.0;
    }

    let dot_product: f32 = a.iter().zip(b.iter()).map(|(x, y)| x * y).sum();
    let norm_a: f32 = a.iter().map(|x| x * x).sum::<f32>().sqrt();
    let norm_b: f32 = b.iter().map(|x| x * x).sum::<f32>().sqrt();

    if norm_a == 0.0 || norm_b == 0.0 {
        0.0
    } else {
        dot_product / (norm_a * norm_b)
    }
}

// Tokenize text into lowercase words, removing punctuation
fn tokenize(text: &str) -> Vec<String> {
    let re = Regex::new(r"[a-zA-Z0-9]+").unwrap();
    re.find_iter(text)
        .map(|m| m.as_str().to_lowercase())
        .collect()
}

#[derive(Debug, Clone)]
struct CorpusStats {
    total_docs: usize,
    avg_doc_length: f32,
    doc_freqs: HashMap<String, f32>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SearchResult {
    pub id: String,
    pub score: f32,
}



}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 70,984 bytes; 2,826 lines; SHA-256 `ab45ba63ed93109f796e871d8a725f84fb568441b4111ee4a386284f6441f656`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "SystemX"
version = "0.1.0"
dependencies = [
 "anyhow",
 "bincode",
 "calamine",
 "csv",
 "grep-printer",
 "grep-regex",
 "grep-searcher",
 "path-clean",
 "pdf-extract",
 "quick-xml",
 "regex",
 "reqwest",
 "scraper",
 "serde",
 "serde_json",
 "sled",
 "tokio",
 "uuid",
 "walkdir",
 "zip",
]

[[package]]
name = "adler2"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "320119579fcad9c21884f5c4861d16174d0e06250625266f50fe6898340abefa"

[[package]]
name = "adobe-cmap-parser"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ae8abfa9a4688de8fc9f42b3f013b6fffec18ed8a554f5f113577e0b9b3212a3"
dependencies = [
 "pom",
]

[[package]]
name = "aes"
version = "0.8.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b169f7a6d4742236a0a00c541b845991d0ac43e546831af1249753ab4c3aa3a0"
dependencies = [
 "cfg-if",
 "cipher",
 "cpufeatures",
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
version = "1.0.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "330a5ed07fa54e4702c9d6c4174f74427fc0ef6e214bbd677ae50a5099946470"

[[package]]
name = "arbitrary"
version = "1.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c3d036a3c4ab069c7b410a2ce876bd74808d2d0888a82667669f8e783a898bf1"
dependencies = [
 "derive_arbitrary",
]

[[package]]
name = "atoi_simd"
version = "0.16.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c2a49e05797ca52e312a0c658938b7d00693ef037799ef7187678f212d7684cf"
dependencies = [
 "debug_unsafe",
]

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
name = "bincode"
version = "1.3.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b1f45e9417d87227c7a56d22e471c6206462cba514c7590c09aff4cf6d1ddcad"
dependencies = [
 "serde",
]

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
name = "bstr"
version = "1.13.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1f7dc094d718f2e1c1559ad110e27eeaae14a5465d3d56dd6dbd793079fbd530"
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
name = "byteorder"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fd0f2584146f6f2ef48085050886acf353beff7305ebd1ae69500e27c67f64b"

[[package]]
name = "bytes"
version = "1.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fc652a48c352aef3ea3aed32080501cf3ef6ed5da78602a020c991775b0aff04"

[[package]]
name = "bzip2"
version = "0.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f3a53fac24f34a81bc9954b5d6cfce0c21e18ec6959f44f56e8e90e4bb7c346c"
dependencies = [
 "libbz2-rs-sys",
]

[[package]]
name = "calamine"
version = "0.31.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "da56b262e8a827c6b12c3dde4ea4622e0ff542bd2e9ea5855e4cb523481d77b7"
dependencies = [
 "atoi_simd",
 "byteorder",
 "codepage",
 "encoding_rs",
 "fast-float2",
 "log",
 "quick-xml",
 "serde",
 "zip",
]

[[package]]
name = "cc"
version = "1.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c89588d05638b5b4594a3348a2d6c20277e43a7f5c5202b05cc56888475a47b8"
dependencies = [
 "find-msvc-tools",
 "jobserver",
 "libc",
 "shlex",
]

[[package]]
name = "cff-parser"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "31f5b6e9141c036f3ff4ce7b2f7e432b0f00dee416ddcd4f17741d189ddc2e9d"

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "cipher"
version = "0.4.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "773f3b9af64447d2ce9850330c473515014aa235e6a783b02db81ff39e4a3dad"
dependencies = [
 "crypto-common",
 "inout",
]

[[package]]
name = "codepage"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "48f68d061bc2828ae826206326e61251aca94c1e4a5305cf52d9138639c918b4"
dependencies = [
 "encoding_rs",
]

[[package]]
name = "constant_time_eq"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7c74b8349d32d297c9134b8c88677813a227df8f779daa29bfc29c183fe3dca6"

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
name = "crossbeam-epoch"
version = "0.9.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2d6914041f254d6e9176c01941b21115dcfb7089e55135a35411081bd106ef3f"
dependencies = [
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-utils"
version = "0.8.22"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "61803da095bee82a81bb1a452ecc25d3b2f1416d1897eb86430c6159ef717c17"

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
name = "cssparser"
version = "0.35.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4e901edd733a1472f944a45116df3f846f54d37e67e68640ac8bb69689aca2aa"
dependencies = [
 "cssparser-macros",
 "dtoa-short",
 "itoa",
 "phf",
 "smallvec",
]

[[package]]
name = "cssparser-macros"
version = "0.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "13b588ba4ac1a99f7f2964d24b3d896ddc6bf847ee3855dbd4366f058cfcd331"
dependencies = [
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "csv"
version = "1.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "52cd9d68cf7efc6ddfaaee42e7288d3a99d613d4b50f76ce9827ae0c6e14f938"
dependencies = [
 "csv-core",
 "itoa",
 "ryu",
 "serde_core",
]

[[package]]
name = "csv-core"
version = "0.1.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "704a3c26996a80471189265814dbc2c257598b96b8a7feae2d31ace646bb9782"
dependencies = [
 "memchr",
]

[[package]]
name = "debug_unsafe"
version = "0.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7eed2c4702fa172d1ce21078faa7c5203e69f5394d48cc436d25928394a867a2"

[[package]]
name = "deflate64"
version = "0.1.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac6b926516df9c60bfa16e107b21086399f8285a44ca9711344b9e553c5146e2"

[[package]]
name = "deranged"
version = "0.5.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7cd812cc2bc1d69d4764bd80df88b4317eaef9e773c75226407d9bc0876b211c"

[[package]]
name = "derive_arbitrary"
version = "1.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e567bd82dcff979e4b03460c307b3cdc9e96fde3d73bed1496d2bc75d9dd62a"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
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
 "subtle",
]

[[package]]
name = "displaydoc"
version = "0.2.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1ac70aa55017e108007fbaf5aa0f54b021c98f92ff8af59d42eda9da96e3dd4f"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "dtoa"
version = "1.0.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4c3cf4824e2d5f025c7b531afcb2325364084a16806f6d47fbc1f5fbd9960590"

[[package]]
name = "dtoa-short"
version = "0.3.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cd1511a7b6a56299bd043a9c167a6d2bfb37bf84a6dfceaba651168adfb43c87"
dependencies = [
 "dtoa",
]

[[package]]
name = "ego-tree"
version = "0.10.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b2972feb8dffe7bc8c5463b1dacda1b0dfbed3710e50f977d965429692d74cd8"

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
name = "euclid"
version = "0.20.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2bb7ef65b3777a325d1eeefefab5b6d4959da54747e33bd6258e789640f307ad"
dependencies = [
 "num-traits",
]

[[package]]
name = "fast-float2"
version = "0.2.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8eb564c5c7423d25c886fb561d1e4ee69f72354d16918afa32c08811f6b6a55"

[[package]]
name = "fastrand"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "da7c62ceae207dd37ea5b845da6a0696c799f85e97da1ab5b7910be3c1c80223"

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
 "miniz_oxide",
 "zlib-rs",
]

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
name = "fs2"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9564fc758e15025b46aa6643b1b77d047d1a56a1aea6e01002ac0c7026876213"
dependencies = [
 "libc",
 "winapi",
]

[[package]]
name = "futf"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "df420e2e84819663797d1ec6544b13c5be84629e7bb00dc960d6917db2987843"
dependencies = [
 "mac",
 "new_debug_unreachable",
]

[[package]]
name = "futures-channel"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "262590f4fe6afeb0bc83be1daa64e52657fe185690a958af7f3ad0e92085c5ae"
dependencies = [
 "futures-core",
 "futures-sink",
]

[[package]]
name = "futures-core"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2cd50c473c80f6d7c3670a752354b8e569b1a7cbfdc0419ec88e5edad85e0dc7"

[[package]]
name = "futures-io"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4577ecaa3c4f96589d473f679a71b596316f6641bc350038b962a5daf0085d7a"

[[package]]
name = "futures-sink"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e34418ac499d6305c2fb5ad0ed2f6ac998c5f8ca209b4510f7f94242c647e307"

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
 "futures-io",
 "futures-sink",
 "futures-task",
 "memchr",
 "pin-project-lite",
 "slab",
]

[[package]]
name = "fxhash"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c31b6d751ae2c7f11320402d34e41349dd1016f8d5d45e48c4312bc8625af50c"
dependencies = [
 "byteorder",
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
 "unicode-width",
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
name = "grep-matcher"
version = "0.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f9417543f4870fc8f1c8e1af870afae2431007626d9e703fce6471c468d33847"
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
version = "0.1.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72348823a0eafc4bc2e9051064f28b5b42cc100b571b3a35d67918d711efcbc6"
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
name = "hmac"
version = "0.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6c49c37c09c17a53d937dfbb742eb3a961d65a994e6bcdcf37e7399d0cc8ab5e"
dependencies = [
 "digest",
]

[[package]]
name = "html5ever"
version = "0.35.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "55d958c2f74b664487a2035fe1dadb032c48718a03b63f3ab0b8537db8549ed4"
dependencies = [
 "log",
 "markup5ever",
 "match_token",
]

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
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ca2a8f2913ee65f60facd6a5905613afaa448497a0230cc41ce022d93290bc2c"
dependencies = [
 "bytes",
 "http",
]

[[package]]
name = "http-body-util"
version = "0.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e9f41fd6a08e4d4ec69df65976da761afd5ad5e58a9d4acb46bd1c953a9e3ff2"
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
version = "1.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d22053281f852e11534f5198498373cbb59295120a20771d90f7ed1897490a72"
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
name = "inout"
version = "0.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "879f10e63c20629ecabbb64a8010319738c66a5cd0c29b02d63d272b03751d01"
dependencies = [
 "generic-array",
]

[[package]]
name = "instant"
version = "0.1.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e0242819d153cba4b4b05a5a8f2a7e9bbf97b6055b2a002b395c96b5ff3c0222"
dependencies = [
 "cfg-if",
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
version = "0.3.103"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "53b44bfcdb3f8d5837a46dae1ca9660a837176eee74a28b229bc626816589102"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

[[package]]
name = "libbz2-rs-sys"
version = "0.2.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "34b357333733e8260735ba5894eb928c02ecc69c78715f01a8019e7fa7f2db4c"

[[package]]
name = "libc"
version = "0.2.188"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "22053b6a34f84abc97f9129e61334f40174659a1b9bd18c970b83db6a9a6348b"

[[package]]
name = "liblzma"
version = "0.4.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "45aec2360b3933207e27908049d8e4df4e476b58180afb1e56b2a4fb72efe4ba"
dependencies = [
 "liblzma-sys",
]

[[package]]
name = "liblzma-sys"
version = "0.4.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a046c7f353ba30f810545151e04f63545833803f5b86ee3ddf1517247fe560a5"
dependencies = [
 "cc",
 "libc",
 "pkg-config",
]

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
name = "lopdf"
version = "0.34.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c5c8ecfc6c72051981c0459f75ccc585e7ff67c70829560cda8e647882a9abff"
dependencies = [
 "encoding_rs",
 "flate2",
 "indexmap",
 "itoa",
 "log",
 "md-5",
 "nom",
 "rangemap",
 "time",
 "weezl",
]

[[package]]
name = "mac"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c41e0c4fef86961ac6d6f8a82609f55f31b05e4fce149ac5710e439df7619ba4"

[[package]]
name = "markup5ever"
version = "0.35.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "311fe69c934650f8f19652b3946075f0fc41ad8757dbb68f1ca14e7900ecc1c3"
dependencies = [
 "log",
 "tendril",
 "web_atoms",
]

[[package]]
name = "match_token"
version = "0.35.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac84fd3f360fcc43dc5f5d186f02a94192761a080e8bc58621ad4d12296a58cf"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "md-5"
version = "0.10.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d89e7ee0cfbedfc4da3340218492196241d89eefb6dab27de5df917a6d2e78cf"
dependencies = [
 "cfg-if",
 "digest",
]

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
name = "new_debug_unreachable"
version = "1.0.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "650eef8c711430f1a879fdd01d4745a7deea475becfb90269c06775983bbf086"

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
name = "num-conv"
version = "0.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "521739c6d2bac4aa25192232afe6841231376b2b26d4d9fae5ecf8ca5772e441"

[[package]]
name = "num-traits"
version = "0.2.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "071dfc062690e90b734c0b2273ce72ad0ffa95f0c74596bc250dcfd960262841"
dependencies = [
 "autocfg",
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
 "bitflags 2.13.1",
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
 "syn 2.0.119",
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
version = "0.11.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7d17b78036a60663b797adeaee46f5c9dfebb86948d1255007a1d6be0271ff99"
dependencies = [
 "instant",
 "lock_api",
 "parking_lot_core 0.8.6",
]

[[package]]
name = "parking_lot"
version = "0.12.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "93857453250e3077bd71ff98b6a65ea6621a19bb0f559a85248955ac12c45a1a"
dependencies = [
 "lock_api",
 "parking_lot_core 0.9.12",
]

[[package]]
name = "parking_lot_core"
version = "0.8.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "60a2cfe6f0ad2bfc16aefa463b497d5c7a5ecd44a23efa72aa342d90177356dc"
dependencies = [
 "cfg-if",
 "instant",
 "libc",
 "redox_syscall 0.2.16",
 "smallvec",
 "winapi",
]

[[package]]
name = "parking_lot_core"
version = "0.9.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2621685985a2ebf1c516881c026032ac7deafcda1a2c9b7850dc81e3dfcb64c1"
dependencies = [
 "cfg-if",
 "libc",
 "redox_syscall 0.5.18",
 "smallvec",
 "windows-link",
]

[[package]]
name = "path-clean"
version = "1.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "17359afc20d7ab31fdb42bb844c8b3bb1dabd7dcf7e68428492da7f16966fcef"

[[package]]
name = "pbkdf2"
version = "0.12.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8ed6a7761f76e3b9f92dfb0a60a6a6477c61024b775147ff0973a02653abaf2"
dependencies = [
 "digest",
 "hmac",
]

[[package]]
name = "pdf-extract"
version = "0.8.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "87aa267a18864f2f75471f6d316ea430f13e78f0b5a882ce261ebbdfd389a76a"
dependencies = [
 "adobe-cmap-parser",
 "cff-parser",
 "encoding_rs",
 "euclid",
 "lopdf",
 "postscript",
 "type1-encoding-parser",
 "unicode-normalization",
]

[[package]]
name = "percent-encoding"
version = "2.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b4f627cb1b25917193a259e49bdad08f671f8d9708acfd5fe0a8c1455d87220"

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
 "rand",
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
name = "pkg-config"
version = "0.3.33"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "19f132c84eca552bf34cab8ec81f1c1dcc229b811638f9d283dceabe58c5569e"

[[package]]
name = "pom"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "60f6ce597ecdcc9a098e7fddacb1065093a3d66446fa16c675e7e71d1b5c28e6"

[[package]]
name = "postscript"
version = "0.14.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "78451badbdaebaf17f053fd9152b3ffb33b516104eacb45e7864aaa9c712f306"

[[package]]
name = "potential_utf"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0103b1cef7ec0cf76490e969665504990193874ea05c85ff9bab8b911d0a0564"
dependencies = [
 "zerovec",
]

[[package]]
name = "powerfmt"
version = "0.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "439ee305def115ba05938db6eb1644ff94165c5ab5e9420d1c1bcedbba909391"

[[package]]
name = "ppmd-rust"
version = "1.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "efca4c95a19a79d1c98f791f10aebd5c1363b473244630bb7dbde1dc98455a24"

[[package]]
name = "precomputed-hash"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "925383efa346730478fb4838dbe9137d2a47675ad789c546d150a6e1dd4ab31c"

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
 "encoding_rs",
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
version = "0.8.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "22f6172bdec972074665ed81ed53b71da00bfc44b65a753cfde883ec4c702a1a"
dependencies = [
 "rand_core",
]

[[package]]
name = "rand_core"
version = "0.6.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ec0be4795e2f6a28069bec0b5ff3e2ac9bafc99e6a9a7dc3547996c5c816922c"

[[package]]
name = "rangemap"
version = "1.7.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "973443cf09a9c8656b574a866ab68dfa19f0867d0340648c7d2f6a71b8a8ea68"

[[package]]
name = "redox_syscall"
version = "0.2.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fb5a58c1855b4b6819d59012155603f0b22ad30cad752600aadfcb695265519a"
dependencies = [
 "bitflags 1.3.2",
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
version = "0.4.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8fcfdb36bda0c880c5931cdc7a2bcdc8ba4556847b9d912bca70bc94708711ad"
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
name = "rustc_version"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cfcb3a22ef46e85b45de6ee7e79d063319ebb6594faafcf1c225ea92ab6e9b92"
dependencies = [
 "semver",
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
version = "1.15.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2f4925028c7eb5d1fcdaf196971378ed9d2c1c4efc7dc5d011256f76c99c0a96"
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
name = "scopeguard"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "94143f37725109f92c262ed2cf5e59bce7498c01bcc1502d7b9afe439a4e9f49"

[[package]]
name = "scraper"
version = "0.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e5f3a24d916e78954af99281a455168d4a9515d65eca99a18da1b813689c4ad9"
dependencies = [
 "cssparser",
 "ego-tree",
 "getopts",
 "html5ever",
 "precomputed-hash",
 "selectors",
 "tendril",
]

[[package]]
name = "security-framework"
version = "3.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b7f4bc775c73d9a02cde8bf7b2ec4c9d12743edf609006c7facc23998404cd1d"
dependencies = [
 "bitflags 2.13.1",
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
name = "selectors"
version = "0.31.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5685b6ae43bfcf7d2e7dfcfb5d8e8f61b46442c902531e41a32a9a8bf0ee0fb6"
dependencies = [
 "bitflags 2.13.1",
 "cssparser",
 "derive_more",
 "fxhash",
 "log",
 "new_debug_unreachable",
 "phf",
 "phf_codegen",
 "precomputed-hash",
 "servo_arc",
 "smallvec",
]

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
 "syn 3.0.2",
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
name = "servo_arc"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "170fb83ab34de17dc69aa7c67482b22218ddb85da56546f9bd6b929e32a05930"
dependencies = [
 "stable_deref_trait",
]

[[package]]
name = "sha1"
version = "0.10.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a978451301f4db1d02937a4ab3ccce137717b81826e79b7d49ffe3244a13c3b8"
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
name = "sled"
version = "0.34.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7f96b4737c2ce5987354855aed3797279def4ebf734436c6aa4552cf8e169935"
dependencies = [
 "crc32fast",
 "crossbeam-epoch",
 "crossbeam-utils",
 "fs2",
 "fxhash",
 "libc",
 "log",
 "parking_lot 0.11.2",
]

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
name = "string_cache"
version = "0.8.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bf776ba3fa74f83bf4b63c3dcbbf82173db2632ed8452cb2d891d33f459de70f"
dependencies = [
 "new_debug_unreachable",
 "parking_lot 0.12.5",
 "phf_shared",
 "precomputed-hash",
 "serde",
]

[[package]]
name = "string_cache_codegen"
version = "0.5.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c711928715f1fe0fe509c53b43e993a9a557babc2d0a3567d0a3006f1ac931a0"
dependencies = [
 "phf_generator",
 "phf_shared",
 "proc-macro2",
 "quote",
]

[[package]]
name = "subtle"
version = "2.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "13c2bddecc57b384dee18652358fb23172facb8a2c51ccc10d74c157bdea3292"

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
version = "3.0.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a207d6d6a2b7fc470b80443726053f18a2481b7e1eee970597051596567987a3"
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
 "syn 2.0.119",
]

[[package]]
name = "system-configuration"
version = "0.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a13f3d0daba03132c0aa9767f98351b3488edc2c100cda2d2ec2b04f3d8d3c8b"
dependencies = [
 "bitflags 2.13.1",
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
name = "tendril"
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d24a120c5fc464a3458240ee02c299ebcb9d67b5249c8848b09d639dca8d7bb0"
dependencies = [
 "futf",
 "mac",
 "utf-8",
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
name = "time"
version = "0.3.54"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3e1d5e639ff6bab73cb6885cc7e7b1de96c3f32c68ec55f3952614bec1092244"
dependencies = [
 "deranged",
 "num-conv",
 "powerfmt",
 "serde_core",
 "time-core",
 "time-macros",
]

[[package]]
name = "time-core"
version = "0.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9e1c906769ad99c88eaa54e728060edef082f8e358ff32030cb7c7d315e81109"

[[package]]
name = "time-macros"
version = "0.2.32"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7e689342a48d2ea927c87ea50cabf8594854bf940e9310208848d680d668ed85"
dependencies = [
 "num-conv",
 "time-core",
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
version = "1.12.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bb4ebadaa0af04fab11ae01eb5f9fdb5f9c5b875506e210e71c07873528baa7f"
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
version = "1.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "202caea871b69668250d242070849eb495be178ed697a3e98aebce5bc81a0bed"
dependencies = [
 "bytes",
 "libc",
 "mio",
 "parking_lot 0.12.5",
 "pin-project-lite",
 "signal-hook-registry",
 "socket2",
 "tokio-macros",
 "windows-sys 0.61.2",
]

[[package]]
name = "tokio-macros"
version = "2.7.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6328af13490e73a9b4694030fafd93f8c8c6a9dede33e821c3fc63eddf8042ba"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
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
version = "0.7.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "494815d09bf52b5548659851081238f0ca39ff638363907596da739561c62c52"
dependencies = [
 "bytes",
 "futures-core",
 "futures-sink",
 "libc",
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
 "bitflags 2.13.1",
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
name = "type1-encoding-parser"
version = "0.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fa10c302f5a53b7ad27fd42a3996e23d096ba39b5b8dd6d9e683a05b01bee749"
dependencies = [
 "pom",
]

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
name = "unicode-normalization"
version = "0.1.25"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5fd4f6878c9cb28d874b009da9e8d183b5abc80117c40bbd187a1fde336be6e8"
dependencies = [
 "tinyvec",
]

[[package]]
name = "unicode-width"
version = "0.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b4ac048d71ede7ee76d585517add45da530660ef4390e49b098733c6e897f254"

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
name = "utf-8"
version = "0.7.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "09cc8ee72d2a9becf2f2febe0205bbed8fc6615b7cb429ad062dc7b7ddd036a9"

[[package]]
name = "utf8_iter"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6c140620e7ffbb22c2dee59cafe6084a59b5ffc27a8859a5f0d494b5d52b6be"

[[package]]
name = "uuid"
version = "1.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bf3923a6f5c4c6382e0b653c4117f48d631ea17f38ed86e2a828e6f7412f5239"
dependencies = [
 "getrandom 0.4.3",
 "js-sys",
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
 "syn 2.0.119",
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
name = "web_atoms"
version = "0.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "57ffde1dc01240bdf9992e3205668b235e59421fd085e8a317ed98da0178d414"
dependencies = [
 "phf",
 "phf_codegen",
 "string_cache",
 "string_cache_codegen",
]

[[package]]
name = "weezl"
version = "0.1.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a28ac98ddc8b9274cb41bb4d9d4d5c425b6020c50c46f25559911905610b4a88"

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
 "syn 2.0.119",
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
 "syn 2.0.119",
 "synstructure",
]

[[package]]
name = "zeroize"
version = "1.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e13c156562582aa81c60cb29407084cdb54c4164760106ab78e6c5b0858cf64e"
dependencies = [
 "zeroize_derive",
]

[[package]]
name = "zeroize_derive"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3c50655cbb0fe3fc43170059e702f1ce5e19b84cec58dc87b037a09935c2f328"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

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
 "syn 2.0.119",
]

[[package]]
name = "zip"
version = "4.6.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "caa8cd6af31c3b31c6631b8f483848b91589021b28fffe50adada48d4f4d2ed1"
dependencies = [
 "aes",
 "arbitrary",
 "bzip2",
 "constant_time_eq",
 "crc32fast",
 "deflate64",
 "flate2",
 "getrandom 0.3.4",
 "hmac",
 "indexmap",
 "liblzma",
 "memchr",
 "pbkdf2",
 "ppmd-rust",
 "sha1",
 "time",
 "zeroize",
 "zopfli",
 "zstd",
]

[[package]]
name = "zlib-rs"
version = "0.6.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b142a20ec14a91d5bc708c1dc21b080c550113d8aa77afa29635673a65dd02c5"

[[package]]
name = "zmij"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"

[[package]]
name = "zopfli"
version = "0.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f05cd8797d63865425ff89b5c4a48804f35ba0ce8d125800027ad6017d2b5249"
dependencies = [
 "bumpalo",
 "crc32fast",
 "log",
 "simd-adler32",
]

[[package]]
name = "zstd"
version = "0.13.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e91ee311a569c327171651566e07972200e76fcfe2242a4fa446149a3881c08a"
dependencies = [
 "zstd-safe",
]

[[package]]
name = "zstd-safe"
version = "7.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f49c4d5f0abb602a93fb8736af2a4f4dd9512e36f7f570d66e65ff867ed3b9d"
dependencies = [
 "zstd-sys",
]

[[package]]
name = "zstd-sys"
version = "2.0.16+zstd.1.5.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "91e19ebc2adc8f83e43039e79776e3fda8ca919132d68a1fed6a5faca2683748"
dependencies = [
 "cc",
 "pkg-config",
]
```
