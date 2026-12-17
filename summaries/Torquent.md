# Torquent — Project context archive

> Generated 2026-12-18 from `Projects/Torquent`. Complete included text files are embedded below.

## Project metadata

- Name: `Torquent`
- Greek sin: epsilon
- Era: I — The Primordial Sins
- Sin: Epsilon
- Subtitle: A Go BitTorrent client project with a custom bencode parser, tracker announces, peer handshakes, and piece-request code.
- Description: Torquent parses torrent metadata into a bencode tree, preserves the raw info dictionary span for hashing, extracts tracker and file metadata, announces over HTTP, decodes compact peer lists, and implements BitTorrent peer-wire handshake and piece-request flows. It also explores v1/v2 metadata hashing and concurrent worker organization.
- GitHub repository: https://github.com/IhitplayzYT/Torquent
- Technology stack: Go, Bencode, BitTorrent v1/v2 Concepts, HTTP Trackers, TCP, SHA-1 / SHA-256
- Source directory: `Projects/Torquent/`
- Included readable files: 12 (30,123 bytes)
- Excluded paths/assets: 4 (17,752,971 bytes)

## Directory and file inventory

```text
Torquent/
  archlinux-2026.04.01-x86_64.iso.torrent [excluded; 83,824 bytes]
  benparse.go
  bentraverse.go
  data.go
  errors.go
  go.mod
  helper.go
  main.go
  mod [excluded; 8,818,992 bytes]
  README.md
  routing.go
  test.torrent [excluded; 752 bytes]
  torquent [excluded; 8,849,403 bytes]
  torrentcfg.go
  try.torrent
  worker.go
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 14,928,286 bytes across files.

## Dependency and build files

- `go.mod`

## README documentation and usage

### `README.md`

# Torquent

A lightweight BitTorrent client written in Go that supports both BitTorrent protocol v1 and v2. Torquent can parse torrent files, communicate with trackers, connect to peers, and download files using the BitTorrent protocol.

## Why Torquent?

Torquent was built as an educational project to understand the BitTorrent protocol from first principles. It implements:

- **Bencoding parser**: Custom implementation of the BitTorrent encoding format
- **Dual protocol support**: Handles both BitTorrent v1 (SHA1) and v2 (SHA256/Merkle trees)
- **Peer-to-peer communication**: Implements the BitTorrent peer wire protocol
- **Tracker communication**: HTTP-based tracker announcements and peer discovery
- **Clean architecture**: Modular design with separate components for parsing, networking, and data management

## Features

- Parse `.torrent` files (Bencoding format)
- Support for BitTorrent v1 and v2 torrents
- HTTP tracker communication with compact peer responses
- IPv4 peer connections with BitTorrent handshake
- Piece request and download protocol
- Debug mode for protocol inspection
- Multi-threaded worker pool (experimental)
- Custom input/output directory support

## Dependencies

Torquent is written in pure Go and uses only the standard library:

- `crypto/sha1` - SHA1 hashing for v1 torrents
- `crypto/sha256` - SHA256 hashing for v2 torrents
- `encoding/binary` - Binary encoding for peer protocol
- `net` - TCP networking for peer connections
- `net/http` - HTTP client for tracker communication
- `net/url` - URL encoding for tracker queries
- `io` - I/O operations
- `os` - File system operations
- `sync` - Concurrency primitives for worker pool
- `time` - Timeouts and delays

No external dependencies required.

## Installation

### Prerequisites

- Go 1.26.1 or later

### Build from source

```bash
# Clone the repository
git clone <repository-url>
cd Torquent

# Build the binary
go build -o torquent

# (Optional) Install to system
go install
```

## Usage

### Basic Usage

Download a torrent file:

```bash
./torquent example.torrent
```

### Command Line Options

```
./Torquent [-d|-t|-o|-i|-h] <TORRENT_FILES> ...

Options:
  -d              Enables debug mode (prints parsed torrent structure and protocol messages)
  -t              Enables multi-threaded mode (experimental)
  -i=/path/to/dir Input directory to search for torrent files
  -o=/path/to/dir Output directory for downloaded files
  -h              Displays help menu
```

### Examples

**Basic download:**
```bash
./torquent archlinux-2026.04.01-x86_64.iso.torrent
```

**Debug mode (inspect torrent structure):**
```bash
./torquent -d example.torrent
```

**Custom output directory:**
```bash
./torquent -o=/home/user/Downloads example.torrent
```

**Multiple torrent files:**
```bash
./torquent file1.torrent file2.torrent file3.torrent
```

**Using input directory:**
```bash
./torquent -i=/home/user/Torrents
```

**Full example with all options:**
```bash
./torquent -d -o=/home/user/Downloads -i=/home/user/Torrents example.torrent
```

## Architecture

Torquent is organized into several modules:

### Core Components

- **`main.go`**: Entry point, CLI initialization, and main download loop
- **`benparse.go`**: Bencoding parser for torrent files
  - Parses dictionaries, lists, integers, and byte strings
  - Validates torrent file structure
- **`bentraverse.go`**: Tree traversal and utility functions
  - Converts parsed BNode to native Go types
  - Calculates Merkle roots for v1/v2 identification
  - Parses tracker responses for peer information
- **`torrentcfg.go`**: Torrent metadata extraction
  - Extracts announce URLs, file info, piece hashes
  - Handles both single-file and multi-file torrents
- **`routing.go`**: Tracker communication
  - Generates tracker announce URLs
  - HTTP requests to trackers
  - Peer ID generation
- **`data.go`**: Peer protocol implementation
  - TCP connections to peers
  - BitTorrent handshake
  - Piece request and download
- **`helper.go`**: CLI parsing and utilities
  - Argument parsing
  - Directory creation
  - Helper functions
- **`worker.go`**: Worker pool for concurrent operations
  - Job queue implementation
  - Worker goroutines
- **`errors.go`**: Error code definitions

### Protocol Flow

1. **Parse torrent file**: Read and decode the `.torrent` file using Bencoding
2. **Extract metadata**: Get announce URL, file info, piece hashes
3. **Identify protocol**: Determine if torrent is v1, v2, or hybrid
4. **Announce to tracker**: Send HTTP request to get peer list
5. **Connect to peers**: Establish TCP connections with peers
6. **Handshake**: Perform BitTorrent handshake with info hash
7. **Download pieces**: Request and download file pieces from peers

### Bencoding Format

Torquent implements the Bencoding format used in torrent files:

- Integers: `i42e` → 42
- Strings: `5:hello` → "hello"
- Lists: `l4:item4:iteme` → ["item", "item"]
- Dictionaries: `d3:key5:valuee` → {"key": "value"}

## Limitations

- IPv6 peer support is not fully implemented (only parsing)
- DHT (Distributed Hash Table) is not supported
- uTP transport is not supported
- Magnet links are not supported (requires torrent file)
- Piece verification and reassembly is incomplete
- Rate limiting is not implemented
- Resume capability (fast resume) is not implemented

## Error Codes

Torquent uses the following error codes:

- `E_IO` (0): Input/output errors
- `E_FS` (1): File system errors
- `E_HELP` (2): Help requested
- `E_CLI` (3): CLI parsing errors
- `E_BEN` (4): Bencoding parse errors
- `E_FILE` (5): File format errors
- `E_HTTP` (6): HTTP request errors
- `E_NOTFOUND` (7): Required field not found
- `E_BADRES` (8): Bad response from tracker
- `E_NOPEER` (9): No peers available

## Testing

Test with sample torrent files:

```bash
# Debug mode to inspect structure
./torquent -d test.torrent

# Try with a real torrent
./torquent archlinux-2026.04.01-x86_64.iso.torrent
```

## Contributing

This is an educational project. Contributions are welcome, especially for:

- IPv6 peer implementation
- Piece verification and file reassembly
- DHT support
- Magnet link support
- Rate limiting
- Resume capability

## License

This project is provided as-is for educational purposes.

## Author

Built as a learning project to understand the BitTorrent protocol.

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `archlinux-2026.04.01-x86_64.iso.torrent` — binary or non-UTF-8 asset; 83,824 bytes
- `mod` — binary or non-UTF-8 asset; 8,818,992 bytes
- `test.torrent` — binary or non-UTF-8 asset; 752 bytes
- `torquent` — binary or non-UTF-8 asset; 8,849,403 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `benparse.go`
- 9: `type Btype int`
- 18: `type Span struct {`
- 22: `type BNode struct {`
- 31: `type Torrent struct {`
- 38: `func (t *Torrent) is_open() bool {`
- 42: `func (t *Torrent) open_file() {`
- 51: `func init_torrent(name string) Torrent {`
- 64: `func (self *Torrent) Parse() *BNode {`
- 86: `func (self *Torrent) eval_dict() map[string]*BNode {`
- 109: `func (self *Torrent) eval_list() []*BNode {`
- 125: `func (self *Torrent) eval_bstr() []byte {`
- 162: `func (self *Torrent) eval_int() int {`

### `bentraverse.go`
- 10: `func Traverse(node *BNode) any {`
- 33: `func print_tree(node *BNode, ident int) {`
- 69: `func findinfo(node *BNode) *BNode {`
- 82: `func (self *Torrent) Merkle_root(root *BNode) (v1_hash [20]byte, v2_hash [32]byte, is_v1 bool, is_v2 bool) {`
- 100: `type Peer_v4 struct {`
- 105: `type Peer_v6 struct {`
- 109: `type Peers struct {`
- 115: `func parse_resp_dict(dict map[string]any) Peers {`

### `data.go`
- 13: `func get_pieces(peers Peers, hash [20]byte, peerid [20]byte, cfg T_config) {`
- 102: `func contains_piece(buff []byte, idx int) bool {`
- 108: `func read_data(conn net.Conn) (id byte, payload []byte, err error) {`
- 124: `func get_block(conn net.Conn, idx, off, ln int) {`

### `errors.go`
- 3: `type Err int`

### `helper.go`
- 10: `type CLI struct {`
- 18: `func DEBUG_STR() {`
- 22: `func parse_cli(cwd string) CLI {`
- 102: `func If[T any](cond bool, tval T, fval T) T {`
- 109: `func WRN(a ...any) {}`

### `main.go`
- 8: `func init_cli() CLI {`
- 21: `func main() {`

### `routing.go`
- 18: `type Progress struct {`
- 24: `func gen_pid() string {`
- 42: `func (t T_config) fmt_hash(hash [20]byte) string {`
- 51: `func (t T_config) mk_v1query(hash [20]byte) (string, string) {`
- 56: `func (t T_config) mk_v2query(hash [32]byte) string {`
- 66: `func announce(url string) ([]byte, error) {`

### `torrentcfg.go`
- 8: `type T_config struct {`
- 19: `func (t T_config) show() {`
- 23: `func (t T_config) fmt_files() string {`
- 32: `type Fmeta struct {`
- 38: `func get_meta(cfg map[string]any) T_config {`

### `worker.go`
- 8: `type Job func()`
- 10: `func add_worker(job_queue <-chan Job, wg *sync.WaitGroup) {`
- 17: `func init_job_pool(cnt int, f func()) {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `benparse.go`

- 4,158 bytes; 200 lines; SHA-256 `ff1001e64335c208d4d57cf097b8db863c113c1d0f39c9c05b0597127305e7fc`.

```go
package main

import (
	"bytes"
	"fmt"
	"os"
)

type Btype int

const (
	BINT Btype = iota
	BSTR
	BLIST
	BDICT
)

type Span struct {
	strt, end int
}

type BNode struct {
	Type Btype
	Int  int
	Str  []byte
	List []*BNode
	Dict map[string]*BNode
	span Span
}

type Torrent struct {
	fname string
	doc   []byte
	cur   int
	node  *BNode
}

func (t *Torrent) is_open() bool {
	return len(t.doc) != 0
}

func (t *Torrent) open_file() {
	f, err := os.ReadFile(t.fname)
	if err != nil {
		fmt.Println("Unable to open the file")
		os.Exit(int(E_IO))
	}
	t.doc = f
}

func init_torrent(name string) Torrent {
	self := Torrent{fname: name}
	self.open_file()

	if len(self.doc) <= 1 {
		fmt.Println("Truncated/Corrupt torrent file provided")
		os.Exit(int(E_FILE))
	}
	self.cur = 0
	self.node = nil
	return self
}

func (self *Torrent) Parse() *BNode {
	if self.cur >= len(self.doc) {
		fmt.Println("EOF")
		os.Exit(int(E_FILE))
	}
	strt := self.cur
	switch self.doc[self.cur] {
	case 'd':
		self.cur++
		return &BNode{Type: BDICT, Dict: self.eval_dict(), span: Span{strt, self.cur}}
	case 'l':
		self.cur++
		return &BNode{Type: BLIST, List: self.eval_list(), span: Span{strt, self.cur}}
	case 'i':
		self.cur++
		return &BNode{Type: BINT, Int: self.eval_int(), span: Span{strt, self.cur}}
	default:
		return &BNode{Type: BSTR, Str: self.eval_bstr(), span: Span{strt, self.cur}}
	}
}

// d....e
func (self *Torrent) eval_dict() map[string]*BNode {
	ret := make(map[string]*BNode)
	var prev []byte = nil

	for self.cur < len(self.doc) && self.doc[self.cur] != 'e' {
		kb := self.eval_bstr()
		if prev != nil && bytes.Compare(kb, prev) <= 0 {
			fmt.Println("Parsing failed @ Dict due to unsorted Key-Value")
			os.Exit(int(E_FILE))
		}
		prev = kb
		ret[string(kb)] = self.Parse()
	}

	if self.cur >= len(self.doc) || self.doc[self.cur] != 'e' {
		fmt.Println("Parsing failed @ Dict due to Corrupt/Invalid file")
		os.Exit(int(E_FILE))
	}
	self.cur++
	return ret
}

// l....e
func (self *Torrent) eval_list() []*BNode {
	k := make([]*BNode, 0)

	for self.cur < len(self.doc) && self.doc[self.cur] != 'e' {
		k = append(k, self.Parse())
	}

	if self.cur >= len(self.doc) || self.doc[self.cur] != 'e' {
		fmt.Println("Parsing failed @ List due to Corrupt/Invalid file")
		os.Exit(int(E_FILE))
	}
	self.cur++
	return k
}

// 5:hello
func (self *Torrent) eval_bstr() []byte {
	strt := self.cur
	for self.cur < len(self.doc) && self.doc[self.cur] != ':' {
		self.cur++
	}
	if self.cur >= len(self.doc) {
		fmt.Println("Parsing failed @ Str due to Corrupt/Invalid file")
		os.Exit(int(E_FILE))
	}

	le := self.doc[strt:self.cur]

	if len(le) > 1 && le[0] == '0' {
		fmt.Println("Parsing failed @ Str due to leading zero in length")
		os.Exit(int(E_FILE))
	}

	l := 0
	for _, v := range le {
		if v < '0' || v > '9' {
			fmt.Println("Parsing failed @ Str due to invalid string length")
			os.Exit(int(E_FILE))
		}
		l = l*10 + int(v-'0')
	}
	self.cur++

	if self.cur+l > len(self.doc) {
		fmt.Println("Parsing failed @ Str due to Corrupt/Invalid file")
		os.Exit(int(E_FILE))
	}

	ret := self.doc[self.cur : self.cur+l]
	self.cur += l
	return ret
}

func (self *Torrent) eval_int() int {

	neg := false
	if self.cur < len(self.doc) && self.doc[self.cur] == '-' {
		neg = true
		self.cur++
		if self.cur < len(self.doc) && self.doc[self.cur] == '0' {
			fmt.Println("Parsing failed @ Int due to invalid: -0")
			os.Exit(int(E_FILE))
		}
	}

	if self.cur >= len(self.doc) || self.doc[self.cur] < '0' || self.doc[self.cur] > '9' {
		fmt.Println("Parsing failed @ Int due to invalid Int")
		os.Exit(int(E_FILE))
	}

	if self.doc[self.cur] == '0' && self.cur+1 < len(self.doc) && self.doc[self.cur+1] != 'e' {
		fmt.Println("Parsing failed @ Int due to leading zeroes")
		os.Exit(int(E_FILE))
	}

	val := 0
	for self.cur < len(self.doc) && self.doc[self.cur] >= '0' && self.doc[self.cur] <= '9' {
		val = val*10 + int(self.doc[self.cur]-'0')
		self.cur++
	}

	if self.cur >= len(self.doc) || self.doc[self.cur] != 'e' {
		fmt.Println("Parsing failed @ Int due to Corrupt/Invalid file")
		os.Exit(int(E_FILE))
	}
	self.cur++ // consume 'e'

	if neg {
		return -val
	}
	return val
}
```

### `bentraverse.go`

- 3,793 bytes; 191 lines; SHA-256 `5adf2b9d3992ec0e91f0516af029262129c5f3345318e224ed9c267c737b007b`.

```go
package main

import (
	"crypto/sha1"
	"crypto/sha256"
	"fmt"
	"os"
)

func Traverse(node *BNode) any {
	switch node.Type {
	case BDICT:
		ret := make(map[string]any, len(node.Dict))
		for k, v := range node.Dict {
			ret[k] = Traverse(v)
		}
		return ret
	case BINT:
		return node.Int
	case BLIST:
		ret := make([]any, len(node.List))
		for i, v := range node.List {
			ret[i] = Traverse(v)
		}
		return ret
	case BSTR:
		return node.Str
	default:
		return nil
	}
}

func print_tree(node *BNode, ident int) {
	indent := func(d int) {
		for i := 0; i < d; i++ {
			fmt.Print(" ")
		}
	}

	switch node.Type {
	case BDICT:
		indent(ident)
		fmt.Println("Dict: {")
		for k, v := range node.Dict {
			indent(ident + 1)
			fmt.Println("key:", k)
			print_tree(v, ident+2)
		}
		indent(ident)
		fmt.Println("}")
	case BINT:
		indent(ident)
		fmt.Println("int:", node.Int)
	case BLIST:
		indent(ident)
		fmt.Println("List: [")
		for _, v := range node.List {
			print_tree(v, ident+1)
		}
		fmt.Println("]")
	case BSTR:
		indent(ident)
		fmt.Printf("str(%d): %s\n", len(node.Str), node.Str)
	default:
		return
	}
}

func findinfo(node *BNode) *BNode {
	if node.Type != BDICT {
		fmt.Println("Torrent traverse failed due to corrupt torrent root")
		os.Exit(int(E_FILE))
	}
	nd, ok := node.Dict["info"]
	if !ok {
		fmt.Println("Torrent traverse failed due to missing info root")
		os.Exit(int(E_NOTFOUND))
	}
	return nd
}

func (self *Torrent) Merkle_root(root *BNode) (v1_hash [20]byte, v2_hash [32]byte, is_v1 bool, is_v2 bool) {
	info := findinfo(root)
	data := self.doc[info.span.strt:info.span.end]
	mv, hasMV := info.Dict["meta version"]
	isV2 := hasMV && mv.Int == 2
	_, hasPieces := info.Dict["pieces"]
	_, hasLen := info.Dict["length"]
	_, hasfiles := info.Dict["files"]
	isV1 := !isV2 || hasPieces || hasLen || hasfiles
	if isV1 {
		v1_hash = sha1.Sum(data)
	}
	if isV2 {
		v2_hash = sha256.Sum256(data)
	}
	return v1_hash, v2_hash, isV1, isV2
}

type Peer_v4 struct {
	ip   [4]byte
	port [2]byte
}

type Peer_v6 struct {
	ip [16]byte
}

type Peers struct {
	peers_v4 []Peer_v4
	peers_v6 []Peer_v6
	interval int
}

func parse_resp_dict(dict map[string]any) Peers {
	if fail, ok := dict["failure reason"]; ok {
		fmt.Printf("ERROR IN RESPONSE MAP: %v\n", string(fail.([]byte)))
		os.Exit(int(E_HTTP))
	}

	interv, err := dict["interval"]
	if err {
		fmt.Println("No field interval found in Map")
		os.Exit(int(E_NOTFOUND))
	}
	iv, err := interv.(int)
	if err {
		fmt.Println("Unable to typecast interval to int")
		os.Exit(int(E_BADRES))
	}
	ret := Peers{
		interval: iv,
	}

	peers_v4, err := dict["peers"]
	if err {
		fmt.Println("No field peers found in Map")
		os.Exit(int(E_NOTFOUND))
	}
	pv4, err := peers_v4.([]byte)
	if err {
		fmt.Println("Unable to typecast peers to bytes")
		os.Exit(int(E_BADRES))
	}

	if len(pv4)%6 != 0 {
		fmt.Println("Corrupt bytes for peers")
		os.Exit(int(E_FILE))

	}
	// CHANGE: Fixed bug - changed % to / to correctly calculate number of peers (each peer is 6 bytes)
	lv4 := len(pv4) / 6
	v4 := make([]Peer_v4, 0)
	for i := 0; i < lv4; i++ {
		v4 = append(v4, Peer_v4{
			ip:   [4]byte(pv4[6*i : 6*i+4]),
			port: [2]byte(pv4[6*i+4 : 6*i+6]),
		})
	}
	ret.peers_v4 = v4

	peers_v6, err := dict["peers6"]
	if err {
		return ret
	}
	pv6, err := peers_v6.([]byte)
	if err {
		fmt.Println("Unable to typecast peers6 to bytes")
		os.Exit(int(E_BADRES))
	}

	if len(pv6)%18 != 0 {
		ret.peers_v4 = v4
		fmt.Println("Corrupt bytes for peers")
		os.Exit(int(E_FILE))

	}
	// CHANGE: Fixed bug - changed to /18 to correctly calculate number of IPv6 peers (each peer is 18 bytes)
	lv6 := len(pv6) / 18
	v6 := make([]Peer_v6, 0)
	for i := 0; i < lv6; i++ {
		v6 = append(v6, Peer_v6{
			ip: [16]byte(pv6[18*i : 18*i+18]),
		})
	}

	ret.peers_v6 = v6

	return ret

}
```

### `data.go`

- 3,013 bytes; 133 lines; SHA-256 `4a285d5cdee144d138a345eb419bd623bc40305878af5ec1b0b6c7c22a7829a4`.

```go
package main

import (
	"bytes"
	"encoding/binary"
	"fmt"
	"io"
	"net"
	"os"
	"time"
)

func get_pieces(peers Peers, hash [20]byte, peerid [20]byte, cfg T_config) {
	if len(peers.peers_v4) == 0 && len(peers.peers_v6) == 0 {
		fmt.Println("No ipv4 & ipv6 peers")
		os.Exit(int(E_NOPEER))
	}

	if len(peers.peers_v4) != 0 {
		for i, v := range peers.peers_v4 {
			ip := net.IPv4(v.ip[0], v.ip[1], v.ip[2], v.ip[3])
			port := int(binary.BigEndian.Uint16(v.port[:]))
			host := fmt.Sprintf("%s:%d", ip, port)
			conn, err := net.DialTimeout("tcp", host, 5*time.Second)
			if err != nil {
				fmt.Println("Error in Setting up TCP with ", i, "th host: ", host, " for reason: ", err, " .Skipping...")
			}
			defer conn.Close()
			handshake := make([]byte, 68)
			handshake[0] = 19
			copy(handshake[1:20], []byte("BitTorrent Protocol"))
			copy(handshake[28:48], hash[:])
			copy(handshake[48:68], peerid[:])
			conn.Write(handshake)
			resp := make([]byte, 68)
			io.ReadFull(conn, resp)
			if !bytes.Equal(resp[28:48], hash[:]) {
				conn.Close()
				continue
			}

			conn.Write([]byte{0, 0, 0, 1, 2})
			choked := true
			bitfield := []byte{}
			piece_cnt := cfg.n_pieces
			for {
				tgt := -1
				id, payload, err := read_data(conn)
				if err != nil {
					conn.Close()
					break
				}
				switch id {
				case 0:
					choked = true
				case 1:
					choked = false
				case 4:
					bitfield = append(bitfield, payload...)
				case 5:
					bitfield = payload
				case 7:
					if len(payload) >= 8 {
						piece_idx := binary.BigEndian.Uint32(payload[0:4])
						block_offset := binary.BigEndian.Uint32(payload[4:8])
						block_data := payload[8:]
						WRN(piece_idx, block_offset, len(block_data))
					}
				case 255:

				}
				if choked {
					continue
				}

				for i := 0; i < piece_cnt; i++ {
					if contains_piece(bitfield, i) {
						tgt = i
						break
					}
				}

				if tgt != -1 {
					block_size := 16384
					get_block(conn, tgt, 0, block_size)
				}
			}

		}

	}

	if len(peers.peers_v6) != 0 {
		for i, v := range peers.peers_v6 {
			WRN(i, v)
		}

	}

}

func contains_piece(buff []byte, idx int) bool {
	shift, offset := idx/8, 7-(idx%8)
	return (buff[shift]>>offset)&1 == 1

}

func read_data(conn net.Conn) (id byte, payload []byte, err error) {
	len_b := make([]byte, 4)
	if _, err = io.ReadFull(conn, len_b); err != nil {
		return
	}
	length := binary.BigEndian.Uint32(len_b)
	if length == 0 {
		return 255, nil, nil
	}
	msg := make([]byte, length)
	if _, err = io.ReadFull(conn, msg); err != nil {
		return
	}
	return msg[0], msg[1:], nil
}

func get_block(conn net.Conn, idx, off, ln int) {
	// Message format: <length(4 bytes)><ID(1 byte)><idx(4 bytes)><offset(4 bytes)><block_length(4 bytes)>
	req := make([]byte, 17)
	binary.BigEndian.PutUint32(req[0:4], 13) // 12 bytes payload + 1 byte ID
	req[4] = 6
	binary.BigEndian.PutUint32(req[5:9], uint32(idx))
	binary.BigEndian.PutUint32(req[9:13], uint32(off))
	binary.BigEndian.PutUint32(req[13:17], uint32(ln))
	conn.Write(req)
}
```

### `errors.go`

- 131 bytes; 16 lines; SHA-256 `89d238c0c2d514a04df6c8d14981d3deda4b14b67bc72f86e506b083650326a8`.

```go
package main

type Err int

const (
	E_IO Err = iota
	E_FS
	E_HELP
	E_CLI
	E_BEN
	E_FILE
	E_HTTP
	E_NOTFOUND
	E_BADRES
	E_NOPEER
)
```

### `go.mod`

- 22 bytes; 3 lines; SHA-256 `5248591cec8f06ef36d0e9a8b0a58e0f997a19459e9a31b5d91ca5f7894fe5a5`.

```mod
module mod

go 1.26.1
```

### `helper.go`

- 2,335 bytes; 109 lines; SHA-256 `0daffd691173289d1db9d60cfcc34d6fe5bbc62a01f8103bad69ee269b597752`.

```go
package main

import (
	"errors"
	"fmt"
	"os"
	"strings"
)

type CLI struct {
	dbg   bool
	files []string
	multi bool
	odir  string
	idir  string
}

func DEBUG_STR() {
	fmt.Println("./Torquent [-d|-t|-o|-i|-h] <TORRENT_FILES> ... \n  -d: Enables debug mode\n  -t: Enables multi threaded mode\n  -i=/path/to/input/dir: Provide the input directory to search for torrent file\n  -o=/path/to/output/dir: Provide the output directory for downloaded file\n  -h: Displays the help menu")
}

func parse_cli(cwd string) CLI {
	cli := CLI{
		dbg:   false,
		files: make([]string, 0),
		multi: false,
		odir:  cwd,
		idir:  cwd,
	}
	home, err := os.UserHomeDir()
	if err != nil {
		fmt.Println("No Home directory found for the user")
		os.Exit(int(E_FS))
	}

	args := os.Args[1:]
	if len(args) < 1 {
		DEBUG_STR()
		os.Exit(int(E_CLI))
	}
	for _, v := range args {
		if strings.HasPrefix(v, "-o=") {
			v = v[3:]
			v = strings.ReplaceAll(v, "~", home)
			dir, err := os.Stat(v)
			if errors.Is(err, os.ErrNotExist) {
				err2 := os.Mkdir(v, 0755)
				if err2 != nil {
					fmt.Println("Can't create the directory with path: ", v)
					os.Exit(int(E_FS))
				}
				idx := strings.LastIndex(v, "/")
				fmt.Println("Created directory ", v[idx+1:], "in path: ", v[:idx])
			} else if !dir.IsDir() {
				fmt.Println("The output path is not a directory: ", v)
			}
			cli.odir = v
			continue
		}
		if strings.HasPrefix(v, "-i=") {
			v = v[3:]
			v = strings.ReplaceAll(v, "~", home)
			dir, err := os.Stat(v)
			if errors.Is(err, os.ErrNotExist) {
				err2 := os.Mkdir(v, 0755)
				if err2 != nil {
					fmt.Println("Can't create the directory with path: ", v)
					os.Exit(int(E_FS))
				}
				idx := strings.LastIndex(v, "/")
				fmt.Println("Created directory ", v[idx+1:], "in path: ", v[:idx])
			} else if !dir.IsDir() {
				fmt.Println("The input path is not a directory: ", v)
			}
			cli.idir = v
			continue
		}
		if strings.HasSuffix(v, ".torrent") {
			cli.files = append(cli.files, v)
			continue
		}

		switch v {
		case "-d":
			cli.dbg = true
		case "-t":
			cli.multi = true
		case "-h":
			DEBUG_STR()
			os.Exit(int(E_HELP))
		default:
			fmt.Println(v)
			DEBUG_STR()
			os.Exit(int(E_HELP))
		}

	}

	return cli
}

func If[T any](cond bool, tval T, fval T) T {
	if cond {
		return tval
	}
	return fval
}

func WRN(a ...any) {}
```

### `main.go`

- 2,552 bytes; 101 lines; SHA-256 `1e480e2d7d61b6e2344a8cb3d3dac09177a3b5c61418dc5e68bf5d1ea72c0dc9`.

```go
package main

import (
	"fmt"
	"os"
)

func init_cli() CLI {
	home, err := os.Getwd()
	if err != nil {
		fmt.Println("CRITICAL] No Current directory found!!")
		os.Exit(int(E_IO))
	}
	clargs := parse_cli(home)
	if clargs.dbg {
		fmt.Printf("\nCLI {\ndbg: %s\nmulti: %s\ninputdir: %s\noutputdir: %s\nfiles: %v\n}\n\n", If(clargs.dbg, "True", "False"), If(clargs.multi, "Enabled", "Disabled"), clargs.idir, clargs.odir, clargs.files)
	}
	return clargs
}

func main() {
	clargs := init_cli()
	for i, v := range clargs.files {
		torrconfig := init_torrent(v)
		if !torrconfig.is_open() {
			fmt.Println("Fopen has failed for", i, If(i%10 == 1, "st", If(i%10 == 2, "nd", If(i%10 == 3, "rd", "th"))), "file, named: ", v)
			os.Exit(int(E_IO))
		}
		node := torrconfig.Parse()
		if node == nil {
			fmt.Println("Parse failed!!")
			os.Exit(int(E_BEN))
		}
		if clargs.dbg {
			print_tree(node, 0)
		}
		dict := Traverse(node).(map[string]any)
		cfg := get_meta(dict)
		if clargs.dbg {
			cfg.show()
		}
		v1, v2, is_v1, is_v2 := torrconfig.Merkle_root(node)
		if is_v1 {
			query, poid := cfg.mk_v1query(v1)
			response, err := announce(query)
			if err != nil {
				fmt.Printf("Error in sending request: %v\n", err)
				os.Exit(int(E_HTTP))
			}
			resp_torrconfig := Torrent{
				doc:   response,
				fname: "",
				cur:   0,
				node:  nil,
			}
			resp_node := resp_torrconfig.Parse()
			if resp_node == nil {
				fmt.Println("Parse failed!!")
				os.Exit(int(E_BEN))
			}
			if clargs.dbg {
				print_tree(resp_node, 0)
			}

			r_dict := Traverse(resp_node).(map[string]any)
			peers := parse_resp_dict(r_dict)
			pid := make([]byte, 20)
			copy(pid, []byte(poid[:20]))
			get_pieces(peers, v1, [20]byte(pid), cfg)

		}
		if is_v2 {
			query := cfg.mk_v2query(v2)
			response, err := announce(query)
			if err != nil {
				fmt.Printf("Error in sending v2 request: %v\n", err)
				os.Exit(int(E_HTTP))
			}
			resp_torrconfig := Torrent{doc:response,fname:"",cur:0,node:nil}
			resp_node := resp_torrconfig.Parse()
			if resp_node == nil {
				fmt.Println("Parse failed!!")
				os.Exit(int(E_BEN))
			}
			if clargs.dbg {
				print_tree(resp_node, 0)
			}

			r_dict := Traverse(resp_node).(map[string]any)
			peers := parse_resp_dict(r_dict)
			// Generate peer ID for v2
			pid := gen_pid()
			full_pid := CLIENT_ID + pid
			pid_bytes := make([]byte, 20)
			copy(pid_bytes, []byte(full_pid[:20]))
			// CHANGE: Using v1 hash for handshake compatibility, v2 uses different piece verification
			get_pieces(peers, v1, [20]byte(pid_bytes), cfg)
		}
	}

}
```

### `README.md`

- 6,346 bytes; 225 lines; SHA-256 `696e1ea6af1a42403621cb1a6233982e0c3eba9bd64192c05f4fa2655d1401df`.

````md
# Torquent

A lightweight BitTorrent client written in Go that supports both BitTorrent protocol v1 and v2. Torquent can parse torrent files, communicate with trackers, connect to peers, and download files using the BitTorrent protocol.

## Why Torquent?

Torquent was built as an educational project to understand the BitTorrent protocol from first principles. It implements:

- **Bencoding parser**: Custom implementation of the BitTorrent encoding format
- **Dual protocol support**: Handles both BitTorrent v1 (SHA1) and v2 (SHA256/Merkle trees)
- **Peer-to-peer communication**: Implements the BitTorrent peer wire protocol
- **Tracker communication**: HTTP-based tracker announcements and peer discovery
- **Clean architecture**: Modular design with separate components for parsing, networking, and data management

## Features

- Parse `.torrent` files (Bencoding format)
- Support for BitTorrent v1 and v2 torrents
- HTTP tracker communication with compact peer responses
- IPv4 peer connections with BitTorrent handshake
- Piece request and download protocol
- Debug mode for protocol inspection
- Multi-threaded worker pool (experimental)
- Custom input/output directory support

## Dependencies

Torquent is written in pure Go and uses only the standard library:

- `crypto/sha1` - SHA1 hashing for v1 torrents
- `crypto/sha256` - SHA256 hashing for v2 torrents
- `encoding/binary` - Binary encoding for peer protocol
- `net` - TCP networking for peer connections
- `net/http` - HTTP client for tracker communication
- `net/url` - URL encoding for tracker queries
- `io` - I/O operations
- `os` - File system operations
- `sync` - Concurrency primitives for worker pool
- `time` - Timeouts and delays

No external dependencies required.

## Installation

### Prerequisites

- Go 1.26.1 or later

### Build from source

```bash
# Clone the repository
git clone <repository-url>
cd Torquent

# Build the binary
go build -o torquent

# (Optional) Install to system
go install
```

## Usage

### Basic Usage

Download a torrent file:

```bash
./torquent example.torrent
```

### Command Line Options

```
./Torquent [-d|-t|-o|-i|-h] <TORRENT_FILES> ...

Options:
  -d              Enables debug mode (prints parsed torrent structure and protocol messages)
  -t              Enables multi-threaded mode (experimental)
  -i=/path/to/dir Input directory to search for torrent files
  -o=/path/to/dir Output directory for downloaded files
  -h              Displays help menu
```

### Examples

**Basic download:**
```bash
./torquent archlinux-2026.04.01-x86_64.iso.torrent
```

**Debug mode (inspect torrent structure):**
```bash
./torquent -d example.torrent
```

**Custom output directory:**
```bash
./torquent -o=/home/user/Downloads example.torrent
```

**Multiple torrent files:**
```bash
./torquent file1.torrent file2.torrent file3.torrent
```

**Using input directory:**
```bash
./torquent -i=/home/user/Torrents
```

**Full example with all options:**
```bash
./torquent -d -o=/home/user/Downloads -i=/home/user/Torrents example.torrent
```

## Architecture

Torquent is organized into several modules:

### Core Components

- **`main.go`**: Entry point, CLI initialization, and main download loop
- **`benparse.go`**: Bencoding parser for torrent files
  - Parses dictionaries, lists, integers, and byte strings
  - Validates torrent file structure
- **`bentraverse.go`**: Tree traversal and utility functions
  - Converts parsed BNode to native Go types
  - Calculates Merkle roots for v1/v2 identification
  - Parses tracker responses for peer information
- **`torrentcfg.go`**: Torrent metadata extraction
  - Extracts announce URLs, file info, piece hashes
  - Handles both single-file and multi-file torrents
- **`routing.go`**: Tracker communication
  - Generates tracker announce URLs
  - HTTP requests to trackers
  - Peer ID generation
- **`data.go`**: Peer protocol implementation
  - TCP connections to peers
  - BitTorrent handshake
  - Piece request and download
- **`helper.go`**: CLI parsing and utilities
  - Argument parsing
  - Directory creation
  - Helper functions
- **`worker.go`**: Worker pool for concurrent operations
  - Job queue implementation
  - Worker goroutines
- **`errors.go`**: Error code definitions

### Protocol Flow

1. **Parse torrent file**: Read and decode the `.torrent` file using Bencoding
2. **Extract metadata**: Get announce URL, file info, piece hashes
3. **Identify protocol**: Determine if torrent is v1, v2, or hybrid
4. **Announce to tracker**: Send HTTP request to get peer list
5. **Connect to peers**: Establish TCP connections with peers
6. **Handshake**: Perform BitTorrent handshake with info hash
7. **Download pieces**: Request and download file pieces from peers

### Bencoding Format

Torquent implements the Bencoding format used in torrent files:

- Integers: `i42e` → 42
- Strings: `5:hello` → "hello"
- Lists: `l4:item4:iteme` → ["item", "item"]
- Dictionaries: `d3:key5:valuee` → {"key": "value"}

## Limitations

- IPv6 peer support is not fully implemented (only parsing)
- DHT (Distributed Hash Table) is not supported
- uTP transport is not supported
- Magnet links are not supported (requires torrent file)
- Piece verification and reassembly is incomplete
- Rate limiting is not implemented
- Resume capability (fast resume) is not implemented

## Error Codes

Torquent uses the following error codes:

- `E_IO` (0): Input/output errors
- `E_FS` (1): File system errors
- `E_HELP` (2): Help requested
- `E_CLI` (3): CLI parsing errors
- `E_BEN` (4): Bencoding parse errors
- `E_FILE` (5): File format errors
- `E_HTTP` (6): HTTP request errors
- `E_NOTFOUND` (7): Required field not found
- `E_BADRES` (8): Bad response from tracker
- `E_NOPEER` (9): No peers available

## Testing

Test with sample torrent files:

```bash
# Debug mode to inspect structure
./torquent -d test.torrent

# Try with a real torrent
./torquent archlinux-2026.04.01-x86_64.iso.torrent
```

## Contributing

This is an educational project. Contributions are welcome, especially for:

- IPv6 peer implementation
- Piece verification and file reassembly
- DHT support
- Magnet link support
- Rate limiting
- Resume capability

## License

This project is provided as-is for educational purposes.

## Author

Built as a learning project to understand the BitTorrent protocol.
````

### `routing.go`

- 2,239 bytes; 90 lines; SHA-256 `02fcc53024a4bd86fa0f567f38e1bcbb6649fad93018ebc0378d399fdedc7ca6`.

```go
package main

import (
	"fmt"
	"io"
	"math/rand"
	"net/http"
	"net/url"
	"time"
)

var PEER_IDS map[string]bool = make(map[string]bool, 0)

const CLIENT_ID string = "-RU0001-"
const RANDSTR string = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890"
const PORT int = 6881

type Progress struct {
	uploaded, dowloaded, left int
}

var progress Progress = Progress{uploaded: 0, dowloaded: 0, left: 0}

func gen_pid() string {
	l := len(RANDSTR)
	UNIQ := true
	for UNIQ {
		i := 0
		ret := ""
		for i < 12 {
			ret += string(RANDSTR[rand.Int()%l])
			i += 1
		}
		if _, ok := PEER_IDS[ret]; !ok {
			PEER_IDS[ret] = true
			return ret
		}
	}
	return "XXXXXXXXXXXX"
}

func (t T_config) fmt_hash(hash [20]byte) string {
	ret := "%"
	for _, v := range hash {
		ret += fmt.Sprintf("%x%%", v)
	}
	return ret[:len(ret)-1]
}

// GET /announce?info_hash=<urlencoded>&peer_id=<id>&port=6881&uploaded=0&downloaded=0&left=1048576&compact=1
func (t T_config) mk_v1query(hash [20]byte) (string, string) {
	pid := CLIENT_ID + gen_pid()
	return fmt.Sprintf("%v?info_hash=%v&peer_id=%v&port=%v&uploaded=%v&downloaded=%v&left=%v&compact=1", t.announce, t.fmt_hash(hash), url.QueryEscape(pid), PORT, progress.uploaded, progress.dowloaded, progress.left), pid
}

func (t T_config) mk_v2query(hash [32]byte) string {
	// similar to v1 but with 32b hash
	pid := CLIENT_ID + gen_pid()
	hash_str := ""
	for _, v := range hash {
		hash_str += fmt.Sprintf("%%%02x", v)
	}
	return fmt.Sprintf("%v?info_hash=%v&peer_id=%v&port=%v&uploaded=%v&downloaded=%v&left=%v&compact=1", t.announce, hash_str, url.QueryEscape(pid), PORT, progress.uploaded, progress.dowloaded, progress.left)
}

func announce(url string) ([]byte, error) {
	client := http.Client{
		Timeout: 10 * time.Second,
	}
	req, err := http.NewRequest("GET", url, nil)
	if err != nil {
		return nil, err
	}

	req.Header.Set("User-Agent", "ru-torrent/0.1")
	req.Header.Set("Connection", "close")
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != 200 {
		return nil, fmt.Errorf("Request Failed with status code: %v\n", resp.StatusCode)
	}
	ret, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}
	return ret, nil
}
```

### `torrentcfg.go`

- 4,817 bytes; 228 lines; SHA-256 `deb9b85bf80b59132dfa577b13cf9a1aab7a41392fded67cdc42be64d277e7ab`.

```go
package main

import (
	"fmt"
	"os"
)

type T_config struct {
	announce      string     //
	announce_list [][]string //
	name          string     //
	piece_len     int64      //
	length        int64      //
	pieces        [][]byte   //
	n_pieces      int        //
	files         []Fmeta    //
}

func (t T_config) show() {
	fmt.Printf("T_CONFIG:\nannounce: %v\nannounce-list: %v\npieces[%v pieces of %v length]: %v\nFileName: (%v bytes)%v\nFiles: %v\n", t.announce, t.announce_list, t.n_pieces, t.piece_len, t.pieces, t.length, t.name, t.fmt_files())
}

func (t T_config) fmt_files() string {
	ret := "[\n"
	for _, v := range t.files {
		ret += fmt.Sprintf("%v of size %v bytes, offset at %v bytes\n", v.path, v.length, v.offset)
	}
	ret += "]\n"
	return ret
}

type Fmeta struct {
	path   []string
	length int64
	offset int64
}

func get_meta(cfg map[string]any) T_config {
	ret := T_config{}
	announce, ok := cfg["announce"]
	if !ok {
		fmt.Println("Corrupt torrent unable to find \"Announce\"")
		os.Exit(int(E_NOTFOUND))
	}
	a, ok := announce.([]byte)
	if !ok {
		fmt.Println("Corrupt map announce cant be typecasted")
		os.Exit(int(E_FILE))
	}
	ret.announce = string(a)
	announce_list, ok := cfg["announce-list"]
	if ok {
		b, ok := announce_list.([]any)
		if !ok {
			fmt.Println("Corrupt map announce_list cant be typecasted")
			os.Exit(int(E_FILE))
		}
		ret.announce_list = make([][]string, len(b))

		for i, tier := range b {
			tierList, ok := tier.([]any)
			if !ok {
				fmt.Println("invalid tier")
				os.Exit(1)
			}

			ret.announce_list[i] = make([]string, len(tierList))

			for j, tracker := range tierList {
				b, ok := tracker.([]byte)
				if !ok {
					fmt.Println("tracker not []byte")
					os.Exit(1)
				}

				ret.announce_list[i][j] = string(b)
			}
		}
	} else {
		ret.announce_list = [][]string{{ret.announce}}
	}

	info, ok := cfg["info"]
	if !ok {
		fmt.Println("Corrupt torrent unable to find \"Info\"")
		os.Exit(int(E_NOTFOUND))
	}

	info_map, ok := info.(map[string]any)
	if !ok {
		fmt.Println("Corrupt map info can't be typecasted")
		os.Exit(int(E_FILE))
	}

	c, ok := info_map["length"]
	if ok {
		d, ok := c.(int)
		if !ok {
			fmt.Println("Corrupt info_map length can't be typecasted")
			os.Exit(int(E_FILE))
		}
		ret.length = int64(d)
	}

	e, ok := info_map["name"]
	if !ok {
		fmt.Println("Corrupt info_map unable to find field \"name\"")
		os.Exit(int(E_NOTFOUND))
	}
	f, ok := e.([]byte)
	if !ok {
		fmt.Println("Corrupt info_map name can't be typecasted")
		os.Exit(int(E_FILE))
	}
	ret.name = string(f)

	g, ok := info_map["piece length"]
	if !ok {
		fmt.Println("Corrupt info_map unable to find field \"piece length\"")
		os.Exit(int(E_NOTFOUND))
	}

	h, ok := g.(int)
	if !ok {
		fmt.Println("Corrupt info_map piece length can't be typecasted")
		os.Exit(int(E_FILE))
	}
	ret.piece_len = int64(h)

	l, ok := info_map["pieces"]
	if ok {
		m, ok := l.([]byte)
		if !ok {
			fmt.Println("Corrupt info_map pieces can't be typecasted")
			os.Exit(int(E_FILE))
		}
		if len(m)%20 != 0 {
			fmt.Println("Corrupt info_map each piece has to be 20 bytes")
			os.Exit(int(E_FILE))
		}
		ret.n_pieces = int(len(m) / 20)
		ret.pieces = make([][]byte, ret.n_pieces)
		for idx := 0; idx < ret.n_pieces; idx++ {
			ret.pieces[idx] = m[idx*20 : idx*20+20]
		}
	}

	i, ok := info_map["files"]
	if ok {
		files_raw, ok := i.([]any)
		if !ok {
			fmt.Println("Corrupt info_map files not []any")
			os.Exit(int(E_FILE))
		}

		var offset int64 = 0
		ret.files = make([]Fmeta, len(files_raw))

		for idx, file := range files_raw {
			file_map, ok := file.(map[string]any)
			if !ok {
				fmt.Println("Corrupt file entry not map")
				os.Exit(int(E_FILE))
			}

			l_raw, ok := file_map["length"]
			if !ok {
				fmt.Println("Missing file length")
				os.Exit(int(E_FILE))
			}

			length, ok := l_raw.(int64)
			if !ok {
				fmt.Println("Invalid file length type")
				os.Exit(int(E_FILE))
			}

			p_raw, ok := file_map["path"]
			if !ok {
				fmt.Println("Missing file path")
				os.Exit(int(E_FILE))
			}

			p_list, ok := p_raw.([]any)
			if !ok {
				fmt.Println("Invalid path type")
				os.Exit(int(E_FILE))
			}

			path := make([]string, len(p_list))
			for i, seg := range p_list {
				s, ok := seg.(string)
				if !ok {
					fmt.Println("Invalid path segment")
					os.Exit(int(E_FILE))
				}
				path[i] = s
			}

			ret.files[idx] = Fmeta{
				path:   path,
				length: length,
				offset: offset,
			}

			offset += length
		}

	} else {
		ret.files = []Fmeta{
			{
				path:   []string{ret.name},
				length: ret.length,
				offset: 0,
			},
		}
	}

	// Calculate total length if not set (for multi-file torrents)
	if ret.length == 0 && len(ret.files) > 0 {
		for _, f := range ret.files {
			ret.length += f.length
		}
	}

	progress.left = int(ret.length)
	return ret
}
```

### `try.torrent`

- 262 bytes; 1 lines; SHA-256 `e18d334dfa6f73d8ebaab1f36084d735e98c0a368bbb3cb3b993a1d0a131b047`.

```torrent
d8:announce26:http://tracker.example.com13:announce-listll19:http://tracker1.comel19:http://tracker2.comee4:infod6:lengthi1048576e4:name7:my_file12:piece lengthi262144e6:pieces80:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaee
```

### `worker.go`

- 455 bytes; 30 lines; SHA-256 `3d2548fbdf8121ae9b6f2c0f1cceb55658986ea24d97c18117f895186df51a91`.

```go
package main

import "sync"

const WORKER_CNT int = 5
const JQUEUE_LEN int = 20

type Job func()

func add_worker(job_queue <-chan Job, wg *sync.WaitGroup) {
	defer wg.Done()
	for j := range job_queue {
		j()
	}
}

func init_job_pool(cnt int, f func()) {
	jqueue := make(chan Job, JQUEUE_LEN)
	var wg sync.WaitGroup
	for i := 0; i < WORKER_CNT; i++ {
		wg.Add(1)
		add_worker(jqueue, &wg)
	}

	for range cnt {
		jqueue <- f
	}
	close(jqueue)
	wg.Wait()
}
```
