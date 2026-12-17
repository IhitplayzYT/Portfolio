# OS_from_scratch — Project context archive

> Generated 2026-12-18 from `Projects/OS_from_scratch`. Complete included text files are embedded below.

## Project metadata

- Name: `OS_from_scratch`
- Greek sin: upsilon
- Era: IV — The Sins of the Finality
- Sin: Upsilon
- Subtitle: OS_from_scratch project
- Description: OS_from_scratch collects several low-level experiments: a Linux C API and inode filesystem over virtual disk images, a command-line target, custom utility routines, and a real-mode DOS graphics program. The filesystem models 512-byte blocks, a superblock, bitmap allocation, 8.3 names, eight direct inode pointers, and a single indirect block. The GUI subtree’s own README identifies it as VGrender, a separate DOS graphics demo.
- GitHub repository: https://github.com/IhitplayzYT/OS_from_scratch
- Technology stack: C, 16-bit x86 Assembly, Linux, Virtual Disks, Inode Filesystem, DOS/VGA
- Source directory: `Projects/OS_from_scratch/`
- Included readable files: 41 (195,406 bytes)
- Excluded paths/assets: 25 (75,438,467 bytes)

## Directory and file inventory

```text
OS_from_scratch/
  OS_DEV/
  OS_DEV/api/
  OS_DEV/api/api.c
  OS_DEV/api/api.h
  OS_DEV/api/api.o [excluded; 11,992 bytes]
  OS_DEV/api/api.so [excluded; 155,072 bytes]
  OS_DEV/api/disk.c
  OS_DEV/api/disk.h
  OS_DEV/api/disk.o [excluded; 12,432 bytes]
  OS_DEV/api/e.hcd
  OS_DEV/api/ex.txt
  OS_DEV/api/ex.txtmake
  OS_DEV/api/fs.c
  OS_DEV/api/fs.h
  OS_DEV/api/fs.o [excluded; 97,504 bytes]
  OS_DEV/api/fs4disk.h
  OS_DEV/api/Makefile
  OS_DEV/api/os.h
  OS_DEV/api/stdoslib.c
  OS_DEV/api/stdoslib.h
  OS_DEV/api/stdoslib.o [excluded; 60,760 bytes]
  OS_DEV/api/temp [excluded; 30,272 bytes]
  OS_DEV/api/temp.c
  OS_DEV/api/util.c
  OS_DEV/api/util.o [excluded; 19,112 bytes]
  OS_DEV/cmnd/
  OS_DEV/cmnd/cmnd [excluded; 15,952 bytes]
  OS_DEV/cmnd/cmnd.c
  OS_DEV/cmnd/cmnd.h
  OS_DEV/cmnd/cmnd.o [excluded; 1,424 bytes]
  OS_DEV/cmnd/Makefile
  OS_DEV/Drive/
  OS_DEV/Drive/Disk.1 [excluded; 33,553,920 bytes]
  OS_DEV/Drive/Disk.2 [excluded; 33,553,920 bytes]
  OS_DEV/Gui/
  OS_DEV/Gui/.env [excluded; 0 bytes]
  OS_DEV/Gui/bmp.c
  OS_DEV/Gui/Cargo.toml
  OS_DEV/Gui/demo.mp4 [excluded; 6,559,765 bytes]
  OS_DEV/Gui/docker-compose.yml
  OS_DEV/Gui/dots.bmp [excluded; 6,074 bytes]
  OS_DEV/Gui/gui.com [excluded; 62,853 bytes]
  OS_DEV/Gui/gui.ld
  OS_DEV/Gui/GUI_IMAGES/
  OS_DEV/Gui/GUI_IMAGES/Screenshot_20250930_154539.png [excluded; 27,885 bytes]
  OS_DEV/Gui/GUI_IMAGES/Screenshot_20250930_154559.png [excluded; 5,737 bytes]
  OS_DEV/Gui/GUI_IMAGES/Screenshot_20250930_154621.png [excluded; 3,467 bytes]
  OS_DEV/Gui/GUI_IMAGES/Screenshot_20250930_154632.png [excluded; 5,182 bytes]
  OS_DEV/Gui/include/
  OS_DEV/Gui/include/asm/
  OS_DEV/Gui/include/asm/xgfx.h
  OS_DEV/Gui/include/assembly.h
  OS_DEV/Gui/include/bmp.h
  OS_DEV/Gui/include/gui.h
  OS_DEV/Gui/include/omnistd.h
  OS_DEV/Gui/include/shapes.h
  OS_DEV/Gui/include/VGrender.h
  OS_DEV/Gui/LICENSE
  OS_DEV/Gui/main.c
  OS_DEV/Gui/Makefile
  OS_DEV/Gui/omnistd.c
  OS_DEV/Gui/output.bmp [excluded; 7,738 bytes]
  OS_DEV/Gui/palette.html
  OS_DEV/Gui/README.md
  OS_DEV/Gui/s2.bmp [excluded; 12,410 bytes]
  OS_DEV/Gui/sample1.bmp [excluded; 823,122 bytes]
  OS_DEV/Gui/shapes.c
  OS_DEV/Gui/sk.bmp [excluded; 120,122 bytes]
  OS_DEV/Gui/src/
  OS_DEV/Gui/src/VGrender.c
  OS_DEV/Gui/xgfx.asm
  OS_DEV/Gui/♡゙ Shikimori Micchon icon by me(1).jpg [excluded; 132,432 bytes]
  OS_DEV/Networks/
  OS_DEV/Networks/Networks.c
  OS_DEV/util/
  OS_DEV/util/util [excluded; 159,320 bytes]
  README.md
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 7,655,386 bytes across files.
- `OS_DEV/Gui/build/` — pruned directory; 0 bytes across files.

## Dependency and build files

- `OS_DEV/api/Makefile`
- `OS_DEV/cmnd/Makefile`
- `OS_DEV/Gui/Cargo.toml`
- `OS_DEV/Gui/Makefile`

## README documentation and usage

### `README.md`

# OS From Scratch

A hobby operating system development project featuring a custom filesystem, 16-bit GUI, and command-line interface implementation.

## Overview

This project is an educational OS development initiative that implements core operating system components from scratch, including:

- **Custom Filesystem**: A complete filesystem implementation with inode-based structure, bitmap allocation, and directory management
- **16-bit GUI**: Real-mode graphics interface with BMP rendering and shape drawing capabilities
- **Disk Management**: Virtual disk abstraction layer supporting multiple drives
- **Standard Library**: Custom standard library with memory management, string operations, and data structures
- **Command Interface**: CLI for interacting with the filesystem and system components

## Project Structure

```
OS_from_scratch/
├── OS_DEV/
│   ├── api/           # Core API and filesystem implementation
│   │   ├── api.c/h    # Main API functions and error handling
│   │   ├── disk.c/h   # Disk I/O and drive management
│   │   ├── fs.c/h     # Filesystem implementation (inodes, directories, paths)
│   │   ├── stdoslib.c/h # Custom standard library
│   │   └── util.c     # Utility functions
│   ├── Gui/           # 16-bit real-mode GUI
│   │   ├── main.c     # GUI entry point
│   │   ├── shapes.c   # Shape drawing functions
│   │   ├── bmp.c      # BMP image parsing and rendering
│   │   ├── omnistd.c  # GUI standard library
│   │   └── xgfx.asm   # Assembly graphics routines
│   ├── cmnd/          # Command-line interface
│   │   ├── cmnd.c/h   # CLI implementation
│   ├── Drive/         # Virtual disk images
│   │   ├── Disk.1     # First virtual drive (32MB)
│   │   └── Disk.2     # Second virtual drive (32MB)
│   └── util/          # Compiled utility binary
└── README.md
```

## Dependencies

### Build Dependencies

- **GCC**: GNU Compiler Collection (with C2x/C23 support)
- **NASM**: Netwide Assembler (for GUI assembly code)
- **LD**: GNU Linker
- **Make**: Build automation tool

### System Dependencies

- Linux operating system
- Standard C library headers
- POSIX system calls (unistd.h, sys/stat.h, fcntl.h)

## Building

### Build All Components

```bash
cd OS_DEV/api
make

cd ../cmnd
make

cd ../Gui
make
```

### Individual Component Builds

**API Library (Shared Object & Utility):**
```bash
cd OS_DEV/api
make clean
make
```
This builds:
- `api.so` - Shared library containing filesystem and disk APIs
- `../util` - Utility binary

**Command-Line Interface:**
```bash
cd OS_DEV/cmnd
make clean
make
```
This builds:
- `cmnd` - Command-line interface executable

**GUI (16-bit Binary):**
```bash
cd OS_DEV/Gui
make clean
make
```
This builds:
- `gui.com` - 16-bit real-mode GUI binary

### Clean Build Artifacts

```bash
# API
cd OS_DEV/api && make clean

# Command
cd OS_DEV/cmnd && make clean

# GUI
cd OS_DEV/Gui && make clean
```

## Usage

### Setting Up Virtual Disks

The project uses virtual disk images located in `OS_DEV/Drive/`. Ensure these files exist:

```bash
# Create 32MB disk images if needed
dd if=/dev/zero of=OS_DEV/Drive/Disk.1 bs=512 count=65536
dd if=/dev/zero of=OS_DEV/Drive/Disk.2 bs=512 count=65536
```

**Note**: The disk path is hardcoded in `disk.h`. Update the `Basepath` macro if your disks are located elsewhere:

```c
#define Basepath "/path/to/your/Drive/Disk."
```

### Running the Command-Line Interface

```bash
cd OS_DEV/cmnd
./cmnd
```

The CLI initializes the filesystem and mounts the virtual disks.

### Running the GUI

The GUI is a 16-bit real-mode binary designed to run in a DOS emulator or similar environment:

```bash
cd OS_DEV/Gui
# Use with DOSBox, QEMU, or similar 16-bit environment
dosbox gui.com
```

### Using the API Library

The `api.so` shared library can be linked against your own programs:

```c
#include "api.h"
#include "os.h"

int main() {
    init();  // Initialize the OS API
    // Use filesystem functions
    return 0;
}
```

Compile with:
```bash
gcc -o myprogram myprogram.c -L./OS_DEV/api -l:api.so -I./OS_DEV/api
```

## Filesystem Architecture

### Design

The filesystem uses an inode-based design with the following characteristics:

- **Block Size**: 512 bytes
- **Inode Size**: 32 bytes
- **Inodes per Block**: 16
- **Direct Pointers per Inode**: 8
- **Indirect Pointer Support**: Single-level indirection
- **Filename Format**: 8.3 (8 characters name, 3 character extension)

### Key Structures

**Superblock**: Contains filesystem metadata including:
- Boot sector (500 bytes)
- Total blocks
- Total inodes
- Inode block count
- Magic string (0xfade, 0xaa55)

**Inode**: Represents files and directories with:
- Valid type (File/Directory/Invalid)
- Size in bytes
- Filename (8.3 format)
- Indirect pointer
- 8 direct block pointers

**Directory**: Special inodes containing:
- Direct pointers to child inodes
- Optional indirect pointer for additional entries

### Filesystem Operations

The API provides the following operations:

- **Mount/Unmount**: `fsmount()`, `fsunmount()`
- **Directory Operations**: `open_dir()`, `listfiles()`, `mkdirectory()`
- **Path Operations**: `init_path()`, `eval_path()`, `path2inode()`
- **Inode Management**: `create_inode()`, `fetchinode()`, `inode_dealloc()`
- **Bitmap Management**: `mkbitmap()`, `allocbitmap()`, `freebitmap()`

## Examples

### Example 1: Initializing the Filesystem

```c
#include "os.h"

int main() {
    init();  // Initialize OS API (mounts disks automatically)
    printf("Filesystem initialized\n");
    return 0;
}
```

### Example 2: Creating a Directory

```c
#include "fs.h"

// Create directory "c:/helog"
ptr dir_idx = mkdirectory((i8*)"c:/helog");
if (dir_idx) {
    printf("Directory created successfully\n");
} else {
    printf("Failed to create directory\n");
}
```

### Example 3: Listing Directory Contents

```c
#include "fs.h"

Dir *dir = open_dir((i8*)"c:/");
if (dir) {
    show_ls(dir->entrys);
    dealloc(dir);
}
```

### Example 4: Filesystem Information

```c
#include "fs.h"

Filesystem *fs = FileDescriptors[0];  // Get mounted filesystem
if (fs) {
    fsshow(fs);  // Print filesystem metadata
    print_inodes(fs);  // List all active inodes
}
```

## Error Handling

The API uses a global error number system with the following error codes:

| Error Code | Description |
|------------|-------------|
| 0 | No Errors |
| 1 | Bad/Invalid FD |
| 2 | I/O Error |
| 3 | Closed FD |
| 4 | Init not called |
| 5 | Buffer Overflow |
| 6 | Disk not mounted |
| 7 | Disk IO Error |
| 8 | Unclosed/Busy File |
| 9 | Memory Error |
| 10 | Invalid Argument(s) |
| 11 | Invalid File/Dir Name |
| 12 | Invalid Inode |
| 13 | Limit Reached |
| 14 | Network Error |
| 15 | Invalid Directory |
| 16 | Mismatched Types |
| 17 | Path Not Found |
| 18 | Unable to Open Dir/File |

Use `get_errno()` to retrieve the last error and `print_err()` to print error details.

## Technical Details

### Memory Management

The project uses custom memory allocation macros:
- `alloc(size)` - Wrapper around malloc
- `dealloc(ptr)` - Wrapper around free
- `zero(ptr, len)` - Zero out memory

### Type System

Custom integer types are used throughout:
- `i8` - unsigned char (8-bit)
- `i16` - unsigned short (16-bit)
- `i32` - unsigned int (32-bit)
- `i64` - unsigned long (64-bit)

### Visibility Attributes

GCC visibility attributes control symbol export:
- `public` - Default visibility (exported)
- `internal` - Hidden visibility (internal)
- `private` - Static (file-local)

## GUI Component

The GUI component runs in 16-bit real mode and provides:

- **Video Modes**: Support for various resolutions (e.g., 640x480 16-color)
- **BMP Rendering**: Parse and display BMP images
- **Shape Drawing**: Draw basic shapes (lines, rectangles, etc.)
- **Custom Heap**: Simple memory allocator for GUI operations
- **Assembly Graphics**: Low-level graphics routines in xgfx.asm

### Building GUI Requirements

The GUI requires:
- 16-bit compiler flags (`-m16`)
- Freestanding environment (`-ffreestanding`)
- Custom linker script (`gui.ld`)
- NASM for assembly files

## Known Limitations

- Disk path is hardcoded in `disk.h`
- GUI requires 16-bit environment (DOS emulator)
- Filesystem currently supports basic operations only
- No network implementation (placeholder)
- Limited error recovery mechanisms
- No multi-threading support

## Future Work

- [ ] Implement file read/write operations
- [ ] Add network stack support
- [ ] Improve error handling and recovery
- [ ] Add more filesystem features (permissions, timestamps)
- [ ] Expand GUI capabilities
- [ ] Add shell commands to CLI
- [ ] Implement process management
- [ ] Add memory protection

## License

This is a hobby/educational project. Use at your own risk.

## Contributing

This is a personal learning project. Suggestions and improvements are welcome through issues and pull requests.

## Author

IhitplayzYT

## Acknowledgments

- Inspired by various OS development tutorials and resources
- Uses concepts from UNIX filesystem design
- Implements standard algorithms for data structures
### `OS_DEV/Gui/README.md`

# VGrender

VGrender is an experimental DOS graphics demo written in C and 16-bit x86 assembly. It switches to VGA mode `0x12`, reads a BMP file through DOS file services, converts its pixels to the mode's 16-color palette, and plots them through BIOS video services. The repository also contains experimental helpers for drawing pixels, axis-aligned lines, rectangle outlines, and palette entries.

The project is primarily useful for learning about real-mode DOS, BIOS interrupts, C/assembly interfaces, and the constraints of a small graphics program. It is not a portable desktop graphics library.

## Current demo

The entry point is `main.c`. When `GUI.COM` runs, it:

1. Initializes a fixed-size heap.
2. Switches to 640×480, 16-color VGA mode `0x12`.
3. Opens `output.bmp` from the current DOS directory.
4. Prints image metadata and draws the image with its top-left corner at `(50, 50)`.

The filename is currently hardcoded. The loader appends `.bmp`, so its API receives a base name such as `"output"`. There are no command-line options or interactive file picker.

## Capabilities

- Plot pixels using BIOS video services.
- Draw horizontal and vertical lines and rectangle outlines.
- Read BMP files with DOS file open, seek, and buffered read calls.
- Decode uncompressed indexed and true-color BMP pixels, including row padding and top-down images.
- Convert source colors to the 16 colors available in VGA mode `0x12`.
- Use a small fixed-size heap and minimal string and printing helpers.

## BMP compatibility

The reader supports Windows BMP files with a DIB header of at least 40 bytes and uncompressed (`BI_RGB`) pixel data at these depths:

| Bits per pixel | Interpretation |
| --- | --- |
| 1, 4, 8 | Indexed pixels using the BMP color table |
| 16 | Uncompressed RGB 5:5:5 |
| 24 | BGR pixels |
| 32 | BGR pixels; the fourth byte is ignored |

BMP row padding and both bottom-up and top-down row order are handled. Decoded colors are mapped to the nearest color in the 16-color VGA palette, so photos and gradients lose detail. Images are not scaled; pixels outside the 640×480 screen are clipped. The reader rejects compressed BMPs, bitfield-compressed images, OS/2 core headers, unsupported bit depths, and invalid or oversized dimensions.

## Requirements

To rebuild the DOS executable, use a Linux-like environment with:

- GNU Make
- GCC with `-m16` support
- GNU binutils with `elf_i386` support
- NASM

To run it, use a DOS environment or emulator with BIOS video support, such as DOSBox or DOSBox-X. It is not a native Linux or Windows console program.

## Build

From the repository root:

```sh
make
```

The Makefile compiles the C modules, assembles `xgfx.asm`, and links the result into `gui.com`. It then removes intermediate object files. The main build workflow is Make; `Cargo.toml` does not provide a Rust implementation or Cargo build.

## Run in DOSBox

Mount the project directory and launch the executable:

```text
mount c /home/ihitplayzyt/VGrender
c:
gui.com
```

The demo looks for `output.bmp` in the mounted directory. The current `output.bmp` is a 50×50, 24-bit BMP. To use another image without changing source, replace `output.bmp` with it or rename it to `output.bmp`. To use another filename or change the draw position, edit the `parse_bmp` call in `main.c`, rebuild with `make`, and run the new `gui.com`.

## API examples

The shape interfaces are declared in `include/shapes.h`. For example, the intended flow for drawing a horizontal line is:

```c
init_heap();
videomode(x640_480_16);

Point *start = init_point(20, 30, 4);
Point *end = init_point(120, 30, 4);
Line *line = init_line(start, end, 4, 1);
draw_line(line);

dealloc_all();
```

The BMP API is declared in `include/bmp.h`:

```c
Bitmap *image = parse_bmp((i8 *)"output", 50, 50); /* opens output.bmp */
if (image) {
    bmp_show(image);
    draw_bmp(image);
}
```

## Strengths and limitations

### Strengths

- The DOS and BIOS operations are visible in the source rather than hidden behind a large framework.
- The program has a small runtime and demonstrates C calling assembly routines directly.
- BMP pixel data is streamed through a small buffer instead of loading the entire image into memory.

### Limitations

- The program depends on 16-bit x86 real-mode DOS and BIOS services.
- BMP support is limited to the formats listed above; RLE and bitfield compression are not implemented.
- Every visible pixel is plotted through a BIOS interrupt, so large images can render slowly.
- The 16-color output substantially reduces image detail.
- `draw_line` supports only horizontal and vertical lines. `draw_rectangle` draws an outline; solid fill is not implemented.
- The custom bump allocator has no per-object free operation. `dealloc_all()` resets the entire heap.
- Error handling and the custom formatted-print helper are intentionally minimal.

## Source layout

| Path | Purpose |
| --- | --- |
| `main.c` | Demo entry point, heap, DOS file helpers, and basic runtime utilities |
| `bmp.c`, `include/bmp.h` | BMP validation, palette handling, pixel decoding, and drawing |
| `shapes.c`, `include/shapes.h` | Pixel, line, rectangle, and palette helpers |
| `xgfx.asm`, `include/assembly.h`, `include/asm/xgfx.h` | BIOS/DOS interrupt wrappers and fixed heap storage |
| `omnistd.c`, `include/omnistd.h` | Minimal memory, string, and formatted-output helpers |
| `gui.ld` | Linker script for the DOS binary |
| `Makefile` | Build recipe for `gui.com` |
| `GUI_IMAGES/`, `*.bmp` | Development screenshots and image assets |

## License

VGrender is distributed under the GNU General Public License v3.0 only. See [`LICENSE`](LICENSE).

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `OS_DEV/api/api.o` — binary or non-UTF-8 asset; 11,992 bytes
- `OS_DEV/api/api.so` — binary or non-UTF-8 asset; 155,072 bytes
- `OS_DEV/api/disk.o` — binary or non-UTF-8 asset; 12,432 bytes
- `OS_DEV/api/fs.o` — binary or non-UTF-8 asset; 97,504 bytes
- `OS_DEV/api/stdoslib.o` — binary or non-UTF-8 asset; 60,760 bytes
- `OS_DEV/api/temp` — binary or non-UTF-8 asset; 30,272 bytes
- `OS_DEV/api/util.o` — binary or non-UTF-8 asset; 19,112 bytes
- `OS_DEV/cmnd/cmnd` — binary or non-UTF-8 asset; 15,952 bytes
- `OS_DEV/cmnd/cmnd.o` — binary or non-UTF-8 asset; 1,424 bytes
- `OS_DEV/Drive/Disk.1` — binary or non-UTF-8 asset; 33,553,920 bytes
- `OS_DEV/Drive/Disk.2` — binary or non-UTF-8 asset; 33,553,920 bytes
- `OS_DEV/Gui/.env` — sensitive configuration; 0 bytes
- `OS_DEV/Gui/demo.mp4` — binary or non-UTF-8 asset; 6,559,765 bytes
- `OS_DEV/Gui/dots.bmp` — binary or non-UTF-8 asset; 6,074 bytes
- `OS_DEV/Gui/gui.com` — binary or non-UTF-8 asset; 62,853 bytes
- `OS_DEV/Gui/GUI_IMAGES/Screenshot_20250930_154539.png` — binary or non-UTF-8 asset; 27,885 bytes
- `OS_DEV/Gui/GUI_IMAGES/Screenshot_20250930_154559.png` — binary or non-UTF-8 asset; 5,737 bytes
- `OS_DEV/Gui/GUI_IMAGES/Screenshot_20250930_154621.png` — binary or non-UTF-8 asset; 3,467 bytes
- `OS_DEV/Gui/GUI_IMAGES/Screenshot_20250930_154632.png` — binary or non-UTF-8 asset; 5,182 bytes
- `OS_DEV/Gui/output.bmp` — binary or non-UTF-8 asset; 7,738 bytes
- `OS_DEV/Gui/s2.bmp` — binary or non-UTF-8 asset; 12,410 bytes
- `OS_DEV/Gui/sample1.bmp` — binary or non-UTF-8 asset; 823,122 bytes
- `OS_DEV/Gui/sk.bmp` — binary or non-UTF-8 asset; 120,122 bytes
- `OS_DEV/Gui/♡゙ Shikimori Micchon icon by me(1).jpg` — binary or non-UTF-8 asset; 132,432 bytes
- `OS_DEV/util/util` — binary or non-UTF-8 asset; 159,320 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `OS_DEV/api/api.c`
- 4: `#define ERR_GLOBAL`

### `OS_DEV/api/api.h`
- 21: `#define public __attribute__((visibility("default")))`
- 22: `#define internal __attribute__((visibility("hidden")))`
- 23: `#define private static`
- 24: `#define SWAP(X, Y) (X) ^= (Y) ^= (X) ^= (Y)`
- 25: `#define getposixfd(x) fds[(x)]`
- 29: `#define IP "127.0.0.1"`
- 30: `#define PORT 80`
- 31: `#define MAX_FD 256`

### `OS_DEV/api/disk.c`
- 56: `struct stat sbuf;`

### `OS_DEV/api/disk.h`
- 13: `#define DISK`
- 25: `#define public __attribute__((visibility("default")))`
- 26: `#define internal __attribute__((visibility("hidden")))`
- 27: `#define packed __attribute__((packed))`
- 28: `#define private static`
- 29: `#define C_drive 0x01`
- 30: `#define D_drive 0x02`
- 31: `#define BLOCK_SIZE (512)`
- 32: `#define MAX_DD 2`
- 33: `#define Basepath "/home/IhitplayzYT/C_FOLDER/OS_DEV/Drive/Disk."`
- 34: `#define disk_io(f,d,a,b) (\`
- 37: `#define dread(diskdescriptor,buff,b) disk_io(read,(diskdescriptor),(buff),(b)) // Reads from diskdescriptor 512 bytes into buff at an offset of b such 512 blocks`
- 38: `#define dwrite(d,a,b) disk_io(write,(d),(a),(b))  // Writes to diskdescriptor 512 bytes from buff at an offset of b such 512 blocks`
- 43: `struct s_disk{`
- 49: `typedef struct s_disk Disk;`
- 53: `typedef struct s_fs Filesystem;`

### `OS_DEV/api/fs.c`
- 557: `struct s_Tok_ret *ret = tokenise(path, '/');`
- 753: `struct s_Tok_ret *ret = tokenise(path, '/');`
- 1072: `return search_subdir(fs, t, s);`
- 1086: `return search_subdir(fs, t, s);`

### `OS_DEV/api/fs.h`
- 10: `#define _FS`
- 19: `#define public __attribute__((visibility("default")))`
- 20: `#define internal __attribute__((visibility("hidden")))`
- 21: `#define packed __attribute__((packed))`
- 22: `#define private static`
- 26: `#define IP "127.0.0.1"`
- 27: `#define PORT 80`
- 28: `#define magic_str1 (0xfade)`
- 29: `#define magic_str2 (0xaa55)`
- 30: `#define Inodesperblock (16)`
- 31: `#define DirectPtrsperInode (8)`
- 32: `#define PtrsperBlock (256)`
- 33: `#define MAX_FS MAX_DD`
- 34: `#define MAX_FILE_NAME 10`
- 35: `#define MAX_PATH_LEN 256`
- 36: `#define VALID_VOCAB                                                            \`
- 38: `#define MAX_FILE_PER_DIR (DirectPtrsperInode + PtrsperBlock)`
- 42: `enum e_type {`
- 47: `typedef enum e_type FsType;`
- 52: `struct s_sb{`
- 61: `typedef struct s_sb Suprblk;`
- 64: `struct s_fs {`
- 71: `typedef struct s_fs Filesystem;`
- 73: `struct fname { // TODO: Null terminate the ext`
- 78: `typedef struct fname Filename;`
- 81: `struct s_inode {`
- 89: `typedef struct s_inode Inode;`
- 92: `union u_block {`
- 99: `typedef union u_block FSblock;`
- 101: `struct s_file_info {`
- 105: `typedef struct s_file_info File_stat;`
- 107: `struct s_path {`
- 110: `struct s_Tok_ret *inter;   // Contains an s_Tok_ret array that holds the folders taht need to be traversed to reach the target`
- 113: `typedef struct s_path Path;`
- 115: `struct s_file_entry {`
- 121: `typedef struct s_file_entry File_entry;`
- 123: `struct s_ls {`
- 127: `typedef struct s_ls Ls;`
- 129: `struct s_dir {`
- 135: `typedef struct s_dir Dir;`
- 137: `struct s_file_meta {`
- 144: `typedef struct s_file_meta File_Metadata;`
- 147: `#define FS_`
- 152: `int main(int, char **);`
- 182: `#define destroy_inode(f, p) inode_dealloc((Filesystem *)fs, (ptr)p); // Destroys a inode`

### `OS_DEV/api/fs4disk.h`
- 2: `#define FS4DISK`
- 3: `#define internal __attribute__((visibility("hidden")))`
- 4: `typedef struct s_fs Filesystem;`
- 5: `typedef struct s_disk Disk;`

### `OS_DEV/api/os.h`
- 6: `#define public __attribute__((visibility("default")))`
- 7: `#define internal __attribute__((visibility("hidden")))`
- 8: `#define private static`
- 9: `#define ERR_BUF_SIZE 10`
- 22: `#define ERR_GLOBAL`
- 26: `#define reterr(x) do {  \`
- 30: `#define throw() return 0`
- 31: `#define seterr(x)do {err_number = (x);} while(0)`

### `OS_DEV/api/stdoslib.c`
- 21: `void print_hex(void *str, i32 n) {`
- 27: `else printf("     "); }`
- 186: `return endian16(x);`
- 237: `void* next(Iterator* iter){`
- 311: `else if (s[i] >= '0' && s[i] <= '9') {ret += (s[i] - '0') * _pow(10,l-i-1);flag = 1;}`
- 312: `else if (s[i] == ',' || s[i] == '_'){continue;}`
- 313: `else if (s[i] == '+' && !flag){continue;}`
- 314: `else if (s[i] == '+' && flag){return __INT32_MAX__;}`
- 315: `else if (s[i] == '-' && !flag){ret *= -1;}`
- 316: `else if (s[i] == '-' && flag){return __INT32_MAX__;}`
- 363: `return ticks_elapsed() / tick_freq();`
- 468: `struct s_Tok_ret *res = (struct s_Tok_ret*)alloc(sizeof(struct s_Tok_ret));`
- 549: `else if(s[i] >= 'a' && s[i] <= 'f'){ret += ((s[i] -'a'+10) * k);}`
- 648: `else if (s[i] == 'e' || s[i] == 'E'){`
- 652: `else if (s[i] == '.'){`

### `OS_DEV/api/stdoslib.h`
- 7: `#define MAX_OBJECTS 2000`
- 28: `#define true 1`
- 29: `#define True 1`
- 30: `#define false 0`
- 31: `#define False 0`
- 32: `#define I8_MAX 256`
- 33: `#define I8_MIN 0`
- 34: `#define I16_MAX 65536`
- 35: `#define I16_MIN 0`
- 36: `#define I32_MAX 4294967296`
- 37: `#define I32_MIN 0`
- 38: `#define I64_MAX 18446744073709551616`
- 39: `#define I64_MIN 0`
- 40: `#define S8_MAX 127`
- 41: `#define S8_MIN -128`
- 42: `#define S16_MAX 32767`
- 43: `#define S16_MIN -32768`
- 44: `#define S32_MAX 2147483647`
- 45: `#define S32_MIN -2147483648`
- 46: `#define S64_MAX 9223372036854775807`
- 47: `#define S64_MIN -9223372036854775808`
- 48: `#define BUFF256 256`
- 49: `#define BUFF512 512`
- 50: `#define BUFF1024 1024`
- 51: `#define BUFF2048 2048`
- 52: `#define BUFF4096 4096`
- 53: `#define BUFF8192 8192`
- 54: `#define KiB 1024`
- 55: `#define KB 1000`
- 56: `#define MiB 1048576`
- 57: `#define MB 1000000`
- 58: `#define GiB 1073741824`
- 59: `#define GB 1000000000`
- 60: `#define ERR_STR "Error %d:[%s;%d]: %s\n"`
- 61: `#define public __attribute__((visibility("default")))`
- 62: `#define internal __attribute__((visibility("hidden")))`
- 63: `#define constructor __attribute__((constructor))`
- 64: `#define private static`
- 65: `#define packed __attribute__((packed))`
- 66: `#define FREE(a, ...) freeall(a, __VA_ARGS__, NULL)`
- 68: `#define va_start(ap, last) __builtin_va_start(ap, last)`
- 69: `#define va_arg(ap, type) __builtin_va_arg(ap, type)`
- 70: `#define va_end(ap) __builtin_va_end(ap)`
- 71: `#define trash(arg, ...) ((void)0)`
- 72: `#define use(a) ((void)(a))`
- 74: `typedef enum Type { t_char, t_int, t_float, t_charptr, t_bool } Type;`
- 76: `#define alloc(size)                                                            \`
- 78: `#define dealloc(ptr)                                                           \`
- 80: `#define fill(dest, len, byte)                                                  \`
- 83: `#define strcopy(dest, src)                                                     \`
- 85: `#define copy(dest, src, len)                                                   \`
- 88: `#define strncopy(dest, src, len)                                               \`
- 91: `#define memcopy(dest, src, len)                                                \`
- 94: `#define kprintf(format, args...)                                               \`
- 96: `#define zero(src, len) _fill((i8 *)src, len, 0) // Zeros out len bytes in src`
- 97: `#define memcomp(mem1, mem2, len)                                               \`
- 100: `#define strcomp(s1, s2)                                                        \`
- 102: `#define freq(x, y)                                                             \`
- 112: `#define new(NAME, ...)                                                         \`
- 117: `#define compare(x, y) _compare((x), (y)) && ((x) == (y))`
- 118: `#define _compare(x, y)                                                         \`
- 141: `struct s_iter {`
- 146: `typedef struct s_iter Iterator;`
- 149: `struct s_vector {`
- 157: `typedef struct s_vector Vector;`
- 160: `struct s_tuple {`
- 165: `typedef struct s_tuple Tuple;`
- 168: `struct s_time {`
- 179: `typedef struct s_time Time;`
- 182: `#define DEFINE_NUM_SORT(TYPE, NAME)                                            \`
- 211: `#define DEFINE_STRING_SORT(TYPE, NAME)                                         \`
- 241: `#define DEFINE_MIN_STR(TYPE, name)                                             \`
- 256: `#define DEFINE_MAX_STR(TYPE, name)                                             \`
- 271: `#define DEFINE_MIN(TYPE, name)                                                 \`
- 286: `#define DEFINE_MAX(TYPE, name)                                                 \`
- 300: `#define DEFINE_MIN_ARR(TYPE, name)                                             \`
- 314: `#define DEFINE_MAX_ARR(TYPE, name)                                             \`
- 328: `#define DEFINE_MIN_ARR_S(TYPE, name)                                           \`
- 342: `#define DEFINE_MAX_ARR_S(TYPE, name)                                           \`
- 356: `#define IMP_DEF`
- 415: `#define DEF_PRINT_ARR(TYPE, name, fmt)                                         \`
- 427: `#define DEF_PRINT_ARGS(TYPE, name, fmt)                                        \`
- 461: `#define printarr(x, ...)                                                       \`
- 489: `typedef struct sv_Metadata {`
- 493: `typedef struct s_Vector {`
- 499: `#define mkvec(arr, cap)                                                        \`
- 509: `#define v_push(arr, data)                                                           \`
- 524: `#define v_pop(arr)                                                             \`
- 532: `#define v_len(arr) ((v_Metadata*)(arr) - 1)->len`
- 533: `#define v_cap(arr) ((v_Metadata*)(arr) - 1)->cap`
- 534: `#define v_free(arr) do {\`
- 540: `typedef struct ss_Metadata{`
- 544: `typedef struct s_String{`
- 549: `#define mkstr(arr,cap) do {\`
- 557: `#define s_push(arr,str) do { \`
- 571: `#define s_pop(arr) do{\`
- 596: `#define DEF_FIXED(TYPE, name)                                                  \`
- 608: `#define strreverse(x, y)                                                       \`
- 611: `#define max(x, ...)                                                            \`
- 637: `#define pre_concat(x, y) x##y`
- 639: `#define min(x, ...)                                                            \`
- 665: `#define DEFINE_SUM(TYPE)                                                       \`
- 676: `#define DEFINE_SUB(TYPE)                                                       \`
- 687: `#define DEFINE_MUL(TYPE)                                                       \`
- 698: `#define DEFINE_DIV(TYPE)                                                       \`
- 720: `#define sum(x, ...)                                                            \`
- 729: `#define sub(x, ...)                                                            \`
- 738: `#define mul(x, ...)                                                            \`
- 747: `#define div(x, ...)                                                            \`
- 756: `#define sort(x, l, f)                                                          \`
- 770: `#define stoi(x) _stoi((i8 *)x)`
- 771: `#define stoi8(x) _stoi8((i8 *)x)`
- 772: `#define stoi16(x) _stoi16((i8 *)x)`
- 773: `#define stoi32(x) _stoi32((i8 *)x)`
- 774: `#define stoi64(x) _stoi64((i8 *)x)`
- 775: `#define pow(x, y) _pow((double)x, (int)y)`
- 777: `#define endian(x) _Generic((x), i16: endian16, i32: endian32, i64: endian64)(x)`
- 779: `#define DEF_LEN(TYPE, name)                                                    \`
- 791: `#define len(x) _Generic((x), i8 *: len_i8, s8 *: len_s8, char *: len_char)(x)`
- 793: `#define print(fmt, ...) vprintf(fmt, __VA_ARGS__)`
- 796: `#define init_filter(TYPE, fxn)                                                 \`
- 816: `struct s_Tok_ret {`
- 820: `typedef struct s_Tok_ret Tokens;`
- 824: `void _fill(i8 *, i16, i8); /* Fills fixed no of bytes to input hex/char */`
- 826: `i16 _copy(i8 *, i8 *); /* Copy contents from second to first string */`
- 828: `i16 _copyn(i8 *, i8 *, i16, i8); /* Copy a 'N' chars from src to dest string*/`
- 832: `i16 floor_div(i16 num, i16 denom); /* Floor division of the two arguments */`
- 834: `i16 ceil_div(i16 num, i16 denom); /* Ceil division of the two arguments */`
- 839: `void print_hex(void *, i32); /* Prints len byes from the start of mem in`
- 842: `i8 _getbit(i8 *, i16); /* Used to get the nth bit from the memory location */`
- 844: `void _setbit(i8 *, i16); /* Used to set the nth bit from the memory location */`
- 864: `double precision(double num, i8 prec); /* Round num to prec decimal positions */`
- 866: `i32 ipaddr(i8 *); /* Coverts an IP string to its byte form */`
- 870: `i16 net_port(i16); /* Htons for port */`
- 872: `i16 endian16(i16 x); /* Endian format for i16*/`
- 874: `i32 endian32(i32 x); /* Endian format for i16*/`
- 876: `i64 endian64(i64 x); /* Endian format for i16*/`
- 882: `void v_append(struct s_vector *, void *); /* vector function family */`
- 884: `void t_add(Tuple *, void *); /* vector function family */`
- 886: `void v_print(struct s_vector *); /* vector function family */`
- 888: `void V_pop(struct s_vector *);              /* vector function family */`
- 892: `int _stoi(i8 *str); /* String to int */`
- 894: `i64 _stoi64(i8 *str); /* String to i64 */`
- 896: `i32 _stoi32(i8 *str); /* String to i32 */`
- 898: `i16 _stoi16(i8 *str); /* String to i16 */`
- 900: `i8 _stoi8(i8 *str); /* String to i8 */`
- 902: `double _pow(double, int); /* Pow function */`
- 904: `void FINALIZE(); /* A function that free all TODO: */`
- 906: `i64 ticks_elapsed(); /* Ticks elapsed since code execution */`
- 908: `i64 tick_freq(); /* Calculate Tick frequency */`
- 910: `i64 seconds_elapsed(); /* Seconds elapsed */`
- 925: `s16 strstrsidx(i8 *haystack, i8 *needle); // Returns index to the first`
- 929: `struct s_Tok_ret *); // A function to pretty print a Token struct`
- 931: `struct s_Tok_ret *tokenise(i8 *, i8); // Tokenises and return a array of string`
- 935: `i8 hex2ascii(i8 *); // Converts a hex string into a singular ascii byte`
- 937: `i16 c_freq(i8 *str, i8 ch); // Counts the frequency of char in a string`
- 943: `i16 s_freq(i8 *str1, i8 *str2); // Returns frequency of string in a string`
- 945: `i8 _memcomp(i8 *src, i8 *dest, i16 len); // Copies len bytes from mem1 to mem2`
- 955: `i8 isalphabetic(i8 *s); // Returns if alpahbetic`
- 957: `i8 isnumeric(i8 *s); // Returns is numeric`
- 961: `i8 flip_byte(i8); // Flips entire byte`
- 964: `Type assert_type(char *str); // Asserts the type of the string provided(To be`
- 970: `boolean is_numeric(char *str); // Returns true if string provided consists of`
- 977: `void freeall(void *args, ...); // Free all to be used as helper for macro FREE()`

### `OS_DEV/api/temp.c`
- 4: `int main() {`

### `OS_DEV/api/util.c`
- 12: `void usage_format(i8 *str) {`
- 17: `void usage(i8 *str) {`
- 22: `void cmd_format(i8 *s1, i8 *s2) {`
- 26: `else if (!s2) {`
- 86: `int main(int argc, char *argv[]) {`
- 92: `else if (argc == 3) {`

### `OS_DEV/cmnd/cmnd.c`
- 5: `int main(int argc, char *argv[]) {`

### `OS_DEV/cmnd/cmnd.h`
- 16: `#define public __attribute__((visibility("default")))`
- 17: `#define internal __attribute__((visibility("hidden")))`
- 18: `#define private static`
- 19: `#define SWAP(X, Y) (X) ^= (Y) ^= (X) ^= (Y)`
- 23: `#define IP "127.0.0.1"`
- 24: `#define PORT 80`
- 28: `int main(int, char **);`

### `OS_DEV/Gui/bmp.c`
- 5: `typedef struct s_bmp_palette_entry {`
- 12: `typedef struct s_bmp_stream {`
- 102: `void bmp_show(Bitmap *bmp) {`
- 167: `i8 draw_bmp(Bitmap *bmp) {`

### `OS_DEV/Gui/main.c`
- 16: `void main(){`
- 32: `i8 readn(i16 fd, void* buf, i16 n) {`
- 44: `void init_heap(){`
- 49: `void putchar(i8 c){`
- 54: `void print_x(i8* str){`
- 70: `void dealloc_all(){`
- 76: `i8 getchar(void){`
- 85: `i8* tostr(i16 x){`
- 102: `void save(){`
- 106: `void load(){`
- 110: `void copy_(i8*a,i8*b,i16 n){`
- 116: `i16 open(i8* path,i32 offset){`
- 123: `i8 seek(i16 fd,i32 offset){`
- 126: `return x_move(fd,low,high);`
- 130: `void close(i16 fd){`

### `OS_DEV/Gui/omnistd.c`
- 5: `void _copy(i8* a,i8* b,i16 size,i8 flag){`
- 13: `void _fill(i8*a,i8 c,i16 n,i8 flag){`
- 20: `i8* _snprintf(i8*a,i16 size,i8* frmt,...){`
- 108: `i16 _len(i8* s){`
- 115: `i8 hexchar(i8 c){`
- 117: `else return ((c-10)+'A');`
- 120: `i8* to_hex(i16 x){`

### `OS_DEV/Gui/shapes.c`
- 6: `void videomode(i8 mode){`
- 14: `i16 getmax_x(){return MAX_X-1;}`
- 16: `i16 getmax_y(){return MAX_Y-1;}`
- 18: `i8 draw_point(Point * p){`
- 23: `return xdrawpixel(p->x,p->y,p->color);`
- 51: `void set_palette(i16 reg,RGB* ptr){`
- 56: `i8 draw_line(Line * l){`
- 72: `else if (l->start->y == l->end->y){`
- 97: `i16 draw_rectangle(Rectangle * re){`

### `OS_DEV/Gui/include/assembly.h`
- 4: `void xputchar(i8);`
- 5: `void xvideomode(i8);`
- 6: `i8 xgetchar();`
- 7: `i8 xdrawpoint_txt(i16,i16);`
- 8: `i8 xdrawpixel(i16,i16,i8);`
- 9: `i16 x_open(i8*);`
- 10: `i8 x_move(i16,i16,i16);`
- 11: `i8 x_close(i16);`
- 12: `i16 x_read(i16,i8*,i16);`
- 13: `void x_set_palette(i16,i8,i8,i8);`

### `OS_DEV/Gui/include/bmp.h`
- 12: `#define public __attribute__((visibility("default")))`
- 13: `#define internal __attribute__((visibility("hidden")))`
- 14: `#define private static`
- 15: `#define packed __attribute__((packed))`
- 16: `struct s_bmp {`
- 24: `typedef struct s_bmp Bmp_header;`
- 26: `struct s_bmp_info{`
- 40: `typedef struct s_bmp_info Bmp_Info_header;`
- 42: `struct s_bitmap{`
- 51: `typedef struct s_bitmap Bitmap;`
- 54: `i8 draw_bmp(Bitmap*);`
- 55: `i8* addbmp(i8*);`
- 56: `void bmp_show(Bitmap*);`

### `OS_DEV/Gui/include/gui.h`
- 13: `#define public __attribute__((visibility("default")))`
- 14: `#define internal __attribute__((visibility("hidden")))`
- 15: `#define private static`
- 16: `#define packed __attribute__((packed))`
- 17: `#define print(x) print_x((i8*)x)`
- 18: `#define copy(a,b,n) copy_((i8*)a,(i8*)b,n)`
- 23: `#define IP "127.0.0.1"`
- 24: `#define PORT 80`
- 25: `#define ERR_STR "Error %d : %s\n"`
- 32: `void print_x(i8*);`
- 33: `void putchar(i8);`
- 34: `i8 getchar();`
- 36: `void save();`
- 37: `void load();`
- 39: `void dealloc_all();`
- 40: `void videomode(i8);`
- 41: `void copy_(i8*,i8*,i16);`
- 42: `i16 open(i8*,i32);`
- 43: `i8 seek(i16,i32);`
- 44: `i8 readn(i16,void*,i16);`
- 45: `void close(i16);`
- 46: `void init_heap();`

### `OS_DEV/Gui/include/omnistd.h`
- 13: `#define public __attribute__((visibility("default")))`
- 14: `#define internal __attribute__((visibility("hidden")))`
- 15: `#define private static`
- 16: `#define packed __attribute__((packed))`
- 17: `#define memcopy(a,b,n) copyn(a,b,n)`
- 18: `#define copyn(a,b,n) _copy((i8*)a,(i8*)b,(i16)n,0)`
- 19: `#define strcopy(a,b,n) _copy((i8*)a,(i8*)b,(i16)n,1)`
- 20: `#define zero(a,n) _fill((i8*)a,0,(i16)n,0)`
- 21: `#define fill(a,c,n) _fill((i8*)a,(i8)c,(i16)n,0)`
- 22: `#define szero(a,n) _fill((i8*)a,0,(i16)n,1)`
- 23: `#define sfill(a,c,n) _fill((i8*)a,(i8)c,(i16)n,1)`
- 24: `#define BUFF_SZ 512`
- 25: `#define snprintf(a,n,fmt,...) _snprintf((i8*)a,(i16)n,(i8*)fmt,__VA_ARGS__)`
- 26: `#define min(a,b) ((a)>(b))?(b):(a)`
- 27: `#define max(a,b) ((a)>(b))?(a):(b)`
- 28: `#define printf(frmt,args...) do { \`
- 33: `#define len(x) _len((i8*)(x))`
- 35: `#define overflow(x) if (bytes > (min(BUFF_SZ,size)-(x))){\`
- 43: `#define IP "127.0.0.1"`
- 44: `#define PORT 80`
- 45: `#define ERR_STR "Error %d : %s\n"`
- 49: `void _copy(i8*,i8*,i16,i8);`
- 50: `void _fill(i8*,i8,i16,i8);`
- 51: `i8* _snprintf(i8*,i16,i8*,...);`
- 52: `i16 _len(i8*);`
- 53: `i8* to_hex(i16);`
- 54: `i8 hexchar(i8);`

### `OS_DEV/Gui/include/shapes.h`
- 6: `struct s_point{`
- 12: `typedef struct s_point Point;`
- 14: `struct s_line{`
- 20: `typedef struct s_line Line;`
- 22: `struct s_rectangle{`
- 30: `typedef struct s_rectangle Rectangle;`
- 32: `struct s_rgb_color{`
- 39: `typedef struct s_rgb_color RGB;`
- 44: `#define MAX_X 640`
- 45: `#define MAX_Y 480`
- 46: `#define x40_25_T 0x00`
- 47: `#define x640_480_16 0x12`
- 48: `#define DEFAULT_COLOR 0xf`
- 49: `#define DEFAULT_FILL 0x00`
- 52: `#define OMG`
- 56: `void videomode(i8);`
- 57: `i8 draw_point(Point*);`
- 58: `i8 draw_line(Line *);`
- 59: `i16 getmax_x();`
- 60: `i16 getmax_y();`
- 61: `i16 draw_rectangle(Rectangle *);`
- 62: `void set_palette(i16,RGB*);`
- 63: `RGB** set_all_palettes();`

### `OS_DEV/Gui/include/VGrender.h`
- 30: `#define alloc(x) malloc((i64)x)`
- 31: `#define dealloc(x)                                                             \`
- 36: `#define true 1`
- 37: `#define True 1`
- 38: `#define false 0`
- 39: `#define False 0`
- 40: `#define public __attribute__((visibility("default")))`
- 41: `#define private static`
- 42: `#define internal __attribute__((visibility = "hidden"))`
- 43: `#define packed __attribute__((packed))`
- 47: `#define ERR_STR "Error %d : %s"`
- 51: `int main(int, char **);`

### `OS_DEV/Gui/src/VGrender.c`
- 5: `int main(int argc, char *argv[]) { return 0; }`

### `OS_DEV/Networks/Networks.c`
- 6: `int main() {`
- 26: `else printf("-------------\n\n");}`
- 69: `return endian(~(sum + carry));`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `OS_DEV/api/api.c`

- 2,278 bytes; 85 lines; SHA-256 `ec292e751d49816a1d5c75d207742a4f279fb0fed871949208d8da0119705293`.

```c
/* api.c */

#include "os.h"
#define ERR_GLOBAL
#include "api.h"

public i8 err_number = 0;
public i8 INIT_FLAG = 0;
public char err[][25] = {"No Errors","Bad/Invalid FD","I/O Error","Closed FD","Init not called","Buffer Overflow","Disk not mounted","Disk IO Error","Unclosed/Busy File","Memory Error","Invalid Argument(s)","Invalid File/Dir Name","Invalid Inode","Limit Reached","Network Error","Invalid Directory","Mismatched Types","Path Not Found","Unable to Open Dir/File"};


private i8 fds[MAX_FD];
/* 
fd[0] -> stderr
fd[1] -> stdin
fd[2] -> stdout
fd[...] -> file stream FDs
*/

/* Return : 1 -> Open FD, 0 -> Closed FD, NO_INIT_ERR */
private i8 isopen(i8 fd)
{struct stat _;
   if (!INIT_FLAG) reterr(NO_INIT_ERR);
    if (fd < 3) return 0;
    i8 psxfd = getposixfd(fd);
    if (!psxfd || psxfd < 0 || psxfd > MAX_FD-1) reterr(BAD_FD);
    if  (fstat(psxfd,&_) == -1) return 0;
    return 1;
}

/* Return : 0 -> Sucessful write to fd , else Err_number*/
public i8 write_byte(i8 fd, i8 chr)
{ if (!INIT_FLAG) reterr(NO_INIT_ERR);
    if (fd < 0) reterr(BAD_FD);
    if (fd > 1  && !isopen(fd)) reterr(CLOSED_FD);
    i8 buff[2] = {0};
    buff[0] = chr;
    i8 psxfd = getposixfd(fd);
    
    if (!psxfd) reterr(CLOSED_FD);
    if (psxfd < 0 || psxfd > MAX_FD-1) {reterr(BAD_FD);}
    psxfd = (psxfd == 1) ? 0 : (psxfd == 2) ? 1: (psxfd);
if (!write(psxfd,buff,1)) reterr(IO_ERR);
return 0;
}


/* Return : 0 -> Sucessful read from fd , else Err_number*/
public i8 read_byte(i8 fd) {
if (!INIT_FLAG) reterr(NO_INIT_ERR);
if (fd < 0) reterr(BAD_FD);
if (fd > 2 && !isopen(fd)) reterr(CLOSED_FD);
char buff[2] = {0};
    i8 psxfd = getposixfd(fd);
    if (!psxfd) reterr(CLOSED_FD);
    if (psxfd < 0 || psxfd > MAX_FD-1) reterr(BAD_FD);
    psxfd = (psxfd == 1) ? 0 : (psxfd == 2) ? 1: (psxfd);
if (!read(psxfd,buff,1)) reterr(IO_ERR);
return (i8)*buff;
}


private void init_fds(){
fds[0] = 1;
fds[1] = 2;
for (int i = 2;i < MAX_FD ;i ++)fds[i] = 0;
}

public void print_err(){
if (err_number<0 || err_number >= 0){
    printf("Invalid error nuumber %d\n",err_number);
    return;
}
printf(ERR_STR,__FILE__,__LINE__,err_number,err[err_number]);
}

public void init(){
init_fds();
err_number = 0;
INIT_FLAG = 1;
dinit();
}

public i8 get_errno(){return err_number;}

```

### `OS_DEV/api/api.h`

- 794 bytes; 37 lines; SHA-256 `df65b8f1fdb93de81b80c2ce512d1d8ebc13aab67d89b56361c5ea6210840061`.

```c
/* api.h */
#pragma once
/*Includes*/
#include "stdoslib.h"
#include "os.h"
#include <stdio.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>
/*Includes*/

/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;

/* Typedefinations */

/* MACROS */
#define public __attribute__((visibility("default")))
#define internal __attribute__((visibility("hidden")))
#define private static
#define SWAP(X, Y) (X) ^= (Y) ^= (X) ^= (Y)
#define getposixfd(x) fds[(x)]
/* MACROS */

/* Definations */
#define IP "127.0.0.1"
#define PORT 80
#define MAX_FD 256
/* Definations */

/* Function Signatures */
private i8 isopen(i8); // Checks if fd is open
private void init_fds(); // Inits Fd list 
/* Function Signatures */
```

### `OS_DEV/api/disk.c`

- 1,977 bytes; 100 lines; SHA-256 `a3f23fbda636709a7cdf41ca5a209352adf4b484ed08cfb2eed956f90c36569a`.

```c
/* Disk.c */

#include "disk.h"
#include "fs4disk.h"

internal i8 attached;
public Disk *DiskDescriptor[MAX_DD];

public void dinit() {
  i8 n;

  attached = 0;

  for (n=1; n<=MAX_DD; n++){
      Disk * disk = attach(n);
      if (disk) *(DiskDescriptor+(n-1)) = disk;
  }

  if (DiskDescriptor[0] && DiskDescriptor[0]->drive_no)
      fsmount(1);

 for (n=1; n<=MAX_DD; n++){
    if (DiskDescriptor[(n-1)]){
      detach(DiskDescriptor[(n-1)]);
    }
 }
  return;
}

internal i8 *numppend(i8 *a, i8 n) {
  if (!n || n > 9)
    return 0;
  static char buff[256];
  zero(buff, 255);
  strcopy((i8 * )buff, (i8 *)a);
  int l = len(a);
  buff[l] = 0x30 + n;
  buff[l + 1] = '\0';
  return (i8 *)buff;
}

public void Disk_info(Disk *dd) {
  if (!dd || !dd->drive_no)
    return;
  printf("------(Disk %d)------\nAttached ? %s\nPath : %s\nFD -> %d\nBlock "
         "Size(Bytes) = %d\n--------------------\n",
         dd->drive_no, attached & dd->drive_no ? "True" : "False",
         numppend((i8 *)Basepath, dd->drive_no), dd->fd, dd->blocks);
}

internal Disk *attach(i8 d_no) {
    Disk *dd;
    i16 size;
    i8 *file;
    signed int tmp;
    struct stat sbuf;

    if ((d_no==1) || (d_no==2));
    else return (Disk *)0;

    if (attached & d_no)
        return (Disk *)0;

    size = sizeof(Disk);
    dd = (Disk *)malloc(size);
    if (!dd)
        return (Disk *)0;
    
    zero(dd, size);
    file = numppend((i8 *)Basepath, d_no);
    tmp = open((char *)file, O_RDWR);
    if (tmp < 3) {
        free(dd);
        return (Disk *)0;
    }
    dd->fd = tmp;

    tmp = fstat(dd->fd, &sbuf);
    if (tmp || !sbuf.st_blocks)
    {
        close(dd->fd);
        free(dd);

        return (Disk *)0;
    }
    dd->blocks = (sbuf.st_blocks-1);
    dd->drive_no = d_no;
    attached |= d_no;
    return dd;
}

internal void detach(Disk *dd) {
  if (!dd)
    return;
  attached = ~(dd->drive_no) & attached;
  if (dd->fd >= 0)
    close(dd->fd);
  dealloc(dd);
  dd = NULL;
}
```

### `OS_DEV/api/disk.h`

- 2,008 bytes; 64 lines; SHA-256 `9539bdd7c3ca351226c49e1209a0496ad852099262a33e36ef849e6ce3155df9`.

```c
/* disk.h */
#pragma once
/*Includes*/
#include "stdoslib.h"
#include <stdio.h>
#include <stdlib.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>
/*Includes*/

#ifndef DISK
#define DISK


/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;
/* Typedefinations */


/* MACROS */
#define public __attribute__((visibility("default")))
#define internal __attribute__((visibility("hidden")))
#define packed __attribute__((packed))
#define private static
#define C_drive 0x01
#define D_drive 0x02
#define BLOCK_SIZE (512)
#define MAX_DD 2
#define Basepath "/home/IhitplayzYT/C_FOLDER/OS_DEV/Drive/Disk."
#define disk_io(f,d,a,b) (\
(d) && (lseek((d)->fd,(int)(BLOCK_SIZE*((b)-1)),SEEK_SET) != -1) && ((f)((d)->fd,(i8 *)(a),(i16)BLOCK_SIZE) == BLOCK_SIZE)\
)  // A underlying base fxn that is bases of dread and dwrite 
#define dread(diskdescriptor,buff,b) disk_io(read,(diskdescriptor),(buff),(b)) // Reads from diskdescriptor 512 bytes into buff at an offset of b such 512 blocks
#define dwrite(d,a,b) disk_io(write,(d),(a),(b))  // Writes to diskdescriptor 512 bytes from buff at an offset of b such 512 blocks
/* MACROS */

/* Structs */
// Disk struct that holds the file descriptor for the disk,no of 512 blocks,and the drive no
struct s_disk{
i32 fd;
i16 blocks;
i8 drive_no:2;
} packed;

typedef struct s_disk Disk;
typedef i8 Block[512];
typedef i8 Bootsector[500];

typedef struct s_fs Filesystem;
/* Structs */
extern public Disk* DiskDescriptor[MAX_DD];

/* Function Signatures */
internal Disk * attach(i8 drive_no); // Attach a disk for drive_no 
internal void detach(Disk *); // Detach a disk fro drive_no
public void disk_info(Disk *);  // Prints the disk info 
internal i8 * numppend(i8 *,i8); /* Appends a number to end of a string */
internal Filesystem* fsmount(i8); // Fsmount used to init the filesystem on the disk[Used in disk.c to initialise the DiskDescriptor list]
/* Function Signatures */
#endif
```

### `OS_DEV/api/e.hcd`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```hcd

```

### `OS_DEV/api/ex.txt`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `OS_DEV/api/ex.txtmake`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```txtmake

```

### `OS_DEV/api/fs.c`

- 27,303 bytes; 1,196 lines; SHA-256 `22a9b7e65cda99552b33ff740977819d55aa0efd0abab8cc9bbd66bc7be46cf4`.

```c
/*  fs.h  */
#include "disk.h"
#include "fs4disk.h"
#include "os.h"
#include "stdoslib.h"
#include "fs.h"
public Filesystem *FileDescriptors[MAX_FS];

internal Bitmap *mkbitmap(Filesystem *fs, i8 scan) {
  FSblock block;
  i16 idx = 0;
  if (!fs) {
    seterr(BAD_ARG);
    return (Bitmap *)0;
  }
  i16 x = ceil_div(fs->dd->blocks, 8);
  Bitmap *map = (Bitmap *)alloc(x);
  if (!map) {
    seterr(MEM_ERR);
    return (Bitmap *)0;
  }
  if (!scan) {
    zero(map, x);
    return map;
  }

  for (int i = 2; i <= fs->metadata.inodeblocks + 1; i++) {
    if (!dread(fs->dd, (i8 *)&block, i)) {
      dealloc(map);
      seterr(DISK_IO_ERR);
      return (Bitmap *)0;
    }

    for (int j = 0; j < Inodesperblock; j++, idx++) {
      if (block.inodes[j].validtype & 0x01) {
        setbit((i8 *)map, idx);
      } else {
        unsetbit((i8 *)map, idx);
      }
    }
  }

  return map;
}

internal void print_inodes(Filesystem *fs) {
  if (!fs) {
    seterr(BAD_ARG);
    return;
  }
  i16 m = fs->metadata.inodeblocks * Inodesperblock;
  for (int i = 0; i < m; i++) {
    Inode *inode = fetchinode(fs, i);
    if (inode && inode->validtype & 0x01) {
      printf("----Inode---- %d:\nPath: %s\nSize: %d\nInode Type: %s\n", (i + 1),
             concat((i8 * )"/", filestr(&inode->name)), inode->size,
             (inode->validtype == FileType)  ? "File"
             : (inode->validtype == DirType) ? "Directory"
                                             : "????");
      printf("--------\n");
    }
  }
  return;
}
//  yyyyyyyyyy
internal Inode *fetchinode(Filesystem *fs, ptr idx) {
  FSblock bl;
  i16 n, size;
  i8 res;
  Inode *ret;
  ptr x, y;
  if (!fs){
    seterr(BAD_ARG);
    return NULL;
  }
  ret = (Inode *)0;
  for (n=0, x=2; x<(fs->metadata.inodeblocks+2); x++) {
  zero(&bl, BLOCK_SIZE);
  res = dread(fs->dd,&bl.data, x);
  if (!res)
      {seterr(DISK_IO_ERR);return NULL;}
  for (y=0; y< Inodesperblock; y++, n++) {
    if (n == idx) {
        size = sizeof(struct s_inode);
        ret = (Inode *)alloc(size);
        if (!ret)
          {seterr(MEM_ERR);return NULL;}                
      zero(ret, size);
      copy(ret, &bl.inodes[y], size);
      x = -1;
      if (!ret){
      return ret; 
      }
      }
    }

  }

  if (!ret)
      {seterr(INODE_ERR);return NULL;}
  return ret;
}

internal void fsshow(Filesystem *fs) {
  if (!fs) {
    seterr(BAD_ARG);
    return;
  }
  printf("-----FileSystem-----\nDrive- \\%c\nPath: %s\nBlocks= %d\nMagicString "
         "(0x%.04x) (0x%.04x)\nNo of Blocks: [%d]\nNo of Inodes-> %d\nNo of "
         "Inode Blocks->[%d]\n--------------------\n",
         (fs->drive == 1)   ? 'C'
         : (fs->drive == 2) ? 'D'
                            : '?',
         numppend((i8 *)Basepath, fs->drive), fs->dd->blocks, fs->metadata.magic[0],
         fs->metadata.magic[1], fs->metadata.blocks, fs->metadata.inodes,
         fs->metadata.inodeblocks);
}

internal void print_bitmap(Filesystem *fs) {
  if (!fs) {
    seterr(BAD_ARG);
    return;
  }
  print_bytes((void *)fs->bitmap, ceil_div(fs->dd->blocks, 8));
}

internal i16 allocbitmap(Filesystem *fs, Bitmap *bmp) {
  int i;
  if (!bmp || !fs) {
    seterr(BAD_ARG);
    return 0;
  }
  for (i = 0; i < fs->dd->blocks; i++)
    if (!getbit((i8 *)bmp, i)) {
      setbit((i8 *)bmp, i);
      return i + 1;
    }
  return 1;
}

internal void freebitmap(Filesystem *fs, Bitmap *bmp, i16 x) {
  if (!bmp || !fs) {
    seterr(BAD_ARG);
    return;
  }
  unsetbit((i8 *)bmp, x - 1);
  return;
}

internal Filesystem *fsformat(Disk *dd, Bootsector *mbr, i8 force) {
  if (!dd) {
    seterr(NOT_MOUNT_ERR);
    return (Filesystem *)0;
  }
  if (openfiles(dd)) {
    if (!force) {
      seterr(BUSY_ERR);
      return (Filesystem *)0;
    } else
      closeallfiles(dd);
  }
  Suprblk super;
  Inode inode;
  FSblock fsb;
  Filesystem *fs = (Filesystem *)alloc(sizeof(Filesystem));
  if (!fs) {
    seterr(MEM_ERR);
    return (Filesystem *)0;
  }
  i16 blocks,inodeblocks,size;
  Inode idx;
  blocks = dd->blocks;
  inodeblocks = (blocks / 10);
  if (blocks % 10)
      inodeblocks++;
  
  idx.validtype = DirType;
  idx.size = 0;
  zero(&idx.name, 11);
  idx.indirect = 0;
  size = (sizeof(ptr)*DirectPtrsperInode);
  zero(&idx.direct, size);
  super.magic[0] = magic_str1;
  super.magic[1] = magic_str2;
  super.inodes = 1;
  super.inodeblocks = inodeblocks;
  super.blocks = blocks;
  super._ = 0;


  fs->drive = dd->drive_no;
  fs->dd = dd;
  inode.validtype = DirType;
  inode.size = 0;
  zero((i8 *)&inode.name, 11);
  inode.indirect = 0;
  zero((i8 *)inode.direct, sizeof(ptr) * DirectPtrsperInode);

  super.inodes = 1;
  super.blocks = dd->blocks;
  super.inodeblocks = ceil_div(super.blocks, 10);
  super._ = 0;
  i8 ok = 1;
  FSblock idxblock;
    if (mbr)
        copy( &super.boot,  mbr, 500);
    else
        zero( &super.boot, 500);

    ok = dwrite(dd, &super, 1);
    if (!ok)
        {seterr(DISK_IO_ERR);return NULL;}

    zero( &idxblock, BLOCK_SIZE);
    copy( &idxblock,  &idx, sizeof(idx));
    ok = dwrite(dd, &idxblock, 2);
    if (!ok)
        {seterr(DISK_IO_ERR);return NULL;}


    zero( &fsb, BLOCK_SIZE);
    for (int n=0; n<inodeblocks; n++) {
        ok = dwrite(dd, &fsb, (n+3));
        if (!ok)
        {seterr(DISK_IO_ERR);return NULL;}

    }

    size = sizeof(Filesystem);
    fs = (Filesystem *)alloc(size);
    if (!fs)
      {seterr(MEM_ERR);return NULL;}

    zero( fs, size);

    fs->drive = dd->drive_no;
    fs->dd = dd;
    copy( &fs->metadata,  &super, BLOCK_SIZE);
    Bitmap * bm = mkbitmap(fs, false);
    size =
          1 // superblock
        + fs->metadata.inodeblocks; // # of inode blocks;
    for (int n=0; n<=size; n++)
        setbit(bm, n);
    fs->bitmap = bm; ptr root = create_inode(fs, parse_name((i8 *)"/"), DirType);
  return fs;
}

internal i8 *filestr(Filename *n) {
  if (!n || !*n->name) {
    seterr(BAD_FILE_NAME);
    return (i8 *)0;
  };
  if (!*n->ext) {
    return n->name;
  }
  static i8 buff[13];
  strcopy(buff, n->name);
  buff[len(n->name)] = '.';
  strcopy(buff + len(n->name) + 1, n->ext);
  return buff;
}

// Fix SOME ERROR [DONOT ADD c: IN THIS START FROM ROOT]
internal Filename *parse_name(i8 *str) {
    if (!str || !*str) {
        seterr(BAD_ARG);
        return (Filename *)0;
    }
    Filename *fname = (Filename *)alloc(sizeof(Filename));
    if (!fname) {
        seterr(MEM_ERR);
        return (Filename *)0;
    }
    zero(fname, sizeof(Filename));
    if (strcomp(str, ".") == 0 || strcomp(str, "..") == 0) {
        i8 i = 0;
        while (str[i] && i < 8) {
            fname->name[i] = str[i];
            i++;
        }
        fname->name[i] = 0;
        return fname;
    }
    if (str[0] == '.') {
        i8 i = 0;
        while (str[i] && i < 8) {
            fname->name[i] = str[i];
            i++;
        }
        fname->name[i] = 0;
        return fname;
    }
    i8 i = 0, n = 0, e = 0;
    i8 seen_dot = 0;
    while (str[i]) {
        if (str[i] == '.' && !seen_dot) {
            seen_dot = 1;
            i++;
            continue;
        }
        if (!seen_dot) {
            if (n < 8)
                fname->name[n++] = str[i];
        } else {
            if (e < 3)
                fname->ext[e++] = str[i];
        }
        i++;
    }
    fname->name[n] = 0;
    fname->ext[e] = 0;
    return fname;
}


internal Filesystem *fsmount(i8 drive) {
  if (drive > MAX_FS) {
    seterr(LIMIT_ERR);
    return (Filesystem *)0;
  }
  Disk *dd = DiskDescriptor[drive - 1];
  if (!dd) {
    seterr(MEM_ERR);
    return (Filesystem *)0;
  }
  Filesystem *fs = (Filesystem *)alloc(sizeof(Filesystem));
  if (!fs) {
    seterr(MEM_ERR);
    return (Filesystem *)0;
  }
  fs->drive = drive;
  fs->dd = dd;
  fs->bitmap = mkbitmap(fs, 1);
  if (!fs->bitmap) {
    dealloc(fs);
    return (Filesystem *)0;
  }

  if (!dread(dd, (i8 *)&fs->metadata, 1)) {
    seterr(DISK_IO_ERR);
    dealloc(fs);
    return (Filesystem *)0;
  }
  kprintf("Mounted disk 0x%02x on drive %c:", fs->drive,
          (drive == 1)   ? 'C'
          : (drive == 2) ? 'D'
                         : '?');
  FileDescriptors[drive - 1] = fs;
  
//  Dir *dir = open_dir((i8 *)"c:/helog");
ptr idx = mkdirectory((i8 *)"c:/helog");
printf("idx = %d\n",idx);


  return fs;
}


internal void fsunmount(Filesystem *fs) {
  if (!fs) {
    seterr(BAD_ARG);
    return;
  }
  FileDescriptors[fs->drive - 1] = (Filesystem *)0;
  kprintf("Unmounted disk 0x%x on drive %c:", fs->drive,
          (fs->drive == 1)   ? 'C'
          : (fs->drive == 2) ? 'D'
                             : '?');
  dealloc(fs);
}

internal i8 validfname(Filename *name, FsType t) {
  if (!name || !t || (t == DirType && *name->ext)) {
    seterr(BAD_ARG);
    return 0;
  }
  for (int i = 0; name->name[i] != '\0'; i++) {
    if (!validchar(name->name[i])) {
      seterr(BAD_FILE_NAME);
      return 0;
    }
  }

  if (t == FileType) {
    for (int i = 0; name->ext[i] != '\0'; i++) {
      if (!validchar(name->ext[i])) {
        seterr(BAD_FILE_NAME);
        return 0;
      }
    }
  }
  return 1;
}

// TODO:  MAKE SURE BITMAP ALSO GETS UPDATED HERE
// Err in ctreate_inode and alloc_inode ?

//   yyyyyy
internal ptr create_inode(Filesystem *fs, Filename *name, FsType t) {
  if (!fs) {
    seterr(BAD_ARG);
    return 0;
  };
  if (!validfname(name, t))
    reterr(BAD_FILE_NAME);
  ptr idx = inode_alloc(fs);
  if (!idx) {
    seterr(INODE_ERR);
    return 0;
  }
  Inode *ino = (Inode *)alloc(sizeof(Inode));
  if (!ino) {
    seterr(MEM_ERR);
    return 0;
  }
  if (!ino) {
    seterr(INODE_ERR);
    return 0;
  }
  zero(ino, sizeof(Inode));
  ino->validtype = t;
  ino->size = 0;
  memcopy(&(ino->name), name, sizeof(Filename));
  if (!save_inode(fs, ino, idx)) {
    seterr(INODE_ERR);
    dealloc(ino);
    return 0;
  }

  return idx;
}

internal ptr inode_alloc(Filesystem *fs) {
  if (!fs) {
    seterr(BAD_ARG);
    return 0;
  }
  ptr n, idx = 0;
  Inode *p = (Inode *)alloc(sizeof(Inode));
  if (!p) {
    seterr(MEM_ERR);
    return 0;
  }
  zero(p, sizeof(Inode *));
  i16 t = Inodesperblock * fs->metadata.inodeblocks;
  for (n = 0; n < t; n++) {
    p = fetchinode(fs, n);
    if (!p) {
      seterr(INODE_ERR);
      return 0;
    }
    if (!(p->validtype & 0x01)) {
      idx = n;
      p->validtype = 0x01;
      if (!save_inode(fs, p, idx)) {
        idx = 0;
        seterr(INODE_ERR);
        break;
      }
      fs->metadata.inodes++;
      dwrite(fs->dd, &fs->metadata, 1);
      break;
    }
  }
  if (!p)
    dealloc(p);
  return idx;
}

internal ptr save_inode(Filesystem *fs, Inode *inode, ptr idx) {
  if (!fs || !inode) {
    seterr(BAD_ARG);
    return 0;
  }
  ptr bno = ((ptr)idx / 16) + 2;
  ptr mod = idx % 16;
  i8 buff[512];
  if (!dread(fs->dd, buff, bno)) {
    seterr(DISK_IO_ERR);
    return 0;
  }
  memcopy(&buff[sizeof(Inode) * mod], inode, sizeof(Inode));
  if (!dwrite(fs->dd, buff, bno)) {
    seterr(DISK_IO_ERR);
    return 0;
  }
  return bno;
}

internal i8 inode_dealloc(Filesystem *fs, ptr p) {
  if (!fs) {
    seterr(BAD_ARG);
    return 0;
  }
  Inode *inode = fetchinode(fs, p);
  if (!inode) {
    seterr(INODE_ERR);
    return 0;
  }
  inode->validtype = InvalidType;
  ptr b = save_inode(fs, inode, p);
  if (!b) {
    dealloc(inode);
    seterr(INODE_ERR);
    return 0;
  }
  return 1;
}

internal File_stat *fsstat(Filesystem *fs, ptr p) {
  if (!fs) {
    seterr(BAD_ARG);
    return (File_stat *)0;
  }
  Inode *ino = fetchinode(fs, p);
  if (!ino) {
    seterr(MEM_ERR);
    return 0;
  }
  File_stat *fstat = (File_stat *)alloc(sizeof(File_stat));
  if (!fstat) {
    seterr(MEM_ERR);
    dealloc(ino);
    return 0;
  }
  fstat->idx = p;
  fstat->size = ino->size;
  dealloc(ino);
  return fstat;
}

// TODO: TO MAKE IT COMPATIBLE WITH PATH
internal void fstatshow(File_stat *fst) {
  if (!fst) {
    seterr(BAD_ARG);
    return;
  }
  printf("-----FILE-----\nSize: %d\nInode num: %d\n-----------\n", fst->size,
         fst->idx);
}

internal i8 *eval_path(i8 *path) {
    if (!path || !*path) {
        seterr(BAD_ARG);
        return (i8 *)"/";
    }

    i32 l = freq(path, (i8)'/');
    i8 **stack = (i8 **)alloc(sizeof(i8 *) * (l + 1));
    if (!stack) {
        seterr(MEM_ERR);
        return (i8 *)"/";
    }
    i16 top = 0;
    struct s_Tok_ret *ret = tokenise(path, '/');
    if (!ret) {
        dealloc(stack);
        seterr(MEM_ERR);
        return (i8 *)"/";
    }
    for (i32 i = 0; i < ret->n; i++) {
        i8 *tok = ret->ret[i];
        if (!*tok || strcomp(tok, ".") == 0)
            continue;
        if (strcomp(tok, "..") == 0) {
            if (top > 0) top--;
            continue;
        }
        if (strcomp(tok, "c:") == 0 || strcomp(tok, "d:") == 0 ||
            strcomp(tok, "C:") == 0 || strcomp(tok, "D:") == 0)
            continue;

        stack[top] = (i8 *)alloc(MAX_FILE_NAME);
        if (!stack[top]) {
            seterr(MEM_ERR);
            goto cleanup;
        }
        strcopy(stack[top], tok);
        top++;
    }

    i8 *simplified_path = (i8 *)alloc(MAX_PATH_LEN);
    if (!simplified_path) {
        seterr(MEM_ERR);
        goto cleanup;
    }
    i32 k = 0;
    simplified_path[k++] = '/';
    for (i16 i = 0; i < top; i++) {
        i32 len = strcopy(simplified_path + k, stack[i]);
        k += len;
        if (i != top - 1)
            simplified_path[k++] = '/';
    }
    simplified_path[k] = '\0';

cleanup:
    for (i16 i = 0; i < top; i++)
        dealloc(stack[i]);
    dealloc(stack);
    dealloc(ret);
    return simplified_path;
}


internal ptr read_dir(Filesystem *fs, ptr p, Filename *name) {
  if (!fs || !p || !name)
    return 0;
  if (!validfname(name, DirType)) {
    seterr(BAD_FILE_NAME);
    return 0;
  }
  Inode *inode = fetchinode(fs, p);
  if (!inode) {
    seterr(INODE_ERR);
    return 0;
  }
  //  ERR MAYBE HERE
  if (inode->validtype != DirType) {
    dealloc(inode);
    seterr(TYPE_ERR);
    return 0;
  }
  ptr idx;
  name = toggle_fname_case(name, 0);
  for (ptr i = 0; i < DirectPtrsperInode; i++) {
    idx = inode->direct[i];
    if (!idx)
      continue;
    Inode *pointed = fetchinode(fs, idx);
    if (!pointed)
      continue;
    if (memcomp(name, (i8 *)&pointed->name, 11) == 0) {
      dealloc(inode);
      dealloc(pointed);
      return idx;
    }
    dealloc(pointed);
  }

  if (!inode->indirect) {
    dealloc(inode);
    seterr(INODE_ERR);
    return 0;
  }
  ptr bno = inode->indirect;
  FSblock block;
  if (!dread(fs->dd, &block, bno)) {
    dealloc(inode);
    seterr(DISK_IO_ERR);
    return 0;
  }
  for (ptr i = 0; i < Inodesperblock; i++) {
    idx = block.ptrs[i];
    if (!idx)
      continue;
    Inode *pointed = fetchinode(fs, idx);
    if (!pointed)
      continue;
    if (memcomp(name, (i8 *)&pointed->name, 11) == 0) {
      dealloc(inode);
      dealloc(pointed);
      return idx;
    }
    dealloc(pointed);
  }
  dealloc(inode);
  return 0;
}

internal Filename *toggle_fname_case(Filename *fn, i8 flag) {
  if (!fn) {
    seterr(BAD_ARG);
    return (Filename *)0;
  }
  Filename *name = (Filename *)alloc(sizeof(Filename));
  if (!name) {
    seterr(MEM_ERR);
    return (Filename *)0;
  }
  if (flag == 0) {
    memcopy(name->name, tolwrn(fn->name, 8), 8);
    memcopy(name->ext, tolwrn(fn->ext, 3), 3);
  } else {
    memcopy(name->name, toupprn(fn->name, 8), 8);
    memcopy(name->ext, tolwrn(fn->ext, 3), 3);
  }
  return name;
}

internal void show(void *arg, i8 *s) {
  if (!arg) {
    seterr(BAD_ARG);
    return;
  }
  if (strcomp(s, "inodes") == 0)
    print_inodes((Filesystem *)arg);
  else if (strcomp(s, "bitmap") == 0)
    print_bitmap((Filesystem *)arg);
  else if (strcomp(s, "fstat") == 0)
    fstatshow((File_stat *)arg);
  else if (strcomp(s, "filesystem") == 0)
    fsshow((Filesystem *)arg);
  else if (strcomp(s, "filename") == 0)
    filename_show((Filename *)arg);
  else if (strcomp(s, "path") == 0)
    show_path((Path *)arg);
  else if (strcomp(s, "ls") == 0)
    show_ls((Ls *)arg);
  else if (strcomp(s, "inode") == 0)
    show_inode((Inode *)arg);
  else {
    seterr(BAD_ARG);
    return;
  }
}

internal void filename_show(Filename *fn) {
  if (!fn) {
    seterr(BAD_ARG);
    return;
  }
  if (*fn->ext)
    printf("Filename: %s.%.3s\n", fn->name, fn->ext);
  else
    printf("Dirname: %s\n", fn->name);
}

internal i8 validchar(i8 c) {
  i8 *p = (i8 *)VALID_VOCAB;
  for (; *p; p++) {
    if (*p == c)
      return 1;
  }
  return 0;
}

///  ///  massive seg fault here   TODO:

internal Path *init_path(i8 *path, Filesystem *fs) {
  if (!path || !*path) {
    seterr(BAD_ARG);
    return (Path *)0;
  }
  path = eval_path(path);
  Path *ans = (Path *)alloc(sizeof(Path));
  if (!ans) {
    seterr(MEM_ERR);
    return (Path *)0;
  }
  struct s_Tok_ret *ret = tokenise(path, '/');
  if (!ret) return (Path *)0;

  i8 drive = DiskDescriptor[0]?DiskDescriptor[0]->drive_no:0;
  if (fs) ans->fs = fs;
  else ans->fs = fsmount(2);
  if (ret->n == 0) {
    seterr(BAD_ARG);
    dealloc(ans);
    return (Path*)0;
  }

  ans->target = parse_name(ret->ret[ret->n - 1]);
  if (!ans->target) {
    seterr(BAD_FILE_NAME);
    return (Path *)0;
  }
  if (ret->n > 0) ret->ret[--ret->n] = NULL;

  ans->inter = ret;
  return ans;
}

internal void show_path(Path *p) {
  if (!p || !p->target) return;

  if (!*p->target->ext)
    printf("----Path----\nDisk: %s\nTarget Dir: %s\n",
           (p->fs->drive == 1)   ? "C"
           : (p->fs->drive == 2) ? "D"
                                 : "None",
           p->target->name);
  else
    printf("----Path----\nDisk: %s\nTarget File: %s.%.3s\n",
           (p->fs->drive == 1)   ? "C"
           : (p->fs->drive == 2) ? "D"
                                 : "None",
           p->target->name, p->target->ext);
  if (!p->inter) return;
  printf("Dirs: [");
  for (int i = 0; i < p->inter->n; i++) {
    printf("%s", p->inter->ret[i]);
    if (i != p->inter->n - 1)
      printf(", ");
  }
  printf("]\n-----------\n");
}

internal void show_ls(Ls *ls) {
  if (!ls)
    return;
  for (i16 i = 0; i < ls->count; i++) {
    if (!*ls->arr[i]->name.ext)
      printf("%d. %s | %s | %d bytes ", i + 1,
             (ls->arr[i]->filetype == DirType)    ? "Dir"
             : (ls->arr[i]->filetype == FileType) ? "File"
                                                  : "None",
             ls->arr[i]->name.name, ls->arr[i]->size);
    else
      printf("%d. %s | %s.%s | %d bytes ", i + 1,
             (ls->arr[i]->filetype == DirType)    ? "Dir"
             : (ls->arr[i]->filetype == FileType) ? "File"
                                                  : "None",
             ls->arr[i]->name.name, ls->arr[i]->name.ext, ls->arr[i]->size);
  }
}

internal Dir *open_dir(i8 *str) {
  if (!str) {
    seterr(BAD_ARG);
    return (Dir *)0;
  }
  Dir *dir = (Dir *)alloc(sizeof(Dir));
  if (!dir) {
    seterr(MEM_ERR);
    return (Dir *)0;
  }
  Path *path = init_path(str, (Filesystem *)0);
  if (!path) {
    seterr(PATH_ERR);
    return (Dir *)0;
  }
//  {xxxxxxx}
  Inode *ino = fetchinode(path->fs, 0);
//  {xxxxxxx}
  if (!ino) {
    dealloc(path);
    seterr(INODE_ERR);
    return (Dir *)0;
  }
  
  ptr x;
  ptr dirptr = 1;
  for (i16 i = 0; i < path->inter->n; i++) {
    Filename *name = parse_name(path->inter->ret[i]);
    printf("%s\n", filestr(name));
    if (!name) {
      seterr(BAD_FILE_NAME);
      return (Dir *)0;
    }
    // Check here  (xx)
    x = read_dir(path->fs, dirptr, name);
    //
    if (!x) {
      dealloc(path);
      dealloc(ino);
      seterr(PATH_ERR);
      return (Dir *)0;
    }
    dirptr = x;
  }
  x = read_dir(path->fs, dirptr, path->target);
  if (!x) {
    dealloc(path);
    dealloc(ino);
    seterr(PATH_ERR);
    return (Dir *)0;
  }
  dirptr = x;
  ino = fetchinode(path->fs, dirptr);
  if (!ino) {
    dealloc(path);
    seterr(FILE_NOT_FOUND);
    return (Dir *)0;
  }
  if (ino->validtype != DirType) {
    dealloc(ino);
    dealloc(path);
    seterr(FILE_NOT_FOUND);
    return (Dir *)0;
  }
  dir->fs = path->fs;
  memcopy(&dir->name, path->target, sizeof(Filename));
  dir->idx = x;
  Ls *filelist = listfiles(dir->fs, ino);
  if (!filelist) {
    seterr(PATH_ERR);
    dealloc(ino);
    dealloc(path);
    return (Dir *)0;
  }
  dir->entrys = filelist;
  dealloc(ino);
  return dir;
}

internal Ls *listfiles(Filesystem *fs, Inode *dir) {
  if (!fs || !dir) {
    seterr(BAD_ARG);
    return (Ls *)0;
  }
  i16 c = 0;
  File_entry arr[MAX_FILE_PER_DIR];
  Inode *inode;
  FSblock block;
  ptr iptr;
  for (int i = 0; i < DirectPtrsperInode; i++) {
    iptr = dir->direct[i];
    inode = fetchinode(fs, iptr);
    if (!inode || !inode->validtype)
      continue;
    c++;
    arr[c - 1].idx = iptr;
    memcopy(&arr[c - 1].name, &inode->name, sizeof(Filename));
    arr[c - 1].size = inode->size;
    arr[c - 1].filetype = inode->validtype;
    dealloc(inode);
  }

  if (dir->indirect) {
    zero(&block, BLOCK_SIZE);
    iptr = dir->indirect;
    if (!dread(fs->dd, &block, iptr)) {
      seterr(DISK_IO_ERR);
      return (Ls *)0;
    }
    for (int i = 0; i < PtrsperBlock; i++) {
      iptr = block.ptrs[i];
      if (!iptr)
        continue;
      inode = fetchinode(fs, iptr);
      if (!inode)
        continue;
      c++;
      arr[c - 1].idx = iptr;
      memcopy(&arr[c - 1].name, &inode->name, sizeof(Filename));
      arr[c - 1].size = inode->size;
      arr[c - 1].filetype = inode->validtype;
      free(inode);
    }
  }
  Ls *ret = (Ls *)alloc(sizeof(Ls));
  for (int i = 0; i < c; i++)
    ret->arr[i] = (File_entry *)alloc(sizeof(File_entry));
  ret->count = c;
  for (int i = 0;i <c;i++)
  memcopy(ret->arr[i], &arr[i], sizeof(File_entry));
  return ret;
}

internal void show_inode(Inode *ino) {
  printf("----Inode----\nName: %s\nType: %s\nSize: %d\n\tPointers:\n",
         filestr(&ino->name),
         (ino->validtype == DirType)    ? "Directory"
         : (ino->validtype == FileType) ? "File"
                                        : "None",
         ino->size);
  if (!ino->indirect)
    printf("Indir: %hu\n", ino->indirect);
  printf("Direct: [");
  for (int i = 0; i < DirectPtrsperInode; i++) {
    printf(" %hu", ino->direct[i]);
  }
  printf(" ]\n");
}

internal i8 *filetostr(Filename *fn) {
  if (!fn)
    return (i8 *)0;
  i8 *str = (i8 *)alloc(sizeof(i8) * 11);
  if (!str)
    return (i8 *)0;
  memcopy(str, fn->name, 8);
  if (!*fn->ext)
    return str;
  else {
    i16 l = len(str);
    if (l > 0){
      str[l - 1] = '.';
      memcopy(str + l, fn->ext, 3);
    }
  }
  return str;
}

internal void wipe_fs(Filesystem *fs) {
  i8 buff[512] = {0};
  for (int i = 0; i < fs->dd->blocks + 2; i++) {
    if (!dwrite(fs->dd, buff, 0)) {
      seterr(DISK_IO_ERR);
      return;
    }
  }
}

internal void wipe_disk(Disk *dd) {
  i8 buff[512] = {0};
  for (int i = 0; i < dd->blocks + 2; i++) {
    if (!dwrite(dd, buff, 0)) {
      seterr(DISK_IO_ERR);
      return;
    }
  }
}

// TODO: Working on this and its helper fxn
internal ptr get_ptr(i8 *s, Filesystem *fs) {
  if (!s || !*s) {
    seterr(BAD_ARG);
    return 0;
  }
  if (!fs){
    fs = FileDescriptors[0];
    if (!fs) {reterr(BAD_ARG);}
  }

  Inode *ino = fetchinode(fs, 0);
  for (i16 i = 0; i < DirectPtrsperInode; i++) {
    Inode *t = fetchinode(fs, ino->direct[i]);
    if (!t || t->validtype == InvalidType)
      continue;
    if (strcomp(filestr(&t->name), s) == 0) {
      dealloc(t);
      dealloc(ino);
      return ino->direct[i];
    }
    ptr x = search_subdir(fs, t, s);
    dealloc(t);
  }

  if (ino->indirect){
  Inode *t = fetchinode(fs, ino->indirect);
  if (!t) {
    seterr(INODE_ERR);
    return 0;
  }
  if (strcomp(filestr(&t->name), s) == 0) {
    dealloc(t);
    ptr y = ino->indirect;
    dealloc(ino);
    return y;
  }
  ptr x = search_subdir(fs, t, s);
  dealloc(t);
  dealloc(ino);
  return x;
  }
  return 0;
}

internal ptr search_subdir(Filesystem *fs, Inode *inode, i8 *s) {
  if (!inode)
    return 0;
  i16 k = 0;
  for (i16 i = 0; i < DirectPtrsperInode; i++) {
    Inode *t = fetchinode(fs, inode->direct[i]);
    if (!t)
      continue;

    if (t->validtype == DirType || t->validtype == FileType) {
      k += 1;
    } else
      continue;

    if (strcomp(filestr(&t->name), s) == 0) {
      dealloc(t);
      dealloc(inode);
      return inode->direct[i];
    }
    return search_subdir(fs, t, s);
    dealloc(t);
  }
  if (!inode || !inode->indirect) reterr(BAD_ARG);
  Inode *t = fetchinode(fs, inode->indirect);
  if (!t) {
    return 0;
  }
  if (strcomp(filestr(&t->name), s) == 0) {
    dealloc(t);
    ptr y = inode->indirect;
    dealloc(inode);
    return y;
  }
  return search_subdir(fs, t, s);
}

internal Inode *get_inode(i8 *path, Filesystem *fs) {
  if (!path || !*path) return (Inode *)0;
  if (!fs){
    fs = FileDescriptors[0];
    if (!fs) {seterr(BAD_ARG);return (Inode*)0;}
  }
  Inode *ino;

  Path *p = init_path(path, (!fs) ? FileDescriptors[0] : fs);
  if (!path)
    return (Inode *)0;
  Inode *inode = fetchinode(p->fs, 0);
  for (int i = 0; i < p->inter->n; i++) {
  }

  return ino;
}

internal ptr path2inode(Path * p ){
  if (!p) {seterr(BAD_ARG);return (ptr)0;}
  ptr iptr = 1, tmp;
  i16 size, n;
  Filename name;
  if (!p->inter || p->inter->n == 0) reterr(BAD_ARG)
  if (*p->inter->ret[0])
      for (n=0; *p->inter->ret[n]; n++) {
          zero(&name, sizeof(Filename));
          size = len(p->inter->ret[n]);
          if (!size)
              break;
          memcopy(&name.name,p->inter->ret[n], size);
          tmp = read_dir(p->fs, iptr, &name);
          if (!tmp)
              reterr(PATH_ERR);
          iptr = tmp;
  }

  tmp = read_dir(p->fs, iptr, p->target);
  if (!tmp) reterr(PATH_ERR)
  else return tmp;
}

internal ptr mkdirectory(i8 * s){
char buff[255] = {0},target[256] = {0};
strncopy((i8 *)&buff, s,255);
i8 * p = find_chrr(buff, '/');
if (!p) reterr(PATH_ERR);
*p++ = 0;
strncopy((i8 *)&target,p,255);
p = (i8 *)buff;
Path * path2 = init_path(p, NULL);
if (!path2) reterr(PATH_ERR); 
ptr in = path2inode(path2);
if (!in) reterr(PATH_ERR)
Filename name;
zero(&name,sizeof(Filename));
memcopy(&name.name,&target, 8);
ptr idx = create_inode(path2->fs, &name, DirType);
if (!idx) reterr(INODE_ERR);
Inode * inode = fetchinode(path2->fs,idx);
if (!inode) {inode_dealloc(path2->fs,in);reterr(INODE_ERR);}
int i;
for (i = 0 ;i < DirectPtrsperInode;i++){
  if (!inode->direct[i]) break;
}

if (!inode->direct[i]){
inode->direct[i] = idx;
if (!save_inode(path2->fs, inode,idx)){
inode_dealloc(path2->fs, idx);
dealloc(inode);
reterr(INODE_ERR);
}
dealloc(inode);
return idx;
}
ptr block;
if (!inode->indirect){
block = allocbitmap(path2->fs, path2->fs->bitmap);
inode->indirect = block;
if (!save_inode(path2->fs, inode,idx)){
  inode_dealloc(path2->fs, idx);
  dealloc(inode);
  freebitmap(path2->fs, path2->fs->bitmap, block);
  reterr(INODE_ERR);
  }
}
  FSblock bl;
zero(&bl.data,BLOCK_SIZE);
bl.ptrs[0] = idx;
if (!dwrite(path2->fs->dd,&bl.data,block)){
inode->indirect = 0;
inode_dealloc(path2->fs, idx);
dealloc(inode);
freebitmap(path2->fs, path2->fs->bitmap, block);
reterr(INODE_ERR);
}
dealloc(inode);
return idx;

}

// TODO:


// TODO: Implement these two
internal i16 openfiles(Disk *dd) { return 0; }
internal void closeallfiles(Disk *dd) { return; }
```

### `OS_DEV/api/fs.h`

- 7,396 bytes; 229 lines; SHA-256 `d975cf3f141239b811549530d1b87aa33118d851c6b6f1fdd8f50c9842b4ac25`.

```c
/*  fs.h  */
#pragma once

/*Includes*/
#include "api.h"
#include "disk.h"
#include "stdoslib.h"
/*Includes*/
#ifndef _FS
#define _FS
/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;
/* Typedefinations */

/* MACROS */
#define public __attribute__((visibility("default")))
#define internal __attribute__((visibility("hidden")))
#define packed __attribute__((packed))
#define private static
/* MACROS */

/* Definations */
#define IP "127.0.0.1"
#define PORT 80
#define magic_str1 (0xfade)
#define magic_str2 (0xaa55)
#define Inodesperblock (16)
#define DirectPtrsperInode (8)
#define PtrsperBlock (256)
#define MAX_FS MAX_DD
#define MAX_FILE_NAME 10
#define MAX_PATH_LEN 256
#define VALID_VOCAB                                                            \
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-_/"
#define MAX_FILE_PER_DIR (DirectPtrsperInode + PtrsperBlock)
/* Definations */
typedef i16 ptr;
typedef i8 Bootsector[500];
enum e_type {
  InvalidType = 0x00,
  FileType = 0x01,
  DirType = 0x03
} packed;
typedef enum e_type FsType;

typedef i8 Bitmap;

/* Superblock 512B */
struct s_sb{
  Bootsector boot; // 500 bytes bootsector code         = 500 bytes
  i16 _;           // Reserved 2 bytes 0x00             = 2 bytes
  i16 blocks;      // No of Blocks                      = 2 bytes
  i16 inodes;      // No of Inodes                      = 2 bytes
  i16 inodeblocks; // No of Inode Blocks                = 2 bytes
  i16 magic[2];    // Magic string hex {0xfade,0xaa55}  = 4 bytes
} packed;          /*512 Bytes*/

typedef struct s_sb Suprblk;

/* FileSystem */
struct s_fs {
  i8 drive;         // Drive no  (Option TODO: DD can provide driveno)
  Disk *dd;         // Disk descriptor onto which fs mounted
  i8 *bitmap;       // Bitmap to check active and available inodes
  Suprblk metadata; // Metadata of superblock
} packed;

typedef struct s_fs Filesystem;

struct fname { // TODO: Null terminate the ext
  i8 name[8];  // Filename
  i8 ext[3];   // Extensions
} packed;

typedef struct fname Filename;

/* Inode 32B */
struct s_inode {
  i8 validtype;                   // Inode Type (Valid/File/Dir)  = 1 byte
  i16 size;                       // Size of file pointed by inode = 2 bytes
  Filename name;                  // 11 byte filename
  ptr indirect;                   // 2 byte indirect ptr
  ptr direct[DirectPtrsperInode]; //  2 * 8 = 16 bytes
} packed;

typedef struct s_inode Inode;

/* FSBLOCK 512B */
union u_block {  
  Suprblk super;  // To represent Metadata fof Filesystem
  i8 data[BLOCK_SIZE];  // Indicate a plain 512B buff
  ptr ptrs[PtrsperBlock]; // A ptr block (Block of ptrs)
  Inode inodes[Inodesperblock]; // An inode block 
} packed;

typedef union u_block FSblock;

struct s_file_info {
  i16 size;
  ptr idx;
} packed;
typedef struct s_file_info File_stat;

struct s_path {
  Filesystem *fs;
  Filename *target;
  struct s_Tok_ret *inter;   // Contains an s_Tok_ret array that holds the folders taht need to be traversed to reach the target 
} packed;

typedef struct s_path Path;

struct s_file_entry {
  ptr idx;
  Filename name;
  i16 size;
  FsType filetype;
} packed;
typedef struct s_file_entry File_entry;

struct s_ls {
  i16 count;
  File_entry *arr[];
} packed;
typedef struct s_ls Ls;

struct s_dir {
  Filesystem *fs;
  ptr idx;
  Filename name;
  Ls *entrys;
} packed;
typedef struct s_dir Dir;

struct s_file_meta {
  Time create, modify;
  i16 perm : 9;  // 3 bits required for rwx and 3 of such triplets required for owner,group,all 
  i16 size;
  Path *path;
  Ls *subdirs;
} packed;
typedef struct s_file_meta File_Metadata;

#ifndef FS_ 
#define FS_ 
extern public Filesystem *FileDescriptors[MAX_FS];
#endif

/* Function Signatures */
int main(int, char **);


/*   BITMAP  FXNS   */
internal Bitmap *mkbitmap(Filesystem *, i8);           // To generate bitmap
internal i16 allocbitmap(Filesystem *, Bitmap *);      // Allocate bitmap
internal void freebitmap(Filesystem *, Bitmap *, i16); // Free bitmap
/*   BITMAP  FXNS   */


/*   SHOW FXNS   */
internal void fsshow(Filesystem *);       // Details of Filesystem
internal void print_inodes(Filesystem *); // Print all available active inodes
internal void print_bitmap(Filesystem *); // Prints entire bitmap
internal void fstatshow(File_stat *);     // Displays fstat struct
internal void filename_show(Filename *);  // Displays Filename as dir or file
internal void show(void *, i8 *); // The public api that can parse the struct according to the string argument sent as the second argument
internal void show_path(Path *); // Prints a path 
internal void show_inode(Inode *);  // Prints an inode struct
internal void show_ls(Ls *); // TODO: A pritn fxn to display a LS struct
/*   SHOW FXNS   */


/*  INODE FXNS  */
internal Inode *fetchinode(Filesystem *, ptr); // Retrieve the ith inode
internal ptr create_inode(Filesystem *, Filename *, FsType); //  Creates an inode
internal ptr inode_alloc(Filesystem *);       // Helper fxn to create_inode
internal i8 inode_dealloc(Filesystem *, ptr); // Helper fxn to destroy_inode
internal ptr save_inode(Filesystem *, Inode *,ptr); // Write thew inode to disk, hekper to create_inode
internal ptr get_ptr(i8 *, Filesystem *); // Gets the ptr for a file
#define destroy_inode(f, p) inode_dealloc((Filesystem *)fs, (ptr)p); // Destroys a inode
/*  INODE FXNS  */


/*   FILESYSTEM FXNS  */
internal Filesystem *fsmount(i8);         // Mount the Fs
internal void fsunmount(Filesystem *);    // Unmount the fs;
internal File_stat *fsstat(Filesystem *, ptr); // File_stat struct of a file
/*   FILESYSTEM FXNS  */


/*   PATHS & FILENAME   */
internal i8 *filestr(Filename *); // Convert s_Filename to filename string
internal i8 validfname(Filename *,FsType); // Checks validity of Filename struct of FsType type
internal Filename *parse_name(i8 *); // Parses the filename string to a s_Filename struct
internal i8 *filetostr(Filename *);  // Converts a filename struct to a string literal
internal Filename *toggle_fname_case(Filename *, i8); // Change the case of the filename
internal Path *init_path(i8 *, Filesystem *); // Creates a path struct from a string
internal i8 *eval_path(i8 *); // Shortens a path into the simplest path
internal i8 validchar(i8);  // Checks whether a char is part of the valid langauge to be used in a filename
internal i8 set_perms(char *,char *); // TODO:
internal ptr path2inode(Path * p ); // Returns the ptr pointing to the Path target
/*   PATHS & FILENAME   */


/*  LS & DIR FXNS  */
internal Dir *open_dir(i8 *);  // FIXME:
internal ptr read_dir(Filesystem *, ptr, Filename *); // A helper fxn used by open dir to read a dir
internal Ls *listfiles(Filesystem *, Inode *); // Public api to be used as as the ls command
internal ptr search_subdir(Filesystem *, Inode *, i8 *); // Find like utility that returned the inode number of the file being searched for
internal ptr mkdirectory(i8 *);
/*  LS & DIR FXNS  */


/*   WIPERS  */
internal void wipe_fs(Filesystem *); // Wipes the Filesystem struct [Destructor]
internal void wipe_disk(Disk *);  // Wipes the disk [Destructor]
/*   WIPERS  */


/*   TODO   */
internal i16 openfiles(Disk *);         // YET to IMPLEM TODO:
internal void closeallfiles(Disk *);    // YET to IMPLEM TODO:
/*   TODO   */

/* Function Signatures */

#endif
```

### `OS_DEV/api/fs4disk.h`

- 266 bytes; 11 lines; SHA-256 `29036d58c0fa8fea51086c47f35004379e8fd8c4de4068d6e440bc4e842f911c`.

```c
#ifndef FS4DISK
#define FS4DISK
#define internal __attribute__((visibility("hidden")))
typedef struct s_fs Filesystem;
typedef struct s_disk Disk;
typedef unsigned char i8;
typedef i8 Bootsector[500];

internal Filesystem *fsformat(Disk *, Bootsector *,i8);
#endif

```

### `OS_DEV/api/Makefile`

- 638 bytes; 33 lines; SHA-256 `6f24231030031302d7d7db249fdca76a93346f60e90d9befb42cb19a0fee9982`.

```text
flags=-O2 -std=c2x -I. -g
ldflags=-ldl -shared -fPIC
objects = api.o disk.o stdoslib.o fs.o
CFLAGS = 
.PHONY: all clean

all: clean api.so util

api.so: $(objects)
	gcc $(flags) $(CFLAGS) $(ldflags)  $^ -o $@

api.o: api.c api.h os.h
	gcc $(flags) $(CFLAGS) -fPIC -c $<

disk.o: disk.c disk.h
	gcc $(flags) $(CFLAGS) -fPIC -c $<

stdoslib.o: stdoslib.c stdoslib.h
	gcc $(flags) $(CFLAGS) -fPIC -c $<

fs.o: fs.c fs4disk.h fs.h
	gcc $(flags) $(CFLAGS) -fPIC -c $<

util.o : util.c
	gcc $(flags) $(CFLAGS) -fPIC -c $<

util: util.o api.o disk.o stdoslib.o fs.o
	gcc $(flags) $(CFLAGS) $^ -o $@
	mv -f util ../util

clean:
	rm -rf *.o *.so

```

### `OS_DEV/api/os.h`

- 1,464 bytes; 48 lines; SHA-256 `7beddb1923e1834a1de15b95fe3e9146a9c4f1c0f8c10c4430b5d931ae2235be`.

```c
/* os.h */
#pragma once
#include "fs.h"
#include "stdoslib.h"
/* Defines */
#define public __attribute__((visibility("default")))
#define internal __attribute__((visibility("hidden")))
#define private static
#define ERR_BUF_SIZE 10
/* Defines */


/* Typedefs */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;
/* Typedefs */

/* Error Number Implem */
#ifndef ERR_GLOBAL
#define ERR_GLOBAL
extern public i8 err_number;
extern public i8 INIT_FLAG;
#endif
#define reterr(x) do {  \
    err_number = (x); \
    return (x);       \
    } while (0);      
#define throw() return 0
#define seterr(x)do {err_number = (x);} while(0)
/* Error Number Implem */


/* Error Number defs */
enum{NO_ERR,BAD_FD,IO_ERR,CLOSED_FD,NO_INIT_ERR,BUFF_OVRFLW,NOT_MOUNT_ERR,DISK_IO_ERR,BUSY_ERR,MEM_ERR,BAD_ARG,BAD_FILE_NAME,INODE_ERR,LIMIT_ERR,NET_ERR,BAD_DIR,TYPE_ERR,PATH_ERR,FILE_NOT_FOUND} public;
/* Error Number defs */

/*Function Signatures */
public i8 write_byte(i8, i8); /* Writes a singular byte to a fd */
public i8 read_byte(i8); /* Reads a singular byte from a fd */
public void init(); /* Initialises some functionalities */
public void dinit(); /* Initialises the disk/drive*/
public i8 get_errno();  /* Returns the Err_Number */
public void print_err();  /* Prints Err_Number with Description */
public void print_err_buff();  /* Print our last ERR_BUFF_SIZE errors that occured */

/* Function Signatures */
```

### `OS_DEV/api/stdoslib.c`

- 16,880 bytes; 741 lines; SHA-256 `3de07cd639f05506a982a20e8d37fde8d1607cea678956048ba1c447e3372da2`.

```c
/* stdoslib.c */
#include "stdoslib.h"

extern void * DEALLOCATOR[];
extern i32 ALLOCED_OBJ;

public i16 _copyn(i8 *a,i8 *b,i16 n,i8 z){
if (!a || !b) return 0;
if (z==1) {
    i16 t = n;
    for (;n;n--,a++,b++) *a = *b;
    return t;}
else{
i16 t = 0;
for (;n && *b != '\0';n--,a++,b++,t++)*a = *b;
*a = '\0';
return (i16)t;
}
}

void print_hex(void *str, i32 n) {
i32 i, j;
i8 *data = (i8*)str;
for (i = 0; i < n; i += 16) {
for (j = 0; j < 16; j++) {
    if (i + j < n) printf("0x%02hhX ", data[i + j]);
    else printf("     "); }
printf(" ");
for (j = 0; j < 16 && i + j < n; j++) {
    i8 c = data[i + j];
    printf("%c", (c >= 32 && c <= 126) ? c : '.');}
printf("\n");
}}


public i16 _copy(i8 *a,i8 *b){
if (!a || !b) return 0;
i8 *p = a;
for (;*b != '\0';a++,b++) {*a = *b;}
*a = '\0';
return (i16)(a-p);
}

public void _fill (i8*a,i16 l,i8 hx){
if (!a) return;
for (;l;a++,l--) *a = hx;
}

public void print_bytes(void *ptr, i32 size) {
    if (!ptr)return;
    i8 *p = ptr;
    for (i32 i = 0; i < size; i++) {
        printf("%02X ", p[i]);   
        if ((i + 1) % 16 == 0)  
            printf("\n");
    }
    printf("\n");
}

public i16 ceil_div(i16 a,i16 b){
return (!a % b) ? (i16)a/b : ((i16)a/b) + 1;
}
public i16 floor_div(i16 a,i16 b){
return (i16)a/b;
}

public i8 _getbit(i8 * a,i16 n){
return (((1 << n) & *a) >> n );
}
public void _setbit(i8 * a,i16 n){
*a |= (1 << n);
}
public void _unsetbit(i8 * a,i16 n){
*a &= (~(1 << n)) ;
}
public void _flipbit(i8 *a,i16 n){
*a ^= (1 << n) ;
}



public i8* concat(i8*a,i8*b){
static i8 buff[512];
strcopy(buff,a);
if (len(a)+len(b) >= 512) return 0;
strcopy(&buff[len(a)],b);
buff[len(buff)] = '\0';
return buff;
}

public i8 getbit(i8 *str,i16 idx){
i16 bytes_move;
i8 bits_move;
bytes_move = (i16)idx/8;
bits_move = idx % 8;
void * mem = (void *)(str+bytes_move);
i8 bit = _getbit((i8*)mem,bits_move);
return bit;
}

public void setbit(i8 *str,i16 idx){
i16 bytes_move;
i8 bits_move;
bytes_move = (i16)idx/8;
bits_move = idx % 8;
void * mem = (void *)(str+bytes_move);
_setbit((i8*)mem,bits_move);
}

public void unsetbit(i8 *str,i16 idx){
i16 bytes_move;
i8 bits_move;
bytes_move = (i16)idx/8;
bits_move = idx % 8;
void * mem = (void *)(str+bytes_move);
_unsetbit((i8*)mem,bits_move);
}

public void flipbit(i8 *str,i16 idx){
i16 bytes_move;
i8 bits_move;
bytes_move = (i16)idx/8;
bits_move = idx % 8;
void * mem = (void *)(str+bytes_move);
_flipbit((i8*)mem,bits_move);
}

public double precision(double x,i8 n){
    i64 t = 1;
    for (int i = 0;i< n;i++) t*= 10;
    i64 l = x * t;
    x = (double)l / t;
return x;
}

public i32 ipaddr(i8* s){
i8 a[4] = {0},*p,c = 0;
i32 ret;
for (p = s;*p;p++){
if (*p == '.' || *p == '-' || *p == ':') c++;
else{
a[c] *= 10;
a[c] += *p - '0';
}}
ret = (a[3] << 24) | (a[2] << 16) | (a[1] << 8) | a[0];
return ret;
}

public i8* ipstr(i32 addr){
i8 *buff = (i8*)alloc(16);
zero(buff,16);
i8 a[4];
a[0] = (addr & 0xff000000) >> 24;
a[1] = (addr & 0x00ff0000) >> 16;
a[2] = (addr & 0x0000ff00) >> 8;
a[3] = (addr & 0x000000ff);
snprintf((char*)buff, 16, "%u.%u.%u.%u", a[3], a[2], a[1], a[0]);
return buff;
}

public i16 endian16(i16 x){
i16 a,b,c;
a = x & 0x00ff;
b = (x & 0xff00) >> 8;
c = (a << 8) | b;
return c;
}

public i32 endian32(i32 x){
i32 a,b,c;
a = endian16(x & 0x0000ffff);
b = endian16((x & 0xffff0000) >> 16);
c = (a << 16) | b;
return c;
}

public i64 endian64(i64 x){
i64 a,b,c;
a = endian32(x & 0x00000000ffffffffULL);
b = endian32((x & 0xffffffff00000000ULL) >> 32);
c = (a << 32) | b;
return c;
}

public i16 net_port(i16 x){
return endian16(x);
}


public Vector * Vector_init(void* _,...){
va_list args;
va_start(args,_);
void * data = va_arg(args,void*);
i32 sz = va_arg(args,i32);

Vector * v = (Vector*)alloc(sizeof(Vector));
if (!v) return (Vector *)0;
v->l = 0;
v->cap = 2;
v->type = sz * 8;
v->append = v_append;
v->pop = V_pop;
v->iterator = Iterator_init;
v->data = (void **)alloc(sizeof(void *) * v->cap);
if (!v->data) {dealloc(v);return (Vector*)0;}
v->data[v->l++] = data;
return v;
}

public void v_append(struct s_vector * v,void * data){
if (v->l < v->cap){
v->data[v->l++] = data;
}else{
v->cap *= 2;
void ** temp = realloc(v->data,v->cap * v->type);
v->data = temp;
v->data[v->l++] = data;
}
}

public void V_pop(struct s_vector * v){
v->l = (v->l)?--v->l:v->l;
v->data[v->l]= NULL;
}

Iterator * Iterator_init(struct s_vector* v){
Iterator * iter = (Iterator *)alloc(sizeof(Iterator));
if (!iter) return (Iterator*)0;
iter->i = 0;
iter->l = v->l;
iter->type = v->type;
iter->next = next;
iter->data = v->data;
return iter;
}

void* next(Iterator* iter){
return (iter->i < iter->l)?iter->data[iter->i++]:(void*)0;
}

public double _pow(double x,int y){
if (x == 0 || x == 1) return x;
if (y == 0) return 1;
double ret = 1;
if (y < 0){
y *= -1;
for (int i = 0 ; i < y; i++) ret *= (double)(1/x);
}
else{
for (int i = 0 ; i < y ; i++) ret *= (double)x;
}
return ret;
}


public i8 _stoi8(i8*s){
if (!s) return 0;
i8 l = len(s);
i8 ret = 0;
for (i8 i = 0 ;i < l;i++){
if (s[i] >= '0' && s[i] <= '9') ret += (s[i] - '0') * _pow(10,l-i-1);
else if (s[i] == '+' || s[i] == ',' || s[i] == '_') continue;
else return 0;
}
return ret;
}

public i16 _stoi16(i8*s){
if (!s) return 0;
i8 l = len(s);
i16 ret = 0;
for (i8 i = 0 ;i < l;i++){
if (s[i] >= '0' && s[i] <= '9') ret += (s[i] - '0') * _pow(10,l-i-1);
else if (s[i] == '+' || s[i] == ',' || s[i] == '_') continue;
else return 0;
}
return ret;
}

public i32 _stoi32(i8*s){
if (!s) return 0;
i8 l = len(s);
i32 ret = 0;
for (i8 i = 0 ;i < l;i++){
if (s[i] >= '0' && s[i] <= '9') ret += (s[i] - '0') * _pow(10,l-i-1);
else if (s[i] == '+' || s[i] == ',' || s[i] == '_') continue;
else return 0;
}
return ret;
}

public i64 _stoi64(i8*s){
if (!s) return 0;
i8 l = len(s);
i64 ret = 0;
for (i8 i = 0 ;i < l;i++){
if (s[i] >= '0' && s[i] <= '9') ret += (s[i] - '0') * _pow(10,l-i-1);
else if (s[i] == '+' || s[i] == ',' || s[i] == '_') continue;
else return 0;
}
return ret;
}

public int _stoi(i8*s){
if (!s) return 0;
i8 l = len(s);
i8 flag = 0;
int ret = 0;
for (i8 i = 0 ;i < l;i++){
if (s[i]==' ' && !flag){continue;}
else if (s[i] >= '0' && s[i] <= '9') {ret += (s[i] - '0') * _pow(10,l-i-1);flag = 1;}
else if (s[i] == ',' || s[i] == '_'){continue;}
else if (s[i] == '+' && !flag){continue;}
else if (s[i] == '+' && flag){return __INT32_MAX__;}
else if (s[i] == '-' && !flag){ret *= -1;}
else if (s[i] == '-' && flag){return __INT32_MAX__;}
else return 0;
}
return ret;
}

public Tuple * Tuple_init(void* _ ,...){
va_list args;
va_start(args,_);
Tuple * t = (Tuple*)alloc(sizeof(Tuple));
if (!t) return(Tuple*)0;
t->sz = 0;
t->cap = 0;
t->add = t_add;
void * x;
while ((x = va_arg(args,void*))){
t->add(t,x);
}
return t;
}

public void t_add(Tuple* t,void* data){

if (((Tuple *)t)->sz == ((Tuple*)t)->cap){
((Tuple*)t)->data = realloc(((Tuple*)t)->data,((Tuple*)t)->cap*2);
((Tuple*)t)->cap = sizeof(Tuple) * 2;
}
((Tuple*)t)->data[((Tuple*)t)->sz++] = data;
}


public i64 ticks_elapsed(){
i32 l,h;
__asm__ volatile(
"rdtsc":"=a"(l),"=d"(h)
);
return ((((i64)h) << 32) | l);
}

public i64 tick_freq(){
i64 b = ticks_elapsed();
sleep(1);
i64 a = ticks_elapsed();
return a - b;
}

public i64 seconds_elapsed(){
return ticks_elapsed() / tick_freq();
}

public Time * curr_time(){
i64 t = seconds_elapsed();
Time * ts = (Time *)alloc(sizeof(Time));
if (!ts) return (Time *)0;
ts->minutes = (i16)(t / 60);
ts->hours = (i16)(t / 3600);
ts->seconds = t % 60;
ts->minutes %= 60;
ts->days = (i16)(ts->hours / 24);
ts->hours %= 60;
ts->weeks = (i8)ts->days / 7;
ts->month = (ts->days <= 31)?1:(ts->days <= 59)?2:(ts->days <= 90)?3:(ts->days <= 120)?4:(ts->days <= 151)?5:(ts->days <= 181)?6:(ts->days <= 212)?7:(ts->days <= 243)?8:(ts->days <= 273)?9:(ts->days <= 304)?10:(ts->days <= 334)?11:(ts->days <= 365)?12:0;
ts->weekday = (i8)ts->days % 7;
ts->hours %= 24;
ts->years = (i16)ts->days / 365;
ts->days %= 365;
ts->date_of_month = (ts->days <= 31)?ts->days:(ts->days <= 59)?ts->days - 31:(ts->days <= 90)?ts->days - 59:(ts->days <= 120)?ts->days - 90:(ts->days <= 151)?ts->days - 120:(ts->days <= 181)?6:(ts->days <= 212)?ts->days - 181:(ts->days <= 243)?ts->days - 212:(ts->days <= 273)?ts->days - 243:(ts->days <= 304)?ts->days - 273:(ts->days <= 334)?ts->days - 304:(ts->days <= 365)?ts->days - 334:0;
return ts;
}

public i8* fmttime(Time * ts){
if (!ts) ts = curr_time();
i8* buff = (i8*)alloc(50);
if (!buff) return (i8*)0;
snprintf((char *)buff,49,"%s, %.02hu:%.02hu:%.02hu , %.02hu %s,%.04hu",(ts->weekday == 0)?"Monday":(ts->weekday ==1)?"Tuesday":(ts->weekday == 2)?"Wednesday":(ts->weekday == 3)?"Thursday":(ts->weekday == 4)?"Friday":(ts->weekday == 5)?"Saturday":(ts->weekday == 6)?"Sunday":"INVALID",ts->hours,ts->minutes,ts->seconds,ts->date_of_month,(ts->month == 1)?"January":(ts->month == 2)?"February":(ts->month == 3)?"March":(ts->month == 4)?"April":(ts->month == 5)?"May":(ts->month == 6)?"June":(ts->month == 7)?"July":(ts->month == 8)?"August":(ts->month == 9)?"September":(ts->month == 10)?"October":(ts->month == 11)?"November":(ts->month == 12)?"December":"INVALID",ts->years);
return buff;
}

public i8* strchar(i8* s,i8 ch){
if (!*s) return (i8*)0;
i8* p = s;
while(*p){
if (*p == ch) return p;
p++;
}
return (i8*)0;
}

public s16 strcharidx(i8* s,i8 ch){
if (!*s) return (s16)-1;
i8* p = s;
while(*p){
if (*p == ch) return p - s;
p++;
}
return (s16)-1;
}


public i8* strstrs(i8* s,i8* str){
if (!*s || !*str) return (i8*)0;
i8 * p = s,*q;
while (*p){
q = str;
if (*s == *p){
i8 * m = p,*n = q;
i8 f = 1; 
while (f && *m && *n) {
    if (*m != *n) {f = 0;}
    m++;
    n++;
}
if (f){return p;}
}
p++;
}
return (i8*)0;
}

public s16 strstrsidx(i8* s,i8* str){
if (!*s || !*str) return (s16)-1;
i8 * p = s,*q;
while (*p){
q = str;
if (*s == *p){
i8 * m = p,*n = q;
i8 f = 1; 
while (f && *m && *n) {
    if (*m != *n) {f = 0;}
    m++;
    n++;
}
if (f){return p - s;}
}
p++;
}
return (s16)-1;
}


public void print_s_Tok_ret(struct s_Tok_ret* x){
printf("[");
for (int i = 0 ; i < x->n;i++){
printf("%s ",x->ret[i]);
if (i != x->n-1) printf(",");
}
printf("]");
}


public struct s_Tok_ret* tokenise(i8* str, i8 ch) {
    if (!str) return (struct s_Tok_ret*)0;
    struct s_Tok_ret *res = (struct s_Tok_ret*)alloc(sizeof(struct s_Tok_ret));
    if (!res) return (struct s_Tok_ret*)0;
    i16 capacity = 16;
    res->ret = (i8**)alloc(capacity * sizeof(i8*));
    if (!res->ret) {
        free(res);
        return (struct s_Tok_ret*)0;
    }
    i8* p = str,* start = p;
    i16 k = 0;
    while (*p) {
        if (*p == ch) {
            if (p - start > 0) {
                if (k >= capacity) {
                    capacity *= 2;
                    i8** new_ret = (i8**)realloc(res->ret, capacity * sizeof(i8*));
                    if (!new_ret) {
                        for (i16 i = 0; i < k; i++) free(res->ret[i]);
                        free(res->ret);
                        free(res);
                        return (struct s_Tok_ret*)0;
                    }
                    res->ret = new_ret;
                }
                res->ret[k] = (i8*)alloc((int)(p - start + 1));
                if (!res->ret[k]) {
                    for (i16 i = 0; i < k; i++) free(res->ret[i]);
                    free(res->ret);
                    free(res);
                    return (struct s_Tok_ret*)0;
                }
                memcopy(res->ret[k], start, p - start);
                res->ret[k][p - start] = '\0';
                k++;
            }
            start = p + 1;
            p++;
        } else {
            p++;
        }
    }
    if (p != start && p - start > 0) {
        if (k >= capacity) {
            capacity++;
            i8** new_ret = (i8**)realloc(res->ret, capacity * sizeof(i8*));
            if (!new_ret) {
                for (i16 i = 0; i < k; i++) free(res->ret[i]);
                free(res->ret);
                free(res);
                return (struct s_Tok_ret*)0;
            }
            res->ret = new_ret;
        }
        res->ret[k] = (i8*)alloc((int)(p - start + 1));
        if (!res->ret[k]) {
            for (i16 i = 0; i < k; i++) free(res->ret[i]);
            free(res->ret);
            free(res);
            return (struct s_Tok_ret*)0;
        }
        memcopy(res->ret[k], start, p - start);
        res->ret[k][p - start] = '\0';
        k++;
    }
    res->ret[k] = (i8*)0;
    res->n = k;
    return res;
}

public void FINALISE(){
    for (i32 i = ALLOCED_OBJ-1;i > -1;i--){
        if (DEALLOCATOR[i]) dealloc(DEALLOCATOR[i]);
        else ++i;
    }
}

public i8 hex2ascii(i8* s){
i8 t = len(s) - 1;
i8 ret=0,k=1;
for (int i = t; i > -1 ;i--){
if (s[i] >= 'A' && s[i] <= 'F'){ret += ((s[i] -'A'+10) * k);}
else if(s[i] >= 'a' && s[i] <= 'f'){ret += ((s[i] -'a'+10) * k);}
else{ ret += ((s[i] - '0') * k);}
k *= 16;
}
return ret;
}

public i8* ascii2hex(i8 x){
if (!x) return (i8*)0;
i8* ret = (i8*)alloc(3);
*ret = *(ret+1) = *(ret+2) = 0;
if (!ret) return (i8*)0;
while (x > 16) {
i8 rem = x % 16;
if (rem > 9) ret[1] = 'A' + (rem-10);
else ret[1] = '0' + rem;
x /= 16;
}
return ret;
}


public i16 c_freq(i8* s,i8 ch){
i16 ret = 0;
while (*s != 0){
    if (*s == ch) ret++;
    s++;
}
return ret;
}

public i8 _memcomp(i8* a,i8* b,i16 n){
for(;n;n--,a++,b++) if (*a != *b) return 0;
return 1;
}

public i16 s_freq(i8* p,i8* q){
i16 ret = 0;
while (*p != 0){
    if (strcomp(p,q)==0) ret++;
    p++;
}
return ret;
}

public i8* toupprn(i8* s,i16 n){
if (!s) return (i8*)0;
i8 * ret = (i8*)alloc(n);
if (!ret) return (i8*)0;
for (i16 i = 0; i < n;i++){
if (s[i] >= 'a' && s[i] <= 'z') ret[i] =s[i]- 32;
else ret[i] = s[i];
}
return ret;    
}
public i8* tolwrn(i8* s,i16 n){
if (!s) return (i8*)0;
i8 * ret = (i8*)alloc(n);
if (!ret) return (i8*)0;
for (i16 i = 0; i < n;i++){
if (s[i] >= 'A' && s[i] <= 'Z') ret[i] = s[i]+ 32;
else ret[i] = s[i];
}
return ret;
}

public i8* touppr(i8* s){
if (!s) return (i8*)0;
i8 * ret = (i8*)alloc(len(s));
if (!ret) return (i8*)0;
for (i16 i = 0; s[i] != '\0';i++){
if (s[i] >= 'a' && s[i] <= 'z') ret[i] += 32;
else ret[i] = s[i];
}
return ret;
}


public i8* tolwr(i8* s){
if (!s) return (i8*)0;
i8 * ret = (i8*)alloc(len(s));
if (!ret) return (i8*)0;
for (i16 i = 0; s[i] != '\0';i++){
if (s[i] >= 'A' && s[i] <= 'Z') ret[i] -= 32;
else ret[i] = s[i];
}
return ret;
}

public i8 isalphabetic(i8* s){
for (int i = 0; s[i] != '\0';i++) if (s[i] >= '0' && s[i] <= '9') return 0;
return 1;
}
public i8 isnumeric(i8* s){
i8 c_e = 0,c_dec = 0,c_sign = 0;
for (int i = 0 ; s[i] != '\0';i++){
if (i == 0 && s[i] == '-' || s[i] == '+') {c_sign += 1;continue;}
else if(c_sign > 2 && c_e == 0) return 0;
else if (s[i] == ',') continue;
else if (s[i] == 'e' || s[i] == 'E'){
if (c_e > 1) return 0;
else c_e += 1;
} 
else if (s[i] == '.'){
if (c_dec > 1) return 0;
else c_dec += 1;
}
else if ((s[i] >= 'a' && s[i] <= 'z') || (s[i] >= 'A' && s[i] <= 'Z')) return 0;
}
return 1;
}

public i8 flip_byte(i8 ch){
return ~ch;
}

public i8* invert_bits(i8 * s,i32 n){
i8 * ret = (i8*)alloc(n);
if (!ret) return (i8*)0;
for (i32 i = 0;i < n;i++) ret[i] = flip_byte(s[i]);
return ret;
}


public i8* find_chr(char *s,char c){
for (i8* p = (i8 *)s; *p ;p++){
    if (*p == c){return p;}
}
return 0;
}
public i8* find_chrr(char *s,char c){
for (int i = len(s) - 1;i >= 0 ; i--){
    if (s[i] == c) return (i8 *)s + i;
}
return 0;
}


public void freeall(void * a,...){
va_list args;
va_start(args,a);
void * ptr = a;
while (ptr) {
free(ptr);
ptr = va_arg(args, void *);
}
va_end(args);
}


public boolean is_alphanumeric(char * str) {
for (int i =0 ; str[i] ; i ++) {
if ((str[i] >= 'A' && str[i] <= 'Z') || (str[i] >= 'a' && str[i] <= 'z') || (str[i] >= '0' && str[i] <= '9') || str[i] == '.' || str[i] == '_' || str[i] == '-' || str[i] == ';' || str[i] == ':' || str[i] == '/' || str[i] == '\\' || str[i] == '\'' || str[i] == '\"' || str[i] == '(' || str[i] == ')' || str[i] == '[' || str[i] == ']' || str[i] == '<' || str[i] == '>') continue;
else return false;
}
return true;
}

public boolean is_numeric(char * str) {
int cdot = 2;
for (int i =0 ; str[i] ; i ++) {
if (str[i] == '.') cdot--;
if (((str[i] >= '0' && str[i] <= '9') || str[i] == '.') && cdot) continue;
else return false;
}
return true;
}

public boolean is_alphabetic(char * str) {
for (int i =0 ; str[i] ; i ++) {
if ((str[i] >= 'A' && str[i] <= 'Z') || (str[i] >= 'a' && str[i] <= 'z')) continue;
else return false;
}
return true;
}


public Type assert_type(char * str) {
if (len(str) == 1 || str[0] == '\'') return t_char;
if (is_numeric(str)){
    if (!freq(str, '.')) return t_int;
    else return t_float;
}   
if (strcomp(str, "true") == 0 || strcomp(str, "True") == 0 || strcomp(str, "false") == 0 || strcomp(str, "False") == 0) return t_bool;
return t_charptr;
}

public void* clone(void * struct_,int sz){
void * p = malloc(sz);
memcopy(p, struct_, sz);
return p;
}

```

### `OS_DEV/api/stdoslib.h`

- 49,709 bytes; 981 lines; SHA-256 `af69d845c06978aa55754882e964b6167a8e6fd400efa0cb7aa2f6791903d930`.

```c
/* stdoslib.h */
#pragma once
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#ifndef MAX_OBJECTS
#define MAX_OBJECTS 2000
#endif
/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;
typedef unsigned char u8;
typedef unsigned short u16;
typedef unsigned int u32;
typedef unsigned long u64;
typedef signed char s8;
typedef signed short s16;
typedef signed int s32;
typedef signed long s64;
typedef float f32;
typedef double f64;
typedef unsigned char byte;
typedef unsigned char boolean;
/* Typedefinations */
/* MACROS */
#define true 1
#define True 1
#define false 0
#define False 0
#define I8_MAX 256
#define I8_MIN 0
#define I16_MAX 65536
#define I16_MIN 0
#define I32_MAX 4294967296
#define I32_MIN 0
#define I64_MAX 18446744073709551616
#define I64_MIN 0
#define S8_MAX 127
#define S8_MIN -128
#define S16_MAX 32767
#define S16_MIN -32768
#define S32_MAX 2147483647
#define S32_MIN -2147483648
#define S64_MAX 9223372036854775807
#define S64_MIN -9223372036854775808
#define BUFF256 256
#define BUFF512 512
#define BUFF1024 1024
#define BUFF2048 2048
#define BUFF4096 4096
#define BUFF8192 8192
#define KiB 1024
#define KB 1000
#define MiB 1048576
#define MB 1000000
#define GiB 1073741824
#define GB 1000000000
#define ERR_STR "Error %d:[%s;%d]: %s\n"
#define public __attribute__((visibility("default")))
#define internal __attribute__((visibility("hidden")))
#define constructor __attribute__((constructor))
#define private static
#define packed __attribute__((packed))
#define FREE(a, ...) freeall(a, __VA_ARGS__, NULL)
typedef __builtin_va_list va_list;
#define va_start(ap, last) __builtin_va_start(ap, last)
#define va_arg(ap, type) __builtin_va_arg(ap, type)
#define va_end(ap) __builtin_va_end(ap)
#define trash(arg, ...) ((void)0)
#define use(a) ((void)(a))

typedef enum Type { t_char, t_int, t_float, t_charptr, t_bool } Type;

#define alloc(size)                                                            \
  malloc((int)size) // A malloc hook that may be in future might be modified
#define dealloc(ptr)                                                           \
  free(ptr) // A free hook that may be in future might be modified
#define fill(dest, len, byte)                                                  \
  _fill((i8 *)dest, len,                                                       \
        (i8)byte) // Populates len bytes of dest with byte provided
#define strcopy(dest, src)                                                     \
  _copy((dest), (src)) // A string copy that copies from
#define copy(dest, src, len)                                                   \
  _copyn((i8 *)(dest), (i8 *)(src), (len),                                     \
         1) // Copies len bytes from src to dest
#define strncopy(dest, src, len)                                               \
  _copyn((src), (dest), (len),                                                 \
         0) // Copies len bytes from src to dest if '\0' not encountered
#define memcopy(dest, src, len)                                                \
  _copyn((i8 *)(dest), (i8 *)(src), (len),                                     \
         1) // Copies len bytes from src to dest
#define kprintf(format, args...)                                               \
  printf(format "\n", args) // A placeholder for Kernel printf
#define zero(src, len) _fill((i8 *)src, len, 0) // Zeros out len bytes in src
#define memcomp(mem1, mem2, len)                                               \
  _memcomp((i8 *)mem1, (i8 *)mem2,                                             \
           (i16)len) // Compares two memory locations for len bytes
#define strcomp(s1, s2)                                                        \
  _strcomp((i8 *)(s1), (i8 *)(s2)) // Compares two strings for lexical ordering
#define freq(x, y)                                                             \
  _Generic((y),                                                                \
      i8 *: s_freq,                                                            \
      i8: c_freq,                                                              \
      char: c_freq,                                                            \
      char *: s_freq,                                                          \
      int: c_freq)((i8 *)x, y) // A macro for returning the count of occurence
                               // of an elem in a string
private
signed short _strcomp(i8 *, i8 *); // Compares two strings for lexical ordering
#define new(NAME, ...)                                                         \
  NAME##_init((void *)0, __VA_ARGS__,                                          \
              NULL) // A macro for calling a constructor of type NAME_init

// A small strict compare macro for primitve types ONLY (===)
#define compare(x, y) _compare((x), (y)) && ((x) == (y))
#define _compare(x, y)                                                         \
  _Generic((x),                                                                \
      signed char: _Generic((y),                                               \
          signed char: 1,                                                      \
          default: 0) unsigned char: _Generic((y),                             \
          unsigned char: 1,                                                    \
          default: 0) unsigned short: _Generic((y),                            \
          unsigned short: 1,                                                   \
          default: 0) signed short: _Generic((y),                              \
          signed short: 1,                                                     \
          default: 0) unsigned int: _Generic((y),                              \
          unsigned int: 1,                                                     \
          default: 0) signed int: _Generic((y),                                \
          signed int: 1,                                                       \
          default: 0) unsigned long: _Generic((y),                             \
          unsigned long: 1,                                                    \
          default: 0) signed long: _Generic((y),                               \
          signed long: 1,                                                      \
          default: 0) float: _Generic((y),                                     \
          float: 1,                                                            \
          default: 0) double: _Generic((y), double: 1, default: 0))

// An Iterator class to iterate over the iterable
struct s_iter {
  i32 i, l, type;
  void **data;
  void *(*next)(struct s_iter *);
};
typedef struct s_iter Iterator;

// A variable length array class
struct s_vector {
  i32 l, cap;
  i32 type;
  void **data;
  void (*append)(struct s_vector *, void *);
  void (*pop)(struct s_vector *);
  Iterator *(*iterator)(struct s_vector *);
};
typedef struct s_vector Vector;

// A fixed length tuple implementation
struct s_tuple {
  i16 sz, cap;
  void (*add)(struct s_tuple *, void *);
  void **data;
};
typedef struct s_tuple Tuple;

// Time struct
struct s_time {
  i16 seconds;
  i16 minutes;
  i16 hours;
  i16 days;
  i16 date_of_month;
  i8 weeks;
  i8 weekday;
  i8 month;
  i16 years;
} packed;
typedef struct s_time Time;

// Boilerplate for sort api
#define DEFINE_NUM_SORT(TYPE, NAME)                                            \
  static inline void NAME(TYPE *arr, i16 n, i8 asc) {                          \
    if (n < 2)                                                                 \
      return;                                                                  \
    i16 mid = n / 2;                                                           \
    TYPE *left = (TYPE *)alloc(mid * sizeof(TYPE));                            \
    TYPE *right = (TYPE *)alloc((n - mid) * sizeof(TYPE));                     \
    for (i16 i = 0; i < mid; i++)                                              \
      left[i] = arr[i];                                                        \
    for (i16 i = mid; i < n; i++)                                              \
      right[i - mid] = arr[i];                                                 \
    NAME(left, mid, asc);                                                      \
    NAME(right, n - mid, asc);                                                 \
    i16 i = 0, j = 0, k = 0;                                                   \
    while (i < mid && j < n - mid) {                                           \
      if (!asc ? (left[i] <= right[j]) : (left[i] >= right[j]))                \
        arr[k++] = left[i++];                                                  \
      else                                                                     \
        arr[k++] = right[j++];                                                 \
    }                                                                          \
    while (i < mid)                                                            \
      arr[k++] = left[i++];                                                    \
    while (j < n - mid)                                                        \
      arr[k++] = right[j++];                                                   \
    dealloc(left);                                                             \
    dealloc(right);                                                            \
  }

// Boiler plate for string sort api
#define DEFINE_STRING_SORT(TYPE, NAME)                                         \
  static inline void NAME(TYPE **arr, i16 n, i8 asc) {                         \
    if (n < 2)                                                                 \
      return;                                                                  \
    i16 mid = n / 2;                                                           \
    TYPE **left = (TYPE **)alloc(mid * sizeof(TYPE *));                        \
    TYPE **right = (TYPE **)alloc((n - mid) * sizeof(TYPE *));                 \
    for (i16 i = 0; i < mid; i++)                                              \
      left[i] = arr[i];                                                        \
    for (i16 i = mid; i < n; i++)                                              \
      right[i - mid] = arr[i];                                                 \
    NAME(left, mid, asc);                                                      \
    NAME(right, n - mid, asc);                                                 \
    i16 i = 0, j = 0, k = 0;                                                   \
    while (i < mid && j < n - mid) {                                           \
      if (!asc ? (strcomp(left[i], right[j]) <= 0)                             \
               : (strcomp(left[i], right[j]) >= 0))                            \
        arr[k++] = left[i++];                                                  \
      else                                                                     \
        arr[k++] = right[j++];                                                 \
    }                                                                          \
    while (i < mid)                                                            \
      arr[k++] = left[i++];                                                    \
    while (j < n - mid)                                                        \
      arr[k++] = right[j++];                                                   \
    dealloc(left);                                                             \
    dealloc(right);                                                            \
  }

// Boilerplate for minimum of a variadic number of strings
#define DEFINE_MIN_STR(TYPE, name)                                             \
  static inline TYPE *name(TYPE *X, ...) {                                     \
    va_list args;                                                              \
    va_start(args, X);                                                         \
    TYPE *next;                                                                \
    TYPE *min = X;                                                             \
    while ((next = va_arg(args, TYPE *))) {                                    \
      if (strcomp(next, min) == -1)                                            \
        min = next;                                                            \
    }                                                                          \
    va_end(args);                                                              \
    return min;                                                                \
  }

// Boilerplate for maximum of a variadic number of strings
#define DEFINE_MAX_STR(TYPE, name)                                             \
  static inline TYPE *name(TYPE *X, ...) {                                     \
    va_list args;                                                              \
    va_start(args, X);                                                         \
    TYPE *next;                                                                \
    TYPE *max = X;                                                             \
    while ((next = va_arg(args, TYPE *))) {                                    \
      if (strcomp(next, max) == 1)                                             \
        max = next;                                                            \
    }                                                                          \
    va_end(args);                                                              \
    return max;                                                                \
  }

// A macro for finding minimum in a variadic argument list
#define DEFINE_MIN(TYPE, name)                                                 \
  static inline TYPE name(TYPE X, ...) {                                       \
    va_list args;                                                              \
    va_start(args, X);                                                         \
    TYPE next;                                                                 \
    TYPE min = X;                                                              \
    while ((next = va_arg(args, TYPE))) {                                      \
      if (min > next)                                                          \
        min = next;                                                            \
    }                                                                          \
    va_end(args);                                                              \
    return min;                                                                \
  }

// A macro for finding maximum in a variadic argument list
#define DEFINE_MAX(TYPE, name)                                                 \
  static inline TYPE name(TYPE X, ...) {                                       \
    va_list args;                                                              \
    va_start(args, X);                                                         \
    TYPE next;                                                                 \
    TYPE max = X;                                                              \
    while ((next = va_arg(args, TYPE))) {                                      \
      if (max < next)                                                          \
        max = next;                                                            \
    }                                                                          \
    va_end(args);                                                              \
    return max;                                                                \
  }
// A macro for finding minimum in an array
#define DEFINE_MIN_ARR(TYPE, name)                                             \
  static inline TYPE name(TYPE *X, ...) {                                      \
    TYPE min = *X;                                                             \
    va_list args;                                                              \
    va_start(args, X);                                                         \
    i32 l = va_arg(args, i32);                                                 \
    for (int i = 0; i < l; i++)                                                \
      if (*(X + i) < min)                                                      \
        min = *(X + i);                                                        \
    va_end(args);                                                              \
    return min;                                                                \
  }

// A macro for finding maximum in an array
#define DEFINE_MAX_ARR(TYPE, name)                                             \
  static inline TYPE name(TYPE *X, ...) {                                      \
    TYPE max = *X;                                                             \
    va_list args;                                                              \
    va_start(args, X);                                                         \
    i32 l = va_arg(args, i32);                                                 \
    for (int i = 0; i < l; i++)                                                \
      if (*(X + i) > max)                                                      \
        max = *(X + i);                                                        \
    va_end(args);                                                              \
    return max;                                                                \
  }

// A macro for finding minimum in a variadic arguemnt string list
#define DEFINE_MIN_ARR_S(TYPE, name)                                           \
  static inline TYPE *name(TYPE **X, ...) {                                    \
    TYPE *min = *X;                                                            \
    va_list args;                                                              \
    va_start(args, X);                                                         \
    i32 l = va_arg(args, i32);                                                 \
    for (int i = 0; i < l; i++)                                                \
      if (strcomp(min, *(X + i)) == 1)                                         \
        min = *(X + i);                                                        \
    va_end(args);                                                              \
    return min;                                                                \
  }

// A macro for finding maximum in a variadic arguemnt string list
#define DEFINE_MAX_ARR_S(TYPE, name)                                           \
  static inline TYPE *name(TYPE **X, ...) {                                    \
    TYPE *max = *X;                                                            \
    va_list args;                                                              \
    va_start(args, X);                                                         \
    i32 l = va_arg(args, i32);                                                 \
    for (int i = 0; i < l; i++)                                                \
      if (strcomp(max, *(X + i)) == -1)                                        \
        max = *(X + i);                                                        \
    va_end(args);                                                              \
    return max;                                                                \
  }

#ifndef IMP_DEF
#define IMP_DEF
// Code generation for the functions of num sort
DEFINE_NUM_SORT(char, sort_i8)
DEFINE_NUM_SORT(short, sort_i16)
DEFINE_NUM_SORT(int, sort_i32)
DEFINE_NUM_SORT(long, sort_i64)
DEFINE_NUM_SORT(unsigned char, sort_u8)
DEFINE_NUM_SORT(unsigned short, sort_u16)
DEFINE_NUM_SORT(unsigned int, sort_u32)
DEFINE_NUM_SORT(unsigned long, sort_u64)
DEFINE_NUM_SORT(float, sort_f)
DEFINE_NUM_SORT(double, sort_d)
DEFINE_STRING_SORT(char, _strsort)

// Code generation for the functions of minimum in array
DEFINE_MIN_ARR(i16, min_i16a);
DEFINE_MIN_ARR(i32, min_i32a);
DEFINE_MIN_ARR(i64, min_i64a);
DEFINE_MIN_ARR(s16, min_s16a);
DEFINE_MIN_ARR(s32, min_s32a);
DEFINE_MIN_ARR(s64, min_s64a);
DEFINE_MIN_ARR(f32, min_fa);
DEFINE_MIN_ARR(f64, min_da);
DEFINE_MIN_ARR_S(i8, min_i8sa);
DEFINE_MIN_ARR_S(s8, min_s8sa);
DEFINE_MIN_ARR_S(char, min_csa);

// Code generation for the functions of maximum in array
DEFINE_MAX_ARR(i16, max_i16a);
DEFINE_MAX_ARR(i32, max_i32a);
DEFINE_MAX_ARR(i64, max_i64a);
DEFINE_MAX_ARR(s16, max_s16a);
DEFINE_MAX_ARR(s32, max_s32a);
DEFINE_MAX_ARR(s64, max_s64a);
DEFINE_MAX_ARR(f32, max_fa);
DEFINE_MAX_ARR(f64, max_da);
DEFINE_MAX_ARR_S(i8, max_i8sa);
DEFINE_MAX_ARR_S(s8, max_s8sa);
DEFINE_MAX_ARR_S(char, max_csa);

// Code generation for the functions of minimum in variadic args
DEFINE_MIN(i32, min_i32);
DEFINE_MIN(i64, min_i64);
DEFINE_MIN(s32, min_s32);
DEFINE_MIN(s64, min_s64);
DEFINE_MIN(f64, min_d);
DEFINE_MIN_STR(i8, min_i8s);
DEFINE_MIN_STR(s8, min_s8s);

// Code generation for the functions of maximum in variadic args
DEFINE_MAX(i32, max_i32);
DEFINE_MAX(i64, max_i64);
DEFINE_MAX(s32, max_s32);
DEFINE_MAX(s64, max_s64);
DEFINE_MAX(f64, max_d);
DEFINE_MAX_STR(i8, max_i8s);
DEFINE_MAX_STR(s8, max_s8s);

// Boilerplate for printing an array
#define DEF_PRINT_ARR(TYPE, name, fmt)                                         \
  static inline void name(TYPE arr, ...) {                                     \
    va_list args;                                                              \
    va_start(args, arr);                                                       \
    i32 l = va_arg(args, i32);                                                 \
    for (int i = 0; i < l; i++)                                                \
      printf(fmt, arr[i]);                                                     \
    printf("\n");                                                              \
    va_end(args);                                                              \
  }

// Boilerplate for printing an varaidic args list
#define DEF_PRINT_ARGS(TYPE, name, fmt)                                        \
  static inline void name(TYPE a, ...) {                                       \
    va_list args;                                                              \
    va_start(args, a);                                                         \
    TYPE c = a;                                                                \
    printf(fmt, c);                                                            \
    while ((c = va_arg(args, TYPE)))                                           \
      printf(fmt, c);                                                          \
    printf("\n");                                                              \
    va_end(args);                                                              \
  }

// Code generation for Print array boilerplate code
DEF_PRINT_ARR(i8 *, print_i8a, "%hhu ");
DEF_PRINT_ARR(i16 *, print_i16a, "%hu ");
DEF_PRINT_ARR(i32 *, print_i32a, "%u ");
DEF_PRINT_ARR(i64 *, print_i64a, "%lu ");
DEF_PRINT_ARR(s8 *, print_s8a, "%c ");
DEF_PRINT_ARR(s16 *, print_s16a, "%hd ");
DEF_PRINT_ARR(s32 *, print_s32a, "%d ");
DEF_PRINT_ARR(s64 *, print_s64a, "%ld ");
DEF_PRINT_ARR(f32 *, print_f32a, "%f ");
DEF_PRINT_ARR(f64 *, print_f64a, "%lf ");
DEF_PRINT_ARR(char **, print_charsa, "%s ");
DEF_PRINT_ARR(char *, print_crsa, "%c ");
DEF_PRINT_ARR(i8 **, print_i8sa, "%s ");
DEF_PRINT_ARR(s8 **, print_s8sa, "%s ");

// Code generation for Print varidic args list boilerplate code
DEF_PRINT_ARGS(i64, print_i64, "%lu ");
DEF_PRINT_ARGS(s64, print_s64, "%ld ");
DEF_PRINT_ARGS(f64, print_f64, "%lf ");

// A match ladder to choose appropriate print_Arr based on type
#define printarr(x, ...)                                                       \
  _Generic((x),                                                                \
      i8 *: print_i8a,                                                         \
      i16 *: print_i16a,                                                       \
      i32 *: print_i32a,                                                       \
      i64 *: print_i64a,                                                       \
      s8 *: print_s8a,                                                         \
      s16 *: print_s16a,                                                       \
      s32 *: print_s32a,                                                       \
      s64 *: print_s64a,                                                       \
      f32 *: print_f32a,                                                       \
      f64 *: print_f64a,                                                       \
      char *: print_crsa,                                                      \
      char **: print_charsa,                                                   \
      i8 **: print_i8sa,                                                       \
      s8 **: print_s8sa,                                                       \
      i8: print_i8,                                                            \
      i16: print_i16,                                                          \
      i32: print_i32,                                                          \
      i64: print_i64,                                                          \
      s8: print_s8,                                                            \
      s16: print_s16,                                                          \
      s32: print_s32,                                                          \
      s64: print_s64,                                                          \
      f32: print_f32,                                                          \
      f64: print_f64,                                                          \
      char: print_chars)(x, __VA_ARGS__, NULL)

typedef struct sv_Metadata {
  u64 len, cap;
} v_Metadata;

typedef struct s_Vector {
  v_Metadata* meta;
  void *arr;
} Vec;

//   [header][array]
#define mkvec(arr, cap)                                                        \
  do {                                                                         \
    v_Metadata *meta = malloc(sizeof(Metadata) + sizeof(*(arr)) * (cap));        \
    if (!meta)                                                                 \
      exit(10);                                                                \
    meta->cap = (cap);                                                         \
    meta->len = 0;                                                \
    arr = (void *)(meta + 1);                                                  \
  } while (0)

#define v_push(arr, data)                                                           \
  do {                                                                              \
    if (!arr) exit(10);                                                             \
    if (((v_Metadata *)(arr) - 1)->len == ((Metadata *)(arr) - 1)->cap) {             \
      v_Metadata* meta = (Metadata*)(arr) - 1;                                        \
      u64 cap = meta->cap;                                                          \
      v_Metadata * n_meta = realloc(meta,sizeof(Metadata) + sizeof(*(arr)) * cap * 2);\
      meta = n_meta;                                                                \
      if (!meta) exit(10);                                                          \
      (arr) = (v_Metadata*)meta+1;                                                    \
      meta->cap = cap * 2 ;                                                         \
    }                                                                               \
    (arr)[(((v_Metadata *)(arr) - 1)->len)++] = (data);                               \
  } while (0)

#define v_pop(arr)                                                             \
  do {                                                                         \
    if (((v_Metadata *)arr - 1)->len == 0)                                       \
      exit(10);                                                                   \
    ((v_Metadata *)arr - 1)->len--;                                              \
  } while (0)


#define v_len(arr) ((v_Metadata*)(arr) - 1)->len
#define v_cap(arr) ((v_Metadata*)(arr) - 1)->cap
#define v_free(arr) do {\
if (arr) {free((v_Metadata*)(arr)-1);\
(arr) = NULL;}     \
} while (0)


typedef struct ss_Metadata{
u64 len,cap;
} s_Metadata;

typedef struct s_String{
s_Metadata * meta;
void * string;
} String;

#define mkstr(arr,cap) do {\
s_Metadata * meta = malloc(sizeof(s_Metadata) + sizeof(*(arr)) * (cap));\
if (!meta) exit(10);\
meta->len = 0;\
meta->cap = (cap);\
(arr) = (void *)(meta + 1);\
} while (0)

#define s_push(arr,str) do { \
if (!arr) exit(10);\
s_Metadata * meta = (s_Metadata*)(arr) - 1;\
if (meta->len + len(str) > meat->len){\
u64 new_len,old_len = len(str) + meta->len,meta->len;\
meta = realloc(meta,sizeof(s_Metadata) + sizeof(*(arr))* (new_len+10));\
if (!meta) exit(10);\
meta->len = new_len;\
meta->cap = new_len+10;\
}\
arr = (void *)((s_Metadata*)meta + 1);\
strncopy(arr+old_len,str,len(str));\
} while (0)

#define s_pop(arr) do{\
if (!arr) exit(10);\
if (((s_Metadata *)arr - 1)->len == 0)                                       \
      exit(10);                                                                \
((s_Metadata*)arr - 1)->len --;\
}while (0)


static signed short _strcomp(i8 *a, i8 *b) {
  if (!a || !*a)
    return -1;
  if (!b || !*b)
    return 1;
  i8 *p = a, *q = b;
  while (*p && *q) {
    if (*p > *q)
      return 1;
    if (*p < *q)
      return -1;
    p++;
    q++;
  }
  return (*p == *q) ? 0 : (!*p) ? -1 : 1;
}

#define DEF_FIXED(TYPE, name)                                                  \
  static inline TYPE name(TYPE arg, i32 len) {                                 \
    TYPE buff = (TYPE)alloc(len);                                              \
    for (int i = 0; i < len; i++)                                              \
      buff[i] = arg[len - 1 - i];                                              \
    return buff;                                                               \
  }

DEF_FIXED(char *, rev_char);
DEF_FIXED(s8 *, rev_s8);
DEF_FIXED(i8 *, rev_i8);

#define strreverse(x, y)                                                       \
  _Generic((x), char *: rev_char, i8 *: rev_i8, s8 *: rev_s8)(x, y)

#define max(x, ...)                                                            \
  _Generic((x),                                                                \
      i8: max_i8,                                                              \
      i16: max_i16,                                                            \
      i32: max_i32,                                                            \
      i64: max_i64,                                                            \
      s8: max_s8,                                                              \
      s16: max_s16,                                                            \
      s32: max_s32,                                                            \
      s64: max_s64,                                                            \
      f32: max_f,                                                              \
      f64: max_d,                                                              \
      i8 *: max_i8s,                                                           \
      s8 *: max_s8s,                                                           \
      i16 *: max_i16a,                                                         \
      i32 *: max_i32a,                                                         \
      i64 *: max_i64a,                                                         \
      s16 *: max_s16a,                                                         \
      s32 *: max_s32a,                                                         \
      s64 *: max_s64a,                                                         \
      f32 *: max_fa,                                                           \
      f64 *: max_da,                                                           \
      i8 * *: max_i8sa,                                                        \
      s8 * *: max_s8sa,                                                        \
      char **: max_csa)(x, __VA_ARGS__, NULL)

#define pre_concat(x, y) x##y

#define min(x, ...)                                                            \
  _Generic((x),                                                                \
      i8: min_i8,                                                              \
      i16: min_i16,                                                            \
      i32: min_i32,                                                            \
      i64: min_i64,                                                            \
      s8: min_s8,                                                              \
      s16: min_s16,                                                            \
      s32: min_s32,                                                            \
      s64: min_s64,                                                            \
      f32: min_f,                                                              \
      f64: min_d,                                                              \
      i8 *: min_i8s,                                                           \
      s8 *: min_s8s,                                                           \
      i16 *: min_i16a,                                                         \
      i32 *: min_i32a,                                                         \
      i64 *: min_i64a,                                                         \
      s16 *: min_s16a,                                                         \
      s32 *: min_s32a,                                                         \
      s64 *: min_s64a,                                                         \
      f32 *: min_fa,                                                           \
      f64 *: min_da,                                                           \
      i8 * *: min_i8sa,                                                        \
      s8 * *: min_s8sa,                                                        \
      char **: min_csa)(x, __VA_ARGS__, NULL)

#define DEFINE_SUM(TYPE)                                                       \
  static TYPE _sum##TYPE(TYPE x, ...) {                                        \
    va_list args;                                                              \
    TYPE res = x, temp;                                                        \
    va_start(args, x);                                                         \
    while ((temp = va_arg(args, TYPE))) {                                      \
      res += temp;                                                             \
    }                                                                          \
    return res;                                                                \
  }

#define DEFINE_SUB(TYPE)                                                       \
  static TYPE _sub##TYPE(TYPE x, ...) {                                        \
    va_list args;                                                              \
    TYPE res = x, temp;                                                        \
    va_start(args, x);                                                         \
    while ((temp = va_arg(args, TYPE))) {                                      \
      res -= temp;                                                             \
    }                                                                          \
    return res;                                                                \
  }

#define DEFINE_MUL(TYPE)                                                       \
  static TYPE _mul##TYPE(TYPE x, ...) {                                        \
    va_list args;                                                              \
    TYPE res = x, temp;                                                        \
    va_start(args, x);                                                         \
    while ((temp = va_arg(args, TYPE))) {                                      \
      res *= temp;                                                             \
    }                                                                          \
    return res;                                                                \
  }

#define DEFINE_DIV(TYPE)                                                       \
  static TYPE _div##TYPE(TYPE x, ...) {                                        \
    va_list args;                                                              \
    TYPE res = x, temp;                                                        \
    va_start(args, x);                                                         \
    while ((temp = va_arg(args, TYPE))) {                                      \
      if (temp)                                                                \
        continue;                                                              \
      res /= temp;                                                             \
    }                                                                          \
    return res;                                                                \
  }

DEFINE_SUM(double);
DEFINE_SUB(double);
DEFINE_MUL(double);
DEFINE_DIV(double);
DEFINE_SUM(long);
DEFINE_SUB(long);
DEFINE_MUL(long);
DEFINE_DIV(long);

#define sum(x, ...)                                                            \
  _Generic((x),                                                                \
      char: _sumchar,                                                          \
      short: _sumshort,                                                        \
      int: _sumint,                                                            \
      long: _sumlong,                                                          \
      double: _sumdouble,                                                      \
      float: _sumfloat)(x, ..., NULL);

#define sub(x, ...)                                                            \
  _Generic((x),                                                                \
      char: _subchar,                                                          \
      short: _subshort,                                                        \
      int: _subint,                                                            \
      long: _sublong,                                                          \
      double: _subdouble,                                                      \
      float: _subfloat)(x, ..., NULL);

#define mul(x, ...)                                                            \
  _Generic((x),                                                                \
      char: _mulchar,                                                          \
      short: _mulshort,                                                        \
      int: _mulint,                                                            \
      long: _mullong,                                                          \
      double: _muldouble,                                                      \
      float: _mulfloat)(x, ..., NULL);

#define div(x, ...)                                                            \
  _Generic((x),                                                                \
      char: _divchar,                                                          \
      short: _divshort,                                                        \
      int: _divint,                                                            \
      long: _divlong,                                                          \
      double: _divdouble,                                                      \
      float: _divfloat)(x, ..., NULL);

#define sort(x, l, f)                                                          \
  _Generic((x),                                                                \
      i8 *: sort_u8,                                                           \
      char *: sort_i8,                                                         \
      float *: sort_f,                                                         \
      double *: sort_d,                                                        \
      unsigned short *: sort_u16,                                              \
      unsigned int *: sort_u32,                                                \
      unsigned long *: sort_u64,                                               \
      signed short *: sort_i16,                                                \
      signed int *: sort_i32,                                                  \
      signed long *: sort_i64,                                                 \
      char **: _strsort)(x, l, f);

#define stoi(x) _stoi((i8 *)x)
#define stoi8(x) _stoi8((i8 *)x)
#define stoi16(x) _stoi16((i8 *)x)
#define stoi32(x) _stoi32((i8 *)x)
#define stoi64(x) _stoi64((i8 *)x)
#define pow(x, y) _pow((double)x, (int)y)

#define endian(x) _Generic((x), i16: endian16, i32: endian32, i64: endian64)(x)

#define DEF_LEN(TYPE, name)                                                    \
  static inline i32 name(TYPE str) {                                           \
    i32 n = 0;                                                                 \
    for (; str[n]; n++)                                                        \
      ;                                                                        \
    return n;                                                                  \
  }

DEF_LEN(i8 *, len_i8);
DEF_LEN(char *, len_char);
DEF_LEN(s8 *, len_s8);

#define len(x) _Generic((x), i8 *: len_i8, s8 *: len_s8, char *: len_char)(x)

#define print(fmt, ...) vprintf(fmt, __VA_ARGS__)
#endif
/* MACROS */
#define init_filter(TYPE, fxn)                                                 \
  TYPE *pre_concat(TYPE##_##fxn, _filter)(TYPE * arr, i32 n, i32 * ret_len) {  \
    TYPE *res = (TYPE *)alloc(sizeof(TYPE) * n);                               \
    if (!res)                                                                  \
      return (TYPE *)0;                                                        \
    i32 k = 0;                                                                 \
    for (i32 i = 0; i < n; i++)                                                \
      if (fxn(arr[i]))                                                         \
        res[k++] = arr[i];                                                     \
    if (!k)                                                                    \
      return (TYPE *)0;                                                        \
    TYPE *ret = (TYPE *)realloc(res, (k) * sizeof(TYPE));                      \
    if (!ret)                                                                  \
      return (TYPE *)0;                                                        \
    *ret_len = k;                                                              \
    return ret;                                                                \
  };

// Token struct returned by tokenise() it is a fixed size list conataining it's
// length and tokens
struct s_Tok_ret {
  i8 **ret;
  i16 n;
};
typedef struct s_Tok_ret Tokens;

/* Function Signatures */
public
void _fill(i8 *, i16, i8); /* Fills fixed no of bytes to input hex/char */
public
i16 _copy(i8 *, i8 *); /* Copy contents from second to first string */
public
i16 _copyn(i8 *, i8 *, i16, i8); /* Copy a 'N' chars from src to dest string*/
public
i8 *concat(i8 *str1, i8 *str2); /* Concats two strings */
public
i16 floor_div(i16 num, i16 denom); /* Floor division of the two arguments */
public
i16 ceil_div(i16 num, i16 denom); /* Ceil division of the two arguments */
public
void print_bytes(void *mem,
                 i32 len); /* Prints len byes from the start of mem */
public
void print_hex(void *, i32); /* Prints len byes from the start of mem in
                                formated manner similar to output of hexdump */
public
i8 _getbit(i8 *, i16); /* Used to get the nth bit from the memory location */
public
void _setbit(i8 *, i16); /* Used to set the nth bit from the memory location */
public
void _unsetbit(i8 *,
               i16); /* Used to unset the nth bit from the memory location */
public
void _flipbit(i8 *,
              i16); /* Used to flip the nth bit from the memory location */
public
i8 getbit(i8 *mem,
          i16 n); /* Used to get the nth bit from the memory location */
public
void setbit(i8 *mem,
            i16 n); /* Used to set the nth bit from the memory location */
public
void unsetbit(i8 *mem,
              i16 n); /* Used to unset the nth bit from the memory location */
public
void flipbit(i8 *mem,
             i16 n); /* Used to flip the nth bit from the memory location */
public
double precision(double num, i8 prec); /* Round num to prec decimal positions */
public
i32 ipaddr(i8 *); /* Coverts an IP string to its byte form */
public
i8 *ipstr(i32); /* Converts an IP in byte form into a IP string */
public
i16 net_port(i16); /* Htons for port */
public
i16 endian16(i16 x); /* Endian format for i16*/
public
i32 endian32(i32 x); /* Endian format for i16*/
public
i64 endian64(i64 x); /* Endian format for i16*/
public
Vector *Vector_init(void *, ...); /* Constructor for vector */
public
Tuple *Tuple_init(void *, ...); /* Constructor for tuple */
public
void v_append(struct s_vector *, void *); /* vector function family */
public
void t_add(Tuple *, void *); /* vector function family */
public
void v_print(struct s_vector *); /* vector function family */
public
void V_pop(struct s_vector *);              /* vector function family */
Iterator *Iterator_init(struct s_vector *); /* Constructor for iterator types */
void *next(Iterator *);                     /* Next functions for a iterator */
public
int _stoi(i8 *str); /* String to int */
public
i64 _stoi64(i8 *str); /* String to i64 */
public
i32 _stoi32(i8 *str); /* String to i32 */
public
i16 _stoi16(i8 *str); /* String to i16 */
public
i8 _stoi8(i8 *str); /* String to i8 */
public
double _pow(double, int); /* Pow function */
public
void FINALIZE(); /* A function that free all TODO: */
public
i64 ticks_elapsed(); /* Ticks elapsed since code execution */
public
i64 tick_freq(); /* Calculate Tick frequency */
public
i64 seconds_elapsed(); /* Seconds elapsed */
public
i8 *fmttime(Time *); /* Format Time struct into a string */
public
Time *curr_time(); /* The current time returned as Time struct */
public
i8 *strchar(i8 *str, i8 ch); // Returns a ptr pointing to the first occurence of
                             // char in the string
public
s16 strcharidx(i8 *str,
               i8 ch); // Returns a idx to the first occurence of char in string
public
i8 *strstrs(i8 *haystack, i8 *needle); // Returns a ptr pointing to the first
                                       // occurence of needle in the haystack
public
s16 strstrsidx(i8 *haystack, i8 *needle); // Returns index to the first
                                          // occurence of needle in the haystack
public
void print_s_Tok_ret(
    struct s_Tok_ret *); // A function to pretty print a Token struct
public
struct s_Tok_ret *tokenise(i8 *, i8); // Tokenises and return a array of string
public
i8 *ascii2hex(i8); // Converts a byte to hex
public
i8 hex2ascii(i8 *); // Converts a hex string into a singular ascii byte
public
i16 c_freq(i8 *str, i8 ch); // Counts the frequency of char in a string
public
i8 *find_chr(char *str, char ch); // Returns a pointer at the char
public
i8 *find_chrr(char *str, char ch); // Returns a pointer at the char from reverse
public
i16 s_freq(i8 *str1, i8 *str2); // Returns frequency of string in a string
public
i8 _memcomp(i8 *src, i8 *dest, i16 len); // Copies len bytes from mem1 to mem2
public
i8 *touppr(i8 *str); // To uppercase
public
i8 *tolwr(i8 *str); // To lowercase
public
i8 *toupprn(i8 *str, i16 len); // To uppercase first len chars
public
i8 *tolwrn(i8 *str, i16 len); // To lowercase first len chars
public
i8 isalphabetic(i8 *s); // Returns if alpahbetic
public
i8 isnumeric(i8 *s); // Returns is numeric
public
i8 *invert_bits(i8 *s, i32 len); // Inverts the first len bits of s
public
i8 flip_byte(i8); // Flips entire byte

public
Type assert_type(char *str); // Asserts the type of the string provided(To be
                             // used for parsing KV-args)
public
boolean is_alphabetic(
    char *str); // Returns true if string provided consists of only alphabets
public
boolean is_numeric(char *str); // Returns true if string provided consists of
                               // only numbers or singular dot
public
boolean
is_alphanumeric(char *str); // Returns true if string provided is consists of
                            // alphabets and numbers and some special sybmbols
public
void freeall(void *args, ...); // Free all to be used as helper for macro FREE()
public
void *clone(void *struct_, int sz); // Clones the object

/* Function Signatures */
```

### `OS_DEV/api/temp.c`

- 57 bytes; 12 lines; SHA-256 `b994a34ae2371ebae89d6a7d6f06daa1526c10041425bbe3fb67f06ca14e4c49`.

```c
//#include "stdoslib.h"


int main() {

return 0;
}





```

### `OS_DEV/api/util.c`

- 2,519 bytes; 106 lines; SHA-256 `56cb3ef7253de99c7abf693057215bb1f40b0cdb7c420ee8a88a2a6e6f10300a`.

```c
#include "disk.h"
#include "fs4disk.h"
#include "fs.h"
#include "os.h"
#include "stdoslib.h"
#include <stdio.h>
#include <string.h>

typedef unsigned char i8;
typedef unsigned short i16;

void usage_format(i8 *str) {
  fprintf(stderr, "Usage: %s format [-s] <drive>\n", str);
  exit(-1);
}

void usage(i8 *str) {
  fprintf(stderr, "Usage: %s <command> [arguments]\n", str);
  exit(-1);
}

void cmd_format(i8 *s1, i8 *s2) {
  i8 drive, *drivestr, bootable;
  if (!s1)
    usage_format((i8 *)"diskutil");
  else if (!s2) {
    bootable = 0;
    drivestr = s1;
  } else {
    if (s1[0] == '-' && s1[1] == 's') {
      bootable = 1;
      drivestr = s2;
    } else
      usage_format((i8 *)"diskutil");
  }
  drive = (strcomp(drivestr,"c") == 0 || strcomp(drivestr,"C") == 0)   ? 2
          : ((strcomp(drivestr,"d")==0) || strcomp(drivestr,"D") == 0) ? 1
                                                       : 3;
                                              
  if (drive == 3)
    usage_format((i8 *)"diskutil");
  if (bootable) {
    fprintf(stderr, "Boot not supported\n");
    exit(-1);
  }
  i8 force;
  printf("This will format the Disk %c erase all data.Proceed?[y/N]\n",
         drivestr[0]);
  scanf("%c", &force);
  if (force != 'y' && force != 'Y')
    return;
  i8 iforce = (force == 'y' || force == 'Y') ? 1 : 0;

  printf("Formatting Disk %c...\n", drivestr[0]);
  dinit();
  Disk *d = attach(drive);
  if (!d) {
    printf("Bad Disk\n");
    exit(-1);
  }
  Filesystem *fs = fsformat(d, 0, iforce);
  ptr root = inode_alloc(fs);
  if (!fs) {
    printf("Formatting Error\n");
    exit(-1);
  }
  printf("Disk Formatted!\n");
  show(fs, (i8 *)"filesystem");
  ptr idx1 = create_inode(fs, parse_name((i8 *)"hello.bat"), FileType);
  ptr idx2 = create_inode(fs, parse_name((i8 *)"helog"), DirType);

//   NO ERRORS BEFORE THIS POINTS


  //  Fix this shows way too many inodes and many were empty
   show(fetchinode(fs,1),(i8 *)"inode");
   Ls * ls = listfiles(fs,fetchinode(fs,0));
   printf("%d\n",ls->count);
  inode_dealloc(fs, idx1);
  inode_dealloc(fs, idx2);
  detach(d);
  free(fs);
  return;
}

int main(int argc, char *argv[]) {
  char *s1, *s2;
  if (argc < 2)
    usage_format((i8 *)argv[0]);
  else if (argc == 2)
    s1 = s2 = 0;
  else if (argc == 3) {
    s1 = argv[2];
    s2 = 0;
  } else {
    s1 = argv[2];
    s2 = argv[3];
  }
  i8 *cmd = (i8 *)argv[1];
  if (!strcmp((const char *)cmd, "format"))
    cmd_format((i8 * )s1, (i8  *)s2);
  else
    usage((i8 *)argv[1]);

  return 0;
}
```

### `OS_DEV/cmnd/cmnd.c`

- 119 bytes; 7 lines; SHA-256 `90181ec713f6d2dbfb05f06fb2089b8014ba8b4da2253cb0dc52cf76de328043`.

```c
/* cmnd.c */
#include "cmnd.h"
#include "disk.h"
#include "fs.h"
int main(int argc, char *argv[]) { 
    init();
    }
```

### `OS_DEV/cmnd/cmnd.h`

- 595 bytes; 29 lines; SHA-256 `0fcc6b0a8d6e2128926c5bc7eac4a4f5a5b9db18e56555d5bd8b5aa276c1c878`.

```c
/* cmnd.h */
#pragma once
/*Includes*/
#include <stdio.h>
#include "os.h"
/*Includes*/

/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;
/* Typedefinations */

/* MACROS */
#define public __attribute__((visibility("default")))
#define internal __attribute__((visibility("hidden")))
#define private static
#define SWAP(X, Y) (X) ^= (Y) ^= (X) ^= (Y)
/* MACROS */

/* Definations */
#define IP "127.0.0.1"
#define PORT 80
/* Definations */

/* Function Signatures */
int main(int, char **);
/* Function Signatures */
```

### `OS_DEV/cmnd/Makefile`

- 364 bytes; 21 lines; SHA-256 `482a9caf1a26f7f832b2c2bbe4b3f3efd13fd6602ceb935745f5ee6ebe4f3a43`.

```text
flags=-O2 -std=c23 -I../api
ldflags=

.PHONY: all clean clear

all:clean clear cmnd 

../api/api.so: ../api/api.c ../api/api.h ../api/disk.c ../api/disk.h
	$(MAKE) -C ../api -sk "CFLAGS=$(flags)"

cmnd: cmnd.o ../api/api.so
	gcc $(flags) $^ -o $@ $(ldflags)

cmnd.o: cmnd.c cmnd.h
	gcc $(flags) -c $<
clear:
	cd ../api
	$(MAKE) clean
clean:
	rm -rf *.o *.so cmnd

```

### `OS_DEV/Gui/bmp.c`

- 8,500 bytes; 246 lines; SHA-256 `9a4f66a9c5094235115ec1cc7416256851445332b3b373e292c0d0831c51a214`.

```c
/* bmp.c */
#include "include/bmp.h"
#include "include/omnistd.h"

typedef struct s_bmp_palette_entry {
  i8 blue;
  i8 green;
  i8 red;
  i8 reserved;
} packed Bmp_Palette_Entry;

typedef struct s_bmp_stream {
  i16 fd;
  i16 position;
  i16 length;
  i8 buffer[512];
} Bmp_Stream;

/// Bps is always a multiple of 4 or 1
// For [r,g,b,reserved]
static i8 supported_bpp(i16 bpp) { return bpp == 1 || bpp == 4 || bpp == 8 || bpp == 16 || bpp == 24 || bpp == 32; }
static i16 absolute_height(s32 height) { return (i16)(height < 0 ? -height : height); }

// Pulls bytes from a Bmp_stream until it retunrs 0(All bytes processed)
static i8 stream_byte(Bmp_Stream *stream, i8 *value) {
  if (stream->position >= stream->length) {
    stream->length = x_read(stream->fd, stream->buffer, sizeof(stream->buffer));
    stream->position = 0;
    if (!stream->length || stream->length == 0xffff) return 0;
  }
  *value = stream->buffer[stream->position++];
  return 1;
}

/// Reads all the palettes
static i8 read_palette(i16 fd, Bitmap *bmp, i16 count) {
  Bmp_Palette_Entry entry;
  if (!count) return 1;
  bmp->palette = (RGB *)alloc((i16)(count * sizeof(RGB)));
  if (!bmp->palette) return 0;
  bmp->n_palette = count;
  for (i16 n = 0; n < count; n++) {
    if (!readn(fd, &entry, sizeof(entry))) return 0;
    bmp->palette[n].red = entry.red;
    bmp->palette[n].green = entry.green;
    bmp->palette[n].blue = entry.blue;
    bmp->palette[n]._ = 0;
  }
  return 1;
}

Bitmap *parse_bmp(i8 *image, i16 x, i16 y) {
  i16 n_palette = 0;
  if (!image) return 0;
  save();
  i8 * fname = addbmp(image);
  if (!fname) goto failed;
  i16 fd = open(fname, 0);
  if (!fd) goto failed;
  Bmp_header *hdr = (Bmp_header *)alloc(sizeof(Bmp_header));
  Bmp_Info_header *info = (Bmp_Info_header *)alloc(sizeof(Bmp_Info_header));
  Bitmap *bmp = (Bitmap *)alloc(sizeof(Bitmap));
  if (!hdr || !info || !bmp) goto failed;
  
  /// BMP file has base header then info header then data
  if (!readn(fd, hdr, sizeof(Bmp_header)) || !readn(fd, info, sizeof(Bmp_Info_header))) goto failed;

  // Validate signature,header size,width and height,channels, bps, and compress fields
  // Required AI to craft this long ahh check 
  if (hdr->sign != 0x4d42 || info->header_size < sizeof(Bmp_Info_header) || info->header_size > 4096 || info->width <= 0 || info->width > 32767 || info->height == 0 || info->height == (-2147483647 - 1) || absolute_height(info->height) > 32767 || info->planes != 1 || !supported_bpp(info->bps) || info->compress != 0) goto failed;
  if (info->bps <= 8) {
    i16 max_colors = (i16)(1 << info->bps);
    n_palette = info->colors_used ? (i16)info->colors_used : max_colors;
    if (info->colors_used > max_colors || n_palette <= 0 || n_palette > max_colors) goto failed;
  }
  i32 palette_offset = 14 + info->header_size;
  i32 palette_end = palette_offset + ((i32)n_palette * 4);
  if (hdr->offset < palette_end || (hdr->file_size && (hdr->offset > hdr->file_size || palette_end > hdr->file_size))) goto failed;
  bmp->fname = fname;
  bmp->x = x;
  bmp->y = y;
  bmp->header = hdr;
  bmp->info = info;
  bmp->palette = 0;
  bmp->n_palette = 0;
  if (n_palette) { if (!seek(fd, palette_offset) || !read_palette(fd, bmp, n_palette)) goto failed; }
  if (hdr->file_size) {
    i32 row_bits = (info->width * info->bps + 31) & ~31;
    i32 row_stride = row_bits >> 3;
    i32 image_bytes = row_stride * absolute_height(info->height);
    if (hdr->offset > hdr->file_size || image_bytes > hdr->file_size - hdr->offset) goto failed;
  }
  close(fd);
  return bmp;

failed:
  if (fd) close(fd);
  load();
  return 0;
}

void bmp_show(Bitmap *bmp) {
  if (!bmp) return;
  printf("Name: %s\nX: %s\nY: %s\nWidth: %s\nHeight: %s\nBPP: %s\n", bmp->fname,tostr(bmp->x), tostr(bmp->y), tostr((i16)bmp->info->width),tostr(absolute_height(bmp->info->height)), tostr(bmp->info->bps));
}

i8 *addbmp(i8 *name) {
  i16 len = 0;
  if (!name) return 0;
  while (name[len]) len++;
  i8 *filename = (i8 *)alloc((i16)(len + 5));
  if (!filename) return 0;
  copy_(filename, name, len);
  filename[len++] = '.';
  filename[len++] = 'b';
  filename[len++] = 'm';
  filename[len++] = 'p';
  filename[len] = 0;
  return filename;
}

/// Finds the nearest vga color to the pixel 
static i8 nearest_vga_color(i8 red, i8 green, i8 blue) {
  static const i8 vga[16][3] = {{0, 0, 0},     {0, 0, 170},    {0, 170, 0},    {0, 170, 170},{170, 0, 0},   {170, 0, 170},  {170, 85, 0},   {170, 170, 170},{85, 85, 85},  {85, 85, 255},  {85, 255, 85},  {85, 255, 255},{255, 85, 85}, {255, 85, 255}, {255, 255, 85}, {255, 255, 255}};
  s32 best_distance = 0xffffffff;
  i8 best = 0;
  i16 n;
  for (n = 0; n < 16; n++) {
    s32 dr = (s32)red - vga[n][0];
    s32 dg = (s32)green - vga[n][1];
    s32 db = (s32)blue - vga[n][2];
    s32 distance = dr * dr + dg * dg + db * db;
    if (distance < best_distance) {
      best_distance = distance;
      best = (i8)n;
    }
  }
  return best;
}
// Draw pixel from bmp
static i8 draw_indexed_pixel(Bitmap *bmp, i32 col, i32 row, i16 index) {
  i32 screen_x = (i32)bmp->x + col;
  i32 screen_y = (i32)bmp->y + row;
  Point point;
  if (index >= bmp->n_palette) return 0;
  if (screen_x < 0 || screen_x >= MAX_X || screen_y < 0 || screen_y >= MAX_Y) return 1;
  RGB *color = &bmp->palette[index];
  point.x = (i16)screen_x;
  point.y = (i16)screen_y;
  point.color = nearest_vga_color(color->red, color->green, color->blue);
  draw_point(&point);
  return 1;
}

// Draw pixel using specific r,g,b
static void draw_rgb_pixel(Bitmap *bmp, i32 col, i32 row, i8 red, i8 green, i8 blue) {
  i32 screen_x = (i32)bmp->x + col;
  i32 screen_y = (i32)bmp->y + row;
  Point point;
  if (screen_x < 0 || screen_x >= MAX_X || screen_y < 0 || screen_y >= MAX_Y) return;
  point.x = (i16)screen_x;
  point.y = (i16)screen_y;
  point.color = nearest_vga_color(red, green, blue);
  draw_point(&point);
}

i8 draw_bmp(Bitmap *bmp) {
  if (!bmp || !bmp->info || !videoflag) return 0;
  i8 ok = 1;
  i8 byte, b, g, r, alpha;
  Bmp_Stream stream;
  i16 width = (i16)bmp->info->width,height = absolute_height(bmp->info->height);
  i16 bpp = bmp->info->bps;
  i32 row_bytes = ((i32)width * bpp + 7) >> 3,row_stride = (((i32)width * bpp + 31) & ~31) >> 3;
  i16 fd = open(bmp->fname, bmp->header->offset);
  if (!fd) return 0;
  stream.fd = fd;
  stream.position = 0;
  stream.length = 0;
  for (i32 row = 0; row < height && ok; row++) {
    i32 output_row = bmp->info->height > 0 ? height - 1 - row : row;
    i32 col = 0;
    if (bpp == 1 || bpp == 4) {
      while (col < width) {
        i16 pixels_per_byte = bpp == 1 ? 8 : 2;
        if (!stream_byte(&stream, &byte)) {
          ok = 0;
          break;
        }
        for (i16 p = 0; p < pixels_per_byte && col < width; p++, col++) {
          i16 index;
          if (bpp == 1) index = (byte >> (7 - p)) & 1;
          else index = p == 0 ? (byte >> 4) & 0x0f : byte & 0x0f;
          if (!draw_indexed_pixel(bmp, col, output_row, index)) {
            ok = 0;
            break;
          }
        }
      }
    } else if (bpp == 8) {
      for (col = 0; col < width; col++) {
        if (!stream_byte(&stream, &byte) || !draw_indexed_pixel(bmp, col, output_row, byte)) {
          ok = 0;
          break;
        }
      }
    } else if (bpp == 16) {
      for (col = 0; col < width; col++) {
        if (!stream_byte(&stream, &byte)) {
          ok = 0;
          break;
        }
        i16 pixel = byte;
        if (!stream_byte(&stream, &byte)) {
          ok = 0;
          break;
        }
        pixel |= (i16)byte << 8;
        // 5:5:5 RGB layout
        i8 blue = (i8)(((pixel & 0x001f) << 3) | ((pixel & 0x001f) >> 2));
        i8 green = (i8)((((pixel >> 5) & 0x001f) << 3) | (((pixel >> 5) & 0x001f) >> 2));
        i8 red = (i8)((((pixel >> 10) & 0x001f) << 3) | (((pixel >> 10) & 0x001f) >> 2));
        draw_rgb_pixel(bmp, col, output_row, red, green, blue);
      }
    } else {
      for (col = 0; col < width; col++) {
        if (!stream_byte(&stream, &b) || !stream_byte(&stream, &g) || !stream_byte(&stream, &r)) {
          ok = 0;
          break;
        }
        if (bpp == 32 && !stream_byte(&stream, &alpha)) {
          ok = 0;
          break;
        }
        draw_rgb_pixel(bmp, col, output_row, r, g, b);
      }
    }

    /* Pixel rows are padded to a four-byte boundary. */
    for (col = row_bytes; col < row_stride && ok; col++)
      if (!stream_byte(&stream, &byte))
        ok = 0;
  }
  close(fd);
  return ok;
}
```

### `OS_DEV/Gui/Cargo.toml`

- 146 bytes; 9 lines; SHA-256 `ed7933b7dc4e9de3bfa3c2a0ca442c0540f92a9799db48c483001971b92c4cf9`.

```toml
[package]
name = "VGrender"
description = ""
version = "0.1.0"
edition = "2024"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
```

### `OS_DEV/Gui/docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `OS_DEV/Gui/gui.ld`

- 191 bytes; 19 lines; SHA-256 `35c597f195dfdba501c9a58459b0eb7e61ffd16798981660e2454b4c09e1bdf8`.

```ld
OUTPUT_FORMAT("binary");
ENTRY(_start)

SECTIONS
{
    . = 0x100;

    .text :
    {
        *(.text);
    }
    .data : 
    {
        *(.data);
        *(.rodata);
        *(.bss);
    }

}
```

### `OS_DEV/Gui/include/asm/xgfx.h`

- 90 bytes; 7 lines; SHA-256 `78630976d87d8cb827fb7b4016ae27e479486adb8f0354c589573037490dfc63`.

```c
; xgfx.h
bits 16

%macro arg 2
    %%of equ ((4*%2)+6)
        mov %1,[bp+%%of]
%endmacro
```

### `OS_DEV/Gui/include/assembly.h`

- 273 bytes; 13 lines; SHA-256 `3aae8ce7bd9017320e6b0f3b9bdb3b708cdd2c431dfe62d98e604d0bb432ba64`.

```c
/* assembly.h */
#pragma once
#include "gui.h"
void xputchar(i8);
void xvideomode(i8);
i8 xgetchar();
i8 xdrawpoint_txt(i16,i16);
i8 xdrawpixel(i16,i16,i8);
i16 x_open(i8*);
i8 x_move(i16,i16,i16);
i8 x_close(i16);
i16 x_read(i16,i8*,i16);
void x_set_palette(i16,i8,i8,i8);
```

### `OS_DEV/Gui/include/bmp.h`

- 1,044 bytes; 56 lines; SHA-256 `8cc25c783d3d46034519839ee555874d6e64bae35fe4141300297a69bfca4bc3`.

```c
/* bmp.h */
#pragma once
#include "gui.h"
#include "shapes.h"

typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef signed int s32;
typedef unsigned long i64;

#define public __attribute__((visibility("default")))
#define internal __attribute__((visibility("hidden")))
#define private static
#define packed __attribute__((packed))
struct s_bmp {
    i16 sign;
    i32 file_size;
    i16 res1;
    i16 res2;
    i32 offset;
}packed;

typedef struct s_bmp Bmp_header;

struct s_bmp_info{
    i32 header_size;
    s32 width;
    s32 height;
    i16 planes;
    i16 bps;
    i32 compress;
    i32 image_size;
    s32 x_pixels;
    s32 y_pixels;
    i32 colors_used;
    i32 colors_imp;
} packed;

typedef struct s_bmp_info Bmp_Info_header;

struct s_bitmap{
    i8 *fname;
    i16 x,y;
    Bmp_header *header;
    Bmp_Info_header *info;
    RGB *palette;
    i16 n_palette;
} packed;

typedef struct s_bitmap Bitmap;

Bitmap * parse_bmp(i8*,i16,i16);
i8 draw_bmp(Bitmap*);
i8* addbmp(i8*);
void bmp_show(Bitmap*);
```

### `OS_DEV/Gui/include/gui.h`

- 936 bytes; 49 lines; SHA-256 `06695cf032b9178cb1cc70792d0c7f96e4d068cda746e373bbc925614029df80`.

```c
/*  gui.h  */
#pragma once

/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;

/* Typedefinations */

/* MACROS */
#define public __attribute__((visibility("default")))
#define internal __attribute__((visibility("hidden")))
#define private static
#define packed __attribute__((packed))
#define print(x) print_x((i8*)x)
#define copy(a,b,n) copy_((i8*)a,(i8*)b,n)

/* MACROS */

/* Definations */
#define IP "127.0.0.1"
#define PORT 80
#define ERR_STR "Error %d : %s\n"
/* Definations */

extern void *heap1;
extern i16 heapsize;

/* Function Signatures */
void print_x(i8*);
void putchar(i8);
i8 getchar();
i8 * tostr(i16);
void save();
void load();
void *alloc(i16);
void dealloc_all();
void videomode(i8);
void copy_(i8*,i8*,i16);
i16 open(i8*,i32);
i8 seek(i16,i32);
i8 readn(i16,void*,i16);
void close(i16);
void init_heap();
/* Function Signatures */


```

### `OS_DEV/Gui/include/omnistd.h`

- 1,406 bytes; 57 lines; SHA-256 `13999d1be8548bc954ea669f1d81eb0fe150547344dc4fa19d058390a32531c6`.

```c
/* omnistd.h */
#pragma once

/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;

/* Typedefinations */

/* MACROS */
#define public __attribute__((visibility("default")))
#define internal __attribute__((visibility("hidden")))
#define private static
#define packed __attribute__((packed))
#define memcopy(a,b,n) copyn(a,b,n)
#define copyn(a,b,n) _copy((i8*)a,(i8*)b,(i16)n,0)
#define strcopy(a,b,n) _copy((i8*)a,(i8*)b,(i16)n,1)
#define zero(a,n) _fill((i8*)a,0,(i16)n,0)
#define fill(a,c,n) _fill((i8*)a,(i8)c,(i16)n,0)
#define szero(a,n) _fill((i8*)a,0,(i16)n,1)
#define sfill(a,c,n) _fill((i8*)a,(i8)c,(i16)n,1)
#define BUFF_SZ 512
#define snprintf(a,n,fmt,...) _snprintf((i8*)a,(i16)n,(i8*)fmt,__VA_ARGS__)
#define min(a,b) ((a)>(b))?(b):(a)
#define max(a,b) ((a)>(b))?(a):(b)
#define printf(frmt,args...) do { \
i8 buff[BUFF_SZ]; \
snprintf(buff,BUFF_SZ-1,frmt,args);\
print(buff);\
} while (0);
#define len(x) _len((i8*)(x))

#define overflow(x) if (bytes > (min(BUFF_SZ,size)-(x))){\
contin = 0;\
break;\
}

/* MACROS */

/* Definations */
#define IP "127.0.0.1"
#define PORT 80
#define ERR_STR "Error %d : %s\n"
/* Definations */

/* Function Signatures */
void _copy(i8*,i8*,i16,i8);
void _fill(i8*,i8,i16,i8);
i8* _snprintf(i8*,i16,i8*,...);
i16 _len(i8*);
i8* to_hex(i16);
i8 hexchar(i8);
/* Function Signatures */


```

### `OS_DEV/Gui/include/shapes.h`

- 1,113 bytes; 69 lines; SHA-256 `bedc3736b2589bf08e05fd46bfcf5a0bb83dfb3010216eb3a2f770ed66b06ba6`.

```c
/* shapes.h */
#pragma once
#include "gui.h"
#include "assembly.h"

struct s_point{
i16 x;
i16 y;
i8 color:4;
} packed;

typedef struct s_point Point;

struct s_line{
Point * start;
Point * end;
i8 color:4;
i16 weight;
}packed;
typedef struct s_line Line;

struct s_rectangle{
Point * p1,* p2;
i8 fgcolor:4;
i8 bgcolor:4;
i8 solid:1;
i16 weight;
} packed;

typedef struct s_rectangle Rectangle;

struct s_rgb_color{
    i8 red;
    i8 blue;
    i8 green;
    i8 _;
}packed;

typedef struct s_rgb_color RGB;
typedef RGB Color_table[16];



#define MAX_X 640
#define MAX_Y 480
#define x40_25_T 0x00
#define x640_480_16 0x12
#define DEFAULT_COLOR 0xf
#define DEFAULT_FILL 0x00

#ifndef OMG
#define OMG
extern i8 videoflag;
#endif

void videomode(i8);
i8 draw_point(Point*);
i8 draw_line(Line *);
i16 getmax_x();
i16 getmax_y();
i16 draw_rectangle(Rectangle *);
void set_palette(i16,RGB*);
RGB** set_all_palettes();

// -----------Constructors----------------//
Point * init_point(i16,i16,i8);
Line * init_line(Point*,Point*,i8,i16);
Rectangle * init_rectangle(Point *,Point *,i8,i8,i8,i16);
RGB * init_rgb(i8,i8,i8);
```

### `OS_DEV/Gui/include/VGrender.h`

- 1,347 bytes; 52 lines; SHA-256 `e9f6f2f7e03b40cc48e75233a2ece455c2470877621aba574c55589e72657975`.

```c
/* VGrender.h */
/*Includes*/
#include <errno.h>
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
// #include <netinet/in.h>
// #include <sys/socket.h>
// #include <arpa/inet.h>
// #include <fcntl.h>
/*Includes*/

/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;
typedef signed char s8;
typedef signed short s16;
typedef signed int s32;
typedef signed long s64;
typedef float f32;
typedef double f64;
typedef char byte;
/* Typedefinations */

/* MACROS */
#define alloc(x) malloc((i64)x)
#define dealloc(x)                                                             \
  do {                                                                         \
    free(x);                                                                   \
    x = NULL;                                                                  \
  } while (0)
#define true 1
#define True 1
#define false 0
#define False 0
#define public __attribute__((visibility("default")))
#define private static
#define internal __attribute__((visibility = "hidden"))
#define packed __attribute__((packed))
/* MACROS */

/* Definations */
#define ERR_STR "Error %d : %s"
/* Definations */

/* Function Signatures */
int main(int, char **);
/* Function Signatures */
```

### `OS_DEV/Gui/LICENSE`

- 35,028 bytes; 674 lines; SHA-256 `0dfe6e6099b0d044c878fe7d522b06384ebac5764942d43ea5719b5b36c43d7c`.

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

VGrender :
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

    VGrender Copyright (C) 2026 Ihit R Acharya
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

### `OS_DEV/Gui/main.c`

- 2,073 bytes; 132 lines; SHA-256 `1af4aa0ea9482240bb35fb0d4381549bc76e32f73b4c6c07abf1dacf0fad9bd2`.

```c
/*   main.c   */
asm(".code16gcc\n"
    ".globl _start\n"
    "_start:\n"
    "call main\n"
    "call exit\n");
#include "gui.h"
#include "assembly.h"
#include "shapes.h"
#include "bmp.h"
#include "omnistd.h"

void * heapptr,* heapsaved;
//extern RGB ** Palette_Table;

void main(){
videoflag = 0;
//Palette_Table = (RGB**)0;
init_heap();
videomode(x640_480_16);
//Palette_Table = set_all_palettes();
//if (!Palette_Table) return;
Bitmap * bmp = parse_bmp((i8*)"output",50,50);
if (bmp) {
    bmp_show(bmp);
    draw_bmp(bmp);
}
dealloc_all();
return;
}

i8 readn(i16 fd, void* buf, i16 n) {
    i8* p = buf;
    i16 total = 0;
    while (total < n) {
        i16 got = x_read(fd, p + total, (i16)(n - total));
        if (!got || got == 0xffff) return 0;
        total += got;
    }
    return 1;
}


void init_heap(){
dealloc_all();
heapptr=heap1;
}

void putchar(i8 c){
xputchar(c);
return;
}

void print_x(i8* str){
if (!str) return;
i8* p;
    for (p=str;*p;p++) putchar(*p);
return;
}

void * alloc(i16 size){
if (!size) return (void *)0;
i16 n_size = heapptr - heap1 + size;
if (n_size > heapsize) return (void *)0;
void * p = heapptr;
heapptr = (void *)((i8 *)heapptr + size);
return p;
}

void dealloc_all(){
    heapptr = heap1;
    heapsaved = heapptr;
    return;
}

i8 getchar(void){
i8 al,ah,ax,ret;
ax = xgetchar();
al = (ax & 0x0f);
ah = ((ax & 0xf0)  >> 4);
ret = (al) ? al : ah;
return ret;
}

i8* tostr(i16 x){
i8 *buff = (i8*)alloc(20);
buff[19] = 0;
i8 i = 18;
if (x == 0) {buff[i] = '0';
return buff+i;}
else{
while (x > 0){
buff[i] = '0' + x % 10;
x /= 10;
i--;
}}

return buff+i+1;
}


void save(){
    heapsaved = heapptr;
}

void load(){
    heapptr = heapsaved;
}

void copy_(i8*a,i8*b,i16 n){
i8*p,*q;
for (p=a,q=b;n;n--,p++,q++)*p = *q;
}


i16 open(i8* path,i32 offset){
i16 fd = x_open(path); 
if (!fd) return 0;
if (!seek(fd,offset)) {close(fd);return 0;}
return fd;
}

i8 seek(i16 fd,i32 offset){
i16 low = (i16)(offset & 0xffff);
i16 high = (i16)((offset >> 16) & 0xffff);
return x_move(fd,low,high);
}


void close(i16 fd){
x_close(fd);
}
```

### `OS_DEV/Gui/Makefile`

- 597 bytes; 32 lines; SHA-256 `c05b5d0f73f1b1fd1c98985540ba70303e50bd89d912371f487e44edb5a6e9e6`.

```text
flags = -fno-stack-protector -Wall -O0 -std=gnu23 -m16 -ffreestanding -I include -fno-pic -fno-PIE
ldflags = --nmagic --script=gui.ld --oformat binary
objects = main.o shapes.o bmp.o omnistd.o
xobjects = xgfx.o
NASMENV = -i include/asm/
export NASMENV

.PHONY: clean

all: gui.com unclutter

gui.com: $(objects) $(xobjects)
	ld -m elf_i386 $(ldflags) $^ -o $@

main.o: main.c
	gcc $(flags) -c $^

omnistd.o: omnistd.c
	gcc $(flags) -c $^

shapes.o: shapes.c
	gcc $(flags) -c $^

bmp.o: bmp.c
	gcc $(flags) -c $^

xgfx.o: xgfx.asm
	nasm -f elf $^ -o $@
unclutter:
	rm -f *.o
clean:
	rm -f *.o *.com
```

### `OS_DEV/Gui/omnistd.c`

- 2,154 bytes; 138 lines; SHA-256 `c4e36e9083f22df0165a92bb20b0f2d9cc1653fc348b6be65a46f8196a89f6ae`.

```c
/* omnistd.c */
#include "omnistd.h"
#include "gui.h"

void _copy(i8* a,i8* b,i16 size,i8 flag){
i8 *p,*q;
i16 n;
for (p=a,q=b,n = size; n && (!flag || *q);n--,p++,q++) *p = *q;
if (flag){*p = 0;}

}

void _fill(i8*a,i8 c,i16 n,i8 flag){
i8*p;
if (flag) for (p=a;n && *a;n--,p++) *p = c;
else for (p=a;n;n--,p++) *p = c;
}


i8* _snprintf(i8*a,i16 size,i8* frmt,...){
if (!a || !frmt) return 0;
i16 bytes = 0,l;
i8* dptr,*sptr,contin=1,*p,**pp; 
sptr = frmt;
dptr = (i8*)a;
pp = &frmt;
void * mem;

while (*sptr && contin){
switch (*sptr){
case '%':
{   sptr++;
    switch(*sptr){
        case 0:
        break;

        case 'c':
         overflow(2);
        p = *++pp;
        mem = (void *)p;
        *dptr++ =(i8)mem;
        bytes ++;
        sptr++;
        break;

        case 's':
        p = *++pp;
        l = len(p);
        if (l) {
        overflow((l+1));
        strcopy(dptr,p,l);
        dptr += l;
        bytes +=l;}
        sptr++;
        break;

        case 'x':
            overflow(5);
            p = *++pp;
            i16 val;
            memcopy(&val,p,2);
            p = to_hex(val);
            strcopy(dptr,p,4);
            dptr+=4;
            bytes += 4;
            sptr++;
            break;
        case '%':
            overflow(2);
            *dptr++ = '%';
            bytes ++;
            sptr++;
            break;

    }
    break;
}

case '\n':
{   overflow(2);
    *dptr ++ = '\r';
    *dptr ++ = '\n';
    sptr++;
    bytes +=2;
    break; 
}

default:
{   overflow(2);
    *dptr ++ = *sptr ++;
    bytes ++;;
    break;
}
}

}




*dptr = 0;
bytes ++;
return a;
}



i16 _len(i8* s){
i16 c;
i8* p = s;
for (c=0;*p;p++,c++);
return c;
}

i8 hexchar(i8 c){
 if (c < 10) return (c +'0');
 else return ((c-10)+'A');
}

i8* to_hex(i16 x){
    i8 a_,b_,c_,d_;
    i8 a,b,c,d;
    d_ = (x & 0x000f);
    c_ = ((x & 0x00f0) >> 4);
    b_ = ((x & 0x0f00) >> 8);
    a_ = ((x & 0xf000) >> 12);
    a = hexchar(a_);
    b = hexchar(b_);
    c = hexchar(c_);
    d = hexchar(d_);
    static  i8 buff[5];
    buff[0] = a;
    buff[1] = b;
    buff[2] = c;
    buff[3] = d;
    buff[4] = 0;
    return (i8*)buff;
}
```

### `OS_DEV/Gui/palette.html`

- 1,220 bytes; 70 lines; SHA-256 `f40b120af53a7770e5ccedc8cf176d9337ac7d748b281b529f2f55fe1fb0f41d`.

```html
<html>
<head>
    <style rel="stylesheet">

* {
    border:0px;
    margin:0px;
    padding:0px;
}
html{
    font-size: 16px;
}

main {
    display: flex;
    flex-direction: row;
    gap: 0.5rem;
    margin: 1rem;

}

div {
    height: 60px;
    width: 100px;
    border: 2px solid black;
}


.c0{background:#000000;}
.c2{background:#202020;}
.c3{background:#303030;}
.c4{background:#404040;}
.c5{background:#505050;}
.c6{background:#606060;}
.c7{background:#707070;}
.c8{background:#808080;}
.c9{background:#909090;}
.ca{background:#a0a0a0;}
.cb{background:#b0b0b0;}
.cc{background:#c0c0c0;}
.cd{background:#d0d0d0;}
.ce{background:#e0e0e0;}
.cf{background:#f0f0f0;}
.cfff{background:#ffffff;}



</style>
</head>
<body>
<main>
    <div class = "c0"></div>
    <div class = "c2"></div>
    <div class = "c3"></div>
    <div class = "c4"></div>
    <div class = "c5"></div>
    <div class = "c6"></div>
    <div class = "c7"></div>
    <div class = "c8"></div>
    <div class = "c9"></div>
    <div class = "ca"></div>
    <div class = "cb"></div>
    <div class = "cc"></div>
    <div class = "cd"></div>
    <div class = "ce"></div>
    <div class = "cf"></div>
    <div class = "cfff"></div>
</main>
</body>
</html>
```

### `OS_DEV/Gui/README.md`

- 5,672 bytes; 132 lines; SHA-256 `d23e7d1d0f0268b42aaaee3bb1f028c37fe70a876f12627a8a43dc621446a951`.

````md
# VGrender

VGrender is an experimental DOS graphics demo written in C and 16-bit x86 assembly. It switches to VGA mode `0x12`, reads a BMP file through DOS file services, converts its pixels to the mode's 16-color palette, and plots them through BIOS video services. The repository also contains experimental helpers for drawing pixels, axis-aligned lines, rectangle outlines, and palette entries.

The project is primarily useful for learning about real-mode DOS, BIOS interrupts, C/assembly interfaces, and the constraints of a small graphics program. It is not a portable desktop graphics library.

## Current demo

The entry point is `main.c`. When `GUI.COM` runs, it:

1. Initializes a fixed-size heap.
2. Switches to 640×480, 16-color VGA mode `0x12`.
3. Opens `output.bmp` from the current DOS directory.
4. Prints image metadata and draws the image with its top-left corner at `(50, 50)`.

The filename is currently hardcoded. The loader appends `.bmp`, so its API receives a base name such as `"output"`. There are no command-line options or interactive file picker.

## Capabilities

- Plot pixels using BIOS video services.
- Draw horizontal and vertical lines and rectangle outlines.
- Read BMP files with DOS file open, seek, and buffered read calls.
- Decode uncompressed indexed and true-color BMP pixels, including row padding and top-down images.
- Convert source colors to the 16 colors available in VGA mode `0x12`.
- Use a small fixed-size heap and minimal string and printing helpers.

## BMP compatibility

The reader supports Windows BMP files with a DIB header of at least 40 bytes and uncompressed (`BI_RGB`) pixel data at these depths:

| Bits per pixel | Interpretation |
| --- | --- |
| 1, 4, 8 | Indexed pixels using the BMP color table |
| 16 | Uncompressed RGB 5:5:5 |
| 24 | BGR pixels |
| 32 | BGR pixels; the fourth byte is ignored |

BMP row padding and both bottom-up and top-down row order are handled. Decoded colors are mapped to the nearest color in the 16-color VGA palette, so photos and gradients lose detail. Images are not scaled; pixels outside the 640×480 screen are clipped. The reader rejects compressed BMPs, bitfield-compressed images, OS/2 core headers, unsupported bit depths, and invalid or oversized dimensions.

## Requirements

To rebuild the DOS executable, use a Linux-like environment with:

- GNU Make
- GCC with `-m16` support
- GNU binutils with `elf_i386` support
- NASM

To run it, use a DOS environment or emulator with BIOS video support, such as DOSBox or DOSBox-X. It is not a native Linux or Windows console program.

## Build

From the repository root:

```sh
make
```

The Makefile compiles the C modules, assembles `xgfx.asm`, and links the result into `gui.com`. It then removes intermediate object files. The main build workflow is Make; `Cargo.toml` does not provide a Rust implementation or Cargo build.

## Run in DOSBox

Mount the project directory and launch the executable:

```text
mount c /home/ihitplayzyt/VGrender
c:
gui.com
```

The demo looks for `output.bmp` in the mounted directory. The current `output.bmp` is a 50×50, 24-bit BMP. To use another image without changing source, replace `output.bmp` with it or rename it to `output.bmp`. To use another filename or change the draw position, edit the `parse_bmp` call in `main.c`, rebuild with `make`, and run the new `gui.com`.

## API examples

The shape interfaces are declared in `include/shapes.h`. For example, the intended flow for drawing a horizontal line is:

```c
init_heap();
videomode(x640_480_16);

Point *start = init_point(20, 30, 4);
Point *end = init_point(120, 30, 4);
Line *line = init_line(start, end, 4, 1);
draw_line(line);

dealloc_all();
```

The BMP API is declared in `include/bmp.h`:

```c
Bitmap *image = parse_bmp((i8 *)"output", 50, 50); /* opens output.bmp */
if (image) {
    bmp_show(image);
    draw_bmp(image);
}
```

## Strengths and limitations

### Strengths

- The DOS and BIOS operations are visible in the source rather than hidden behind a large framework.
- The program has a small runtime and demonstrates C calling assembly routines directly.
- BMP pixel data is streamed through a small buffer instead of loading the entire image into memory.

### Limitations

- The program depends on 16-bit x86 real-mode DOS and BIOS services.
- BMP support is limited to the formats listed above; RLE and bitfield compression are not implemented.
- Every visible pixel is plotted through a BIOS interrupt, so large images can render slowly.
- The 16-color output substantially reduces image detail.
- `draw_line` supports only horizontal and vertical lines. `draw_rectangle` draws an outline; solid fill is not implemented.
- The custom bump allocator has no per-object free operation. `dealloc_all()` resets the entire heap.
- Error handling and the custom formatted-print helper are intentionally minimal.

## Source layout

| Path | Purpose |
| --- | --- |
| `main.c` | Demo entry point, heap, DOS file helpers, and basic runtime utilities |
| `bmp.c`, `include/bmp.h` | BMP validation, palette handling, pixel decoding, and drawing |
| `shapes.c`, `include/shapes.h` | Pixel, line, rectangle, and palette helpers |
| `xgfx.asm`, `include/assembly.h`, `include/asm/xgfx.h` | BIOS/DOS interrupt wrappers and fixed heap storage |
| `omnistd.c`, `include/omnistd.h` | Minimal memory, string, and formatted-output helpers |
| `gui.ld` | Linker script for the DOS binary |
| `Makefile` | Build recipe for `gui.com` |
| `GUI_IMAGES/`, `*.bmp` | Development screenshots and image assets |

## License

VGrender is distributed under the GNU General Public License v3.0 only. See [`LICENSE`](LICENSE).
````

### `OS_DEV/Gui/shapes.c`

- 3,629 bytes; 170 lines; SHA-256 `d56dbee3be15acd46d9178493ae1a027295316123f4d4ec2a1262be0cf1677ef`.

```c
/* shapes.c */
#include "shapes.h"
i8 videoflag;
RGB ** Palette_Table;

void videomode(i8 mode){
    if (mode > 0x9f) return;
    videoflag = 1;
    xvideomode(mode);
    return;

}

i16 getmax_x(){return MAX_X-1;}

i16 getmax_y(){return MAX_Y-1;}

i8 draw_point(Point * p){
if (!p || !videoflag) return 0;
i16 xm = getmax_x();
i16 ym = getmax_y();
if (p->x > xm || p->y > ym) return 0;
return xdrawpixel(p->x,p->y,p->color);
}

RGB ** set_all_palettes(){
i16 reg,n;
RGB *col;
i8 r,g,b,h;
static RGB* Palette_table[256];
RGB ** clrptr;
for (n = 0,reg = 0; n < 256;n++){
    if (reg > 15) reg = 0;
    if (!reg) r = g = b = 0;
    else if (reg == 15) r = g = b = 0xff;
    else {
    h = reg+1;
    r = g = b = 0;
    r = g = b = (h << 4);
}
col = init_rgb(r,g,b);
if (!col) return (RGB **)0;
set_palette(n,col);
Palette_table[n] = col;
reg++;
}
clrptr = Palette_table;
return clrptr; 
}

void set_palette(i16 reg,RGB* ptr){
if (!ptr) return;
x_set_palette(reg,ptr->red,ptr->green,ptr->blue);
}

i8 draw_line(Line * l){
if (!l || !videoflag || l->start->x > l->end->x || l->start->y > l->end->y ) return 0;
Point * p;
i16 startx,starty,maxx,maxy,maxx_,maxy_,x,y;
maxx_ = getmax_x();
maxy_ = getmax_y();
if (l->start->x == l->end->x){
    starty = l->start->y;
    startx = l->start->x;
    maxy = l->end->y + l->weight;
    maxx = l->start->x + l->weight;

if (maxy > maxy_) maxy = maxy_;
if (maxx > maxx_) maxx = maxx_;

}
else if (l->start->y == l->end->y){
    startx = l->start->x;
    starty = l->start->y;
    maxy = l->start->y + l->weight;
    maxx = l->end->x + l->weight;

if (maxy > maxy_) maxy = maxy_;
if (maxx > maxx_) maxx = maxx_;
    
}else return 0;
save();
for (x = startx;x <maxx;x++){
for (y = starty;y < maxy;y++){
    p = init_point(x,y,l->color);
    if (p) draw_point(p);
    load();
}

}

return 1;
}


//TODO: Add the functionality to to solid fill of the rectangle
i16 draw_rectangle(Rectangle * re){
if (!re || !videoflag ) return 0;
i16 maxx,maxy;
maxx = getmax_x();
maxy = getmax_y();

if (re->p1->x >= re->p2->x  || re->p1->y >= re->p2->y || re->p1->x > maxx || re->p1->y > maxy) return 0;
Line *t,*b,*r,*l;
Point *tl,*tr,*bl,*br;
tl = re->p1;
br = re->p2;
tr = init_point(br->x,tl->y,re->fgcolor);
bl = init_point(tl->x,br->y,re->fgcolor);
if (!tr || !bl ) return 0;
t = init_line(tl,tr,re->fgcolor,re->weight);
l = init_line(tl,bl,re->fgcolor,re->weight);
r = init_line(tr,br,re->fgcolor,re->weight);
b = init_line(bl,br,re->fgcolor,re->weight);
if (!t || !l || !r || !b) return 0;
draw_line(l);
draw_line(r);
draw_line(b);
draw_line(t);




return 1;
}



Point * init_point(i16 x,i16 y,i8 color){
Point * p = (Point *)alloc(sizeof(Point));
if (!p) return (Point *)0;
p->x = x;
p->y = y;
p->color =  (color)?color:DEFAULT_COLOR;
return p;
}

Line * init_line(Point*p1,Point*p2,i8 color,i16 weight){
if (!p1 || !p2 || !weight) return (Line *)0;
Line * l = (Line *)alloc(sizeof(Line));
if (!l) return (Line *)0;
l->start = p1;
l->end = p2;
l->color = (color)?color:DEFAULT_COLOR;
l->weight = weight;
return l;
}


Rectangle * init_rectangle(Point *p1,Point *p2,i8 fg,i8 bg,i8 fill,i16 weight){
if (!p1 || !p2 || !weight) return (Rectangle*) 0;
Rectangle * rect = (Rectangle*)alloc(sizeof(Rectangle));
if (!rect) return (Rectangle *)0;
rect->p1 = p1;
rect->p2 = p2;
rect->weight = weight;
rect->fgcolor = (fg)?fg:DEFAULT_COLOR;
rect->bgcolor = (bg)?bg:DEFAULT_COLOR;
rect->solid = (fill)?fill:DEFAULT_FILL;
return rect;
}

RGB * init_rgb(i8 r,i8 g,i8 b){
    RGB * rgb = (RGB *)alloc(sizeof(RGB));
    if (!rgb) return (RGB*)0;
    rgb->red = r;
    rgb->blue = b;
    rgb->green = g;
return rgb;
}
```

### `OS_DEV/Gui/src/VGrender.c`

- 96 bytes; 5 lines; SHA-256 `2047464da531cf13578fb3b94781db9c7e2ec74f8a64e9ac46ec255f9c01ecda`.

```c
/* VGrender.c */
#include "include/VGrender.h"


int main(int argc, char *argv[]) { return 0; }
```

### `OS_DEV/Gui/xgfx.asm`

- 2,542 bytes; 191 lines; SHA-256 `f79b95abc3ec450c3fc5ad734a73ab3e4702900d6b7fc4ce2d4c891688e5a0d4`.

```asm
; xgfx.asm
bits 16
%include "xgfx.h"
global exit
global xputchar
global xvideomode
global heap1
global xgetchar
global xdrawpoint_txt
global xdrawpixel
global heapsize
global x_open
global x_move
global x_close
global x_read
global x_set_palette

heap1 dw _heap
_heap:  times 0x1000 db 0x00
        times 0x1000 db 0x00
        times 0x1000 db 0x00
        times 0x1000 db 0x00
        times 0x1000 db 0x00
        times 0x1000 db 0x00
        times 0x1000 db 0x00
        times 0x1000 db 0x00
        times 0x1000 db 0x00
        times 0x1000 db 0x00
        times 0x1000 db 0x00
        times 0x1000 db 0x00

heapsize dw ($$ - _heap)
exit:
        mov ah,0x4c
        xor al,al
        int 0x21
xputchar:
    push bp
    mov bp,sp

    arg ax,0
    mov ah,0x0e
    xor bx,bx
    int 0x10

    mov sp,bp
    pop bp
    ret
xgetchar:
    push bp
    mov bp,sp
    xor ax,ax
    int 0x16
    mov sp,bp
    pop bp
    ret
xvideomode:
    push bp
    mov bp,sp
    arg ax,0
    xor ah,ah
    int 0x10
    mov sp,bp
    pop bp
    ret

xdrawpoint_txt:
    push bp
    mov bp,sp

    arg ax,0
    arg dx,1
    and dx,0xf
    and ax,0xf
    mov dh,al

    xor ax,ax
    mov ah,0x02
    xor bx,bx
    int 0x10

    mov ah,0x0a
    mov al,'+'
    xor bx,bx
    mov cx,0x01
    int 0x10

    mov ax,0x01
    mov sp,bp
    pop bp
    ret

xdrawpixel:
    push bp
    mov bp,sp
    arg cx,0
    arg dx,1
    arg ax,2
    xor bx,bx
    mov ah,0x0c
    int 0x10

    mov sp,bp
    pop bp
    ret



x_open:
    push bp
    mov bp,sp
    mov ax,0x3d00
    arg dx,0
    clc
    int 0x21
    jc .error
    jmp .end
    .error:
        xor ax,ax
    .end:
        mov sp,bp
        pop bp
        ret
x_move:
    push bp
    mov bp,sp 
    mov ax,0x4200
    arg bx,0
    arg dx,1
    arg cx,2
    clc
    int 0x21
    jc .error
    mov ax,0x01
    jmp .end
    .error:
        xor ax,ax
    .end:
        mov sp,bp
        pop bp
        ret 
x_close:
    push bp
    mov bp,sp
    mov ah,3Eh
    arg bx,0
    clc
    int 0x21
    jc .error
    mov ax,0x01
    jmp .end
    .error:
        xor ax,ax
    .end:
        mov sp,bp
        pop bp
        ret
x_read:
    push bp
    mov bp,sp
    mov ax,0x3f00
    arg bx,0
    arg dx,1
    arg cx,2
    clc
    int 0x21
    jc .error
    jmp .end
    .error:
        xor ax,ax
    .end:
    mov sp,bp
    pop bp
    ret 


x_set_palette:
    push bp
    mov bp,sp
    mov ax,0x1010
    arg bx,0
    xor cx,cx
    xor dx,dx
    arg ch,2
    arg cl,3
    arg dh,1
    int 0x10
    
    mov sp,bp
    pop bp
    ret
```

### `OS_DEV/Networks/Networks.c`

- 3,742 bytes; 166 lines; SHA-256 `5d0f8717bf20386059ce52c3402f5fd6388b2c4fe9d004cf0384009a17dca99b`.

```c
/* Networks.c */
#include "Networks.h"

i32 global_id;

int main() { 
srand(getpid());
global_id = rand() % 50000;
Icmp * pkt;
i8* str = (i8*)"Hello";
pkt = init_icmp(echo,str,6);
Ip* ip = init_ip(UDP,(i8*)"192.168.10.5",(i8*)"212.16.16.214",0);
if (!ip) return -1;
ip->payload = pkt;
show_ip(ip,1);
printf("0x%hhx 0x%hhx\n",ip->dstaddr,ip->srcaddr);
print_hex(eval_ip(ip),sizeof(Raw_ip) + sizeof(Raw_icmp) + ip->payload->size);
free(ip->payload);
free(ip);
return 0; }

public void show_ip(Ip* ip,i8 flag){
if (!ip) return;
printf("\n---IP HEADER---\nID : %d\nType : %s\n[ %s ] -> [ %s ]\n   (SRC)      ->     (DST)\n",ip->id,(ip->type == TCP)?"TCP":(ip->type == UDP)?"UDP":(ip->type == ICMP)?"ICMP":"Invalid Type",ipstr(ip->srcaddr),ipstr(ip->dstaddr));
if (ip->payload) helper_ip_icmp(ip->payload,flag);
else printf("-------------\n\n");}


public i8* eval_icmp(Icmp* icmp){
if (!icmp) return (i8*)0;
i8 * p;
Raw_icmp raw;
switch(icmp->type){
case echo:
raw.type = 8;
raw.code = 0;
break;
case echo_reply:
raw.type = 0;
raw.code = 0;
break;
case None:
default:
return (i8*)0;
break;
}
i32 size = sizeof(Raw_icmp) + icmp->size;
if (size & 1) size++;
p = (i8*)malloc(size);
size = sizeof(Raw_icmp);
memcopy(p,&raw,size);
memcopy(p+size,icmp->header,icmp->size);
i16 check = checksum(p,sizeof(Raw_icmp) + icmp->size); 
Raw_icmp * rawp = (Raw_icmp*)p;
rawp->checksum = check;
return p;
}

public i16 checksum(i8* str,i16 size){
i32 acc = 0;
i16 carry,n = size,b,sum;
i16 *p;
for (p = (i16*)str;n;p++,n-=2){
b =*p;
acc += b;
}
carry = (acc & 0xffff0000) >> 16;
sum = acc & 0x0000ffff;
return endian(~(sum + carry));
}


public i32 ipaddr(i8* s){
i8 a[4] = {0},*p,c = 0;
i32 ret;
for (p = s;*p;p++){
if (*p == '.' || *p == '-' || *p == ':') c++;
else{
a[c] *= 10;
a[c] += *p - '0';
}}
ret = (a[3] << 24) | (a[2] << 16) | (a[1] << 8) | a[0];
return ret;
}

public i8* ipstr(i32 addr){
i8 *buff = (i8*)malloc(16);
zero(buff,16);
i8 a[4];
a[0] = (addr & 0xff000000) >> 24;
a[1] = (addr & 0x00ff0000) >> 16;
a[2] = (addr & 0x0000ff00) >> 8;
a[3] = (addr & 0x000000ff);
snprintf((char*)buff, 16, "%u.%u.%u.%u", a[3], a[2], a[1], a[0]);
return buff;
}

public void show_icmp(Icmp* icmp,i8 df){
if (!icmp){return;}
printf("\n---ICMP HEADER---\nType : %s\nSize : %d Bytes\n",(icmp->type == None)?"Default":(icmp->type == echo)?"Echo":(icmp->type == echo_reply)?"Echo Reply":"Invalid Type",icmp->size);
if (df) print_hex(icmp->header,icmp->size);
printf("-------------\n\n");
}

public void helper_ip_icmp(Icmp* icmp,i8 df){
if (!icmp){return;}
printf("\n  [Payload]\n\tType : %s\n\tSize : %d Bytes\n\t",(icmp->type == None)?"Default":(icmp->type == echo)?"Echo":(icmp->type == echo_reply)?"Echo Reply":"Invalid Type",icmp->size);
if (df) print_hex(icmp->header,icmp->size);
printf("-------------\n\n");
}

public i8 * eval_ip(Ip* ip){
if (!ip) return (i8*)0;
Raw_ip raw;
switch(ip->type){
case ICMP:
raw.protocol = 1;
default:
break;} 

raw.checksum = 0;
raw.dscp = 0;
raw.dstaddr = ip->dstaddr;
raw.srcaddr = ip->srcaddr;
raw.ecn = 0;
raw.flags = 0;
raw.frag_offset= 0;
raw.id = endian(ip->id);
raw.ihl = sizeof(Raw_ip)/4;
i16 le;
if (ip->payload) le = raw.ihl*4 +ip->payload->size+ sizeof(Raw_icmp);
else le = raw.len = raw.ihl*4;
raw.len = (ip->payload)? endian(le):raw.ihl*4;
raw.ttl = 250;
raw.version = 4;
if (le % 2) le++;

i8 * p = (i8*)malloc(le);
if (!p){return (i8*)0;}
zero(p,le);
memcopy(p,&raw,sizeof(Raw_ip));
p+=sizeof(Raw_ip);

if (ip->payload){
    i8*k = eval_icmp(ip->payload);
    if (k){copy(p,k,ip->payload->size);}
    free(k);
}
Raw_ip * rawp;
rawp = (Raw_ip*)p;
rawp->checksum = checksum(p,raw.len);
return p;
}

public i16 endian(i16 x){
i8 a,b;
i16 c;
a = x & 0x00ff;
b = (x & 0xff00) >> 8;
c = (a << 8) | b;
return c;
}




```

### `README.md`

- 9,240 bytes; 372 lines; SHA-256 `5ef2722263ee41f7a9896177c34d1092261e9ac54bc6202ffdbdbf41bfdfaa46`.

````md
# OS From Scratch

A hobby operating system development project featuring a custom filesystem, 16-bit GUI, and command-line interface implementation.

## Overview

This project is an educational OS development initiative that implements core operating system components from scratch, including:

- **Custom Filesystem**: A complete filesystem implementation with inode-based structure, bitmap allocation, and directory management
- **16-bit GUI**: Real-mode graphics interface with BMP rendering and shape drawing capabilities
- **Disk Management**: Virtual disk abstraction layer supporting multiple drives
- **Standard Library**: Custom standard library with memory management, string operations, and data structures
- **Command Interface**: CLI for interacting with the filesystem and system components

## Project Structure

```
OS_from_scratch/
├── OS_DEV/
│   ├── api/           # Core API and filesystem implementation
│   │   ├── api.c/h    # Main API functions and error handling
│   │   ├── disk.c/h   # Disk I/O and drive management
│   │   ├── fs.c/h     # Filesystem implementation (inodes, directories, paths)
│   │   ├── stdoslib.c/h # Custom standard library
│   │   └── util.c     # Utility functions
│   ├── Gui/           # 16-bit real-mode GUI
│   │   ├── main.c     # GUI entry point
│   │   ├── shapes.c   # Shape drawing functions
│   │   ├── bmp.c      # BMP image parsing and rendering
│   │   ├── omnistd.c  # GUI standard library
│   │   └── xgfx.asm   # Assembly graphics routines
│   ├── cmnd/          # Command-line interface
│   │   ├── cmnd.c/h   # CLI implementation
│   ├── Drive/         # Virtual disk images
│   │   ├── Disk.1     # First virtual drive (32MB)
│   │   └── Disk.2     # Second virtual drive (32MB)
│   └── util/          # Compiled utility binary
└── README.md
```

## Dependencies

### Build Dependencies

- **GCC**: GNU Compiler Collection (with C2x/C23 support)
- **NASM**: Netwide Assembler (for GUI assembly code)
- **LD**: GNU Linker
- **Make**: Build automation tool

### System Dependencies

- Linux operating system
- Standard C library headers
- POSIX system calls (unistd.h, sys/stat.h, fcntl.h)

## Building

### Build All Components

```bash
cd OS_DEV/api
make

cd ../cmnd
make

cd ../Gui
make
```

### Individual Component Builds

**API Library (Shared Object & Utility):**
```bash
cd OS_DEV/api
make clean
make
```
This builds:
- `api.so` - Shared library containing filesystem and disk APIs
- `../util` - Utility binary

**Command-Line Interface:**
```bash
cd OS_DEV/cmnd
make clean
make
```
This builds:
- `cmnd` - Command-line interface executable

**GUI (16-bit Binary):**
```bash
cd OS_DEV/Gui
make clean
make
```
This builds:
- `gui.com` - 16-bit real-mode GUI binary

### Clean Build Artifacts

```bash
# API
cd OS_DEV/api && make clean

# Command
cd OS_DEV/cmnd && make clean

# GUI
cd OS_DEV/Gui && make clean
```

## Usage

### Setting Up Virtual Disks

The project uses virtual disk images located in `OS_DEV/Drive/`. Ensure these files exist:

```bash
# Create 32MB disk images if needed
dd if=/dev/zero of=OS_DEV/Drive/Disk.1 bs=512 count=65536
dd if=/dev/zero of=OS_DEV/Drive/Disk.2 bs=512 count=65536
```

**Note**: The disk path is hardcoded in `disk.h`. Update the `Basepath` macro if your disks are located elsewhere:

```c
#define Basepath "/path/to/your/Drive/Disk."
```

### Running the Command-Line Interface

```bash
cd OS_DEV/cmnd
./cmnd
```

The CLI initializes the filesystem and mounts the virtual disks.

### Running the GUI

The GUI is a 16-bit real-mode binary designed to run in a DOS emulator or similar environment:

```bash
cd OS_DEV/Gui
# Use with DOSBox, QEMU, or similar 16-bit environment
dosbox gui.com
```

### Using the API Library

The `api.so` shared library can be linked against your own programs:

```c
#include "api.h"
#include "os.h"

int main() {
    init();  // Initialize the OS API
    // Use filesystem functions
    return 0;
}
```

Compile with:
```bash
gcc -o myprogram myprogram.c -L./OS_DEV/api -l:api.so -I./OS_DEV/api
```

## Filesystem Architecture

### Design

The filesystem uses an inode-based design with the following characteristics:

- **Block Size**: 512 bytes
- **Inode Size**: 32 bytes
- **Inodes per Block**: 16
- **Direct Pointers per Inode**: 8
- **Indirect Pointer Support**: Single-level indirection
- **Filename Format**: 8.3 (8 characters name, 3 character extension)

### Key Structures

**Superblock**: Contains filesystem metadata including:
- Boot sector (500 bytes)
- Total blocks
- Total inodes
- Inode block count
- Magic string (0xfade, 0xaa55)

**Inode**: Represents files and directories with:
- Valid type (File/Directory/Invalid)
- Size in bytes
- Filename (8.3 format)
- Indirect pointer
- 8 direct block pointers

**Directory**: Special inodes containing:
- Direct pointers to child inodes
- Optional indirect pointer for additional entries

### Filesystem Operations

The API provides the following operations:

- **Mount/Unmount**: `fsmount()`, `fsunmount()`
- **Directory Operations**: `open_dir()`, `listfiles()`, `mkdirectory()`
- **Path Operations**: `init_path()`, `eval_path()`, `path2inode()`
- **Inode Management**: `create_inode()`, `fetchinode()`, `inode_dealloc()`
- **Bitmap Management**: `mkbitmap()`, `allocbitmap()`, `freebitmap()`

## Examples

### Example 1: Initializing the Filesystem

```c
#include "os.h"

int main() {
    init();  // Initialize OS API (mounts disks automatically)
    printf("Filesystem initialized\n");
    return 0;
}
```

### Example 2: Creating a Directory

```c
#include "fs.h"

// Create directory "c:/helog"
ptr dir_idx = mkdirectory((i8*)"c:/helog");
if (dir_idx) {
    printf("Directory created successfully\n");
} else {
    printf("Failed to create directory\n");
}
```

### Example 3: Listing Directory Contents

```c
#include "fs.h"

Dir *dir = open_dir((i8*)"c:/");
if (dir) {
    show_ls(dir->entrys);
    dealloc(dir);
}
```

### Example 4: Filesystem Information

```c
#include "fs.h"

Filesystem *fs = FileDescriptors[0];  // Get mounted filesystem
if (fs) {
    fsshow(fs);  // Print filesystem metadata
    print_inodes(fs);  // List all active inodes
}
```

## Error Handling

The API uses a global error number system with the following error codes:

| Error Code | Description |
|------------|-------------|
| 0 | No Errors |
| 1 | Bad/Invalid FD |
| 2 | I/O Error |
| 3 | Closed FD |
| 4 | Init not called |
| 5 | Buffer Overflow |
| 6 | Disk not mounted |
| 7 | Disk IO Error |
| 8 | Unclosed/Busy File |
| 9 | Memory Error |
| 10 | Invalid Argument(s) |
| 11 | Invalid File/Dir Name |
| 12 | Invalid Inode |
| 13 | Limit Reached |
| 14 | Network Error |
| 15 | Invalid Directory |
| 16 | Mismatched Types |
| 17 | Path Not Found |
| 18 | Unable to Open Dir/File |

Use `get_errno()` to retrieve the last error and `print_err()` to print error details.

## Technical Details

### Memory Management

The project uses custom memory allocation macros:
- `alloc(size)` - Wrapper around malloc
- `dealloc(ptr)` - Wrapper around free
- `zero(ptr, len)` - Zero out memory

### Type System

Custom integer types are used throughout:
- `i8` - unsigned char (8-bit)
- `i16` - unsigned short (16-bit)
- `i32` - unsigned int (32-bit)
- `i64` - unsigned long (64-bit)

### Visibility Attributes

GCC visibility attributes control symbol export:
- `public` - Default visibility (exported)
- `internal` - Hidden visibility (internal)
- `private` - Static (file-local)

## GUI Component

The GUI component runs in 16-bit real mode and provides:

- **Video Modes**: Support for various resolutions (e.g., 640x480 16-color)
- **BMP Rendering**: Parse and display BMP images
- **Shape Drawing**: Draw basic shapes (lines, rectangles, etc.)
- **Custom Heap**: Simple memory allocator for GUI operations
- **Assembly Graphics**: Low-level graphics routines in xgfx.asm

### Building GUI Requirements

The GUI requires:
- 16-bit compiler flags (`-m16`)
- Freestanding environment (`-ffreestanding`)
- Custom linker script (`gui.ld`)
- NASM for assembly files

## Known Limitations

- Disk path is hardcoded in `disk.h`
- GUI requires 16-bit environment (DOS emulator)
- Filesystem currently supports basic operations only
- No network implementation (placeholder)
- Limited error recovery mechanisms
- No multi-threading support

## Future Work

- [ ] Implement file read/write operations
- [ ] Add network stack support
- [ ] Improve error handling and recovery
- [ ] Add more filesystem features (permissions, timestamps)
- [ ] Expand GUI capabilities
- [ ] Add shell commands to CLI
- [ ] Implement process management
- [ ] Add memory protection

## License

This is a hobby/educational project. Use at your own risk.

## Contributing

This is a personal learning project. Suggestions and improvements are welcome through issues and pull requests.

## Author

IhitplayzYT

## Acknowledgments

- Inspired by various OS development tutorials and resources
- Uses concepts from UNIX filesystem design
- Implements standard algorithms for data structures
````
