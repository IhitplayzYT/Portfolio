# VGrender — Project context archive

> Generated 2026-12-18 from `Projects/VGrender`. Complete included text files are embedded below.

## Project metadata

- Name: `VGrender`
- Greek sin: gamma
- Era: I — The Primordial Sins
- Sin: Gamma
- Subtitle: An DOS graphics demo built with C and 16-bit x86 assembly.
- Description: VGrender loads a Windows BMP through DOS file services, converts its pixels to the 16-color VGA palette, and draws the result with BIOS video services. Alongside the image loader, it includes small helpers for pixels, horizontal and vertical lines, rectangle outlines, and palette entries.
- GitHub repository: https://github.com/IhitplayzYT/VGrender
- Technology stack: C, 16-bit x86 Assembly, DOS, BIOS, Make
- Source directory: `Projects/VGrender/`
- Included readable files: 20 (68,057 bytes)
- Excluded paths/assets: 13 (7,766,787 bytes)

## Directory and file inventory

```text
VGrender/
  .env [excluded; 0 bytes]
  bmp.c
  Cargo.toml
  demo.mp4 [excluded; 6,559,765 bytes]
  docker-compose.yml
  dots.bmp [excluded; 6,074 bytes]
  gui.com [excluded; 62,853 bytes]
  gui.ld
  GUI_IMAGES/
  GUI_IMAGES/Screenshot_20250930_154539.png [excluded; 27,885 bytes]
  GUI_IMAGES/Screenshot_20250930_154559.png [excluded; 5,737 bytes]
  GUI_IMAGES/Screenshot_20250930_154621.png [excluded; 3,467 bytes]
  GUI_IMAGES/Screenshot_20250930_154632.png [excluded; 5,182 bytes]
  include/
  include/asm/
  include/asm/xgfx.h
  include/assembly.h
  include/bmp.h
  include/gui.h
  include/omnistd.h
  include/shapes.h
  include/VGrender.h
  LICENSE
  main.c
  Makefile
  omnistd.c
  output.bmp [excluded; 7,738 bytes]
  palette.html
  README.md
  s2.bmp [excluded; 12,410 bytes]
  sample1.bmp [excluded; 823,122 bytes]
  shapes.c
  sk.bmp [excluded; 120,122 bytes]
  src/
  src/VGrender.c
  xgfx.asm
  ♡゙ Shikimori Micchon icon by me(1).jpg [excluded; 132,432 bytes]
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 6,794,815 bytes across files.
- `build/` — pruned directory; 0 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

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
- `.env` — sensitive configuration; 0 bytes
- `demo.mp4` — binary or non-UTF-8 asset; 6,559,765 bytes
- `dots.bmp` — binary or non-UTF-8 asset; 6,074 bytes
- `gui.com` — binary or non-UTF-8 asset; 62,853 bytes
- `GUI_IMAGES/Screenshot_20250930_154539.png` — binary or non-UTF-8 asset; 27,885 bytes
- `GUI_IMAGES/Screenshot_20250930_154559.png` — binary or non-UTF-8 asset; 5,737 bytes
- `GUI_IMAGES/Screenshot_20250930_154621.png` — binary or non-UTF-8 asset; 3,467 bytes
- `GUI_IMAGES/Screenshot_20250930_154632.png` — binary or non-UTF-8 asset; 5,182 bytes
- `output.bmp` — binary or non-UTF-8 asset; 7,738 bytes
- `s2.bmp` — binary or non-UTF-8 asset; 12,410 bytes
- `sample1.bmp` — binary or non-UTF-8 asset; 823,122 bytes
- `sk.bmp` — binary or non-UTF-8 asset; 120,122 bytes
- `♡゙ Shikimori Micchon icon by me(1).jpg` — binary or non-UTF-8 asset; 132,432 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `bmp.c`
- 5: `typedef struct s_bmp_palette_entry {`
- 12: `typedef struct s_bmp_stream {`
- 102: `void bmp_show(Bitmap *bmp) {`
- 167: `i8 draw_bmp(Bitmap *bmp) {`

### `main.c`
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

### `omnistd.c`
- 5: `void _copy(i8* a,i8* b,i16 size,i8 flag){`
- 13: `void _fill(i8*a,i8 c,i16 n,i8 flag){`
- 20: `i8* _snprintf(i8*a,i16 size,i8* frmt,...){`
- 108: `i16 _len(i8* s){`
- 115: `i8 hexchar(i8 c){`
- 117: `else return ((c-10)+'A');`
- 120: `i8* to_hex(i16 x){`

### `shapes.c`
- 6: `void videomode(i8 mode){`
- 14: `i16 getmax_x(){return MAX_X-1;}`
- 16: `i16 getmax_y(){return MAX_Y-1;}`
- 18: `i8 draw_point(Point * p){`
- 23: `return xdrawpixel(p->x,p->y,p->color);`
- 51: `void set_palette(i16 reg,RGB* ptr){`
- 56: `i8 draw_line(Line * l){`
- 72: `else if (l->start->y == l->end->y){`
- 97: `i16 draw_rectangle(Rectangle * re){`

### `include/assembly.h`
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

### `include/bmp.h`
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

### `include/gui.h`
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

### `include/omnistd.h`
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

### `include/shapes.h`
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

### `include/VGrender.h`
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

### `src/VGrender.c`
- 5: `int main(int argc, char *argv[]) { return 0; }`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `bmp.c`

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

### `Cargo.toml`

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

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `gui.ld`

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

### `include/asm/xgfx.h`

- 90 bytes; 7 lines; SHA-256 `78630976d87d8cb827fb7b4016ae27e479486adb8f0354c589573037490dfc63`.

```c
; xgfx.h
bits 16

%macro arg 2
    %%of equ ((4*%2)+6)
        mov %1,[bp+%%of]
%endmacro
```

### `include/assembly.h`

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

### `include/bmp.h`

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

### `include/gui.h`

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

### `include/omnistd.h`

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

### `include/shapes.h`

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

### `include/VGrender.h`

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

### `LICENSE`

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

### `main.c`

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

### `Makefile`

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

### `omnistd.c`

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

### `palette.html`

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

### `README.md`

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

### `shapes.c`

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

### `src/VGrender.c`

- 96 bytes; 5 lines; SHA-256 `2047464da531cf13578fb3b94781db9c7e2ec74f8a64e9ac46ec255f9c01ecda`.

```c
/* VGrender.c */
#include "include/VGrender.h"


int main(int argc, char *argv[]) { return 0; }
```

### `xgfx.asm`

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
