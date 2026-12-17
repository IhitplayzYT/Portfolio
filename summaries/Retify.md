# Retify — Project context archive

> Generated 2026-12-18 from `Projects/Retify`. Complete included text files are embedded below.

## Project metadata

- Name: `Retify`
- Greek sin: mu
- Era: II — The Sins of Eternity and Decay
- Sin: Mu
- Subtitle: A Rust graph-theory project with a sample computer-science knowledge graph and a Unix FIFO query interface.
- Description: Retify defines a UUID-based directed graph, preloads relationships among data structures, algorithms, complexity classes, and usage patterns, and includes DFS/BFS traversal, cycle detection, path enumeration, topological ordering, and distance queries. Treat the graph algorithms and IPC service as an educational project.
- GitHub repository: https://github.com/IhitplayzYT/Retify
- Technology stack: Rust, UUID, Unix FIFOs, nix, Directed Graphs, BFS / DFS
- Source directory: `Projects/Retify/`
- Included readable files: 10 (83,086 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
Retify/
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
  src/model.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 79,270 bytes across files.
- `target/` — pruned directory; 35,320,685 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# Retify

A knowledge graph system built in Rust that uses Unix FIFO pipes for inter-process communication (IPC). Retify provides a graph-based data structure for representing and querying relationships between various concepts, with a focus on computer science data structures, algorithms, and complexity theory.

## Why Retify?

Retify was created to address the need for a lightweight, efficient knowledge graph system that can:

- **Decouple processes**: Using FIFO pipes allows multiple processes to communicate with the knowledge graph without direct coupling
- **Persist knowledge**: Maintain a structured representation of relationships between concepts (data structures, algorithms, complexity classes)
- **Enable flexible querying**: Support various graph traversal and query operations through a simple command interface
- **Demonstrate Rust capabilities**: Showcase Rust's safety, concurrency, and performance in systems programming
- **Educational purpose**: Serve as a reference implementation for graph algorithms and IPC patterns in Rust

The system is particularly useful for scenarios where you need to maintain a shared knowledge base that multiple processes can query independently, such as in microservices architectures, research tools, or educational environments.

## Features

- **Knowledge Graph**: A flexible graph data structure for storing and querying relationships between nodes
- **FIFO-based IPC**: Uses Unix named pipes for communication between processes
- **Graph Operations**: Supports various graph algorithms including:
  - DFS and BFS traversal
  - Path finding (single and all paths)
  - Cycle detection
  - Topological sorting
  - Distance-based node queries
- **Sample Knowledge Base**: Pre-populated with computer science concepts including:
  - Data structures (arrays, trees, graphs, hash tables)
  - Algorithms (traversal, shortest path, MST, sorting)
  - Time complexity classes (O(1), O(log n), O(n), O(n log n), O(n²))
  - Usage patterns (random access, sequential access, search optimization)

## Dependencies

- **Rust**: Edition 2024
- **nix** (v0.29): Unix system calls and FIFO creation
- **uuid** (v1.13.0): UUID generation with serde, v4, and v7 features

## Installation

### Prerequisites

- Rust toolchain (2024 edition or compatible)
- Unix-like operating system (Linux, macOS) with FIFO support

### Build from Source

```bash
# Clone the repository
git clone <repository-url>
cd Retify

# Build the project
cargo build --release

# The binary will be available at target/release/Retify
```

## Usage

### Basic Usage

Run the application with default FIFO paths:

```bash
cargo run --release
```

This will use `/tmp/iopipe` as both the input and output FIFO.

### Command-Line Options

```bash
# Specify custom input pipe
cargo run -- --ipipe=/tmp/input_pipe

# Specify custom output pipe
cargo run -- --opipe=/tmp/output_pipe

# Use separate pipes for input and output
cargo run -- --ipipe=/tmp/input_pipe --opipe=/tmp/output_pipe

# Enable debug mode
cargo run -- -d

# Toggle session mode (default: enabled)
cargo run -- -s

# Show help
cargo run -- -h
```

### Available Commands

Once the application is running, you can send commands through the input pipe:

#### Get Node Data
Retrieve data for one or more nodes by UUID:
```
get_node <uuid1> <uuid2> ...
```

#### Get Neighbors
Retrieve neighbors of one or more nodes:
```
get_neighbour <uuid1> <uuid2> ...
```

#### Prune Query
Find nodes within a specified distance range:
```
prune <max_distance> <uuid>
prune <min_distance> <max_distance> <uuid1> <uuid2> ...
```

#### Direct UUID Query
Query neighbors of a single UUID (shorthand):
```
<uuid>
```

### Example Session

1. **Start the application**:
```bash
# Terminal 1: Start Retify
cargo run --release -- --ipipe=/tmp/retify_in --opipe=/tmp/retify_out

# Terminal 2: Create the FIFOs (if they don't exist)
mkfifo /tmp/retify_in /tmp/retify_out
```

2. **Send queries**:
```bash
# Terminal 3: Send a query
echo "get_node <uuid>" > /tmp/retify_in

# Read the response
cat /tmp/retify_out
```

3. **Multiple queries** (separated by double newlines):
```bash
echo -e "get_node <uuid1>\n\nget_neighbour <uuid2>" > /tmp/retify_in
```

## Architecture

### Components

- **main.rs**: Entry point, FIFO management, and query processing
- **model.rs**: Core data structures and graph algorithms
  - `KGraph`: Main knowledge graph structure
  - `KNode`: Individual graph nodes
  - `Pipe`: FIFO communication abstraction
- **helper.rs**: Command-line argument parsing

### Data Structures

#### KGraph
The main knowledge graph structure with:
- Adjacency list representation
- Support for directed edges
- Various graph algorithms (traversal, path finding, cycle detection)

#### KNode
Individual graph nodes containing:
- UUID-based identification
- Binary data payload
- Parent and child relationships

#### Pipe
Abstraction for FIFO communication:
- Separate RX/TX buffers
- Support for same-pipe or separate-pipe configurations
- Thread-safe operations using Arc<Mutex<>>

## Sample Knowledge Graph

The application includes a pre-populated knowledge graph with relationships between:

- **Linear Data Structures**: Array, DynamicArray, LinkedList (singly, doubly, circular)
- **Stack/Queue**: Stack, Queue, Deque, PriorityQueue
- **Trees**: Tree, BinaryTree, BST, AVL, RedBlack, B-Tree, Trie, SegmentTree, FenwickTree, Heap
- **Graphs**: Graph, Directed, Undirected, Weighted, Complete, Bipartite
- **Hash Structures**: HashTable, HashMap, HashSet, BloomFilter
- **Algorithms**: DFS, BFS, Dijkstra, Bellman-Ford, Floyd-Warshall, A*, Prim, Kruskal
- **Complexity**: O(1), O(log n), O(n), O(n log n), O(n²)
- **Usage Patterns**: RandomAccess, SequentialAccess, FastInsertion, FastDeletion, FastSearch, MemoryEfficient

## Graph Operations

### Traversal
- `dfs_traverse(start_uuid)`: Depth-first traversal
- `bfs_traverse(start_uuid)`: Breadth-first traversal
- `cycle_aware_traverse(start_uuid)`: DFS with cycle detection

### Path Finding
- `find_path(start_uuid, end_uuid)`: Find shortest path
- `find_all_paths(start_uuid, end_uuid)`: Find all possible paths

### Analysis
- `has_cycle()`: Detect cycles in the graph
- `topological_sort()`: Return topological ordering (if acyclic)
- `find_nodes_within_distance(uuid, min_dist, max_dist)`: Find nodes within distance range

### Node Operations
- `add_node(data)`: Add a new node
- `add_edge(parent_uuid, child_uuid)`: Add directed edge
- `remove_node(uuid)`: Remove node and associated edges
- `remove_edge(parent_uuid, child_uuid)`: Remove edge
- `get_node(uuid)`: Retrieve node by UUID
- `get_neighbors(uuid)`: Get adjacent nodes

## License

GPL-3.0-only - See LICENSE file for details

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust naming conventions (snake_case for functions/variables, UpperCamelCase for types)
- All warnings are addressed before submitting PRs
- New features include appropriate tests

## Troubleshooting

### FIFO Creation Issues
If you encounter permission issues with FIFO creation:
```bash
# Ensure /tmp directory is writable
sudo chmod 1777 /tmp

# Or specify a custom pipe location in a writable directory
cargo run -- --ipipe=/path/to/writable/input_pipe
```

### Build Errors
Ensure you have the correct Rust edition:
```bash
rustup update
rustup default stable
```

### UUID Parsing
When querying nodes, ensure UUIDs are in the standard format:
```
550e8400-e29b-41d4-a716-446655440000
```

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 6,576 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/helper.rs`
- 1: `pub mod helper {`
- 6: `const DBG_STR: &str = "";`
- 7: `const OK:i32 = 0;`
- 12: `pub struct CLI{`
- 20: `pub fn help(){`
- 26: `impl CLI{`
- 27: `pub fn new() -> Self{`
- 31: `pub fn parse_args(&mut self){`

### `src/main.rs`
- 12: `mod helper;`
- 13: `mod model;`
- 15: `fn init_fifo(path: &str) {`
- 28: `fn main() {`

### `src/model.rs`
- 1: `pub mod model{`
- 7: `pub struct Pipe{`
- 13: `pub enum EPipeIo {`
- 18: `impl Pipe{`
- 19: `pub fn new(is_same: bool) -> Self{`
- 23: `pub fn append(&mut self,data: String,ep: Option<EPipeIo>) {`
- 43: `pub fn peek(&self,ep:Option<EPipeIo>) -> (Option<String>,Option<String>){`
- 59: `pub fn history(&self,ep:Option<EPipeIo>) -> (Option<String>,Option<String>){`
- 74: `pub fn len(&self,ep: EPipeIo) -> usize{`
- 81: `pub fn pop(&self,ep:Option<EPipeIo>) -> (Option<String>,Option<String>){`
- 101: `pub struct KGraph<'a>{`
- 106: `impl <'a> KGraph<'a>{`
- 107: `pub fn new() -> Self{`
- 115: `pub fn add_node(&mut self, data: &'a [u8]) -> Uuid {`
- 122: `pub fn add_edge(&mut self, parent_uuid: Uuid, child_uuid: Uuid) -> bool {`
- 131: `pub fn remove_node(&mut self, uuid: Uuid) -> bool {`
- 143: `pub fn remove_edge(&mut self, parent_uuid: Uuid, child_uuid: Uuid) -> bool {`
- 151: `pub fn get_node(&self, uuid: Uuid) -> Option<&KNode<'a>> {`
- 169: `pub fn get_neighbors(&self, uuid: Uuid) -> Vec<Uuid> {`
- 175: `pub fn has_cycle(&self) -> bool {`
- 189: `fn dfs_cycle_check(&self, uuid: Uuid, visited: &mut HashSet<Uuid>, recursion_stack: &mut HashSet<Uuid>) -> bool {`
- 209: `pub fn get_next_hops(&self, uuid: Uuid) -> Vec<Uuid> {`
- 213: `pub fn get_next_hops_cycle_aware(&self, uuid: Uuid, visited: &HashSet<Uuid>) -> Vec<Uuid> {`
- 220: `pub fn dfs_traverse(&self, start_uuid: Uuid) -> Vec<Uuid> {`
- 227: `fn dfs_helper(&self, uuid: Uuid, visited: &mut HashSet<Uuid>, result: &mut Vec<Uuid>) {`
- 238: `pub fn bfs_traverse(&self, start_uuid: Uuid) -> Vec<Uuid> {`
- 260: `pub fn cycle_aware_traverse(&self, start_uuid: Uuid) -> Vec<Uuid> {`
- 267: `fn cycle_aware_dfs(&self, uuid: Uuid, visited: &mut HashSet<Uuid>, result: &mut Vec<Uuid>) {`
- 276: `pub fn find_path(&self, start_uuid: Uuid, end_uuid: Uuid) -> Option<Vec<Uuid>> {`
- 287: `fn dfs_path(&self, current: Uuid, target: Uuid, visited: &mut HashSet<Uuid>, path: &mut Vec<Uuid>) -> bool {`
- 307: `pub fn find_all_paths(&self, start_uuid: Uuid, end_uuid: Uuid) -> Vec<Vec<Uuid>> {`
- 316: `fn dfs_all_paths(&self, current: Uuid, target: Uuid, visited: &mut HashSet<Uuid>, current_path: &mut Vec<Uuid>, all_paths: &mut Vec<Vec<Uuid>>) {`
- 334: `pub fn topological_sort(&self) -> Option<Vec<Uuid>> {`
- 376: `pub fn find_nodes_within_distance(&self, start_uuid: Uuid, min_dist: usize, max_dist: usize) -> Vec<(Uuid, usize)> {`
- 410: `pub struct KNode<'a>{`
- 418: `impl <'a> KNode<'a>{`
- 419: `pub fn new(data: &'a [u8]) -> Self{`
- 423: `pub fn add_child(&mut self, child_uuid: Uuid) {`
- 429: `pub fn add_parent(&mut self, parent_uuid: Uuid) {`
- 435: `pub fn remove_child(&mut self, child_uuid: &Uuid) {`
- 439: `pub fn remove_parent(&mut self, parent_uuid: &Uuid) {`
- 443: `pub fn get_str(&self) -> String{`
- 449: `pub fn generate_sample_graph() -> KGraph<'static> {`
- 643: `pub fn perform(_args: Vec<&str>) -> String{`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 250 bytes; 11 lines; SHA-256 `c7680849082b61b2af15b01a6f29d6fd64c334abf4bbe44d58f33690af95fba1`.

```toml
[package]
name = "Retify"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
nix = { version = "0.29", features = ["fs"] }
uuid = { version = "1.13.0", features = ["serde","v4","v7"]}
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `LICENSE`

- 35,024 bytes; 674 lines; SHA-256 `20cc683e7170fbc9bf6d5c639f9694c27e4dfe5ae5ca2d61d928688685f0f9d8`.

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

Retify :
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

    Retify Copyright (C) 2026 Ihit R Acharya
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

- 7,484 bytes; 249 lines; SHA-256 `2b339501f3a1dee95087d294750541e37225f058e9a0738c0c030e6a6d770eae`.

````md
# Retify

A knowledge graph system built in Rust that uses Unix FIFO pipes for inter-process communication (IPC). Retify provides a graph-based data structure for representing and querying relationships between various concepts, with a focus on computer science data structures, algorithms, and complexity theory.

## Why Retify?

Retify was created to address the need for a lightweight, efficient knowledge graph system that can:

- **Decouple processes**: Using FIFO pipes allows multiple processes to communicate with the knowledge graph without direct coupling
- **Persist knowledge**: Maintain a structured representation of relationships between concepts (data structures, algorithms, complexity classes)
- **Enable flexible querying**: Support various graph traversal and query operations through a simple command interface
- **Demonstrate Rust capabilities**: Showcase Rust's safety, concurrency, and performance in systems programming
- **Educational purpose**: Serve as a reference implementation for graph algorithms and IPC patterns in Rust

The system is particularly useful for scenarios where you need to maintain a shared knowledge base that multiple processes can query independently, such as in microservices architectures, research tools, or educational environments.

## Features

- **Knowledge Graph**: A flexible graph data structure for storing and querying relationships between nodes
- **FIFO-based IPC**: Uses Unix named pipes for communication between processes
- **Graph Operations**: Supports various graph algorithms including:
  - DFS and BFS traversal
  - Path finding (single and all paths)
  - Cycle detection
  - Topological sorting
  - Distance-based node queries
- **Sample Knowledge Base**: Pre-populated with computer science concepts including:
  - Data structures (arrays, trees, graphs, hash tables)
  - Algorithms (traversal, shortest path, MST, sorting)
  - Time complexity classes (O(1), O(log n), O(n), O(n log n), O(n²))
  - Usage patterns (random access, sequential access, search optimization)

## Dependencies

- **Rust**: Edition 2024
- **nix** (v0.29): Unix system calls and FIFO creation
- **uuid** (v1.13.0): UUID generation with serde, v4, and v7 features

## Installation

### Prerequisites

- Rust toolchain (2024 edition or compatible)
- Unix-like operating system (Linux, macOS) with FIFO support

### Build from Source

```bash
# Clone the repository
git clone <repository-url>
cd Retify

# Build the project
cargo build --release

# The binary will be available at target/release/Retify
```

## Usage

### Basic Usage

Run the application with default FIFO paths:

```bash
cargo run --release
```

This will use `/tmp/iopipe` as both the input and output FIFO.

### Command-Line Options

```bash
# Specify custom input pipe
cargo run -- --ipipe=/tmp/input_pipe

# Specify custom output pipe
cargo run -- --opipe=/tmp/output_pipe

# Use separate pipes for input and output
cargo run -- --ipipe=/tmp/input_pipe --opipe=/tmp/output_pipe

# Enable debug mode
cargo run -- -d

# Toggle session mode (default: enabled)
cargo run -- -s

# Show help
cargo run -- -h
```

### Available Commands

Once the application is running, you can send commands through the input pipe:

#### Get Node Data
Retrieve data for one or more nodes by UUID:
```
get_node <uuid1> <uuid2> ...
```

#### Get Neighbors
Retrieve neighbors of one or more nodes:
```
get_neighbour <uuid1> <uuid2> ...
```

#### Prune Query
Find nodes within a specified distance range:
```
prune <max_distance> <uuid>
prune <min_distance> <max_distance> <uuid1> <uuid2> ...
```

#### Direct UUID Query
Query neighbors of a single UUID (shorthand):
```
<uuid>
```

### Example Session

1. **Start the application**:
```bash
# Terminal 1: Start Retify
cargo run --release -- --ipipe=/tmp/retify_in --opipe=/tmp/retify_out

# Terminal 2: Create the FIFOs (if they don't exist)
mkfifo /tmp/retify_in /tmp/retify_out
```

2. **Send queries**:
```bash
# Terminal 3: Send a query
echo "get_node <uuid>" > /tmp/retify_in

# Read the response
cat /tmp/retify_out
```

3. **Multiple queries** (separated by double newlines):
```bash
echo -e "get_node <uuid1>\n\nget_neighbour <uuid2>" > /tmp/retify_in
```

## Architecture

### Components

- **main.rs**: Entry point, FIFO management, and query processing
- **model.rs**: Core data structures and graph algorithms
  - `KGraph`: Main knowledge graph structure
  - `KNode`: Individual graph nodes
  - `Pipe`: FIFO communication abstraction
- **helper.rs**: Command-line argument parsing

### Data Structures

#### KGraph
The main knowledge graph structure with:
- Adjacency list representation
- Support for directed edges
- Various graph algorithms (traversal, path finding, cycle detection)

#### KNode
Individual graph nodes containing:
- UUID-based identification
- Binary data payload
- Parent and child relationships

#### Pipe
Abstraction for FIFO communication:
- Separate RX/TX buffers
- Support for same-pipe or separate-pipe configurations
- Thread-safe operations using Arc<Mutex<>>

## Sample Knowledge Graph

The application includes a pre-populated knowledge graph with relationships between:

- **Linear Data Structures**: Array, DynamicArray, LinkedList (singly, doubly, circular)
- **Stack/Queue**: Stack, Queue, Deque, PriorityQueue
- **Trees**: Tree, BinaryTree, BST, AVL, RedBlack, B-Tree, Trie, SegmentTree, FenwickTree, Heap
- **Graphs**: Graph, Directed, Undirected, Weighted, Complete, Bipartite
- **Hash Structures**: HashTable, HashMap, HashSet, BloomFilter
- **Algorithms**: DFS, BFS, Dijkstra, Bellman-Ford, Floyd-Warshall, A*, Prim, Kruskal
- **Complexity**: O(1), O(log n), O(n), O(n log n), O(n²)
- **Usage Patterns**: RandomAccess, SequentialAccess, FastInsertion, FastDeletion, FastSearch, MemoryEfficient

## Graph Operations

### Traversal
- `dfs_traverse(start_uuid)`: Depth-first traversal
- `bfs_traverse(start_uuid)`: Breadth-first traversal
- `cycle_aware_traverse(start_uuid)`: DFS with cycle detection

### Path Finding
- `find_path(start_uuid, end_uuid)`: Find shortest path
- `find_all_paths(start_uuid, end_uuid)`: Find all possible paths

### Analysis
- `has_cycle()`: Detect cycles in the graph
- `topological_sort()`: Return topological ordering (if acyclic)
- `find_nodes_within_distance(uuid, min_dist, max_dist)`: Find nodes within distance range

### Node Operations
- `add_node(data)`: Add a new node
- `add_edge(parent_uuid, child_uuid)`: Add directed edge
- `remove_node(uuid)`: Remove node and associated edges
- `remove_edge(parent_uuid, child_uuid)`: Remove edge
- `get_node(uuid)`: Retrieve node by UUID
- `get_neighbors(uuid)`: Get adjacent nodes

## License

GPL-3.0-only - See LICENSE file for details

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust naming conventions (snake_case for functions/variables, UpperCamelCase for types)
- All warnings are addressed before submitting PRs
- New features include appropriate tests

## Troubleshooting

### FIFO Creation Issues
If you encounter permission issues with FIFO creation:
```bash
# Ensure /tmp directory is writable
sudo chmod 1777 /tmp

# Or specify a custom pipe location in a writable directory
cargo run -- --ipipe=/path/to/writable/input_pipe
```

### Build Errors
Ensure you have the correct Rust edition:
```bash
rustup update
rustup default stable
```

### UUID Parsing
When querying nodes, ensure UUIDs are in the standard format:
```
550e8400-e29b-41d4-a716-446655440000
```
````

### `src/helper.rs`

- 1,882 bytes; 72 lines; SHA-256 `10349d352704515e2c74d81fb3925da81e4160cb2589a158bff200378831132d`.

```rust
pub mod helper {
    use std::process::exit;



    const DBG_STR: &str = "";
    const OK:i32 = 0;
    // const ERR:i32 = -1;


    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool,
        pub ipipe: Option<String>,
        pub opipe: Option<String>,
        pub sess: bool,
    }


    pub fn help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false,ipipe:None,opipe:None,sess:true}
        }

        pub fn parse_args(&mut self){
            let args: Vec<String> = std::env::args().skip(1).collect();
           for i in &args{
                if i == "-d" || i == "--debug" || i == " --DEBUG" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == " --HELP" || i == "-H"{
                    help();
                } else if i.starts_with("--ipipe=") || i.starts_with("-ip="){
                    self.ipipe = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i.starts_with("--opipe=") || i.starts_with("-op="){
                    self.opipe = Some(i[i.find("=").unwrap()+1..].to_string());
                } else if i == "--session" || i == "--sess" || i == "-s" {
                    self.sess = if self.sess {false}else{true};
                }else{
                    help();
                }
           } 
           match (self.ipipe.is_none(),self.opipe.is_none()){
            (true,true) => {                
                self.ipipe = Some("/tmp/iopipe".to_string());
                self.opipe = self.ipipe.clone();
            },
            (true,false) => {
                self.opipe = self.ipipe.clone();
            },
            (false,true) => {
                self.ipipe = self.opipe.clone()
            },
            _ => {}
           }
        }

    }


    





}
```

### `src/main.rs`

- 8,244 bytes; 200 lines; SHA-256 `698e2d677d0f44fe45ce167a56597d9e65164b0800d5e8413c0f4c14f98c458a`.

```rust
use crate::model::model::{generate_sample_graph};
use crate::{helper::helper::CLI, model::model::Pipe};
use std::fs;
use std::io::{Read, Write};
use std::os::unix::fs::FileTypeExt;
use std::sync::{Arc, Mutex};
use std::thread;
use nix::unistd::mkfifo;
use nix::sys::stat::Mode;
use uuid::Uuid;

mod helper;
mod model;

fn init_fifo(path: &str) {
    if let Ok(metadata) = fs::metadata(path) {
        if metadata.file_type().is_fifo() {
            return;
        }
    } else {
        if let Err(e) = mkfifo(path, Mode::from_bits_truncate(0o666)) {
            eprintln!("Failed to create FIFO {}: {}", path, e);
            std::process::exit(1);
        }
    }
}

fn main() {
    let mut clargs = CLI::new();
    clargs.parse_args();
    let knowledge = generate_sample_graph();
    if clargs.dbg{
        println!("{clargs:?}");
    }
    let pipe = Arc::new(Mutex::new(if &clargs.ipipe != &clargs.opipe{
        Pipe::new(false)
    }else{
        Pipe::new(true)
    }));
    let pipe_clone_ip = Arc::clone(&pipe);
    let pipe_clone_op = Arc::clone(&pipe);

    let ip = clargs.ipipe.as_ref().unwrap();
    let op = clargs.opipe.as_ref().unwrap();
    let ip_clone = ip.to_string();
    let op_clone = op.to_string();

    init_fifo(ip);
    if ip != op {
        init_fifo(op);
    }



    let ip_thread = thread::spawn(move || {
        let mut input_file = fs::OpenOptions::new().read(true).open(&ip_clone).expect("Failed to open input FIFO");
        let mut buffer = [0u8; 4096];
        loop {
            match input_file.read(&mut buffer) {
                Ok(0) => {continue;}
                Ok(n) => {
                    let data = String::from_utf8_lossy(&buffer[..n]).to_string();
                    pipe_clone_ip.lock().unwrap().append(data.clone(), Some(crate::model::model::EPipeIo::Rx));
                }
                Err(e) => { panic!("Failed to read from input FIFO: {}", e);}
            }
        }
    });

    let op_thread = thread::spawn(move || {
        let mut output_file = fs::OpenOptions::new().read(true).open(&op_clone).expect("Failed to open output FIFO");
        let mut buffer = [0u8; 4096];
        loop {
            match output_file.read(&mut buffer) {
                Ok(0) => {continue;}
                Ok(n) => {
                    let data = String::from_utf8_lossy(&buffer[..n]).to_string();
                    pipe_clone_op.lock().unwrap().append(data.clone(), Some(crate::model::model::EPipeIo::Tx));
                }
                Err(e) => { panic!("Failed to read from output FIFO: {}", e);}
            }
        }
    });



    let mut write_file = fs::OpenOptions::new().write(true).open(op).expect("Failed to open output FIFO for writing");
    let _curp = knowledge.tree.as_ref().unwrap().uuid;
    loop {
        thread::sleep(std::time::Duration::from_millis(10));        
        let (rx_data, tx_data) = pipe.lock().unwrap().peek(None);
        
        if let Some(data) = rx_data {
            // TODO: Add processing logic here for data from input pipe
            // Process the data as needed before writing to output pipe
            let arg = data.trim();
            if arg.len() == 0{
                break;
            }
            let mut full_buff= String::new();
            let queries = arg.split("\n\n").collect::<Vec<&str>>();
            for query in queries{ 
                let mut buff = String::new();
                let args = query.split(" ").collect::<Vec<&str>>();
                if args.len() == 1{
                    let neigh = knowledge.get_neighbors(args[0].parse::<Uuid>().expect("Uuid is a whole number"));
                    for x in &neigh{
                        let nd = knowledge.get_node(*x);
                        if let Some(z) = nd{
                            buff += &String::from_utf8(z.data.to_vec()).unwrap();
                        }else{
                            buff += "Not found";
                        }    
                        buff += "\n\n\n";
                    }
                }else{
                    let cmnd = args[0];
                    match cmnd{
                        "get_node" => {
                            for nd_uid in args.iter().skip(1){
                                let uuid = nd_uid.parse::<Uuid>().expect("Uuid is a unsigned integer");
                                let ret = knowledge.get_node(uuid);
                                if let Some(p) = ret{
                                     buff += &String::from_utf8(p.data.to_vec()).unwrap();
                                } else{
                                    buff += "Not Found";
                                }
                                buff += "\n\n\n";
                            }
                        },
                        "get_neighbour" => {
                            for nd_uid in args.iter().skip(1){
                                let uuid = nd_uid.parse::<Uuid>().expect("Uuid is a unsigned integer");
                                let ret = knowledge.get_neighbors(uuid);
                                for j in &ret{
                                    if let Some(p) = knowledge.get_node(*j){
                                        buff += &String::from_utf8(p.data.to_vec()).unwrap();
                                    } else{
                                        buff += "Not Found";
                                    }
                                    buff += "\n"
                                }
                                buff += "\n\n\n";
                            }
                        },
                        "prune" => {
                            if args.len() < 3{
                                buff += "The args provided to prune subcommand where wrong/incorrectly provided\n\n\n";
                            }else{
                                let (mn,mx);
                                if args.len() == 3{
                                    mx = args[1].parse::<usize>().expect("Maximum is unsigned int");
                                    mn = 0;
                                }else{
                                    mn = args[1].parse::<usize>().expect("Minimum is unsigned int");
                                    mx = args[2].parse::<usize>().expect("Maximum is unsigned int");
                                }
                                for i in args.iter().skip(3){
                                    let uuid = i.parse::<Uuid>().expect("Uuid is a unsigned integer");
                                    let nodes_within_dist = knowledge.find_nodes_within_distance(uuid, mn, mx);
                                    for (node_uuid, dist) in nodes_within_dist {
                                        if let Some(node) = knowledge.get_node(node_uuid) {
                                            buff += &format!("UUID: {}, Distance: {}, Data: {}\n", node_uuid, dist, String::from_utf8(node.data.to_vec()).unwrap_or_else(|_| "Invalid UTF-8".to_string()));
                                        } else {
                                            buff += &format!("UUID: {}, Distance: {}, Data: Not Found\n", node_uuid, dist);
                                        }
                                    }
                                    buff += "\n\n\n";
                                }
                            }

                        }
                         _ => {},
                         
                    }
                }

                full_buff += "----------";
                full_buff += &buff;
            }

            if let Err(e) = write_file.write_all(full_buff.as_bytes()) {
                eprintln!("Failed to write to output FIFO: {}", e);
                break;
            }            
        }
        
        if let Some(data) = tx_data {
            let mut input_write = fs::OpenOptions::new().write(true).open(ip).expect("Failed to open input FIFO for writing");
            if let Err(e) = input_write.write_all(data.as_bytes()) {panic!("Failed to write to input FIFO: {}", e);}
        }
        if !clargs.sess{
            break;
        }
    }

    ip_thread.join().unwrap();
    op_thread.join().unwrap();

}
```

### `src/model.rs`

- 23,613 bytes; 650 lines; SHA-256 `19aa9a6a97e08f961fca89862b107e475fcd5f96c5219a4b470ca720380ffb76`.

```rust
pub mod model{
    use std::collections::{HashMap, HashSet};

use uuid::Uuid;


    pub struct Pipe{
        pub tx: Vec<String>,
        pub rx: Vec<String>,
        pub is_same: bool
    }

    pub enum EPipeIo { 
        Rx,
        Tx        
    }

    impl Pipe{
        pub fn new(is_same: bool) -> Self{
            Self { tx: vec![], rx: vec![], is_same}
        }

        pub fn append(&mut self,data: String,ep: Option<EPipeIo>) {
            if self.is_same{
                self.tx.push(data);
            }else{
                if let Some(e) = ep{
                    match e{
                        EPipeIo::Rx => {
                            self.rx.push(data);
                        },
                        EPipeIo::Tx => {
                            self.tx.push(data);
                        },
                    }
                }else{
                    self.tx.push(data.clone());
                    self.rx.push(data);
                }
            }
        }

    pub fn peek(&self,ep:Option<EPipeIo>) -> (Option<String>,Option<String>){
        if let Some(e) = ep{
            match e{
                EPipeIo::Rx => {
                    return (self.rx.last().cloned(),None);
                },
                EPipeIo::Tx => {
                    return (None,self.tx.last().cloned());
                }
            }
        }else{
            return (self.rx.last().cloned(),self.tx.last().cloned());
        }
        
    }

    pub fn history(&self,ep:Option<EPipeIo>) -> (Option<String>,Option<String>){
        if let Some(e) = ep{
            match e{
                EPipeIo::Rx => {
                    return (Some(self.rx.clone().join("\n\n")),None);
                },
                EPipeIo::Tx => {
                    return (None,Some(self.tx.clone().join("\n\n")));
                }
            }
        }else{
            return (Some(self.rx.clone().join("\n\n")),Some(self.tx.clone().join("\n\n")))
        }        
    }

    pub fn len(&self,ep: EPipeIo) -> usize{
        match ep{
            EPipeIo::Rx => self.rx.len(),
            EPipeIo::Tx => self.tx.len(),
        }
    }

    pub fn pop(&self,ep:Option<EPipeIo>) -> (Option<String>,Option<String>){
        if let Some(e) = ep{
            match e{
                EPipeIo::Rx => {
                    return (self.rx.clone().pop(),None);
                },
                EPipeIo::Tx => {
                    return (None,self.tx.clone().pop());
                }
            }
        }else{
            return (self.rx.clone().pop(),self.tx.clone().pop());
        }        
    }

    }



    #[derive(Debug,Clone)]
    pub struct KGraph<'a>{
        pub tree: Option<KNode<'a>>,
        pub adj_l: HashMap<uuid::Uuid,HashMap<uuid::Uuid,KNode<'a>>>
    }

    impl <'a> KGraph<'a>{
        pub fn new() -> Self{
            let root = KNode::new(b"ROOT");
            let root_uuid = root.uuid;
            let mut adj_l = HashMap::new();
            adj_l.insert(root_uuid, HashMap::new());
            Self{tree:Some(root),adj_l}
        }

        pub fn add_node(&mut self, data: &'a [u8]) -> Uuid {
            let node = KNode::new(data);
            let uuid = node.uuid;
            self.adj_l.insert(uuid, HashMap::new());
            uuid
        }

        pub fn add_edge(&mut self, parent_uuid: Uuid, child_uuid: Uuid) -> bool {
            if !self.adj_l.contains_key(&parent_uuid) || !self.adj_l.contains_key(&child_uuid) {
                return false;
            }

            self.adj_l.get_mut(&parent_uuid).unwrap().insert(child_uuid, KNode::new(b""));
            true
        }

        pub fn remove_node(&mut self, uuid: Uuid) -> bool {
            if !self.adj_l.contains_key(&uuid) {
                return false;
            }

            self.adj_l.remove(&uuid);
            for neighbors in self.adj_l.values_mut() {
                neighbors.remove(&uuid);
            }
            true
        }

        pub fn remove_edge(&mut self, parent_uuid: Uuid, child_uuid: Uuid) -> bool {
            if let Some(neighbors) = self.adj_l.get_mut(&parent_uuid) {
                neighbors.remove(&child_uuid);
                return true;
            }
            false
        }

        pub fn get_node(&self, uuid: Uuid) -> Option<&KNode<'a>> {
            self.adj_l.get(&uuid).map(|_| {
                for node in self.adj_l.values() {
                    for n in node.values() {
                        if n.uuid == uuid {
                            return n;
                        }
                    }
                }
                if let Some(root) = &self.tree {
                    if root.uuid == uuid {
                        return root;
                    }
                }
                unreachable!()
            })
        }

        pub fn get_neighbors(&self, uuid: Uuid) -> Vec<Uuid> {
            self.adj_l.get(&uuid)
                .map(|neighbors| neighbors.keys().cloned().collect())
                .unwrap_or_default()
        }

        pub fn has_cycle(&self) -> bool {
            let mut visited = HashSet::new();
            let mut recursion_stack = HashSet::new();

            for uuid in self.adj_l.keys() {
                if !visited.contains(uuid) {
                    if self.dfs_cycle_check(*uuid, &mut visited, &mut recursion_stack) {
                        return true;
                    }
                }
            }
            false
        }

        fn dfs_cycle_check(&self, uuid: Uuid, visited: &mut HashSet<Uuid>, recursion_stack: &mut HashSet<Uuid>) -> bool {
            visited.insert(uuid);
            recursion_stack.insert(uuid);

            if let Some(neighbors) = self.adj_l.get(&uuid) {
                for neighbor_uuid in neighbors.keys() {
                    if !visited.contains(neighbor_uuid) {
                        if self.dfs_cycle_check(*neighbor_uuid, visited, recursion_stack) {
                            return true;
                        }
                    } else if recursion_stack.contains(neighbor_uuid) {
                        return true;
                    }
                }
            }

            recursion_stack.remove(&uuid);
            false
        }

        pub fn get_next_hops(&self, uuid: Uuid) -> Vec<Uuid> {
            self.get_neighbors(uuid)
        }

        pub fn get_next_hops_cycle_aware(&self, uuid: Uuid, visited: &HashSet<Uuid>) -> Vec<Uuid> {
            self.get_neighbors(uuid)
                .into_iter()
                .filter(|neighbor_uuid| !visited.contains(neighbor_uuid))
                .collect()
        }

        pub fn dfs_traverse(&self, start_uuid: Uuid) -> Vec<Uuid> {
            let mut visited = HashSet::new();
            let mut result = Vec::new();
            self.dfs_helper(start_uuid, &mut visited, &mut result);
            result
        }

        fn dfs_helper(&self, uuid: Uuid, visited: &mut HashSet<Uuid>, result: &mut Vec<Uuid>) {
            visited.insert(uuid);
            result.push(uuid);

            for neighbor_uuid in self.get_neighbors(uuid) {
                if !visited.contains(&neighbor_uuid) {
                    self.dfs_helper(neighbor_uuid, visited, result);
                }
            }
        }

        pub fn bfs_traverse(&self, start_uuid: Uuid) -> Vec<Uuid> {
            let mut visited = HashSet::new();
            let mut result = Vec::new();
            let mut queue = std::collections::VecDeque::new();

            visited.insert(start_uuid);
            queue.push_back(start_uuid);

            while let Some(uuid) = queue.pop_front() {
                result.push(uuid);

                for neighbor_uuid in self.get_neighbors(uuid) {
                    if !visited.contains(&neighbor_uuid) {
                        visited.insert(neighbor_uuid);
                        queue.push_back(neighbor_uuid);
                    }
                }
            }

            result
        }

        pub fn cycle_aware_traverse(&self, start_uuid: Uuid) -> Vec<Uuid> {
            let mut visited = HashSet::new();
            let mut result = Vec::new();
            self.cycle_aware_dfs(start_uuid, &mut visited, &mut result);
            result
        }

        fn cycle_aware_dfs(&self, uuid: Uuid, visited: &mut HashSet<Uuid>, result: &mut Vec<Uuid>) {
            visited.insert(uuid);
            result.push(uuid);

            for neighbor_uuid in self.get_next_hops_cycle_aware(uuid, visited) {
                self.cycle_aware_dfs(neighbor_uuid, visited, result);
            }
        }

        pub fn find_path(&self, start_uuid: Uuid, end_uuid: Uuid) -> Option<Vec<Uuid>> {
            let mut visited = HashSet::new();
            let mut path = Vec::new();
            
            if self.dfs_path(start_uuid, end_uuid, &mut visited, &mut path) {
                Some(path)
            } else {
                None
            }
        }

        fn dfs_path(&self, current: Uuid, target: Uuid, visited: &mut HashSet<Uuid>, path: &mut Vec<Uuid>) -> bool {
            visited.insert(current);
            path.push(current);

            if current == target {
                return true;
            }

            for neighbor_uuid in self.get_neighbors(current) {
                if !visited.contains(&neighbor_uuid) {
                    if self.dfs_path(neighbor_uuid, target, visited, path) {
                        return true;
                    }
                }
            }

            path.pop();
            false
        }

        pub fn find_all_paths(&self, start_uuid: Uuid, end_uuid: Uuid) -> Vec<Vec<Uuid>> {
            let mut visited = HashSet::new();
            let mut all_paths = Vec::new();
            let mut current_path = Vec::new();
            
            self.dfs_all_paths(start_uuid, end_uuid, &mut visited, &mut current_path, &mut all_paths);
            all_paths
        }

        fn dfs_all_paths(&self, current: Uuid, target: Uuid, visited: &mut HashSet<Uuid>, current_path: &mut Vec<Uuid>, all_paths: &mut Vec<Vec<Uuid>>) {
            visited.insert(current);
            current_path.push(current);

            if current == target {
                all_paths.push(current_path.clone());
            } else {
                for neighbor_uuid in self.get_neighbors(current) {
                    if !visited.contains(&neighbor_uuid) {
                        self.dfs_all_paths(neighbor_uuid, target, visited, current_path, all_paths);
                    }
                }
            }

            current_path.pop();
            visited.remove(&current);
        }

        pub fn topological_sort(&self) -> Option<Vec<Uuid>> {
            if self.has_cycle() {
                return None;
            }
            let mut in_degree = HashMap::new();
            let mut result = Vec::new();
            let mut queue = std::collections::VecDeque::new();
            for uuid in self.adj_l.keys() {
                in_degree.insert(*uuid, 0);
            }

            for neighbors in self.adj_l.values() {
                for neighbor_uuid in neighbors.keys() {
                    *in_degree.entry(*neighbor_uuid).or_insert(0) += 1;
                }
            }

            for (uuid, degree) in &in_degree {
                if *degree == 0 {
                    queue.push_back(*uuid);
                }
            }

            while let Some(uuid) = queue.pop_front() {
                result.push(uuid);

                for neighbor_uuid in self.get_neighbors(uuid) {
                    let degree = in_degree.get_mut(&neighbor_uuid).unwrap();
                    *degree -= 1;
                    if *degree == 0 {
                        queue.push_back(neighbor_uuid);
                    }
                }
            }

            if result.len() == self.adj_l.len() {
                Some(result)
            } else {
                None
            }
        }

        pub fn find_nodes_within_distance(&self, start_uuid: Uuid, min_dist: usize, max_dist: usize) -> Vec<(Uuid, usize)> {
            let mut result = Vec::new();
            let mut queue = std::collections::VecDeque::new();
            let mut visited = HashSet::new();

            queue.push_back((start_uuid, 0));
            visited.insert(start_uuid);

            while let Some((uuid, dist)) = queue.pop_front() {
                if dist >= min_dist && dist <= max_dist && uuid != start_uuid {
                    result.push((uuid, dist));
                }

                if dist < max_dist {
                    for neighbor_uuid in self.get_neighbors(uuid) {
                        if !visited.contains(&neighbor_uuid) {
                            visited.insert(neighbor_uuid);
                            queue.push_back((neighbor_uuid, dist + 1));
                        }
                    }
                }
            }

            result.sort_by_key(|(_, dist)| *dist);
            result
        }




    }


    #[derive(Debug,Clone)]
    pub struct KNode<'a>{
        pub data: &'a [u8],
        pub uuid: Uuid,
        pub children: Vec<Uuid>,
        pub parents: Vec<Uuid>,
        pub visited: bool,
    }

    impl <'a> KNode<'a>{
        pub fn new(data: &'a [u8]) -> Self{
            Self { data, uuid: Uuid::new_v4(),children: Vec::new(),parents: Vec::new(),visited: false}
        }

        pub fn add_child(&mut self, child_uuid: Uuid) {
            if !self.children.contains(&child_uuid) {
                self.children.push(child_uuid);
            }
        }

        pub fn add_parent(&mut self, parent_uuid: Uuid) {
            if !self.parents.contains(&parent_uuid) {
                self.parents.push(parent_uuid);
            }
        }

        pub fn remove_child(&mut self, child_uuid: &Uuid) {
            self.children.retain(|x| x != child_uuid);
        }

        pub fn remove_parent(&mut self, parent_uuid: &Uuid) {
            self.parents.retain(|x| x != parent_uuid);
        }

        pub fn get_str(&self) -> String{
            String::from_utf8(self.data.to_vec()).unwrap()
        }
    }


    pub fn generate_sample_graph() -> KGraph<'static> {
        let mut graph = KGraph::new();
        
        // Linear Data Structures
        let array_node = graph.add_node(b"Array");
        let dynamic_array_node = graph.add_node(b"DynamicArray");
        let linked_list_node = graph.add_node(b"LinkedList");
        let singly_linked_node = graph.add_node(b"SinglyLinkedList");
        let doubly_linked_node = graph.add_node(b"DoublyLinkedList");
        let circular_linked_node = graph.add_node(b"CircularLinkedList");
        
        // Stack and Queue
        let stack_node = graph.add_node(b"Stack");
        let queue_node = graph.add_node(b"Queue");
        let deque_node = graph.add_node(b"Deque");
        let priority_queue_node = graph.add_node(b"PriorityQueue");
        
        // Tree Data Structures
        let tree_node = graph.add_node(b"Tree");
        let binary_tree_node = graph.add_node(b"BinaryTree");
        let bst_node = graph.add_node(b"BinarySearchTree");
        let avl_node = graph.add_node(b"AVLTree");
        let red_black_node = graph.add_node(b"RedBlackTree");
        let b_tree_node = graph.add_node(b"BTree");
        let b_plus_tree_node = graph.add_node(b"BPlusTree");
        let trie_node = graph.add_node(b"Trie");
        let prefix_tree_node = graph.add_node(b"PrefixTree");
        let segment_tree_node = graph.add_node(b"SegmentTree");
        let fenwick_tree_node = graph.add_node(b"FenwickTree");
        let heap_node = graph.add_node(b"Heap");
        let min_heap_node = graph.add_node(b"MinHeap");
        let max_heap_node = graph.add_node(b"MaxHeap");
        let binary_heap_node = graph.add_node(b"BinaryHeap");
        
        // Graph Data Structures
        let graph_node = graph.add_node(b"Graph");
        let directed_graph_node = graph.add_node(b"DirectedGraph");
        let undirected_graph_node = graph.add_node(b"UndirectedGraph");
        let weighted_graph_node = graph.add_node(b"WeightedGraph");
        let complete_graph_node = graph.add_node(b"CompleteGraph");
        let bipartite_graph_node = graph.add_node(b"BipartiteGraph");
        
        // Hash-based Structures
        let hash_table_node = graph.add_node(b"HashTable");
        let hash_map_node = graph.add_node(b"HashMap");
        let hash_set_node = graph.add_node(b"HashSet");
        let bloom_filter_node = graph.add_node(b"BloomFilter");
        
        // Graph Algorithms
        let traversal_node = graph.add_node(b"Traversal");
        let dfs_node = graph.add_node(b"DFS");
        let bfs_node = graph.add_node(b"BFS");
        let cycle_node = graph.add_node(b"Cycle");
        let path_node = graph.add_node(b"Path");
        let shortest_path_node = graph.add_node(b"ShortestPath");
        let dijkstra_node = graph.add_node(b"Dijkstra");
        let bellman_ford_node = graph.add_node(b"BellmanFord");
        let floyd_warshall_node = graph.add_node(b"FloydWarshall");
        let a_star_node = graph.add_node(b"AStar");
        let mst_node = graph.add_node(b"MinimumSpanningTree");
        let prim_node = graph.add_node(b"Prim");
        let kruskal_node = graph.add_node(b"Kruskal");
        let topological_node = graph.add_node(b"TopologicalSort");
        let kahn_node = graph.add_node(b"Kahn");
        let dfs_topo_node = graph.add_node(b"DFSTopological");
        
        // Complexity Concepts
        let o1_node = graph.add_node(b"O1");
        let on_node = graph.add_node(b"On");
        let ologn_node = graph.add_node(b"Ologn");
        let onlogn_node = graph.add_node(b"Onlogn");
        let on2_node = graph.add_node(b"On2");
        
        // Usage Patterns
        let random_access_node = graph.add_node(b"RandomAccess");
        let sequential_access_node = graph.add_node(b"SequentialAccess");
        let insertion_node = graph.add_node(b"FastInsertion");
        let deletion_node = graph.add_node(b"FastDeletion");
        let search_node = graph.add_node(b"FastSearch");
        let memory_efficient_node = graph.add_node(b"MemoryEfficient");
        
        // Linear Structure Relationships
        graph.add_edge(array_node, dynamic_array_node);
        graph.add_edge(linked_list_node, singly_linked_node);
        graph.add_edge(linked_list_node, doubly_linked_node);
        graph.add_edge(linked_list_node, circular_linked_node);
        graph.add_edge(dynamic_array_node, stack_node);
        graph.add_edge(dynamic_array_node, queue_node);
        graph.add_edge(dynamic_array_node, deque_node);
        graph.add_edge(heap_node, priority_queue_node);
        
        // Tree Hierarchy
        graph.add_edge(tree_node, binary_tree_node);
        graph.add_edge(binary_tree_node, bst_node);
        graph.add_edge(bst_node, avl_node);
        graph.add_edge(bst_node, red_black_node);
        graph.add_edge(tree_node, b_tree_node);
        graph.add_edge(b_tree_node, b_plus_tree_node);
        graph.add_edge(trie_node, prefix_tree_node);
        graph.add_edge(tree_node, trie_node);
        graph.add_edge(tree_node, segment_tree_node);
        graph.add_edge(tree_node, fenwick_tree_node);
        graph.add_edge(heap_node, binary_heap_node);
        graph.add_edge(binary_heap_node, min_heap_node);
        graph.add_edge(binary_heap_node, max_heap_node);
        
        // Graph Hierarchy
        graph.add_edge(graph_node, directed_graph_node);
        graph.add_edge(graph_node, undirected_graph_node);
        graph.add_edge(graph_node, weighted_graph_node);
        graph.add_edge(graph_node, complete_graph_node);
        graph.add_edge(graph_node, bipartite_graph_node);
        
        // Hash Structure Relationships
        graph.add_edge(hash_table_node, hash_map_node);
        graph.add_edge(hash_table_node, hash_set_node);
        graph.add_edge(hash_table_node, bloom_filter_node);
        
        // Algorithm Relationships
        graph.add_edge(traversal_node, dfs_node);
        graph.add_edge(traversal_node, bfs_node);
        graph.add_edge(graph_node, traversal_node);
        graph.add_edge(graph_node, cycle_node);
        graph.add_edge(graph_node, path_node);
        graph.add_edge(path_node, shortest_path_node);
        graph.add_edge(shortest_path_node, dijkstra_node);
        graph.add_edge(shortest_path_node, bellman_ford_node);
        graph.add_edge(shortest_path_node, floyd_warshall_node);
        graph.add_edge(shortest_path_node, a_star_node);
        graph.add_edge(graph_node, mst_node);
        graph.add_edge(mst_node, prim_node);
        graph.add_edge(mst_node, kruskal_node);
        graph.add_edge(graph_node, topological_node);
        graph.add_edge(topological_node, kahn_node);
        graph.add_edge(topological_node, dfs_topo_node);
        
        // Complexity Ordering (O(1) < O(log n) < O(n) < O(n log n) < O(n²))
        graph.add_edge(o1_node, ologn_node);
        graph.add_edge(ologn_node, on_node);
        graph.add_edge(on_node, onlogn_node);
        graph.add_edge(onlogn_node, on2_node);
        
        // Data Structure to Complexity Mappings
        graph.add_edge(array_node, o1_node);
        graph.add_edge(array_node, random_access_node);
        graph.add_edge(dynamic_array_node, on_node);
        graph.add_edge(linked_list_node, on_node);
        graph.add_edge(linked_list_node, sequential_access_node);
        graph.add_edge(linked_list_node, insertion_node);
        graph.add_edge(linked_list_node, deletion_node);
        graph.add_edge(stack_node, o1_node);
        graph.add_edge(stack_node, insertion_node);
        graph.add_edge(queue_node, o1_node);
        graph.add_edge(queue_node, insertion_node);
        graph.add_edge(hash_table_node, o1_node);
        graph.add_edge(hash_table_node, search_node);
        graph.add_edge(bst_node, ologn_node);
        graph.add_edge(bst_node, search_node);
        graph.add_edge(avl_node, ologn_node);
        graph.add_edge(avl_node, search_node);
        graph.add_edge(red_black_node, ologn_node);
        graph.add_edge(red_black_node, search_node);
        graph.add_edge(heap_node, o1_node);
        graph.add_edge(heap_node, search_node);
        graph.add_edge(trie_node, on_node);
        graph.add_edge(trie_node, search_node);
        graph.add_edge(bloom_filter_node, o1_node);
        graph.add_edge(bloom_filter_node, memory_efficient_node);
        
        // Algorithm Complexity
        graph.add_edge(dijkstra_node, onlogn_node);
        graph.add_edge(bellman_ford_node, on2_node);
        graph.add_edge(floyd_warshall_node, on2_node);
        graph.add_edge(prim_node, onlogn_node);
        graph.add_edge(kruskal_node, onlogn_node);
        graph.add_edge(topological_node, on_node);
        
        // Usage Pattern Relationships
        graph.add_edge(array_node, random_access_node);
        graph.add_edge(linked_list_node, sequential_access_node);
        graph.add_edge(stack_node, insertion_node);
        graph.add_edge(queue_node, insertion_node);
        graph.add_edge(hash_table_node, search_node);
        graph.add_edge(bloom_filter_node, memory_efficient_node);
        
        // Cross-structure relationships
        graph.add_edge(bst_node, heap_node);
        graph.add_edge(priority_queue_node, heap_node);
        graph.add_edge(hash_map_node, search_node);
        graph.add_edge(hash_set_node, search_node);
        
        graph
    }

    pub fn perform(_args: Vec<&str>) -> String{
        let ret = "".to_string();
        ret
    }



}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 6,576 bytes; 252 lines; SHA-256 `3c48380b696731ea4f1c4cfaec9917ab43c899ea25bfce64b0f0d08d9cbaaae7`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "Retify"
version = "0.1.0"
dependencies = [
 "nix",
 "uuid",
]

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
version = "0.4.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "300e883d756b2e4ec94e02791f39b04b522276138852cfc41d9fb7e904106099"
dependencies = [
 "cfg-if",
 "libc",
 "r-efi",
]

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
name = "nix"
version = "0.29.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "71e2746dc3a24dd78b3cfcb7be93368c6de9963d30f43a6a73998a9cf4b17b46"
dependencies = [
 "bitflags",
 "cfg-if",
 "cfg_aliases",
 "libc",
]

[[package]]
name = "once_cell"
version = "1.21.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9f7c3e4beb33f85d45ae3e3a1792185706c8e16d043238c593331cc7cd313b50"

[[package]]
name = "pin-project-lite"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a89322df9ebe1c1578d689c92318e070967d1042b512afbe49518723f4e6d5cd"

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
version = "6.0.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8dcc9c7d52a811697d2151c701e0d08956f92b0e24136cf4cf27b57a6a0d9bf"

[[package]]
name = "rustversion"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf54715a573b99ac80df0bc206da022bcd442c974952c7b9720069370852e21f"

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
name = "slab"
version = "0.4.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c790de23124f9ab44544d7ac05d60440adc586479ce501c1d6d7da3cd8c9cf5"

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
name = "unicode-ident"
version = "1.0.24"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6e4313cd5fcd3dad5cafa179702e2b244f760991f45397d14d4ebf38247da75"

[[package]]
name = "uuid"
version = "1.25.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f053576934f05a761a402421fbbe3d425d9366f75f978806a037b3ca481abecc"
dependencies = [
 "getrandom",
 "js-sys",
 "serde_core",
 "wasm-bindgen",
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
```
