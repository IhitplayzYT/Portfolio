# Goplet — Project context archive

> Generated 2026-12-18 from `Projects/Goplet`. Complete included text files are embedded below.

## Project metadata

- Name: `Goplet`
- Greek sin: nu
- Era: III — The Sins of Chaos and Judgment
- Sin: Nu
- Subtitle: A Go terminal autocomplete tool that suggests dictionary words from a rune-based Trie.
- Description: Goplet loads words from one or more files or recursively from directories, inserts them into a Trie, and opens a Bubble Tea interface for prefix suggestions. The UI shows up to ten matches and supports arrow navigation, Tab completion, and Enter selection.
- GitHub repository: https://github.com/IhitplayzYT/Goplet
- Technology stack: Go, Bubble Tea, Bubbles, Trie, Autocomplete
- Source directory: `Projects/Goplet/`
- Included readable files: 10 (54,839 bytes)
- Excluded paths/assets: 2 (10,088,431 bytes)

## Directory and file inventory

```text
Goplet/
  .gitignore
  dict/
  dict/en.dict
  go.mod
  go.sum
  Goplet [excluded; 5,046,129 bytes]
  helper.go
  LICENSE
  loop.go
  main [excluded; 5,042,302 bytes]
  main.go
  README.md
  Trie.go
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 6,247,286 bytes across files.

## Dependency and build files

- `go.mod`

## README documentation and usage

### `README.md`

# Goplet

A terminal-based autocomplete tool built with Go, featuring a Trie data structure for efficient word suggestion and frequency-based ranking.

## Why Goplet?

Goplet provides a fast, interactive terminal interface for searching and autocompleting words from custom dictionaries. It's particularly useful for:

- Quick word lookup and autocomplete from large word lists
- Building custom vocabulary-based search tools
- Learning and experimenting with Trie data structures
- Terminal-based productivity workflows

## Features

- **Trie-based Autocomplete**: Efficient prefix search with O(L) complexity where L is word length
- **Frequency Tracking**: Words are ranked by usage frequency for smarter suggestions
- **Custom Dictionaries**: Load words from files or directories
- **Interactive TUI**: Beautiful terminal interface built with Bubbletea
- **Keyboard Navigation**: Intuitive controls for navigating suggestions
- **Batch Operations**: Support for inserting multiple words at once
- **Persistence**: Save and load Trie structures to/from disk

## Dependencies

- Go 1.21 or higher
- [github.com/charmbracelet/bubbletea](https://github.com/charmbracelet/bubbletea) v1.3.10 - TUI framework
- [github.com/charmbracelet/bubbles](https://github.com/charmbracelet/bubbles) v1.0.0 - TUI components

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/IhitplayzYT/Goplet.git
cd Goplet

# Build the project
go build

# Run the binary
./main
```

### Using Go Install

```bash
go install github.com/IhitplayzYT/Goplet@latest
```

## Usage

### Basic Usage

Run Goplet with a dictionary file:

```bash
./main dict/en.dict
```

Or with multiple dictionaries:

```bash
./main dict/en.dict /path/to/other.dict
```

### Command Line Options

- `--idir=<path>` or `<path>`: Specify dictionary file or directory path
- `-d` or `--debug`: Enable debug mode to print internal state
- `~` expansion: Paths starting with `~` will be expanded to home directory

### Examples

**Using the included English dictionary:**
```bash
./main dict/en.dict
```

**Using a custom dictionary file:**
```bash
./main --idir=/path/to/custom.dict
```

**Loading multiple dictionaries:**
```bash
./main dict/en.dict ~/mywords.dict /usr/share/dict/words
```

**Debug mode:**
```bash
./main -d dict/en.dict
```

**Loading all dictionary files from a directory:**
```bash
./main --idir=/path/to/dict/folder
```

## Interactive Controls

Once running, use the following keyboard controls:

- **Type**: Enter your search prefix
- **↑ / ↓**: Navigate through suggestions
- **TAB**: Autocomplete with the selected suggestion
- **ENTER**: Submit the current word (increments frequency)
- **CTRL+C**: Quit the application

## Dictionary Format

Dictionary files should contain one word per line:

```
apple
banana
cherry
date
elderberry
```

Words are automatically converted to lowercase when loaded.

## Project Structure

```
Goplet/
├── main.go          # Entry point and CLI argument parsing
├── Trie.go          # Trie data structure implementation
├── helper.go        # Helper functions and CLI utilities
├── loop.go          # TUI model and event handling
├── dict/
│   └── en.dict      # English dictionary file
├── go.mod           # Go module dependencies
├── go.sum           # Dependency checksums
└── README.md        # This file
```

## Trie API

The project includes a comprehensive Trie implementation with the following methods:

### Core Operations
- `NewTrie()` - Create a new Trie
- `insert(word)` - Insert a single word
- `insert_all(words)` - Insert multiple words
- `search(word)` - Check if a word exists
- `delete(word)` - Delete a word

### Autocomplete
- `Autocomplete(prefix)` - Get all words with given prefix
- `Autocomplete_top_N(prefix, k)` - Get top K words by frequency
- `starts_with(prefix)` - Check if any words start with prefix
- `LongestPrefix(s)` - Find the longest word that is a prefix of s

### Frequency Tracking
- `incr_freq(word)` - Increment word frequency
- `set_freq(word, freq)` - Set word frequency

### Utilities
- `CountWords()` - Count total words in Trie
- `CountPrefix(prefix)` - Count words with given prefix
- `Save(path)` - Save Trie to disk
- `LoadTrie(path)` - Load Trie from disk

## Development

### Running Tests

```bash
go test ./...
```

### Building

```bash
go build -o goplet
```

### Cross-compilation

```bash
# Linux
GOOS=linux GOARCH=amd64 go build -o goplet-linux

# macOS
GOOS=darwin GOARCH=amd64 go build -o goplet-macos

# Windows
GOOS=windows GOARCH=amd64 go build -o goplet.exe
```

## License

This project is licensed under the terms specified in the LICENSE file.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `go.sum` — generated data or dependency lockfile; 4,831 bytes
- `Goplet` — binary or non-UTF-8 asset; 5,046,129 bytes
- `main` — binary or non-UTF-8 asset; 5,042,302 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `helper.go`
- 12: `type CLI struct {`
- 17: `func (cli *CLI) Parse_args() {`
- 32: `func Map[T any, U any](slice []T, f func(T) U) []U {`
- 41: `func Filter[T any](slice []T, predicate func(T) bool) []T {`
- 51: `func If[T any](cond bool, if_b T, else_b T) T {`
- 59: `func f_vocab(path string) []string {`
- 68: `func d_vocab(path string) []string {`
- 79: `func normalizePath(p string) (string, error) {`
- 95: `func build_vocab(cli CLI) []string {`

### `loop.go`
- 11: `type model struct {`
- 18: `func NewModel(trie *Trie) model {`
- 28: `func (m model) Init() tea.Cmd {`
- 32: `func (m model) Update(msg tea.Msg) (tea.Model, tea.Cmd) {`
- 105: `func (m model) View() string {`

### `main.go`
- 9: `func main() {`

### `Trie.go`
- 9: `type Trie struct {`
- 15: `func NewTrie() *Trie {`
- 21: `func (t *Trie) insert_all(words []string) {`
- 35: `func (t *Trie) insert(word string) {`
- 47: `func (t *Trie) search(word string) bool {`
- 59: `func (t *Trie) starts_with(prefix string) bool {`
- 63: `func (t *Trie) find_node(prefix string) *Trie {`
- 75: `func (t *Trie) delete(word string) bool {`
- 79: `func delete_helper(node *Trie, word []rune, idx int) bool {`
- 103: `func (t *Trie) get_prefix_words(prefix string) []string {`
- 116: `func (t *Trie) collect(cur string, result *[]string) {`
- 126: `func (t *Trie) Autocomplete(prefix string) []string {`
- 130: `func (t *Trie) incr_freq(word string) {`
- 144: `func (t *Trie) set_freq(word string, freq int) {`
- 158: `type Suggestion struct {`
- 163: `func (t *Trie) Autocomplete_top_N(prefix string, k int) []string {`
- 190: `func (t *Trie) collectSuggestions(`
- 212: `func (t *Trie) CountWords() int {`
- 226: `func (t *Trie) CountPrefix(prefix string) int {`
- 236: `func (t *Trie) LongestPrefix(s string) string {`
- 259: `func (t *Trie) InsertBatch(words []string) {`
- 265: `func (t *Trie) Save(path string) error {`
- 277: `func LoadTrie(path string) (*Trie, error) {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `dict/en.dict`

- 51 bytes; 7 lines; SHA-256 `9a8426f0a184d4388ca0ea0f8d54e878299ee58d5751cb04600a384f95961216`.

```dict
apple
apply
ape
app
apostrophe
approach
application
```

### `go.mod`

- 1,345 bytes; 33 lines; SHA-256 `bf45e85a38eef808471fd7270be424e9bf5d9f91ecc328c61ba3ef5caabd1729`.

```mod
module github.com/IhitplayzYT/Goplet

go 1.24.2

require (
	github.com/charmbracelet/bubbles v1.0.0
	github.com/charmbracelet/bubbletea v1.3.10
)

require (
	github.com/atotto/clipboard v0.1.4 // indirect
	github.com/aymanbagabas/go-osc52/v2 v2.0.1 // indirect
	github.com/charmbracelet/colorprofile v0.4.1 // indirect
	github.com/charmbracelet/lipgloss v1.1.0 // indirect
	github.com/charmbracelet/x/ansi v0.11.6 // indirect
	github.com/charmbracelet/x/cellbuf v0.0.15 // indirect
	github.com/charmbracelet/x/term v0.2.2 // indirect
	github.com/clipperhouse/displaywidth v0.9.0 // indirect
	github.com/clipperhouse/stringish v0.1.1 // indirect
	github.com/clipperhouse/uax29/v2 v2.5.0 // indirect
	github.com/erikgeiser/coninput v0.0.0-20211004153227-1c3628e74d0f // indirect
	github.com/lucasb-eyer/go-colorful v1.3.0 // indirect
	github.com/mattn/go-isatty v0.0.20 // indirect
	github.com/mattn/go-localereader v0.0.1 // indirect
	github.com/mattn/go-runewidth v0.0.19 // indirect
	github.com/muesli/ansi v0.0.0-20230316100256-276c6243b2f6 // indirect
	github.com/muesli/cancelreader v0.2.2 // indirect
	github.com/muesli/termenv v0.16.0 // indirect
	github.com/rivo/uniseg v0.4.7 // indirect
	github.com/xo/terminfo v0.0.0-20220910002029-abceb7e1c41e // indirect
	golang.org/x/sys v0.38.0 // indirect
	golang.org/x/text v0.3.8 // indirect
)
```

### `helper.go`

- 2,194 bytes; 114 lines; SHA-256 `58ba20c60aea588b1bfd2d4908b00a93e4ff206d1322793e9b2a34c12690f29c`.

```go
package main

import (
	"errors"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
	"strings"
)

type CLI struct {
	dbg   bool
	idict []string
}

func (cli *CLI) Parse_args() {
	args := os.Args[1:]
	for _, v := range args {
		v = strings.ToLower(v)
		if strings.HasPrefix(v, "--idir=") {
			cli.idict = append(cli.idict, v[7:])
		} else if v == "-d" || v == "--debug" {
			cli.dbg = true
		} else {
			cli.idict = append(cli.idict, v)
		}
	}
}

// Map transforms a slice from type T to type U
func Map[T any, U any](slice []T, f func(T) U) []U {
	result := make([]U, len(slice))
	for i, v := range slice {
		result[i] = f(v)
	}
	return result
}

// Filter extracts elements matching a predicate
func Filter[T any](slice []T, predicate func(T) bool) []T {
	var result []T
	for _, v := range slice {
		if predicate(v) {
			result = append(result, v)
		}
	}
	return result
}

func If[T any](cond bool, if_b T, else_b T) T {
	if cond {
		return if_b
	} else {
		return else_b
	}
}

func f_vocab(path string) []string {
	fmt.Println("Reading:", path)
	if cont, err := os.ReadFile(path); err == nil {
		return strings.Split(strings.ToLower(string(cont)), "\n")
	} else {
		return []string{}
	}
}

func d_vocab(path string) []string {
	ret := make([]string, 0)
	if members, err := os.ReadDir(path); err == nil {
		for _, v := range members {
			fullpath := filepath.Join(path, v.Name())
			ret = append(ret, If(v.IsDir(), d_vocab(fullpath), f_vocab(fullpath))...)
		}
	}
	return ret
}

func normalizePath(p string) (string, error) {
	if strings.HasPrefix(p, "~") {
		home, err := os.UserHomeDir()
		if err != nil {
			return "", err
		}

		p = filepath.Join(
			home,
			strings.TrimPrefix(p, "~"),
		)
	}

	return filepath.Abs(p)
}

func build_vocab(cli CLI) []string {
	ret := make([]string, 0)
	for _, v := range cli.idict {

		path, err := normalizePath(v)
		if err != nil {
			fmt.Printf("bad path %q: %v\n", v, err)
			continue
		}
		if info, err := os.Stat(path); err == nil {
			ret = append(ret, If(info.IsDir(), d_vocab(path), f_vocab(path))...)
		} else if errors.Is(err, fs.ErrNotExist) {
			fmt.Println("Path does not exist")
		} else {
			fmt.Printf("Other Error: %v\n", err)
		}

	}
	return ret
}
```

### `LICENSE`

- 35,024 bytes; 674 lines; SHA-256 `dce94b19e982986b7ac0cda2ab58cdea2aee5a9a29f97be8c83e65367e1eabc9`.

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

Goplet :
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

    Goplet Copyright (C) 2026 Ihit R Acharya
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

### `loop.go`

- 1,784 bytes; 128 lines; SHA-256 `3810fad775cd40c885f74417aee59453b3f3637627b1e67cfebcb62f80adb514`.

```go
package main

import (
	"fmt"
	"strings"

	"github.com/charmbracelet/bubbles/textinput"
	tea "github.com/charmbracelet/bubbletea"
)

type model struct {
	input       textinput.Model
	trie        *Trie
	suggestions []string
	selected    int
}

func NewModel(trie *Trie) model {
	ti := textinput.New()
	ti.Placeholder = "Type..."
	ti.Focus()
	return model{
		input: ti,
		trie:  trie,
	}
}

func (m model) Init() tea.Cmd {
	return textinput.Blink
}

func (m model) Update(msg tea.Msg) (tea.Model, tea.Cmd) {

	switch msg := msg.(type) {

	case tea.KeyMsg:

		switch msg.String() {

		case "ctrl+c":
			return m, tea.Quit

		case "up":
			if m.selected > 0 {
				m.selected--
			}
			return m, nil

		case "down":
			if m.selected < len(m.suggestions)-1 {
				m.selected++
			}
			return m, nil

		case "tab":
			if len(m.suggestions) > 0 {
				m.input.SetValue(
					m.suggestions[m.selected],
				)
			}
			return m, nil

		case "enter":

			word := m.input.Value()

			fmt.Println("\nSelected:", word)

			m.trie.incr_freq(word)

			m.input.SetValue("")
			m.suggestions = nil
			m.selected = 0

			return m, nil
		}
	}

	var cmd tea.Cmd

	m.input, cmd = m.input.Update(msg)

	prefix := strings.TrimSpace(
		m.input.Value(),
	)

	if prefix == "" {
		m.suggestions = nil
		m.selected = 0
	} else {
		m.suggestions =
			m.trie.Autocomplete_top_N(
				prefix,
				10,
			)

		if m.selected >= len(m.suggestions) {
			m.selected = 0
		}
	}

	return m, cmd
}

func (m model) View() string {

	s := "Search:\n\n"
	s += m.input.View()
	s += "\n\n"

	for i, word := range m.suggestions {

		cursor := "  "

		if i == m.selected {
			cursor = "> "
		}

		s += cursor + word + "\n"
	}

	s += "\n↑ ↓ navigate"
	s += "\nTAB complete"
	s += "\nENTER submit"
	s += "\nCTRL+C quit"

	return s
}
```

### `main.go`

- 420 bytes; 30 lines; SHA-256 `3fb144544a8ca00e46c26a7bff001ea4590ed787d3673a870507dc2e151642dd`.

```go
package main

import (
	"fmt"

	tea "github.com/charmbracelet/bubbletea"
)

func main() {
	clargs := CLI{dbg: false, idict: make([]string, 0)}
	clargs.Parse_args()
	if clargs.dbg {
		fmt.Println(clargs)
	}
	vocab := build_vocab(clargs)
	if clargs.dbg {
		fmt.Println(vocab)
	}
	trie := NewTrie()
	trie.insert_all(vocab)

	p := tea.NewProgram(
		NewModel(trie),
	)

	if _, err := p.Run(); err != nil {
		panic(err)
	}

}
```

### `README.md`

- 4,810 bytes; 200 lines; SHA-256 `05f1301ad59dfac7709f10494a470721c940cbb16e09b59803f24f5238f8e010`.

````md
# Goplet

A terminal-based autocomplete tool built with Go, featuring a Trie data structure for efficient word suggestion and frequency-based ranking.

## Why Goplet?

Goplet provides a fast, interactive terminal interface for searching and autocompleting words from custom dictionaries. It's particularly useful for:

- Quick word lookup and autocomplete from large word lists
- Building custom vocabulary-based search tools
- Learning and experimenting with Trie data structures
- Terminal-based productivity workflows

## Features

- **Trie-based Autocomplete**: Efficient prefix search with O(L) complexity where L is word length
- **Frequency Tracking**: Words are ranked by usage frequency for smarter suggestions
- **Custom Dictionaries**: Load words from files or directories
- **Interactive TUI**: Beautiful terminal interface built with Bubbletea
- **Keyboard Navigation**: Intuitive controls for navigating suggestions
- **Batch Operations**: Support for inserting multiple words at once
- **Persistence**: Save and load Trie structures to/from disk

## Dependencies

- Go 1.21 or higher
- [github.com/charmbracelet/bubbletea](https://github.com/charmbracelet/bubbletea) v1.3.10 - TUI framework
- [github.com/charmbracelet/bubbles](https://github.com/charmbracelet/bubbles) v1.0.0 - TUI components

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/IhitplayzYT/Goplet.git
cd Goplet

# Build the project
go build

# Run the binary
./main
```

### Using Go Install

```bash
go install github.com/IhitplayzYT/Goplet@latest
```

## Usage

### Basic Usage

Run Goplet with a dictionary file:

```bash
./main dict/en.dict
```

Or with multiple dictionaries:

```bash
./main dict/en.dict /path/to/other.dict
```

### Command Line Options

- `--idir=<path>` or `<path>`: Specify dictionary file or directory path
- `-d` or `--debug`: Enable debug mode to print internal state
- `~` expansion: Paths starting with `~` will be expanded to home directory

### Examples

**Using the included English dictionary:**
```bash
./main dict/en.dict
```

**Using a custom dictionary file:**
```bash
./main --idir=/path/to/custom.dict
```

**Loading multiple dictionaries:**
```bash
./main dict/en.dict ~/mywords.dict /usr/share/dict/words
```

**Debug mode:**
```bash
./main -d dict/en.dict
```

**Loading all dictionary files from a directory:**
```bash
./main --idir=/path/to/dict/folder
```

## Interactive Controls

Once running, use the following keyboard controls:

- **Type**: Enter your search prefix
- **↑ / ↓**: Navigate through suggestions
- **TAB**: Autocomplete with the selected suggestion
- **ENTER**: Submit the current word (increments frequency)
- **CTRL+C**: Quit the application

## Dictionary Format

Dictionary files should contain one word per line:

```
apple
banana
cherry
date
elderberry
```

Words are automatically converted to lowercase when loaded.

## Project Structure

```
Goplet/
├── main.go          # Entry point and CLI argument parsing
├── Trie.go          # Trie data structure implementation
├── helper.go        # Helper functions and CLI utilities
├── loop.go          # TUI model and event handling
├── dict/
│   └── en.dict      # English dictionary file
├── go.mod           # Go module dependencies
├── go.sum           # Dependency checksums
└── README.md        # This file
```

## Trie API

The project includes a comprehensive Trie implementation with the following methods:

### Core Operations
- `NewTrie()` - Create a new Trie
- `insert(word)` - Insert a single word
- `insert_all(words)` - Insert multiple words
- `search(word)` - Check if a word exists
- `delete(word)` - Delete a word

### Autocomplete
- `Autocomplete(prefix)` - Get all words with given prefix
- `Autocomplete_top_N(prefix, k)` - Get top K words by frequency
- `starts_with(prefix)` - Check if any words start with prefix
- `LongestPrefix(s)` - Find the longest word that is a prefix of s

### Frequency Tracking
- `incr_freq(word)` - Increment word frequency
- `set_freq(word, freq)` - Set word frequency

### Utilities
- `CountWords()` - Count total words in Trie
- `CountPrefix(prefix)` - Count words with given prefix
- `Save(path)` - Save Trie to disk
- `LoadTrie(path)` - Load Trie from disk

## Development

### Running Tests

```bash
go test ./...
```

### Building

```bash
go build -o goplet
```

### Cross-compilation

```bash
# Linux
GOOS=linux GOARCH=amd64 go build -o goplet-linux

# macOS
GOOS=darwin GOARCH=amd64 go build -o goplet-macos

# Windows
GOOS=windows GOARCH=amd64 go build -o goplet.exe
```

## License

This project is licensed under the terms specified in the LICENSE file.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
````

### `Trie.go`

- 4,380 bytes; 293 lines; SHA-256 `81865d6b712b9ab5b95b2565c5ce096ebc7bb75deae2b6c7a7819832c7959d37`.

```go
package main

import (
	"encoding/gob"
	"os"
	"sort"
)

type Trie struct {
	child  map[rune]*Trie
	isword bool
	freq   int
}

func NewTrie() *Trie {
	return &Trie{
		child: make(map[rune]*Trie),
	}
}

func (t *Trie) insert_all(words []string) {
	for _, word := range words {
		cur := t
		for _, ch := range word {
			if cur.child[ch] == nil {
				cur.child[ch] = NewTrie()
			}
			cur = cur.child[ch]
		}

		cur.isword = true
	}
}

func (t *Trie) insert(word string) {
	cur := t
	for _, ch := range word {
		if cur.child[ch] == nil {
			cur.child[ch] = NewTrie()
		}
		cur = cur.child[ch]
	}

	cur.isword = true
}

func (t *Trie) search(word string) bool {
	cur := t
	for _, ch := range word {
		next := cur.child[ch]
		if next == nil {
			return false
		}
		cur = next
	}
	return cur.isword
}

func (t *Trie) starts_with(prefix string) bool {
	return t.find_node(prefix) != nil
}

func (t *Trie) find_node(prefix string) *Trie {
	cur := t
	for _, ch := range prefix {
		next := cur.child[ch]
		if next == nil {
			return nil
		}
		cur = next
	}
	return cur
}

func (t *Trie) delete(word string) bool {
	return delete_helper(t, []rune(word), 0)
}

func delete_helper(node *Trie, word []rune, idx int) bool {
	if node == nil {
		return false
	}
	if idx == len(word) {
		if !node.isword {
			return false
		}
		node.isword = false
		node.freq = 0
		return len(node.child) == 0
	}
	ch := word[idx]
	next := node.child[ch]
	if next == nil {
		return false
	}
	shouldDelete := delete_helper(next, word, idx+1)
	if shouldDelete {
		delete(node.child, ch)
	}
	return !node.isword && len(node.child) == 0
}

func (t *Trie) get_prefix_words(prefix string) []string {
	var result []string
	node := t.find_node(prefix)

	if node == nil {
		return result
	}

	node.collect(prefix, &result)

	return result
}

func (t *Trie) collect(cur string, result *[]string) {
	if t.isword {
		*result = append(*result, cur)
	}

	for ch, next := range t.child {
		next.collect(cur+string(ch), result)
	}
}

func (t *Trie) Autocomplete(prefix string) []string {
	return t.get_prefix_words(prefix)
}

func (t *Trie) incr_freq(word string) {
	cur := t
	for _, ch := range word {
		next := cur.child[ch]
		if next == nil {
			return
		}
		cur = next
	}
	if cur.isword {
		cur.freq++
	}
}

func (t *Trie) set_freq(word string, freq int) {
	cur := t
	for _, ch := range word {
		next := cur.child[ch]
		if next == nil {
			return
		}
		cur = next
	}
	if cur.isword {
		cur.freq = freq
	}
}

type Suggestion struct {
	Word string
	Freq int
}

func (t *Trie) Autocomplete_top_N(prefix string, k int) []string {
	node := t.find_node(prefix)
	if node == nil {
		return nil
	}
	var suggestions []Suggestion
	node.collectSuggestions(
		prefix,
		&suggestions,
	)
	sort.Slice(
		suggestions,
		func(i, j int) bool {
			return suggestions[i].Freq >
				suggestions[j].Freq
		},
	)
	if k > len(suggestions) {
		k = len(suggestions)
	}
	result := make([]string, k)
	for i := 0; i < k; i++ {
		result[i] = suggestions[i].Word
	}
	return result
}

func (t *Trie) collectSuggestions(
	cur string,
	out *[]Suggestion,
) {
	if t.isword {
		*out = append(
			*out,
			Suggestion{
				Word: cur,
				Freq: t.freq,
			},
		)
	}

	for ch, next := range t.child {
		next.collectSuggestions(
			cur+string(ch),
			out,
		)
	}
}

func (t *Trie) CountWords() int {
	count := 0

	if t.isword {
		count++
	}

	for _, child := range t.child {
		count += child.CountWords()
	}

	return count
}

func (t *Trie) CountPrefix(prefix string) int {
	node := t.find_node(prefix)

	if node == nil {
		return 0
	}

	return node.CountWords()
}

func (t *Trie) LongestPrefix(s string) string {
	cur := t

	lastMatch := 0
	runes := []rune(s)

	for i, ch := range runes {
		next := cur.child[ch]

		if next == nil {
			break
		}

		cur = next

		if cur.isword {
			lastMatch = i + 1
		}
	}

	return string(runes[:lastMatch])
}

func (t *Trie) InsertBatch(words []string) {
	for _, word := range words {
		t.insert(word)
	}
}

func (t *Trie) Save(path string) error {
	f, err := os.Create(path)
	if err != nil {
		return err
	}
	defer f.Close()

	enc := gob.NewEncoder(f)

	return enc.Encode(t)
}

func LoadTrie(path string) (*Trie, error) {
	f, err := os.Open(path)
	if err != nil {
		return nil, err
	}
	defer f.Close()

	var trie Trie

	dec := gob.NewDecoder(f)

	if err := dec.Decode(&trie); err != nil {
		return nil, err
	}

	return &trie, nil
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `go.sum`

- 4,831 bytes; 52 lines; SHA-256 `d448556f3149f5b4b786ddfa42cb8a478efc1220d0face1efeb653878be7c578`.

```text
github.com/atotto/clipboard v0.1.4 h1:EH0zSVneZPSuFR11BlR9YppQTVDbh5+16AmcJi4g1z4=
github.com/atotto/clipboard v0.1.4/go.mod h1:ZY9tmq7sm5xIbd9bOK4onWV4S6X0u6GY7Vn0Yu86PYI=
github.com/aymanbagabas/go-osc52/v2 v2.0.1 h1:HwpRHbFMcZLEVr42D4p7XBqjyuxQH5SMiErDT4WkJ2k=
github.com/aymanbagabas/go-osc52/v2 v2.0.1/go.mod h1:uYgXzlJ7ZpABp8OJ+exZzJJhRNQ2ASbcXHWsFqH8hp8=
github.com/charmbracelet/bubbles v1.0.0 h1:12J8/ak/uCZEMQ6KU7pcfwceyjLlWsDLAxB5fXonfvc=
github.com/charmbracelet/bubbles v1.0.0/go.mod h1:9d/Zd5GdnauMI5ivUIVisuEm3ave1XwXtD1ckyV6r3E=
github.com/charmbracelet/bubbletea v1.3.10 h1:otUDHWMMzQSB0Pkc87rm691KZ3SWa4KUlvF9nRvCICw=
github.com/charmbracelet/bubbletea v1.3.10/go.mod h1:ORQfo0fk8U+po9VaNvnV95UPWA1BitP1E0N6xJPlHr4=
github.com/charmbracelet/colorprofile v0.4.1 h1:a1lO03qTrSIRaK8c3JRxJDZOvhvIeSco3ej+ngLk1kk=
github.com/charmbracelet/colorprofile v0.4.1/go.mod h1:U1d9Dljmdf9DLegaJ0nGZNJvoXAhayhmidOdcBwAvKk=
github.com/charmbracelet/lipgloss v1.1.0 h1:vYXsiLHVkK7fp74RkV7b2kq9+zDLoEU4MZoFqR/noCY=
github.com/charmbracelet/lipgloss v1.1.0/go.mod h1:/6Q8FR2o+kj8rz4Dq0zQc3vYf7X+B0binUUBwA0aL30=
github.com/charmbracelet/x/ansi v0.11.6 h1:GhV21SiDz/45W9AnV2R61xZMRri5NlLnl6CVF7ihZW8=
github.com/charmbracelet/x/ansi v0.11.6/go.mod h1:2JNYLgQUsyqaiLovhU2Rv/pb8r6ydXKS3NIttu3VGZQ=
github.com/charmbracelet/x/cellbuf v0.0.15 h1:ur3pZy0o6z/R7EylET877CBxaiE1Sp1GMxoFPAIztPI=
github.com/charmbracelet/x/cellbuf v0.0.15/go.mod h1:J1YVbR7MUuEGIFPCaaZ96KDl5NoS0DAWkskup+mOY+Q=
github.com/charmbracelet/x/term v0.2.2 h1:xVRT/S2ZcKdhhOuSP4t5cLi5o+JxklsoEObBSgfgZRk=
github.com/charmbracelet/x/term v0.2.2/go.mod h1:kF8CY5RddLWrsgVwpw4kAa6TESp6EB5y3uxGLeCqzAI=
github.com/clipperhouse/displaywidth v0.9.0 h1:Qb4KOhYwRiN3viMv1v/3cTBlz3AcAZX3+y9OLhMtAtA=
github.com/clipperhouse/displaywidth v0.9.0/go.mod h1:aCAAqTlh4GIVkhQnJpbL0T/WfcrJXHcj8C0yjYcjOZA=
github.com/clipperhouse/stringish v0.1.1 h1:+NSqMOr3GR6k1FdRhhnXrLfztGzuG+VuFDfatpWHKCs=
github.com/clipperhouse/stringish v0.1.1/go.mod h1:v/WhFtE1q0ovMta2+m+UbpZ+2/HEXNWYXQgCt4hdOzA=
github.com/clipperhouse/uax29/v2 v2.5.0 h1:x7T0T4eTHDONxFJsL94uKNKPHrclyFI0lm7+w94cO8U=
github.com/clipperhouse/uax29/v2 v2.5.0/go.mod h1:Wn1g7MK6OoeDT0vL+Q0SQLDz/KpfsVRgg6W7ihQeh4g=
github.com/erikgeiser/coninput v0.0.0-20211004153227-1c3628e74d0f h1:Y/CXytFA4m6baUTXGLOoWe4PQhGxaX0KpnayAqC48p4=
github.com/erikgeiser/coninput v0.0.0-20211004153227-1c3628e74d0f/go.mod h1:vw97MGsxSvLiUE2X8qFplwetxpGLQrlU1Q9AUEIzCaM=
github.com/lucasb-eyer/go-colorful v1.3.0 h1:2/yBRLdWBZKrf7gB40FoiKfAWYQ0lqNcbuQwVHXptag=
github.com/lucasb-eyer/go-colorful v1.3.0/go.mod h1:R4dSotOR9KMtayYi1e77YzuveK+i7ruzyGqttikkLy0=
github.com/mattn/go-isatty v0.0.20 h1:xfD0iDuEKnDkl03q4limB+vH+GxLEtL/jb4xVJSWWEY=
github.com/mattn/go-isatty v0.0.20/go.mod h1:W+V8PltTTMOvKvAeJH7IuucS94S2C6jfK/D7dTCTo3Y=
github.com/mattn/go-localereader v0.0.1 h1:ygSAOl7ZXTx4RdPYinUpg6W99U8jWvWi9Ye2JC/oIi4=
github.com/mattn/go-localereader v0.0.1/go.mod h1:8fBrzywKY7BI3czFoHkuzRoWE9C+EiG4R1k4Cjx5p88=
github.com/mattn/go-runewidth v0.0.19 h1:v++JhqYnZuu5jSKrk9RbgF5v4CGUjqRfBm05byFGLdw=
github.com/mattn/go-runewidth v0.0.19/go.mod h1:XBkDxAl56ILZc9knddidhrOlY5R/pDhgLpndooCuJAs=
github.com/muesli/ansi v0.0.0-20230316100256-276c6243b2f6 h1:ZK8zHtRHOkbHy6Mmr5D264iyp3TiX5OmNcI5cIARiQI=
github.com/muesli/ansi v0.0.0-20230316100256-276c6243b2f6/go.mod h1:CJlz5H+gyd6CUWT45Oy4q24RdLyn7Md9Vj2/ldJBSIo=
github.com/muesli/cancelreader v0.2.2 h1:3I4Kt4BQjOR54NavqnDogx/MIoWBFa0StPA8ELUXHmA=
github.com/muesli/cancelreader v0.2.2/go.mod h1:3XuTXfFS2VjM+HTLZY9Ak0l6eUKfijIfMUZ4EgX0QYo=
github.com/muesli/termenv v0.16.0 h1:S5AlUN9dENB57rsbnkPyfdGuWIlkmzJjbFf0Tf5FWUc=
github.com/muesli/termenv v0.16.0/go.mod h1:ZRfOIKPFDYQoDFF4Olj7/QJbW60Ol/kL1pU3VfY/Cnk=
github.com/rivo/uniseg v0.4.7 h1:WUdvkW8uEhrYfLC4ZzdpI2ztxP1I582+49Oc5Mq64VQ=
github.com/rivo/uniseg v0.4.7/go.mod h1:FN3SvrM+Zdj16jyLfmOkMNblXMcoc8DfTHruCPUcx88=
github.com/xo/terminfo v0.0.0-20220910002029-abceb7e1c41e h1:JVG44RsyaB9T2KIHavMF/ppJZNG9ZpyihvCd0w101no=
github.com/xo/terminfo v0.0.0-20220910002029-abceb7e1c41e/go.mod h1:RbqR21r5mrJuqunuUZ/Dhy/avygyECGrLceyNeo4LiM=
golang.org/x/exp v0.0.0-20231006140011-7918f672742d h1:jtJma62tbqLibJ5sFQz8bKtEM8rJBtfilJ2qTU199MI=
golang.org/x/exp v0.0.0-20231006140011-7918f672742d/go.mod h1:ldy0pHrwJyGW56pPQzzkH36rKxoZW1tw7ZJpeKx+hdo=
golang.org/x/sys v0.0.0-20210809222454-d867a43fc93e/go.mod h1:oPkhp1MJrh7nUepCBck5+mAzfO9JrbApNNgaTdGDITg=
golang.org/x/sys v0.6.0/go.mod h1:oPkhp1MJrh7nUepCBck5+mAzfO9JrbApNNgaTdGDITg=
golang.org/x/sys v0.38.0 h1:3yZWxaJjBmCWXqhN1qh02AkOnCQ1poK6oF+a7xWL6Gc=
golang.org/x/sys v0.38.0/go.mod h1:OgkHotnGiDImocRcuBABYBEXf8A9a87e/uXjp9XT3ks=
golang.org/x/text v0.3.8 h1:nAL+RVCQ9uMn3vJZbV+MRnydTJFPf8qqY42YiA6MrqY=
golang.org/x/text v0.3.8/go.mod h1:E6s5w1FMmriuDzIBO73fBruAKo1PCIq6d2Q6DHfQ8WQ=
```
