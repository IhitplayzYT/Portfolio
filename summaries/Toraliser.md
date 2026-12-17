# Toraliser — Project context archive

> Generated 2026-12-18 from `Projects/Toraliser`. Complete included text files are embedded below.

## Project metadata

- Name: `Toraliser`
- Greek sin: epsilon
- Era: I — The Primordial Sins
- Sin: Epsilon
- Subtitle: Toraliser project
- Description: Toraliser exports a replacement connect() symbol in a shared library. When loaded into a dynamically linked process, it opens an IPv4 stream socket to a configurable proxy, builds a SOCKS4 CONNECT request from the supplied sockaddr_in, checks the reply status, and duplicates the proxy socket over the application’s descriptor.
- GitHub repository: https://github.com/IhitplayzYT/Toraliser
- Technology stack: C, Linux, LD_PRELOAD, SOCKS4, Tor
- Source directory: `Projects/Toraliser/`
- Included readable files: 4 (6,830 bytes)
- Excluded paths/assets: 1 (16,184 bytes)

## Directory and file inventory

```text
Toraliser/
  Makefile
  README.md
  Toraliser.c
  Toraliser.h
  Toraliser.so [excluded; 16,184 bytes]
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 42,230 bytes across files.

## Dependency and build files

- `Makefile`

## README documentation and usage

### `README.md`

# Toraliser

Toraliser is a lightweight shared library that transparently routes network traffic through the Tor SOCKS4 proxy. By intercepting the `connect()` system call, it automatically redirects TCP connections through Tor without modifying the application source code.

## Why Toraliser?

Many applications do not natively support Tor or SOCKS proxies. Toraliser solves this problem by:

- **Transparent proxying**: No need to modify application code or configure proxy settings
- **Simple integration**: Just preload the library with `LD_PRELOAD`
- **SOCKS4 protocol support**: Compatible with Tor's SOCKS4 proxy implementation

## How It Works

Toraliser uses the `LD_PRELOAD` mechanism to intercept the standard `connect()` function. When an application attempts to establish a TCP connection:

1. Toraliser creates a new socket
2. Connects to the local Tor SOCKS4 proxy (default: 127.0.0.1:9050)
3. Sends a SOCKS4 handshake with the destination address
4. Verifies the proxy response
5. Duplicates the proxy socket to the original socket file descriptor

## Requirements

- **GCC**: For compiling the shared library
- **Tor**: Running Tor service with SOCKS4 proxy enabled (default port 9050)
- **Linux**: Uses Linux-specific features (dlopen, dlsym)
- **Development libraries**:
  - `libdl` (for dynamic linking)
  - Standard C library headers

## Building

Compile the shared library using the provided Makefile:

```bash
make
```

This will generate `Toraliser.so` in the current directory.

To clean build artifacts:

```bash
rm -rf Toraliser.so
```

## Usage

### Basic Usage

Preload the library when running any network application:

```bash
LD_PRELOAD=./Toraliser.so ./your_application
```

### Example:

```bash
# Without Tor (shows your real IP)
curl https://check.torproject.org

# With Tor (shows Tor exit node IP)
LD_PRELOAD=./Toraliser.so curl https://check.torproject.org
```

### Example: Testing with wget

```bash
LD_PRELOAD=./Toraliser.so wget https://example.com
```

## Configuration

You can modify the proxy settings by editing the constants in `Toraliser.h`:

```c
#define tor_proxy_addr "127.0.0.1"  // Tor proxy address
#define tor_proxy_port 9050          // Tor proxy port
#define Username "anonyms"          // SOCKS4 username (optional)
```

After modifying, recompile with `make`.

## Error Codes

- `-2`: Socket creation failed
- `-3`: Connection to Tor proxy server failed
- `-4`: SOCKS4 handshake failed

## Limitations

- **SOCKS4 only**: Currently supports SOCKS4 protocol ONLY
- **TCP only**: Only works with TCP connections (not UDP)
- **IPv4 only**: Does not support IPv6 addresses

## Security Considerations

- Ensure Tor is properly configured and running before using Toraliser
- Verify DNS leaks are not occurring (SOCKS4 does not handle DNS resolution)
- Use with applications that don't implement their own TLS certificate pinning

## Troubleshooting

### Connection fails with "Failed to connect the socket to the tor proxy server"
- Ensure Tor is running: `sudo systemctl status tor` or `tor`
- Verify Tor is listening on port 9050: `netstat -tlnp | grep 9050`
- Check if Tor SOCKS4 is enabled in torrc: `SocksPort 9050`

### Handshake fails
- Verify the destination address is reachable through Tor
- Check Tor logs for connection issues
- Ensure the application is using TCP (not UDP)

### Library not loading
- Verify the path to `Toraliser.so` is correct
- Check file permissions: `ls -l Toraliser.so`
- Use absolute path if relative path fails

## Project Structure

```
Toraliser/
├── Toraliser.h      # Header file with structures and declarations
├── Toraliser.c      # Main implementation with connect() interception
├── Makefile         # Build configuration
└── README.md        # This file
```

## Contributing

Contributions are welcome! Please ensure code follows the existing style and compiles without warnings.

## Disclaimer

Toraliser is intended for legitimate privacy and security purposes. Users are responsible for complying with applicable laws and regulations. The authors are not responsible for misuse of this software.

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Toraliser.so` — binary or non-UTF-8 asset; 16,184 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `Toraliser.c`
- 29: `struct sockaddr_in socadd;`

### `Toraliser.h`
- 15: `#define tor_proxy_addr "127.0.0.1"`
- 16: `#define tor_proxy_port 9050`
- 17: `#define default_port 80`
- 18: `#define Username "anonyms"`
- 25: `struct sent_packet`
- 34: `struct received_packet`
- 42: `typedef struct sent_packet Sent;`
- 43: `typedef struct received_packet Received;`
- 46: `int connect(int, const struct sockaddr *, socklen_t);`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `Makefile`

- 71 bytes; 2 lines; SHA-256 `9d25406dd76d1942cc63485ceae4d2ce70e7e673b2d0dc249f52b1fdeb625e18`.

```text
all: 
	gcc Toraliser.c -o Toraliser.so -fPIC -shared -ldl -D_GNU_SOURCE
```

### `README.md`

- 4,128 bytes; 137 lines; SHA-256 `a580842dacd3d4d7ed54901add83feeee0c8a64c7d6d6f27f334859f6083c417`.

````md
# Toraliser

Toraliser is a lightweight shared library that transparently routes network traffic through the Tor SOCKS4 proxy. By intercepting the `connect()` system call, it automatically redirects TCP connections through Tor without modifying the application source code.

## Why Toraliser?

Many applications do not natively support Tor or SOCKS proxies. Toraliser solves this problem by:

- **Transparent proxying**: No need to modify application code or configure proxy settings
- **Simple integration**: Just preload the library with `LD_PRELOAD`
- **SOCKS4 protocol support**: Compatible with Tor's SOCKS4 proxy implementation

## How It Works

Toraliser uses the `LD_PRELOAD` mechanism to intercept the standard `connect()` function. When an application attempts to establish a TCP connection:

1. Toraliser creates a new socket
2. Connects to the local Tor SOCKS4 proxy (default: 127.0.0.1:9050)
3. Sends a SOCKS4 handshake with the destination address
4. Verifies the proxy response
5. Duplicates the proxy socket to the original socket file descriptor

## Requirements

- **GCC**: For compiling the shared library
- **Tor**: Running Tor service with SOCKS4 proxy enabled (default port 9050)
- **Linux**: Uses Linux-specific features (dlopen, dlsym)
- **Development libraries**:
  - `libdl` (for dynamic linking)
  - Standard C library headers

## Building

Compile the shared library using the provided Makefile:

```bash
make
```

This will generate `Toraliser.so` in the current directory.

To clean build artifacts:

```bash
rm -rf Toraliser.so
```

## Usage

### Basic Usage

Preload the library when running any network application:

```bash
LD_PRELOAD=./Toraliser.so ./your_application
```

### Example:

```bash
# Without Tor (shows your real IP)
curl https://check.torproject.org

# With Tor (shows Tor exit node IP)
LD_PRELOAD=./Toraliser.so curl https://check.torproject.org
```

### Example: Testing with wget

```bash
LD_PRELOAD=./Toraliser.so wget https://example.com
```

## Configuration

You can modify the proxy settings by editing the constants in `Toraliser.h`:

```c
#define tor_proxy_addr "127.0.0.1"  // Tor proxy address
#define tor_proxy_port 9050          // Tor proxy port
#define Username "anonyms"          // SOCKS4 username (optional)
```

After modifying, recompile with `make`.

## Error Codes

- `-2`: Socket creation failed
- `-3`: Connection to Tor proxy server failed
- `-4`: SOCKS4 handshake failed

## Limitations

- **SOCKS4 only**: Currently supports SOCKS4 protocol ONLY
- **TCP only**: Only works with TCP connections (not UDP)
- **IPv4 only**: Does not support IPv6 addresses

## Security Considerations

- Ensure Tor is properly configured and running before using Toraliser
- Verify DNS leaks are not occurring (SOCKS4 does not handle DNS resolution)
- Use with applications that don't implement their own TLS certificate pinning

## Troubleshooting

### Connection fails with "Failed to connect the socket to the tor proxy server"
- Ensure Tor is running: `sudo systemctl status tor` or `tor`
- Verify Tor is listening on port 9050: `netstat -tlnp | grep 9050`
- Check if Tor SOCKS4 is enabled in torrc: `SocksPort 9050`

### Handshake fails
- Verify the destination address is reachable through Tor
- Check Tor logs for connection issues
- Ensure the application is using TCP (not UDP)

### Library not loading
- Verify the path to `Toraliser.so` is correct
- Check file permissions: `ls -l Toraliser.so`
- Use absolute path if relative path fails

## Project Structure

```
Toraliser/
├── Toraliser.h      # Header file with structures and declarations
├── Toraliser.c      # Main implementation with connect() interception
├── Makefile         # Build configuration
└── README.md        # This file
```

## Contributing

Contributions are welcome! Please ensure code follows the existing style and compiles without warnings.

## Disclaimer

Toraliser is intended for legitimate privacy and security purposes. Users are responsible for complying with applicable laws and regulations. The authors are not responsible for misuse of this software.
````

### `Toraliser.c`

- 1,769 bytes; 63 lines; SHA-256 `3bcbdc5b1ab9ba914da86532e281d4daca65b4cb6dbd5bbc6d1078db43a69d14`.

```c
/* Toraliser */
#include "Toraliser.h"

Sent *Request(const struct sockaddr_in *app_socket)
{
    Sent *request = (Sent *)malloc(sizeof(Sent));
    request->vn = 4;
    request->cd = 1;
    request->dst_port = app_socket->sin_port;
    request->dst_ip = app_socket->sin_addr.s_addr;
    strcpy(request->username, Username);
    return request;
}

int connect(int app_socket, const struct sockaddr *app_address, socklen_t app_address_len)
{
    int soc = socket(AF_INET, SOCK_STREAM, 0);
    if (soc < 0)
    {
        fprintf(stderr, "Socket wasnt able to be created\n");
        perror("Reason ");
        close(soc);
        return -2;
    }

    int (*pointer_og_connect)(int, const struct sockaddr *, socklen_t);
    pointer_og_connect = dlsym(RTLD_NEXT, "connect");

    struct sockaddr_in socadd;
    socadd.sin_addr.s_addr = inet_addr(tor_proxy_addr);
    socadd.sin_port = htons(tor_proxy_port);
    socadd.sin_family = AF_INET;

    if ((pointer_og_connect(soc, (const struct sockaddr *)&socadd, sizeof(socadd))) == 0)
    {
        printf("Successful connection to TOR PROXY SERVER!\n");
    }
    else
    {
        fprintf(stderr, "Failed to connect the socket to the tor proxy server\n");
        perror("Reason ");
        return -3;
    }

    char buff_recv[64];
    Sent *send_packet = Request((const struct sockaddr_in *)app_address);
    write(soc, send_packet, sizeof(Sent));
    memset(buff_recv, 0, 64);
    read(soc, buff_recv, sizeof(buff_recv));
    Received *recv = (Received *)buff_recv;
    if (recv->cd != 90)
    {
        fprintf(stderr, "Handshake failed!\n");
        free(send_packet);
        close(soc);
        return -4;
    }
    printf("Successful handshake\n");
    free(send_packet);
    dup2(soc, app_socket);

    return 0;
}
```

### `Toraliser.h`

- 862 bytes; 46 lines; SHA-256 `399daf7977f5c343667fff4b7e5e9fa4fcb327d49ee574f7998f0c7baeee796d`.

```c
/* Toraliser.h */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <math.h>
#include <stdbool.h>
#include <arpa/inet.h>
#include <ncurses.h>
#include <sys/random.h>
#include <sys/socket.h>
#include <netinet/in.h>
#include <dlfcn.h>

#define tor_proxy_addr "127.0.0.1"
#define tor_proxy_port 9050
#define default_port 80
#define Username "anonyms"

typedef unsigned char u8;
typedef unsigned short int u16;
typedef unsigned int u32;
typedef unsigned long int u64;

struct sent_packet
{
    u8 vn;
    u8 cd;
    u16 dst_port;
    u32 dst_ip;
    char username[8];
};

struct received_packet
{
    u8 vn;
    u8 cd;
    u16 dst_port;
    u32 dst_ip;
};

typedef struct sent_packet Sent;
typedef struct received_packet Received;

Sent *Request(const struct sockaddr_in *);
int connect(int, const struct sockaddr *, socklen_t);
```
