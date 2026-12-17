# File_Modifier — Project context archive

> Generated 2026-12-18 from `Projects/File_Modifier`. Complete included text files are embedded below.

## Project metadata

- Name: `File_Modifier`
- Greek sin: delta
- Era: I — The Primordial Sins
- Sin: Delta
- Subtitle: An C utility exploring file attribute and metadata changes on POSIX systems.
- Description: It groups under Delta for its focus on transforming file state.
- GitHub repository: https://github.com/IhitplayzYT/File_Modifier
- Technology stack: C, POSIX, Make, ExifTool
- Source directory: `Projects/File_Modifier/`
- Included readable files: 3 (2,394 bytes)
- Excluded paths/assets: 2 (33,400 bytes)

## Directory and file inventory

```text
File_Modifier/
  File_Modifier [excluded; 21,536 bytes]
  File_Modifier.c
  File_Modifier.h
  File_Modifier.o [excluded; 11,864 bytes]
  Makefile
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- No configured build/cache/dependency directories were found.

## Dependency and build files

- `Makefile`

## README documentation and usage

No README found. Refer to archived manifests and source.

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `File_Modifier` — binary or non-UTF-8 asset; 21,536 bytes
- `File_Modifier.o` — binary or non-UTF-8 asset; 11,864 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `File_Modifier.c`
- 4: `void rand_perm(mode_t *perm) {`
- 10: `int main(int argc, char *argv[]) {`
- 24: `struct utimbuf s_utimebuf;`

### `File_Modifier.h`
- 28: `#define SWAP(X, Y) (X) ^= (Y) ^= (X) ^= (Y)`
- 32: `#define IP "127.0.0.1"`
- 33: `#define PORT 80`
- 34: `#define ERR_STR "Error %d : %s"`
- 38: `int main(int, char **);`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `File_Modifier.c`

- 1,311 bytes; 58 lines; SHA-256 `9bce703321143d3ea73840fe61fbc7197da2f1ceaa6d1bdccd0becc9dd4c6a6e`.

```c
/* File_Modifier.c */
#include "File_Modifier.h"

void rand_perm(mode_t *perm) {
  char buff[50];
  snprintf(buff, 50, "07%d%d", rand() % 8, rand() % 8);
  *perm = strtol(buff, NULL, 8);
}

int main(int argc, char *argv[]) {

  srand(time(NULL));
  if (argc != 2) {
    return -1;
  }
  mode_t perm;
  rand_perm(&perm);
  chmod(argv[1], perm);

  time_t t_a, t_m;
  t_a = (time(NULL) % (rand() + 1) - rand()) * (time(NULL) % (rand() + rand()));
  t_m =
      (time(NULL) % (rand() + 1) - rand()) * -1 * (time(NULL) % (829 + rand()));
  struct utimbuf s_utimebuf;
  s_utimebuf.actime = t_a;
  s_utimebuf.modtime = t_m;
  utime(argv[1], &s_utimebuf);
  char file_name[256];

  strcpy(file_name, argv[1]);

  char *ptr = file_name;
  while (ptr != NULL) {
    ptr = strchr(ptr + 1, '.');
    if (strchr(ptr + 1, '.') == NULL) {
      break;
    }
  }

  char ext[4];
  memset(ext, 0, 4);
  snprintf(ext, 4, "%c%c%c", (rand() % 26) + 97, (rand() % 26) + 97,
           (rand() % 26) + 97);
  memcpy(++ptr, ext, 3);
  rename(argv[1], file_name);
  int pid = fork();
  if (pid == 0) {
    int fd = open("/dev/null", O_WRONLY);
    dup2(fd, STDOUT_FILENO);
    close(fd);
    execlp("exiftool", "exiftool", "-ALL", file_name, NULL);
    exit(0);
  }

  wait(NULL);
  printf("\x1b[92mSUCCESS!\x1b[0m\n");
  return 0;
}
```

### `File_Modifier.h`

- 744 bytes; 39 lines; SHA-256 `e216534925ae3f38c8e9d54817f30f051c0e47be38e8fba011946f569ab8f6fb`.

```c
/* File_Modifier.h */

/*Includes*/
#include <arpa/inet.h>
#include <errno.h>
#include <fcntl.h>
#include <math.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/stat.h>
#include <sys/wait.h>
#include <time.h>
#include <unistd.h>
#include <utime.h>
/*Includes*/

/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;
/* Typedefinations */

/* MACROS */
#define SWAP(X, Y) (X) ^= (Y) ^= (X) ^= (Y)
/* MACROS */

/* Definations */
#define IP "127.0.0.1"
#define PORT 80
#define ERR_STR "Error %d : %s"
/* Definations */

/* Function Signatures */
int main(int, char **);
/* Function Signatures */
```

### `Makefile`

- 339 bytes; 23 lines; SHA-256 `a2372fd60f6691cc8e9ac81ea8dab6f54a2bdff601895fc0c52852d4cdf20f03`.

```text
flags=-O2 -Wall -g -Wextra -pedantic -std=c2x
ldflags=-lm -lncurses -lexif

.PHONY: all clean cl run

all:cl clean File_Modifier 

cl:
	clear

run:File_Modifier
	./$<


File_Modifier: File_Modifier.o
	gcc $(flags) $^ -o $@ $(ldflags)

File_Modifier.o: File_Modifier.c File_Modifier.h
	gcc $(flags) -c $<

clean:
	rm -rf *.o File_Modifier

```
