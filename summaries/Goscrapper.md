# Goscrapper — Project context archive

> Generated 2026-12-18 from `Projects/Goscrapper`. Complete included text files are embedded below.

## Project metadata

- Name: `Goscrapper`
- Greek sin: kappa
- Era: II — The Sins of Eternity and Decay
- Sin: Kappa
- Subtitle: Goscrapper combines a Go worker queue, HTML parsing, exact and fuzzy keyword modes, a robots.txt parser, and media-file handling
- Description: Goscrapper combines a Go worker queue, HTML parsing, exact and fuzzy keyword modes, a robots.txt parser, and media-file handling. In download modes it delegates supported media to the separate Godownloader binary and stores local HTML snapshots.
- GitHub repository: https://github.com/IhitplayzYT/Goscrapper
- Technology stack: Go, goquery, Concurrency, robots.txt, Rust, Axum
- Source directory: `Projects/Goscrapper/`
- Included readable files: 21 (60,246 bytes)
- Excluded paths/assets: 2 (90,406,615 bytes)

## Directory and file inventory

```text
Goscrapper/
  .gitattributes
  Backend/
  Backend/Cargo.lock
  Backend/Cargo.toml
  Backend/src/
  Backend/src/bin.rs
  Backend/src/handlers.rs
  Backend/src/main.rs
  Backend/src/models.rs
  Backend/src/routes.rs
  concurrency.go
  decide.go
  extentions.go
  go.mod
  go.sum
  Goscrapper [excluded; 9,786,327 bytes]
  helper.go
  holder.go
  html.go
  main.go
  majestic_million.csv [excluded; 80,620,288 bytes]
  Makefile
  README.md
  robots.go
  websites.go
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 212,720,761 bytes across files.
- `Backend/target/` — pruned directory; 312,984,925 bytes across files.

## Dependency and build files

- `go.mod`
- `Makefile`
- `Backend/Cargo.toml`

## README documentation and usage

### `README.md`

# Goscrapper

A high-performance concurrent web scraper written in Go that searches for keywords across multiple websites and downloads matching media files. Includes a Rust backend for API integration.

## Overview

Goscrapper is a distributed web scraping tool that:
- Crawls hundreds of predefined websites simultaneously
- Searches for user-specified keywords using exact or fuzzy (Levenshtein distance) matching
- Respects robots.txt rules and crawl delays
- Downloads images, videos, audio, and documents matching the search criteria
- Supports concurrent processing with configurable worker pools

## Features

- **Concurrent Crawling**: 100 parallel workers for efficient scraping
- **Multiple Search Modes**:
  - Exact match (`-e`)
  - Fuzzy match using Levenshtein distance (`-w`)
  - Download mode (`-D`)
  - Combined modes (`-eD`, `-wD`)
- **Robots.txt Compliance**: Respects website crawling policies
- **Smart Filtering**: Hash detection to avoid downloading hashed filenames
- **Media Support**: Downloads images, videos, audio, documents, and more
- **Compression Handling**: Supports gzip, brotli, and deflate encoding
- **Rate Limiting**: Random delays and robots.txt delay compliance

## Project Structure

```
Goscrapper/
├── main.go              # Entry point and argument parsing
├── helper.go            # Utility functions (Levenshtein, string matching)
├── html.go              # HTML parsing and downloading logic
├── websites.go         # Website list and CSV loading
├── concurrency.go       # Worker pool and job queue
├── robots.go            # Robots.txt parser and compliance
├── extentions.go       # File extension mappings
├── decide.go            # Hash detection and entropy calculation
├── holder.go            # Data structures
├── go.mod/go.sum        # Go dependencies
├── Makefile             # Build and installation scripts
├── majestic_million.csv # Optional: Top 1M websites dataset
└── Backend/             # Rust API backend
    ├── Cargo.toml       # Rust dependencies
    └── src/
        ├── main.rs      # Backend entry point
        ├── bin.rs       # Binary execution wrapper
        ├── handlers.rs  # HTTP handlers (placeholder)
        ├── routes.rs    # API routes (placeholder)
        └── models.rs    # Data models (placeholder)
```

## Dependencies

### Go (Main Scraper)
- Go 1.25.6
- `github.com/PuerkitoBio/goquery` v1.11.0 - HTML parsing
- `github.com/andybalholm/brotli` v1.2.0 - Brotli decompression
- `github.com/temoto/robotstxt` v1.1.2 - Robots.txt parsing
- `golang.org/x/net` v0.47.0 - Network utilities

### Rust (Backend)
- Rust 2024 edition
- `axum` v0.7 - Web framework
- `tokio` v1 - Async runtime
- `serde` v1 - Serialization
- `tower-http` v0.5 - HTTP middleware (CORS, tracing)

## Installation

### Prerequisites
- Go 1.25.6 or later
- Rust 2024 edition (for backend)
- Make (optional, for installation scripts)

### Build from Source

#### Go Scraper
```bash
cd Goscrapper
go build -o Goscrapper
```

Or using Make:
```bash
make
```

#### Rust Backend
```bash
cd Backend
cargo build --release
```

### System-wide Installation (Go only)
```bash
sudo make install
```
This installs the binary to `/usr/bin/Goscrapper` and sets up templates.

### Uninstall
```bash
sudo make uninstall
```

## Usage

### Basic Syntax
```bash
./Goscrapper [FLAG] <KEYWORD>
```

### Flags
- **No flag**: Exact match without downloads
- `-e`: Exact match mode
- `-w`: Fuzzy match (Levenshtein distance)
- `-D`: Download mode (downloads matching files)
- `-eD`: Exact match + download
- `-wD`: Fuzzy match + download

### Examples

#### Search for "python" with exact match
```bash
./Goscrapper python
```

#### Search with fuzzy matching (tolerates typos)
```bash
./Goscrapper -w pytthon
```

#### Search and download matching files
```bash
./Goscrapper -D tutorial
```

#### Exact match with downloads
```bash
./Goscrapper -eD machine-learning
```

#### Fuzzy match with downloads
```bash
./Goscrapper -wD datascience
```

### Help
```bash
./Goscrapper -h
```

## Output

Downloaded files are organized in:
```
~/Goscrapper/output/
├── images/       # Downloaded images
├── videos/       # Downloaded videos
├── Audio/        # Downloaded audio files
├── files/        # Downloaded documents
├── misc/         # Other files
└── Websites_html/ # Scraped HTML pages
```

## Configuration

### Worker Count
Edit `WORKER_COUNT` in `concurrency.go` (default: 100)

### Crawl Depth
Edit `MAX_DEPTH` in `html.go` (default: 3)

### Levenshtein Threshold
The threshold is calculated as 30% of keyword length in `main.go`

### Website List
- Default list in `websites.go` (~150 popular websites)
- To use Majestic Million CSV: Uncomment `init_wlist()` in `main.go`
- CSV format: Must contain "Domain" column

## How It Works

1. **Initialization**: Loads website list, initializes worker pool
2. **Job Queue**: Adds initial URLs to job queue
3. **Workers**: 100 concurrent workers process URLs
4. **HTML Parsing**: Extracts links, images, videos, audio
5. **Keyword Matching**: Applies exact or fuzzy matching based on flag
6. **Robots.txt**: Checks permissions before crawling
7. **Downloads**: Uses external downloader (`~/Godownloader/main`) for media files
8. **Output**: Saves files to categorized directories

## Backend (Rust)

The Rust backend is a work-in-progress API wrapper around the Go scraper. Currently:
- `main.rs`: Basic entry point
- `bin.rs`: Async function to execute the Go binary
- `handlers.rs`, `routes.rs`, `models.rs`: Placeholders for future implementation

To run the backend:
```bash
cd Backend
cargo run
```

## Notes

- The scraper requires `~/Godownloader/main` for file downloads
- Warnings in Rust code are acceptable (unused functions for future use)
- Go version 1.25.6 may be a future version; adjust if needed
- The Majestic Million CSV is optional but large (~80MB)

## License

This project is provided as-is for educational purposes.

## Contributing

Contributions welcome! Areas for improvement:
- Complete Rust backend implementation
- Add more sophisticated matching algorithms
- Improve error handling
- Add configuration file support
- Implement progress reporting

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Backend/Cargo.lock` — generated data or dependency lockfile; 17,991 bytes
- `go.sum` — generated data or dependency lockfile; 7,035 bytes
- `Goscrapper` — binary or non-UTF-8 asset; 9,786,327 bytes
- `majestic_million.csv` — large data/text asset; 80,620,288 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `concurrency.go`
- 5: `type Job struct {`
- 12: `func worker(jobs <-chan Job) {`
- 23: `func init_pool() {`
- 30: `func add_job(link string) {`
- 41: `func start_workers() {`

### `decide.go`
- 12: `func is_hash(s string) bool {`
- 25: `func impurity(s string) float64 {`

### `helper.go`
- 9: `type i8 int8`
- 10: `type i16 int16`
- 11: `type i32 int32`
- 12: `type i64 int64`
- 13: `type s8 uint8`
- 14: `type s16 uint16`
- 15: `type s32 uint32`
- 16: `type s64 uint64`
- 17: `type f32 float32`
- 18: `type f64 float64`
- 23: `func print_map(s map[string][]string) {`
- 33: `func fn(_ string, _ i8) {`
- 35: `func parse_args(args []string) (string, i8) {`
- 70: `func match_longest_any(to_be_found, to_be_searched string) (int, int) {`
- 94: `func match_longest_prefix(to_be_found, to_be_searched string) (int, int) {`
- 121: `func match_full(to_be_found, to_be_searched string) int {`
- 137: `func usage(argv string) {`
- 146: `func get_extension(s string) string {`
- 152: `func get_category(s string) (ret Media_Type) {`
- 168: `func lev_dist(needle, haystack string) int {`
- 180: `func in_thresh(needle, haystack string) bool {`

### `holder.go`
- 5: `type Data struct {`
- 13: `type Data_interface interface {`
- 21: `func (s *Data) print_image() {`
- 28: `func (s *Data) print_audio() {`
- 35: `func (s *Data) print_text() {`
- 42: `func (s *Data) print_video() {`

### `html.go`
- 31: `type Media_Type int`
- 59: `func rand_delay() {`
- 63: `func get_html(link string) (string, error) {`
- 132: `func parse_html(link string, depth int) {`
- 158: `func parse_html_helper(link string, html string, depth int) {`
- 323: `func append_to_lmap(key string, val string) {`
- 337: `func htmlfname(name string) (string, error) {`
- 353: `func install_html(link, html string) error {`
- 368: `func install(src string, M_type Media_Type) {`

### `main.go`
- 13: `func main() {`

### `robots.go`
- 13: `type RobotsManager struct {`
- 26: `func (agent *RobotsManager) get_robots(url string) (*robotstxt.RobotsData, error) {`
- 55: `func (agent *RobotsManager) is_allowed(link string) (bool, time.Duration) {`

### `websites.go`
- 11: `func boost_wlist() {`
- 25: `func init_wlist() {`

### `Backend/src/bin.rs`
- 3: `pub async fn exec_bin(args: Vec<String>) -> Result<String,String> {`

### `Backend/src/main.rs`
- 1: `mod bin;`
- 2: `mod handlers;`
- 3: `mod models;`
- 4: `mod routes;`
- 6: `fn main() {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitattributes`

- 385 bytes; 18 lines; SHA-256 `bc5b94fc93af906fac9f42ad7170e7e554195fb0f86751d36f29c5208bcd4b75`.

```text
Makefile linguist-detectable=false
**/Makefile linguist-detectable=false

build/** linguist-generated
dist/** linguist-generated
out/** linguist-generated
bin/** linguist-generated

vendor/** linguist-vendored
third_party/** linguist-vendored
node_modules/** linguist-vendored

*.lock linguist-generated

*.min.js linguist-generated
*.map linguist-generated

*.go linguist-language=Go
```

### `Backend/Cargo.toml`

- 284 bytes; 12 lines; SHA-256 `2d3775a5ecb4e3bc704e602a3ab1473c7eeeb370b503dff3f8e5aa027bafb611`.

```toml
[package]
name = "Backend"
version = "0.1.0"
edition = "2024"

[dependencies]
axum = "0.7"
tokio = { version = "1", features = ["full"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1.0"
dotenvy = "0.15"
tower-http = { version = "0.5", features = ["cors","trace"] }
```

### `Backend/src/bin.rs`

- 237 bytes; 12 lines; SHA-256 `5ed7953133fc6e15373a67d00e77654037adab1ecb124054d4cc0787221ec3a5`.

```rust
use tokio::process::Command;

pub async fn exec_bin(args: Vec<String>) -> Result<String,String> {
let mut exe = Command::new("../../Goscrapper");
exe.args(args);
let ret = exe.output().await.unwrap();


Ok("Success".to_string())
}
    

```

### `Backend/src/handlers.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `Backend/src/main.rs`

- 93 bytes; 8 lines; SHA-256 `9af165fe4c27e926eae4c943ea7db365b2797fb1615ce807da51f5d0b3c1c8d1`.

```rust
mod bin;
mod handlers;
mod models;
mod routes;

fn main() {
    println!("Hello, world!");
}
```

### `Backend/src/models.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `Backend/src/routes.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `concurrency.go`

- 597 bytes; 45 lines; SHA-256 `d92d3c0c5a8691c98d257c4813baef906dad9de860a0d013d18a19ff9941dd02`.

```go
package main

var WORKER_COUNT i32 = 100

type Job struct {
	url string
}

/*
Runs workers based on the jobs in the Jobqueue
*/
func worker(jobs <-chan Job) {
	for job := range jobs {
		parse_html(job.url, 0)
		wg.Done()
	}

}

/*
Creates the JobQueue
*/
func init_pool() {
	JobQueue = make(chan Job, 1000)
}

/*
Adds links to the Jobqueue
*/
func add_job(link string) {
	if _, loaded := visited.LoadOrStore(link, true); loaded {
		return
	}
	wg.Add(1)
	JobQueue <- Job{url: link}
}

/*
Spawns workers
*/
func start_workers() {
	for i := 0; i < int(WORKER_COUNT); i++ {
		go worker(JobQueue)
	}
}
```

### `decide.go`

- 718 bytes; 37 lines; SHA-256 `7e5473a40e66dfebfe82dc79d27dd084e8b78a692b8b383e63c6d0ffed998de7`.

```go
package main

import (
	"math"
	"regexp"
	"strings"
)

var hexregex = regexp.MustCompile(`^[0-9a-fA-F]+$`)

// To check if a hash if hash we download if not we serach keyword before download
func is_hash(s string) bool {
	before, _, _ := strings.Cut(s, ".")
	l := len(before)
	if l > 100 {
		return true
	}
	if l != 32 && l != 40 && l != 64 && l != 128 {
		return impurity(before) > 3.5
	}
	return hexregex.Match([]byte(before))
}

// Entropy measuring fxn to acertain if valid english word or a hash
func impurity(s string) float64 {
	freq := make(map[rune]float64)
	for _, c := range s {
		freq[c] += 1
	}
	l := float64(len(s))
	e := 0.0
	for _, f := range freq {
		p := f / l
		e -= p * math.Log2(p)
	}
	return e
}
```

### `extentions.go`

- 2,712 bytes; 94 lines; SHA-256 `b284a0fdf75cdbacb9b1d042d6f27b27c094042455f6b1e3c70c4925d6c77e7a`.

```go
package main

// Video file extensions
// NOT USED
var VideoExt = map[string]struct{}{
	".mp4": {}, ".mkv": {}, ".avi": {}, ".mov": {}, ".webm": {},
	".flv": {}, ".wmv": {}, ".mpeg": {}, ".mpg": {}, ".3gp": {},
}

// Image file extensions
// NOT USED
var ImageExt = map[string]struct{}{
	".jpg": {}, ".jpeg": {}, ".png": {}, ".gif": {}, ".bmp": {},
	".webp": {}, ".svg": {}, ".tiff": {}, ".ico": {}, ".avif": {},
}

// Audio file extensions
// NOT USED
var AudioExt = map[string]struct{}{
	".mp3": {}, ".wav": {}, ".aac": {}, ".ogg": {}, ".flac": {},
	".m4a": {}, ".wma": {}, ".opus": {}, ".aiff": {},
}

// Document / file extensions
// NOT USED
var DocExt = map[string]struct{}{
	".pdf": {}, ".doc": {}, ".docx": {}, ".xls": {}, ".xlsx": {},
	".ppt": {}, ".pptx": {}, ".txt": {}, ".csv": {}, ".rtf": {},
	".odt": {}, ".ods": {}, ".odp": {}, ".md": {},
}

// Archive / compressed files
// NOT USED
var ArchiveExt = map[string]struct{}{
	".zip": {}, ".rar": {}, ".7z": {}, ".tar": {}, ".gz": {},
	".bz2": {}, ".xz": {}, ".tgz": {},
}

// Web-related files (often scraped)
// NOT USED
var WebExt = map[string]struct{}{
	".html": {}, ".htm": {}, ".css": {}, ".js": {}, ".json": {},
	".xml": {}, ".wasm": {},
}

// Fonts (useful for asset scraping)
// NOT USED
var FontExt = map[string]struct{}{
	".woff": {}, ".woff2": {}, ".ttf": {}, ".otf": {}, ".eot": {},
}

// Misc useful extensions
// NOT USED
var MiscExt = map[string]struct{}{
	".apk": {}, ".exe": {}, ".dmg": {}, ".iso": {},
	".torrent": {}, ".log": {},
}

// Supported extentions we prefer to download
var SupportedExts = map[string]bool{
	// Video
	".mp4": true, ".mkv": true, ".avi": true, ".mov": true, ".webm": true,
	".flv": true, ".wmv": true, ".mpeg": true, ".mpg": true, ".3gp": true,

	// Image
	".jpg": true, ".jpeg": true, ".png": true, ".gif": true, ".bmp": true,
	".webp": true, ".svg": true, ".tiff": true, ".ico": true, ".avif": true,

	// Audio
	".mp3": true, ".wav": true, ".aac": true, ".ogg": true, ".flac": true,
	".m4a": true, ".wma": true, ".opus": true, ".aiff": true,

	// Documents
	".pdf": true, ".doc": true, ".docx": true, ".xls": true, ".xlsx": true,
	".ppt": true, ".pptx": true, ".txt": true, ".csv": true, ".rtf": true,
	".odt": true, ".ods": true, ".odp": true, ".md": true,

	// Archives
	".zip": true, ".rar": true, ".7z": true, ".tar": true, ".gz": true,
	".bz2": true, ".xz": true, ".tgz": true,

	// Web
	".html": true, ".htm": true, ".css": true, ".js": true,
	".json": true, ".xml": true, ".wasm": true,

	// Fonts
	".woff": true, ".woff2": true, ".ttf": true, ".otf": true, ".eot": true,
	// Bin
	".bin": true,

	// Misc
	".apk": true, ".exe": true, ".dmg": true, ".iso": true,
	".torrent": true, ".log": true,
}
```

### `go.mod`

- 288 bytes; 12 lines; SHA-256 `b89f339e1c5ac0a8c60aa8919505f73f021340693f83e2363cb3373822938e23`.

```mod
module Goscrapper

go 1.25.6

require github.com/PuerkitoBio/goquery v1.11.0 // direct

require (
	github.com/andybalholm/brotli v1.2.0 // indirect
	github.com/andybalholm/cascadia v1.3.3 // indirect
	github.com/temoto/robotstxt v1.1.2 // indirect
	golang.org/x/net v0.47.0 // indirect
)
```

### `helper.go`

- 3,714 bytes; 182 lines; SHA-256 `bfc60614f7112fa11a052b34d39931c66afe58f522d0e52a0c3edecd4f273ace`.

```go
package main

import (
	"fmt"
	"os"
	"strings"
)

type i8 int8
type i16 int16
type i32 int32
type i64 int64
type s8 uint8
type s16 uint16
type s32 uint32
type s64 uint64
type f32 float32
type f64 float64

const True bool = true
const False bool = false

func print_map(s map[string][]string) {
	for k, v := range s {
		fmt.Printf("[%v]:", k)
		z, y := len(k), len(v)
		for i := 0; i < y; i++ {
			fmt.Println(strings.Repeat(" ", z+2), v[i])
		}
		fmt.Println()
	}
}
func fn(_ string, _ i8) {
}
func parse_args(args []string) (string, i8) {
	var keyword string = ""
	var flag i8 = 0
	l := len(args)
	if l < 2 || l > 3 {
		usage(args[0])
		return "", 0
	} else if l == 2 {
		keyword = args[1]
		if keyword == "-h" {
			usage(args[0])
			return "", 0
		}
		flag = 1
	} else {
		switch args[1] {
		case "-e":
			flag = 2
		case "-D":
			flag = 3
		case "-w":
			flag = 4
		case "-eD":
			flag = 5
		case "-wD":
			flag = 6
		default:
			usage(args[0])
			return "", 0
		}
		keyword = args[2]
	}
	return strings.Trim(keyword, " "), flag
}

func match_longest_any(to_be_found, to_be_searched string) (int, int) {
	lf, ls := len(to_be_found), len(to_be_searched)
	mx_len, ed_idx := 0, -1
	dp := make([][]int, lf+1)
	for i := 0; i <= lf; i++ {
		dp[i] = make([]int, ls+1)
	}

	for i := 1; i <= lf; i++ {
		for j := 1; j <= ls; j++ {
			if to_be_found[i-1] == to_be_searched[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
				if dp[i][j] > mx_len {
					mx_len = dp[i][j]
					ed_idx = j
				}
			} else {
				dp[i][j] = dp[i-1][j-1]
			}
		}
	}
	return ed_idx - mx_len, mx_len
}

func match_longest_prefix(to_be_found, to_be_searched string) (int, int) {
	cur_idx, mx_len, mx_idx, lf, ls := 0, 0, -1, len(to_be_found), len(to_be_searched)
	for i := 0; i < ls; i++ {
		if cur_idx == lf {
			return i - lf, lf
		}
		if to_be_found[cur_idx] == to_be_searched[i] {
			cur_idx += 1
		} else {
			if mx_len < cur_idx {
				mx_len = cur_idx
				mx_idx = i - cur_idx
			}

			if to_be_found[0] == to_be_searched[i] {
				cur_idx = 1
			} else {
				cur_idx = 0
			}

		}

	}
	return mx_idx, mx_len
}

// CAN FAIL WITH -1
func match_full(to_be_found, to_be_searched string) int {
	ls := len(to_be_searched)
	lf := len(to_be_found)
	idx := 0
	for i := 0; i < ls; i++ {
		if to_be_found[idx] == to_be_searched[i] {
			idx += 1
		}
		if idx == lf {
			return i - lf + 1
		}
	}

	return -1
}

func usage(argv string) {
	sidx := strings.LastIndex(argv, "/")
	s := argv[sidx:]
	fmt.Print("Usage: .", s, " [-e | -w | -D | -eD | -wD] <KEYWORD>\n")
	fmt.Println("FLAGS:\n  -e - Exact Match\n  -w - Closest Match(Leveshtein)\n  -D - Download Flag installs local copies\n  -eD - Downloads for sites with exact Match\n  -wD - Downloads for sites with rough match")
	fmt.Println("NOTE: Passing no flag resorts to exact match WITHOUT Downloads")
	os.Exit(1)
}

func get_extension(s string) string {
	idx := strings.Index(s, ".")
	ret := s[idx:]
	return ret
}

func get_category(s string) (ret Media_Type) {
	ext := get_extension(s)
	if _, ok := VideoExt[ext]; ok {
		ret = Video_T
	} else if _, ok := ImageExt[ext]; ok {
		ret = Image_T
	} else if _, ok := AudioExt[ext]; ok {
		ret = Audio_T
	} else if _, ok := DocExt[ext]; ok {
		ret = Files_T
	} else {
		ret = Misc_T
	}
	return
}

func lev_dist(needle, haystack string) int {
	if len(needle) == 0 {
		return len(haystack)
	} else if len(haystack) == 0 {
		return len(needle)
	} else if needle[0] == haystack[0] {
		return lev_dist(needle[1:], haystack[1:])
	} else {
		return min(lev_dist(needle[1:], haystack), lev_dist(needle, haystack[1:]), lev_dist(needle[1:], haystack[1:]))
	}
}

func in_thresh(needle, haystack string) bool {
	return lev_dist(needle, haystack) < Levanshtein_MIN_THreshold
}
```

### `holder.go`

- 797 bytes; 47 lines; SHA-256 `511bb8cb5b3ee47e1396d86775e3a823b29e6b9aeab9aed9a77193a5cdad3c6a`.

```go
package main

import "fmt"

type Data struct {
	link  map[string]string
	text  map[string]string
	image map[string]string
	video map[string]string
	audio map[string]string
}

type Data_interface interface {
	print()
	print_image()
	print_audio()
	print_video()
	print_text()
}

func (s *Data) print_image() {
	fmt.Println("Image Files: ")
	for k, v := range s.image {
		fmt.Printf("\t%v : %v\n", k, v)
	}
}

func (s *Data) print_audio() {
	fmt.Println("Audio Files: ")
	for k, v := range s.audio {
		fmt.Printf("\t%v : %v\n", k, v)
	}
}

func (s *Data) print_text() {
	fmt.Println("Text Snippets: ")
	for k, v := range s.text {
		fmt.Printf("\t%v : %v\n", k, v)
	}
}

func (s *Data) print_video() {
	fmt.Println("Video Files: ")
	for k, v := range s.video {
		fmt.Printf("\t%v : %v\n", k, v)
	}
}
```

### `html.go`

- 8,627 bytes; 421 lines; SHA-256 `85e1c7ce0e277a2ec1e0c8afd870cd385433855be50b503b03c2570910b8a7b2`.

```go
package main

import (
	"compress/gzip"
	"compress/zlib"
	"context"
	"crypto/sha1"
	"encoding/hex"
	"fmt"
	"io"
	"math/rand"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"github.com/PuerkitoBio/goquery"
	"github.com/andybalholm/brotli"
)

var visited, link_map sync.Map
var wg sync.WaitGroup

const MAX_DEPTH = 3

type Media_Type int

const (
	Invalid_T Media_Type = iota
	Image_T
	Video_T
	Audio_T
	Files_T
	Misc_T
)

/*
Sets client struct for inconspicuous traversal
*/
var client = &http.Client{
	Timeout: 10 * time.Second,
	Transport: &http.Transport{
		Proxy:                 http.ProxyFromEnvironment,
		MaxIdleConns:          100,
		MaxIdleConnsPerHost:   20,
		IdleConnTimeout:       30 * time.Second,
		ForceAttemptHTTP2:     true,
		TLSHandshakeTimeout:   10 * time.Second,
		ExpectContinueTimeout: 1 * time.Second,
		DisableCompression:    false,
	},
}

func rand_delay() {
	time.Sleep(time.Duration(500+rand.Intn(1500)) * time.Millisecond)
}

func get_html(link string) (string, error) {
	rand_delay()
	context, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	request, err := http.NewRequestWithContext(context, "GET", link, nil)
	if err != nil {
		return "", err
	}
	request.Header = http.Header{
		"sec-ch-ua":                 {`"Not A(Brand";v="99", "Chromium";v="121", "Google Chrome";v="121"`},
		"sec-ch-ua-mobile":          {"?0"},
		"sec-ch-ua-platform":        {`"Windows"`},
		"Upgrade-Insecure-Requests": {"1"},
		"User-Agent":                {`Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36`},
		"Accept":                    {`text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7`},
		"Sec-Fetch-Site":            {"none"},
		"Sec-Fetch-Mode":            {"navigate"},
		"Sec-Fetch-User":            {"?1"},
		"Sec-Fetch-Dest":            {"document"},
		"Accept-Encoding":           {"gzip, deflate, br"},
		"Accept-Language":           {"en-US,en;q=0.9"},
		"Connection":                {"keep-alive"},
		"Cache-Control":             {"max-age=0"},
	}
	response, err := client.Do(request)
	if err != nil {
		return "", err
	}
	if response.StatusCode < 200 || response.StatusCode >= 300 {
		return "", err
	}
	defer response.Body.Close()

	var reader io.Reader = response.Body
	enc := strings.ToLower(response.Header.Get("Content-Encoding"))
	switch {
	case strings.Contains(enc, "gzip"):
		{
			gz, err := gzip.NewReader(response.Body)
			if err != nil {
				return "", err
			}
			defer gz.Close()
			reader = gz

		}

	case strings.Contains(enc, "br"):
		{
			reader = brotli.NewReader(reader)
		}
	case strings.Contains(enc, "deflate"):
		{
			zr, err := zlib.NewReader(reader)
			if err != nil {
				return "", err
			}
			defer zr.Close()
			reader = zr
		}

	}
	res, err := io.ReadAll(reader)
	if err != nil {
		return "", err
	}
	return string(res), nil
}

func parse_html(link string, depth int) {
	if depth == MAX_DEPTH {
		return
	}

	allowed, delay := RobotsAgent.is_allowed(link)
	if !allowed {
		return
	}

	if delay > 0 {
		time.Sleep(delay)
	}

	html, err := get_html(link)
	if err != nil {
		fmt.Println("Error : ", err)
		return
	}
	if len(html) == 0 {
		return
	}
	depth += 1
	parse_html_helper(link, html, depth)
}

func parse_html_helper(link string, html string, depth int) {
	if depth == MAX_DEPTH {
		return
	}
	if FLAG == 2 || FLAG == 5 {
		if len(html) == 0 || !strings.Contains(html, KEYWORD) {
			return
		}
	}
	if FLAG == 4 || FLAG == 6 {
		if len(html) == 0 {
			arr := strings.Split(html, " ")
			flag := true
			for _, v := range arr {
				if in_thresh(KEYWORD, v) {
					flag = false
				}
			}
			if flag {
				return
			}
		}
	}

	doc, err := goquery.NewDocumentFromReader(strings.NewReader(html))
	if err != nil {
		panic(err)
	}
	base, err := url.Parse(link)
	if err != nil {
		fmt.Printf("Error parsing base URL %s: %v", link, err)
		return
	}
	doc.Find("a[href]").Each(func(i int, s *goquery.Selection) {
		href, _ := s.Attr("href")
		ref, err := url.Parse(href)
		if err != nil {
			return
		}
		abs := base.ResolveReference(ref)
		urlpath := abs.String()
		fname := path.Base(abs.Path)
		if !is_hash(fname) {
			if FLAG == 2 || FLAG == 5 {
				if !strings.Contains(fname, KEYWORD) {
					return
				}
			}
			if FLAG == 4 || FLAG == 6 {
				if !in_thresh(KEYWORD, fname) {
					return
				}
			}
			add_job(urlpath)

		}
		for k, _ := range SupportedExts {
			if strings.Contains(href, k) {
				append_to_lmap(link, urlpath)
			}
		}
	})

	doc.Find("img[src]").Each(func(i int, s *goquery.Selection) {
		src, _ := s.Attr("src")
		ref, err := url.Parse(src)
		if err != nil {
			return
		}
		abs := base.ResolveReference(ref)
		fname := path.Base(abs.Path)
		append_to_lmap(link, src)
		if !is_hash(fname) {
			if FLAG == 2 || FLAG == 5 {
				if !strings.Contains(html, KEYWORD) {
					return
				}
			}
			if FLAG == 4 || FLAG == 6 {
				if !in_thresh(KEYWORD, html) {
					return
				}
			}
		}
		if FLAG == 3 || FLAG == 5 || FLAG == 6 {
			if !is_hash(abs.String()) {
				if !strings.Contains(abs.String(), KEYWORD) {
					return
				}

			}
			install(abs.String(), Image_T)
		}
	})

	doc.Find("video source").Each(func(i int, s *goquery.Selection) {
		src, _ := s.Attr("src")
		ref, err := url.Parse(src)
		if err != nil {
			return
		}
		abs := base.ResolveReference(ref)
		fname := path.Base(abs.Path)
		append_to_lmap(link, src)
		if !is_hash(fname) {
			if FLAG == 2 || FLAG == 5 {
				if !strings.Contains(html, KEYWORD) {
					return
				}
			}
			if FLAG == 4 || FLAG == 6 {
				if !in_thresh(KEYWORD, html) {
					return
				}
			}
		}
		append_to_lmap(link, src)
		if FLAG == 3 || FLAG == 5 || FLAG == 6 {
			if !is_hash(abs.String()) {
				if !strings.Contains(abs.String(), KEYWORD) {
					return
				}

			}
			install(abs.String(), Video_T)
		}
	})
	doc.Find("audio source").Each(func(i int, s *goquery.Selection) {
		src, _ := s.Attr("src")
		ref, err := url.Parse(src)
		if err != nil {
			return
		}
		abs := base.ResolveReference(ref)
		fname := path.Base(abs.Path)
		append_to_lmap(link, src)
		if !is_hash(fname) {
			if FLAG == 2 || FLAG == 5 {
				if !strings.Contains(html, KEYWORD) {
					return
				}
			}
			if FLAG == 4 || FLAG == 6 {
				if !in_thresh(KEYWORD, html) {
					return
				}
			}
		}
		append_to_lmap(link, src)
		if FLAG == 3 || FLAG == 5 || FLAG == 6 {
			if !is_hash(abs.String()) {
				if !strings.Contains(abs.String(), KEYWORD) {
					return
				}

			}
			install(abs.String(), Audio_T)
		}
	})

	if FLAG == 3 || FLAG == 5 || FLAG == 6 {
		install_html(link, html)
	}
}

func append_to_lmap(key string, val string) {

	old, _ := link_map.Load(key)
	var slice []string
	if old != nil {
		slice = old.([]string)
	}
	newslice := append(slice, val)
	if link_map.CompareAndSwap(key, old, newslice) {
		return
	}

}

func htmlfname(name string) (string, error) {
	u, err := url.Parse(name)
	if err != nil {
		return "", err
	}

	base := strings.ReplaceAll(u.Host+u.Path, "/", "-")
	if base == "" {
		base = "index"
	}

	hsh := sha1.Sum([]byte(base))
	hash := hex.EncodeToString(hsh[:])
	return base + "_" + hash + ".html", nil
}

func install_html(link, html string) error {
	fmt.Println("Installing", link)
	name, err := htmlfname(link)
	if err != nil {
		return err
	}
	home, err := os.UserHomeDir()
	if err != nil {
		return err
	}
	path := filepath.Join(home, "Goscrapper", "output", "Websites_html", name)
	fmt.Println("Installed", link)
	return os.WriteFile(path, []byte(html), 0755)
}

func install(src string, M_type Media_Type) {
	allowed, delay := RobotsAgent.is_allowed(src)
	if !allowed {
		return
	}
	if delay > 0 {
		time.Sleep(delay)
	}
	fmt.Println("Installing", src)
	home, _ := os.UserHomeDir()
	dwnld_dir := filepath.Join(home, "Goscrapper", "output")
	switch M_type {

	case Image_T:
		{
			dwnld_dir += "/images"
			break
		}
	case Audio_T:
		{
			dwnld_dir += "/Audio"
			break
		}
	case Video_T:
		{
			dwnld_dir += "/videos"
			break
		}
	case Files_T:
		{
			dwnld_dir += "/files"
			break
		}
	default:
		{
			dwnld_dir += "/misc"
			return
		}

	}
	if err := os.MkdirAll(dwnld_dir, 0755); err != nil {
		fmt.Printf("Failed to create directory %s: %v\n", dwnld_dir, err)
		return
	}
	bin := filepath.Join(home, "Godownloader", "main")
	cmd := exec.Command(bin, src, dwnld_dir)
	cmd.Stdout = os.Stdout
	cmd.Stderr = os.Stderr
	err := cmd.Run()
	if err != nil {
		fmt.Println("Download Failed")
	}
	fmt.Println("Installed [", src, "] -> [", dwnld_dir, "]")
}
```

### `main.go`

- 522 bytes; 33 lines; SHA-256 `a307622edeee1cac88830175fa03a29399778df20a4c79769f669d4296830478`.

```go
package main

import (
	"os"
)

var KEYWORD string
var FLAG i8
var data Data
var JobQueue chan Job
var Levanshtein_MIN_THreshold int

func main() {
	KEYWORD, FLAG = parse_args(os.Args)
	if FLAG == 0 {
		return
	}
	Levanshtein_MIN_THreshold = int(30 * len(KEYWORD) / 100)

	init_pool()
	// Some day get a smaller csv or use mutliple threads to process the csv
	//init_wlist()
	boost_wlist()
	start_workers()
	for _, url := range website_list {
		add_job(url)
	}
	go func() {
		wg.Wait()
		close(JobQueue)
	}()
	wg.Wait()
}
```

### `Makefile`

- 1,393 bytes; 44 lines; SHA-256 `27ad6857ea342b0c93a981a76da47a3683ed5b1c1cbe5d4e94051f7f909f2dbb`.

```text
APP := Goscrapper
INSTALL_PATH := /usr/bin/$(APP)
USER_HOME_CMD = getent passwd $$SUDO_USER | cut -d: -f6
.PHONY:$(APP) install uninstall 

webdownloader

$(APP): 
	go build .

install:
        @if [ "$$EUID" -ne 0 ]; then \
                echo "Run as ROOT: sudo make install"; \
                exit 1; \
        fi; \
        REAL_USER=$$SUDO_USER; \
        USER_HOME=$$($(USER_HOME_CMD)); \
        echo "Installing for user: $$REAL_USER"; \
        echo "Home: $$USER_HOME"; \
        \
        echo "Installing executable to $(INSTALL_PATH)"; \
        cp $(APP) $(INSTALL_PATH); \
        chmod +x $(INSTALL_PATH); \
        \
        echo "Copying templates to $$USER_HOME/buildsystemplates"; \
        mkdir -p $$USER_HOME/buildsystemplates; \
        cp -r buildsystemplates/* $$USER_HOME/buildsystemplates/; \
        \
        chown -R $$REAL_USER:$$REAL_USER $$USER_HOME/buildsystemplates; \
        \
        echo "Install complete. Run: $(APP)"

uninstall:
        @if [ "$$EUID" -ne 0 ]; then \
                echo "Run with sudo: sudo make uninstall"; \
                exit 1; \
        fi; \
        REAL_USER=$$SUDO_USER; \
        USER_HOME=$$($(USER_HOME_CMD)); \
        echo "Removing executable"; \
        rm -f $(INSTALL_PATH); \
        echo "Removing $$USER_HOME/buildsystemplates"; \
        rm -rf $$USER_HOME/buildsystemplates; \
        echo "Uninstalled."
```

### `README.md`

- 6,321 bytes; 225 lines; SHA-256 `25ca646f29ba4f5b2a5a825577996abc34dc7f4f4d7f1d8cb0c6cc6b47efd418`.

````md
# Goscrapper

A high-performance concurrent web scraper written in Go that searches for keywords across multiple websites and downloads matching media files. Includes a Rust backend for API integration.

## Overview

Goscrapper is a distributed web scraping tool that:
- Crawls hundreds of predefined websites simultaneously
- Searches for user-specified keywords using exact or fuzzy (Levenshtein distance) matching
- Respects robots.txt rules and crawl delays
- Downloads images, videos, audio, and documents matching the search criteria
- Supports concurrent processing with configurable worker pools

## Features

- **Concurrent Crawling**: 100 parallel workers for efficient scraping
- **Multiple Search Modes**:
  - Exact match (`-e`)
  - Fuzzy match using Levenshtein distance (`-w`)
  - Download mode (`-D`)
  - Combined modes (`-eD`, `-wD`)
- **Robots.txt Compliance**: Respects website crawling policies
- **Smart Filtering**: Hash detection to avoid downloading hashed filenames
- **Media Support**: Downloads images, videos, audio, documents, and more
- **Compression Handling**: Supports gzip, brotli, and deflate encoding
- **Rate Limiting**: Random delays and robots.txt delay compliance

## Project Structure

```
Goscrapper/
├── main.go              # Entry point and argument parsing
├── helper.go            # Utility functions (Levenshtein, string matching)
├── html.go              # HTML parsing and downloading logic
├── websites.go         # Website list and CSV loading
├── concurrency.go       # Worker pool and job queue
├── robots.go            # Robots.txt parser and compliance
├── extentions.go       # File extension mappings
├── decide.go            # Hash detection and entropy calculation
├── holder.go            # Data structures
├── go.mod/go.sum        # Go dependencies
├── Makefile             # Build and installation scripts
├── majestic_million.csv # Optional: Top 1M websites dataset
└── Backend/             # Rust API backend
    ├── Cargo.toml       # Rust dependencies
    └── src/
        ├── main.rs      # Backend entry point
        ├── bin.rs       # Binary execution wrapper
        ├── handlers.rs  # HTTP handlers (placeholder)
        ├── routes.rs    # API routes (placeholder)
        └── models.rs    # Data models (placeholder)
```

## Dependencies

### Go (Main Scraper)
- Go 1.25.6
- `github.com/PuerkitoBio/goquery` v1.11.0 - HTML parsing
- `github.com/andybalholm/brotli` v1.2.0 - Brotli decompression
- `github.com/temoto/robotstxt` v1.1.2 - Robots.txt parsing
- `golang.org/x/net` v0.47.0 - Network utilities

### Rust (Backend)
- Rust 2024 edition
- `axum` v0.7 - Web framework
- `tokio` v1 - Async runtime
- `serde` v1 - Serialization
- `tower-http` v0.5 - HTTP middleware (CORS, tracing)

## Installation

### Prerequisites
- Go 1.25.6 or later
- Rust 2024 edition (for backend)
- Make (optional, for installation scripts)

### Build from Source

#### Go Scraper
```bash
cd Goscrapper
go build -o Goscrapper
```

Or using Make:
```bash
make
```

#### Rust Backend
```bash
cd Backend
cargo build --release
```

### System-wide Installation (Go only)
```bash
sudo make install
```
This installs the binary to `/usr/bin/Goscrapper` and sets up templates.

### Uninstall
```bash
sudo make uninstall
```

## Usage

### Basic Syntax
```bash
./Goscrapper [FLAG] <KEYWORD>
```

### Flags
- **No flag**: Exact match without downloads
- `-e`: Exact match mode
- `-w`: Fuzzy match (Levenshtein distance)
- `-D`: Download mode (downloads matching files)
- `-eD`: Exact match + download
- `-wD`: Fuzzy match + download

### Examples

#### Search for "python" with exact match
```bash
./Goscrapper python
```

#### Search with fuzzy matching (tolerates typos)
```bash
./Goscrapper -w pytthon
```

#### Search and download matching files
```bash
./Goscrapper -D tutorial
```

#### Exact match with downloads
```bash
./Goscrapper -eD machine-learning
```

#### Fuzzy match with downloads
```bash
./Goscrapper -wD datascience
```

### Help
```bash
./Goscrapper -h
```

## Output

Downloaded files are organized in:
```
~/Goscrapper/output/
├── images/       # Downloaded images
├── videos/       # Downloaded videos
├── Audio/        # Downloaded audio files
├── files/        # Downloaded documents
├── misc/         # Other files
└── Websites_html/ # Scraped HTML pages
```

## Configuration

### Worker Count
Edit `WORKER_COUNT` in `concurrency.go` (default: 100)

### Crawl Depth
Edit `MAX_DEPTH` in `html.go` (default: 3)

### Levenshtein Threshold
The threshold is calculated as 30% of keyword length in `main.go`

### Website List
- Default list in `websites.go` (~150 popular websites)
- To use Majestic Million CSV: Uncomment `init_wlist()` in `main.go`
- CSV format: Must contain "Domain" column

## How It Works

1. **Initialization**: Loads website list, initializes worker pool
2. **Job Queue**: Adds initial URLs to job queue
3. **Workers**: 100 concurrent workers process URLs
4. **HTML Parsing**: Extracts links, images, videos, audio
5. **Keyword Matching**: Applies exact or fuzzy matching based on flag
6. **Robots.txt**: Checks permissions before crawling
7. **Downloads**: Uses external downloader (`~/Godownloader/main`) for media files
8. **Output**: Saves files to categorized directories

## Backend (Rust)

The Rust backend is a work-in-progress API wrapper around the Go scraper. Currently:
- `main.rs`: Basic entry point
- `bin.rs`: Async function to execute the Go binary
- `handlers.rs`, `routes.rs`, `models.rs`: Placeholders for future implementation

To run the backend:
```bash
cd Backend
cargo run
```

## Notes

- The scraper requires `~/Godownloader/main` for file downloads
- Warnings in Rust code are acceptable (unused functions for future use)
- Go version 1.25.6 may be a future version; adjust if needed
- The Majestic Million CSV is optional but large (~80MB)

## License

This project is provided as-is for educational purposes.

## Contributing

Contributions welcome! Areas for improvement:
- Complete Rust backend implementation
- Add more sophisticated matching algorithms
- Improve error handling
- Add configuration file support
- Implement progress reporting
````

### `robots.go`

- 1,424 bytes; 67 lines; SHA-256 `c060c5be9d395bdad98236617a34188f634bcfbcdcb76dbc0abd20cf894275eb`.

```go
package main

import (
	"fmt"
	"net/http"
	"net/url"
	"sync"
	"time"

	"github.com/temoto/robotstxt"
)

type RobotsManager struct {
	client *http.Client
	agent  string
	mu     sync.RWMutex
	cache  map[string]*robotstxt.RobotsData
}

var RobotsAgent = &RobotsManager{
	client: client,
	agent:  "AmortisedBeing/1.0 (contact: fodder@gmaill.com)",
	cache:  make(map[string]*robotstxt.RobotsData),
}

func (agent *RobotsManager) get_robots(url string) (*robotstxt.RobotsData, error) {
	agent.mu.RLock()
	if data, ok := agent.cache[url]; ok {
		agent.mu.RUnlock()
		return data, nil
	}
	agent.mu.RUnlock()

	r_url := fmt.Sprintf("https://%s/robots.txt", url)
	txt, err := agent.client.Get(r_url)
	if err != nil || txt.StatusCode >= 400 {
		r_url := fmt.Sprintf("http://%s/robots.txt", url)
		txt, err = agent.client.Get(r_url)
		if err != nil || txt.StatusCode >= 400 {
			return nil, nil
		}

	}
	defer txt.Body.Close()
	data, err := robotstxt.FromResponse(txt)
	if err != nil {
		return nil, err
	}
	agent.mu.Lock()
	agent.cache[url] = data
	agent.mu.Unlock()
	return data, nil
}

func (agent *RobotsManager) is_allowed(link string) (bool, time.Duration) {
	u, err := url.Parse(link)
	if err != nil {
		return false, 0
	}
	data, err := agent.get_robots(u.Host)
	if err != nil || data == nil {
		return true, 0
	}

	group := data.FindGroup(agent.agent)
	return group.Test(u.Path), time.Duration(group.CrawlDelay) * time.Second
}
```

### `websites.go`

- 7,108 bytes; 159 lines; SHA-256 `1bacd711b15b8c192e005cabf3f17daf17d465544d1410fbaa06721ca08dcd19`.

```go
package main

import (
	"encoding/csv"
	"os"
)

/*
Query seraches the website for the keyword we searaching for
*/
func boost_wlist() {
	l := len(website_list)
	for i := 0; i < l; i++ {
		website_list = append(website_list, (website_list[i] + "/search?q=" + KEYWORD))
		website_list = append(website_list, (website_list[i] + "/search?query=" + KEYWORD))
		website_list = append(website_list, (website_list[i] + "/?s=" + KEYWORD))
		website_list = append(website_list, (website_list[i] + "/search?keyword=" + KEYWORD))
	}
	website_list = website_list[l+1:]
}

/*
Loads the website csv into list
*/
func init_wlist() {
	f, err := os.Open("majestic_million.csv")
	if err != nil {
		panic(err)
	}
	defer f.Close()
	reader := csv.NewReader(f)
	header, err := reader.Read()
	if err != nil {
		panic(err)
	}
	domainIdx := -1
	for i, h := range header {
		if h == "Domain" {
			domainIdx = i
			break
		}
	}

	if domainIdx == -1 {
		panic("Column \"Domain\" not found")
	}
	for {
		row, err := reader.Read()
		if err != nil {
			break
		}
		if domainIdx < len(row) && len(row[domainIdx]) != 0 {
			website_list = append(website_list, row[domainIdx])
		}
	}

}

var website_list = []string{
	"https://duolingo.com", "https://italki.com", "https://hellotalk.com",

	"https://okcupid.com", "https://bumble.com", "https://hinge.co", "https://match.com", "https://tinder.com",

	"https://mixi.jp", "https://renren.com", "https://douban.com", "https://skyrock.com", "https://xing.com", "https://viadeo.com",

	"https://superuser.com", "https://serverfault.com", "https://askubuntu.com", "https://mathoverflow.net",

	"https://letterboxd.com", "https://goodreads.com", "https://imdb.com", "https://rottentomatoes.com",

	"https://pornhub.com", "https://xvideos.com", "https://xnxx.com", "https://xhamster.com", "https://redtube.com",
	"https://youporn.com", "https://spankbang.com", "https://tube8.com", "https://tnaflix.com", "https://beeg.com",
	"https://manyvids.com", "https://chaturbate.com", "https://stripchat.com", "https://camsoda.com", "https://bongacams.com",
	"https://myfreecams.com", "https://cam4.com", "https://flirt4free.com", "https://livejasmin.com", "https://imlive.com",
	"https://onlyfans.com", "https://fansly.com", "https://justforfans.com", "https://fanhouse.app",
	"https://modelhub.com", "https://iwantclips.com", "https://clips4sale.com", "https://manyclips.com",
	"https://adultwork.com", "https://escortdirectory.com", "https://eros.com", "https://tryst.link",
	"https://fetlife.com", "https://alt.com", "https://adultfriendfinder.com", "https://ashleymadison.com",
	"https://literotica.com", "https://sexstories.com", "https://lushstories.com",
	"https://hentai-foundry.com", "https://rule34.xxx", "https://gelbooru.com", "https://danbooru.donmai.us",
	"https://e621.net", "https://furaffinity.net", "https://newgrounds.com", "https://hentaifox.com",
	"https://nhentai.net", "https://exhentai.org", "https://hentaigasm.com",

	"https://google.com", "https://instagram.com", "https://twitter.com", "https://x.com",
	"https://microsoft.com", "https://linkedin.com", "https://apple.com", "https://github.com",
	"https://wordpress.org", "https://pinterest.com", "https://tiktok.com", "https://facebook.com",
	"https://youtube.com", "https://reddit.com", "https://snapchat.com", "https://tumblr.com",
	"https://vk.com", "https://weibo.com", "https://threads.net", "https://mastodon.social",
	"https://discord.com", "https://telegram.org",

	"https://youtu.be", "https://vimeo.com", "https://player.vimeo.com",

	"https://wikipedia.org", "https://en.wikipedia.org", "https://wikidata.org",
	"https://openstreetmap.org", "https://geonames.org",

	"https://play.google.com", "https://maps.google.com", "https://docs.google.com",
	"https://drive.google.com", "https://policies.google.com", "https://forms.gle",
	"https://goo.gl", "https://bit.ly",

	"https://whatsapp.com", "https://wa.me", "https://api.whatsapp.com",

	"https://nginx.org", "https://nginx.com", "https://f5.com", "https://mozilla.org",
	"https://apache.org", "https://adobe.com", "https://europa.eu",

	"https://gitlab.com", "https://bitbucket.org", "https://stackoverflow.com",
	"https://stackexchange.com", "https://news.ycombinator.com", "https://dev.to",
	"https://medium.com", "https://hashnode.com", "https://substack.com",

	"https://researchgate.net", "https://academia.edu", "https://orcid.org", "https://slideshare.net",
	"https://kaggle.com",

	"https://ghost.io", "https://wix.com", "https://weebly.com", "https://webflow.com",
	"https://squarespace.com", "https://livejournal.com", "https://typepad.com",

	"https://dailymotion.com", "https://twitch.tv", "https://rumble.com",
	"https://odysee.com", "https://bilibili.com", "https://kick.com",

	"https://quora.com", "https://4chan.org", "https://8kun.top",
	"https://slashdot.org", "https://metafilter.com",

	"https://steamcommunity.com", "https://epicgames.com", "https://roblox.com", "https://minecraft.net",
	"https://xbox.com", "https://playstation.com", "https://riotgames.com", "https://battle.net",
	"https://nexusmods.com", "https://moddb.com",

	"https://soundcloud.com", "https://bandcamp.com", "https://last.fm",
	"https://reverbnation.com", "https://audiomack.com", "https://mixcloud.com",
	"https://patreon.com", "https://buymeacoffee.com", "https://ko-fi.com",

	"https://amazon.com", "https://ebay.com", "https://etsy.com", "https://aliexpress.com",
	"https://shopee.com", "https://lazada.com", "https://mercari.com", "https://poshmark.com",
	"https://grailed.com", "https://depop.com",

	"https://tripadvisor.com", "https://booking.com", "https://airbnb.com",
	"https://expedia.com", "https://yelp.com", "https://zomato.com",

	"https://sec.gov", "https://companieshouse.gov.uk", "https://data.gov",
	"https://data.gov.in", "https://worldbank.org", "https://un.org", "https://cia.gov",

	"https://crt.sh", "https://who.is", "https://viewdns.info", "https://dnsdumpster.com",
	"https://builtwith.com", "https://securitytrails.com", "https://ipinfo.io",
	"https://bgp.he.net", "https://shodan.io", "https://censys.io",

	"https://bbc.com", "https://reuters.com", "https://apnews.com", "https://aljazeera.com",
	"https://theguardian.com", "https://nytimes.com", "https://washingtonpost.com",
	"https://forbes.com", "https://bloomberg.com", "https://economist.com",
	"https://ft.com", "https://wsj.com", "https://cnn.com", "https://nbcnews.com",
	"https://cbsnews.com", "https://abcnews.go.com", "https://foxnews.com",
	"https://ndtv.com", "https://timesofindia.indiatimes.com",
	"https://hindustantimes.com", "https://thehindu.com", "https://indianexpress.com",

	"https://coursera.org", "https://edx.org", "https://udemy.com", "https://udacity.com", "https://khanacademy.org",

	"https://unsplash.com", "https://pexels.com", "https://pixabay.com", "https://500px.com",
	"https://deviantart.com", "https://artstation.com",

	"https://npmjs.com", "https://pypi.org", "https://rubygems.org", "https://crates.io",
	"https://cpan.org", "https://packagist.org",

	"https://strava.com", "https://fitbit.com", "https://garmin.com", "https://myfitnesspal.com",
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Backend/Cargo.lock`

- 17,991 bytes; 701 lines; SHA-256 `68d79e189e3022aec2af671f2ec78e4068d25ac83e224c48e04fef0d5ef6491b`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "Backend"
version = "0.1.0"
dependencies = [
 "axum",
 "dotenvy",
 "serde",
 "serde_json",
 "tokio",
 "tower-http",
]

[[package]]
name = "async-trait"
version = "0.1.89"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9035ad2d096bed7955a320ee7e2230574d28fd3c3a0f186cbea1ff3c7eed5dbb"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]

[[package]]
name = "atomic-waker"
version = "1.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1505bd5d3d116872e7271a6d4e16d81d0c8570876c8de68093a09ac269d8aac0"

[[package]]
name = "axum"
version = "0.7.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "edca88bc138befd0323b20752846e6587272d3b03b0343c8ea28a6f819e6e71f"
dependencies = [
 "async-trait",
 "axum-core",
 "bytes",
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
 "rustversion",
 "serde",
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
version = "0.4.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "09f2bd6146b97ae3359fa0cc6d6b376d9539582c7b4220f041a33ec24c226199"
dependencies = [
 "async-trait",
 "bytes",
 "futures-util",
 "http",
 "http-body",
 "http-body-util",
 "mime",
 "pin-project-lite",
 "rustversion",
 "sync_wrapper",
 "tower-layer",
 "tower-service",
 "tracing",
]

[[package]]
name = "bitflags"
version = "2.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "843867be96c8daad0d758b57df9392b6d8d271134fce549de6ce169ff98a92af"

[[package]]
name = "bytes"
version = "1.11.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e748733b7cbc798e1434b6ac524f0c1ff2ab456fe201501e6497c8417a4fc33"

[[package]]
name = "cfg-if"
version = "1.0.4"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9330f8b2ff13f34540b44e946ef35111825727b38d33286ef986142615121801"

[[package]]
name = "dotenvy"
version = "0.15.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1aaf95b3e5c8f23aa320147307562d361db0ae0d51242340f558153b4eb2439b"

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
name = "form_urlencoded"
version = "1.2.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cb4cb245038516f5f85277875cdaa4f7d2c9a0fa0468de06ed190163b1581fcf"
dependencies = [
 "percent-encoding",
]

[[package]]
name = "futures-channel"
version = "0.3.31"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2dff15bf788c671c1934e366d07e30c1814a8ef514e1af724a602e8a2fbe1b10"
dependencies = [
 "futures-core",
]

[[package]]
name = "futures-core"
version = "0.3.31"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "05f29059c0c2090612e8d742178b0580d2dc940c837851ad723096f87af6663e"

[[package]]
name = "futures-task"
version = "0.3.31"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f90f7dce0722e95104fcb095585910c0977252f286e354b5e3bd38902cd99988"

[[package]]
name = "futures-util"
version = "0.3.31"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9fa08315bb612088cc391249efdc3bc77536f16c91f6cf495e6fbe85b20a4a81"
dependencies = [
 "futures-core",
 "futures-task",
 "pin-project-lite",
 "pin-utils",
]

[[package]]
name = "http"
version = "1.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e3ba2a386d7f85a81f119ad7498ebe444d2e22c2af0b86b069416ace48b3311a"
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
name = "httpdate"
version = "1.0.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "df3b46402a9d5adb4c86a0cf463f42e19994e3ee891101b1841f30a545cb49a9"

[[package]]
name = "hyper"
version = "1.8.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2ab2d4f250c3d7b1c9fcdff1cece94ea4e2dfbec68614f7b87cb205f24ca9d11"
dependencies = [
 "atomic-waker",
 "bytes",
 "futures-channel",
 "futures-core",
 "http",
 "http-body",
 "httparse",
 "httpdate",
 "itoa",
 "pin-project-lite",
 "pin-utils",
 "smallvec",
 "tokio",
]

[[package]]
name = "hyper-util"
version = "0.1.20"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "96547c2556ec9d12fb1578c4eaf448b04993e7fb79cbaad930a656880a6bdfa0"
dependencies = [
 "bytes",
 "http",
 "http-body",
 "hyper",
 "pin-project-lite",
 "tokio",
 "tower-service",
]

[[package]]
name = "itoa"
version = "1.0.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92ecc6618181def0457392ccd0ee51198e065e016d1d527a7ac1b6dc7c1f09d2"

[[package]]
name = "libc"
version = "0.2.182"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6800badb6cb2082ffd7b6a67e6125bb39f18782f793520caee8cb8846be06112"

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
version = "0.4.29"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5e5032e24019045c762d3c0f28f5b6b8bbf38563a65908389bf7978758920897"

[[package]]
name = "matchit"
version = "0.7.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0e7465ac9959cc2b1404e8e2367b43684a6d13790fe23056cc8c6c5a6b7bcb94"

[[package]]
name = "memchr"
version = "2.8.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8ca58f447f06ed17d5fc4043ce1b10dd205e060fb3ce5b979b8ed8e59ff3f79"

[[package]]
name = "mime"
version = "0.3.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6877bb514081ee2a7ff5ef9de3281f14a4dd4bceac4c09388074a6b5df8a139a"

[[package]]
name = "mio"
version = "1.1.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a69bcab0ad47271a0234d9422b131806bf3968021e5dc9328caf2d4cd58557fc"
dependencies = [
 "libc",
 "wasi",
 "windows-sys 0.61.2",
]

[[package]]
name = "once_cell"
version = "1.21.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "42f5e15c9953c5e4ccceeb2e7382a716482c34515315f7b03532b8b4e8393d2d"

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
version = "0.2.16"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3b3cff922bd51709b605d9ead9aa71031d81447142d828eb4a6eba76fe619f9b"

[[package]]
name = "pin-utils"
version = "0.1.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8b870d8c151b6f2fb93e84a13146138f05d02ed11c7e7c54f8826aaaf7c9f184"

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
version = "1.0.44"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "21b2ebcf727b7760c461f091f9f0f539b77b8e87f2fd88131e7f1b433b3cece4"
dependencies = [
 "proc-macro2",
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
name = "scopeguard"
version = "1.2.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "94143f37725109f92c262ed2cf5e59bce7498c01bcc1502d7b9afe439a4e9f49"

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
version = "1.0.149"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "83fc039473c5595ace860d8c4fafa220ff474b3fc6bfdb4293327f1a37e94d86"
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
name = "signal-hook-registry"
version = "1.4.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "c4db69cba1110affc0e9f7bcd48bbf87b3f4fc7c61fc9155afd4c469eb3d6c1b"
dependencies = [
 "errno",
 "libc",
]

[[package]]
name = "smallvec"
version = "1.15.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "67b1b7a3b5fe4f1376887184045fcf45c69e92af734b7aaddc05fb777b6fbd03"

[[package]]
name = "socket2"
version = "0.6.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "86f4aa3ad99f2088c990dfa82d367e19cb29268ed67c574d10d0a4bfe71f07e0"
dependencies = [
 "libc",
 "windows-sys 0.60.2",
]

[[package]]
name = "syn"
version = "2.0.115"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6e614ed320ac28113fa64972c4262d5dbc89deacdfd00c34a3e4cea073243c12"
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

[[package]]
name = "tokio"
version = "1.49.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72a2903cd7736441aac9df9d7688bd0ce48edccaadf181c3b90be801e81d3d86"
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
version = "2.6.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "af407857209536a95c8e56f8231ef2c2e2aff839b22e07a1ffcbc617e9db9fa5"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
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
version = "0.5.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e9cd434a998747dd2c4276bc96ee2e0c7a2eadf3cae88e52be55a05fa9053f5"
dependencies = [
 "bitflags",
 "bytes",
 "http",
 "http-body",
 "http-body-util",
 "pin-project-lite",
 "tower-layer",
 "tower-service",
 "tracing",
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
name = "unicode-ident"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "537dd038a89878be9b64dd4bd1b260315c1bb94f4d784956b81e27a088d9a09e"

[[package]]
name = "wasi"
version = "0.11.1+wasi-snapshot-preview1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ccf3ec651a847eb01de73ccad15eb7d99f80485de043efb2f370cd654f4ea44b"

[[package]]
name = "windows-link"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f0805222e57f7521d6a62e36fa9163bc891acd422f971defe97d64e70d0a4fe5"

[[package]]
name = "windows-sys"
version = "0.60.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2f500e4d28234f72040990ec9d39e3a6b950f9f22d3dba18416c35882612bcb"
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
version = "0.53.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4945f9f551b88e0d65f3db0bc25c33b8acea4d9e41163edf90dcd0b19f9069f3"
dependencies = [
 "windows-link",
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
version = "0.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a9d8416fa8b42f5c947f8482c43e7d89e73a173cead56d044f6a56104a6d1b53"

[[package]]
name = "windows_aarch64_msvc"
version = "0.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b9d782e804c2f632e395708e99a94275910eb9100b2114651e04744e9b125006"

[[package]]
name = "windows_i686_gnu"
version = "0.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "960e6da069d81e09becb0ca57a65220ddff016ff2d6af6a223cf372a506593a3"

[[package]]
name = "windows_i686_gnullvm"
version = "0.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fa7359d10048f68ab8b09fa71c3daccfb0e9b559aed648a8f95469c27057180c"

[[package]]
name = "windows_i686_msvc"
version = "0.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1e7ac75179f18232fe9c285163565a57ef8d3c89254a30685b57d83a38d326c2"

[[package]]
name = "windows_x86_64_gnu"
version = "0.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9c3842cdd74a865a8066ab39c8a7a473c0778a3f29370b5fd6b4b9aa7df4a499"

[[package]]
name = "windows_x86_64_gnullvm"
version = "0.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0ffa179e2d07eee8ad8f57493436566c7cc30ac536a3379fdf008f47f6bb7ae1"

[[package]]
name = "windows_x86_64_msvc"
version = "0.53.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d6bbff5f0aada427a1e5a6da5f1f98158182f26556f345ac9e04d36d0ebed650"

[[package]]
name = "zmij"
version = "1.0.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b8848ee67ecc8aedbaf3e4122217aff892639231befc6a1b58d29fff4c2cabaa"
```

#### `go.sum`

- 7,035 bytes; 79 lines; SHA-256 `205ad682f512f35f8974f8dee0627727e87b69577bd2da78bb48548841e8346a`.

```text
github.com/PuerkitoBio/goquery v1.11.0 h1:jZ7pwMQXIITcUXNH83LLk+txlaEy6NVOfTuP43xxfqw=
github.com/PuerkitoBio/goquery v1.11.0/go.mod h1:wQHgxUOU3JGuj3oD/QFfxUdlzW6xPHfqyHre6VMY4DQ=
github.com/andybalholm/brotli v1.2.0 h1:ukwgCxwYrmACq68yiUqwIWnGY0cTPox/M94sVwToPjQ=
github.com/andybalholm/brotli v1.2.0/go.mod h1:rzTDkvFWvIrjDXZHkuS16NPggd91W3kUSvPlQ1pLaKY=
github.com/andybalholm/cascadia v1.3.3 h1:AG2YHrzJIm4BZ19iwJ/DAua6Btl3IwJX+VI4kktS1LM=
github.com/andybalholm/cascadia v1.3.3/go.mod h1:xNd9bqTn98Ln4DwST8/nG+H0yuB8Hmgu1YHNnWw0GeA=
github.com/davecgh/go-spew v1.1.0/go.mod h1:J7Y8YcW2NihsgmVo/mv3lAwl/skON4iLHjSsI+c5H38=
github.com/google/go-cmp v0.6.0/go.mod h1:17dUlkBOakJ0+DkrSSNjCkIjxS6bF9zb3elmeNGIjoY=
github.com/pmezard/go-difflib v1.0.0/go.mod h1:iKH77koFhYxTK1pcRnkKkqfTogsbg7gZNVY4sRDYZ/4=
github.com/stretchr/objx v0.1.0/go.mod h1:HFkY916IF+rwdDfMAkV7OtwuqBVzrE8GR6GFx+wExME=
github.com/stretchr/testify v1.3.0/go.mod h1:M5WIy9Dh21IEIfnGCwXGc5bZfKNJtfHm1UVUgZn+9EI=
github.com/temoto/robotstxt v1.1.2 h1:W2pOjSJ6SWvldyEuiFXNxz3xZ8aiWX5LbfDiOFd7Fxg=
github.com/temoto/robotstxt v1.1.2/go.mod h1:+1AmkuG3IYkh1kv0d2qEB9Le88ehNO0zwOr3ujewlOo=
github.com/yuin/goldmark v1.4.13/go.mod h1:6yULJ656Px+3vBD8DxQVa3kxgyrAnzto9xy5taEt/CY=
golang.org/x/crypto v0.0.0-20190308221718-c2843e01d9a2/go.mod h1:djNgcEr1/C05ACkg1iLfiJU5Ep61QUkGW8qpdssI0+w=
golang.org/x/crypto v0.0.0-20210921155107-089bfa567519/go.mod h1:GvvjBRRGRdwPK5ydBHafDWAxML/pGHZbMvKqRZ5+Abc=
golang.org/x/crypto v0.13.0/go.mod h1:y6Z2r+Rw4iayiXXAIxJIDAJ1zMW4yaTpebo8fPOliYc=
golang.org/x/crypto v0.19.0/go.mod h1:Iy9bg/ha4yyC70EfRS8jz+B6ybOBKMaSxLj6P6oBDfU=
golang.org/x/crypto v0.23.0/go.mod h1:CKFgDieR+mRhux2Lsu27y0fO304Db0wZe70UKqHu0v8=
golang.org/x/crypto v0.31.0/go.mod h1:kDsLvtWBEx7MV9tJOj9bnXsPbxwJQ6csT/x4KIN4Ssk=
golang.org/x/mod v0.6.0-dev.0.20220419223038-86c51ed26bb4/go.mod h1:jJ57K6gSWd91VN4djpZkiMVwK6gcyfeH4XE8wZrZaV4=
golang.org/x/mod v0.8.0/go.mod h1:iBbtSCu2XBx23ZKBPSOrRkjjQPZFPuis4dIYUhu/chs=
golang.org/x/mod v0.12.0/go.mod h1:iBbtSCu2XBx23ZKBPSOrRkjjQPZFPuis4dIYUhu/chs=
golang.org/x/mod v0.15.0/go.mod h1:hTbmBsO62+eylJbnUtE2MGJUyE7QWk4xUqPFrRgJ+7c=
golang.org/x/mod v0.17.0/go.mod h1:hTbmBsO62+eylJbnUtE2MGJUyE7QWk4xUqPFrRgJ+7c=
golang.org/x/net v0.0.0-20190620200207-3b0461eec859/go.mod h1:z5CRVTTTmAJ677TzLLGU+0bjPO0LkuOLi4/5GtJWs/s=
golang.org/x/net v0.0.0-20210226172049-e18ecbb05110/go.mod h1:m0MpNAwzfU5UDzcl9v0D8zg8gWTRqZa9RBIspLL5mdg=
golang.org/x/net v0.0.0-20220722155237-a158d28d115b/go.mod h1:XRhObCWvk6IyKnWLug+ECip1KBveYUHfp+8e9klMJ9c=
golang.org/x/net v0.6.0/go.mod h1:2Tu9+aMcznHK/AK1HMvgo6xiTLG5rD5rZLDS+rp2Bjs=
golang.org/x/net v0.10.0/go.mod h1:0qNGK6F8kojg2nk9dLZ2mShWaEBan6FAoqfSigmmuDg=
golang.org/x/net v0.15.0/go.mod h1:idbUs1IY1+zTqbi8yxTbhexhEEk5ur9LInksu6HrEpk=
golang.org/x/net v0.21.0/go.mod h1:bIjVDfnllIU7BJ2DNgfnXvpSvtn8VRwhlsaeUTyUS44=
golang.org/x/net v0.25.0/go.mod h1:JkAGAh7GEvH74S6FOH42FLoXpXbE/aqXSrIQjXgsiwM=
golang.org/x/net v0.33.0/go.mod h1:HXLR5J+9DxmrqMwG9qjGCxZ+zKXxBru04zlTvWlWuN4=
golang.org/x/net v0.47.0 h1:Mx+4dIFzqraBXUugkia1OOvlD6LemFo1ALMHjrXDOhY=
golang.org/x/net v0.47.0/go.mod h1:/jNxtkgq5yWUGYkaZGqo27cfGZ1c5Nen03aYrrKpVRU=
golang.org/x/sync v0.0.0-20190423024810-112230192c58/go.mod h1:RxMgew5VJxzue5/jJTE5uejpjVlOe/izrB70Jof72aM=
golang.org/x/sync v0.0.0-20220722155255-886fb9371eb4/go.mod h1:RxMgew5VJxzue5/jJTE5uejpjVlOe/izrB70Jof72aM=
golang.org/x/sync v0.1.0/go.mod h1:RxMgew5VJxzue5/jJTE5uejpjVlOe/izrB70Jof72aM=
golang.org/x/sync v0.3.0/go.mod h1:FU7BRWz2tNW+3quACPkgCx/L+uEAv1htQ0V83Z9Rj+Y=
golang.org/x/sync v0.6.0/go.mod h1:Czt+wKu1gCyEFDUtn0jG5QVvpJ6rzVqr5aXyt9drQfk=
golang.org/x/sync v0.7.0/go.mod h1:Czt+wKu1gCyEFDUtn0jG5QVvpJ6rzVqr5aXyt9drQfk=
golang.org/x/sync v0.10.0/go.mod h1:Czt+wKu1gCyEFDUtn0jG5QVvpJ6rzVqr5aXyt9drQfk=
golang.org/x/sys v0.0.0-20190215142949-d0b11bdaac8a/go.mod h1:STP8DvDyc/dI5b8T5hshtkjS+E42TnysNCUPdjciGhY=
golang.org/x/sys v0.0.0-20201119102817-f84b799fce68/go.mod h1:h1NjWce9XRLGQEsW7wpKNCjG9DtNlClVuFLEZdDNbEs=
golang.org/x/sys v0.0.0-20210615035016-665e8c7367d1/go.mod h1:oPkhp1MJrh7nUepCBck5+mAzfO9JrbApNNgaTdGDITg=
golang.org/x/sys v0.0.0-20220520151302-bc2c85ada10a/go.mod h1:oPkhp1MJrh7nUepCBck5+mAzfO9JrbApNNgaTdGDITg=
golang.org/x/sys v0.0.0-20220722155257-8c9f86f7a55f/go.mod h1:oPkhp1MJrh7nUepCBck5+mAzfO9JrbApNNgaTdGDITg=
golang.org/x/sys v0.5.0/go.mod h1:oPkhp1MJrh7nUepCBck5+mAzfO9JrbApNNgaTdGDITg=
golang.org/x/sys v0.8.0/go.mod h1:oPkhp1MJrh7nUepCBck5+mAzfO9JrbApNNgaTdGDITg=
golang.org/x/sys v0.12.0/go.mod h1:oPkhp1MJrh7nUepCBck5+mAzfO9JrbApNNgaTdGDITg=
golang.org/x/sys v0.17.0/go.mod h1:/VUhepiaJMQUp4+oa/7Zr1D23ma6VTLIYjOOTFZPUcA=
golang.org/x/sys v0.20.0/go.mod h1:/VUhepiaJMQUp4+oa/7Zr1D23ma6VTLIYjOOTFZPUcA=
golang.org/x/sys v0.28.0/go.mod h1:/VUhepiaJMQUp4+oa/7Zr1D23ma6VTLIYjOOTFZPUcA=
golang.org/x/telemetry v0.0.0-20240228155512-f48c80bd79b2/go.mod h1:TeRTkGYfJXctD9OcfyVLyj2J3IxLnKwHJR8f4D8a3YE=
golang.org/x/term v0.0.0-20201126162022-7de9c90e9dd1/go.mod h1:bj7SfCRtBDWHUb9snDiAeCFNEtKQo2Wmx5Cou7ajbmo=
golang.org/x/term v0.0.0-20210927222741-03fcf44c2211/go.mod h1:jbD1KX2456YbFQfuXm/mYQcufACuNUgVhRMnK/tPxf8=
golang.org/x/term v0.5.0/go.mod h1:jMB1sMXY+tzblOD4FWmEbocvup2/aLOaQEp7JmGp78k=
golang.org/x/term v0.8.0/go.mod h1:xPskH00ivmX89bAKVGSKKtLOWNx2+17Eiy94tnKShWo=
golang.org/x/term v0.12.0/go.mod h1:owVbMEjm3cBLCHdkQu9b1opXd4ETQWc3BhuQGKgXgvU=
golang.org/x/term v0.17.0/go.mod h1:lLRBjIVuehSbZlaOtGMbcMncT+aqLLLmKrsjNrUguwk=
golang.org/x/term v0.20.0/go.mod h1:8UkIAJTvZgivsXaD6/pH6U9ecQzZ45awqEOzuCvwpFY=
golang.org/x/term v0.27.0/go.mod h1:iMsnZpn0cago0GOrHO2+Y7u7JPn5AylBrcoWkElMTSM=
golang.org/x/text v0.3.0/go.mod h1:NqM8EUOU14njkJ3fqMW+pc6Ldnwhi/IjpwHt7yyuwOQ=
golang.org/x/text v0.3.3/go.mod h1:5Zoc/QRtKVWzQhOtBMvqHzDpF6irO9z98xDceosuGiQ=
golang.org/x/text v0.3.7/go.mod h1:u+2+/6zg+i71rQMx5EYifcz6MCKuco9NR6JIITiCfzQ=
golang.org/x/text v0.7.0/go.mod h1:mrYo+phRRbMaCq/xk9113O4dZlRixOauAjOtrjsXDZ8=
golang.org/x/text v0.9.0/go.mod h1:e1OnstbJyHTd6l/uOt8jFFHp6TRDWZR/bV3emEE/zU8=
golang.org/x/text v0.13.0/go.mod h1:TvPlkZtksWOMsz7fbANvkp4WM8x/WCo/om8BMLbz+aE=
golang.org/x/text v0.14.0/go.mod h1:18ZOQIKpY8NJVqYksKHtTdi31H5itFRjB5/qKTNYzSU=
golang.org/x/text v0.15.0/go.mod h1:18ZOQIKpY8NJVqYksKHtTdi31H5itFRjB5/qKTNYzSU=
golang.org/x/text v0.21.0/go.mod h1:4IBbMaMmOPCJ8SecivzSH54+73PCFmPWxNTLm+vZkEQ=
golang.org/x/tools v0.0.0-20180917221912-90fa682c2a6e/go.mod h1:n7NCudcB/nEzxVGmLbDWY5pfWTLqBcC2KZ6jyYvM4mQ=
golang.org/x/tools v0.0.0-20191119224855-298f0cb1881e/go.mod h1:b+2E5dAYhXwXZwtnZ6UAqBI28+e2cm9otk0dWdXHAEo=
golang.org/x/tools v0.1.12/go.mod h1:hNGJHUnrk76NpqgfD5Aqm5Crs+Hm0VOH/i9J2+nxYbc=
golang.org/x/tools v0.6.0/go.mod h1:Xwgl3UAJ/d3gWutnCtw505GrjyAbvKui8lOU390QaIU=
golang.org/x/tools v0.13.0/go.mod h1:HvlwmtVNQAhOuCjW7xxvovg8wbNq7LwfXh/k7wXUl58=
golang.org/x/tools v0.21.1-0.20240508182429-e35e4ccd0d2d/go.mod h1:aiJjzUbINMkxbQROHiO6hDPo2LHcIPhhQsa9DLh0yGk=
golang.org/x/xerrors v0.0.0-20190717185122-a985d3407aa7/go.mod h1:I/5z698sn9Ka8TeJc9MKroUUfqBBauWjQqLJ2OPfmY0=
```
