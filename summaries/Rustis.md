# Rustis — Project context archive

> Generated 2026-12-18 from `Projects/Rustis`. Complete included text files are embedded below.

## Project metadata

- Name: `Rustis`
- Greek sin: rho
- Era: III — The Sins of Chaos and Judgment
- Sin: Rho
- Subtitle: A Rust master/slave key-value-store project with Axum endpoints, an in-memory cache, TTL tracking, and virtual-node routing concepts.
- Description: Rustis aims to distribute string key-value records across Rust nodes. The source contains an Axum HTTP master with a hash-ring orchestrator, slave endpoints, a cache backed by a custom doubly linked list, per-key TTL counters, selectable FIFO/LIFO/LRU eviction hooks, and redundancy-transfer code.
- GitHub repository: https://github.com/IhitplayzYT/Rustis
- Technology stack: Rust, Axum, Tokio, Reqwest, Serde JSON, XXH3, Consistent Hashing, In-memory Cache
- Source directory: `Projects/Rustis/`
- Included readable files: 17 (137,826 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
Rustis/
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
  src/main.rs
  src/master/
  src/master/endpoints.rs
  src/master/mod.rs
  src/master/orchestrate.rs
  src/slave/
  src/slave/cache.rs
  src/slave/dll.rs
  src/slave/endpoints.rs
  src/slave/mod.rs
  src/slave/redundancy.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 149,114 bytes across files.
- `target/` — pruned directory; 257,093,831 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# Rustis

A distributed, high-performance key-value store inspired by Redis, built with Rust. Rustis implements a master-slave architecture with consistent hashing for scalable data distribution across multiple nodes.

## Why Rustis?

Rustis provides a scalable, fault-tolerant in-memory key-value store with the following advantages:

- **Distributed Architecture**: Master-slave topology with consistent hashing for even data distribution
- **High Performance**: Built with Rust for memory safety and zero-cost abstractions
- **Flexible Eviction Policies**: Support for FIFO, LIFO, and LRU cache eviction strategies
- **TTL Support**: Time-to-live functionality for automatic key expiration
- **Redundancy & Failover**: Built-in redundancy mechanisms for high availability
- **Virtual Nodes**: Uses virtual nodes for better load balancing in consistent hashing
- **RESTful API**: Simple HTTP/JSON interface for easy integration

## Features

- **Consistent Hashing**: Distributes keys across multiple slave nodes using virtual nodes
- **Multiple Eviction Policies**: FIFO, LIFO, and LRU for cache management
- **TTL (Time-To-Live)**: Automatic expiration of keys after specified duration
- **Master-Slave Architecture**: Central orchestrator routes requests to appropriate slave nodes
- **Redundancy Support**: Configurable redundancy for fault tolerance
- **Health Checks**: Built-in health monitoring endpoints
- **Bulk Operations**: Support for batch insert operations
- **IPv4 & IPv6 Support**: Works with both IP address formats

## Dependencies

```toml
[dependencies]
xxhash-rust = { version = "0.8", features = ["xxh3"] }
rand = "0.9"
axum = "0.8"
tokio = { version = "1", features = ["full"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"
reqwest = { version = "0.12", features = ["json"] }
uuid = { version = "1", features = ["v4", "serde"] }
```

## Building

```bash
# Clone the repository
git clone <repository-url>
cd Rustis

# Build the project
cargo build --release

# Run tests (if available)
cargo test
```

## Usage

### Starting a Master Node

The master node acts as the orchestrator, routing client requests to appropriate slave nodes based on consistent hashing.

```bash
# Start master on default port 8080
cargo run -- --role=master

# Start master on custom port
cargo run -- --role=master --port=9000

# Enable debug mode
cargo run -- --role=master --debug
```

### Starting a Slave Node

Slave nodes store the actual key-value data and serve client requests routed by the master.

```bash
# Start slave with default settings
cargo run -- --role=slave

# Start slave with custom port and cache capacity
cargo run -- --role=slave --port=8081 --cap=1000

# Start slave with eviction policy
cargo run -- --role=slave --cap=1000 --evic_policy=lru

# Start slave with debug mode
cargo run -- --role=slave --debug
```

### Command Line Arguments

| Argument | Short | Description | Default |
|----------|-------|-------------|---------|
| `--role` | `-r` | Node role (master/slave) | slave |
| `--port` | `-p` | Port number | 8080 |
| `--cap` | `-c` | Cache capacity (number of KV pairs) | unlimited |
| `--evic_policy` | `-ep` | Eviction policy (fifo/lifo/lru) | none |
| `--n_vnodes` | `-n` | Number of virtual nodes | 4 |
| `--debug` | `-d` | Enable debug mode | false |
| `--help` | `-h` | Show help message | - |

## API Endpoints

### Master Endpoints

All master endpoints route requests to the appropriate slave node based on consistent hashing.

#### Add Key-Value Pair
```bash
POST /item/{key}/{value}?ttl={optional_seconds}
```

#### Get Value by Key
```bash
GET /item/{key}
```

#### Update Key
```bash
PUT /item/{key}?value={new_value}&ttl={optional_seconds}
```

#### Delete Key
```bash
DELETE /item/{key}
```

#### Check if Key Exists
```bash
GET /key/{key}
```

#### Check if Value Exists
```bash
GET /value/{value}
```

#### Get All Keys
```bash
GET /key
```

#### Get All Values
```bash
GET /value
```

#### Get All Key-Value Pairs
```bash
GET /item
```

#### Bulk Insert
```bash
POST /item
Content-Type: application/json

[
  ["key1", "value1", 60],
  ["key2", "value2", null],
  ["key3", "value3", 120]
]
```

### Slave Endpoints

Slave nodes expose the same endpoints for direct access, plus additional internal endpoints:

#### Health Check
```bash
GET /health
```

#### Master Communication (Internal)
```bash
POST /comm
GET /comm
```

#### Transfer/Failover (Internal)
```bash
POST /transfer
```

## Examples

### Example 1: Basic Key-Value Operations

```bash
# Start master
cargo run -- --role=master --port=8080

# Start slave 1
cargo run -- --role=slave --port=8081 --cap=100 --evic_policy=lru

# Start slave 2
cargo run -- --role=slave --port=8082 --cap=100 --evic_policy=fifo

# Add a key-value pair (via master)
curl -X POST http://localhost:8080/item/name/John

# Get a value (via master)
curl http://localhost:8080/item/name

# Update a value
curl -X PUT http://localhost:8080/item/name?value=Jane

# Delete a key
curl -X DELETE http://localhost:8080/item/name

# Check if key exists
curl http://localhost:8080/key/name
```

### Example 2: Using TTL

```bash
# Add key with 60 second TTL
curl -X POST "http://localhost:8080/item/session/abc123?ttl=60"

# Key will automatically expire after 60 seconds
```

### Example 3: Bulk Operations

```bash
# Insert multiple key-value pairs at once
curl -X POST http://localhost:8080/item \
  -H "Content-Type: application/json" \
  -d '[
    ["user1", "Alice", null],
    ["user2", "Bob", 300],
    ["user3", "Charlie", 600]
  ]'
```

### Example 4: Direct Slave Access

```bash
# Access slave directly (bypasses master)
curl http://localhost:8081/item/name

# Check slave health
curl http://localhost:8081/health
```

## Architecture

### Master Node (Orchestrator)
- Maintains a consistent hash ring with virtual nodes
- Routes client requests to appropriate slave nodes
- Manages node topology and failover
- Coordinates between slave nodes

### Slave Node (Cache)
- Stores key-value pairs in memory
- Implements eviction policies (FIFO, LIFO, LRU)
- Handles TTL expiration
- Provides redundancy and failover support
- Communicates with master for topology updates

### Consistent Hashing
- Uses virtual nodes for better load distribution
- Minimizes data movement when nodes are added/removed
- Hash ring ensures even distribution across slaves

## Eviction Policies

- **FIFO (First In, First Out)**: Evicts the oldest inserted key
- **LIFO (Last In, First Out)**: Evicts the most recently inserted key
- **LRU (Least Recently Used)**: Evicts the least recently accessed key

## License

This project is licensed under GPL-3.0-only. See the LICENSE file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Future Enhancements

- [ ] Persistence to disk
- [ ] Authentication and authorization
- [ ] TLS/SSL support
- [ ] Cluster management UI
- [ ] Metrics and monitoring
- [ ] Transaction support
- [ ] Pub/Sub messaging

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 42,470 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.rs`
- 1: `pub mod Helper{`
- 6: `pub const DBG_STR: &str = "";`
- 7: `pub const OK:i32 = 0;`
- 8: `pub const ERR:i32 = -1;`
- 9: `pub const N_VNODES:usize = 4;`
- 10: `pub const PORT:usize = 8080;`
- 11: `pub static LOW: LazyLock<RwLock<usize>> = LazyLock::new(|| RwLock::new(10));`
- 12: `pub static HIGH: LazyLock<RwLock<usize>> = LazyLock::new(|| RwLock::new(200));`
- 16: `pub enum Role{`
- 21: `impl From<String> for Role{`
- 22: `fn from(value: String) -> Self {`
- 34: `pub struct CLI{`
- 46: `pub fn Help(){`
- 52: `impl CLI{`
- 53: `pub fn new() -> Self{`
- 57: `pub fn Parse_Args(&mut self){`

### `src/main.rs`
- 9: `mod helper;`
- 10: `mod slave;`
- 11: `mod master;`
- 15: `async fn main() -> Result<(),Box<dyn Error>>{`

### `src/master/endpoints.rs`
- 1: `pub mod endpoints{`
- 8: `pub async fn handle_node_data(State(orch):State<Orchestrator>,Json(topo):Json<Topo>){`
- 15: `pub async fn handle_node_change(State(orch):State<Orchestrator>,Json(handover):Json<Handover>){`
- 44: `pub async fn handle_get(State(orch): State<Orchestrator>,Path(key):Path<String>) -> Result<Json<String>,StatusCode>{`
- 48: `pub async fn handle_add(State(orch): State<Orchestrator>,Path((key,value)):Path<(String,String)>,Query(ttl):Query<Option<usize>>) -> Result<Json<bool>,StatusCode>{`
- 51: `pub async fn handle_add_kvs(State(orch): State<Orchestrator>,Json(kvs):Json<Vec<(String,String,Option<usize>)>>) -> Result<Json<bool>,StatusCode>{`
- 55: `pub async fn handle_delete(State(orch): State<Orchestrator>,Path(key):Path<String>) -> Result<Json<bool>,StatusCode>{`
- 59: `pub async fn handle_update(State(orch): State<Orchestrator>,Path(key): Path<String>,Query(update_query): Query<UpdateQuery>) -> Result<Json<bool>, StatusCode>{`
- 63: `pub async fn handle_contains_value(State(orch): State<Orchestrator>,Path(value): Path<String>) -> Result<Json<bool>,StatusCode>{`
- 67: `pub async fn handle_contains_key(State(orch): State<Orchestrator>,Path(key): Path<String>) -> Result<Json<bool>,StatusCode>{`
- 71: `pub async fn handle_get_keys(State(orch): State<Orchestrator>) -> Result<Json<Vec<String>>,StatusCode>{`
- 75: `pub async fn handle_get_values(State(orch): State<Orchestrator>) -> Result<Json<Vec<String>>,StatusCode>{`
- 79: `pub async fn handle_get_items(State(orch): State<Orchestrator>) -> Result<Json<Vec<(String,String)>>,StatusCode>{`

### `src/master/mod.rs`
- 1: `pub mod orchestrate;`
- 2: `pub mod endpoints;`

### `src/master/orchestrate.rs`
- 1: `pub mod orchestrate{`
- 10: `pub static NUMBERING: LazyLock<RwLock<usize>> = LazyLock::new(|| RwLock::new(0));`
- 13: `pub struct Orchestrator{`
- 21: `pub fn get_local_ip() -> std::io::Result<std::net::IpAddr> {`
- 29: `impl Orchestrator{`
- 31: `pub fn new(port: Option<u16>) -> Self{`
- 35: `pub fn get_new_name(&self) -> String{`
- 41: `pub fn load_peers(&mut self,fpth: &str) -> Result<(),Box<dyn Error>>{`
- 55: `pub fn build_url(ip: &str,port: u16) -> String{`
- 60: `pub fn handle_topo(&mut self,topo: Topo){`
- 67: `pub async fn init_peers(&mut self) -> Result<(),Box<dyn Error>>{`
- 101: `pub fn get_vnode(&self,k: &str) -> (String,u16){`
- 111: `pub async fn add(&self,k:String,v: String,ttl: Option<usize>) -> bool{`
- 125: `pub async fn add_kvs(&self,kvs: Vec<(String,String,Option<usize>)>) -> bool{`
- 134: `pub async fn update(&self,k:String,v: Option<String>,ttl: Option<usize>) -> bool{`
- 151: `pub async fn contains_key(&self,k:&str) -> bool{`
- 160: `pub async fn contains_value(&self,v:&str) -> bool{`
- 177: `pub async fn get_keys(&self) -> Vec<String>{`
- 192: `pub async fn get_values(&self) -> Vec<String>{`
- 207: `pub async fn get_items(&self) -> Vec<(String,String)>{`
- 223: `pub async fn get(&self,k: &str) -> String{`
- 234: `pub async fn delete(&self,k:&str) -> bool{`

### `src/slave/cache.rs`
- 1: `pub mod cache{`
- 10: `pub struct Cache{`
- 15: `pub enum s_TTL{`
- 21: `impl Cache{`
- 23: `pub fn new(cap:Option<usize>,evic:Option<fn(&mut DLL<String>) -> Option<String>>) -> Self{`
- 27: `pub fn contains_key(&self,k: String) -> bool{`
- 33: `pub fn contains_value(&self,v: String) -> Option<String>{`
- 50: `pub fn get_keys(&self) -> Vec<String>{`
- 56: `pub fn get_values(&self) -> Vec<String>{`
- 62: `pub fn get_items(&self) -> Vec<(String,String)>{`
- 68: `pub fn add(&mut self,k: String,v:String,ttl: Option<usize>){`
- 78: `pub fn add_all(&mut self,data:Vec<(String,String,Option<usize>)>){`
- 90: `pub fn get(&self,k: String) -> Option<String> {`
- 100: `pub fn get_ttl(&self,k: String) -> Option<usize>{`
- 108: `pub fn decr_ttl(&mut self,k: String) -> Option<s_TTL>{`
- 126: `pub fn delete(&mut self,k: String){`
- 139: `pub fn update(&mut self,k: String,v:Option<String>,ttl:Option<usize>) -> bool{`

### `src/slave/dll.rs`
- 1: `pub mod dll{`
- 7: `pub type Link<T> = Option<Arc<Mutex<Node<T>>>>;`
- 10: `pub struct Node<T:Clone>{`
- 17: `impl <T:Clone> Node<T>{`
- 18: `pub fn new(key:T,value: T) -> Arc<Mutex<Node<T>>>{`
- 22: `pub fn get_value(&self) -> T{`
- 26: `pub fn get_key(&self) -> T{`
- 30: `pub fn set_value(&mut self,val:T){`
- 34: `pub fn set_key(&mut self,val:T){`
- 38: `pub fn remove_self(node: &Arc<Mutex<Self>>) -> bool{`
- 62: `pub struct DLL<T:Clone>{`
- 72: `impl <T:Clone> DLL<T>{`
- 73: `pub fn new(cap:Option<usize>,evic:Option<fn(&mut DLL<T>) -> Option<T>>) -> Self{`
- 83: `pub fn is_full(&self) -> bool{`
- 87: `pub fn push_back(&mut self,key:T,value: T) -> Option<T>{`
- 108: `pub fn pop_front(&mut self) -> Option<T>{`
- 129: `pub fn pop_back(&mut self) -> Option<T>{`
- 149: `pub fn push_front(&mut self,key:T,value:T) -> Option<T>{`
- 171: `pub fn iter(&self) -> Iter<T> {`
- 179: `pub struct Iter<T:Clone> {`
- 183: `impl<T: Clone> Iterator for Iter<T> {`
- 184: `type Item = (T,T);`
- 186: `fn next(&mut self) -> Option<Self::Item> {`
- 196: `pub type EvictionPolicy<T> = fn(&mut DLL<T>) -> Option<T>;`
- 198: `pub fn fifo<T: Clone>(dll: &mut DLL<T>) -> Option<T> {`
- 202: `pub fn lifo<T: Clone>(dll: &mut DLL<T>) -> Option<T> {`
- 206: `pub fn lru<T: Clone>(dll: &mut DLL<T>) -> Option<T> {`
- 211: `pub struct EvictionRegistry<T: Clone> {`
- 215: `impl<T: Clone> EvictionRegistry<T> {`
- 216: `pub fn new() -> Self {`
- 220: `pub fn register(&mut self,name: impl Into<String>,policy: EvictionPolicy<T>) {`
- 224: `pub fn get(&self,name: &str) -> Option<EvictionPolicy<T>> {`
- 228: `pub fn remove(&mut self,name: &str) -> Option<EvictionPolicy<T>> {`
- 232: `pub fn contains(&self, name: &str) -> bool {`
- 236: `pub fn len(&self) -> usize {`

### `src/slave/endpoints.rs`
- 1: `pub mod endpoints{`
- 11: `pub const CONTAINS_K: &str = "/key/{key}";`
- 12: `pub const CONTAINS_V: &str = "/value/{value}";`
- 13: `pub const GET_KEYS: &str = "/key";`
- 14: `pub const GET_VALUES: &str = "/value";`
- 15: `pub const GET_KV: &str = "/item";`
- 16: `pub const ADD: &str = "/item/{key}/{value}"; // TTL can be a query param`
- 17: `pub const GET: &str = "/item/{key}";`
- 18: `pub const DELETE: &str = "/item/{key}";`
- 19: `pub const UPDATE: &str = "/item/{key}"; // value and TTL can be a query param(either atleats one has to be query param)`
- 20: `pub const HEALTH: &str = "/health";`
- 21: `pub const INSERT_KVS: &str = "/item"; // Json body containing key value`
- 22: `pub const TRANSFER: &str = "/transfer"; // Used internally between redundancy and nodes for transferring control`
- 26: `pub const COMM_MASTER: &str = "/comm"; // Json body to communicate between the Cache_Node and orchestrator`
- 30: `pub struct UpdateQuery {`
- 36: `pub struct CommMasterRequest {`
- 44: `pub struct Handover{`
- 49: `pub async fn handle_handover(State(state): State<Rustis_Node>,Json(handover): Json<Handover>) -> Result<StatusCode,StatusCode>{`
- 73: `pub async fn contains_key_handler(State(state): State<Rustis_Node>,Path(key):Path<String>) -> Result<Json<bool>, StatusCode>{`
- 78: `pub async fn contains_value_handler(State(state): State<Rustis_Node>,Path(value):Path<String>) -> Result<Json<Option<String>>, StatusCode>{`
- 83: `pub async fn get_keys_handler(State(state): State<Rustis_Node>) -> Result<Json<Vec<String>>, StatusCode>{`
- 88: `pub async fn get_values_handler(State(state): State<Rustis_Node>) -> Result<Json<Vec<String>>, StatusCode>{`
- 93: `pub async fn get_kv_handler(State(state): State<Rustis_Node>) -> Result<Json<Vec<(String,String)>>, StatusCode>{`
- 98: `pub async fn add_handler(State(state): State<Rustis_Node>,Path((key, value)): Path<(String, String)>,Query(ttl_query): Query<Option<usize>>) -> Result<Json<bool>, StatusCode>{`
- 104: `pub async fn get_handler(State(state): State<Rustis_Node>,Path(key):Path<String>) -> Result<Json<Option<String>>, StatusCode>{`
- 109: `pub async fn delete_handler(State(state): State<Rustis_Node>,Path(key):Path<String>) -> Result<Json<bool>, StatusCode>{`
- 115: `pub async fn update_handler(State(state): State<Rustis_Node>,Path(key): Path<String>,Query(update_query): Query<UpdateQuery>) -> Result<Json<bool>, StatusCode>{`
- 121: `pub async fn health_handler() -> Result<Json<String>, StatusCode>{`
- 125: `pub async fn insert_kvs_handler(State(state): State<Rustis_Node>,Json(kvs): Json<Vec<(String, String, Option<usize>)>>) -> Result<Json<bool>, StatusCode>{`
- 131: `pub async fn comm_master_post_handler(State(state): State<Rustis_Node>,Json(req): Json<CommMasterRequest>) -> Result<Json<bool>, StatusCode>{`
- 140: `pub struct Topo{`
- 145: `pub async fn comm_master_get_handler(State(state): State<Rustis_Node>) -> Result<Json<Topo>, StatusCode>{`

### `src/slave/mod.rs`
- 1: `pub mod cache;`
- 2: `pub mod endpoints;`
- 3: `pub mod redundancy;`
- 4: `pub mod dll;`

### `src/slave/redundancy.rs`
- 1: `pub mod redundancy{`
- 10: `pub enum Priority{`
- 17: `fn hash(input: &str) -> usize {`
- 22: `fn random_salt(mn:usize,mx:usize) -> String {`
- 28: `impl Ord for Priority{`
- 29: `fn cmp(&self, other: &Self) -> std::cmp::Ordering {`
- 39: `fn min(self, other: Self) -> Self`
- 58: `fn max(self, other: Self) -> Self where Self: Sized`
- 76: `impl PartialOrd for Priority{`
- 77: `fn partial_cmp(&self, other: &Self) -> Option<std::cmp::Ordering> {`
- 83: `impl Ord for Routes{`
- 84: `fn cmp(&self, other: &Self) -> std::cmp::Ordering {`
- 89: `impl PartialOrd for Routes{`
- 90: `fn partial_cmp(&self, other: &Self) -> Option<std::cmp::Ordering> {`
- 97: `pub struct Routes{`
- 103: `impl Routes{`
- 104: `pub fn new(ip:String,port:u16,prio:Option<Priority>) -> Self{`
- 108: `pub fn get_url(&self) -> String{`
- 116: `pub struct Cache_Net{`
- 130: `impl Cache_Net{`
- 131: `pub fn new(cap:Option<usize>,evic: Option<fn (&mut DLL<String>) -> Option<String>>,port: Option<u16>) -> Self{`
- 135: `pub fn save_orchestrator(&mut self,ip: String,port:u16){`
- 139: `pub fn add_vnodes(&mut self,n:usize){`
- 171: `pub fn add_redundancies(&mut self,routes: Vec<(String,u16,Option<Priority>)>) {`
- 175: `fn get_next_highest_priority(&mut self) -> Option<Routes> {`
- 185: `pub fn get_topo(&self) -> Topo{`
- 189: `pub async fn send_data(&mut self) -> Result<(), Box<dyn std::error::Error>> {`
- 223: `pub async fn resync(&mut self) -> Result<(), Box<dyn std::error::Error>> {`
- 250: `async fn inform_master(&mut self) -> Result<(), Box<dyn std::error::Error>> {`
- 275: `pub async fn down(&mut self) {`
- 282: `pub async fn up(&mut self) {`
- 293: `pub struct Rustis_Node{`
- 298: `impl Rustis_Node{`
- 299: `pub fn new(cap:Option<usize>,evic: Option<fn (&mut DLL<String>) -> Option<String>>,port:Option<u16>) -> Self{`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 442 bytes; 17 lines; SHA-256 `1b307e76449b26ac45f007d11e311cc119d74eaaa1f792846cd43df07005409a`.

```toml
[package]
name = "Rustis"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
xxhash-rust = { version = "0.8", features = ["xxh3"] }
rand = "0.9"
axum = "0.8"
tokio = { version = "1", features = ["full"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"
reqwest = { version = "0.12", features = ["json"] }
uuid = { version = "1", features = ["v4", "serde"] }
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,024 bytes; 674 lines; SHA-256 `f0b8f5c4fe133cefb8f51fddc0614e39ceed67b520ff9f02a47bc1ce147daaf1`.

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

Rustis :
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

    Rustis Copyright (C) 2026 Ihit R Acharya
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

- 6,997 bytes; 290 lines; SHA-256 `40996367550f9193be2a66f2c43a0f752ee0abad91951e0ee8cb280370d81f6e`.

````md
# Rustis

A distributed, high-performance key-value store inspired by Redis, built with Rust. Rustis implements a master-slave architecture with consistent hashing for scalable data distribution across multiple nodes.

## Why Rustis?

Rustis provides a scalable, fault-tolerant in-memory key-value store with the following advantages:

- **Distributed Architecture**: Master-slave topology with consistent hashing for even data distribution
- **High Performance**: Built with Rust for memory safety and zero-cost abstractions
- **Flexible Eviction Policies**: Support for FIFO, LIFO, and LRU cache eviction strategies
- **TTL Support**: Time-to-live functionality for automatic key expiration
- **Redundancy & Failover**: Built-in redundancy mechanisms for high availability
- **Virtual Nodes**: Uses virtual nodes for better load balancing in consistent hashing
- **RESTful API**: Simple HTTP/JSON interface for easy integration

## Features

- **Consistent Hashing**: Distributes keys across multiple slave nodes using virtual nodes
- **Multiple Eviction Policies**: FIFO, LIFO, and LRU for cache management
- **TTL (Time-To-Live)**: Automatic expiration of keys after specified duration
- **Master-Slave Architecture**: Central orchestrator routes requests to appropriate slave nodes
- **Redundancy Support**: Configurable redundancy for fault tolerance
- **Health Checks**: Built-in health monitoring endpoints
- **Bulk Operations**: Support for batch insert operations
- **IPv4 & IPv6 Support**: Works with both IP address formats

## Dependencies

```toml
[dependencies]
xxhash-rust = { version = "0.8", features = ["xxh3"] }
rand = "0.9"
axum = "0.8"
tokio = { version = "1", features = ["full"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"
reqwest = { version = "0.12", features = ["json"] }
uuid = { version = "1", features = ["v4", "serde"] }
```

## Building

```bash
# Clone the repository
git clone <repository-url>
cd Rustis

# Build the project
cargo build --release

# Run tests (if available)
cargo test
```

## Usage

### Starting a Master Node

The master node acts as the orchestrator, routing client requests to appropriate slave nodes based on consistent hashing.

```bash
# Start master on default port 8080
cargo run -- --role=master

# Start master on custom port
cargo run -- --role=master --port=9000

# Enable debug mode
cargo run -- --role=master --debug
```

### Starting a Slave Node

Slave nodes store the actual key-value data and serve client requests routed by the master.

```bash
# Start slave with default settings
cargo run -- --role=slave

# Start slave with custom port and cache capacity
cargo run -- --role=slave --port=8081 --cap=1000

# Start slave with eviction policy
cargo run -- --role=slave --cap=1000 --evic_policy=lru

# Start slave with debug mode
cargo run -- --role=slave --debug
```

### Command Line Arguments

| Argument | Short | Description | Default |
|----------|-------|-------------|---------|
| `--role` | `-r` | Node role (master/slave) | slave |
| `--port` | `-p` | Port number | 8080 |
| `--cap` | `-c` | Cache capacity (number of KV pairs) | unlimited |
| `--evic_policy` | `-ep` | Eviction policy (fifo/lifo/lru) | none |
| `--n_vnodes` | `-n` | Number of virtual nodes | 4 |
| `--debug` | `-d` | Enable debug mode | false |
| `--help` | `-h` | Show help message | - |

## API Endpoints

### Master Endpoints

All master endpoints route requests to the appropriate slave node based on consistent hashing.

#### Add Key-Value Pair
```bash
POST /item/{key}/{value}?ttl={optional_seconds}
```

#### Get Value by Key
```bash
GET /item/{key}
```

#### Update Key
```bash
PUT /item/{key}?value={new_value}&ttl={optional_seconds}
```

#### Delete Key
```bash
DELETE /item/{key}
```

#### Check if Key Exists
```bash
GET /key/{key}
```

#### Check if Value Exists
```bash
GET /value/{value}
```

#### Get All Keys
```bash
GET /key
```

#### Get All Values
```bash
GET /value
```

#### Get All Key-Value Pairs
```bash
GET /item
```

#### Bulk Insert
```bash
POST /item
Content-Type: application/json

[
  ["key1", "value1", 60],
  ["key2", "value2", null],
  ["key3", "value3", 120]
]
```

### Slave Endpoints

Slave nodes expose the same endpoints for direct access, plus additional internal endpoints:

#### Health Check
```bash
GET /health
```

#### Master Communication (Internal)
```bash
POST /comm
GET /comm
```

#### Transfer/Failover (Internal)
```bash
POST /transfer
```

## Examples

### Example 1: Basic Key-Value Operations

```bash
# Start master
cargo run -- --role=master --port=8080

# Start slave 1
cargo run -- --role=slave --port=8081 --cap=100 --evic_policy=lru

# Start slave 2
cargo run -- --role=slave --port=8082 --cap=100 --evic_policy=fifo

# Add a key-value pair (via master)
curl -X POST http://localhost:8080/item/name/John

# Get a value (via master)
curl http://localhost:8080/item/name

# Update a value
curl -X PUT http://localhost:8080/item/name?value=Jane

# Delete a key
curl -X DELETE http://localhost:8080/item/name

# Check if key exists
curl http://localhost:8080/key/name
```

### Example 2: Using TTL

```bash
# Add key with 60 second TTL
curl -X POST "http://localhost:8080/item/session/abc123?ttl=60"

# Key will automatically expire after 60 seconds
```

### Example 3: Bulk Operations

```bash
# Insert multiple key-value pairs at once
curl -X POST http://localhost:8080/item \
  -H "Content-Type: application/json" \
  -d '[
    ["user1", "Alice", null],
    ["user2", "Bob", 300],
    ["user3", "Charlie", 600]
  ]'
```

### Example 4: Direct Slave Access

```bash
# Access slave directly (bypasses master)
curl http://localhost:8081/item/name

# Check slave health
curl http://localhost:8081/health
```

## Architecture

### Master Node (Orchestrator)
- Maintains a consistent hash ring with virtual nodes
- Routes client requests to appropriate slave nodes
- Manages node topology and failover
- Coordinates between slave nodes

### Slave Node (Cache)
- Stores key-value pairs in memory
- Implements eviction policies (FIFO, LIFO, LRU)
- Handles TTL expiration
- Provides redundancy and failover support
- Communicates with master for topology updates

### Consistent Hashing
- Uses virtual nodes for better load distribution
- Minimizes data movement when nodes are added/removed
- Hash ring ensures even distribution across slaves

## Eviction Policies

- **FIFO (First In, First Out)**: Evicts the oldest inserted key
- **LIFO (Last In, First Out)**: Evicts the most recently inserted key
- **LRU (Least Recently Used)**: Evicts the least recently accessed key

## License

This project is licensed under GPL-3.0-only. See the LICENSE file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Future Enhancements

- [ ] Persistence to disk
- [ ] Authentication and authorization
- [ ] TLS/SSL support
- [ ] Cluster management UI
- [ ] Metrics and monitoring
- [ ] Transaction support
- [ ] Pub/Sub messaging
````

### `src/helper.rs`

- 4,140 bytes; 97 lines; SHA-256 `cc244551247c26eabe2821b0c7f0e17f32bc2ac6c0de6d6e7e7d51f14f8196a5`.

```rust
pub mod Helper{
    use std::{process::exit, sync::{LazyLock, RwLock}};



    pub const DBG_STR: &str = "";
    pub const OK:i32 = 0;
    pub const ERR:i32 = -1;
    pub const N_VNODES:usize = 4;
    pub const PORT:usize = 8080;
    pub static LOW: LazyLock<RwLock<usize>> = LazyLock::new(|| RwLock::new(10));
    pub static HIGH: LazyLock<RwLock<usize>> = LazyLock::new(|| RwLock::new(200));


    #[derive(Debug,Clone)]
    pub enum Role{
        Slaves, // This indicates redis node servers that are internally commanded by Master Server
        Master  // This indicates the ring routing server which we as users send the get/set/delete/update reqs to
    }

    impl From<String> for Role{
        fn from(value: String) -> Self {
            match value.to_lowercase().trim(){
                "master" | "main" | "orchestrator" => Role::Master,
                _ => Role::Slaves
            }
        }

    }



    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool,
        pub role: Role,
        pub cache_cap: Option<usize>,
        pub n_vnode: usize,
        pub replica: Vec<String>,
        pub nodes: Vec<String>,
        pub evic_policy: Option<String>,
        pub port: u16
    }


    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false,role: Role::Slaves,n_vnode:N_VNODES,replica:vec![],nodes:vec![],port:8080,evic_policy:None,cache_cap:None}
        }

        pub fn Parse_Args(&mut self){
            let args: Vec<String> = std::env::args().skip(1).collect();
           for i in &args{
                if i == "-d" || i == "--debug" || i == " --DEBUG" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == " --HELP" || i == "-H"{
                   Help();
                } else if i.starts_with("--role=") || i.starts_with("-r="){
                    self.role = Role::from(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--n_vnodes=") || i.starts_with("-n="){
                    self.n_vnode = i[i.find("=").unwrap()+1..].parse().expect("No of Vnodes should be an unsigned int");
                } else if i.starts_with("--port=") || i.starts_with("-p="){
                    self.port = i[i.find("=").unwrap()+1..].parse().expect("Port is a 16 bit unsigned integer");
                } else if i.starts_with("--cap=") || i.starts_with("-c="){
                    self.cache_cap = Some(i[i.find("=").unwrap()+1..].parse().expect("Cache capacity is the number of kv pairs it can hold being a whole number"));
                } else if i.starts_with("--max=") || i.starts_with("-mx="){
                    *HIGH.try_write().unwrap() = i[i.find("=").unwrap()+1..].parse().expect("Port is a 16 bit unsigned integer");
                } else if i.starts_with("--min=") || i.starts_with("-mn="){
                    *LOW.try_write().unwrap() = i[i.find("=").unwrap()+1..].parse().expect("Port is a 16 bit unsigned integer");
                } else if (i.starts_with("--replica[") && i.ends_with("]")) || (i.starts_with("--replicas[") && i.ends_with("]")) || (i.starts_with("-rep[") && i.ends_with("]")){
                   self.replica.append(&mut i[i.find("[").unwrap()+1..i.find("]").unwrap()].split(",").map(|x| x.to_string()).collect::<Vec<String>>());
                } else if (i.starts_with("--node[") && i.ends_with("]")) || (i.starts_with("--nodes[") && i.ends_with("]")){
                   self.nodes.append(&mut i[i.find("[").unwrap()+1..i.find("]").unwrap()].split(",").map(|x| x.to_string()).collect::<Vec<String>>());
                } else if i.starts_with("-ep=") || i.starts_with("--evic_policy="){
                    self.evic_policy = Some(i[i.find("=").unwrap()+1..].to_string());
                } else{
                    Help();
                }
           } 

           if LOW.try_read().unwrap().ge(&*HIGH.try_read().unwrap()){
            panic!("High has to be always greater then LOW, this is used to generate Collision free Hashes for Vnodes");
           }

        }



    }

}
```

### `src/main.rs`

- 4,588 bytes; 114 lines; SHA-256 `8cdbc124d6d94caacbed52501706e823976deba761dd970804450bf8354ce23e`.

```rust

use std::error::Error;

use axum::{Router, routing::{get, post, delete, put}};
use std::sync::Arc;

use crate::{helper::Helper::{CLI, Role}, slave::{dll::dll::{EvictionRegistry, fifo, lifo, lru}, endpoints::endpoints::*, redundancy::redundancy::Rustis_Node}, master::{orchestrate::orchestrate::Orchestrator, endpoints::endpoints::*}};

mod helper;
mod slave;
mod master;


#[tokio::main]
async fn main() -> Result<(),Box<dyn Error>>{
    let mut clargs = CLI::new();
    clargs.Parse_Args();


    if clargs.dbg{
        println!("{clargs:?}");
    }
    let mut registry = EvictionRegistry::<String>::new();
    registry.register("fifo", fifo::<String>);
    registry.register("lifo", lifo::<String>);
    registry.register("lru", lru::<String>);

    match clargs.role{
        Role::Master => {
            let mut orchestrator = Orchestrator::new(Some(clargs.port));

            if let Err(e) = orchestrator.init_peers().await {
                eprintln!("Error initializing peers: {}", e);
            }

            let app = Router::new()
                .route(COMM_MASTER, post(handle_node_data))
                .route(TRANSFER, post(handle_node_change))
                .route(GET, get(handle_get))
                .route(ADD, post(handle_add))
                .route(INSERT_KVS, post(handle_add_kvs))
                .route(DELETE, delete(handle_delete))
                .route(UPDATE, put(handle_update))
                .route(CONTAINS_V, get(handle_contains_value))
                .route(CONTAINS_K, get(handle_contains_key))
                .route(GET_KEYS, get(handle_get_keys))
                .route(GET_VALUES, get(handle_get_values))
                .route(GET_KV, get(handle_get_items))
                .with_state(orchestrator);

            let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", clargs.port)).await?;
            println!("Master server listening on port {}", clargs.port);
            axum::serve(listener, app).await?;
        },        
        Role::Slaves => {
            let mut policy = None;
            if let Some(x) =  clargs.evic_policy{
                policy = Some(registry.get(&x).expect("Unknown eviction policy"));
            }

            let rustis_node = Rustis_Node::new(clargs.cache_cap, policy,Some(clargs.port));
            let rustis_node_clone = rustis_node.cache.clone();

            let app = Router::new()
                .route(CONTAINS_K, get(contains_key_handler))
                .route(CONTAINS_V, get(contains_value_handler))
                .route(GET_KEYS, get(get_keys_handler))
                .route(GET_VALUES, get(get_values_handler))
                .route(GET_KV, get(get_kv_handler))
                .route(ADD, post(add_handler))
                .route(GET, get(get_handler))
                .route(DELETE, delete(delete_handler))
                .route(UPDATE, put(update_handler))
                .route(HEALTH, get(health_handler))
                .route(INSERT_KVS, post(insert_kvs_handler))
                .route(TRANSFER, post(handle_handover))
                .route(COMM_MASTER, post(comm_master_post_handler).get(comm_master_get_handler))
                .with_state(rustis_node);

            let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", clargs.port)).await?;
            println!("Slave server listening on port {}", clargs.port);

            // Spawn TTL decrement task
            let ttl_task = async move {
                let mut interval = tokio::time::interval(tokio::time::Duration::from_secs(1));
                loop {
                    interval.tick().await;
                    let mut cache_net = rustis_node_clone.write().await;
                    let keys_to_remove: Vec<String> = cache_net.cache.get_keys();
                    for key in keys_to_remove {
                        if let Some(status) = cache_net.cache.decr_ttl(key.clone()) {
                            use crate::slave::cache::cache::s_TTL;
                            if matches!(status, s_TTL::Dead) {
                                println!("[TTL] Key {} expired, removing", key);
                                cache_net.cache.delete(key);
                            }
                        }
                    }
                }
            };

            // Run both the server and TTL task
            tokio::select! {
                _ = axum::serve(listener, app) => {},
                _ = ttl_task => {},
                _ = tokio::signal::ctrl_c() => {println!("Received shutdown signal");}
            }
        }
    }



    Ok(())
}
```

### `src/master/endpoints.rs`

- 4,047 bytes; 90 lines; SHA-256 `135240be56d0a9db379b3afc69e3ab2ba778a65b75127e72884a1dafbd34aceb`.

```rust
pub mod endpoints{
    use axum::{Json, extract::{Path, Query, State}};
use reqwest::StatusCode;

use crate::{ master::orchestrate::orchestrate::Orchestrator, slave::endpoints::endpoints::{Handover, Topo, UpdateQuery}};


        pub async fn handle_node_data(State(orch):State<Orchestrator>,Json(topo):Json<Topo>){
            let n_m = topo.name;
            let mut vnode_map = orch.vnode_map.lock().await;
            topo.vnodes.iter().for_each(|x| {vnode_map.insert(*x, n_m.clone());});
        }

        // Handles Routing name_node to the following node will use /transfer endpoint only
        pub async fn handle_node_change(State(orch):State<Orchestrator>,Json(handover):Json<Handover>){
            let n_m = &handover.name;
            let vnode_map = orch.vnode_map.lock().await;
            let ids = vnode_map.iter().filter_map(|(k,v)| if v == n_m{Some(*k)}else{None}).collect::<Vec<usize>>();
            drop(vnode_map);
            
            let mut ring = orch.ring.lock().await;
            ids.iter().for_each(|x| {ring.remove(x);});
            drop(ring);
            
            let mut vnode_map = orch.vnode_map.lock().await;
            ids.iter().for_each(|x| {vnode_map.remove(x);});
            // All vnodes removed by here

            // Added the name map and ring
            let mut peers = orch.peers.lock().await;
            peers.insert(handover.name.clone(),(handover.route.ip.clone(),handover.route.port));
            drop(peers);
            
            // Update the vnodes and 
            let conn = reqwest::Client::new();
            let ret = conn.get(Orchestrator::build_url(&handover.route.ip, handover.route.port)).send().await.unwrap();
            let topo = ret.json::<Topo>().await.unwrap();
            let mut vnode_map = orch.vnode_map.lock().await;
            topo.vnodes.iter().for_each(|x| {vnode_map.insert(*x, topo.name.clone());});
            let mut ring = orch.ring.lock().await;
            topo.vnodes.iter().for_each(|x| {ring.insert(*x);});
        }

        pub async fn handle_get(State(orch): State<Orchestrator>,Path(key):Path<String>) -> Result<Json<String>,StatusCode>{
            Ok(Json(orch.get(&key).await))
        }

        pub async fn handle_add(State(orch): State<Orchestrator>,Path((key,value)):Path<(String,String)>,Query(ttl):Query<Option<usize>>) -> Result<Json<bool>,StatusCode>{
            Ok(Json(orch.add(key, value, ttl).await))
        }
        pub async fn handle_add_kvs(State(orch): State<Orchestrator>,Json(kvs):Json<Vec<(String,String,Option<usize>)>>) -> Result<Json<bool>,StatusCode>{
            Ok(Json(orch.add_kvs(kvs).await))
        }

        pub async fn handle_delete(State(orch): State<Orchestrator>,Path(key):Path<String>) -> Result<Json<bool>,StatusCode>{
            Ok(Json(orch.delete(&key).await))
        }

        pub async fn handle_update(State(orch): State<Orchestrator>,Path(key): Path<String>,Query(update_query): Query<UpdateQuery>) -> Result<Json<bool>, StatusCode>{
            Ok(Json(orch.update(key,update_query.value,update_query.ttl).await))
        }

        pub async fn handle_contains_value(State(orch): State<Orchestrator>,Path(value): Path<String>) -> Result<Json<bool>,StatusCode>{
            Ok(Json(orch.contains_value(&value).await))
        }
        
        pub async fn handle_contains_key(State(orch): State<Orchestrator>,Path(key): Path<String>) -> Result<Json<bool>,StatusCode>{
            Ok(Json(orch.contains_key(&key).await))
        }

        pub async fn handle_get_keys(State(orch): State<Orchestrator>) -> Result<Json<Vec<String>>,StatusCode>{
            Ok(Json(orch.get_keys().await))
        }

        pub async fn handle_get_values(State(orch): State<Orchestrator>) -> Result<Json<Vec<String>>,StatusCode>{
            Ok(Json(orch.get_values().await))
        }

        pub async fn handle_get_items(State(orch): State<Orchestrator>) -> Result<Json<Vec<(String,String)>>,StatusCode>{
            Ok(Json(orch.get_items().await))
        }

    
    
    




}
```

### `src/master/mod.rs`

- 39 bytes; 2 lines; SHA-256 `280cf616b7e327709727ec55a9f062818e7551cb4037717327a3cd39a3bddaa6`.

```rust
pub mod orchestrate;
pub mod endpoints;
```

### `src/master/orchestrate.rs`

- 10,484 bytes; 250 lines; SHA-256 `8d6426e0d3d984948ff437ab3995d258b9b3929d21c7fde269d22af76872db8a`.

```rust
pub mod orchestrate{

    use std::{collections::{BTreeSet, HashMap, HashSet}, error::Error, hash::{DefaultHasher, Hash, Hasher}, net::IpAddr, sync::{Arc, LazyLock, RwLock}};
    use std::net::UdpSocket;

use tokio::sync::Mutex;

use crate::slave::endpoints::endpoints::{ADD, COMM_MASTER, CONTAINS_K, CONTAINS_V, CommMasterRequest, DELETE, GET, GET_KEYS, GET_KV, GET_VALUES, Topo, UPDATE};

    pub static NUMBERING: LazyLock<RwLock<usize>> = LazyLock::new(|| RwLock::new(0));

    #[derive(Debug,Clone)]
    pub struct Orchestrator{
        pub ring: Arc<Mutex<BTreeSet<usize>>>, // Ordered representation of the vnodes 
        pub peers: Arc<Mutex<HashMap<String,(String,u16)>>>, // Maps node name to connection route
        pub vnode_map: Arc<Mutex<HashMap<usize,String>>>,  // Maps vnode hash to node name
        pub port: u16
    }


    pub fn get_local_ip() -> std::io::Result<std::net::IpAddr> {
        let socket = UdpSocket::bind("0.0.0.0:0")?;
        socket.connect("8.8.8.8:80")?;
        Ok(socket.local_addr()?.ip())
    }



    impl Orchestrator{

        pub fn new(port: Option<u16>) -> Self{
            Self { ring: Arc::new(Mutex::new(BTreeSet::new())),peers:Arc::new(Mutex::new(HashMap::new())),vnode_map:Arc::new(Mutex::new(HashMap::new())),port:port.unwrap_or(8080)}
        }

        pub fn get_new_name(&self) -> String{
            let ret = format!("Node{}",*NUMBERING.try_read().unwrap());
            *NUMBERING.try_write().unwrap() += 1;
            ret
        }

        pub fn load_peers(&mut self,fpth: &str) -> Result<(),Box<dyn Error>>{
            let file = std::fs::read_to_string(fpth)?;
            for i in file.split("\n"){
                let parts = i.trim().split(" ").collect::<Vec<&str>>();
                if parts.len() == 2{
                    (*self.peers.try_lock().unwrap()).insert(format!("Node{}",*NUMBERING.try_read()?),(parts[0].to_string(),parts[1].parse().expect("Port has to be unsigned 16 bit int")));
                    *NUMBERING.try_write()? += 1;
                }else if parts.len() == 3{
                    (*self.peers.try_lock().unwrap()).insert(parts[0].to_string(),(parts[1].to_string(),parts[2].parse().expect("Port has to be unsigned 16 bit int")));
                }else{}
            }
            Ok(())
        }

        pub fn build_url(ip: &str,port: u16) -> String{
            format!("http://{ip}:{port}",)
        }


        pub fn handle_topo(&mut self,topo: Topo){
            topo.vnodes.iter().for_each(|x| {(*self.vnode_map.try_lock().unwrap()).insert(*x, topo.name.clone());});
            let mut ring = self.ring.try_lock().unwrap();
            topo.vnodes.iter().for_each(|x| {ring.insert(*x);});
        }


        pub async fn init_peers(&mut self) -> Result<(),Box<dyn Error>>{
            let my_ip = get_local_ip().unwrap();
                let mut k;  // Our Ip
                match my_ip{
                    IpAddr::V4(x) => {
                      k = x.octets().map(|x| x.to_string()).join(".");
                    },
                    IpAddr::V6(y) => {
                      let m = y.segments();
                      k = "[".to_string();
                      k += &m.iter().map(|x| format!("{:x}", x)).collect::<Vec<String>>().join(":");
                      k += "]"
                    }
                }

            let conn = reqwest::Client::new();

            for (name,route) in &*self.peers.try_lock().unwrap(){
                let mut url = Orchestrator::build_url(&route.0, route.1);
                url += COMM_MASTER;
                let p = CommMasterRequest{ip:k.clone(),port:self.port,name:name.to_string()};
                conn.post(&url).json(&p).send().await.unwrap();

                let resp = conn.get(&url).send().await.unwrap();
                let topo = resp.json::<Topo>().await.unwrap();
                topo.vnodes.iter().for_each(|x| {(*self.vnode_map.try_lock().unwrap()).insert(*x, topo.name.clone());});
                let mut ring = self.ring.try_lock().unwrap();
                topo.vnodes.iter().for_each(|x| {ring.insert(*x);});
            }
                Ok(())
            }
            
        // TODO: Add the get_items,contains_key,contains_value

        pub fn get_vnode(&self,k: &str) -> (String,u16){
            let mut hasher = DefaultHasher::new();
            k.hash(&mut hasher);
            let key_hash = hasher.finish() as usize;
            let ring = self.ring.try_lock().unwrap();
            let vnode = ring.range(key_hash..).next().copied().or_else(|| ring.iter().next().copied()).expect("Ring is Empty, please use add_peers followed by init_peers then retry");
            let node_name = (*self.vnode_map.try_lock().unwrap()).get(&vnode).expect("This cannot fail").to_string();
            (*self.peers.try_lock().unwrap()).get(&node_name).expect("No route associated with a Node").clone()
        }
        
       pub async fn add(&self,k:String,v: String,ttl: Option<usize>) -> bool{
            let dets = self.get_vnode(&k);
            let mut url = Orchestrator::build_url(&dets.0, dets.1);
            url += &ADD.replace("{key}", &k).replace("{value}", &v);
            let conn = reqwest::Client::new();
            let ret;
            if let Some(x) = ttl{
                ret = conn.post(url).query(&[("ttl",x)]).send().await.unwrap();
            }else{
                ret = conn.post(url).send().await.unwrap();
            }
            ret.json::<bool>().await.unwrap()
       }

       pub async fn add_kvs(&self,kvs: Vec<(String,String,Option<usize>)>) -> bool{
        let mut ret = true;
        for (k,v,ttl) in kvs{
            ret &= self.add(k, v, ttl).await;
        }
        ret
       }


       pub async fn update(&self,k:String,v: Option<String>,ttl: Option<usize>) -> bool{
            let dets = self.get_vnode(&k);
            let mut url = Orchestrator::build_url(&dets.0, dets.1);
            url += &UPDATE.replace("{key}", &k);
            let conn = reqwest::Client::new();
            let mut params= vec![];
            if let Some(ref value) = v {
                params.push(("value", value.clone()));
            }
            if let Some(ttl) = ttl {
                params.push(("ttl", ttl.to_string()));
            }

            let resp = conn.put(url).query(&params).send().await.unwrap();
            resp.json::<bool>().await.unwrap()
       }

        pub async fn contains_key(&self,k:&str) -> bool{
            let dets = self.get_vnode(k);
            let mut url = Orchestrator::build_url(&dets.0, dets.1);
            url += &CONTAINS_K.replace("{key}", k);
            let conn = reqwest::Client::new();
            let resp = conn.get(url).send().await.unwrap();
            resp.json::<bool>().await.unwrap()
       }

        pub async fn contains_value(&self,v:&str) -> bool{
            let vnodes = &*self.vnode_map.try_lock().unwrap();
            let uniq: HashSet<&String> = vnodes.iter().map(|(_,v)|{v}).collect::<Vec<&String>>().into_iter().collect();
            let conn = reqwest::Client::new();
            let peers =&*self.peers.try_lock().unwrap();
            for i in uniq{
                let rt = peers.get(i).expect("Not possible");
                let url = Orchestrator::build_url(&rt.0,rt.1) + &CONTAINS_V.replace("{value}", v);
                let resp = conn.get(url).send().await.unwrap();
                if resp.json::<bool>().await.unwrap(){
                    return true;
                }
            }
           false 
        }


        pub async fn get_keys(&self) -> Vec<String>{
            let vnodes = &*self.vnode_map.try_lock().unwrap();
            let uniq: HashSet<&String> = vnodes.iter().map(|(_,v)|{v}).collect::<Vec<&String>>().into_iter().collect();
            let conn = reqwest::Client::new();
            let mut ret = vec![];
            let peers =&*self.peers.try_lock().unwrap();
            for i in uniq{
                let rt = peers.get(i).expect("Not possible");
                let url = Orchestrator::build_url(&rt.0,rt.1) + &GET_KEYS;
                let resp = conn.get(url).send().await.unwrap();
                ret.append(&mut resp.json::<Vec<String>>().await.unwrap());
            }
            ret   
        }

        pub async fn get_values(&self) -> Vec<String>{
            let vnodes = &*self.vnode_map.try_lock().unwrap();
            let uniq: HashSet<&String> = vnodes.iter().map(|(_,v)|{v}).collect::<Vec<&String>>().into_iter().collect();
            let conn = reqwest::Client::new();
            let mut ret = vec![];
            let peers = &*self.peers.try_lock().unwrap();
            for i in uniq{
                let rt = peers.get(i).expect("Not possible");
                let url = Orchestrator::build_url(&rt.0,rt.1) + &GET_VALUES;
                let resp = conn.get(url).send().await.unwrap();
                ret.append(&mut resp.json::<Vec<String>>().await.unwrap());
            }
            ret   
        }

        pub async fn get_items(&self) -> Vec<(String,String)>{
            let vnodes = &*self.vnode_map.try_lock().unwrap();
            let uniq: HashSet<&String> = vnodes.iter().map(|(_,v)|{v}).collect::<Vec<&String>>().into_iter().collect();
            let conn = reqwest::Client::new();
            let mut ret = vec![];
            let peers = &*self.peers.try_lock().unwrap();
            for i in uniq{
                let rt = peers.get(i).expect("Not possible");
                let url = Orchestrator::build_url(&rt.0,rt.1) + &GET_KV;
                let resp = conn.get(url).send().await.unwrap();
                ret.append(&mut resp.json::<Vec<(String,String)>>().await.unwrap());
            }
            ret
        }


        pub async fn get(&self,k: &str) -> String{
            let dets = self.get_vnode(&k);
            let mut url = Orchestrator::build_url(&dets.0, dets.1);
            url += &GET.replace("{key}", k);
            let conn = reqwest::Client::new();
            let resp = conn.get(url).send().await.unwrap();
            resp.json::<String>().await.unwrap()
        }



        pub async fn delete(&self,k:&str) -> bool{
            let dets = self.get_vnode(&k);
            let mut url = Orchestrator::build_url(&dets.0, dets.1);
            url += &DELETE.replace("{key}", &k);
            let conn = reqwest::Client::new();
            let resp = conn.delete(url).send().await.unwrap();
            resp.json::<bool>().await.unwrap()
       }


    }





}
```

### `src/slave/cache.rs`

- 4,855 bytes; 163 lines; SHA-256 `0c72336f06c05dd97740c34317bf1cca6d9bf8634bbe8bac57439c5a513570f9`.

```rust
pub mod cache{
    use std::{collections::HashMap, sync::{Arc, Mutex}};


    use crate::slave::dll::dll::{DLL, Node};
    


    #[derive(Debug)]
    pub struct Cache{
        pub map: HashMap<String,(Arc<Mutex<Node<String>>>,Option<usize>)>,
        pub dll:DLL<String>,
    }

    pub enum s_TTL{
        Alive,
        Dead,
        NA
    }

    impl Cache{

        pub fn new(cap:Option<usize>,evic:Option<fn(&mut DLL<String>) -> Option<String>>) -> Self{
            Self { map: HashMap::new(), dll: DLL::new(cap, evic)}
        }

        pub fn contains_key(&self,k: String) -> bool{
            let ret = self.map.contains_key(&k);
            println!("[CONTAINS_KEY]: Node {} key: {}",if ret{"contains"}else{"doesn't contain"},&k);
            ret
        }

        pub fn contains_value(&self,v: String) -> Option<String>{
            let mut ret = None;
            for (k,val) in self.dll.iter(){
                if val == v {
                    ret = Some(k);
                    break;
                } 
            }
            print!("[CONTAINS_VALUE]: Node {} value: {}",if ret.is_some(){"contains"}else{"doesn't contain"},&v);
            if let Some(z) = &ret{
                println!(", the key is {z}");
            }else{
                println!();
            }
            ret
        }

        pub fn get_keys(&self) -> Vec<String>{
            let ret:Vec<String> = self.map.keys().map(|x| x.to_owned()).collect();
            println!("[GET_KEYS] There are {} keys",ret.len());
            ret
        }

        pub fn get_values(&self) -> Vec<String>{
            let ret:Vec<String> = self.dll.iter().map(|x| x.1).collect();
            println!("[GET_VALUES] There are {} values",ret.len());
            ret
        }

        pub fn get_items(&self) -> Vec<(String,String)>{
            let ret:Vec<(String, String)> = self.dll.iter().collect();
            println!("[GET_ITEMS] There are {} items",ret.len());
            ret
        }

        pub fn add(&mut self,k: String,v:String,ttl: Option<usize>){
            let old_key = self.dll.push_back(k.clone(), v);
            if let Some(o) = old_key{
                println!("[ADD][Eviction] Evicting Key {o}")
            }
            self.map.insert(k,(self.dll.tail.clone().expect("This shouldn't be possible"),ttl));
            println!("[ADD] Inserted item");

        }

        pub fn add_all(&mut self,data:Vec<(String,String,Option<usize>)>){
            for (k,v,ttl) in data{
                let old_key = self.dll.push_back(k.clone(), v);
                if let Some(o) = old_key{
                    println!("[ADD_ALL][Eviction] Evicting Key {o}")
                }
                self.map.insert(k,(self.dll.tail.clone().expect("This shouldn't be possible"),ttl));
            }
            println!("[ADD_ALL] Inserted items");
        }


        pub fn get(&self,k: String) -> Option<String> {
            if let Some(z) = self.map.get(&k){
                println!("[GET] Key Found");
                Some(z.0.lock().unwrap().get_value())
            }else{
                println!("[GET] Key Not Found");
                None
            }
        }

        pub fn get_ttl(&self,k: String) -> Option<usize>{
            if let Some(o) = self.map.get(&k){
                o.1
            }else{
                None
            }
        }

        pub fn decr_ttl(&mut self,k: String) -> Option<s_TTL>{
            if let Some(o) = self.map.get_mut(&k){
                if let Some(p) = o.1{
                    let new_p = p.saturating_sub(1);
                    o.1 = Some(new_p);
                    if new_p > 0 {
                        return Some(s_TTL::Alive);
                    }else{
                        return Some(s_TTL::Dead);
                    }
                }else{
                    return Some(s_TTL::NA);
                }
            }else{
                return None;
            }
        }

        pub fn delete(&mut self,k: String){
            if let Some(z) = self.map.get(&k){
                if Node::remove_self(&z.0){
                    self.dll.len -= 1;
                }
                self.map.remove(&k);
                println!("[DELETE] Key deleted");
            } else{
                println!("[DELETE] Key to delete NOT found");
            }

        }

        pub fn update(&mut self,k: String,v:Option<String>,ttl:Option<usize>) -> bool{
            if let Some(x) = self.map.get_mut(&k){
                if let Some(value) = v{
                    x.0.lock().unwrap().set_value(value);
                }
                x.1 = ttl;
                println!("[UPDATE] Key updated");
                return true;
            }else{
                println!("[UPDATE] Key to be updated NOT found");
                return false;
            }
        }


    }




 



}
```

### `src/slave/dll.rs`

- 6,337 bytes; 241 lines; SHA-256 `276beb98223c6f123ff577a31d42043a069b9e98b47bdda012355d055c68b77a`.

```rust
pub mod dll{
    use std::collections::HashMap;
use std::num::IntErrorKind::NegOverflow;
use std::sync::{Arc, Mutex};


    pub type Link<T> = Option<Arc<Mutex<Node<T>>>>;

    #[derive(Debug,Clone)]
    pub struct Node<T:Clone>{
        pub key: T,
        pub value: T,
        pub next: Link<T>,
        pub prev: Link<T>,
    }

    impl <T:Clone> Node<T>{
        pub fn new(key:T,value: T) -> Arc<Mutex<Node<T>>>{
           Arc::new(Mutex::new(Self { key,value, next: None, prev:None }))
        }

        pub fn get_value(&self) -> T{
            self.value.clone()
        }

        pub fn get_key(&self) -> T{
            self.key.clone()
        }

        pub fn set_value(&mut self,val:T){
            self.value = val;
        }

        pub fn set_key(&mut self,val:T){
            self.key = val;
        }

        pub fn remove_self(node: &Arc<Mutex<Self>>) -> bool{
            let mut ret = false;
            let (prev,next) = {
                let mut n = node.lock().unwrap();
                (n.prev.take(),n.next.take())
            };

            if let Some(pre) = &prev{
                pre.lock().unwrap().next = next.clone();
                ret = true;
            }

            if let Some(nxt) = &next{
                nxt.lock().unwrap().prev = prev.clone();
                ret = true;
            }
            ret
        }

    }



    #[derive(Debug)]
    pub struct DLL<T:Clone>{
        pub head: Link<T>,
        pub tail: Link<T>,
        pub len:usize,
        pub cap: usize,
        pub eviction_policy: fn(&mut DLL<T>) -> Option<T>
    }



    impl <T:Clone> DLL<T>{
        pub fn new(cap:Option<usize>,evic:Option<fn(&mut DLL<T>) -> Option<T>>) -> Self{
            Self { head: None,tail:None, len: 0, cap: cap.unwrap_or(usize::MAX), eviction_policy:evic.unwrap_or(|x| {
                if x.len == x.cap{
                    return x.pop_front();
                }
                None
               }) 
            }
        } 

        pub fn is_full(&self) -> bool{
            self.cap == self.len
        }

        pub fn push_back(&mut self,key:T,value: T) -> Option<T>{
            let mut k = None;
            if self.is_full(){
                k =  (self.eviction_policy)(self);
            }
            let nn = Node::new(key,value);
            match self.tail.take(){
                Some(old) => {
                    old.lock().unwrap().next = Some(Arc::clone(&nn));
                    nn.lock().unwrap().prev = Some(old);
                    self.tail = Some(nn);
                }
                None => {
                    self.head = Some(Arc::clone(&nn));
                    self.tail = Some(nn);
                }
            }
            k    
        }


        pub fn pop_front(&mut self) -> Option<T>{
            match self.head.take(){
                Some(x)  => {
                    let nxt = x.lock().unwrap().next.take();
                    match nxt{
                        Some(o) =>{
                            o.lock().unwrap().prev = None;
                            self.head = Some(o);
                        },
                        _ =>{
                            self.tail = None;
                        }
                    }
                    self.len -= 1;
                    return Some(x.lock().unwrap().get_key());
                },
                _ => {}
            }
            None
        }

        pub fn pop_back(&mut self) -> Option<T>{
            match self.tail.take(){
                Some(x) => {
                    let prev = x.lock().unwrap().prev.take();
                    match prev{
                        Some(o) => {
                            o.lock().unwrap().next = None;
                            self.tail = Some(o);
                        },
                        _ => {self.head = None;}
                    }
                    self.len -= 1;
                    return Some(x.lock().unwrap().get_key());
                },
                _ => {}
            }
            None
        }


        pub fn push_front(&mut self,key:T,value:T) -> Option<T>{
            let mut k = None;
            if self.is_full(){
               k = (self.eviction_policy)(self);
            }
            let nn = Node::new(key,value);
            match self.head.take(){
                Some(o) => {
                    nn.lock().unwrap().next = Some(Arc::clone(&o));
                    o.lock().unwrap().prev = Some(Arc::clone(&nn));
                    self.head = Some(nn);
                    self.len += 1;
                },
                _ => {
                    self.head = Some(Arc::clone(&nn));
                    self.tail = Some(nn);
                    self.len += 1;
                }
            }
            k
        }

    pub fn iter(&self) -> Iter<T> {
        Iter {current: self.head.clone()}
    }


    }


pub struct Iter<T:Clone> {
    current: Link<T>,
}

impl<T: Clone> Iterator for Iter<T> {
    type Item = (T,T);

    fn next(&mut self) -> Option<Self::Item> {
        let node = self.current.take()?;
        let borrowed = node.lock().unwrap();
        let value = borrowed.get_value();
        let key = borrowed.get_key();
        self.current = borrowed.next.clone();
        Some((key,value))
    }
}

pub type EvictionPolicy<T> = fn(&mut DLL<T>) -> Option<T>;

pub fn fifo<T: Clone>(dll: &mut DLL<T>) -> Option<T> {
    dll.pop_front()
}

pub fn lifo<T: Clone>(dll: &mut DLL<T>) -> Option<T> {
    dll.pop_back()
}

pub fn lru<T: Clone>(dll: &mut DLL<T>) -> Option<T> {
    dll.pop_front()
}


pub struct EvictionRegistry<T: Clone> {
    policies: HashMap<String, EvictionPolicy<T>>,
}

impl<T: Clone> EvictionRegistry<T> {
    pub fn new() -> Self {
        Self {policies: HashMap::new()}
    }

    pub fn register(&mut self,name: impl Into<String>,policy: EvictionPolicy<T>) {
        self.policies.insert(name.into(), policy);
    }

    pub fn get(&self,name: &str) -> Option<EvictionPolicy<T>> {
        self.policies.get(name).copied()
    }

    pub fn remove(&mut self,name: &str) -> Option<EvictionPolicy<T>> {
        self.policies.remove(name)
    }

    pub fn contains(&self, name: &str) -> bool {
        self.policies.contains_key(name)
    }

    pub fn len(&self) -> usize {
        self.policies.len()
    }
}

}
```

### `src/slave/endpoints.rs`

- 6,578 bytes; 150 lines; SHA-256 `9a79d9d38e354eb2b5f2a66f038df12cfebbf6823521886c785a86cd26823658`.

```rust
pub mod endpoints{
    use std::{net::IpAddr, ptr::read};

use axum::{Json, extract::{Path, Query, State}, http::request};
use reqwest::StatusCode;
use serde::{Deserialize, Serialize};

use crate::{master::orchestrate::orchestrate::{Orchestrator, get_local_ip}, slave::redundancy::redundancy::{Routes, Rustis_Node}};


    pub const CONTAINS_K: &str = "/key/{key}";
    pub const CONTAINS_V: &str = "/value/{value}";
    pub const GET_KEYS: &str = "/key";
    pub const GET_VALUES: &str = "/value";
    pub const GET_KV: &str = "/item";
    pub const ADD: &str = "/item/{key}/{value}"; // TTL can be a query param
    pub const GET: &str = "/item/{key}";
    pub const DELETE: &str = "/item/{key}";
    pub const UPDATE: &str = "/item/{key}"; // value and TTL can be a query param(either atleats one has to be query param)
    pub const HEALTH: &str = "/health";
    pub const INSERT_KVS: &str = "/item"; // Json body containing key value
    pub const TRANSFER: &str = "/transfer"; // Used internally between redundancy and nodes for transferring control

    // This endpoint will be used in both directions even by the master where they will ask the version number and vnodes hashes(Assume orchestrator has a input file cotaining all the initial Node Ips and ports )
    // So when a slave Cache_Node gets this req they have to save the Ip/port they recieved the req from since it is the masters(This occurs during init)
    pub const COMM_MASTER: &str = "/comm"; // Json body to communicate between the Cache_Node and orchestrator


    #[derive(Deserialize,Serialize)]
    pub struct UpdateQuery {
        pub value: Option<String>,
        pub ttl: Option<usize>,
    }

    #[derive(Deserialize,Serialize)]
    pub struct CommMasterRequest {
        pub ip: String,
        pub port: u16,
        pub name: String
    }


    #[derive(Serialize,Deserialize)]
    pub struct Handover{
        pub name: String,
        pub route: Routes,
    }

    pub async fn handle_handover(State(state): State<Rustis_Node>,Json(handover): Json<Handover>) -> Result<StatusCode,StatusCode>{
        let mut cach_net = state.cache.write().await;
        cach_net.name = Some(handover.name);
        cach_net.orchestrator = Some(handover.route.clone());
        // TODO: Now send the handle_handover post to orchestrator from here
        let mut my_ip = String::new();  // Our Ip
        match get_local_ip().unwrap(){
            IpAddr::V4(x) => {
                my_ip += &x.octets().map(|x| x.to_string()).join(".");
            },
            IpAddr::V6(y) => {
                let m = y.segments();
                my_ip += "[";
                my_ip += &m.iter().map(|x| format!("{:x}", x)).collect::<Vec<String>>().join(":");
                my_ip += "]"
            }
        }
        let url = Orchestrator::build_url(&handover.route.ip, handover.route.port) + &COMM_MASTER;
        let body = Handover{name:(*state.cache.try_read().unwrap()).name.clone().unwrap(),route:Routes { ip: my_ip, port: (*state.cache.try_read().unwrap()).port,prio:crate::slave::redundancy::redundancy::Priority::High }};
        let conn = reqwest::Client::new();
        let _ = conn.post(url).json(&body).send().await.unwrap();
        Ok(StatusCode::OK)
    }

    pub async fn contains_key_handler(State(state): State<Rustis_Node>,Path(key):Path<String>) -> Result<Json<bool>, StatusCode>{
        let cache_net = state.cache.read().await;
        Ok(Json(cache_net.cache.contains_key(key)))
    }

    pub async fn contains_value_handler(State(state): State<Rustis_Node>,Path(value):Path<String>) -> Result<Json<Option<String>>, StatusCode>{
        let cache_net = state.cache.read().await;
        Ok(Json(cache_net.cache.contains_value(value)))
    }

    pub async fn get_keys_handler(State(state): State<Rustis_Node>) -> Result<Json<Vec<String>>, StatusCode>{
        let cache_net = state.cache.read().await;
        Ok(Json(cache_net.cache.get_keys()))
    }

    pub async fn get_values_handler(State(state): State<Rustis_Node>) -> Result<Json<Vec<String>>, StatusCode>{
        let cache_net = state.cache.read().await;
        Ok(Json(cache_net.cache.get_values()))
    }

    pub async fn get_kv_handler(State(state): State<Rustis_Node>) -> Result<Json<Vec<(String,String)>>, StatusCode>{
        let cache_net = state.cache.read().await;
        Ok(Json(cache_net.cache.get_items()))
    }

    pub async fn add_handler(State(state): State<Rustis_Node>,Path((key, value)): Path<(String, String)>,Query(ttl_query): Query<Option<usize>>) -> Result<Json<bool>, StatusCode>{
        let mut cache_net = state.cache.write().await;
        cache_net.cache.add(key, value, ttl_query);
        Ok(Json(true))
    }

    pub async fn get_handler(State(state): State<Rustis_Node>,Path(key):Path<String>) -> Result<Json<Option<String>>, StatusCode>{
        let cache_net = state.cache.read().await;
        Ok(Json(cache_net.cache.get(key)))
    }

    pub async fn delete_handler(State(state): State<Rustis_Node>,Path(key):Path<String>) -> Result<Json<bool>, StatusCode>{
        let mut cache_net = state.cache.write().await;
        cache_net.cache.delete(key);
        Ok(Json(true))
    }

    pub async fn update_handler(State(state): State<Rustis_Node>,Path(key): Path<String>,Query(update_query): Query<UpdateQuery>) -> Result<Json<bool>, StatusCode>{
        let mut cache_net = state.cache.write().await;
        let updated = cache_net.cache.update(key, update_query.value, update_query.ttl);
        Ok(Json(updated))
    }

    pub async fn health_handler() -> Result<Json<String>, StatusCode>{
        Ok(Json("OK".to_string()))
    }

    pub async fn insert_kvs_handler(State(state): State<Rustis_Node>,Json(kvs): Json<Vec<(String, String, Option<usize>)>>) -> Result<Json<bool>, StatusCode>{
        let mut cache_net = state.cache.write().await;
        cache_net.cache.add_all(kvs);
        Ok(Json(true))
    }

    pub async fn comm_master_post_handler(State(state): State<Rustis_Node>,Json(req): Json<CommMasterRequest>) -> Result<Json<bool>, StatusCode>{
        let mut cache_net = state.cache.write().await;
        cache_net.save_orchestrator(req.ip, req.port);
        cache_net.name = Some(req.name);
        Ok(Json(true))
    }


    #[derive(Serialize,Deserialize)]
    pub struct Topo{
        pub name: String,
        pub vnodes: Vec<usize>,
    }

    pub async fn comm_master_get_handler(State(state): State<Rustis_Node>) -> Result<Json<Topo>, StatusCode>{
        let cache_net = state.cache.write().await;
        Ok(Json(cache_net.get_topo()))
    }

}
```

### `src/slave/mod.rs`

- 66 bytes; 4 lines; SHA-256 `290585906ab36c8a3cc735a1a2821f18820483bb64ba19a262283bba0d2dab94`.

```rust
pub mod cache;
pub mod endpoints;
pub mod redundancy;
pub mod dll;
```

### `src/slave/redundancy.rs`

- 11,746 bytes; 308 lines; SHA-256 `23a5916706d7fa305291bda84e1a94fb25719424ebbc5cedfdcd5b2f7e55e28b`.

```rust
pub mod redundancy{
    use crate::{helper::Helper::{HIGH, LOW}, slave::{cache::cache::Cache, dll::dll::DLL, endpoints::endpoints::{Handover, Topo}}};
    use serde::{Deserialize, Serialize};
use tokio::sync::RwLock;
use xxhash_rust::xxh3::xxh3_64;
    use std::{collections::{BTreeSet, BinaryHeap}, sync::Arc};
    use rand::{Rng, distr::Alphanumeric};

    #[derive(Debug,Clone,PartialEq, Eq,Serialize,Deserialize)]
    pub enum Priority{
        Low,
        Default,
        Medium,
        High
    }    

    fn hash(input: &str) -> usize {
        xxh3_64(input.as_bytes()) as usize
    }


    fn random_salt(mn:usize,mx:usize) -> String {
        let mut rng = rand::rng();
        let len = rng.random_range(mn..=mx);
        (&mut rng).sample_iter(Alphanumeric).take(len).map(char::from).collect()
    }

    impl Ord for Priority{
        fn cmp(&self, other: &Self) -> std::cmp::Ordering {
            let rank =|p: &Priority| match p{
                Priority::Low => 0,
                Priority::Default => 1,
                Priority::Medium => 2,
                Priority::High => 3
            };
            rank(self).cmp(&rank(other))
        }

        fn min(self, other: Self) -> Self
        where
            Self: Sized,
        {
            let rank =|p: &Priority| match p{
                Priority::Low => 0,
                Priority::Default => 1,
                Priority::Medium => 2,
                Priority::High => 3
            };
            
            if rank(&self) >= rank(&other){
                self
            }else{
                other
            }

        }

        fn max(self, other: Self) -> Self where Self: Sized
        {
            let rank =|p: &Priority| match p{
                Priority::Low => 0,
                Priority::Default => 1,
                Priority::Medium => 2,
                Priority::High => 3
            };
            
            if rank(&self) >= rank(&other){
                other 
            }else{
                self
            }
        } 

    }

    impl PartialOrd for Priority{
        fn partial_cmp(&self, other: &Self) -> Option<std::cmp::Ordering> {
            Some(self.cmp(other))
        }
    }


    impl Ord for Routes{
        fn cmp(&self, other: &Self) -> std::cmp::Ordering {
            self.prio.cmp(&other.prio)
        }
    }
    
    impl PartialOrd for Routes{
        fn partial_cmp(&self, other: &Self) -> Option<std::cmp::Ordering> {
            Some(self.prio.cmp(&other.prio))
        }
    }


    #[derive(Debug,Clone,PartialEq, Eq,Serialize,Deserialize)]
    pub struct Routes{
        pub ip: String,
        pub port: u16,
        pub prio: Priority,
    }

    impl Routes{
        pub fn new(ip:String,port:u16,prio:Option<Priority>) -> Self{
            Self { ip, port, prio: prio.unwrap_or(Priority::Default)}
        }

        pub fn get_url(&self) -> String{
            format!("http://{}:{}", self.ip, self.port)
        }
    }



    #[derive(Debug)]
    pub struct Cache_Net{
        pub name: Option<String>,
        pub cache : Cache,
        pub vnodes: BTreeSet<usize>,
        pub redundancies: BinaryHeap<Routes>,
        pub is_down:bool,
        pub orchestrator: Option<Routes>,
        current_route_index: usize,
        pub port: u16

    }


    
    impl Cache_Net{
        pub fn new(cap:Option<usize>,evic: Option<fn (&mut DLL<String>) -> Option<String>>,port: Option<u16>) -> Self{
            Self { name: None,cache: Cache::new(cap, evic), redundancies: BinaryHeap::new(),vnodes:BTreeSet::new(),is_down:false,orchestrator:None, current_route_index: 0,port:port.unwrap_or(8080)}
        }

        pub fn save_orchestrator(&mut self,ip: String,port:u16){
            self.orchestrator = Some(Routes { ip, port, prio: Priority::High }) // Prio is useless here since mastyer will always be given priority
        }

        pub fn add_vnodes(&mut self,n:usize){
            // Weird Ahh hash fxn i cooked up
            let mut rng = rand::rng();
            let mut i = 0;
            let (l,h) = (*LOW.try_read().unwrap(),*HIGH.try_read().unwrap());
            while i < n{
                let mn = rng.random_range(l..h);
                let mut mx = rng.random_range(l..=h);
                while mx < mn{
                    mx = rng.random_range(l..=h)
                }
                let gen_bits = rng.random_range(1_u8..=7_u8);
                let mut hashable_str = "".to_string();
                if gen_bits & (1 << 0) != 0{
                    hashable_str += &format!("{:?}",self.cache);
                }
                if gen_bits & (1 << 1) != 0{
                    hashable_str += &format!("{:?}",self.vnodes);
                }
                if gen_bits & (1 << 2) != 0{
                    hashable_str += &format!("{:?}",self.redundancies);
                }
                hashable_str += &random_salt(mn,mx);
                let hsh = hash(&hashable_str);
                if !self.vnodes.contains(&hsh){
                    self.vnodes.insert(hsh);
                    i += 1;
                }

            }
        }

        pub fn add_redundancies(&mut self,routes: Vec<(String,u16,Option<Priority>)>) {
            routes.iter().for_each(|x| {self.redundancies.push(Routes::new(x.0.clone(), x.1, x.2.clone()));});
        }

        fn get_next_highest_priority(&mut self) -> Option<Routes> {
            if self.redundancies.is_empty() {
                return None;
            }
            let routes: Vec<Routes> = self.redundancies.clone().into_sorted_vec();
            let route = routes.get(self.current_route_index).cloned();
            self.current_route_index = (self.current_route_index + 1) % routes.len();
            route
        }

        pub fn get_topo(&self) -> Topo{
            Topo { vnodes: self.vnodes.clone().into_iter().collect(),name:self.name.clone().unwrap_or("UNAMED".to_string())}
        }

        pub async fn send_data(&mut self) -> Result<(), Box<dyn std::error::Error>> {
            if let Some(target) = self.get_next_highest_priority() {
                let target_url = target.get_url();
                if reqwest::get(&format!("{}/health", &target_url)).await?.status().is_success() {
                    let kvs: Vec<(String, String, Option<usize>)> = self.cache.get_items().into_iter().map(|(k, v)| (k.clone(), v, self.cache.get_ttl(k))).collect(); 
                    let client = reqwest::Client::new();
                   
                    let resp = client.post(&format!("{}/transfer/",&target_url)).json(& Handover{name:self.name.clone().unwrap_or("UNAMED".to_string()),route:self.orchestrator.clone().unwrap()}).send().await?;
                    if !resp.status().is_success(){
                        panic!("The redundancy server didnt accept Handover");
                    }

                                        

                    let resp = client.post(&format!("{}/item/", target_url)).json(&kvs).send().await?;

                    if resp.status().is_success() {
                        println!("[SEND_DATA] Successfully sent {} KV pairs to {}", kvs.len(), target_url);
                        let _ = self.inform_master().await;
                        return Ok(());
                    } else {
                        println!("[SEND_DATA] Failed to send data to {}: {}", target_url, resp.status());
                        return Err(Box::new(std::io::Error::new(std::io::ErrorKind::Other, "Failed to send KV data")));
                    }

                } else {
                    println!("[SEND_DATA] Target {} is not healthy", target_url);
                    return Err(Box::new(std::io::Error::new(std::io::ErrorKind::Other, "Target not healthy")));
                }
            }
            println!("[SEND_DATA] No available redundancy targets");
            Err(Box::new(std::io::Error::new(std::io::ErrorKind::Other, "No redundancy targets")))
        }

        pub async fn resync(&mut self) -> Result<(), Box<dyn std::error::Error>> {
            if let Some(target) = self.get_next_highest_priority() {

                let target_url = target.get_url();

                if reqwest::get(&format!("{}/health", target_url)).await?.status().is_success() {
                    let resp = reqwest::get(&format!("{}/item/", target_url)).await?;
                    
                    if resp.status().is_success() {
                        let kvs: Vec<(String, String, Option<usize>)> = resp.json().await?;
                        let kvs_len = kvs.len();
                        self.cache.add_all(kvs);
                        println!("[RESYNC] Successfully received {} KV pairs from {}", kvs_len, target_url);
                        return Ok(());
                    } else {
                        println!("[RESYNC] Failed to retrieve data from {}: {}", target_url, resp.status());
                        return Err(Box::new(std::io::Error::new(std::io::ErrorKind::Other, "Failed to retrieve KV data")));
                    }
                } else {
                    println!("[RESYNC] Target {} is not healthy", target_url);
                    return Err(Box::new(std::io::Error::new(std::io::ErrorKind::Other, "Target not healthy")));
                }
            }
            println!("[RESYNC] No available redundancy targets");
            Err(Box::new(std::io::Error::new(std::io::ErrorKind::Other, "No redundancy targets")))
        }

        async fn inform_master(&mut self) -> Result<(), Box<dyn std::error::Error>> {
            if let Some(target) = self.get_next_highest_priority() {
                if let Some(orchestrator) = &self.orchestrator {
                    let orchestrator_url = orchestrator.get_url();
                    let change_url = format!("{}/change", orchestrator_url);
                    
                    let client = reqwest::Client::new();
                    let resp = client.post(&change_url).json(&target).send().await?;
                    
                    if resp.status().is_success() {
                        println!("[INFORM_MASTER] Successfully informed master about chosen redundancy node: {}:{}", target.ip, target.port);
                        return Ok(());
                    } else {
                        println!("[INFORM_MASTER] Failed to inform master: {}", resp.status());
                        return Err(Box::new(std::io::Error::new(std::io::ErrorKind::Other, "Failed to inform master")));
                    }
                } else {
                    println!("[INFORM_MASTER] No orchestrator configured");
                    return Err(Box::new(std::io::Error::new(std::io::ErrorKind::Other, "No orchestrator configured")));
                }
            }
            println!("[INFORM_MASTER] No available redundancy nodes to inform master about");
            Err(Box::new(std::io::Error::new(std::io::ErrorKind::Other, "No redundancy nodes")))
        }

        pub async fn down(&mut self) {
            if let Err(e) = self.send_data().await {
                eprintln!("[DOWN] Error sending data: {}", e);
            }
            self.is_down = true;
        }
        
        pub async fn up(&mut self) {
            self.is_down = false;
            if let Err(e) = self.resync().await {
                eprintln!("[UP] Error resyncing: {}", e);
            }
        }

    }


    #[derive(Clone)]
    pub struct Rustis_Node{
        pub cache: Arc<RwLock<Cache_Net>> 
    }


    impl Rustis_Node{
        pub fn new(cap:Option<usize>,evic: Option<fn (&mut DLL<String>) -> Option<String>>,port:Option<u16>) -> Self{
            Self { cache: Arc::new(RwLock::new(Cache_Net::new(cap, evic,port))) }
        }
    }





}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 42,470 bytes; 1,698 lines; SHA-256 `8e114af14267040c635246bc26bc3a38e5399255ffe61de231195272ec0d2219`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "Rustis"
version = "0.1.0"
dependencies = [
 "axum",
 "rand",
 "reqwest",
 "serde",
 "serde_json",
 "tokio",
 "uuid",
 "xxhash-rust",
]

[[package]]
name = "atomic-waker"
version = "1.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1505bd5d3d116872e7271a6d4e16d81d0c8570876c8de68093a09ac269d8aac0"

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
version = "1.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5d262e149917187838d5b42777c8253bcb64500067342904e7d429499a6f277e"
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
version = "0.2.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c6232dd377dcc64799954cbd3a9bb882e9cdc1308ccd87b1c098f1fb2eaf82a8"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.3",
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
version = "0.1.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "26b73573e6edcd2af0cdf47bd6cb58f0b3839491263c314eaad1ccf24430e1de"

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
name = "httpdate"
version = "1.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "df3b46402a9d5adb4c86a0cf463f42e19994e3ee891101b1841f30a545cb49a9"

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
 "getrandom 0.3.4",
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
version = "0.103.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0527518605e68109d875e248ea259b6758801cf165e4b2c2733ae3b51f12535a"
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
 "syn 3.0.3",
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
version = "3.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "53e9bae58849f64dfa4f5d5ae372c8341f7305f82a3868709269343628b659a3"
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
 "syn 3.0.3",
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
version = "1.24.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bf3923a6f5c4c6382e0b653c4117f48d631ea17f38ed86e2a828e6f7412f5239"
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
name = "xxhash-rust"
version = "0.8.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "aee1b19627c7c60102ab80d3a9cbe18de90bfe03bfa6c3715447681f0e8c8af6"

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
name = "zerocopy"
version = "0.8.56"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "556764e583adb45a9f8d413c2a147fa7e8d821e48e12b14fd560b607998b75eb"
dependencies = [
 "zerocopy-derive",
]

[[package]]
name = "zerocopy-derive"
version = "0.8.56"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2ab42fc20575779bd240faa45f94a74256f755c0fa9e89f0ede20d91d0cdfc1"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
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
name = "zmij"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"
```
