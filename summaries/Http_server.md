# Http_server — Project context archive

> Generated 2026-12-18 from `Projects/Http_server`. Complete included text files are embedded below.

## Project metadata

- Name: `Http_server`
- Greek sin: tau
- Era: IV — The Sins of the Finality
- Sin: Tau
- Subtitle: A small C socket server that serves a few fixed static-file routes on the local machine.
- Description: Http_server opens an IPv4 TCP listener on 127.0.0.1, reads index.html, styles.css, script.js, and favicon.ico from a supplied directory, then forks a child for each accepted connection. Its route table serves those files at /app/webpage, /app/styles.css, /app/script.js, and /favicon.ico, with basic content types and connection-close responses.
- GitHub repository: https://github.com/IhitplayzYT/Http_Server
- Technology stack: C, POSIX Sockets, HTTP, fork, GCC, Make
- Source directory: `Projects/Http_server/`
- Included readable files: 5 (10,371 bytes)
- Excluded paths/assets: 2 (61,360 bytes)

## Directory and file inventory

```text
Http_server/
  Makefile
  out.txt
  README.md
  Server [excluded; 31,128 bytes]
  Server.c
  Server.h
  Server.o [excluded; 30,232 bytes]
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 91,425 bytes across files.

## Dependency and build files

- `Makefile`

## README documentation and usage

### `README.md`

# Http Server

A lightweight, minimalist HTTP server written in C that serves static web content. This project demonstrates the fundamentals of HTTP protocol implementation using raw socket programming.

## Description

Http Server is a simple yet functional HTTP/1.1 server built from scratch in C. It handles GET requests and serves HTML, CSS, JavaScript, and favicon files. The server uses fork-based concurrency to handle multiple client connections simultaneously, making it suitable for learning purposes and small-scale deployments.

### Key Features

- **HTTP/1.1 Compliance**: Implements basic HTTP/1.1 protocol with proper headers
- **Static File Serving**: Serves HTML, CSS, JavaScript, and favicon files
- **Configurable**: Port and content directory specified via command-line arguments

## Requirements

- GCC
- Linux/Unix
- Standard C library
- Make

## Installation

1. Clone or download the project:
```bash
cd Http_Server
```

2. Build the server using Make:
```bash
make
```

This will compile the source files and create the `Server` executable.

## Usage

Run the server with the following command:

```bash
./Server <PORT> <HTML_DIRECTORY>
```

- **PORT**: The port number on which the server will listen (e.g., 8080)
- **HTML_DIRECTORY**: Path to the directory containing your web files

### Example

Assuming you have a web directory with the following structure:
```
web/
├── index.html
├── styles.css
├── script.js
└── favicon.ico
```

Run the server:
```bash
./Server 8080 web
```

### Accessing the Server

Open your web browser and navigate to:
- `http://127.0.0.1:8080/app/webpage` - Main HTML page
- `http://127.0.0.1:8080/app/styles.css` - CSS stylesheet
- `http://127.0.0.1:8080/app/script.js` - JavaScript file
- `http://127.0.0.1:8080/favicon.ico` - Favicon

## File Structure

```
Http_Server/
├── Server.c      # Main server implementation
├── Server.h      # Header file with function declarations
├── Makefile      # Build configuration
├── README.md     # This file
└── Server        # Compiled executable (after build)
```

## Supported Routes

- `/app/webpage` - Serves the HTML content
- `/app/styles.css` - Serves the CSS stylesheet
- `/app/script.js` - Serves the JavaScript file
- `/favicon.ico` - Serves the favicon icon

Any other route will return a 404 error.

## Building from Source

### Clean Build
```bash
make clean && make
```

### Run After Build
```bash
make run
```

Note: `make run` requires the port and directory arguments to be set in the Makefile or provided manually.

## Limitations

- No HTTPS support
- No authentication or security features

## Troubleshooting

### Port Already in Use
If you get a bind error, try a different port:
```bash
./Server 8081 web
```

### File Not Found
Ensure your HTML directory contains all required files:
- `index.html`
- `styles.css`
- `script.js`
- `favicon.ico`

### Permission Denied
Ensure you have read permissions for the files in your HTML directory.

## License


## Contributing

Feel free to fork, modify, and improve this project. It's designed to be a learning resource for understanding web server fundamentals.

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Server` — binary or non-UTF-8 asset; 31,128 bytes
- `Server.o` — binary or non-UTF-8 asset; 30,232 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `Server.c`
- 8: `void read_file(char *filename, char *buffer, int mode) {`
- 31: `void http_response(int client_soc, char *content_type, char *response) {`
- 66: `void http_header(int client_soc, char *message, int code) {`
- 97: `void client_connection(int serv_soc __attribute__((unused)), int client_soc) {`
- 142: `void parsehttp(char *str, Req *req) {`
- 148: `int client_accept(int s) {`
- 150: `struct sockaddr_in addr;`
- 161: `int serv_init(int port) {`
- 167: `struct sockaddr_in serv_addr;`
- 187: `int main(int argc, char *argv[]) {`

### `Server.h`
- 13: `#define IP "127.0.0.1"`
- 20: `struct httpReq {`
- 24: `typedef struct httpReq Req;`
- 25: `void http_header(int, char *, int);`
- 26: `void http_response(int, char *, char *);`
- 27: `void parsehttp(char *, Req *);`
- 28: `int serv_init(int);`
- 29: `int client_accept(int);`
- 30: `void client_connection(int, int);`
- 32: `int main(int, char **);`
- 33: `void read_file(char *, char *, int);`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `Makefile`

- 258 bytes; 22 lines; SHA-256 `b457e86029ef2cccc37d8384b973de79e3f2bc060abb09f5e2a889f86511f8bd`.

```text
flags=-O2 -Wall -g -Wextra -pedantic -std=c2x
ldflags=

.PHONY: all clean run 

all: clean Server 

cl:
	clear

run:Server
	./$<

Server: Server.o
	gcc $(flags) $^ -o $@ $(ldflags)

Server.o: Server.c Server.h
	gcc $(flags) -c $<

clean:
	rm -rf *.o Server

```

### `out.txt`

- 19 bytes; 1 lines; SHA-256 `b4e140a3387d14eb19ff39daa9444da26a571a5b6038fab428f87397800c1c40`.

```text
Socket Initialised
```

### `README.md`

- 3,183 bytes; 133 lines; SHA-256 `725dfcbed3e879be7a124bce7be1f738e5b35d2c3f9730d91a2dbfcfc4db1181`.

````md
# Http Server

A lightweight, minimalist HTTP server written in C that serves static web content. This project demonstrates the fundamentals of HTTP protocol implementation using raw socket programming.

## Description

Http Server is a simple yet functional HTTP/1.1 server built from scratch in C. It handles GET requests and serves HTML, CSS, JavaScript, and favicon files. The server uses fork-based concurrency to handle multiple client connections simultaneously, making it suitable for learning purposes and small-scale deployments.

### Key Features

- **HTTP/1.1 Compliance**: Implements basic HTTP/1.1 protocol with proper headers
- **Static File Serving**: Serves HTML, CSS, JavaScript, and favicon files
- **Configurable**: Port and content directory specified via command-line arguments

## Requirements

- GCC
- Linux/Unix
- Standard C library
- Make

## Installation

1. Clone or download the project:
```bash
cd Http_Server
```

2. Build the server using Make:
```bash
make
```

This will compile the source files and create the `Server` executable.

## Usage

Run the server with the following command:

```bash
./Server <PORT> <HTML_DIRECTORY>
```

- **PORT**: The port number on which the server will listen (e.g., 8080)
- **HTML_DIRECTORY**: Path to the directory containing your web files

### Example

Assuming you have a web directory with the following structure:
```
web/
├── index.html
├── styles.css
├── script.js
└── favicon.ico
```

Run the server:
```bash
./Server 8080 web
```

### Accessing the Server

Open your web browser and navigate to:
- `http://127.0.0.1:8080/app/webpage` - Main HTML page
- `http://127.0.0.1:8080/app/styles.css` - CSS stylesheet
- `http://127.0.0.1:8080/app/script.js` - JavaScript file
- `http://127.0.0.1:8080/favicon.ico` - Favicon

## File Structure

```
Http_Server/
├── Server.c      # Main server implementation
├── Server.h      # Header file with function declarations
├── Makefile      # Build configuration
├── README.md     # This file
└── Server        # Compiled executable (after build)
```

## Supported Routes

- `/app/webpage` - Serves the HTML content
- `/app/styles.css` - Serves the CSS stylesheet
- `/app/script.js` - Serves the JavaScript file
- `/favicon.ico` - Serves the favicon icon

Any other route will return a 404 error.

## Building from Source

### Clean Build
```bash
make clean && make
```

### Run After Build
```bash
make run
```

Note: `make run` requires the port and directory arguments to be set in the Makefile or provided manually.

## Limitations

- No HTTPS support
- No authentication or security features

## Troubleshooting

### Port Already in Use
If you get a bind error, try a different port:
```bash
./Server 8081 web
```

### File Not Found
Ensure your HTML directory contains all required files:
- `index.html`
- `styles.css`
- `script.js`
- `favicon.ico`

### Permission Denied
Ensure you have read permissions for the files in your HTML directory.

## License


## Contributing

Feel free to fork, modify, and improve this project. It's designed to be a learning resource for understanding web server fundamentals.
````

### `Server.c`

- 6,197 bytes; 233 lines; SHA-256 `8dc4e8b506f53b841b0613f1bd2ab7aa54dd585d36542eded3ad19145b282a0e`.

```c
/* Server */
#include "Server.h"
char html[2048];
char css[2048];
char js[2048];
char fav[2048];
long file_size = 0;
void read_file(char *filename, char *buffer, int mode) {
  FILE *file;
  if (mode == 0) {
    file = fopen(filename, "r");
  } else {
    file = fopen(filename, "rb");
  }
  if (file == NULL) {
    fprintf(stderr, "Error: Cannot open file %s\n", filename);
    return;
  }

  fseek(file, 0, SEEK_END);
  file_size = ftell(file);
  fseek(file, 0, SEEK_SET);

  fread(buffer, 1, file_size, file);
  if (mode == 0) {
    buffer[file_size] = '\0';
  }
  fclose(file);
}

void http_response(int client_soc, char *content_type, char *response) {

  if (strcmp(content_type, "image/x-icon") == 0) {
    char header[2048];
    int header_len = snprintf(header, sizeof(header),
                              "HTTP/1.1 200 OK\r\n"
                              "Content-Type: %s\r\n"
                              "Content-Length: %ld\r\n"
                              "Connection: close\r\n"
                              "\r\n",
                              content_type, file_size);

    // Write header
    write(client_soc, header, header_len);
    // Write binary favicon data
    write(client_soc, response, file_size);

    return;
  }

  char buff[2056];
  memset(buff, 0, 2056);
  int l = strlen(response);
  int len = snprintf(buff, 2055,
                     "HTTP/1.1 200 OK\r\n"
                     "Content-Type: %s\r\n"
                     "Content-Length: %d\r\n"
                     "Connection: close\r\n"
                     "\r\n"
                     "%s",
                     content_type, l, response);

  write(client_soc, buff, len);
}

void http_header(int client_soc, char *message, int code) {
  char buff[2056];
  char *status_text = "Error";
  memset(buff, 0, 2056);
  int l = strlen(message);
  int len = snprintf(buff, 2055,
                     "HTTP/1.1 %d %s\r\n"
                     "Content-Type: text/plain\r\n"
                     "Content-Length: %d\r\n"
                     "Connection: close\r\n"
                     "\r\n"
                     "%s",
                     code, status_text, l, message);

  write(client_soc, buff, len);
  return;
}

char *client_read(int client_soc) {
  static char buff[2056];
  memset(buff, 0, 2056);
  int z = read(client_soc, buff, 2055);
  if (z < 0) {

    fprintf(stderr, "Error in reading http %d : %s\n", errno, strerror(errno));
    return buff;
  }
  printf("%s", buff);
  return buff;
}

void client_connection(int serv_soc __attribute__((unused)), int client_soc) {
  char *p;
  Req *req = (Req *)malloc(sizeof(Req));
  memset(req, 0, sizeof(Req));
  char *response;

  p = client_read(client_soc);
  if (!p) {
    fprintf(stderr, "Error in connecting to client %d : %s\n", errno,
            strerror(errno));
    close(client_soc);
    return;
  }
  parsehttp(p, req);
  if (!req) {
    fprintf(stderr, "Failed to parse Http request %d : %s\n", errno,
            strerror(errno));
    close(client_soc);
    return;
  }
  printf("METHOD : %s\nURL : %s\n\n", req->method, req->url);
  if (!strcmp(req->method, "GET")) {
    if (!strcmp(req->url, "/app/webpage")) {
      response = html;
      http_response(client_soc, "text/html", response);
    } else if (!strcmp(req->url, "/app/styles.css")) {
      response = css;
      http_response(client_soc, "text/css", response);
    } else if (!strcmp(req->url, "/app/script.js")) {
      response = js;
      http_response(client_soc, "application/javascript", response);
    } else if (!strcmp(req->url, "/favicon.ico")) {
      response = fav;
      http_response(client_soc, "image/x-icon", response);
    }

  } else {
    response = "404 - File not found";
    http_header(client_soc, response, 404);
  }
  close(client_soc);
  free(req);
  return;
}

void parsehttp(char *str, Req *req) {
  char *p = strchr(str, ' ');
  memcpy(req->method, str, p - str);
  memcpy(req->url, p + 1, (strchr(p + 1, ' ') - p - 1));
}

int client_accept(int s) {
  int c;
  struct sockaddr_in addr;
  socklen_t addr_len = sizeof(addr);
  memset(&addr, 0, sizeof(addr));
  c = accept(s, (struct sockaddr *)&addr, &addr_len);
  if (c < 0) {
    return -1;
  }

  return c;
}

int serv_init(int port) {
  int s = socket(AF_INET, SOCK_STREAM, 0);
  if (s < 0) {
    fprintf(stderr, "Error %d : %s\n", errno, strerror(errno));
    return -1;
  }
  struct sockaddr_in serv_addr;
  serv_addr.sin_addr.s_addr = inet_addr(IP);
  serv_addr.sin_family = AF_INET;
  serv_addr.sin_port = htons(port);

  if ((bind(s, (struct sockaddr *)&serv_addr, sizeof(serv_addr))) < 0) {
    fprintf(stderr, "Error %d : %s\n", errno, strerror(errno));
    close(s);
    return -1;
  }

  if (listen(s, 10) < 0) {
    fprintf(stderr, "Error %d : %s\n", errno, strerror(errno));
    close(s);
    return -1;
  }
  printf("Listening on %s on port %d\n", IP, port);
  return s;
}

int main(int argc, char *argv[]) {
  int client_soc;
  if (argc != 3) {
    fprintf(stderr, "Usage %s <LISTENING_PORT> <HTML_DIRECTORY>\n", argv[0]);
    return -1;
  }

  char html_path[512], css_path[512], js_path[512], fav_path[512];
  snprintf(html_path, sizeof(html_path), "%s/index.html", argv[2]);
  snprintf(css_path, sizeof(css_path), "%s/styles.css", argv[2]);
  snprintf(js_path, sizeof(js_path), "%s/script.js", argv[2]);
  snprintf(fav_path, sizeof(fav_path), "%s/favicon.ico", argv[2]);

  read_file(html_path, html, 0);
  if (file_size == 0) {
    fprintf(stderr, "Error: Failed to read HTML file or file is empty\n");
    return -1;
  }
  
  read_file(css_path, css, 0);
  read_file(js_path, js, 0);
  read_file(fav_path, fav, 1);
  
  int port = atoi(argv[1]);
  int serv_soc = serv_init(port);
  if (serv_soc < 0) {
    fprintf(stderr, "Error occured in Server Init\n");
    return -1;
  }

  while (true) {
    client_soc = client_accept(serv_soc);
    if (client_soc < 0) {
      fprintf(stderr, "Error occured in Accept\n%d:%s", errno, strerror(errno));
      continue;
    }
    printf("Incoming connection\n");
    int pid = fork();
    if (pid == 0) {
      client_connection(serv_soc, client_soc);
      exit(0);
    }
  }
  close(serv_soc);
  close(client_soc);
  return 0;
}
```

### `Server.h`

- 714 bytes; 33 lines; SHA-256 `606b88accc285e8cd6b375034991b8b9731d5d0b9e688c273d718a7ac799e6f2`.

```c
/* Server.h */
#include <arpa/inet.h>
#include <errno.h>
#include <netinet/in.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/stat.h>
#include <unistd.h>

#define IP "127.0.0.1"

typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;

struct httpReq {
  char method[8];
  char url[128];
};
typedef struct httpReq Req;
void http_header(int, char *, int);
void http_response(int, char *, char *);
void parsehttp(char *, Req *);
int serv_init(int);
int client_accept(int);
void client_connection(int, int);
char *client_read(int);
int main(int, char **);
void read_file(char *, char *, int);
```
