# Hotcode-Reloader — Project context archive

> Generated 2026-12-18 from `Projects/Hotcode-Reloader`. Complete included text files are embedded below.

## Project metadata

- Name: `Hotcode-Reloader`
- Greek sin: delta
- Era: I — The Primordial Sins
- Sin: Delta
- Subtitle: A C experiment in replacing a shared object during a running program.
- Description: The repository also contains a demo executable that prints a value from a sample shared object on a timed loop.
- GitHub repository: https://github.com/IhitplayzYT/Hotcode-Reloader
- Technology stack: C, POSIX Dynamic Loading, dlopen, dlsym, GCC, Make
- Source directory: `Projects/Hotcode-Reloader/`
- Included readable files: 6 (8,200 bytes)
- Excluded paths/assets: 3 (54,576 bytes)

## Directory and file inventory

```text
Hotcode-Reloader/
  Hotreload [excluded; 23,304 bytes]
  Hotreload.c
  Hotreload.h
  Hotreload.o [excluded; 14,624 bytes]
  Makefile
  README.md
  shared.c
  shared.h
  shared.so [excluded; 16,648 bytes]
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 68,823 bytes across files.

## Dependency and build files

- `Makefile`

## README documentation and usage

### `README.md`

# Hotcode Reload

A lightweight C library for hot-reloading shared libraries at runtime, enabling you to modify code without restarting your application.


Hotcode Reload is a minimal hot-reloading system for C applications using dynamic library loading (`dlopen`/`dlsym`). It allows you to reload shared objects (`.so` files) while your program is running, making it ideal for rapid development cycles, game development, and any scenario where quick iteration is valuable.

The library provides:
- Dynamic library loading and unloading
- Support for basic types (integers, floats, strings, bytes)
- Struct reloading capabilities

## Why You Need It

- **Faster Development**: See changes immediately without restarting your application
- **State Preservation**: Maintain application state while reloading code
- **Rapid Prototyping**: Test changes in real-time during development
- **Game Development**: Modify game logic, physics, or AI without restarting the game engine
- **Server Applications**: Update business logic without taking services offline

## Installation

### Prerequisites

- GCC
- Linux
- Make

### Building

```bash
make
```

This will compile:
- `Hotreload` - The main executable
- `shared.so` - Example shared library

### Cleaning Build Artifacts

```bash
make clean
```

## Usage


```bash
make run
```

This will:
1. Load `shared.so` containing a variable `val`
2. Print the value every second
3. Reload the library each iteration
4. Update the symbol reference

### Modifying the Example

While the program is running, you can modify `shared.c`:

```c
#include <stdio.h>

int val = 42;  // Change this value
void print_val() { printf("val : %d\n", val); }
```

Then recompile the shared library:

```bash
gcc -fPIC -shared -O2 -Wall -Wextra -pedantic -std=c2x -g shared.c -o shared.so
```

The running program will automatically pick up the new value on the next reload cycle.

### API Reference

```c
i8 init_handle(char *file);
```
Initializes the hot-reload system with the specified shared library file.

#### Updating

```c
i8 update_handle(void);
```
Reloads the shared library, picking up any changes made since the last load.

#### Cleanup

```c
void clean_handle(void);
```
Closes the library handle and cleans up resources.

#### Reloading Variables

The library provides macros for type-safe variable reloading:

```c
RELOAD(variable_name, new_value);
```

Supported types:
- `f32`, `f64` - Floating point numbers
- `i32`, `i64`, `int` - Integers
- `char *`, `i8 *`, `s8 *` - Strings
- `byte`, `char`, `signed char` - Bytes

#### Manual Reloading Functions

```c
void reload_float(char *symbol_name, f64 value);
void reload_int(char *symbol_name, i64 value);
void reload_string(char *symbol_name, char *value);
void reload_byte(char *symbol_name, byte value);
void reload_struct(char *symbol_name, void *data, size_t size);
```

#### Symbol Refreshing

```c
void reload_sym(char *symbol_name);
```
Refreshes a symbol reference after reloading the library.

## Examples

### Example 1: Reloading a Configuration Variable

```c
#include "Hotreload.h"

int main() {
    init_handle("./config.so");
    
    while (1) {
        // Reload the library
        update_handle();
        
        // Update the symbol reference
        reload_sym("max_connections");
        
        // Use the reloaded value
        printf("Max connections: %d\n", max_connections);
        
        sleep(1);
    }
    
    clean_handle();
    return 0;
}
```

### Example 2: Using the RELOAD Macro

```c
#include "Hotreload.h"

int main() {
    init_handle("./game_logic.so");
    
    while (1) {
        // Reload and update in one step
        RELOAD(player_speed, 5.5f);
        RELOAD(gravity, 9.8f);
        
        // Game loop continues...
        sleep(1);
    }
    
    clean_handle();
    return 0;
}
```

## Project Structure

```
Hotcode-Reloader/
├── Hotreload.h      # Header file with type definitions and macros
├── Hotreload.c      # Main implementation
├── shared.h         # Example shared library header
├── shared.c         # Example shared library implementation
├── Makefile         # Build configuration
└── README.md        # This file
```

## Technical Details

### Type Definitions

The library uses custom type definitions for consistency:
- `i8`, `i16`, `i32`, `i64` - Unsigned integers
- `s8` - Signed byte
- `f32`, `f64` - Floating point numbers
- `byte` - Unsigned byte

## Contributing

Contributions are welcome! Please ensure:
- Code follows the existing style
- All warnings are resolved
- Changes are tested on Linux
- Documentation is updated accordingly

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Hotreload` — binary or non-UTF-8 asset; 23,304 bytes
- `Hotreload.o` — binary or non-UTF-8 asset; 14,624 bytes
- `shared.so` — binary or non-UTF-8 asset; 16,648 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `Hotreload.c`
- 8: `i8 update_handle(){`
- 14: `i8 init_handle(char * file) {`
- 19: `void clean_handle() {`
- 23: `void usage() {`
- 27: `void reload_float(char * f,f64 v){`
- 33: `void reload_int(char * f,i64 v){`
- 39: `void reload_string(char * f ,char * v){`
- 45: `void reload_byte(char * f,byte v){`
- 51: `void reload_struct(char * f, void * v,size_t l){`
- 58: `void reload_sym(char * s) {`
- 62: `int main(int argc, char *argv[]) {`

### `Hotreload.h`
- 24: `#define public __attribute__((visibility("default")))`
- 25: `#define private static`
- 26: `#define packed __attribute__((packed))`
- 27: `#define internal __attribute__((visibility("hidden")))`
- 31: `#define LOAD(x,y) _Generic((y), \`
- 38: `#define RELOAD(x,y) do {update_handle();\`
- 45: `int main(int, char **);`
- 46: `i8 init_handle(char *);`
- 47: `i8 update_handle();`
- 48: `void reload_float(char *,f64);`
- 49: `void reload_int(char *,i64);`
- 50: `void reload_string(char *,char *);`
- 51: `void reload_byte(char *,byte);`
- 52: `void reload_struct(char *, void * ,size_t);`
- 53: `void clean_handle();`

### `shared.c`
- 4: `void print_val() { printf("val : %d\n", val); }`

### `shared.h`
- 2: `void print_val();`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `Hotreload.c`

- 1,694 bytes; 76 lines; SHA-256 `4ea9d0628876cc1c1bf80aec4a217543d14c4bb681b873c43af368e19f2e9b1f`.

```c
/* Hotreload.c */
#include "Hotreload.h"
#include <dlfcn.h>
#include "shared.h"

void * handle;
char * so_file;
i8 update_handle(){
    dlclose(handle);
    handle = dlopen(so_file, RTLD_NOW);
    return 1;
}

i8 init_handle(char * file) {
    so_file = (!file  || !*file) ? __FILE__ : file;
    handle = dlopen(so_file,RTLD_NOW);
    return 1;
}
void clean_handle() {
    dlclose(handle);
    handle = NULL;
}
void usage() {
    fprintf(stderr,"Usage : [update/init]_handle -> RELOAD");
    exit(-1);
}
void reload_float(char * f,f64 v){
    if (!handle) {usage();return;}
    void * addr = dlsym(handle,f);
    if (!addr) return;
    *(f64 *)addr = v; 
}
void reload_int(char * f,i64 v){
    if (!handle) {usage();return;}
    void * addr = dlsym(handle,f);
    if (!addr) return;
    *(i64 *)addr = v;
}
void reload_string(char * f ,char * v){
    if (!handle) {usage();return;}
    void * addr = dlsym(handle,f);
    if (!addr) return;
    *(char ** )addr = v;
}
void reload_byte(char * f,byte v){
    if (!handle) {usage();return;}
    void * addr = dlsym(handle,f);
    if (!addr) return;
    *(byte *)addr = v; 
}
void reload_struct(char * f, void * v,size_t l){
    if (!handle) {usage();return;}
    void * addr = dlsym(handle,f); 
    if (!addr) return;
    memcpy(addr,v,l);
}

void reload_sym(char * s) {
    if (!handle) {usage();return;}
    dlsym(handle,s); 
}
int main(int argc, char *argv[]) {
    if (argc != 2) return -1;
    init_handle(argv[1]);
    void (*print)(void);
    void * fptr = dlsym(handle,"print_val");
    *(void **)(&print) = fptr;
    while (1) {
    print();
    sleep(1);
    update_handle();
    reload_sym("val");
    }
    dlclose(handle);
return 0;
}
```

### `Hotreload.h`

- 1,297 bytes; 54 lines; SHA-256 `b6ee016323ec55def443a90d1dec38a181d98baa1820b10ccb817c2ebad68342`.

```c
/* Hotreload.h */

/*Includes*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <dlfcn.h>
#include <unistd.h>
#include <signal.h>
/*Includes*/

/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;
typedef float f32; 
typedef double f64;
typedef signed char s8;
typedef unsigned char byte;
/* Typedefinations */

/* MACROS */
#define public __attribute__((visibility("default")))
#define private static
#define packed __attribute__((packed))
#define internal __attribute__((visibility("hidden")))
/* MACROS */

/* Definations */
#define LOAD(x,y) _Generic((y), \
f64 : reload_float , f32 : reload_float,\
i32 : reload_int , i64 : reload_int, int : reload_int, \
char * : reload_string ,i8 *: reload_string, s8 * : reload_string, \
byte :reload_byte, char : reload_byte , signed char :reload_byte\
)(x,y)

#define RELOAD(x,y) do {update_handle();\
LOAD(x,y);\
} while (0)

/* Definations */

/* Function Signatures */
int main(int, char **);
i8 init_handle(char *);
i8 update_handle();
void reload_float(char *,f64);
void reload_int(char *,i64);
void reload_string(char *,char *);
void reload_byte(char *,byte);
void reload_struct(char *, void * ,size_t);
void clean_handle();
/* Function Signatures */
```

### `Makefile`

- 444 bytes; 26 lines; SHA-256 `dd2ad233ed81f846d6139b18607feb116916a2f7e2fd90945e7630b8cd95def8`.

```text
CC      := gcc
CFLAGS  := -O2 -Wall -Wextra -pedantic -std=c2x -g
LDFLAGS := -ldl

TARGET  := Hotreload
SHARED  := shared.so

.PHONY: all clean run

all: $(TARGET) $(SHARED)

run: $(TARGET)
	./$(TARGET) ./$(SHARED)

$(TARGET): Hotreload.o
	$(CC) $(CFLAGS) $^ -o $@ $(LDFLAGS)

Hotreload.o: Hotreload.c Hotreload.h
	$(CC) $(CFLAGS) -c $< -o $@

$(SHARED): shared.c
	$(CC) -fPIC -shared $(CFLAGS) $< -o $@

clean:
	rm -f *.o $(TARGET) $(SHARED)

```

### `README.md`

- 4,647 bytes; 207 lines; SHA-256 `743e78b0a81b6ac41b93bdaa3bb2c46643e022ae873bb4cb7255e539855b8ca5`.

````md
# Hotcode Reload

A lightweight C library for hot-reloading shared libraries at runtime, enabling you to modify code without restarting your application.


Hotcode Reload is a minimal hot-reloading system for C applications using dynamic library loading (`dlopen`/`dlsym`). It allows you to reload shared objects (`.so` files) while your program is running, making it ideal for rapid development cycles, game development, and any scenario where quick iteration is valuable.

The library provides:
- Dynamic library loading and unloading
- Support for basic types (integers, floats, strings, bytes)
- Struct reloading capabilities

## Why You Need It

- **Faster Development**: See changes immediately without restarting your application
- **State Preservation**: Maintain application state while reloading code
- **Rapid Prototyping**: Test changes in real-time during development
- **Game Development**: Modify game logic, physics, or AI without restarting the game engine
- **Server Applications**: Update business logic without taking services offline

## Installation

### Prerequisites

- GCC
- Linux
- Make

### Building

```bash
make
```

This will compile:
- `Hotreload` - The main executable
- `shared.so` - Example shared library

### Cleaning Build Artifacts

```bash
make clean
```

## Usage


```bash
make run
```

This will:
1. Load `shared.so` containing a variable `val`
2. Print the value every second
3. Reload the library each iteration
4. Update the symbol reference

### Modifying the Example

While the program is running, you can modify `shared.c`:

```c
#include <stdio.h>

int val = 42;  // Change this value
void print_val() { printf("val : %d\n", val); }
```

Then recompile the shared library:

```bash
gcc -fPIC -shared -O2 -Wall -Wextra -pedantic -std=c2x -g shared.c -o shared.so
```

The running program will automatically pick up the new value on the next reload cycle.

### API Reference

```c
i8 init_handle(char *file);
```
Initializes the hot-reload system with the specified shared library file.

#### Updating

```c
i8 update_handle(void);
```
Reloads the shared library, picking up any changes made since the last load.

#### Cleanup

```c
void clean_handle(void);
```
Closes the library handle and cleans up resources.

#### Reloading Variables

The library provides macros for type-safe variable reloading:

```c
RELOAD(variable_name, new_value);
```

Supported types:
- `f32`, `f64` - Floating point numbers
- `i32`, `i64`, `int` - Integers
- `char *`, `i8 *`, `s8 *` - Strings
- `byte`, `char`, `signed char` - Bytes

#### Manual Reloading Functions

```c
void reload_float(char *symbol_name, f64 value);
void reload_int(char *symbol_name, i64 value);
void reload_string(char *symbol_name, char *value);
void reload_byte(char *symbol_name, byte value);
void reload_struct(char *symbol_name, void *data, size_t size);
```

#### Symbol Refreshing

```c
void reload_sym(char *symbol_name);
```
Refreshes a symbol reference after reloading the library.

## Examples

### Example 1: Reloading a Configuration Variable

```c
#include "Hotreload.h"

int main() {
    init_handle("./config.so");
    
    while (1) {
        // Reload the library
        update_handle();
        
        // Update the symbol reference
        reload_sym("max_connections");
        
        // Use the reloaded value
        printf("Max connections: %d\n", max_connections);
        
        sleep(1);
    }
    
    clean_handle();
    return 0;
}
```

### Example 2: Using the RELOAD Macro

```c
#include "Hotreload.h"

int main() {
    init_handle("./game_logic.so");
    
    while (1) {
        // Reload and update in one step
        RELOAD(player_speed, 5.5f);
        RELOAD(gravity, 9.8f);
        
        // Game loop continues...
        sleep(1);
    }
    
    clean_handle();
    return 0;
}
```

## Project Structure

```
Hotcode-Reloader/
├── Hotreload.h      # Header file with type definitions and macros
├── Hotreload.c      # Main implementation
├── shared.h         # Example shared library header
├── shared.c         # Example shared library implementation
├── Makefile         # Build configuration
└── README.md        # This file
```

## Technical Details

### Type Definitions

The library uses custom type definitions for consistency:
- `i8`, `i16`, `i32`, `i64` - Unsigned integers
- `s8` - Signed byte
- `f32`, `f64` - Floating point numbers
- `byte` - Unsigned byte

## Contributing

Contributions are welcome! Please ensure:
- Code follows the existing style
- All warnings are resolved
- Changes are tested on Linux
- Documentation is updated accordingly
````

### `shared.c`

- 81 bytes; 4 lines; SHA-256 `277118d8eb65f7b71904529c6b8cc3a70b2e0b3d42032299e699eac1f6a6eaa4`.

```c
#include <stdio.h>

int val = 1;
void print_val() { printf("val : %d\n", val); }
```

### `shared.h`

- 37 bytes; 2 lines; SHA-256 `dcf90a57beab71da6386cf6ece790f454ae130627fda562c1d0fec06869cbe7b`.

```c
#include <stdio.h>
void print_val();
```
