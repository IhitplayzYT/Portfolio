# Stdoslib — Project context archive

> Generated 2026-12-18 from `Projects/Stdoslib`. Complete included text files are embedded below.

## Project metadata

- Name: `Stdoslib`
- Greek sin: omicron
- Era: III — The Sins of Chaos and Judgment
- Sin: Omicron
- Subtitle: A C11 utility library for strings, memory, type-dispatch macros, pointer containers, and systems helpers.
- Description: Stdoslib collects a broad set of C helpers behind one header: scalar typedefs, memory and string operations, bit manipulation, numeric conversion and selection macros, sorting, tokenization, pointer-based Vector/Tuple/Iterator records, IP and byte-order helpers, timing, and simple text classification. Treat this as an active utility-library project and inspect the documented contracts before depending on individual helpers.
- GitHub repository: https://github.com/IhitplayzYT/Stdoslib
- Technology stack: C11, GNU C, C standard library, Functional macros, Systems utilities
- Source directory: `Projects/Stdoslib/`
- Included readable files: 6 (149,153 bytes)
- Excluded paths/assets: 4 (99,854 bytes)

## Directory and file inventory

```text
Stdoslib/
  include/
  include/stdoslib.h
  libstdoslib.a [excluded; 23,790 bytes]
  libstdoslib.so [excluded; 30,560 bytes]
  Makefile
  README.md
  src/
  src/stdoslib.c
  src/stdoslib.o [excluded; 22,752 bytes]
  stdoslib.c
  stdoslib.h
  stdoslib.o [excluded; 22,752 bytes]
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 178,262 bytes across files.

## Dependency and build files

- `Makefile`

## README documentation and usage

### `README.md`

# Stdoslib

A functional paradigm based library for C containing many convenient macros and functions for systems programming, data manipulation, and general-purpose utilities.

## Why Stdoslib?

Stdoslib was created to provide C developers with a modern, functional-style library that simplifies common programming tasks. It offers:

- **Type-safe macros** using C11 `_Generic` for type dispatch
- **Memory management utilities** with custom allocators and helpers
- **Data structures** (Vector, Iterator, Tuple) with functional APIs
- **String manipulation** functions for common operations
- **Bit manipulation** utilities for low-level programming
- **Network utilities** for IP address and port handling
- **Time functions** for performance measurement and time tracking
- **Sorting algorithms** with type-specific implementations
- **Functional programming patterns** like map, filter, reduce (via macros)

## Dependencies

Stdoslib has no external dependencies. It only requires:
- A C compiler supporting C11 or later (GCC, Clang, etc.)
- Standard C library (`stdio.h`, `stdlib.h`, `unistd.h`)
- GNU C extensions (for attributes like `__attribute__((visibility))`)

## Installation

### From Source

1. Clone the repository:
```bash
git clone https://github.com/IhitplayzYT/Stdoslib.git
cd Stdoslib
```

2. Build the library:
```bash
make
```

This will generate:
- `libstdoslib.a` - Static library
- `libstdoslib.so` - Shared library

3. Install system-wide (optional):
```bash
sudo make install
```

This installs to:
- Header: `/usr/local/include/stdoslib.h`
- Libraries: `/usr/local/lib/`

### Uninstall

To uninstall from system:
```bash
cd Stdoslib
sudo make uninstall
```

## Usage

### Basic Example

```c
#include <stdoslib.h>

int main() {
    // String manipulation
    i8 *str = (i8*)"Hello";
    i8 *upper = touppr(str);
    printf("Uppercase: %s\n", upper);
    
    // Memory operations
    i8 buffer[256];
    fill(buffer, 256, 0);
    
    // Type conversions
    i32 num = stoi("12345");
    printf("Number: %d\n", num);
    
    // Sorting
    i32 arr[] = {5, 2, 8, 1, 9};
    sort(arr, 5, 1);  // Ascending sort
    
    // Vector usage
    Vector *vec = new(Vector, (void*)42, sizeof(i32));
    vec->append(vec, (void*)100);
    
    return 0;
}
```

### Compilation

Compile your program with Stdoslib:

```bash
# Using static library
gcc -o myprogram myprogram.c -L. -lstdoslib

# Using shared library
gcc -o myprogram myprogram.c -L. -lstdoslib

# With library in standard path
gcc -o myprogram myprogram.c -lstdoslib
```

## Features & API Overview

### Type Definitions

Stdoslib provides consistent type aliases:
- `i8, i16, i32, i64` - Unsigned integers (8, 16, 32, 64 bit)
- `u8, u16, u32, u64` - Unsigned integers (alternative naming)
- `s8, s16, s32, s64` - Signed integers (8, 16, 32, 64 bit)
- `f32, f64` - Floating point (32, 64 bit)
- `byte` - Unsigned byte
- `boolean` - Boolean type

### Memory Management

```c
// Allocation
void *ptr = alloc(size);
dealloc(ptr);

// Memory operations
fill(dest, len, byte);      // Fill memory with byte
copy(dest, src, len);       // Copy memory
memcopy(dest, src, len);    // Memory copy
zero(src, len);             // Zero memory
memcomp(mem1, mem2, len);   // Compare memory
```

### String Operations

```c
// String manipulation
strcopy(dest, src);         // Copy string
strncopy(dest, src, len);  // Copy n chars
concat(str1, str2);         // Concatenate strings
len(str);                   // String length
strcomp(s1, s2);            // String comparison

// Case conversion
touppr(str);                // To uppercase
tolwr(str);                 // To lowercase
toupprn(str, len);          // To uppercase (n chars)
tolwrn(str, len);           // To lowercase (n chars)

// Search
strchar(str, ch);           // Find character
strcharidx(str, ch);        // Find character index
strstrs(haystack, needle);  // Find substring
strstrsidx(haystack, needle); // Find substring index

// Tokenization
tokenise(str, delimiter);   // Split string into tokens
```

### Data Structures

#### Vector
```c
Vector *vec = new(Vector, data, sizeof(type));
vec->append(vec, item);
vec->pop(vec);
Iterator *it = vec->iterator(vec);
```

#### Iterator
```c
Iterator *it = Iterator_init(vector);
void *item;
while ((item = it->next(it))) {
    // Process item
}
```

#### Tuple
```c
Tuple *tup = new(Tuple, item1, item2, item3, NULL);
tup->add(tup, item4);
```

### Sorting

```c
// Numeric arrays
i32 arr[] = {3, 1, 4, 1, 5};
sort(arr, 5, 1);  // 1 = ascending, 0 = descending

// String arrays
char *strs[] = {"banana", "apple", "cherry"};
sort(strs, 3, 1);
```

### Bit Manipulation

```c
// Single bit operations
getbit(mem, n);       // Get nth bit
setbit(mem, n);       // Set nth bit
unsetbit(mem, n);     // Unset nth bit
flipbit(mem, n);      // Flip nth bit

// Byte operations
flip_byte(ch);        // Flip all bits in byte
invert_bits(str, len); // Invert bits in buffer
```

### Network Utilities

```c
// IP address conversion
i32 addr = ipaddr("192.168.1.1");
i8 *str = ipstr(addr);

// Port conversion
i16 port = net_port(8080);

// Endian conversion
i16 val16 = endian16(x);
i32 val32 = endian32(x);
i64 val64 = endian64(x);
```

### Time Functions

```c
// Performance measurement
i64 ticks = ticks_elapsed();
i64 freq = tick_freq();
i64 seconds = seconds_elapsed();

// Time formatting
Time *t = curr_time();
i8 *formatted = fmttime(t);
```

### Type Conversion

```c
// String to number
i8 n8 = stoi8("123");
i16 n16 = stoi16("12345");
i32 n32 = stoi32("123456789");
i64 n64 = stoi64("1234567890123");
int n = stoi("123");

// Number to string
i8 *hex = ascii2hex(byte);
i8 byte = hex2ascii("FF");
```

### Mathematical Operations

```c
// Power function
double result = pow(base, exponent);

// Division
i16 result = ceil_div(a, b);  // Ceiling division
i16 result = floor_div(a, b);  // Floor division

// Precision
double rounded = precision(value, decimals);
```

### Validation Functions

```c
// Type checking
is_alphabetic(str);     // Check if alphabetic
is_numeric(str);        // Check if numeric
is_alphanumeric(str);  // Check if alphanumeric

// Type assertion
Type t = assert_type(str);  // Returns: t_char, t_int, t_float, t_bool, t_charptr
```

### Utility Macros

```c
// Free multiple pointers
FREE(ptr1, ptr2, ptr3);

// Print arrays
printarr(arr, length);

// Min/Max operations
min(x, y, z, ...);
max(x, y, z, ...);

// Arithmetic operations
sum(x, y, z, ...);
sub(x, y, z, ...);
mul(x, y, z, ...);
div(x, y, z, ...);
```

## Examples

### Example 1: String Processing

```c
#include <stdoslib.h>

int main() {
    i8 *text = (i8*)"Hello World";
    i8 *upper = touppr(text);
    i8 *lower = tolwr(text);
    
    printf("Original: %s\n", text);
    printf("Upper: %s\n", upper);
    printf("Lower: %s\n", lower);
    
    // Tokenize
    Tokens *toks = tokenise(text, ' ');
    print_s_Tok_ret(toks);
    
    return 0;
}
```

### Example 2: Sorting Arrays

```c
#include <stdoslib.h>

int main() {
    i32 numbers[] = {64, 34, 25, 12, 22, 11, 90};
    i16 len = 7;
    
    printf("Before sort: ");
    printarr(numbers, len);
    
    sort(numbers, len, 1);  // Ascending
    
    printf("After sort: ");
    printarr(numbers, len);
    
    return 0;
}
```

### Example 3: Vector Operations

```c
#include <stdoslib.h>

int main() {
    Vector *vec = new(Vector, (void*)10, sizeof(i32));
    
    vec->append(vec, (void*)20);
    vec->append(vec, (void*)30);
    vec->append(vec, (void*)40);
    
    Iterator *it = vec->iterator(vec);
    void *item;
    while ((item = it->next(it))) {
        printf("Item: %d\n", (i32)item);
    }
    
    return 0;
}
```

### Example 4: Bit Manipulation

```c
#include <stdoslib.h>

int main() {
    i8 byte = 0b10101010;
    
    printf("Original: ");
    print_bytes(&byte, 1);
    
    setbit(&byte, 0);
    printf("After set bit 0: ");
    print_bytes(&byte, 1);
    
    flipbit(&byte, 1);
    printf("After flip bit 1: ");
    print_bytes(&byte, 1);
    
    return 0;
}
```

## Project Structure

```
Stdoslib/
├── include/
│   └── stdoslib.h       # Public header file
├── src/
│   └── stdoslib.c      # Implementation
├── Makefile            # Build configuration
└── README.md           # This file
```

## Building from Source

```bash
# Clean build artifacts
make clean

# Build static and shared libraries
make

# Install system-wide
sudo make install

# Uninstall
sudo make uninstall
```

## License

This project is provided as-is for educational and commercial use.

## Contributing

Contributions are welcome! Please ensure:
- Code follows the existing style
- Functions are documented
- Changes don't break existing functionality
- Tests are added for new features

## Notes

- The library uses GCC-specific attributes for visibility control
- Some functions use static buffers (e.g., `concat`) - be aware of reentrancy
- The library is designed for systems programming and may not be suitable for all use cases
- Warnings during compilation are acceptable as noted in requirements

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `libstdoslib.a` — binary or non-UTF-8 asset; 23,790 bytes
- `libstdoslib.so` — binary or non-UTF-8 asset; 30,560 bytes
- `src/stdoslib.o` — binary or non-UTF-8 asset; 22,752 bytes
- `stdoslib.o` — binary or non-UTF-8 asset; 22,752 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `stdoslib.c`
- 19: `void print_hex(void *str, i32 n) {`
- 25: `else printf("     "); }`
- 183: `return endian16(x);`
- 234: `void* next(Iterator* iter){`
- 304: `else if (s[i] >= '0' && s[i] <= '9') {ret += (s[i] - '0') * _pow(10,l-i-1);flag = 1;}`
- 305: `else if (s[i] == ',' || s[i] == '_'){continue;}`
- 306: `else if (s[i] == '+' && !flag){continue;}`
- 307: `else if (s[i] == '+' && flag){return __INT32_MAX__;}`
- 308: `else if (s[i] == '-' && !flag){ret *= -1;}`
- 309: `else if (s[i] == '-' && flag){return __INT32_MAX__;}`
- 356: `return ticks_elapsed() / tick_freq();`
- 461: `struct s_Tok_ret *res = (struct s_Tok_ret*)alloc(sizeof(struct s_Tok_ret));`
- 539: `else if(s[i] >= 'a' && s[i] <= 'f'){ret += ((s[i] -'a'+10) * k);}`
- 638: `else if (s[i] == 'e' || s[i] == 'E'){`
- 642: `else if (s[i] == '.'){`

### `stdoslib.h`
- 9: `#define MAX_OBJECTS 2000`
- 30: `#define true 1`
- 31: `#define True 1`
- 32: `#define false 0`
- 33: `#define False 0`
- 34: `#define I8_MAX 256`
- 35: `#define I8_MIN 0`
- 36: `#define I16_MAX 65536`
- 37: `#define I16_MIN 0`
- 38: `#define I32_MAX 4294967296`
- 39: `#define I32_MIN 0`
- 40: `#define I64_MAX 18446744073709551616`
- 41: `#define I64_MIN 0`
- 42: `#define S8_MAX 127`
- 43: `#define S8_MIN -128`
- 44: `#define S16_MAX 32767`
- 45: `#define S16_MIN -32768`
- 46: `#define S32_MAX 2147483647`
- 47: `#define S32_MIN -2147483648`
- 48: `#define S64_MAX 9223372036854775807`
- 49: `#define S64_MIN -9223372036854775808`
- 50: `#define BUFF256 256`
- 51: `#define BUFF512 512`
- 52: `#define BUFF1024 1024`
- 53: `#define BUFF2048 2048`
- 54: `#define BUFF4096 4096`
- 55: `#define BUFF8192 8192`
- 56: `#define KiB 1024`
- 57: `#define KB 1000`
- 58: `#define MiB 1048576`
- 59: `#define MB 1000000`
- 60: `#define GiB 1073741824`
- 61: `#define GB 1000000000`
- 62: `#define ERR_STR "Error %d:[%s;%d]: %s\n"`
- 63: `#define public __attribute__((visibility("default")))`
- 64: `#define internal __attribute__((visibility("hidden")))`
- 65: `#define constructor __attribute__((constructor))`
- 66: `#define private static`
- 67: `#define packed __attribute__((packed))`
- 68: `#define FREE(a, ...) freeall(a, __VA_ARGS__, NULL)`
- 69: `#define max(a, b) (a) >= (b) ? (a) : (b)`
- 70: `#define min(a, b) (a) <= (b) ? (a) : (b)`
- 71: `#define inc_range(a, lo, hi) (a) >= (lo) && (a) <= (hi)`
- 72: `#define n_inc_range(a, lo, hi) (a) > (lo) && (a) < (hi)`
- 73: `#define clamp(a, lo, hi) max((hi), min((lo), (a)))`
- 75: `#define va_start(ap, last) __builtin_va_start(ap, last)`
- 76: `#define va_arg(ap, type) __builtin_va_arg(ap, type)`
- 77: `#define va_end(ap) __builtin_va_end(ap)`
- 78: `#define trash(arg, ...) ((void)0)`
- 79: `#define use(a) ((void)(a))`
- 80: `#define STD_COMPARATOR(a, b) ((a) > (b))`
- 81: `#define STR_COMPARATOR(a, b) (strcomp((a), (b)))`
- 83: `typedef enum Type { t_char, t_int, t_float, t_charptr, t_bool } Type;`
- 85: `#define alloc(size)                                                            \`
- 87: `#define dealloc(ptr)                                                           \`
- 89: `#define fill(dest, len, byte)                                                  \`
- 92: `#define strcopy(dest, src)                                                     \`
- 94: `#define copy(dest, src, len)                                                   \`
- 97: `#define strncopy(dest, src, len)                                               \`
- 100: `#define memcopy(dest, src, len)                                                \`
- 103: `#define kprintf(format, args...)                                               \`
- 105: `#define zero(src, len) _fill((i8 *)src, len, 0) // Zeros out len bytes in src`
- 106: `#define memcomp(mem1, mem2, len)                                               \`
- 109: `#define strcomp(s1, s2)                                                        \`
- 111: `#define freq(x, y)                                                             \`
- 121: `#define new(NAME, ...)                                                         \`
- 126: `#define compare(x, y) _compare((x), (y)) && ((x) == (y))`
- 127: `#define _compare(x, y)                                                         \`
- 150: `struct s_iter {`
- 155: `typedef struct s_iter Iterator;`
- 158: `struct s_vector {`
- 166: `typedef struct s_vector Vector;`
- 169: `struct s_tuple {`
- 174: `typedef struct s_tuple Tuple;`
- 177: `struct s_time {`
- 188: `typedef struct s_time Time;`
- 191: `#define DEFINE_NUM_SORT(TYPE, NAME)                                            \`
- 220: `#define DEFINE_STRING_SORT(TYPE, NAME)                                         \`
- 250: `#define DEFINE_MIN_STR(TYPE, name)                                             \`
- 265: `#define DEFINE_MAX_STR(TYPE, name)                                             \`
- 280: `#define DEFINE_MIN(TYPE, name)                                                 \`
- 295: `#define DEFINE_MAX(TYPE, name)                                                 \`
- 309: `#define DEFINE_MIN_ARR(TYPE, name)                                             \`
- 323: `#define DEFINE_MAX_ARR(TYPE, name)                                             \`
- 337: `#define DEFINE_MIN_ARR_S(TYPE, name)                                           \`
- 351: `#define DEFINE_MAX_ARR_S(TYPE, name)                                           \`
- 365: `#define IMP_DEF`
- 424: `#define DEF_PRINT_ARR(TYPE, name, fmt)                                         \`
- 436: `#define DEF_PRINT_ARGS(TYPE, name, fmt)                                        \`
- 470: `#define printarr(x, ...)                                                       \`
- 498: `typedef struct sv_Metadata {`
- 502: `typedef struct s_Vector {`
- 508: `#define mkvec(arr, cap)                                                        \`
- 518: `#define v_push(arr, data)                                                      \`
- 536: `#define v_pop(arr)                                                             \`
- 543: `#define v_free(arr)                                                            \`
- 550: `#define v_len(arr) ((v_Metadata *)(arr) - 1)->len`
- 551: `#define v_cap(arr) ((v_Metadata *)(arr) - 1)->cap`
- 552: `#define v_free(arr)                                                            \`
- 560: `#define SORT_ARGS(_1, _2, name, ...) name`
- 562: `#define v_sort(...) SORT_ARGS(__VA_ARGS__, sort_def, sort_by)(__VA_ARGS__)`
- 564: `#define v_slice(arr, l, r)                                                     \`
- 577: `#define sort_def(arr)                                                          \`
- 583: `#define __MERGE__SORT(arr, l, r, cmp)                                          \`
- 593: `#define merge(arr, l, m, r, cmp)                                               \`
- 611: `typedef struct ss_Metadata {`
- 615: `typedef struct s_String {`
- 620: `#define mkstr(arr, cap)                                                        \`
- 630: `#define s_push(arr, str)                                                       \`
- 649: `#define s_pop(arr)                                                             \`
- 675: `#define DEF_FIXED(TYPE, name)                                                  \`
- 687: `#define strreverse(x, y)                                                       \`
- 690: `#define max(x, ...)                                                            \`
- 716: `#define pre_concat(x, y) x##y`
- 718: `#define min(x, ...)                                                            \`
- 744: `#define DEFINE_SUM(TYPE)                                                       \`
- 755: `#define DEFINE_SUB(TYPE)                                                       \`
- 766: `#define DEFINE_MUL(TYPE)                                                       \`
- 777: `#define DEFINE_DIV(TYPE)                                                       \`
- 799: `#define sum(x, ...)                                                            \`
- 808: `#define sub(x, ...)                                                            \`
- 817: `#define mul(x, ...)                                                            \`
- 826: `#define div(x, ...)                                                            \`
- 835: `#define sort(x, l, f)                                                          \`
- 849: `#define stoi(x) _stoi((i8 *)x)`
- 850: `#define stoi8(x) _stoi8((i8 *)x)`
- 851: `#define stoi16(x) _stoi16((i8 *)x)`
- 852: `#define stoi32(x) _stoi32((i8 *)x)`
- 853: `#define stoi64(x) _stoi64((i8 *)x)`
- 854: `#define pow(x, y) _pow((double)x, (int)y)`
- 856: `#define endian(x) _Generic((x), i16: endian16, i32: endian32, i64: endian64)(x)`
- 858: `#define DEF_LEN(TYPE, name)                                                    \`
- 870: `#define len(x) _Generic((x), i8 *: len_i8, s8 *: len_s8, char *: len_char)(x)`
- 872: `#define print(fmt, ...) vprintf(fmt, __VA_ARGS__)`
- 885: `#define PRNG_H`
- 1036: `#define init_filter(TYPE, fxn)                                                 \`
- 1056: `struct s_Tok_ret {`
- 1060: `typedef struct s_Tok_ret Tokens;`
- 1064: `void _fill(i8 *, i16, i8); /* Fills fixed no of bytes to input hex/char */`
- 1066: `i16 _copy(i8 *, i8 *); /* Copy contents from second to first string */`
- 1068: `i16 _copyn(i8 *, i8 *, i16, i8); /* Copy a 'N' chars from src to dest string*/`
- 1072: `i16 floor_div(i16 num, i16 denom); /* Floor division of the two arguments */`
- 1074: `i16 ceil_div(i16 num, i16 denom); /* Ceil division of the two arguments */`
- 1079: `void print_hex(void *, i32); /* Prints len byes from the start of mem in`
- 1082: `i8 _getbit(i8 *, i16); /* Used to get the nth bit from the memory location */`
- 1084: `void _setbit(i8 *, i16); /* Used to set the nth bit from the memory location */`
- 1104: `double precision(double num, i8 prec); /* Round num to prec decimal positions */`
- 1106: `i32 ipaddr(i8 *); /* Coverts an IP string to its byte form */`
- 1110: `i16 net_port(i16); /* Htons for port */`
- 1112: `i16 endian16(i16 x); /* Endian format for i16*/`
- 1114: `i32 endian32(i32 x); /* Endian format for i16*/`
- 1116: `i64 endian64(i64 x); /* Endian format for i16*/`
- 1122: `void v_append(struct s_vector *, void *); /* vector function family */`
- 1124: `void t_add(Tuple *, void *); /* vector function family */`
- 1126: `void v_print(struct s_vector *); /* vector function family */`
- 1128: `void V_pop(struct s_vector *);              /* vector function family */`
- 1132: `int _stoi(i8 *str); /* String to int */`
- 1134: `i64 _stoi64(i8 *str); /* String to i64 */`
- 1136: `i32 _stoi32(i8 *str); /* String to i32 */`
- 1138: `i16 _stoi16(i8 *str); /* String to i16 */`
- 1140: `i8 _stoi8(i8 *str); /* String to i8 */`
- 1142: `double _pow(double, int); /* Pow function */`
- 1144: `void FINALIZE(); /* A function that free all TODO: */`
- 1146: `i64 ticks_elapsed(); /* Ticks elapsed since code execution */`
- 1148: `i64 tick_freq(); /* Calculate Tick frequency */`
- 1150: `i64 seconds_elapsed(); /* Seconds elapsed */`
- 1165: `s16 strstrsidx(i8 *haystack, i8 *needle); // Returns index to the first`
- 1169: `struct s_Tok_ret *); // A function to pretty print a Token struct`
- 1171: `struct s_Tok_ret *tokenise(i8 *, i8); // Tokenises and return a array of string`
- 1175: `i8 hex2ascii(i8 *); // Converts a hex string into a singular ascii byte`
- 1177: `i16 c_freq(i8 *str, i8 ch); // Counts the frequency of char in a string`
- 1183: `i16 s_freq(i8 *str1, i8 *str2); // Returns frequency of string in a string`
- 1185: `i8 _memcomp(i8 *src, i8 *dest, i16 len); // Copies len bytes from mem1 to mem2`
- 1195: `i8 isalphabetic(i8 *s); // Returns if alpahbetic`
- 1197: `i8 isnumeric(i8 *s); // Returns is numeric`
- 1201: `i8 flip_byte(i8); // Flips entire byte`
- 1204: `Type assert_type(char *str); // Asserts the type of the string provided(To be`
- 1210: `boolean is_numeric(char *str); // Returns true if string provided consists of`
- 1217: `void freeall(void *args, ...); // Free all to be used as helper for macro FREE()`
- 1222: `boolean DEALLOC();`

### `include/stdoslib.h`
- 7: `#define MAX_OBJECTS 2000`
- 29: `#define true 1`
- 30: `#define True 1`
- 31: `#define false 0`
- 32: `#define False 0`
- 33: `#define I8_MAX 256`
- 34: `#define I8_MIN 0`
- 35: `#define I16_MAX 65536`
- 36: `#define I16_MIN 0`
- 37: `#define I32_MAX 4294967296`
- 38: `#define I32_MIN 0`
- 39: `#define I64_MAX 18446744073709551616`
- 40: `#define I64_MIN 0`
- 41: `#define S8_MAX 127`
- 42: `#define S8_MIN -128`
- 43: `#define S16_MAX 32767`
- 44: `#define S16_MIN -32768`
- 45: `#define S32_MAX 2147483647`
- 46: `#define S32_MIN -2147483648`
- 47: `#define S64_MAX 9223372036854775807`
- 48: `#define S64_MIN -9223372036854775808`
- 49: `#define BUFF256 256`
- 50: `#define BUFF512 512`
- 51: `#define BUFF1024 1024`
- 52: `#define BUFF2048 2048`
- 53: `#define BUFF4096 4096`
- 54: `#define BUFF8192 8192`
- 55: `#define KiB 1024`
- 56: `#define KB 1000`
- 57: `#define MiB 1048576`
- 58: `#define MB 1000000`
- 59: `#define GiB 1073741824`
- 60: `#define GB 1000000000`
- 61: `#define ERR_STR "Error %d:[%s;%d]: %s\n"`
- 62: `#define public __attribute__((visibility("default")))`
- 63: `#define internal __attribute__((visibility("hidden")))`
- 64: `#define constructor __attribute__((constructor))`
- 65: `#define private static`
- 66: `#define packed __attribute__((packed))`
- 67: `#define FREE(a, ...) freeall(a, __VA_ARGS__, NULL)`
- 69: `#define va_start(ap, last) __builtin_va_start(ap, last)`
- 70: `#define va_arg(ap, type) __builtin_va_arg(ap, type)`
- 71: `#define va_end(ap) __builtin_va_end(ap)`
- 72: `#define trash(arg, ...) ((void)0)`
- 73: `#define use(a) ((void)(a))`
- 75: `typedef enum Type { t_char, t_int, t_float, t_charptr, t_bool } Type;`
- 77: `#define alloc(size)                                                            \`
- 79: `#define dealloc(ptr)                                                           \`
- 81: `#define fill(dest, len, byte)                                                  \`
- 84: `#define strcopy(dest, src)                                                     \`
- 86: `#define copy(dest, src, len)                                                   \`
- 89: `#define strncopy(dest, src, len)                                               \`
- 92: `#define memcopy(dest, src, len)                                                \`
- 95: `#define kprintf(format, args...)                                               \`
- 97: `#define zero(src, len) _fill((i8 *)src, len, 0) // Zeros out len bytes in src`
- 98: `#define memcomp(mem1, mem2, len)                                               \`
- 101: `#define strcomp(s1, s2)                                                        \`
- 103: `#define freq(x, y)                                                             \`
- 113: `#define new(NAME, ...)                                                         \`
- 118: `#define compare(x, y) _compare((x), (y)) && ((x) == (y))`
- 119: `#define _compare(x, y)                                                         \`
- 142: `struct s_iter {`
- 147: `typedef struct s_iter Iterator;`
- 150: `struct s_vector {`
- 158: `typedef struct s_vector Vector;`
- 161: `struct s_tuple {`
- 166: `typedef struct s_tuple Tuple;`
- 169: `struct s_time {`
- 180: `typedef struct s_time Time;`
- 183: `#define DEFINE_NUM_SORT(TYPE, NAME)                                            \`
- 212: `#define DEFINE_STRING_SORT(TYPE, NAME)                                         \`
- 242: `#define DEFINE_MIN_STR(TYPE, name)                                             \`
- 257: `#define DEFINE_MAX_STR(TYPE, name)                                             \`
- 272: `#define DEFINE_MIN(TYPE, name)                                                 \`
- 287: `#define DEFINE_MAX(TYPE, name)                                                 \`
- 301: `#define DEFINE_MIN_ARR(TYPE, name)                                             \`
- 315: `#define DEFINE_MAX_ARR(TYPE, name)                                             \`
- 329: `#define DEFINE_MIN_ARR_S(TYPE, name)                                           \`
- 343: `#define DEFINE_MAX_ARR_S(TYPE, name)                                           \`
- 357: `#define IMP_DEF`
- 416: `#define DEF_PRINT_ARR(TYPE, name, fmt)                                         \`
- 428: `#define DEF_PRINT_ARGS(TYPE, name, fmt)                                        \`
- 462: `#define printarr(x, ...)                                                       \`
- 507: `#define DEF_FIXED(TYPE, name)                                                  \`
- 519: `#define strreverse(x, y)                                                       \`
- 522: `#define max(x, ...)                                                            \`
- 548: `#define pre_concat(x, y) x##y`
- 550: `#define min(x, ...)                                                            \`
- 576: `#define DEFINE_SUM(TYPE)                                                       \`
- 587: `#define DEFINE_SUB(TYPE)                                                       \`
- 598: `#define DEFINE_MUL(TYPE)                                                       \`
- 609: `#define DEFINE_DIV(TYPE)                                                       \`
- 631: `#define sum(x, ...)                                                            \`
- 640: `#define sub(x, ...)                                                            \`
- 649: `#define mul(x, ...)                                                            \`
- 658: `#define div(x, ...)                                                            \`
- 667: `#define sort(x, l, f)                                                          \`
- 681: `#define stoi(x) _stoi((i8 *)x)`
- 682: `#define stoi8(x) _stoi8((i8 *)x)`
- 683: `#define stoi16(x) _stoi16((i8 *)x)`
- 684: `#define stoi32(x) _stoi32((i8 *)x)`
- 685: `#define stoi64(x) _stoi64((i8 *)x)`
- 686: `#define pow(x, y) _pow((double)x, (int)y)`
- 688: `#define endian(x) _Generic((x), i16: endian16, i32: endian32, i64: endian64)(x)`
- 690: `#define DEF_LEN(TYPE, name)                                                    \`
- 702: `#define len(x) _Generic((x), i8 *: len_i8, s8 *: len_s8, char *: len_char)(x)`
- 704: `#define print(fmt, ...) vprintf(fmt, __VA_ARGS__)`
- 707: `#define init_filter(TYPE, fxn)                                                 \`
- 727: `struct s_Tok_ret {`
- 731: `typedef struct s_Tok_ret Tokens;`
- 735: `void _fill(i8 *, i16, i8); /* Fills fixed no of bytes to input hex/char */`
- 737: `i16 _copy(i8 *, i8 *); /* Copy contents from second to first string */`
- 739: `i16 _copyn(i8 *, i8 *, i16, i8); /* Copy a 'N' chars from src to dest string*/`
- 743: `i16 floor_div(i16 num, i16 denom); /* Floor division of the two arguments */`
- 745: `i16 ceil_div(i16 num, i16 denom); /* Ceil division of the two arguments */`
- 750: `void print_hex(void *, i32); /* Prints len byes from the start of mem in`
- 753: `i8 _getbit(i8 *, i16); /* Used to get the nth bit from the memory location */`
- 755: `void _setbit(i8 *, i16); /* Used to set the nth bit from the memory location */`
- 775: `double precision(double num, i8 prec); /* Round num to prec decimal positions */`
- 777: `i32 ipaddr(i8 *); /* Coverts an IP string to its byte form */`
- 781: `i16 net_port(i16); /* Htons for port */`
- 783: `i16 endian16(i16 x); /* Endian format for i16*/`
- 785: `i32 endian32(i32 x); /* Endian format for i16*/`
- 787: `i64 endian64(i64 x); /* Endian format for i16*/`
- 793: `void v_append(struct s_vector *, void *); /* vector function family */`
- 795: `void t_add(Tuple *, void *); /* vector function family */`
- 797: `void v_print(struct s_vector *); /* vector function family */`
- 799: `void v_pop(struct s_vector *);              /* vector function family */`
- 803: `int _stoi(i8 *str); /* String to int */`
- 805: `i64 _stoi64(i8 *str); /* String to i64 */`
- 807: `i32 _stoi32(i8 *str); /* String to i32 */`
- 809: `i16 _stoi16(i8 *str); /* String to i16 */`
- 811: `i8 _stoi8(i8 *str); /* String to i8 */`
- 813: `double _pow(double, int); /* Pow function */`
- 815: `void FINALIZE(); /* A function that free all TODO: */`
- 817: `i64 ticks_elapsed(); /* Ticks elapsed since code execution */`
- 819: `i64 tick_freq(); /* Calculate Tick frequency */`
- 821: `i64 seconds_elapsed(); /* Seconds elapsed */`
- 836: `s16 strstrsidx(i8 *haystack, i8 *needle); // Returns index to the first`
- 840: `struct s_Tok_ret *); // A function to pretty print a Token struct`
- 842: `struct s_Tok_ret *tokenise(i8 *, i8); // Tokenises and return a array of string`
- 846: `i8 hex2ascii(i8 *); // Converts a hex string into a singular ascii byte`
- 848: `i16 c_freq(i8 *str, i8 ch); // Counts the frequency of char in a string`
- 854: `i16 s_freq(i8 *str1, i8 *str2); // Returns frequency of string in a string`
- 856: `i8 _memcomp(i8 *src, i8 *dest, i16 len); // Copies len bytes from mem1 to mem2`
- 866: `i8 isalphabetic(i8 *s); // Returns if alpahbetic`
- 868: `i8 isnumeric(i8 *s); // Returns is numeric`
- 872: `i8 flip_byte(i8); // Flips entire byte`
- 875: `Type assert_type(char *str); // Asserts the type of the string provided(To be`
- 881: `boolean is_numeric(char *str); // Returns true if string provided consists of`
- 888: `void freeall(void *args, ...); // Free all to be used as helper for macro FREE()`

### `src/stdoslib.c`
- 21: `void print_hex(void *str, i32 n) {`
- 27: `else printf("     "); }`
- 185: `return endian16(x);`
- 236: `void* next(Iterator* iter){`
- 306: `else if (s[i] >= '0' && s[i] <= '9') {ret += (s[i] - '0') * _pow(10,l-i-1);flag = 1;}`
- 307: `else if (s[i] == ',' || s[i] == '_'){continue;}`
- 308: `else if (s[i] == '+' && !flag){continue;}`
- 309: `else if (s[i] == '+' && flag){return __INT32_MAX__;}`
- 310: `else if (s[i] == '-' && !flag){ret *= -1;}`
- 311: `else if (s[i] == '-' && flag){return __INT32_MAX__;}`
- 358: `return ticks_elapsed() / tick_freq();`
- 463: `struct s_Tok_ret *res = (struct s_Tok_ret*)alloc(sizeof(struct s_Tok_ret));`
- 544: `else if(s[i] >= 'a' && s[i] <= 'f'){ret += ((s[i] -'a'+10) * k);}`
- 643: `else if (s[i] == 'e' || s[i] == 'E'){`
- 647: `else if (s[i] == '.'){`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `include/stdoslib.h`

- 46,154 bytes; 892 lines; SHA-256 `f4265ad08f740f002a7c7f67bcca1fc5d3255e1f44c68cd4b0a2b65ec76cb6df`.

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
typedef char String;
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
void v_pop(struct s_vector *);              /* vector function family */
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

### `Makefile`

- 843 bytes; 44 lines; SHA-256 `31e1b035a16ccb3f1aa401f2befa10a5ff8d9a2b60a9c47f7e8aa790ec63be5c`.

```text
NAME := stdoslib
PREFIX ?= /usr/local
INCLUDEDIR := $(PREFIX)/include
LIBDIR := $(PREFIX)/lib
OBJ := stdoslib.o
STATIC := lib$(NAME).a
SHARED := lib$(NAME).so
CC := gcc
CFLAGS := -O2 -fPIC -Iinclude 
AR := ar
ARFLAGS := rcs
SRC := $(wildcard src/*.c)
OBJ := $(SRC:.c=.o)

all: $(STATIC) $(SHARED)

%.o: %.c 
	$(CC) $(CFLAGS) -c $< -o $@

$(STATIC): $(OBJ)
	$(AR) $(ARFLAGS) $@ $^

$(SHARED): $(OBJ)
	$(CC) -shared -o $@ $^

install: all
	mkdir -p $(DEST)$(INCLUDEDIR)
	mkdir -p $(DEST)$(LIBDIR)
	cp include/$(NAME).h $(DEST)$(INCLUDEDIR)/
	cp $(STATIC) $(DEST)$(LIBDIR)/
	cp $(SHARED) $(DEST)$(INCLUDEDIR)/
	ldconfig || true

uninstall: 
	rm -f $(DEST)$(INCLUDEDIR)/$(NAME).h
	rm -f $(DEST)$(LIBDIR)/$(SHARED)
	rm -f $(DEST)$(LIBDIR)/$(STATIC)
	ldconfig || true


.PHONY: all install uninstall clean

clean:
	rm -rf $(OBJ) $(STATIC) $(SHARED)
```

### `README.md`

- 9,099 bytes; 439 lines; SHA-256 `06fc3535e75381d97f1482f2fbf8466649cf83861b56579a8c9da3bf7b796657`.

````md
# Stdoslib

A functional paradigm based library for C containing many convenient macros and functions for systems programming, data manipulation, and general-purpose utilities.

## Why Stdoslib?

Stdoslib was created to provide C developers with a modern, functional-style library that simplifies common programming tasks. It offers:

- **Type-safe macros** using C11 `_Generic` for type dispatch
- **Memory management utilities** with custom allocators and helpers
- **Data structures** (Vector, Iterator, Tuple) with functional APIs
- **String manipulation** functions for common operations
- **Bit manipulation** utilities for low-level programming
- **Network utilities** for IP address and port handling
- **Time functions** for performance measurement and time tracking
- **Sorting algorithms** with type-specific implementations
- **Functional programming patterns** like map, filter, reduce (via macros)

## Dependencies

Stdoslib has no external dependencies. It only requires:
- A C compiler supporting C11 or later (GCC, Clang, etc.)
- Standard C library (`stdio.h`, `stdlib.h`, `unistd.h`)
- GNU C extensions (for attributes like `__attribute__((visibility))`)

## Installation

### From Source

1. Clone the repository:
```bash
git clone https://github.com/IhitplayzYT/Stdoslib.git
cd Stdoslib
```

2. Build the library:
```bash
make
```

This will generate:
- `libstdoslib.a` - Static library
- `libstdoslib.so` - Shared library

3. Install system-wide (optional):
```bash
sudo make install
```

This installs to:
- Header: `/usr/local/include/stdoslib.h`
- Libraries: `/usr/local/lib/`

### Uninstall

To uninstall from system:
```bash
cd Stdoslib
sudo make uninstall
```

## Usage

### Basic Example

```c
#include <stdoslib.h>

int main() {
    // String manipulation
    i8 *str = (i8*)"Hello";
    i8 *upper = touppr(str);
    printf("Uppercase: %s\n", upper);
    
    // Memory operations
    i8 buffer[256];
    fill(buffer, 256, 0);
    
    // Type conversions
    i32 num = stoi("12345");
    printf("Number: %d\n", num);
    
    // Sorting
    i32 arr[] = {5, 2, 8, 1, 9};
    sort(arr, 5, 1);  // Ascending sort
    
    // Vector usage
    Vector *vec = new(Vector, (void*)42, sizeof(i32));
    vec->append(vec, (void*)100);
    
    return 0;
}
```

### Compilation

Compile your program with Stdoslib:

```bash
# Using static library
gcc -o myprogram myprogram.c -L. -lstdoslib

# Using shared library
gcc -o myprogram myprogram.c -L. -lstdoslib

# With library in standard path
gcc -o myprogram myprogram.c -lstdoslib
```

## Features & API Overview

### Type Definitions

Stdoslib provides consistent type aliases:
- `i8, i16, i32, i64` - Unsigned integers (8, 16, 32, 64 bit)
- `u8, u16, u32, u64` - Unsigned integers (alternative naming)
- `s8, s16, s32, s64` - Signed integers (8, 16, 32, 64 bit)
- `f32, f64` - Floating point (32, 64 bit)
- `byte` - Unsigned byte
- `boolean` - Boolean type

### Memory Management

```c
// Allocation
void *ptr = alloc(size);
dealloc(ptr);

// Memory operations
fill(dest, len, byte);      // Fill memory with byte
copy(dest, src, len);       // Copy memory
memcopy(dest, src, len);    // Memory copy
zero(src, len);             // Zero memory
memcomp(mem1, mem2, len);   // Compare memory
```

### String Operations

```c
// String manipulation
strcopy(dest, src);         // Copy string
strncopy(dest, src, len);  // Copy n chars
concat(str1, str2);         // Concatenate strings
len(str);                   // String length
strcomp(s1, s2);            // String comparison

// Case conversion
touppr(str);                // To uppercase
tolwr(str);                 // To lowercase
toupprn(str, len);          // To uppercase (n chars)
tolwrn(str, len);           // To lowercase (n chars)

// Search
strchar(str, ch);           // Find character
strcharidx(str, ch);        // Find character index
strstrs(haystack, needle);  // Find substring
strstrsidx(haystack, needle); // Find substring index

// Tokenization
tokenise(str, delimiter);   // Split string into tokens
```

### Data Structures

#### Vector
```c
Vector *vec = new(Vector, data, sizeof(type));
vec->append(vec, item);
vec->pop(vec);
Iterator *it = vec->iterator(vec);
```

#### Iterator
```c
Iterator *it = Iterator_init(vector);
void *item;
while ((item = it->next(it))) {
    // Process item
}
```

#### Tuple
```c
Tuple *tup = new(Tuple, item1, item2, item3, NULL);
tup->add(tup, item4);
```

### Sorting

```c
// Numeric arrays
i32 arr[] = {3, 1, 4, 1, 5};
sort(arr, 5, 1);  // 1 = ascending, 0 = descending

// String arrays
char *strs[] = {"banana", "apple", "cherry"};
sort(strs, 3, 1);
```

### Bit Manipulation

```c
// Single bit operations
getbit(mem, n);       // Get nth bit
setbit(mem, n);       // Set nth bit
unsetbit(mem, n);     // Unset nth bit
flipbit(mem, n);      // Flip nth bit

// Byte operations
flip_byte(ch);        // Flip all bits in byte
invert_bits(str, len); // Invert bits in buffer
```

### Network Utilities

```c
// IP address conversion
i32 addr = ipaddr("192.168.1.1");
i8 *str = ipstr(addr);

// Port conversion
i16 port = net_port(8080);

// Endian conversion
i16 val16 = endian16(x);
i32 val32 = endian32(x);
i64 val64 = endian64(x);
```

### Time Functions

```c
// Performance measurement
i64 ticks = ticks_elapsed();
i64 freq = tick_freq();
i64 seconds = seconds_elapsed();

// Time formatting
Time *t = curr_time();
i8 *formatted = fmttime(t);
```

### Type Conversion

```c
// String to number
i8 n8 = stoi8("123");
i16 n16 = stoi16("12345");
i32 n32 = stoi32("123456789");
i64 n64 = stoi64("1234567890123");
int n = stoi("123");

// Number to string
i8 *hex = ascii2hex(byte);
i8 byte = hex2ascii("FF");
```

### Mathematical Operations

```c
// Power function
double result = pow(base, exponent);

// Division
i16 result = ceil_div(a, b);  // Ceiling division
i16 result = floor_div(a, b);  // Floor division

// Precision
double rounded = precision(value, decimals);
```

### Validation Functions

```c
// Type checking
is_alphabetic(str);     // Check if alphabetic
is_numeric(str);        // Check if numeric
is_alphanumeric(str);  // Check if alphanumeric

// Type assertion
Type t = assert_type(str);  // Returns: t_char, t_int, t_float, t_bool, t_charptr
```

### Utility Macros

```c
// Free multiple pointers
FREE(ptr1, ptr2, ptr3);

// Print arrays
printarr(arr, length);

// Min/Max operations
min(x, y, z, ...);
max(x, y, z, ...);

// Arithmetic operations
sum(x, y, z, ...);
sub(x, y, z, ...);
mul(x, y, z, ...);
div(x, y, z, ...);
```

## Examples

### Example 1: String Processing

```c
#include <stdoslib.h>

int main() {
    i8 *text = (i8*)"Hello World";
    i8 *upper = touppr(text);
    i8 *lower = tolwr(text);
    
    printf("Original: %s\n", text);
    printf("Upper: %s\n", upper);
    printf("Lower: %s\n", lower);
    
    // Tokenize
    Tokens *toks = tokenise(text, ' ');
    print_s_Tok_ret(toks);
    
    return 0;
}
```

### Example 2: Sorting Arrays

```c
#include <stdoslib.h>

int main() {
    i32 numbers[] = {64, 34, 25, 12, 22, 11, 90};
    i16 len = 7;
    
    printf("Before sort: ");
    printarr(numbers, len);
    
    sort(numbers, len, 1);  // Ascending
    
    printf("After sort: ");
    printarr(numbers, len);
    
    return 0;
}
```

### Example 3: Vector Operations

```c
#include <stdoslib.h>

int main() {
    Vector *vec = new(Vector, (void*)10, sizeof(i32));
    
    vec->append(vec, (void*)20);
    vec->append(vec, (void*)30);
    vec->append(vec, (void*)40);
    
    Iterator *it = vec->iterator(vec);
    void *item;
    while ((item = it->next(it))) {
        printf("Item: %d\n", (i32)item);
    }
    
    return 0;
}
```

### Example 4: Bit Manipulation

```c
#include <stdoslib.h>

int main() {
    i8 byte = 0b10101010;
    
    printf("Original: ");
    print_bytes(&byte, 1);
    
    setbit(&byte, 0);
    printf("After set bit 0: ");
    print_bytes(&byte, 1);
    
    flipbit(&byte, 1);
    printf("After flip bit 1: ");
    print_bytes(&byte, 1);
    
    return 0;
}
```

## Project Structure

```
Stdoslib/
├── include/
│   └── stdoslib.h       # Public header file
├── src/
│   └── stdoslib.c      # Implementation
├── Makefile            # Build configuration
└── README.md           # This file
```

## Building from Source

```bash
# Clean build artifacts
make clean

# Build static and shared libraries
make

# Install system-wide
sudo make install

# Uninstall
sudo make uninstall
```

## License

This project is provided as-is for educational and commercial use.

## Contributing

Contributions are welcome! Please ensure:
- Code follows the existing style
- Functions are documented
- Changes don't break existing functionality
- Tests are added for new features

## Notes

- The library uses GCC-specific attributes for visibility control
- Some functions use static buffers (e.g., `concat`) - be aware of reentrancy
- The library is designed for systems programming and may not be suitable for all use cases
- Warnings during compilation are acceptable as noted in requirements
````

### `src/stdoslib.c`

- 16,753 bytes; 736 lines; SHA-256 `c970f948c1c830278e46d1a73596c0bd3dd729cbbc57a8a32287fb8625c46b2c`.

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
v->pop = v_pop;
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

public void v_pop(struct s_vector * v){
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
if (!t) return (Time *)0;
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
for (i8* p = (i8 *)s; p ;p++){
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

### `stdoslib.c`

- 16,650 bytes; 730 lines; SHA-256 `bafca44b707a227095972cdf437c82b001b80c5f2f12c5f45289d1d35d5f69e0`.

```c
/* stdoslib.c */
#include "stdoslib.h"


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
    // No-op: DEALLOCATOR and ALLOCED_OBJ not implemented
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
if (s[i] >= 'a' && s[i] <= 'z') ret[i] = s[i] - 32;
else ret[i] = s[i];
}
return ret;
}


public i8* tolwr(i8* s){
if (!s) return (i8*)0;
i8 * ret = (i8*)alloc(len(s));
if (!ret) return (i8*)0;
for (i16 i = 0; s[i] != '\0';i++){
if (s[i] >= 'A' && s[i] <= 'Z') ret[i] = s[i] + 32;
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

### `stdoslib.h`

- 59,654 bytes; 1,224 lines; SHA-256 `8a7022d6ab97d0e12e559da9587fbb56eb25dba33fdef77f47289b4cb5656d1b`.

```c
/* stdoslib.h */
#pragma once
#include <math.h>
#include <stdint.h>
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
#define max(a, b) (a) >= (b) ? (a) : (b)
#define min(a, b) (a) <= (b) ? (a) : (b)
#define inc_range(a, lo, hi) (a) >= (lo) && (a) <= (hi)
#define n_inc_range(a, lo, hi) (a) > (lo) && (a) < (hi)
#define clamp(a, lo, hi) max((hi), min((lo), (a)))
typedef __builtin_va_list va_list;
#define va_start(ap, last) __builtin_va_start(ap, last)
#define va_arg(ap, type) __builtin_va_arg(ap, type)
#define va_end(ap) __builtin_va_end(ap)
#define trash(arg, ...) ((void)0)
#define use(a) ((void)(a))
#define STD_COMPARATOR(a, b) ((a) > (b))
#define STR_COMPARATOR(a, b) (strcomp((a), (b)))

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
  v_Metadata *meta;
  void *arr;
} Vec;

//   [header][array]
#define mkvec(arr, cap)                                                        \
  do {                                                                         \
    v_Metadata *meta = malloc(sizeof(v_Metadata) + sizeof(*(arr)) * (cap));    \
    if (!meta)                                                                 \
      exit(10);                                                                \
    meta->cap = (cap);                                                         \
    meta->len = 0;                                                             \
    arr = (void *)(meta + 1);                                                  \
  } while (0)

#define v_push(arr, data)                                                      \
  do {                                                                         \
    if (!arr)                                                                  \
      exit(10);                                                                \
    if (((v_Metadata *)(arr) - 1)->len == ((v_Metadata *)(arr) - 1)->cap) {    \
      v_Metadata *meta = (v_Metadata *)(arr) - 1;                              \
      u64 cap = meta->cap;                                                     \
      v_Metadata *n_meta =                                                     \
          realloc(meta, sizeof(v_Metadata) + sizeof(*(arr)) * cap * 2);        \
      meta = n_meta;                                                           \
      if (!meta)                                                               \
        exit(10);                                                              \
      (arr) = (v_Metadata *)meta + 1;                                          \
      meta->cap = cap * 2;                                                     \
    }                                                                          \
    (arr)[(((v_Metadata *)(arr) - 1)->len)++] = (data);                        \
  } while (0)

#define v_pop(arr)                                                             \
  do {                                                                         \
    if (((v_Metadata *)arr - 1)->len == 0)                                     \
      exit(10);                                                                \
    ((v_Metadata *)arr - 1)->len--;                                            \
  } while (0)

#define v_free(arr)                                                            \
  do {                                                                         \
    v_Metadata *meta = (v_Metadata *)arr - 1;                                  \
    free(arr);                                                                 \
    free(meta);                                                                \
  } while (0)

#define v_len(arr) ((v_Metadata *)(arr) - 1)->len
#define v_cap(arr) ((v_Metadata *)(arr) - 1)->cap
#define v_free(arr)                                                            \
  do {                                                                         \
    if (arr) {                                                                 \
      free((v_Metadata *)(arr) - 1);                                           \
      (arr) = NULL;                                                            \
    }                                                                          \
  } while (0)

#define SORT_ARGS(_1, _2, name, ...) name

#define v_sort(...) SORT_ARGS(__VA_ARGS__, sort_def, sort_by)(__VA_ARGS__)

#define v_slice(arr, l, r)                                                     \
  do {                                                                         \
    v_Metadata *meta = (v_Metadata *)arr - 1;                                  \
    if ((l > 0 && l < meta->len)) {                                            \
      if ((r > l) && (r > 0 && r < meta->len)) {                               \
        u64 n_len = r - 1;                                                     \
        memcopy(arr, arr + l, n_len);                                          \
        meta->len = n_len;                                                     \
      }                                                                        \
    }                                                                          \
  } while (0)

// TODO: ADD DENERIC FOR STRINGS
#define sort_def(arr)                                                          \
  do {                                                                         \
                                                                               \
  } while (0)

// Avoid namespace collision
#define __MERGE__SORT(arr, l, r, cmp)                                          \
  do {                                                                         \
if ((l) < (r){\
u64 __mid = (l) + ((r)-(l))/2;\
__MERGE__SORT((arr),(l),__mid,cmp);\
__MERGE__SORT((arr),__mid,(r),cmp);\
__MERGE(arr,(l),__mid,(r),cmp);\
}                                                                              \
  } while (0)

#define merge(arr, l, m, r, cmp)                                               \
  do {                                                                         \
    u64 __l1 = (m) - (l) + 1, __l2 = (r) - (m);                                \
    __auto_type __temp = malloc(sizeof(*(arr)) * (__l1 + __l2));               \
    if (!__temp)                                                               \
      exit(10);                                                                \
    u64 __i = (l), __j = (m), __k = 0;                                         \
    while (__i <= (m) && __j <= (r)) {                                         \
      __temp[__k++] = (cmp)((arr)[__i], (arr)[__j]) ? arr[__j] : arr[__i];     \
    }                                                                          \
    while (__i <= (m))                                                         \
      __temp[__k++] = (arr)[__i++];                                            \
    while (__j <= (r))                                                         \
      __temp[__k++] = (arr)[__j++];                                            \
    memcopy(&(arr[l]), __temp, sizeof(*(arr)) * __k);                          \
    free(__temp);                                                              \
  } while (0)

typedef struct ss_Metadata {
  u64 len, cap;
} s_Metadata;

typedef struct s_String {
  s_Metadata *meta;
  void *string;
} String;

#define mkstr(arr, cap)                                                        \
  do {                                                                         \
    s_Metadata *meta = malloc(sizeof(s_Metadata) + sizeof(*(arr)) * (cap));    \
    if (!meta)                                                                 \
      exit(10);                                                                \
    meta->len = 0;                                                             \
    meta->cap = (cap);                                                         \
    (arr) = (void *)(meta + 1);                                                \
  } while (0)

#define s_push(arr, str)                                                       \
  do {                                                                         \
    if (!arr)                                                                  \
      exit(10);                                                                \
    s_Metadata *meta = (s_Metadata *)(arr) - 1;                                \
    u64 old_len = meta->len;                                                   \
    if (old_len + len(str) > meta->cap) {                                      \
      u64 new_len = old_len + len(str);                                        \
      meta =                                                                   \
          realloc(meta, sizeof(s_Metadata) + sizeof(*(arr)) * (new_len + 10)); \
      if (!meta)                                                               \
        exit(10);                                                              \
      meta->len = new_len;                                                     \
      meta->cap = new_len + 10;                                                \
    }                                                                          \
    arr = (void *)((s_Metadata *)meta + 1);                                    \
    strncopy(arr + old_len, str, len(str));                                    \
  } while (0)

#define s_pop(arr)                                                             \
  do {                                                                         \
    if (!arr)                                                                  \
      exit(10);                                                                \
    if (((s_Metadata *)arr - 1)->len == 0)                                     \
      exit(10);                                                                \
    ((s_Metadata *)arr - 1)->len--;                                            \
  } while (0)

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

public
inline uint64_t l_rotate(uint64_t x, int k) {
  return (x << k) | (x >> (64 - k));
}
public
inline uint64_t r_rotate(uint64_t x, int k) {
  return (x >> k) | (x << (64 - k));
}

#ifndef PRNG_H
#define PRNG_H

// splitmix64 (used to spread seed into the xoshiro state
private
inline uint64_t splitmix_seed(uint64_t *state) {
  uint64_t z = (*state += 0x9E3779B97F4A7C15ULL);
  z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL;
  z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL;
  return z ^ (z >> 31);
}

// RNG generator state
public
typedef struct {
  uint64_t s[4];
  double spare;
  boolean has_spare;
} t_RNG;

// Seed rng
public
inline void seed_rng(t_RNG *r, uint64_t seed) {
  for (int i = 0; i < 4; i++)
    r->s[i] = splitmix_seed(&seed);
  r->has_spare = 0;
  r->spare = 0.0;
}

// xoshiro256**
private
inline uint64_t rng_next(t_RNG *r) {
  uint64_t *s = r->s;
  const uint64_t ret = l_rotate(s[1] * 5, 7) * 9;
  const uint64_t t = s[1] << 17;
  s[2] ^= s[0];
  s[3] ^= s[1];
  s[1] ^= s[2];
  s[0] ^= s[3];
  s[2] ^= t;
  s[3] = l_rotate(s[3], 45);
  return ret;
}

public
inline uint32_t sample_u32(t_RNG *r) { return (uint32_t)(rng_next(r) >> 32); }

// Double[0,1), remove the power bits in double by dividinng by 2 ^ 53
public
inline f64 sample_f64(t_RNG *r) {
  return (double)(rng_next(r) >> 11) * (1.0 / 9007199254740992.0);
}

// Bounded generate u64 [0, bound) using Lemire to rmeove the modulo bias
// Used AI to generate this
public
inline uint64_t sample_max(t_RNG *r, uint64_t bound) {
  if (bound == 0)
    return 0;
  __uint128_t m = (__uint128_t)rng_next(r) * (__uint128_t)bound;
  uint64_t l = (uint64_t)m;
  if (l < bound) {
    uint64_t t = (uint64_t)(-bound) % bound;
    while (l < t) {
      m = (__uint128_t)rng_next(r) * (__uint128_t)bound;
      l = (uint64_t)m;
    }
  }
  return (uint64_t)(m >> 64);
}

public
inline int64_t sample_range(t_RNG *r, int64_t lo, int64_t hi) {
  return lo + (int64_t)sample_max(r, (uint64_t)(hi - lo) + 1);
}
public
inline u8 sample_byte(t_RNG *rng) { return (u8)rng_next(rng); }
public
inline u8 *sample_str(t_RNG *rng, uint64_t l) {
  u8 *ret = (u8 *)calloc(l, sizeof(u8));
  if (!ret) {
    fprintf(stderr, "Malloc Failed");
    exit(-1);
  }
  for (; l; l--)
    ret[l] = sample_byte(rng);
  return ret;
}

public
inline u8 *sample_str_from_dict(t_RNG *rng, uint64_t l, char *dict) {
  u8 *ret = (u8 *)calloc(l, sizeof(u8));
  if (!ret) {
    fprintf(stderr, "Malloc Failed");
    exit(-1);
  }
  uint64_t dl = len(dict);
  for (; l; l--)
    ret[l] = (u8)sample_max(rng, dl);
  return ret;
}

public
typedef enum { Uniform, Normal, Exponential, Bernaulli } t_Distribution;

public
inline double sample_uniform(t_RNG *r, double lo, double hi) {
  return lo + sample_f64(r) * (hi - lo);
}

/* Box-Muller, polar-free form, with spare-value caching. */
// Used AI
public
inline double frng_normal(t_RNG *r, double mean, double stddev) {
  if (r->has_spare) {
    r->has_spare = false;
    return mean + stddev * r->spare;
  }
  double u1, u2;
  do {
    u1 = sample_f64(r);
  } while (u1 <= 1e-300); // avoid log(0)
  u2 = sample_f64(r);
  double mag = sqrt(-2.0 * log(u1));
  double z0 = mag * cos(6.283185307179586476925 * u2);
  double z1 = mag * sin(6.283185307179586476925 * u2);
  r->spare = z1;
  r->has_spare = true;
  return mean + stddev * z0;
}

public
inline double sample_exponential(t_RNG *r, double lambda) {
  double u;
  do {
    u = sample_f64(r);
  } while (u <= 1e-300); // avoid log(0)
  return -log(u) / lambda;
}

static inline int sample_bernaulli(t_RNG *r, double p) {
  return sample_f64(r) < p;
}

static inline double sample_discrete(t_RNG *r, double **table, uint64_t m,
                                     uint64_t n) {
  return table[clamp(rng_next(r), 0, m)][clamp(rng_next(r), 0, m)];
}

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

public
boolean DEALLOC();

/* Function Signatures */
```
