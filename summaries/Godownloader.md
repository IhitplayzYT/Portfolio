# Godownloader — Project context archive

> Generated 2026-12-18 from `Projects/Godownloader`. Complete included text files are embedded below.

## Project metadata

- Name: `Godownloader`
- Greek sin: sigma
- Era: III — The Sins of Chaos and Judgment
- Sin: Sigma
- Subtitle: A standard-library Go CLI for collecting HTTP(S) resources and base64 data URIs into local folders.
- Description: Godownloader accepts URL and destination-directory pairs, creates the destination directory, and writes each response to a filename derived from Content-Disposition or the URL path. It also decodes base64 data URIs and names those files from a SHA-256 digest.
- GitHub repository: https://github.com/IhitplayzYT/Godownloader
- Technology stack: Go, net/http, Data URIs, SHA-256
- Source directory: `Projects/Godownloader/`
- Included readable files: 3 (6,962 bytes)
- Excluded paths/assets: 2 (16,431,641 bytes)

## Directory and file inventory

```text
Godownloader/
  helper.go
  main [excluded; 8,442,550 bytes]
  main.go
  misc/
  misc/12.pdf [excluded; 7,989,091 bytes]
  README.md
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 17,619,029 bytes across files.

## README documentation and usage

### `README.md`

# Godownloader

A simple and efficient command-line downloader utility written in Go that supports downloading files from URLs and data URIs.

## Why Godownloader?

Godownloader was created to provide a lightweight, no-dependency solution for downloading files from the command line. It handles:

- **HTTP/HTTPS downloads** - Download files from any HTTP or HTTPS URL
- **Data URI support** - Decode and save base64-encoded data URIs (useful for inline images)
- **Automatic filename detection** - Extracts filenames from Content-Disposition headers or URL paths
- **Batch downloads** - Download multiple files in a single command
- **Directory creation** - Automatically creates target directories if they don't exist

## Dependencies

Godownloader has **zero external dependencies**. It uses only the Go standard library:

- `crypto/sha256` - For hashing data URIs
- `encoding/base64` - For decoding base64 data
- `encoding/hex` - For hex encoding
- `net/http` - For HTTP requests
- `net/url` - For URL parsing
- `os` & `io` - For file operations
- `path/filepath` - For path manipulation
- `mime` - For parsing Content-Disposition headers

## Installation

### From Source

```bash
# Clone or download the source
cd Godownloader

# Build the binary
go build -o godownloader

# (Optional) Install to system path
sudo mv godownloader /usr/local/bin/
```

### Using Go Install

```bash
go install github.com/yourusername/Godownloader@latest
```

## How to Use

### Basic Syntax

```bash
./godownloader [URL DESTINATION]...
```

- **URL**: The source URL to download from
- **DESTINATION**: The directory where the file should be saved
- You can specify multiple URL-DESTINATION pairs

### Examples

#### Download a single file to a specific directory

```bash
./godownloader https://example.com/image.png ./downloads
```

#### Download multiple files

```bash
./godownloader \
  https://example.com/file1.pdf ./documents \
  https://example.com/file2.zip ./archives \
  https://example.com/image.jpg ./images
```

#### Download a data URI (base64-encoded image)

```bash
./godownloader "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==" ./images
```

The file will be saved with a SHA-256 hash as the filename (e.g., `a1b2c3d4...png`).

#### Download without specifying destination (uses current directory)

```bash
./godownloader https://example.com/file.txt .
```

## Features

### Automatic Filename Detection

Godownloader intelligently determines the filename:

1. **Content-Disposition header** - If the server provides a filename via the `Content-Disposition` header (including RFC 5987 encoding), it will be used
2. **URL path** - Falls back to extracting the filename from the URL path
3. **Error handling** - Returns an error if no filename can be determined

### Data URI Types

Supported data URI MIME types:

- `image/png` → `.png` extension
- `image/jpeg` → `.jpg` extension
- `image/svg+xml` → `.svg` extension
- Other types → `.bin` extension

### Error Handling

The tool provides clear error messages for:

- Invalid URLs
- HTTP errors (non-200 status codes)
- File system permission issues
- Network failures
- Unparseable filenames

## Building

```bash
# Build for current platform
go build -o godownloader

# Build for Linux
GOOS=linux GOARCH=amd64 go build -o godownloader-linux

# Build for macOS
GOOS=darwin GOARCH=amd64 go build -o godownloader-macos

# Build for Windows
GOOS=windows GOARCH=amd64 go build -o godownloader.exe
```

## Project Structure

```
Godownloader/
├── main.go       # Entry point and argument parsing
├── helper.go     # Download logic and utility functions
└── README.md     # This file
```

## License

This project is provided as-is for educational and practical use.

## Contributing

Feel free to submit issues or pull requests for improvements.

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `main` — binary or non-UTF-8 asset; 8,442,550 bytes
- `misc/12.pdf` — binary or non-UTF-8 asset; 7,989,091 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `helper.go`
- 19: `func get_fname(resp *http.Response, raw string) string {`
- 41: `func downloadDataURL(url string, dwnld_path string) error {`
- 69: `func download(url string, dwnld_path string) error {`
- 106: `func parse_args(args []string) map[string]string {`
- 120: `func usage(argv string) {`

### `main.go`
- 8: `func run() int {`
- 26: `func main() {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `helper.go`

- 2,675 bytes; 122 lines; SHA-256 `2952efda5ccaa6b6e881938e351d31e9229cd64175c2a3d6bedb816ae04ce465`.

```go
package main

import (
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"mime"
	"net/http"
	"net/url"
	"os"
	"path"
	"path/filepath"
	"strings"
)

func get_fname(resp *http.Response, raw string) string {
	if cd := resp.Header.Get("Content-Disposition"); cd != "" {
		_, params, err := mime.ParseMediaType(cd)
		if err == nil {
			if name, ok := params["filename*"]; ok {
				if decoded, err := url.QueryUnescape(strings.TrimPrefix(name, "UTF-8''")); err == nil {
					return decoded
				}
			}
		}
	}
	u, err := url.Parse(raw)
	if err == nil {
		name := path.Base(u.Path)
		if name != "/" && name != "." {
			return name
		}
	}

	return ""
}

func downloadDataURL(url string, dwnld_path string) error {
	parts := strings.SplitN(url, ",", 2)
	if len(parts) != 2 {
		return errors.New("Unsupported data field")
	}
	metadata, img := parts[0], parts[1]
	ext := ".bin"
	if strings.Contains(metadata, "image/png") {
		ext = ".png"
	} else if strings.Contains(metadata, "image/jpeg") {
		ext = ".jpg"
	} else if strings.Contains(metadata, "image/svg+xml") {
		ext = ".svg"
	}
	decode, err := base64.StdEncoding.DecodeString(img)
	if err != nil {
		return err
	}
	if err := os.MkdirAll(dwnld_path, 0755); err != nil {
		return fmt.Errorf("failed to create download directory: %w", err)
	}
	hash := sha256.Sum256([]byte(img))
	hashStr := hex.EncodeToString(hash[:])
	fname := fmt.Sprintf("%s%s", hashStr, ext)
	fpath := filepath.Join(dwnld_path, fname)
	return os.WriteFile(fpath, decode, 0644)
}

func download(url string, dwnld_path string) error {
	if strings.HasPrefix(url, "data:") {
		return downloadDataURL(url, dwnld_path)
	}
	res, err := http.Get(url)
	if err != nil {
		return err
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		return fmt.Errorf("Bad Status Code %d", res.StatusCode)
	}

	fname := get_fname(res, url)
	if fname == "" {
		return errors.New("Unable to parse fname")
	}
	fpath := dwnld_path

	if err = os.MkdirAll(fpath, 0755); err != nil {
		return fmt.Errorf("Failed to create download directory: %w", err)
	}

	fpath = filepath.Join(fpath, fname)
	fmt.Println(fpath)
	out, err := os.Create(fpath)
	if err != nil {
		return fmt.Errorf("failed to create file %s", fpath)
	}
	defer out.Close()
	_, err = io.Copy(out, res.Body)
	if err != nil {
		return fmt.Errorf("failed to write file: %w", err)
	}
	return nil
}

func parse_args(args []string) map[string]string {
	ret := make(map[string]string)
	prev := ""
	for i, val := range args {
		if i&1 != 0 {
			ret[prev] = val
		} else {
			prev = val
			ret[val] = ""
		}
	}
	return ret
}

func usage(argv string) {
	fmt.Println("Usage: ", argv, " [URL DEST]...")
}
```

### `main.go`

- 370 bytes; 28 lines; SHA-256 `ec75a00ea9b04de8ba6426ba8a2ff521dce9fc26d060348de3734d1456c492b1`.

```go
package main

import (
	"fmt"
	"os"
)

func run() int {
	args := os.Args
	l := len(args)
	if l < 3 || l&1 == 0 {
		usage(args[0])
		return 1
	}
	url_path_map := parse_args(args[1:])
	for url, path := range url_path_map {
		err := download(url, path)
		if err != nil {
			fmt.Println("Error Occurred", err)
			return 1
		}
	}
	return 0
}

func main() {
	os.Exit(run())
}
```

### `README.md`

- 3,917 bytes; 152 lines; SHA-256 `b4b184043b505e3a38052b528e47546f0108e150a715cff26907c456c4ff1b3f`.

````md
# Godownloader

A simple and efficient command-line downloader utility written in Go that supports downloading files from URLs and data URIs.

## Why Godownloader?

Godownloader was created to provide a lightweight, no-dependency solution for downloading files from the command line. It handles:

- **HTTP/HTTPS downloads** - Download files from any HTTP or HTTPS URL
- **Data URI support** - Decode and save base64-encoded data URIs (useful for inline images)
- **Automatic filename detection** - Extracts filenames from Content-Disposition headers or URL paths
- **Batch downloads** - Download multiple files in a single command
- **Directory creation** - Automatically creates target directories if they don't exist

## Dependencies

Godownloader has **zero external dependencies**. It uses only the Go standard library:

- `crypto/sha256` - For hashing data URIs
- `encoding/base64` - For decoding base64 data
- `encoding/hex` - For hex encoding
- `net/http` - For HTTP requests
- `net/url` - For URL parsing
- `os` & `io` - For file operations
- `path/filepath` - For path manipulation
- `mime` - For parsing Content-Disposition headers

## Installation

### From Source

```bash
# Clone or download the source
cd Godownloader

# Build the binary
go build -o godownloader

# (Optional) Install to system path
sudo mv godownloader /usr/local/bin/
```

### Using Go Install

```bash
go install github.com/yourusername/Godownloader@latest
```

## How to Use

### Basic Syntax

```bash
./godownloader [URL DESTINATION]...
```

- **URL**: The source URL to download from
- **DESTINATION**: The directory where the file should be saved
- You can specify multiple URL-DESTINATION pairs

### Examples

#### Download a single file to a specific directory

```bash
./godownloader https://example.com/image.png ./downloads
```

#### Download multiple files

```bash
./godownloader \
  https://example.com/file1.pdf ./documents \
  https://example.com/file2.zip ./archives \
  https://example.com/image.jpg ./images
```

#### Download a data URI (base64-encoded image)

```bash
./godownloader "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==" ./images
```

The file will be saved with a SHA-256 hash as the filename (e.g., `a1b2c3d4...png`).

#### Download without specifying destination (uses current directory)

```bash
./godownloader https://example.com/file.txt .
```

## Features

### Automatic Filename Detection

Godownloader intelligently determines the filename:

1. **Content-Disposition header** - If the server provides a filename via the `Content-Disposition` header (including RFC 5987 encoding), it will be used
2. **URL path** - Falls back to extracting the filename from the URL path
3. **Error handling** - Returns an error if no filename can be determined

### Data URI Types

Supported data URI MIME types:

- `image/png` → `.png` extension
- `image/jpeg` → `.jpg` extension
- `image/svg+xml` → `.svg` extension
- Other types → `.bin` extension

### Error Handling

The tool provides clear error messages for:

- Invalid URLs
- HTTP errors (non-200 status codes)
- File system permission issues
- Network failures
- Unparseable filenames

## Building

```bash
# Build for current platform
go build -o godownloader

# Build for Linux
GOOS=linux GOARCH=amd64 go build -o godownloader-linux

# Build for macOS
GOOS=darwin GOARCH=amd64 go build -o godownloader-macos

# Build for Windows
GOOS=windows GOARCH=amd64 go build -o godownloader.exe
```

## Project Structure

```
Godownloader/
├── main.go       # Entry point and argument parsing
├── helper.go     # Download logic and utility functions
└── README.md     # This file
```

## License

This project is provided as-is for educational and practical use.

## Contributing

Feel free to submit issues or pull requests for improvements.
````
