# DNS_Resolver — Project context archive

> Generated 2026-12-18 from `Projects/DNS_Resolver`. Complete included text files are embedded below.

## Project metadata

- Name: `DNS_Resolver`
- Greek sin: tau
- Era: IV — The Sins of the Finality
- Sin: Tau
- Subtitle: A small C program that builds DNS packets over UDP and prints parsed resource records with their TTLs.
- Description: DNS_Resolver encodes a domain into DNS wire-format labels, constructs a recursive A-record question, sends it over a POSIX UDP socket, and parses the response packet. Its answer parser can display A, AAAA, MX, TXT, CNAME, and GPOS records when present.
- GitHub repository: https://github.com/IhitplayzYT/DNS_Resolver
- Technology stack: C, POSIX Sockets, UDP, DNS, RFC 1035
- Source directory: `Projects/DNS_Resolver/`
- Included readable files: 4 (14,683 bytes)
- Excluded paths/assets: 2 (74,728 bytes)

## Directory and file inventory

```text
DNS_Resolver/
  DNS_Resolver [excluded; 39,576 bytes]
  DNS_Resolver.c
  DNS_Resolver.h
  DNS_Resolver.o [excluded; 35,152 bytes]
  Makefile
  README.md
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 83,150 bytes across files.

## Dependency and build files

- `Makefile`

## README documentation and usage

### `README.md`

# DNS Resolver

A lightweight, educational DNS resolver implementation in C that performs DNS queries by directly communicating with DNS servers over UDP. This project demonstrates how DNS protocol works at the packet level without relying on high-level DNS libraries.

## Why This Project?

This DNS resolver was created to:
- Understand the DNS protocol internals and packet structure
- Learn low-level network programming with sockets
- Implement DNS query parsing and response handling from scratch
- Provide a minimal, dependency-free DNS lookup tool

## Features

- **Direct DNS Protocol Implementation**: Constructs and parses DNS packets manually
- **Multiple Record Type Support**: Handles various DNS record types including:
  - A records (IPv4 addresses)
  - AAAA records (IPv6 addresses)
  - MX records (Mail exchange)
  - TXT records (Text records)
  - CNAME records (Canonical names)
  - GPOS records (Geographic position)
- **Name Compression**: Supports DNS message compression for efficient encoding
- **System DNS Detection**: Reads DNS server from `/etc/resolv.conf`
- **Custom DNS Server**: Can query Google's public DNS (8.8.8.8)

## Dependencies

### System Requirements
- **Linux/Unix-like OS** (uses POSIX sockets and `/etc/resolv.conf`)
- **GCC compiler** with C2x support
- **Make** build system

### Required Libraries
All dependencies are standard C libraries:
- `arpa/inet.h` - Network address conversion
- `netinet/in.h` - Internet address family
- `sys/socket.h` - Socket API
- `sys/types.h` - System data types
- `unistd.h` - POSIX symbolic constants
- `stdio.h` - Standard I/O
- `stdlib.h` - Standard library
- `string.h` - String operations
- `errno.h` - Error numbers
- `time.h` - Time functions
- `netdb.h` - Network database operations

No external or third-party libraries required.

## Installation

### Clone the Repository
```bash
git clone <repository-url>
cd DNS_Resolver
```

### Build the Project
```bash
make
```

This will compile the source files with optimization (`-O2`), warnings (`-Wall -Wextra -pedantic`), and debug symbols (`-g`).

### Clean Build Artifacts
```bash
make clean
```

## Usage

### Basic Usage
```bash
./DNS_Resolver <domain_name>
```

### Examples

Query a domain:
```bash
./DNS_Resolver google.com
```

Query with subdomain:
```bash
./DNS_Resolver www.example.com
```

Query a mail server:
```bash
./DNS_Resolver gmail.com
```

### Sample Output
```
google.com:
  IPv4: 142.250.185.78 [TTL 300]
  IPv6: 2607:f8b0:4004:800::200e [TTL 300]
```

## How It Works

### 1. DNS Query Construction
- Creates a DNS packet with transaction ID, flags, and question count
- Encodes the domain name using DNS label encoding (e.g., `google.com` → `\6google\3com\0`)
- Sets query type to A (IPv4) and class to IN (Internet)

### 2. Network Communication
- Opens a UDP socket
- Sends the query to Google's public DNS server (8.8.8.8:53)
- Waits for the response

### 3. Response Parsing
- Parses the DNS header to extract answer count
- Decodes compressed domain names using pointer compression (0xC0 prefix)
- Interprets resource records based on type:
  - **Type 1 (A)**: IPv4 address (4 bytes)
  - **Type 28 (AAAA)**: IPv6 address (16 bytes)
  - **Type 15 (MX)**: Mail exchange with preference
  - **Type 16 (TXT)**: Text records
  - **Type 5 (CNAME)**: Canonical name alias
  - **Type 27 (GPOS)**: Geographic position

### 4. Output
- Prints the domain name followed by all resolved records
- Displays record type, value, and TTL (Time To Live)

## Project Structure

```
DNS_Resolver/
├── DNS_Resolver.c    # Main implementation
├── DNS_Resolver.h    # Header file with structures and declarations
├── Makefile          # Build configuration
└── README.md         # This file
```

### Key Components

- **DNS Header Structure**: Standard 12-byte DNS header with transaction ID, flags, and counts
- **Question Structure**: Type and class for DNS queries
- **Resource Record Structure**: Type, class, TTL, and data length for answers
- **Name Encoding/Decoding**: RLE-style encoding for domain names
- **Compression Handling**: Follows RFC 1035 for message compression

## Build Targets

- `make` or `make all` - Clear screen, clean, and build
- `make run` - Build and run the executable
- `make clean` - Remove object files and executable

## Technical Details

### DNS Protocol
- Uses UDP port 53 for queries
- Implements RFC 1035 DNS protocol specification
- Supports recursive queries (RD flag set)
- Handles DNS message compression to reduce packet size

### Encoding Scheme
The `rle_encode()` function converts domain names to DNS wire format:
- Each label is prefixed with its length
- Labels are concatenated
- Terminated with a null byte
- Example: `www.example.com` → `\3www\7example\3com\0`

### Error Handling
- Checks for socket creation failures
- Validates memory allocation
- Handles missing DNS server configuration
- Reports errors with line numbers and system error messages

## Limitations

- Only supports A record queries by default (can be extended)
- Uses hardcoded DNS server (8.8.8.8) instead of system DNS
- No retry mechanism for failed queries
- Limited to single query per execution
- Does not support DNSSEC validation
- No support for TCP fallback for large responses

## Future Enhancements

- Add support for custom DNS server selection via command line
- Implement query type selection (A, AAAA, MX, TXT, etc.)
- Add TCP fallback for truncated responses
- Support for DNS-over-HTTPS (DoH)
- Add retry logic with timeout
- Implement caching mechanism
- Support for reverse DNS lookups

## License

This project is provided as-is for educational purposes.

## Author

Created as a learning project to understand DNS protocol implementation.

## References
- [RFC 1035 - Domain Names - Implementation and Specification](https://tools.ietf.org/html/rfc1035)

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `DNS_Resolver` — binary or non-UTF-8 asset; 39,576 bytes
- `DNS_Resolver.o` — binary or non-UTF-8 asset; 35,152 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `DNS_Resolver.c`
- 14: `void usage(char * str){`
- 18: `void panic() {`
- 24: `void init_packet(char * p){`
- 35: `void parse_result(char * packet){`
- 63: `int read_name(char *packet, i8 *ptr, char *out) {`
- 86: `void parse_rr(char *packet, uint8_t **cursor) {`
- 105: `else if (type == 28 && rd_len == 16) {`
- 110: `else if (type == 15 ){`
- 118: `else if (type == 27) {`
- 162: `void get_dns(char * ret) {`
- 179: `int rle_encode(char *src, char *dest) {`
- 219: `void show_dns(DNS *dns) {`
- 258: `void init_q_flags(char * p,int offset){`
- 267: `int main(int argc, char *argv[]) {`
- 288: `struct sockaddr_in addr;`

### `DNS_Resolver.h`
- 24: `#define SWAP(X, Y) (X) ^= (Y) ^= (X) ^= (Y)`
- 25: `#define packed __attribute__((packed))`
- 29: `#define IP "127.0.0.1"`
- 30: `#define PORT 80`
- 31: `#define ERR_STR "[%d]Error %d : %s"`
- 32: `#define BUFF_SIZE 256`
- 33: `#define DNS_QR(f)      (((f) >> 15) & 0x1)`
- 34: `#define DNS_OPCODE(f) (((f) >> 11) & 0xF)`
- 35: `#define DNS_AA(f)      (((f) >> 10) & 0x1)`
- 36: `#define DNS_TC(f)      (((f) >> 9)  & 0x1)`
- 37: `#define DNS_RD(f)      (((f) >> 8)  & 0x1)`
- 38: `#define DNS_RA(f)      (((f) >> 7)  & 0x1)`
- 39: `#define DNS_Z(f)       (((f) >> 6)  & 0x1)`
- 40: `#define DNS_AD(f)      (((f) >> 5)  & 0x1)`
- 41: `#define DNS_CD(f)      (((f) >> 4)  & 0x1)`
- 42: `#define DNS_RCODE(f)   ((f) & 0xF)`
- 47: `typedef struct s_dns{`
- 56: `typedef struct rr_fields{`
- 64: `typedef struct s_q{`
- 71: `int main(int, char **);`
- 72: `void usage(char *);`
- 73: `void panic();`
- 74: `void init_packet(char *);`
- 75: `int rle_encode(char *,char *);`
- 77: `void parse_result(char *);`
- 78: `void get_dns(char *);`
- 79: `void show_dns(DNS *);`
- 80: `void init_q_flags(char *,int);`
- 82: `void parse_rr(char *,i8 **);`
- 83: `int read_name(char *,i8 *,char *);`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `DNS_Resolver.c`

- 6,726 bytes; 304 lines; SHA-256 `112559a91460c74db6b55c7e2781c0b6114c1b3e17d2e4dc7391cbfdabbc9024`.

```c
/* DNS_Resolver.c */
#include "DNS_Resolver.h"
#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/types.h>
#include <unistd.h>

i16 TXN_ID = 0;

void usage(char * str){  
printf("Usage %s <www.website.com>\n", str);
}

void panic() {
fprintf(stderr, ERR_STR,__LINE__, errno, strerror(errno));
exit(-1);
}


void init_packet(char * p){
DNS *ret;
ret = (DNS *)p;
ret->txn_id = htons(TXN_ID++);
ret->flags = htons(0x0100);
ret->q_no = htons(1);
ret->ans_no = htons(0);
ret->authority_rr = htons(0);
ret->additional_authority_rr = htons(0);
}

void parse_result(char * packet){
i16 ans_no = ntohs(((DNS*)packet)->ans_no);
i16 q_no = ntohs(((DNS *)packet)->q_no);
i8 * p = (i8 *)packet + sizeof(DNS);
char name[BUFSIZ];
for (int i = 0 ; i < q_no ; ++i){
  read_name(packet,p,name);
  printf("%s:\n",name);
  p = skip_name(p);
  p += sizeof(Q_flags);
}

for (int i = 0 ;i < ans_no; i++){
parse_rr(packet,&p);
}

}


i8 *skip_name(i8 *p) {
  while (1) {
      if ((*p & 0xC0) == 0xC0) return p + 2;
      if (*p == 0) return p + 1;
      p += *p + 1;
  }
}


int read_name(char *packet, i8 *ptr, char *out) {
  int jumped = 0, len = 0;
  i8 *orig = ptr;
  while (*ptr) {
      if ((*ptr & 0xC0) == 0xC0) {
          i16 offset = ((ptr[0] & 0x3F) << 8) | ptr[1];
          ptr = (i8 *)(packet + offset);
          jumped = 1;
      } else {
          int l = *ptr++;
          for (int i = 0; i < l; i++) {
            out[len++] = *ptr++;
          }
          out[len++] = '.';
      }
  }
  if (len > 0) out[len - 1] = '\0';
  else out[0] = '\0';
  return jumped ? 2 : (ptr - orig + 1);
}



void parse_rr(char *packet, uint8_t **cursor) {
    i8 *p = *cursor;
    p = skip_name(p);
    RR_field * rr = (RR_field *)p;
    i16 type   = ntohs(rr->type);
    i16 class_ = ntohs(rr->class_);
    i32 ttl    = ntohl(rr->ttl);
    i16 rd_len  = ntohs(rr->rd_len);
    p += sizeof(RR_field);
    if (class_ != 1) {
        p += rd_len;
        *cursor = p;
        return;
    }
  if (type == 1 && rd_len == 4) {
      char ip[INET_ADDRSTRLEN];
      inet_ntop(AF_INET, p, ip, sizeof(ip));
      printf("  IPv4: %s [TTL %u]\n", ip, ttl);
  }
  else if (type == 28 && rd_len == 16) {
      char ip6[INET6_ADDRSTRLEN];
      inet_ntop(AF_INET6, p, ip6, sizeof(ip6));
      printf("  IPv6: %s [TTL %u]\n", ip6, ttl);
  }
  else if (type == 15 ){
      i16 pref;
      memcpy(&pref,p,2);
      pref = ntohs(pref);
      char mxname[256];
      read_name(packet, p + 2, mxname);
      printf("  MX: %s (Preferences: %u) [TTL %u]",mxname,pref,ttl);
  }
  else if (type == 27) {
    char longitude[64]= {0}, latitude[64] = {0}, altitude[64] = {0};
    i8 *q = p;
    q = (i8 *)read_nstr((char *)q, longitude);
    q = (i8 *)read_nstr((char *)q, latitude);
    q = (i8 *)read_nstr((char *)q, altitude);
    printf("  GPOS: Longitude=%s Latitude=%s Altitude=%s [TTL %u]\n",
           longitude, latitude, altitude, ttl);
} else if (type == 16) {  
  i8 *q = p;
  int cur_len = rd_len;
  printf("  TXT: ");
  while (cur_len > 0) {
      uint8_t len = *q++;
      cur_len--;
      if (len > cur_len) break;
      char txt[256] = {0};
      memcpy(txt, q, len);
      printf("%s", txt);
      q += len;
      cur_len -= len;
      if (cur_len > 0) {
          printf(" ");
      }
  }
  printf(" [TTL %u]\n", ttl);
} else if (type == 5) {
      char cname[256];
      read_name(packet, p, cname);
      printf("  CNAME: %s [TTL %u]\n", cname, ttl);
  }
  p += rd_len;
  *cursor = p;

}

char * read_nstr(char * p,char * out){
 uint8_t len = *p++;
 memcpy(out, p, len);
 out[len] = '\0';
 return p + len;
}


void get_dns(char * ret) {
  char line[BUFF_SIZE];
  FILE * fstream = fopen("/etc/resolv.conf", "r");
  while(fgets(line, BUFF_SIZE, fstream))
  {
    if(!strncmp(line, "nameserver", 10)) {
      if (sscanf(line, "nameserver %63s", ret) == 1) {
          ret[strcspn(ret, " \t\r\n")] = 0;
          fclose(fstream);
          return;
      }
    }
  }
  fclose(fstream);
}


int rle_encode(char *src, char *dest) {
  int pos = 0;
  int len = 0;
  int i;
  strcat(src, ".");
  for(i = 0; i < (int)strlen(src); ++i) {
    if(src[i] == '.') {
      dest[pos] = i - len;
      ++pos;
      for(; len < i; ++len) {
        dest[pos] = src[len];
        ++pos;
      }
      len++;
    }
  }
  dest[pos] = '\0';
  return pos;
}

char * rle_decode(char * s){
char * ret = (char *)malloc(strlen(s));
if (!ret) return NULL;
int l = strlen(s);
int k = 0;
int c_l = s[0] - '0';
for (int i = 0 ; i < l;i++){
if (s[i] - '0' <= 9 && s[i] - '0' >= 0 ){
if (c_l == 0){
  ret[k++] = '.';
  c_l = (s[i] - '0' <= 9 && s[i] - '0' >= 0 ) ? s[i] - '0' : 0;
}
else{
  c_l --;
  ret[k++] = s[i];
}
}
}
return ret;
}
void show_dns(DNS *dns) {
    i16 flags = ntohs(dns->flags);
    printf(
        "==== DNS PACKET ====\n"
        "TxnID: %u\n"
        "QR: %s\n"
        "OPCODE: %u\n"
        "FLAGS:\n"
        "  AA: %u\n"
        "  TC: %u\n"
        "  RD: %u\n"
        "  RA: %u\n"
        "  Z:  %u\n"
        "  AD: %u\n"
        "  CD: %u\n"
        "RCODE: %u\n"
        "Question Count: %u\n"
        "Answer Count: %u\n"
        "Authority RR count: %u\n"
        "Additional RR: %u\n",
        ntohs(dns->txn_id),
        DNS_QR(flags) ? "Reply" : "Query",
        DNS_OPCODE(flags),
        DNS_AA(flags),
        DNS_TC(flags),
        DNS_RD(flags),
        DNS_RA(flags),
        DNS_Z(flags),
        DNS_AD(flags),
        DNS_CD(flags),
        DNS_RCODE(flags),
        ntohs(dns->q_no),
        ntohs(dns->ans_no),
        ntohs(dns->authority_rr),
        ntohs(dns->additional_authority_rr)
    );
}


void init_q_flags(char * p,int offset){
  Q_flags * ret;
  ret = (Q_flags *)(p+offset);
  ret->qtype = htons(1);
  ret->qclass = htons(1);
}



int main(int argc, char *argv[]) {
  if (argc != 2) {
    usage(argv[0]);
    return -1;
  }

  srand(time(0));
  char * dns_addr = (char *)malloc(INET_ADDRSTRLEN);
  if (!dns_addr) panic();
  get_dns(dns_addr);

  char packet[65536];
  memset(packet,0,65535);
  init_packet(packet);
  int str_len = rle_encode(argv[1],packet+sizeof(DNS))+1;
  init_q_flags(packet,sizeof(DNS)+str_len);
  int pack_len = sizeof(DNS) + sizeof(Q_flags) + str_len;


  int fd = socket(AF_INET, SOCK_DGRAM, 0);
  if (fd == -1) {free(dns_addr);panic();}
  struct sockaddr_in addr;
  addr.sin_family = AF_INET;
  addr.sin_port = htons(53);

  inet_pton(AF_INET, "8.8.8.8", &addr.sin_addr);
  sendto(fd, packet, pack_len, 0,(struct sockaddr *)&addr, sizeof(addr));
  int ret = recvfrom(fd,packet,65536,0,NULL,NULL);
  if (ret<0){
    printf("No reply\n");
  return -1;
  }
  parse_result(packet);


  close(fd);
  return 0;
}
```

### `DNS_Resolver.h`

- 1,769 bytes; 85 lines; SHA-256 `f01f32758a4b4868564efe02844650d649fd7b321b02843903c83e24cc6c75ee`.

```c
/* DNS_Resolver.h */

/*Includes*/
#include <arpa/inet.h>
#include <errno.h>
#include <netdb.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include <sys/socket.h>
#include <unistd.h>
/*Includes*/

/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;
/* Typedefinations */

/* MACROS */
#define SWAP(X, Y) (X) ^= (Y) ^= (X) ^= (Y)
#define packed __attribute__((packed))
/* MACROS */

/* Definations */
#define IP "127.0.0.1"
#define PORT 80
#define ERR_STR "[%d]Error %d : %s"
#define BUFF_SIZE 256
#define DNS_QR(f)      (((f) >> 15) & 0x1)
#define DNS_OPCODE(f) (((f) >> 11) & 0xF)
#define DNS_AA(f)      (((f) >> 10) & 0x1)
#define DNS_TC(f)      (((f) >> 9)  & 0x1)
#define DNS_RD(f)      (((f) >> 8)  & 0x1)
#define DNS_RA(f)      (((f) >> 7)  & 0x1)
#define DNS_Z(f)       (((f) >> 6)  & 0x1)
#define DNS_AD(f)      (((f) >> 5)  & 0x1)
#define DNS_CD(f)      (((f) >> 4)  & 0x1)
#define DNS_RCODE(f)   ((f) & 0xF)

/* Definations */


typedef struct s_dns{
i16 txn_id;
i16 flags;
i16 q_no;
i16 ans_no;
i16 authority_rr;
i16 additional_authority_rr;
} packed DNS;

typedef struct rr_fields{
i16 type;
i16 class_;
i32 ttl;
i16 rd_len;
}packed RR_field;


typedef struct s_q{
i16 qtype;
i16 qclass;
}packed Q_flags;


/* Function Signatures */
int main(int, char **);
void usage(char *);
void panic();
void init_packet(char *);
int rle_encode(char *,char *);
char * rle_decode(char *);
void parse_result(char *);
void get_dns(char *);
void show_dns(DNS *);
void init_q_flags(char *,int);
i8 * skip_name(i8 *);
void parse_rr(char *,i8 **);
int read_name(char *,i8 *,char *);
char * read_nstr(char *,char *);
/* Function Signatures */
```

### `Makefile`

- 312 bytes; 23 lines; SHA-256 `136bf0ad1b6b52204c8359cd151eac864940d9c2a439c6d1c4b1e6f0b655c167`.

```text
flags=-O2 -Wall -g -Wextra -pedantic -std=c2x
ldflags=

.PHONY: all clean cl run

all:cl clean DNS_Resolver 

cl:
	clear

run:DNS_Resolver
	./$<


DNS_Resolver: DNS_Resolver.o
	gcc $(flags) $^ -o $@ $(ldflags)

DNS_Resolver.o: DNS_Resolver.c DNS_Resolver.h
	gcc $(flags)  -c $<

clean:
	rm -rf *.o DNS_Resolver

```

### `README.md`

- 5,876 bytes; 202 lines; SHA-256 `65c5934c0abb726f9998b1d41c1471443f9956b9e1b2764e7f519216cc12a6c6`.

````md
# DNS Resolver

A lightweight, educational DNS resolver implementation in C that performs DNS queries by directly communicating with DNS servers over UDP. This project demonstrates how DNS protocol works at the packet level without relying on high-level DNS libraries.

## Why This Project?

This DNS resolver was created to:
- Understand the DNS protocol internals and packet structure
- Learn low-level network programming with sockets
- Implement DNS query parsing and response handling from scratch
- Provide a minimal, dependency-free DNS lookup tool

## Features

- **Direct DNS Protocol Implementation**: Constructs and parses DNS packets manually
- **Multiple Record Type Support**: Handles various DNS record types including:
  - A records (IPv4 addresses)
  - AAAA records (IPv6 addresses)
  - MX records (Mail exchange)
  - TXT records (Text records)
  - CNAME records (Canonical names)
  - GPOS records (Geographic position)
- **Name Compression**: Supports DNS message compression for efficient encoding
- **System DNS Detection**: Reads DNS server from `/etc/resolv.conf`
- **Custom DNS Server**: Can query Google's public DNS (8.8.8.8)

## Dependencies

### System Requirements
- **Linux/Unix-like OS** (uses POSIX sockets and `/etc/resolv.conf`)
- **GCC compiler** with C2x support
- **Make** build system

### Required Libraries
All dependencies are standard C libraries:
- `arpa/inet.h` - Network address conversion
- `netinet/in.h` - Internet address family
- `sys/socket.h` - Socket API
- `sys/types.h` - System data types
- `unistd.h` - POSIX symbolic constants
- `stdio.h` - Standard I/O
- `stdlib.h` - Standard library
- `string.h` - String operations
- `errno.h` - Error numbers
- `time.h` - Time functions
- `netdb.h` - Network database operations

No external or third-party libraries required.

## Installation

### Clone the Repository
```bash
git clone <repository-url>
cd DNS_Resolver
```

### Build the Project
```bash
make
```

This will compile the source files with optimization (`-O2`), warnings (`-Wall -Wextra -pedantic`), and debug symbols (`-g`).

### Clean Build Artifacts
```bash
make clean
```

## Usage

### Basic Usage
```bash
./DNS_Resolver <domain_name>
```

### Examples

Query a domain:
```bash
./DNS_Resolver google.com
```

Query with subdomain:
```bash
./DNS_Resolver www.example.com
```

Query a mail server:
```bash
./DNS_Resolver gmail.com
```

### Sample Output
```
google.com:
  IPv4: 142.250.185.78 [TTL 300]
  IPv6: 2607:f8b0:4004:800::200e [TTL 300]
```

## How It Works

### 1. DNS Query Construction
- Creates a DNS packet with transaction ID, flags, and question count
- Encodes the domain name using DNS label encoding (e.g., `google.com` → `\6google\3com\0`)
- Sets query type to A (IPv4) and class to IN (Internet)

### 2. Network Communication
- Opens a UDP socket
- Sends the query to Google's public DNS server (8.8.8.8:53)
- Waits for the response

### 3. Response Parsing
- Parses the DNS header to extract answer count
- Decodes compressed domain names using pointer compression (0xC0 prefix)
- Interprets resource records based on type:
  - **Type 1 (A)**: IPv4 address (4 bytes)
  - **Type 28 (AAAA)**: IPv6 address (16 bytes)
  - **Type 15 (MX)**: Mail exchange with preference
  - **Type 16 (TXT)**: Text records
  - **Type 5 (CNAME)**: Canonical name alias
  - **Type 27 (GPOS)**: Geographic position

### 4. Output
- Prints the domain name followed by all resolved records
- Displays record type, value, and TTL (Time To Live)

## Project Structure

```
DNS_Resolver/
├── DNS_Resolver.c    # Main implementation
├── DNS_Resolver.h    # Header file with structures and declarations
├── Makefile          # Build configuration
└── README.md         # This file
```

### Key Components

- **DNS Header Structure**: Standard 12-byte DNS header with transaction ID, flags, and counts
- **Question Structure**: Type and class for DNS queries
- **Resource Record Structure**: Type, class, TTL, and data length for answers
- **Name Encoding/Decoding**: RLE-style encoding for domain names
- **Compression Handling**: Follows RFC 1035 for message compression

## Build Targets

- `make` or `make all` - Clear screen, clean, and build
- `make run` - Build and run the executable
- `make clean` - Remove object files and executable

## Technical Details

### DNS Protocol
- Uses UDP port 53 for queries
- Implements RFC 1035 DNS protocol specification
- Supports recursive queries (RD flag set)
- Handles DNS message compression to reduce packet size

### Encoding Scheme
The `rle_encode()` function converts domain names to DNS wire format:
- Each label is prefixed with its length
- Labels are concatenated
- Terminated with a null byte
- Example: `www.example.com` → `\3www\7example\3com\0`

### Error Handling
- Checks for socket creation failures
- Validates memory allocation
- Handles missing DNS server configuration
- Reports errors with line numbers and system error messages

## Limitations

- Only supports A record queries by default (can be extended)
- Uses hardcoded DNS server (8.8.8.8) instead of system DNS
- No retry mechanism for failed queries
- Limited to single query per execution
- Does not support DNSSEC validation
- No support for TCP fallback for large responses

## Future Enhancements

- Add support for custom DNS server selection via command line
- Implement query type selection (A, AAAA, MX, TXT, etc.)
- Add TCP fallback for truncated responses
- Support for DNS-over-HTTPS (DoH)
- Add retry logic with timeout
- Implement caching mechanism
- Support for reverse DNS lookups

## License

This project is provided as-is for educational purposes.

## Author

Created as a learning project to understand DNS protocol implementation.

## References
- [RFC 1035 - Domain Names - Implementation and Specification](https://tools.ietf.org/html/rfc1035)

````
