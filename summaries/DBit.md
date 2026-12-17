# DBit — Project context archive

> Generated 2026-12-18 from `Projects/DBit`. Complete included text files are embedded below.

## Project metadata

- Name: `DBit`
- Greek sin: rho
- Era: III — The Sins of Chaos and Judgment
- Sin: Rho
- Subtitle: A Rust database snapshot and branching project inspired by Git.
- Description: DBit connects to SQLite, MySQL, and PostgreSQL containers and stages selected schema, table data, user metadata, and index information into local snapshots. It records those snapshots in trees and parent-linked commits, with commands for initialization, staging, committing, branching, status, diff, and checkout.
- GitHub repository: https://github.com/IhitplayzYT/DBit
- Technology stack: Rust, SQLite, MySQL, PostgreSQL, Database Snapshots, Version Control
- Source directory: `Projects/DBit/`
- Included readable files: 29 (181,978 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
DBit/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  config.dbio
  docker-compose.yml
  LICENSE
  Makefile
  README.md
  src/
  src/cmnds/
  src/cmnds/Add.rs
  src/cmnds/Branch.rs
  src/cmnds/Checkout.rs
  src/cmnds/Commit.rs
  src/cmnds/Diff.rs
  src/cmnds/Init.rs
  src/cmnds/mod.rs
  src/cmnds/Pull.rs
  src/cmnds/Push.rs
  src/cmnds/Status.rs
  src/fs_abs/
  src/fs_abs/database.rs
  src/fs_abs/Fs_basic.rs
  src/fs_abs/mod.rs
  src/helper.rs
  src/main.rs
  src/obj/
  src/obj/blob.rs
  src/obj/commit.rs
  src/obj/db_entities.rs
  src/obj/mod.rs
  src/obj/ref_storage.rs
  src/obj/tree.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 123,226 bytes across files.
- `target/` — pruned directory; 1,220,132,651 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# DBit

A Git-like version control system for databases. DBit allows you to track, version, and manage database schemas, data, users, and indexes across multiple database types including SQLite, PostgreSQL, and MySQL.

## Why DBit?

Traditional version control systems like Git are designed for source code files, but databases present unique challenges:

- **Schema Evolution**: Track changes to table structures, columns, and constraints over time
- **Data Versioning**: Capture and restore database states at specific points in time
- **Multi-Database Support**: Manage heterogeneous database environments (SQLite, PostgreSQL, MySQL) in a single repository
- **Branching & Merging**: Experiment with database changes in isolation before deploying
- **Audit Trail**: Maintain a complete history of who changed what and when

DBit solves these problems by providing Git-like semantics for database entities, enabling teams to collaborate on database changes with confidence.

## Features

- **Multi-Database Support**: SQLite, PostgreSQL, and MySQL
- **Entity Tracking**: Version schemas, data, users, indexes, and entire tables
- **Git-like Workflow**: init, add, commit, branch, checkout, push, pull, status, diff
- **Branch Management**: Create and switch between database configuration branches
- **Staging Area**: Stage database entities before committing
- **Snapshot Storage**: Efficient storage of database states using content-addressable storage
- **Configuration Management**: Declarative database configuration via `.dbio` files

## Dependencies

DBit is written in Rust and requires the following dependencies:

```toml
rand = "0.8"
sha2 = "0.10"
hex = "0.4"
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
chrono = "0.4"
rusqlite = { version = "0.31", features = ["bundled"] }
mysql = "25"
postgres = "0.19"
```

### Build Requirements

- Rust 2024 edition or later
- Cargo package manager

## Installation

### From Source

```bash
# Clone the repository
git clone <repository-url>
cd DBit

# Build the project
cargo build --release

# The binary will be available at target/release/DBit
```

### Development Build

```bash
cargo build
```

The debug binary will be available at `target/debug/DBit`.

## Configuration

Before initializing a DBit repository, you need to create a configuration file (`config.dbio`) that defines your database containers.

### Example config.dbio

```dbio
# SQLite database
Sqlite(path="./data/local.db",name="local_cache")
@Init
    init: [users(profiles,sessions), logs(events,errors), config]
@Monitor
    database: [users, logs]

# PostgreSQL database
PostgreSQL(host="10.0.0.5:5432",user="admin",pass="s3cr3t",database="main",name="primary_pg")
@Init
    init: [orders(line_items), customers]
@Monitor
    database: [orders, customers]

# MySQL database
Mysql(host="db.internal:3306",user="root",pass="rootpass",database="analytics",name="analytics_db")
@Observe
    database: [events, aggregates, reports]
```

### Configuration Syntax

- **Container Declaration**: `DatabaseType(param="value",name="container_name")`
- **@Init Section**: Defines databases and tables to initialize
- **@Monitor/@Observe Section**: Defines databases to track for changes

Supported database types:
- `Sqlite(path="...",name="...")`
- `PostgreSQL(host="...",user="...",pass="...",database="...",name="...")`
- `Mysql(host="...",user="...",pass="...",database="...",name="...")`

## Usage

### Initialize a Repository

```bash
# Initialize with default config
dbit init --config=config.dbio --author="Your Name"

# Initialize with custom author
dbit init --config=config.dbio --author="John Doe"
```

This creates a `.DBit` directory with the repository structure and stores the configuration.

### Add Database Entities

Stage database entities for commit:

```bash
# Add schema for specific tables
dbit add SCHEMA=table1,table2

# Add data for specific tables
dbit add DATA=table1,table2

# Add all tables (using .)
dbit add SCHEMA=. DATA=.

# Add users
dbit add USER=all

# Add indexes
dbit add INDEX=table1,table2

# Add entire tables (schema + data)
dbit add TABLE=table1,table2

# Specify container when multiple exist
dbit add --container=primary_pg SCHEMA=orders
```

### Commit Changes

```bash
# Commit with a message
dbit commit "Added orders table schema"

# Commit with default message
dbit commit
```

### Branch Management

```bash
# List all branches
dbit branch

# Create a new branch
dbit branch feature-branch

# Create and switch to a new branch
dbit branch -M feature-branch

# Switch to an existing branch
dbit branch -S main
```

### Checkout

Switch branches and restore database state:

```bash
# Checkout a branch
dbit checkout feature-branch
```

This restores files and database entities to the state of the specified branch.

### Status

Check the current state:

```bash
dbit status
```

Shows:
- Current branch
- Last commit
- Staged files
- Staged database entities

### Push/Pull

Move changes between branches:

```bash
# Push changes from one branch to another
dbit push feature-branch main

# Pull changes from one branch to another
dbit pull main feature-branch
```

### Diff

View differences:

```bash
# View database container differences
dbit diff --db primary_pg
```

### Debug Mode

Enable debug output:

```bash
dbit -d init --config=config.dbio
dbit add -d SCHEMA=.
```

### Help

```bash
dbit -h
dbit --help
```

## Examples

### Complete Workflow

```bash
# 1. Initialize repository
dbit init --config=config.dbio --author="Alice"

# 2. Add initial schema
dbit add SCHEMA=users,products

# 3. Commit
dbit commit "Initial schema"

# 4. Create a feature branch
dbit branch -M add-orders

# 5. Add new table schema
dbit add SCHEMA=orders

# 6. Commit the change
dbit commit "Added orders table"

# 7. Switch back to main
dbit branch -S main

# 8. Pull the feature changes
dbit pull add-orders main

# 9. Check status
dbit status
```

### Multi-Container Workflow

```bash
# Add schema from specific container
dbit add --container=local_cache SCHEMA=users
dbit add --container=primary_pg SCHEMA=orders

# Commit both
dbit commit "Added schemas from multiple containers"

# View status
dbit status
```

### Database Migration Workflow

```bash
# 1. Branch for migration
dbit branch -M migration-v2

# 2. Add current schema
dbit add SCHEMA=.

# 3. Commit baseline
dbit commit "Baseline schema before migration"

# 4. Apply migration to database
# (Apply your SQL migration manually)

# 5. Add new schema
dbit add SCHEMA=.

# 6. Commit migration
dbit commit "Applied migration v2"

# 7. Switch back to main
dbit branch -S main
```

## Repository Structure

After initialization, DBit creates the following structure:

```
.DBit/
├── HEAD                    # Current branch reference
├── config.json             # Repository configuration
├── objects/                # Content-addressable object storage
│   ├── blobs/             # File contents
│   ├── trees/             # Directory structures
│   ├── commits/           # Commit objects
│   └── db_entities/       # Database entity objects
├── refs/                   # References
│   └── heads/             # Branch references
├── staging                 # Staged files
└── staging_db             # Staged database entities
```

## Advanced Usage

### .DBignore File

Create a `.DBignore` file to exclude certain database entities from tracking:

```
# Example .DBignore
temp_*
test_*
```

### Multiple Database Types

DBit can manage heterogeneous database environments in a single repository, allowing you to:

- Track SQLite for local development
- Track PostgreSQL for staging
- Track MySQL for production

All within the same version control workflow.

## License

This project is licensed under GPL-3.0-only. See the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please ensure your code compiles with `cargo check` and follows the existing code style.

## Troubleshooting

### "DBit not initialized"
Run `dbit init` first to initialize the repository.

### "Container not found"
Ensure the container name matches your `config.dbio` file.

### "Failed to connect to DB"
Check your database credentials in the configuration and ensure the database is accessible.

### "Nothing to commit"
Use `dbit add` to stage database entities before committing.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 68,670 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.rs`
- 1: `pub mod Helper{`
- 6: `const DBG_STR: &str = "";`
- 7: `const OK:i32 = 0;`
- 8: `const ERR:i32 = -1;`
- 11: `pub enum Cmnd{`
- 25: `pub struct CLI{`
- 32: `pub fn Help(){`
- 38: `impl CLI{`
- 39: `pub fn new() -> Self{`
- 43: `pub fn Parse_Args(&mut self){`

### `src/main.rs`
- 5: `mod helper;`
- 6: `mod cmnds;`
- 7: `mod fs_abs;`
- 8: `mod obj;`
- 9: `fn main() {`

### `src/cmnds/Add.rs`
- 1: `pub mod add{`
- 8: `enum AddTarget {`
- 16: `fn parse_add_args(args: &Vec<String>) -> (Option<String>, Vec<AddTarget>) {`
- 49: `fn load_config() -> crate::cmnds::Init::init::DB_conf {`
- 59: `fn get_container<'a>(containers: &'a Vec<DBContainer>, name: &str) -> Option<&'a DBContainer> {`
- 63: `fn extract_schema(db: &mut Box<dyn Database>, table_name: &str, db_type: &DatabaseType) -> String {`
- 112: `fn extract_data(db: &mut Box<dyn Database>, table_name: &str) -> String {`
- 121: `fn extract_users(db: &mut Box<dyn Database>, db_type: &DatabaseType) -> String {`
- 149: `fn extract_indexes(db: &mut Box<dyn Database>, table_name: &str, db_type: &DatabaseType) -> String {`
- 181: `fn get_all_tables(db: &mut Box<dyn Database>, db_type: &DatabaseType) -> Vec<String> {`
- 204: `pub fn add_cmnd(args: Vec<String>, _db_ignore: Option<Vec<String>>){`

### `src/cmnds/Branch.rs`
- 1: `pub mod branch{`
- 4: `pub fn branch_cmnd(args: Vec<String>){`

### `src/cmnds/Checkout.rs`
- 1: `pub mod checkout{`
- 8: `pub fn checkout_cmnd(args: Vec<String>){`

### `src/cmnds/Commit.rs`
- 1: `pub mod commit{`
- 9: `pub fn commit_cmnd(args: Vec<String>){`

### `src/cmnds/Diff.rs`
- 1: `pub mod diff{`
- 9: `pub fn diff_cmnd(args: Vec<String>){`

### `src/cmnds/Init.rs`
- 1: `pub mod init{`
- 7: `pub struct DBContainer {`
- 18: `pub struct DB_conf{`
- 26: `pub enum Inits{`
- 31: `impl DB_conf{`
- 32: `pub fn new(author: Option<String>) -> Self{`
- 42: `pub enum Header{`
- 49: `fn split_top_level(s: &str, delim: char) -> Vec<String> {`
- 81: `fn strip_quotes(s: &str) -> String {`
- 92: `fn parse_container_line(line: &str) -> DBContainer {`
- 132: `fn split_key_value(line: &str) -> (String, String) {`
- 139: `fn parse_bracket_list(value: &str) -> Vec<String> {`
- 148: `fn parse_init_line(line: &str, container: &DBContainer, conf: &mut DB_conf) {`
- 176: `fn parse_monitor_line(line: &str, container: &DBContainer, conf: &mut DB_conf) {`
- 189: `fn parse_config_file(config_path: &str) -> DB_conf {`
- 241: `fn create_dbit_dir(){`
- 251: `pub fn init_cmnd(args: Vec<String>){`

### `src/cmnds/mod.rs`
- 1: `pub mod Add;`
- 2: `pub mod Init;`
- 3: `pub mod Pull;`
- 4: `pub mod Push;`
- 5: `pub mod Commit;`
- 6: `pub mod Checkout;`
- 7: `pub mod Diff;`
- 8: `pub mod Status;`
- 9: `pub mod Branch;`

### `src/cmnds/Pull.rs`
- 1: `pub mod pull{`
- 6: `pub fn pull_cmnd(args: Vec<String>){`

### `src/cmnds/Push.rs`
- 1: `pub mod push{`
- 6: `pub fn push_cmnd(args: Vec<String>){`

### `src/cmnds/Status.rs`
- 1: `pub mod status{`
- 7: `pub fn status_cmnd(_args: Vec<String>){`

### `src/fs_abs/database.rs`
- 1: `pub mod database {`
- 7: `pub enum DatabaseType {`
- 13: `pub trait Database {`
- 14: `fn connect(&mut self, username: &str, pass: &str, ip_str: &str, db: &str) -> Result<(), String>;`
- 15: `fn disconnect(&mut self) -> Result<(), String>;`
- 16: `fn execute(&mut self, query: &str) -> Result<(), String>;`
- 17: `fn query(&mut self, query: &str) -> Result<Vec<HashMap<String, String>>, String>;`
- 18: `fn insert(&mut self, table: &str, data: HashMap<String, String>) -> Result<(), String>;`
- 19: `fn select(&mut self, table: &str, conditions: Option<HashMap<String, String>>) -> Result<Vec<HashMap<String, String>>, String>;`
- 20: `fn update(&mut self, table: &str, data: HashMap<String, String>, conditions: HashMap<String, String>) -> Result<(), String>;`
- 21: `fn delete(&mut self, table: &str, conditions: HashMap<String, String>) -> Result<(), String>;`
- 24: `pub struct SQLiteDatabase {`
- 28: `impl SQLiteDatabase {`
- 29: `pub fn new() -> Self {`
- 34: `impl Database for SQLiteDatabase {`
- 35: `fn connect(&mut self,_username: &str,_pass: &str,ip_str: &str,db: &str) -> Result<(), String> {`
- 45: `fn disconnect(&mut self) -> Result<(), String> {`
- 50: `fn execute(&mut self, query: &str) -> Result<(), String> {`
- 59: `fn query(&mut self, query: &str) -> Result<Vec<HashMap<String, String>>, String> {`
- 77: `fn insert(&mut self, table: &str, data: HashMap<String, String>) -> Result<(), String> {`
- 96: `fn select(&mut self, table: &str, conditions: Option<HashMap<String, String>>) -> Result<Vec<HashMap<String, String>>, String> {`
- 107: `fn update(&mut self, table: &str, data: HashMap<String, String>, conditions: HashMap<String, String>) -> Result<(), String> {`
- 114: `fn delete(&mut self, table: &str, conditions: HashMap<String, String>) -> Result<(), String> {`
- 121: `pub struct MySQLDatabase {`
- 125: `impl MySQLDatabase {`
- 126: `pub fn new() -> Self {`
- 131: `impl Database for MySQLDatabase {`
- 132: `fn connect(&mut self,username: &str,pass:&str,ip_port:&str,db: &str) -> Result<(), String> {`
- 143: `fn disconnect(&mut self) -> Result<(), String> {`
- 148: `fn execute(&mut self, query: &str) -> Result<(), String> {`
- 157: `fn query(&mut self, query: &str) -> Result<Vec<HashMap<String, String>>, String> {`
- 175: `fn insert(&mut self, table: &str, data: HashMap<String, String>) -> Result<(), String> {`
- 182: `fn select(&mut self, table: &str, conditions: Option<HashMap<String, String>>) -> Result<Vec<HashMap<String, String>>, String> {`
- 193: `fn update(&mut self, table: &str, data: HashMap<String, String>, conditions: HashMap<String, String>) -> Result<(), String> {`
- 200: `fn delete(&mut self, table: &str, conditions: HashMap<String, String>) -> Result<(), String> {`
- 207: `pub struct PostgreSQLDatabase {`
- 211: `impl PostgreSQLDatabase {`
- 212: `pub fn new() -> Self {`
- 217: `impl Database for PostgreSQLDatabase {`
- 218: `fn connect(&mut self,username: &str,pass: &str,ip_str: &str,db: &str) -> Result<(), String> {`
- 229: `fn disconnect(&mut self) -> Result<(), String> {`
- 234: `fn execute(&mut self, query: &str) -> Result<(), String> {`
- 243: `fn query(&mut self, query: &str) -> Result<Vec<HashMap<String, String>>, String> {`
- 261: `fn insert(&mut self, table: &str, data: HashMap<String, String>) -> Result<(), String> {`
- 273: `fn select(&mut self, table: &str, conditions: Option<HashMap<String, String>>) -> Result<Vec<HashMap<String, String>>, String> {`
- 283: `fn update(&mut self, table: &str, data: HashMap<String, String>, conditions: HashMap<String, String>) -> Result<(), String> {`
- 290: `fn delete(&mut self, table: &str, conditions: HashMap<String, String>) -> Result<(), String> {`
- 297: `pub fn create_database(db_type: DatabaseType) -> Box<dyn Database> {`

### `src/fs_abs/Fs_basic.rs`
- 1: `pub mod fs_basic{`
- 5: `pub fn cwd_contains(file: &str) -> bool{`
- 15: `pub fn dir_contains(file: &str,dir: &str) -> bool{`
- 25: `pub fn mk_file(fname: &str,dir: &str){`

### `src/fs_abs/mod.rs`
- 1: `pub mod Fs_basic;`
- 2: `pub mod database;`

### `src/obj/blob.rs`
- 1: `pub mod blob {`
- 7: `pub fn compute_hash(fpath: &str, branch: &str) -> String {`
- 19: `pub fn store_blob(fpath: &str, branch: &str) -> String {`
- 29: `pub fn stash_blob(fpath: &str,branch: &str) -> String{`
- 33: `pub fn get_blob(hash: &str) -> Option<Vec<u8>> {`

### `src/obj/commit.rs`
- 1: `pub mod commit {`
- 9: `pub struct Commit {`
- 17: `pub fn create_commit(tree_hash: &str, parent_hash: Option<String>, message: &str, author: &str) -> String {`
- 32: `pub fn get_commit(hash: &str) -> Option<Commit> {`

### `src/obj/db_entities.rs`
- 1: `pub mod db_entities {`
- 9: `pub enum EntityType {`
- 18: `pub struct DBEntity {`
- 27: `pub struct DBSnapshot {`
- 32: `pub fn compute_db_hash(content: &str, container: &str, entity_type: &EntityType) -> String {`
- 42: `pub fn store_db_entity(entity: &DBEntity) -> String {`
- 53: `pub fn get_db_entity(hash: &str) -> Option<DBEntity> {`
- 63: `pub fn store_snapshot(snapshot: &DBSnapshot) -> String {`
- 78: `pub fn get_snapshot(hash: &str) -> Option<DBSnapshot> {`

### `src/obj/mod.rs`
- 1: `pub mod blob;`
- 2: `pub mod tree;`
- 3: `pub mod commit;`
- 4: `pub mod ref_storage;`
- 5: `pub mod db_entities;`

### `src/obj/ref_storage.rs`
- 1: `pub mod ref_storage {`
- 5: `pub fn get_head() -> String {`
- 9: `pub fn set_head(pth: &str) {`
- 13: `pub fn get_current_branch() -> String {`
- 22: `pub fn get_branch_hash(branch: &str) -> Option<String> {`
- 31: `pub fn set_branch_hash(branch: &str, hash: &str) {`
- 36: `pub fn list_branches() -> Vec<String> {`
- 48: `pub fn branch_exists(branch: &str) -> bool {`
- 53: `pub fn create_branch(branch: &str) {`

### `src/obj/tree.rs`
- 1: `pub mod tree {`
- 7: `pub struct TreeEntry {`
- 14: `pub struct Tree {`
- 18: `pub fn create_tree(entries: Vec<TreeEntry>) -> String {`
- 40: `pub fn get_tree(hash: &str) -> Option<Tree> {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 353 bytes; 18 lines; SHA-256 `9a917e71ba93d7c7c6fe90670befa4550821d640fdb5444ced791435583c49b2`.

```toml
[package]
name = "DBit"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
rand = "0.8"
sha2 = "0.10"
hex = "0.4"
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
chrono = "0.4"
rusqlite = { version = "0.31", features = ["bundled"] }
mysql = "25"
postgres = "0.19"
```

### `config.dbio`

- 546 bytes; 17 lines; SHA-256 `bb2cda018eebfee70b35a03a8663cb59357138b5c77832f99bbceff4c3882452`.

```dbio
Sqlite(path="./data/local.db",name="local_cache")
@Init
    init: [users(profiles,sessions), logs(events,errors), config]
@Monitor
    database: [users, logs]

PostgreSQL(host="10.0.0.5:5432",user="admin",pass="s3cr3t",database="main",name="primary_pg")
@Init
    init: [orders(line_items), customers]
@Monitor
    database: [orders, customers]

Mysql(host="db.internal:3306",user="root",pass="rootpass",database="analytics",name="analytics_db")
@Observe
    database: [events, aggregates, reports]

Sqlite(path="./tmp/scratch.db",name="scratch")
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,020 bytes; 674 lines; SHA-256 `61e7f99e8be3e8d847d0e60efcdfcd5a8e46ecae53caca988fc28d0ccceac85d`.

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

DBit :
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

    DBit Copyright (C) 2026 Ihit R Acharya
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

- 8,416 bytes; 371 lines; SHA-256 `40e5d608af72effc9da0a7b70b04d4c9beb41feb39be91b70f5abb9032859a44`.

````md
# DBit

A Git-like version control system for databases. DBit allows you to track, version, and manage database schemas, data, users, and indexes across multiple database types including SQLite, PostgreSQL, and MySQL.

## Why DBit?

Traditional version control systems like Git are designed for source code files, but databases present unique challenges:

- **Schema Evolution**: Track changes to table structures, columns, and constraints over time
- **Data Versioning**: Capture and restore database states at specific points in time
- **Multi-Database Support**: Manage heterogeneous database environments (SQLite, PostgreSQL, MySQL) in a single repository
- **Branching & Merging**: Experiment with database changes in isolation before deploying
- **Audit Trail**: Maintain a complete history of who changed what and when

DBit solves these problems by providing Git-like semantics for database entities, enabling teams to collaborate on database changes with confidence.

## Features

- **Multi-Database Support**: SQLite, PostgreSQL, and MySQL
- **Entity Tracking**: Version schemas, data, users, indexes, and entire tables
- **Git-like Workflow**: init, add, commit, branch, checkout, push, pull, status, diff
- **Branch Management**: Create and switch between database configuration branches
- **Staging Area**: Stage database entities before committing
- **Snapshot Storage**: Efficient storage of database states using content-addressable storage
- **Configuration Management**: Declarative database configuration via `.dbio` files

## Dependencies

DBit is written in Rust and requires the following dependencies:

```toml
rand = "0.8"
sha2 = "0.10"
hex = "0.4"
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
chrono = "0.4"
rusqlite = { version = "0.31", features = ["bundled"] }
mysql = "25"
postgres = "0.19"
```

### Build Requirements

- Rust 2024 edition or later
- Cargo package manager

## Installation

### From Source

```bash
# Clone the repository
git clone <repository-url>
cd DBit

# Build the project
cargo build --release

# The binary will be available at target/release/DBit
```

### Development Build

```bash
cargo build
```

The debug binary will be available at `target/debug/DBit`.

## Configuration

Before initializing a DBit repository, you need to create a configuration file (`config.dbio`) that defines your database containers.

### Example config.dbio

```dbio
# SQLite database
Sqlite(path="./data/local.db",name="local_cache")
@Init
    init: [users(profiles,sessions), logs(events,errors), config]
@Monitor
    database: [users, logs]

# PostgreSQL database
PostgreSQL(host="10.0.0.5:5432",user="admin",pass="s3cr3t",database="main",name="primary_pg")
@Init
    init: [orders(line_items), customers]
@Monitor
    database: [orders, customers]

# MySQL database
Mysql(host="db.internal:3306",user="root",pass="rootpass",database="analytics",name="analytics_db")
@Observe
    database: [events, aggregates, reports]
```

### Configuration Syntax

- **Container Declaration**: `DatabaseType(param="value",name="container_name")`
- **@Init Section**: Defines databases and tables to initialize
- **@Monitor/@Observe Section**: Defines databases to track for changes

Supported database types:
- `Sqlite(path="...",name="...")`
- `PostgreSQL(host="...",user="...",pass="...",database="...",name="...")`
- `Mysql(host="...",user="...",pass="...",database="...",name="...")`

## Usage

### Initialize a Repository

```bash
# Initialize with default config
dbit init --config=config.dbio --author="Your Name"

# Initialize with custom author
dbit init --config=config.dbio --author="John Doe"
```

This creates a `.DBit` directory with the repository structure and stores the configuration.

### Add Database Entities

Stage database entities for commit:

```bash
# Add schema for specific tables
dbit add SCHEMA=table1,table2

# Add data for specific tables
dbit add DATA=table1,table2

# Add all tables (using .)
dbit add SCHEMA=. DATA=.

# Add users
dbit add USER=all

# Add indexes
dbit add INDEX=table1,table2

# Add entire tables (schema + data)
dbit add TABLE=table1,table2

# Specify container when multiple exist
dbit add --container=primary_pg SCHEMA=orders
```

### Commit Changes

```bash
# Commit with a message
dbit commit "Added orders table schema"

# Commit with default message
dbit commit
```

### Branch Management

```bash
# List all branches
dbit branch

# Create a new branch
dbit branch feature-branch

# Create and switch to a new branch
dbit branch -M feature-branch

# Switch to an existing branch
dbit branch -S main
```

### Checkout

Switch branches and restore database state:

```bash
# Checkout a branch
dbit checkout feature-branch
```

This restores files and database entities to the state of the specified branch.

### Status

Check the current state:

```bash
dbit status
```

Shows:
- Current branch
- Last commit
- Staged files
- Staged database entities

### Push/Pull

Move changes between branches:

```bash
# Push changes from one branch to another
dbit push feature-branch main

# Pull changes from one branch to another
dbit pull main feature-branch
```

### Diff

View differences:

```bash
# View database container differences
dbit diff --db primary_pg
```

### Debug Mode

Enable debug output:

```bash
dbit -d init --config=config.dbio
dbit add -d SCHEMA=.
```

### Help

```bash
dbit -h
dbit --help
```

## Examples

### Complete Workflow

```bash
# 1. Initialize repository
dbit init --config=config.dbio --author="Alice"

# 2. Add initial schema
dbit add SCHEMA=users,products

# 3. Commit
dbit commit "Initial schema"

# 4. Create a feature branch
dbit branch -M add-orders

# 5. Add new table schema
dbit add SCHEMA=orders

# 6. Commit the change
dbit commit "Added orders table"

# 7. Switch back to main
dbit branch -S main

# 8. Pull the feature changes
dbit pull add-orders main

# 9. Check status
dbit status
```

### Multi-Container Workflow

```bash
# Add schema from specific container
dbit add --container=local_cache SCHEMA=users
dbit add --container=primary_pg SCHEMA=orders

# Commit both
dbit commit "Added schemas from multiple containers"

# View status
dbit status
```

### Database Migration Workflow

```bash
# 1. Branch for migration
dbit branch -M migration-v2

# 2. Add current schema
dbit add SCHEMA=.

# 3. Commit baseline
dbit commit "Baseline schema before migration"

# 4. Apply migration to database
# (Apply your SQL migration manually)

# 5. Add new schema
dbit add SCHEMA=.

# 6. Commit migration
dbit commit "Applied migration v2"

# 7. Switch back to main
dbit branch -S main
```

## Repository Structure

After initialization, DBit creates the following structure:

```
.DBit/
├── HEAD                    # Current branch reference
├── config.json             # Repository configuration
├── objects/                # Content-addressable object storage
│   ├── blobs/             # File contents
│   ├── trees/             # Directory structures
│   ├── commits/           # Commit objects
│   └── db_entities/       # Database entity objects
├── refs/                   # References
│   └── heads/             # Branch references
├── staging                 # Staged files
└── staging_db             # Staged database entities
```

## Advanced Usage

### .DBignore File

Create a `.DBignore` file to exclude certain database entities from tracking:

```
# Example .DBignore
temp_*
test_*
```

### Multiple Database Types

DBit can manage heterogeneous database environments in a single repository, allowing you to:

- Track SQLite for local development
- Track PostgreSQL for staging
- Track MySQL for production

All within the same version control workflow.

## License

This project is licensed under GPL-3.0-only. See the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please ensure your code compiles with `cargo check` and follows the existing code style.

## Troubleshooting

### "DBit not initialized"
Run `dbit init` first to initialize the repository.

### "Container not found"
Ensure the container name matches your `config.dbio` file.

### "Failed to connect to DB"
Check your database credentials in the configuration and ensure the database is accessible.

### "Nothing to commit"
Use `dbit add` to stage database entities before committing.
````

### `src/cmnds/Add.rs`

- 15,369 bytes; 337 lines; SHA-256 `a011447983923d8d24ba9ca37b7bf434f062edb19b9f978a09d5781432ee32ad`.

```rust
pub mod add{
    use std::path::PathBuf;
    use crate::obj::db_entities::db_entities::{DBEntity, EntityType, store_db_entity};
    use crate::cmnds::Init::init::DBContainer;
    use crate::fs_abs::database::database::{Database, DatabaseType, create_database};

    #[derive(Debug, Clone)]
    enum AddTarget {
        Schema(Vec<String>),
        Data(Vec<String>),
        User(Vec<String>),
        Index(Vec<String>),
        Table(Vec<String>),
    }

    fn parse_add_args(args: &Vec<String>) -> (Option<String>, Vec<AddTarget>) {
        let mut container_name = None;
        let mut targets = Vec::new();

        for arg in args {
            if arg.starts_with("--container=") || arg.starts_with("--cont=") {
                container_name = Some(arg[arg.find("=").unwrap()+1..].to_string());
            } else if arg.contains("=") {
                let parts: Vec<&str> = arg.splitn(2, "=").collect();
                if parts.len() == 2 {
                    let entity_type = parts[0].to_uppercase();
                    let values = if parts[1] == "." {
                        vec![".".to_string()]
                    } else {
                        parts[1].split(",").map(|s| s.trim().to_string()).collect()
                    };

                    let target = match entity_type.as_str() {
                        "SCHEMA" => AddTarget::Schema(values),
                        "DATA" => AddTarget::Data(values),
                        "USER" => AddTarget::User(values),
                        "INDEX" => AddTarget::Index(values),
                        "TABLE" => AddTarget::Table(values),
                        _ => continue,
                    };
                    targets.push(target);
                }
            }
        }

        (container_name, targets)
    }

    fn load_config() -> crate::cmnds::Init::init::DB_conf {
        let config_path = PathBuf::from(".DBit/config.json");
        if !config_path.exists() {
            panic!("DBit not initialized");
        }
        let config_content = std::fs::read_to_string(config_path).unwrap();
        let config: crate::cmnds::Init::init::DB_conf = serde_json::from_str(&config_content).unwrap();
        config
    }

    fn get_container<'a>(containers: &'a Vec<DBContainer>, name: &str) -> Option<&'a DBContainer> {
        containers.iter().find(|c| c.name == name)
    }

    fn extract_schema(db: &mut Box<dyn Database>, table_name: &str, db_type: &DatabaseType) -> String {
        match db_type {
            DatabaseType::SQLite => {
                let query = format!("SELECT sql FROM sqlite_master WHERE type='table' AND name='{}'", table_name);
                if let Ok(results) = db.query(&query) {
                    if let Some(row) = results.first() {
                        if let Some(sql) = row.get("sql") {
                            return sql.clone();
                        }
                    }
                }
                format!("Unable to extract schema {}", table_name)
            }
            DatabaseType::MySQL => {
                let query = format!("SHOW CREATE TABLE {}", table_name);
                if let Ok(results) = db.query(&query) {
                    if let Some(row) = results.first() {
                        if let Some(create_table) = row.get("Create Table") {
                            return create_table.clone();
                        }
                    }
                }
                format!("Unable to extract schema {}", table_name)
            }
            DatabaseType::PostgreSQL => {
                let query = format!("SELECT column_name, data_type, is_nullable, column_default FROM information_schema.columns WHERE table_name = '{}' ORDER BY ordinal_position",table_name);
                if let Ok(results) = db.query(&query) {
                    let mut columns = Vec::new();
                    for row in results {
                        let col_name = row.get("column_name").unwrap_or(&"unknown".to_string()).clone();
                        let data_type = row.get("data_type").unwrap_or(&"text".to_string()).clone();
                        let nullable = row.get("is_nullable").unwrap_or(&"YES".to_string()).clone();
                        let default = row.get("column_default").unwrap_or(&"".to_string()).clone();
                        let col_def = if nullable == "NO" {
                            format!("{} {} NOT NULL DEFAULT {}", col_name, data_type, default)
                        } else {
                            format!("{} {} DEFAULT {}", col_name, data_type, default)
                        };
                        columns.push(col_def);
                    }
                    if !columns.is_empty() {
                        return format!("CREATE TABLE {} (\n  {}\n);", table_name, columns.join(",\n  "));
                    }
                }
                format!("Unable to extract schema {}", table_name)
            }
        }
    }

    fn extract_data(db: &mut Box<dyn Database>, table_name: &str) -> String {
        let query = format!("SELECT * FROM {}", table_name);
        if let Ok(results) = db.query(&query) {
            serde_json::to_string(&results).unwrap_or_else(|_| "[]".to_string())
        } else {
            "[]".to_string()
        }
    }

    fn extract_users(db: &mut Box<dyn Database>, db_type: &DatabaseType) -> String {
        match db_type {
            DatabaseType::SQLite => {
                if let Ok(results) = db.query("SELECT * FROM sqlite_master WHERE type='table'") {
                    serde_json::to_string(&results).unwrap_or_else(|_| "[]".to_string())
                } else {
                    "[]".to_string()
                }
            }
            DatabaseType::MySQL => {
                let query = "SELECT user, host FROM mysql.user";
                if let Ok(results) = db.query(query) {
                    serde_json::to_string(&results).unwrap_or_else(|_| "[]".to_string())
                } else {
                    "[]".to_string()
                }
            }
            DatabaseType::PostgreSQL => {
                let query = "SELECT usename, usecreatedb, usesuper FROM pg_user";
                if let Ok(results) = db.query(query) {
                    serde_json::to_string(&results).unwrap_or_else(|_| "[]".to_string())
                } else {
                    "[]".to_string()
                }
            }
        }
    }

    fn extract_indexes(db: &mut Box<dyn Database>, table_name: &str, db_type: &DatabaseType) -> String {
        match db_type {
            DatabaseType::SQLite => {
                let query = format!("SELECT * FROM sqlite_master WHERE type='index' AND tbl_name='{}'", table_name);
                if let Ok(results) = db.query(&query) {
                    serde_json::to_string(&results).unwrap_or_else(|_| "[]".to_string())
                } else {
                    "[]".to_string()
                }
            }
            DatabaseType::MySQL => {
                let query = format!("SHOW INDEX FROM {}", table_name);
                if let Ok(results) = db.query(&query) {
                    serde_json::to_string(&results).unwrap_or_else(|_| "[]".to_string())
                } else {
                    "[]".to_string()
                }
            }
            DatabaseType::PostgreSQL => {
                let query = format!(
                    "SELECT indexname, indexdef FROM pg_indexes WHERE tablename = '{}'",
                    table_name
                );
                if let Ok(results) = db.query(&query) {
                    serde_json::to_string(&results).unwrap_or_else(|_| "[]".to_string())
                } else {
                    "[]".to_string()
                }
            }
        }
    }

    fn get_all_tables(db: &mut Box<dyn Database>, db_type: &DatabaseType) -> Vec<String> {
        let mut tables = Vec::new();
        let query = match db_type {
            DatabaseType::SQLite => {"SELECT name FROM sqlite_master WHERE type='table'"}
            DatabaseType::MySQL => {"SHOW TABLES"}
            DatabaseType::PostgreSQL => {"SELECT tablename FROM pg_tables WHERE schemaname = 'public'"}
        };
        
        if let Ok(results) = db.query(query) {
            for row in results {
                let table_name = match db_type {
                    DatabaseType::SQLite => row.get("name").cloned(),
                    DatabaseType::MySQL => row.values().next().cloned(),
                    DatabaseType::PostgreSQL => row.get("tablename").cloned(),
                };
                if let Some(name) = table_name {
                    tables.push(name);
                }
            }
        }
        tables
    }

    pub fn add_cmnd(args: Vec<String>, _db_ignore: Option<Vec<String>>){
        let (container_name, targets) = parse_add_args(&args);
        if targets.is_empty() {
            println!("Usage: dbit add [SCHEMA|DATA|USER|INDEX|TABLE]=elem1,elem2,... ");
            println!("Example: dbit add SCHEMA=table1,table2 DATA=table1,table2 USER=user1,user2 INDEX=. TABLE=table1,table2");
            return;
        }
        let config = load_config();

        let container = if let Some(name) = container_name {
            get_container(&config.containers, &name).expect(&format!("Container '{}' not found", name))
        } else if config.containers.len() == 1 {
            &config.containers[0]
        } else {
            println!("Multiple containers found. Specify --container=<name>");
            for c in &config.containers {
                println!("  - {}", c.name);
            }
            return;
        };

        let mut db: Box<dyn Database> = create_database(container.db_type.clone());
        let username = container.user.as_deref().unwrap_or("");
        let password = [REDACTED]"");
        let ip_str = match container.db_type {
            DatabaseType::SQLite => {container.path.as_deref().unwrap_or(".").to_string()}
            _ => container.host.as_deref().unwrap_or("localhost").to_string()
        };
        let db_name = match container.db_type {
            DatabaseType::SQLite => {container.path.as_deref().and_then(|p| std::path::Path::new(p).file_stem()).and_then(|s| s.to_str()).unwrap_or("db").to_string()}
            _ => container.database.as_deref().unwrap_or("").to_string()
        };
        
        if let Err(e) = db.connect(username, password, &ip_str, &db_name) {
            println!("Failed to connect to DB: {}", e);
            return;
        }

        let mut staged_entities: Vec<DBEntity> = Vec::new();
        let all_tables = get_all_tables(&mut db, &container.db_type);

        for target in targets {
            match target {
                AddTarget::Schema(tables) => {
                    let tables_to_add = if tables.contains(&".".to_string()) {
                        all_tables.clone()
                    } else {
                        tables
                    };

                    for table in tables_to_add {
                        let schema = extract_schema(&mut db, &table, &container.db_type);
                        let entity = DBEntity {container_name: container.name.clone(),entity_type: EntityType::Schema,name: table.clone(),content: schema,metadata: None};
                        let hash = store_db_entity(&entity);
                        staged_entities.push(entity);
                        println!("Added SCHEMA: {}", table);
                    }
                },
                AddTarget::Data(tables) => {
                    let tables_to_add = if tables.contains(&".".to_string()) {
                        all_tables.clone()
                    } else {
                        tables
                    };
                    for table in tables_to_add {
                        let data = extract_data(&mut db, &table);
                        let entity = DBEntity {container_name: container.name.clone(),entity_type: EntityType::Data,name: table.clone(),content: data,metadata: None};
                        let hash = store_db_entity(&entity);
                        staged_entities.push(entity);
                        println!("Added DATA for table: {}", table);
                    }
                }
                AddTarget::User(users) => {
                    let users_to_add = if users.contains(&".".to_string()) {
                        vec!["all".to_string()]
                    } else {
                        users
                    };

                    for user in users_to_add {
                        let user_data = extract_users(&mut db, &container.db_type);
                        let entity = DBEntity {container_name: container.name.clone(),entity_type: EntityType::User,name: user.clone(),content: user_data,metadata: None};
                        let hash = store_db_entity(&entity);
                        staged_entities.push(entity);
                        println!("Added User : {}", user);
                    }
                }
                AddTarget::Index(tables) => {
                    let tables_to_add = if tables.contains(&".".to_string()) {
                        all_tables.clone()
                    } else {
                        tables
                    };

                    for table in tables_to_add {
                        let indexes = extract_indexes(&mut db, &table, &container.db_type);
                        let entity = DBEntity {container_name: container.name.clone(),entity_type: EntityType::Index,name: table.clone(),content: indexes,metadata: None};
                        let hash = store_db_entity(&entity);
                        staged_entities.push(entity);
                        println!("Added INDEX for table: {}", table);
                    }
                }
                AddTarget::Table(tables) => {
                    let tables_to_add = if tables.contains(&".".to_string()) {
                        all_tables.clone()
                    } else {
                        tables
                    };
                    for table in tables_to_add {
                        let schema = extract_schema(&mut db, &table, &container.db_type);
                        let data = extract_data(&mut db, &table);
                        let schema_entity = DBEntity {container_name: container.name.clone(),entity_type: EntityType::Schema,name: table.clone(),content: schema,metadata: None};
                        let schema_hash = store_db_entity(&schema_entity);
                        staged_entities.push(schema_entity);

                        let data_entity = DBEntity {container_name: container.name.clone(),entity_type: EntityType::Data,name: table.clone(),content: data,metadata: None};

                        let data_hash = store_db_entity(&data_entity);
                        staged_entities.push(data_entity);

                        println!("Added Schama and Data for Table: {}", table);
                    }
                }
            }
        }

        let staging_path = PathBuf::from(".DBit").join("staging_db");
        let serialized = serde_json::to_string(&staged_entities).unwrap();
        std::fs::write(staging_path, serialized).unwrap();

        println!("Staged {} entities", staged_entities.len());
    }

}
```

### `src/cmnds/Branch.rs`

- 2,400 bytes; 59 lines; SHA-256 `fc9bd917cc814892d20ac2061ad7ca562980ee5fca552d9d075407e0d6da3157`.

```rust
pub mod branch{
    use crate::obj::ref_storage::ref_storage;

    pub fn branch_cmnd(args: Vec<String>){
        if args.is_empty(){
            let all_brnch = ref_storage::list_branches();
            let curr = ref_storage::get_current_branch();
            
            println!("Branches: ");
            for branch in all_brnch {
                if branch == curr {
                    println!("  {} <- Current", branch);
                } else {
                    println!("  {}", branch);
                }
            }
        } else {
            let branch = &args[0];
            if args.len() >= 2 {
                if matches!(&args[0][..],"-M"|"-m") {
                    let n_name = &args[1];
                    if ref_storage::branch_exists(n_name) {
                        println!("Branch '{}' exists", n_name);
                    } else {
                        let curr = ref_storage::get_current_branch();
                        let curr_hash = ref_storage::get_branch_hash(&curr);
                        ref_storage::create_branch(n_name);
                        if let Some(hash) = curr_hash {
                            ref_storage::set_branch_hash(n_name, &hash);
                        }
                        println!("Branch '{}' created", n_name);
                    }
                }
                else if matches!(&args[0][..],"-S"|"-s"|"-c"|"-C") {
                    let trgt = &args[1];
                    if ref_storage::branch_exists(trgt) {
                        ref_storage::set_head(&format!("refs/heads/{}", trgt));
                        println!("Switched to '{}' branch", trgt);
                    } else {
                        println!("Branch '{}' does not exist", trgt);
                    }
                }
            } else {
                if ref_storage::branch_exists(branch) {
                    println!("Branch '{}' exists", branch);
                } else {
                    let curr = ref_storage::get_current_branch();
                    let curr_hash = ref_storage::get_branch_hash(&curr);
                    ref_storage::create_branch(branch);
                    if let Some(hash) = curr_hash {
                        ref_storage::set_branch_hash(branch, &hash);
                    }
                    println!("Branch '{}' created", branch);
                }
            }
        }
    }

}
```

### `src/cmnds/Checkout.rs`

- 3,350 bytes; 71 lines; SHA-256 `f75d21c52021eb9d0a7263c9559d93b3402a5c3b129d4f9fa456ff87116c83a7`.

```rust
pub mod checkout{
    use crate::obj::db_entities::db_entities::{EntityType, get_snapshot};
use crate::obj::ref_storage::ref_storage;
    use crate::obj::commit::commit::get_commit;
    use crate::obj::tree::tree::get_tree;
    use crate::obj::blob::blob::get_blob;

    pub fn checkout_cmnd(args: Vec<String>){
        if args.is_empty() {
            println!("Usage: dbit checkout <branch_name>");
            return;
        }
        let branch_name = &args[0];
        if !ref_storage::branch_exists(branch_name) {
            println!("Branch '{}' does not exist", branch_name);
            return;
        }

        let branch_hash = ref_storage::get_branch_hash(branch_name);
        
        if let Some(hash) = branch_hash {
            if hash.is_empty() {
                println!("Branch '{}' has no commits", branch_name);
                ref_storage::set_head(&format!("refs/heads/{}", branch_name));
                println!("Switched to branch '{}'", branch_name);
                return;
            }

            if let Some(commit) = get_commit(&hash) {
                if let Some(tree) = get_tree(&commit.tree_hash) {
                    for entry in tree.entries {
                        if entry.path.starts_with(".DBit/containers/") && entry.path.ends_with(".dbsnp") {
                            if let Some(snapshot) = get_snapshot(&entry.hash) {
                                println!("Restoring database container: {}", snapshot.container_name);
                                for entity in snapshot.entities {
                                    match entity.entity_type {
                                        EntityType::Schema => {
                                            println!("  Schema for table: {}", entity.name);
                                        }
                                        EntityType::Data => {
                                            println!("  Data for table: {}", entity.name);
                                        }
                                        EntityType::User => {
                                            println!("  User metadata: {}", entity.name);
                                        }
                                        EntityType::Index => {
                                            println!("  Index for table: {}", entity.name);
                                        }
                                        EntityType::Table => {
                                            println!("  Schema & data: {}", entity.name);
                                        }
                                    }
                                }
                            }
                        } else if let Some(content) = get_blob(&entry.hash) {
                            std::fs::write(&entry.path, content).unwrap();
                            println!("Restored: {}", entry.path);
                        }
                    }
                }
            }
            
            ref_storage::set_head(&format!("refs/heads/{}", branch_name));
            println!("Switched to branch '{}' and restored files/database entities", branch_name);
        } else {
            ref_storage::set_head(&format!("refs/heads/{}", branch_name));
            println!("Switched to branch '{}'", branch_name);
        }
    }

}
```

### `src/cmnds/Commit.rs`

- 3,893 bytes; 104 lines; SHA-256 `0c5c7e426d4baab26cae6231c2943065f85289101d9315cb7fe21b5c0896c7c5`.

```rust
pub mod commit{
    use std::collections::HashMap;
    use std::path::PathBuf;
    use crate::obj::tree::tree::{TreeEntry, create_tree};
    use crate::obj::commit::commit::{create_commit};
    use crate::obj::ref_storage::ref_storage;
    use crate::obj::db_entities::db_entities::{DBSnapshot, store_snapshot};

    pub fn commit_cmnd(args: Vec<String>){
        let message = if args.is_empty() {
            "Default commit message"
        } else {
            &args[0]
        };

        let staging_path = PathBuf::from(".DBit/staging");
        let staging_db_path = PathBuf::from(".DBit/staging_db");
        
        let has_files = staging_path.exists();
        let has_db_entities = staging_db_path.exists();

        if !has_files && !has_db_entities {
            println!("Nothing to commit. Use 'dbit add' to stage files or database entities.");
            return;
        }

        let mut tree_entries: Vec<TreeEntry> = Vec::new();
        let mut db_snapshots: Vec<String> = Vec::new();

        if has_files {
            let staged_content = std::fs::read_to_string(&staging_path).unwrap();
            let staged_files: HashMap<String, String> = serde_json::from_str(&staged_content).unwrap();

            if !staged_files.is_empty() {
                for (path, hash) in staged_files {
                    tree_entries.push(TreeEntry {
                        path,
                        hash,
                        mode: "100644".to_string(),
                    });
                }
            }
        }

        if has_db_entities {
            let staged_content = std::fs::read_to_string(&staging_db_path).unwrap();
            let staged_entities: Vec<crate::obj::db_entities::db_entities::DBEntity> = serde_json::from_str(&staged_content).unwrap();

            if !staged_entities.is_empty() {
                let mut container_entities: HashMap<String, Vec<crate::obj::db_entities::db_entities::DBEntity>> = HashMap::new();
                
                for entity in staged_entities {
                    container_entities.entry(entity.container_name.clone())
                        .or_insert_with(Vec::new)
                        .push(entity);
                }

                for (container_name, entities) in container_entities {
                    let snapshot = DBSnapshot {
                        container_name: container_name.clone(),
                        entities,
                    };
                    let snapshot_hash = store_snapshot(&snapshot);
                    db_snapshots.push(snapshot_hash.clone());
                    
                    tree_entries.push(TreeEntry {
                        path: format!(".DBit/containers/{}.dbsnp", container_name),
                        hash: snapshot_hash,
                        mode: "100644".to_string(),
                    });
                }
            }
        }

        if tree_entries.is_empty() {
            println!("Nothing to commit.");
            return;
        }

        let tree_hash = create_tree(tree_entries);
        
        let current_branch = ref_storage::get_current_branch();
        let parent_hash = ref_storage::get_branch_hash(&current_branch);
        
        let author = std::env::var("USER").unwrap_or_else(|_| "unknown".to_string());
        let commit_hash = create_commit(&tree_hash, parent_hash, message, &author);
        
        ref_storage::set_branch_hash(&current_branch, &commit_hash);
        
        if has_files {
            std::fs::write(&staging_path, "{}").unwrap();
        }
        if has_db_entities {
            std::fs::write(&staging_db_path, "{}").unwrap();
        }
        
        println!("Committed: {}", commit_hash);
        println!("Tree: {}", tree_hash);
        if !db_snapshots.is_empty() {
            println!("Database snapshots: {}", db_snapshots.len());
        }
    }

}
```

### `src/cmnds/Diff.rs`

- 2,241 bytes; 54 lines; SHA-256 `8e0d680c125e0867b02c79f64f603797680d39c9179f2b7135a1a6c417033c34`.

```rust
pub mod diff{
    use std::path::Path;
    use crate::obj::ref_storage::ref_storage;
    use crate::obj::commit::commit::get_commit;
    use crate::obj::tree::tree::get_tree;
    use crate::obj::blob::blob::get_blob;
    use crate::obj::db_entities::db_entities::get_snapshot;

    pub fn diff_cmnd(args: Vec<String>){
        if args.is_empty() {
            println!("Usage: dbit diff --db <container_name>");
            return;
        }

        if args[0] == "--db" {
            let container_name = if args.len() > 1 {
                &args[1]
            } else {
                println!("Usage: dbit diff --db <container_name>");
                return;
            };

            let current_branch = ref_storage::get_current_branch();
            let branch_hash = ref_storage::get_branch_hash(&current_branch);
            if let Some(hash) = branch_hash {
                if !hash.is_empty() {
                    if let Some(commit) = get_commit(&hash) {
                        if let Some(tree) = get_tree(&commit.tree_hash) {
                            let snapshot_path = format!(".DBit/containers/{}.snapshot", container_name);
                            
                            for entry in tree.entries {
                                if entry.path == snapshot_path {
                                    if let Some(snapshot) = get_snapshot(&entry.hash) {
                                        println!("Database container: {}", snapshot.container_name);
                                        println!("Entities in commit:");
                                        for entity in &snapshot.entities {
                                            println!("  - {:?}: {}", entity.entity_type, entity.name);
                                        }
                                        return;
                                    }
                                }
                            }
                            println!("Container '{}' not found in last commit", container_name);
                            return;
                        }
                    }
                }
            }
            println!("No commits found for comparison");
            return;
        }
    }

}
```

### `src/cmnds/Init.rs`

- 10,869 bytes; 275 lines; SHA-256 `21f5c8cecd28a2f3243056921b3a7e7517d4078a4e3c8ad01d199c07fdd281fe`.

```rust
pub mod init{
    use std::{collections::HashMap, fs};
    use serde::{Serialize, Deserialize};
    use crate::fs_abs::{Fs_basic::fs_basic::cwd_contains, database::database::DatabaseType};

    #[derive(Debug,Clone,Serialize,Deserialize,PartialEq, Eq,Hash)]
    pub struct DBContainer {
        pub name: String,
        pub db_type: DatabaseType,
        pub path: Option<String>,
        pub host: Option<String>,
        pub user: Option<String>,
        pub pass: Option<String>,
        pub database: Option<String>,
    }

    #[derive(Debug,Clone,Serialize,Deserialize)]
    pub struct DB_conf{
        pub containers: Vec<DBContainer>,
        pub author: String,
        pub inits: HashMap<DBContainer, Vec<Inits>>,
        pub monitors: HashMap<DBContainer, Vec<String>>,
    }

    #[derive(Debug,Clone,Serialize,Deserialize)]
    pub enum Inits{
        Database(String),
        Table(String,String)
    }

    impl DB_conf{
        pub fn new(author: Option<String>) -> Self{
            Self {
                containers: vec![],
                author: author.unwrap_or("unknown".to_string()),
                inits: HashMap::new(),
                monitors: HashMap::new(),
            }
        }
    }

    pub enum Header{
        Init,
        Monitor
    }

    /// (`path="",name="x"`)
    /// (`d1(t1),d2(t2,t3),d3`).
    fn split_top_level(s: &str, delim: char) -> Vec<String> {
        let mut parts = Vec::new();
        let mut current = String::new();
        let mut in_quotes = false;
        let mut depth: i32 = 0;
        for c in s.chars() {
            match c {
                '"' => {
                    in_quotes = !in_quotes;
                    current.push(c);
                }
                '(' | '[' if !in_quotes => {
                    depth += 1;
                    current.push(c);
                }
                ')' | ']' if !in_quotes => {
                    depth -= 1;
                    current.push(c);
                }
                c if c == delim && !in_quotes && depth == 0 => {
                    parts.push(current.clone());
                    current.clear();
                }
                _ => current.push(c),
            }
        }
        if !current.trim().is_empty() {
            parts.push(current);
        }
        parts
    }

    fn strip_quotes(s: &str) -> String {
        let s = s.trim();
        if s.len() >= 2 && s.starts_with('"') && s.ends_with('"') {
            s[1..s.len() - 1].to_string()
        } else {
            s.to_string()
        }
    }

    /// Parses a container declaration line like:
    /// `PostgreSQL(host="",user="",pass="",database="",name="ident2")`
    fn parse_container_line(line: &str) -> DBContainer {
        let line = line.trim();
        let open = line.find('(').unwrap_or_else(|| {
            panic!("Malformed config: expected '(' in container declaration '{}'", line)
        });
        let close = line.rfind(')').unwrap_or_else(|| {
            panic!("Malformed config: expected ')' in container declaration '{}'", line)
        });

        let type_name = line[..open].trim().to_lowercase();
        let db_type = match type_name.as_str() {
            "sqlite" => DatabaseType::SQLite,
            "postgresql" | "postgres" => DatabaseType::PostgreSQL,
            "mysql" => DatabaseType::MySQL,
            _ => panic!("Malformed config: unsupported database type '{}'", type_name),
        };

        let args_str = &line[open + 1..close];
        let mut fields: HashMap<String, String> = HashMap::new();
        for part in split_top_level(args_str, ',') {
            let part = part.trim();
            if part.is_empty() { continue; }
            let eq = part.find('=').unwrap_or_else(|| {
                panic!("Malformed config: expected '=' in field '{}'", part)
            });
            let key = part[..eq].trim().to_lowercase();
            let value = strip_quotes(&part[eq + 1..]);
            fields.insert(key, value);
        }

        let name = fields.remove("name").unwrap_or_else(|| {
            panic!("Malformed config: container missing 'name' field in '{}'", line)
        });

        let host = fields.remove("host").or_else(|| fields.remove("ip_port"));

        DBContainer {name,db_type,path: fields.remove("path").filter(|s| !s.is_empty()),host: host.filter(|s| !s.is_empty()),user: fields.remove("user").filter(|s| !s.is_empty()),pass: fields.remove("pass").filter(|s| !s.is_empty()),database: fields.remove("database").filter(|s| !s.is_empty())}
    }

    /// Splits key: value into (key, value)
    fn split_key_value(line: &str) -> (String, String) {
        let idx = line.find(':').unwrap_or_else(|| {
            panic!("Malformed config: expected ':' in '{}'", line)
        });
        (line[..idx].trim().to_lowercase(), line[idx + 1..].trim().to_string())
    }

    fn parse_bracket_list(value: &str) -> Vec<String> {
        let value = value.trim();
        if !value.starts_with('[') || !value.ends_with(']') {
            panic!("Malformed config: expected a '[...]' list, got '{}'", value);
        }
        let inner = &value[1..value.len() - 1];
        split_top_level(inner, ',').into_iter().map(|s| s.trim().to_string()).filter(|s| !s.is_empty()).collect()
    }

    fn parse_init_line(line: &str, container: &DBContainer, conf: &mut DB_conf) {
        let (key, value) = split_key_value(line);
        match key.as_str() {
            "init" => {
                let entry = conf.inits.entry(container.clone()).or_insert_with(Vec::new);
                for item in parse_bracket_list(&value) {
                    if let Some(open) = item.find('(') {
                        let close = item.rfind(')').unwrap_or_else(|| {
                            panic!("Malformed config: expected ')' in init entry '{}'", item)
                        });
                        let db_name = item[..open].trim().to_string();
                        let tables_str = &item[open + 1..close];
                        entry.push(Inits::Database(db_name.clone()));
                        for table in split_top_level(tables_str, ',') {
                            let table = table.trim();
                            if !table.is_empty() {
                                entry.push(Inits::Table(db_name.clone(), table.to_string()));
                            }
                        }
                    } else {
                        entry.push(Inits::Database(item));
                    }
                }
            }
            other => panic!("Malformed config: unsupported key '{}' under @Init", other),
        }
    }

    fn parse_monitor_line(line: &str, container: &DBContainer, conf: &mut DB_conf) {
        let (key, value) = split_key_value(line);
        match key.as_str() {
            "database" => {
                let entry = conf.monitors.entry(container.clone()).or_insert_with(Vec::new);
                for item in parse_bracket_list(&value) {
                    entry.push(item);
                }
            }
            other => panic!("Malformed config: unsupported key '{}' under @Monitor", other),
        }
    }

    fn parse_config_file(config_path: &str) -> DB_conf {
        let config_content = fs::read_to_string(config_path).unwrap_or_else(|_| {
            panic!("Config file not found: {}", config_path)
        });
        let mut conf = DB_conf::new(Some("unknown".to_string()));
        let mut header: Option<Header> = None;
        let mut curr_container: Option<DBContainer> = None;

        for raw_line in config_content.lines() {
            let line = raw_line.trim_end();
            if line.trim().is_empty() {
                curr_container = None;
                header = None;
                continue;
            }

            // Indented line -> belongs to the active header + container.
            if raw_line.starts_with(' ') || raw_line.starts_with('\t') || raw_line.starts_with("  ") {
                let trimmed = line.trim();
                let container = curr_container.clone().unwrap_or_else(|| {
                    panic!("Malformed config: indented line with no active container: '{}'", raw_line)
                });
                match &header {
                    Some(Header::Init) => parse_init_line(trimmed, &container, &mut conf),
                    Some(Header::Monitor) => parse_monitor_line(trimmed, &container, &mut conf),
                    None => panic!("Malformed config: indented line with no active header: '{}'", raw_line),
                }
                continue;
            }

            if line.starts_with('@') {
                if curr_container.is_none() {
                    panic!("Malformed config: header '{}' found with no preceding container", line);
                }
                let hr = line.trim_start_matches('@').trim().to_lowercase();
                header = match hr.as_str() {
                    "init" => Some(Header::Init),
                    "monitor" | "observe" => Some(Header::Monitor),
                    _ => panic!("Malformed config: unsupported header '{}'", line),
                };
                continue;
            }

            let container = parse_container_line(line);
            conf.containers.push(container.clone());
            curr_container = Some(container);
            header = None;
        }

        conf
    }

    fn create_dbit_dir(){
        fs::create_dir(".DBit").unwrap();
        std::env::set_current_dir(".DBit").unwrap();
        fs::write("HEAD","refs/heads/main").unwrap();
        fs::create_dir_all("refs/heads").unwrap();
        fs::write("refs/heads/main","").unwrap();
        fs::create_dir("objects").unwrap();
        std::env::set_current_dir("..").unwrap();
    }

    pub fn init_cmnd(args: Vec<String>){
        if cwd_contains(".DBit"){
            panic!("The current Dir is already a DBit Repo");
        }
        let mut config_path = "config.dbio".to_string();
        let mut author = "unknown".to_string();
        for arg in args {
            if arg.starts_with("--config=") || arg.starts_with("--conf=") {
                config_path = arg[arg.find("=").unwrap()+1..].to_string();
            } else if arg.starts_with("--author=") || arg.starts_with("--name=") {
                author = arg[arg.find("=").unwrap()+1..].to_string();
            }
        }
        let mut conf = parse_config_file(&config_path);
        conf.author = author;
        create_dbit_dir();
        let config_serialized = serde_json::to_string_pretty(&conf).unwrap();
        fs::write(".DBit/config.json", config_serialized).unwrap();
        println!("Initialized DBit repo with {} containers", conf.containers.len());
        for container in &conf.containers {
            println!("  - {} ({:?})", container.name, container.db_type);
        }
    }

}
```

### `src/cmnds/mod.rs`

- 134 bytes; 9 lines; SHA-256 `9b15069132e38b47e05cdacf7b919148e489ff97bd38c9113168656b4f248583`.

```rust
pub mod Add;
pub mod Init;
pub mod Pull;
pub mod Push;
pub mod Commit;
pub mod Checkout;
pub mod Diff;
pub mod Status;
pub mod Branch;
```

### `src/cmnds/Pull.rs`

- 1,204 bytes; 45 lines; SHA-256 `7fc048be305ab385a615e4f2eeb5a949734a31a11621a9862212036087938e89`.

```rust
pub mod pull{
    use std::process::exit;

use crate::obj::ref_storage::ref_storage;

    pub fn pull_cmnd(args: Vec<String>){

        if args.is_empty() {
            println!("Usage: dbit pull <src_branch> <trgt_branch>");
            exit(-9);
        }

        let src = &args[0];
        let trgt = if args.len() > 1 {
            &args[1]
        } else {
            println!("Usage: dbit pull <src_branch> <trgt_branch>");
            exit(-10);
        };

        if !ref_storage::branch_exists(src) {
            println!("Src branch '{}' does not exist", src);
            exit(-11);
        }

        if !ref_storage::branch_exists(trgt) {
            println!("Trgt branch '{}' does not exist", trgt);
            exit(-12);
        }

        let source_hash = ref_storage::get_branch_hash(src);

        if let Some(hash) = source_hash {
            if !hash.is_empty() {
                ref_storage::set_branch_hash(trgt, &hash);
                println!("Pulled From: '{}' To: '{}'", src, trgt);
            } else {
                println!("Src '{}' has nothing to pull", src);
            }
        } else {
            println!("Src '{}' has no commits", src);
        }
    }

}
```

### `src/cmnds/Push.rs`

- 1,203 bytes; 43 lines; SHA-256 `9c2ff957572960c98cefb673d8a54617f7257bfb6c86cf1ef27301198d770616`.

```rust
pub mod push{
    use std::process::exit;

use crate::obj::ref_storage::ref_storage;

    pub fn push_cmnd(args: Vec<String>){
        if args.is_empty() {
            eprintln!("Usage: dbit push <src_branch> <trgt_branch>");
            exit(-1);
        }

        let src = &args[0];
        let trgt = if args.len() > 1 {
            &args[1]
        } else {
            eprintln!("Usage: dbit push <src_branch> <trgt_branch>");
            exit(-2);
        };

        if !ref_storage::branch_exists(src) {
            println!("Src branch '{}' does not exist", src);
            exit(-3);
        }
        if !ref_storage::branch_exists(trgt) {
            println!("Trgt branch '{}' does not exist", trgt);
            exit(-4);
        }

        let src_hash = ref_storage::get_branch_hash(src);
        
        if let Some(hash) = src_hash {
            if !hash.is_empty() {
                ref_storage::set_branch_hash(trgt, &hash);
                println!("Pushed From: '{}' To: '{}'", src, trgt);
            } else {
                println!("Src '{}' has nothing to push", src);
            }
        } else {
            println!("Src '{}' has no commits", src);
        }
    }

}
```

### `src/cmnds/Status.rs`

- 2,442 bytes; 66 lines; SHA-256 `6e591d92857ff7d9aa0498b9122c787214c1565af5f49a35997b30a1c7554b59`.

```rust
pub mod status{
    use std::collections::HashMap;
    use std::path::PathBuf;
    use crate::obj::ref_storage::ref_storage;
    use crate::obj::commit::commit::get_commit;

    pub fn status_cmnd(_args: Vec<String>){
        let current_branch = ref_storage::get_current_branch();
        println!("On branch {}", current_branch);
        
        let branch_hash = ref_storage::get_branch_hash(&current_branch);
        
        if let Some(hash) = branch_hash {
            if !hash.is_empty() {
                if let Some(commit) = get_commit(&hash) {
                    println!("Last commit: {}", commit.message);
                    println!("Commit hash: {}", hash);
                }
            } else {
                println!("No commits yet");
            }
        }
        
        let staging_path = PathBuf::from(".DBit/staging");
        let staging_db_path = PathBuf::from(".DBit/staging_db");
        
        let mut has_staged = false;

        if staging_path.exists() {
            let staged_content = std::fs::read_to_string(&staging_path).unwrap();
            let staged_files: HashMap<String, String> = serde_json::from_str(&staged_content).unwrap();
            
            if !staged_files.is_empty() {
                println!("\nStaged files:");
                for file in staged_files.keys() {
                    println!("  {}", file);
                }
                has_staged = true;
            }
        }

        if staging_db_path.exists() {
            let staged_content = std::fs::read_to_string(&staging_db_path).unwrap();
            let staged_entities: Vec<crate::obj::db_entities::db_entities::DBEntity> = serde_json::from_str(&staged_content).unwrap();
            
            if !staged_entities.is_empty() {
                println!("\nStaged database entities:");
                let mut container_counts: HashMap<String, usize> = HashMap::new();
                for entity in &staged_entities {
                    *container_counts.entry(entity.container_name.clone()).or_insert(0) += 1;
                }
                for (container, count) in container_counts {
                    println!("  Container '{}': {} entities", container, count);
                }
                has_staged = true;
            }
        }
        
        if !has_staged {
            println!("\nNothing staged");
        }
        
        println!("\nWorking directory clean");
    }

}
```

### `src/fs_abs/database.rs`

- 13,657 bytes; 304 lines; SHA-256 `b945c5b7994cc66a05e4d893e9e4f5e67ba54589abf506de7acd7521da20e054`.

```rust
pub mod database {
    use std::collections::HashMap;
    use mysql::prelude::Queryable;
    use serde::{Serialize, Deserialize};

    #[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq, Hash)]
    pub enum DatabaseType {
        SQLite,
        MySQL,
        PostgreSQL,
    }

    pub trait Database {
        fn connect(&mut self, username: &str, pass: &str, ip_str: &str, db: &str) -> Result<(), String>;
        fn disconnect(&mut self) -> Result<(), String>;
        fn execute(&mut self, query: &str) -> Result<(), String>;
        fn query(&mut self, query: &str) -> Result<Vec<HashMap<String, String>>, String>;
        fn insert(&mut self, table: &str, data: HashMap<String, String>) -> Result<(), String>;
        fn select(&mut self, table: &str, conditions: Option<HashMap<String, String>>) -> Result<Vec<HashMap<String, String>>, String>;
        fn update(&mut self, table: &str, data: HashMap<String, String>, conditions: HashMap<String, String>) -> Result<(), String>;
        fn delete(&mut self, table: &str, conditions: HashMap<String, String>) -> Result<(), String>;
    }

    pub struct SQLiteDatabase {
        connection: Option<rusqlite::Connection>,
    }

    impl SQLiteDatabase {
        pub fn new() -> Self {
            Self { connection: None }
        }
    }

    impl Database for SQLiteDatabase {
        fn connect(&mut self,_username: &str,_pass: &str,ip_str: &str,db: &str) -> Result<(), String> {
            match rusqlite::Connection::open(format!("{ip_str}/{db}.db")) {
                Ok(conn) => {
                    self.connection = Some(conn);
                    Ok(())
                }
                Err(e) => Err(format!("SQLlite connection error: {}", e))
            }
        }

        fn disconnect(&mut self) -> Result<(), String> {
            self.connection = None;
            Ok(())
        }

        fn execute(&mut self, query: &str) -> Result<(), String> {
            if let Some(conn) = &self.connection {
                conn.execute(query, []).map_err(|e| format!("SQLlite execution error: {}", e))?;
                Ok(())
            } else {
                Err("Not connected to DB".to_string())
            }
        }

        fn query(&mut self, query: &str) -> Result<Vec<HashMap<String, String>>, String> {
            if let Some(conn) = &self.connection {
                let mut stmt = conn.prepare(query).map_err(|e| format!("SQLlite prepare error: {}", e))?;
                let mut rows = stmt.query([]).map_err(|e| format!("SQLlite query error: {}", e))?;
                let mut results = Vec::new();
                while let Some(row) = rows.next().map_err(|e| format!("SQLlite row error: {}", e))? {
                    let mut map = HashMap::new();
                    for i in 0..row.as_ref().column_count() {
                        map.insert(row.as_ref().column_name(i).unwrap_or("").to_string(), row.get(i).unwrap_or_default());
                    }
                    results.push(map);
                }
                Ok(results)
            } else {
                Err("Not connected to DB".to_string())
            }
        }

        fn insert(&mut self, table: &str, data: HashMap<String, String>) -> Result<(), String> {
            let columns: Vec<&str> = data.keys().map(|k| k.as_str()).collect();
            let placeholders: Vec<&str> = vec!["?"; columns.len()];
            let values: Vec<&String> = data.values().collect();
            let query = format!("INSERT INTO {} ({}) VALUES ({})",table,columns.join(", "),placeholders.join(", "));
            
            if let Some(conn) = &self.connection {
                let mut stmt = conn.prepare(&query).map_err(|e| format!("SQLlite execution error: {}", e))?;
                let mut params: Vec<&dyn rusqlite::ToSql> = Vec::new();
                for v in &values {
                    params.push(v);
                }
                stmt.execute(params.as_slice()).map_err(|e| format!("SQLlite execution error: {}", e))?;
                Ok(())
            } else {
                Err("Not connected to DB".to_string())
            }
        }

        fn select(&mut self, table: &str, conditions: Option<HashMap<String, String>>) -> Result<Vec<HashMap<String, String>>, String> {
            let query = if let Some(conds) = conditions {
                let cond: Vec<String> = conds.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();
                format!("SELECT * FROM {} WHERE {}", table, cond.join(" AND "))
            } else {
                format!("SELECT * FROM {}", table)
            };
            
            self.query(&query)
        }

        fn update(&mut self, table: &str, data: HashMap<String, String>, conditions: HashMap<String, String>) -> Result<(), String> {
            let set_clause: Vec<String> = data.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();
            let cond: Vec<String> = conditions.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();            
            let query = format!("UPDATE {} SET {} WHERE {}",table,set_clause.join(", "),cond.join(" AND "));   
            self.execute(&query)
        }

        fn delete(&mut self, table: &str, conditions: HashMap<String, String>) -> Result<(), String> {
            let cond: Vec<String> = conditions.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();
            let query = format!("DELETE FROM {} WHERE {}", table, cond.join(" AND "));
            self.execute(&query)
        }
    }

    pub struct MySQLDatabase {
        connection: Option<mysql::Conn>,
    }

    impl MySQLDatabase {
        pub fn new() -> Self {
            Self { connection: None }
        }
    }

    impl Database for MySQLDatabase {
        fn connect(&mut self,username: &str,pass:&str,ip_port:&str,db: &str) -> Result<(), String> {
            let url = &format!("mysql://{username}:{pass}@{ip_port}/{db}")[..];
            match mysql::Conn::new(url) {
                Ok(conn) => {
                    self.connection = Some(conn);
                    Ok(())
                }
                Err(e) => Err(format!("MySQL connection error: {}", e))
            }
        }

        fn disconnect(&mut self) -> Result<(), String> {
            self.connection = None;
            Ok(())
        }

        fn execute(&mut self, query: &str) -> Result<(), String> {
            if let Some(conn) = &mut self.connection {
                conn.query_drop(query).map_err(|e| format!("MySQL execution error: {}", e))?;
                Ok(())
            } else {
                Err("Not connected to DB".to_string())
            }
        }

        fn query(&mut self, query: &str) -> Result<Vec<HashMap<String, String>>, String> {
            if let Some(conn) = &mut self.connection {
                let mut results = Vec::new();                
                let rows = conn.query_iter(query).map_err(|e| format!("MySQL query error: {}", e))?;
                for row_result in rows {
                    let row = row_result.map_err(|e| format!("MySQL row error: {}", e))?;
                    let mut map = HashMap::new();
                    for (i, column) in row.columns_ref().iter().enumerate() {
                        map.insert(column.name_str().to_string(), row.get(i).unwrap_or_default());
                    }
                    results.push(map);
                }
                Ok(results)
            } else {
                Err("Not connected to DB".to_string())
            }
        }

        fn insert(&mut self, table: &str, data: HashMap<String, String>) -> Result<(), String> {
            let columns: Vec<&str> = data.keys().map(|k| k.as_str()).collect();
            let values: Vec<String> = data.values().cloned().collect();            
            let query = format!("INSERT INTO {} ({}) VALUES ('{}')",table,columns.join(", "),values.join("', '"));
            self.execute(&query)
        }

        fn select(&mut self, table: &str, conditions: Option<HashMap<String, String>>) -> Result<Vec<HashMap<String, String>>, String> {
            let query = if let Some(conds) = conditions {
                let cond: Vec<String> = conds.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();
                format!("SELECT * FROM {} WHERE {}", table, cond.join(" AND "))
            } else {
                format!("SELECT * FROM {}", table)
            };
            
            self.query(&query)
        }

        fn update(&mut self, table: &str, data: HashMap<String, String>, conditions: HashMap<String, String>) -> Result<(), String> {
            let set_clause: Vec<String> = data.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();
            let cond: Vec<String> = conditions.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();
            let query = format!("UPDATE {} SET {} WHERE {}",table,set_clause.join(", "),cond.join(" AND "));
            self.execute(&query)
        }

        fn delete(&mut self, table: &str, conditions: HashMap<String, String>) -> Result<(), String> {
            let cond: Vec<String> = conditions.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();
            let query = format!("DELETE FROM {} WHERE {}", table, cond.join(" AND "));
            self.execute(&query)
        }
    }

    pub struct PostgreSQLDatabase {
        connection: Option<postgres::Client>,
    }

    impl PostgreSQLDatabase {
        pub fn new() -> Self {
            Self { connection: None }
        }
    }

    impl Database for PostgreSQLDatabase {
            fn connect(&mut self,username: &str,pass: &str,ip_str: &str,db: &str) -> Result<(), String> {
            let conn_str = &format!("host={ip_str} user={username} password=[REDACTED] dbname={db}")[..];
            match postgres::Client::connect(conn_str, postgres::NoTls) {
                Ok(client) => {
                    self.connection = Some(client);
                    Ok(())
                }
                Err(e) => Err(format!("PostgreSQL connection error: {}", e))
            }
        }

        fn disconnect(&mut self) -> Result<(), String> {
            self.connection = None;
            Ok(())
        }

        fn execute(&mut self, query: &str) -> Result<(), String> {
            if let Some(client) = &mut self.connection {
                client.execute(query, &[]).map_err(|e| format!("PostgreSQL execution error: {}", e))?;
                Ok(())
            } else {
                Err("Not connected to DB".to_string())
            }
        }

        fn query(&mut self, query: &str) -> Result<Vec<HashMap<String, String>>, String> {
            if let Some(client) = &mut self.connection {
                let mut results = Vec::new();
                for row in client.query(query, &[]).map_err(|e| format!("PostgreSQL query error: {}", e))? {
                    let mut map = HashMap::new();
                    for i in 0..row.len() {
                        if let Some(name) = row.columns().get(i) {
                            map.insert(name.name().to_string(), row.get(i));
                        }
                    }
                    results.push(map);
                }
                Ok(results)
            } else {
                Err("Not connected to DB".to_string())
            }
        }

        fn insert(&mut self, table: &str, data: HashMap<String, String>) -> Result<(), String> {
            let columns: Vec<&str> = data.keys().map(|k| k.as_str()).collect();
            let values: Vec<String> = data.values().cloned().collect();            
            let query = format!("INSERT INTO {} ({}) VALUES ($1)",table,columns.join(", "));
            if let Some(client) = &mut self.connection {
                client.execute(&query, &[&values[0]]).map_err(|e| format!("PostgreSQL execute error: {}", e))?;
                Ok(())
            } else {
                Err("Not connected to DB".to_string())
            }
        }

        fn select(&mut self, table: &str, conditions: Option<HashMap<String, String>>) -> Result<Vec<HashMap<String, String>>, String> {
            let query = if let Some(conds) = conditions {
                let cond: Vec<String> = conds.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();
                format!("SELECT * FROM {} WHERE {}", table, cond.join(" AND "))
            } else {
                format!("SELECT * FROM {}", table)
            };
            self.query(&query)
        }

        fn update(&mut self, table: &str, data: HashMap<String, String>, conditions: HashMap<String, String>) -> Result<(), String> {
            let set_clause: Vec<String> = data.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();
            let cond: Vec<String> = conditions.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();
            let query = format!("UPDATE {} SET {} WHERE {}",table,set_clause.join(", "),cond.join(" AND "));
            self.execute(&query)
        }

        fn delete(&mut self, table: &str, conditions: HashMap<String, String>) -> Result<(), String> {
            let cond: Vec<String> = conditions.iter().map(|(k, v)| format!("{} = '{}'", k, v)).collect();
            let query = format!("DELETE FROM {} WHERE {}", table, cond.join(" AND "));
            self.execute(&query)
        }
    }

    pub fn create_database(db_type: DatabaseType) -> Box<dyn Database> {
        match db_type {
            DatabaseType::SQLite => Box::new(SQLiteDatabase::new()),
            DatabaseType::MySQL => Box::new(MySQLDatabase::new()),
            DatabaseType::PostgreSQL => Box::new(PostgreSQLDatabase::new()),
        }
    }
}
```

### `src/fs_abs/Fs_basic.rs`

- 737 bytes; 32 lines; SHA-256 `e913693ae1f433d9975aff797604650e8b7e98a47a8ceacebcdfc88f7be9a54f`.

```rust
pub mod fs_basic{
    use std::path::PathBuf;


    pub fn cwd_contains(file: &str) -> bool{
        for x in std::fs::read_dir(std::env::current_dir().unwrap()).unwrap(){
            let ent = x.unwrap();
            if ent.file_name() == file{
                return true;
            }
        }
        false
    }

    pub fn dir_contains(file: &str,dir: &str) -> bool{
        for x in std::fs::read_dir(dir).unwrap(){
            let ent = x.unwrap();
            if ent.file_name() == file{
                return true;
            }
        }
        false
    }

    pub fn mk_file(fname: &str,dir: &str){
        let fpath = PathBuf::from(dir).join(fname);
        std::fs::write(fpath,"PLACEHOLDER_HASH").unwrap();
    }



}
```

### `src/fs_abs/mod.rs`

- 36 bytes; 2 lines; SHA-256 `215cc4f055c3551980173d46d061ca430c3c84b8c6c1ef1ffbfd5be10cfa7e6e`.

```rust
pub mod Fs_basic;
pub mod database;
```

### `src/helper.rs`

- 1,789 bytes; 85 lines; SHA-256 `d2c5938c3bad863aaa3168b565b64bc28addda9958726de1ba961d70d54efca6`.

```rust
pub mod Helper{
    use std::process::exit;



    const DBG_STR: &str = "";
    const OK:i32 = 0;
    const ERR:i32 = -1;

    #[derive(Debug,Clone)]
    pub enum Cmnd{
        Init,
        Add,
        Commit,
        Diff,
        Push,
        Pull,
        Checkout,
        Branch,
        Status
    }


    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool,
        pub cmnd: Cmnd,
        pub args: Vec<String>,
        
    }

    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false,cmnd:Cmnd::Init,args:vec![]}
        }

        pub fn Parse_Args(&mut self){
            let args: Vec<String> = std::env::args().collect();
            if args.len() >= 2{
                self.cmnd = match &args[1][..]{
                    "init" => Cmnd::Init,
                    "add" => Cmnd::Add,
                    "commit" => Cmnd::Commit,
                    "diff" => Cmnd::Diff,
                    "push" => Cmnd::Push,
                    "pull" => Cmnd::Pull,
                    "checkout" => Cmnd::Checkout,
                    "branch" => Cmnd::Branch,
                    "status" => Cmnd::Status,
                    _ => {panic!("Invalid Command");}
                }
            }else{
                panic!("Need atleast one CLI arg");
            }

           for i in args.iter().skip(2){
                if i == "-d" || i == "--debug" || i == " --DEBUG" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == " --HELP" || i == "-H"{
                    Help();
                } else{
                    self.args.push(i.to_string());
                }
           } 

        }



    }


    





}
```

### `src/main.rs`

- 1,156 bytes; 34 lines; SHA-256 `6a2377a7e69dc5101f28a5601ad0a62eb37b010e12cc0844642becba8a910c2c`.

```rust
use std::fs;

use crate::{cmnds::{Add::add::add_cmnd, Branch::branch::branch_cmnd, Checkout::checkout::checkout_cmnd, Commit::commit::commit_cmnd, Diff::diff::diff_cmnd, Init::init::init_cmnd, Pull::pull::pull_cmnd, Push::push::push_cmnd, Status::status::status_cmnd}, helper::Helper::{CLI, Cmnd}};

mod helper;
mod cmnds;
mod fs_abs;
mod obj;
fn main() {
    let mut clargs = CLI::new();
    clargs.Parse_Args();

    if clargs.dbg{
        println!("{clargs:?}");
    }

    let db_ignore:Option<Vec<String>> = match fs::read_to_string(".DBignore"){
        Ok(x) => {Some(x.split("\n").map(|y| y.trim().to_string()).collect())},
        Err(_) => {None}
    };

    match clargs.cmnd{
        Cmnd::Init => {init_cmnd(clargs.args)},
        Cmnd::Add => {add_cmnd(clargs.args,db_ignore)},
        Cmnd::Commit => {commit_cmnd(clargs.args)},
        Cmnd::Diff => {diff_cmnd(clargs.args)},
        Cmnd::Push => {push_cmnd(clargs.args)},
        Cmnd::Pull => {pull_cmnd(clargs.args)},
        Cmnd::Checkout => {checkout_cmnd(clargs.args)},
        Cmnd::Branch => {branch_cmnd(clargs.args)},
        Cmnd::Status => {status_cmnd(clargs.args)}
    }

}
```

### `src/obj/blob.rs`

- 1,224 bytes; 41 lines; SHA-256 `985c17463b242ab41b2533a4dbd7de6949702f8c309b359fdabc3befa0390d7d`.

```rust
pub mod blob {
    use rand::Rng;
    use sha2::{Sha256, Digest};
    use std::fs;
    use std::path::PathBuf;

    pub fn compute_hash(fpath: &str, branch: &str) -> String {
        let data = fs::read(fpath).unwrap();
        let l = data.len();
        let salt: u64 = rand::random();        
        let mut hasher = Sha256::new();
        hasher.update(l.to_be_bytes());
        hasher.update(branch.as_bytes());
        hasher.update(salt.to_be_bytes());
        hasher.update(&data);
        hex::encode(hasher.finalize())
    }

    pub fn store_blob(fpath: &str, branch: &str) -> String {
        let hash = compute_hash(fpath, branch);
        let obj_path = PathBuf::from(".DBit/objects").join(&hash);        
        if !obj_path.exists() {
            let content = fs::read(fpath).unwrap();
            fs::write(obj_path, content).unwrap();
        }
        hash
    }

    pub fn stash_blob(fpath: &str,branch: &str) -> String{
        store_blob(fpath, branch)
    }

    pub fn get_blob(hash: &str) -> Option<Vec<u8>> {
        let obj_path = PathBuf::from(".DBit/objects").join(hash);
        if obj_path.exists() {
            fs::read(obj_path).ok()
        } else {
            None
        }
    }
}
```

### `src/obj/commit.rs`

- 1,420 bytes; 41 lines; SHA-256 `3844db4a5cde842ee50317f4457594e6bd4fdc257e46c43b2547996b65f97388`.

```rust
pub mod commit {
    use std::fs;
    use std::path::PathBuf;
    use serde::{Serialize, Deserialize};
    use sha2::{Sha256, Digest};


    #[derive(Serialize, Deserialize, Debug)]
    pub struct Commit {
        pub tree_hash: String,
        pub parent_hash: Option<String>,
        pub message: String,
        pub timestamp: i64,
        pub author: String,
    }

    pub fn create_commit(tree_hash: &str, parent_hash: Option<String>, message: &str, author: &str) -> String {
        let commit = Commit {tree_hash: tree_hash.to_string(),parent_hash,message: message.to_string(),timestamp: chrono::Utc::now().timestamp(),author: author.to_string()};
        let json = serde_json::to_string(&commit).unwrap();
        let salt: u64 = rand::random();
        let mut hasher = Sha256::new();
        hasher.update(json.as_bytes());
        hasher.update(salt.to_be_bytes());
        let hash = hex::encode(hasher.finalize());
        let obj_path = PathBuf::from(".DBit/objects").join(&hash);
        if !obj_path.exists() {
            fs::write(obj_path, json).unwrap();
        }
        hash
    }

    pub fn get_commit(hash: &str) -> Option<Commit> {
        let obj_path = PathBuf::from(".DBit/objects").join(hash);
        if obj_path.exists() {
            let content = fs::read_to_string(obj_path).ok()?;
            serde_json::from_str(&content).ok()
        } else {
            None
        }
    }
}
```

### `src/obj/db_entities.rs`

- 2,783 bytes; 87 lines; SHA-256 `195bc005bc24334cdad2feaf60ca29a006d3514e84502749e8372e0011b633d4`.

```rust
pub mod db_entities {
    use serde::{Serialize, Deserialize};
    use std::fs;
    use std::path::PathBuf;
    use sha2::{Sha256, Digest};
    use rand::Rng;

    #[derive(Serialize, Deserialize, Debug, Clone)]
    pub enum EntityType {
        Schema,
        Data,
        User,
        Index,
        Table,
    }

    #[derive(Serialize, Deserialize, Debug, Clone)]
    pub struct DBEntity {
        pub container_name: String,
        pub entity_type: EntityType,
        pub name: String,
        pub content: String,
        pub metadata: Option<String>,
    }

    #[derive(Serialize, Deserialize, Debug, Clone)]
    pub struct DBSnapshot {
        pub container_name: String,
        pub entities: Vec<DBEntity>,
    }

    pub fn compute_db_hash(content: &str, container: &str, entity_type: &EntityType) -> String {
        let salt: u64 = rand::random();
        let mut hasher = Sha256::new();
        hasher.update(container.as_bytes());
        hasher.update(format!("{:?}", entity_type).as_bytes());
        hasher.update(salt.to_be_bytes());
        hasher.update(content.as_bytes());
        hex::encode(hasher.finalize())
    }

    pub fn store_db_entity(entity: &DBEntity) -> String {
        let serialized = serde_json::to_string(entity).unwrap();
        let hash = compute_db_hash(&serialized, &entity.container_name, &entity.entity_type);
        let obj_path = PathBuf::from(".DBit/objects").join(&hash);
        if !obj_path.exists() {
            fs::write(obj_path, serialized).unwrap();
        }
        
        hash
    }

    pub fn get_db_entity(hash: &str) -> Option<DBEntity> {
        let obj_path = PathBuf::from(".DBit/objects").join(hash);
        if obj_path.exists() {
            let content = fs::read_to_string(obj_path).ok()?;
            serde_json::from_str(&content).ok()
        } else {
            None
        }
    }

    pub fn store_snapshot(snapshot: &DBSnapshot) -> String {
        let serialized = serde_json::to_string(snapshot).unwrap();
        let salt: u64 = rand::random();
        let mut hasher = Sha256::new();
        hasher.update(snapshot.container_name.as_bytes());
        hasher.update(salt.to_be_bytes());
        hasher.update(serialized.as_bytes());
        let hash = hex::encode(hasher.finalize());
        let obj_path = PathBuf::from(".DBit/objects").join(&hash);
        if !obj_path.exists() {
            fs::write(obj_path, serialized).unwrap();
        }
        hash
    }

    pub fn get_snapshot(hash: &str) -> Option<DBSnapshot> {
        let obj_path = PathBuf::from(".DBit/objects").join(hash);
        if obj_path.exists() {
            let content = fs::read_to_string(obj_path).ok()?;
            serde_json::from_str(&content).ok()
        } else {
            None
        }
    }
}
```

### `src/obj/mod.rs`

- 86 bytes; 5 lines; SHA-256 `190311198e03e23c67e4a775c1044364290a624adb63d85d93c74024f8b12711`.

```rust
pub mod blob;
pub mod tree;
pub mod commit;
pub mod ref_storage;
pub mod db_entities;
```

### `src/obj/ref_storage.rs`

- 1,620 bytes; 57 lines; SHA-256 `d059a1d9c591c79bc6382e958428083e57b5ab28b5eab910f58b40926348d33a`.

```rust
pub mod ref_storage {
    use std::fs;
    use std::path::PathBuf;

    pub fn get_head() -> String {
        fs::read_to_string(".DBit/HEAD").unwrap_or("refs/heads/main".to_string())
    }

    pub fn set_head(pth: &str) {
        fs::write(".DBit/HEAD", pth).unwrap();
    }

    pub fn get_current_branch() -> String {
        let head = get_head();
        if head.starts_with("refs/heads/") {
            head.strip_prefix("refs/heads/").unwrap().to_string()
        } else {
            "main".to_string()
        }
    }

    pub fn get_branch_hash(branch: &str) -> Option<String> {
        let pth = PathBuf::from(".DBit/refs/heads").join(branch);
        if pth.exists() {
            Some(fs::read_to_string(pth).ok()?.trim().to_string())
        } else {
            None
        }
    }

    pub fn set_branch_hash(branch: &str, hash: &str) {
        let pth = PathBuf::from(".DBit/refs/heads").join(branch);
        fs::write(pth, hash).unwrap();
    }

    pub fn list_branches() -> Vec<String> {
        let mut ret = Vec::new();
        if let Ok(entries) = fs::read_dir(PathBuf::from(".DBit/refs/heads")) {
            for ent in entries.flatten() {
                if let Ok(x) = ent.file_name().into_string() {
                    ret.push(x);
                }
            }
        } 
        ret
    }

    pub fn branch_exists(branch: &str) -> bool {
        let pth = PathBuf::from(".DBit/refs/heads").join(branch);
        pth.exists()
    }

    pub fn create_branch(branch: &str) {
        let pth = PathBuf::from(".DBit/refs/heads").join(branch);
        fs::write(pth, "").unwrap();
    }
}
```

### `src/obj/tree.rs`

- 1,347 bytes; 49 lines; SHA-256 `8c4a327b9e4e90128ac868bc0a567a3ccabaa9ff498ffe89093a27b9a6f5bc2c`.

```rust
pub mod tree {
    use std::fs;
    use std::path::PathBuf;
    use serde::{Serialize, Deserialize};

    #[derive(Serialize, Deserialize, Debug)]
    pub struct TreeEntry {
        pub path: String,
        pub hash: String,
        pub mode: String,
    }

    #[derive(Serialize, Deserialize, Debug)]
    pub struct Tree {
        pub entries: Vec<TreeEntry>,
    }

    pub fn create_tree(entries: Vec<TreeEntry>) -> String {
        let tree = Tree { entries };
        let serialized = serde_json::to_string(&tree).unwrap();
        
        use rand::Rng;
        use sha2::{Sha256, Digest};
        
        let salt: u64 = rand::random();
        let mut hasher = Sha256::new();
        hasher.update(serialized.as_bytes());
        hasher.update(salt.to_be_bytes());
        
        let hash = hex::encode(hasher.finalize());
        let obj_path = PathBuf::from(".DBit/objects").join(&hash);
        
        if !obj_path.exists() {
            fs::write(obj_path, serialized).unwrap();
        }
        
        hash
    }

    pub fn get_tree(hash: &str) -> Option<Tree> {
        let obj_path = PathBuf::from(".DBit/objects").join(hash);
        if obj_path.exists() {
            let content = fs::read_to_string(obj_path).ok()?;
            serde_json::from_str(&content).ok()
        } else {
            None
        }
    }
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 68,670 bytes; 2,694 lines; SHA-256 `acb6c17adfd8948bd67ae8b93b61d7809fa3667b2489ecaeca40efdecebb8b97`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "DBit"
version = "0.1.0"
dependencies = [
 "chrono",
 "hex",
 "mysql",
 "postgres",
 "rand 0.8.8",
 "rusqlite",
 "serde",
 "serde_json",
 "sha2 0.10.9",
]

[[package]]
name = "ahash"
version = "0.8.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5a15f179cd60c4584b8a8c596927aadc462e27f2ca70c04e0071964a73ba7a75"
dependencies = [
 "cfg-if",
 "once_cell",
 "version_check",
 "zerocopy",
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
name = "android_system_properties"
version = "0.1.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ae221649c9976a6f6c56ae1facf410f3ddb33cc661c4b7b61020a912d4237fbc"
dependencies = [
 "libc",
]

[[package]]
name = "arrayvec"
version = "0.7.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d3fb67a6e08acf24fdeccbac2cb6ac4305825bd1f117462e0e6f2f193345ad56"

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
name = "autocfg"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"

[[package]]
name = "base64"
version = "0.21.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9d297deb1925b89f2ccc13d7635fa0714f12c87adce1c75356b39ca9b7178567"

[[package]]
name = "base64"
version = "0.22.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72b3254f16251a8381aa12e40e3c4d2f0199f8c6508fbecb9d91f575e0fbb8c6"

[[package]]
name = "bigdecimal"
version = "0.4.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4d6867f1565b3aad85681f1015055b087fcfd840d6aeee6eee7f2da317603695"
dependencies = [
 "autocfg",
 "libm",
 "num-bigint",
 "num-integer",
 "num-traits",
]

[[package]]
name = "bindgen"
version = "0.72.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "993776b509cfb49c750f11b8f07a46fa23e0a1386ffc01fb1e7d343efc387895"
dependencies = [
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
name = "block-buffer"
version = "0.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d2f6c7dbe95a6ed67ad9f18e57daf93a2f034c524b99fd2b76d18fdfeb6660aa"
dependencies = [
 "hybrid-array",
]

[[package]]
name = "borsh"
version = "1.8.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "553c5d846a6ba5150c65e3b1b8ec073bcf1abc20f9b7220de384a4443ea4e20a"
dependencies = [
 "borsh-derive",
 "bytes",
 "cfg_aliases",
]

[[package]]
name = "borsh-derive"
version = "1.8.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "12cdfe656708a01f89b451a7d36466e6fe6c414de0aa18fc54f864f6f9ca9f56"
dependencies = [
 "once_cell",
 "proc-macro-crate",
 "proc-macro2",
 "quote",
 "syn 3.0.5",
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
version = "1.4.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "005ec2760ca554fae18df7a11195552ec576cd665632a881bc011d5bb2fd4d80"
dependencies = [
 "find-msvc-tools",
 "jobserver",
 "libc",
 "shlex 2.0.1",
]

[[package]]
name = "cexpr"
version = "0.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6fac387a98bb7c37292057cffc56d62ecb629900026402633ae9160df93a8766"
dependencies = [
 "nom",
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
name = "chacha20"
version = "0.10.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "65c35e4b699c7e15ccbe7ee35c005e4fc0a278d22238a2857e6ce2dadeda1b06"
dependencies = [
 "cfg-if",
 "cpufeatures 0.3.1",
 "rand_core 0.10.1",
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
 "wasm-bindgen",
 "windows-link",
]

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
name = "cmake"
version = "0.1.58"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c0f78a02292a74a88ac736019ab962ece0bc380e3f977bf72e376c5d78ff0678"
dependencies = [
 "cc",
]

[[package]]
name = "cmov"
version = "0.5.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c9ea0ac24bc397ab3c98583a3c9ba74fa56b09a4449bbe172b9b1ddb016027a"

[[package]]
name = "const-oid"
version = "0.10.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a6ef517f0926dd24a1582492c791b6a4818a4d94e789a334894aa15b0d12f55c"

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
name = "crossbeam"
version = "0.8.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1137cd7e7fc0fb5d3c5a8678be38ec56e819125d8d7907411fe24ccb943faca8"
dependencies = [
 "crossbeam-channel",
 "crossbeam-deque",
 "crossbeam-epoch",
 "crossbeam-queue",
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-channel"
version = "0.5.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d85363c37faeca707aef026efa9f3b34d077bce547e48f770770625c6013679e"
dependencies = [
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-deque"
version = "0.8.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5181e0de7b61eb03a81e347d6dd8797bae9da5146707b51077e2d71a54ec0ceb"
dependencies = [
 "crossbeam-epoch",
 "crossbeam-utils",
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
name = "crypto-common"
version = "0.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ce6e4c961d6cd6c9a86db418387425e8bdeaf05b3c8bc1411e6dca4c252f1453"
dependencies = [
 "hybrid-array",
]

[[package]]
name = "ctutils"
version = "0.4.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7d5515a3834141de9eafb9717ad39eea8247b5674e6066c404e8c4b365d2a29e"
dependencies = [
 "cmov",
]

[[package]]
name = "darling"
version = "0.20.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fc7f46116c46ff9ab3eb1597a45688b6715c6e628b5c133e288e709a29bcb4ee"
dependencies = [
 "darling_core",
 "darling_macro",
]

[[package]]
name = "darling_core"
version = "0.20.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0d00b9596d185e565c2207a0b01f8bd1a135483d02d9b7b0a54b11da8d53412e"
dependencies = [
 "fnv",
 "ident_case",
 "proc-macro2",
 "quote",
 "strsim",
 "syn 2.0.119",
]

[[package]]
name = "darling_macro"
version = "0.20.11"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fc34b93ccb385b40dc71c6fceac4b2ad23662c7eeb248cf10d529b7e055b6ead"
dependencies = [
 "darling_core",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "deranged"
version = "0.5.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7cd812cc2bc1d69d4764bd80df88b4317eaef9e773c75226407d9bc0876b211c"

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
 "block-buffer 0.10.4",
 "crypto-common 0.1.7",
]

[[package]]
name = "digest"
version = "0.11.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f1dd6dbb5841937940781866fa1281a1ff7bd3bf827091440879f9994983d5c2"
dependencies = [
 "block-buffer 0.12.1",
 "const-oid",
 "crypto-common 0.2.2",
 "ctutils",
]

[[package]]
name = "displaydoc"
version = "0.2.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c6232dd377dcc64799954cbd3a9bb882e9cdc1308ccd87b1c098f1fb2eaf82a8"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.5",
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
name = "fallible-iterator"
version = "0.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4443176a9f2c162692bd3d352d745ef9413eec5782a80d8fd6f8a1ac692a07f7"

[[package]]
name = "fallible-iterator"
version = "0.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2acce4a10f12dc2fb14a218589d4f1f62ef011b2d0cc4b3cb1bba8e94da14649"

[[package]]
name = "fallible-streaming-iterator"
version = "0.1.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7360491ce676a36bf9bb3c56c1aa791658183a54d2744120f27285738d90465a"

[[package]]
name = "fastrand"
version = "2.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "da7c62ceae207dd37ea5b845da6a0696c799f85e97da1ab5b7910be3c1c80223"

[[package]]
name = "find-msvc-tools"
version = "0.1.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3e0f1c7c3a72c66fd80abe965175f7523475c0489a87d3ff9d6e8c87d87a9d2d"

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
name = "frunk"
version = "0.4.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "28aef0f9aa070bce60767c12ba9cb41efeaf1a2bc6427f87b7d83f11239a16d7"
dependencies = [
 "frunk_core 0.4.4",
 "frunk_derives",
 "frunk_proc_macros",
 "serde",
]

[[package]]
name = "frunk_core"
version = "0.4.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "476eeaa382e3462b84da5d6ba3da97b5786823c2d0d3a0d04ef088d073da225c"
dependencies = [
 "serde",
]

[[package]]
name = "frunk_core"
version = "0.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0bd3c9ba2e323e8b19e77f15873f60974a7d82f89b80e50c53be44b8b92927c1"

[[package]]
name = "frunk_derives"
version = "0.4.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a0b4095fc99e1d858e5b8c7125d2638372ec85aa0fe6c807105cf10b0265ca6c"
dependencies = [
 "frunk_proc_macro_helpers",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "frunk_proc_macro_helpers"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b70229a1347a20d4af9c06116cc452acef34f798668c6b69e97dd5c8a88052bd"
dependencies = [
 "frunk_core 0.5.0",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "frunk_proc_macros"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c63fe4306e13ece9d1ac23ce02f121ffefd42ae876ad03ec2caf07232bde3023"
dependencies = [
 "frunk_core 0.5.0",
 "frunk_proc_macro_helpers",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "funty"
version = "2.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6d5a32815ae3f33302d95fdcb2ce17862f8c65363dcfd29360480ba1001fc9c"

[[package]]
name = "futures-channel"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b1f9e3d69d39e4862ffed03ed071a76f9a13ba1d9109d355b0f0aa6b15e393c4"
dependencies = [
 "futures-core",
 "futures-sink",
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
 "futures-sink",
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
 "wasi 0.11.1+wasi-snapshot-preview1",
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
 "rand_core 0.10.1",
]

[[package]]
name = "glob"
version = "0.3.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e4eba85ea1d0a966a983acd07deee566e67395d2d96b6fb39e62b5a833f1eb0b"

[[package]]
name = "hashbrown"
version = "0.14.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e5274423e17b7c9fc20b6e7e208532f9b19825d82dfd615708b70edd83df41f1"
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
name = "hashlink"
version = "0.9.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6ba4ff7128dee98c7dc9794b6a411377e1404dba1c97deb8d1a55297bd25d8af"
dependencies = [
 "hashbrown 0.14.5",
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
name = "hmac"
version = "0.13.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6303bc9732ae41b04cb554b844a762b4115a61bfaa81e3e83050991eeb56863f"
dependencies = [
 "digest 0.11.3",
]

[[package]]
name = "hybrid-array"
version = "0.4.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "707114b52a152fa7bdb290cd7cd5912d9467273b6d74e21b8d81aca1f8533f6b"
dependencies = [
 "typenum",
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
version = "2.14.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cc4e190f5d26ca7051642629da2c52fc03bde85a03197c99408dcd291734c855"
dependencies = [
 "equivalent",
 "hashbrown 0.17.1",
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
version = "0.3.105"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ce57d20d1ea864ce2ac172ab472d409214f4fd359f0b2a2775abdf522e2af99e"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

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
name = "libredox"
version = "0.1.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8d8f1ea3f21fd3405dcaf6c9b5c1630af9afc422d9073ea39c5f6d6c772e08ed"
dependencies = [
 "libc",
]

[[package]]
name = "libsqlite3-sys"
version = "0.28.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c10584274047cb335c23d3e61bcef8e323adae7c5c8c760540f73610177fc3f"
dependencies = [
 "cc",
 "pkg-config",
 "vcpkg",
]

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
version = "0.12.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "234cf4f4a04dc1f57e24b96cc0cd600cf2af460d4161ac5ecdd0af8e1f3b2a38"
dependencies = [
 "hashbrown 0.15.5",
]

[[package]]
name = "md-5"
version = "0.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "69b6441f590336821bb897fb28fc622898ccceb1d6cea3fde5ea86b090c4de98"
dependencies = [
 "cfg-if",
 "digest 0.11.3",
]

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
 "wasi 0.11.1+wasi-snapshot-preview1",
 "windows-sys 0.61.2",
]

[[package]]
name = "mysql"
version = "25.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c6ad644efb545e459029b1ffa7c969d830975bd76906820913247620df10050b"
dependencies = [
 "bufstream",
 "bytes",
 "crossbeam",
 "flate2",
 "io-enum",
 "libc",
 "lru",
 "mysql_common",
 "named_pipe",
 "native-tls",
 "pem",
 "percent-encoding",
 "serde",
 "serde_json",
 "socket2 0.5.10",
 "twox-hash",
 "url",
]

[[package]]
name = "mysql-common-derive"
version = "0.31.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "63c3512cf11487168e0e9db7157801bf5273be13055a9cc95356dc9e0035e49c"
dependencies = [
 "darling",
 "heck",
 "num-bigint",
 "proc-macro-crate",
 "proc-macro-error2",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
 "termcolor",
 "thiserror",
]

[[package]]
name = "mysql_common"
version = "0.32.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "478b0ff3f7d67b79da2b96f56f334431aef65e15ba4b29dd74a4236e29582bdc"
dependencies = [
 "base64 0.21.7",
 "bigdecimal",
 "bindgen",
 "bitflags",
 "bitvec",
 "btoi",
 "byteorder",
 "bytes",
 "cc",
 "cmake",
 "crc32fast",
 "flate2",
 "frunk",
 "lazy_static",
 "mysql-common-derive",
 "num-bigint",
 "num-traits",
 "rand 0.8.8",
 "regex",
 "rust_decimal",
 "saturating",
 "serde",
 "serde_json",
 "sha1",
 "sha2 0.10.9",
 "smallvec",
 "subprocess",
 "thiserror",
 "time",
 "uuid",
 "zstd",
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
name = "nom"
version = "7.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d273983c5a657a70a3e8f2a01329822f3b8c8172b73826411a55751e404a0a4a"
dependencies = [
 "memchr",
 "minimal-lexical",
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
name = "num-conv"
version = "0.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "521739c6d2bac4aa25192232afe6841231376b2b26d4d9fae5ecf8ca5772e441"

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
name = "objc2-core-foundation"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2a180dd8642fa45cdb7dd721cd4c11b1cadd4929ce112ebd8b9f5803cc79d536"
dependencies = [
 "bitflags",
]

[[package]]
name = "objc2-system-configuration"
version = "0.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7216bd11cbda54ccabcab84d523dc93b858ec75ecfb3a7d89513fa22464da396"
dependencies = [
 "objc2-core-foundation",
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
 "base64 0.22.1",
 "serde_core",
]

[[package]]
name = "percent-encoding"
version = "2.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9b4f627cb1b25917193a259e49bdad08f671f8d9708acfd5fe0a8c1455d87220"

[[package]]
name = "phf"
version = "0.13.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c1562dc717473dbaa4c1f85a36410e03c047b2e7df7f45ee938fbef64ae7fadf"
dependencies = [
 "phf_shared",
 "serde",
]

[[package]]
name = "phf_shared"
version = "0.13.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e57fef6bc5981e38c2ce2d63bfa546861309f875b8a75f092d1d54ae2d64f266"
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
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f6b464fbc74e149a392436b17d523f769e057cb6877f6a5c4618bc6f11800548"

[[package]]
name = "postgres"
version = "0.19.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "33ad20e0aa0b24f5a394eab4f78c781d248982b22b25cecc7e3aa46a681605bd"
dependencies = [
 "bytes",
 "fallible-iterator 0.2.0",
 "futures-util",
 "log",
 "tokio",
 "tokio-postgres",
]

[[package]]
name = "postgres-protocol"
version = "0.6.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "08808e3c483c46e999108051c78334f473d5adb59d78bb80a1268c7e6aa6c514"
dependencies = [
 "base64 0.22.1",
 "byteorder",
 "bytes",
 "fallible-iterator 0.2.0",
 "hmac",
 "md-5",
 "memchr",
 "rand 0.10.2",
 "sha2 0.11.0",
 "stringprep",
]

[[package]]
name = "postgres-types"
version = "0.2.14"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "851ca9db4932932d69f3ea811b1abe63087a0f740a47692619dd40d4899b68be"
dependencies = [
 "bytes",
 "fallible-iterator 0.2.0",
 "postgres-protocol",
]

[[package]]
name = "potential_utf"
version = "0.1.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d83eb9bc6d8e5cf568e7a1101d60ee05e81ed50ea106026f3d18deeb046d7661"
dependencies = [
 "zerovec",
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
name = "proc-macro-crate"
version = "3.5.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e67ba7e9b2b56446f1d419b1d807906278ffa1a658a8a5d8a39dcb1f5a78614f"
dependencies = [
 "toml_edit",
]

[[package]]
name = "proc-macro-error-attr2"
version = "2.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "96de42df36bb9bba5542fe9f1a054b8cc87e172759a1868aa05c1f3acc89dfc5"
dependencies = [
 "proc-macro2",
 "quote",
]

[[package]]
name = "proc-macro-error2"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "11ec05c52be0a07b08061f7dd003e7d7092e0472bc731b4af7bb1ef876109802"
dependencies = [
 "proc-macro-error-attr2",
 "proc-macro2",
 "quote",
 "syn 2.0.119",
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
name = "radium"
version = "0.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc33ff2d4973d518d823d61aa239014831e521c75da58e3df4840d3f47749d09"

[[package]]
name = "rand"
version = "0.8.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e058c7de0b26af77780c769414d6257830bb240f3c38477dbc2c16e5f54d6d4c"
dependencies = [
 "libc",
 "rand_chacha 0.3.1",
 "rand_core 0.6.4",
]

[[package]]
name = "rand"
version = "0.9.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9ef1d0d795eb7d84685bca4f72f3649f064e6641543d3a8c415898726a57b41"
dependencies = [
 "rand_chacha 0.9.0",
 "rand_core 0.9.5",
]

[[package]]
name = "rand"
version = "0.10.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c7f5fa3a058cd35567ef9bfa5e75732bee0f9e4c55fa90477bef2dfcdbc4be80"
dependencies = [
 "chacha20",
 "getrandom 0.4.3",
 "rand_core 0.10.1",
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
name = "rusqlite"
version = "0.31.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b838eba278d213a8beaf485bd313fd580ca4505a00d5871caeb1457c55322cae"
dependencies = [
 "bitflags",
 "fallible-iterator 0.3.0",
 "fallible-streaming-iterator",
 "hashlink",
 "libsqlite3-sys",
 "smallvec",
]

[[package]]
name = "rust_decimal"
version = "1.43.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7653272e75dcac41dc199fbea6f5797633994fafd339943c06c9af16bf29cd3a"
dependencies = [
 "arrayvec",
 "borsh",
 "bytes",
 "num-traits",
 "rand 0.8.8",
 "rand 0.9.5",
 "serde",
 "serde_json",
 "wasm-bindgen",
]

[[package]]
name = "rustc-hash"
version = "2.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6b1e7f9a428571be2dc5bc0505c13fb6bf936822b894ec87abf8a08a4e51742d"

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
name = "rustversion"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf54715a573b99ac80df0bc206da022bcd442c974952c7b9720069370852e21f"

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
 "core-foundation",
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
name = "sha1"
version = "0.10.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a978451301f4db1d02937a4ab3ccce137717b81826e79b7d49ffe3244a13c3b8"
dependencies = [
 "cfg-if",
 "cpufeatures 0.2.17",
 "digest 0.10.7",
]

[[package]]
name = "sha2"
version = "0.10.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a7507d819769d01a365ab707794a4084392c824f54a7a6a7862f8c3d0892b283"
dependencies = [
 "cfg-if",
 "cpufeatures 0.2.17",
 "digest 0.10.7",
]

[[package]]
name = "sha2"
version = "0.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "446ba717509524cb3f22f17ecc096f10f4822d76ab5c0b9822c5f9c284e825f4"
dependencies = [
 "cfg-if",
 "cpufeatures 0.3.1",
 "digest 0.11.3",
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
name = "static_assertions"
version = "1.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a2eb9349b6444b326872e140eb1cf5e7c522154d69e7a0ffb0fb81c06b37543f"

[[package]]
name = "stringprep"
version = "0.1.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7b4df3d392d81bd458a8a621b8bffbd2302a12ffe288a9d931670948749463b1"
dependencies = [
 "unicode-bidi",
 "unicode-normalization",
 "unicode-properties",
]

[[package]]
name = "strsim"
version = "0.11.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7da8b5736845d9f2fcb837ea5d9e2628564b3b043a70948a3f0b778838c5fb4f"

[[package]]
name = "subprocess"
version = "0.2.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2c56e8662b206b9892d7a5a3f2ecdbcb455d3d6b259111373b7e08b8055158a8"
dependencies = [
 "libc",
 "winapi",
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
version = "1.0.69"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6aaf5339b578ea85b50e080feb250a3e8ae8cfcdff9a461c9ec2904bc923f52"
dependencies = [
 "thiserror-impl",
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
name = "time"
version = "0.3.55"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cdb87b95ec50ddfa440816d227a17b2ccbdda963a316a727fda0fc4334f7d134"
dependencies = [
 "deranged",
 "num-conv",
 "powerfmt",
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
version = "0.8.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b1e27c91459209c2986af3dcf603a5a74a4368754ce37414f59acc971167f643"
dependencies = [
 "displaydoc",
 "zerovec",
]

[[package]]
name = "tinyvec"
version = "1.13.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4cf0ded5c4e56918d8f8a339e1bb67d038d3bc6d144ac407904015ba2e4cde9b"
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
 "pin-project-lite",
 "socket2 0.6.5",
 "windows-sys 0.61.2",
]

[[package]]
name = "tokio-postgres"
version = "0.7.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a528f7d280f6d5b9cd149635c8705b0dd049754bc67d81d31fa25169a93809d3"
dependencies = [
 "async-trait",
 "byteorder",
 "bytes",
 "fallible-iterator 0.2.0",
 "futures-channel",
 "futures-util",
 "log",
 "parking_lot",
 "percent-encoding",
 "phf",
 "pin-project-lite",
 "postgres-protocol",
 "postgres-types",
 "rand 0.10.2",
 "socket2 0.6.5",
 "tokio",
 "tokio-util",
 "whoami",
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
name = "twox-hash"
version = "1.6.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "97fee6b57c6a41524a810daee9286c02d7752c4253064d0b05472833a438f675"
dependencies = [
 "cfg-if",
 "rand 0.8.8",
 "static_assertions",
]

[[package]]
name = "typenum"
version = "1.20.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6f5e870be6c3b371b77fe0ee0bafb859fa4964b4404c27de1d380043c4dda20"

[[package]]
name = "unicode-bidi"
version = "0.3.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5c1cb5db39152898a79168971543b1cb5020dff7fe43c8dc468b0885f5e29df5"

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
name = "unicode-properties"
version = "0.1.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7df058c713841ad818f1dc5d3fd88063241cc61f49f5fbea4b951e8cf5a8d71d"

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
name = "wasi"
version = "0.11.1+wasi-snapshot-preview1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ccf3ec651a847eb01de73ccad15eb7d99f80485de043efb2f370cd654f4ea44b"

[[package]]
name = "wasi"
version = "0.14.7+wasi-0.2.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "883478de20367e224c0090af9cf5f9fa85bed63a95c1abf3afc5c083ebc06e8c"
dependencies = [
 "wasip2",
]

[[package]]
name = "wasip2"
version = "1.0.4+wasi-0.2.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b67efb37e106e55ce722a510d6b5f9c17f083e5fc79afc2badeb12cc313d9487"
dependencies = [
 "wit-bindgen",
]

[[package]]
name = "wasite"
version = "1.0.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "66fe902b4a6b8028a753d5424909b764ccf79b7a209eac9bf97e59cda9f71a42"
dependencies = [
 "wasi 0.14.7+wasi-0.2.4",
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
 "serde",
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
name = "whoami"
version = "2.1.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "626c4bac6755d76ffc12cb01b2eac751db1996b9e0041de9aa02c8c211ddc82c"
dependencies = [
 "libc",
 "libredox",
 "objc2-system-configuration",
 "wasite",
 "web-sys",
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
 "syn 3.0.5",
]

[[package]]
name = "zmij"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"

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
version = "7.3.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "64d80649ab6db9d9f6f9c80a40becd948eda4714a0a5ac8c4d157a32231c7882"
dependencies = [
 "zstd-sys",
]

[[package]]
name = "zstd-sys"
version = "2.1.0+zstd.1.5.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ef0a8027ec3ee71300ab3bcbcd0393f434aa72b91ca6d635a39941deae8eea0"
dependencies = [
 "cc",
 "pkg-config",
]
```
