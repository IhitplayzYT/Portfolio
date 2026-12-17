# VigiFile — Project context archive

> Generated 2026-12-18 from `Projects/VigiFile`. Complete included text files are embedded below.

## Project metadata

- Name: `VigiFile`
- Greek sin: omicron
- Era: III — The Sins of Chaos and Judgment
- Sin: Omicron
- Subtitle: A Linux C utility that watches an existing directory tree with inotify and logs timestamped filesystem events.
- Description: VigiFile creates a nonblocking Linux inotify instance, walks the current directory tree at startup, installs watches on directories it reaches, and waits with select() for event batches. CLI options select a log path and include or exclude path prefixes.
- GitHub repository: https://github.com/IhitplayzYT/VigiFile
- Technology stack: C, Linux, inotify, select(), GCC, Make
- Source directory: `Projects/VigiFile/`
- Included readable files: 11 (56,625 bytes)
- Excluded paths/assets: 1 (38,032 bytes)

## Directory and file inventory

```text
VigiFile/
  .gitignore
  Cargo.toml
  docker-compose.yml
  include/
  include/VigiFile.h
  LICENSE
  Makefile
  README.md
  src/
  src/main.c
  src/queue.c
  src/VigiFile.c
  test_file.txt
  VigiFile [excluded; 38,032 bytes]
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 105,992 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# VigiFile

A lightweight file system monitoring tool for Linux that observes file changes and logs them with timestamps. VigiFile uses the inotify API to monitor directories for file system events in real-time.

## Why VigiFile?

VigiFile was created to provide a simple, efficient way to monitor file system changes without the overhead of complex monitoring systems. It's particularly useful for:

- Development environments where you need to track file modifications
- Security auditing and monitoring
- Automated build systems that need to react to file changes
- Debugging file system issues

## Features

- **Real-time monitoring**: Watches directories and subdirectories recursively
- **Comprehensive event tracking**: Captures all inotify events (access, modify, create, delete, move, etc.)
- **Timestamped logging**: All events are logged with precise timestamps
- **Flexible filtering**: Include/exclude specific paths using patterns
- **Custom log files**: Specify your own log file path
- **Lightweight**: Minimal resource usage, written in C

## Dependencies

VigiFile requires a Linux system with the following:

- **GCC** (GNU Compiler Collection) - for compiling the C code
- **Linux kernel** with inotify support (kernel 2.6.13 or later)
- **Standard C library** (glibc)


## Installation

### Building from Source

1. Clone the repository:
```bash
git clone <repository-url>
cd VigiFile
```

2. Compile using the provided Makefile:
```bash
make
```

This will create the `VigiFile` executable in the current directory.

3. (Optional) Install system-wide:
```bash
sudo cp VigiFile /usr/local/bin/
```

### Cleaning Build Files

To clean build artifacts:
```bash
make clean
```

## Usage

### Basic Usage

Watch the current directory (logs to `vigifile.log` by default):
```bash
./VigiFile
```

### Command-Line Options

```
Usage: VigiFile [-I=include_pattern] [-E=exclude_pattern] [-L=log_file_path]

Options:
  -I=pattern    Include only paths matching pattern
  -E=pattern    Exclude paths matching pattern
  -L=path       Log file path (default: vigifile.log)
  -h, --help    Show this help message
```

### Examples

**Watch current directory with default logging:**
```bash
./VigiFile
```

**Watch only the `src` directory:**
```bash
./VigiFile -I=src
```

**Exclude the `.git` directory from watching:**
```bash
./VigiFile -E=.git
```

**Log to a custom file:**
```bash
./VigiFile -L=/var/log/vigifile.log
```

**Combine multiple options:**
```bash
./VigiFile -I=src -E=.git -L=project_changes.log
```

**Watch multiple directories (by running multiple instances):**
```bash
./VigiFile -I=src -L=src.log &
./VigiFile -I=tests -L=tests.log &
```

## Stopping VigiFile

Press `Ctrl+C` to gracefully stop VigiFile. The program will close the log file and exit cleanly.

## Log File Format

VigiFile logs events in the following format:

```
[YYYY-MM-DD HH:MM:SS] [MASK=0xHEX COOKIE=N] File=filename
  EVENT_TYPE: description
```

### Event Types

VigiFile tracks the following inotify events:

- **IN_ACCESS**: File was accessed
- **IN_ATTRIB**: Metadata changed (permissions, timestamps, etc.)
- **IN_CLOSE_WRITE**: Writable file was closed
- **IN_CLOSE_NOWRITE**: Non-writable file was closed
- **IN_OPEN**: File was opened
- **IN_CREATE**: File/directory was created
- **IN_DELETE**: File/directory was deleted
- **IN_DELETE_SELF**: Watched object was deleted
- **IN_MODIFY**: File was modified
- **IN_MOVE_SELF**: Watched object was moved
- **IN_MOVED_FROM**: File was moved out (with cookie for rename tracking)
- **IN_MOVED_TO**: File was moved in (with cookie for rename tracking)
- **IN_IGNORED**: Watch was removed
- **IN_Q_OVERFLOW**: Event queue overflow
- **IN_UNMOUNT**: Filesystem was unmounted

### Example Log Output

```
[2026-09-10 11:42:15] [MASK=0x2 COOKIE=0] File=test.txt
  IN_MODIFY: file modified
[2026-09-10 11:42:16] [MASK=0x8 COOKIE=0] File=test.txt
  IN_CLOSE_WRITE: writable file closed
[2026-09-10 11:42:20] [MASK=0x100 COOKIE=123] File=newfile.txt
  IN_CREATE: file/directory created
[2026-09-10 11:42:21] [MASK=0x400 COOKIE=123] File=newfile.txt
  IN_MOVED_FROM: moved out (cookie=123)
[2026-09-10 11:42:21] [MASK=0x200 COOKIE=123] File=newfile.txt
  IN_MOVED_TO: moved in (cookie=123)
```

## How It Works

VigiFile uses the Linux inotify subsystem to monitor file system events:

1. **Initialization**: Creates an inotify instance and recursively adds watches to directories
2. **Event Loop**: Uses `select()` to wait for inotify events
3. **Event Processing**: Reads events from the inotify queue and parses them
4. **Logging**: Writes each event with a timestamp to both stdout and the log file
5. **Cleanup**: Properly closes watches and log files on exit

## Limitations

- **Watch limits**: Linux systems have a limit on the number of inotify watches (typically 8192)
- **No content diffing**: Only tracks that files changed, not what changed

## Troubleshooting

### "Failed to open log file" error

Ensure you have write permissions for the log file location:
```bash
# Use a location you can write to
./VigiFile -L=./vigifile.log
```

### "inotify_init1" error

This may indicate you've reached the system's inotify watch limit. Increase it:
```bash
# Check current limit
cat /proc/sys/fs/inotify/max_user_watches

# Temporarily increase limit (requires root)
sudo sysctl fs.inotify.max_user_watches=524288

# Permanently increase limit
echo "fs.inotify.max_user_watches=524288" | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

### High CPU usage

If VigiFile uses high CPU, you may be watching too many directories. Use the `-E` option to exclude directories you don't need to monitor:
```bash
./VigiFile -E=node_modules -E=.git -E=build
```

## Development

### Project Structure

```
VigiFile/
├── include/
│   └── VigiFile.h       # Header file with declarations
├── src/
│   ├── main.c           # Main program entry point
│   ├── VigiFile.c       # Core functionality
│   └── queue.c          # Queue implementation for directory traversal
├── Makefile             # Build configuration
├── README.md            # This file
└── LICENSE              # GPL-3.0 license
```

### Building with Debug Symbols

The Makefile includes debug symbols by default (`-g` flag). To build without debug symbols for production:

```bash
make CFLAGS="-O2 -Wall -Wextra -pedantic -std=c2x -Iinclude"
```

## License

VigiFile is licensed under the GPL-3.0 license. See the LICENSE file for details.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Author

Created as a lightweight file system monitoring solution for Linux environments.

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `VigiFile` — binary or non-UTF-8 asset; 38,032 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `include/VigiFile.h`
- 5: `#define _GNU_SOURCE`
- 6: `#define _POSIX_C_SOURCE 200809L`
- 36: `#define alloc(x) malloc((i64)x)`
- 37: `#define dealloc(x)                                                             \`
- 42: `#define true 1`
- 43: `#define True 1`
- 44: `#define false 0`
- 45: `#define False 0`
- 46: `#define public __attribute__((visibility("default")))`
- 47: `#define private static`
- 48: `#define internal __attribute__((visibility = "hidden"))`
- 49: `#define packed __attribute__((packed))`
- 50: `#define FREE(...) freeall(__VA_ARGS__, NULL)`
- 51: `#define MAX_LEN 100`
- 52: `#define MAX_WORD_LEN 32`
- 53: `#define MAX_PATH_LEN 1028`
- 54: `#define MAX_FDS 4096`
- 56: `#define INITIAL_CAPACITY 128`
- 59: `typedef struct s_CLI {`
- 65: `typedef struct s_Queue {`
- 76: `typedef enum e_ECODES { ESUCC, EARGS, EINIT, EMEM, EDEINIT } ECODE;`
- 78: `#define DBG_STR "Usage: VigiFile [-I=include_pattern] [-E=exclude_pattern] [-L=log_file_path]\n\nOptions:\n  -I=pattern    Include only paths matching pattern\n  -E=pattern    Exclude paths matching pattern\n  -L=path       Log file path (d`
- 81: `#define ERR_STR "Error %d : %s"`
- 82: `#define zero(x, y) _zero((i8 *)x, y)`
- 83: `#define BITMASK                                                                \`
- 91: `int main(int, char **);`
- 92: `int init(int *wfd, WatchList *watches, CLI *cli);`
- 93: `int deinit(int *wfd, WatchList *watches, CLI *cli, FILE *log_file);`
- 94: `void recurse_add(int *wfd, WatchList *watches, CLI *cli);`
- 96: `void _zero(i8 *, int);`
- 108: `void queue_init(Queue *q);`
- 109: `void queue_destroy(Queue *q);`
- 111: `int queue_empty(Queue *q);`
- 112: `void enqueue(Queue *q, const char *path);`
- 113: `void sigint_handler(int signo);`
- 114: `void parse_event(struct inotify_event *events, FILE *log_file);`
- 116: `void close_log_file(FILE *log_file);`

### `src/VigiFile.c`
- 19: `void _zero(i8 *p, int k) {`
- 25: `void freeall(void *x, ...) {`
- 37: `int deinit(int *wfd, WatchList *watches, CLI *cli, FILE *log_file) {`
- 50: `int init(int *wfd, WatchList *watches, CLI *cli) {`
- 51: `struct sigaction sa = {0};`
- 125: `int find(char *needle, char haystack[MAX_LEN][MAX_WORD_LEN]) {`
- 132: `void recurse_add(int *wfd, WatchList *watches, CLI *cli) {`
- 156: `struct dirent *entry;`
- 163: `struct stat st;`
- 233: `return path_matches(path, cli->includes);`
- 236: `void sigint_handler(int signo) {`
- 250: `void close_log_file(FILE *log_file) {`
- 255: `void parse_event(struct inotify_event *event, FILE *log_file) {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 5 bytes; 1 lines; SHA-256 `69aa73cf5bc3377a7d97f2e8d2bb773195815efe225af7f1be6f5b9306bbe14f`.

```text
.env
```

### `Cargo.toml`

- 146 bytes; 9 lines; SHA-256 `39377a552bbe467b7bac4173cfa1372bdf464211c3ba6688515cacd449d59dd9`.

```toml
[package]
name = "VigiFile"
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

### `include/VigiFile.h`

- 3,848 bytes; 117 lines; SHA-256 `d583135a540583f85b4c890877266d1f2fbde0329487da9427bc827a64ab2b49`.

```c
#pragma once
/* VigiFile.h */
/*Includes*/

#define _GNU_SOURCE
#define _POSIX_C_SOURCE 200809L

#include <dirent.h>
#include <errno.h>
#include <signal.h>
#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/inotify.h>
#include <sys/stat.h>
#include <unistd.h>
#include <stdbool.h>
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
#define FREE(...) freeall(__VA_ARGS__, NULL)
#define MAX_LEN 100
#define MAX_WORD_LEN 32
#define MAX_PATH_LEN 1028
#define MAX_FDS 4096

#define INITIAL_CAPACITY 128
/* MACROS */

typedef struct s_CLI {
  char excludes[MAX_LEN][MAX_WORD_LEN];
  char includes[MAX_LEN][MAX_WORD_LEN];
  char log_path[MAX_PATH_LEN];
} CLI;

typedef struct s_Queue {
  char **data;
  size_t front;
  size_t back;
  size_t capacity;
} Queue;

typedef struct {
    int wd[MAX_FDS];
    int count;
} WatchList;
typedef enum e_ECODES { ESUCC, EARGS, EINIT, EMEM, EDEINIT } ECODE;

#define DBG_STR "Usage: VigiFile [-I=include_pattern] [-E=exclude_pattern] [-L=log_file_path]\n\nOptions:\n  -I=pattern    Include only paths matching pattern\n  -E=pattern    Exclude paths matching pattern\n  -L=path       Log file path (default: vigifile.log)\n  -h, --help    Show this help message\n\nExamples:\n  VigiFile                    Watch current directory\n  VigiFile -I=src            Watch only src directory\n  VigiFile -E=.git           Exclude .git directory\n  VigiFile -L=changes.log     Log to changes.log"

/* Definations */
#define ERR_STR "Error %d : %s"
#define zero(x, y) _zero((i8 *)x, y)
#define BITMASK                                                                \
  IN_ACCESS | IN_ATTRIB | IN_CLOSE_WRITE | IN_CREATE | IN_DELETE |             \
      IN_DELETE_SELF | IN_MODIFY | IN_CLOSE_NOWRITE | IN_OPEN | IN_CREATE |    \
      IN_MOVE_SELF | IN_MOVED_FROM | IN_MOVED_TO | IN_IGNORED |                \
      IN_Q_OVERFLOW | IN_UNMOUNT | IN_ISDIR
/* Definations */

/* Function Signatures */
int main(int, char **);
int init(int *wfd, WatchList *watches, CLI *cli);
int deinit(int *wfd, WatchList *watches, CLI *cli, FILE *log_file);
void recurse_add(int *wfd, WatchList *watches, CLI *cli);
CLI *arg_parse(int argc, char **argv);
void _zero(i8 *, int);
/* Function Signatures */

//    struct inotify_event {
//       int      wd;       /* Watch descriptor */
//       uint32_t mask;     /* Mask describing event */
//       uint32_t cookie;   /* Unique cookie associating related
//                             events (for rename(2)) */
//       uint32_t len;      /* Size of name field */
//       char     name[];   /* Optional null-terminated name */
//    };

void queue_init(Queue *q);
void queue_destroy(Queue *q);
char *dequeue(Queue *q);
int queue_empty(Queue *q);
void enqueue(Queue *q, const char *path);
void sigint_handler(int signo);
void parse_event(struct inotify_event *events, FILE *log_file);
FILE *open_log_file(const char *path);
void close_log_file(FILE *log_file);

```

### `LICENSE`

- 35,028 bytes; 674 lines; SHA-256 `df3888ef1bc77bb14034cc7b60b3d88f64a25ff2a4c6b7711a0e5be99510c75a`.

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

VigiFile :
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

    VigiFile Copyright (C) 2026 Ihit R Acharya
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

- 587 bytes; 39 lines; SHA-256 `59e4d24217baa66e29d87de336b9ac31dbc04df814ebb0686ce5e65bc519e119`.

```text
CC := gcc

TARGET := VigiFile

SRC_DIR := src
INC_DIR := include
BUILD_DIR := build

CFLAGS := -O0 -Wall -Wextra -pedantic -g \
          -std=c2x -I$(INC_DIR)

LDFLAGS :=

SRC := $(wildcard $(SRC_DIR)/*.c)

OBJ := $(patsubst $(SRC_DIR)/%.c,$(BUILD_DIR)/%.o,$(SRC))

HEADERS := $(wildcard $(INC_DIR)/*.h)

.PHONY: all clean cl run

all: $(TARGET) cl

$(TARGET): $(OBJ)
	$(CC) $(OBJ) -o $@ $(LDFLAGS)

$(BUILD_DIR)/%.o: $(SRC_DIR)/%.c $(HEADERS)
	@mkdir -p $(BUILD_DIR)
	$(CC) $(CFLAGS) -c $< -o $@

cl:
	rm -rf $(BUILD_DIR)

clean:
	rm -rf $(BUILD_DIR) $(TARGET)

run: all
	./$(TARGET)

```

### `README.md`

- 6,705 bytes; 245 lines; SHA-256 `f1ef26bf563821812be296ba7c6b4d7c4df6b669351a09fc1fa804a83562b60c`.

````md
# VigiFile

A lightweight file system monitoring tool for Linux that observes file changes and logs them with timestamps. VigiFile uses the inotify API to monitor directories for file system events in real-time.

## Why VigiFile?

VigiFile was created to provide a simple, efficient way to monitor file system changes without the overhead of complex monitoring systems. It's particularly useful for:

- Development environments where you need to track file modifications
- Security auditing and monitoring
- Automated build systems that need to react to file changes
- Debugging file system issues

## Features

- **Real-time monitoring**: Watches directories and subdirectories recursively
- **Comprehensive event tracking**: Captures all inotify events (access, modify, create, delete, move, etc.)
- **Timestamped logging**: All events are logged with precise timestamps
- **Flexible filtering**: Include/exclude specific paths using patterns
- **Custom log files**: Specify your own log file path
- **Lightweight**: Minimal resource usage, written in C

## Dependencies

VigiFile requires a Linux system with the following:

- **GCC** (GNU Compiler Collection) - for compiling the C code
- **Linux kernel** with inotify support (kernel 2.6.13 or later)
- **Standard C library** (glibc)


## Installation

### Building from Source

1. Clone the repository:
```bash
git clone <repository-url>
cd VigiFile
```

2. Compile using the provided Makefile:
```bash
make
```

This will create the `VigiFile` executable in the current directory.

3. (Optional) Install system-wide:
```bash
sudo cp VigiFile /usr/local/bin/
```

### Cleaning Build Files

To clean build artifacts:
```bash
make clean
```

## Usage

### Basic Usage

Watch the current directory (logs to `vigifile.log` by default):
```bash
./VigiFile
```

### Command-Line Options

```
Usage: VigiFile [-I=include_pattern] [-E=exclude_pattern] [-L=log_file_path]

Options:
  -I=pattern    Include only paths matching pattern
  -E=pattern    Exclude paths matching pattern
  -L=path       Log file path (default: vigifile.log)
  -h, --help    Show this help message
```

### Examples

**Watch current directory with default logging:**
```bash
./VigiFile
```

**Watch only the `src` directory:**
```bash
./VigiFile -I=src
```

**Exclude the `.git` directory from watching:**
```bash
./VigiFile -E=.git
```

**Log to a custom file:**
```bash
./VigiFile -L=/var/log/vigifile.log
```

**Combine multiple options:**
```bash
./VigiFile -I=src -E=.git -L=project_changes.log
```

**Watch multiple directories (by running multiple instances):**
```bash
./VigiFile -I=src -L=src.log &
./VigiFile -I=tests -L=tests.log &
```

## Stopping VigiFile

Press `Ctrl+C` to gracefully stop VigiFile. The program will close the log file and exit cleanly.

## Log File Format

VigiFile logs events in the following format:

```
[YYYY-MM-DD HH:MM:SS] [MASK=0xHEX COOKIE=N] File=filename
  EVENT_TYPE: description
```

### Event Types

VigiFile tracks the following inotify events:

- **IN_ACCESS**: File was accessed
- **IN_ATTRIB**: Metadata changed (permissions, timestamps, etc.)
- **IN_CLOSE_WRITE**: Writable file was closed
- **IN_CLOSE_NOWRITE**: Non-writable file was closed
- **IN_OPEN**: File was opened
- **IN_CREATE**: File/directory was created
- **IN_DELETE**: File/directory was deleted
- **IN_DELETE_SELF**: Watched object was deleted
- **IN_MODIFY**: File was modified
- **IN_MOVE_SELF**: Watched object was moved
- **IN_MOVED_FROM**: File was moved out (with cookie for rename tracking)
- **IN_MOVED_TO**: File was moved in (with cookie for rename tracking)
- **IN_IGNORED**: Watch was removed
- **IN_Q_OVERFLOW**: Event queue overflow
- **IN_UNMOUNT**: Filesystem was unmounted

### Example Log Output

```
[2026-09-10 11:42:15] [MASK=0x2 COOKIE=0] File=test.txt
  IN_MODIFY: file modified
[2026-09-10 11:42:16] [MASK=0x8 COOKIE=0] File=test.txt
  IN_CLOSE_WRITE: writable file closed
[2026-09-10 11:42:20] [MASK=0x100 COOKIE=123] File=newfile.txt
  IN_CREATE: file/directory created
[2026-09-10 11:42:21] [MASK=0x400 COOKIE=123] File=newfile.txt
  IN_MOVED_FROM: moved out (cookie=123)
[2026-09-10 11:42:21] [MASK=0x200 COOKIE=123] File=newfile.txt
  IN_MOVED_TO: moved in (cookie=123)
```

## How It Works

VigiFile uses the Linux inotify subsystem to monitor file system events:

1. **Initialization**: Creates an inotify instance and recursively adds watches to directories
2. **Event Loop**: Uses `select()` to wait for inotify events
3. **Event Processing**: Reads events from the inotify queue and parses them
4. **Logging**: Writes each event with a timestamp to both stdout and the log file
5. **Cleanup**: Properly closes watches and log files on exit

## Limitations

- **Watch limits**: Linux systems have a limit on the number of inotify watches (typically 8192)
- **No content diffing**: Only tracks that files changed, not what changed

## Troubleshooting

### "Failed to open log file" error

Ensure you have write permissions for the log file location:
```bash
# Use a location you can write to
./VigiFile -L=./vigifile.log
```

### "inotify_init1" error

This may indicate you've reached the system's inotify watch limit. Increase it:
```bash
# Check current limit
cat /proc/sys/fs/inotify/max_user_watches

# Temporarily increase limit (requires root)
sudo sysctl fs.inotify.max_user_watches=524288

# Permanently increase limit
echo "fs.inotify.max_user_watches=524288" | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

### High CPU usage

If VigiFile uses high CPU, you may be watching too many directories. Use the `-E` option to exclude directories you don't need to monitor:
```bash
./VigiFile -E=node_modules -E=.git -E=build
```

## Development

### Project Structure

```
VigiFile/
├── include/
│   └── VigiFile.h       # Header file with declarations
├── src/
│   ├── main.c           # Main program entry point
│   ├── VigiFile.c       # Core functionality
│   └── queue.c          # Queue implementation for directory traversal
├── Makefile             # Build configuration
├── README.md            # This file
└── LICENSE              # GPL-3.0 license
```

### Building with Debug Symbols

The Makefile includes debug symbols by default (`-g` flag). To build without debug symbols for production:

```bash
make CFLAGS="-O2 -Wall -Wextra -pedantic -std=c2x -Iinclude"
```

## License

VigiFile is licensed under the GPL-3.0 license. See the LICENSE file for details.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Author

Created as a lightweight file system monitoring solution for Linux environments.
````

### `src/main.c`

- 1,322 bytes; 45 lines; SHA-256 `a83cbdcf9b7f2fea1cd84b0b3d4e6d57c344b37d8ad1133feeacb9b78f20104f`.

```c
#include "../include/VigiFile.h"
#include <signal.h>
#include <stdio.h>
#include <sys/inotify.h>
#include <unistd.h>

extern volatile sig_atomic_t exit_f;

int main(int argc, char *argv[])
{
    CLI *clargs = arg_parse(argc, argv);
    int wfd;
    WatchList watches;
    FILE *log_file = open_log_file(clargs->log_path);
    if (!log_file) {
        fprintf(stderr, "Failed to open log file: %s\n", clargs->log_path);
        return EINIT;
    }
    if (init(&wfd, &watches, clargs) < 0) {
        close_log_file(log_file);
        return EINIT;
    }
    printf("VigiFile started. Watching current directory. Logging to: %s\n", clargs->log_path);
    printf("Press Ctrl+C to stop.\n");
    while (!exit_f){
    fd_set rfds;
    FD_ZERO(&rfds);
    FD_SET(wfd, &rfds);
    int rc = select(wfd + 1,&rfds,NULL,NULL,NULL);
    if (rc <= 0) continue;
    char buff[BUFSIZ];
    ssize_t len = read(wfd, buff, sizeof(buff));
    if (len <= 0) continue;
    size_t offset = 0;
    while (offset < (size_t)len)
    {struct inotify_event *event = (struct inotify_event *)(buff + offset);
        parse_event(event, log_file);
        offset += sizeof(struct inotify_event) + event->len;
    }
}
    if (deinit(&wfd, &watches, clargs, log_file) < 0)
        return EDEINIT;
    printf("\nVigiFile stopped.\n");
    return ESUCC;
}
```

### `src/queue.c`

- 778 bytes; 50 lines; SHA-256 `a3a58ed454ac8c5a4bf7f0cf0db7314c8d607c7b2323d689c41233f2273a36c9`.

```c
#include "../include/VigiFile.h"

void queue_init(Queue *q)
{
    q->capacity = INITIAL_CAPACITY;
    q->front = 0;
    q->back = 0;

    q->data = (char **)malloc(
        sizeof(char *) * q->capacity
    );
}

void queue_destroy(Queue *q)
{
    while (q->front < q->back)
    {
        free(q->data[q->front++]);
    }

    free(q->data);
}

int queue_empty(Queue *q)
{
    return q->front == q->back;
}

void enqueue(Queue *q, const char *path)
{
    if (q->back >= q->capacity)
    {
        q->capacity *= 2;

        q->data = (char **)realloc(
            q->data,
            sizeof(char *) * q->capacity
        );
    }

    q->data[q->back++] = strdup(path);
}

char *dequeue(Queue *q)
{
    if (queue_empty(q))
        return NULL;

    return q->data[q->front++];
}
```

### `src/VigiFile.c`

- 8,193 bytes; 350 lines; SHA-256 `21508a244b5b3f2ce95f2c379c4ac4f0e8fef74d30d10cfc8448817fa0b4e071`.

```c
/* VigiFile.c */
#include "../include/VigiFile.h"
#include <dirent.h>
#include <fcntl.h>
#include <stdatomic.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/inotify.h>
#include <sys/stat.h>
#include <time.h>
#include <unistd.h>
volatile sig_atomic_t exit_f = 0;

static bool should_watch(const char *path, CLI *cli);
static bool path_matches(const char *path, char list[MAX_LEN][MAX_WORD_LEN]);

void _zero(i8 *p, int k) {
  int z = 0;
  for (; k >= 0; k--, p++)
    *p = z;
}

void freeall(void *x, ...) {
  va_list args;
  va_start(args, x);
  void *z = x;
  while (z) {
    dealloc(z);
    z = va_arg(args, void *);
  }
  va_end(args);
  return;
}

int deinit(int *wfd, WatchList *watches, CLI *cli, FILE *log_file) {
  if (*wfd >= 0)
    close(*wfd);

  if (log_file)
    close_log_file(log_file);

  if (cli)
    free(cli);

  return 1;
}

int init(int *wfd, WatchList *watches, CLI *cli) {
  struct sigaction sa = {0};

  sa.sa_handler = sigint_handler;
  sigemptyset(&sa.sa_mask);
  sa.sa_flags = SA_RESTART;

  if (sigaction(SIGINT, &sa, NULL) == -1) {
    perror("sigaction");
    return -1;
  }

  *wfd = inotify_init1(IN_NONBLOCK);

  if (*wfd < 0) {
    perror("inotify_init1");
    return -1;
  }

  watches->count = 0;

  recurse_add(wfd, watches, cli);

  return 1;
}

//  ./VigiFile -I=x -E=y jhibcuhb hgbisdvhiu
CLI *arg_parse(int argc, char **argv) {
  CLI *ret = (CLI *)alloc(sizeof(CLI));
  if (!ret)
    return 0;

  zero(ret->includes, MAX_LEN * MAX_WORD_LEN);
  zero(ret->excludes, MAX_LEN * MAX_WORD_LEN);
  strncpy(ret->log_path, "vigifile.log", MAX_PATH_LEN);

  int m = 0, n = 0;
  for (int i = 1; i < argc; i++) {
    char *p = 0, *q = 0, *r = 0;
    int flag = 0;
    if (!strcmp(argv[i], "-h") || !strcmp(argv[i], "--help")) {
      printf("%s\n", DBG_STR);
      exit(0);
    }

    p = strstr(argv[i], "-I=");
    if (p && p - argv[i] == 0) {
      flag = 1;
    }
    q = strstr(argv[i], "-E=");
    if (q && q - argv[i] == 0) {
      flag = 2;
    }
    r = strstr(argv[i], "-L=");
    if (r && r - argv[i] == 0) {
      flag = 3;
    }

    if (flag) {
      if (flag == 1) {
        p += 3;
        strncpy(ret->includes[m++], p, MAX_WORD_LEN);
      } else if (flag == 2) {
        q += 3;
        strncpy(ret->excludes[n++], q, MAX_WORD_LEN);
      } else {
        r += 3;
        strncpy(ret->log_path, r, MAX_PATH_LEN);
      }
    }
  }

  return ret;
}

int find(char *needle, char haystack[MAX_LEN][MAX_WORD_LEN]) {
  for (int i = 0; i < MAX_LEN; i++)
    if (strcmp(needle, haystack[i]) == 0)
      return 1;
  return 0;
}

void recurse_add(int *wfd, WatchList *watches, CLI *cli) {
  Queue q;
  queue_init(&q);
  enqueue(&q, strdup("."));
  while (!queue_empty(&q)) {
    char *current = dequeue(&q);
    if (!should_watch(current, cli)) {
      free(current);
      continue;
    }

    int wd = inotify_add_watch(*wfd, current, BITMASK);

    if (wd >= 0 && watches->count < MAX_FDS) {
      watches->wd[watches->count++] = wd;
    }

    DIR *dir = opendir(current);

    if (!dir) {
      free(current);
      continue;
    }

    struct dirent *entry;

    while ((entry = readdir(dir))) {
      if (!strcmp(entry->d_name, ".") || !strcmp(entry->d_name, "..")) {
        continue;
      }

      struct stat st;

      if (fstatat(dirfd(dir), entry->d_name, &st, AT_SYMLINK_NOFOLLOW) == -1) {
        continue;
      }

      if (S_ISDIR(st.st_mode)) {
        char full[MAX_PATH_LEN];

        snprintf(full, sizeof(full), "%s/%s", current, entry->d_name);

        enqueue(&q, strdup(full));
      }
    }

    closedir(dir);
    free(current);
  }

  queue_destroy(&q);
}

static bool excluded(const char *path, CLI *cli) {
  if (!cli)
    return false;

  for (int i = 0; i < MAX_LEN && cli->excludes[i][0]; i++) {
    if (strcmp(path, cli->excludes[i]) == 0)
      return true;
  }

  return false;
}

static bool included(const char *path, CLI *cli) {
  if (!cli)
    return true;

  bool have_include = false;

  for (int i = 0; i < MAX_LEN && cli->includes[i][0]; i++) {
    have_include = true;

    if (strcmp(path, cli->includes[i]) == 0)
      return true;
  }

  return !have_include;
}

static bool path_matches(const char *path, char list[MAX_LEN][MAX_WORD_LEN]) {
  for (int i = 0; i < MAX_LEN && list[i][0]; i++) {
    size_t len = strlen(list[i]);
    if (strncmp(path, list[i], len) == 0)
      return true;
  }
  return false;
}

static bool should_watch(const char *path, CLI *cli) {
  if (!cli)
    return true;
  if (path_matches(path, cli->excludes))
    return false;
  // Exclude the log file itself to prevent infinite loops
  if (cli->log_path[0] && strstr(path, cli->log_path))
    return false;
  bool have_include = cli->includes[0][0];
  if (!have_include)
    return true;
  return path_matches(path, cli->includes);
}

void sigint_handler(int signo) {
  (void)signo;
  exit_f = 1;
}

FILE *open_log_file(const char *path) {
  FILE *log_file = fopen(path, "a");
  if (!log_file) {
    perror("Failed to open log file");
    return NULL;
  }
  return log_file;
}

void close_log_file(FILE *log_file) {
  if (log_file)
    fclose(log_file);
}

void parse_event(struct inotify_event *event, FILE *log_file) {

  if (!event)
    return;

  time_t now = time(NULL);
  char timestamp[64];
  strftime(timestamp, sizeof(timestamp), "%Y-%m-%d %H:%M:%S", localtime(&now));

  fprintf(log_file, "[%s] [MASK=0x%x COOKIE=%u] ", timestamp, event->mask, event->cookie);
  printf("[%s] [MASK=0x%x COOKIE=%u] ", timestamp, event->mask, event->cookie);

  if (event->len > 0) {
    fprintf(log_file, "%s=%s ", event->mask & IN_ISDIR ? "Dir" : "File", event->name);
    printf("%s=%s ", event->mask & IN_ISDIR ? "Dir" : "File", event->name);
  }
  fprintf(log_file, "\n");
  printf("\n");

  if (event->mask & IN_ACCESS) {
    fprintf(log_file, "  IN_ACCESS: file accessed\n");
    printf("  IN_ACCESS: file accessed\n");
  }

  if (event->mask & IN_ATTRIB) {
    fprintf(log_file, "  IN_ATTRIB: metadata changed\n");
    printf("  IN_ATTRIB: metadata changed\n");
  }

  if (event->mask & IN_CLOSE_WRITE) {
    fprintf(log_file, "  IN_CLOSE_WRITE: writable file closed\n");
    printf("  IN_CLOSE_WRITE: writable file closed\n");
  }

  if (event->mask & IN_CLOSE_NOWRITE) {
    fprintf(log_file, "  IN_CLOSE_NOWRITE: non-writable file closed\n");
    printf("  IN_CLOSE_NOWRITE: non-writable file closed\n");
  }

  if (event->mask & IN_OPEN) {
    fprintf(log_file, "  IN_OPEN: file opened\n");
    printf("  IN_OPEN: file opened\n");
  }

  if (event->mask & IN_CREATE) {
    fprintf(log_file, "  IN_CREATE: file/directory created\n");
    printf("  IN_CREATE: file/directory created\n");
  }

  if (event->mask & IN_DELETE) {
    fprintf(log_file, "  IN_DELETE: file/directory deleted\n");
    printf("  IN_DELETE: file/directory deleted\n");
  }

  if (event->mask & IN_DELETE_SELF) {
    fprintf(log_file, "  IN_DELETE_SELF: watched object deleted\n");
    printf("  IN_DELETE_SELF: watched object deleted\n");
  }

  if (event->mask & IN_MODIFY) {
    fprintf(log_file, "  IN_MODIFY: file modified\n");
    printf("  IN_MODIFY: file modified\n");
  }

  if (event->mask & IN_MOVE_SELF) {
    fprintf(log_file, "  IN_MOVE_SELF: watched object moved\n");
    printf("  IN_MOVE_SELF: watched object moved\n");
  }

  if (event->mask & IN_MOVED_FROM) {
    fprintf(log_file, "  IN_MOVED_FROM: moved out (cookie=%u)\n", event->cookie);
    printf("IN_MOVED_FROM: moved out (cookie=%u)\n", event->cookie);
  }

  if (event->mask & IN_MOVED_TO) {
    fprintf(log_file, "  IN_MOVED_TO: moved in (cookie=%u)\n", event->cookie);
    printf("IN_MOVED_TO: moved in (cookie=%u)\n", event->cookie);
  }

  if (event->mask & IN_IGNORED) {
    fprintf(log_file, "  IN_IGNORED: watch removed\n");
    printf("  IN_IGNORED: watch removed\n");
  }

  if (event->mask & IN_Q_OVERFLOW) {
    fprintf(log_file, "  IN_Q_OVERFLOW: event queue overflow\n");
    printf("  IN_Q_OVERFLOW: event queue overflow\n");
  }

  if (event->mask & IN_UNMOUNT) {
    fprintf(log_file, "  IN_UNMOUNT: filesystem unmounted\n");
    printf("  IN_UNMOUNT: filesystem unmounted\n");
  }
  
  fflush(log_file);
}
```

### `test_file.txt`

- 13 bytes; 1 lines; SHA-256 `a1fff0ffefb9eace7230c24e50731f0a91c62f9cefdfe77121c2f607125dffae`.

```text
test content
```
