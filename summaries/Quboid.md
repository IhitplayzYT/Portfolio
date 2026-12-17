# Quboid — Project context archive

> Generated 2026-12-18 from `Projects/Quboid`. Complete included text files are embedded below.

## Project metadata

- Name: `Quboid`
- Greek sin: rho
- Era: III — The Sins of Chaos and Judgment
- Sin: Rho
- Subtitle: A Rust data-management library project combining a task scheduler, MySQL wrapper, HTTP cache connector, file-backed object store, and Axum routes.
- Description: Its source declares a root Qube orchestrator plus scheduler, metadata, format parser, Rustis-compatible cache, MySQL wrapper, DataLake, and HTTP route types. The searchable reference catalogs the source-declared items and marks the module visibility boundary.
- GitHub repository: https://github.com/IhitplayzYT/Quboid
- Technology stack: Rust, Tokio, Axum, MySQL, reqwest, Rustis-compatible Cache, Object Storage
- Source directory: `Projects/Quboid/`
- Included readable files: 16 (149,911 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
Quboid/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/helper.rs
  src/lib.rs
  src/model/
  src/model/cache.rs
  src/model/dbs.rs
  src/model/misc.rs
  src/model/mod.rs
  src/model/ob_store.rs
  src/model/Qubic.rs
  src/router.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 144,791 bytes across files.
- `target/` — pruned directory; 625,241,277 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# Quboid

A high-performance, multi-tier data management system built in Rust that provides intelligent storage routing, priority-based task scheduling, and seamless integration between cache, database, and object storage layers.

## Description

Quboid is designed as a DataBricks-inspired object storage solution that intelligently routes data to the appropriate storage backend based on size, format, and caching requirements. It provides a unified API for managing data across three storage tiers:

- **Cache Layer**: Fast, temporary storage using Redis-compatible cache (Rustis)
- **Database Layer**: Structured storage with MySQL support and format-based data import
- **Data Lake**: Large-scale object storage with automatic chunking and deduplication

## Why Quboid?

Modern data-intensive applications require flexible storage strategies that can adapt to varying data characteristics. Quboid addresses several critical challenges:

- **Intelligent Storage Routing**: Automatically selects the optimal storage backend based on data size, format, and access patterns
- **Priority-Based Processing**: Implements a priority queue system for task execution, ensuring critical operations are handled first
- **Multi-Tier Architecture**: Seamlessly integrates cache, database, and object storage for optimal performance
- **Format-Based Data Import**: Parse and import structured data using custom format specifications
- **Batch Processing**: Efficiently handle large volumes of data with configurable batch sizes
- **RESTful API**: Built-in HTTP server with Axum for easy integration into web applications

## Features

- **Priority Queue System**: Four priority levels (Low, Default, Medium, High) for task scheduling
- **Multi-Layer Caching**: L1, L2, L3 cache layers with automatic routing
- **Object Storage**: Automatic data chunking with configurable blob sizes
- **Data Integrity**: Hash-based verification and dirty state detection
- **Format Parsing**: Custom format specification for structured data import
- **Web API**: RESTful endpoints for task submission and finalization
- **Async/Await**: Fully asynchronous architecture using Tokio
- **Metadata Tracking**: Comprehensive metadata including UUIDs, checksums, and maintainer info

## Installation

Add Quboid to your `Cargo.toml`:

```toml
[dependencies]
Quboid = "0.1.0"
```

Or install directly:

```bash
cargo add Quboid
```

## Usage

### Basic Setup

```rust
use Quboid::Qube;
use std::path::PathBuf;

// Create a new Qube instance
let mut qube = Qube::new(
    None,                    // Optional metadata
    100,                     // Batch size
    "mysql://user:pass@localhost/db",  // Database URL
    Some(PathBuf::from("./data")),     // Object storage path
    1024 * 1024              // Blob size (1MB)
);
```

### Submitting Tasks

```rust
use Quboid::model::misc::misc::Priority;

// Submit a single task with default priority
qube.submit(
    "sample data".to_string(),
    Some(Priority::High),
    None,  // No custom rules
    None   // No format specification
);

// Submit with custom rules and format
let mut rules = std::collections::HashMap::new();
rules.insert("FMT".to_string(), "{name:TEXT},{age:INTEGER}".to_string());

qube.submit(
    "John,25\nJane,30".to_string(),
    Some(Priority::Medium),
    Some(rules),
    Some("{name:TEXT},{age:INTEGER}".to_string())
);
```

### Batch Submission

```rust
let tasks = vec![
    ("data1".to_string(), Some(Priority::High), None, None),
    ("data2".to_string(), Some(Priority::Low), None, None),
    ("data3".to_string(), Some(Priority::Default), None, None),
];

qube.submit_all(tasks);
```

### Finalizing Tasks

```rust
// Process all pending tasks
qube.finalise().await;

// Process tasks in batches
qube.batch_finalise().await;
```

### Running as a Web Server

```rust
use Quboid::Qube;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let qube = Qube::new(None, 100, "mysql://localhost/db", None, 1024);
    
    // Start the HTTP server
    qube.Host("0.0.0.0".to_string(), 8080, Some("/api".to_string())).await?;
    
    Ok(())
}
```

## API Endpoints

When running as a web server, Quboid provides the following REST endpoints:

- `POST /api/submit` - Submit a single task
- `POST /api/submit/all` - Submit multiple tasks
- `GET /api/finalise` - Finalize all pending tasks
- `GET /api/finalise/batch` - Finalize tasks in batches

### Submit Task Example

```bash
curl -X POST http://localhost:8080/api/submit \
  -H "Content-Type: application/json" \
  -d '{
    "data": "sample data",
    "prio": "High",
    "rule": {"FMT": "{name:TEXT},{value:INTEGER}"}
  }'
```

## Format Specification

Quboid supports custom format specifications for structured data import:

```rust
// Format: {column_name:type}[separator]
// Example: "{name:TEXT},{age:INTEGER},{email:TEXT}"

let format = "{name:TEXT},{age:INTEGER},{email:TEXT}";
let data = "John,25,john@example.com\nJane,30,jane@example.com";

qube.submit(data.to_string(), None, None, Some(format.to_string()));
```

Supported types:
- `TEXT` - String data
- `INTEGER` - Integer values
- Custom SQL types can be specified

## Priority Levels

Tasks can be assigned four priority levels (ordered from lowest to highest):

- `Priority::Low` - Background tasks
- `Priority::Default` - Standard processing
- `Priority::Medium` - Important tasks
- `Priority::High` - Critical operations

## Cache Operations

Quboid supports various cache operations through the rule system:

```rust
let mut rules = std::collections::HashMap::new();
rules.insert("insert".to_string(), "true".to_string());

let data = "KEY:my_key\nVALUE:my_value\nTTL:3600";
qube.submit(data.to_string(), None, Some(rules), None);
```

Supported cache commands:
- `insert` - Add a key-value pair
- `delete` - Remove a key
- `get` - Retrieve a value
- `update` - Update a value
- `contains` - Check key existence

## Data Lake Operations

For large data storage, Quboid provides object storage operations:

```rust
let mut rules = std::collections::HashMap::new();
rules.insert("ADD".to_string(), "true".to_string());

let large_data = "very large data content...".repeat(10000);
qube.submit(large_data, None, Some(rules), None);
```

Supported lake commands:
- `ADD` / `INSERT` - Add data to the lake
- `RETRIEVE` / `GET` - Retrieve stored data
- `DELETE` / `REMOVE` - Delete data
- `IS_DIRTY` - Check data integrity
- `DATA_TO_ID` - Convert data to ID
- `ID_TO_DATA` - Convert ID to data

## Command Line Interface

Quboid includes a CLI for debugging:

```bash
# Run with debug mode
cargo run -- -d

# Show help
cargo run -- -h
```

## Configuration

### Environment Variables

Create a `.env` file in your project root:

```
DATABASE_URL=mysql://user:password@localhost/quboid
CACHE_HOST=0.0.0.0
CACHE_PORT=8080
```

### Docker Compose

Use the provided `docker-compose.yml` for containerized deployment:

```bash
docker-compose up -d
```

## Examples

### Example 1: Simple Data Storage

```rust
use Quboid::Qube;

#[tokio::main]
async fn main() {
    let mut qube = Qube::new(
        None,
        50,
        "mysql://localhost/test",
        Some(std::path::PathBuf::from("./storage")),
        1024
    );
    
    qube.submit("Hello, World!".to_string(), None, None, None);
    qube.finalise().await;
}
```

### Example 2: CSV Import with Format

```rust
use Quboid::Qube;
use Quboid::model::misc::misc::Priority;

#[tokio::main]
async fn main() {
    let mut qube = Qube::new(None, 100, "mysql://localhost/db", None, 1024);
    
    let csv_data = "Alice,30,Engineer\nBob,25,Designer\nCharlie,35,Manager";
    let format = "{name:TEXT},{age:INTEGER},{role:TEXT}";
    
    qube.submit(csv_data.to_string(), Some(Priority::High), None, Some(format.to_string()));
    qube.finalise().await;
}
```

### Example 3: Web Server with API

```rust
use Quboid::Qube;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let qube = Qube::new(
        None,
        100,
        "mysql://localhost/quboid",
        Some(std::path::PathBuf::from("./object_store")),
        1024 * 1024  // 1MB blobs
    );
    
    println!("Starting server on http://0.0.0.0:8080");
    qube.Host("0.0.0.0".to_string(), 8080, None).await?;
    
    Ok(())
}
```

## License

This project is licensed under GPL-3.0-only - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Architecture

Quboid's architecture consists of several key components:

- **Qube**: Main orchestrator managing task queues and storage routing
- **PrioScheduler**: Priority-based task scheduler with batch processing
- **DataLake**: Object storage with automatic chunking and deduplication
- **DataBase**: MySQL integration with format-based import
- **CacheConnector**: Redis-compatible cache interface
- **Router**: Axum-based HTTP API server

## Performance Considerations

- **Batch Size**: Configure based on your workload (default: 100)
- **Blob Size**: Set according to your data characteristics (default: 1MB)
- **Cache Layers**: Use L1 for hot data, L2/L3 for warm data
- **Priority Assignment**: Reserve High priority for critical operations

## Troubleshooting

### Database Connection Issues
Ensure your MySQL server is running and the connection string is correct in your `.env` file.

### Cache Connection Errors
Verify that your Rustis (or Redis-compatible) server is accessible at the configured host and port.

### Storage Permission Errors
Check that the application has write permissions for the object storage directory.

## Support

For issues, questions, or contributions, please visit the project repository.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 57,520 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.rs`
- 1: `pub mod Helper{`
- 6: `const DBG_STR: &str = "Quboid - Multi-tier Data Management System`
- 24: `const OK:i32 = 0;`
- 25: `const ERR:i32 = -1;`
- 29: `pub struct CLI{`
- 34: `pub fn Help(){`
- 40: `impl CLI{`
- 41: `pub fn new() -> Self{`
- 45: `pub fn Parse_Args(&mut self){`

### `src/lib.rs`
- 3: `mod helper;`
- 4: `mod model;`
- 5: `mod router;`
- 15: `static TABLE_NAME: LazyLock<RwLock<usize>> = LazyLock::new(|| {RwLock::new(0)});`
- 18: `pub struct Qube{`
- 31: `impl Qube{`
- 32: `pub fn new(metadata: Option<MetaData>,batch_size:usize,db_url: &str,blob_size: usize,obj_storage_path: Option<PathBuf>) -> Self{`
- 38: `pub fn submit(&mut self,data:String,prio: Option<Priority>,rule: Option<HashMap<String,String>>,fmt:Option<String>){`
- 47: `pub fn submit_all(&mut self,vect:Vec<(String,Option<Priority>,Option<HashMap<String,String>>,Option<String>)>){`
- 58: `pub async fn batch_finalise(&mut self){`
- 220: `pub async fn Host(self,ip: String,port: u16,root: Option<String>) -> Result<(),Box<dyn std::error::Error>>{`
- 224: `pub async fn Serve(self,ip: String,port: u16,root: Option<String>) -> Result<(),Box<dyn std::error::Error>>{`
- 241: `pub async fn finalise(&mut self){`
- 392: `fn _main() {`

### `src/router.rs`
- 1: `pub mod router{`
- 12: `pub struct SubmitTask{`
- 18: `pub const FINALISE: &str = "/finalise";`
- 19: `pub const BATCH_FINALISE: &str = "/finalise/batch";`
- 20: `pub const SUBMIT : &str = "/submit";`
- 21: `pub const SUBMIT_ALL : &str = "/submit/all";`
- 24: `pub async fn handle_finalise(State(qube): State<Arc<RwLock<Qube>>>,Query(is_batch): Query<bool>) -> impl IntoResponse{`
- 34: `pub async fn handle_batch_finalise(State(qube): State<Arc<RwLock<Qube>>>) -> impl IntoResponse{`
- 40: `pub async fn handle_submit(State(qube): State<Arc<RwLock<Qube>>>,Json(task): Json<SubmitTask>) -> impl IntoResponse {`
- 50: `pub async fn handle_submit_all(State(qube): State<Arc<RwLock<Qube>>>,Json(tasks): Json<Vec<SubmitTask>>) -> impl IntoResponse {`

### `src/model/cache.rs`
- 1: `pub mod cache{`
- 8: `pub trait CacheConnector: Send + Sync{`
- 9: `async fn insert(&self,k:String,v:String,ttl:Option<usize>);`
- 10: `async fn delete(&self,k:String);`
- 11: `async fn contains(&self,k:String) -> bool;`
- 12: `async fn get(&self,k:String) -> Option<String>;`
- 13: `async fn update(&self,k:String,v:Option<String>,ttl:Option<usize>);`
- 18: `pub struct Rustis_Connector{`
- 24: `impl Rustis_Connector {`
- 25: `pub fn new(ip: impl AsRef<str>, port: u16) -> Self {`
- 36: `fn url(&self, route: &str) -> String {`
- 43: `impl CacheConnector for Rustis_Connector {`
- 44: `async fn insert(&self,k: String,v: String,ttl: Option<usize>) {`
- 55: `async fn delete(&self, k: String) {`
- 61: `async fn contains(&self, k: String) -> bool {`
- 75: `async fn get(&self,k: String) -> Option<String> {`
- 84: `async fn update(&self,k: String,v: Option<String>,ttl: Option<usize>) {`
- 96: `pub struct UpdateQuery {`

### `src/model/dbs.rs`
- 1: `pub mod dbs{`
- 9: `pub struct DataBase{`
- 13: `impl DataBase{`
- 14: `pub fn new(url: &str) -> mysql::Result<Self>{`
- 18: `pub fn conn(&self) -> mysql::Result<PooledConn>{`
- 23: `pub fn exec(&self,str: &str) -> mysql::Result<()>{`
- 33: `pub fn import_with_format(&self,table_name: &str,format: &str,raw_data: &str) -> Result<(), Box<dyn std::error::Error>> {`

### `src/model/misc.rs`
- 1: `pub mod misc{`
- 11: `pub enum Priority{`
- 19: `pub struct Maintainer{`
- 26: `impl Default for Maintainer{`
- 28: `fn default() -> Self {`
- 38: `pub struct MetaData{`
- 51: `impl Default for MetaData{`
- 53: `fn default() -> Self {`
- 67: `pub enum e_Storage{`
- 73: `type Data = HashMap<String,String>;`
- 75: `pub type TaskResult = Result<(e_Storage,Data),Box<dyn Error + Send + Sync>>;`
- 77: `pub trait TaskCruncher: Send + Sync{`
- 78: `fn ingest(&self,tid: Uuid, rule_map: HashMap<String,String>) -> TaskResult;`
- 79: `fn ingest_all(&self,tids: Vec<Uuid>, rule_maps: HashMap<Uuid,HashMap<String,String>>) -> Vec<TaskResult>;`
- 80: `fn ingest_batch(&self,tids: &mut Vec<Uuid>, rule_maps: HashMap<Uuid,HashMap<String,String>>) -> Vec<TaskResult>;`
- 81: `fn insert(&mut self,id:Uuid,data: String,layer: Option<CacheLayer>,prio: Priority,fmt: Option<String>);`
- 82: `fn any_pending(&self) -> bool;`
- 83: `fn is_done(&self) -> bool;`
- 86: `pub enum CacheLayer{`
- 93: `pub struct Comm{`
- 101: `struct TaskError{`
- 108: `impl Display for TaskError{`
- 109: `fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {`
- 114: `impl Error for TaskError{`
- 115: `fn description(&self) -> &str {`
- 119: `fn source(&self) -> Option<&(dyn Error + 'static)> {`
- 123: `fn cause(&self) -> Option<&dyn Error> {`
- 130: `pub struct PrioScheduler{`
- 137: `impl PrioScheduler{`
- 138: `pub fn new(batch_size:usize,conn:PooledConn,obj_storage_min_size:usize) -> Self{`
- 147: `impl From<String> for CacheLayer{`
- 149: `fn from(value: String) -> Self {`
- 161: `impl TaskCruncher for PrioScheduler{`
- 162: `fn insert(&mut self,id:Uuid,data: String,layer: Option<CacheLayer>,prio: Priority,fmt: Option<String>){`
- 166: `fn ingest(&self,tid: Uuid, rule_map: HashMap<String,String>) -> TaskResult {`
- 206: `fn ingest_all(&self,tids: Vec<Uuid>, rule_maps: HashMap<Uuid,HashMap<String,String>>) -> Vec<TaskResult> {`
- 212: `fn ingest_batch(&self,tids: &mut Vec<Uuid>, rule_maps: HashMap<Uuid,HashMap<String,String>>) -> Vec<TaskResult> {`
- 226: `fn any_pending(&self) -> bool {`
- 230: `fn is_done(&self) -> bool {`
- 239: `pub enum Token {`
- 247: `pub fn generate_create_table(table_name: &str,tokens: &[Token]) -> Result<String, String> {`
- 261: `pub fn parse_format(fmt: &str) -> Result<Vec<Token>, String> {`
- 289: `pub fn build_extraction_regex(tokens: &[Token]) -> Result<Regex, String> {`
- 301: `pub fn extract_row(regex: &Regex,tokens: &[Token],line: &str) -> Result<Vec<String>, String> {`

### `src/model/mod.rs`
- 1: `pub mod cache;`
- 2: `pub mod dbs;`
- 3: `pub mod ob_store;`
- 4: `pub mod misc;`
- 5: `pub mod Qubic;`

### `src/model/ob_store.rs`
- 1: `pub mod ob_store{`
- 6: `pub struct DataLake{`
- 13: `impl DataLake{`
- 14: `pub fn new(blob_sz:usize,path: Option<PathBuf>) -> Self{`
- 18: `pub fn add(&mut self,data: &String) -> u64{`
- 53: `pub fn is_dirty(&mut self,id: u64) -> bool{`
- 63: `pub fn is_id_storred(&self,id:u64) -> bool{`
- 71: `pub fn is_data_storred(&mut self,data: String) -> bool{`
- 84: `pub fn data_to_id(&mut self,data: String) -> Option<u64>{`
- 97: `pub fn id_to_data(&mut self,id:u64) -> String{`
- 101: `pub fn get_data_len(&self,id:u64) -> usize{`
- 113: `pub fn get_blob_count(&self,id:u64) -> usize{`
- 125: `pub fn retrive(&mut self,id: u64) -> String{`
- 163: `pub fn delete(&mut self,id: u64){`

### `src/model/Qubic.rs`
- 1: `pub mod qubic{`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 525 bytes; 20 lines; SHA-256 `018969e2e9a1c0d39a1c47742af42ebc6cd336420b0a47a30603b19d32ad3e31`.

```toml
[package]
name = "Quboid"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
uuid = { version = "1" , features = ["v4","v7","serde"] }
mysql = { version = "27", features = ["chrono"] }
chrono = { version = "0.4", features = ["serde"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"
rand = "0.10.2"
regex = "1"
axum = "0.8"
tokio = { version="1", features = ["full"]}
reqwest = { version = "0.12" , features = ["json"]}
async-trait = "0.1"
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,024 bytes; 674 lines; SHA-256 `d502dbb0371e7098760de068bba55af51b4eeb49113e910df352e170660ee283`.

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

Quboid :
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

    Quboid Copyright (C) 2026 Ihit R Acharya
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

- 9,701 bytes; 352 lines; SHA-256 `a77bb36b65220a2df85257676a3919c5343384416863a9b64d7bea9c3640bc8a`.

````md
# Quboid

A high-performance, multi-tier data management system built in Rust that provides intelligent storage routing, priority-based task scheduling, and seamless integration between cache, database, and object storage layers.

## Description

Quboid is designed as a DataBricks-inspired object storage solution that intelligently routes data to the appropriate storage backend based on size, format, and caching requirements. It provides a unified API for managing data across three storage tiers:

- **Cache Layer**: Fast, temporary storage using Redis-compatible cache (Rustis)
- **Database Layer**: Structured storage with MySQL support and format-based data import
- **Data Lake**: Large-scale object storage with automatic chunking and deduplication

## Why Quboid?

Modern data-intensive applications require flexible storage strategies that can adapt to varying data characteristics. Quboid addresses several critical challenges:

- **Intelligent Storage Routing**: Automatically selects the optimal storage backend based on data size, format, and access patterns
- **Priority-Based Processing**: Implements a priority queue system for task execution, ensuring critical operations are handled first
- **Multi-Tier Architecture**: Seamlessly integrates cache, database, and object storage for optimal performance
- **Format-Based Data Import**: Parse and import structured data using custom format specifications
- **Batch Processing**: Efficiently handle large volumes of data with configurable batch sizes
- **RESTful API**: Built-in HTTP server with Axum for easy integration into web applications

## Features

- **Priority Queue System**: Four priority levels (Low, Default, Medium, High) for task scheduling
- **Multi-Layer Caching**: L1, L2, L3 cache layers with automatic routing
- **Object Storage**: Automatic data chunking with configurable blob sizes
- **Data Integrity**: Hash-based verification and dirty state detection
- **Format Parsing**: Custom format specification for structured data import
- **Web API**: RESTful endpoints for task submission and finalization
- **Async/Await**: Fully asynchronous architecture using Tokio
- **Metadata Tracking**: Comprehensive metadata including UUIDs, checksums, and maintainer info

## Installation

Add Quboid to your `Cargo.toml`:

```toml
[dependencies]
Quboid = "0.1.0"
```

Or install directly:

```bash
cargo add Quboid
```

## Usage

### Basic Setup

```rust
use Quboid::Qube;
use std::path::PathBuf;

// Create a new Qube instance
let mut qube = Qube::new(
    None,                    // Optional metadata
    100,                     // Batch size
    "mysql://user:pass@localhost/db",  // Database URL
    Some(PathBuf::from("./data")),     // Object storage path
    1024 * 1024              // Blob size (1MB)
);
```

### Submitting Tasks

```rust
use Quboid::model::misc::misc::Priority;

// Submit a single task with default priority
qube.submit(
    "sample data".to_string(),
    Some(Priority::High),
    None,  // No custom rules
    None   // No format specification
);

// Submit with custom rules and format
let mut rules = std::collections::HashMap::new();
rules.insert("FMT".to_string(), "{name:TEXT},{age:INTEGER}".to_string());

qube.submit(
    "John,25\nJane,30".to_string(),
    Some(Priority::Medium),
    Some(rules),
    Some("{name:TEXT},{age:INTEGER}".to_string())
);
```

### Batch Submission

```rust
let tasks = vec![
    ("data1".to_string(), Some(Priority::High), None, None),
    ("data2".to_string(), Some(Priority::Low), None, None),
    ("data3".to_string(), Some(Priority::Default), None, None),
];

qube.submit_all(tasks);
```

### Finalizing Tasks

```rust
// Process all pending tasks
qube.finalise().await;

// Process tasks in batches
qube.batch_finalise().await;
```

### Running as a Web Server

```rust
use Quboid::Qube;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let qube = Qube::new(None, 100, "mysql://localhost/db", None, 1024);
    
    // Start the HTTP server
    qube.Host("0.0.0.0".to_string(), 8080, Some("/api".to_string())).await?;
    
    Ok(())
}
```

## API Endpoints

When running as a web server, Quboid provides the following REST endpoints:

- `POST /api/submit` - Submit a single task
- `POST /api/submit/all` - Submit multiple tasks
- `GET /api/finalise` - Finalize all pending tasks
- `GET /api/finalise/batch` - Finalize tasks in batches

### Submit Task Example

```bash
curl -X POST http://localhost:8080/api/submit \
  -H "Content-Type: application/json" \
  -d '{
    "data": "sample data",
    "prio": "High",
    "rule": {"FMT": "{name:TEXT},{value:INTEGER}"}
  }'
```

## Format Specification

Quboid supports custom format specifications for structured data import:

```rust
// Format: {column_name:type}[separator]
// Example: "{name:TEXT},{age:INTEGER},{email:TEXT}"

let format = "{name:TEXT},{age:INTEGER},{email:TEXT}";
let data = "John,25,john@example.com\nJane,30,jane@example.com";

qube.submit(data.to_string(), None, None, Some(format.to_string()));
```

Supported types:
- `TEXT` - String data
- `INTEGER` - Integer values
- Custom SQL types can be specified

## Priority Levels

Tasks can be assigned four priority levels (ordered from lowest to highest):

- `Priority::Low` - Background tasks
- `Priority::Default` - Standard processing
- `Priority::Medium` - Important tasks
- `Priority::High` - Critical operations

## Cache Operations

Quboid supports various cache operations through the rule system:

```rust
let mut rules = std::collections::HashMap::new();
rules.insert("insert".to_string(), "true".to_string());

let data = "KEY:my_key\nVALUE:my_value\nTTL:3600";
qube.submit(data.to_string(), None, Some(rules), None);
```

Supported cache commands:
- `insert` - Add a key-value pair
- `delete` - Remove a key
- `get` - Retrieve a value
- `update` - Update a value
- `contains` - Check key existence

## Data Lake Operations

For large data storage, Quboid provides object storage operations:

```rust
let mut rules = std::collections::HashMap::new();
rules.insert("ADD".to_string(), "true".to_string());

let large_data = "very large data content...".repeat(10000);
qube.submit(large_data, None, Some(rules), None);
```

Supported lake commands:
- `ADD` / `INSERT` - Add data to the lake
- `RETRIEVE` / `GET` - Retrieve stored data
- `DELETE` / `REMOVE` - Delete data
- `IS_DIRTY` - Check data integrity
- `DATA_TO_ID` - Convert data to ID
- `ID_TO_DATA` - Convert ID to data

## Command Line Interface

Quboid includes a CLI for debugging:

```bash
# Run with debug mode
cargo run -- -d

# Show help
cargo run -- -h
```

## Configuration

### Environment Variables

Create a `.env` file in your project root:

```
DATABASE_URL=mysql://user:password@localhost/quboid
CACHE_HOST=0.0.0.0
CACHE_PORT=8080
```

### Docker Compose

Use the provided `docker-compose.yml` for containerized deployment:

```bash
docker-compose up -d
```

## Examples

### Example 1: Simple Data Storage

```rust
use Quboid::Qube;

#[tokio::main]
async fn main() {
    let mut qube = Qube::new(
        None,
        50,
        "mysql://localhost/test",
        Some(std::path::PathBuf::from("./storage")),
        1024
    );
    
    qube.submit("Hello, World!".to_string(), None, None, None);
    qube.finalise().await;
}
```

### Example 2: CSV Import with Format

```rust
use Quboid::Qube;
use Quboid::model::misc::misc::Priority;

#[tokio::main]
async fn main() {
    let mut qube = Qube::new(None, 100, "mysql://localhost/db", None, 1024);
    
    let csv_data = "Alice,30,Engineer\nBob,25,Designer\nCharlie,35,Manager";
    let format = "{name:TEXT},{age:INTEGER},{role:TEXT}";
    
    qube.submit(csv_data.to_string(), Some(Priority::High), None, Some(format.to_string()));
    qube.finalise().await;
}
```

### Example 3: Web Server with API

```rust
use Quboid::Qube;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let qube = Qube::new(
        None,
        100,
        "mysql://localhost/quboid",
        Some(std::path::PathBuf::from("./object_store")),
        1024 * 1024  // 1MB blobs
    );
    
    println!("Starting server on http://0.0.0.0:8080");
    qube.Host("0.0.0.0".to_string(), 8080, None).await?;
    
    Ok(())
}
```

## License

This project is licensed under GPL-3.0-only - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Architecture

Quboid's architecture consists of several key components:

- **Qube**: Main orchestrator managing task queues and storage routing
- **PrioScheduler**: Priority-based task scheduler with batch processing
- **DataLake**: Object storage with automatic chunking and deduplication
- **DataBase**: MySQL integration with format-based import
- **CacheConnector**: Redis-compatible cache interface
- **Router**: Axum-based HTTP API server

## Performance Considerations

- **Batch Size**: Configure based on your workload (default: 100)
- **Blob Size**: Set according to your data characteristics (default: 1MB)
- **Cache Layers**: Use L1 for hot data, L2/L3 for warm data
- **Priority Assignment**: Reserve High priority for critical operations

## Troubleshooting

### Database Connection Issues
Ensure your MySQL server is running and the connection string is correct in your `.env` file.

### Cache Connection Errors
Verify that your Rustis (or Redis-compatible) server is accessible at the configured host and port.

### Storage Permission Errors
Check that the application has write permissions for the object storage directory.

## Support

For issues, questions, or contributions, please visit the project repository.
````

### `src/helper.rs`

- 1,359 bytes; 71 lines; SHA-256 `6d923f696764b0958067f6c18977f5fcab1db4524b29b15fec940367a56bc804`.

```rust
pub mod Helper{
    use std::process::exit;



    const DBG_STR: &str = "Quboid - Multi-tier Data Management System

USAGE:
    quboid [OPTIONS]

OPTIONS:
    -d, --debug          Enable debug mode
    -h, --help           Display this help message

DESCRIPTION:
    Quboid is a high-performance data management system that provides intelligent
    storage routing across cache, database, and object storage layers.

EXAMPLES:
    quboid -d             Run with debug mode enabled
    quboid -h             Show this help message

For more information, visit the project repository.";
    const OK:i32 = 0;
    const ERR:i32 = -1;


    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool
    }


    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false  }
        }

        pub fn Parse_Args(&mut self){
            let args: Vec<String> = std::env::args().skip(1).collect();
           for i in &args{
                if i == "-d" || i == "--debug" || i == " --DEBUG" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == " --HELP" || i == "-H"{
                    Help();
                } else{
                    Help();
                }
           } 


        }



    }


    





}
```

### `src/lib.rs`

- 21,851 bytes; 400 lines; SHA-256 `5c0a7bcef01b2403f9bbf4712ca42fe6459a87e3e3fb0a816c2d5973b97aad22`.

```rust
use crate::{helper::Helper::CLI, model::{cache::cache::{CacheConnector, Rustis_Connector}, misc::misc::{CacheLayer, PrioScheduler, Priority, TaskResult, e_Storage}}, router::router::{FINALISE, BATCH_FINALISE, SUBMIT, SUBMIT_ALL, handle_finalise, handle_batch_finalise, handle_submit, handle_submit_all}};

mod helper;
mod model;
mod router;

use std::{collections::{BinaryHeap, HashMap, VecDeque}, path::PathBuf, sync::{Arc, LazyLock}};
use tokio::sync::RwLock;
use axum::Router;
use tokio::net::TcpListener;
use uuid::Uuid;

use crate::model::{dbs::dbs::DataBase, misc::misc::{MetaData, TaskCruncher}, ob_store::ob_store::DataLake};

    static TABLE_NAME: LazyLock<RwLock<usize>> = LazyLock::new(|| {RwLock::new(0)});


    pub struct Qube{
        pub metadata:MetaData,
        task_q: BinaryHeap<(Priority,Uuid)>,
        data_map: HashMap<Uuid,(String,HashMap<String,String>)>,
        exec_q: VecDeque<TaskResult>,
        task_cr: Option<Box<dyn TaskCruncher>>,
        lake: DataLake,
        cacher: Box<dyn CacheConnector>,
        db: DataBase,
        pub batch_size: usize,
    }


    impl Qube{
        pub fn new(metadata: Option<MetaData>,batch_size:usize,db_url: &str,blob_size: usize,obj_storage_path: Option<PathBuf>) -> Self{
            let mut ret = Self { metadata:metadata.unwrap_or_default(), task_q: BinaryHeap::new() , exec_q: VecDeque::new(), task_cr: None, lake: DataLake::new(blob_size, obj_storage_path), cacher: Box::new(Rustis_Connector::new("0.0.0.0",8080)),db:DataBase::new(db_url).unwrap(),data_map:HashMap::new(),batch_size};
            ret.task_cr = Some(Box::new(PrioScheduler::new(batch_size, ret.db.conn().unwrap(),blob_size)));
            ret
        }

        pub fn submit(&mut self,data:String,prio: Option<Priority>,rule: Option<HashMap<String,String>>,fmt:Option<String>){
            let id = Uuid::new_v4();
            self.data_map.insert(id, (data.clone(),rule.unwrap_or_default()));
            self.task_q.push((prio.unwrap_or(Priority::Default),id));
            if let Some(task_cr) = &mut self.task_cr{
                task_cr.insert(id, data, Some(CacheLayer::L1), prio.unwrap_or(Priority::Default), fmt);
            }
        }

        pub fn submit_all(&mut self,vect:Vec<(String,Option<Priority>,Option<HashMap<String,String>>,Option<String>)>){
            for (data,prio,rule,fmt) in vect{
                let id = Uuid::new_v4();
                self.data_map.insert(id, (data.clone(),rule.unwrap_or_default()));
                self.task_q.push((prio.unwrap_or(Priority::Default),id));
                if let Some(task_cr) = &mut self.task_cr{
                    task_cr.insert(id, data, Some(CacheLayer::L1), prio.unwrap_or(Priority::Default), fmt);
                }
            }
        }

        pub async fn batch_finalise(&mut self){
            let mut i = 0;
            while let Some((p,v)) = self.task_q.pop() && i < self.batch_size{
                i += 1;
                if let Some((data,rule)) = self.data_map.get(&v){
                    if let Some(task_cr) = self.task_cr.as_mut(){
                        self.exec_q.push_back(task_cr.ingest(v,rule.clone())); // We donto care about ingest batch since the binmheap does the prio ordering itself
                    }
                }
            }
            
            while let Some(z) = self.exec_q.pop_front(){
                if let Ok(p) = z{
                    match p.0{
                        e_Storage::Cache => {
                            for (k,v) in p.1{
                                let mut data = "".to_string();
                                let mut fmt = "".to_string();
                                let layer;
                                let mut cmnd = Vec::new();
                                match &k[..]{
                                    "CACHE_LAYER" => {
                                        layer = CacheLayer::from(v);
                                    },
                                    "DATA" => {
                                        data = v;
                                    },
                                    "FORMAT" => {
                                        fmt = v;
                                    },
                                    _ => {
                                        cmnd.push(v);
                                    }
                                }

                                for cmnd_str in cmnd{
                                    match &cmnd_str[..]{
                                        "insert" => {
                                            let st = data.find("KEY:").unwrap() + 4;
                                            let ed = data[st..].find("\n").unwrap();
                                            let key = data[st..ed].to_string();

                                            let st = data.find("VALUE:").unwrap() + 6;
                                            let ed = data[st..].find("\n").unwrap();
                                            let value = data[st..ed].to_string();

                                            let mut ttl = None;
                                            if let Some(st) = data.find("TTL:"){
                                                let st = st + 4;
                                                let ed = data[st..].find("\n").unwrap();
                                                ttl = Some(data[st..ed].parse::<usize>().unwrap());
                                            }

                                            self.cacher.insert(key, value, ttl).await;
                                        },
                                        "delete" => {
                                            let st = data.find("KEY:").unwrap() + 4;
                                            let ed = data[st..].find("\n").unwrap();
                                            let key = data[st..ed].to_string();
                                            self.cacher.delete(key).await;
                                        },
                                        "contains" => {
                                            let st = data.find("KEY:").unwrap() + 4;
                                            let ed = data[st..].find("\n").unwrap();
                                            let key = data[st..ed].to_string();
                                            self.cacher.contains(key).await;
                                        },
                                        "get" => {
                                            let st = data.find("KEY:").unwrap() + 4;
                                            let ed = data[st..].find("\n").unwrap();
                                            let key = data[st..ed].to_string();
                                            self.cacher.get(key).await;
                                        },
                                        "update" => {
                                            let st = data.find("KEY:").unwrap() + 4;
                                            let ed = data[st..].find("\n").unwrap();
                                            let key = data[st..ed].to_string();

                                            let mut value = None;
                                            if let Some(st) = data.find("VALUE:"){
                                                let st = st + 6;
                                                let ed = data[st..].find("\n").unwrap();
                                                value = Some(data[st..ed].to_string());
                                            }

                                            let mut ttl = None;
                                            if let Some(st) = data.find("TTL:"){
                                                let st = st + 4;
                                                let ed = data[st..].find("\n").unwrap();
                                                ttl = Some(data[st..ed].parse::<usize>().unwrap());
                                            }

                                            self.cacher.update(key, value, ttl).await;
                                        },
                                        _ => {
                                            if fmt.is_empty(){
                                                self.db.exec(&data).unwrap();
                                            }else{
                                                self.db.import_with_format(&format!("T{}",*TABLE_NAME.read().await), &fmt, &data).unwrap();
                                                *TABLE_NAME.write().await += 1;
                                            }                                               
                                        }
                                    }
                                }                                   
                            }
                        },
                        e_Storage::Db => {
                            for (k,v) in p.1{
                                let mut data = "".to_string();
                                let mut fmt = "".to_string();
                                match &k[..]{
                                    "DATA" => {
                                        data = v;
                                    },
                                    "FORMAT" => {
                                        fmt = v;
                                    }
                                    _ => {}
                                }
                                if fmt.is_empty(){
                                    self.db.exec(&data).unwrap();
                                }else{
                                    self.db.import_with_format(&format!("T{}",*TABLE_NAME.read().await), &fmt, &data).unwrap();
                                    *TABLE_NAME.write().await += 1;
                                }   
                            }
                        },
                        e_Storage::Lake => {
                            for (k,v) in p.1{
                                let mut data = "".to_string();
                                let mut cmnd = Vec::new();
                                match &k[..]{
                                    "DATA" => {
                                        data = v;
                                    },
                                    _ => {
                                        cmnd.push(v);
                                    }
                                }
                                for i in cmnd{
                                    match &(i.to_uppercase())[..]{
                                        "ADD" | "INSERT" => {self.lake.add(&data);},
                                        "DIRTY?" | "IS_DIRTY" => {self.lake.is_dirty(data.parse().unwrap());},
                                        "IS_ID?" | "IS_ID_STORRED" => {self.lake.is_id_storred(data.parse().unwrap());},
                                        "IS_DATA?" | "IS_DATA_STORRED" => {self.lake.is_data_storred(data.clone());},
                                        "DATA_TO_ID" => {self.lake.data_to_id(data.clone());},
                                        "ID_TO_DATA" => {self.lake.id_to_data(data.parse().unwrap());},
                                        "DATA_LEN" | "GET_DATA_LEN" => {self.lake.get_data_len(data.parse().unwrap());},
                                        "BLOB_COUNT" | "N_BLOBS" | "GET_BLOB_COUNT" => {self.lake.get_blob_count(data.parse().unwrap());},
                                        "RETRIEVE" | "GET" => {self.lake.retrive(data.parse().unwrap());},
                                        "DELETE" | "REMOVE" => {self.lake.delete(data.parse().unwrap());}
                                        _ => {},
                                    }
                                }                                
                            }
                        }
                    }                    
                }
            }
 
        }

        pub async fn Host(self,ip: String,port: u16,root: Option<String>) -> Result<(),Box<dyn std::error::Error>>{
            self.Serve(ip, port, root).await
        }

        pub async fn Serve(self,ip: String,port: u16,root: Option<String>) -> Result<(),Box<dyn std::error::Error>>{
            let tcp = TcpListener::bind(format!("{ip}:{port}")).await?;
            let qube_ref = Arc::new(RwLock::new(self));
            let pfx = root.unwrap_or_default();
            
            let router = Router::new()
                .route(&(pfx.clone()+ FINALISE), axum::routing::get(handle_finalise))
                .route(&(pfx.clone() + BATCH_FINALISE), axum::routing::get(handle_batch_finalise))
                .route(&(pfx.clone() + SUBMIT), axum::routing::post(handle_submit))
                .route(&(pfx + SUBMIT_ALL), axum::routing::post(handle_submit_all))
                .with_state(qube_ref);

            axum::serve(tcp, router).await?;
            Ok(())
        }


        pub async fn finalise(&mut self){
            while let Some((p,v)) = self.task_q.pop(){
                if let Some((data,rule)) = self.data_map.get(&v){
                    if let Some(task_cr) = self.task_cr.as_mut(){
                        self.exec_q.push_back(task_cr.ingest(v,rule.clone()));
                    }
                }
            }

            while let Some(z) = self.exec_q.pop_front(){
                if let Ok(p) = z{
                    match p.0{
                        e_Storage::Cache => {
                            for (k,v) in p.1{
                                let mut data = "".to_string();
                                let mut fmt = "".to_string();
                                let layer;
                                let mut cmnd = Vec::new();
                                match &k[..]{
                                    "CACHE_LAYER" => {layer = CacheLayer::from(v);},
                                    "DATA" => {data = v;},
                                    "FORMAT" => {fmt = v;},
                                    _ => {cmnd.push(v);}
                                }
                                for cmnd_str in cmnd{
                                    match &cmnd_str[..]{
                                        "insert" => {
                                            let st = data.find("KEY:").unwrap() + 4;
                                            let ed = data[st..].find("\n").unwrap();
                                            let key = data[st..ed].to_string();

                                            let st = data.find("VALUE:").unwrap() + 6;
                                            let ed = data[st..].find("\n").unwrap();
                                            let value = data[st..ed].to_string();

                                            let mut ttl = None;
                                            if let Some(st) = data.find("TTL:"){
                                                let st = st + 4;
                                                let ed = data[st..].find("\n").unwrap();
                                                ttl = Some(data[st..ed].parse::<usize>().unwrap());
                                            }
                                            self.cacher.insert(key, value, ttl).await;
                                        },
                                        "delete" => {
                                            let st = data.find("KEY:").unwrap() + 4;
                                            let ed = data[st..].find("\n").unwrap();
                                            let key = data[st..ed].to_string();
                                            self.cacher.delete(key).await;
                                        },
                                        "contains" => {
                                            let st = data.find("KEY:").unwrap() + 4;
                                            let ed = data[st..].find("\n").unwrap();
                                            let key = data[st..ed].to_string();
                                            self.cacher.contains(key).await;
                                        },
                                        "get" => {
                                            let st = data.find("KEY:").unwrap() + 4;
                                            let ed = data[st..].find("\n").unwrap();
                                            let key = data[st..ed].to_string();
                                            self.cacher.get(key).await;
                                        },
                                        "update" => {
                                            let st = data.find("KEY:").unwrap() + 4;
                                            let ed = data[st..].find("\n").unwrap();
                                            let key = data[st..ed].to_string();

                                            let mut value = None;
                                            if let Some(st) = data.find("VALUE:"){
                                                let st = st + 6;
                                                let ed = data[st..].find("\n").unwrap();
                                                value = Some(data[st..ed].to_string());
                                            }

                                            let mut ttl = None;
                                            if let Some(st) = data.find("TTL:"){
                                                let st = st + 4;
                                                let ed = data[st..].find("\n").unwrap();
                                                ttl = Some(data[st..ed].parse::<usize>().unwrap());
                                            }

                                            self.cacher.update(key, value, ttl).await;
                                        },
                                        _ => {
                                            if fmt.is_empty(){
                                                self.db.exec(&data).unwrap();
                                            }else{
                                                self.db.import_with_format(&format!("T{}",*TABLE_NAME.read().await), &fmt, &data).unwrap();
                                                *TABLE_NAME.write().await += 1;
                                            }                                               
                                        }
                                    }
                                }                                   
                            }
                        },
                        e_Storage::Db => {
                            for (k,v) in p.1{
                                let mut data = "".to_string();
                                let mut fmt = "".to_string();
                                match &k[..]{
                                    "DATA" => {data = v;},
                                    "FORMAT" => {fmt = v;}
                                    _ => {}
                                }
                                if fmt.is_empty(){
                                    self.db.exec(&data).unwrap();
                                }else{
                                    self.db.import_with_format(&format!("T{}",*TABLE_NAME.read().await), &fmt, &data).unwrap();
                                    *TABLE_NAME.write().await += 1;
                                }   
                            }
                        },
                        e_Storage::Lake => {
                            for (k,v) in p.1{
                                let mut data = "".to_string();
                                let mut cmnd = Vec::new();
                                match &k[..]{
                                    "DATA" => {data = v;},
                                    _ => {cmnd.push(v);}
                                }
                                for i in cmnd{
                                    match &(i.to_uppercase())[..]{
                                        "ADD" | "INSERT" => {self.lake.add(&data);},
                                        "DIRTY?" | "IS_DIRTY" => {self.lake.is_dirty(data.parse().unwrap());},
                                        "IS_ID?" | "IS_ID_STORRED" => {self.lake.is_id_storred(data.parse().unwrap());},
                                        "IS_DATA?" | "IS_DATA_STORRED" => {self.lake.is_data_storred(data.clone());},
                                        "DATA_TO_ID" => {self.lake.data_to_id(data.clone());},
                                        "ID_TO_DATA" => {self.lake.id_to_data(data.parse().unwrap());},
                                        "DATA_LEN" | "GET_DATA_LEN" => {self.lake.get_data_len(data.parse().unwrap());},
                                        "BLOB_COUNT" | "N_BLOBS" | "GET_BLOB_COUNT" => {self.lake.get_blob_count(data.parse().unwrap());},
                                        "RETRIEVE" | "GET" => {self.lake.retrive(data.parse().unwrap());},
                                        "DELETE" | "REMOVE" => {self.lake.delete(data.parse().unwrap());}
                                        _ => {},
                                    }
                                }                                
                            }
                        }
                    }                    
                }
            }
        }


    }








fn _main() {
    let mut clargs = CLI::new();
    clargs.Parse_Args();
    if clargs.dbg{
        println!("{clargs:?}");
    }

    println!("Hello, world!");
}
```

### `src/model/cache.rs`

- 2,728 bytes; 103 lines; SHA-256 `291996764e11c4691cd156201b78c3e4c9d1fcd138732dde00d627f40e8b7149`.

```rust
pub mod cache{
    use async_trait::async_trait;
use reqwest::Client;
use serde::Serialize;


   #[async_trait]
pub trait CacheConnector: Send + Sync{
   async fn insert(&self,k:String,v:String,ttl:Option<usize>);
   async fn delete(&self,k:String);
   async fn contains(&self,k:String) -> bool;
   async fn get(&self,k:String) -> Option<String>;
   async fn update(&self,k:String,v:Option<String>,ttl:Option<usize>);
}


#[derive(Debug)]
pub struct Rustis_Connector{
    base_url: String,
    client: Client
}


impl Rustis_Connector {
    pub fn new(ip: impl AsRef<str>, port: u16) -> Self {
        let ip = ip.as_ref();
        let base_url = if ip.starts_with("http://") || ip.starts_with("https://") {
            format!("{ip}:{port}")
        } else {
            format!("http://{ip}:{port}")
        };

        Self {base_url,client: Client::new()}
    }

    fn url(&self, route: &str) -> String {
        format!("{}{}", self.base_url, route)
    }
}

#[async_trait]

impl CacheConnector for Rustis_Connector {
    async fn insert(&self,k: String,v: String,ttl: Option<usize>) {
        let route = format!("/item/{}/{}", k, v);
        let url = self.url(&route);
        let request = self.client.post(url);
        let request = match ttl {
            Some(ttl) => request.query(&[("ttl", ttl)]),
            None => request,
        };
        let _ = request.send().await;
    }

    async fn delete(&self, k: String) {
        let route = format!("/item/{}", k);
        let url = self.url(&route);
        let _ = self.client.delete(url).send().await;
    }

    async fn contains(&self, k: String) -> bool {
        let route = format!("/key/{}", k);
        let url = self.url(&route);
        match self.client.get(url).send().await {
            Ok(response) => {
                match response.json::<bool>().await {
                    Ok(result) => result,
                    Err(_) => false,
                }
            },
            Err(_) => false,
        }
    }

    async fn get(&self,k: String) -> Option<String> {
        let route = format!("/item/{}", k);
        let url = self.url(&route);
        match self.client.get(url).send().await {
            Ok(response) => {response.json::<Option<String>>().await.ok().flatten()},
            Err(_) => None,
        }
    }

    async fn update(&self,k: String,v: Option<String>,ttl: Option<usize>) {
        let route = format!("/item/{}", k);
        let url = self.url(&route);
        let query = UpdateQuery {value: v,ttl};

        let _ = self.client.put(url).query(&query).send().await;
    }
}



    #[derive(Serialize)]
    pub struct UpdateQuery {
        pub value: Option<String>,
        pub ttl: Option<usize>,
    }



}
```

### `src/model/dbs.rs`

- 2,461 bytes; 75 lines; SHA-256 `ff7f148847611560e6453c9c6ae490dcd33cfcfc242711a55894cba879fc7960`.

```rust
pub mod dbs{
use chrono::{DateTime, NaiveDateTime, Utc};
use mysql::{
    Params, Pool, PooledConn, TxOpts, params, prelude::*, Value,
};

use crate::model::misc::misc::{Token, build_extraction_regex, extract_row, generate_create_table, parse_format};

    pub struct DataBase{
        pub pool: Pool,
    }

    impl DataBase{
        pub fn new(url: &str) -> mysql::Result<Self>{
            Ok(Self { pool:Pool::new(url)? })
        }

        pub fn conn(&self) -> mysql::Result<PooledConn>{
            self.pool.get_conn()
        }


        pub fn exec(&self,str: &str) -> mysql::Result<()>{
            let mut conn = self.conn()?;
            let mut tx = conn.start_transaction(TxOpts::default())?;
            for i in str.split(";").map(|x| x.trim()){
                tx.exec_drop(i, ())?;
            }
            tx.commit()?;
            Ok(())            
        }

        pub fn import_with_format(&self,table_name: &str,format: &str,raw_data: &str) -> Result<(), Box<dyn std::error::Error>> {
            let mut conn = self.conn()?;
            let tokens = parse_format(format)?;
            let create_sql = generate_create_table(table_name, &tokens)?;
            conn.query_drop(&create_sql)?;
            let extraction_regex = build_extraction_regex(&tokens)?;
            let columns: Vec<String> = tokens.iter().filter_map(|token| {
                    if let Token::Column { name, .. } = token {
                        Some(name.clone())
                    } else {
                        None
                    }
                }).collect();

            let placeholders = vec!["?"; columns.len()].join(", ");

            let insert_sql = format!(
                "INSERT INTO \"{}\" ({}) VALUES ({})",
                table_name,
                columns.iter().map(|c| format!("\"{}\"", c)).collect::<Vec<_>>().join(", "),placeholders
            );

            let mut tx = conn.start_transaction(TxOpts::default())?;
            for line in raw_data.lines() {
                let line = line.trim();
                if line.is_empty() {
                    continue;
                }
                let values = extract_row(&extraction_regex,&tokens,line)?;
                let mysql_values: Vec<Value> = values.into_iter().map(|v| Value::from(v)).collect();
                tx.exec::<mysql::Row, _, _>(&insert_sql, mysql_values)?;
            }

            tx.commit()?;

            Ok(())
        }

    }



}
```

### `src/model/misc.rs`

- 9,610 bytes; 315 lines; SHA-256 `377f291393bc30b0b2394cd4089b73306e16f23837fb676bbcc1fcbb79027a5a`.

```rust
pub mod misc{
    use std::{collections::HashMap, error::Error, fmt::Display, hash::{DefaultHasher, Hash, Hasher}, ptr::hash};

use mysql::PooledConn;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

use regex::Regex;

    #[derive(Debug,Clone,Copy,PartialEq, Eq, PartialOrd, Ord,Serialize,Deserialize)]
    pub enum Priority{
        Low,
        Default,
        Medium,
        High
    }

    #[derive(Serialize,Debug,Clone)]
    pub struct Maintainer{
       pub name: String,
       pub email: String,
       pub branch: String,
       pub other: Option<HashMap<String,String>>
    }

    impl Default for Maintainer{

        fn default() -> Self {
            let mut other = HashMap::new();
            other.insert("version".to_string(), "1.0.0".to_string());
            Self { name: "UNKNOWN".to_string(), email: "".to_string(), branch: "main".to_string(), other:Some(other)}
        }

    }


    #[derive(Serialize,Debug,Clone)]
    pub struct MetaData{
       pub id: Uuid,
       pub gid: Uuid,
       pub ldbid: Uuid,
       pub maintainer: Maintainer,
       pub checksum: u64,
       pub name: String,
       pub desc: String,
       pub version: String,
       pub is_valid: bool,
       pub is_maintained: bool,
    }

    impl Default for MetaData{

        fn default() -> Self {
            let mut ret = Self { id: Uuid::new_v4(), gid: Uuid::new_v4(), ldbid: Uuid::new_v4(), checksum: 0, name: "QuBe".to_string(), desc: "A DataBricks type Object Storage".to_string(), version: "1.0.0".to_string(), is_valid: true, is_maintained: true ,maintainer: Maintainer::default()};
            let str = serde_json::to_string(&ret).unwrap();
            let mut hasher = DefaultHasher::new();
            str.hash(&mut hasher);
            let hsh = hasher.finish();
            ret.checksum = hsh;
            ret
        }

    }

    
#[derive(Debug,Clone)]
pub enum e_Storage{
    Lake,
    Cache,
    Db
}

type Data = HashMap<String,String>;

pub type TaskResult = Result<(e_Storage,Data),Box<dyn Error + Send + Sync>>;

pub trait TaskCruncher: Send + Sync{
    fn ingest(&self,tid: Uuid, rule_map: HashMap<String,String>) -> TaskResult;
    fn ingest_all(&self,tids: Vec<Uuid>, rule_maps: HashMap<Uuid,HashMap<String,String>>) -> Vec<TaskResult>;
    fn ingest_batch(&self,tids: &mut Vec<Uuid>, rule_maps: HashMap<Uuid,HashMap<String,String>>) -> Vec<TaskResult>;
    fn insert(&mut self,id:Uuid,data: String,layer: Option<CacheLayer>,prio: Priority,fmt: Option<String>);
    fn any_pending(&self) -> bool;
    fn is_done(&self) -> bool;
}

pub enum CacheLayer{
    L1,
    L2,
    L3,
    Below 
}

pub struct Comm{
    data: String,
    cache: Option<CacheLayer>,
    prio:Priority,
    fmt: Option<String>
}

#[derive(Debug)]
struct TaskError{
    info: String
}

unsafe impl Send for TaskError {}
unsafe impl Sync for TaskError {}

impl Display for TaskError{
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f,"{}",self.info)
    }
}

impl Error for TaskError{
    fn description(&self) -> &str {
        &self.info
    }

    fn source(&self) -> Option<&(dyn Error + 'static)> {
        None
    }

    fn cause(&self) -> Option<&dyn Error> {
        None    
    }

}


pub struct PrioScheduler{
   pub batch_size: usize,
   pub conn: PooledConn,
   pub tasks: HashMap<Uuid,Comm>, 
   pub obj_storage_min_size: usize
}

impl PrioScheduler{
    pub fn new(batch_size:usize,conn:PooledConn,obj_storage_min_size:usize) -> Self{
        Self { batch_size, conn, tasks: HashMap::new(), obj_storage_min_size}
    }

    

}


impl From<String> for CacheLayer{

    fn from(value: String) -> Self {
        match &value[..]{
            "L1" => {CacheLayer::L1},
            "L2" => {CacheLayer::L2},
            "L3" => {CacheLayer::L3},
            "B4" => {CacheLayer::Below},
            _ => {CacheLayer::L1}
        }
    }

}

impl TaskCruncher for PrioScheduler{
    fn insert(&mut self,id:Uuid,data: String,layer: Option<CacheLayer>,prio: Priority,fmt: Option<String>){
        self.tasks.insert(id, Comm { data, cache:layer , prio, fmt });
    }

    fn ingest(&self,tid: Uuid, rule_map: HashMap<String,String>) -> TaskResult {
        let mut data = HashMap::new();
        if let Some(command) = self.tasks.get(&tid){
            if let Some(cl) = &command.cache{
                use crate::model::misc::misc::CacheLayer::*;
                data.insert("CACHE_LAYER".to_string(),match cl{
                    L1 => {"L1"},
                    L2 => {"L2"},
                    L3 => {"L3"},
                    Below => {"B4"},
                }.to_string());
            }
            let data_len = command.data.len();
            data.insert("DATA".to_string(), command.data.clone());
            
            if let Some(fmt) = &command.fmt {
                data.insert("FORMAT".to_string(), fmt.clone());
            }

            let storage = match command.cache {
                Some(_) => e_Storage::Cache,
                None => {
                    if let Some(_) = data.get("FORMAT"){
                        e_Storage::Db
                    }else{
                        if data_len >= self.obj_storage_min_size{
                            e_Storage::Lake
                        }else{
                            e_Storage::Db
                        }
                    }
                },
            };
            data.extend(&mut rule_map.into_iter());
            Ok((storage, data))
        }else{
            Err(Box::new(TaskError{info: "No Task Found".to_string()}))
        }
    }

    fn ingest_all(&self,tids: Vec<Uuid>, rule_maps: HashMap<Uuid,HashMap<String,String>>) -> Vec<TaskResult> {
        let mut task_pairs: Vec<_> = tids.iter().filter_map(|tid| self.tasks.get(tid).map(|comm| (*tid, comm.prio))).collect();
        task_pairs.sort_by(|a, b| b.1.cmp(&a.1));   
        task_pairs.into_iter().map(|(tid, _)| self.ingest(tid, rule_maps.get(&tid).unwrap_or(&HashMap::new()).clone())).collect()
    }

    fn ingest_batch(&self,tids: &mut Vec<Uuid>, rule_maps: HashMap<Uuid,HashMap<String,String>>) -> Vec<TaskResult> {
        let l = tids.len();
        let my_tids = tids[..self.batch_size.min(l)].to_vec(); // Takes first batch
        if l > self.batch_size{
            *tids = tids[self.batch_size..].to_vec(); // Removes the first batch
        }else{
            tids.clear(); // clears if less then or equal to batch size elems
        }

        let mut task_pairs: Vec<_> = tids.iter().filter_map(|tid| self.tasks.get(tid).map(|comm| (*tid, comm.prio))).collect();
        task_pairs.sort_by(|a, b| b.1.cmp(&a.1));
        task_pairs.into_iter().map(|(tid, _)| self.ingest(tid, rule_maps.get(&tid).unwrap_or(&HashMap::new()).clone())).collect()
    }

    fn any_pending(&self) -> bool {
        !self.tasks.is_empty()
    }

    fn is_done(&self) -> bool {
        self.tasks.is_empty()
    }

}



#[derive(Debug, Clone)]
pub enum Token {
    Column {
        name: String,
        sql_type: String,
    },
    Separator(String),
}

pub fn generate_create_table(table_name: &str,tokens: &[Token]) -> Result<String, String> {
    let mut columns = Vec::new();
    for token in tokens {
        if let Token::Column { name, sql_type } = token {
            columns.push(format!("\"{}\" {}",name,sql_type));
        }
    }
    if columns.is_empty() {
        return Err("No columns defined".into());
    }
    Ok(format!("CREATE TABLE IF NOT EXISTS \"{}\" ({})",table_name,columns.join(", ")))
}


pub fn parse_format(fmt: &str) -> Result<Vec<Token>, String> {
    let token_re = Regex::new(r"\{(?P<name>[a-zA-Z_][a-zA-Z0-9_]*)(?::(?P<type>[^}]+))?\}|\[(?P<sep>[^\]]*)\]").map_err(|e| e.to_string())?;
    let mut tokens = Vec::new();
    let mut last_end = 0;
    for caps in token_re.captures_iter(fmt) {
        let whole = caps.get(0).unwrap();
        // Reject unknown/unparsed characters between tokens
        if whole.start() != last_end {
            return Err(format!("Invalid format syntax near: {}",&fmt[last_end..whole.start()]));
        }

        if let Some(name) = caps.name("name") {
            let sql_type = caps.name("type").map(|m| m.as_str().to_string()).unwrap_or_else(|| "TEXT".to_string());
            tokens.push(Token::Column {name: name.as_str().to_string(),sql_type});
        } else if let Some(sep) = caps.name("sep") {
            tokens.push(Token::Separator(sep.as_str().to_string()));
        }
        last_end = whole.end();
    }

    if last_end != fmt.len() {
        return Err(format!("Invalid format syntax near: {}",&fmt[last_end..]));
    }

    Ok(tokens)
}


pub fn build_extraction_regex(tokens: &[Token]) -> Result<Regex, String> {
    let mut pattern = String::from("^");
    for token in tokens {
        match token {
            Token::Column { .. } => { pattern.push_str("(.*?)");}
            Token::Separator(regex) => {pattern.push_str(regex);}
        }
    }
    pattern.push('$');
    Regex::new(&pattern).map_err(|e| format!("Invalid generated regex: {e}"))
}

pub fn extract_row(regex: &Regex,tokens: &[Token],line: &str) -> Result<Vec<String>, String> {
    let captures = regex.captures(line).ok_or_else(|| {format!("Line does not match format: {line}")})?;
    let mut values = Vec::new();
    let mut capture_index = 1;
    for token in tokens {
        if matches!(token, Token::Column { .. }) {
            let value = captures.get(capture_index).map(|m| m.as_str().to_string()).unwrap_or_default();
            values.push(value);
            capture_index += 1;
        }
    }
    Ok(values)
}

}
```

### `src/model/mod.rs`

- 74 bytes; 5 lines; SHA-256 `5fca973053411ddc9cbf7eb56ee8f3dd03e841fe4d8bf7a893cbeb1c96978888`.

```rust
pub mod cache;
pub mod dbs;
pub mod ob_store;
pub mod misc;
pub mod Qubic;
```

### `src/model/ob_store.rs`

- 6,913 bytes; 175 lines; SHA-256 `466e038c0b61053ca60c707b270e54adf3b4bfe8885432252dab4477888a1995`.

```rust
pub mod ob_store{
    use std::{collections::HashMap, fs, hash::{DefaultHasher, Hash, Hasher}, path::{Path, PathBuf}};
    use uuid::Uuid;


    pub struct DataLake{
        lake: HashMap<u64,(u64,PathBuf)>, // Salt // Pathbuf to chunk/blob tree
        hasher: DefaultHasher,
        root: PathBuf,
        blob_sz: usize
    }

    impl DataLake{
        pub fn new(blob_sz:usize,path: Option<PathBuf>) -> Self{
            Self { lake: HashMap::new(), hasher:DefaultHasher::new(),root: path.unwrap_or(PathBuf::from("OB_STORE")),blob_sz}
        }

        pub fn add(&mut self,data: &String) -> u64{
            let l = data.len();
            let salt = rand::random::<u64>(); 
            let data = data.to_string() + &format!("\n{salt}"); // Salt
            data.hash(&mut self.hasher);
            let hash = self.hasher.finish();
            let mut pth = format!("{hash:x}");
            let fname =  pth.split_off(3);
            let dir = pth; 
            std::fs::create_dir(dir.clone()).unwrap();
            let fpath = self.root.join(dir.clone()).join(fname);
            self.lake.insert(hash, (salt,fpath.clone()));

            if l <= self.blob_sz{
                std::fs::write(fpath,data[..data.rfind("\n").unwrap()].to_string()).unwrap();
            }else{
                let root = fpath.parent().unwrap();
                std::fs::write(&fpath,format!("HEADER CONFIG{l}\n")).unwrap();
                let mut buff = "".to_string();
                for (i,d_blob) in data.bytes().collect::<Vec<u8>>().chunks(self.blob_sz).enumerate(){
                    let blob_l = d_blob.len();
                    let ds = String::from_utf8(d_blob.to_vec()).unwrap();
                    let hasher_str = format!("{i}{ds}{i}");
                    hasher_str.hash(&mut self.hasher);
                    let hash = self.hasher.finish();
                    let hsh_str = format!("{hash:x}");
                    buff += &format!("{i}:{hsh_str}\n");
                    std::fs::write(root.join(hsh_str),format!("{blob_l}\n{}",String::from_utf8(d_blob.to_vec()).unwrap())).unwrap()
                }
                std::fs::write(&fpath, std::fs::read_to_string(&fpath).unwrap() + &buff).unwrap();
            }
            hash
        }


        pub fn is_dirty(&mut self,id: u64) -> bool{
            if let Some((slt,pth)) = self.lake.get(&id){
                let data = std::fs::read_to_string(pth).unwrap() + &format!("\n{slt}");
                data.hash(&mut self.hasher);
                return !(id == self.hasher.finish());
            }else{
                return true;
            }
        }

        pub fn is_id_storred(&self,id:u64) -> bool{
            if let Some(_) = self.lake.get(&id){
                true
            }else{
                false
            }
        }

        pub fn is_data_storred(&mut self,data: String) -> bool{
            for (_,v) in self.lake.iter(){
                let hsh_str = format!("{data}\n{}",v.0);
                hsh_str.hash(&mut self.hasher);
                let hsh = format!("{:x}",self.hasher.finish());
                let full_hash = "".to_string() + v.1.parent().unwrap().file_name().unwrap().to_str().unwrap() + v.1.file_name().unwrap().to_str().unwrap();
                if full_hash == hsh{
                    return true;
                }
            }
            false
        }

        pub fn data_to_id(&mut self,data: String) -> Option<u64>{
            for (k,v) in self.lake.iter(){
                let hsh_str = format!("{data}\n{}",v.0);
                hsh_str.hash(&mut self.hasher);
                let hsh = format!("{:x}",self.hasher.finish());
                let full_hash = "".to_string() + v.1.parent().unwrap().file_name().unwrap().to_str().unwrap() + v.1.file_name().unwrap().to_str().unwrap();
                if full_hash == hsh{
                    return Some(*k);
                }
            }
            None
        }

        pub fn id_to_data(&mut self,id:u64) -> String{
            self.retrive(id)
        }

        pub fn get_data_len(&self,id:u64) -> usize{
            if let Some(elem) = self.lake.get(&id){
                let s = std::fs::read_to_string(&elem.1).unwrap();
                if s.starts_with("HEADER CONFIG"){
                    return s[13..s.find("\n").unwrap()].parse::<usize>().expect("Length of full data");
                }else{
                    return s.len();
                }
            }
            0
        }

        pub fn get_blob_count(&self,id:u64) -> usize{
            if let Some(elem) = self.lake.get(&id){
                let s = std::fs::read_to_string(&elem.1).unwrap();
                if s.starts_with("HEADER CONFIG"){
                    return s.chars().filter(|x| x == &'\n').count() - 1;
                }else{
                    return 1;
                }
            }
            0
        }

        pub fn retrive(&mut self,id: u64) -> String{
            if let Some(elem) = self.lake.get(&id){
                let str = fs::read_to_string(&elem.1).unwrap();
                let root = elem.1.parent().unwrap();
                if str.starts_with("HEADER CONFIG"){
                    let l = str[13..str.find("\n").unwrap()].parse::<usize>().expect("Length of full data");
                    let mut fmap = HashMap::new();
                    let mut buff = String::new();
                    for line in str.trim().split("\n"){
                        let m = line.split(":").collect::<Vec<&str>>();
                        fmap.insert(m[0].parse::<usize>().unwrap(),m[1].trim());
                    }

                    for (i,(k,v)) in fmap.into_iter().enumerate(){
                        if i != k{
                            panic!("Corrupt Config for {id}");
                        }
                        let file =  &std::fs::read_to_string(root.join(v)).unwrap();
                        let idx = file.find("\n").unwrap();
                        let content = &file[idx+1..];
                        let f_l = file[..idx].parse::<usize>().unwrap();
                        if content.len() != f_l{
                            panic!("Corrupt blob: {k}")
                        }
                        buff += content;  
                    }
                    if buff.len() != l{
                        panic!("Corrupt data built")
                    }
                    buff
                }else{
                    str
                }
            }else{
                "".to_string()
            }
        }

        pub fn delete(&mut self,id: u64){
            if let Some((_,pth)) = self.lake.get(&id){
                std::fs::remove_dir_all(pth.parent().unwrap()).unwrap();
                let name = pth.parent().unwrap().file_name().unwrap();
                std::fs::remove_dir(name).unwrap();
            }
            self.lake.remove_entry(&id);
        }
    }



}
```

### `src/model/Qubic.rs`

- 18 bytes; 4 lines; SHA-256 `cd1919a519f5a06365a2494aeba256466b7c7ea11b6f48b74d915a0a6873dea8`.

```rust
pub mod qubic{


}
```

### `src/router.rs`

- 2,114 bytes; 64 lines; SHA-256 `1ef28bb44505840c29981f212ca799420f160b182d2ec5cca5dc775f849687d3`.

```rust
pub mod router{
    use std::collections::HashMap;
    use std::sync::Arc;
    use tokio::sync::RwLock;

use axum::{Json, extract::{Query, State}, response::IntoResponse, http::StatusCode};
use serde::{Deserialize, Serialize};

use crate::{Qube, model::misc::misc::Priority};

    #[derive(Debug,Serialize,Deserialize)]
    pub struct SubmitTask{
        data: String,
        prio: Option<Priority>,
        rule: Option<HashMap<String,String>>,
    }

    pub const FINALISE: &str = "/finalise";
    pub const BATCH_FINALISE: &str = "/finalise/batch";
    pub const SUBMIT : &str = "/submit";
    pub const SUBMIT_ALL : &str = "/submit/all";


    pub async fn handle_finalise(State(qube): State<Arc<RwLock<Qube>>>,Query(is_batch): Query<bool>) -> impl IntoResponse{
        let mut qube = qube.write().await;
        if is_batch{
            qube.batch_finalise().await;
        }else{
            qube.finalise().await;
        }
        StatusCode::OK
    }

    pub async fn handle_batch_finalise(State(qube): State<Arc<RwLock<Qube>>>) -> impl IntoResponse{
        let mut qube = qube.write().await;
        qube.batch_finalise().await;
        StatusCode::OK
    }

    pub async fn handle_submit(State(qube): State<Arc<RwLock<Qube>>>,Json(task): Json<SubmitTask>) -> impl IntoResponse {
        let fmt = if let Some(mp) = &task.rule{
            if let Some(k) = mp.get("FMT") {Some(k.to_string())}
            else{None}
        }else{None};
        let mut qube = qube.write().await;
        qube.submit(task.data,task.prio,task.rule,fmt);
        StatusCode::OK
    }

    pub async fn handle_submit_all(State(qube): State<Arc<RwLock<Qube>>>,Json(tasks): Json<Vec<SubmitTask>>) -> impl IntoResponse {
        let mut ip = vec![];
        for task in tasks{
            let fmt = if let Some(mp) = &task.rule{
                if let Some(k) = mp.get("FMT") {Some(k.to_string())}
                else{None}
            }else{None};
            ip.push((task.data,task.prio,task.rule,fmt));
        }
        let mut qube = qube.write().await;
        qube.submit_all(ip);
        StatusCode::OK
    }

}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 57,520 bytes; 2,309 lines; SHA-256 `f2084c868b65e47c2f2ad941d8838d1c1b6eae4406412c879ab69c5c3382ca05`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "Quboid"
version = "0.1.0"
dependencies = [
 "async-trait",
 "axum",
 "chrono",
 "mysql",
 "rand",
 "regex",
 "reqwest",
 "serde",
 "serde_json",
 "tokio",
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
name = "android_system_properties"
version = "0.1.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ae221649c9976a6f6c56ae1facf410f3ddb33cc661c4b7b61020a912d4237fbc"
dependencies = [
 "libc",
]

[[package]]
name = "async-trait"
version = "0.1.92"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "82f6aeea286b8eb4dd3431a1be1b59d290ace00f5bfd8e2a159bc2a05e2c1667"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.4",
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
name = "axum"
version = "0.8.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "31b698c5f9a010f6573133b09e0de5408834d0c82f8d7475a89fc1867a71cd90"
dependencies = [
 "axum-core",
 "bytes",
 "form_urlencoded",
 "futures-util",
 "http",
 "http-body",
 "http-body-util",
 "hyper",
 "hyper-util",
 "itoa",
 "matchit",
 "memchr",
 "mime",
 "percent-encoding",
 "pin-project-lite",
 "serde_core",
 "serde_json",
 "serde_path_to_error",
 "serde_urlencoded",
 "sync_wrapper",
 "tokio",
 "tower",
 "tower-layer",
 "tower-service",
 "tracing",
]

[[package]]
name = "axum-core"
version = "0.5.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "08c78f31d7b1291f7ee735c1c6780ccde7785daae9a9206026862dab7d8792d1"
dependencies = [
 "bytes",
 "futures-core",
 "http",
 "http-body",
 "http-body-util",
 "mime",
 "pin-project-lite",
 "sync_wrapper",
 "tower-layer",
 "tower-service",
 "tracing",
]

[[package]]
name = "base64"
version = "0.22.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72b3254f16251a8381aa12e40e3c4d2f0199f8c6508fbecb9d91f575e0fbb8c6"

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
name = "btoi"
version = "0.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3b5ab9db53bcda568284df0fd39f6eac24ad6f7ba7ff1168b9e76eba6576b976"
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
name = "cc"
version = "1.4.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ad534f4357a5264cce5019c989cf66a4f0dc4e0d1b1d15f8aacec0ff7360273"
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
name = "chacha20"
version = "0.10.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "65c35e4b699c7e15ccbe7ee35c005e4fc0a278d22238a2857e6ce2dadeda1b06"
dependencies = [
 "cfg-if",
 "cpufeatures 0.3.1",
 "rand_core",
]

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
name = "cpufeatures"
version = "0.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5ca28b0ae3115b884660db4118d803791fd6756b6e88f39c0f3f7859060d7566"
dependencies = [
 "libc",
]

[[package]]
name = "crc32fast"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8498c871161e1742aaa9d52551b2d6ebdd4c3d45a3be423e3728f33b955be550"
dependencies = [
 "cfg-if",
]

[[package]]
name = "crossbeam-queue"
version = "0.3.13"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "803d13fb3b09d88be9f4dbc29062c66b19bf7170867ceb746d2a8689bf6c7a26"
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
 "syn 2.0.119",
]

[[package]]
name = "darling_macro"
version = "0.23.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac3984ec7bd6cfa798e62b4a642426a5be0e68f9401cfc2a01e3fa9ea2fcdb8d"
dependencies = [
 "darling_core",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "derive_utils"
version = "0.15.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "362f47930db19fe7735f527e6595e4900316b893ebf6d48ad3d31be928d57dd6"
dependencies = [
 "proc-macro2",
 "quote",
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
name = "displaydoc"
version = "0.2.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c6232dd377dcc64799954cbd3a9bb882e9cdc1308ccd87b1c098f1fb2eaf82a8"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.4",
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
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "da7c62ceae207dd37ea5b845da6a0696c799f85e97da1ab5b7910be3c1c80223"

[[package]]
name = "find-msvc-tools"
version = "0.1.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d45db016d36b838f563236e9193d0ee6ce38f3f68b6c94e914b4929c96bbb890"

[[package]]
name = "flate2"
version = "1.1.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6e634e2e0ebac1ee034020da1ca582e17ffe4e0f5e985823721e168928136dcb"
dependencies = [
 "crc32fast",
 "libz-sys",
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
name = "futures-channel"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b1f9e3d69d39e4862ffed03ed071a76f9a13ba1d9109d355b0f0aa6b15e393c4"
dependencies = [
 "futures-core",
]

[[package]]
name = "futures-core"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92d699e522242e69e3003b94ecc1f960f3a5e015aa7c5d7486e65ad01dd94f5e"

[[package]]
name = "futures-sink"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1944426bf7d03f1d14f708785e4b33efd750b36d48a157b836b3efc15ede8e1d"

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
 "rand_core",
]

[[package]]
name = "h2"
version = "0.4.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ef8e5e5a340588f4452631496976cf8636d4a7ecf600239fdc27615d2530bc16"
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
name = "heck"
version = "0.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2304e00983f87ffb38b55b444b5e3b60a884b5d30c0fca7d82fe33449bbe55ea"

[[package]]
name = "http"
version = "1.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "918d3568bebf352712bc2ef3d46a8bcf1a75b373be6539de198e9105cbbf9ce0"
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
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "23169fe34a5fbcdd3f3862e78fb9b6fccd5f02a6dc6f732547005d45631ce71c"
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
name = "httpdate"
version = "1.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "df3b46402a9d5adb4c86a0cf463f42e19994e3ee891101b1841f30a545cb49a9"

[[package]]
name = "hyper"
version = "1.11.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "27b501faa50e7a26c3d3560ca625132f4078a17771f4810baf70475ae48cbe43"
dependencies = [
 "atomic-waker",
 "bytes",
 "futures-channel",
 "futures-core",
 "h2",
 "http",
 "http-body",
 "httparse",
 "httpdate",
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
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fa68d21081c4a05d5a901a1c62add574c77048b6a1c67be3b50ce0b60d4ca513"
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
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d56e28588da92eee5c3201a6eff33fabdd49b62269c8938d4ff050ce4d900deb"
dependencies = [
 "displaydoc",
 "litemap",
 "tinystr",
 "writeable",
 "zerovec",
]

[[package]]
name = "icu_normalizer"
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "12f9cf5f235641ed274641dd81c3f28d870e276763d0797aeeab72317b1c646f"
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
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1563da1ed3e0b3bf3d74c9b85917ac9c56464d2f57242270c09c9e752f8021a0"

[[package]]
name = "icu_properties"
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7e7ca276ad3145661a65914e6daf131ca5120cd3dcee8f8f3214b8875184a148"
dependencies = [
 "displaydoc",
 "icu_collections",
 "icu_locale_core",
 "icu_properties_data",
 "icu_provider",
 "zerotrie",
 "zerovec",
]

[[package]]
name = "icu_properties_data"
version = "2.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e590f038c1464a96894fd6d10127e90a8be4509f56ff7ecef851b15cee0b7caa"

[[package]]
name = "icu_provider"
version = "2.3.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d27bbb9d3abbefac45d55f647c9de1d44aafcd1186eb91879afef17c396c3e73"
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
version = "2.14.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "07aa2048142242915a31d35844fb311e0e53fcca590c3a0a40dcf1b841fa09eb"
dependencies = [
 "equivalent",
 "hashbrown",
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
version = "2.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6a756c3fac73139e83f14c2d742155dd2b78d3ee56597b419a0579b7bdd6dd78"

[[package]]
name = "itoa"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f42a60cbdf9a97f5d2305f08a87dc4e09308d1276d28c869c684d7777685682"

[[package]]
name = "js-sys"
version = "0.3.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0e0c1080212aad755ea003d18543e8768dd432c48819efd73a7bf1e39b7a5a3a"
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
version = "0.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "32a66949e030da00e8c7d4434b251670a91556f4144941d37452769c25d58a53"

[[package]]
name = "litemap"
version = "0.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "47d9d19d1d6efa0109d2f65ff4c85cddd50bd572e5a00127ab10987290bcefae"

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
version = "0.16.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7f66e8d5d03f609abc3a39e6f08e4164ebf1447a732906d39eb9b99b7919ef39"

[[package]]
name = "manyhow"
version = "0.11.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b33efb3ca6d3b07393750d4030418d594ab1139cee518f0dc88db70fec873587"
dependencies = [
 "manyhow-macros",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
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
name = "matchit"
version = "0.8.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "47e1ffaa40ddd1f3ed91f717a33c8c0ee23fff369e3aa8772b9605cc1d22f4c3"

[[package]]
name = "memchr"
version = "2.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf8baf1c55e62ffcace7a9f06f4bd9cd3f0c4beb022d3b367256b91b87513d98"

[[package]]
name = "mime"
version = "0.3.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6877bb514081ee2a7ff5ef9de3281f14a4dd4bceac4c09388074a6b5df8a139a"

[[package]]
name = "mio"
version = "1.2.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4b18443e9c262bfe8fa82f51666e2642c53393f7e5c27b3e1aeab922cff5b9d8"
dependencies = [
 "libc",
 "wasi",
 "windows-sys 0.61.2",
]

[[package]]
name = "mysql"
version = "27.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "090068bc0a24762663338da78414148333d1ee246a7293c10a517ddf1548b291"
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
 "socket2",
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
 "syn 2.0.119",
 "termcolor",
 "thiserror",
]

[[package]]
name = "mysql_common"
version = "0.36.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "20e7f6a15265801679ddf1ddb38fd74b4555a677a78378d4561fbe5f0b1d4d72"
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
name = "num-bigint"
version = "0.4.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c89e69e7e0f03bea5ef08013795c25018e101932225a656383bd384495ecc367"
dependencies = [
 "num-integer",
 "num-traits",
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
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f6b464fbc74e149a392436b17d523f769e057cb6877f6a5c4618bc6f11800548"

[[package]]
name = "potential_utf"
version = "0.1.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d83eb9bc6d8e5cf568e7a1101d60ee05e81ed50ea106026f3d18deeb046d7661"
dependencies = [
 "zerovec",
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
name = "r-efi"
version = "6.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8dcc9c7d52a811697d2151c701e0d08956f92b0e24136cf4cf27b57a6a0d9bf"

[[package]]
name = "rand"
version = "0.10.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c7f5fa3a058cd35567ef9bfa5e75732bee0f9e4c55fa90477bef2dfcdbc4be80"
dependencies = [
 "chacha20",
 "getrandom 0.4.3",
 "rand_core",
]

[[package]]
name = "rand_core"
version = "0.10.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "63b8176103e19a2643978565ca18b50549f6101881c443590420e4dc998a3c69"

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
version = "0.23.43"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0283386ce02abc0151e1761d08802dfe86c173b0b494af5cbc086574e453da06"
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
version = "0.103.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f3c3cf1d8b1e7d4927e2d154c3fcb02979afb9939629c62cd9048d4f07b60ac2"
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
 "syn 3.0.4",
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
name = "serde_path_to_error"
version = "0.1.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "10a9ff822e371bb5403e391ecd83e182e0e77ba7f6fe0160b795797109d1b457"
dependencies = [
 "itoa",
 "serde",
 "serde_core",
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
version = "0.10.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a978451301f4db1d02937a4ab3ccce137717b81826e79b7d49ffe3244a13c3b8"
dependencies = [
 "cfg-if",
 "cpufeatures 0.2.17",
 "digest",
]

[[package]]
name = "sha2"
version = "0.10.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a7507d819769d01a365ab707794a4084392c824f54a7a6a7862f8c3d0892b283"
dependencies = [
 "cfg-if",
 "cpufeatures 0.2.17",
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
name = "strsim"
version = "0.11.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7da8b5736845d9f2fcb837ea5d9e2628564b3b043a70948a3f0b778838c5fb4f"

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
version = "3.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6275cddf4610d1775e6d1fe9469b2e77d0f39fd98fb7450901b821e0c53649f"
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
name = "thiserror"
version = "2.0.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ec86235f5fcc2a73650310756d2ac5b138a5780bbbdfae3eeccec992c435ba4f"
dependencies = [
 "thiserror-impl",
]

[[package]]
name = "thiserror-impl"
version = "2.0.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bc04cd3e1236dd4a98afca4569f2deb3f120e5422a4023be2cb683f8486292af"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.4",
]

[[package]]
name = "tinystr"
version = "0.8.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b1e27c91459209c2986af3dcf603a5a74a4368754ce37414f59acc971167f643"
dependencies = [
 "displaydoc",
 "zerovec",
]

[[package]]
name = "tokio"
version = "1.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "202caea871b69668250d242070849eb495be178ed697a3e98aebce5bc81a0bed"
dependencies = [
 "bytes",
 "libc",
 "mio",
 "parking_lot",
 "pin-project-lite",
 "signal-hook-registry",
 "socket2",
 "tokio-macros",
 "windows-sys 0.61.2",
]

[[package]]
name = "tokio-macros"
version = "2.7.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "78773a2a397f451582ce068015985c33193cf6dea8b74d2a639fe457b2f07b0e"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.4",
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
 "tracing",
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
 "log",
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
version = "2.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5283634e518fe9e82c7b20520bb4bc209009fd16c82077c802f8111ecbb0117a"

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
version = "1.26.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b5772d71c9be8a8a6ac2117d949c5b224c1b72241bb611d9a3012edcf8af7812"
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
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1b70935747edd64d89de3efa29d73789b806c15798f8e7dca4d8ac356b50ce70"
dependencies = [
 "cfg-if",
 "once_cell",
 "rustversion",
 "wasm-bindgen-macro",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-futures"
version = "0.4.77"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6b7777d5cc23d0e91404e53ce2d5e8ec7acae3026b16233dba62cd3246457950"
dependencies = [
 "js-sys",
 "wasm-bindgen",
]

[[package]]
name = "wasm-bindgen-macro"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "77775f8f3f7217702089053b94958f8f54061a3f663417df76e19cbdcca29bc1"
dependencies = [
 "quote",
 "wasm-bindgen-macro-support",
]

[[package]]
name = "wasm-bindgen-macro-support"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e11d33f857dc2fb11b8bc75aee111aa9cbeb12cd9f25efd3d4c2a3dd4e235284"
dependencies = [
 "bumpalo",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-shared"
version = "0.2.127"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7ef64dbcc55df09c7e5a46182d181c2cfa3e925f3da937ea764728b4bbb9dcbf"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "web-sys"
version = "0.3.104"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c435338968042f4f59a557f690a253676d47ce13ceb55d70100e7facf6620a30"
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
name = "writeable"
version = "0.6.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3ad82d2a33cdc9674dc7465672f271e096168fcdbe0f799d9e6db8c5892679dc"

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

[[package]]
name = "zerotrie"
version = "0.2.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4ea269c3bd32f0a32c321907a2ae912ba6f4649bb0fc764a15627e99a7095a3f"
dependencies = [
 "displaydoc",
 "yoke",
 "zerofrom",
]

[[package]]
name = "zerovec"
version = "0.11.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bb0464e17806c1d976d5cba29399c7f08e516e279e2ba493f63123b5fca67dd8"
dependencies = [
 "yoke",
 "zerofrom",
 "zerovec-derive",
]

[[package]]
name = "zerovec-derive"
version = "0.11.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "34df6fc39dbd26ddc9c10e6a2984476e13acce22e64e4487636ef494369225da"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.4",
]

[[package]]
name = "zmij"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"
```
